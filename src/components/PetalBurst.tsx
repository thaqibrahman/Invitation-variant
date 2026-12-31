import React, { useEffect, useMemo, useState } from 'react';

type ParticleShape = 'flower' | 'petal' | 'ribbon';

interface Particle {
  id: number;
  mode: 'pop' | 'fall';
  shape: ParticleShape;
  color: string;
  size: number;
  startX: number;
  startY: number;
  peakX: number;
  peakY: number;
  endX: number;
  endY: number;
  spin: number;
  delay: number;
  duration: number;
}

const PALETTE = [
  '#e6b6ae', // blush rose
  '#d49a92', // dusty rose
  '#f6ece0', // ivory blossom
  '#cfb074', // champagne gold
  '#b99352', // antique gold
  '#8fa387', // soft sage
];

function seeded(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function buildParticles(): Particle[] {
  const rand = seeded(20270102);
  const items: Particle[] = [];
  let id = 0;

  // Dual side party-pop bursts launching upward & inward
  for (const side of [-1, 1] as const) {
    const originX = side === -1 ? 4 : 96;
    const dir = -side;

    for (let i = 0; i < 17; i += 1) {
      const shapeRoll = rand();
      const shape: ParticleShape =
        shapeRoll < 0.34 ? 'flower' : shapeRoll < 0.72 ? 'petal' : 'ribbon';
      const peakX = dir * (10 + rand() * 38);
      const peakY = -(42 + rand() * 38);
      items.push({
        id: id++,
        mode: 'pop',
        shape,
        color: PALETTE[Math.floor(rand() * PALETTE.length)],
        size: shape === 'flower' ? 14 + rand() * 10 : shape === 'petal' ? 10 + rand() * 7 : 8 + rand() * 6,
        startX: originX,
        startY: 14,
        peakX,
        peakY,
        endX: peakX + dir * (4 + rand() * 18),
        endY: 8 + rand() * 18,
        spin: (rand() > 0.5 ? 1 : -1) * (240 + rand() * 420),
        delay: rand() * 0.28,
        duration: 2.9 + rand() * 1.15,
      });
    }
  }

  // Gentle top shower of blossoms & petals
  for (let i = 0; i < 18; i += 1) {
    const shapeRoll = rand();
    const shape: ParticleShape = shapeRoll < 0.42 ? 'flower' : 'petal';
    const sway = (rand() - 0.5) * 20;
    items.push({
      id: id++,
      mode: 'fall',
      shape,
      color: PALETTE[Math.floor(rand() * PALETTE.length)],
      size: shape === 'flower' ? 14 + rand() * 9 : 9 + rand() * 6,
      startX: 4 + rand() * 92,
      startY: -6,
      peakX: sway * 0.55,
      peakY: 48,
      endX: sway,
      endY: 112,
      spin: (rand() > 0.5 ? 1 : -1) * (180 + rand() * 320),
      delay: rand() * 0.85,
      duration: 3.1 + rand() * 1.0,
    });
  }

  return items;
}

const FlowerSvg: React.FC<{ color: string }> = ({ color }) => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <ellipse cx="12" cy="6.2" rx="3.4" ry="4.8" fill={color} />
    <ellipse cx="12" cy="6.2" rx="3.4" ry="4.8" fill={color} transform="rotate(72 12 12)" />
    <ellipse cx="12" cy="6.2" rx="3.4" ry="4.8" fill={color} transform="rotate(144 12 12)" />
    <ellipse cx="12" cy="6.2" rx="3.4" ry="4.8" fill={color} transform="rotate(216 12 12)" />
    <ellipse cx="12" cy="6.2" rx="3.4" ry="4.8" fill={color} transform="rotate(288 12 12)" />
    <circle cx="12" cy="12" r="2.3" fill="#e5c882" />
  </svg>
);

const PetalSvg: React.FC<{ color: string }> = ({ color }) => (
  <svg viewBox="0 0 18 24" fill="none" aria-hidden="true">
    <path
      d="M9 1C14.2 6.2 17 12.1 17 16.5C17 20.6 13.4 23 9 23C4.6 23 1 20.6 1 16.5C1 12.1 3.8 6.2 9 1Z"
      fill={color}
    />
  </svg>
);

export const PetalBurst: React.FC = () => {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const particles = useMemo(() => buildParticles(), []);

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), 4600);
    return () => window.clearTimeout(timer);
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="petal-burst" aria-hidden="true">
      {particles.map((p) => {
        const style = {
          left: `${p.startX}%`,
          top: p.mode === 'fall' ? `${p.startY}%` : 'auto',
          bottom: p.mode === 'pop' ? `${p.startY}%` : 'auto',
          width: `${p.size}px`,
          height: `${p.size}px`,
          '--peak-x': `${p.peakX}vw`,
          '--peak-y': `${p.peakY}svh`,
          '--end-x': `${p.endX}vw`,
          '--end-y': `${p.endY}svh`,
          '--spin': `${p.spin}deg`,
          animationDelay: `${p.delay}s`,
          animationDuration: `${p.duration}s`,
        } as React.CSSProperties;

        return (
          <span
            key={p.id}
            className={`burst-piece burst-piece--${p.mode} burst-piece--${p.shape}`}
            style={style}
          >
            {p.shape === 'flower' ? (
              <FlowerSvg color={p.color} />
            ) : p.shape === 'petal' ? (
              <PetalSvg color={p.color} />
            ) : (
              <span
                className="burst-ribbon"
                style={{ backgroundColor: p.color }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
};
