// Lab: notes and projects written as Markdown files in content/lab/.
// File name: YYYY-MM-DD-slug.md (or any name; slug comes from frontmatter or file name).
// Frontmatter (between --- lines):
//   title:    required
//   date:     YYYY-MM-DD, YYYY-MM or YYYY
//   type:     note | project
//   lang:     en | ru         (language the post is written in; shown on every locale with a tag)
//   summary:  one or two sentences for cards and previews
//   status:   project only — idea | prototype | live | paused
//   link:     project only — URL of a live demo or product
//   source:   optional — URL of the original (e.g. a LinkedIn post)
//   tags:     comma-separated
//   draft:    true   (skipped by the build)
//   featured: true   (pinned first on the home page)
//   last:     true   (always listed last)
//   cover:    img/lab/file.jpg — picture on the card and under the title; cover_alt / cover_alt_en
// Blocks: ::: brief Title (Key: value lines), ::: steps, ::: figs (images), ::: stats (value | label), ::: callout Title
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

export function loadPosts(dir = 'content/lab') {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter(f => f.endsWith('.md') && !f.startsWith('_')).map(f => {
    const raw = readFileSync(join(dir, f), 'utf8');
    const m = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
    const meta = {};
    if (m) for (const line of m[1].split('\n')) {
      const i = line.indexOf(':'); if (i < 0) continue;
      meta[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^["']|["']$/g, '');
    }
    const full = m ? m[2] : raw;
    const [body, bodyEn] = full.split(/\n<!-- en -->\n/);
    const slug = meta.slug || f.replace(/\.md$/, '').replace(/^\d{4}(-\d{2}){0,2}-/, '');
    return {
      ...meta, slug, body, html: md(body), html_en: bodyEn ? md(bodyEn) : null, tags_en: (meta.tags_en || '').split(',').map(t => t.trim()).filter(Boolean),
      type: meta.type === 'project' ? 'project' : 'note',
      lang: meta.lang || 'en',
      tags: (meta.tags || '').split(',').map(t => t.trim()).filter(Boolean),
      draft: meta.draft === 'true', featured: meta.featured === 'true',
      minutes: Math.max(1, Math.round(body.split(/\s+/).length / 200)),
    };
  }).filter(p => !p.draft && p.title).sort((a, b) => (a.last === 'true') - (b.last === 'true') || String(b.date || '').localeCompare(String(a.date || '')));
}

export function fmtDate(d, lang) {
  if (!d) return '';
  const p = String(d).split('-');
  if (p.length === 1) return p[0];
  const dt = new Date(Date.UTC(+p[0], +p[1] - 1, +(p[2] || 1)));
  const opt = p.length === 2 ? { month: 'long', year: 'numeric', timeZone: 'UTC' } : { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' };
  return dt.toLocaleDateString(lang === 'ru' ? 'ru-RU' : 'en-GB', opt);
}

// Minimal Markdown: headings, paragraphs, lists, quotes, code, links, images, bold, italic, rules.
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function inline(s) {
  return esc(s)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, '<img src="$2" alt="$1" loading="lazy">')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => /^https?:/.test(u) ? `<a href="${u}" rel="noopener" target="_blank">${t}</a>` : `<a href="${u}">${t}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
}
function figure(src, alt) {
  return `<figure class="pfig"><img src="${src}" alt="${esc(alt)}" loading="lazy" decoding="async">${alt ? `<figcaption>${inline(alt)}</figcaption>` : ''}</figure>`;
}
// Article blocks: ::: brief Title / ::: steps / ::: figs / ::: callout / ::: stats ... :::
function block(kind, arg, buf) {
  const rows = buf.filter(x => x.trim());
  if (kind === 'brief') return `<aside class="brief">${arg ? `<p class="brief-h">${inline(arg)}</p>` : ''}<dl>${rows.map(r => { const k = r.indexOf(':'); return `<div><dt>${inline(r.slice(0, k).replace(/^\s*[-*]\s*/, '').trim())}</dt><dd>${inline(r.slice(k + 1).trim())}</dd></div>`; }).join('')}</dl></aside>`;
  if (kind === 'steps') return `<ol class="steps">${rows.map(r => `<li>${inline(r.replace(/^\s*(\d+\.|[-*](?=\s))\s*/, ''))}</li>`).join('')}</ol>`;
  if (kind === 'figs') return `<div class="figs">${rows.map(r => { const m = r.trim().match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/); return m ? figure(m[2], m[1]) : ''; }).join('')}</div>`;
  if (kind === 'stats') return `<div class="pstats">${rows.map(r => { const [v, ...t] = r.split('|'); return `<div><b>${inline(v.trim())}</b><span>${inline(t.join('|').trim())}</span></div>`; }).join('')}</div>`;
  return `<aside class="callout">${arg ? `<p class="callout-h">${inline(arg)}</p>` : ''}${md(buf.join('\n'))}</aside>`;
}
export function md(src) {
  const lines = src.replace(/\r/g, '').split('\n');
  const out = []; let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    let sl = l.trim().match(/^\{\{([\w-]+)\}\}$/); if (sl) { out.push(`<div data-slot="${sl[1]}"></div>`); i++; continue; }
    let blk = l.match(/^:::\s*(brief|steps|figs|callout|stats)\s*(.*)$/);
    if (blk) { const buf = []; i++; while (i < lines.length && lines[i].trim() !== ':::') buf.push(lines[i++]); i++; out.push(block(blk[1], blk[2].trim(), buf)); continue; }
    let fig = l.trim().match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/); if (fig) { out.push(figure(fig[2], fig[1])); i++; continue; }
    if (/^:::\s*details\s+/.test(l)) { const sum = l.replace(/^:::\s*details\s+/, ''); const buf = []; i++; while (i < lines.length && lines[i].trim() !== ':::') buf.push(lines[i++]); i++; out.push(`<details class="tech"><summary>${inline(sum)}</summary>${md(buf.join('\n'))}</details>`); continue; }
    if (/^\|.*\|\s*$/.test(l)) { const rows = []; while (i < lines.length && /^\|.*\|\s*$/.test(lines[i])) rows.push(lines[i++]); const cells = r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim()); const head = cells(rows[0]); const bodyRows = rows.slice(1).filter(r => !/^\|[\s:|-]+\|$/.test(r.trim())); out.push(`<div class="tbl"><table><thead><tr>${head.map(c => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${bodyRows.map(r => `<tr>${cells(r).map(c => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`); continue; }
    if (l.startsWith('```')) { const buf = []; i++; while (i < lines.length && !lines[i].startsWith('```')) buf.push(lines[i++]); i++; out.push(`<pre><code>${esc(buf.join('\n'))}</code></pre>`); continue; }
    let h = l.match(/^(#{2,4})\s+(.*)/); if (h) { out.push(`<h${h[1].length}>${inline(h[2])}</h${h[1].length}>`); i++; continue; }
    if (/^(-{3,}|\*{3,})$/.test(l.trim())) { out.push('<hr>'); i++; continue; }
    if (l.startsWith('>')) { const buf = []; while (i < lines.length && lines[i].startsWith('>')) buf.push(lines[i++].replace(/^>\s?/, '')); out.push(`<blockquote>${md(buf.join('\n'))}</blockquote>`); continue; }
    if (/^\s*([-*•]|\d+\.)\s+/.test(l)) {
      const ordered = /^\s*\d+\./.test(l); const items = [];
      while (i < lines.length && /^\s*([-*•]|\d+\.)\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*([-*•]|\d+\.)\s+/, ''));
      out.push(`<${ordered ? 'ol' : 'ul'}>${items.map(x => `<li>${inline(x)}</li>`).join('')}</${ordered ? 'ol' : 'ul'}>`); continue;
    }
    const buf = []; while (i < lines.length && lines[i].trim() && !/^(#{2,4}\s|>|```|\s*([-*•]|\d+\.)\s|\{\{|:::|\||!\[)/.test(lines[i])) buf.push(lines[i++]);
    out.push(`<p>${inline(buf.join(' '))}</p>`);
  }
  return out.join('\n');
}
