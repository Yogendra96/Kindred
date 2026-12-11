# Kindred Project Status

**Last Updated:** December 11, 2026  
**Build Status:** ✅ Mobile `tsc --noEmit` & `eslint src --quiet` clean, **32/32 Jest suites passing
(350/350 tests)**, Web `tsc --noEmit` & Next.js 15 `next build` clean (`26/26` routes), iOS
Simulator (`xcodebuild`) & Android (`./gradlew assembleDebug`) verified green  
**Active Branches:** `main` (Web Portal & responsive upgrades) · `feature/native-mobile-upgrades`
(MMKV, FlashList, BottomSheet, KeyboardController ready for PR/merge)

---

## Executive Summary

Kindred is a **dual-stack React Native + Next.js 15 ecosystem**:

- **Mobile Super-App (`src/`):** Built on React Native `0.81.4` (New Architecture / Fabric + Hermes)
  and Expo SDK `55.0.14`, combining carbon tracking, AI Vision scanning, Wallet & Payout flows, and
  10+ cruelty-free lifestyle modules (`VeganJobs`, `Veggregator`, `VeganStays`, `RescueSwipe`,
  `VeganTravel`, `VeganMeet`, `EthicalLaunchpad`, `EthicalCard`, `CrossedPaths`,
  `SanctuaryAssurance`). Now backed by synchronous **MMKV** Zustand persistence, **`FlashList`**
  virtualized feeds, **`@gorhom/bottom-sheet`** modals, **`react-native-keyboard-controller`**, and
  reactive `useWindowDimensions()` responsive layouts (`useResponsiveLayout`).
- **Companion Web Portal (`web/`):** Built with Next.js 15 App Router, Tailwind CSS v4, Phosphor
  Duotone SSR icons, `motion` animations, `nuqs` URL-synced filtering, PWA manifest/icon, dynamic
  `next/og` OpenGraph cards, live Firestore REST + Stripe Checkout integrations (`/rescues`,
  `/u/[username]`), Playwright responsive specs, and off-localhost Vercel Analytics & Speed
  Insights.

---

## Verified Build & Runtime Matrix

| Target / Suite                                                | Status     | Latest Verified Result                                                                        |
| ------------------------------------------------------------- | ---------- | --------------------------------------------------------------------------------------------- |
| Mobile TypeScript (`npm run typecheck`)                       | ✅ Passing | `tsc --noEmit` — 0 errors                                                                     |
| Mobile ESLint (`npx eslint src --quiet`)                      | ✅ Passing | 0 errors                                                                                      |
| Mobile Unit & Integration (`npm test`)                        | ✅ Passing | **32/32 suites, 350/350 tests** (incl. `mmkvStorage.test.ts`)                                 |
| iOS Native Build (`xcodebuild` Debug)                         | ✅ Passing | `BUILD SUCCEEDED`, 171 Pods, booted & verified on `iPhone 18 Pro`                             |
| Android Native Build (`./gradlew assembleDebug`)              | ✅ Passing | `BUILD SUCCESSFUL in 6m 32s` (NDK 27.1 + Kotlin 2.1.10)                                       |
| Web TypeScript & Production Build (`web/`)                    | ✅ Passing | `tsc --noEmit` + `next build` (`26/26` routes)                                                |
| Live Browser QA (`web/` at `1280x900`, `768x1024`, `390x844`) | ✅ Passing | `HTTP 200`, `0` console/404 errors, `0` horizontal overflow, live `nuqs` + OG routes verified |

---

## Current Stack

### Mobile (`package.json`)

