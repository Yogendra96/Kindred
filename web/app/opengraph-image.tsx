import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Kindred — Track Every Footprint. Spare Every Life.';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #080C10 0%, #0F161E 55%, #17222E 100%)',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '14px',
              background: 'rgba(56, 239, 125, 0.2)',
              border: '2px solid #38EF7D',
              color: '#38EF7D',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '28px',
              fontWeight: 900,
            }}
          >
            K
          </div>
          <div style={{ fontSize: '30px', fontWeight: 800 }}>Kindred</div>
          <div
            style={{
              fontSize: '14px',
              fontWeight: 800,
              color: '#38EF7D',
              padding: '6px 14px',
              borderRadius: '999px',
              border: '1px solid rgba(56, 239, 125, 0.45)',
              background: 'rgba(56, 239, 125, 0.12)',
            }}
          >
            SPATIAL ECOSYSTEM
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ fontSize: '64px', fontWeight: 900, lineHeight: 1.08 }}>
            Track Every Footprint.
          </div>
          <div style={{ fontSize: '64px', fontWeight: 900, color: '#38EF7D', lineHeight: 1.08 }}>
            Spare Every Life.
          </div>
          <div style={{ fontSize: '26px', color: 'rgba(255,255,255,0.72)', marginTop: '8px' }}>
            Carbon Twin · Animal Sanctuary Micro-Sponsorship · Cruelty-Free Careers &amp; Veggregator
          </div>
        </div>

        <div style={{ display: 'flex', gap: '28px', fontSize: '20px', color: 'rgba(255,255,255,0.65)' }}>
          <div>42K+ Meals Funded</div>
          <div>•</div>
          <div>350m Geohash Privacy</div>
          <div>•</div>
          <div>kindred.earth</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
