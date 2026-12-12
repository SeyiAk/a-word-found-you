import type { ChristmasPassage, WordMessage } from '../types/word';
import { giftFor } from '../data/christmasGifts';
import { drawWord, loadDeck, type Deck } from '../lib/wordDeck';

/**
 * Deals Christmas gifts: a passage, then one of its three notes.
 *
 * Passages are dealt like the main library (lib/wordDeck.ts): every passage
 * once before any repeats, never the same one twice in a row. When a passage
 * comes round again it gets a different note from last time, so the same
 * Scripture-and-note pair is never served twice in quick succession.
 */
export interface GiftDeck extends Deck {
  /** The note last shown for each passage, by passage id */
  notes: Record<string, number>;
}

export const EMPTY_GIFT_DECK: GiftDeck = { seen: [], last: null, notes: {} };

export function drawGift(
  passages: readonly ChristmasPassage[],
  deck: GiftDeck,
  random: () => number = Math.random,
): { gift: WordMessage; deck: GiftDeck } | null {
  const drawn = drawWord(passages, deck, random);
  if (!drawn) return null;

  const passage = drawn.word;
  const previous = deck.notes[passage.id];
  const choices = passage.notes.map((_, i) => i).filter((i) => i !== previous);
  const note = choices[Math.floor(random() * choices.length)];

  return {
    gift: giftFor(passage, note),
    deck: { ...drawn.deck, notes: { ...deck.notes, [passage.id]: note } },
  };
}

/** The gift deck saved on this device under `key`, or null if there is none (or storage is blocked). */
export function loadGiftDeck(key: string): GiftDeck | null {
  const deck = loadDeck(key);
  if (!deck) return null;
  let notes: Record<string, number> = {};
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? '{}')?.notes;
    if (saved && typeof saved === 'object') {
      notes = Object.fromEntries(
        Object.entries(saved).filter((entry): entry is [string, number] => Number.isInteger(entry[1])),
      );
    }
  } catch {
    // Unreadable notes: start them afresh, keep the passages already seen
  }
  return { ...deck, notes };
}
