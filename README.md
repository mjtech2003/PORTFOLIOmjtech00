# Portfolio: Next.js app for Vercel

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

## 3. Deploy on Vercel
1. Push this folder to a GitHub repository.
2. On vercel.com choose **Add New → Project**, import the repo, and press **Deploy** (no settings needed).
3. In **Project → Settings → Environment Variables** add the variables from `.env.example`, then redeploy:
   - `NEXT_PUBLIC_SITE_URL`: your live address, e.g. `https://yourname.vercel.app` or your own domain.
   - `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`: so the contact form lands in your inbox (free account at resend.com).
     Until these are set, the form opens the visitor's email app instead of failing.
4. Optional: add your own domain under **Settings → Domains**.
5. After launch, submit `https://your-address/sitemap.xml` in Google Search Console.

## Structure
```
app/         pages: / /about /work /work/[slug] /services /contact, api/contact, sitemap, robots, share image
components/  Shell (sidebar, mobile bar, status bar), Logo, NavLinks, ContactForm, Cta, ProjectRow, Page, Icons
lib/         site.ts, projects.ts, services.ts: all your content
```

## Logo
The mjtech00 logo lives in `components/Logo.tsx` (inline SVG, colours from the `--logo-*` variables in `app/globals.css`).
Static copies are in `public/`: `logo.svg` (for light backgrounds), `logo-dark.svg` (for dark backgrounds), `logo.png` (original 1024px image), plus `favicon.svg` and `apple-touch-icon.png`.
