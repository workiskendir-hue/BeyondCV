# Publishing / Публикация

1. Build locally with node build.mjs. Open dist/index.html, follow the case links and try Save CV → Save as PDF. Use the browser print dialog with headers and footers off.
2. Read [the privacy checklist](privacy.md). Upload only the contents of dist/ to a static host such as Cloudflare Pages Direct Upload. Never upload the project root. Keep the site local if approval is pending.
3. Set url in profile.json to the final HTTPS address including any subdirectory. Rebuild and redeploy. Verify robots.txt, sitemap.xml, language links and case pages on the final host. Without url, previews request no indexing. The fictional demo always requests no indexing.
4. Repeat after each edit. A build from the public Git repository alone produces the demo because profile.json is intentionally ignored.

Соберите сайт командой node build.mjs. Откройте dist/index.html и проверьте обе версии, кейсы и печать. После [проверки данных](privacy.md) загрузите только содержимое dist/ на статический хостинг. Укажите выданный адрес HTTPS в поле url, пересоберите сайт и загрузите повторно. Если подключить публичный репозиторий напрямую, на хостинге появится демо.
