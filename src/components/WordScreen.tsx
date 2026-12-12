import { ViewTransition, useRef, useState } from 'react';
import type { WordMessage } from '../types/word';
import { accentFor, accentStyle } from '../theme/accents';
import { experience, IS_CHRISTMAS } from '../experience';
import { useWordImage } from '../hooks/useWordImage';
import { WordCard } from './WordCard';
import { Button } from './Button';
import { GiftIcon, HeartIcon, RefreshIcon } from './Icons';
import { SaveSheet } from './SaveSheet';

interface WordScreenProps {
  word: WordMessage;
  onAnotherWord: () => void;
}

/**
 * STATE 3 — The Word screen.
 *
 * Displays the randomly selected word with action buttons (labels from the
 * edition's copy):
 * - "Save This For Your Week" (opens the save sheet with a generated image)
 * - "Give Me Another Word" (re-rolls)
 */
const COPY = experience.copy.word;

export function WordScreen({ word, onAnotherWord }: WordScreenProps) {
  const [saveOpen, setSaveOpen] = useState(false);
  const image = useWordImage(word, saveOpen);
  const saveButtonRef = useRef<HTMLButtonElement>(null);

  const closeSaveSheet = () => {
    setSaveOpen(false);
    // Safari doesn't focus buttons on tap, so the dialog can't restore it alone
    saveButtonRef.current?.focus();
  };

  return (
    <div className="screen word-screen" role="main" style={accentStyle(accentFor(word))}>
      {IS_CHRISTMAS ? (
        // The card that rose out of the gift grows into this one
        <ViewTransition name="gift-card" share="card-rise" exit="screen-exit">
          <WordCard word={word} />
        </ViewTransition>
      ) : (
        <WordCard word={word} />
      )}

      <div className="word-actions">
        <Button
          ref={saveButtonRef}
          variant="primary"
          icon={<HeartIcon />}
          onClick={() => setSaveOpen(true)}
          aria-haspopup="dialog"
          aria-label={COPY.saveLabel}
        >
          {COPY.save}
        </Button>

        <Button
          variant="secondary"
          icon={IS_CHRISTMAS ? <GiftIcon /> : <RefreshIcon />}
          onClick={onAnotherWord}
          aria-label={COPY.anotherLabel}
        >
          {COPY.another}
        </Button>
      </div>

      <SaveSheet open={saveOpen} word={word} image={image} onClose={closeSaveSheet} />
    </div>
  );
}
