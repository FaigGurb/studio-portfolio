// Post-build checks on dist/: every internal link resolves, every page has
// title/description/canonical/hreflang, every <img> has alt, no placeholder
// contact appears as a live link, and nothing that looks like a secret ships.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { execFileSync } from 'node:child_process';

const DIST = 'dist';
if (!existsSync(DIST)) { console.error('Run `npm run build` first.'); process.exit(1); }
const files = [];
(function walk(d) { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : files.push(p); } })(DIST);
const html = files.filter((f) => f.endsWith('.html'));
const errors = [];
const err = (f, m) => errors.push(`${relative(DIST, f)}: ${m}`);

for (const f of html) {
  const s = readFileSync(f, 'utf8');
  const is404 = f.endsWith('404.html');
  if (!/<title>[^<]{5,}<\/title>/.test(s)) err(f, 'missing <title>');
  if (!/<meta name="description" content="[^"]{30,}"/.test(s)) err(f, 'missing/short meta description');
  if (!/<html lang="(en|az)"/.test(s)) err(f, 'missing html lang');
  if (!is404 && !/<link rel="canonical"/.test(s)) err(f, 'missing canonical');
  if (!is404 && !/hreflang="en"/.test(s)) err(f, 'missing hreflang');
  if ((s.match(/<h1[\s>]/g) || []).length !== 1) err(f, 'must have exactly one <h1>');
  for (const m of s.matchAll(/<img\b[^>]*>/g)) if (!/\salt(="|[\s>])/.test(m[0])) err(f, `img without alt: ${m[0].slice(0, 80)}`);
  for (const m of s.matchAll(/href="(\/[^"#?]*)/g)) {
    const p = m[1];
    const target = p.endsWith('/') ? join(DIST, p, 'index.html') : join(DIST, p);
    if (!existsSync(target)) err(f, `broken internal link ${p}`);
  }
  // Media referenced by the page must exist (videos, posters, sources).
  for (const m of s.matchAll(/\s(?:src|poster|data-hls|data-preview)="(\/media\/[^"]+)"/g)) if (!existsSync(join(DIST, m[1]))) err(f, `missing media ${m[1]}`);
  // Visible text: no long dashes, no employer or client names that are not approved.
  const text = s.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');
  if (/[\u2014]/.test(text)) err(f, 'em dash in visible text');
  if (/Customar/i.test(text)) err(f, 'employer name in visible text');
  // Videos are silent: no sound button.
  if (/data-mute/.test(s)) err(f, 'video sound control present');
  if (/<video\b(?![^>]*\bmuted\b)[^>]*>/.test(s)) err(f, 'video without muted attribute');
  // Nothing downloads before the visitor presses play: no src, preload none.
  if (/<video\b(?=[^>]*\ssrc=)[^>]*>/.test(s) || /<video\b(?![^>]*preload="none")[^>]*>/.test(s)) err(f, 'video loads before play (needs data-hls, preload="none")');
  if (/href="(mailto:hello@your-domain|https:\/\/wa\.me\/994000000000|https:\/\/www\.linkedin\.com\/company\/your-studio)/.test(s)) err(f, 'placeholder contact rendered as a link');
}
// EN/AZ parity: every English page has an Azerbaijani twin and vice versa.
const pages = new Set(html.map((f) => relative(DIST, f).replace(/\\/g, '/')));
for (const p of pages) {
  if (p === '404.html' || p === 'az/404/index.html') continue;
  const twin = p.startsWith('az/') ? p.slice(3) : `az/${p}`;
  if (!pages.has(twin)) errors.push(`${p}: no ${p.startsWith('az/') ? 'English' : 'Azerbaijani'} version (${twin})`);
}
for (const f of files) if (statSync(f).size >= 25 * 1024 * 1024) err(f, 'file over 25 MiB (Cloudflare Pages limit)');
// Video masters (media-src/, not deployed): < 25 MiB, no audio track, keyframe at least every 2 s,
// and an HLS copy in public/media/hls (run scripts/make-hls.sh).
const SRC = 'media-src';
const walkAll = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walkAll(join(d, e.name)) : [join(d, e.name)]));
const masters = existsSync(SRC) ? walkAll(SRC).filter((f) => f.endsWith('.mp4')) : [];
for (const f of masters) {
  const rel = relative(SRC, f).replace(/\\/g, '/').replace(/\.mp4$/, '');
  if (!existsSync(join(DIST, 'media/hls', rel, 'index.m3u8'))) err(f, 'no HLS copy (run scripts/make-hls.sh)');
}
const probe = (args) => { try { return execFileSync('ffprobe', ['-v', 'error', ...args], { encoding: 'utf8' }); } catch { return null; } };
for (const f of masters) {
  if (statSync(f).size >= 25 * 1024 * 1024) err(f, 'video over 25 MiB');
  const audio = probe(['-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0', f]);
  if (audio === null) { console.warn('ffprobe not available, skipping video stream checks'); break; }
  if (audio.trim()) err(f, 'video has an audio track');
  const keys = probe(['-select_streams', 'v:0', '-skip_frame', 'nokey', '-show_entries', 'frame=pts_time', '-of', 'csv=p=0', f]).trim().split(/\s+/).map(Number).filter((n) => !isNaN(n));
  let gap = 0; for (let i = 1; i < keys.length; i++) gap = Math.max(gap, keys[i] - keys[i - 1]);
  if (gap > 2.05) err(f, `keyframes too far apart (${gap.toFixed(1)} s)`);
}
const secretRe = /(AKIA[0-9A-Z]{16}|sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|xox[bp]-[A-Za-z0-9-]{10,})/;
for (const f of files.filter((f) => /\.(html|js|css|json|txt|xml)$/.test(f))) if (secretRe.test(readFileSync(f, 'utf8'))) err(f, 'possible secret');

console.log(`Checked ${html.length} HTML pages, ${files.length} files.`);
if (errors.length) { console.error(errors.join('\n')); console.error(`\n${errors.length} problem(s).`); process.exit(1); }
console.log('All checks passed.');
