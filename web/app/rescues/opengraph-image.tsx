import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Kindred Swipe to Save — Sponsor Verified Animal Sanctuary Bills';

export default function RescuesOgImage() {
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
          background: 'linear-gradient(135deg, #080C10 0%, #141923 65%, #1F1220 100%)',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignSelf: 'flex-start',
            fontSize: '18px',
            fontWeight: 800,
            color: '#FF6B8B',
            padding: '8px 18px',
            borderRadius: '999px',
            border: '1px solid rgba(255, 107, 139, 0.45)',
            background: 'rgba(255, 107, 139, 0.14)',
          }}
        >
          VERIFIED VETERINARY &amp; SANCTUARY MICRO-BILLS
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ fontSize: '62px', fontWeight: 900, lineHeight: 1.08 }}>
            Sponsor a Rescued Animal Directly
          </div>
          <div style={{ fontSize: '28px', color: 'rgba(255,255,255,0.74)' }}>
            100% of funds pay audited sanctuary feed, medicine, and emergency surgery invoices starting from $5.
          </div>
        </div>

        <div style={{ display: 'flex', gap: '28px', fontSize: '22px', color: '#38EF7D', fontWeight: 700 }}>
          <div>Catskill Animal Sanctuary</div>
          <div>•</div>
          <div>Peepal Farm</div>
          <div>•</div>
          <div>Dean Farm Trust</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
