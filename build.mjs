// BeyondCV static site generator. No dependencies, Node 20+.
//   node build.mjs                 builds dist/ from me/profile.json, or from example/ if me/ does not exist
//   PROFILE_DIR=example node build.mjs   force a profile folder
//   SITE_URL=https://you.pages.dev node build.mjs   absolute canonical, hreflang, sitemap and Open Graph links
import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync, cpSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { esc, makeL, inline, md, plain, clip } from './lib/text.mjs';
import { ui as uiFor, LANG_LABEL, LOCALE } from './lib/ui.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const DIR = join(ROOT, process.env.PROFILE_DIR || (existsSync(join(ROOT, 'me/profile.json')) ? 'me' : 'example'));
const OUT = join(ROOT, process.env.OUT_DIR || 'dist');
const P = JSON.parse(readFileSync(join(DIR, 'profile.json'), 'utf8'));
const S = P.site || {};
const LANGS = S.languages?.length ? S.languages : ['en'];
const DEF = LANGS[0];
const L = makeL(LANGS);
const BASE = (process.env.SITE_URL || S.url || '').replace(/\/$/, '');
const TODAY = new Date().toISOString().slice(0, 10);
const ACCENT = /^#[0-9a-f]{3,8}$/i.test(S.accent || '') ? S.accent : '#315cff';
const person = P.person || {};
const companies = (P.companies || []).filter(c => c.slug && c.name);
const cases = companies.filter(c => c.case && L(c.case.title, DEF));
const lab = (P.lab || []).filter(x => x.slug && x.title);
const has = { approach: !!P.approach?.steps?.length, lab: lab.length > 0 };
const NAV = ['about', has.approach && 'approach', has.lab && 'lab', 'contact'].filter(Boolean);

// ---------- paths ----------
const prefix = lang => (lang === DEF ? '' : '/' + lang);
const href = (lang, path = '') => `${prefix(lang)}/${path}`.replace(/\/+/g, '/');
const abs = (lang, path = '') => BASE + href(lang, path);
const asset = p => '/' + String(p).replace(/^\/+/, '');
const absAsset = p => (BASE ? BASE + asset(p) : asset(p));

// ---------- small building blocks ----------
const ext = (url, label, t, cls = 'ext', rel = 'noopener') =>
  `<a class="${cls}" href="${esc(url)}" rel="${rel}" target="_blank">${label}<span class="arr" aria-hidden="true">↗</span><span class="sr"> (${esc(t.external)})</span></a>`;
const SOCIAL = { linkedin: 'LinkedIn', github: 'GitHub', instagram: 'Instagram', x: 'X', telegram: 'Telegram', youtube: 'YouTube', medium: 'Medium', behance: 'Behance', dribbble: 'Dribbble', facebook: 'Facebook', threads: 'Threads', substack: 'Substack' };
const socials = () => Object.entries(person.links || {}).filter(([, u]) => u);
const telegramUrl = () => person.telegram ? (person.telegram.startsWith('http') ? person.telegram : `https://t.me/${person.telegram.replace(/^@/, '')}`) : '';
const paras = (v, lang) => { const x = L(v, lang); return (Array.isArray(x) ? x : String(x || '').split(/\n\s*\n/)).filter(Boolean).map(p => `<p>${inline(p)}</p>`).join(''); };
// CV: person.cv (string or per language), otherwise any cv/*-CV-<LANG>.pdf made by scripts/cv.mjs.
const cvFiles = existsSync(join(DIR, 'cv')) ? readdirSync(join(DIR, 'cv')).filter(f => f.endsWith('.pdf')) : [];
const cvHref = lang => {
  const c = person.cv;
  const p = c ? (typeof c === 'string' ? c : (c[lang] || c[DEF] || Object.values(c)[0])) : (() => { const f = cvFiles.find(f => f.toUpperCase().endsWith(`-${lang.toUpperCase()}.PDF`)) || cvFiles.find(f => f.toUpperCase().endsWith(`-${DEF.toUpperCase()}.PDF`)) || cvFiles[0]; return f && 'cv/' + f; })();
  return p ? asset(p) : '';
};

function bookingBtn(t, cls = 'btn') {
  return person.booking ? ext(person.booking, esc(t.book), t, cls) : '';
}

// Industry words in the hero: {slug:word} becomes a button that shows the company logo.
function tokens(text, lang, t) {
  return inline(String(text || '')).replace(/\{([\w-]+):([^}]+)\}/g, (_, slug, word) => {
    const ind = P.industries?.[slug];
    if (!ind) return word;
    return `<span class="ind" role="button" tabindex="0" data-ind="${esc(slug)}" aria-expanded="false" aria-describedby="ind-${esc(slug)}">${word}</span><span class="sr" id="ind-${esc(slug)}">${esc(ind.name || '')}${ind.note ? ' · ' + esc(L(ind.note, lang)) : ''}</span>`;
  });
}

