import { useId } from 'react';
import { BOW } from './scenery';

/**
 * A red ribbon bow with gold piping: two loops, two tails and a knot. Sits
 * on the note card and on the wrapped Scripture (and, drawn on canvas, on
 * the saved image). Its shapes are in scenery.ts. Decorative only.
 */
export function Bow({ className }: { className?: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const ribbon = `bow-ribbon-${uid}`;
  const tail = `bow-tail-${uid}`;
  const piping = { stroke: '#F2C766', strokeWidth: 1.1, strokeOpacity: 0.9 };

  return (
    <svg className={`bow ${className ?? ''}`} viewBox="0 0 120 80" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={ribbon} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E43B50" />
          <stop offset="0.55" stopColor="#C8102E" />
          <stop offset="1" stopColor="#A50D26" />
        </linearGradient>
        <linearGradient id={tail} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#C8102E" />
          <stop offset="1" stopColor="#8E0B21" />
        </linearGradient>
      </defs>
      <g className="bow__tail bow__tail--left">
        <path d={BOW.tailLeft} fill={`url(#${tail})`} {...piping} />
      </g>
      <g className="bow__tail bow__tail--right">
        <path d={BOW.tailRight} fill={`url(#${tail})`} {...piping} />
      </g>
      <g className="bow__loop bow__loop--left">
        <path d={BOW.loopLeft} fill={`url(#${ribbon})`} {...piping} />
        <path d={BOW.loopLeftShade} fill="#5E0715" fillOpacity="0.45" />
      </g>
      <g className="bow__loop bow__loop--right">
        <path d={BOW.loopRight} fill={`url(#${ribbon})`} {...piping} />
        <path d={BOW.loopRightShade} fill="#5E0715" fillOpacity="0.45" />
      </g>
      <g className="bow__knot">
        <rect
          x={BOW.knot.x}
          y={BOW.knot.y}
          width={BOW.knot.width}
          height={BOW.knot.height}
          rx={BOW.knot.r}
          fill={`url(#${ribbon})`}
          {...piping}
        />
        <rect x="54" y="29.5" width="8" height="3" rx="1.5" fill="#FFFFFF" fillOpacity="0.3" />
      </g>
    </svg>
  );
}
