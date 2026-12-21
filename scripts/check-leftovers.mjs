// After you make this site yours: lists every place that still mentions Nurkhan or his companies.
//   npm run check:leftovers   (prints nothing and exits 0 when clean)
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const WORDS = ['Nurkhan', 'Нурхан', 'Iskendir', 'Искендир', 'nonekhan', 'work.iskendir', 'khvnfused', 'nurkhan-iskendir', 'Mycar', 'Kazdream', 'Unico Play', 'INUI', 'Antidolg', 'Антидолг', 'BTS Digital', 'Aitu', 'Қонысбай', 'cal.com/nurkhan', 'cd5f99d6115352f57bbdca36aa7327d3'];
const SKIP = new Set(['.git', 'node_modules', 'dist', 'preview', 'private', '.claude', 'scripts', 'README.md', 'README.ru.md', 'LICENSE', 'CLAUDE.md', 'AGENTS.md', 'package.json']);
const walk = d => readdirSync(d).flatMap(f => SKIP.has(f) ? [] : statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : [join(d, f)]);
let hits = 0;
for (const f of walk(ROOT)) {
  const rel = relative(ROOT, f);
  const nameHit = WORDS.find(w => rel.toLowerCase().includes(w.toLowerCase().replace(/\s/g, '-')));
  if (nameHit || /\/(people)\//.test(rel)) { console.log(`file   ${rel}`); hits++; }
  if (!/\.(mjs|js|css|md|html|json|txt|svg|xml)$/.test(f)) continue;
  readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    if (/github\.com\/workiskendir-hue\/BeyondCV/i.test(line) && !WORDS.some(w => line.replace(/workiskendir-hue\/BeyondCV/gi, '').includes(w))) return;
    const w = WORDS.find(w => line.includes(w));
    if (w) { console.log(`${rel}:${i + 1}  ${w}  ${line.trim().slice(0, 90)}`); hits++; }
  });
}
if (hits) { console.log(`\n${hits} leftovers. Replace them with your own content or delete them.`); process.exit(1); }
