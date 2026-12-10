# HANDOFF

Read `CLAUDE.md` (rules), then `STATUS.md`, `TASKS.md`, `docs/TODO.md`. Do not re-read the whole repo.

**2026-12-10 media rounds 3–4:** Google Play screenshots, 14 owner event videos, 4 new project pages, Unity gameplay videos live. Details and open owner confirmations in docs/TODO.md.
**2026-12-10 owner feedback rounds 1–2:** custom silent video player (no sound control), 1 s keyframes, Baku Run page, VR first-aid media, text proofreading. See docs/TODO.md.

## Where we are
Owner brief "Visual refinement, media quality restoration & premium upgrade" is complete (Phases 1–6). Waiting on owner feedback / inputs in docs/TODO.md.

## Key facts
- Brand TriTurn Studio (provisional). Owner speaks Azerbaijani; report in Azerbaijani; $0; economical usage.
- Design tokens + surfaces: `src/styles/global.css` top; rules in `docs/DESIGN_SYSTEM.md`. Lime is never text on light.
- Fonts must contain ə/Ə — check with fontTools before switching (Instrument Sans and Bricolage lack it).
- Media originals: `/mnt/project-files/WhatsApp Unknown 2026-12-10 at 02.04.23.zip`, `/mnt/project-files/lv_0_20261209114324.mp4`. Encoding notes in `docs/VIDEO_QUALITY_REPORT.md`.
- Cloudflare Pages file limit 25 MiB.
- Screenshots: `/mnt/project-files/studio-portfolio/qa/before|after/`. Tool: Playwright from `$(npm root -g)/playwright/index.mjs` with `/usr/bin/google-chrome`, against `npx astro preview --port 4321`. Lighthouse: `CHROME_PATH=/usr/bin/google-chrome npx -y lighthouse@12 URL`.
- ProjectCard injects an inline script into grids: use `nth-of-type`, not `nth-child`, for grid patterns.
- 2026-12-10 round 3: videos → HLS (media-src/ masters, scripts/make-hls.sh), preload none, card hover previews 4 s; agency intro cards trimmed (novruz game, karaoke, exhibition stand); TOC sticky only (not the facts column) + scroll correction; scripts/qa-pages.mjs.
