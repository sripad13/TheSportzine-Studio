# Studio — Sports content workspace

Studio brings Newsroom, Create, Thumbnail, All Sizes, Cut-out and Short Link together. Run the Worker tests with `node --test`.

## Newsroom interface
The root page is the Studio landing page. The live editorial workspace remains available at `/newsroom/` with independently scrolling, resizable columns; All Sports, Football, Formula 1 and Breaking workspaces (buttons on desktop, a menu on mobile); keyword columns (comma-separated keywords match any); Newest/Priority sorting per column; saved stories synced through D1; and a right-side story inspection drawer.

## RSS aggregation API
The Worker exposes:
- `GET /api/health` — service health and D1 status.
- `GET /api/feed` — fetches the configured RSS/Atom feeds, extracts headlines/excerpts and source links, and groups stories that share a URL or a near-identical headline. Feed responses are cached in the Worker for 3 minutes; `?fresh=1` (the Refresh button) reuses only results younger than 30 seconds.
- `GET /api/search?keyword=...` — searches headlines and excerpts across the configured feeds. Separate several keywords with commas to match any of them (used by Priority Desk).
- `GET/POST/DELETE /api/saved` — saved stories, stored in D1 with a copy of each story so they stay available after the RSS feed drops them. Without D1, saved stories stay in the browser.
- `POST /api/short-title` — shortens a headline with Workers AI. Needs the Studio write key.

Topics: Cricket, Celebrity, Crime, Film and Odd news have their own tabs and feeds, loaded with `GET /api/feed?topic=cricket|celebrity|crime|film|odd-news`. Cricket is also in All Sports; the other four stay out of the main feed, Breaking and keyword search. A source added on the Sources page with one of these tags joins that tab. Create Post opens the account that covers the topic.

Configured feeds: BBC Sport Football, Sky Sports Football, BBC Sport Formula 1, Sky Sports Formula 1, Autosport F1, Motorsport.com F1 and Formula1.com. Feed availability and formats can change; individual failures are returned in the `feeds` array while other sources continue to load. The initial editorial priority/breaking flags are keyword heuristics, not AI analysis or fact-checking.

### Deploy
Pushing changes to `newsroom-worker.js`, `wrangler.toml` or `newsroom-schema.sql` on `main` runs `.github/workflows/deploy-newsroom-worker.yml`, which:
1. Finds the D1 database `thesportzine-newsroom` (or any database with "newsroom" in its name), creating it if none exists, and adds it as the `DB` binding. `wrangler deploy` replaces dashboard-added bindings, so the binding must come from the deploy itself.
2. Applies `newsroom-schema.sql` (idempotent).
3. Deploys the Worker. If the API token lacks D1 permission, it deploys without a database and logs a warning; sources are then read-only.

Check `https://newsroom-api.falsewinger.com/api/health`: `database` should be `connected`.

### Write protection
Every write (sources, saved stories, short links), every paid AI call and every Buffer request needs the `STUDIO_WRITE_KEY` secret. The `Origin` header can be forged, so it is not used as protection. Until the secret is set on a Worker, that Worker refuses these requests. Set the same value on both Workers, then enter it once per browser under Settings (⚙, in the header of every page) → **Studio write key**:

```
npx wrangler secret put STUDIO_WRITE_KEY --config wrangler.toml
npx wrangler secret put STUDIO_WRITE_KEY --config buffer-wrangler.toml
```

`/api/health` reports `write_key: required` once the secret is active. Cloudflare Access can be added on top if you want sign-in protection.

The API Worker's CORS allowlist includes `https://newsroom.falsewinger.com` and the GitHub Pages origin. Cloudflare Access should be used to protect the app/API if desired; CORS is not authentication.

## RSS terms and editorial use
Formula1.com is included as requested. Personal use does not by itself establish permission under a publisher's feed terms, so confirm the current terms and keep use within the permitted scope. Feed access is not permission to republish full articles or images. The interface displays headlines and short feed excerpts with links to the publisher. Review each publisher's terms before any wider distribution.

