// Quality gate for dist/ and the profile: SEO basics, broken links, translations, leftovers from the example.
//   node scripts/check.mjs      (run after node build.mjs; exits with code 1 on errors)
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isLocalized } from '../lib/text.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, process.env.OUT_DIR || 'dist');
const DIR = join(ROOT, process.env.PROFILE_DIR || (existsSync(join(ROOT, 'me/profile.json')) ? 'me' : 'example'));
const P = JSON.parse(readFileSync(join(DIR, 'profile.json'), 'utf8'));
const LANGS = P.site?.languages || ['en'];
const errors = [], warns = [];
const err = m => errors.push(m), warn = m => warns.push(m);

const walk = d => readdirSync(d).flatMap(f => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
if (!existsSync(OUT)) { console.error('dist/ not found. Run node build.mjs first.'); process.exit(1); }
const files = walk(OUT);
const html = files.filter(f => f.endsWith('.html'));
const exists = url => {
  const p = join(OUT, decodeURIComponent(url.split('#')[0].split('?')[0]));
  return [p, join(p, 'index.html'), p + '.html'].some(c => existsSync(c) && statSync(c).isFile());
};

const titles = new Map(), descs = new Map();
for (const f of html) {
  const s = readFileSync(f, 'utf8'), rel = '/' + relative(OUT, f);
  const is404 = /404\.html$/.test(f);
  const title = s.match(/<title>([^<]*)<\/title>/)?.[1] || '';
  const desc = s.match(/<meta name="description" content="([^"]*)"/)?.[1] || '';
  if (!title) err(`${rel}: no <title>`);
  if (!is404) {
    if (titles.has(title)) err(`${rel}: same title as ${titles.get(title)}`); titles.set(title, rel);
    if (descs.has(desc)) warn(`${rel}: same description as ${descs.get(desc)}`); descs.set(desc, rel);
    if (title.length > 70) warn(`${rel}: title is ${title.length} characters, Google shows about 60`);
    if (desc.length < 70 || desc.length > 170) warn(`${rel}: description is ${desc.length} characters (aim for 110–160)`);
    if (!/rel="canonical"/.test(s)) err(`${rel}: no canonical link`);
    const ld = s.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    if (!ld) err(`${rel}: no JSON-LD`); else try { JSON.parse(ld[1]); } catch { err(`${rel}: JSON-LD does not parse`); }
  }
  const h1 = (s.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) err(`${rel}: ${h1} <h1> elements, expected 1`);
  for (const m of s.matchAll(/<img\b[^>]*>/g)) if (!/\balt="/.test(m[0])) err(`${rel}: image without alt: ${m[0].slice(0, 80)}`);
  for (const m of s.matchAll(/\b(?:href|src)="(\/[^"]*)"/g)) if (!exists(m[1])) err(`${rel}: broken link ${m[1]}`);
  for (const m of s.matchAll(/href="#([^"]+)"/g)) if (!s.includes(`id="${m[1]}"`)) err(`${rel}: missing anchor #${m[1]}`);
  for (const m of s.matchAll(/\b(?:href|src)="(\/[^"#]*)#([^"]+)"/g)) {
    const target = [join(OUT, m[1]), join(OUT, m[1], 'index.html')].find(c => existsSync(c) && statSync(c).isFile());
    if (target && !readFileSync(target, 'utf8').includes(`id="${m[2]}"`)) err(`${rel}: missing anchor ${m[1]}#${m[2]}`);
  }
}

// Profile checks
const walkP = (v, path, cb) => { if (isLocalized(v)) return cb(v, path); if (Array.isArray(v)) return v.forEach((x, i) => walkP(x, `${path}[${i}]`, cb)); if (v && typeof v === 'object') for (const k of Object.keys(v)) if (k !== 'translations' && k !== '$comment') walkP(v[k], path ? `${path}.${k}` : k, cb); };
walkP(P, '', (v, path) => { for (const l of LANGS) if (v[l] == null || v[l] === '' || (Array.isArray(v[l]) && !v[l].length)) warn(`profile: ${path} has no "${l}" text`); });
const support = JSON.stringify(P.home?.support || '');
for (const m of support.matchAll(/\{([\w-]+):/g)) if (!P.industries?.[m[1]]) err(`profile: home.support uses {${m[1]}:…} but industries.${m[1]} is missing`);
for (const [k, v] of Object.entries(P.industries || {})) if (v.logo && !existsSync(join(DIR, v.logo))) err(`profile: industries.${k}.logo file ${v.logo} not found in ${relative(ROOT, DIR)}/`);
for (const c of P.companies || []) if (c.logo && !existsSync(join(DIR, c.logo))) err(`profile: logo ${c.logo} for ${c.name} not found`);
if (P.person?.photo && !existsSync(join(DIR, P.person.photo))) err(`profile: photo ${P.person.photo} not found`);
if (relative(ROOT, DIR) !== 'example') {
  const s = JSON.stringify(P);
  for (const w of ['Maya Ellis', 'Майя Эллис', 'example.com', 'Harbor Demo', 'Lumen Demo', 'fictional', 'вымышлен']) if (s.includes(w)) err(`profile: still contains “${w}” from the example`);
  if (!P.site?.url && !process.env.SITE_URL) warn('profile: site.url is empty, so the sitemap and absolute links are missing');
  if (/\+?\d[\d\s()-]{9,}\d/.test(JSON.stringify(P.person || {}))) warn('profile: person contains something that looks like a phone number. It will be public.');
}
if (!P.person?.booking) warn('profile: person.booking is empty — recruiters cannot book a call from the site');
if (!files.some(f => f.endsWith('sitemap.xml'))) warn('dist: no sitemap.xml (set site.url or SITE_URL)');

for (const w of warns) console.log('  warn  ' + w);
for (const e of errors) console.log('  ERROR ' + e);
console.log(`${html.length} pages checked: ${errors.length} errors, ${warns.length} warnings.`);
process.exit(errors.length ? 1 : 0);
