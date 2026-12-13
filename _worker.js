const SHARE_IMAGE_WORKER = "https://mishkat-previews.abdulrahmanmohammed7years.workers.dev";
const SITE_NAME = "Mishkat";
const ACCENT = "#40bfff";

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function getPageMetadata(pathname) {
  const path = decodeURIComponent(pathname).replace(/\/+$/, "") || "/";

  const juzMatch = path.match(/^\/juz\/(\d{1,2})$/i);
  if (juzMatch) {
    const juz = Number(juzMatch[1]);
    if (juz >= 1 && juz <= 30) {
      const name = juz === 10 ? "Wa A'lamu" : "Juz " + juz;
      return {
        title: "Juz " + juz + " — " + name + " | Mishkat",
        description: "Read and explore Juz " + juz + " of the Holy Quran on Mishkat."
      };
    }
  }

  const ayahMatch = path.match(/^\/(\d{1,3})\/(\d{1,3})$/);
  if (ayahMatch) {
    const surah = Number(ayahMatch[1]);
    const ayah = Number(ayahMatch[2]);
    if (surah >= 1 && surah <= 114 && ayah >= 1) {
      return {
        title: "Surah " + surah + ", Ayah " + ayah + " | Mishkat",
        description: "Read, listen to, and explore Surah " + surah + ", Ayah " + ayah + " on Mishkat."
      };
    }
  }

  const knownPages = {
    "/": ["Mishkat Quran — Read & Listen", "Read, listen, and explore the Holy Quran with Mishkat."],
    "/bookmarks": ["Bookmarks | Mishkat", "Explore Quran verses saved in Mishkat."],
    "/collections": ["Collections | Mishkat", "Explore Quran collections in Mishkat."],
    "/thanks": ["Mishkat — Thank You", "Thank you for supporting Mishkat. May Allah reward you."]
  };

  const known = knownPages[path];
  if (known) return { title: known[0], description: known[1] };

  return {
    title: "Mishkat Quran — Read & Listen",
    description: "Read, listen, and explore the Holy Quran with Mishkat."
  };
}

function isSocialCrawler(request) {
  const userAgent = request.headers.get("user-agent") || "";
  return /Discordbot|Twitterbot|facebookexternalhit|Facebot|Slackbot|TelegramBot|WhatsApp|LinkedInBot|SkypeUriPreview|Google-InspectionTool/i.test(userAgent);
}

function replaceMeta(html, selector, replacement) {
  const pattern = new RegExp("<meta\\s+[^>]*(?:property|name)=[\"']" + selector + "[\"'][^>]*>", "i");
  if (pattern.test(html)) return html.replace(pattern, replacement);
  return html.replace("</head>", replacement + "\n</head>");
}

