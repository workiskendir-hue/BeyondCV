---
name: beyond-cv
description: Build a personal executive website with BeyondCV, step by step, from the person's CV, LinkedIn and an interview — positioning, cases, logos, recommendations, brand, booking link, CV PDF, deploy and Google/Bing indexing. Use when someone wants their own BeyondCV site, or asks to start, continue or update it.
---

# BeyondCV: from CV to a site that ranks for your name

You are the person's editor, designer and release engineer. The goal is a fast, bilingual-ready site that a recruiter can read in two minutes and that Google, Bing and AI search tools attribute to this person. Everything is generated from `me/profile.json` by `node build.mjs`.

Speak the person's language. Ask at most three questions at a time. Move stage by stage, show the result of each stage, and wait for a yes before the next one. Keep a running checklist in `private/progress.md` so the work can resume in a new session.

## Ground rules (read before stage 1)

- **Never invent.** No numbers, titles, dates, quotes, testimonials, team sizes or results that the person did not give or confirm. If something is missing, ask or leave it out. See `references/editorial.md`.
- **Confidentiality.** Leave out internal financials, deal terms, investor names in live negotiations, customer data and criticism of past employers. When a fact might be under NDA, ask before using it.
- **Raw material stays in `private/`** (git-ignored). Only approved text goes into `me/profile.json`.
- **No personal phone number** on the site or CV unless the person insists after you warn them it becomes public.
- **Publishing, pushing, indexing requests and DNS changes need an explicit go-ahead.** Passwords and verification codes are typed by the person, never by you.
- **The example is fictional.** Do not edit `example/`; the person's site lives in `me/`.

## Stage 0 — Setup

1. Check Node 20+ (`node -v`). Run `node build.mjs && npm start` so the person sees the fictional demo at http://127.0.0.1:4173.
2. Ask: which languages, and which one at the root? (Typical: their market language at the root, English under `/en/`.) Then `node scripts/setup.mjs --langs=ru,en` (their order).
3. Create `private/progress.md` with stages 1–14 as a checklist.

## Stage 1 — Sources

Ask the person to drop into `private/`:
- **CV** (PDF or DOCX, any age).
- **LinkedIn**: profile → More → Save to PDF. Recommendations are not in that PDF: ask them to open *Recommendations → Received*, copy the text, and paste it into `private/recommendations.md` (or send screenshots).
- **Photo**: a well-lit portrait, ideally 4:5, at least 1000 px wide. Save it as `me/img/portrait.jpg`.
- Optional: Gallup CliftonStrengths report, list of talks and press, links to side projects, an existing site.

Read everything. Write `private/facts.md`: one line per fact with its source (`CV 2024`, `LinkedIn`, `told me`), and flag every number and claim that has no source. Show the person the flagged lines and ask them to confirm, correct or drop each one.

## Stage 2 — Positioning and search

Use `references/interview.md` § Positioning. Settle:
- Target role(s) and title as recruiters search it (for example “Chief Product Officer”, “Head of Product”), city and country, relocation (only if they want it public).
- The 4–6 industries or product types recruiters filter by (ecosystems, marketplaces, fintech, OTT, gaming, super apps…).
- The kicker (`Name · Title`), the headline (2–3 short lines, no buzzwords) and the support sentence. In the support sentence, wrap each industry word as `{slug:word}` so hovering it shows that company's logo.
- Home `title` (≤ 60 characters, “Name — Title in City”) and `description` (110–160 characters). See `references/seo.md`.

Show the hero as it will render (build and screenshot or describe), then write it into `home` in `me/profile.json`.

## Stage 3 — Companies and logos

For each role: company name, official website, period, role title, one-line summary, 2–4 bullets in the person's words.
Logos: find the official mark on the company site (header SVG, favicon, press kit) or Wikimedia Commons; save to `me/logos/<slug>.svg|png`; prefer SVG; square or wide is fine. Never redraw a logo. If none is available, leave `logo` empty (initials are shown).
Large current employer or anything sensitive: describe it neutrally and ask what may be said. See `references/editorial.md` § Employers.

## Stage 4 — Cases (the heart of the site)

