import { christmasColors as xmas } from '../theme/tokens';
import { glow, rgba } from '../lib/canvas';
import { BAUBLES, TREE_ROWS, fir } from './scenery';

/** An area of the image to keep free of snow and sparkles (the card, the logo). */
export interface ClearArea {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** The page's tree rows (120px tall) are drawn this much larger on the image. */
const TREE_SCALE = 2.2;

/**
 * Christmas background for the saved image (see renderGiftImage.ts), drawn
 * like the page's (ChristmasBackground.tsx): an evergreen night with a warm
 * glow at the top, pinpoint stars and gold sparkles, baubles hanging in the
 * top corners, falling snow kept clear of the card, and snowy fir trees
 * along the bottom.
 *
 * Seeded by the gift's id, so the same gift always gets the same image.
 */
export function drawFestiveBackground(ctx: CanvasRenderingContext2D, w: number, h: number, seed: string, keepClear: ClearArea[]) {
  const random = mulberry32(hash(seed));
  const isClear = (x: number, y: number, pad: number) =>
    keepClear.every((a) => x < a.x - pad || x > a.x + a.w + pad || y < a.y - pad || y > a.y + a.h + pad);

  const ground = ctx.createLinearGradient(0, 0, 0, h);
  ground.addColorStop(0, xmas.pine);
  ground.addColorStop(1, xmas.pineDeep);
  ctx.fillStyle = ground;
  ctx.fillRect(0, 0, w, h);

  glow(ctx, w / 2, h * 0.36, 940, xmas.pineLight, 0.85);
  glow(ctx, -80, h + 60, 820, xmas.red, 0.24);
  glow(ctx, w + 80, h - 160, 760, xmas.gold, 0.14);
  glow(ctx, w / 2, 0, 640, '#FFE4A0', 0.42);

  // Pinpoint stars
  for (let placed = 0, tries = 0; placed < 70 && tries < 700; tries++) {
    const x = random() * w;
    const y = random() * h * 0.8;
    if (!isClear(x, y, 20)) continue;
    placed++;
    const r = 1.6 + random() * 2.4;
    ctx.fillStyle = rgba('#FFF6DC', 0.35 + random() * 0.5);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Gold sparkles: one in each band down the image, so they never bunch up
  const bands = 14;
  const bandHeight = (h - 480) / bands;
  for (let band = 0; band < bands; band++) {
    for (let tries = 0; tries < 30; tries++) {
      const x = 40 + random() * (w - 80);
      const y = 80 + (band + random()) * bandHeight;
      if (!isClear(x, y, 40)) continue;
      sparkle(ctx, x, y, 10 + random() * 16, rgba(xmas.goldLight, 0.55 + random() * 0.4));
      break;
    }
  }

  // Baubles in the top corners, clear of the logo
  drawBauble(ctx, 74, 110, 78, 'red');
  drawBauble(ctx, 196, 34, 54, 'gold');
  drawBauble(ctx, w - 196, 52, 58, 'gold');
  drawBauble(ctx, w - 74, 150, 82, 'red');

  // Falling snow
  for (let placed = 0, tries = 0; placed < 80 && tries < 800; tries++) {
    const x = random() * w;
    const y = random() * (h - 220);
    if (!isClear(x, y, 16)) continue;
    placed++;
    const r = 3 + random() * 6;
    const flake = ctx.createRadialGradient(x, y, 0, x, y, r);
    const alpha = 0.4 + random() * 0.45;
    flake.addColorStop(0, rgba('#FFFFFF', alpha));
    flake.addColorStop(0.45, rgba('#FFFFFF', alpha));
    flake.addColorStop(1, rgba('#FFFFFF', 0));
    ctx.fillStyle = flake;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  drawTrees(ctx, w, h);
}

/** A bauble on a gold thread, hanging from the top edge. `drop` is the thread's length. */
function drawBauble(ctx: CanvasRenderingContext2D, x: number, drop: number, size: number, kind: keyof typeof BAUBLES) {
  const [light, mid, dark] = BAUBLES[kind];
  const k = size / 40; // the page's bauble is drawn on a 40×48 grid

  ctx.save();
  const thread = ctx.createLinearGradient(0, 0, 0, drop);
  thread.addColorStop(0, rgba(xmas.goldLight, 0.25));
  thread.addColorStop(1, rgba(xmas.goldLight, 0.9));
  ctx.fillStyle = thread;
  ctx.fillRect(x - 1.5, 0, 3, drop);

  ctx.translate(x - 20 * k, drop - 2 * k);
  ctx.scale(k, k);
  // Shadow offsets and blur ignore the transform: these are image pixels
  ctx.shadowColor = 'rgba(0, 0, 0, 0.4)';
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 16;

  const ball = ctx.createRadialGradient(14.4, 16.3, 0, 20, 28, 28);
  ball.addColorStop(0, light);
  ball.addColorStop(0.45, mid);
  ball.addColorStop(1, dark);
  ctx.fillStyle = ball;
  ctx.beginPath();
  ctx.arc(20, 28, 19, 0, Math.PI * 2);
  ctx.fill();

  ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#D9A43A';
  ctx.fillRect(14.5, 2, 11, 7);

  ctx.lineWidth = kind === 'red' ? 2.2 : 1.4;
  ctx.strokeStyle = kind === 'red' ? rgba(xmas.goldLight, 0.9) : 'rgba(255, 246, 216, 0.6)';
  ctx.stroke(new Path2D(kind === 'red' ? 'M2.4 25.5 Q20 33 37.6 25.5' : 'M5 21 Q20 27 35 21 M3.2 33 Q20 39 36.8 33'));

  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.beginPath();
  ctx.ellipse(13, 20, 4.6, 3, (-35 * Math.PI) / 180, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

/** The two rows of fir trees and the snow they stand in, tiled across the bottom. */
function drawTrees(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const rowHeight = 120 * TREE_SCALE;
  const rows = [
    { row: TREE_ROWS.far, offset: 40, tree: '#0A2F1F', snow: 'rgba(221, 231, 236, 0.55)' },
    { row: TREE_ROWS.near, offset: 0, tree: '#061C12', snow: 'rgba(244, 248, 250, 0.85)' },
  ];

  ctx.save();
  ctx.translate(0, h - rowHeight);
  ctx.scale(TREE_SCALE, TREE_SCALE);
  const width = w / TREE_SCALE;

  for (const { row, offset, tree, snow } of rows) {
    const shapes = row.trees.map(([x, base, height, treeWidth]) => fir(x, base, height, treeWidth));
    for (let left = offset - row.tile; left < width; left += row.tile) {
      ctx.save();
      ctx.translate(left, 0);
      for (const shape of shapes) {
        ctx.fillStyle = tree;
        ctx.fill(new Path2D(shape.tree));
        ctx.fillStyle = snow;
        ctx.fill(new Path2D(shape.snow));
      }
      ctx.restore();
    }
  }

  ctx.fillStyle = '#F4F8FA';
  for (let left = 0; left < width; left += 160) {
    ctx.save();
    ctx.translate(left, 0);
    ctx.fill(new Path2D('M0 111 Q40 103 80 109 T160 111 V120 H0 Z'));
    ctx.restore();
  }
  ctx.restore();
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
