import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SpaceBackdrop } from '../components/SpaceBackdrop';
import { SiteHeader } from '../components/SiteHeader';
import { WebProviders } from '../components/WebProviders';
import { LeafEmblemIcon } from '../components/KindredIcons';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://kindred.earth'),
  title: 'Kindred — Vegan Discovery, Carbon Tracking & Cruelty-Free Ecosystem',
  description:
    'Discover cruelty-free careers, plant-based products, vegan travel destinations, ethical stays, and transparent animal rescue sponsorship with Kindred.',
  openGraph: {
    title: 'Kindred — Cruelty-Free Discovery & Animal Sanctuary Impact',
    description:
      'Ethical careers, 100% plant-based marketplace, vegan travel guides, and micro-funded sanctuary rescue sponsorships.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#080C10" />
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SpaceBackdrop />

        <div className="app-shell">
          <SiteHeader />

          {/* Main Content */}
          <main id="main-content" className="main-content">
            <WebProviders>{children}</WebProviders>
          </main>

          {/* Spatial Obsidian Footer */}
          <footer className="footer">
            <div className="footer-container">
              <div className="footer-col">
                <Link href="/" className="logo" style={{ marginBottom: '12px' }}>
                  <span className="logo-emblem" aria-hidden="true">
                    <LeafEmblemIcon size={17} />
                  </span>
                  <span className="logo-text">Kindred</span>
                </Link>
                <p className="footer-desc">
                  Building verified digital ecosystems for climate transparency, privacy-first community, and direct animal sanctuary rescue.
                </p>
              </div>
              <div className="footer-col">
                <h4>Discovery</h4>
                <ul>
                  <li><Link href="/jobs">Cruelty-Free Careers</Link></li>
                  <li><Link href="/veggregator">Veggregator Shop</Link></li>
                  <li><Link href="/stays">Vegan Stays &amp; Sanctuaries</Link></li>
                  <li><Link href="/travel">Vegan World Travel</Link></li>
                  <li><Link href="/meet">Vegan Dating &amp; Meetups</Link></li>
                  <li><Link href="/launchpad">Ethical Launchpad</Link></li>
                </ul>
              </div>
              <div className="footer-col">
                <h4>Impact &amp; Trust</h4>
                <ul>
                  <li><Link href="/rescues">Sponsor Sanctuary Meals</Link></li>
                  <li><Link href="/assurance">Sanctuary Assurance Pool</Link></li>
                  <li><Link href="/twin">Spatial Carbon Twin</Link></li>
                  <li><Link href="/scanner">Reality Lens Scanner</Link></li>
                  <li><Link href="/wallet">Impact Wallet</Link></li>
                  <li><Link href="/card">Ethical Bio Card</Link></li>
                  <li><Link href="/beacon">Beacon Radar</Link></li>
                  <li><Link href="/auth">Account &amp; Sync</Link></li>
                  <li><Link href="/privacy">Privacy Policy (DPDP &amp; GDPR)</Link></li>
                  <li><Link href="/terms">Terms of Service</Link></li>
                </ul>
              </div>
              <div className="footer-col">
                <h4>Mobile Experience</h4>
                <p className="footer-sub">Download the spatial dark-mode app for iOS &amp; Android.</p>
                <div className="store-buttons">
                  <a href="/#mobile-app" className="store-pill">App Store</a>
                  <a href="/#mobile-app" className="store-pill">Google Play</a>
                </div>
              </div>
            </div>
            <div className="footer-bottom">
              © 2026 Kindred Earth Inc. All Rights Reserved. Plant-based, planet-positive &amp; zero-cruelty.
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
