/**
 * Copy for the Christmas gift screen (GiftScreen.tsx) and its saved image,
 * following Covenant Culture's "A Gift for You" document: a note first,
 * then the Scripture is unwrapped, then a closing Christmas greeting.
 * Copy the editions share a surface for is in src/experience.ts.
 */
export const GIFT_COPY = {
  /** Signs off every note, like a card inside a gift */
  noteSign: 'With love, Covenant Culture',
  /** The tag on the still-wrapped Scripture */
  parcelLabel: 'Your Scripture',
  unwrapScripture: 'UNWRAP THE SCRIPTURE',
  unwrapScriptureLabel: 'Unwrap the Scripture that goes with your note',
  /** Accessible name of the revealed Scripture */
  scriptureLabel: 'Your Christmas Scripture',
  /** The closing greeting (document: "Closing") */
  greeting: 'Merry Christmas from Covenant Culture!',
} as const;
