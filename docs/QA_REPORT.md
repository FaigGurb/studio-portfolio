# QA report — 2026-12-10 (after Phase 3 redesign)

Tooling: `astro preview` + Playwright/Chrome (reduced-motion screenshots), Lighthouse 12 (mobile preset), live check in a browser after deploy.

## Screenshots
Before: `/mnt/project-files/studio-portfolio/qa/before/` · After: `/mnt/project-files/studio-portfolio/qa/after/` (home desktop/mobile, AZ home, contact, installations case study desktop/mobile, work).
Horizontal overflow = 0 px on: `/` 1440/1920/390, `/work/` 1440/375, `/az/work/moka-brand-experience/` 375, `/az/services/` 375, `/about/` 768, `/lab/` 375, `/az/contact/` 375, `/404` 375, case study 1440/390.

## Found and fixed during QA
- Hero headline words ran together ("software,intelligent", "systemsand") when motion was reduced — the line spans had no spaces. Fixed (space + block lines always).
- Body font had no ə/Ə glyph → replaced (see DESIGN_SYSTEM.md).
- Work grid pattern was shifted by an inline `<script>` counted by `nth-child`; switched to `article:nth-of-type`.
- CTA decorative circle overlapped body text → moved to the corner.

## Media playback (Chrome, real playback)
| Page | Video | Native | Box | Ratio kept |
| --- | --- | --- | --- | --- |
| `/` | showreel | 1024×576 | 709×399 | ✓ plays, loops |
| installations case | touch-wall, map-table | 1024×576 | 800×450 | ✓ |
| installations case | immersive-room, touch-table | 832×464 | 800×446 | ✓ |
| `/az/work/moka-…` | logo-1x1 | 1080×1080 | 800×800 | ✓ |

## Lighthouse (home, mobile)
Performance 95 · Accessibility 100 · Best practices 100 · SEO 100 · LCP 2.6 s · CLS 0 · TBT 0 ms.

## Build
`npm run build` 0 errors, 0 warnings · `npm test` 70 HTML pages / 225 files, all checks passed.
