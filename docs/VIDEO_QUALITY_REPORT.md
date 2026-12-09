# Video quality report (2026-12-10)

## Causes found (measured with ffprobe)
| Problem | Evidence | Fix |
|---|---|---|
| Over-compression | Previous exports CRF 28 (CRF 31 for vr-event); branded-game fell from 852 kbps source to 97 kbps | Re-encoded at CRF 20 from originals |
| Resolution cut | vr-event 4K (2160×3840) source published at 540×960; vr-orchard 1312×576 cut to 1024 | Native size kept (vr-event: 810×1440, see below) |
| Frame-rate cut | 60 fps sources (vr-headset, vr-chair, touch-table, immersive-room) forced to 30 | Native fps kept |
| Double compression | Showreel: parts at CRF 20, then concatenated and re-encoded at CRF 28 | Rebuilt in one encode from originals (filter_complex concat, CRF 20) |
| CSS cropping | `.film video { max-height:80vh; object-fit:cover }` cropped portrait clips | `object-fit:contain`, `height:auto`, portrait clips in their own 3-column row |
| Autoplay everywhere | Every case-study video autoplayed | Case-study videos are user-controlled (`preload="none"`, controls); only the homepage showreel loops muted, with poster fallback and reduced-motion respect |

## Sources
- 17 clips: WhatsApp exports (already compressed, ≤1312 px, 0.6–1.3 Mbps). These are the best originals available; quality ceiling = source.
- vr-event: `lv_0_20261209114324.mp4`, 2160×3840, 60 fps, 47.9 Mbps, AAC.
- Originals stay in `/mnt/project-files/` (not in git).

## Decisions
- vr-event: 1080p60 CRF 21 = 53 MB and 1080p30 CRF 22 = 40 MB exceed the 25 MiB Cloudflare Pages file limit. Chosen: 810×1440 (2× the ~405 px display width), 30 fps, 2-pass 3.6 Mbps = 21.3 MiB. SSIM-style visual crop check: no visible difference vs. source scaled to the same size.
- Audio removed: background music rights unknown.
- Clips are 16 s excerpts (fade in/out 0.3 s) starting at 12 % of the source.

## Output
All in `public/media/installations/` (mp4 + jpg poster, same aspect ratio). Total ≈ 74 MB.
