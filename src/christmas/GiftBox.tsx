import { useId, type CSSProperties, type ReactNode } from 'react';
import { GIFT_STAGES } from './unwrapPlan';

interface GiftBoxProps {
  /**
   * How far the unwrap has got, as an index into GIFT_STAGES:
   * 0 wrapped · 1 untie · 2 lift · 3 open · 4 rise. Stages accumulate, so
   * each one's animation keeps its end state while the next plays.
   */
  stage?: number;
  /** Gentle bob and wobble while waiting to be opened (landing) */
  idle?: boolean;
  /** A quick excited jiggle (tapped) */
  jiggle?: boolean;
  /** Rendered inside the box, between its back and front: the card that rises out */
  children?: ReactNode;
  onClick?: () => void;
  style?: CSSProperties;
}

/**
 * The wrapped gift: red paper with gold dots, a green ribbon with gold
 * piping, and a bow. Drawn as stacked SVG layers on one 200×200 grid so
 * the bow, ribbon bands and lid can each animate on their own, and so a
 * card can rise from inside the box (between the back and front layers).
 *
 * All motion lives in christmas.css, keyed on the gift--<stage> classes.
 * Purely decorative: the screens carry the accessible controls and text.
 */
export function GiftBox({ stage = 0, idle, jiggle, children, onClick, style }: GiftBoxProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const id = (name: string) => `${name}-${uid}`;
  const url = (name: string) => `url(#${id(name)})`;

  const classes = ['gift'];
  if (idle) classes.push('gift--idle');
  if (jiggle) classes.push('gift--jiggle');
  for (let i = 1; i <= stage && i < GIFT_STAGES.length; i++) classes.push(`gift--${GIFT_STAGES[i]}`);

  const piping = { stroke: '#F2C766', strokeWidth: 1.1, strokeOpacity: 0.85 };

  return (
    <div className={classes.join(' ')} style={style} onClick={onClick} aria-hidden="true">
      <div className="gift__body">
        {/* Back: floor shadow and the inside of the box, seen once the lid is off */}
        <svg className="gift__layer" viewBox="0 0 200 200" overflow="visible">
          <defs>
            <radialGradient id={id('shadow')}>
              <stop offset="0" stopColor="#5A0F1C" stopOpacity="0.28" />
              <stop offset="1" stopColor="#5A0F1C" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={id('inside')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#6E0918" />
              <stop offset="1" stopColor="#3E0510" />
            </linearGradient>
            <radialGradient id={id('light')}>
              <stop offset="0" stopColor="#FFF8E1" />
              <stop offset="0.45" stopColor="#F6D27A" />
              <stop offset="1" stopColor="#E0A92E" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="100" cy="188" rx="80" ry="10" fill={url('shadow')} />
          <path d="M36 96 L42 85 H158 L164 96 Z" fill={url('inside')} />
          <ellipse className="gift__light" cx="100" cy="90" rx="62" ry="14" fill={url('light')} />
        </svg>

        <div className="gift__slot">{children}</div>

        {/* Front: the box body, its ribbon bands, and the seam of light under the lid */}
        <svg className="gift__layer" viewBox="0 0 200 200" overflow="visible">
          <defs>
            <linearGradient id={id('paper')} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#DC2B40" />
              <stop offset="0.55" stopColor="#C8102E" />
              <stop offset="1" stopColor="#A50D26" />
            </linearGradient>
            <pattern id={id('dots')} width="16" height="16" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="4" r="1.5" fill="#F2C766" fillOpacity="0.55" />
              <circle cx="12" cy="12" r="1.2" fill="#F2C766" fillOpacity="0.35" />
            </pattern>
            <linearGradient id={id('ribbon')} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#1C8048" />
              <stop offset="0.5" stopColor="#13683B" />
              <stop offset="1" stopColor="#0C4A2A" />
            </linearGradient>
            <linearGradient id={id('band')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1C8048" />
              <stop offset="1" stopColor="#0E5430" />
            </linearGradient>
            <filter id={id('blur')} x="-20%" y="-200%" width="140%" height="500%">
              <feGaussianBlur stdDeviation="2.6" />
            </filter>
          </defs>
          <rect x="34" y="94" width="132" height="90" rx="5" fill={url('paper')} />
          <rect x="34" y="94" width="132" height="90" rx="5" fill={url('dots')} />
          <rect x="34" y="94" width="132" height="11" fill="#4A0612" fillOpacity="0.2" />
          <rect x="34" y="176" width="132" height="8" rx="4" fill="#4A0612" fillOpacity="0.14" />

          <g className="gift__band gift__band--left">
            <rect x="34" y="128" width="66" height="20" fill={url('band')} />
            <path d="M34 129.2H100M34 146.8H100" {...piping} />
          </g>
          <g className="gift__band gift__band--right">
            <rect x="100" y="128" width="66" height="20" fill={url('band')} />
            <path d="M100 129.2H166M100 146.8H166" {...piping} />
          </g>
          <g className="gift__band gift__band--down">
            <rect x="89" y="94" width="22" height="90" fill={url('ribbon')} />
            <path d="M90.2 94V184M109.8 94V184" {...piping} />
          </g>

          <rect
            className="gift__seam"
            x="38"
            y="92"
            width="124"
            height="6"
            rx="3"
            fill="#FFE9A8"
            filter={url('blur')}
          />
        </svg>

        {/* Lid, with its own band */}
        <svg className="gift__layer gift__lid" viewBox="0 0 200 200" overflow="visible">
          <defs>
            <linearGradient id={id('lid')} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#E43B50" />
              <stop offset="0.55" stopColor="#CD1431" />
              <stop offset="1" stopColor="#AE0F28" />
            </linearGradient>
          </defs>
          <rect x="26" y="68" width="148" height="30" rx="5" fill={url('lid')} />
          <rect x="26" y="68" width="148" height="30" rx="5" fill={url('dots')} />
          <rect x="31" y="70.5" width="138" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.24" />
          <rect x="26" y="91" width="148" height="7" rx="3.5" fill="#4A0612" fillOpacity="0.16" />
          <g className="gift__band gift__band--lid">
            <rect x="88" y="68" width="24" height="30" fill={url('ribbon')} />
            <path d="M89.2 68V98M110.8 68V98" {...piping} />
          </g>
        </svg>

        {/* Bow: two loops, two tails and a knot */}
        <svg className="gift__layer gift__bow" viewBox="0 0 200 200" overflow="visible">
          <g className="gift__tail gift__tail--left">
            <path d="M96 69 L75 100 L82.5 98.5 L85.5 105.5 L102.5 72 Z" fill={url('band')} {...piping} />
          </g>
          <g className="gift__tail gift__tail--right">
            <path d="M104 69 L125 100 L117.5 98.5 L114.5 105.5 L97.5 72 Z" fill={url('band')} {...piping} />
          </g>
          <g className="gift__loop gift__loop--left">
            <path d="M100 66 C88 45 59 34 54 51 C50 65 74 73 100 66 Z" fill={url('ribbon')} {...piping} />
            <path d="M100 66 C90 54 70 47 65 54 C62 60 79 66 100 66 Z" fill="#0A3F23" fillOpacity="0.55" />
          </g>
          <g className="gift__loop gift__loop--right">
            <path d="M100 66 C112 45 141 34 146 51 C150 65 126 73 100 66 Z" fill={url('ribbon')} {...piping} />
            <path d="M100 66 C110 54 130 47 135 54 C138 60 121 66 100 66 Z" fill="#0A3F23" fillOpacity="0.55" />
          </g>
          <g className="gift__knot">
            <rect x="90.5" y="57" width="19" height="17" rx="6.5" fill={url('ribbon')} {...piping} />
            <rect x="94" y="59.5" width="8" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.25" />
          </g>
        </svg>
      </div>
    </div>
  );
}
