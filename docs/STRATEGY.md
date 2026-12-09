# Strategy, positioning and research notes

_Last updated: 2026-12-09_

## 1. Business model and audience

**Hybrid technology studio**: software engineering, digital products, web and mobile, AI and intelligent automation, game development and Unity, AR/VR/XR, interactive experiences and creative technology, under one team.

| Segment | What they need from the site | How the site answers |
| --- | --- | --- |
| Startups | Speed, a partner who can prototype and ship, code ownership | "Built to hand over", discovery sprint, Lab demos as proof of range |
| SMEs | Practical outcomes, clear process, honest pricing conversation | Problem-led homepage, Process page with outputs per step, engagement models |
| Enterprise | Reliability, accessibility, security, verifiable work | Status labels, verified-only case studies, a11y/perf principles, security headers |

Markets: **Azerbaijan first** (Azerbaijani content is a first-class locale, not a machine afterthought), **international second** (English default, remote-work FAQ).

## 2. Research summary

Reference studios reviewed: Clay, Fantasy, Instrument, DEPT, thoughtbot, plus B2B buyer research.

- **thoughtbot**: leads with a single outcome-focused headline, a featured case study with tags and a named testimonial, stage-based services (validation → build → augmentation), and repeats one CTA ("Let's talk"). Lesson: one primary CTA, services framed by the client's stage.
- **Clay**: services first, then a large logo wall, then case studies as text rows with service tags, FAQ and offices. Lesson: scannable work lists and an FAQ reduce pre-sales friction. Their logo walls are a trust signal we **cannot** use yet, so we substitute transparency.
- **Instrument / Fantasy**: large typographic statements, restrained palettes, project imagery doing the talking. Lesson: hierarchy through type and space, not effects.
- **DEPT**: scale signals (offices, headcount). Not appropriate for us; we explicitly avoid imitating agency scale.
- **B2B buyer expectations** (e.g. lowcode.agency, 2026; unsourced statistics there were treated as indicative only): buyers look for specific proof, a signal of how engagements and pricing work, real people on the About page, mobile parity, recent content and fast pages. Several published figures in that space are not sourced, so we use them only as direction, not as claims on the site.

## 3. Positioning

> **One accountable team for product engineering, AI automation, games and XR.**

Differentiators we can substantiate today:
1. Range across software, real-time 3D/Unity and XR (founder's 7 years in Unity, VR/AR/MR, interactive exhibits).
2. Honesty as a feature: status labels, verified-only content, "what we are not".
3. Bilingual AZ/EN delivery.
4. Engineering discipline visible in the site itself (fast, accessible, static, documented).

What we deliberately do not claim: team size, client logos, awards, metrics, testimonials.

## 4. Visual direction (superseded 2026-12-10 by docs/DESIGN_SYSTEM.md "Signal")

- Warm paper background, near-black ink, one deep "Caspian" green accent. Dark mode follows the OS.
- High-contrast optical-size serif (Fraunces) for statements; neutral grotesk (Instrument Sans) for reading; monospace (JetBrains Mono) for metadata, a quiet nod to engineering.
- Thin rules and generous space instead of cards-with-shadows. Very few colours. Imagery carries the colour.
- Motion only where it informs: a short fade-up reveal, menu state, Lab demos. Everything respects `prefers-reduced-motion`; demos have a pause control.
- Avoided: gradients-everywhere, glassmorphism, floating 3D blobs, stock photos of people at laptops, auto-playing video.

## 5. Sitemap and content architecture

Home → Work (filterable by status) → Case study (modular sections, empty ones hidden) · Services (4 capability groups + engagement models) · Process (6 steps with outputs + FAQ) · Lab (live demos) · Insights (bilingual Markdown) · About (story, founder, principles, "what we are not") · Contact (direct channels + brief builder that composes an email/WhatsApp message on the visitor's device).

Homepage order follows the brief: what we do (hero + capability index) → what we built (work, above any marketing) → problems we solve → why us → process → contact.
