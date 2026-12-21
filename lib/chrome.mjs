// Finds a local Chrome / Chromium / Edge and runs it headless. Used for the CV PDF and the link preview image.
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const CANDIDATES = [
  process.env.CHROME,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/snap/bin/chromium'
].filter(Boolean);

export function findChrome() {
  for (const c of CANDIDATES) if (existsSync(c)) return c;
  for (const n of ['google-chrome', 'chromium', 'chromium-browser', 'microsoft-edge']) {
    try { const p = execFileSync('which', [n], { encoding: 'utf8' }).trim(); if (p) return p; } catch {}
  }
  throw new Error('Chrome, Chromium or Edge was not found. Install one, or set CHROME=/path/to/chrome.');
}

export function chrome(args) {
  execFileSync(findChrome(), ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', '--no-pdf-header-footer', '--run-all-compositor-stages-before-draw', '--virtual-time-budget=4000', ...args], { stdio: 'pipe' });
}