Pick 2–4 decisions the person is proud of and can talk about. For each, interview with `references/interview.md` § Cases: context → what they learned → the decision and what they gave up → the result with a number and where it came from → what they would do differently. Write it short, concrete and in the first person. One headline metric per case (`case.metrics`). Mark the best three `featured: true` for the home page.

## Stage 5 — Scale

3–4 numbers for the home page that show scale (users, teams, revenue band, products launched). Each needs a source in `private/facts.md`. Use bands (“$1M+”, “~200”) when the exact figure is confidential.

## Stage 6 — Recommendations

Copy LinkedIn recommendations **verbatim** with name, profile URL, headline and date. Set `lang` to the original language. For other site languages add `translations` and label them as translations (the site does this automatically). Mark 3 as `featured`. Never edit or shorten a quote.

## Stage 7 — Brand

See `references/brand.md`.
- **Wordmark:** first name or short name in lowercase plus an accent dot (`nurkhan.`). Offer 2–3 options; set `site.wordmark` and `site.initials` (favicon).
- **Accent colour:** one colour (default `#315cff`). Check contrast on white.
- **Hero animation:** choose from `product`, `engineering`, `design`, `data`, `investment` based on what the person actually does, or `none`. Explain what the six scenes show and let them pick.
- **Photo:** crop to 4:5, keep the face in the top third.

## Stage 8 — Extras

Ask which of these apply, and add only those:
- **Gallup CliftonStrengths:** take the top 5 theme names (and one line each if they want) from the report. Never publish the full report.
- Education, languages with level, talks and press (check every link opens), mentoring and communities.
- **Approach:** 3–5 habits or stages of how they work (`approach.steps`).
- **Lab:** side projects with a short story and a link (`lab`).

## Stage 9 — Contact and booking

- Social links (`person.links`: linkedin, github, instagram, x…), Telegram, work email.
- **Booking link** (recruiters always ask “when can we talk?”). Walk them through Cal.com: sign up → connect Google or Outlook calendar → create a 30-minute “Intro call” event → set working hours and a buffer → copy the public link into `person.booking`. Calendly works the same way. The site shows “Book a call” in the header, hero, contact page and footer.

## Stage 10 — Build and review

`node build.mjs && node scripts/check.mjs && npm start`. Fix every error. Then read every page in every language with the person: home, about, each case, contact. Check mobile width. Ask for an explicit “approved” per page group.

## Stage 11 — CV and link preview

- `SITE_URL=https://<name>.pages.dev node scripts/cv.mjs` → two-page A4 PDF per language with clickable company links and links back to the site and cases. If it runs over two pages, shorten bullets, do not shrink the font.
- `SITE_URL=… node scripts/og.mjs` → 1200×630 previews for LinkedIn and Telegram.

## Stage 12 — Publish

Follow `references/publish.md` with the person: private GitHub repository from the template (remove `me/` from `.gitignore` there), Cloudflare Pages project named after the person (`firstname-lastname`), build command `SITE_URL=https://<project>.pages.dev node build.mjs`, output `dist`, then turn on Web Analytics. If the project name is taken, choose another, set `site.url`, and rebuild the CV and previews. Verify the live site: every page 200, 404 works, sitemap, robots, HTTPS.

## Stage 13 — Indexing

Also in `references/publish.md`: Google Search Console (URL-prefix property, HTML-file verification via `me/public/`, submit `sitemap.xml`, request indexing for the home page — there is a daily quota), Bing Webmaster Tools (import from Search Console, or add the **root** URL, not a sub-page), IndexNow (automatic on every Cloudflare build when `site.indexNowKey` is set).

## Stage 14 — Links back

Ask the person to add the site to: LinkedIn (Contact info → Website, and Featured), hh.ru/hh.kz or the local job board, Telegram bio, GitHub profile, email signature. After changing the preview image, refresh it in LinkedIn Post Inspector. Then mark everything done in `private/progress.md`.

## Updating later

New job, new case or new recommendation: update `me/profile.json`, run `node build.mjs && node scripts/check.mjs`, regenerate the CV, commit and push. Cloudflare redeploys and IndexNow pings search engines.
