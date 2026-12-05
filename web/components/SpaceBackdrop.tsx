import React from 'react';

interface StarSpec {
  id: number;
  x: string;
  y: string;
  size: number;
  color: string;
  duration: string;
  delay: string;
}

const STAR_COLORS = ['#FFFFFF', '#FFE57F', '#B3E5FC', '#E8F5E9'];

// Deterministic starfield matching mobile SpaceBackground.tsx without SSR hydration drift
const STARS: StarSpec[] = Array.from({ length: 42 }, (_, idx) => {
  const xPct = ((idx * 37 + 13) % 97) + 1.5;
  const yPct = ((idx * 53 + 7) % 92) + 2;
  const size = idx % 3 === 0 ? 2.4 : idx % 2 === 0 ? 1.7 : 1.1;
  return {
    id: idx,
    x: `${xPct.toFixed(1)}%`,
    y: `${yPct.toFixed(1)}%`,
    size,
    color: STAR_COLORS[idx % STAR_COLORS.length],
    duration: `${(2.0 + (idx % 5) * 0.55).toFixed(2)}s`,
    delay: `${((idx % 7) * 0.35).toFixed(2)}s`,
  };
});

export function SpaceBackdrop() {
  return (
    <div className="space-backdrop" aria-hidden="true">
      {/* Subtle orbital nebula glow matching mobile spatialColors */}
      <div className="space-nebula-emerald" />
      <div className="space-nebula-air" />

      {/* Rotating Vector Earth matching mobile SpaceBackground.tsx */}
      <div className="space-earth-wrap">
        <svg className="space-earth-svg" viewBox="0 0 200 200">
          <defs>
            <linearGradient id="kindredWebOceanGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2575fc" />
              <stop offset="100%" stopColor="#1a2a6c" />
            </linearGradient>
            <linearGradient id="kindredWebLandGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#11998e" />
              <stop offset="100%" stopColor="#38ef7d" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="100" r="98" fill="rgba(37, 117, 252, 0.14)" />
          <circle cx="100" cy="100" r="90" fill="rgba(56, 239, 125, 0.06)" />
          <circle cx="100" cy="100" r="80" fill="url(#kindredWebOceanGrad)" />
          <path
            d="M 60,50 Q 85,35 110,55 T 135,90 T 115,130 T 75,145 T 50,110 Z"
            fill="url(#kindredWebLandGrad)"
          />
          <path
            d="M 125,45 Q 145,35 165,55 T 155,95 T 135,125 T 145,155 T 115,135 Z"
            fill="url(#kindredWebLandGrad)"
          />
          <path d="M 150,135 Q 170,145 160,165 T 140,155 Z" fill="url(#kindredWebLandGrad)" />
          <path
            d="M 50,85 Q 65,75 80,85 T 95,95 T 65,105 Z"
            fill="rgba(255,255,255,0.22)"
          />
          <path
            d="M 115,105 Q 135,95 150,105 T 165,115 T 130,125 Z"
            fill="rgba(255,255,255,0.22)"
          />
        </svg>
      </div>

      {/* Twinkling starfield */}
      {STARS.map(star => (
        <span
          key={star.id}
          className="space-star"
          style={{
            left: star.x,
            top: star.y,
            width: `${star.size}px`,
            height: `${star.size}px`,
            backgroundColor: star.color,
            animationDuration: star.duration,
            animationDelay: star.delay,
          }}
        />
      ))}

      {/* Subtle shooting comet matching SpaceBackground */}
      <div className="space-comet" />
    </div>
  );
}
