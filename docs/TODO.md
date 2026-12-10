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
