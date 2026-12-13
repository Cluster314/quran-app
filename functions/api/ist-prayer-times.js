export async function onRequestGet() {
  const sourceUrl = "https://galaxystream.com/apps/pt.asp?org=Islamic+Society+of+Toronto&uid=6";
  try {
    const response = await fetch(sourceUrl, {
      headers: { "User-Agent": "MishkatPrayerTimes/1.0", "Accept": "text/html" }
    });
    if (!response.ok) {
      return Response.json({ error: "The timetable provider returned HTTP " + response.status }, { status: 502 });
    }
    const html = await response.text();
    const tableMatch = html.match(/<table\b[^>]*>[\s\S]*?<\/table>/i);
    if (!tableMatch) {
      return Response.json({ error: "The timetable provider did not return a readable table." }, { status: 502 });
    }
    const decode = value => value
      .replace(/<br\s*\/?>/gi, " ")
      .replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;|&#160;/gi, " ")
      .replace(/&amp;/gi, "&")
      .replace(/&lt;/gi, "<")
      .replace(/&gt;/gi, ">")
      .replace(/&quot;/gi, '"')
      .replace(/&#39;|&apos;/gi, "'")
      .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
      .replace(/\s+/g, " ")
      .trim();
    const rows = [...tableMatch[0].matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)]
      .map(([, row]) => [...row.matchAll(/<t[dh]\b[^>]*>([\s\S]*?)<\/t[dh]>/gi)].map(([, cell]) => decode(cell)))
      .filter(row => row.length >= 2 && row.some(Boolean));
    if (rows.length < 2) {
      return Response.json({ error: "The timetable table was empty or had an unexpected format." }, { status: 502 });
    }
    return Response.json({ rows, fetchedAt: new Date().toISOString(), source: sourceUrl }, {
      headers: {
        "Cache-Control": "public, max-age=300, s-maxage=300",
        "Access-Control-Allow-Origin": "*"
      }
    });
  } catch (error) {
    return Response.json({ error: "Unable to retrieve the official timetable right now." }, { status: 502 });
  }
}
