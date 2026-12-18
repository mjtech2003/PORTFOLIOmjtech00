# Portfolio: Next.js app for Cloudflare Workers

App-style developer portfolio built to win clients and job offers. Next.js 16 (App Router), TypeScript, Tailwind CSS 4.
Real URLs for every page (`/work/mulimo`), search and share-preview metadata, and a contact form that emails you.

## 1. Make it yours (10 minutes)
Edit these files. Lines marked `←` are placeholders:
- `lib/site.ts`: name, email, WhatsApp number, GitHub, LinkedIn, headline, reply time, education, skills.
- `lib/projects.ts`: your projects. Set `status: 'Live'` and add `liveUrl` once deployed; add `image` screenshots (put them in `public/images/`).
- `lib/services.ts`: what you offer.
- `public/resume.pdf`: replace with your real CV.

A WhatsApp number is the biggest conversion boost for Zambian clients: set `whatsapp` and buttons appear everywhere.

## 2. Run it
```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## 3. Deploy on Cloudflare (Workers)
This site uses Cloudflare **Workers** (via the OpenNext adapter), not Pages: it has an API route (`/api/contact`) and a server-rendered `/contact` page, and Cloudflare now recommends Workers for full-stack Next.js.

**Option A: connect GitHub (recommended, auto-deploys on every push)**
1. Push this folder to GitHub.
2. Cloudflare dashboard → **Workers & Pages → Create → Import a repository** → pick the repo.
3. Build command: `npx opennextjs-cloudflare build`  Deploy command: `npx opennextjs-cloudflare deploy`
4. **Settings → Variables and Secrets**: add `NEXT_PUBLIC_SITE_URL` (also as a *build* variable, it is baked in at build time), `RESEND_API_KEY` (secret), `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`.
5. Optional: **Settings → Domains & Routes** to attach your own domain.

**Option B: from your computer**
```bash
npx wrangler login
npm run deploy      # builds and uploads
npx wrangler secret put RESEND_API_KEY
```
Preview locally on the Workers runtime with `npm run preview` (copy `.dev.vars.example` to `.dev.vars` first).

The Worker name is in `wrangler.jsonc` (`"name": "portfolio"`), which also sets the default address `portfolio.<your-subdomain>.workers.dev`.
After launch, submit `https://your-address/sitemap.xml` in Google Search Console.

## Structure
```
app/         pages: / /about /work /work/[slug] /services /contact, api/contact, sitemap, robots, share image
components/  Shell (sidebar, mobile bar, status bar), Logo, NavLinks, ContactForm, Cta, ProjectRow, Page, Icons
lib/         site.ts, projects.ts, services.ts: all your content
```

## Logo
The mjtech00 logo lives in `components/Logo.tsx` (inline SVG, colours from the `--logo-*` variables in `app/globals.css`).
Static copies are in `public/`: `logo.svg` (for light backgrounds), `logo-dark.svg` (for dark backgrounds), `logo.png` (original 1024px image), plus `favicon.svg` and `apple-touch-icon.png`.
