import { christmasColors as xmas, type Accent } from '../theme/tokens';

/**
 * Christmas background for the saved image (see lib/renderWordImage.ts):
 * warm snow ground, red / green / gold glows, a soft star of light at the
 * top, gold sparkles and falling snow kept clear of the text column, and
 * snow drifts along the bottom under the logo.
 *
 * Seeded by the word's id, so the same word always gets the same image.
 */

/** The text block and logo sit in this column; keep sparkles and snow out of it. */
const TEXT_TOP = 330;
const TEXT_BOTTOM = 1620;
const TEXT_HALF_WIDTH = 410;

export function drawFestiveBackground(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  accent: Accent,
  seed: string,
) {
  const random = mulberry32(hash(seed));

  ctx.fillStyle = xmas.snow;
  ctx.fillRect(0, 0, w, h);

  glow(ctx, w / 2, 760, 820, accent.base, 0.08);
  glow(ctx, 30, 120, 640, xmas.red, 0.1);
  glow(ctx, w - 30, 1380, 700, xmas.green, 0.1);
  glow(ctx, w / 2, 150, 560, xmas.gold, 0.2);

  drawStarOfLight(ctx, w / 2, 190);

  // Falling snow and gold sparkles, outside the text column
  const outside = (x: number, y: number) =>
    y < TEXT_TOP || y > TEXT_BOTTOM || Math.abs(x - w / 2) > TEXT_HALF_WIDTH;

  for (let placed = 0, tries = 0; placed < 70 && tries < 600; tries++) {
    const x = random() * w;
    const y = random() * (h - 260);
    if (!outside(x, y)) continue;
    placed++;
    ctx.fillStyle = rgba(xmas.frost, 0.22 + random() * 0.3);
    ctx.beginPath();
    ctx.arc(x, y, 3 + random() * 7, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let placed = 0, tries = 0; placed < 14 && tries < 400; tries++) {
    const x = 40 + random() * (w - 80);
    const y = 60 + random() * (h - 400);
    if (!outside(x, y)) continue;
    placed++;
    sparkle(ctx, x, y, 10 + random() * 16, rgba(xmas.gold, 0.55 + random() * 0.35));
  }

  drawDrifts(ctx, w, h);
}

/** A soft four-point star with a halo, like the one over Bethlehem. */
function drawStarOfLight(ctx: CanvasRenderingContext2D, x: number, y: number) {
  glow(ctx, x, y, 150, xmas.gold, 0.35);
  sparkle(ctx, x, y, 64, rgba(xmas.gold, 0.9));
  sparkle(ctx, x, y, 30, 'rgba(255, 255, 255, 0.9)');
}

/** Four-point sparkle centred on (x, y). */
function sparkle(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, fill: string) {
  const waist = r * 0.22;
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x + waist, y - waist, x + r, y);
  ctx.quadraticCurveTo(x + waist, y + waist, x, y + r);
  ctx.quadraticCurveTo(x - waist, y + waist, x - r, y);
  ctx.quadraticCurveTo(x - waist, y - waist, x, y - r);
  ctx.fill();
}

/** Two layered snow drifts along the bottom edge, below the logo. */
function drawDrifts(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.save();

  // Back drift: cooler, rising to the left
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, h - 250);
  ctx.bezierCurveTo(w * 0.22, h - 330, w * 0.46, h - 200, w * 0.68, h - 225);
  ctx.bezierCurveTo(w * 0.84, h - 242, w * 0.94, h - 205, w, h - 215);
  ctx.lineTo(w, h);
  ctx.closePath();
  ctx.fillStyle = '#EEF2F5';
  ctx.shadowColor = rgba(xmas.frost, 0.45);
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = -4;
  ctx.fill();

  // Front drift: bright white, rising to the right
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.lineTo(0, h - 150);
  ctx.bezierCurveTo(w * 0.2, h - 120, w * 0.42, h - 215, w * 0.66, h - 180);
  ctx.bezierCurveTo(w * 0.82, h - 158, w * 0.92, h - 230, w, h - 240);
  ctx.lineTo(w, h);
  ctx.closePath();
  const fill = ctx.createLinearGradient(0, h - 240, 0, h);
  fill.addColorStop(0, '#FFFFFF');
  fill.addColorStop(1, '#F1F5F8');
  ctx.fillStyle = fill;
  ctx.shadowColor = rgba(xmas.frost, 0.5);
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = -3;
  ctx.fill();

  ctx.restore();
}

function glow(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, hex: string, alpha: number) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
  gradient.addColorStop(0, rgba(hex, alpha));
  gradient.addColorStop(1, rgba(hex, 0));
  ctx.fillStyle = gradient;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

function rgba(hex: string, alpha: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

function hash(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Small, fast seeded PRNG (returns 0 ≤ n < 1). */
function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
