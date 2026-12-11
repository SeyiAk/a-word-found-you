import type { WordMessage } from './types/word';
import { words } from './data/words';
import { christmasWords } from './data/christmasWords';
import {
  accents,
  christmasAccents,
  christmasPalette,
  colors,
  communityColors,
  XMAS_GOLD_INK,
  XMAS_RED_INK,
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
  /** The word library this edition deals from */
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
  },
};

const christmas: Experience = {
  edition: 'christmas',
  words: christmasWords,
  deckStorageKey: 'a-word-found-you:christmas-deck:v1',
  accents: christmasAccents,
  palette: christmasPalette,
  copy: {
    eyebrow: 'A Word Found You',
    landing: {
      headline: 'A GIFT FOR YOU.',
      headlineLabel: 'A gift for you.',
      subheadline: ['The', 'greatest', 'gift', 'was', 'never', 'under', 'a\u00A0tree.'],
      button: 'UNWRAP MY WORD',
      buttonLabel: 'Unwrap my word — open a scripture for your Christmas',
      finePrint: 'A word for your Christmas.',
    },
    word: {
      label: 'Your Christmas Word',
      cardLabel: 'Your Christmas word',
      save: 'SAVE THIS FOR CHRISTMAS',
      saveLabel: 'Save this word as an image for Christmas',
      another: 'UNWRAP ANOTHER GIFT',
      anotherLabel: 'Unwrap another word',
    },
    saveSheet: {
      title: 'Your Christmas word',
      imageAlt: 'your Christmas word, ready to save',
      shared: 'Done — carry it with you this Christmas 💛',
    },
    shareTitle: 'My Christmas word',
  },
  image: {
    eyebrow: 'A WORD FOUND YOU',
    eyebrowColor: XMAS_RED_INK,
    label: (date) => `Christmas ${date.getFullYear()}`,
    labelColor: XMAS_GOLD_INK,
  },
};

/** The active edition. */
export const experience: Experience = IS_CHRISTMAS ? christmas : standard;

/** "For the week of 7 December": the Sunday that starts the date's week. */
function weekLabel(date: Date): string {
  const sunday = new Date(date);
  sunday.setDate(date.getDate() - date.getDay());
  const day = new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'long' }).format(sunday);
  return `For the week of ${day}`;
}
