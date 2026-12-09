# Deployment: Cloudflare Pages (free plan)

## Settings

| Setting | Value |
| --- | --- |
| Framework preset | Astro |
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | from `.nvmrc` (22) — or env var `NODE_VERSION=22` |
| Environment variables | none required. Optional: `SITE_URL` once a custom domain is live |

Preview deployments: enabled for all non-production branches and pull requests (Cloudflare default). `public/_headers` adds `X-Robots-Tag: noindex` to preview hostnames.

## Steps (dashboard, one time)

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Authorise the Cloudflare GitHub app for the `studio-portfolio` repository only.
3. Choose the repository, apply the settings above, **Save and Deploy**.
4. The site is served at `https://<project-name>.pages.dev` over HTTPS. If the name `studio-portfolio` is taken, Cloudflare adds a suffix; then set `SITE_URL` to the real address (Settings → Variables) and redeploy so canonical URLs and the sitemap match.

Free plan limits that matter here (check Cloudflare's current docs): 500 builds per month, unlimited static requests and bandwidth. Nothing in this project uses paid features.

## Custom domain later

Pages project → **Custom domains** → add the domain. Then set `SITE_URL=https://yourdomain.az` and redeploy. Buying a domain is a separate, paid decision.

## Security headers

`public/_headers` sets CSP, HSTS, `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy` and long-term caching for hashed assets in `/_astro/`.

## Current state (2026-12-10)
Push to `main` → Cloudflare Pages auto-build (~1–2 min) → https://studio-portfolio-egz.pages.dev. Pages per-file limit 25 MiB; largest video `vr-event.mp4` 21.3 MiB. The cloud container cannot reach `*.pages.dev`; verify in a browser.
