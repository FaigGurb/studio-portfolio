# TODO / open items

- Owner: gameplay recordings for the 7 GAID games and the repo-based projects (they currently use typographic posters).
- Owner: decide whether installation clients may ever be named (currently hidden).
- Owner: studio email on a domain (current address is temporary, change only in `src/config/site.ts`).
- Showreel source is 1024×576; a higher-resolution showreel would allow a full-width hero on large screens. Needs original footage at ≥1920 wide.
- Optional: Lighthouse on case-study pages with many videos (all `preload="none"`).

## Media round 3 (2026-12-10)
- Added 7 owner WhatsApp videos (installations reel; transparent touch display; interactive map kiosk). Skipped 15.19.49 (duplicate of map-table) and 15.22.32 (608x352, low-res duplicate). Owner to confirm the transparent-touch / map-kiosk project mapping.
- Added Google Play store screenshots (cover composite + gallery) to all 7 GAID games.
- Pending: media from owner's Unity folders (StackAndBalance, VoodooBlockPuzzle) needs device folder access.

## Media round 4 (2026-12-10)
- 14 owner event videos edited (Customar intro/outro cards cut, no audio, 1080p, <25 MiB) and placed. New pages: carpet-museum-touch-app, agency-exhibition-stand, forum-national-stand, fan-zone-karaoke. Added to: university-interactive (geology museum), real-or-ai-quiz (media forum + kiosk), transparent-touch-display (energy expo + controller table), event-ball-game (holiday game), body-controlled-runner (snack-brand motion game). Replaced low-res reel clips: touch-wall, projection-wall-game, branded-game, tv-motion-game.
- Owner to confirm guessed mappings: energy expo → transparent-touch-display; snack-brand game → body-controlled-runner.
- Unity folders: Stack & Balance and Jelly Jar Blast (= VoodooBlockPuzzle) gameplay recordings added to /media/games/.

## Owner feedback (2026-12-10 evening)
- Videos now use our own player (src/components/VideoPlayer.astro): play/pause, seek bar, time, sound, fullscreen, prev/next; case-study videos never autoplay. Hero showreel stays a muted ambient loop but stays paused once the user pauses it.
- Removed low-quality video-frame stills (≤1350px, WhatsApp exports) from galleries and covers. Interactive map project has no cover now (needs a better still).

## Owner feedback round 2 (2026-12-10 evening)
- "Body-controlled endless runner" was showing the snack-brand game video by mistake. Page is now **Baku Run** (/work/baku-run/, old URL redirects) with the owner's own gameplay recording (BakuRUN/_cc/video/out/Subway.mp4, first 60 s) and stills. Snack-brand video stays only on the installations reel.
- VR first-aid training: 4 module videos (bleeding, CPR, open wound, 2nd-degree burn) + stills from VRQanaxmaSN/_cc/videos_C196 screen recordings.
- Employer name removed from all page text ("an interactive agency").
- Videos: sound button removed, every file silent. Seek freeze fixed: all web videos re-encoded with a 1 s keyframe interval (from the existing web exports at CRF 18, a deliberate exception to "encode from originals" because the trims were not scripted), player pauses while dragging and throttles seeks, checks byte-range support and otherwise loads the clip into memory early; CSP now allows `media-src blob:`.
- All EN/AZ texts proofread; Azerbaijani rewritten where it sounded translated.

## Owner feedback round 3 + final QA (2026-12-10 night)
- Page hang + seek stalls: Cloudflare Pages served whole mp4s (no byte ranges) and every clip downloaded at page load. Now HLS (media-src/ masters → scripts/make-hls.sh), `preload="none"`, only the pressed video loads; hover previews are 4 s loops.
- Agency logo cards trimmed from the start of 3 event videos; their posters now come from real frames. No logo cards left at start/end of any video.
- "On this page": only the list is sticky (no overlap with the header), links land under the header.
- Final QA: 77 pages at 375/768/1440/1920 (no overflow, no console errors, meta/OG/canonical/hreflang present), 102 videos play + seek in Chrome (`npm run test:pages`), Lighthouse mobile a11y/best-practices/SEO 100, performance 79–99 on a local server without compression (Cloudflare compresses). Fixed: small "Back to top" tap target, unlabeled "→" link on Services, card image sizes, media cache header.
- Not testable here: real Safari/iPhone and Firefox (only Chrome is installed). Owner: please open one case page on an iPhone.

## Media round 5 (2026-12-23)
- New page eyvan-property-sales: 10 owner films, muted, "Message us for a demo" end cards cut (rule: no logo/CTA cards). Renders come from the private eyvan repo; the demo is not linked. Keep the CC BY 4.0 furniture credit under the "Furnish" film.
- New page offshore-crane-simulator: 6.5 min editor recording (1056x576) cut to 3 clips; Unity editor panels removed, the cab screens rearranged side by side, crane work sped up 3 to 6 times. No cover image (source below the still-quality rule).
- Owner to confirm for the simulator: status (now "Technical demo"), year, role. A sharper recording would allow a cover.
- Player: narrow portrait players put the seek bar on its own row (fullscreen button was cut off).
