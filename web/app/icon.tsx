import { ImageResponse } from 'next/og';

export const size = { width: 512, height: 512 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #080C10 0%, #11998E 100%)',
          borderRadius: '112px',
          border: '12px solid rgba(56, 239, 125, 0.45)',
        }}
      >
        <div
          style={{
            fontSize: 240,
            fontWeight: 900,
            color: '#38EF7D',
            display: 'flex',
          }}
        >
          K
        </div>
      </div>
    ),
    { ...size },
  );
}
