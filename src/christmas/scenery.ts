/**
 * Shapes the Christmas edition draws both on the page (SVG) and on the saved
 * image (canvas, through Path2D), so the two always match.
 */

/** The ribbon bow, on a 120×80 grid centred on its knot at (60, 36). */
export const BOW = {
  tailLeft: 'M56 39 L35 70 L42.5 68.5 L45.5 75.5 L62.5 42 Z',
  tailRight: 'M64 39 L85 70 L77.5 68.5 L74.5 75.5 L57.5 42 Z',
  loopLeft: 'M60 36 C48 15 19 4 14 21 C10 35 34 43 60 36 Z',
  loopLeftShade: 'M60 36 C50 24 30 17 25 24 C22 30 39 36 60 36 Z',
  loopRight: 'M60 36 C72 15 101 4 106 21 C110 35 86 43 60 36 Z',
  loopRightShade: 'M60 36 C70 24 90 17 95 24 C98 30 81 36 60 36 Z',
  knot: { x: 50.5, y: 27, width: 19, height: 17, r: 6.5 },
} as const;

/**
 * One fir tree standing at (x, base): three tiers, each wider than the one
 * above, with a ledge of snow along each tier's lower edge.
 */
export function fir(x: number, base: number, height: number, width: number): { tree: string; snow: string } {
  let tree = '';
  let snow = '';
  for (let i = 0; i < 3; i++) {
    const top = base - height + i * height * 0.27;
    const bottom = top + height * 0.46;
    const half = (width / 2) * (0.52 + i * 0.24);
    tree += `M${x} ${top}L${x + half} ${bottom}L${x - half} ${bottom}Z`;
    const ledge = height * 0.07;
    snow +=
      `M${x - half} ${bottom}Q${x - half * 0.5} ${bottom - ledge * 1.6} ${x} ${bottom - ledge}` +
      `Q${x + half * 0.5} ${bottom - ledge * 1.6} ${x + half} ${bottom}Q${x} ${bottom - ledge * 0.4} ${x - half} ${bottom}Z`;
  }
  tree += `M${x - width * 0.05} ${base}h${width * 0.1}v-${height * 0.08}h-${width * 0.1}Z`;
  return { tree, snow };
}

/** The far and near rows of trees: [x, base, height, width] in a tile of the given width. */
export const TREE_ROWS = {
  far: { tile: 190, trees: [[22, 96, 52, 34], [70, 96, 70, 44], [118, 96, 46, 30], [166, 96, 62, 40]] },
  near: { tile: 300, trees: [[36, 112, 76, 50], [124, 112, 96, 62], [196, 112, 64, 42], [262, 112, 86, 56]] },
} as const;

/** Bauble colours: highlight, body, shadow. */
export const BAUBLES = {
  red: ['#F0566A', '#C8102E', '#7E0A1D'],
  gold: ['#FBE3A1', '#E0A92E', '#94650A'],
} as const;
