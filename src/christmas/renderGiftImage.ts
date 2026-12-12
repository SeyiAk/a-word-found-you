import type { WordMessage } from '../types/word';
import { experience } from '../experience';
import { christmasColors as xmas, fonts } from '../theme/tokens';
import { balancedLines, baselineFor, drawTracked, loadImage, prettyLines, rgba, toBlob } from '../lib/canvas';
import { drawFestiveBackground, type ClearArea } from './festiveBackground';
import { GIFT_COPY } from './giftCopy';
import { BOW } from './scenery';
import logoUrl from '../assets/brand/covenant-culture-logo.png';

/**
 * Renders a Christmas gift as a 1080×1920 PNG (phone wallpaper / story
 * size) for "Save this gift": the page's evergreen night, the logo on its
 * cream plaque, then one paper card with the note (handwritten, signed)
 * and the Scripture under a gold star, and the closing greeting beneath.
 * Drawn with Canvas 2D rather than a DOM screenshot so it comes out the
 * same on every phone.
 */

const W = 1080;
const H = 1920;

const PLAQUE_CENTER_Y = 228;
const LOGO_WIDTH = 360;
/** The card and greeting are centred in this band, between the eyebrow and the trees. */
const BAND_TOP = 452;
const BAND_BOTTOM = 1652;
const CARD_WIDTH = 900;
const CARD_X = (W - CARD_WIDTH) / 2;
/** Text inside the card */
const TEXT_WIDTH = 740;

const HAND = fonts.hand;
const SERIF = fonts.serif;
const DISPLAY = fonts.display;
const BODY = fonts.body;

interface Layout {
  scale: number;
  padTop: number;
  padBottom: number;
  label: { font: string; size: number; tracking: number; gap: number };
  note: { font: string; size: number; lineHeight: number; lines: string[]; gap: number };
  sign: { font: string; size: number; gap: number };
  ornament: { size: number; gap: number };
  title: { font: string; size: number; tracking: number; lineHeight: number; lines: string[]; gap: number };
  scripture: { font: string; size: number; lineHeight: number; lines: string[]; gap: number };
  reference: { font: string; size: number; tracking: number; text: string };
  greeting: { font: string; size: number; lineHeight: number; lines: string[]; gap: number };
  cardHeight: number;
  total: number;
}

export async function renderGiftImage(gift: WordMessage, date = new Date()): Promise<Blob> {
  await loadFonts();
  const logo = await loadImage(logoUrl);

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D is not available');

  const layout = layoutGift(ctx, gift);
  const cardTop = BAND_TOP + (BAND_BOTTOM - BAND_TOP - layout.total) / 2;
  const card: ClearArea = { x: CARD_X, y: cardTop, w: CARD_WIDTH, h: layout.cardHeight };

  const logoHeight = (LOGO_WIDTH * logo.naturalHeight) / logo.naturalWidth;
  const plaque: ClearArea = {
    x: (W - LOGO_WIDTH) / 2 - 44,
    y: PLAQUE_CENTER_Y - logoHeight / 2 - 30,
    w: LOGO_WIDTH + 88,
    h: logoHeight + 60,
  };
  const words: ClearArea = { x: 120, y: plaque.y + plaque.h, w: W - 240, h: 90 };
  const greeting: ClearArea = { x: 90, y: card.y + card.h, w: W - 180, h: layout.greeting.gap + greetingHeight(layout) };

  drawFestiveBackground(ctx, W, H, gift.id, [plaque, words, card, greeting]);
  drawPlaque(ctx, logo, plaque, logoHeight);

  // "A GIFT FOR YOU · CHRISTMAS 2026" under the plaque
  const { image } = experience;
  ctx.font = `800 28px ${BODY}`;
  ctx.fillStyle = image.eyebrowColor;
  drawTracked(ctx, `${image.eyebrow}  ·  ${image.label(date).toUpperCase()}`, W / 2, baselineFor(ctx, plaque.y + plaque.h + 34, 28), 28 * 0.22);

  drawCard(ctx, card, layout);
  drawGreeting(ctx, layout, card.y + card.h + layout.greeting.gap);

  return toBlob(canvas);
}

/* ── Layout ─────────────────────────────────── */