function logoImg(c, size = '') {
  if (c.logo) return `<img class="logo${size}" src="${asset(c.logo)}" alt="${esc(c.name)}" loading="lazy" decoding="async">`;
  const ini = c.name.split(/\s+/).map(w => w[0]).join('').slice(0, 2).toUpperCase();
  return `<span class="logo-ini${size}" aria-hidden="true">${esc(ini)}</span>`;
}

// ---------- structured data ----------
function personLd(lang) {
  const sameAs = socials().map(([, u]) => u);
  if (telegramUrl()) sameAs.push(telegramUrl());
  return {
    '@type': 'Person', '@id': BASE + '/#person', name: L(person.name, lang), jobTitle: L(person.role, lang),
    url: abs(lang), ...(person.photo && { image: absAsset(person.photo) }), ...(person.email && { email: 'mailto:' + person.email }),
    ...(sameAs.length && { sameAs }),
    ...(person.location && { address: { '@type': 'PostalAddress', addressLocality: L(person.location, lang) } }),
    ...((P.education || []).length && { alumniOf: P.education.map(e => ({ '@type': 'CollegeOrUniversity', name: L(e.school, lang), ...(e.url && { sameAs: e.url }) })) }),
    ...((P.languages || []).length && { knowsLanguage: P.languages.map(x => L(x.name, lang)) }),
    ...(companies[0] && !companies[0].past && { worksFor: { '@type': 'Organization', name: companies[0].name, ...(companies[0].url && { url: companies[0].url }) } })
  };
}
function ld(lang, page, extra = []) {
  const graph = [personLd(lang),
    { '@type': 'WebSite', '@id': BASE + '/#website', url: abs(DEF), name: L(person.name, lang), inLanguage: LANGS, publisher: { '@id': BASE + '/#person' } },
    { '@type': page.type || 'WebPage', '@id': abs(lang, page.path) + '#page', url: abs(lang, page.path), name: page.title, description: page.description, inLanguage: lang, isPartOf: { '@id': BASE + '/#website' }, ...(page.type === 'ProfilePage' && { mainEntity: { '@id': BASE + '/#person' } }), dateModified: TODAY },
    ...extra];
  return `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;
}
const crumbsLd = (lang, items) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(lang, path) })) });

// ---------- layout ----------
function layout(lang, page, body) {
  const t = uiFor(lang);
  const name = L(person.name, lang);
  const ogImg = existsSync(join(DIR, `img/og-${lang}.png`)) ? `img/og-${lang}.png` : existsSync(join(DIR, 'img/og.png')) ? 'img/og.png' : person.photo;
  const alt = page.noindex ? '' : LANGS.map(l => `<link rel="alternate" hreflang="${l}" href="${abs(l, page.path)}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${abs(DEF, page.path)}">`;
  const navLinks = NAV.map(k => `<a href="${href(lang, k + '/')}"${page.nav === k ? ' aria-current="page"' : ''}>${esc(t.nav[k])}</a>`).join('');
  const switcher = LANGS.length > 1 ? `<div class="lang">${LANGS.map(l => l === lang ? `<span aria-current="true">${LANG_LABEL[l] || l.toUpperCase()}</span>` : `<a href="${href(l, page.path)}" hreflang="${l}" lang="${l}">${LANG_LABEL[l] || l.toUpperCase()}</a>`).join('')}</div>` : '';
  const word = esc(L(S.wordmark, lang) || name.split(' ')[0].toLowerCase());
  const contacts = [
    telegramUrl() && ext(telegramUrl(), 'Telegram', t, 'ext', 'me noopener'),
    person.email && `<a href="mailto:${esc(person.email)}">${esc(person.email)}</a>`,
    ...socials().map(([k, u]) => ext(u, SOCIAL[k] || k, t, 'ext', 'me noopener'))
  ].filter(Boolean).join('');
  const crumbs = page.crumbs ? `<nav class="crumbs wrap" aria-label="${esc(t.breadcrumbs)}"><ol>${page.crumbs.map(([n, p], i, a) => i === a.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${href(lang, p)}">${esc(n)}</a></li>`).join('')}</ol></nav>` : '';
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${abs(lang, page.path)}">`}
${alt}
<meta property="og:type" content="${page.ogType || 'website'}"><meta property="og:site_name" content="${esc(name)}"><meta property="og:title" content="${esc(page.title)}"><meta property="og:description" content="${esc(page.description)}"><meta property="og:url" content="${abs(lang, page.path)}"><meta property="og:locale" content="${LOCALE[lang] || lang}">
${ogImg ? `<meta property="og:image" content="${absAsset(ogImg)}">${/og/.test(ogImg) ? '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">' : ''}<meta property="og:image:alt" content="${esc(name + ' — ' + L(person.role, lang))}">` : ''}
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="/assets/site.css">
<style>:root{--acc:${ACCENT}}</style>
<script>document.documentElement.classList.add('js')</script>
${S.headExtra && lang === DEF && page.path === '' ? S.headExtra : ''}
${page.noindex ? '' : ld(lang, page, page.ld || [])}
</head>
<body class="${page.cls || ''}">
<a class="skip" href="#main">${esc(t.skip)}</a>
<header class="top"><div class="wrap">
<a class="brand" href="${href(lang)}" aria-label="${esc(name)} — ${esc(t.home)}">${word}<span class="dot">.</span></a>
<nav class="nav" aria-label="${esc(t.menu)}">${navLinks}</nav>
${person.booking ? `<a class="btn btn-sm hide-sm" href="${esc(person.booking)}" rel="noopener" target="_blank">${esc(t.book)}</a>` : ''}
${switcher}
</div></header>
${crumbs}
<main id="main">
${body}
</main>
<footer class="foot"><div class="wrap">
<div class="foot-id"><a class="brand" href="${href(lang)}">${word}<span class="dot">.</span></a><p><strong>${esc(name)}</strong><br><span class="muted">${esc(L(person.location, lang))}</span></p></div>
<nav class="foot-nav" aria-label="${esc(t.footerNav)}"><a href="${href(lang)}">${esc(t.home)}</a>${NAV.map(k => `<a href="${href(lang, k + '/')}">${esc(t.nav[k])}</a>`).join('')}</nav>
<div class="foot-contact">${contacts}${person.booking ? ext(person.booking, esc(t.book), t) : ''}</div>
</div></footer>
<button class="to-top" type="button" aria-label="${esc(t.top)}" hidden>↑</button>
<script src="/assets/site.js" defer></script>
${page.scripts || ''}
</body>
</html>
`;
}

// ---------- sections ----------
function heroBlock(lang, t) {
  const h = P.home || {};
  const lines = L(h.headline, lang);
  const arr = Array.isArray(lines) ? lines : [lines];
  const h1 = arr.map((l, i) => `<span class="l">${esc(l)}${i === arr.length - 1 ? '<span class="dot">.</span>' : ''}</span>`).join(' ');
  const cv = cvHref(lang);
  const anim = S.animation && S.animation !== 'none';
  return `<section class="hero${anim ? ' has-flow' : ''}"><div class="wrap hero-grid">
<div class="hero-text">
<p class="kicker"><span class="pulse" aria-hidden="true"></span>${esc(L(h.kicker, lang) || `${L(person.name, lang)} · ${L(person.role, lang)}`)}</p>
<h1>${h1}</h1>
${h.support ? `<p class="support">${tokens(L(h.support, lang), lang, t)}</p>` : ''}
<div class="cta">${cases.length ? `<a class="btn" href="${href(lang, 'about/')}#work">${esc(t.seeWork)}</a>` : ''}${bookingBtn(t, person.booking && cases.length ? 'btn-ghost' : 'btn')}${!person.booking ? `<a class="btn-ghost" href="${href(lang, 'contact/')}">${esc(t.contact)}</a>` : ''}${cv ? `<a class="btn-ghost" href="${cv}" download>${esc(t.cv)} <span aria-hidden="true">↓</span></a>` : ''}</div>
</div>
${anim ? `<div class="pflow" data-role="${esc(S.animation)}" aria-hidden="true"></div>` : ''}
</div>
${anim ? `<p class="wrap flow-cap muted" id="flow-cap" aria-live="off"></p>` : ''}
</section>
${P.industries ? `<script type="application/json" id="ind-data">${JSON.stringify(Object.fromEntries(Object.entries(P.industries).map(([k, v]) => [k, { name: v.name || '', note: L(v.note, lang), logo: v.logo ? asset(v.logo) : '' }]))).replace(/</g, '\\u003c')}</script>` : ''}`;
}

function metricsBlock(lang, t) {
  const m = P.metrics || [];
  if (!m.length) return '';
  return `<section class="band" aria-labelledby="scale-h"><div class="wrap">
<h2 class="eyebrow" id="scale-h">${esc(t.scale)}</h2>
<ul class="stats">${m.map(x => `<li><b>${esc(L(x.value, lang))}</b><span>${esc(L(x.label, lang))}</span>${x.note ? `<small>${esc(L(x.note, lang))}</small>` : ''}</li>`).join('')}</ul>
</div></section>`;
}

function caseCard(c, lang, t) {
  const k = c.case;
  const m = (k.metrics || [])[0];
  return `<li class="card"><a href="${href(lang, `work/${c.slug}/`)}">
<span class="card-co">${logoImg(c, ' sm')}<span>${esc(c.name)}</span></span>
<h3>${esc(L(k.title, lang))}</h3>
${m ? `<p class="card-m"><b>${esc(L(m.value, lang))}</b> ${esc(L(m.label, lang))}</p>` : ''}
<p class="muted">${esc(clip(L(k.description || k.context, lang), 150))}</p>
<span class="more">${esc(t.readCase)} →</span></a></li>`;
}

function decisionsBlock(lang, t) {
  const f = cases.filter(c => c.case.featured);
  const list = (f.length ? f : cases).slice(0, 3);
  if (!list.length) return '';
  return `<section class="sec" aria-labelledby="dec-h"><div class="wrap">
<h2 id="dec-h">${esc(L(P.home?.decisionsTitle, lang) || t.decisions)}</h2>
<p class="lead">${esc(L(P.home?.decisionsLead, lang) || t.decisionsLead)}</p>
<ul class="cards">${list.map(c => caseCard(c, lang, t)).join('')}</ul>
</div></section>`;
}

function companyList(lang, t, id = '') {
  if (!companies.length) return '';
  return `<ol class="xp"${id ? ` id="${id}"` : ''}>${companies.map(c => {
    const bullets = L(c.bullets, lang) || [];
    return `<li class="xp-item">
<div class="xp-head">${logoImg(c)}<div><h3>${c.url ? ext(c.url, esc(c.name), t, 'co-link') : esc(c.name)}</h3><p class="muted">${esc(L(c.role, lang))}${c.period ? ` · ${esc(L(c.period, lang))}` : ''}</p></div></div>
${c.summary ? `<p>${inline(L(c.summary, lang))}</p>` : ''}
${bullets.length ? `<ul class="ticks">${bullets.map(b => `<li>${inline(b)}</li>`).join('')}</ul>` : ''}
${c.case ? `<p><a class="more" href="${href(lang, `work/${c.slug}/`)}">${esc(t.readCase)}: ${esc(L(c.case.title, lang))} →</a></p>` : ''}
</li>`;
  }).join('')}</ol>`;
}

function rec(r, lang, t, i) {
  const own = (r.lang || DEF) === lang;
  const tr = !own && r.translations?.[lang];
  const text = tr || r.text;
  const id = `rec-${i}`;
  return `<li class="rec"${tr ? ' data-tr' : ''}><figure>
<blockquote class="rec-text clamp" id="${id}"${!own && !tr ? ` lang="${esc(r.lang || DEF)}"` : ''}>${paras(text, lang)}</blockquote>
${tr ? `<blockquote class="rec-text rec-orig clamp" lang="${esc(r.lang || DEF)}" hidden>${paras(r.text, lang)}</blockquote>` : ''}
<figcaption><b>${r.url ? ext(r.url, esc(r.name), t) : esc(r.name)}</b><span class="muted">${esc(L(r.headline, lang))}</span></figcaption>
<div class="rec-act"><button type="button" class="link rec-more" aria-controls="${id}" aria-expanded="false" data-more="${esc(t.readMore)}" data-less="${esc(t.readLess)}">${esc(t.readMore)}</button>${tr ? `<button type="button" class="link rec-sw" aria-pressed="false" data-a="${esc(t.original)}" data-b="${esc(t.translation)}">${esc(t.original)}</button>` : ''}</div>
</figure></li>`;
}

function recsBlock(lang, t, all = false) {
  const R = P.recommendations || [];
  if (!R.length) return '';
  const f = R.filter(r => r.featured);
  const list = all ? R : (f.length ? f : R).slice(0, 3);
  return `<section class="sec" aria-labelledby="recs-h" id="recommendations"><div class="wrap">
<h2 id="recs-h">${esc(t.recs)}</h2><p class="lead">${esc(t.recsLead)}</p>
<ul class="recs">${list.map((r, i) => rec(r, lang, t, i)).join('')}</ul>
${!all && R.length > list.length ? `<p><a class="more" href="${href(lang, 'about/')}#recommendations">${esc(t.allRecs)} (${R.length}) →</a></p>` : ''}
</div></section>`;
}

function ctaBand(lang, t) {
  return `<section class="cta-band"><div class="wrap">
<h2>${esc(L(P.contact?.title, lang) || t.contactTitle)}</h2>
<p class="lead">${esc(person.booking ? t.bookLead : L(P.contact?.intro, lang) || t.contactLead)}</p>
<div class="cta">${bookingBtn(t)}${telegramUrl() ? ext(telegramUrl(), 'Telegram', t, person.booking ? 'btn-ghost' : 'btn') : ''}${person.email ? `<a class="btn-ghost" href="mailto:${esc(person.email)}">${esc(person.email)}</a>` : ''}</div>
</div></section>`;
}

// ---------- pages ----------
const pages = [];
const page = (path, fn) => pages.push({ path, fn });

page('', lang => {
  const t = uiFor(lang), h = P.home || {};
  const title = L(h.title, lang) || `${L(person.name, lang)} — ${L(person.role, lang)}`;
  const description = clip(L(h.description, lang) || L(h.support, lang));
  const body = heroBlock(lang, t) + metricsBlock(lang, t) + decisionsBlock(lang, t) +
    (companies.length ? `<section class="sec" aria-labelledby="co-h"><div class="wrap"><h2 id="co-h">${esc(t.companies)}</h2>
<ul class="logos">${companies.map(c => `<li>${c.case ? `<a href="${href(lang, `work/${c.slug}/`)}">` : '<span>'}${logoImg(c)}<span class="lg-n">${esc(c.name)}</span><span class="muted">${esc(L(c.period, lang) || '')}</span>${c.case ? '</a>' : '</span>'}</li>`).join('')}</ul>
<p><a class="more" href="${href(lang, 'about/')}#work">${esc(t.allCompanies)} →</a></p></div></section>` : '') +
    recsBlock(lang, t) + ctaBand(lang, t);
  return { title, description, body, cls: 'home', scripts: S.animation && S.animation !== 'none' ? '<script src="/assets/flow.js" defer></script>' : '' };
});

page('about/', lang => {
  const t = uiFor(lang), a = P.about || {};
  const name = L(person.name, lang);
  const st = P.strengths;
  const side = [
    (P.education || []).length && `<div><h3>${esc(t.education)}</h3><ul class="plain">${P.education.map(e => `<li><b>${e.url ? ext(e.url, esc(L(e.school, lang)), t) : esc(L(e.school, lang))}</b><br><span class="muted">${esc(L(e.degree, lang))}${e.years ? ` · ${esc(e.years)}` : ''}</span></li>`).join('')}</ul></div>`,
    (P.languages || []).length && `<div><h3>${esc(t.languages)}</h3><ul class="plain">${P.languages.map(x => `<li>${esc(L(x.name, lang))}${x.level ? ` <span class="muted">· ${esc(L(x.level, lang))}</span>` : ''}</li>`).join('')}</ul></div>`,
    (P.mentoring || []).length && `<div><h3>${esc(t.mentoring)}</h3><ul class="plain">${P.mentoring.map(x => `<li>${x.url ? ext(x.url, esc(L(x.title, lang)), t) : esc(L(x.title, lang))}${x.years ? ` <span class="muted">· ${esc(x.years)}</span>` : ''}</li>`).join('')}</ul></div>`,
    (P.talks || []).length && `<div><h3>${esc(t.talks)}</h3><ul class="plain">${P.talks.map(x => `<li>${x.url ? ext(x.url, esc(L(x.title, lang)), t) : esc(L(x.title, lang))}${x.where ? `<br><span class="muted">${esc(L(x.where, lang))}${x.date ? ` · ${esc(x.date)}` : ''}</span>` : ''}</li>`).join('')}</ul></div>`
  ].filter(Boolean).join('');
  const body = `<section class="page-head"><div class="wrap about-head">
<div><h1>${esc(name)}</h1><p class="about-role">${esc(L(person.role, lang))}${person.location ? ` · ${esc(L(person.location, lang))}` : ''}</p>
<div class="prose">${paras(a.intro, lang)}</div>
<div class="cta">${bookingBtn(t)}${cvHref(lang) ? `<a class="btn-ghost" href="${cvHref(lang)}" download>${esc(t.cv)} <span aria-hidden="true">↓</span></a>` : ''}</div></div>
${person.photo ? `<figure class="portrait"><img src="${asset(person.photo)}" alt="${esc(name)}" width="560" height="700" fetchpriority="high"></figure>` : ''}
</div></section>
${companies.length ? `<section class="sec" aria-labelledby="work"><div class="wrap"><h2 id="work">${esc(t.companies)}</h2>${companyList(lang, t)}</div></section>` : ''}
${st?.top?.length ? `<section class="sec" aria-labelledby="st-h"><div class="wrap"><h2 id="st-h">${esc(t.strengths)}</h2><p class="lead">${esc(L(st.note, lang) || t.strengthsNote)}${st.source ? ` <span class="muted">(${esc(st.source)})</span>` : ''}</p>
<ol class="strengths">${st.top.map((x, i) => `<li><span class="n">${i + 1}</span><b>${esc(L(x.name, lang))}</b>${x.text ? `<p class="muted">${esc(L(x.text, lang))}</p>` : ''}</li>`).join('')}</ol></div></section>` : ''}
${side ? `<section class="sec"><div class="wrap cols">${side}</div></section>` : ''}
${recsBlock(lang, t, true)}
${ctaBand(lang, t)}`;
  return {
    title: L(a.title, lang) || `${name} — ${t.nav.about}`, description: clip(L(a.description, lang) || plain(L(a.intro, lang)?.[0] || L(a.intro, lang))),
    body, nav: 'about', type: 'ProfilePage', crumbs: [[t.home, ''], [t.nav.about, 'about/']]
  };
});

cases.forEach((c, idx) => page(`work/${c.slug}/`, lang => {
  const t = uiFor(lang), k = c.case;
  const title = L(k.title, lang);
  const next = cases[(idx + 1) % cases.length];
  const parts = ['context', 'research', 'decision', 'result', 'lesson'].filter(p => k[p]);
  const body = `<article><header class="page-head"><div class="wrap">
<p class="case-co">${logoImg(c, ' sm')}<span>${esc(c.name)}</span></p>
<h1>${esc(title)}</h1>
<dl class="meta">${c.role ? `<div><dt>${esc(t.role)}</dt><dd>${esc(L(c.role, lang))}</dd></div>` : ''}${c.period ? `<div><dt>${esc(t.period)}</dt><dd>${esc(L(c.period, lang))}</dd></div>` : ''}${c.url ? `<div><dt>${esc(t.site)}</dt><dd>${ext(c.url, esc(c.url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')), t)}</dd></div>` : ''}</dl>
${(k.metrics || []).length ? `<ul class="stats sm">${k.metrics.map(m => `<li><b>${esc(L(m.value, lang))}</b><span>${esc(L(m.label, lang))}</span></li>`).join('')}</ul>` : ''}
</div></header>
<div class="wrap case-body">
${parts.length > 2 ? `<nav class="toc" aria-label="${esc(title)}"><ol>${parts.map(p => `<li><a href="#${p}">${esc(t[p])}</a></li>`).join('')}</ol></nav>` : ''}
<div class="prose">${parts.map(p => `<section id="${p}"><h2>${esc(t[p])}</h2>${/\n\s*\n|^\s*[-#|>]/m.test(L(k[p], lang)) ? md(L(k[p], lang)) : `<p>${inline(L(k[p], lang))}</p>`}</section>`).join('')}
${k.body ? md(L(k.body, lang)) : ''}</div>
</div>
${cases.length > 1 ? `<nav class="wrap next-case"><a href="${href(lang, `work/${next.slug}/`)}"><span class="muted">${esc(t.next)}</span><b>${esc(next.name)} · ${esc(L(next.case.title, lang))} →</b></a></nav>` : ''}
</article>${ctaBand(lang, t)}`;
  return {
    title: (`${title} — ${c.name} · ${L(person.name, lang)}`.length > 64 ? `${title} — ${L(person.name, lang)}` : `${title} — ${c.name} · ${L(person.name, lang)}`), description: clip(L(k.description || k.context, lang)),
    body, nav: 'about', type: 'WebPage', ogType: 'article',
    crumbs: [[t.home, ''], [t.nav.about, 'about/'], [c.name, `work/${c.slug}/`]],
    ld: [crumbsLd(lang, [[t.home, ''], [t.nav.about, 'about/'], [c.name, `work/${c.slug}/`]])]
  };
}));

if (has.approach) page('approach/', lang => {
  const t = uiFor(lang), a = P.approach;
  const body = `<section class="page-head"><div class="wrap"><h1>${esc(L(a.title, lang) || t.nav.approach)}</h1><div class="prose lead">${paras(a.intro, lang) || `<p>${esc(t.approachLead)}</p>`}</div></div></section>
<section class="sec"><div class="wrap"><ol class="steps">${a.steps.map((s, i) => `<li><span class="n">${String(i + 1).padStart(2, '0')}</span><h2>${esc(L(s.title, lang))}</h2><div>${md(L(s.text, lang))}</div></li>`).join('')}</ol></div></section>${ctaBand(lang, t)}`;
  return { title: `${L(a.title, lang) || t.nav.approach} — ${L(person.name, lang)}`, description: clip(L(a.description, lang) || plain(L(a.intro, lang))), body, nav: 'approach', crumbs: [[t.home, ''], [t.nav.approach, 'approach/']] };
});

if (has.lab) {
  page('lab/', lang => {
    const t = uiFor(lang);
    const body = `<section class="page-head"><div class="wrap"><h1>${esc(t.lab)}</h1><p class="lead">${esc(L(P.labIntro, lang) || t.labLead)}</p></div></section>
<section class="sec"><div class="wrap"><ul class="cards">${lab.map(x => `<li class="card"><a href="${href(lang, `lab/${x.slug}/`)}"><h3>${esc(L(x.title, lang))}</h3><p class="muted">${esc(L(x.summary, lang))}</p><span class="more">${esc(t.open)} →</span></a></li>`).join('')}</ul></div></section>`;
    return { title: `${t.lab} — ${L(person.name, lang)}`, description: clip(L(P.labIntro, lang) || lab.map(x => L(x.title, lang)).join(', ')), body, nav: 'lab', crumbs: [[t.home, ''], [t.lab, 'lab/']] };
  });
  lab.forEach(x => page(`lab/${x.slug}/`, lang => {
    const t = uiFor(lang);
    const body = `<article><header class="page-head"><div class="wrap"><h1>${esc(L(x.title, lang))}</h1><p class="lead">${esc(L(x.summary, lang))}</p>${x.url ? `<p>${ext(x.url, esc(t.open + ' ' + x.url.replace(/^https?:\/\//, '').replace(/\/$/, '')), t, 'btn-ghost')}</p>` : ''}</div></header>
<div class="wrap"><div class="prose">${md(L(x.body, lang))}</div></div></article>`;
    return { title: `${L(x.title, lang)} — ${L(person.name, lang)}`, description: clip(L(x.description, lang) || L(x.summary, lang)), body, nav: 'lab', ogType: 'article', crumbs: [[t.home, ''], [t.lab, 'lab/'], [L(x.title, lang), `lab/${x.slug}/`]] };
  }));
}

page('contact/', lang => {
  const t = uiFor(lang), c = P.contact || {};
  const rows = [
    person.booking && `<li><span>${esc(t.book)}</span>${ext(person.booking, esc(person.booking.replace(/^https?:\/\/(www\.)?/, '')), t)}</li>`,
    telegramUrl() && `<li><span>Telegram</span>${ext(telegramUrl(), esc('@' + telegramUrl().split('/').pop()), t, 'ext', 'me noopener')}</li>`,
    person.email && `<li><span>${esc(t.email)}</span><a href="mailto:${esc(person.email)}">${esc(person.email)}</a></li>`,
    ...socials().map(([k, u]) => `<li><span>${SOCIAL[k] || k}</span>${ext(u, esc(u.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')), t, 'ext', 'me noopener')}</li>`),
    cvHref(lang) && `<li><span>${esc(t.cvShort)}</span><a href="${cvHref(lang)}" download>${esc(t.cv)}</a></li>`,
    person.location && `<li><span>${esc(t.where)}</span>${esc(L(person.location, lang))}</li>`
  ].filter(Boolean).join('');
  const body = `<section class="page-head"><div class="wrap narrow"><h1>${esc(L(c.title, lang) || t.contactTitle)}</h1><p class="lead">${esc(L(c.intro, lang) || t.contactLead)}</p>
<div class="cta">${bookingBtn(t)}${telegramUrl() ? ext(telegramUrl(), 'Telegram', t, person.booking ? 'btn-ghost' : 'btn') : ''}${person.email ? `<a class="btn-ghost" href="mailto:${esc(person.email)}">${esc(t.email)}</a>` : ''}</div>
<ul class="contact-list">${rows}</ul></div></section>`;
  return { title: `${L(c.title, lang) || t.contactTitle} — ${L(person.name, lang)}`, description: clip(L(c.description, lang) || `${L(person.name, lang)}, ${L(person.role, lang)}. ${L(c.intro, lang) || t.contactLead}`), body, nav: 'contact', type: 'ContactPage', crumbs: [[t.home, ''], [t.nav.contact, 'contact/']] };
});

// ---------- write ----------
rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const write = (rel, s) => { const f = join(OUT, rel); mkdirSync(dirname(f), { recursive: true }); writeFileSync(f, s); };
const titles = new Map();
for (const lang of LANGS) {
  for (const p of pages) {
    const r = p.fn(lang);
    r.path = p.path;
    if (titles.has(r.title)) console.warn(`! duplicate title: ${r.title}`);
    titles.set(r.title, p.path);
    write(join(prefix(lang), p.path, 'index.html'), layout(lang, r, r.body));
  }
  const t = uiFor(lang);
  const nf = layout(lang, { path: '404', title: `${t.notFound} — ${L(person.name, lang)}`, description: t.notFoundLead, noindex: true },
    `<section class="page-head"><div class="wrap narrow"><p class="kicker">404</p><h1>${esc(t.notFound)}</h1><p class="lead">${esc(t.notFoundLead)}</p><div class="cta"><a class="btn" href="${href(lang)}">${esc(t.home)}</a><a class="btn-ghost" href="${href(lang, 'contact/')}">${esc(t.contact)}</a></div></div></section>`);
  write(lang === DEF ? '404.html' : join(lang, '404.html'), nf);
}

// assets, profile files (img/, logos/, cv/ …) and public/
cpSync(join(ROOT, 'assets'), join(OUT, 'assets'), { recursive: true });
for (const d of readdirSync(DIR)) {
  if (d === 'profile.json' || d.startsWith('.')) continue;
  cpSync(join(DIR, d), join(OUT, d), { recursive: true });
}
if (existsSync(join(DIR, 'public'))) { cpSync(join(DIR, 'public'), OUT, { recursive: true }); rmSync(join(OUT, 'public'), { recursive: true, force: true }); }

// favicon from initials unless the profile ships one
if (!existsSync(join(OUT, 'favicon.svg'))) {
  const ini = (L(S.initials, DEF) || L(person.name, DEF).split(/\s+/).map(w => w[0]).join('').slice(0, 2)).toUpperCase();
  write('favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#111214"/><text x="31" y="42" text-anchor="middle" font-family="Inter,system-ui,-apple-system,Segoe UI,Arial,sans-serif" font-size="27" font-weight="700" fill="#fff" letter-spacing="-1">${esc(ini)}</text><circle cx="49" cy="41" r="4" fill="${ACCENT}"/></svg>`);
}

// SEO files
const indexable = LANGS.flatMap(l => pages.map(p => p.path).map(path => ({ l, path })));
if (BASE) {
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${indexable.map(({ l, path }) => `<url><loc>${abs(l, path)}</loc><lastmod>${TODAY}</lastmod>${LANGS.map(x => `<xhtml:link rel="alternate" hreflang="${x}" href="${abs(x, path)}"/>`).join('')}<xhtml:link rel="alternate" hreflang="x-default" href="${abs(DEF, path)}"/></url>`).join('\n')}\n</urlset>\n`);
}
write('robots.txt', `User-agent: *\nAllow: /\n${BASE ? `Sitemap: ${BASE}/sitemap.xml\n` : ''}`);
write('_headers', `/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n/assets/*\n  Cache-Control: public, max-age=86400\n/img/*\n  Cache-Control: public, max-age=604800\n/logos/*\n  Cache-Control: public, max-age=604800\n`);
const en = LANGS.includes('en') ? 'en' : DEF;
write('llms.txt', `# ${L(person.name, en)}\n\n> ${plain(L(P.home?.description, en) || `${L(person.name, en)} — ${L(person.role, en)}`)}\n\n${L(person.role, en)}${person.location ? `, ${L(person.location, en)}` : ''}.\n\n## Contact\n${[person.booking && `- Book a call: ${person.booking}`, telegramUrl() && `- Telegram: ${telegramUrl()}`, person.email && `- Email: ${person.email}`, ...socials().map(([k, u]) => `- ${SOCIAL[k] || k}: ${u}`)].filter(Boolean).join('\n')}\n\n## Experience\n${companies.map(c => `- ${c.name}${c.period ? ` (${L(c.period, en)})` : ''}: ${L(c.role, en)}. ${plain(L(c.summary, en))}`).join('\n')}\n\n## Pages\n${indexable.filter(x => x.l === en).map(x => `- ${abs(en, x.path) || href(en, x.path)}`).join('\n')}\n`);

// IndexNow: on Cloudflare Pages production builds, tell Bing and Yandex which pages exist.
const KEY = S.indexNowKey;
if (KEY && /^[a-f0-9]{8,128}$/i.test(KEY)) write(`${KEY}.txt`, KEY);
if (KEY && BASE && process.env.CF_PAGES && process.env.CF_PAGES_BRANCH === (S.productionBranch || 'main')) {
  try {
    const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({ host: new URL(BASE).host, key: KEY, keyLocation: `${BASE}/${KEY}.txt`, urlList: indexable.map(({ l, path }) => abs(l, path)) }) });
    console.log(`IndexNow: ${r.status} for ${indexable.length} URLs`);
  } catch (e) { console.log('IndexNow skipped:', e.message); }
}

console.log(`Built ${indexable.length} pages (${LANGS.join(', ')}) from ${DIR.replace(ROOT + '/', '')}/ into ${OUT.replace(ROOT + '/', '')}/${BASE ? ` for ${BASE}` : ' (set SITE_URL for sitemap and absolute links)'}`);
