import type { CSSProperties } from 'react';

interface TwinkleProps {
  className: string;
  style: CSSProperties;
}

/**
 * A four-point gold star. Drawn as SVG rather than a clip-path so it stays
 * clean while the page is captured for a view transition.
 */
export function Twinkle({ className, style }: TwinkleProps) {
  return (
    <svg className={`twinkle ${className}`} style={style} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M10 0 12.2 7.8 20 10 12.2 12.2 10 20 7.8 12.2 0 10 7.8 7.8Z" />
    </svg>
  );
}
