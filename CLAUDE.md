# CLAUDE.md — studio-portfolio

Rules for every session on this repo. Short on purpose.

## Owner rules
- Public brand: **VR Zone Interactive**, short form VR Zone. Name: `src/config/site.ts` (`name`, `shortName`) + `public/manifest.webmanifest`; logo: `src/components/Logo.astro`; icons and OG images: `public/`.
- Reports to the owner: **Azerbaijani**, short.
- Budget: **$0**. Free tiers only (GitHub, Cloudflare Pages free). No paid APIs, hosting, fonts, stock.
- Economical Claude usage: no subagents, narrow searches, read line ranges, no long logs. Start new sessions from `HANDOFF.md`.
- Honesty: never invent clients, metrics, testimonials, awards. MOKA stays a **concept**.
- Never name clients/brands of the installation work (owner has not approved). Private repos → description only, no code, no logos.
- Never commit secrets or original source footage.

## Stack & commands
- Astro 7 static, EN at `/`, AZ at `/az/`. Node 22.
- `npm run build` (astro check + build) · `npm test` (scripts/verify-build.mjs) · `npm run dev`.
- Deploy: push to `main` → Cloudflare Pages auto-deploys (~1–2 min) → https://studio-portfolio-egz.pages.dev
- Container cannot reach *.pages.dev; verify live via the browser tool.
- Commit author: `-c user.name="Faig Gurbanli" -c user.email="153843325+FaigGurb@users.noreply.github.com"`.

## File map
- `src/config/site.ts` brand, founder, contacts (single source of truth).
- `src/i18n/` UI strings EN/AZ, helpers.
- `src/content/projects/*.yaml` one file per project, both languages inside (parity by design).
- `src/views/` page bodies; `src/pages/` thin EN + `az/` wrappers.
- `src/styles/global.css` tokens, motion. `src/components/` header, footer, cards, lab demos.
- `public/media/` web video exports + posters. `src/assets/projects/` image masters (Astro makes WebP).
- `docs/` reports and guides. `STATUS.md`, `TASKS.md`, `HANDOFF.md` updated at the end of every phase.

## Media rules
- Encode from originals only (`/mnt/project-files/` zip + lv_0_*.mp4), never from a web export.
- H.264 CRF ~20, native resolution and fps, keyframe every 1 s (`-g <fps> -keyint_min <fps> -sc_threshold 0`, for smooth seeking), faststart, no audio track at all (owner: videos are silent, no sound control). Each file < 25 MiB (Pages limit). `npm test` checks size, audio and keyframes.
- Web mp4 masters live in `media-src/` (NOT deployed). The site plays HLS: after adding/changing a master run `scripts/make-hls.sh [path]` → `public/media/hls/<path>/index.m3u8` (+ `public/media/preview/<path>.mp4`, 4 s hover loop). Cloudflare Pages gives no byte ranges, so never serve a full mp4 to the player.
- Player (`VideoPlayer.astro`): `preload="none"`, nothing loads before play; hls.js light (lazy) first, built-in HLS only without Media Source (Chrome's built-in HLS breaks on backward seeks).
- Every video must start/end on real content: no agency logo/URL cards (owner). Posters from real content.
- `npm run test:pages` (after build): real Chrome over all case pages, EN+AZ: console errors, load, TOC links, play + seek of every video.
- Posters/stills: JPEG q≈95 from original frames at native size. No upscaling.
