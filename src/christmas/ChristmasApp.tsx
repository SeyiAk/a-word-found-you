import { useCallback, useRef, useState, startTransition, ViewTransition } from 'react';
import { BrandLogo } from '../components/BrandLogo';
import { ChristmasBackground } from './ChristmasBackground';
import { GiftLanding } from './GiftLanding';
import { UnwrapScreen } from './UnwrapScreen';
import { GiftScreen } from './GiftScreen';
import { useRandomGift } from './useRandomGift';

type ChristmasState = 'landing' | 'unwrapping' | 'gift';

/**
 * A GIFT FOR YOU: the Christmas edition (VITE_SANTA_EXPERIENCE=true, see
 * src/experience.ts), following Covenant Culture's Christmas 2026 document.
 *
 * Scan → open the gift (landing) → the box unwraps and a note rises out
 * (unwrapping) → read the note, unwrap the Scripture, Christmas greeting
 * (gift) → unwrap another gift, or save this one as an image.
 *
 * Screen changes run inside startTransition so React animates them with
 * the View Transitions API: the box glides from the landing into the
 * unwrap, and the rising note grows into the gift screen's note.
 */
export default function ChristmasApp() {
  const [state, setState] = useState<ChristmasState>('landing');
  const [hasOpened, setHasOpened] = useState(false);
  const { gift, nextGift } = useRandomGift();
  // Guards against double taps starting a second unwrap mid-sequence
  const unwrappingRef = useRef(false);

  const openGift = useCallback(() => {
    if (unwrappingRef.current) return;
    unwrappingRef.current = true;
    startTransition(() => {
      nextGift();
      setState('unwrapping');
    });
  }, [nextGift]);

  const showGift = useCallback(() => {
    unwrappingRef.current = false;
    startTransition(() => {
      setState('gift');
      setHasOpened(true);
    });
  }, []);

  return (
    <div className={`app app--${state}`}>
      <ChristmasBackground />

      <BrandLogo variant={state === 'landing' ? 'hero' : 'compact'} />

      {state === 'landing' && (
        <ViewTransition enter="screen-enter" exit="screen-exit">
          <GiftLanding onOpen={openGift} />
        </ViewTransition>
      )}

      {state === 'unwrapping' && gift && (
        <ViewTransition enter="screen-enter" exit="screen-exit">
          <UnwrapScreen isRepeat={hasOpened} onComplete={showGift} />
        </ViewTransition>
      )}

      {state === 'gift' && gift && (
        <ViewTransition enter="screen-enter" exit="screen-exit">
          <GiftScreen key={gift.id} gift={gift} onAnother={openGift} />
        </ViewTransition>
      )}

      {state !== 'landing' && !gift && (
        <div className="screen fallback" role="main">
          <p className="fallback__emoji">🎁</p>
          <p className="fallback__text">
            Something went wrong unwrapping your gift.<br />
            Refresh the page and try again.
          </p>
        </div>
      )}
    </div>
  );
}