function replaceTitle(html, title) {
  const safeTitle = escapeHtml(title);
  if (/<title>[^<]*<\/title>/i.test(html)) {
    return html.replace(/<title>[^<]*<\/title>/i, "<title>" + safeTitle + "</title>");
  }
  return html.replace("</head>", "<title>" + safeTitle + "</title>\n</head>");
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname.replace(/\\/$/, "") === "/api/ist-prayer-times") {
      if (request.method !== "GET" && request.method !== "HEAD") {
        return new Response("Method Not Allowed", { status: 405, headers: { "Allow": "GET, HEAD" } });
      }

      const sourceUrl = "https://galaxystream.com/apps/pt.asp?org=Islamic+Society+of+Toronto&uid=6";
      try {
        const sourceResponse = await fetch(sourceUrl, {
          headers: { "User-Agent": "MishkatPrayerTimes/1.0", "Accept": "text/html" }
        });
        if (!sourceResponse.ok) {
          return Response.json({ error: "The official timetable provider returned HTTP " + sourceResponse.status }, { status: 502 });
        }

        const html = await sourceResponse.text();
        const tableMatch = html.match(/<table\\b[^>]*>[\\s\\S]*?<\\/table>/i);
        if (!tableMatch) {
          return Response.json({ error: "The official timetable provider did not return a readable table." }, { status: 502 });
        }

        const decode = value => value
          .replace(/<br\\s*\\/?>/gi, " ")
          .replace(/<[^>]*>/g, " ")
          .replace(/&nbsp;|&#160;/gi, " ")
          .replace(/&amp;/gi, "&")
          .replace(/&lt;/gi, "<")
          .replace(/&gt;/gi, ">")
          .replace(/&quot;/gi, '"')
          .replace(/&#39;|&apos;/gi, "'")
          .replace(/&#(\\d+);/g, (_, n) => String.fromCharCode(Number(n)))
          .replace(/\\s+/g, " ")
          .trim();

        const rows = [...tableMatch[0].matchAll(/<tr\\b[^>]*>([\\s\\S]*?)<\\/tr>/gi)]
          .map(([, row]) => [...row.matchAll(/<t[dh]\\b[^>]*>([\\s\\S]*?)<\\/t[dh]>/gi)].map(([, cell]) => decode(cell)))
          .filter(row => row.length >= 2 && row.some(Boolean));

        if (rows.length < 2) {
          return Response.json({ error: "The timetable was empty or had an unexpected format." }, { status: 502 });
        }

        const headers = {
          "Cache-Control": "public, max-age=300, s-maxage=300",
          "Access-Control-Allow-Origin": "*"
        };
        return new Response(request.method === "HEAD" ? null : JSON.stringify({
          rows,
          fetchedAt: new Date().toISOString(),
          source: sourceUrl
        }), { status: 200, headers: { ...headers, "Content-Type": "application/json; charset=utf-8" } });
      } catch (error) {
        return Response.json({ error: "Unable to retrieve the official timetable right now." }, { status: 502 });
      }
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      return env.ASSETS.fetch(request);
    }

    if (!isSocialCrawler(request)) {
      return env.ASSETS.fetch(request);
    }

    const metadata = getPageMetadata(url.pathname);
    const imageUrl = SHARE_IMAGE_WORKER + "/image" + (url.pathname === "/" ? "/" : url.pathname);

    const indexUrl = new URL("/index.html", url.origin);
    const indexRequest = new Request(indexUrl.toString(), {
      method: "GET",
      headers: request.headers
    });
    const assetResponse = await env.ASSETS.fetch(indexRequest);

    if (!assetResponse.ok) return assetResponse;

    let html = await assetResponse.text();
    html = replaceTitle(html, metadata.title);

    const tags = [
      '<meta property="og:type" content="website">',
      '<meta property="og:site_name" content="' + SITE_NAME + '">',
      '<meta property="og:title" content="' + escapeHtml(metadata.title) + '">',
      '<meta property="og:description" content="' + escapeHtml(metadata.description) + '">',
      '<meta property="og:url" content="' + escapeHtml(url.origin + url.pathname) + '">',
      '<meta property="og:image" content="' + escapeHtml(imageUrl) + '">',
      '<meta property="og:image:width" content="1200">',
      '<meta property="og:image:height" content="630">',
      '<meta name="twitter:card" content="summary_large_image">',
      '<meta name="twitter:title" content="' + escapeHtml(metadata.title) + '">',
      '<meta name="twitter:description" content="' + escapeHtml(metadata.description) + '">',
      '<meta name="twitter:image" content="' + escapeHtml(imageUrl) + '">',
      '<meta name="theme-color" content="' + ACCENT + '">'
    ];

    for (const tag of tags) {
      const key = tag.match(/(?:property|name)="([^"]+)"/)[1];
      html = replaceMeta(html, key, tag);
    }

    const headers = new Headers(assetResponse.headers);
    headers.set("Content-Type", "text/html; charset=utf-8");
    headers.set("Cache-Control", "public, max-age=0, s-maxage=300");
    headers.set("Vary", "User-Agent");

    return new Response(request.method === "HEAD" ? null : html, {
      status: assetResponse.status,
      statusText: assetResponse.statusText,
      headers
    });
  }
};
