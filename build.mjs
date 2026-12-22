import { createHash } from 'node:crypto';
// Static site generator. Usage:
//   node build.mjs            -> dist/  (clean URLs, for Vercel / Cloudflare Pages / Netlify)
//   node build.mjs --preview  -> preview/ (explicit index.html links, works from any folder)
import { mkdirSync, writeFileSync, copyFileSync, rmSync, existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { site, locales, ui } from './content/site.mjs';
import { companies, otherRoles, lab } from './content/companies.mjs';
import { cases, viz } from './content/cases.mjs';
import { home, work, approach, about, labPage } from './content/pages.mjs';
import * as RU1 from './content/ru.mjs';
import * as RU2 from './content/ru-extra.mjs';
import * as EN1 from './content/en.mjs';
import { enDict } from './content/en-dict.mjs';
let ruHome, ruAbout, ruApproach, ruCases, ruApproachExtras, ruToday, ruMentoring, ruTalks;
const setLang = code => {
  const en = code === 'en';
  ({ ruApproach, ruCases } = RU1);
  ruHome = en ? EN1.enHome : RU1.ruHome; ruAbout = en ? { ...RU1.ruAbout, ...EN1.enAbout } : RU1.ruAbout;
  ruApproachExtras = en ? EN1.enApproachExtras : RU1.ruApproachExtras;
  ruToday = en ? EN1.enToday : RU2.ruToday; ruMentoring = en ? EN1.enMentoring : RU2.ruMentoring; ruTalks = en ? EN1.enTalks : RU2.ruTalks;
  KZD_RU = en ? KZD_EN_SRC : KZD_RU_SRC; KZ_METHOD = en ? KZ_METHOD_EN : KZ_METHOD_RU;
};
const enDictSorted = [...enDict].sort((a, b) => b[0].length - a[0].length);
const toEn = html => enDictSorted.reduce((h, [r, e]) => h.split(r).join(e), html);
import { recommendations } from './content/recommendations.mjs';
import { recRu, recOrder, headlineRu } from './content/recs-ru.mjs';
import { hero, scale, decisions, aboutIntro, mentoringIntro, approach2, industryLogos, aboutHead, caseTitles } from './content/v13.mjs';
import { loadPosts, fmtDate } from './lib/lab.mjs';
import { gallup, gallupAll, gallupDomains } from './content/gallup.mjs';
const posts = loadPosts();

const PREVIEW = process.argv.includes('--preview');
const OUT = PREVIEW ? 'preview' : 'dist';
const LANGS = locales.filter(l => l.enabled);
const RU_T = { mycar: 'Машину выбрали. Что дальше?', 'unico-play': 'На каком экране будут смотреть наш сериал?', inui: 'Почему игрок должен доверять результату матча?', kazdream: 'Как сравнить проекты, которым нужны одни и те же ресурсы?' };
const periods = c => { const rs = []; for (const r of [...c.roles].sort((x, y) => x.start.localeCompare(y.start))) { const a = +r.start.slice(0, 4), b = +r.end.slice(0, 4); const l = rs.at(-1); if (l && a <= l[1] + 0) l[1] = Math.max(l[1], b); else rs.push([a, b]); } return rs.map(([a, b]) => a === b ? a : a + '–' + b).join(', '); };
const byOrder = [...companies].sort((a, b) => a.order - b.order);

rmSync(OUT, { recursive: true, force: true });

// ---------- helpers ----------
const esc = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const tx = (v, lang) => (v && typeof v === 'object' && !Array.isArray(v)) ? (v[lang] ?? v.en) : v;
const locOf = code => locales.find(l => l.code === code);
const segs = p => p.split('/').filter(Boolean);

function href(ctx, target, lang = ctx.lang) {
  const [path, hash] = target.split('#');
  const up = '../'.repeat(ctx.depth);
  const dir = locOf(lang).dir;
  const full = [dir, path].filter(Boolean).join('/');
  let out = up + (full ? full + '/' : '');
  if (PREVIEW) out += 'index.html';
  if (!out) out = './';
  return out + (hash ? '#' + hash : '');
}
// Cache-busting: ?v=<short hash of the file>, so a deploy never serves new HTML with old CSS or JS.
const VER = (f => p => f[p] ??= '?v=' + createHash('sha1').update(readFileSync(new URL('./' + p, import.meta.url))).digest('hex').slice(0, 8))({});
const asset = (ctx, p) => '../'.repeat(ctx.depth) + (p && typeof p === 'object' ? tx(p, ctx.lang) : p);
const me = (url, label, ctx) => ext(url, label, ctx).replace('rel="noopener"', 'rel="me noopener"');
const ext = (url, label, ctx, cls = 'ext') => `<a class="${cls}" href="${esc(url)}" rel="noopener" target="_blank">${label}<span class="arr" aria-hidden="true">↗</span><span class="sr">(${esc(tx(ui.external, ctx.lang))})</span></a>`;
const absUrl = (lang, path) => (site.url || '') + '/' + [locOf(lang).dir, path].filter(Boolean).join('/') + (path || locOf(lang).dir ? '/' : '');

// ---------- layout ----------
function layout(ctx, { title, description, body, path, jsonld, accent, redirect }) {
  const { lang } = ctx;
  const alt = LANGS.map(l => `<link rel="alternate" hreflang="${l.code}" href="${absUrl(l.code, path)}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${absUrl('ru', path)}">`;
  const navItems = ['about', 'approach', 'lab', 'contact'];
  const cur = ({ work: 'about' })[segs(path)[0]] || segs(path)[0] || '';
  const nav = navItems.map(k => `<a href="${href(ctx, k)}"${cur === k ? ' aria-current="page"' : ''}>${esc(tx(ui.nav[k], lang))}</a>`).join('');
  const switcher = LANGS.map(l => l.code === lang
    ? `<span aria-current="true">${l.label}</span>`
    : `<a href="${href(ctx, path, l.code)}" hreflang="${l.code}" lang="${l.code}">${l.label}</a>`).join('');
  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">${ctx.base ? `<base href="${ctx.base}">` : ''}${ctx.noindex || redirect ? '<meta name="robots" content="noindex">' : ''}${redirect ? `<meta http-equiv="refresh" content="0; url=${redirect}">` : ''}
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>document.documentElement.classList.add('js')</script>
<title>${esc(title)}</title>
<meta name="claude:search" content="Personal executive website of Nurkhan Iskendir, a product and business executive from Kazakhstan. Visitors read case studies, explore interactive diagrams of a product organisation and find contact details. Clean white and black design with a blue accent, in English and Russian. Also known as a portfolio or CV site.">
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${absUrl(lang, path)}">${alt}
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${absUrl(lang, path)}"><meta property="og:locale" content="${lang === 'ru' ? 'ru_RU' : 'en_US'}">
${site.url ? `<meta property="og:image" content="${site.url}/img/og-${lang === 'en' ? 'en' : 'ru'}.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${lang === 'en' ? 'Nurkhan Iskendir — Chief Product Officer' : 'Нурхан Искендир — Chief Product Officer'}">` : ''}<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&display=swap">
<link rel="icon" type="image/svg+xml" href="${asset(ctx, 'favicon.svg')}">
<link rel="stylesheet" href="${asset(ctx, 'assets/styles.css') + VER('assets/styles.css')}">
<script type="application/ld+json">${JSON.stringify(jsonld || personLd(lang))}</script>
</head>
<body id="top"${accent ? ` style="--co:${accent}"` : ''}>
<a class="skip" href="#main">${esc(tx(ui.skip, lang))}</a>
<header class="top"><div class="wrap">
<a class="brand wordmark-n" href="${href(ctx, '')}" aria-label="${lang === 'ru' ? 'Нурхан Искендир — на главную' : 'Nurkhan Iskendir — home'}">nurkhan<span class="dot">.</span></a>
<nav aria-label="Primary">${nav}</nav>
<a class="tg-btn" href="${lang === 'ru' ? site.booking : site.bookingEn}" rel="noopener" target="_blank">${lang === 'ru' ? 'Созвониться' : 'Book a call'}<span class="sr"> (${esc(tx(ui.external, lang))})</span></a>
<div class="lang" aria-label="Language">${switcher}</div>
</div>${crumbs(ctx, path)}</header>
<main id="main">${body}</main>
<a class="to-top" href="#top" aria-label="${lang === 'ru' ? 'Наверх' : 'Back to top'}" hidden><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
<footer class="foot"><div class="wrap">
<div><b class="wordmark-n">nurkhan<span class="dot">.</span></b><b>${lang === 'ru' ? 'Нурхан Искендир' : 'Nurkhan Iskendir'}</b><span>${esc(tx(site.location, lang))}</span></div>
<nav class="foot-nav" aria-label="${lang === 'ru' ? 'Меню в подвале' : 'Footer'}"><a href="${href(ctx, '')}">${lang === 'ru' ? 'Главная' : 'Home'}</a>${navItems.map(k => `<a href="${href(ctx, k)}">${esc(tx(ui.nav[k], lang))}</a>`).join('')}</nav>
<div class="foot-contact">${ext(lang === 'ru' ? site.booking : site.bookingEn, lang === 'ru' ? 'Записаться на звонок' : 'Book a call', ctx)}${ext(site.telegram, 'Telegram', ctx)}<a href="mailto:${site.email}">${site.email}</a>${me(site.linkedin, 'LinkedIn', ctx)}${me(site.github, 'GitHub', ctx)}${me(site.instagram, 'Instagram', ctx)}</div>
<a class="foot-clone" href="${site.template}" rel="noopener" target="_blank"><span>${lang === 'ru' ? 'Хочу такой же сайт' : 'I want a site like this'}</span><small>${lang === 'ru' ? 'Открытый шаблон на GitHub' : 'Open template on GitHub'} ↗</small></a>
</div></footer>
<script src="${asset(ctx, 'assets/main.js') + VER('assets/main.js')}" defer></script>${path === '' ? `<script src="${asset(ctx, 'assets/bits.js') + VER('assets/bits.js')}" defer></script><script src="${asset(ctx, 'assets/flow.js') + VER('assets/flow.js')}" defer></script>` : ''}
</body></html>`;
}

function crumbs(ctx, path) {
  const sg = segs(path || ''); if (!sg.length || ctx.noindex) return '';
  const ru = ctx.lang === 'ru';
  const name = (i) => {
    const k = sg[i], parent = sg[0];
    if (i === 0) return tx(ui.nav[k], ctx.lang) || k;
    if (parent === 'work') { const c = companies.find(c => c.slug === k); return c ? c.name : k; }
    if (parent === 'lab') { const p = posts.find(p => p.slug === k); return p ? (ru ? p.title : (p.title_en || p.title)) : k; }
    if (k === 'investment-office') return ru ? 'Инвестиционный офис' : 'Investment office';
    return k;
  };
  let items = [[ru ? 'Главная' : 'Home', '']].concat(sg.map((_, i) => [name(i), sg.slice(0, i + 1).join('/')]));
  if (sg[0] === 'work') items = [items[0], [tx(ui.nav.about, ctx.lang), 'about'], [ru ? 'Компании и продукты' : 'Companies and products', 'about#companies']].concat(sg.length > 1 ? [[name(1), '']] : []);
  const li = items.map(([n, h], i) => i === items.length - 1
    ? `<li><span aria-current="page">${esc(n)}</span></li>`
    : `<li><a href="${href(ctx, h)}">${esc(n)}</a></li>`).join('');
  return `<nav class="crumbs" aria-label="${ru ? 'Вы здесь' : 'You are here'}"><div class="wrap"><ol>${li}</ol></div></nav>`;
}

const ID = site.url || '';
const BUILD_DATE = new Date().toISOString().slice(0, 10);
function personLd(lang, inGraph = false) {
  return {
    ...(inGraph ? {} : { '@context': 'https://schema.org' }), '@type': 'Person', '@id': ID + '/#person',
    name: 'Nurkhan Iskendir', alternateName: ['Нурхан Искендир'],
    url: (site.url || '') + '/', image: (site.url || '') + '/img/about.jpg',
    jobTitle: 'Chief Product Officer', description: plainInd(tx(hero.support, lang)),
    email: 'mailto:' + site.email, sameAs: [site.linkedin, site.github, site.instagram],
    address: { '@type': 'PostalAddress', addressLocality: 'Astana', addressCountry: 'KZ' },
    homeLocation: { '@type': 'City', name: 'Astana' },
    alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'Ulsan National Institute of Science and Technology (UNIST)', sameAs: 'https://www.unist.ac.kr' }],
    knowsLanguage: ['kk', 'ru', 'en', 'tr', 'ko'],
    knowsAbout: ['Product management', 'Product strategy', 'Marketplaces', 'Automotive e-commerce', 'Fintech', 'Digital lending', 'OTT streaming', 'Esports platforms', 'Super apps', 'LegalTech', 'Investment management'],
  };
}

// ---------- components ----------
const ym = s => { const [y, m] = s.split('-').map(Number); return (y - 2017) * 12 + (m - 1); };
const SPAN = ym('2026-12') + 1;

function timeline(ctx) {
  const ru = ctx.lang === 'ru';
  const rows = [
    ...companies.map(c => ({ name: c.name, slug: c.slug, accent: c.accent, roles: c.roles })),
  ].sort((a, b) => ym(b.roles[0].start) - ym(a.roles[0].start));
  const pct = v => (v / SPAN * 100).toFixed(2) + '%';
  const years = Array.from({ length: 10 }, (_, i) => `<span style="left:${pct(i * 12)}">${2017 + i}</span>`).join('');
  const bar = (r, row) => {
    const t = `${row.name} — ${tx(r.title, ctx.lang)}, ${tx(r.period, ctx.lang)}`;
    return `<span class="gb ${r.track === 'adv' ? 'ad' : 'ex'}" style="left:${pct(ym(r.start))};width:${pct(ym(r.end) - ym(r.start) + 1)}" title="${esc(t)}"></span>`;
  };
  const line = row => {
    const roles = row.roles.map(r => esc(tx(r.title, ctx.lang)).replace(/ · .*/, '')).join(' → ');
    const period = periods(row);
    const co = companies.find(c => c.slug === row.slug);
    const label = `${co ? logo(ctx, co, Math.max(0.72, 18 / (co.logo ? co.logo.h : 18)), 'logo g-logo') : `<b>${esc(row.name)}</b>`}<span>${roles}</span>`;
    const inner = `<span class="gl">${label}</span><span class="gt">${row.roles.map(r => bar(r, row)).join('')}</span><span class="gp">${period}</span>`;
    return row.slug
      ? `<li style="--co:${row.accent}"><a href="${href(ctx, 'work/' + row.slug)}">${inner}</a></li>`
      : `<li class="g-plain"><div>${inner}</div></li>`;
  };
  return `<figure class="gantt" aria-label="${ru ? 'Карьера по годам' : 'Career by year'}">
<div class="g-axis"><span class="gl"></span><span class="gt">${years}</span><span class="gp"></span></div>
<ol>${rows.map(line).join('')}</ol>
<figcaption><span><i class="ex"></i>${ru ? 'Руководящая роль' : 'Executive role'}</span><span><i class="ad"></i>${ru ? 'Советник или частичная занятость' : 'Advisory or part-time'}</span><span>${ru ? 'Нажмите на строку, чтобы открыть кейс.' : 'Select a row to open the case.'}</span></figcaption>
</figure>`;
}

function labCards(ctx, list) {
  const ru = ctx.lang === 'ru';
  const T = (p, k) => (!ru && p[k + '_en']) || p[k];
  return `<ul class="lab-list">${list.map(p => `<li data-type="${p.type}"><a href="${href(ctx, 'lab/' + p.slug)}">
${p.cover ? `<span class="lab-thumb"><img src="${asset(ctx, p.cover)}"${p.cover_pos ? ` style="object-position:${esc(p.cover_pos)}"` : ''} alt="" loading="lazy" decoding="async"></span>` : ''}<span class="lab-meta"><span class="lab-type ${p.type}">${p.type === 'project' ? (ru ? 'Проект' : 'Project') : (ru ? 'Заметка' : 'Note')}</span>${p.status ? `<span>${esc(T(p, 'status'))}</span>` : ''}${p.github ? '<span class="lab-oss">Open source</span>' : ''}<span>${esc(fmtDate(p.date, ctx.lang))}</span>${p.lang !== ctx.lang && !(ctx.lang === 'en' && p.html_en) ? `<span class="lang-tag">${ru ? 'текст' : 'text'}: ${p.lang.toUpperCase()}</span>` : ''}</span>
<b>${esc(T(p, 'title'))}</b>${p.summary ? `<span class="lab-sum">${esc(T(p, 'summary'))}</span>` : ''}</a></li>`).join('')}</ul>`;
}

function workList(ctx, list = byOrder) {
  return `<ol class="worklist">${list.map(c => {
    const roles = c.roles.map(r => `${esc(tx(r.title, ctx.lang))} <span>${esc(tx(r.period, ctx.lang))}</span>`).join('<br>');
    const live = c.links.website ? ext(c.links.website, tx(ui.visit, ctx.lang), ctx, 'ext small') : '';
    return `<li style="--co:${c.accent}">
<a class="wl-main" href="${href(ctx, 'work/' + c.slug)}">
<span class="wl-name">${esc(c.name)}</span>
<span class="wl-title">${esc(tx(c.title, ctx.lang))}</span>
<span class="wl-sector">${esc(tx(c.sector, ctx.lang))}</span>
<span class="wl-role">${roles}</span>
</a>${live ? `<div class="wl-ext">${live}</div>` : ''}</li>`;
  }).join('')}</ol>`;
}

function logo(ctx, c, scale = 1, cls = 'logo') {
  if (!c) return '';
  if (!c.logo) return `<span class="${cls} wordmark" style="font-size:${Math.round(19 * scale)}px">antidolg<i>.kz</i></span>`;
  return `<img class="${cls}" src="${asset(ctx, c.logo.src)}" alt="${esc(c.name)}" style="height:${Math.round(c.logo.h * scale)}px" loading="lazy">`;
}

function workGrid(ctx, list = byOrder, feat = false) {
  const ru = ctx.lang === 'ru';
  const two = feat === 'two'; if (two) feat = false;
  return `<ul class="work-grid${feat ? ' feat' : ''}${two ? ' two' : ''}">${list.map((c, i) => {
    const m = c.metrics[0];
    const r = c.roles[0], last = c.roles.at(-1);
    return `<li class="wg${two ? (i === 0 ? ' wide' : '') : !feat && (i === 0 || i === list.length - 1) ? ' wide' : ''}"><a href="${href(ctx, 'work/' + c.slug)}">
<span class="wg-top">${logo(ctx, c, 1.05)}<span class="wg-years">${periods(c)}</span></span>
${m ? `<span class="wg-metric"><b${m.value.length > 6 ? ' class="small"' : ''}>${esc(m.value)}</b><span>${esc(tx(m.label, ctx.lang))}</span></span>` : ''}
<span class="wg-title">${esc(tx(c.title, ctx.lang))}</span>
<span class="wg-role">${c.roles.map(x => esc(tx(x.title, ctx.lang)).replace(/ · .*/, '')).join(' → ')}<i aria-hidden="true">→</i></span>
</a></li>`;
  }).join('')}</ul>`;
}

const slugify = n => n.toLowerCase().replace(/[^a-z]+/g, '-').replace(/^-|-$/g, '');
const avatar = (ctx, r, cls = 'ava') => `<img class="${cls}" src="${asset(ctx, 'img/people/' + slugify(r.name) + '.jpg')}" alt="${esc(r.name)}" width="48" height="48" loading="lazy">`;
function quote(r, ctx) {
  const paras = r.text.split(/\n+/).filter(p => !/^--$/.test(p.trim())).map(p => `<p>${esc(p)}</p>`).join('');
  const date = new Date(r.date + 'T00:00:00').toLocaleDateString(ctx.lang === 'ru' ? 'ru-RU' : 'en-GB', { month: 'long', year: 'numeric' });
  return `<figure class="rec"${r.text.length > 460 ? ' data-long' : ''}><figcaption>${avatar(ctx, r)}<span class="rec-who">${ext(r.url, esc(r.name), ctx, 'rec-name')}<span>${esc(r.headline)} · ${date}</span></span></figcaption><blockquote>${paras}</blockquote></figure>`;
}
function recSection(list, ctx, h) {
  if (!list.length) return '';
  return `<section class="recs"><h2>${h}</h2><p class="note">${ctx.lang === 'ru' ? 'Рекомендации из LinkedIn, в оригинале. Имя ведёт на профиль автора.' : 'Recommendations from LinkedIn, quoted in full. Each name links to the author’s profile.'}</p><div class="rec-grid" data-more="${ctx.lang === 'ru' ? 'Читать полностью' : 'Read in full'}" data-less="${ctx.lang === 'ru' ? 'Свернуть' : 'Show less'}">${[...list].sort((a, b) => b.date.localeCompare(a.date)).map(r => quote(r, ctx)).join('')}</div></section>`;
}
function pressList(items, ctx) {
  return `<ul class="press">${items.map(p => `<li>${ext(p.url, `<b>${esc(p.title)}</b><span>${esc(p.source)}</span>`, ctx, 'press-link')}</li>`).join('')}</ul>`;
}
const allPress = () => byOrder.flatMap(c => (c.press || []).map(p => ({ ...p, co: c })));

// ----- visualisations -----
const VIZ = {
  ecosystem(ctx) {
    const d = viz.ecosystem.domains;
    const lbl = { en: 'delivered', ru: 'запущено' }[ctx.lang];
    const buttons = d.map(dm => `<div class="eco-domain"><h4>${esc(tx(dm.name, ctx.lang))}</h4>${dm.products.map(p =>
      `<button type="button" class="eco-btn" aria-controls="eco-${p.id}" aria-pressed="false">${esc(p.name)}<small>${esc(tx(p.note, ctx.lang))}</small></button>`).join('')}</div>`).join('');
    const panels = d.flatMap(dm => dm.products.map(p => `<div class="eco-panel" id="eco-${p.id}" role="region" aria-label="${esc(p.name)}">
<h4>${esc(p.name)} <span>${esc(tx(dm.name, ctx.lang))}</span></h4><ul>${p.items.map(([en, ru, done]) =>
      `<li${done ? ' class="done"' : ''}>${esc(ctx.lang === 'ru' ? ru : en)}${done ? ` <span class="tag">${lbl}</span>` : ''}</li>`).join('')}</ul></div>`)).join('');
    const mission = ctx.lang === 'ru' ? 'Покупать, продавать и владеть автомобилем быстро и надёжно' : 'Buying, selling and owning a car, fast and reliable';
    return `<div class="eco" data-viz="ecosystem"><div class="eco-core"><b>Mycar</b><span>${mission}</span></div><div class="eco-domains">${buttons}</div><div class="eco-panels">${panels}</div></div>`;
  },

  heartbeat(ctx) {
    const ru = ctx.lang === 'ru';
    const T = (en, r) => ru ? r : en;
    const M = ru ? ['Янв','Фев','Мар','Апр','Май','Июн','Июл','Авг','Сен','Окт','Ноя','Дек'] : ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const grid = (cols, rows, cls) => `<div class="hb-grid ${cls}" style="--cols:${cols.length}"><div class="hb-h"></div>${cols.map(c => `<div class="hb-h">${c}</div>`).join('')}${rows.map(([name, lvl, marks]) =>
      `<div class="hb-name"><span class="lvl ${lvl}"></span>${name}</div>${cols.map((_, i) => { const m = marks[i]; return `<div class="hb-cell">${m ? `<i class="${lvl}" title="${esc(m === 1 ? name : m)}">${m === 1 ? '' : esc(m)}</i>` : ''}</div>`; }).join('')}`).join('')}</div>`;
    const at = (n, idx, v = 1) => Array.from({ length: n }, (_, i) => idx.includes(i) ? (typeof v === 'function' ? v(i) : v) : 0);
    const year = grid(M, [
      [T('Investment memo, create or update', 'Инвест-меморандум: создание/обновление'), 'co', at(12, [0, 3, 6, 9])],
      [T('Product demo', 'Демо продукта'), 'co', at(12, [0, 1, 3, 4, 6, 7, 9, 10])],
      [T('Company synchronisation', 'Синхронизация компании'), 'co', at(12, [2, 5, 8, 11], i => i === 11 ? T('Year', 'Год') : 'Q' + ((i + 1) / 3))],
      [T('Performance review', 'Performance review'), 'tm', at(12, [2, 5, 8, 11])],
      [T('1-on-1', '1-on-1'), 'tm', at(12, [...Array(12).keys()])],
    ], 'y');
    const W = Array.from({ length: 12 }, (_, i) => (ru ? 'Н' : 'W') + (i + 1));
    const quarter = grid(W, [
      [T('Investment memo', 'Инвест-меморандум'), 'co', at(12, [0])],
      [T('Sprint planning + discovery', 'Планирование + discovery'), 'tm', at(12, [0, 2, 4, 6, 8, 10])],
      [T('Tech design review', 'Ревью техдизайна'), 'tm', at(12, [1, 3, 5, 7, 9, 11])],
      [T('Product and team grooming', 'Продуктовый и командный груминг'), 'tm', at(12, [1, 3, 5, 7, 9, 11])],
      [T('Sprint review + retro', 'Ревью спринта + ретро'), 'tm', at(12, [1, 3, 5, 7, 9, 11])],
      [T('1-on-1', '1-on-1'), 'tm', at(12, [3, 7, 11])],
      [T('Quarterly sync + performance review', 'Квартальная синхронизация + performance review'), 'co', at(12, [11])],
    ], 'q');
    const W4 = Array.from({ length: 4 }, (_, i) => (ru ? 'Неделя ' : 'Week ') + (i + 1));
    const month = grid(W4, [
      [T('Weekly check-in', 'Еженедельный чек-ин'), 'tm', at(4, [0, 1, 2, 3])],
      [T('Daily', 'Дейли'), 'tm', at(4, [0, 1, 2, 3])],
      [T('Sprint planning + discovery', 'Планирование + discovery'), 'tm', at(4, [0, 2])],
      [T('Tech design review + grooming', 'Ревью техдизайна + груминг'), 'tm', at(4, [1, 3])],
      [T('Sprint review + retro', 'Ревью спринта + ретро'), 'tm', at(4, [1, 3])],
      [T('1-on-1', '1-on-1'), 'tm', at(4, [3])],
    ], 'm');
    const D = ru ? ['Пн','Вт','Ср','Чт','Пт','Пн','Вт','Ср','Чт','Пт'] : ['Mon','Tue','Wed','Thu','Fri','Mon','Tue','Wed','Thu','Fri'];
    const sprint = grid(D, [
      [T('Daily', 'Дейли'), 'tm', at(10, [...Array(10).keys()])],
      [T('Sprint planning', 'Планирование спринта'), 'tm', at(10, [0])],
      [T('Discovery', 'Discovery'), 'tm', at(10, [0, 1, 2, 3, 4])],
      [T('Tech design review', 'Ревью техдизайна'), 'tm', at(10, [5, 6])],
      [T('Product grooming', 'Продуктовый груминг'), 'tm', at(10, [7])],
      [T('Team grooming', 'Командный груминг'), 'tm', at(10, [8])],
      [T('Sprint review + retro', 'Ревью спринта + ретро'), 'tm', at(10, [9])],
    ], 's');
    const tabs = [['year', T('Year', 'Год'), year], ['quarter', T('Quarter', 'Квартал'), quarter], ['month', T('Month', 'Месяц'), month], ['sprint', T('Sprint', 'Спринт'), sprint]];
    const share = viz.heartbeat.share.map(([en, r, p]) => `<div class="sh-row"><span>${esc(ru ? r : en)}</span><div class="bar"><b style="width:${p * 5}%"></b></div><em>${p}%</em></div>`).join('');
    return `<div class="hb" data-viz="tabs">
<div class="seg-tabs" role="tablist" data-ind aria-label="${T('Time scale', 'Масштаб времени')}">${tabs.map(([id, n], i) => `<button role="tab" type="button" id="hb-t-${id}" aria-controls="hb-${id}" aria-selected="${i === 0}">${n}</button>`).join('')}</div>
${tabs.map(([id, , html], i) => `<div class="hb-panel scroll" role="tabpanel" id="hb-${id}" aria-labelledby="hb-t-${id}"${i ? ' hidden' : ''}>${html}</div>`).join('')}
<p class="legend"><span><i class="co"></i>${T('Company level', 'Уровень компании')}</span><span><i class="tm"></i>${T('Team level', 'Уровень команд')}</span><span>${T('Placement inside a week is illustrative.', 'Расположение внутри недели условное.')}</span></p>
${ctx.noShare ? '' : `<div class="share"><h4>${T('Where management attention went', 'Куда уходило внимание руководителя')}</h4>${share}<p class="note">${T('Shares as set out in the original operating model; they add up to 95%.', 'Доли по исходной операционной модели; в сумме 95%.')}</p></div>`}
</div>`;
  },

  feature(ctx) {
    const ru = ctx.lang === 'ru';
    const T = (en, r) => ru ? r : en;
    const S = [
      ['analysis', T('Discovery & analysis', 'Discovery и аналитика'), T('The idea reaches the team. Analysis starts and design runs in parallel through the first sprint.', 'Идея приходит в команду. Начинается аналитика, параллельно весь первый спринт идёт дизайн.')],
      ['review', T('Design & tech review', 'Дизайн и техревью'), T('If the feature is approved it can enter planning. The second sprint is the tech-design review week.', 'Если фичу утвердили, её можно брать в планирование. Второй спринт — неделя ревью технического дизайна.')],
      ['dev', T('Planning & development', 'Планирование и разработка'), T('Tasks are split and handed to developers: To do → In progress → Code review → Ready to test.', 'Задачи декомпозируются и уходят разработчикам: To do → In progress → Code review → Ready to test.')],
      ['qa', T('Quality assurance', 'Контроль качества'), T('Testing and regression, with test cases prepared for the feature.', 'Тестирование и регресс, с тест-кейсами, подготовленными под фичу.')],
      ['release', T('Release', 'Релиз'), T('A test release, then the release. The team informs everyone involved.', 'Тестовый релиз, затем релиз. Команда сообщает всем участникам.')],
      ['measure', T('Measurement', 'Измерение'), T('The product analyst or product manager tracks the feature’s metrics.', 'Продуктовый аналитик или продакт-менеджер отслеживает метрики фичи.')],
    ];
    const blocks = [ // [stage, startCol(1-based of 20), span, label, subrow]
      ['analysis', 1, 5, T('Analysis', 'Аналитика'), 1], ['analysis', 1, 5, T('Design', 'Дизайн'), 2],
      ['review', 6, 1, T('Plan', 'План'), 1], ['review', 7, 4, T('Tech design review', 'Ревью техдизайна'), 2],
      ['dev', 11, 2, T('Dev', 'Разработка'), 1], ['qa', 12, 2, T('Regression', 'Регресс'), 2],
      ['release', 16, 2, T('Release', 'Релиз'), 1], ['measure', 18, 3, T('Metrics', 'Метрики'), 2],
    ];
    const row = (name, offset, ghost) => `<div class="ft-row${ghost ? ' ghost' : ''}"><div class="ft-name">${name}</div><div class="ft-track">${blocks.filter(b => b[1] + offset <= 20).map(([st, s, sp, lb, sub]) =>
      `<span class="ft-b ${st}" data-stage="${st}" style="grid-column:${s + offset}/span ${Math.min(sp, 21 - s - offset)};grid-row:${sub}">${lb}</span>`).join('')}</div></div>`;
    const rituals = `<div class="ft-row rit"><div class="ft-name">${T('Every sprint', 'Каждый спринт')}</div><div class="ft-track">${[0, 1, 2, 3].map(k =>
      `<span class="ft-r" style="grid-column:${k * 5 + 4}">${T('Groom', 'Груминг')}</span><span class="ft-r" style="grid-column:${k * 5 + 5}">${T('Retro', 'Ретро')}</span>`).join('')}</div></div>`;
    const head = `<div class="ft-row head"><div class="ft-name"></div><div class="ft-track">${[1, 2, 3, 4].map(n => `<span style="grid-column:${(n - 1) * 5 + 1}/span 5">${T('Sprint', 'Спринт')} ${n}</span>`).join('')}</div></div>`;
    return `<div class="ft" data-viz="feature">
<div class="ft-steps" role="group" aria-label="${T('Stages', 'Этапы')}">${S.map(([id, n], i) => `<button type="button" data-stage="${id}" aria-pressed="false"><b>${i + 1}</b>${n}</button>`).join('')}</div>
<p class="ft-desc" aria-live="polite">${T('Select a stage, or press Play.', 'Выберите этап или нажмите «Запустить».')}</p>
<div class="ft-ctrl"><button type="button" class="btn-ghost" data-act="play">${T('Play', 'Запустить')}</button><label><input type="checkbox" data-act="concurrent"> ${T('Show the next features in flight', 'Показать следующие фичи в работе')}</label></div>
<div class="scroll"><div class="ft-board">${head}${row(T('Feature 1', 'Фича 1'), 0)}${row(T('Feature 2', 'Фича 2'), 5, true)}${row(T('Feature 3', 'Фича 3'), 10, true)}${rituals}</div></div>
<div class="ft-flows"><div><h4>${T('Design board', 'Доска дизайна')}</h4><p>To do → In progress → Design review → Tech-design review → Done</p></div><div><h4>${T('Development board', 'Доска разработки')}</h4><p>To do → In progress → Code review → Ready to test → Testing → Ready to release → Done</p></div></div>
<script type="application/json" class="ft-data">${JSON.stringify(Object.fromEntries(S.map(([id, n, d]) => [id, n + ' — ' + d])))}</script>
</div>`;
  },

  phases(ctx) {
    const ru = ctx.lang === 'ru';
    const P = ru
      ? [['Построение', 'CPO · с июн 2024', ['Продуктовая организация', 'Инжиниринг', 'Дизайн и аналитика', 'Платформенные операции', 'Подписочная инфраструктура']], ['Запуск', 'CPO · ~12 месяцев', ['20+ платформ и экосистем устройств', 'Мобильные, веб, Smart TV', 'Три языка, мультивалютные платежи', 'Права на контент по регионам', '~20 оригинальных тайтлов']], ['Интеграция', 'Советник · янв – июн 2026', ['Подготовка M&A', 'Продуктовая стратегия после слияния', 'Миграция продукта и технологий', 'Интеграция команд', 'Роадмап объединённого бизнеса']]]
      : [['Building', 'CPO · from Jun 2024', ['Product organisation', 'Engineering', 'Design and analytics', 'Platform operations', 'Subscription infrastructure']], ['Launching', 'CPO · ~12 months', ['20+ platforms and device ecosystems', 'Mobile, web, Smart TV', 'Three languages, multi-currency payments', 'Regional content rights', '~20 original titles']], ['Integrating', 'Advisor · Jan – Jun 2026', ['M&A preparation', 'Post-merger product strategy', 'Technology and product migration', 'Organisational integration', 'Roadmap for the combined business']]];
    return `<ol class="phases">${P.map(([h, t, li]) => `<li><h4>${h}<span>${t}</span></h4><ul>${li.map(x => `<li>${x}</li>`).join('')}</ul></li>`).join('')}</ol>`;
  },

  eras(ctx) {
    const ru = ctx.lang === 'ru';
    const E = ru
      ? [['мар 2021 – июн 2022 · Chief Product Officer', 'Построение продукта', ['Продуктовая и инженерная организация с нуля: продукт, разработка, дизайн, AI/ML-исследования', 'Agile, непрерывный discovery, быстрые эксперименты', 'Платформа до запуска: соревновательный матчмейкинг, игровые серверы, поддержка', 'Программа R&D по AI/ML-античиту', 'Позиционирование против FACEIT, участие в привлечении инвестиций']], ['апр 2025 – мар 2026 · Advisor', 'Построение бизнеса', ['Бридж-финансирование, презентации, финмодели, data room', 'Выход на рынки СНГ и международные рынки', 'Переговоры с инвесторами, платформами и медиагруппами', 'Партнёрства, лицензирование, коммерциализация IP']]]
      : [['Mar 2021 – Jun 2022 · Chief Product Officer', 'Building the product', ['Founding product and engineering organisation: product, engineering, design, AI/ML research', 'Agile, continuous discovery, rapid experimentation', 'Pre-launch platform: competitive matchmaking, game servers, player support', 'AI/ML anti-cheat R&D programme', 'Positioning against FACEIT; support for early fundraising']], ['Apr 2025 – Mar 2026 · Advisor', 'Building the business', ['Bridge financing, investor decks, financial models, data room', 'Market entry for CIS and international markets', 'Talks with investors, gaming platforms and media groups', 'Partnerships, licensing and IP commercialisation']]];
    return `<div class="eras">${E.map(([t, h, li]) => `<section><p class="eyebrow">${t}</p><h4>${h}</h4><ul>${li.map(x => `<li>${x}</li>`).join('')}</ul></section>`).join('')}</div>`;
  },

  models(ctx) {
    const ru = ctx.lang === 'ru';
    const M = ru
      ? [['Необанк на базе МФО', 'Купить лицензированную МФО, затем вырасти в необанк и выйти в Центральную Азию.'], ['Прямое кредитование через МФО', 'Займы на оборотный капитал IT-компаниям и стартапам.'], ['Банк-партнёр', 'Банковские услуги оказывает партнёр, продукт — цифровой слой.'], ['Кредитный брокер', 'Передача заявок финансовым организациям.'], ['Встроенные финансы и скоринг', 'Финансирование внутри SaaS-платформ, оценка по операционным данным.']]
      : [['Neobank on a licensed MFO', 'Acquire a licensed microfinance organisation, grow into a neobank, then expand across Central Asia.'], ['Direct lending via MFO', 'Working-capital loans to IT companies and startups.'], ['Partner bank', 'A partner provides banking services; the product is the digital layer.'], ['Credit brokerage', 'Applications routed to financial institutions.'], ['Embedded finance and scoring', 'Financing inside SaaS platforms, scored on operating data.']];
    return `<div class="models"><div class="models-axis"><span>${ru ? 'Больше капитала' : 'More capital'}</span><span>${ru ? 'Меньше капитала' : 'Less capital'}</span></div><ol>${M.map(([h, t]) => `<li><h4>${h}</h4><p>${t}</p></li>`).join('')}</ol><p class="note">${ru ? 'Модели, которые рассматривались. Ни одна не подаётся как запущенный продукт.' : 'Models under consideration. None is presented as a launched product.'}</p></div>`;
  },

  invest(ctx) {
    const ru = ctx.lang === 'ru';
    const S = ru
      ? [['Поток', 'Инициативы компаний группы'], ['Оценка', 'Единая методика инвестиционной оценки'], ['Стоимость', 'Методика оценки портфельных компаний'], ['Комитет', 'Инвестиционный комитет принимает решение'], ['Портфель', 'Приоритизация, создание стоимости, реструктуризация']]
      : [['Pipeline', 'Initiatives from across the group'], ['Assessment', 'One investment assessment methodology'], ['Valuation', 'Portfolio valuation framework'], ['Committee', 'The Investment Committee decides'], ['Portfolio', 'Prioritisation, value creation, restructuring']];
    const V = ['Defense & Security', 'Smart Cities', 'Digital Government', 'AI & Data', 'Enterprise Tech'];
    return `<div class="invest"><ol class="flow">${S.map(([h, t]) => `<li><h4>${h}</h4><p>${t}</p></li>`).join('')}</ol><p class="loop">${ru ? '↺ Решения пересматриваются по мере изменения портфеля' : '↺ Decisions are revisited as the portfolio changes'}</p><div class="verticals">${V.map(v => `<span>${v}</span>`).join('')}</div></div>`;
  },
};

// ---------- pages ----------

function thinkSection(ctx, full = false) {
  const L_ = v => tx(v, ctx.lang);
  return `<section class="band" id="think"><div class="wrap">
<div class="sec-head"><div><h2>${esc(L_(home.thinkH))}</h2><p>${esc(L_(home.thinkSub))}</p></div>${full ? '' : `<a href="${href(ctx, 'approach')}">${ctx.lang === 'ru' ? 'Подход целиком' : 'The full approach'} →</a>`}</div>
<ol class="think">${home.think.map(([h, t], i) => `<li><span class="t-n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(L_(h))}</h3><p>${esc(L_(t))}</p></li>`).join('')}</ol>
</div></section>`;
}
// ---------- русская редакция ----------
const rl = (ctx, t) => /^https?:/.test(t) ? null : href(ctx, t);
const linkTo = (ctx, [t, label], cls = 'more-link') => /^https?:/.test(t) ? ext(t, esc(label), ctx, cls) : `<a class="${cls}" href="${href(ctx, t)}">${esc(label)}</a>`;
const fill = (ctx, html) => html.replace('{approach}', href(ctx, 'approach')).replace('{lab5x5}', href(ctx, 'lab/5x5')).replace('{step}', href(ctx, 'lab/step-inside'));

function heroData(ctx) {
  return `<script type="application/json" id="bits-data">${JSON.stringify({
  scenes: [...byOrder].filter(c => !['antidolg', 'most'].includes(c.slug)).sort((a, b) => ym(b.roles[0].start) - ym(a.roles[0].start)).map(c => {
    const r = c.roles[0], last = c.roles.at(-1), y0 = r.start.slice(0, 4), y1 = last.end.slice(0, 4);
    const cap = `${c.name} · ${tx(r.title, ctx.lang)} · ${periods({ roles: [r] })}`;
    if (!c.logo) return { type: 'text', text: 'antidolg.kz', cap, href: href(ctx, 'work/' + c.slug) };
    const f = 'public/' + c.logo.src, raw = readFileSync(f);
    const src = f.endsWith('.svg') ? 'data:image/svg+xml;base64,' + Buffer.from(raw.toString().replace(/currentColor/g, '#000')).toString('base64') : 'data:image/png;base64,' + raw.toString('base64');
    return { type: 'image', src, cap, href: href(ctx, 'work/' + c.slug) };
  }),
})}</script>`;
}

function ruContact(ctx, h1 = false, ways = false) {
  const H = h1 ? 'h1' : 'h2';
  return `<section class="band accent contact" id="contact"><div class="wrap">
<${H}>${esc(ruHome.contactH)}</${H}>
<p class="lead">${esc(ruHome.contactText)}</p>
<div class="cta">${ext(site.telegram, 'Написать в Telegram', ctx, 'btn')}<a class="btn-ghost" href="mailto:${site.email}">${site.email}</a></div>
<p class="secondary-links">${ext(site.linkedin, 'LinkedIn', ctx)}${site.cv ? `<a href="${asset(ctx, site.cv)}" download>${esc(tx(ui.cv, ctx.lang))}</a>` : ''}</p>
${ways ? `<h2 class="ways-h">Форматы работы</h2><ul class="ways3">${home.ways.map(([h, t]) => `<li><b>${esc(tx(h, ctx.lang))}</b><span>${esc(tx(t, ctx.lang))}</span></li>`).join('')}</ul>` : ''}
</div></section>`;
}

const R = (ctx, ru, en) => ctx.lang === 'ru' ? ru : en;
const T_ = (ctx, v) => tx(v, ctx.lang);
const dlIcon = '<svg class="dl" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// Один модуль рекомендаций для главной и «Обо мне». Данные: recommendations.mjs + переводы recs-ru.mjs.
function recModule(ctx, { home = false } = {}) {
  const ru = ctx.lang === 'ru';
  const byName = n => recommendations.find(r => r.name === n);
  const paras = t => t.split(/\n+/).map(p => p.trim()).filter(p => p && p !== '--').map(p => `<p>${esc(p)}</p>`).join('');
  const card = (r, wide) => {
    const tr = ru ? recRu[r.name] : null;
    const head = ru ? (headlineRu[r.headline] || r.headline) : r.headline;
    const date = new Date(r.date + 'T00:00:00').toLocaleDateString(ru ? 'ru-RU' : 'en-GB', { month: 'long', year: 'numeric' });
    const long = (tr || r.text).length > (wide ? 1200 : 1000);
    const more = long ? `<button type="button" class="rc-more" aria-expanded="false" data-a="${R(ctx, 'Читать полностью', 'Read in full')}" data-b="${R(ctx, 'Свернуть', 'Show less')}">${R(ctx, 'Читать полностью', 'Read in full')}</button>` : '';
    const body = tr
      ? `<div class="rc-body"><blockquote class="rc-tr">${paras(tr)}</blockquote><blockquote class="rc-or" lang="en" hidden>${paras(r.text)}</blockquote></div>${more}
<div class="rc-foot"><span class="rc-note">Перевод с английского</span><button type="button" class="rc-sw" aria-pressed="false" data-a="Оригинал" data-b="Перевод">Оригинал</button></div>`
      : `<div class="rc-body"><blockquote lang="en">${paras(r.text)}</blockquote></div>${more}`;
    return `<figure class="rc${wide ? ' rc-wide' : ''}${long ? ' rc-long' : ''}"><figcaption>${avatar(ctx, r)}<span class="rec-who">${ext(r.url, esc(r.name), ctx, 'rec-name')}<span>${esc(head)} · ${date}</span></span></figcaption>${body}</figure>`;
  };
  const rows = recOrder.map(names => names.map(byName).filter(Boolean));
  const rest = recommendations.length - rows[0].length;
  const word = n => n % 10 === 1 && n % 100 !== 11 ? 'рекомендацию' : [2, 3, 4].includes(n % 10) && ![12, 13, 14].includes(n % 100) ? 'рекомендации' : 'рекомендаций';
  return `<div class="rcm${home ? ' rcm-home' : ''}">${rows.map((row, i) => `<div class="rc-row${row.length === 1 ? ' one' : ''}"${home && i > 0 ? ' data-more-row' : ''}>${row.map(r => card(r, row.length === 1)).join('')}</div>`).join('')}
${home ? `<div class="rc-allwrap"><button type="button" class="btn-ghost rc-all" aria-expanded="false">${R(ctx, `Показать ещё ${rest} ${word(rest)}`, `Show ${rest} more recommendations`)}</button></div>` : ''}</div>`;
}

const plainInd = t => t.replace(/\{[\w-]+:([^}]+)\}/g, '$1');
function indText(ctx, t) {
  return esc(t).replace(/\{([\w-]+):([^}]+)\}/g, (_, slug, w) => `<span class="ind" role="button" tabindex="0" data-co="${slug}" aria-expanded="false" aria-describedby="ind-d-${slug}">${w}</span>`);
}
function indPop(ctx) {
  const items = Object.entries(industryLogos).map(([slug, v]) => { const c = companies.find(x => x.slug === slug); return { slug, src: asset(ctx, c.logo.src), name: v.name, note: v.note ? tx(v.note, ctx.lang) : '' }; });
  return `<span class="sr">${items.map(i => `<span id="ind-d-${i.slug}">${esc(i.name)}${i.note ? ' — ' + esc(i.note) : ''}</span>`).join('')}</span>
<div class="ind-pop" role="tooltip" hidden><img alt="" width="120" height="32"><span class="ind-cap"></span></div>
<script type="application/json" id="ind-data">${JSON.stringify(items)}</script>`;
}

function ruHomePage(ctx) {
  const ru = ctx.lang === 'ru';
  const L_ = v => tx(v, ctx.lang);
  const H = hero;
  const dec = decisions.map((d, i) => { const c = companies.find(x => x.slug === d.co); return `<details style="--co:${c.accent}"${i === 0 ? ' open' : ''}><summary><span class="dco">${logo(ctx, c, 0.8)}</span><span class="dq">${esc(L_(d.q))}</span></summary>
<dl>${[['c', R(ctx, 'Контекст', 'Context')], ['d', R(ctx, 'Выбор', 'Choice')], ['e', R(ctx, 'Реализация', 'Execution')], ['o', R(ctx, 'Результат', 'Result')]].map(([k, n]) => `<div><dt>${n}</dt><dd>${esc(L_(d[k]))}</dd></div>`).join('')}</dl>
<a href="${href(ctx, 'work/' + c.slug)}">${R(ctx, 'Подробнее в кейсе', 'Read the case')} →</a></details>`; }).join('');
  const body = `
<section class="hero">
<div class="hero-viz"><canvas id="bits" aria-hidden="true"></canvas><div class="pflow"></div></div>
<div class="wrap hero-inner"><div class="hero-text">
<p class="kicker">${esc(L_(H.kicker))}</p>
<h1 class="hero-h">${esc(L_(H.headline)).replace(/^От идеи до миллиона пользователей(.*)$/, '<span class="l">От идеи</span> <span class="l">до миллиона</span> <span class="l">пользователей<span class="dot">.</span></span>').replace(/\.$/, '<span class="dot">.</span>')}</h1>
<p class="support">${indText(ctx, L_(H.support))}</p>${indPop(ctx)}
<div class="cta"><a class="btn" href="#companies">${esc(L_(H.projects))}</a>${ext(ctx.lang === 'ru' ? site.booking : site.bookingEn, (ctx.lang === 'ru' ? 'Созвониться' : 'Book a call'), ctx, 'btn-ghost')}${site.cv ? `<a class="btn-ghost" href="${asset(ctx, site.cv)}" download>${esc(tx(ui.cvShort, ctx.lang))}${dlIcon}</a>` : ''}</div>
<p class="viz-cap" id="bits-cap" aria-live="off"></p>
</div></div>
${heroData(ctx)}
</section>
<section class="band career" id="career"><div class="wrap">
<div class="sec-head"><h2>${R(ctx, 'Карьера по годам', 'Career by year')}</h2><p>${R(ctx, 'Руководящие роли и консалтинг с 2017 года', 'Executive and advisory roles since 2017')}</p></div>
${timeline(ctx)}</div></section>
<nav class="page-index" aria-label="${R(ctx, 'Разделы страницы', 'On this page')}"><div class="wrap scroll">${[['career', 'Карьера', 'Career'], ['scale', 'Масштаб', 'Scale'], ['companies', 'Компании', 'Companies'], ['decisions', 'Решения', 'Decisions'], ['how', 'Процессы', 'How we work'], ['colleagues', 'Отзывы', 'Colleagues'], ['lab', 'Проекты', 'Projects'], ['contact', 'Контакты', 'Contact']].map(([id, r, e]) => `<a href="#${id}">${R(ctx, r, e)}</a>`).join('')}</div></nav>
<section class="band scale-band" id="scale"><div class="wrap">
<h2>${R(ctx, 'Масштаб', 'Scale')}</h2>
<ul class="stat-strip s4">${scale.map(s => { const c = companies.find(x => x.slug === s.co); return `<li><a href="${href(ctx, 'work/' + s.co)}"><b>${esc(ru && s.vru ? s.vru : s.v)}</b><strong>${esc(L_(s.u))}</strong><span>${esc(c.name)}</span></a></li>`; }).join('')}</ul>
</div></section>
<section class="band companies-band" id="companies"><div class="wrap">
<h2>${R(ctx, 'Компании и продукты', 'Companies and products')}</h2>
${workGrid(ctx)}
</div></section>
<section class="band alt" id="decisions"><div class="wrap">
<div class="sec-head"><h2>${R(ctx, 'Ключевые продуктовые решения', 'Key product decisions')}</h2><p>${R(ctx, 'Контекст, выбор, реализация, результат.', 'Context, choice, execution, result.')}</p></div>
<div class="decisions">${dec}</div>
</div></section>
<section class="band" id="how"><div class="wrap">
<div class="sec-head"><div><h2>${R(ctx, 'Как устроена продуктовая организация', 'How a product organisation works')}</h2><p>${R(ctx, 'От идеи и инвестиционного решения до фичи в спринте. Так я выстраивал работу в разных компаниях.', 'From an idea and an investment decision to a feature in a sprint. This is how I set up work in different companies.')}</p></div><a href="${href(ctx, 'approach')}">${R(ctx, 'Подход целиком', 'The full approach')} →</a></div>
${pipeline(ctx)}
<div class="how" data-viz="tabs">
<div class="seg-tabs" role="tablist" data-ind aria-label="${R(ctx, 'Процессы', 'Processes')}">${[['feat', 'Delivery: путь одной фичи', 'Delivery: one feature'], ['beat', 'Пульс управления', 'Management heartbeat']].map(([id, r, e], i) => `<button role="tab" type="button" id="how-t-${id}" aria-controls="how-${id}" aria-selected="${i === 0}">${R(ctx, r, e)}</button>`).join('')}</div>
<div role="tabpanel" id="how-feat" aria-labelledby="how-t-feat">${VIZ.feature(ctx)}</div>
<div role="tabpanel" id="how-beat" aria-labelledby="how-t-beat" hidden>${VIZ.heartbeat({ ...ctx, noShare: true })}</div>
</div></div></section>
<section class="band alt" id="colleagues"><div class="wrap">
<h2>${R(ctx, 'Что говорят коллеги', 'What colleagues say')}</h2>
${recModule(ctx, { home: true })}
</div></section>
<section class="band" id="lab"><div class="wrap">
<div class="sec-head"><div><h2>${R(ctx, 'Собственные проекты', 'Projects of my own')}</h2><p>${R(ctx, 'То, что я делаю сам, вне работы.', 'Things I build myself, outside of work.')}</p></div><a href="${href(ctx, 'lab')}">${R(ctx, 'Лаборатория', 'The lab')} →</a></div>
${labCards(ctx, ['5x5', 'akyn', 'nume'].map(s => posts.find(p => p.slug === s)).filter(Boolean))}
</div></section>
${ruContact(ctx, false, true)}`;
  const pageUrl = absUrl(ctx.lang, '');
  return { title: L_(H.title), description: L_(H.description), body, jsonld: { '@context': 'https://schema.org', '@graph': [personLd(ctx.lang, true), { '@type': 'WebSite', '@id': ID + '/#website', name: R(ctx, 'Нурхан Искендир', 'Nurkhan Iskendir'), url: (site.url || '') + '/', inLanguage: ['ru', 'en'], publisher: { '@id': ID + '/#person' } }, { '@type': 'WebPage', '@id': pageUrl + '#webpage', url: pageUrl, name: L_(H.title), description: L_(H.description), inLanguage: ctx.lang, isPartOf: { '@id': ID + '/#website' }, about: { '@id': ID + '/#person' }, mainEntity: { '@id': ID + '/#person' } }] } };
}


const KZ_FIX = h => h
  .replace(/<ul class="ways3">/g, '<ul class="kgrid">')
  .replace('Риски, которые чаще всего всплывали в холдинге', 'Типовые риски, которые стоит проверять')
  .replace('Несколько методов, явные допущения и ошибки, которые мы ловили на ревью.', 'Несколько методов, явные допущения и типовые ошибки.')
  .replace(/Как мы считали рынок/g, 'Как считать рынок');
const kzChapters = () => [...KZD_RU.matchAll(/<section[^>]*>\s*<div class="wrap">([\s\S]*?)<\/div><\/section>/g)].map(m => m[1]).map(h => ({
  title: (h.match(/<h2>([\s\S]*?)<\/h2>/) || [])[1] || '',
  lede: (h.match(/<div class="sec-head">[\s\S]*?<p>([\s\S]*?)<\/p>/) || [])[1] || '',
  bodyHtml: KZ_FIX(h.replace(/<div class="sec-head">[\s\S]*?<\/div><\/div>/, '').replace(/<h2>[\s\S]*?<\/h2>/, '')),
}));
const KZ_METHOD_RU = ['Инвестиционный цикл', 'Что команда приносит на комитет', 'Что внутри инвестиционного меморандума', 'Как строится финансовая модель', 'Размер рынка — от данных, а не от презентаций', 'Как считается оценка', 'Реестр рисков', 'Чем заканчивается защита'];
const chapterList = (ctx, chs) => `<div class="toc-bar"><div class="wrap"><nav class="toc scroll" aria-label="Главы">${chs.map((ch, i) => `<a href="#${ch.id}"><span class="num">${String(i + 1).padStart(2, '0')}</span> ${esc(ch.title.replace(/<[^>]+>/g, ''))}</a>`).join('')}</nav></div></div>
<section class="case-body kz"><div class="wrap">
${chs.map((ch, i) => `<section class="chapter" id="${ch.id}"><h2><span class="num">${String(i + 1).padStart(2, '0')}</span>${ch.title}</h2>${ch.lede ? `<p class="ch-lede">${ch.lede}</p>` : ''}<div class="prose kz-body">${ch.bodyHtml}</div></section>`).join('')}`;

function kazdreamRu(ctx, c) {
  const chs = [
    { id: 'role', title: 'Моя роль', bodyHtml: `<p>Я отвечал за создание инвестиционного офиса технологического холдинга с нуля: методологию оценки проектов, стандарты документов, процесс инвестиционного комитета и поддержку сделок.</p>` },
    { id: 'ai', title: 'Investment Office как AI-продукт', bodyHtml: `<p>Инвестиционную функцию мы построили как AI-продукт. Продуктовые команды получали задания: какие данные, расчёты и документы подготовить. Офис собирал информацию по 52 технологическим продуктам, сводил ответы, проверял их по единым правилам и на этой основе предлагал решения. Решение по каждому проекту принимал основатель.</p>` },
    { id: 'done', title: 'Что было сделано', bodyHtml: `<ul class="kgrid">
<li><b>Методология и шаблоны</b><span>Меморандум, финмодель, маркет-анализ, оценка и реестр рисков по единому стандарту.</span></li>
<li><b>Инвестиционный комитет</b><span>Годовой ритм защит и пересмотров, понятные критерии и форматы решений.</span></li>
<li><b>Автоматизация подготовки</b><span>Инструменты, которые сделали подготовку документов последовательнее и быстрее.</span></li>
<li><b>Поддержка сделок</b><span>Экономика вариантов финансирования, структура партнёрств, условия защиты интересов сторон.</span></li>
<li><b>Передача</b><span>Задокументированная система, переданная группе вместе с инструкциями.</span></li>
</ul><p><a class="more-link" href="${href(ctx, 'approach/investment-office')}">Как я проектирую инвестиционный офис — методология целиком →</a></p>` },
  ];
  const body = `<section class="case-hero" style="--co:${c.accent}"><div class="wrap">
<a class="back" href="${href(ctx, 'about#companies')}">← Компании и продукты</a>
<p class="case-name">${logo(ctx, c, 1.7, 'logo case-logo')}</p>
<h1>Создание инвестиционного офиса технологического холдинга</h1>
<p class="lead">Задача — дать холдингу общий язык для инвестиционных решений: способ описать любой проект, посчитать его, сравнить с другими и защитить перед инвестиционным комитетом.</p>
<dl class="meta">
<div><dt>Роль</dt><dd>Руководитель инвестиционного офиса<br><span>мар 2026 – авг 2026</span></dd></div>
<div><dt>Масштаб</dt><dd>52 технологических продукта</dd></div>
<div><dt>Направления</dt><dd>Телеком-аналитика, кибербезопасность, B2B SaaS, GovTech, логистика</dd></div>
</dl>
<div class="cta">${ext('https://kazdream.kz/', 'Сайт компании', ctx, 'btn-ghost')}</div>
</div></section>
${chapterList(ctx, chs)}
${todayBlock(ctx, ruToday.kazdream)}
${recSection(recommendations.filter(r => r.cases.includes('kazdream')), ctx, 'Что говорят коллеги')}
</div></section>`;
  return { title: caseTitle(ctx, c), description: caseDesc(ctx, c), body };
}

function ruInvestOffice(ctx) {
  const chs = kzChapters().filter(ch => KZ_METHOD.includes(ch.title)).map((ch, i) => ({ ...ch, id: 'm' + (i + 1) }));
  const body = `<section class="case-hero"><div class="wrap">
<a class="back" href="${href(ctx, 'approach')}">← Подход</a>
<h1>Как я проектирую инвестиционный офис</h1>
<p class="lead">Обобщённая методология: как описать любой проект, посчитать его, сравнить с другими и защитить перед инвестиционным комитетом. Без привязки к конкретной компании.</p>
</div></section>
${chapterList(ctx, chs)}
</div></section>`;
  return { title: 'Как я проектирую инвестиционный офис — Нурхан Искендир', description: 'Методология инвестиционного офиса: цикл, меморандум, финмодель, размер рынка, оценка, реестр рисков, решения комитета.', body };
}

function ruAboutPage(ctx) {
  const ru = ctx.lang === 'ru', L_ = v => tx(v, ctx.lang);
  const gRank = n => gallupAll.indexOf(n) + 1;
  const gal = `<div class="g-grid" role="list">${gallupDomains.map(d => `<div class="g-col" style="--c:${d.color}" role="listitem"><h3>${esc(L_(d.name))}</h3><ol>${[...d.themes].sort((x, y) => gRank(x) - gRank(y)).map(n => { const r = gRank(n); return `<li class="${r <= 10 ? 'top10' : ''}"><span>${r}</span>${esc(n)}</li>`; }).join('')}</ol></div>`).join('')}</div><p class="note">${esc(L_(gallup.date))}. ${R(ctx, 'В цвете — топ-10.', 'Top 10 in colour.')}</p>`;
  const talkUrls = new Set(ruTalks.map(t => t.url).filter(Boolean));
  const press = allPress().filter(p => !talkUrls.has(p.url));
  const talks = `<div class="talks2">${ruTalks.map(t => `<article class="talk2">${t.video ? `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${t.video}" title="${esc(t.title)}" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>` : t.img ? `<div class="video"><img src="${asset(ctx, t.img)}" alt="${esc(t.title)}" loading="lazy"></div>` : ''}<div class="t2-body"><p class="talk-meta">${esc(t.date)} · ${esc(t.place)}</p><h3>${t.url ? ext(t.url, esc(t.title), ctx, 'talk-link') : esc(t.title)}</h3>${t.text ? `<p>${esc(t.text)}</p>` : ''}</div></article>`).join('')}</div>`;
  const body = `
<section class="page-head about-head"><div class="wrap about-grid">
<div><h1>${esc(L_(aboutHead.h1))}</h1><p class="about-role">${esc(L_(aboutHead.role))}</p><div class="prose lead-prose">${L_(aboutIntro)}</div></div>
<img class="about-portrait" src="${asset(ctx, 'img/about.jpg')}" alt="${R(ctx, 'Нурхан Искендир за работой', 'Nurkhan Iskendir at work')}" width="900" height="1125">
</div></section>
<section class="band" id="career"><div class="wrap">
<div class="sec-head"><h2>${R(ctx, 'Карьера', 'Career')}</h2><p>${R(ctx, 'Профессиональная справка: роли по годам, город, образование, языки.', 'Roles by year, city, education and languages.')}</p></div>
${timeline(ctx)}
<dl class="facts">${ruAbout.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
</div></section>
<section class="band alt" id="companies"><div class="wrap">
<h2>${R(ctx, 'Компании и продукты', 'Companies and products')}</h2>
${workGrid(ctx, byOrder, 'two')}
</div></section>
<section class="band" id="gallup"><div class="wrap"><h2>Gallup CliftonStrengths</h2>${gal}</div></section>
<section class="band alt" id="mentoring"><div class="wrap"><h2>${R(ctx, 'Менторство и сообщества', 'Mentoring and communities')}</h2><p class="lead">${esc(L_(mentoringIntro))}</p>
<ul class="ment">${ruMentoring.map(([r, o, d, u]) => `<li><span class="m-d">${esc(d)}</span><b>${esc(r)}</b><span class="m-o">${u ? ext(u, esc(o), ctx) : esc(o)}</span></li>`).join('')}</ul></div></section>
<section class="band" id="talks"><div class="wrap"><h2>${R(ctx, 'Выступления и интервью', 'Talks and interviews')}</h2>${talks}</div></section>
<section class="band alt" id="press"><div class="wrap"><div class="sec-head"><h2>${R(ctx, 'В прессе', 'In the press')}</h2><p>${R(ctx, 'Публикации о продуктах, над которыми я работал.', 'Coverage of products I worked on.')}</p></div>
<ul class="press">${press.map(p => `<li>${ext(p.url, `<b>${esc(p.title)}</b><span>${esc(p.co.name)} · ${esc(p.source)}</span>`, ctx, 'press-link')}</li>`).join('')}</ul></div></section>
<section class="band" id="recommendations"><div class="wrap">
<div class="sec-head"><h2>${R(ctx, 'Рекомендации коллег', 'Recommendations')}</h2><p>${R(ctx, 'Из LinkedIn. Имя ведёт на профиль автора.', 'From LinkedIn. Each name links to the author’s profile.')}</p></div>
${recModule(ctx)}
</div></section>`;
  const pageUrl = absUrl(ctx.lang, 'about');
  return { title: L_(aboutHead.title), description: L_(aboutHead.description), body, jsonld: { '@context': 'https://schema.org', '@graph': [personLd(ctx.lang, true), { '@type': 'ProfilePage', '@id': pageUrl + '#profilepage', url: pageUrl, name: L_(aboutHead.title), inLanguage: ctx.lang, dateModified: BUILD_DATE, isPartOf: { '@id': ID + '/#website' }, mainEntity: { '@id': ID + '/#person' } }] } };
}

function ruApproachPage(ctx) {
  const ru = ctx.lang === 'ru', L_ = v => tx(v, ctx.lang), A = approach2;
  const lk = (l) => l ? `<a class="more-link" href="${href(ctx, l[0])}">${esc(L_(l[1]))} →</a>` : '';
  const panel = d => `<h3 class="dir-h">${esc(L_(d.h))}</h3><p class="dir-sub">${esc(L_(d.sub))}</p><div class="dir-grid"><div class="prose"><p>${esc(L_(d.t))}</p>
${d.steps ? `<h4>${esc(L_(d.stepsH))}</h4><ol class="isteps">${d.steps.map(([h, q, m]) => `<li><b>${esc(L_(h))}</b><span class="q">${esc(L_(q))}</span><span class="m">${esc(L_(m))}</span></li>`).join('')}</ol>` : ''}</div>
<aside class="check"><h4>${esc(L_(d.exH))}</h4><p>${esc(L_(d.ex))}</p><p class="crit">${esc(L_(d.crit))}</p><p>${lk(d.link)}${lk(d.link2)}</p></aside></div>`;
  const body = `
<section class="page-head"><div class="wrap"><h1>${R(ctx, 'Подход', 'Approach')}</h1><p class="lead">${esc(L_(A.intro))}</p></div></section>
<section class="band" id="directions"><div class="wrap">
<div class="dirs" data-viz="dirs">
<div class="dir-tabs" role="tablist" aria-label="${esc(L_(A.dirsH))}">${A.dirs.map((d, i) => `<button type="button" role="tab" id="dt-${d.id}" aria-controls="${d.id}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}><b>${esc(L_(d.h))}</b><span>${esc(L_(d.sub))}</span></button>`).join('')}</div>
${A.dirs.map(d => `<section class="dir-panel" role="tabpanel" id="${d.id}" aria-labelledby="dt-${d.id}" tabindex="0">${panel(d)}</section>`).join('')}
<p class="note">${esc(L_(A.dirsNote))}</p>
</div></div></section>
<section class="band alt" id="delivery"><div class="wrap"><div class="sec-head"><div><h2>${esc(L_(A.deliveryH))}</h2><p>${esc(L_(A.deliverySub))}</p></div></div>${VIZ.feature(ctx)}</div></section>
<section class="band" id="heartbeat"><div class="wrap"><div class="sec-head"><div><h2>${esc(L_(A.pulseH))}</h2><p>${esc(L_(A.pulseSub))}</p></div></div>${VIZ.heartbeat({ ...ctx, noShare: true })}</div></section>
<section class="band alt" id="results"><div class="wrap"><h2>${esc(L_(A.resultH))}</h2>
<div class="two-blocks">${A.result.map(([h, t]) => `<div><h3>${esc(L_(h))}</h3><p>${esc(L_(t))}</p></div>`).join('')}</div>
<p><a class="more-link" href="${href(ctx, 'about#mentoring')}">${R(ctx, 'Менторство', 'Mentoring')} →</a></p></div></section>
${ruContact(ctx)}`;
  return { title: R(ctx, 'Подход — Нурхан Искендир, директор по продукту', 'Approach — Nurkhan Iskendir, Chief Product Officer'), description: L_(A.intro), body };
}

const caseTitle = (ctx, c) => `${tx(caseTitles[c.slug], ctx.lang)} | ${ctx.lang === 'ru' ? 'Нурхан Искендир' : 'Nurkhan Iskendir'}`;
const caseDesc = (ctx, c) => { const d = `${c.name}, ${c.roles.map(r => `${tx(r.title, ctx.lang)} (${tx(r.period, ctx.lang)})`).join('; ')}. ${tx(c.summary, ctx.lang)}`; return d.length > 300 ? d.slice(0, 297).replace(/\s+\S*$/, '') + '…' : d; };
function ruCasePage(ctx, c) {
  const r = ruCases[c.slug];
  const idx = byOrder.indexOf(c);
  const prev = byOrder[(idx - 1 + byOrder.length) % byOrder.length], next = byOrder[(idx + 1) % byOrder.length];
  const roleLine = c.roles.map(x => `${tx(x.title, 'ru')}, ${tx(x.period, 'ru')}`).join(' · ');
  const links = [c.links.website && ext(c.links.website, 'Сайт компании', ctx, 'btn-ghost'), c.links.transition && ext(c.links.transition, 'Unico Play × Freedom', ctx, 'btn-ghost')].filter(Boolean).join('');
  const body = `
<section class="case-hero"><div class="wrap narrowish">
<a class="back" href="${href(ctx, 'about#companies')}">← Компании и продукты</a>
<p class="case-name">${logo(ctx, c, 1.5, 'logo case-logo')}</p>
<p class="role-line">${esc(roleLine)}</p>
<h1>${esc(tx(c.title, 'ru'))}</h1>
</div></section>
<section class="case-body"><div class="wrap narrowish">
<div class="prose story">${fill(ctx, r.story)}</div>
${r.viz ? `<div class="chapter">${VIZ[r.viz](ctx)}<p class="note">${esc(r.vizNote || '')}</p></div>` : ''}
${r.after ? `<div class="prose">${fill(ctx, r.after)}</div>` : ''}
${r.today ? `<p class="today">${esc(r.today)}</p>` : ''}
${links ? `<div class="cta">${links}</div>` : ''}
${c.press?.length ? `<section class="chapter" id="press"><h2>В прессе</h2>${pressList(c.press, ctx)}</section>` : ''}
${recSection(recommendations.filter(x => x.cases.includes(c.slug)), ctx, 'Что говорят коллеги')}
</div></section>
<nav class="pn" aria-label="Другие проекты"><div class="wrap">
<a href="${href(ctx, 'work/' + prev.slug)}"><span>← Предыдущий</span><b>${logo(ctx, prev, 1.1)}</b></a>
<a href="${href(ctx, 'work/' + next.slug)}"><span>Следующий →</span><b>${logo(ctx, next, 1.1)}</b></a>
</div></nav>`;
  return { title: caseTitle(ctx, c), description: caseDesc(ctx, c), body,
    jsonld: { '@context': 'https://schema.org', '@type': 'Article', headline: tx(c.title, 'ru'), about: { '@type': 'Organization', name: c.name, url: c.links.website || undefined }, author: { '@type': 'Person', name: 'Нурхан Искендир', url: site.url || undefined }, inLanguage: ctx.lang } };
}


const PIPE = [
  ['Идея', 'Короткая формулировка: какую проблему решаем, для кого и почему сейчас.'],
  ['Полное описание', 'Продукт, пользователь и его путь, ценностное предложение, бизнес-модель, команда и ресурсы.'],
  ['Маркет-анализ', 'Размер рынка, конкуренты и аналоги, регуляторные ограничения, где у компании есть преимущество.'],
  ['Аналитика', 'Данные о пользователях и текущем бизнесе, гипотезы и способы их проверить.'],
  ['Финмодель', 'Выручка, расходы, юнит-экономика, потребность в инвестициях и сроки окупаемости.'],
  ['Реестр рисков', 'Риски рынка, продукта, технологий, регулирования и команды — с вероятностью, влиянием и планом реакции.'],
  ['Защита', 'Инвестиционный меморандум выносится на инвестиционный комитет: решение о запуске, бюджет, контрольные точки.'],
  ['North Star и метрики', 'После защиты цель переводится в одну главную метрику продукта и дерево метрик под ней.'],
  ['OKR', 'Метрики раскладываются на квартальные цели и ключевые результаты для каждой команды.'],
  ['Фичи', 'OKR превращаются в бэклог: каждая фича привязана к ключевому результату, который должна сдвинуть.'],
  ['Ритм управления', 'Дальше фичи идут через спринты, ревью и регулярные встречи — и результат снова сверяется с метриками.'],
];
const pipeline = ctx => `<div class="pipe" data-viz="pipe"><ol class="pipe-steps">${PIPE.map(([h, t], i) => `<li><button type="button" aria-pressed="${i === 0}" data-i="${i}"><b>${String(i + 1).padStart(2, '0')}</b>${esc(h)}</button></li>`).join('')}</ol>
<div class="pipe-desc" aria-live="polite"><p class="pipe-phase"></p><h4></h4><p class="pipe-t"></p></div>
<script type="application/json" class="pipe-data">${JSON.stringify(PIPE.map(([h, t], i) => ({ h, t, ph: i < 7 ? 'Инвестиционное решение' : i < 9 ? 'Цели и метрики' : 'Разработка' })))}</script></div>`;

// ----- демо лаборатории (v13) -----
// 5x5: обезличенный снимок лиги на 20.12.2026 — 10 активных игроков, та же модель силы, что на 5x5.kz.
const X5_DATA = { date: '2026-12-20', players: [
  { n: 755, c: 0.623, f: 0.672, l5: [0.28, 0.26, 1.04, 0.59, 0.7] }, { n: 632, c: 0.961, f: 0.926, l5: [0.83, 0.79, 0.83, 0.8, 0.97] },
  { n: 581, c: 1.316, f: 1.405, l5: [1.63, 1.04, 1.69, 2.11, 1.39] }, { n: 570, c: 1.255, f: 1.261, l5: [1.66, 1.72, 0.89, 1.2, 1.57] },
  { n: 562, c: 1.338, f: 1.313, l5: [1.71, 0.6, 1.57, 1.34, 1.7] }, { n: 488, c: 0.942, f: 0.946, l5: [1.19, 0.61, 0.79, 1.28, 0.87] },
  { n: 454, c: 0.883, f: 0.873, l5: [0.99, 1.55, 1.14, 0.13, 0.55] }, { n: 439, c: 1.106, f: 1.185, l5: [1.55, 1.81, 1.23, 1.45, 1.13] },
  { n: 421, c: 1.239, f: 1.253, l5: [1.2, 1.41, 1.03, 2.18, 2.09] }, { n: 396, c: 0.785, f: 0.759, l5: [0.86, 0.37, 0.32, 0.76, 0.69] } ] };
const demo5x5 = ctx => { const ru = ctx.lang === 'ru'; return `<figure class="x5n" data-viz="x5n" data-lang="${ctx.lang}">
<script type="application/json" class="x5-data">${JSON.stringify(X5_DATA)}</script>
<div class="x5n-head"><b>5x5<i>.kz</i></b><span>${R(ctx, 'Баланс команд · демо', 'Team balance · demo')}</span></div>
<p class="x5n-hint">${R(ctx, 'Это лучший баланс из 126 вариантов. Нажмите на игрока, затем на игрока другой команды — они поменяются местами, и сайт пересчитает силу и шансы.', 'This is the best of 126 possible splits. Select a player, then a player on the other team — they swap, and the site recalculates strength and chances.')}</p>
<div class="x5n-teams" aria-live="polite"></div>
<div class="x5n-bar" aria-hidden="true"><span class="a"></span><span class="b"></span></div>
<p class="x5n-sum"></p>
<div class="x5n-ctrl"><button type="button" class="btn-ghost x5n-best">${R(ctx, 'Лучший баланс', 'Best balance')}</button><button type="button" class="btn-ghost x5n-next">${R(ctx, 'Другой ровный вариант', 'Another even split')}</button></div>
<figcaption>${R(ctx, 'Демо на обезличенных данных лиги: снимок 20 декабря 2026 года, 10 активных игроков. Расчёт тот же, что на 5x5.kz: сила = 50% карьерного рейтинга + 50% формы, шанс команды A = 1 / (1 + e^(−10 × разница силы)). Сайт 5x5.kz пока работает в закрытом режиме для нашей лиги.', 'Demo on anonymised league data: a snapshot from 20 December 2026, 10 active players. The calculation is the same as on 5x5.kz: strength = 50% career rating + 50% form, team A’s chance = 1 / (1 + e^(−10 × strength gap)). The 5x5.kz site currently runs in closed mode for our league.')}</figcaption>
</figure>`; };

const AKYN = {
  ch: [
    ['1954—1971', 'Торғай топырағы', 'Тургайская земля', 'The land of Torgai', 'Родился в 1954 году в ауле Кокалат Костанайской области. Ещё школьником печатал первые стихи и сатиру.', 'Born in 1954 in the village of Kokalat, Kostanay region. He published his first poems and satire while still at school.'],
    ['1971—1977', 'Қалам мен домбыра', 'Перо и домбра', 'The pen and the dombra', 'Работал корректором районной газеты, учился на журналиста в КазГУ имени аль-Фараби. Его песни исполняли ансамбли за рубежом.', 'Worked as a proofreader at a district newspaper and studied journalism at Al-Farabi Kazakh State University. Ensembles abroad performed his songs.'],
    ['1977—1990', 'Газет пен айтыс', 'Газета и айтыс', 'Newspapers and aitys', 'Редактор и корреспондент. С 1984 года — известность в айтысе, первые книги.', 'An editor and correspondent. From 1984 he became known in aitys, and his first books came out.'],
    ['1990', 'Қазақстанның халық ақыны', 'Народный поэт Казахстана', 'People’s Poet of Kazakhstan', 'Главные призы республиканских и международных айтысов и звание народного поэта — одно из первых в истории айтыса.', 'Top prizes at national and international aitys contests and the title of People’s Poet — one of the first in the history of aitys.'],
    ['1990—1998', 'Арқалық пен Торғай', 'Аркалык и Тургай', 'Arkalyk and Torgai', 'Редактор аркалыкской газеты, руководитель Тургайской областной телерадиокомпании, школа айтыса.', 'Editor of the Arkalyk newspaper, head of the Torgai regional TV and radio company, an aitys school.'],
    ['1998—2015', 'Елорда', 'Столица', 'The capital', 'В Астане развивал работу с государственным языком, в 2004 году получил орден «Парасат», позже работал в Мажилисе.', 'In Astana he worked on the state language, received the Parasat order in 2004 and later worked in the Mazhilis.'],
    ['', 'Отбасы', 'Семья', 'Family', 'Вместе с женой Мунирой вырастил четырёх дочерей и сына. Колыбельная, которую он пел сыну, многое говорит о его характере.', 'With his wife Munira he raised four daughters and a son. A lullaby he sang to his son says a lot about his character.'],
    ['2022', 'Мәңгілік', 'Вечность', 'Eternity', 'Умер 3 декабря 2022 года, похоронен в Национальном пантеоне. В 2024 году прошёл вечер памяти к его 70-летию.', 'He died on 3 December 2022 and is buried in the National Pantheon. In 2024 a memorial evening marked his 70th birthday.'],
  ],
  books: [['Бастау', '1980'], ['Көршілер', '1987'], ['Алаңғасар', '1989'], ['Қонысбайдың қалжыңдары', '2000'], ['«Жетпіс жетінің» жігіттері', '2001'], ['Топ жардым туын жықпай туған елдің…', '2004'], ['«Әй-әй» ақын» әлдиі', '2008']],
  aitys: [['Шынболат Ділдебаев', '1987'], ['Тоқтамұрат Жомартұлы', '1990'], ['Ерік Асқаров', '1990'], ['Қатимолла Бердіғалиев', '1999'], ['Арман Бердалин', '2006'], ['Әбілқайыр Сыздықов', '2012']],
  sc: 'https://soundcloud.com/nurkhan-iskendir/sets/konysbai-abil-anderi',
};
const demoAkyn = ctx => { const ru = ctx.lang === 'ru'; const li = AKYN.ch.map((c, i) => `<li><button type="button" aria-expanded="${i === 0}" data-kk="${esc(c[1])}" data-loc="${esc(ru ? c[2] : c[3])}"><span class="y">${c[0] || '·'}</span><span class="t">${esc(ru ? c[2] : c[3])}</span></button><p${i ? ' hidden' : ''}>${esc(ru ? c[4] : c[5])}</p></li>`).join('');
  return `<figure class="akn" data-viz="akn">
<div class="akn-gate"><p class="akn-name">Қонысбай Әбіл</p><p class="akn-years">1954 — 2022</p><button type="button" class="akn-enter">Кіру</button></div>
<div class="akn-site" hidden>
<div class="akn-bar"><b>akyn.kz</b><div class="akn-tabs" role="tablist"><button type="button" role="tab" aria-selected="true" data-p="life">${R(ctx, 'Жизнь', 'Life')}</button><button type="button" role="tab" aria-selected="false" data-p="books">${R(ctx, 'Книги', 'Books')}</button><button type="button" role="tab" aria-selected="false" data-p="songs">${R(ctx, 'Песни и айтыс', 'Songs and aitys')}</button></div>
<div class="akn-lang" role="group" aria-label="${R(ctx, 'Язык названий глав', 'Chapter title language')}"><button type="button" aria-pressed="false" data-l="kk">ҚАЗ</button><button type="button" aria-pressed="true" data-l="loc">${ru ? 'РУС' : 'ENG'}</button></div></div>
<div class="akn-p" data-p="life"><ol class="akn-ch">${li}</ol></div>
<div class="akn-p" data-p="books" hidden><ul class="akn-books">${AKYN.books.map(([t, y]) => `<li><span class="cover" aria-hidden="true">${esc(t.replace(/[«»"]/g, '').slice(0, 1))}</span><b lang="kk">${esc(t)}</b><span>${y}</span></li>`).join('')}</ul><p class="akn-note">${R(ctx, 'Книги можно читать онлайн на akyn.kz.', 'The books can be read online at akyn.kz.')}</p></div>
<div class="akn-p" data-p="songs" hidden><div class="akn-player"><p>${R(ctx, 'Песни Конысбая Абила собраны в плейлист на SoundCloud. Плеер загружается только по нажатию и не играет сам.', 'Konysbai Abil’s songs are collected in a SoundCloud playlist. The player loads only when you press the button and never plays by itself.')}</p><button type="button" class="btn akn-load" data-src="${AKYN.sc}">${R(ctx, 'Показать плеер', 'Show the player')}</button> ${ext(AKYN.sc, R(ctx, 'Открыть на SoundCloud', 'Open on SoundCloud'), ctx, 'btn-ghost')}<div class="akn-frame"></div></div>
<h4>${R(ctx, 'Айтысы', 'Aitys recordings')}</h4><ul class="akn-aitys">${AKYN.aitys.map(([w, y]) => `<li><span>${y}</span><span>${R(ctx, 'с', 'vs')} <b lang="kk">${esc(w)}</b></span></li>`).join('')}</ul><p class="akn-note">${R(ctx, 'Записи айтысов, документальные фильмы и радиопередача — в архиве на akyn.kz.', 'Aitys recordings, documentaries and a radio programme are in the archive at akyn.kz.')}</p></div>
</div>
<figcaption>${R(ctx, 'Фрагмент сайта на тех материалах, что уже открыты на akyn.kz: главы жизни, книги, песни и айтысы. Полная версия — на', 'A fragment of the site built from material already public on akyn.kz: chapters of his life, books, songs and aitys. The full version is at')} ${ext('https://akyn.kz', 'akyn.kz', ctx)}.</figcaption>
</figure>`; };

// NUMÉ (бывший VOKO): демо-меню и цены условные, заказы никуда не отправляются.
const VOKO_MENU = [
  { id: 'esp', ru: 'Эспрессо', en: 'Espresso', k: ['эспрессо', 'espresso'], p: 700, milk: false },
  { id: 'ame', ru: 'Американо', en: 'Americano', k: ['американо', 'americano'], p: 900, milk: false },
  { id: 'cap', ru: 'Капучино', en: 'Cappuccino', k: ['капучино', 'капуччино', 'cappuccino'], p: 1200, milk: true },
  { id: 'lat', ru: 'Латте', en: 'Latte', k: ['латте', 'latte'], p: 1300, milk: true },
  { id: 'fla', ru: 'Флэт уайт', en: 'Flat white', k: ['флэт', 'флет', 'flat white', 'flat'], p: 1300, milk: true },
  { id: 'raf', ru: 'Раф', en: 'Raf', k: ['раф', 'raf'], p: 1500, milk: true },
  { id: 'mat', ru: 'Матча латте', en: 'Matcha latte', k: ['матча', 'matcha'], p: 1600, milk: true },
  { id: 'coc', ru: 'Какао', en: 'Hot chocolate', k: ['какао', 'cocoa', 'chocolate'], p: 1100, milk: true },
  { id: 'cro', ru: 'Круассан', en: 'Croissant', k: ['круассан', 'croissant'], p: 900, food: true },
  { id: 'che', ru: 'Чизкейк', en: 'Cheesecake', k: ['чизкейк', 'cheesecake'], p: 1500, food: true },
];
const demoVoko = ctx => { const ru = ctx.lang === 'ru'; const ph = ru
  ? ['Капучино 350 на овсяном', 'Сделай его большим', 'Добавь круассан', 'Ещё американо без сахара', 'Латте вместо капучино', 'Убери круассан']
  : ['A 350 cappuccino with oat milk', 'Make it large', 'Add a croissant', 'Another americano, no sugar', 'Latte instead of cappuccino', 'Remove the croissant'];
  return `<figure class="vkn" data-viz="vkn" data-lang="${ctx.lang}">
<script type="application/json" class="vkn-menu">${JSON.stringify(VOKO_MENU)}</script>
<div class="vkn-grid">
<div class="vkn-guest"><div class="vkn-top"><b>NUMÉ</b><span>${R(ctx, 'Гость', 'Guest')}</span></div>
<form class="vkn-form"><label class="sr" for="vkn-in-${ctx.lang}">${R(ctx, 'Что заказать или изменить', 'What to order or change')}</label><input id="vkn-in-${ctx.lang}" class="vkn-in" type="text" autocomplete="off" placeholder="${R(ctx, 'Например: капучино 350 на овсяном', 'For example: a 350 cappuccino with oat milk')}"><button type="button" class="vkn-mic" aria-label="${R(ctx, 'Сказать голосом', 'Speak')}" hidden><span></span></button><button type="submit" class="btn">${R(ctx, 'Готово', 'Send')}</button></form>
<div class="vkn-chips" role="group" aria-label="${R(ctx, 'Готовые фразы', 'Ready phrases')}">${ph.map(p => `<button type="button">${esc(p)}</button>`).join('')}</div>
<p class="vkn-said" aria-live="polite"></p>
<ul class="vkn-cart" aria-live="polite"></ul>
<p class="vkn-total"></p>
<button type="button" class="btn-ghost vkn-reset">${R(ctx, 'Начать заново', 'Start over')}</button>
</div>
<div class="vkn-bar"><div class="vkn-top"><b>${R(ctx, 'Заказ в iiko', 'Order in iiko')}</b><span class="vkn-no"></span></div><ol class="vkn-ticket"></ol><ul class="vkn-log"></ul></div>
</div>
<figcaption>${R(ctx, 'Демо-меню и цены условные. Фразы разбираются прямо в браузере, без ИИ и без сети; заказы никуда не отправляются, оплаты нет. Справа — так заказ увидит бариста в кассе iiko. Микрофон — только по нажатию, если браузер поддерживает распознавание речи.', 'The demo menu and prices are illustrative. Phrases are parsed right in the browser, with no AI and no network; no orders are sent and there is no payment. On the right is how the barista would see the order in the iiko till. The microphone works only when pressed, if the browser supports speech recognition.')}</figcaption>
</figure>`; };

// Danamic: условная сцена, без видео и без распознавания. Показывает, как титры обходят лицо.
const demoDanamic = ctx => { const ru = ctx.lang === 'ru';
  const words = ru ? ['Сегодня', 'покажу,', 'как', 'начать', 'утро', '*без', '*телефона'] : ['Today', 'I’ll', 'show', 'you', 'a', 'morning', '*without', '*a', '*phone'];
  return `<figure class="dnm" data-viz="dnm" data-lang="${ctx.lang}">
<div class="dnm-grid">
<div class="dnm-stage" aria-label="${R(ctx, 'Кадр видео: перетащите лицо', 'Video frame: drag the face')}">
<div class="dnm-scene"><svg class="dnm-person" viewBox="0 0 200 520" aria-hidden="true"><path class="b" d="M8 520V238Q8 172 100 166Q192 172 192 238V520Z"/><rect class="b" x="83" y="118" width="34" height="56" rx="12"/><ellipse cx="100" cy="80" rx="46" ry="56"/></svg></div>
<div class="dnm-face" role="slider" tabindex="0" aria-label="${R(ctx, 'Положение лица в кадре', 'Face position in the frame')}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="40"></div>
<p class="dnm-cap" aria-live="off">${words.map(w => `<span${w[0] === '*' ? ' class="acc"' : ''}>${esc(w.replace('*', ''))}</span>`).join(' ')}</p>
<span class="dnm-warn">${R(ctx, 'Титры закрывают лицо', 'Captions cover the face')}</span>
</div>
<div class="dnm-side">
<div class="dnm-mode" role="group" aria-label="${R(ctx, 'Режим титров', 'Caption mode')}"><button type="button" aria-pressed="false" data-m="plain">${R(ctx, 'Обычные титры', 'Plain captions')}</button><button type="button" aria-pressed="true" data-m="dnm">Danamic</button></div>
<p class="dnm-hint">${R(ctx, 'Перетащите лицо вверх или вниз, или нажмите кнопку. В обычном режиме титры стоят на месте и в какой-то момент закрывают лицо. Danamic ставит их на одном расстоянии от лица, а камера слегка приближает и держит говорящего.', 'Drag the face up or down, or press a button. In plain mode captions stay put and at some point cover the face. Danamic keeps them at the same distance from the face, and the camera zooms in slightly and holds the speaker.')}</p>
<div class="dnm-ctrl"><button type="button" class="btn-ghost" data-move="-1">${R(ctx, 'Лицо выше', 'Face up')}</button><button type="button" class="btn-ghost" data-move="1">${R(ctx, 'Лицо ниже', 'Face down')}</button><button type="button" class="btn-ghost dnm-play">${R(ctx, 'Проиграть фразу', 'Play the phrase')}</button></div>
<ul class="dnm-facts"><li>${R(ctx, 'Один шрифт и почти один размер', 'One font, nearly one size')}</li><li>${R(ctx, 'Слова подсвечиваются по таймингу, ударные — золотом', 'Words light up on time, stressed ones in gold')}</li><li>${R(ctx, 'Видео не покидает браузер', 'The video never leaves the browser')}</li></ul>
</div>
</div>
<figcaption>${R(ctx, 'Условная сцена: здесь нет видео и распознавания речи, только логика размещения титров. Настоящий редактор работает на', 'An illustrative scene: no video and no speech recognition here, only the caption placement logic. The real editor runs at')} ${ext('https://danamic.work-iskendir.workers.dev', 'Danamic', ctx)}.</figcaption>
</figure>`; };

// bilmo: разбор запроса без цен. Показывает, что прототип делал с моделью, ссылкой или текстом продавца.
const demoBilmo = ctx => { const ru = ctx.lang === 'ru';
  const ex = ru ? [['Toyota Camry', 'Toyota Camry'], ['BMW 5', 'BMW 5'], ['Ссылка из Дубая', 'https://example.ae/cars/zeekr-7x-2026'], ['Сообщение продавца', 'Продаю новый Zeekr 7X 2026, 0 км, растаможен, Алматы']]
    : [['Toyota Camry', 'Toyota Camry'], ['BMW 5', 'BMW 5'], ['A link from Dubai', 'https://example.ae/cars/zeekr-7x-2026'], ['A seller’s message', 'Selling a new Zeekr 7X 2026, 0 km, customs cleared, Almaty']];
  return `<figure class="blm" data-viz="blm" data-lang="${ctx.lang}">
<div class="blm-head"><b>bilmo</b><span>${R(ctx, 'Одна машина. Все цены.', 'One car. Every price.')}</span></div>
<form class="blm-form"><label class="sr" for="blm-in-${ctx.lang}">${R(ctx, 'Модель, ссылка или текст объявления', 'A model, a link or listing text')}</label><input id="blm-in-${ctx.lang}" class="blm-in" type="text" autocomplete="off" placeholder="${R(ctx, 'Модель, ссылка на объявление или текст продавца', 'A model, a listing link or a seller’s text')}"><button type="submit" class="btn">${R(ctx, 'Разобрать', 'Parse')}</button></form>
<div class="blm-chips" role="group" aria-label="${R(ctx, 'Примеры', 'Examples')}">${ex.map(([l, v]) => `<button type="button" data-v="${esc(v)}">${esc(l)}</button>`).join('')}</div>
<ol class="blm-out" aria-live="polite"></ol>
<figcaption>${R(ctx, 'Демо разбирает запрос прямо в браузере и показывает путь, который проходил прототип. Цен здесь нет: проект закрыт, а в прототипе цены официалов были на 16 декабря 2026 года.', 'The demo parses the request right in the browser and shows the path the prototype took. There are no prices here: the project is closed, and the prototype had official prices as of 16 December 2026.')}</figcaption>
</figure>`; };

const todayBlock = (ctx, t) => `<section class="chapter today-block" id="today"><h2>${esc(t.h)}</h2><ul class="today-list">${t.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul><p class="note">Источник: ${ext(t.src[0], esc(t.src[1]), ctx)}</p></section>`;
const KZD_RU_SRC = readFileSync(new URL('./content/kazdream-ru.html', import.meta.url), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
const KZD_EN_SRC = readFileSync(new URL('./content/kazdream-en.html', import.meta.url), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
const KZ_METHOD_EN = ['The investment cycle', 'What a team brings to the committee', 'Inside the investment memorandum', 'How the financial model is built', 'Market size — from data, not from decks', 'How valuation is done', 'Risk register', 'How a defence ends'];
let KZD_RU, KZ_METHOD;
const pages = [];
const add = (path, render) => pages.push({ path, render });

add('', ctx => {
  return ruHomePage(ctx);
  const L_ = v => tx(v, ctx.lang);
  const body = `
<section class="hero">
<div class="hero-viz"><canvas id="bits" aria-hidden="true"></canvas><div class="pflow"></div></div>
<div class="wrap hero-inner"><div class="hero-text">
<p class="kicker">${esc(L_(home.kicker))}</p>
<h1>${esc(L_(home.headline))}</h1>
<p class="support">${esc(L_(home.support))}</p>
<div class="cta"><a class="btn" href="${href(ctx, 'work')}">${ctx.lang === 'ru' ? 'Посмотреть проекты' : 'Explore my work'}</a><a class="btn-ghost" href="${href(ctx, 'about')}">${ctx.lang === 'ru' ? 'Обо мне' : 'About me'} <span class="arr" aria-hidden="true">→</span></a></div>
<p class="viz-cap" id="bits-cap" aria-live="off"></p>
</div></div>
${heroData(ctx)}
</section>
<nav class="page-index" aria-label="${ctx.lang === 'ru' ? 'Разделы страницы' : 'On this page'}"><div class="wrap scroll">${(ctx.lang === 'ru'
  ? [['think','Как я думаю'],['work','Проекты'],['people','Люди'],['colleagues','Отзывы'],['outside','Вне работы'],['contact','Контакты']]
  : [['think','How I think'],['work','Selected work'],['people','People'],['colleagues','What others say'],['outside','Outside of work'],['contact','Contact']]
).map(([id, t]) => `<a href="#${id}">${t}</a>`).join('')}</div></nav>
${thinkSection(ctx)}
<section class="band" id="work"><div class="wrap">
<div class="sec-head"><h2>${esc(L_(home.workH))}</h2><a href="${href(ctx, 'work')}">${ctx.lang === 'ru' ? 'Все 7 компаний' : 'All 7 companies'} →</a></div>
<ul class="work-grid feat">${home.featured.map(f => { const c = companies.find(x => x.slug === f.co); const r = c.roles[0], last = c.roles.at(-1); const y0 = r.start.slice(0, 4), y1 = last.end.slice(0, 4);
  return `<li class="wg"><a href="${href(ctx, 'work/' + c.slug)}"><span class="wg-top">${logo(ctx, c, 1.05)}<span class="wg-years">${y0 === y1 ? y0 : y0 + '–' + y1}</span></span>
<span class="wg-angle">${esc(L_(f.angle))}</span><span class="wg-title">${esc(L_(c.title))}</span>
<span class="wg-role">${c.roles.map(x => esc(L_(x.title)).replace(/ · .*/, '')).join(' → ')}<i aria-hidden="true">→</i></span></a></li>`; }).join('')}</ul>
</div></section>
<section class="band alt" id="people"><div class="wrap two">
<h2>${esc(L_(home.peopleH))}</h2><div class="prose">${L_(home.people)}<p class="note">${esc(L_(home.peopleNote))}</p></div>
</div></section>
<section class="band" id="colleagues"><div class="wrap">
<div class="sec-head"><h2>${ctx.lang === 'ru' ? 'Что говорят коллеги' : 'What others say'}</h2><a href="${href(ctx, 'about#recommendations')}">${ctx.lang === 'ru' ? 'Все 11 рекомендаций' : 'All 11 recommendations'} →</a></div>
<div class="pulls">${recommendations.filter(r => r.featured).sort((a, b) => a.featured - b.featured).map(r => `<figure><blockquote>“${esc(r.pull)}”</blockquote><figcaption>${avatar(ctx, r)}<span class="rec-who">${ext(r.url, esc(r.name), ctx, 'rec-name')}<span>${esc(r.headline)}</span></span></figcaption></figure>`).join('')}</div>
</div></section>
${posts.length ? (() => { const ak = posts.find(p => p.slug === 'akyn'); const T = (p, k) => (ctx.lang !== 'ru' && p[k + '_en']) || p[k]; return `<section class="band alt" id="outside"><div class="wrap">
<div class="sec-head"><div><h2>${esc(L_(home.outsideH))}</h2><p>${esc(L_(home.outsideSub))}</p></div><a href="${href(ctx, 'lab')}">${ctx.lang === 'ru' ? 'Вся лаборатория' : 'The whole lab'} →</a></div>
${ak ? `<article class="memorial"><div><p class="kicker">akyn.kz</p><h3>${esc(T(ak, 'title'))}</h3><p>${esc(T(ak, 'summary'))}</p><div class="cta"><a class="btn" href="${href(ctx, 'lab/akyn')}">${ctx.lang === 'ru' ? 'Как я его делал' : 'How I made it'}</a>${ext('https://akyn.kz', ctx.lang === 'ru' ? 'Открыть akyn.kz' : 'Open akyn.kz', ctx, 'btn-ghost')}</div></div></article>` : ''}
${labCards(ctx, posts.filter(p => p.slug !== 'akyn' && p.slug !== 'luck').sort((a, b) => (b.featured === true) - (a.featured === true)).slice(0, 3))}
</div></section>`; })() : ''}
${contactBlock(ctx)}`;
  return { title: L_(home.title), description: L_(home.description), body, jsonld: [personLd(ctx.lang), { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Nurkhan Iskendir', url: site.url, inLanguage: ctx.lang }] };
});

function contactBlock(ctx, h1 = false) {
  const L_ = v => tx(v, ctx.lang);
  const H = h1 ? 'h1' : 'h2';
  return `<section class="band accent contact" id="contact"><div class="wrap">
<${H}>${esc(L_(home.contactH))}</${H}>
<p class="lead">${esc(L_(home.contactText))}</p>
<ul class="ways3">${home.ways.map(([h, t]) => `<li><b>${esc(L_(h))}</b><span>${esc(L_(t))}</span></li>`).join('')}</ul>
<div class="cta">${ext(ctx.lang === 'ru' ? site.booking : site.bookingEn, (ctx.lang === 'ru' ? 'Записаться на звонок' : 'Book a call'), ctx, 'btn')}${ext(site.telegram, ctx.lang === 'ru' ? 'Написать в Telegram' : 'Message me on Telegram', ctx, 'btn-ghost')}<a class="btn-ghost" href="mailto:${site.email}">${ctx.lang === 'ru' ? 'Написать на почту' : 'Send an email'}</a></div>
<ul class="contact-list">
<li><span>${ctx.lang === 'ru' ? 'Звонок' : 'Call'}</span>${ext(ctx.lang === 'ru' ? site.booking : site.bookingEn, ctx.lang === 'ru' ? '30 минут, будни 14:00–18:00 (Астана)' : '30 min, weekdays 2–6 pm (Astana)', ctx)}</li>
<li><span>Telegram</span>${ext(site.telegram, site.telegramHandle, ctx)}</li>
<li><span>Email</span><a href="mailto:${site.email}">${site.email}</a></li>
<li><span>LinkedIn</span>${me(site.linkedin, 'linkedin.com/in/nurkhan-iskendir', ctx)}</li>
<li><span>GitHub</span>${me(site.github, 'github.com/workiskendir-hue', ctx)}</li>
<li><span>Instagram</span>${me(site.instagram, '@khvnfused', ctx)}</li>
${site.cv ? `<li><span>CV</span><a href="${asset(ctx, site.cv)}">${esc(L_(ui.cv))}</a></li>` : ''}
<li><span>${ctx.lang === 'ru' ? 'Где' : 'Where'}</span>${esc(L_(site.location))}</li>
</ul>
</div></section>`;
}

add('work', ctx => {
  const to = href(ctx, 'about#companies');
  return { title: R(ctx, 'Компании и продукты — Нурхан Искендир', 'Companies and products — Nurkhan Iskendir'), description: R(ctx, 'Каталог компаний и продуктов переехал на страницу «Обо мне».', 'The companies catalogue now lives on the About page.'), redirect: to, body: `
<section class="page-head"><div class="wrap"><h1>${R(ctx, 'Компании и продукты', 'Companies and products')}</h1><p class="lead">${R(ctx, 'Каталог теперь на странице «Обо мне».', 'The catalogue now lives on the About page.')}</p><p><a class="btn" href="${to}">${R(ctx, 'Перейти к компаниям', 'Go to companies')}</a></p></div></section>
<script>location.replace(${JSON.stringify(to)})</script>` };
});

for (const c of byOrder) {
  add('work/' + c.slug, ctx => {
    if (c.slug === 'kazdream') return kazdreamRu(ctx, c);
    const L_ = v => tx(v, ctx.lang);
    const cs = cases[c.slug];
    const idx = byOrder.indexOf(c);
    const prev = byOrder[(idx - 1 + byOrder.length) % byOrder.length], next = byOrder[(idx + 1) % byOrder.length];
    const numbered = c.slug === 'mycar';
    const links = [
      c.links.website && ext(c.links.website, L_(ui.visit), ctx, 'btn'),
      c.links.transition && ext(c.links.transition, 'Unico Play × Freedom', ctx, 'btn-ghost'),
      c.links.current && ext(c.links.current, 'MOST Finance', ctx, 'btn-ghost'),
    ].filter(Boolean).join('');
    const toc = cs.chapters.length > 2 ? `<nav class="toc scroll" aria-label="${ctx.lang === 'ru' ? 'Главы' : 'Chapters'}">${cs.chapters.map((ch, i) => `<a href="#${ch.id}">${numbered ? `<b>${String(i + 1).padStart(2, '0')}</b>` : ''}${esc(L_(ch.h))}</a>`).join('')}</nav>` : '';
    const body = `
<section class="case-hero"><div class="wrap">
<a class="back" href="${href(ctx, 'about#companies')}">← ${ctx.lang === 'ru' ? 'Компании и продукты' : 'Companies and products'}</a>
<p class="case-name">${logo(ctx, c, 1.7, 'logo case-logo')}${c.currentName !== c.name ? `<span>${ctx.lang === 'ru' ? 'сейчас' : 'now'}: ${esc(c.currentName)}</span>` : ''}</p>
<h1>${esc(L_(c.title))}</h1>
<p class="lead">${esc(L_(c.summary))}</p>
<dl class="meta">
<div><dt>${esc(L_(ui.role))}</dt><dd>${c.roles.map(r => `${esc(L_(r.title))}<br><span>${esc(L_(r.period))}</span>`).join('<br>')}</dd></div>
<div><dt>${esc(L_(ui.sector))}</dt><dd>${esc(L_(c.sector))}<br><span>${esc(L_(c.location))}</span></dd></div>
${L_(c.status) ? `<div><dt>${ctx.lang === 'ru' ? 'Сегодня' : 'Today'}</dt><dd>${esc(L_(c.status))}</dd></div>` : ''}
</dl>
${links ? `<div class="cta">${links}</div>` : ''}
${false ? `<ul class="figures small">${c.metrics.map(m => `<li><b>${esc(m.value)}</b><span>${esc(L_(m.label))}</span><em>${esc(L_(m.period))}</em></li>`).join('')}</ul>` : ''}
</div></section>
${toc ? `<div class="toc-bar"><div class="wrap">${toc}</div></div>` : ''}
<section class="case-body"><div class="wrap">
<p class="case-lede">${esc(L_(cs.lede))}</p>
${cs.chapters.map((ch, i) => `<section class="chapter" id="${ch.id}">
<h2>${numbered ? `<span class="num">${String(i + 1).padStart(2, '0')}</span>` : ''}${esc(L_(ch.h))}</h2>
${L_(ch.body) ? `<div class="prose">${L_(ch.body)}</div>` : ''}
${ch.photo ? `<figure class="photo"><img src="${asset(ctx, 'img/' + ch.photo.src)}" alt="${esc(L_(ch.photo.alt))}" loading="lazy"><figcaption>${esc(L_(ch.photo.alt))}</figcaption></figure>` : ''}
${ch.viz ? VIZ[ch.viz](ctx) : ''}
</section>`).join('')}
${ruToday[c.slug] ? todayBlock(ctx, ruToday[c.slug]) : ''}
${c.press?.length ? `<section class="chapter" id="press"><h2>${ctx.lang === 'ru' ? 'В прессе' : 'In the press'}</h2>${pressList(c.press, ctx)}</section>` : ''}
${recSection(recommendations.filter(r => r.cases.includes(c.slug)), ctx, ctx.lang === 'ru' ? 'Что говорят коллеги' : 'What colleagues say')}
</div></section>
<nav class="pn" aria-label="${ctx.lang === 'ru' ? 'Другие кейсы' : 'More cases'}"><div class="wrap">
<a href="${href(ctx, 'work/' + prev.slug)}" style="--co:${prev.accent}"><span>← ${esc(L_(ui.prev))}</span><b>${logo(ctx, prev, 1.1)}</b></a>
<a href="${href(ctx, 'work/' + next.slug)}" style="--co:${next.accent}"><span>${esc(L_(ui.next))} →</span><b>${logo(ctx, next, 1.1)}</b></a>
</div></nav>`;
    const jsonld = { '@context': 'https://schema.org', '@type': 'Article', headline: L_(c.title), about: { '@type': 'Organization', name: c.name, url: c.links.website || undefined }, author: { '@type': 'Person', name: 'Nurkhan Iskendir', url: site.url }, inLanguage: ctx.lang };
    return { title: caseTitle(ctx, c), description: caseDesc(ctx, c), body, jsonld, accent: c.accent };
  });
}

add('approach/investment-office', ctx => ruInvestOffice(ctx));

add('approach', ctx => {
  return ruApproachPage(ctx);
  const L_ = v => tx(v, ctx.lang);
  const ru = ctx.lang === 'ru';
  return { title: `${L_(approach.title)} — Nurkhan Iskendir`, description: L_(approach.intro), body: `
<section class="page-head"><div class="wrap"><h1>${esc(L_(approach.title))}</h1><p class="lead">${esc(L_(approach.intro))}</p></div></section>
${thinkSection(ctx, true)}
<section class="band alt"><div class="wrap"><h2>${esc(L_(approach.toolsH))}</h2><ol class="approach">${approach.sections.map(s => `<li><h3>${esc(L_(s.h))}</h3><p>${esc(L_(s.t))}</p><a href="${href(ctx, s.href)}">${ru ? 'Пример' : 'See the example'} →</a></li>`).join('')}</ol></div></section>
<section class="band" id="how"><div class="wrap">
<div class="sec-head"><div><h2>${esc(L_(approach.processH))}</h2><p>${ru ? '15 команд, ~200 специалистов. Попробуйте сами.' : '15 teams, ~200 people. Try them.'}</p></div><a href="${href(ctx, 'work/mycar')}">${ru ? 'Весь кейс Mycar' : 'Full Mycar case'} →</a></div>
<div class="how" data-viz="tabs">
<div class="seg-tabs" role="tablist" data-ind aria-label="${ru ? 'Процессы' : 'Processes'}">${[['feat', ru ? 'Путь одной фичи' : 'Anatomy of a feature'], ['beat', ru ? 'Ритм управления' : 'Management heartbeat'], ['eco', ru ? 'Карта экосистемы' : 'Ecosystem map']].map(([id, t], i) => `<button role="tab" type="button" id="how-t-${id}" aria-controls="how-${id}" aria-selected="${i === 0}">${t}</button>`).join('')}</div>
<div role="tabpanel" id="how-feat" aria-labelledby="how-t-feat">${VIZ.feature(ctx)}</div>
<div role="tabpanel" id="how-beat" aria-labelledby="how-t-beat" hidden>${VIZ.heartbeat(ctx)}</div>
<div role="tabpanel" id="how-eco" aria-labelledby="how-t-eco" hidden>${VIZ.ecosystem(ctx)}</div>
</div></div></section>
<section class="band alt" id="decisions"><div class="wrap">
<div class="sec-head"><h2>${esc(L_(home.decisionsH))}</h2><p>${esc(L_(home.decisionsSub))}</p></div>
<div class="decisions">${home.decisions.map((d, i) => { const c = companies.find(x => x.slug === d.co); return `<details style="--co:${c.accent}"${i === 0 ? ' open' : ''}><summary><span class="dco">${logo(ctx, c, 0.8)}</span><span class="dq">${esc(L_(d.q))}</span></summary>
<dl>${[['c', ru ? 'Контекст' : 'Context'], ['d', ru ? 'Решение' : 'Decision'], ['e', ru ? 'Исполнение' : 'Execution'], ['o', ru ? 'Результат' : 'Outcome']].map(([k, n]) => `<div><dt>${n}</dt><dd>${esc(L_(d[k]))}</dd></div>`).join('')}</dl>
<a href="${href(ctx, 'work/' + c.slug)}">${esc(L_(ui.explore))} →</a></details>`; }).join('')}</div>
</div></section>
<section class="band" id="principles"><div class="wrap"><h2>${esc(L_(home.principlesH))}</h2><ol class="principles">${home.principles.map(([h, t]) => `<li><b>${esc(L_(h))}</b><p>${esc(L_(t))}</p></li>`).join('')}</ol></div></section>` };
});

add('about', ctx => {
  return ruAboutPage(ctx);
  const L_ = v => tx(v, ctx.lang);
  const ru = ctx.lang === 'ru';
  const gRank = n => gallupAll.indexOf(n) + 1;
  const gDom = n => gallupDomains.find(d => d.themes.includes(n));
  const gal = gallup.top.length ? `<section class="band" id="gallup"><div class="wrap">
<div class="gallup-head2"><div><p class="kicker">${esc(L_(gallup.date))}</p><h2>Gallup CliftonStrengths</h2></div><p class="lead">${esc(L_(gallup.lead))}</p></div>
<div class="g-dna" aria-hidden="true">${gallupAll.map((n, i) => `<i style="--c:${gDom(n).color}"${i < 10 ? ' class="t"' : ''}></i>`).join('')}</div>
<div class="g-grid" role="list">${gallupDomains.map(d => `<div class="g-col" style="--c:${d.color}" role="listitem"><h3>${esc(L_(d.name))}</h3><ol>${[...d.themes].sort((x, y) => gRank(x) - gRank(y)).map(n => { const r = gRank(n); return `<li class="${r <= 5 ? 'top5' : r <= 10 ? 'top10' : ''}"><span>${r}</span>${esc(n)}</li>`; }).join('')}</ol></div>`).join('')}</div>
<div class="g-legend"><span><i class="l5"></i>${ru ? 'Топ-10 — мои сильные стороны' : 'Top 10 — my strongest themes'}</span><span><i></i>${ru ? '11–34 — остальные темы' : '11–34 — the rest'}</span></div>
<ol class="g-top5">${gallup.top.slice(0, 5).map((g, i) => `<li style="--c:${gDom(g.name).color}"><span>${i + 1}</span><b>${esc(g.name)}</b><p>${esc(L_(g.text))}</p></li>`).join('')}</ol>
</div></section>` : '';
  const statuses = byOrder.map(c => `<li><span class="st-logo">${logo(ctx, c, 0.9)}</span><span class="st-text">${L_(c.status) ? esc(L_(c.status)) : `<b>${esc(c.name)}</b>`}</span><span class="st-link">${c.links.website ? ext(c.links.website, c.links.website.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), ctx) : c.links.current ? ext(c.links.current, c.links.current.replace(/^https?:\/\//, '').replace(/\/$/, ''), ctx) : ''}</span></li>`).join('');
  return { title: L_(about.metaTitle), description: L_(about.lead), body: `
<section class="page-head about-head"><div class="wrap about-grid">
<div><h1>${esc(L_(about.title))}</h1><p class="lead">${esc(L_(about.lead))}</p><div class="cta">${ext(ru ? site.booking : site.bookingEn, ru ? 'Записаться на звонок' : 'Book a call', ctx, 'btn')}${ext(site.telegram, ru ? 'Написать в Telegram' : 'Message me on Telegram', ctx, 'btn-ghost')}${site.cv ? `<a class="btn-ghost" href="${asset(ctx, site.cv)}">${esc(L_(ui.cv))}</a>` : ''}</div></div>
<img class="about-portrait" src="${asset(ctx, 'img/about.jpg')}" alt="${ru ? 'Нурхан Искендир за работой' : 'Nurkhan Iskendir at work'}" width="900" height="1125">
</div></section>
<section class="band" id="story"><div class="wrap two"><h2>${ru ? 'Моя история' : 'My story'}</h2><div class="prose">${L_(about.bio)}</div></div></section>
<section class="band career" id="career"><div class="wrap">
<div class="sec-head"><h2>${ru ? 'Карьера по годам' : 'Career at a glance'}</h2><p>${ru ? 'Руководящие роли и консалтинг с 2017 года' : 'Executive and advisory roles since 2017'}</p></div>
${timeline(ctx)}</div></section>
<section class="band alt" id="facts"><div class="wrap"><h2>${esc(L_(about.factsH))}</h2><dl class="facts">${about.facts.map(([k, v]) => `<div><dt>${esc(L_(k))}</dt><dd>${esc(L_(v))}</dd></div>`).join('')}</dl></div></section>
${gal}
<section class="band" id="talks"><div class="wrap"><h2>${esc(L_(about.talksH))}</h2>
<div class="talks">${about.talks.map(t => `<article class="talk${t.img ? ' has-img' : ''}">${t.img ? `<img src="${asset(ctx, t.img)}" alt="${esc(L_(t.title))}" loading="lazy">` : ''}<div><p class="talk-meta">${esc(L_(t.date))} · ${esc(L_(t.place))}</p><h3>${t.url ? ext(t.url, esc(L_(t.title)), ctx, 'talk-link') : esc(L_(t.title))}</h3>${t.text ? `<p>${esc(L_(t.text))}</p>` : ''}</div></article>`).join('')}</div>
</div></section>
<section class="band alt" id="recognition"><div class="wrap"><h2>${esc(L_(about.recognitionH))}</h2>
<ul class="recog">${about.recognition.map(r => { const c = companies.find(x => x.slug === r.co); return `<li><span class="st-logo">${logo(ctx, c, 0.9)}</span><span>${esc(L_(r.text))}${r.url ? ` ${ext(r.url, ru ? 'источник' : 'source', ctx, 'ext small')}` : ''}</span></li>`; }).join('')}</ul>
<p class="note earlier">${esc(L_(about.earlier))}</p></div></section>
<section class="band" id="status"><div class="wrap"><h2>${esc(L_(about.statusH))}</h2><ul class="statuses">${statuses}</ul></div></section>
<section class="band alt" id="recommendations"><div class="wrap">${recSection(recommendations, ctx, ru ? 'Рекомендации' : 'Recommendations')}</div></section>
${contactBlock(ctx)}`,
    jsonld: { '@context': 'https://schema.org', '@type': 'ProfilePage', mainEntity: personLd(ctx.lang), inLanguage: ctx.lang } };
});

add('lab', ctx => {
  const L_ = v => tx(v, ctx.lang);
  const ru = ctx.lang === 'ru';
  const n = { all: posts.length, note: posts.filter(p => p.type === 'note').length, project: posts.filter(p => p.type === 'project').length };
  const chips = [['all', ru ? 'Все' : 'All'], ['note', ru ? 'Заметки' : 'Notes'], ['project', ru ? 'Проекты' : 'Projects']]
    .map(([k, t], i) => `<button type="button" data-f="${k}" aria-pressed="${i === 0}">${t} <span>${n[k]}</span></button>`).join('');
  return { title: `${L_(labPage.title)} — Nurkhan Iskendir`, description: L_(labPage.intro), body: `
<section class="page-head"><div class="wrap"><h1>${esc(L_(labPage.title))}</h1><p class="lead">${esc(L_(labPage.intro))}</p>
<p class="note"><a href="${asset(ctx, 'lab/rss.xml')}">RSS</a></p></div></section>
<section class="band"><div class="wrap" data-viz="labfilter">
${posts.length ? `<div class="chips" role="group" aria-label="${ru ? 'Фильтр' : 'Filter'}">${chips}</div>${labCards(ctx, [...posts.filter(p => p.featured), ...posts.filter(p => !p.featured)])}<p class="empty" hidden>${esc(L_(labPage.empty))}</p>` : `<p class="empty">${esc(L_(labPage.empty))}</p>`}
</div></section>` };
});

for (const p of posts) {
  add('lab/' + p.slug, ctx => {
    const ru = ctx.lang === 'ru';
    const others = posts.filter(x => x !== p).slice(0, 3);
    const body = `<article class="post"><div class="wrap narrow">
<a class="back" href="${href(ctx, 'lab')}">← ${ru ? 'Лаборатория' : 'Lab'}</a>
<p class="lab-meta"><span class="lab-type ${p.type}">${p.type === 'project' ? (ru ? 'Проект' : 'Project') : (ru ? 'Заметка' : 'Note')}</span><span>${esc(fmtDate(p.date, ctx.lang))}</span><span>${p.minutes} ${ru ? 'мин чтения' : 'min read'}</span>${p.status ? `<span>${esc(!ru && p.status_en ? p.status_en : p.status)}</span>` : ''}${p.github ? '<span class="lab-oss">Open source</span>' : ''}</p>
${(() => { const en = !ru && p.html_en; const PL = en ? 'en' : p.lang; return `<h1 lang="${PL}">${esc(en ? p.title_en : p.title)}</h1>
${p.summary ? `<p class="lead" lang="${PL}">${esc(en ? p.summary_en : p.summary)}</p>` : ''}`; })()}
${p.link || p.github ? `<div class="cta">${p.link ? ext(p.link, ru ? 'Открыть проект' : 'Open the project', ctx, 'btn') : ''}${p.github ? ext(p.github, ru ? 'Исходный код на GitHub' : 'Source code on GitHub', ctx, p.link ? 'btn-ghost' : 'btn') : ''}</div>` : ''}
${p.cover ? `<figure class="post-cover${p.cover_bg === 'dark' ? ' dark' : ''}"><img src="${asset(ctx, p.cover)}" alt="${esc((!ru && p.cover_alt_en) || p.cover_alt || '')}" decoding="async" fetchpriority="high"></figure>` : ''}
${(() => { const D = { '5x5': demo5x5, nume: demoVoko, akyn: demoAkyn, danamic: demoDanamic, bilmo: demoBilmo }[p.slug]; const html = (!ru && p.html_en ? p.html_en : p.html).replace(/src="img\//g, `src="${asset(ctx, 'img/')}`); const demo = D ? `<div class="post-demo">${D(ctx)}</div>` : ''; const has = html.includes('data-slot="demo"'); return `<div class="post-body prose" lang="${!ru && p.html_en ? 'en' : p.lang}">${has ? html.replace('<div data-slot="demo"></div>', demo) : html}</div>${has ? '' : demo}`; })()}
${p.tags.length ? `<p class="tags">${(!ru && p.tags_en.length ? p.tags_en : p.tags).map(t => `<span>${esc(t)}</span>`).join('')}</p>` : ''}
${p.source ? `<p class="note">${ru ? 'Впервые опубликовано' : 'First published'}: ${ext(p.source, 'LinkedIn', ctx)}</p>` : ''}
</div></article>
${others.length ? `<section class="band alt"><div class="wrap"><h2>${ru ? 'Ещё из лаборатории' : 'More from the lab'}</h2>${labCards(ctx, others)}</div></section>` : ''}`;
    return { title: `${(!ru && p.title_en) || p.title} — Nurkhan Iskendir`, description: (!ru && p.summary_en) || p.summary || p.title, body,
      jsonld: { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, datePublished: p.date, inLanguage: p.lang, author: { '@type': 'Person', name: 'Nurkhan Iskendir', url: site.url } } };
  });
}

add('contact', ctx => {
  return { title: 'Контакты — Нурхан Искендир', description: ruHome.contactText, body: ruContact(ctx, true, true) };
  const L_ = v => tx(v, ctx.lang);
  return { title: `${L_(ui.nav.contact)} — Nurkhan Iskendir`, description: L_(home.contactText), body: contactBlock(ctx, true) };
});

// ---------- write ----------
for (const l of LANGS) {
  for (const p of pages) {
    const depth = segs(p.path).length + (l.dir ? 1 : 0);
    const ctx = { lang: l.code, depth };
    setLang(l.code);
    const r = p.render(ctx);
    if (!r) continue;
    const html = layout(ctx, { ...r, path: p.path });
    const file = join(OUT, l.dir, p.path, 'index.html');
    mkdirSync(dirname(file), { recursive: true });
    writeFileSync(file, l.code === 'en' ? toEn(html) : html);
  }
}
mkdirSync(join(OUT, 'assets'), { recursive: true });
for (const f of readdirSync('assets')) copyFileSync(join('assets', f), join(OUT, 'assets', f));
if (existsSync('public')) {
  for (const f of readdirSync('public', { recursive: true, withFileTypes: true })) {
    if (!f.isFile()) continue;
    const src = join(f.parentPath ?? f.path, f.name), rel = src.slice('public/'.length);
    mkdirSync(dirname(join(OUT, rel)), { recursive: true }); copyFileSync(src, join(OUT, rel));
  }
}
// 404
for (const l of LANGS) {
  const ctx = { lang: l.code, depth: PREVIEW && l.dir ? 1 : 0, base: PREVIEW ? '' : '/', noindex: true };
  setLang(l.code);
  const ru = l.code === 'ru';
  const body = `<section class="nf"><div class="wrap"><p class="nf-code" aria-hidden="true">404<span class="dot">.</span></p><h1>${ru ? 'Страница не найдена' : 'Page not found'}</h1><p class="lead">${ru ? 'Возможно, ссылка устарела или в адресе опечатка.' : 'The link may be out of date, or the address has a typo.'}</p><div class="cta"><a class="btn" href="${href(ctx, '')}">${ru ? 'На главную' : 'Go to the home page'}</a><a class="btn-ghost" href="${href(ctx, 'about')}">${ru ? 'Обо мне' : 'About'}</a><a class="btn-ghost" href="${href(ctx, 'contact')}">${ru ? 'Контакты' : 'Contact'}</a></div></div></section>`;
  const html = layout(ctx, { title: (ru ? 'Страница не найдена' : 'Page not found') + ' — Nurkhan Iskendir', description: ru ? 'Страница не найдена' : 'Page not found', body, path: '' });
  writeFileSync(join(OUT, l.dir, '404.html'), l.code === 'en' ? toEn(html) : html);
}
// SEO files
const urls = LANGS.flatMap(l => pages.filter(p => p.path !== 'work').map(p => absUrl(l.code, p.path)));
if (site.url) writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${LANGS.flatMap(l => pages.filter(p => p.path !== 'work').map(p => `<url><loc>${absUrl(l.code, p.path)}</loc><lastmod>${BUILD_DATE}</lastmod>${LANGS.map(x => `<xhtml:link rel="alternate" hreflang="${x.code}" href="${absUrl(x.code, p.path)}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${absUrl('ru', p.path)}"/></url>`)).join('\n')}\n</urlset>\n`);
const xe = v => String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;');
mkdirSync(join(OUT, 'lab'), { recursive: true });
writeFileSync(join(OUT, 'lab', 'rss.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>Nurkhan Iskendir — Lab</title><link>${site.url}/lab/</link><description>Notes and projects</description>\n${posts.map(p => `<item><title>${xe(p.title)}</title><link>${site.url}/lab/${p.slug}/</link><guid>${site.url}/lab/${p.slug}/</guid>${/^\d{4}-\d{2}-\d{2}$/.test(p.date) ? `<pubDate>${new Date(p.date).toUTCString()}</pubDate>` : ''}<description>${xe(p.summary || '')}</description></item>`).join('\n')}\n</channel></rss>\n`);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n${site.url ? `Sitemap: ${site.url}/sitemap.xml\n` : ''}`);
const strip = h => h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
writeFileSync(join(OUT, 'llms.txt'), `# Nurkhan Iskendir (Нурхан Искендир)

> Chief Product Officer based in Astana, Kazakhstan. In digital products since 2017: automotive (Mycar), fintech (MOST, concept), esports (INUI Gaming), streaming (Unico Play) and super apps (Aitu by BTS Digital). Founder of Antidolg.kz; former Head of Investment Office at Kazdream Group.

Contact: book a call ${site.bookingEn} (in Russian: ${site.booking}), Telegram ${site.telegramHandle} (${site.telegram}), email ${site.email}, LinkedIn ${site.linkedin}, GitHub ${site.github}, Instagram ${site.instagram}

## About
${strip(tx(aboutIntro, 'en'))}
About page (career, companies, Gallup, mentoring, talks, press, recommendations): ${absUrl('en', 'about')}

## Roles and outcomes
${byOrder.map(c => `### ${c.name}\n${c.roles.map(r => `- ${tx(r.title, 'en')}, ${tx(r.period, 'en')}`).join('\n')}\n- Sector: ${tx(c.sector, 'en')}\n- Summary: ${tx(c.summary, 'en')}\n${c.metrics.map(m => `- ${m.value} ${tx(m.label, 'en')}`).join('\n')}\n- Case study: ${absUrl('en', 'work/' + c.slug)}${c.links.website ? `\n- Product: ${c.links.website}` : ''}`).join('\n\n')}

## What colleagues say
${recommendations.slice(0, 4).map(r => `- ${r.name} (${r.headline}): "${(r.pull || r.text.split('\n')[0]).slice(0, 240)}"`).join('\n')}

## Lab (own projects and notes)
${posts.map(p => `- ${p.title_en || p.title}: ${p.summary_en || p.summary || ''} ${absUrl('en', 'lab/' + p.slug)}`).join('\n')}

## Pages
${pages.filter(p => p.path !== 'work').map(p => `- ${absUrl('en', p.path)}`).join('\n')}
`);
console.log(`Built ${LANGS.length * pages.length} pages into ${OUT}/`);

// IndexNow: on Cloudflare Pages production builds, tell Bing/Yandex the site changed.
const INDEXNOW_KEY = site.indexNowKey; // public/<key>.txt must contain the same key
if (INDEXNOW_KEY && site.url && process.env.CF_PAGES && process.env.CF_PAGES_BRANCH === 'main') {
  const urlList = LANGS.flatMap(l => pages.filter(p => p.path !== 'work').map(p => absUrl(l.code, p.path)));
  try {
    const r = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: new URL(site.url).host, key: INDEXNOW_KEY, keyLocation: `${site.url}/${INDEXNOW_KEY}.txt`, urlList }),
    });
    console.log(`IndexNow: ${r.status} for ${urlList.length} URLs`);
  } catch (e) { console.log('IndexNow skipped:', e.message); }
}
