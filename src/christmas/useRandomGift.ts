import { useCallback, useRef, useState } from 'react';
import type { WordMessage } from '../types/word';
import { experience } from '../experience';
import { christmasPassages } from '../data/christmasGifts';
import { saveDeck } from '../lib/wordDeck';
import { drawGift, EMPTY_GIFT_DECK, loadGiftDeck, type GiftDeck } from './giftDeck';

/**
 * The Christmas edition's useRandomWord: deals gifts (a passage and one of
 * its notes) from giftDeck.ts. Progress is saved on the device, so a refresh
 * or a later scan carries on with passages not yet seen.
 */
export function useRandomGift() {
  const [gift, setGift] = useState<WordMessage | null>(null);
  const deckRef = useRef<GiftDeck | null>(null);

  const nextGift = useCallback(() => {
    deckRef.current ??= loadGiftDeck(experience.deckStorageKey) ?? EMPTY_GIFT_DECK;

    const drawn = drawGift(christmasPassages, deckRef.current);
    if (!drawn) return null;

    deckRef.current = drawn.deck;
    saveDeck(experience.deckStorageKey, drawn.deck);
    setGift(drawn.gift);
    return drawn.gift;
  }, []);

  return { gift, nextGift };
}