## Create
- `/create/` is The Sportzine: four photo layouts drawn in the page, fifteen shared layouts for photo or video, and Buffer posting. The wordmark shows by default; the icon is an option under Watermark. Buffer posts photos only; videos download as MP4.
- `/create/templates/` is the other eight accounts: Detoxic, Weird News, Flickotes, Footballores, Cricketores, Goszips, Terrible Crimes and Explayined. `#detoxic`, `#weird`, `#flickotes`, `#footballores`, `#cricketores`, `#goszips`, `#crimes` and `#explayined` open one directly.
- `create/templates/stats.js` holds The Sportzine's fifteen stat, match and player layouts. `photos` is how many pictures a layout takes, `grid` is how they are arranged for tapping, and `cut` means it uses a cut-out. Every `cut` layout also draws with the whole photo when `pics[n].cut` is empty. Club crests are added by the user and kept in the browser (IndexedDB `studio-crests`) by club name; until then `create/templates/clubs.js` gives about 70 well-known clubs a plain shield in their colours with a short code, and other names get initials. No club artwork is kept in this repo. Several crests can be added at once (matched by file name) and moved between browsers as a `crest-pack.json`.
- `create/templates/accounts.js` holds the newer five (Footballores to Explayined): sample text, a look for each, and one set of layouts they share.
- `/thumbnail/` makes YouTube thumbnails (16:9) and Reel covers (9:16) for TheSportzine, Racing Sector, Explayined, Terrible Crimes, Footballores, Cricketores, Goszips, Detoxic, Weird News and Flickotes. `engine.js` holds the drawing helpers and first seven brands, `templates.js` the first 22 templates, `more.js` the other three brands and 22 more templates, `page.js` the controls. `?brand=racing&format=reel` opens a channel directly.
- `create/templates/templates.js` holds every account's sample text and shared layouts, and both pages load it. `SAFE` sets the video margins that keep text clear of the Reels icons, username and caption.
- Carousel is photo only: slide 0 is the cover and each line of its list is a slide, with its own photo if wanted. `drawMedia` handles layouts that show the picture twice (Subtitle stills) or tint it (Newspaper, CCTV).
- Every template can place the logo (and The Sportzine's icon) in six spots: top or bottom, left, centre or right. `drawOverlay` moves the text to make room and adds a soft gradient over the picture. "Default" keeps each template's own spot.
- `create/templates/video.js` is the shared MP4 export, encoded in the browser with [Mediabunny](https://mediabunny.dev) (MPL-2.0, loaded from jsDelivr). Nothing is uploaded.
- Photos export at 1080 × 1440, videos at 1080 × 1920. Bump the `?v=` on both script tags when either shared file changes.
- Both pages share the picture controls: Fill covers the post, Above text covers only the part the text leaves clear, Show all fits the whole picture there. Size and position work in each. `placeMedia`, `clearArea` and `drawMedia` in `templates.js` do the work, and empty space is filled with a blurred copy or the template's colour.

## Viral
- `/viral/` holds templates made from ideas the user sends in ("add this to viral"). Every template must draw in three sizes: 1200 × 630, 1080 × 1440 and 1080 × 1920.
- `viral/templates.js` has the templates and sample text. Add one by pushing it to `TEMPLATES`, with its text in `VIRAL_SAMPLES` for all ten channels. `viral/engine.js` has the sizes, colours and shared pieces (badges lying on the floor, people seen from above, flying newspapers), and `viral/page.js` the controls. Channels, fonts and text fitting come from `thumbnail/engine.js`, so check Viral after changing that file, and bump `?v=` on its script tags.
- Club badges are read from the same browser store as Create. Draw ideas from scratch: no club crests, photos or other people's artwork in the repo.

## All Sizes, Cut-out and the thumbnail check
- `/sizes/` draws one headline and photo as a YouTube thumbnail, post, video or Story frame and Reel cover. The drawing is done by the real Create and Thumbnail code in two hidden frames (`create/templates/render.html`, `thumbnail/render.html`), so when a `?v=` changes on those scripts, change it in the frames too. Only templates that need nothing beyond a headline and tag are offered.
- `/cutout/` removes the background from a photo. `assets/cutout/cutout.js` is shared with Thumbnail and All Sizes: `find`, `apply`, the hand brush (`edit`), and passing a photo between pages (`send`, `take`, through IndexedDB and `?photo=1`).
- The model is IS-Net general use (`assets/cutout/isnet.onnx`, 46 MB, weights stored as 8-bit) from [DIS](https://github.com/xuebinqin/DIS), whose code is Apache 2.0; its DIS5K training photos have separate terms of use. It runs in the browser with onnxruntime-web (MIT, from jsDelivr) at 768 px and is kept in the browser's cache after the first download.
- `thumbnail/check.js` is the thumbnail check. It measures each piece of text at 168 px wide and looks for contrast, word count, the video length badge and the profile grid crop. The limits are working rules, set at the top of the file.

## Optimize and Audit (pages removed)
The Optimize and Audit pages were removed from Studio in December 2026. Their Worker endpoints are still deployed; the sections below up to "Studio brand system" describe those endpoints and the removed pages, and are kept for reference. The pages can be restored from Git history.

## Optimize checks

Optimize at `/optimize/` checks a single public URL or a draft. The lightweight Worker checks cover:
- On-page SEO: titles, descriptions, H1 and heading hierarchy, canonical and indexability signals, mobile viewport, content depth, Open Graph and X/Twitter cards.
- Technical SEO: robots.txt, WordPress sitemap variants (`sitemap.xml`, `sitemap_index.xml`, `wp-sitemap.xml`), canonical consistency, character encoding, redirects and HSTS.
- Structured data: JSON-LD syntax, Article/NewsArticle properties, author, publisher, publication/update dates and mainEntityOfPage.
- Content quality: visible content volume, paragraph structure, heading hierarchy and basic template/noise checks.
- Image SEO: alt attributes, dimensions, lazy-loading signals and image-format hints.
- Links: internal/external link counts, empty anchor names and missing href attributes.
- E-E-A-T / publisher transparency: author, publisher, publication/update dates and About/Contact/editorial-policy links.
- AI discovery: robots.txt, sitemap and optional llms.txt availability/content, alongside the existing AEO/GEO editorial heuristics.

The page works like PageSpeed Insights: enter a URL (or switch to Draft), and it shows four score gauges (SEO, Content, Trust & schema, AI visibility; for drafts: SEO, Answer engines, AI search), page details, a search preview, then each group's failed audits first and passed audits folded away. Scores are the share of checks passed: red 0–49, orange 50–89, green 90–100. `?url=` links straight to a report.

API endpoints:
- `POST /api/seo/url-audit` with `{"url":"https://example.com/article/"}` — extended single-page checks.

Multi-page audits live under Audit (`/audit/site/`).

Limitations: this is a focused native implementation inspired by SEOmator's audit categories, not a port of its complete 398-rule engine. Checks inspect server-delivered HTML and do not execute JavaScript. Link presence/anchor quality is measured, but destination availability is not tested. Core Web Virals, browser rendering, accessibility tree checks, mobile parity and render-time asset diagnostics are deliberately deferred. Scores are diagnostic heuristics, not search ranking or AI citation predictions.

## AI Crawler Audit
Studio includes an AI Search Visibility Audit at `/audit/` (legacy `/ai-visibility.html` redirects). It accepts any public HTTP/HTTPS website and runs 35 weighted checks across eight categories, including 17 representative AI/search crawler User-Agent probes, readable HTML, JSON-LD, discovery files, Answer Engine Optimisation (AEO) and Generative Engine Optimisation (GEO) signals. AEO checks cover question-led headings, concise answer blocks, FAQ structure, definitions and optional speakable hints. GEO checks cover author/publisher identity, publication dates, source citations, publisher transparency and entity context. These are page-level heuristics, not guarantees of AI citations or rankings.

The Worker exposes:
- `POST /api/ai-audit` with JSON body `{"url":"https://example.com"}`.
- `GET /api/seo/audit?url=...` as a backwards-compatible route.
- `GET /api/ai-audit/history?url=...` for D1-backed scan history. Each `/api/ai-audit` run is saved by the Worker itself.

Audit history and hashed-IP rate limits are stored in D1 when the existing `DB` binding is configured; the Worker creates their tables on first use. Without D1, the interface keeps recent history in the current browser and the Worker applies a best-effort per-isolate rate limit. Audits are limited to five requests per IP per hour when D1 is available. Each tool (single-page audit, site audit, SEO URL check, pre-publish check) has its own separate limit. Private/local hostnames, IP-literal destinations, non-standard ports and redirects are rejected to reduce SSRF risk.

Crawler checks use representative User-Agent headers and respect matching `robots.txt` disallow rules (a blocked probe is skipped). Results do not prove provider indexing, citation, ranking or future crawl behaviour. The scanner inspects server-delivered HTML and does not execute JavaScript. CORS is not authentication; protect the API Worker with Cloudflare Access and configure Cloudflare edge rate limiting for production.

## Graphics module
The graphics editor is part of Create (`/create/`; `/graphics.html` redirects there). Its Buffer integration uses `buffer-worker.js`, which needs the Studio write key.

## Expanded AI Search Visibility tools

The AI Audit suite now includes two additional workflows:

- `/audit/site/` — sitemap-based site audit. Discovers same-origin URLs from up to five sitemap files (including sitemap indexes), respects matching robots.txt rules when selecting pages, and audits up to 30 pages per run. The root page receives the 17 crawler probes and discovery-file checks; other pages receive content, metadata, structured-data, AEO and GEO checks. Results include aggregate category scores, page-level scores, skipped URLs and JSON export. This is a bounded sitemap sample, not an unrestricted website crawler.
- `/audit/prepublish/` — article draft checker. Accepts pasted plain text, Markdown or HTML plus headline, byline, publisher, canonical URL, publication date, source URLs and key entities. It checks headline length, opening clarity, headings, paragraph length, FAQ/question structure, entity coverage, author/publisher identity and source/date signals. It returns a suggested `NewsArticle` JSON-LD object and downloadable report. The draft is processed for the request and is not persisted by this endpoint; the checker does not verify facts or whether citations support individual claims.

Additional API endpoints:
- `POST /api/ai-audit/site` with `{"url":"https://example.com","max_pages":20}`. Maximum 30 pages; five site scans per IP per hour when D1 rate limiting is configured.
- `POST /api/ai-audit/prepublish` with JSON fields `title`, `content`, `author`, `publisher`, `url`, `published_at`, `source_urls` and `entities`. Rate limit: 20 checks per IP per hour when D1 rate limiting is configured.

All scores are heuristic diagnostics. They do not represent measured AI citations, ranking, provider indexing or fact verification.

## Advanced SEO tools in Optimize

The Optimize page includes publisher-oriented workflows inspired by the MIT-licensed [Claude SEO](https://github.com/AgriciDaniel/claude-seo) project. Studio keeps its own Cloudflare Pages + Worker architecture rather than importing the project's Claude Code runtime.

- **Content Brief:** creates article-format-specific outlines with reader intent, information gain, sourcing, E-E-A-T and internal-link requirements. It does not invent live SERP competitor data or search volumes.
- **E-E-A-T Review:** editorial presence checklist for first-hand reporting, author expertise, corroborating sources and publisher transparency. This is not a Google ranking score or verified reputation score.
- **Schema Lab:** generates JSON-LD for common article and publisher entities, and inspects JSON-LD blocks on a fetched public page. Property-level conformance and rich-result eligibility still require Schema.org Validator and Google's Rich Results Test.

- **International SEO:** inspects HTML hreflang tags for basic language/region format, duplicates, HTTPS, self-reference and x-default. Reciprocal return tags and alternate-page indexability are not verified yet.

The Worker exposes `POST /api/seo/public-resource` to retrieve bounded public text/HTML/JSON/XML resources for these tools. It uses the same public-target validation and redirect protections as other SEO fetches, has an independent rate limit, and does not accept arbitrary methods or private network destinations. This endpoint returns resource bodies to the Studio UI; do not use it to fetch authenticated/private content.

**Attribution and licence:** Claude SEO is MIT licensed. This integration uses adapted workflow concepts and limited implementation patterns, not its bundled local runtime. The MIT copyright and permission notice are retained in this documentation. Copyright (c) 2026 agricidaniel; original content and repository: https://github.com/AgriciDaniel/claude-seo.

## Studio brand system

- Product name: **Studio**.
- Official brand assets are in `/brand/`.
- Shared navigation and theme styles are in `/assets/studio/`.
- The header is built by `assets/studio/studio.js` from one list, so every page shows the same menu: Newsroom, Create, Thumbnail, Viral, All Sizes, Cut-out, Short Link. Short Link stays at `/share/`.
- The header scrolls away with the page. On phones, Create, Thumbnail, Viral and Cut-out keep only the picture at the top.
- Every page that takes a photo has a Paste button, wired with `StudioPaste.button()` in `assets/studio/studio.js`.
- Theme choices: System, Light and Dark, from the header button. The selection persists in the browser.
- Brand palette: lime `#B7D957`, near-black `#0B0B0D`, white `#FFFFFF`, warm light canvas `#F5F6F2`.
- The redesign does not change the current hostname, API hostname, route paths, Workers or D1 configuration. URL migration is a separate future phase.
