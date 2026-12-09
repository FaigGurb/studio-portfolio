# Image quality report (2026-12-10)

## Causes found
1. Video stills were saved as JPEG q5 (≈75 %) and capped at 1024/1280 px, then Astro re-encoded them to WebP → double compression.
2. Case-study cover requested `widths` up to 1920 and CSS stretched 1024 px sources to 1272 px → upscaled/blurry.
3. Installations cover was a 1024 px q5 poster reused as a master.
4. Astro default quality used for all derivatives.

## Fixes
- All stills re-extracted from original video frames at native resolution, JPEG q≈95 (single lossy step before Astro's WebP).
- vr-event still from the 4K source (1080×1920). VR orchard screenshots from the repo PNGs at native 1920×840.
- `widths` never exceed the source width; `max-width` = native width, so nothing is upscaled. `quality={90}` (cards 88).
- Gallery: auto-fit grid, natural aspect ratio (no forced crop).
- MOKA images are identical to the MOKA repo originals (1800 px WebP); no better master exists.
