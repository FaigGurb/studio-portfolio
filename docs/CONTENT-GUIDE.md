# Content guide

## Add a project

1. Put images in `src/assets/projects/` (JPG/PNG/WebP; they are resized and converted to WebP at build time).
2. Create `src/content/projects/<slug>.yaml`. The file name becomes the URL: `/work/<slug>/`.
3. Run `npm run build && npm test`.

Minimal file:

```yaml
published: true          # false = keep in repo, do not show
order: 50                # higher = earlier in lists
featured: false          # true = large card on the homepage
status: commercial       # commercial | personal | internal | concept | prototype | experiment | demo | in-development
year: 2025
title:   { en: Project name, az: Layihənin adı }
summary: { en: One or two sentences., az: Bir-iki cümlə. }
disciplines: [software, web]   # software web mobile ai games unity xr interactive brand creative-tech
```

Optional fields: `client` (only if you may name them), `role`, `disclaimer`, `technologies`, `cover` + `coverAlt`, `tint` (card colour without cover), `links` (`live`, `demo`, `repo`, `video`), `facts`, `media` (gallery), `labDemo`, and `sections`:

```yaml
sections:
  overview:       { en: …, az: … }
  challenge:      { en: …, az: … }
  objectives:     { en: [ …, … ], az: [ …, … ] }
  solution:       { en: …, az: … }
  design:         { en: …, az: … }
  ux:             { en: …, az: … }
  architecture:   { en: …, az: … }
  implementation: { en: …, az: … }
  demos:          { en: …, az: … }
  results:        { en: …, az: … }   # verified outcomes only
```

**Any section you leave out is not rendered.** If Azerbaijani text is missing, English is shown. Quote a value with `"…"` if it contains `: ` (colon + space).

### Status rules

- `commercial` only with the client's permission to show the work. Name the client only if they agreed.
- `concept` for anything not commissioned by the brand shown, and add a `disclaimer`.
- `results` only for numbers you can prove (analytics, client confirmation). No estimates.

## Add an article

Create `src/content/insights/en/<slug>.md` and, for the Azerbaijani version, `src/content/insights/az/<slug>.md` with the **same slug and `translationKey`**:

```md
---
title: "Title"
description: "One sentence for listings and search results."
date: 2026-12-09
translationKey: my-article
tags: [ai]
---
Body in Markdown.
```

If only one language exists, the page is published in that language only, and hreflang is adjusted automatically.

## Contact details

Edit `src/config/site.ts`. For each channel set the real `value` and `href`, then change `placeholder: true` to `false`:

| Channel | `href` format |
| --- | --- |
| email | `mailto:hello@yourdomain.az` |
| whatsapp | `https://wa.me/994501234567` (country code, no `+`, no spaces) |
| linkedin | `https://www.linkedin.com/company/<page>` |

While `placeholder: true`, the channel shows "Coming soon" and the brief builder disables that button. `npm test` fails if a placeholder address is ever rendered as a link.

Also in `site.ts`: `name` (studio name, currently the working name), `replyWithinHours` (set a number only if you can keep the promise).

## Interface text

Shared labels (navigation, statuses, buttons) are in `src/i18n/ui.ts`. Page copy is at the top of each file in `src/views/`, with `en` and `az` side by side.
