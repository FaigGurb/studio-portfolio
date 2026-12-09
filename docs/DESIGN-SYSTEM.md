# Design system

All tokens are CSS custom properties in `src/styles/global.css`.

## Colour

| Token | Light | Dark | Use |
| --- | --- | --- | --- |
| `--paper` | `#f4f2ed` | `#10100f` | page background |
| `--paper-2` / `--paper-3` | `#ebe8e1` / `#e1ddd4` | `#181816` / `#22221f` | panels, tracks |
| `--ink` | `#131312` | `#eeebe4` | text, primary buttons |
| `--ink-2` | `#33322f` | `#d2cec6` | body copy |
| `--muted` | `#64615b` (5.3:1) | `#a29e96` | metadata |
| `--accent` | `#1d5a4c` (7.4:1) | `#86c2b1` | links on hover, numerals, focus |
| `--line` / `--line-strong` | 12% / 28% ink | 12% / 30% | rules and borders |

Contrast targets: body text ≥ 7:1, metadata ≥ 4.5:1, focus ring 2px `--focus` with 3px offset.

## Typography

| Role | Family | Token |
| --- | --- | --- |
| Display / headings | Fraunces Variable (optical size auto, SOFT 0) | `.display`, `.h1`, `.h2`, `.h3` |
| Body / UI | Instrument Sans Variable | `body`, `.lead`, `.h4` |
| Metadata | JetBrains Mono 400, uppercase, 0.06em tracking | `.label` |

Fluid scale `--step--1 … --step-5` (13px → 84px) via `clamp()`. All three families are self-hosted (fontsource) with `latin-ext` subsets, so every Azerbaijani letter (ə, ğ, ı, İ, ş, ç, ö, ü) and ₼ render in-family.

## Space and layout

4px base: `--s-1` (4) … `--s-10` (128). Sections use `--section` (72–144px). Container max 1320px with fluid gutter (20–48px). 12-column grid (`.grid`); common splits 4/8 and 5/7. Breakpoints: 640, 760, 900, 1000, 1080 (nav collapses), 1100.

## Components

`Header` (sticky, blurred; collapses to a full-height menu ≤1080px, Esc closes), `Footer` (inverted), `PageHero`, `ProjectCard` (default / large), `StatusBadge` (filled dot = commercial/internal; outline = everything else; dashed = in development), `CTA`, buttons (`.btn`, `.btn--ghost`), `.link-arrow`, `.chip`, `.notice` (dashed border, used for placeholders and disclaimers), Lab demos.

## Motion

Durations 160 / 320 / 640ms, easing `cubic-bezier(.2,.7,.1,1)`. Used for: hover states, reveal-on-scroll (14px fade-up, once), menu icon, cross-page view transitions (CSS only). With `prefers-reduced-motion: reduce` all of it is off and Lab animations render a still frame.

## Accessibility rules

Skip link, one `<h1>` per page, landmarks, visible focus, 44px minimum targets on touch controls, `aria-current` in nav, `aria-pressed` filters, live regions for demo output, keyboard-operable Lab demos, alt text on every meaningful image (decorative card images use empty alt and are hidden from assistive tech, the title link carries the name).
