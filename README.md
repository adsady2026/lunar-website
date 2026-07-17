# Lunar Jewellers — Marketing Website

The public marketing website for **Lunar Jewellers**, a B2B digital catalogue and
order-request platform connecting jewellery retailers, wholesalers, distributors
and manufacturers. This is **not** an ecommerce site — it exists to showcase the
company, explain the mobile app, build trust, and generate leads.

Built with Next.js 15 (App Router), TypeScript, Tailwind CSS and Framer Motion,
in a premium/minimal aesthetic (think Apple, Stripe, Linear — not a traditional
jewellery storefront).

---

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | [Next.js 15](https://nextjs.org/) (App Router, static generation) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| Icons | Lucide React |
| Fonts | Playfair Display (headings) + Inter (body), via `next/font/google` |
| Dev bundler | Turbopack (`next dev --turbopack`) |

No backend, no database, no CMS. Content lives in `lib/data.ts` and
`lib/site.ts`; pages are statically generated at build time.

---

## Getting Started

### Prerequisites
- Node.js 18.18+ (Node 20+ recommended)
- npm

### Install & run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The dev server uses
Turbopack, so first-time route compiles are fast (~2s) and cached revisits are
near-instant.

### Available scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server (Turbopack, hot reload) |
| `npm run build` | Production build — type-checks, lints, and statically generates every route |
| `npm run start` | Serve the production build (run `build` first) |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check only, no build output |

---

## Project Structure

```
app/                          # Next.js App Router — one folder per route
├── layout.tsx                 # Root layout: fonts, theme init, JSON-LD, global chrome
├── page.tsx                   # Home
├── about/page.tsx
├── features/page.tsx
├── download/page.tsx
├── contact/page.tsx
├── support/page.tsx
├── faq/page.tsx
├── careers/page.tsx
├── privacy-policy/page.tsx
├── terms/page.tsx
├── refund-policy/page.tsx
├── shipping-policy/page.tsx
├── cookies-policy/page.tsx
├── data-deletion/page.tsx
├── not-found.tsx               # 404 page
├── sitemap.ts                  # Dynamic sitemap.xml
├── robots.ts                   # Dynamic robots.txt
├── opengraph-image.tsx         # Dynamic OG/social share image (uses real logo)
├── icon.png / apple-icon.png   # Favicon + iOS home-screen icon
└── globals.css

components/
├── layout/                    # Navbar, Footer (persistent site chrome)
├── providers/                 # ThemeProvider (light/dark)
├── sections/                  # Page-specific sections (Hero, Features, FAQ, forms, etc.)
└── ui/                        # Reusable primitives (Button, GlassCard, Reveal, ScrollProgress,
                                #   CustomCursor, LoadingScreen, PageTransition, ThemeSwitch, ...)

lib/
├── site.ts                    # Single source of truth: company name, address, email,
                                #   phone, social links, app store URLs
├── data.ts                    # Nav links, features, FAQ, testimonials, app screens, etc.
├── metadata.ts                # buildMetadata() helper — per-page SEO/OG/Twitter metadata
└── utils.ts                   # cn() class-merging helper

public/
├── logo-icon.png               # Icon mark (crescent + "LJ") — navbar, favicon, loading screen
├── logo-horizontal.png         # Full wordmark lockup — footer
├── logo-stacked.png            # Full wordmark lockup, vertical — about page
├── logo-icon-512.png           # Large icon for the web manifest
├── app-screens/                # Real app screenshots (home, catalogue, wishlist, orders)
└── site.webmanifest
```

---

## Editing Content

Almost everything a non-developer would want to change lives in two files:

- **`lib/site.ts`** — company name, tagline, description, email, phone, address,
  social links, Google Play / App Store URLs. Change it here and it propagates
  everywhere (footer, contact page, legal pages, JSON-LD schema, floating
  contact button).
- **`lib/data.ts`** — navigation links, feature list, FAQ items, testimonials,
  "How It Works" steps, app screen carousel, comparison table rows, core
  values, careers openings.

Page copy that's specific to one page (hero headlines, legal document text,
etc.) lives directly in that page's `page.tsx`.

---

## Design System

| Token | Value |
|---|---|
| Primary (near-black) | `#0B0B0B` |
| Secondary (charcoal) | `#1A1A1A` |
| Accent Gold | `#D4AF37` |
| Light Gold | `#F6E7A1` |
| Background | `#FAFAFA` |
| Body text | `#222222` |

Defined in `tailwind.config.ts` as `primary`, `secondary`, `gold` /
`gold-light` / `gold-dark`, `surface`, `ink`. Dark mode is class-based
(`.dark` on `<html>`, toggled via `ThemeSwitch` / `ThemeProvider`), with the
theme preference read from `localStorage` before first paint to avoid a flash.

---

## SEO & Metadata

- Every page sets its own `<title>`, description, canonical URL, Open Graph
  and Twitter metadata via `buildMetadata()` in `lib/metadata.ts`.
- `app/opengraph-image.tsx` generates a real social-share image at request
  time, embedding the actual logo.
- `app/sitemap.ts` / `app/robots.ts` are dynamic — no static XML/txt files to
  keep in sync manually.
- JSON-LD structured data: `Organization` schema (root layout) and `FAQPage`
  schema (FAQ page).

---

## Security

Configured in `next.config.mjs`:

- `Content-Security-Policy`, environment-aware — production is strict
  (no `unsafe-eval`); development loosens only what Next.js's own dev-mode
  Hot Module Replacement requires.
- `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`,
  `Referrer-Policy`, `Permissions-Policy`.
- No backend, no database, no API routes — the site's attack surface is
  effectively just static asset serving.
- Contact and support forms use `mailto:` submission (no backend exists to
  receive them yet) and include a honeypot field as spam defense-in-depth.
  See **Known Gaps** below.

---

## Known Gaps / Next Steps

Things that are intentionally not "done" because they require decisions or
credentials from the business, not more code:

- **Contact/Support forms** open the visitor's email client (`mailto:`)
  rather than submitting to a backend. Wiring real delivery (so messages land
  automatically) needs an email-API service (e.g. Resend, SendGrid) and an
  API key — and rate limiting / bot verification should be added at the same
  time.
- **Google Play Store URL** in `lib/site.ts` (`app.androidUrl`) is a
  placeholder until the app is actually published.
- **Social media links** in `lib/site.ts` are placeholders pending real
  handles.
- **Domain** (`siteConfig.url`) is a placeholder until a production domain is
  live — update it before deploying, since it feeds canonical URLs, the
  sitemap, and JSON-LD.
- **Not yet deployed** — runs locally only until connected to a host (Vercel
  recommended for a Next.js App Router project).

---

## Branches

- `main` — production
- `dev` — active development
- `qa` — staging / QA verification before merging to `main`

---

## Deployment

This is a fully static-generation-compatible Next.js app (every route
prerenders — confirm with `npm run build`, all routes should show `○
Static`). It deploys cleanly to [Vercel](https://vercel.com) with zero
configuration, or any Node.js host that can run `next start`.

Before going live:
1. Update `siteConfig.url` in `lib/site.ts` to the real production domain.
2. Replace the placeholder Google Play / social links in `lib/site.ts`.
3. Decide on a real email backend for the Contact/Support forms (see
   **Known Gaps**).

   git add -A
git commit -m "your message"
git push origin main

