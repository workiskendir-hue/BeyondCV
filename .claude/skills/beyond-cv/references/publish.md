# Publish and index (step by step)

Do each step only after the person says go. They sign in and type passwords and codes themselves.

## 1. Private repository
1. On GitHub, open the BeyondCV template and choose **Use this template → Create a new repository**, visibility **Private**, name `<firstname>-site`.
2. In that copy, delete the line `me/` from `.gitignore` so the profile is deployed. `private/` stays ignored.
3. Commit `me/` and push.

## 2. Cloudflare Pages (free, HTTPS, fast in most regions)
1. dash.cloudflare.com → Workers & Pages → Create → Pages → **Import an existing Git repository**. Allow the Cloudflare app access to that one repository only.
2. Project name: `firstname-lastname` → the address becomes `firstname-lastname.pages.dev`. If the name is taken, Cloudflare shows a suffix; choose a different name instead.
3. Build command: `SITE_URL=https://<project>.pages.dev node build.mjs`. Output directory: `dist`. Save and deploy.
4. Set `site.url` in `me/profile.json` to the same address, regenerate `node scripts/cv.mjs` and `node scripts/og.mjs`, commit, push.
5. Project → Metrics → **Web Analytics → Enable** (no cookie banner needed). It applies from the next deploy.
6. Check the live site: home, about, a case, contact, `/sitemap.xml`, `/robots.txt`, a missing page returns 404.

GitHub Pages and Netlify also work: publish `dist/` with the same build command.

## 3. Google Search Console
1. search.google.com/search-console → Add property → **URL prefix** → `https://<project>.pages.dev/`.
2. Verification: **HTML file**. Save the downloaded `google….html` into `me/public/`, build, push, wait a minute, press Verify. Cloudflare serves it without `.html`; Google accepts the redirect. If not, use the HTML-tag method and add the tag through `site.headExtra` (see schema.md).
3. Sitemaps → submit `sitemap.xml`.
4. URL inspection → home page → **Request indexing**. If it says the quota is exceeded, try again tomorrow; the sitemap already covers everything.

## 4. Bing Webmaster Tools
1. bing.com/webmasters → **Import from Google Search Console** (fastest), or add the site by its **root** URL (`https://<project>.pages.dev/`, not `/about/`).
2. If verifying by file, save `BingSiteAuth.xml` into `me/public/`, build, push, verify.
3. Sitemaps → submit `https://<project>.pages.dev/sitemap.xml`.

## 5. IndexNow
`node scripts/setup.mjs` puts a random `site.indexNowKey` in the profile. The build publishes the key file and, on every Cloudflare production build, sends all page URLs to IndexNow (Bing, Yandex, Seznam, Naver). The build log shows `IndexNow: 200` or `202`.

## 6. Links back
LinkedIn: Contact info → Website; Featured → Link. Job boards (hh, Indeed), Telegram bio, GitHub profile, email signature. After updating the preview image, run the URL through linkedin.com/post-inspector.

## Own domain later
Buy the domain, Cloudflare Pages → Custom domains → add it. Then change `site.url`, rebuild the CV and previews, push, and add the new domain as a property in Search Console and Bing.
