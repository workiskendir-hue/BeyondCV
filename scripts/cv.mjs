// CV as a two-page A4 PDF in every site language, built from the same profile as the site.
//   node scripts/cv.mjs            → me/cv/<Name>-CV-EN.pdf, …-RU.pdf (the site links them automatically)
//   SITE_URL=https://you.pages.dev node scripts/cv.mjs   adds clickable links back to your site and cases
// Needs a local Chrome, Chromium or Edge (no npm packages).
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { esc, makeL, inline, plain, slugify } from '../lib/text.mjs';
import { ui as uiFor } from '../lib/ui.mjs';
import { chrome } from '../lib/chrome.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIR = join(ROOT, process.env.PROFILE_DIR || (existsSync(join(ROOT, 'me/profile.json')) ? 'me' : 'example'));
const P = JSON.parse(readFileSync(join(DIR, 'profile.json'), 'utf8'));
const LANGS = P.site?.languages?.length ? P.site.languages : ['en'];
const L = makeL(LANGS);
const BASE = (process.env.SITE_URL || P.site?.url || '').replace(/\/$/, '');
const ACC = P.site?.accent || '#315cff';
const person = P.person || {};
const NAMES = { linkedin: 'LinkedIn', github: 'GitHub', instagram: 'Instagram', x: 'X', youtube: 'YouTube', medium: 'Medium', behance: 'Behance', dribbble: 'Dribbble', substack: 'Substack' };
const link = (u, t) => `<a href="${esc(u)}">${t}</a>`;
const page = (lang, path) => BASE ? BASE + (lang === LANGS[0] ? '' : '/' + lang) + '/' + path : '';

const H = {
  en: { summary: 'Summary', exp: 'Experience', edu: 'Education', lang: 'Languages', str: 'Strengths', more: 'More', case: 'Case on the site →', site: 'Full portfolio, cases and recommendations' },
  ru: { summary: 'Кратко', exp: 'Опыт', edu: 'Образование', lang: 'Языки', str: 'Сильные стороны', more: 'Ещё', case: 'Кейс на сайте →', site: 'Полное портфолио, кейсы и рекомендации' }
};