/** Lays the card and greeting out at a common scale, shrinking until they fit the band. */
function layoutGift(ctx: CanvasRenderingContext2D, gift: WordMessage): Layout {
  let layout: Layout | null = null;

  for (let scale = 1; scale >= 0.5; scale -= 0.03) {
    const s = (px: number) => Math.round(px * scale);

    ctx.font = `600 ${s(60)}px ${HAND}`;
    const noteLines = prettyLines(ctx, gift.encouragement, TEXT_WIDTH);
    ctx.font = `700 ${s(42)}px ${DISPLAY}`;
    const titleLines = balancedLines(ctx, gift.title.toUpperCase(), TEXT_WIDTH);
    ctx.font = `500 ${s(38)}px ${SERIF}`;
    const scriptureLines = prettyLines(ctx, gift.scripture, TEXT_WIDTH + 20);
    ctx.font = `700 ${s(78)}px ${HAND}`;
    const greetingLines = balancedLines(ctx, GIFT_COPY.greeting, 860);

    const next: Layout = {
      scale,
      padTop: s(100),
      padBottom: s(80),
      label: { font: `800 ${s(26)}px ${BODY}`, size: s(26), tracking: s(26) * 0.24, gap: s(24) },
      note: { font: `600 ${s(60)}px ${HAND}`, size: s(60), lineHeight: 1.18, lines: noteLines, gap: s(14) },
      sign: { font: `700 ${s(44)}px ${HAND}`, size: s(44), gap: s(50) },
      ornament: { size: s(30), gap: s(30) },
      title: { font: `700 ${s(42)}px ${DISPLAY}`, size: s(42), tracking: s(42) * 0.04, lineHeight: 1.08, lines: titleLines, gap: s(24) },
      scripture: { font: `500 ${s(38)}px ${SERIF}`, size: s(38), lineHeight: 1.55, lines: scriptureLines, gap: s(30) },
      reference: {
        font: `700 ${s(36)}px ${DISPLAY}`,
        size: s(36),
        tracking: s(36) * 0.1,
        text: `${gift.reference.toUpperCase()} · ${gift.translation}`,
      },
      greeting: { font: `700 ${s(78)}px ${HAND}`, size: s(78), lineHeight: 1.05, lines: greetingLines, gap: s(54) },
      cardHeight: 0,
      total: 0,
    };

    next.cardHeight =
      next.padTop +
      next.label.size + next.label.gap +
      next.note.lines.length * next.note.size * next.note.lineHeight + next.note.gap +
      next.sign.size + next.sign.gap +
      next.ornament.size + next.ornament.gap +
      next.title.lines.length * next.title.size * next.title.lineHeight + next.title.gap +
      next.scripture.lines.length * next.scripture.size * next.scripture.lineHeight + next.scripture.gap +
      next.reference.size +
      next.padBottom;
    next.total = next.cardHeight + next.greeting.gap + greetingHeight(next);

    layout = next;
    if (next.total <= BAND_BOTTOM - BAND_TOP) break;
  }
  return layout!;
}

function greetingHeight(layout: Layout): number {
  return layout.greeting.lines.length * layout.greeting.size * layout.greeting.lineHeight;
}

/* ── Drawing ────────────────────────────────── */

/** The logo on a cream plaque with a gold edge, as on the page. */
function drawPlaque(ctx: CanvasRenderingContext2D, logo: HTMLImageElement, plaque: ClearArea, logoHeight: number) {
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
  ctx.shadowBlur = 50;
  ctx.shadowOffsetY = 20;
  ctx.fillStyle = xmas.cream;
  roundedPath(ctx, plaque.x, plaque.y, plaque.w, plaque.h, 34);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = rgba(xmas.gold, 0.85);
  ctx.lineWidth = 3;
  roundedPath(ctx, plaque.x + 1.5, plaque.y + 1.5, plaque.w - 3, plaque.h - 3, 33);
  ctx.stroke();

  ctx.drawImage(logo, (W - LOGO_WIDTH) / 2, PLAQUE_CENTER_Y - logoHeight / 2, LOGO_WIDTH, logoHeight);
}

function drawCard(ctx: CanvasRenderingContext2D, card: ClearArea, layout: Layout) {
  // Paper, with its shadow
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.6)';
  ctx.shadowBlur = 70;
  ctx.shadowOffsetY = 30;
  ctx.fillStyle = xmas.paper;
  roundedPath(ctx, card.x, card.y, card.w, card.h, 40);
  ctx.fill();
  ctx.restore();

  // Gold frame inside the edge
  ctx.strokeStyle = rgba(xmas.gold, 0.6);
  ctx.lineWidth = 2;
  roundedPath(ctx, card.x + 20, card.y + 20, card.w - 40, card.h - 40, 26);
  ctx.stroke();

  drawBow(ctx, W / 2, card.y + 2, 1.75);

  const cx = W / 2;
  let y = card.y + layout.padTop;
  ctx.textBaseline = 'alphabetic';

  // A NOTE FOR YOU
  ctx.font = layout.label.font;
  ctx.fillStyle = xmas.redInk;
  drawTracked(ctx, experience.copy.word.label.toUpperCase(), cx, baselineFor(ctx, y, layout.label.size), layout.label.tracking);
  y += layout.label.size + layout.label.gap;

  // The note, handwritten
  y = drawLines(ctx, layout.note.lines, layout.note.font, xmas.ink, cx, y, layout.note.size * layout.note.lineHeight);
  y += layout.note.gap;

  // Signed off, to the right
  ctx.font = layout.sign.font;
  ctx.fillStyle = xmas.redInk;
  ctx.textAlign = 'right';
  ctx.fillText(GIFT_COPY.noteSign, cx + TEXT_WIDTH / 2, baselineFor(ctx, y, layout.sign.size));
  y += layout.sign.size + layout.sign.gap;

  drawOrnament(ctx, cx, y + layout.ornament.size / 2, layout.ornament.size);
  y += layout.ornament.size + layout.ornament.gap;

  // The passage's heading
  ctx.font = layout.title.font;
  ctx.fillStyle = xmas.green;
  const titleLine = layout.title.size * layout.title.lineHeight;
  layout.title.lines.forEach((line, i) => {
    drawTracked(ctx, line, cx, baselineFor(ctx, y + i * titleLine, titleLine), layout.title.tracking);
  });
  y += layout.title.lines.length * titleLine + layout.title.gap;

  // The Scripture
  y = drawLines(ctx, layout.scripture.lines, layout.scripture.font, xmas.inkSoft, cx, y, layout.scripture.size * layout.scripture.lineHeight);
  y += layout.scripture.gap;

  ctx.font = layout.reference.font;
  ctx.fillStyle = xmas.redInk;
  drawTracked(ctx, layout.reference.text, cx, baselineFor(ctx, y, layout.reference.size), layout.reference.tracking);
}

