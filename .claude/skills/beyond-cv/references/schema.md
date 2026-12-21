# me/profile.json field guide

Any text field can be a plain string (same in every language) or an object by language: `{ "en": "…", "ru": "…" }`. Lists of paragraphs or lines are arrays. Paths are relative to `me/`. See `example/profile.json` for a full, fictional profile.

## site
| field | meaning |
|---|---|
| `url` | Live address, e.g. `https://maya-ellis.pages.dev`. Needed for sitemap, canonical and Open Graph. `SITE_URL` overrides it at build time. |
| `languages` | e.g. `["ru","en"]`. The first one is served at `/`, the others at `/<code>/`. |
| `accent` | One hex colour. |
| `animation` | `product`, `engineering`, `design`, `data`, `investment` or `none`. |
| `wordmark`, `initials` | Logo text (`nurkhan` → `nurkhan.`) and favicon letters. |
| `indexNowKey` | Random hex created by setup; enables IndexNow pings from Cloudflare builds. |
| `headExtra` | Optional raw HTML added to the home page `<head>` (for example a verification meta tag). |

## person
`name`, `role`, `location`, `photo` (`img/portrait.jpg`), `email`, `telegram` (`@handle` or URL), `booking` (Cal.com or Calendly URL), `cv` (optional; otherwise `cv/*-CV-<LANG>.pdf` from `scripts/cv.mjs` is used), `links` (`linkedin`, `github`, `instagram`, `x`, `youtube`, `medium`, `behance`, `dribbble`, `substack`…).

## home
`title` (≤ 60 chars), `description` (110–160), `kicker`, `headline` (array of 2–3 lines), `support` (one sentence; `{slug:word}` marks an industry word that shows a logo), optional `decisionsTitle`, `decisionsLead`.

## industries
Object keyed by slug used in `home.support`: `{ "name": "Mycar", "logo": "logos/mycar.svg", "note": "Car marketplace" }`.

## metrics
Array of `{ "value": "4M+", "label": "…", "note": "optional source or period" }`. 3–4 items.

## companies (newest first)
`slug`, `name`, `url`, `logo`, `period`, `role`, `summary`, `bullets` (array), optional `case`:
`featured`, `title`, `description`, `metrics` (array of value/label), `context`, `research`, `decision`, `result`, `lesson`, optional `body` (markdown for longer stories). A company with a case gets a page at `/work/<slug>/`.

## recommendations
`name`, `url`, `headline`, `date`, `lang` (original language), `text` (verbatim), `translations` (`{ "ru": "…" }`), `featured`.

## about
`title`, `description`, `intro` (array of paragraphs).

## approach (optional page)
`title`, `description`, `intro`, `steps`: array of `{ title, text }` (text accepts markdown).

## lab (optional page) and labIntro
Array of `{ slug, title, summary, description, url, body }` (body is markdown: `##`, lists, tables, links).

## strengths
`source` (e.g. `Gallup CliftonStrengths`), `note`, `top`: array of `{ name, text }`.

## education, languages, talks, mentoring
`education`: `{ school, degree, years, url }`. `languages`: `{ name, level }`. `talks`: `{ title, where, date, url }`. `mentoring`: `{ title, years, url }`.

## contact
`title`, `description`, `intro`.

## cvSummary
Optional summary paragraph for the PDF CV (defaults to `home.description`).

## Files in me/
`img/` (portrait, og images), `logos/`, `cv/` (PDFs), `public/` (copied to the site root as is: verification files, your own favicon.svg).
