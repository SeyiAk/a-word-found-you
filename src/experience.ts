import type { WordMessage } from './types/word';
import { words } from './data/words';
import { christmasGifts } from './data/christmasGifts';
import {
  accents,
  christmasAccents,
  christmasPalette,
  colors,
  communityColors,
  XMAS_GOLD_LIGHT,
  XMAS_MIST,
  type Accent,
} from './theme/tokens';

/**
 * Which edition of A Word Found You this build is.
 *
 * VITE_SANTA_EXPERIENCE=true switches on the Christmas edition; any other
 * value, or none, gives the standard edition. Vite inlines the value at build
 * time, so the condition is a constant: the other edition's config, words and
 * screens are dropped from the bundle. This is the only place the app reads
 * the flag (vite.config.ts also reads it, for index.html).
 *
 * Screen-specific sequence copy lives with its screen's plan
 * (lib/discoveryPlan.ts, christmas/unwrapPlan.ts); everything the editions
 * share a surface for is configured here.
 */
export const IS_CHRISTMAS = import.meta.env.VITE_SANTA_EXPERIENCE === 'true';

export interface Experience {
  edition: 'standard' | 'christmas';
  /**
   * The word library: the standard edition deals from it; for Christmas it is
   * every Scripture-and-note combination (christmas/giftDeck.ts deals them)
   */
  words: readonly WordMessage[];
  /** localStorage key for this edition's no-repeat deck */
  deckStorageKey: string;
  /** Accent colours, cycled per word by its position in `words` */
  accents: readonly Accent[];
  /** Five-colour signature: card bar, image divider, discovery dots, CTA sparks */
  palette: readonly string[];
  copy: {
    /** Eyebrow on the landing and discovery/unwrap screens */
    eyebrow: string;
    landing: {
      headline: string;
      /** The headline as screen readers should say it */
      headlineLabel: string;
      /** Animated in chunk by chunk; join words with \u00A0 to keep them on one line */
      subheadline: readonly string[];
      button: string;
      buttonLabel: string;
      finePrint: string;
    };
    word: {
      label: string;
      /** Prefix of the card's accessible name, e.g. "Your word: KEEP GOING." */
      cardLabel: string;
      save: string;
      saveLabel: string;
      another: string;
      anotherLabel: string;
    };
    saveSheet: {
      title: string;
      /** Ends the preview's alt text, after the title and reference */
      imageAlt: string;
      /** Shown after the share sheet completes */
      shared: string;
    };
    /** Title passed to the native share sheet, before the word's title */
    shareTitle: string;
  };
  /** Branding on the saved 1080×1920 image */
  image: {
    eyebrow: string;
    eyebrowColor: string;
    /** The line under the eyebrow (drawn in capitals) */
    label: (date: Date) => string;
    labelColor: string;
    /** Start of the saved file's name, before the word's id */
    fileName: string;
  };
}

const standard: Experience = {
  edition: 'standard',
  words,
  deckStorageKey: 'a-word-found-you:deck:v1',
  accents,
  palette: communityColors,
  copy: {
    eyebrow: 'A Word Found You',
    landing: {
      headline: 'WAIT.',
      headlineLabel: 'Wait.',
      subheadline: ['Maybe', 'you', 'were', 'meant', 'to', 'see', 'this\u00A0today.'],
      button: 'FIND MY WORD',
      buttonLabel: 'Find my word — receive an encouraging scripture',
      finePrint: 'Just a word for your week.',
    },
    word: {
      label: 'Your Word',
      cardLabel: 'Your word',
      save: 'SAVE THIS FOR YOUR WEEK',
      saveLabel: 'Save this word as an image for your week',
      another: 'GIVE ME ANOTHER WORD',
      anotherLabel: 'Get another random word',
    },
    saveSheet: {
      title: 'Your word for the week',
      imageAlt: 'your word for the week, ready to save',
      shared: 'Done — carry it with you this week 💛',
    },
    shareTitle: 'My word for the week',
  },
  image: {
    eyebrow: 'A WORD FOUND YOU',
    eyebrowColor: colors.orangeInk,
    label: weekLabel,
    labelColor: colors.muted,
    fileName: 'a-word-found-you',
  },
};

// Copy follows Covenant Culture's "A Gift for You" document (Christmas 2026).
// Copy for the note, the Scripture and the greeting is in christmas/giftCopy.ts.
const christmas: Experience = {
  edition: 'christmas',
  words: christmasGifts,
  deckStorageKey: 'a-word-found-you:christmas-gifts:v1',
  accents: christmasAccents,
  palette: christmasPalette,
  copy: {
    eyebrow: `Christmas ${christmasYear(new Date())}`,
    landing: {
      headline: 'A GIFT FOR YOU.',
      headlineLabel: 'A gift for you.',
      subheadline: ['A', 'reminder', 'of', 'God’s', 'greatest\u00A0gift.'],
      button: 'OPEN YOUR GIFT',
      buttonLabel: 'Open your gift — a Christmas note and Scripture from Covenant Culture',
      finePrint: 'One scan. One message. One Scripture.',
    },
    word: {
      label: 'A note for you',
      cardLabel: 'Your Christmas note',
      save: 'SAVE THIS GIFT',
      saveLabel: 'Save your Christmas note and Scripture as an image',
      another: 'UNWRAP ANOTHER GIFT',
      anotherLabel: 'Unwrap another gift',
    },
    saveSheet: {
      title: 'Your Christmas gift',
      imageAlt: 'your Christmas gift, ready to save',
      shared: 'Done — Merry Christmas! 💛',
    },
    shareTitle: 'A Christmas gift from Covenant Culture',
  },
  image: {
    eyebrow: 'A GIFT FOR YOU',
    eyebrowColor: XMAS_GOLD_LIGHT,
    label: (date) => `Christmas ${christmasYear(date)}`,
    labelColor: XMAS_MIST,
    fileName: 'a-gift-for-you',
  },
};

/** The active edition. */
export const experience: Experience = IS_CHRISTMAS ? christmas : standard;

/** The Christmas a date belongs to: early January still counts as the one just gone. */
function christmasYear(date: Date): number {
  return date.getMonth() === 0 ? date.getFullYear() - 1 : date.getFullYear();
}

/** "For the week of 7 December": the Sunday that starts the date's week. */
function weekLabel(date: Date): string {
  const sunday = new Date(date);
  sunday.setDate(date.getDate() - date.getDay());
  const day = new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'long' }).format(sunday);
  return `For the week of ${day}`;
}
