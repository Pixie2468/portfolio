# Editing Portfolio Content via JSON

All portfolio content lives in JSON files inside `data/`. You can add, remove, reorder, or edit items without touching `.ts` or `.tsx` code:

- `data/site.json`: Name, role, location, canonical `siteUrl` (overridden in production by `NEXT_PUBLIC_SITE_URL`), portrait image (`public/darsh.jpg` -> `"/darsh.jpg"`), email, phone, GitHub/LinkedIn/Resume/AP Labz URLs, hero copy, and nav items.
- `data/projects.json`: Array of projects. Adding or removing an item updates the homepage, `/work`, `/work/[slug]`, and `sitemap.xml`.
  - `accentTone`: `"accent"` (cobalt), `"signal"` (vermilion), or `"ink"`.
  - `diagramKind`: `"ragops"`, `"dearai"`, `"cctv"`, `"ml-utils"`, `"ap-labz"`, or `"auto"` (auto-generates an architecture SVG from `approach.layers`).
  - `preview`: Optional homepage preview (`type`: `"cli"`, `"steps"`, `"nda"`, or `"bullets"`). If omitted, `focusTags` render cleanly.
- `data/journal.json`: Array of engineering notes. New `category` values automatically create filter buttons on `/journal`, and new slugs generate `/journal/[slug]` pages, RSS feed entries (`/feed.xml`), and sitemap entries.
- `data/profile.json`: Intro paragraphs, experience, skills, education/recognitions, working habits, interests, and `currentlyExploring` timeline.
- `data/rag-trace.json`: Interactive RAG trace scenarios and stages.
