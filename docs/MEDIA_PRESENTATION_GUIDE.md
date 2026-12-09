# Media presentation guide

Rules the components follow (see also `IMAGE_QUALITY_REPORT.md`, `VIDEO_QUALITY_REPORT.md`).

## Images
- Masters live in `src/assets/projects/`; Astro generates WebP. `widths` never exceed the source width (no upscaling); `quality` 88–90.
- Covers: `object-fit: cover` in cards (1200:630 frame, decorative crop only). In the case study the cover is shown uncropped at up to its native width.
- Gallery: natural aspect ratio, `height: auto`, no crop, max native width.
- Projects without publishable imagery get a typographic poster, never a fake screenshot or stock image.

## Video
- Each `videos[]` entry carries its real `ratio`; the player uses it as `aspect-ratio`, `object-fit: contain`. Landscape films span the content column; portrait films sit three-across (two on tablet, one centred ≤360px on mobile).
- Case-study videos: `preload="none"`, `controls`, muted, no autoplay — the visitor starts them.
- Home hero: the showreel (1024×576) is a muted decorative loop shown at ≈709px on 1440 desktop (never wider than its source on 1× screens), plays only while visible, has a pause button and a poster fallback, and does not autoplay with reduced motion.
- Card hover preview: only for projects with both cover and video, desktop pointer only, loaded on first hover.

## Sequence in a case study
Header (title, summary, status, disclaimer) → cover → overview → challenge → objectives → solution → **film** → live demo → design/UX/architecture/implementation → results → gallery → next project.
