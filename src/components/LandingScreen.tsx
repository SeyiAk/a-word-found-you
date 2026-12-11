import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react';
import { Button } from './Button';
import { experience } from '../experience';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

interface LandingScreenProps {
  onFindWord: () => void;
}

/** How long the CTA spark burst plays before the screen changes. */
const BURST_MS = 320;

/** Spark fan above the button: one per palette colour. */
const SPARK_ANGLES = [-62, -31, 0, 31, 62];

/**
 * STATE 1 — Landing / Intro screen.
 *
 * Minimal, dramatic entry point shown when a user scans the QR code.
 * The logo sits above (rendered by App); the copy arrives in sequence.
 * Single CTA: "Find My Word"
 */
export function LandingScreen({ onFindWord }: LandingScreenProps) {
  const COPY = experience.copy.landing;
  // The headline drops in letter by letter; its full stop pops in last
  const HEADLINE = [...COPY.headline.replace(/\.$/, '')];
  const reducedMotion = usePrefersReducedMotion();
  const [bursting, setBursting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const handleClick = () => {
    if (bursting) return;
    if (reducedMotion) {
      onFindWord();
      return;
    }
    setBursting(true);
    navigator.vibrate?.(8);
    timerRef.current = setTimeout(onFindWord, BURST_MS);
  };

  return (
    <div className="screen landing" role="main">
      <p className="landing__eyebrow">{experience.copy.eyebrow}</p>

      <h1 className="landing__headline">
        <span className="sr-only">{COPY.headlineLabel}</span>
        {HEADLINE.map((letter, i) => (
          <span
            key={i}
            className="landing__letter"
            style={{ '--i': i } as CSSProperties}
            aria-hidden="true"
          >
            {letter}
          </span>
        ))}
        <span
          className="landing__letter landing__letter--dot"
          style={{ '--i': HEADLINE.length } as CSSProperties}
          aria-hidden="true"
        >
          .
        </span>
      </h1>

      <p className="landing__subheadline">
        {COPY.subheadline.map((word, i) => (
          <Fragment key={i}>
            {i > 0 && ' '}
            <span className="landing__word" style={{ '--i': i } as CSSProperties}>
              {word}
            </span>
          </Fragment>
        ))}
      </p>

      <div className={`cta${bursting ? ' cta--burst' : ''}`}>
        <span className="cta__glow" aria-hidden="true" />
        <Button
          variant="primary"
          className="btn--shimmer"
          onClick={handleClick}
          aria-label={COPY.buttonLabel}
        >
          {COPY.button}
        </Button>
        <span className="cta__sparks" aria-hidden="true">
          {SPARK_ANGLES.map((angle, i) => (
            <span
              key={angle}
              className="cta__spark"
              style={{
                '--a': `${angle}deg`,
                '--c': experience.palette[i],
                '--d': `${78 + (i % 2) * 18}px`,
              } as CSSProperties}
            />
          ))}
        </span>
      </div>

      <p className="landing__fine-print">
        {COPY.finePrint}
      </p>
    </div>
  );
}
