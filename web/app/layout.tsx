import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import { SpaceBackdrop } from '../components/SpaceBackdrop';
import { WebProviders } from '../components/WebProviders';
import {
  LeafEmblemIcon,
  BriefcaseIcon,
  StorefrontIcon,
  HouseIcon,
  PawIcon,
  GlobeIcon,
  QrCardIcon,
  BroadcastIcon,
  ShieldCheckIcon,
} from '../components/KindredIcons';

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

const NAV_ITEMS = [
  { href: '/jobs', label: 'Careers', Icon: BriefcaseIcon, color: '#38EF7D' },
  { href: '/veggregator', label: 'Veggregator', Icon: StorefrontIcon, color: '#00B4DB' },
  { href: '/stays', label: 'Stays', Icon: HouseIcon, color: '#A78BFA' },
  { href: '/rescues', label: 'Rescues', Icon: PawIcon, color: '#FF6B8B' },
  { href: '/travel', label: 'Travel', Icon: GlobeIcon, color: '#38BDF8' },
  { href: '/card', label: 'Card', Icon: QrCardIcon, color: '#38EF7D' },
  { href: '/beacon', label: 'Beacon', Icon: BroadcastIcon, color: '#38EF7D' },
  { href: '/assurance', label: 'Assurance', Icon: ShieldCheckIcon, color: '#38EF7D' },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#080C10" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SpaceBackdrop />

        <div className="app-shell">
          {/* Spatial Glass Navigation Header */}
          <header className="navbar">
            <div className="nav-container">
              <Link href="/" className="logo">
                <span className="logo-emblem" aria-hidden="true">
                  <LeafEmblemIcon size={18} />
                </span>
                <span className="logo-text">Kindred</span>
                <span className="logo-badge">SPATIAL</span>
              </Link>

              <nav className="nav-links" aria-label="Main navigation">
                {NAV_ITEMS.map(({ href, label, Icon, color }) => (
                  <Link key={href} href={href} className="nav-item">
                    <span className="nav-icon" style={{ color }}>
                      <Icon size={15} />
                    </span>
                    <span>{label}</span>
                  </Link>
                ))}
              </nav>

              <a href="kindred://home" className="btn-get-app">
                Open App
              </a>
            </div>
            <nav className="mobile-nav-strip" aria-label="Mobile navigation">
              {NAV_ITEMS.map(({ href, label, Icon, color }) => (
                <Link key={href} href={href} className="mobile-nav-pill">
                  <span style={{ color, display: 'inline-flex' }}>
                    <Icon size={14} />
                  </span>
                  <span>{label}</span>
                </Link>
              ))}
            </nav>
          </header>

          {/* Main Content */}
          <main className="main-content">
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
                  <li><Link href="/jobs">Cruelty-Free Jobs</Link></li>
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
                  <li><Link href="/beacon">Kindred Beacon Radar</Link></li>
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
              <p>&copy; {new Date().getFullYear()} Kindred Earth Inc. · Built for the planet and every living being.</p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
