# EVOLV Software Studio website

Next.js (App Router) · React · TypeScript · plain CSS files · EmailJS. English at `/`, Arabic (RTL) at `/ar`.

## Run locally
```bash
npm install
cp .env.example .env.local   # then fill in the EmailJS values (see docs/EMAILJS_SETUP.md)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production check
```

## Deploy to Vercel
1. Push this folder to GitHub (it lives in `evolv-next/` inside the existing repository; the old static site is untouched).
2. Vercel → **Add New Project** → import the repository → set **Root Directory** to `evolv-next`. Framework preset: Next.js.
3. Add the environment variables from `.env.example` (`NEXT_PUBLIC_SITE_URL` = your real domain, plus the three EmailJS values).
4. Deploy. Every page is statically generated.

## Structure
```
src/app/            routes: / /services /work /about /contact and the same under /ar, 404, sitemap, robots
src/components/     Header (mobile menu), Footer, WhatsAppButton, HeroBackground (WebGL), ContactForm, Reveal, pages/
src/content/        ALL website copy: en.ts and ar.ts share one type (types.ts), so a missing translation fails the build
src/lib/            site.ts (contact data, URLs), heroShader.ts (GLSL), metadata.ts (SEO helper)
src/styles/         tokens.css (colours, spacing) → base → layout → hero → sections → pages → forms
public/             favicon, apple icon, og-image.png
docs/               EMAILJS_SETUP.md
```

## Common edits
- **Copy:** edit `src/content/en.ts` and `ar.ts`.
- **Contact details / social links / WhatsApp number:** `src/lib/site.ts`.
- **Colours:** `src/styles/tokens.css` (primary `#001E8C`; other blues are tints of it).
- **Arabic font:** `src/app/layout.tsx` (currently Cairo; swap the import and one block).
- **Domain:** `NEXT_PUBLIC_SITE_URL` (canonical URLs, sitemap, Open Graph).
- **Real project screenshot:** add the image to `public/` and replace the typographic card in `ProjectCard` (`components/pages/HomePage.tsx`).

## Hero background
`HeroBackground.tsx` runs a WebGL2 shader (`lib/heroShader.ts`). It pauses off-screen and in hidden tabs, draws one still frame
when the visitor prefers reduced motion, uses a separate mobile composition, and falls back to a CSS gradient without WebGL2.
