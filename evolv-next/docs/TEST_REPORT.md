# Test report

Tested in headless Google Chrome (software WebGL) against a browser build of the real source components,
with EmailJS replaced by a recording stub. 95 automated checks, 0 failures on the final run.

## Verified
- **Layout:** no horizontal overflow on all 10 pages (EN + AR) at 390, 768 and 1440 px (one real bug found and fixed: hidden spam field widened the Arabic page).
- **Console:** no errors or warnings on any page (WebGL driver performance notices of the software renderer excluded).
- **Mobile menu:** opens/closes, `aria-expanded`, focus moves in, Escape closes and returns focus, page scroll locked, link navigation closes it.
- **Language switch:** each page links to its counterpart (`/services` ↔ `/ar/services`).
- **WhatsApp:** floating button opens `wa.me/201275563252` in a new tab with a prefilled message (Arabic text on Arabic pages).
- **Social links:** LinkedIn and Instagram, tracking parameters removed.
- **Contact form:** empty and invalid input blocked with accessible messages (aria-invalid, aria-describedby, focus on first error); button disabled while sending; exactly one send per submit; correct EmailJS parameters (`from_name`, `reply_to`, `subject`, `service`, `message`, `company`, `page_language`); inline success message, no navigation; failure shows an error with email/WhatsApp fallback, keeps the typed values and allows retry; honeypot and too-fast submissions are never sent; second send within 60 s is blocked; missing EmailJS configuration shows an honest message and never success; Arabic validation text.
- **Motion:** with `prefers-reduced-motion` animations are neutralised and the hero draws one still frame.
- **SEO output:** per-page title/description, canonical, hreflang (en, ar, x-default), Open Graph, Twitter card, sitemap with 10 URLs, robots, JSON-LD (Organization, WebSite).
- **Contrast:** all text/background pairs in the palette meet WCAG AA (lowest 6.05:1).
- **Types:** `tsc --strict` passes on all source files against simplified React/Next declarations.

## Not tested here (needs your environment or accounts)
- `npm install`, `next build` and the real Next.js runtime: the workspace had no package-registry access, so Next.js and `@emailjs/browser` could not be installed.
- Real EmailJS delivery to Gmail (no Service ID, Template ID or Public Key were provided).
- Deployment on Vercel and the final domain.
- Google Fonts loading (Manrope, Cairo) at build time.
- Hero performance on real phone GPUs (checked only with a software renderer).
- Real screen-reader and real-device testing.
