// npm test: builds the fictional example and runs the quality gate, plus a few unit checks.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { md, inline, makeL, clip } from '../lib/text.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const env = { ...process.env, PROFILE_DIR: 'example', OUT_DIR: 'dist-test', SITE_URL: 'https://example.pages.dev' };
const run = s => execFileSync(process.execPath, [join(ROOT, s)], { cwd: ROOT, env, encoding: 'utf8' });

test('text helpers', () => {
  const L = makeL(['ru', 'en']);
  assert.equal(L({ en: 'A', ru: 'Б' }, 'en'), 'A');
  assert.equal(L({ en: 'A' }, 'ru'), 'A');
  assert.equal(L('same', 'en'), 'same');
  assert.match(inline('**b** [x](https://a.b) <i>'), /<strong>b<\/strong> <a href="https:\/\/a.b" rel="noopener" target="_blank">x<\/a> &lt;i&gt;/);
  assert.match(md('## H\n\n- a\n- b\n\n| a | b |\n|---|---|\n| 1 | 2 |'), /<h2>H<\/h2>[\s\S]*<ul><li>a<\/li><li>b<\/li><\/ul>[\s\S]*<td>2<\/td>/);
  assert.ok(clip('word '.repeat(60)).length <= 160);
});

test('example builds and passes the quality gate', () => {
  run('build.mjs');
  const out = join(ROOT, 'dist-test');
  for (const f of ['index.html', 'ru/index.html', 'about/index.html', 'work/lumen/index.html', 'contact/index.html', '404.html', 'sitemap.xml', 'robots.txt', 'llms.txt', 'favicon.svg', 'assets/flow.js'])
    assert.ok(existsSync(join(out, f)), `missing ${f}`);
  const home = readFileSync(join(out, 'index.html'), 'utf8');
  assert.match(home, /<link rel="canonical" href="https:\/\/example.pages.dev\/">/);
  assert.match(home, /hreflang="ru" href="https:\/\/example.pages.dev\/ru\/"/);
  assert.match(home, /"@type":"Person"/);
  assert.match(home, /data-role="product"/);
  assert.match(readFileSync(join(out, 'sitemap.xml'), 'utf8'), /<loc>https:\/\/example.pages.dev\/work\/lumen\/<\/loc>/);
  run('scripts/check.mjs');
});