function html(lang) {
  const h = H[lang] || H.en, t = uiFor(lang);
  const name = L(person.name, lang);
  const tg = person.telegram ? (person.telegram.startsWith('http') ? person.telegram : 'https://t.me/' + person.telegram.replace(/^@/, '')) : '';
  const contacts = [
    L(person.location, lang) && esc(L(person.location, lang)),
    person.email && link('mailto:' + person.email, esc(person.email)),
    tg && link(tg, 'Telegram'),
    ...Object.entries(person.links || {}).filter(([, u]) => u).map(([k, u]) => link(u, esc(NAMES[k] || k))),
    BASE && link(page(lang, ''), esc(BASE.replace(/^https?:\/\//, '')))
  ].filter(Boolean).join(' · ');
  const summary = L(P.cvSummary, lang) || plain(L(P.home?.description, lang));
  const jobs = (P.companies || []).map(c => {
    const bullets = L(c.bullets, lang) || [];
    return `<div class="job"><div class="jh"><b>${c.url ? link(c.url, esc(c.name)) : esc(c.name)}</b><span>${esc(L(c.period, lang) || '')}</span></div>
<div class="jr">${esc(L(c.role, lang))}${c.summary ? ` — ${inline(L(c.summary, lang))}` : ''}</div>
${bullets.length || c.case ? `<ul>${bullets.map(b => `<li>${inline(b)}</li>`).join('')}${c.case && BASE ? `<li class="cl">${esc(L(c.case.title, lang))}. ${link(page(lang, `work/${c.slug}/`), h.case)}</li>` : ''}</ul>` : ''}</div>`;
  }).join('');
  const st = P.strengths?.top?.length ? `<div><h3>${h.str}</h3><p>${P.strengths.top.map(x => esc(L(x.name, lang))).join(', ')}${P.strengths.source ? ` <span class="m">(${esc(P.strengths.source)})</span>` : ''}</p></div>` : '';
  const edu = (P.education || []).length ? `<div><h3>${h.edu}</h3>${P.education.map(e => `<p><b>${esc(L(e.school, lang))}</b><br>${esc(L(e.degree, lang))}${e.years ? ` · ${esc(e.years)}` : ''}</p>`).join('')}</div>` : '';
  const langs = (P.languages || []).length ? `<div><h3>${h.lang}</h3><p>${P.languages.map(x => `${esc(L(x.name, lang))}${x.level ? ` (${esc(L(x.level, lang))})` : ''}`).join(', ')}</p></div>` : '';
  const extra = [...(P.mentoring || []).map(x => `${esc(L(x.title, lang))}${x.years ? ` · ${esc(x.years)}` : ''}`), ...(P.talks || []).map(x => `${esc(L(x.title, lang))}${x.where ? ` · ${esc(L(x.where, lang))}` : ''}`)];
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${esc(name)} — CV</title><style>
@page{size:A4;margin:14mm 15mm}
*{box-sizing:border-box}body{margin:0;font:9.6pt/1.42 "Inter","Geist",system-ui,-apple-system,"Segoe UI",Arial,sans-serif;color:#111214}
a{color:inherit;text-decoration:none;border-bottom:1px solid #c9ccd2}
header{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;padding-bottom:10px;border-bottom:2px solid #111214}
h1{font-size:24pt;letter-spacing:-.03em;margin:0;line-height:1}h1 i{color:${ACC};font-style:normal}
.role{font-size:11.5pt;margin-top:4px}.ct{font-size:8.6pt;color:#44474d;text-align:right;max-width:58%}
h2{font-size:8.4pt;text-transform:uppercase;letter-spacing:.09em;color:${ACC};margin:14px 0 6px}
h3{font-size:8.4pt;text-transform:uppercase;letter-spacing:.08em;color:#5b5f66;margin:0 0 4px}
.sum{font-size:10.2pt;margin:10px 0 0}
.job{margin:0 0 9px;break-inside:avoid}.jh{display:flex;justify-content:space-between;font-size:10.4pt}.jh span{color:#5b5f66;font-size:9pt}
.jr{color:#33363b;margin:1px 0 3px}ul{margin:0;padding-left:13px}li{margin:1.5px 0}li::marker{color:${ACC}}.cl{color:#5b5f66}
.cols{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:12px;break-inside:avoid}.cols p{margin:0 0 5px}.m{color:#5b5f66}
footer{margin-top:14px;padding-top:8px;border-top:1px solid #e3e5e8;font-size:8.6pt;color:#5b5f66}
</style></head><body>
<header><div><h1>${esc(name)}<i>.</i></h1><div class="role">${esc(L(person.role, lang))}</div></div><div class="ct">${contacts}</div></header>
${summary ? `<p class="sum">${esc(summary)}</p>` : ''}
<h2>${h.exp}</h2>${jobs}
<div class="cols">${edu}${langs}${st}</div>
${extra.length ? `<h2>${h.more}</h2><p>${extra.join(' · ')}</p>` : ''}
${BASE ? `<footer>${h.site}: ${link(page(lang, ''), esc(BASE.replace(/^https?:\/\//, '')))}</footer>` : ''}
</body></html>`;
}

mkdirSync(join(DIR, 'cv'), { recursive: true });
for (const lang of LANGS) {
  const tmp = join(DIR, `.cv-${lang}.html`);
  writeFileSync(tmp, html(lang));
  const file = `${slugify(L(person.name, 'en') || L(person.name, LANGS[0])).replace(/(^|-)(\w)/g, (m, a, b) => a + b.toUpperCase()) || 'CV'}-CV-${lang.toUpperCase()}.pdf`;
  const out = join(DIR, 'cv', file);
  chrome([`--print-to-pdf=${out}`, pathToFileURL(tmp).href]);
  rmSync(tmp);
  const pages = (readFileSync(out, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  console.log(`${out.replace(ROOT + '/', '')}: ${pages} page${pages === 1 ? '' : 's'}${pages > 2 ? '  ← longer than two pages, shorten bullets' : ''}`);
}
if (!BASE) console.log('Tip: run with SITE_URL=https://… to add links back to your site.');
