import { useState, type CSSProperties } from 'react';
import { Twinkle } from './Twinkle';

const between = (min: number, max: number) => min + Math.random() * (max - min);

function makeSnow(count: number): CSSProperties[] {
  return Array.from({ length: count }, () => {
    const duration = between(11, 20);
    return {
      '--x': `${between(0, 100).toFixed(1)}%`,
      '--size': `${between(4, 10).toFixed(1)}px`,
      '--o': between(0.35, 0.75).toFixed(2),
      '--sway': `${between(12, 34).toFixed(0)}px`,
      '--dur': `${duration.toFixed(1)}s`,
      '--sway-dur': `${between(3.5, 6).toFixed(1)}s`,
      // Negative delay: the snow is already falling when the page opens
      '--delay': `${(-Math.random() * duration).toFixed(1)}s`,
    } as CSSProperties;
  });
}

/** Gold sparkles around the edges, clear of the centre column. */
const TWINKLES = [
  { x: 7, y: 9, s: 12, d: 0.4 },
  { x: 90, y: 6, s: 16, d: 1.6 },
  { x: 95, y: 31, s: 10, d: 2.8 },
  { x: 4, y: 41, s: 11, d: 1.1 },
  { x: 93, y: 57, s: 13, d: 0.2 },
  { x: 6, y: 74, s: 9, d: 2.2 },
];

/**
 * Christmas backdrop: warm snow-white ground with red, green and gold glows,
 * a soft star of light at the top, falling snow, gold twinkles and snow
 * drifts along the bottom. The ground stays light so the logo's near-black
 * COVENANT wordmark reads. Purely decorative (aria-hidden).
 */
export function ChristmasBackground() {
  const [snow] = useState(() => makeSnow(26));

  return (
    <div className="xmas-bg" aria-hidden="true">
      <span className="xmas-bg__star" />
      {snow.map((style, i) => (
        <span key={i} className="xmas-bg__flake" style={style}>
          <span />
        </span>
      ))}
      {TWINKLES.map((t, i) => (
        <Twinkle
          key={i}
          className="xmas-bg__twinkle"
          style={{ '--x': `${t.x}%`, '--y': `${t.y}%`, '--s': `${t.s}px`, '--delay': `${t.d}s` } as CSSProperties}
        />
      ))}
      <svg className="xmas-bg__drifts" viewBox="0 0 400 60" preserveAspectRatio="none">
        <path
          className="xmas-bg__drift xmas-bg__drift--back"
          d="M0 60 V20 C70 6 150 30 230 22 C300 15 350 24 400 18 V60 Z"
        />
        <path
          className="xmas-bg__drift xmas-bg__drift--front"
          d="M0 60 V38 C80 44 160 22 240 30 C310 37 360 22 400 26 V60 Z"
        />
      </svg>
    </div>
  );
}
