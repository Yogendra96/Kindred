import { ImageResponse } from 'next/og';
import { fetchPublicFirestoreDoc } from '../../../lib/firestorePublic';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Kindred Ethical Bio Card';

interface CardSummary {
  name?: string;
  title?: string;
  organization?: string;
  bio?: string;
}

export default async function ProfileOgImage({
  params,
}: {
  params: Promise<{ username: string }>;
}) {
  const { username } = await params;
  const slug = decodeURIComponent(username).toLowerCase();
  const doc = await fetchPublicFirestoreDoc<CardSummary>('ethicalCards', slug);

  const displayName = doc?.name || slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  const roleLine =
    doc?.title && doc?.organization
      ? `${doc.title} · ${doc.organization}`
      : 'Kindred Verified Ethical Bio Card';
  const bioLine =
    doc?.bio || 'Tree-free digital business card, verified climate impact & sanctuary supporter.';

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
          background: 'linear-gradient(135deg, #080C10 0%, #0F1E22 65%, #11312A 100%)',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', fontSize: '26px', fontWeight: 800, color: '#38EF7D' }}>
            {`kindred.earth/u/${slug}`}
          </div>
          <div
            style={{
              display: 'flex',
              fontSize: '16px',
              fontWeight: 800,
              color: '#38EF7D',
              padding: '8px 16px',
              borderRadius: '999px',
              border: '1px solid rgba(56, 239, 125, 0.45)',
              background: 'rgba(56, 239, 125, 0.14)',
            }}
          >
            TREE-FREE BIO HUB
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ fontSize: '64px', fontWeight: 900, lineHeight: 1.08 }}>{displayName}</div>
          <div style={{ fontSize: '30px', fontWeight: 700, color: '#38EF7D' }}>{roleLine}</div>
          <div style={{ fontSize: '24px', color: 'rgba(255,255,255,0.74)', maxWidth: '960px' }}>
            {bioLine}
          </div>
        </div>

        <div style={{ fontSize: '20px', color: 'rgba(255,255,255,0.58)', display: 'flex' }}>
          1-Tap vCard Download · QR Contact Exchange · Sanctuary Impact Verified
        </div>
      </div>
    ),
    { ...size },
  );
}