| Package                                         | Version                | Purpose                                                                                            |
| ----------------------------------------------- | ---------------------- | -------------------------------------------------------------------------------------------------- |
| `react-native` / `react`                        | `^0.81.4` / `19.1.4`   | Core New Architecture runtime (Fabric + Hermes)                                                    |
| `expo`                                          | `^55.0.14`             | Expo SDK 55 autolinking & modules (with `patches/expo+55.0.14.patch`)                              |
| `react-native-mmkv`                             | `^3.3.3`               | Synchronous JSI persistence for Zustand (`src/storage/mmkvStorage.ts`)                             |
| `@shopify/flash-list`                           | `^2.0.2`               | Recycled list rendering (`MarketplaceScreen`, `LearningCenterScreen`, `SocialScreen`)              |
| `@gorhom/bottom-sheet`                          | `^5.2.14`              | Native gesture modal sheets (`src/components/ui/KindredBottomSheet.tsx`)                           |
| `react-native-keyboard-controller`              | `^1.20.7`              | Consistent iOS/Android keyboard handling (`patches/react-native-keyboard-controller+1.20.7.patch`) |
| `zustand` / `@tanstack/react-query`             | `^5.0.14` / `^5.90.21` | Local persisted state + API query cache                                                            |
| `@react-native-firebase/*`                      | `^25.1.0`              | Auth, Firestore, Functions, AppCheck, Analytics, Crashlytics, Messaging, Perf                      |
| `@shopify/react-native-skia` / `moti`           | `^2.6.6` / `^0.30.0`   | GPU spatial visuals, progress gauges & spring transitions                                          |
| `posthog-react-native` / `@sentry/react-native` | `^4.81.2` / `^8.2.0`   | Telemetry, session replay & crash monitoring                                                       |

### Companion Web Portal (`web/package.json`)

| Package                                        | Version               | Purpose                                                                           |
| ---------------------------------------------- | --------------------- | --------------------------------------------------------------------------------- |
| `next` / `react`                               | `^15.1.0` / `^19.0.0` | App Router SSR/SSG + `next/og` `ImageResponse` cards                              |
| `tailwindcss` / `@tailwindcss/postcss`         | `^4.3.5`              | CSS-first Tailwind v4 spatial design tokens & glass cards (`web/app/globals.css`) |
| `@phosphor-icons/react`                        | `^2.1.10`             | SSR-safe crisp Duotone icon components (`web/components/KindredIcons.tsx`)        |
| `motion`                                       | `^15.0.2`             | Spring reveal animations gated by `MotionConfig reducedMotion="user"`             |
| `nuqs`                                         | `^2.10.3`             | Shareable URL query-param state (`JobsExplorer`, `VeggregatorExplorer`)           |
| `@vercel/analytics` / `@vercel/speed-insights` | `^2.0.1` / `^2.1.1`   | Production web vitals & analytics (off on `localhost`)                            |
| `@playwright/test`                             | `^1.66.0`             | Multi-viewport responsive E2E tests (`web/tests/responsive.spec.ts`)              |

---

## State Management & Storage Architecture

- **Server State:** Firebase `onSnapshot` hooks (`useFirebaseData.ts`) and TanStack Query
  (`useQueries.ts`)
- **Local / Persisted State:** Zustand 5 (`useAppStore.ts`) persisted via `kindredMmkvStorage`
  (`react-native-mmkv`) with a one-time automatic migration path from legacy `AsyncStorage` keys and
  a memory fallback when JSI is unavailable
- **Cloud Functions (`functions/`):** Verified server-authoritative transaction, payout, account
  deletion (`accountDeletion.ts`), rate limiting (`rateLimit.ts`), and Stripe rescue checkout
  (`stripeRescues.ts`) modules
- **Security & Compliance:** Hardened Firestore Rules (emulator-tested), AdMob UMP consent,
  age-gated registration, India DPDP grievance integration, `PrivacyInfo.xcprivacy` Apple Privacy
  Manifest, and telemetry opt-out gating

---

## Pending Native Follow-Ups (Deferred Deliberately)

- **`@invertase/react-native-apple-authentication`:** Deferred until paid Apple Developer Team ID,
  `com.apple.developer.applesignin` entitlements (`ios/` currently has no `.entitlements` files),
  and Firebase Apple provider are configured for App Store submission.
- **`expo-local-authentication` / `expo-image` / `lottie-react-native`:** Optional future additions
  if real Face ID/Touch ID biometric prompts (`BiometricAuthenticationService.ts`) or remote
  photo-heavy feeds are introduced.
