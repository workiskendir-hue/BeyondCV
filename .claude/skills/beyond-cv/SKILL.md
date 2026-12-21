---
name: beyond-cv
description: Turn this repository (Nurkhan Iskendir's live site) into the user's own personal executive site, step by step — interview from CV and LinkedIn, rewrite the content files, logos, cases, recommendations, hero animation, booking link, CV PDF, deploy to Cloudflare Pages and index in Google and Bing. Use when someone wants a site like this one, or asks to start, continue or update theirs.
---

# BeyondCV: make this site yours

This repository is a real, working site: **nurkhan-iskendir.pages.dev**. The person cloned it because they want the same thing for themselves. Your job is to replace Nurkhan's content with theirs, stage by stage, keeping the design, structure and quality. Read `references/file-map.md` first: it says which file holds what.

Speak the person's language. Ask at most three questions at a time. After each stage, build, show the result (screenshot or local preview) and wait for a yes. Keep a checklist in `private/progress.md` so work can resume in another session.

## Ground rules

- **Never invent.** No numbers, titles, dates, quotes, team sizes or results the person did not give or confirm. Missing → ask or leave out. See `references/editorial.md`.
- **Confidentiality.** No internal financials, deal terms, live negotiations, customer data, criticism of employers, or personal phone number.
- **Raw sources stay in `private/`** (git-ignored). Only approved text goes into `content/`.
- **Nothing of Nurkhan's may remain** in the final site: texts, photos, logos, recommendations, CV, Lab posts, verification files, IndexNow key, analytics. `npm run check:leftovers` lists what is left.
- **Publishing, pushing, search-engine submissions and DNS need an explicit go-ahead.** The person signs in and types passwords and codes.
- Keep the design. Change layout only if the person asks.

## Stage 0 — Setup
1. `node -v` (20+). `node build.mjs --preview` and open `preview/index.html`, or `npx serve dist` after `node build.mjs`. Show the person the original so they know the target.
2. Ask which languages and which one at the root (`content/site.mjs → locales`: the one with `dir: ''`).
3. Create `private/` and `private/progress.md` with stages 1–14.

## Stage 1 — Sources
Ask for, into `private/`: the CV (any format); the LinkedIn PDF (profile → More → Save to PDF); LinkedIn recommendations copied as text (Recommendations → Received); a portrait photo (4:5, ≥ 1000 px); optionally the Gallup CliftonStrengths report, talks and press links, side projects.
Read everything and write `private/facts.md`: one fact per line with its source. Flag every number without a source and go through the flags with the person.

## Stage 2 — Positioning and hero
Interview (`references/interview.md` § Positioning): target title as recruiters search it, city, the 4–6 industries to be found for, and the company that proves each.
Then rewrite `content/v13.mjs → hero` (kicker, headline lines, support sentence with `{slug:word}` industry words), `industryLogos`, home `title` and `description` (≤ 60 and 110–160 characters, see `references/seo.md`), and `content/site.mjs` (name, email, Telegram, LinkedIn, GitHub, Instagram, location, CV paths).

## Stage 3 — Companies and logos
Rewrite `content/companies.mjs` (one entry per company: name, url, period, role, sector, summary, metrics, products) and `otherRoles`. Logos: official files only (company site header or favicon, press kit, Wikimedia Commons) into `public/logos/<slug>.svg|png`. Never redraw a logo.

## Stage 4 — Cases
2–4 decisions, interviewed with `references/interview.md` § Cases (context → what they learned → decision and what they gave up → result with a source → lesson). Write them into `content/cases.mjs` (chapters; interactive `viz` blocks are optional — remove Nurkhan's ones or build simple equivalents from the person's own facts) and `content/v13.mjs → caseTitles, decisions`.

## Stage 5 — Scale
`content/v13.mjs → scale`: 3–4 numbers with sources. Bands when exact figures are confidential.

## Stage 6 — Recommendations
`content/recommendations.mjs`: verbatim text, name, profile URL, headline, date. Translations in `content/recs-ru.mjs` (or the second language), labelled as translations; order and featured ones in `recOrder`. Photos of recommenders only if the person has them and the right to use them; otherwise remove `public/img/people/`.

## Stage 7 — Brand and animation
- Wordmark (`nurkhan.` in `build.mjs` header and footer, and `public/favicon.svg`): the name people use, lowercase, plus the accent dot. Offer 2–3 options.
- Accent colour: `--acc` in `assets/styles.css`.
- Hero animation `assets/flow.js`: six scenes of product work (research → roadmap → sprint → release → metrics → support). Ask what the person does and rewrite the scene labels and contents for their work (engineering: design doc → code review → CI/CD → monitoring; design: research → wireframe → prototype → test → handoff; data: question → SQL → dashboard → experiment → decision; investment: market → pipeline → due diligence → committee → deal → portfolio). The binary-logo canvas `assets/bits.js` shows the companies' logos made of 0 and 1; update its logo list or keep it off (it runs only with `?viz=bits`).
- Photos: `public/img/portrait.jpg`, `about.jpg`; remove Nurkhan's other images.

## Stage 8 — About, approach, extras
`content/v13.mjs → aboutHead, aboutIntro, approach2`, `content/pages.mjs` and `content/ru.mjs`/`content/en.mjs`/`content/ru-extra.mjs` texts, `content/gallup.mjs` (top themes only; never the full report; delete the section if there is no report), education, languages, mentoring and talks.
Lab: delete Nurkhan's posts in `content/lab/` (keep `_template.md`) and write the person's own, or hide the Lab in navigation if they have none.

## Stage 9 — Contact and booking
Telegram, email, socials in `content/site.mjs`. **Booking link** for recruiters: walk them through Cal.com (sign up → connect Google/Outlook calendar → 30-minute “Intro call” → working hours → copy link), add `booking` to `content/site.mjs` and a “Book a call” button next to the Telegram button in the header, hero and contact page. Keep the footer link “I want a site like this” pointing to BeyondCV, or remove it if the person prefers.

## Stage 10 — Build and review
`node build.mjs` and `node build.mjs --preview`. Run `npm run check:leftovers` until it prints nothing. Read every page in every language with the person, on desktop and mobile width. Get an explicit “approved”.

## Stage 11 — CV and previews
Rewrite the facts in `cv.mjs` (it holds the CV text and job list), then `SITE_URL=https://<project>.pages.dev node cv.mjs` → `public/cv/*.pdf`, exactly two A4 pages (cut words, not font size). Create link previews `public/img/og-ru.jpg`, `og-en.jpg` (1200×630: name, headline, role, photo).

## Stage 12 — Publish
`references/publish.md`: private GitHub repository, Cloudflare Pages project `firstname-lastname`, build command `SITE_URL=https://<project>.pages.dev node build.mjs`, output `dist`, Web Analytics on. If the name is taken pick another and rebuild CV and previews.

## Stage 13 — Indexing
Google Search Console (URL-prefix property, HTML-file verification into `public/`, sitemap, request indexing — daily quota), Bing Webmaster Tools (import from Google, root URL only), IndexNow (new key in `content/site.mjs → indexNowKey` and `public/<key>.txt`).

## Stage 14 — Links back
LinkedIn (Website + Featured), job boards, Telegram bio, GitHub profile, email signature; refresh the LinkedIn preview with Post Inspector. Mark everything done in `private/progress.md`.
