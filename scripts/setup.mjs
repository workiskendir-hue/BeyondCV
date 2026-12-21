// Creates your own profile folder next to the example. Existing files are never overwritten.
//   node scripts/setup.mjs                 → me/ with an empty English profile
//   node scripts/setup.mjs --langs=ru,en   → Russian at the root, English under /en/
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomBytes } from 'node:crypto';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = process.argv.find(a => a.startsWith('--langs='));
const langs = (arg ? arg.split('=')[1] : 'en').split(',').map(s => s.trim().toLowerCase()).filter(Boolean);
const T = (v = '') => (langs.length > 1 ? Object.fromEntries(langs.map(l => [l, v])) : v);

const profile = {
  site: { url: '', languages: langs, accent: '#315cff', animation: 'product', wordmark: '', initials: '', indexNowKey: randomBytes(16).toString('hex') },
  person: { name: T(), role: T(), location: T(), photo: '', email: '', telegram: '', booking: '', cv: '', links: { linkedin: '', github: '', instagram: '' } },
  home: { title: T(), description: T(), kicker: T(), headline: T([]), support: T() },
  industries: {},
  metrics: [],
  companies: [],
  recommendations: [],
  about: { title: T(), description: T(), intro: T([]) },
  strengths: { source: '', top: [] },
  education: [], languages: [], talks: [], mentoring: [],
  contact: { intro: T() }
};

for (const d of ['me', 'me/img', 'me/logos', 'me/cv', 'private']) mkdirSync(join(ROOT, d), { recursive: true });
const file = join(ROOT, 'me/profile.json');
if (existsSync(file)) console.log('me/profile.json already exists, left as is.');
else { writeFileSync(file, JSON.stringify(profile, null, 2) + '\n'); console.log(`Created me/profile.json (${langs.join(', ')}).`); }
const readme = join(ROOT, 'private/README.md');
if (!existsSync(readme)) writeFileSync(readme, '# private/\n\nPut source material here: CV, LinkedIn PDF export, recommendations, Gallup report, notes.\nThis folder is in .gitignore and is never published or committed.\n');
console.log(`Next:
  1. Put your CV, LinkedIn PDF and other sources in private/ (never published).
  2. Ask your assistant: “Use the beyond-cv skill and interview me.”
  3. node build.mjs && npm start  →  http://127.0.0.1:4173`);
