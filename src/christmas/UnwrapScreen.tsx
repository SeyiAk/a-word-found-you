import { ViewTransition, useEffectEvent, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { experience } from '../experience';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { GiftBox } from './GiftBox';
import { UNWRAP_COPY, UNWRAP_TIMINGS, buildConfetti, buildSparks, type UnwrapMode } from './unwrapPlan';

interface UnwrapScreenProps {
  /** True after the first gift: a fresh box drops in and the unwrap is quicker */
  isRepeat: boolean;
  /** Called when the note has risen and the gift screen should take over */
  onComplete: () => void;
}

/**
 * STATE 2 (Christmas edition): unwrapping the gift.
 *
 * The box arrives (gliding in from the landing, or dropping in fresh for
 * "another"), the ribbon comes off, the lid pops and tumbles away, light
 * and confetti burst out, and a folded note rises out of the box. The note
 * shares a view transition name with the gift screen's note card, so it
 * grows into place. Owns its own timeline and calls onComplete at the end.
 */
export function UnwrapScreen({ isRepeat, onComplete }: UnwrapScreenProps) {
  const reducedMotion = usePrefersReducedMotion();
  const [mode] = useState<UnwrapMode>(() => (reducedMotion ? 'reduced' : isRepeat ? 'repeat' : 'first'));
  const [confetti] = useState(() => (mode === 'reduced' ? [] : buildConfetti()));
  const [sparks] = useState(() => (mode === 'reduced' ? [] : buildSparks()));
  const [stage, setStage] = useState(0);
  const complete = useEffectEvent(onComplete);
  const startedAt = useRef<number | null>(null);
  const timing = UNWRAP_TIMINGS[mode];

  // Layout effect so the clock starts at commit (React holds passive effects
  // until the incoming view transition has finished). Times are measured from
  // the first run, so a StrictMode re-run resumes rather than restarts.
  useLayoutEffect(() => {
    startedAt.current ??= performance.now();
    const elapsed0 = performance.now() - startedAt.current;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, fn: () => void) =>
      timers.push(setTimeout(fn, Math.max(0, ms - elapsed0)));

    at(timing.untie, () => setStage(1));
    at(timing.lift, () => setStage(2));
    at(timing.open, () => {
      setStage(3);
      navigator.vibrate?.(12);
    });
    at(timing.rise, () => setStage(4));
    at(timing.done, () => complete());

    return () => timers.forEach(clearTimeout);
  }, [timing]);

  const open = stage >= 3;
  const status = open ? UNWRAP_COPY.open : stage >= 2 ? UNWRAP_COPY.lift : UNWRAP_COPY.untie;

  return (
    <div
      className={`screen unwrap unwrap--${mode}${open ? ' unwrap--open' : ''}`}
      role="main"
      style={{ '--speed': timing.speed } as CSSProperties}
    >
      <p className="sr-only" role="status">{UNWRAP_COPY.status}</p>

      <p className="unwrap__eyebrow" aria-hidden="true">{experience.copy.eyebrow}</p>

      <div className="unwrap__stage" aria-hidden="true">
        <span className="unwrap__glow" />
        <span className="unwrap__rays" />

        <ViewTransition name="gift-box" share="box-morph">
          <GiftBox stage={stage}>
            {stage >= 4 && (
              <ViewTransition name="gift-card" share="card-rise">
                {/* A folded note with handwriting on it: it grows into the gift screen's note */}
                <div className="gift-card">
                  <span className="gift-card__label">{experience.copy.word.label}</span>
                  <span className="gift-card__lines">
                    <span />
                    <span />
                    <span />
                    <span />
                  </span>
                </div>
              </ViewTransition>
            )}
          </GiftBox>
        </ViewTransition>

        {open && (
          <span className="unwrap__burst">
            {confetti.map((piece, i) => (
              <span key={i} className={`confetti confetti--${piece.shape}`} style={piece.style} />
            ))}
            {sparks.map((style, i) => (
              <span key={`s${i}`} className="unwrap__spark" style={style} />
            ))}
          </span>
        )}
      </div>

      <div className="unwrap__status-wrap" aria-hidden="true">
        <p key={status} className={`unwrap__status${open ? ' unwrap__status--found' : ''}`}>
          {status}
        </p>
      </div>
    </div>
  );
}
