import { christmasColors } from '../theme/tokens.ts';

/**
 * index.html for the Christmas edition: title, meta description and
 * theme-color, applied at build time by the plugin in vite.config.ts.
 * The standard edition's values are in index.html itself.
 *
 * Plain data, loaded by vite.config.ts in Node (hence the .ts import).
 */
export const christmasPage = {
  title: 'A Gift for You · Covenant Culture Christmas',
  description:
    'A Gift for You — one scan, one message, one Scripture. A Christmas gift from Covenant Culture, and a reminder of God’s greatest gift.',
  themeColor: christmasColors.pine,
  /** Added to the Google Fonts link: Caveat for the handwritten note, Lora for the Scripture */
  fonts: 'family=Caveat:wght@600;700&family=Lora:wght@500',
  /** Loaded from index.html so it applies before React renders, and only in this edition */
  stylesheet: '/src/christmas/christmas.css',
} as const;
