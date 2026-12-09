# Design system — "Signal" (2026-12-10)

Replaces the earlier "quiet luxury" direction (beige/grey, Fraunces serif, Caspian green), which the owner found too restrained.

## Idea
Creative technology studio, not a SaaS template and not a gaming site: deep ink surfaces, warm white reading surfaces, one electric blue accent, lime used only as a small signal on dark/blue surfaces. Wide, heavy grotesque headlines; calm body text; the project media is the colour.

## Colour (tokens in `src/styles/global.css`)
| Token | Value | Use |
| --- | --- | --- |
| `--c-ink` | `#111522` | dark surfaces, body text on light |
| `--c-white` | `#f4f2eb` | light surfaces, text on dark |
| `--c-white-2` | `#eae7dd` | secondary light surface (process, CTA) |
| `--c-blue` | `#4d5fff` | main accent: fills, buttons on light (white text 4.78:1), numerals, rules |
| `--c-blue-deep` | `#3141e6` | blue *text/links* on warm white (6.19:1) |
| surface-blue bg | `#3a49ee` | one electric section per page (white 6.24:1, lime 4.9:1) |
| `--c-lime` | `#c8f36a` | dots, highlights, buttons on dark (ink text 14.3:1). Never text on light. |

Surfaces: default light; `.band-dark` / `.surface-dark` (ink); `.surface-blue` (max one per page). Each surface redefines the semantic tokens (`--ink`, `--ink-2`, `--muted`, `--line`, `--accent`, `--pop`), so components adapt automatically. Automatic OS dark mode was removed on purpose: light/dark is now an art-directed rhythm per section.

Rhythm used: header + page heroes dark → light content → one blue or dark band → light CTA → dark footer.

## Typography
- Display: **Archivo Variable** (wdth 62–125, wght 100–900), set at `font-stretch: 112–125%`, weight 640–800, tight tracking. Classes `.mega`, `.display`, `.h1`–`.h4`.
- Body: **Onest Variable**.
- Labels: JetBrains Mono, uppercase, `.label`, `.label--tick` (accent dot).
- Azerbaijani check (fontTools, every glyph ə Ə ğ ş ı İ ç ö ü): Archivo ✓, Onest ✓, JetBrains Mono ✓. The previous body font Instrument Sans **had no ə/Ə** (browser fell back to a system font mid-word) — one reason AZ pages looked uneven. Bricolage Grotesque was tested and rejected for the same reason.
- All fonts are free (Fontsource, self-hosted).

## Components
- `ProjectCard`: real cover image when publishable; otherwise an honest **typographic poster** (title, year, disciplines) in one of three variants (ink / blue / warm white) for rhythm. Cards with both a cover and a video get a hover video preview (fine pointer only, loaded on hover, off with reduced motion). Hover: image scale, title underline draw, blue ↗ badge.
- Work grid: 12 columns, rows of 7/5 · 4/4/4 · 5/7 (`article:nth-of-type`), 2 columns on tablet, 1 on mobile.
- Case study: dark header, cover overlaps the dark→light edge, sticky facts column, blue rule above each section heading, "next project" as a blue band.
- Buttons: `.btn` (ink), `.btn--ghost`, `.btn--accent` (blue on light, lime on dark/blue).

## Motion
Existing reveal / mask / rise / line-in system kept; added staggered index and steps, hover previews, arrow nudges, button press. No scroll hijacking, no cursor effects, no intro loader. `prefers-reduced-motion` disables animations, hover previews and the hero loop (poster stays).
