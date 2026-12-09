# HANDOFF

Read `CLAUDE.md` (rules), then `STATUS.md` and `TASKS.md`. Do not re-read the whole repo.

## Where we are
Owner brief "Visual refinement, media quality restoration & premium upgrade" (2026-12-10). Phases 1–2 done and pushed. Continue with Phase 3 (design) per `TASKS.md` → Next.

## Key facts
- Brand TriTurn Studio (provisional) — the brief's "Qurbanli Studio" wording is overridden by its own final "Brand name update" section.
- Owner speaks Azerbaijani; report in Azerbaijani; $0; economical usage.
- Media originals: `/mnt/project-files/WhatsApp Unknown 2026-12-10 at 02.04.23.zip`, `/mnt/project-files/lv_0_20261209114324.mp4`. Mapping clip index → name is in `docs/MEDIA_ASSET_AUDIT.md` / encoder notes in `docs/VIDEO_QUALITY_REPORT.md`.
- Cloudflare Pages file limit 25 MiB (vr-event is 21.3 MiB).
- Baseline screenshots: `/mnt/project-files/studio-portfolio/qa/before/`.
- Screenshot tool: Playwright from `$(npm root -g)/playwright/index.mjs` with `/usr/bin/google-chrome`, against `npx astro preview --port 4321`.

## Files to touch in Phase 3
`src/styles/global.css` (tokens lines ~1–60), `src/views/Home.astro`, `src/components/ProjectCard.astro`, `src/views/Work.astro`, `src/views/CaseStudy.astro`, `src/components/Header.astro`, `Footer.astro`.
