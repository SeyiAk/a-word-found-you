import { christmasColors } from '../theme/tokens.ts';

/**
 * index.html for the Christmas edition: title, meta description and
 * theme-color, applied at build time by the plugin in vite.config.ts.
 * The standard edition's values are in index.html itself.
 *
 * Plain data, loaded by vite.config.ts in Node (hence the .ts import).
 */
export const christmasPage = {
  title: 'A Word Found You · Christmas · Covenant Culture',
  description:
    'A Word Found You — scan, tap, and unwrap a word from Scripture for your Christmas. From Covenant Culture.',
  themeColor: christmasColors.snow,
  /** Loaded from index.html so it applies before React renders, and only in this edition */
  stylesheet: '/src/christmas/christmas.css',
} as const;
