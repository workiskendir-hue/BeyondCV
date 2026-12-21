# Search and AI visibility

The build already produces: unique titles and descriptions, canonical and hreflang links, a single Person/WebSite/WebPage JSON-LD graph with `sameAs` links to the person’s profiles, breadcrumbs on case pages, `sitemap.xml` with language alternates, `robots.txt`, `llms.txt`, a 404 page, `rel="me"` links to social profiles, and Open Graph tags with a 1200×630 image. Check them in the built pages before publishing.

## Titles (≤ 60 characters)
- Home: `Name — Title in City`.
- About: `Name — experience, projects and recommendations`.
- Case: `What changed — Company · Name` (the build drops the company if it gets too long).

## Descriptions (110–160 characters)
State who, what and where, plus one proof point. Each page has its own.

## Keywords
Use the words recruiters search with, in the language of each page: the target title, the industries (marketplaces, fintech, e-commerce, OTT, gaming, super apps), the city. Put them naturally in the support sentence, the about intro and company summaries. Never stuff.

## Entity signals
- Social links in `content/site.mjs` → `sameAs` in JSON-LD and `rel="me"` links. Include LinkedIn and every public profile.
- The same name spelling everywhere: site, LinkedIn, CV, GitHub.
- Links back from LinkedIn (Website + Featured), job boards, Telegram, GitHub.

## After launch
- Google Search Console: submit the sitemap; request indexing for the home page (daily quota, retry next day if refused).
- Bing Webmaster Tools: import from Search Console. Bing feeds ChatGPT search and Copilot.
- IndexNow pings Bing and Yandex on every Cloudflare build when `indexNowKey` is set in `content/site.mjs`.
- After 2–3 weeks, read the Search Console queries and adjust wording.
