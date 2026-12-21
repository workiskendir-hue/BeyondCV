// Checks every external product link in content/companies.mjs and site.mjs. Run: node scripts/check-links.mjs
import { companies } from '../content/companies.mjs';
import { site } from '../content/site.mjs';
const urls = [site.linkedin, ...companies.flatMap(c => Object.values(c.links).filter(Boolean))];
let bad = 0;
for (const u of urls) {
  try {
    const r = await fetch(u, { method: 'GET', redirect: 'follow', signal: AbortSignal.timeout(15000) });
    console.log(r.ok ? 'OK ' : 'ERR', r.status, u); if (!r.ok) bad++;
  } catch (e) { console.log('ERR', e.cause?.code || e.message, u); bad++; }
}
process.exit(bad ? 1 : 0);
