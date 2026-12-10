// Real-browser check of every case-study page (EN + AZ) against dist/, served like Cloudflare Pages
// (no byte ranges, the site's CSP). Needs a built site and Google Chrome (H.264).
// Usage: node scripts/qa-pages.mjs [--chrome /path/to/chrome] [filter]
// Checks: no console errors, load event < 8 s, no video bytes before play, "On this page" links
// scroll their section under the header, every video plays, seeks to 25/75/50 % and plays on.
import http from 'node:http';
import { readFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(ROOT, 'dist');
const args = process.argv.slice(2);
const ci = args.indexOf('--chrome');
const chromePath = ci >= 0 ? args.splice(ci, 2)[1] : (existsSync('/usr/bin/google-chrome') ? '/usr/bin/google-chrome' : undefined);
const filter = args[0] || '';

let pw;
try { pw = createRequire(import.meta.url)('playwright'); }
catch { pw = createRequire(join(execSync('npm root -g').toString().trim(), 'x.js'))('playwright'); }

const csp = readFileSync(join(ROOT, 'public/_headers'), 'utf8').match(/Content-Security-Policy: (.*)/)[1].replace('upgrade-insecure-requests', '');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.m3u8': 'application/vnd.apple.mpegurl', '.m4s': 'video/iso.segment', '.mp4': 'video/mp4' };
const server = http.createServer((q, r) => {
  let f = join(dist, decodeURIComponent(q.url.split('?')[0]));
  if (existsSync(f) && statSync(f).isDirectory()) f = join(f, 'index.html');
  if (!existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': types[extname(f)] || 'application/octet-stream', 'Content-Security-Policy': csp });
  r.end(readFileSync(f));
}).listen(0);
const BASE = `http://127.0.0.1:${server.address().port}`;

const slugs = readdirSync(join(dist, 'work'), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
const pages = slugs.flatMap((s) => [`/work/${s}/`, `/az/work/${s}/`]).filter((p) => p.includes(filter));
const browser = await pw.chromium.launch({ executablePath: chromePath, headless: true });
const fails = [];
let videos = 0;
for (const path of pages) {
  const page = await browser.newPage({ viewport: { width: 1366, height: 860 } });
  const errs = [], media = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  page.on('pageerror', (e) => errs.push(String(e)));
  page.on('request', (r) => { if (/\.(m3u8|m4s|mp4)(\?|$)/.test(r.url())) media.push(r.url()); });
  const bad = (m) => fails.push(`${path}: ${m}`);
  const t0 = Date.now();
  try { await page.goto(BASE + path, { waitUntil: 'load', timeout: 8000 }); } catch { bad('load event not within 8 s'); }
  if (Date.now() - t0 > 8000) bad('slow load');
  await page.waitForTimeout(300);
  if (media.length) bad(`video downloaded before play: ${media[0]}`);

  // "On this page" links
  for (const href of await page.$$eval('.toc a', (as) => as.map((a) => a.getAttribute('href')))) {
    await page.click(`.toc a[href="${href}"]`);
    await page.waitForTimeout(1800);
    const r = await page.evaluate((h) => {
      const s = document.querySelector(h); const hd = document.querySelector('.site-header');
      const end = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      return s ? { top: s.getBoundingClientRect().top, head: hd ? hd.getBoundingClientRect().bottom : 0, end } : null;
    }, href);
    if (!r) bad(`toc target ${href} missing`);
    else if (r.top < r.head - 2 || (r.top > 260 && !r.end)) bad(`toc ${href} lands at ${Math.round(r.top)}px (header ends ${Math.round(r.head)}px)`);
  }

  // Sticky "On this page" list must stay below the header while the content scrolls
  const overlap = await page.evaluate(() => {
    const a = document.querySelector('.toc'); const h = document.querySelector('.site-header');
    if (!a || !h) return 0; const c = document.querySelector('.content'); if (!c) return 0; window.scrollTo(0, scrollY + c.getBoundingClientRect().top + c.offsetHeight / 2 - innerHeight / 2);
    return new Promise((res) => setTimeout(() => res(h.getBoundingClientRect().bottom - a.getBoundingClientRect().top), 400));
  });
  if (overlap > 1) bad(`toc under header by ${Math.round(overlap)}px`);

  // Every video: play, seek around, keep playing
  const n = await page.$$eval('.content [data-vplayer]', (e) => e.length);
  for (let i = 0; i < n; i++) {
    videos++;
    const p = page.locator('.content [data-vplayer]').nth(i);
    await p.scrollIntoViewIfNeeded();
    await p.locator('[data-toggle]').click({ force: true });
    const started = await p.evaluate((el) => new Promise((res) => {
      const v = el.querySelector('video'); const t = Date.now();
      (function w() { if (v.currentTime > 0.2 && !v.paused) res(true); else if (Date.now() - t > 8000) res(false); else setTimeout(w, 100); })();
    }));
    if (!started) { bad(`video ${i + 1} did not start`); continue; }
    for (const frac of [0.75, 0.25, 0.5]) {
      const ok = await p.evaluate((el, f) => new Promise((res) => {
        const v = el.querySelector('video'), s = el.querySelector('[data-seek]');
        s.value = String(Math.round(f * 1000));
        s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true }));
        const want = f * v.duration, t = Date.now();
        (function w() {
          if (!v.seeking && Math.abs(v.currentTime - want) < 3 && !v.paused && v.readyState >= 3) res(Date.now() - t);
          else if (Date.now() - t > 6000) res(`stuck at ${v.currentTime.toFixed(1)}/${want.toFixed(1)} rs=${v.readyState} paused=${v.paused}`);
          else setTimeout(w, 100);
        })();
      }), frac);
      if (typeof ok === 'string') bad(`video ${i + 1} seek ${frac * 100}%: ${ok}`);
    }
    const moving = await p.evaluate((el) => new Promise((res) => { const v = el.querySelector('video'); const a = v.currentTime; setTimeout(() => res(v.currentTime - a), 1200); }));
    if (!(moving > 0.5)) bad(`video ${i + 1} not playing after seeks`);
    await p.evaluate((el) => el.querySelector('video').pause());
  }
  if (errs.length) bad(`console: ${errs.slice(0, 3).join(' | ')}`);
  await page.close();
}
await browser.close(); server.close();
console.log(`Checked ${pages.length} pages, ${videos} videos.`);
if (fails.length) { console.log(fails.join('\n')); process.exit(1); }
console.log('All page checks passed.');
