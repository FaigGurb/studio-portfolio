// Post-build checks on dist/: every internal link resolves, every page has
// title/description/canonical/hreflang, every <img> has alt, no placeholder
// contact appears as a live link, and nothing that looks like a secret ships.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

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
  if (/href="(mailto:hello@your-domain|https:\/\/wa\.me\/994000000000|https:\/\/www\.linkedin\.com\/company\/your-studio)/.test(s)) err(f, 'placeholder contact rendered as a link');
}
const secretRe = /(AKIA[0-9A-Z]{16}|sk-[A-Za-z0-9]{20,}|ghp_[A-Za-z0-9]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|xox[bp]-[A-Za-z0-9-]{10,})/;
for (const f of files.filter((f) => /\.(html|js|css|json|txt|xml)$/.test(f))) if (secretRe.test(readFileSync(f, 'utf8'))) err(f, 'possible secret');

console.log(`Checked ${html.length} HTML pages, ${files.length} files.`);
if (errors.length) { console.error(errors.join('\n')); console.error(`\n${errors.length} problem(s).`); process.exit(1); }
console.log('All checks passed.');
