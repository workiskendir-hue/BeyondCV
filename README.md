# BeyondCV

[Русская версия](README.ru.md)

**This is my personal site, open-sourced.** Live: **[nurkhan-iskendir.pages.dev](https://nurkhan-iskendir.pages.dev)** · CV: [English PDF](https://nurkhan-iskendir.pages.dev/cv/Nurkhan-Iskendir-CV-EN.pdf) · [Russian PDF](https://nurkhan-iskendir.pages.dev/cv/Nurkhan-Iskendir-CV-RU.pdf)

I’m Nurkhan Iskendir, Chief Product Officer from Astana. I think this is what a personal site should look like in 2026: not a page with a photo and a list of jobs, but the decisions behind the numbers, real recommendations, a clean CV and one click to get in touch. Search engines and AI assistants should know it’s you.

I built it with Claude in a few evenings. If you like it, take it: your AI assistant will interview you and turn it into your site, step by step.

![The site’s home page](docs/preview.png)

## What’s inside

- **Home:** headline, industries that show company logos on hover, a 15-second animation of how a product team works, scale numbers, three decisions, recommendations.
- **Case pages** with chapters and small interactive diagrams.
- **About:** story, companies with logos, Gallup strengths, mentoring, talks, all LinkedIn recommendations with original and translation.
- **Approach** and **Lab** (side projects as stories with working demos).
- **CV PDF** in two languages, two A4 pages, generated from the same facts, with links back to the site.
- **Bilingual:** Russian at `/`, English at `/en/` (Kazakh prepared).
- **Search-ready:** titles and descriptions per page, canonical, hreflang, Person JSON-LD, sitemap, robots, `llms.txt`, Open Graph previews, IndexNow pings on every deploy.
- **No dependencies, no framework, no tracking scripts.** Plain Node generates static HTML. Free hosting on Cloudflare Pages, HTTPS included.

## Make it yours

You need [Node.js 20+](https://nodejs.org/), Chrome (for the CV PDF) and an assistant that can work in a folder: Claude Code, Claude in the desktop app, or Codex.

```sh
git clone https://github.com/workiskendir-hue/BeyondCV.git my-site
cd my-site
node build.mjs --preview     # open preview/index.html
```

Then tell the assistant:

> Use the beyond-cv skill. Interview me and turn this site into mine.

Claude Code finds the skill in `.claude/skills/beyond-cv/`. Other assistants: “Read `.claude/skills/beyond-cv/SKILL.md` and follow it.”

It goes stage by stage and keeps a checklist in `private/progress.md`, so you can stop and continue later:

| # | Stage | You give | You get |
|---|---|---|---|
| 1 | Sources | CV, LinkedIn PDF, recommendations, photo | a fact sheet with every unverified claim flagged |
| 2 | Positioning | target role, city, industries | hero, titles and descriptions recruiters search for |
| 3 | Companies | roles, periods, what changed | company list with official logos |
| 4 | Cases | 2–4 decisions you can talk about | case pages |
| 5 | Scale | numbers with sources | the metrics on the home page |
| 6 | Recommendations | LinkedIn texts | quotes, verbatim, with translations |
| 7 | Brand | your name, colour, kind of work | wordmark, favicon, the hero animation rewritten for your job |
| 8 | Extras | Gallup, talks, side projects | about, approach and lab pages |
| 9 | Contact | Telegram, email, calendar | contact page and a “Book a call” button (Cal.com) |
| 10 | Review | your approval | nothing of mine left (`npm run check:leftovers`) |
| 11 | CV | — | two-page PDF per language |
| 12 | Publish | a yes and your sign-ins | `your-name.pages.dev` on HTTPS with analytics |
| 13 | Indexing | a yes and your sign-ins | Google Search Console, Bing, IndexNow |
| 14 | Links back | — | LinkedIn, job boards and Telegram pointing to your site |

The assistant is told never to invent numbers, quotes or achievements, to keep confidential figures out, and to ask before anything is published. Your raw documents stay in `private/`, which git ignores. Make your copy a **private** repository.

## Commands

| | |
|---|---|
| `node build.mjs` | build `dist/` with clean URLs (deploy this) |
| `SITE_URL=https://you.pages.dev node build.mjs` | same, with canonical, sitemap and Open Graph links |
| `node build.mjs --preview` | `preview/` that opens straight from the folder |
| `node cv.mjs` | CV PDFs into `public/cv/` (needs Chrome) |
| `npm run check:leftovers` | lists anything of mine still in your copy |
| `npm run check:links` | checks external links |

## Licence

Code: MIT. The content — my texts, photos, CV, case stories and the recommendations written about me — is mine and the recommenders’, shown as an example. Replace it with yours; please don’t republish it as your own. Company logos belong to their owners.

If you build your site with BeyondCV, I’d love to see it: [LinkedIn](https://www.linkedin.com/in/nurkhan-iskendir/) · [Telegram](https://t.me/nonekhan).
