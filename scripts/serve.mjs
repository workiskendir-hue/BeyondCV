// Local preview of dist/ with the same clean URLs as Cloudflare Pages. npm start → http://127.0.0.1:4173
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../dist/', import.meta.url));
const PORT = +process.env.PORT || 4173;
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.ico': 'image/x-icon' };

async function find(p) {
  for (const c of [p, join(p, 'index.html'), p + '.html']) {
    try { if ((await stat(c)).isFile()) return c; } catch {}
  }
  return null;
}

createServer(async (req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const path = normalize(join(ROOT, url));
  if (!path.startsWith(ROOT.replace(/\/$/, ''))) { res.writeHead(403).end(); return; }
  let file = await find(path), code = 200;
  if (!file) { const lang = url.split('/')[1]; file = (await find(join(ROOT, lang, '404.html'))) || join(ROOT, '404.html'); code = 404; }
  try {
    const body = await readFile(file);
    res.writeHead(code, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end('Not found. Run node build.mjs first.'); }
}).listen(PORT, '127.0.0.1', () => console.log(`Preview: http://127.0.0.1:${PORT}/  (Ctrl+C to stop)`));
