# Kindred Companion Web Portal (`web/`)

A dedicated, responsive **Next.js 15 App Router** web portal styled with **Tailwind CSS v4**,
**Phosphor Duotone SSR icons** (`@phosphor-icons/react`), and **`motion`** spring reveals
(respecting OS `reducedMotion="user"`). Built for organic search discovery, rich dynamic OpenGraph
sharing cards (`next/og`), PWA installability, and deep-linking into the native mobile app
(`kindred://` & `https://kindred.earth/*`).

---

## Architecture & Routes (26 Build Routes)

### Core Discovery, Filtering & Commerce

1. **Spatial Landing Portal (`/`):** Glassmorphism dashboard preview, 8-card ecosystem bento grid,
   responsive mobile navigation, and deep-link app banners.
2. **Cruelty-Free Careers (`/jobs`):** Interactive [`JobsExplorer`](components/JobsExplorer.tsx)
   with URL-synced `nuqs` search/category parameters (`?q=...&category=...`) and Schema.org
   `JobPosting` JSON-LD for Google Jobs indexing.
3. **Veggregator Shop (`/veggregator`):** Interactive
   [`VeggregatorExplorer`](components/VeggregatorExplorer.tsx) with URL-synced `nuqs` search/brand
   filters (`?q=...&brand=...`) and Schema.org `Product` JSON-LD for Google Shopping.
4. **Animal Rescue Sponsorships (`/rescues` & `/api/checkout`):** Live `rescueBills` SSR pages
   backed by Firestore REST queries and Stripe Checkout Sessions (`RescueSponsorButton`) for audited
   feed, medicine, and surgery bills.
5. **OpenStreetMap Sanctuary Stays (`/stays`) & Global Travel Guides (`/travel`):** 100% plant-based
   stays directory and 12-country dining phrase flashcards.

### Digital Bio Hubs & Super-App Parity Pages

6. **Digital Business Cards (`/card` & `/u/[username]`):** Dynamic SSR bio hub reading public
   `ethicalCards` from Firestore REST (with curated local fallback), vector QR code, 1-click `.vcf`
   vCard download, and Schema.org `Person` JSON-LD.
7. **Super-App Feature Hubs:** Carbon Twin (`/twin`), AI Vision Scanner (`/scanner`), Ethical
   Launchpad (`/launchpad`), Crossed Paths Beacon (`/beacon`), Sanctuary Assurance (`/assurance`),
   Vegan Meet (`/meet`), Impact Wallet (`/wallet`), Auth (`/auth`), and legal pages (`/privacy`,
   `/terms`).

### PWA, Dynamic OpenGraph (`next/og`) & Telemetry

- **Web App Manifest & Icon:** [`app/manifest.ts`](app/manifest.ts) (`/manifest.webmanifest`) and
  generated `512x512` PNG app icon ([`app/icon.tsx`](app/icon.tsx) -> `/icon`).
- **Dynamic Social Preview Cards (`1200x630` PNG):**
  - Main portal card: `/opengraph-image` ([`app/opengraph-image.tsx`](app/opengraph-image.tsx))
  - Rescue sponsorships card: `/rescues/opengraph-image`
    ([`app/rescues/opengraph-image.tsx`](app/rescues/opengraph-image.tsx))
  - Per-profile dynamic Bio Hub card: `/u/[username]/opengraph-image`
    ([`app/u/[username]/opengraph-image.tsx`](app/u/[username]/opengraph-image.tsx))
- **Search Metadata:** `robots.txt` (`app/robots.ts`) and `sitemap.xml` (`app/sitemap.ts`).
- **Client Providers ([`WebProviders.tsx`](components/WebProviders.tsx)):** `NuqsAdapter`,
  `MotionConfig`, and off-localhost `@vercel/analytics` + `@vercel/speed-insights` (disabled on
  `localhost`/LAN hosts to avoid local `/_vercel/*` 404 console errors).

---

## Development, Testing & Deployment

### Local Development

```bash
cd web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production Build & Typecheck

```bash
cd web
cp .env.example .env.local # Set NEXT_PUBLIC_FIREBASE_PROJECT_ID and STRIPE_SECRET_KEY
npx tsc --noEmit
npm run build
npm run start
```

### Responsive Playwright E2E Suite

Configured in [`playwright.config.ts`](playwright.config.ts) with tests in
[`tests/responsive.spec.ts`](tests/responsive.spec.ts) verifying zero horizontal overflow across
mobile (`375px` / `390px`), tablet (`768px`), and desktop (`1280px`) viewports plus `nuqs` filter
state on `/jobs`:

```bash
cd web
npx playwright install chromium
npm run test:e2e
```

### Hosting

- **Vercel (Recommended):**
  ```bash
  cd web
  vercel login
  vercel --prod
  ```
  Set `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_SITE_URL`, and
  `STRIPE_SECRET_KEY` in Vercel Environment Variables. Analytics and Speed Insights activate
  automatically on deployed hosts.
- **Firebase App Hosting:**
  ```bash
  firebase apphosting:backends:create --project kindred-app
  ```
