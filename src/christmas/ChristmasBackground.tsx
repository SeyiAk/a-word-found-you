import { useId, useState, type CSSProperties } from 'react';
import { Twinkle } from './Twinkle';
import { BAUBLES, TREE_ROWS, fir } from './scenery';

const between = (min: number, max: number) => min + Math.random() * (max - min);

function makeSnow(count: number): CSSProperties[] {
  return Array.from({ length: count }, () => {
    const duration = between(11, 20);
    return {
      '--x': `${between(0, 100).toFixed(1)}%`,
      '--size': `${between(4, 10).toFixed(1)}px`,
      '--o': between(0.35, 0.8).toFixed(2),
      '--sway': `${between(12, 34).toFixed(0)}px`,
      '--dur': `${duration.toFixed(1)}s`,
      '--sway-dur': `${between(3.5, 6).toFixed(1)}s`,
      // Negative delay: the snow is already falling when the page opens
      '--delay': `${(-Math.random() * duration).toFixed(1)}s`,
    } as CSSProperties;
  });
}

/** Pinpoint stars in the upper sky. */
function makeStars(count: number): CSSProperties[] {
  return Array.from({ length: count }, () => ({
    '--x': `${between(2, 98).toFixed(1)}%`,
    '--y': `${between(2, 62).toFixed(1)}%`,
    '--s': `${between(1.5, 3.2).toFixed(1)}px`,
    '--o': between(0.35, 0.85).toFixed(2),
    '--dur': `${between(2.4, 5).toFixed(1)}s`,
    '--delay': `${(-Math.random() * 5).toFixed(1)}s`,
  }) as CSSProperties);
}

/** Gold sparkles around the edges, clear of the centre column. */
const TWINKLES = [
  { x: 7, y: 26, s: 12, d: 0.4 },
  { x: 92, y: 22, s: 16, d: 1.6 },
  { x: 95, y: 44, s: 10, d: 2.8 },
  { x: 4, y: 52, s: 11, d: 1.1 },
  { x: 93, y: 66, s: 13, d: 0.2 },
  { x: 6, y: 76, s: 9, d: 2.2 },
];

/** Baubles hanging from the top edge, kept to the sides of the logo. */
const ORNAMENTS = [
  { x: 6, len: 46, size: 34, kind: 'red', swing: 4.2, delay: 0 },
  { x: 17, len: 14, size: 24, kind: 'gold', swing: 3.6, delay: -1.4 },
  { x: 84, len: 22, size: 26, kind: 'gold', swing: 3.9, delay: -0.7 },
  { x: 95, len: 62, size: 36, kind: 'red', swing: 4.6, delay: -2.1 },
] as const;

/**
 * Christmas backdrop: a deep evergreen night with a warm glow behind the
 * logo, pinpoint stars, gold twinkles, baubles swinging from the top edge,
 * falling snow, and snowy fir trees along the bottom. The logo sits on its
 * own cream plaque (christmas.css), so the dark ground doesn't hide it.
 * Purely decorative (aria-hidden).
 */
export function ChristmasBackground() {
  const [snow] = useState(() => makeSnow(30));
  const [stars] = useState(() => makeStars(28));

  return (
    <div className="xmas-bg" aria-hidden="true">
      <span className="xmas-bg__glow" />
      {stars.map((style, i) => (
        <span key={i} className="xmas-bg__dot" style={style} />
      ))}
      {TWINKLES.map((t, i) => (
        <Twinkle
          key={i}
          className="xmas-bg__twinkle"
          style={{ '--x': `${t.x}%`, '--y': `${t.y}%`, '--s': `${t.s}px`, '--delay': `${t.d}s` } as CSSProperties}
        />
      ))}
      {ORNAMENTS.map((o, i) => (
        <span
          key={i}
          className="ornament"
          style={{
            '--x': `${o.x}%`,
            '--len': `${o.len}px`,
            '--size': `${o.size}px`,
            '--swing': `${o.swing}s`,
            '--delay': `${o.delay}s`,
          } as CSSProperties}
        >
          <span className="ornament__string" />
          <Bauble kind={o.kind} />
        </span>
      ))}
      {snow.map((style, i) => (
        <span key={i} className="xmas-bg__flake" style={style}>
          <span />
        </span>
      ))}
      <Treeline />
    </div>
  );
}

function Bauble({ kind }: { kind: 'red' | 'gold' }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const fill = `bauble-${uid}`;
  const [light, mid, dark] = BAUBLES[kind];

  return (
    <svg className="ornament__ball" viewBox="0 0 40 48" focusable="false">
      <defs>
        <radialGradient id={fill} cx="0.36" cy="0.34" r="0.75">
          <stop offset="0" stopColor={light} />
          <stop offset="0.45" stopColor={mid} />
          <stop offset="1" stopColor={dark} />
        </radialGradient>
      </defs>
      <rect x="14.5" y="2" width="11" height="7" rx="1.6" fill="#D9A43A" />
      <rect x="14.5" y="6.6" width="11" height="1.4" fill="#8A5F06" fillOpacity="0.5" />
      <circle cx="20" cy="28" r="19" fill={`url(#${fill})`} />
      {kind === 'red' ? (
        <path d="M2.4 25.5 Q20 33 37.6 25.5" stroke="#F2C766" strokeWidth="2.2" fill="none" strokeOpacity="0.9" />
      ) : (
        <path d="M5 21 Q20 27 35 21 M3.2 33 Q20 39 36.8 33" stroke="#FFF6D8" strokeWidth="1.4" fill="none" strokeOpacity="0.6" />
      )}
      <ellipse cx="13" cy="20" rx="4.6" ry="3" fill="#FFFFFF" fillOpacity="0.45" transform="rotate(-35 13 20)" />
    </svg>
  );
}

/**
 * Trees along the bottom, as two repeating SVG patterns (a far row and a near
 * row) so they tile to any width without stretching, on a strip of snow.
 */
function Treeline() {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const far = TREE_ROWS.far.trees.map(([x, base, height, width]) => fir(x, base, height, width));
  const near = TREE_ROWS.near.trees.map(([x, base, height, width]) => fir(x, base, height, width));

  return (
    <svg className="xmas-bg__trees" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={`far-${uid}`} width={TREE_ROWS.far.tile} height="120" patternUnits="userSpaceOnUse" x="40">
          {far.map((t, i) => (
            <g key={i}>
              <path d={t.tree} fill="#0A2F1F" />
              <path d={t.snow} fill="#DDE7EC" fillOpacity="0.55" />
            </g>
          ))}
        </pattern>
        <pattern id={`near-${uid}`} width={TREE_ROWS.near.tile} height="120" patternUnits="userSpaceOnUse">
          {near.map((t, i) => (
            <g key={i}>
              <path d={t.tree} fill="#061C12" />
              <path d={t.snow} fill="#F4F8FA" fillOpacity="0.85" />
            </g>
          ))}
        </pattern>
        <pattern id={`ground-${uid}`} width="160" height="120" patternUnits="userSpaceOnUse">
          <path d="M0 111 Q40 103 80 109 T160 111 V120 H0 Z" fill="#F4F8FA" />
        </pattern>
      </defs>
      <rect className="xmas-bg__trees-far" width="100%" height="120" fill={`url(#far-${uid})`} />
      <rect className="xmas-bg__trees-near" width="100%" height="120" fill={`url(#near-${uid})`} />
      <rect width="100%" height="120" fill={`url(#ground-${uid})`} />
    </svg>
  );
}
