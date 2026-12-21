# Where everything lives

| What | File |
|---|---|
| Name, contacts, socials, location, CV paths, IndexNow key, footer template link | `content/site.mjs → site` |
| Languages (root language has `dir: ''`), interface strings | `content/site.mjs → locales, ui` |
| Hero: kicker, headline, support sentence with `{slug:word}` industries, home title/description | `content/v13.mjs → hero` |
| Logos shown when hovering an industry word | `content/v13.mjs → industryLogos` + `public/logos/` |
| Scale numbers on the home page | `content/v13.mjs → scale` |
| Three featured decisions on the home page | `content/v13.mjs → decisions` |
| About header, intro paragraphs, mentoring intro | `content/v13.mjs → aboutHead, aboutIntro, mentoringIntro` |
| Approach page (directions, delivery, pulse, people) | `content/v13.mjs → approach2`, `content/pages.mjs → approach`, `content/ru.mjs → ruApproach` |
| Case page titles and descriptions | `content/v13.mjs → caseTitles` |
| Companies, roles, periods, metrics, products | `content/companies.mjs → companies, otherRoles` |
| Case stories (chapters) and data for interactive blocks | `content/cases.mjs → cases, viz` (Russian versions in `content/ru.mjs → ruCases`) |
| Other page texts (home extras, about, lab page) | `content/pages.mjs`, `content/en.mjs`, `content/ru.mjs`, `content/ru-extra.mjs` |
| English phrase overrides used when building /en/ | `content/en-dict.mjs` |
| LinkedIn recommendations (verbatim), translations, order | `content/recommendations.mjs`, `content/recs-ru.mjs` |
| Gallup CliftonStrengths | `content/gallup.mjs` |
| Lab posts (Markdown with a header) | `content/lab/*.md` (`_template.md` shows the format) |
| Kazdream-style long HTML case | `content/kazdream-*.html` (delete or replace) |
| CV text and PDF generator | `cv.mjs` → `public/cv/*.pdf` |
| Design system (colours, type, spacing) | `assets/styles.css` (`--acc` is the accent) |
| Interactions (popovers, tabs, recommendations, demos) | `assets/main.js` |
| Hero animation (six scenes) | `assets/flow.js` |
| Binary logo animation (optional, `?viz=bits`) | `assets/bits.js` |
| Page templates, SEO, JSON-LD, sitemap, llms.txt, IndexNow | `build.mjs` |
| Photos, previews, recommender photos | `public/img/` |
| Favicon, security headers | `public/favicon.svg`, `public/_headers` |
| Lab Markdown parser | `lib/lab.mjs` |

## Commands
- `node build.mjs` → `dist/` with clean URLs (deploy this). `SITE_URL=https://… node build.mjs` for canonical, sitemap and Open Graph.
- `node build.mjs --preview` → `preview/` that opens from a folder (links end in index.html).
- `node cv.mjs` → CV PDFs (needs Chrome).
- `npm run check:leftovers` → lists any of Nurkhan's names, contacts or companies still in the content.
- `node scripts/check-links.mjs` → checks external links.
