# studio-portfolio

Official website of **TriTurn Studio** (provisional name, set in `src/config/site.ts`), a hybrid technology studio in Baku: software and digital products, AI and automation, games and Unity, AR/VR/XR and interactive experiences.

- **Stack:** [Astro](https://astro.build) 7, static output, TypeScript, no client framework. Self-hosted fonts.
- **Languages:** English (default, `/`) and Azerbaijani (`/az/`), with `hreflang`, canonical URLs and a bilingual sitemap.
- **Hosting:** Cloudflare Pages (free plan), deployed automatically from `main`; pull requests get preview URLs.

## Pages

| Route | EN | AZ |
| --- | --- | --- |
| Home | `/` | `/az/` |
| Work / Portfolio | `/work/` | `/az/work/` |
| Case study | `/work/<slug>/` | `/az/work/<slug>/` |
| Services | `/services/` | `/az/services/` |
| About | `/about/` | `/az/about/` |
| Process | `/process/` | `/az/process/` |
| Interactive Lab | `/lab/` | `/az/lab/` |
| Insights / Journal | `/insights/`, `/insights/<slug>/` | `/az/insights/…` |
| Contact | `/contact/` | `/az/contact/` |

## Develop

Requires Node.js 22 (see `.nvmrc`).

```bash
npm ci
npm run dev        # http://localhost:4321
npm run build      # type-check (astro check) + static build into dist/
npm test           # post-build checks: links, meta tags, alt text, placeholders, secrets
npm run preview    # serve dist/ locally
```

## Where things live

```
src/config/site.ts        studio name, contact channels (placeholders are flagged)
src/i18n/                 locale helpers + shared interface strings (EN/AZ)
src/content/projects/     one YAML file per project → work grid + case study
src/content/insights/     Markdown articles, en/ and az/ folders
src/views/                page templates shared by both languages
src/pages/                thin route files (EN at root, AZ under az/)
src/components/lab/       interactive Lab demos (vanilla TypeScript, no libraries)
public/_headers           security headers and caching for Cloudflare Pages
docs/                     strategy, design system, content guide, asset checklist, deployment
```

## Editing content

See [docs/CONTENT-GUIDE.md](docs/CONTENT-GUIDE.md). Adding a project is one YAML file; case-study sections you leave out are not shown.

## Honesty rules

This site never shows invented clients, metrics, testimonials or results. Every project carries a status (commercial, concept, prototype, …). Contact channels marked `placeholder: true` in `src/config/site.ts` render as "coming soon", never as working links.

© TriTurn Studio. All rights reserved. Source is published for transparency; content and brand assets are not licensed for reuse.
