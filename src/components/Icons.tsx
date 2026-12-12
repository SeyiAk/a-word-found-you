/**
 * Small inline icons (24×24, currentColor) used inside buttons.
 * Decorative — the surrounding button carries the label.
 */

const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2.2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
} as const;

export function HeartIcon() {
  return (
    <svg {...base} fill="currentColor" stroke="none">
      <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.2 3 4.5 6.6 4.5c2.1 0 3.6 1.2 5.4 3.3 1.8-2.1 3.3-3.3 5.4-3.3 3.6 0 5.7 3.7 4.2 7.2C19.5 16.4 12 21 12 21z" />
    </svg>
  );
}

export function RefreshIcon() {
  return (
    <svg {...base} className="icon-refresh">
      <path d="M20 11a8 8 0 1 0-2.3 5.7" />
      <path d="M20 4v7h-7" />
    </svg>
  );
}

/** Wrapped gift with a bow (Christmas edition). */
export function GiftIcon() {
  return (
    <svg {...base}>
      <rect x="3.5" y="8" width="17" height="4.2" rx="1" />
      <path d="M5.2 12.2V20a1 1 0 0 0 1 1h11.6a1 1 0 0 0 1-1v-7.8" />
      <path d="M12 8v13" />
      <path d="M12 8C10.6 5 7.2 4 7.2 6.1 7.2 7.5 9.4 8 12 8" />
      <path d="M12 8c1.4-3 4.8-4 4.8-1.9 0 1.4-2.2 1.9-4.8 1.9" />
    </svg>
  );
}

export function DownloadIcon() {
  return (
    <svg {...base}>
      <path d="M12 4v11" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 20h14" />
    </svg>
  );
}

export function ShareIcon() {
  return (
    <svg {...base}>
      <path d="M12 15V4" />
      <path d="m8 8 4-4 4 4" />
      <path d="M6 12H5a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-6a1 1 0 0 0-1-1h-1" />
    </svg>
  );
}

export function CloseIcon() {
  return (
    <svg {...base}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}
