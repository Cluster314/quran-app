# Mishkat (مشكاة)

[**Open Mishkat**](https://read-mishkat.pages.dev/)

Mishkat is a free Quran reading app made with classmates and students in mind. Its goal is to make reading, listening to, memorizing, and navigating the Quran comfortable and straightforward—not to overwhelm readers with complicated tools they do not need.

The name **Mishkat (مشكاة)** comes from the Light Verse, **Surah An-Nur 24:35**, which contains the word *mishkat* (مشكاة). The verse is featured on the homepage as the app's namesake ayah, with **نُّورٌ عَلَىٰ نُورٍ** (*Light upon light*) as its short motto.

The project is developed with a **$0 budget**, using free hosting and service tiers. Free-tier quotas and third-party service availability still apply.

## What Mishkat offers

### Read the Quran
- IndoPak Arabic script as a central part of the reading experience.
- Verse-by-verse reading, Arabic reading, and translation reading.
- 13-line and 15-line page-aligned reading layouts.
- Word-by-word translation support in supported modes.
- Quran font choices where supported.
- Surah, Juz, page, ayah, and custom-range navigation.

### Listen and memorize
- Recitation from a large selection of Qaris.
- Play individual ayahs or selected ranges.
- Playback controls that remain available while navigating.
- Repeat an ayah or range, with a chosen repetition count or continuous repetition.
- Word-level audio and playback highlighting where supported.
- Clearer playback failure messages and safer resume handling.
- Continuous Quran Radio playback with selectable reciters.

### Find and explore
- Search Quran text and navigate to matching results.
- Side-by-side comparison of The Clear Quran and Sahih International for an ayah.
- Quick navigation for Surahs, Juz, pages, and ayahs.
- Browse Quran topics and open the ayahs associated with a topic.
- Topic ayahs are ordered by their position in the Quran.
- An alphabetical topic index helps jump through the topic list.

### Keep your place
- Bookmarks and bookmark collections.
- Reading progress and reading streak features.
- Local preferences for visitors who are not signed in.
- Optional Mishkat accounts and cloud synchronization across devices.

### Make it comfortable
- Dark, light, sepia, and OLED themes.
- Accent color choices and reading appearance settings.
- Responsive layouts for desktop and mobile.
- Browser zoom support for readers who need larger page content.
- Screen-reader announcements when the main reader content changes.
- Faster homepage startup by deferring the Quran page map until a reading route needs it.
- Shared in-flight chapter requests to avoid duplicate downloads during navigation.
- Reading progress indicator and convenient navigation controls.
- Total app reading-time tracking.

### Sources and attribution
- The reader's English translation is The Clear Quran (Quran.com translation ID 131).
- The tafsir popup uses Tafsir Ibn Kathir through Quran.com (tafsir ID 169).
- Quran script fonts, word-by-word datasets, and page layouts are bundled separately.
- **Quranic Universal Library (QUL):** Thank you to the QUL team and contributors for sharing Quran-related resources and reference materials that helped inform Mishkat's Arabic script presentation, font work, and page-layout development. [Visit QUL](https://qul.tarteel.ai/).
- Translations and tafsir are explanations of meaning, not the Quran text itself.

## Update timeline

This timeline records the major product milestones rather than every tiny code change or bug-fix commit.

### August 2026 — The project begins
- Created the Quran app repository and first working app files.
- Established the initial browser-based Quran reader.
- Added the first project documentation and app metadata.

### September–October 2026 — Building the foundation
- Continued developing the core reader and its interface.
- Added and refined Quran fonts and local Quran data assets.
- Improved reading presentation and the app's installable-web-app metadata.
- Established the visual identity and basic navigation experience.

### November 2026 — Reading, audio, and navigation grow
- Expanded Arabic reading layouts and IndoPak typography.
- Added word-by-word translation data and tooltips.
- Added word-by-word audio and improved playback highlighting.
- Added navigation between Surahs, Juz, pages, ayahs, and ranges.
- Improved mobile reading, responsive layouts, and reading controls.
- Added bookmarks and began developing richer Quran search.
- Added tafsir support to ayah views.

### December 1–6, 2026 — Study details and reading options
- Improved Quran text search and microphone-based ayah detection experiments.
- Added translation footnotes and clickable footnote popups in supported reading modes.
- Added Quran font selection and the QPC Uthmani Hafs option.
- Refined Arabic reading layout, audio highlighting, and ayah actions.
- Added and refined the 13-line IndoPak page layout alongside the 15-line layout.

### December 7–9, 2026 — Refinement and a simpler reader
- Experimented with a separate Mushaf-style reading experience, then removed Mushaf mode from the main reader.
- Added a reading progress bar and improved scroll restoration.
- Added a keyboard shortcut to reveal the navigation bar without shifting the reading layout.
- Refined Surah names, Basmala rendering, Juz highlighting, and Arabic typography.
- Added Surah information and improved ayah navigation.

### December 10, 2026 — Mishkat identity and accounts
- Rebranded the app as **Mishkat (مشكاة)**.
- Added Mishkat accounts with Firebase authentication and cloud data synchronization.
- Added account deletion controls.
- Added bookmark collections and improved deletion synchronization.
- Added a dedicated appreciation page.

### December 11, 2026 — Search, sharing, and reading habits
- Added a dedicated Quran search results page and expanded global search.
- Improved search for Surahs, Juz, pages, ayahs, and Quran text.
- Added a daily reading streak and quick Surah search.
- Added shareable Mishkat page links with route-aware preview metadata.
- Improved Cloudflare Pages routing and cross-device sync reliability.

### December 17, 2026 — Usability, study, accessibility, and trust
- Added clear homepage entry points to start reading and find an ayah.
- Added side-by-side comparison of The Clear Quran and Sahih International from the ayah action panel.
- Restored browser zoom support and improved screen-reader announcements for reader updates.
- Improved audio playback error messages and resume failure handling.
- Clarified Quran Radio's continuous playback behavior.
- Added source attribution for the reader's translation and tafsir, with a note distinguishing them from Quran text.
- Removed the dedicated Masjid DarusSalam live broadcast page and its navigation link.

### December 12, 2026 — Quran Topics, Ayah Themes, and Mishkat's identity
- Added Quran Topics browsing using a local topics dataset.
- Fixed topic-to-ayah matching.
- Added alphabetical topic navigation fixed to the right side of the screen.
- Preserved the topic list's scroll position when opening and leaving a topic.
- Sorted each topic's ayahs in Quran order.
- Added a separate Ayah Themes section using the 2,098-entry local themes dataset.
- Added theme search by title, keyword, and Surah number, displaying all matching themes at once.
- Added theme detail pages that display the corresponding ayah range and translations.
- Preserved the Ayah Themes list scroll position when opening a theme and returning to the list.
- Featured the complete Light Verse (An-Nur 24:35) on the homepage and added **نُّورٌ عَلَىٰ نُورٍ** as Mishkat's motto.
- Added custom Arabic calligraphy artwork for **نُّورٌ عَلَىٰ نُورٍ** to the homepage Light Verse section.
- Adjusted the Light Verse card to be more compact and made the calligraphy visible in dark and OLED themes.
- Moved the calligraphy into the Light Verse card as a subtle faded background.
- Added a site-wide footer connecting the Mishkat name to the Light Verse.

## Built with
- HTML, CSS, and JavaScript.
- Tailwind CSS.
- Quran.com APIs and Quran data services.
- Local Quran text, page-layout, translation, and font assets.
- Firebase for optional accounts and cloud synchronization.
- Cloudflare Pages for hosting.

## Project links
- **Live app:** https://read-mishkat.pages.dev/
- **GitHub repository:** https://github.com/Cluster314/quran-app

## Project philosophy

Mishkat is designed for everyday student use. Features should make Quran reading, listening, memorization, or navigation easier for its intended readers. Complexity for its own sake is not the goal.

The project aims to remain usable without a paid subscription or paid infrastructure. Free services may have usage limits, and the app may depend on the availability of external APIs and audio providers.

---

Made with care for easier Quran reading and learning.
