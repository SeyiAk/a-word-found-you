/**
 * Centralized theme token system for "A Word Found You"
 *
 * All visual identity tokens are defined here so the brand
 * can be updated in a single place. The CSS custom properties
 * in index.css mirror these values — keep the two in sync
 * (the canvas image renderer reads this file directly).
 *
 * Brand colours are sampled from the Covenant Culture logo.
 */

export const colors = {
  /* ── Brand (logo) ─────────────────────────── */
  orange: '#E86F36',        // CULTURE wordmark – primary CTA and brand action
  amber: '#F0942F',         // Figure – warm accent
  yellow: '#F6CA35',        // Figure – decorative only (too light for text)
  green: '#106635',         // Figure
  purple: '#892B89',        // Figure
  coral: '#EF545C',         // Figure

  /* ── Neutrals ─────────────────────────────── */
  cream: '#FBF5EE',         // Page ground
  card: '#FFFDF9',          // Card surface
  ink: '#1B1714',           // Headings – matches the COVENANT wordmark
  inkSoft: '#5C5149',       // Body copy (7:1 on cream)
  muted: '#7A6E65',         // Fine print (4.5:1 on cream)
  border: '#EADFD3',

  /* ── Derived / functional ─────────────────── */
  orangeInk: '#BC4B16',     // Orange for small text (4.6:1 on cream)
  orangeDeep: '#D2551F',    // CTA gradient end (white text 4.1:1)
  overlay: 'rgba(27, 23, 20, 0.45)',
  cardShadow: 'rgba(120, 60, 20, 0.10)',
} as const;

/**
 * A per-word accent colour.
 * - base:    decorative fills (bars, glows, dots)
 * - display: large title text (≥ 3:1 on cream)
 * - ink:     small text (≥ 4.5:1 on cream)
 */
export type Accent = {
  name: 'orange' | 'purple' | 'green' | 'coral' | 'amber' | 'red' | 'gold';
  base: string;
  display: string;
  ink: string;
};

export const accents: readonly Accent[] = [
  { name: 'orange', base: colors.orange, display: '#E76629', ink: colors.orangeInk },
  { name: 'purple', base: colors.purple, display: colors.purple, ink: colors.purple },
  { name: 'green', base: colors.green, display: colors.green, ink: colors.green },
  { name: 'coral', base: colors.coral, display: colors.coral, ink: '#C2343E' },
  { name: 'amber', base: colors.amber, display: '#D3750F', ink: '#A15D0A' },
];

/** The five figure colours, clockwise from the logo's top-left — the "community" signature. */
export const communityColors = [
  colors.purple,
  colors.green,
  colors.yellow,
  colors.amber,
  colors.coral,
] as const;

/* ── Christmas edition ─────────────────────────
   Used only when VITE_SANTA_EXPERIENCE=true (see src/experience.ts).
   Mirrored as CSS variables in src/christmas/christmas.css — keep in sync.
   The page is a deep evergreen night; the note and Scripture are on warm
   paper cards. Contrast figures are against `pine` (the page) or `paper`.
   Plain constants rather than property reads, so the standard build can
   drop all of this. */

const XMAS_RED = '#C8102E';            // Wrapping paper, CTA (white text 5.9:1)
export const XMAS_RED_INK = '#B30F29'; // Red small text on paper (6.6:1)
const XMAS_GREEN = '#13683B';          // Ribbon
const XMAS_GOLD = '#E0A92E';           // Sparkle, light, piping — decorative
export const XMAS_GOLD_LIGHT = '#F2C766'; // Gold text on pine (7.8:1)
const XMAS_GOLD_DISPLAY = '#A87508';   // Gold large text on paper (3.8:1)
export const XMAS_GOLD_INK = '#8A5F06'; // Gold small text on paper (5.4:1)
const XMAS_CREAM = '#FBF4E4';          // Headline text on pine (11.5:1), logo plaque
export const XMAS_MIST = '#CFD8C8';    // Secondary text on pine (8.5:1)

export const christmasColors = {
  red: XMAS_RED,
  redDeep: '#A50D26',       // CTA gradient end, shading (white text 7.8:1)
  redInk: XMAS_RED_INK,
  green: XMAS_GREEN,
  greenDeep: '#0C4A2A',     // Ribbon shading
  gold: XMAS_GOLD,
  goldLight: XMAS_GOLD_LIGHT,
  goldDisplay: XMAS_GOLD_DISPLAY,
  goldInk: XMAS_GOLD_INK,
  pine: '#0E3B27',          // Page ground: deep evergreen
  pineDeep: '#082519',      // Edges of the ground, far trees
  pineLight: '#1A5C3C',     // Glow at the top of the ground, near trees
  paper: '#FFF9EE',         // Note and Scripture cards
  cream: XMAS_CREAM,
  mist: XMAS_MIST,
  ink: '#2A211B',           // Text on paper (15:1)
  inkSoft: '#4A3F36',       // Scripture on paper (9.8:1)
  snow: '#FFFFFF',          // Falling snow, drifts
} as const;

/** Christmas accents, cycled per word like `accents`. Same contrast rules, on paper. */
export const christmasAccents: readonly Accent[] = [
  { name: 'red', base: XMAS_RED, display: XMAS_RED, ink: XMAS_RED_INK },
  { name: 'green', base: XMAS_GREEN, display: XMAS_GREEN, ink: XMAS_GREEN },
  { name: 'gold', base: XMAS_GOLD, display: XMAS_GOLD_DISPLAY, ink: XMAS_GOLD_INK },
];

/** The Christmas stand-in for `communityColors`: sparks and confetti that show up on pine. */
export const christmasPalette = [XMAS_RED, XMAS_GOLD, XMAS_CREAM, XMAS_GOLD, XMAS_RED] as const;

export const fonts = {
  display: "'Barlow Condensed', 'Arial Narrow', 'Roboto Condensed', sans-serif",
  body: "'Manrope', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  /** Christmas edition only (loaded by vite.config.ts): the handwritten note */
  hand: "'Caveat', 'Segoe Print', 'Bradley Hand', cursive",
  /** Christmas edition only: the Scripture */
  serif: "'Lora', Georgia, 'Times New Roman', serif",
} as const;

export const radii = {
  button: '999px',
  card: '24px',
  pill: '999px',
} as const;

export const shadows = {
  card: `0 18px 50px -12px rgba(120, 60, 20, 0.18), 0 2px 8px rgba(120, 60, 20, 0.06)`,
  cta: `0 10px 24px -8px rgba(210, 85, 31, 0.55)`,
} as const;

export const transitions = {
  fast: '0.15s ease',
  medium: '0.3s ease',
  slow: '0.6s cubic-bezier(0.22, 1, 0.36, 1)',
  dramatic: '0.8s cubic-bezier(0.22, 1, 0.36, 1)',
} as const;

export const breakpoints = {
  sm: '480px',
  md: '768px',
  lg: '1024px',
} as const;
