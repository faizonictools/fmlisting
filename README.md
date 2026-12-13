# fmlisting.online

Free business directory and article platform.

- Frontend + CMS: Astro + Keystatic
- Hosting: Cloudflare Pages (free subdomain until the domain is connected)
- Backend: Cloudflare Pages Functions + D1 (form submissions and review queues)

## Develop

```bash
npm install
npm run dev
```

Keystatic admin runs at `/keystatic` (local mode in dev, GitHub mode in production).

## Database

Submissions live in the D1 database `fmlisting` (binding `DB`, see
`wrangler.toml`). Schema: `db/schema.sql`.

## Environment

Copy `.env.example` to `.env` for local dev. In production, set the same
variables in Cloudflare Pages project settings. Never commit real secrets.