function drawGreeting(ctx: CanvasRenderingContext2D, layout: Layout, top: number) {
  ctx.save();
  ctx.shadowColor = rgba(xmas.goldLight, 0.4);
  ctx.shadowBlur = 30;
  drawLines(ctx, layout.greeting.lines, layout.greeting.font, xmas.goldLight, W / 2, top, layout.greeting.size * layout.greeting.lineHeight);
  ctx.restore();
}

/** Centred lines from `top`; returns the y below the last one. */
function drawLines(ctx: CanvasRenderingContext2D, lines: string[], font: string, color: string, cx: number, top: number, lineBox: number): number {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = 'center';
  lines.forEach((line, i) => ctx.fillText(line, cx, baselineFor(ctx, top + i * lineBox, lineBox)));
  return top + lines.length * lineBox;
}

/** A gold star between two gold rules. */
function drawOrnament(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number) {
  ctx.fillStyle = rgba(xmas.gold, 0.75);
  ctx.fillRect(cx - size * 0.7 - 80, cy - 1, 80, 2);
  ctx.fillRect(cx + size * 0.7, cy - 1, 80, 2);

  const r = size / 2;
  const waist = r * 0.39 * 0.55;
  ctx.fillStyle = xmas.gold;
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx + waist, cy - waist);
  ctx.lineTo(cx + r, cy);
  ctx.lineTo(cx + waist, cy + waist);
  ctx.lineTo(cx, cy + r);
  ctx.lineTo(cx - waist, cy + waist);
  ctx.lineTo(cx - r, cy);
  ctx.lineTo(cx - waist, cy - waist);
  ctx.closePath();
  ctx.fill();
}

/** The red bow (scenery.ts), its knot centred on (x, y), `k` times its 120×80 size. */
function drawBow(ctx: CanvasRenderingContext2D, x: number, y: number, k: number) {
  ctx.save();
  ctx.translate(x - 60 * k, y - 36 * k);
  ctx.scale(k, k);
  ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 6;

  const ribbon = ctx.createLinearGradient(0, 0, 120, 80);
  ribbon.addColorStop(0, '#E43B50');
  ribbon.addColorStop(0.55, '#C8102E');
  ribbon.addColorStop(1, '#A50D26');
  const tail = ctx.createLinearGradient(0, 36, 0, 76);
  tail.addColorStop(0, '#C8102E');
  tail.addColorStop(1, '#8E0B21');

  ctx.strokeStyle = rgba(xmas.goldLight, 0.9);
  ctx.lineWidth = 1.1;
  const piece = (d: string, fill: CanvasGradient | string, stroke = true) => {
    const path = new Path2D(d);
    ctx.fillStyle = fill;
    ctx.fill(path);
    if (stroke) {
      ctx.save();
      ctx.shadowColor = 'transparent';
      ctx.stroke(path);
      ctx.restore();
    }
  };

  piece(BOW.tailLeft, tail);
  piece(BOW.tailRight, tail);
  piece(BOW.loopLeft, ribbon);
  piece(BOW.loopRight, ribbon);
  ctx.shadowColor = 'transparent';
  piece(BOW.loopLeftShade, 'rgba(94, 7, 21, 0.45)', false);
  piece(BOW.loopRightShade, 'rgba(94, 7, 21, 0.45)', false);

  const { x: kx, y: ky, width, height, r } = BOW.knot;
  const knot = new Path2D();
  knot.roundRect(kx, ky, width, height, r);
  ctx.fillStyle = ribbon;
  ctx.fill(knot);
  ctx.stroke(knot);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
  ctx.fillRect(54, 29.5, 8, 3);
  ctx.restore();
}

function roundedPath(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
  else ctx.rect(x, y, w, h);
}

async function loadFonts() {
  if (!document.fonts) return;
  const sample = 'AZaz09“”’–…';
  await Promise.all(
    [
      `600 60px ${HAND}`,
      `700 60px ${HAND}`,
      `500 40px ${SERIF}`,
      `700 40px ${DISPLAY}`,
      `800 40px ${BODY}`,
    ].map((font) => document.fonts.load(font, sample).catch(() => [])),
  );
}
