# BeyondCV

[Русская версия](README.ru.md) · **Live example: [nurkhan-iskendir.pages.dev](https://nurkhan-iskendir.pages.dev)**

**A personal site that does what a CV can’t.** Recruiters see the decisions behind your numbers, read real recommendations, download a clean two-page CV and book a call — and Google, Bing and AI search tools know the site is you.

You don’t fill in a template. Your AI assistant interviews you, stage by stage: send the CV and LinkedIn, pick the industries you want to be found for, tell the story of two or three decisions, choose a wordmark and an animation, connect your calendar. Then it builds, checks and publishes the site with you, and submits it to search engines.

![BeyondCV home page](docs/preview.png)

## What you get

- **Home that sells in ten seconds:** headline, industries with company logos on hover, a 15-second animation of how your kind of work happens (product, engineering, design, data or investment), scale numbers, three featured cases, recommendations.
- **Case pages:** context → what you learned → decision and what you gave up → result → lesson.
- **About:** photo, story, every company with logo, Gallup strengths, education, languages, talks, all LinkedIn recommendations with original and translation.
- **Book a call:** your Cal.com or Calendly link in the header, hero, contact page and footer.
- **CV PDF** in every language, two A4 pages, with clickable links back to the site and each case.
- **Bilingual by default** (any languages; English and Russian interface built in).
- **Search-ready:** unique titles and descriptions, canonical and hreflang, Person JSON-LD with your profiles, sitemap, robots, `llms.txt`, Open Graph previews, IndexNow on every deploy, a quality check that fails on broken links or missing tags.
- **No dependencies, no tracking, no framework.** Plain HTML, one CSS file, two small scripts. Free hosting on Cloudflare Pages.

## Start

You need [Node.js 20+](https://nodejs.org/), Chrome (for the PDF and previews) and an assistant that can run commands in a folder: Claude Code, Claude in the desktop app, or Codex.

```sh
git clone https://github.com/workiskendir-hue/BeyondCV.git
cd BeyondCV
node build.mjs && npm start        # fictional demo at http://127.0.0.1:4173
```

Then tell your assistant:

> Use the beyond-cv skill. Interview me and build my site.

Claude Code finds the skill in `.claude/skills/beyond-cv/`. For other assistants: “Read `.claude/skills/beyond-cv/SKILL.md` and follow it.”

The interview has 14 stages, and the assistant keeps a checklist in `private/progress.md`, so you can stop and continue later:

| # | Stage | You give | You get |
|---|---|---|---|
| 0 | Setup | languages | your own `me/` folder next to the demo |
| 1 | Sources | CV, LinkedIn PDF, recommendations, photo | a fact sheet with every unverified claim flagged |
| 2 | Positioning | target role, city, industries | hero, page titles and descriptions recruiters search for |
| 3 | Companies | roles, periods, what changed | company list with official logos |
| 4 | Cases | 2–4 decisions you can talk about | case pages with one honest metric each |
| 5 | Scale | numbers with sources | the metrics strip |
| 6 | Recommendations | LinkedIn texts | quotes, verbatim, with translations |
| 7 | Brand | name, colour, kind of work | wordmark, favicon, hero animation |
| 8 | Extras | Gallup, talks, side projects | strengths, approach and lab pages |
| 9 | Contact | links, Telegram, calendar | “Book a call” everywhere |
| 10 | Review | your approval | a site that passes `npm run check` |
| 11 | CV | — | two-page PDF per language, link previews |
| 12 | Publish | a yes, your sign-ins | `you.pages.dev` on HTTPS with analytics |
| 13 | Indexing | a yes, your sign-ins | Google Search Console, Bing, IndexNow |
| 14 | Links back | — | LinkedIn, job boards, Telegram pointing to the site |

## Commands

| | |
|---|---|
| `npm run setup -- --langs=ru,en` | create `me/profile.json` (first language at `/`) and `private/` |
| `node build.mjs` | build `dist/` from `me/` (or the example) |
| `npm start` | preview on http://127.0.0.1:4173 |
| `npm run check` | SEO, links, translations, leftovers from the example |
| `npm run cv` / `npm run og` | CV PDFs and 1200×630 preview images (needs Chrome) |
| `npm test` | build the example and run the checks |

Set `SITE_URL=https://you.pages.dev` before `build`, `cv` and `og` for absolute links.

## Privacy

Your raw material lives in `private/`, which git ignores. Only text you approved goes into `me/profile.json`. The assistant is told never to invent numbers or quotes, to leave out confidential figures and to ask before anything is published. Read your AI tool’s data settings before sharing documents with it. The public template never contains `me/`; your own copy should be a **private** repository.

## Files

```
build.mjs             generator
assets/               site.css, site.js, flow.js (hero animation)
lib/                  text helpers, interface strings, Chrome runner
scripts/              setup, serve, check, cv, og, test
example/              fictional profile (Maya Ellis) — do not edit for your site
me/                   your profile, photo, logos, CV (created by setup)
.claude/skills/beyond-cv/   the interview: SKILL.md + references
```

## Contributing

Run `npm test`. Use fictional data in examples and issues. New hero animations are welcome: add a role in `assets/flow.js` from the existing primitives.

[MIT](LICENSE)
