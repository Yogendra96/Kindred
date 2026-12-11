import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import { VeggregatorExplorer } from '../../components/VeggregatorExplorer';

export const metadata: Metadata = {
  title: 'Veggregator Marketplace — 100% Plant-Based Food, Snacks & Living',
  description:
    'Shop verified artisan vegan products: peanut caramel nougat bars, aged cashew truffle camembert, mycelium leather, and chef-made cloud bowls.',
};

const PRODUCTS = [
  {
    id: 'snickers-bar',
    name: 'Crunchy Peanut Caramel & Nougat Bar',
    brand: 'Naked Cocoa Co.',
    price: 3.5,
    emoji: '🥜',
    rating: 4.9,
    reviews: 382,
    tagline: 'The iconic Snickers candy bar reimagined with roasted peanuts & oat caramel. Zero dairy.',
    impact: 'Saves 1.2 cow-days of milk demand',
  },
  {
    id: 'fig-almond-bar',
    name: 'Wild Fig & Activated Almond Superfood Bar',
    brand: 'Naked Cocoa Co.',
    price: 3.2,
    emoji: '🫐',
    rating: 4.8,
    reviews: 219,
    tagline: 'Cold-pressed raw dry fruits and sprouted nuts with zero refined sugar.',
    impact: '100% plant-sprouted, 0 animal inputs',
  },
  {
    id: 'truffle-camembert',
    name: 'Cave-Aged Black Truffle Cashew Camembert',
    brand: 'Flora Botanical Ferments',
    price: 11.5,
    emoji: '🧀',
    rating: 5.0,
    reviews: 541,
    tagline: 'Artisanal bloom rind plant cheese that melts with deep authentic umami terroir.',
    impact: 'Replaces 4.5L cow milk & calf separation',
  },
  {
    id: 'mushroom-bag',
    name: 'Mycelium Root Leather Everyday Crossbody',
    brand: 'EarthWeave Atelier',
    price: 88.0,
    emoji: '👜',
    rating: 4.9,
    reviews: 164,
    tagline: 'Architectural silhouette bag grown from mushroom roots. Zero bovine hide or plastic PVC.',
    impact: 'Eliminates cattle hide demand and toxic tanneries',
  },
];

export default function VeggregatorPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: PRODUCTS.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Product',
        name: item.name,
        description: item.tagline,
        brand: {
          '@type': 'Brand',
          name: item.brand,
        },
        offers: {
          '@type': 'Offer',
          priceCurrency: 'USD',
          price: item.price,
          availability: 'https://schema.org/InStock',
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: item.rating,
          reviewCount: item.reviews,
        },
      },
    })),
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <span style={{
          background: 'rgba(56, 239, 125, 0.15)',
          color: '#38EF7D',
          fontSize: '12px',
          fontWeight: '800',
          padding: '4px 12px',
          borderRadius: '12px',
          border: '1px solid #38EF7D',
        }}>
          100% PLANT-BASED MARKETPLACE
        </span>
        <h1 style={{ fontSize: '40px', fontWeight: '900', marginTop: '12px', marginBottom: '8px' }}>
          Veggregator Storefronts
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '16px' }}>
          Verified ethical makers, cruelty-free snack bars, cultured plant cheeses, and circular biomaterials.
        </p>
      </div>

      <Suspense fallback={<div style={{ color: 'rgba(255,255,255,0.6)', textAlign: 'center', padding: '24px' }}>Loading marketplace...</div>}>
        <VeggregatorExplorer products={PRODUCTS} />
      </Suspense>
    </div>
  );
}
