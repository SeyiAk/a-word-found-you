/**
 * Canvas 2D helpers shared by the saved-image renderers
 * (lib/renderWordImage.ts and christmas/renderGiftImage.ts).
 */

export function glow(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, hex: string, alpha: number) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
  gradient.addColorStop(0, rgba(hex, alpha));
  gradient.addColorStop(1, rgba(hex, 0));
  ctx.fillStyle = gradient;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
}

/** Baseline that optically centres capital letters in a line box. */
export function baselineFor(ctx: CanvasRenderingContext2D, top: number, lineBox: number): number {
  const capHeight = ctx.measureText('H').actualBoundingBoxAscent;
  return top + lineBox / 2 + capHeight / 2;
}

export function drawTracked(ctx: CanvasRenderingContext2D, text: string, centerX: number, baseline: number, tracking: number) {
  const chars = [...text];
  const widths = chars.map((c) => ctx.measureText(c).width);
  const total = widths.reduce((a, b) => a + b, 0) + tracking * (chars.length - 1);
  let x = centerX - total / 2;
  ctx.textAlign = 'left';
  chars.forEach((c, i) => {
    ctx.fillText(c, x, baseline);
    x += widths[i] + tracking;
  });
}

export function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines: string[] = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    const candidate = line ? `${line} ${word}` : word;
    if (line && ctx.measureText(candidate).width > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

/** Greedy wrap, then pull a word down so the last line is never a lone orphan. */
export function prettyLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const lines = wrapLines(ctx, text, maxWidth);
  const last = lines.length - 1;
  if (last > 0 && !lines[last].includes(' ')) {
    const prev = lines[last - 1].split(' ');
    if (prev.length > 2) {
      const moved = `${prev.pop()} ${lines[last]}`;
      if (ctx.measureText(moved).width <= maxWidth) {
        lines[last - 1] = prev.join(' ');
        lines[last] = moved;
      }
    }
  }
  return lines;
}

/** Narrowest width that keeps the same line count — like CSS text-wrap: balance. */
export function balancedLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const count = wrapLines(ctx, text, maxWidth).length;
  let lo = maxWidth * 0.3;
  let hi = maxWidth;
  for (let i = 0; i < 12; i++) {
    const mid = (lo + hi) / 2;
    if (wrapLines(ctx, text, mid).length > count) lo = mid;
    else hi = mid;
  }
  return wrapLines(ctx, text, hi);
}

export function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(x, y, w, h, r);
  else ctx.rect(x, y, w, h);
  ctx.fill();
}

export function rgba(hex: string, alpha: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

export function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Could not load ${src}`));
    img.src = src;
  });
}

export function toBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('Could not encode the image'))),
      'image/png',
    );
  });
}
