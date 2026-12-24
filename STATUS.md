# STATUS — 2026-12-24

- Live: https://studio-portfolio-egz.pages.dev (Cloudflare Pages, auto-deploy from `main`).
- Brand: VR Zone Interactive (owner, 2026-12-24; replaced the earlier provisional name), name in `src/config/site.ts`, logo in `src/components/Logo.astro`. Contacts temporary, same config file.
- 2026-12-23: added Eyvan (10 films) and the offshore crane training simulator (3 clips from an owner recording); Work page has a Training filter, linkable as `/work/#training` (projects with discipline `training`).
- Content: 26 projects, EN + AZ from the same YAML (parity verified).
- Cycle "Visual refinement & media quality" (owner brief 2026-12-10): Phases 1–6 done.
  - Design "Signal": ink #111522 / warm white #F4F2EB / electric blue #4D5FFF / lime #C8F36A; Archivo + Onest (both have ə). See docs/DESIGN_SYSTEM.md.
  - QA: docs/QA_REPORT.md (Lighthouse home mobile 95/100/100/100, 0 overflow at 375–1920).
- 2026-12-10 night: videos stream as HLS (no page hang, seek works everywhere); final QA pass done, see docs/TODO.md.
- Build: `npm run build` 0 errors, `npm test` + `npm run test:pages` pass.
