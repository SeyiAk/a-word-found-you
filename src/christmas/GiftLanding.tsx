import { Fragment, ViewTransition, useEffect, useRef, useState, type CSSProperties } from 'react';
import { Button } from '../components/Button';
import { experience } from '../experience';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { GiftBox } from './GiftBox';
import { Twinkle } from './Twinkle';

interface GiftLandingProps {
  /** Starts the unwrap */
  onOpen: () => void;
}

/** How long the tap burst plays before the screen changes (as on the standard landing). */
const BURST_MS = 320;

/** Spark fan above the button: one per palette colour. */
const SPARK_ANGLES = [-62, -31, 0, 31, 62];
/** Gold sparkles twinkling round the box: position (% of the hero), size (px), delay (s). */
const TWINKLES = [
  { x: 6, y: 22, s: 14, d: 0 },
  { x: 92, y: 14, s: 18, d: 0.9 },
  { x: 97, y: 62, s: 11, d: 1.7 },
  { x: 2, y: 70, s: 12, d: 2.4 },
  { x: 74, y: -6, s: 10, d: 1.3 },
  { x: 24, y: -2, s: 9, d: 2.0 },
];
/** Gold sparks thrown off the box when it is tapped. */
const BOX_SPARKS = [-160, -125, -95, -65, -30, -5];

/**
 * STATE 1 (Christmas edition): "A Gift for You", a wrapped gift waiting to
 * be opened.
 *
 * The logo sits above (rendered by ChristmasApp). Tapping the box or the button
 * starts the unwrap; the box shares a view transition name with the
 * unwrap screen's box, so it glides into place.
 */
export function GiftLanding({ onOpen }: GiftLandingProps) {
  const COPY = experience.copy.landing;
  const reducedMotion = usePrefersReducedMotion();
  const [bursting, setBursting] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
  }, []);

  const handleClick = () => {
    if (bursting) return;
    if (reducedMotion) {
      onOpen();
      return;
    }
    setBursting(true);
    navigator.vibrate?.(8);
    timerRef.current = setTimeout(onOpen, BURST_MS);
  };

  const headline = COPY.headline.split(' ');

  return (
    <div className={`screen landing gift-landing${bursting ? ' gift-landing--burst' : ''}`} role="main">
      <div className="gift-landing__hero">
        <span className="gift-landing__halo" aria-hidden="true" />
        {TWINKLES.map((t, i) => (
          <Twinkle
            key={i}
            className="gift-landing__twinkle"
            style={{ '--x': `${t.x}%`, '--y': `${t.y}%`, '--s': `${t.s}px`, '--delay': `${t.d}s` } as CSSProperties}
          />
        ))}

        <ViewTransition name="gift-box" share="box-morph">
          <GiftBox idle jiggle={bursting} onClick={handleClick} />
        </ViewTransition>

        <span className="gift-landing__sparks" aria-hidden="true">
          {BOX_SPARKS.map((angle, i) => (
            <span
              key={angle}
              className="gift-landing__spark"
              style={{ '--a': `${angle}deg`, '--c': experience.palette[i % experience.palette.length] } as CSSProperties}
            />
          ))}
        </span>
      </div>

      <p className="landing__eyebrow">{experience.copy.eyebrow}</p>

      <h1 className="gift-landing__headline">
        <span className="sr-only">{COPY.headlineLabel}</span>
        {headline.map((word, i) => (
          <Fragment key={i}>
            {i > 0 && ' '}
            <span
              className={`gift-landing__word${i === headline.length - 1 ? ' gift-landing__word--accent' : ''}`}
              style={{ '--i': i } as CSSProperties}
              aria-hidden="true"
            >
              {word}
            </span>
          </Fragment>
        ))}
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
        <Button variant="primary" className="btn--shimmer" onClick={handleClick} aria-label={COPY.buttonLabel}>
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

      <p className="landing__fine-print">{COPY.finePrint}</p>
    </div>
  );
}
