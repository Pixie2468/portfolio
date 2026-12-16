# Editing Portfolio Content via JSON

All portfolio content lives in JSON files inside `data/`. You can add, remove, reorder, or edit items without touching any `.ts` or `.tsx` code:

- `data/site.json`: Name, role, portrait image path (`public/darsh.jpg` -> `"/darsh.jpg"`), email, GitHub/LinkedIn/Resume URLs, hero copy, and nav items.
- `data/projects.json`: Array of projects. Adding or removing an item automatically updates the homepage, `/work`, `/work/[slug]`, and `sitemap.xml`.
  - `accentTone`: `"accent"` (cobalt), `"signal"` (vermilion), or `"ink"`.
  - `diagramKind`: `"ragops"`, `"nourisher"`, `"cctv"`, `"ap-labz"`, or `"auto"` (auto-generates an architecture SVG from `approach.layers`).
  - `preview`: Optional homepage preview (`type`: `"cli"`, `"steps"`, `"nda"`, or `"bullets"`). If omitted, `focusTags` render cleanly.
- `data/journal.json`: Array of engineering notes. New `category` values automatically create filter buttons on `/journal`, and new slugs generate `/journal/[slug]` pages and sitemap entries.
- `data/profile.json`: About paragraphs, focus note, building habits, interests, and `currentlyExploring` timeline.
- `data/rag-trace.json`: Interactive RAG trace demo scenarios and stages.
