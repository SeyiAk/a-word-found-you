import type { CSSProperties } from 'react';
import { christmasPalette } from '../theme/tokens';

/**
 * Choreography for the Christmas unwrap screen (it replaces the discovery
 * screen in this edition).
 *
 * untie → the bow comes loose and the ribbon slides off
 * lift  → the box tenses, light leaks round the lid, the lid pops and tumbles away
 * open  → light bursts out of the box with confetti and gold sparks
 * rise  → a note rises out of the box, then morphs into the gift screen's note
 */

export type UnwrapMode = 'first' | 'repeat' | 'reduced';

/** GiftBox stages, in order. Index 0 is the wrapped box at rest. */
export const GIFT_STAGES = ['wrapped', 'untie', 'lift', 'open', 'rise'] as const;

export interface UnwrapTiming {
  /** When each stage starts, in ms after the screen commits */
  untie: number;
  lift: number;
  open: number;
  rise: number;
  /** When the gift screen takes over */
  done: number;
  /** Multiplier for the CSS animation lengths (christmas.css reads --speed) */
  speed: number;
}

/**
 * Total ≈ 3.5s the first time (the box glides in from the landing first),
 * 2.65s for "another" (a fresh box drops in), 1.35s with reduced motion
 * (fades only).
 */
export const UNWRAP_TIMINGS: Record<UnwrapMode, UnwrapTiming> = {
  first: { untie: 700, lift: 1500, open: 2050, rise: 2450, done: 3500, speed: 1 },
  repeat: { untie: 560, lift: 1160, open: 1570, rise: 1870, done: 2650, speed: 0.75 },
  reduced: { untie: 300, lift: 620, open: 900, rise: 960, done: 1350, speed: 1 },
};

/** Status line under the box, by stage reached. */
export const UNWRAP_COPY = {
  untie: 'Untying the ribbon…',
  lift: 'Lifting the lid…',
  open: 'There’s a note inside…',
  /** Announced once to screen readers */
  status: 'Unwrapping your Christmas gift…',
} as const;

const SHAPES = ['strip', 'dot', 'star'] as const;

export interface ConfettiPiece {
  shape: (typeof SHAPES)[number];
  style: CSSProperties;
}

const between = (min: number, max: number) => min + Math.random() * (max - min);

/**
 * Confetti thrown up out of the box. Distances are multiples of the box
 * size (--gift), so the burst scales with the screen.
 */
export function buildConfetti(count = 34): ConfettiPiece[] {
  return Array.from({ length: count }, (_, i) => {
    const side = i % 2 === 0 ? -1 : 1;
    return {
      shape: SHAPES[i % SHAPES.length],
      style: {
        '--c': christmasPalette[i % christmasPalette.length],
        '--cx': (side * between(0.05, 1.25)).toFixed(3),
        '--cp': (-between(0.55, 1.3)).toFixed(3),
        '--cf': between(0.15, 0.85).toFixed(3),
        '--spin': `${Math.round(side * between(200, 720))}deg`,
        '--delay': `${Math.round(between(0, 140))}ms`,
        '--dur': `${Math.round(between(1250, 1900))}ms`,
        '--size': between(0.85, 1.3).toFixed(2),
      } as CSSProperties,
    };
  });
}

/** Gold sparks that shoot straight out of the opening when the light bursts. */
export function buildSparks(count = 14): CSSProperties[] {
  return Array.from({ length: count }, (_, i) => {
    const angle = -90 + (i - (count - 1) / 2) * (150 / (count - 1)) + between(-5, 5);
    return {
      '--a': `${angle.toFixed(1)}deg`,
      '--d': between(0.45, 0.85).toFixed(3),
      '--delay': `${Math.round(between(0, 90))}ms`,
    } as CSSProperties;
  });
}
