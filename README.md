# Kindred — The Ethical, Plant-Based & Planet-Positive Super-App

<div align="center">

![React Native](https://img.shields.io/badge/React_Native-0.81_New_Architecture-61DAFB?logo=react)
![Expo](https://img.shields.io/badge/Expo_SDK-55-000020?logo=expo)
![Next.js](https://img.shields.io/badge/Next.js-15_Tailwind_v4-000000?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7.3-3178C6?logo=typescript)
![Tests](https://img.shields.io/badge/Tests-350_Passing-38EF7D)
![Suites](https://img.shields.io/badge/Suites-32_Passing-38EF7D)
![License](https://img.shields.io/badge/License-Private-red)

[Quick Start](#-quick-start) • [Super-App Ecosystem](#-super-app-ecosystem) •
[Architecture](#-architecture) • [Companion Web Portal](#-companion-web-portal-path-b) •
[Testing](#-testing) • [Safety & Security](#-safety--security)

</div>

---

## 🌍 What is Kindred?

**Kindred** is the world’s first unified **cruelty-free, plant-based, and planet-positive super-app
ecosystem**. It bridges real-time hardware telemetry and background carbon tracking with an
expansive suite of ethical lifestyle pillars: cruelty-free job discovery, ethical e-commerce, farm
sanctuary stays, animal rescue micro-donations, global vegan travel survival guides, and safe
proximity meetups.

---

## 🚀 Super-App Ecosystem

```
                                Kindred Platform
                                       │
        ┌──────────────────────────────┼──────────────────────────────┐
        │                              │                              │
💼 Cruelty-Free Careers        🛒 Veggregator Shop           🏡 Vegan Stays
• Verified plant employers     • Artisan Cashew Cheeses      • Sanctuary guest cabins
• Food science & biomaterials  • Vegan Snickers bars         • OpenStreetMap verified
• 1-Click ethical apply        • "Sell on Veggregator"       • 100% plant kitchens
• Remote, hybrid & onsite      • Zero-emissions cloud meals  • Down-free bedding
        │                              │                              │
        ├──────────────────────────────┼──────────────────────────────┤
        │                              │                              │
🐾 Animal Rescue Hub           🌍 Vegan World Travel         ❤️ Vegan Social & Meet
• 5 global farm sanctuaries    • 12 Country flashcards       • Dating, friends, meetups
• Direct micro-donations       • Native script waiter cards  • Fuzzed safe proximity radar
• Interactive map pins         • Street food video vlogs     • Icebreakers & report/block
• Meal & medical sponsorships  • Hidden trap ingredient alerts• Zero-stalking fuzzed GPS
        │                              │                              │
        └──────────────────────────────┼──────────────────────────────┘
                                       │
                         🚀 Ethical Launchpad (Plant VC)
                         • Product Hunt for plant food tech
                         • Seed micro-backing & backer perks
                         • Precision fermentation & biomaterials
```

### Core Modules Breakdown

1. **Cruelty-Free Careers & Vegan Job Board (`VeganJobsScreen`):**
   - Verified 100% plant-based employers (_Silk & Oat Labs, Catskill Animal Sanctuary, CrueltyFree
     Carbon OS, The Humane League, BioWeave Materials_).
   - Filter by workplace type (_Remote, Hybrid, On-site_) and category chips.
   - 1-Click Quick Apply with Kindred Verified Applicant credentials.

2. **Veggregator & Ethical Brand Marketplace (`VeggregatorScreen`):**
   - Direct-to-consumer ethical storefronts and artisan brands.
   - Featured items: _Crunchy Peanut Caramel & Nougat Bar_ (vegan Snickers alternative), _Wild Fig &
     Activated Almond Bar_, _Cave-Aged Cashew Truffle Camembert_, and _Mycelium Root Leather Bags_.
   - **"Sell on Veggregator" Portal:** Independent makers apply, sign the cruelty-free pledge, and
     instantly publish their storefront.
   - Cart & checkout with Kindred points and zero-emission delivery courier.

3. **Vegan Stays & Sanctuary Homestays (`VeganStaysScreen`):**
   - 100% plant-based accommodations tagged on OpenStreetMap
     (`diet:vegan=only;tourism=guest_house`).
   - Guest cabins at farm sanctuaries where **100% of booking fees sponsor rescued animals**.
   - Strict cruelty-free house policies: plant-only kitchens, down-free bedding, and organic
     gardens.
   - Integrated booking engine with dates, guest counters, and Kindred Karma discounts.

4. **Animal Shelter & Rescue Hub (`WalletScreen` + `MapScreen` + `RescueSwipeScreen`):**
   - **🐾 Swipe to Save (Tinder/Bumble-Style Rescue Bills):** Interactive card deck letting users
     swipe right to sponsor itemized veterinary, nutrition, and bedding bills ($3–$15) for rescued
     farm animals and companions (Barnaby the calf, Sheru the dog, Clover the sheep, Ollie the pig,
     Maya the donkey).
   - **Itemized Veterinary Invoices:** 100% transparent hospital ledger line items audited with zero
     platform deductions.
   - **Super Guardian Angel:** Swipe up or tap star for full medical sponsorship and verifiable
     digital micro-grant certificates.
   - Verified farm sanctuaries: _Catskill Animal Sanctuary, Peepal Farm, Woodstock Farm Sanctuary,
     and Dean Farm Trust_.
   - Interactive map pins with instant "Donate Meal" CTA.

5. **Global Vegan Travel & Dining Flashcards (`VeganTravelScreen`):**
   - Comprehensive guides for **12 countries** (Japan, Thailand, Italy, Mexico, India, Vietnam,
     France, Germany, Spain, Greece, UK, South Korea).
   - Full-screen high-contrast waiter flashcards in native scripts (Japanese, Thai, Hindi, etc.)
     stating clear dietary boundaries.
   - **Local Street Food Vlogs & Reels:** Streaming open, privacy-respecting video guides via
     Piped/Invidious APIs.

6. **Vegan Dating, Friendship & Community Meetups (`VeganMeetScreen`):**
   - Mode switcher: _Dating_, _Friends_, or _Meetups_.
   - **Safe Fuzzed Proximity Radar:** Fuzzes user distances into broad bands (`~1.4 km away`) to
     completely prevent triangulation or stalking.
   - Community safety: 1-tap Report & Block modals, icebreakers, and verified badges.

7. **Ethical Launchpad & Plant Tech VC (`EthicalLaunchpadScreen`):**
   - Product Hunt and seed micro-backing for emerging plant innovations (precision-fermented dairy,
     grown mushroom sneakers, AI sanctuary health monitors).
   - Upvoting system with optimistic karma rewards.
   - Backer seed tiers with prototype perks and impact certificates.

8. **Digital Business Card & Bio Hub (`EthicalCardScreen` + `/card` & `/u/[username]`):**
   - **Better than Linktree:** Tree-free, zero-waste digital business card and public profile.
   - **On-Screen QR Code:** Displays an ultra-sharp vector QR code on your phone screen so anyone at
     conferences, meetups, or cafes can scan with their phone camera to save your details.
   - **1-Tap vCard Export (`.vcf`):** Direct export into Apple Contacts & Google Contacts with zero
     paper waste.
   - **Live Ethical Impact Badges:** Showcases verified years plant-based, kg CO₂ avoided, and
     animal lives protected.
   - **Endorsed Sanctuary Micro-Donation:** Highlights your endorsed sanctuary so connections can
     sponsor a $3 meal with you.
   - **Instant Exchange & Rolodex:** Scan another Kindred member's card to instantly add them to
     your searchable Ethical Rolodex and earn `+25 Kindred Karma`.

9. **Kindred Beacon & Crossed Paths Radar (`CrossedPathsScreen` + `/beacon`):**
   - **Conscious "Happn-Style" Encounters:** Discover plant-forward folks, ethical innovators, and
     sanctuary volunteers you crossed paths with throughout the day.
   - **Strict Anti-Stalking Privacy Shield:** 300m–500m geohash spatial fuzzing, zero exact GPS
     coordinate storage on servers, and automatic private safe zones around residential homes.
   - **1-Tap Ghost Mode:** Instantly cloaks your radar broadcasting while keeping full access to
     sanctuary feeds and wallet perks.
   - **Mutual Consent Wave Protocol:** Say hello with a Kindred Wave; direct conscious messaging
     unlocks only when both parties mutually wave, awarding `+15 Kindred Karma`.

10. **Sanctuary Assurance Pool (`SanctuaryAssuranceScreen` + `/assurance`):**
    - **Decentralized Sanctuary Mutual-Aid:** High-transparency community health pool covering
      critical veterinary surgeries and emergency rescue treatments.
    - **Cryptographic Audit Ledger:** Real-time SHA-256 settlement proof hashes (`0x...`) verifying
      hospital invoice payouts within 2.4 hours with zero bureaucratic delay.
    - **Community Underwriting Tiers:** Back the pool with USDC or debit pledges (Sanctuary
      Guardian, Lifeline Angel, Heroic Benefactor) earning immutable on-chain donor certificates and
      governance voting rights.
    - **Emergency Sanctuary Portal:** Verified 501(c)(3) and registered rescue organizations submit
      emergency claims with itemized vet clinic invoices for automated community underwriting.

---

## 🏛️ Dual-Stack Architecture

Kindred operates as a synchronized **Dual-Stack Platform**:

```
                       Kindred Dual-Stack Platform
                                    │
       ┌────────────────────────────┴────────────────────────────┐
       │                                                         │
📱 Mobile Super-App (New Architecture)                  🌐 Web Portal (Next.js 15 + Tailwind v4)
• React Native 0.81 + Expo SDK 55 (Fabric + JSI)        • SSR & responsive Spatial UI (Phosphor SSR + Motion)
• Synchronous MMKV storage & FlashList v2 feeds         • URL-synced nuqs search/filters (/jobs, /veggregator)
• KeyboardController & @gorhom/bottom-sheet modals      • Google Jobs & Shopping Schema.org JSON-LD
• Adaptive layouts (useResponsiveLayout)                • Dynamic next/og cards (/opengraph-image) & PWA manifest
• AI Vision Camera & background telemetry               • Live Stripe rescue checkout & Universal Links (kindred://)
```

---

## 🌐 Companion Web Portal (`web/`)

Located in the [`web/`](./web) directory, the companion web portal shares Kindred's dark spatial
design language (Tailwind CSS v4, Phosphor Duotone SSR icons, and `motion` spring animations with OS
reduced-motion support) and powers public SEO discovery across **26 Next.js routes**:

- **Core Discovery & SEO:** Landing portal (`/`), **Cruelty-Free Careers** (`/jobs` with
  `JobPosting` JSON-LD and shareable `nuqs` `?q`/`?category` filters), and **Veggregator**
  (`/veggregator` with `Product` JSON-LD and `nuqs` `?q`/`?brand` filters).
- **Rescues, Stays & Travel:** Direct rescue sponsorships (`/rescues` + live `/api/checkout` Stripe
  sessions), OpenStreetMap-verified stays (`/stays`), and global country dining flashcards
  (`/travel`).
- **Digital Bio Hub & Super-App Parity Routes:** Live SSR Ethical Cards (`/card` & `/u/[username]`),
  Crossed Paths Beacon (`/beacon`), Sanctuary Assurance (`/assurance`), Carbon Twin (`/twin`),
  Vision Scanner (`/scanner`), Ethical Launchpad (`/launchpad`), Vegan Meet (`/meet`), Wallet
  (`/wallet`), and Auth/Legal pages (`/auth`, `/privacy`, `/terms`).
- **PWA & Social OpenGraph Metadata:** Web App Manifest (`/manifest.webmanifest`), generated icon
  (`/icon`), dynamic `1200x630` `next/og` social cards (`/opengraph-image`,
  `/rescues/opengraph-image`, `/u/[username]/opengraph-image`), plus `robots.txt` and `sitemap.xml`.
- **Responsive E2E & Telemetry:** Multi-viewport Playwright specs (`web/tests/responsive.spec.ts`)
  and off-localhost `@vercel/analytics` + `@vercel/speed-insights`.

To run the web portal:

```bash
cd web
npm install
npm run dev
# Optional multi-viewport Playwright E2E tests (requires Chromium):
npx playwright install chromium && npm run test:e2e
```

---

## 🧪 Testing & Quality Gates

The Kindred codebase is covered by **350 automated unit/integration tests across 32 Jest suites**
alongside Next.js build/type checks and Playwright responsive E2E tests (`web/`).

```bash
# Run full Jest test suite (350 tests across 32 suites)
npm test

# Run tests without coverage (fast mode)
npx jest --no-coverage

# Run TypeScript strict typecheck & ESLint
npm run typecheck
npm run lint

# Run specific suites (including MMKV storage & bottom-sheet screens)
npx jest src/storage/__tests__/mmkvStorage.test.ts --no-coverage
npx jest src/screens/main/__tests__/VeganJobsScreen.test.tsx --no-coverage
npx jest src/screens/main/__tests__/EthicalCardScreen.test.tsx --no-coverage
npx jest src/screens/main/__tests__/VeganStaysScreen.test.tsx --no-coverage
npx jest src/screens/main/__tests__/EthicalLaunchpadScreen.test.tsx --no-coverage
npx jest src/screens/main/__tests__/VeggregatorScreen.test.tsx --no-coverage
```

---

## 🛡️ Safety, Privacy & Security

1. **Anti-Stalking Location Obfuscation:** The social and meetup radar fuzzes coordinates into broad
   regional radius bands. Exact GPS coordinates are processed exclusively on-device.
2. **Community Protection:** Mandatory 1-tap Report and Block controls with automated moderation
   hooks on all social features.
3. **Hardened Firestore Security Rules:** Zero client-side write permissions on user transaction
   balances, karma points, or payout ledgers. All financial mutations execute through authenticated
   Cloud Functions.
4. **AppCheck & Rate Limiting:** All cloud endpoints enforce Firebase AppCheck and IP/UID rate
   limiting to prevent automated scraping or denial-of-service.

---

## 📱 Quick Start (Mobile)

### Prerequisites

- Node.js 18+ (tested with Node 22) & npm (`--legacy-peer-deps` supported for root installs)
- Xcode (iOS simulator / device, iOS 15.1+ deployment target; `use_frameworks! :linkage => :static`)
- Android Studio / Android SDK (minSdk 24, compileSdk/targetSdk 36, NDK 27.1)
- CocoaPods (`pod --version`)

### Running iOS

> Required native patches in `patches/` (`expo@55.0.14` and
> `react-native-keyboard-controller@1.20.7`) are applied automatically by `patch-package`. Run
> `npx patch-package --error-on-fail` after dependency changes before running `pod install`.

```bash
npm install --legacy-peer-deps
npx patch-package --error-on-fail
cd ios && pod install && cd ..
npm run ios
```

### Running Android

```bash
npm install --legacy-peer-deps
npx patch-package --error-on-fail
npm run android
```

---

## 📄 License & Confidentiality

**Private — All Rights Reserved.** Proprietary software developed by Kindred Earth Inc.
