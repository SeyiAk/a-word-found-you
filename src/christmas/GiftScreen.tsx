import { ViewTransition, useEffect, useRef, useState, type CSSProperties } from 'react';
import type { WordMessage } from '../types/word';
import { experience } from '../experience';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { useWordImage } from '../hooks/useWordImage';
import { Button } from '../components/Button';
import { GiftIcon, HeartIcon } from '../components/Icons';
import { SaveSheet } from '../components/SaveSheet';
import { Bow } from './Bow';
import { Twinkle } from './Twinkle';
import { GIFT_COPY } from './giftCopy';
import { buildConfetti } from './unwrapPlan';

interface GiftScreenProps {
  /** The gift: a passage with one of its notes (the note is `encouragement`) */
  gift: WordMessage;
  /** Unwrap another gift */
  onAnother: () => void;
}

/**
 * Where the Scripture is: still wrapped, coming unwrapped, or open (and the
 * greeting shown).
 */
type Stage = 'wrapped' | 'unwrapping' | 'revealed';

/** How long the Scripture's wrapping takes to come off (matches christmas.css). */
const UNWRAP_MS = 1150;

const COPY = experience.copy.word;
const GREETING_TWINKLES = [
  { x: -4, y: 10, s: 14, d: 0.2 },
  { x: 104, y: 0, s: 18, d: 0.9 },
  { x: 96, y: 92, s: 10, d: 1.6 },
];

/**
 * STATE 3 (Christmas edition): the gift, as the document lays it out.
 *
 * 1. A note: a short personal Christmas message, handwritten on a card.
 * 2. Unwrap the Scripture: the passage the note was written for is still
 *    wrapped; tapping unwraps it.
 * 3. Celebrate: a Christmas greeting from Covenant Culture, then save the
 *    gift as an image or unwrap another.
 */
export function GiftScreen({ gift, onAnother }: GiftScreenProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [stage, setStage] = useState<Stage>('wrapped');
  const [saveOpen, setSaveOpen] = useState(false);
  const [confetti] = useState(() => (reducedMotion ? [] : buildConfetti(30)));
  const image = useWordImage(gift, saveOpen);
  const windowRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const saveButtonRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const unwrapScripture = () => {
    if (stage !== 'wrapped') return;
    // The window opens from the parcel's height to the Scripture's (CSS transition)
    const win = windowRef.current;
    if (win && cardRef.current) win.style.height = `${cardRef.current.offsetHeight}px`;
    navigator.vibrate?.(10);

    if (reducedMotion) {
      setStage('revealed');
      return;
    }
    setStage('unwrapping');
    timerRef.current = setTimeout(() => setStage('revealed'), UNWRAP_MS);
  };

  // Open: the window sizes itself again, and focus moves to the Scripture
  // (the button that had it is gone)
  useEffect(() => {
    if (stage !== 'revealed') return;
    if (windowRef.current) windowRef.current.style.height = '';
    const card = cardRef.current;
    card?.focus({ preventScroll: true });
    card?.scrollIntoView({ block: 'nearest', behavior: reducedMotion ? 'auto' : 'smooth' });
  }, [stage, reducedMotion]);

  const closeSaveSheet = () => {
    setSaveOpen(false);
    // Safari doesn't focus buttons on tap, so the dialog can't restore it alone
    saveButtonRef.current?.focus();
  };

  return (
    <div className={`screen gift-screen gift-screen--${stage}`} role="main">
      {/* The note that rose out of the box grows into this one */}
      <ViewTransition name="gift-card" share="card-rise" exit="screen-exit">
        <article className="note-card" aria-labelledby="note-card-label">
          <Bow className="note-card__bow" />
          <p className="note-card__label" id="note-card-label">{COPY.label}</p>
          <p className="note-card__text">{gift.encouragement}</p>
          <p className="note-card__sign">{GIFT_COPY.noteSign}</p>
        </article>
      </ViewTransition>

      <section className={`scripture scripture--${stage}`} aria-label={GIFT_COPY.scriptureLabel}>
        <div className="scripture__window" ref={windowRef}>
          {/* Laid out from the start (hidden while wrapped) so its height is known */}
          <div className="scripture__card" ref={cardRef} tabIndex={-1}>
            <span className="scripture__ornament" aria-hidden="true">
              <span className="scripture__star" />
            </span>
            <h2 className="scripture__title">{gift.title}</h2>
            <blockquote className="scripture__text">{gift.scripture}</blockquote>
            <p className="scripture__reference">
              {gift.reference} <span className="scripture__translation">· {gift.translation}</span>
            </p>
          </div>

          {stage !== 'revealed' && (
            // Tapping the parcel works too; the button below is the accessible control
            <div className="parcel" aria-hidden="true" onClick={unwrapScripture}>
              <span className="parcel__half parcel__half--left" />
              <span className="parcel__half parcel__half--right" />
              <span className="parcel__band parcel__band--down" />
              <span className="parcel__band parcel__band--across" />
              <Bow className="parcel__bow" />
              <span className="parcel__tag">{GIFT_COPY.parcelLabel}</span>
            </div>
          )}
        </div>

        {stage === 'revealed' && confetti.length > 0 && (
          <span className="scripture__burst" aria-hidden="true">
            {confetti.map((piece, i) => (
              <span key={i} className={`confetti confetti--${piece.shape}`} style={piece.style} />
            ))}
          </span>
        )}
      </section>

      {stage !== 'revealed' ? (
        <div className="gift-actions gift-actions--unwrap">
          <Button
            variant="primary"
            className="btn--shimmer"
            icon={<GiftIcon />}
            onClick={unwrapScripture}
            disabled={stage === 'unwrapping'}
            aria-label={GIFT_COPY.unwrapScriptureLabel}
          >
            {GIFT_COPY.unwrapScripture}
          </Button>
        </div>
      ) : (
        <>
          <p className="gift-greeting">
            {GREETING_TWINKLES.map((t, i) => (
              <Twinkle
                key={i}
                className="gift-greeting__twinkle"
                style={{ '--x': `${t.x}%`, '--y': `${t.y}%`, '--s': `${t.s}px`, '--delay': `${t.d}s` } as CSSProperties}
              />
            ))}
            {GIFT_COPY.greeting}
          </p>

          <div className="gift-actions">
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
            <Button variant="secondary" icon={<GiftIcon />} onClick={onAnother} aria-label={COPY.anotherLabel}>
              {COPY.another}
            </Button>
          </div>
        </>
      )}

      <SaveSheet open={saveOpen} word={gift} image={image} onClose={closeSaveSheet} />
    </div>
  );
}
