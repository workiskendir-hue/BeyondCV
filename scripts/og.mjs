// Link preview images (1200×630) for LinkedIn, Telegram, Slack: name, headline, role and photo.
//   node scripts/og.mjs   → me/img/og-en.png, og-ru.png (the site picks them up automatically)
import { readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { esc, makeL } from '../lib/text.mjs';
import { chrome } from '../lib/chrome.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIR = join(ROOT, process.env.PROFILE_DIR || (existsSync(join(ROOT, 'me/profile.json')) ? 'me' : 'example'));
const P = JSON.parse(readFileSync(join(DIR, 'profile.json'), 'utf8'));
const LANGS = P.site?.languages?.length ? P.site.languages : ['en'];
const L = makeL(LANGS);
const BASE = (process.env.SITE_URL || P.site?.url || '').replace(/\/$/, '');
const ACC = P.site?.accent || '#315cff';
const person = P.person || {};

for (const lang of LANGS) {
  const lines = [].concat(L(P.home?.headline, lang) || L(person.role, lang));
  const size = Math.max(...lines.map(l => l.length)) > 16 ? 64 : 76;
  const photo = person.photo ? `<div class="ph" style="background-image:url('${esc(person.photo)}')"></div>` : '';
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
html,body{margin:0;width:1200px;height:630px;overflow:hidden;background:#fff;font-family:"Inter","Geist",system-ui,-apple-system,"Segoe UI",Arial,sans-serif;color:#111214}
.t{position:absolute;left:72px;top:64px;right:${photo ? 520 : 72}px;bottom:56px;display:flex;flex-direction:column}
.n{font-size:30px;font-weight:600}.h{margin-top:auto;font-size:${size}px;line-height:1.04;font-weight:700;letter-spacing:-.035em}.h i{color:${ACC};font-style:normal}
.r{margin-top:auto;font-size:26px;color:#5b5f66}.u{font-size:21px;color:#8a8e95;margin-top:6px}
.ph{position:absolute;right:0;top:0;width:470px;height:630px;background-size:cover;background-position:center 30%}
</style></head><body><div class="t"><div class="n">${esc(L(person.name, lang))}</div><div class="h">${lines.map(esc).join('<br>')}<i>.</i></div><div class="r">${esc(L(person.role, lang))}${person.location ? ' · ' + esc(L(person.location, lang)) : ''}</div>${BASE ? `<div class="u">${esc(BASE.replace(/^https?:\/\//, ''))}</div>` : ''}</div>${photo}</body></html>`;
  const tmp = join(DIR, `.og-${lang}.html`);
  writeFileSync(tmp, html);
  const out = join(DIR, 'img', `og-${lang}.png`);
  chrome(['--window-size=1200,630', `--screenshot=${out}`, pathToFileURL(tmp).href]);
  rmSync(tmp);
  console.log(out.replace(ROOT + '/', ''));
}
