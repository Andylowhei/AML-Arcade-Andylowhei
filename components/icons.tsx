import type { ReactNode } from "react";

const P: Record<string, ReactNode> = {
  trophy: (
    <>
      <path d="M8 4h8v5a4 4 0 0 1-8 0V4Z" />
      <path d="M8 5H5v1.5A3.5 3.5 0 0 0 8.5 10M16 5h3v1.5A3.5 3.5 0 0 1 15.5 10" />
      <path d="M12 13v4M8 20h8M10 17h4v3h-4z" />
    </>
  ),
  controller: (
    <>
      <path d="M7 7h10a4 4 0 0 1 4 4.5l-.6 4A2.5 2.5 0 0 1 16 17l-1.5-2h-5L8 17a2.5 2.5 0 0 1-4.4-1.5l-.6-4A4 4 0 0 1 7 7Z" />
      <path d="M8 10.5v2M7 11.5h2M15 10.8h.01M17 12.5h.01" />
    </>
  ),
  book: (
    <>
      <path d="M4 5a2 2 0 0 1 2-2h13v16H6.5A2.5 2.5 0 0 0 4 21.5V5Z" />
      <path d="M4 19a2.5 2.5 0 0 1 2.5-2.5H19M8 7h7" />
    </>
  ),
  radar: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4.5" />
      <path d="M12 12 18.5 5.5" />
      <circle cx="14.5" cy="9.5" r="0.6" fill="currentColor" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18" />
    </>
  ),
  star: <path d="m12 3 2.7 5.7 6.3.8-4.6 4.3 1.2 6.2L12 17l-5.6 3 1.2-6.2L3 9.5l6.3-.8L12 3Z" />,
  lock: (
    <>
      <rect x="5" y="11" width="14" height="9" rx="1.5" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3M12 14.5v2" />
    </>
  ),
  check: <path d="m4.5 12.5 5 5 10-11" />,
  x: <path d="M6 6l12 12M18 6 6 18" />,
  arrowR: <path d="M4 12h15m-6-6 6 6-6 6" />,
  arrowL: <path d="M20 12H5m6-6-6 6 6 6" />,
  coin: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5v9M9.5 9.5c0-1 1-1.7 2.5-1.7s2.5.7 2.5 1.6c0 2.6-5 1.6-5 4.2 0 1 1.1 1.7 2.5 1.7s2.5-.7 2.5-1.7" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20c1.2-3.5 4-5 7.5-5s6.3 1.5 7.5 5" />
    </>
  ),
  comment: <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5v9a1.5 1.5 0 0 1-1.5 1.5H10l-4.5 4v-4h-.5A1.5 1.5 0 0 1 4 14.5v-9Z" />,
  share: (
    <>
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="17.5" cy="5.5" r="2.5" />
      <circle cx="17.5" cy="18.5" r="2.5" />
      <path d="m8.3 10.8 6.9-4M8.3 13.2l6.9 4" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="1.5" />
      <path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5" />
    </>
  ),
  shield: <path d="M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6l-7-3Zm-3 9 2.2 2.2L15.5 10" />,
  scale: (
    <>
      <path d="M12 4v16M7 20h10M12 6l-6 2 6-2 6 2" />
      <path d="M6 8 3.5 13a3 3 0 0 0 5 0L6 8ZM18 8l-2.5 5a3 3 0 0 0 5 0L18 8Z" />
    </>
  ),
  flag: <path d="M5 21V4m0 0c2-1.3 4-1.3 6 0s4 1.3 6 0v9c-2 1.3-4 1.3-6 0s-4-1.3-6 0" />,
  target: (
    <>
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="5" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </>
  ),
  brain: (
    <>
      <path d="M9.5 4A2.5 2.5 0 0 0 7 6.5c-1.7.4-3 1.9-3 3.7 0 1 .4 1.9 1 2.6-.6.7-1 1.6-1 2.6A3.6 3.6 0 0 0 7.6 19c.4 1.2 1.4 2 2.9 2 1.3 0 2.4-.7 2.9-1.7" />
      <path d="M14.5 4A2.5 2.5 0 0 1 17 6.5c1.7.4 3 1.9 3 3.7 0 1-.4 1.9-1 2.6.6.7 1 1.6 1 2.6a3.6 3.6 0 0 1-3.6 3.6c-.4 1.2-1.4 2-2.9 2-1.3 0-2.4-.7-2.9-1.7M12 5v14" />
    </>
  ),
  wallet: (
    <>
      <path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h11A2.5 2.5 0 0 1 20 7.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5v-9Z" />
      <path d="M15 12h5v3.5h-5a1.75 1.75 0 1 1 0-3.5ZM4 8h13" />
    </>
  ),
  bolt: <path d="M13 3 5 13.5h5.5L11 21l8-10.5h-5.5L13 3Z" />,
  crown: <path d="m4 8 4 3.5L12 5l4 6.5L20 8l-1.5 10h-13L4 8Zm3 13h10" />,
  medal: (
    <>
      <circle cx="12" cy="14.5" r="5.5" />
      <path d="m8.5 10.5-3-7.5h4L12 8.5 14.5 3h4l-3 7.5M12 12.2l1 1.9 2.1.3-1.5 1.5.3 2.1-1.9-1-1.9 1 .3-2.1-1.5-1.5 2.1-.3 1-1.9Z" />
    </>
  ),
  search: (
    <>
      <circle cx="10.5" cy="10.5" r="6.5" />
      <path d="m15.5 15.5 5 5" />
    </>
  ),
  refresh: <path d="M4.5 12a7.5 7.5 0 0 1 13-5.2L20 9m0-5v5h-5M19.5 12a7.5 7.5 0 0 1-13 5.2L4 15m0 5v-5h5" />,
  play: <path d="M7 4.5v15l12-7.5L7 4.5Z" />,
  chart: <path d="M4 20V4m0 16h16M8 16v-5m4 5V8m4 8v-3" />,
  alert: <path d="M12 3.5 2.5 20h19L12 3.5Zm0 6.5v4.5m0 3v.5" />,
  edit: <path d="m4 20 .8-3.2L16.5 5.1a2 2 0 0 1 2.8 0l-.4-.4a2 2 0 0 1 0 2.8L7.2 19.2 4 20ZM14.5 7l2.5 2.5" />,
  menu: <path d="M4 6.5h16M4 12h16M4 17.5h16" />,
  fire: <path d="M12 3s1 2.5 1 4.5c2-1 3.5.5 3.5 3 1.5-.5 2-2 2-2s.5 6-2.5 9a7 7 0 0 1-8 0c-3-3-2.5-9-2.5-9s.5 1.5 2 2c0-2.5 1.5-4 1.5-4s0 2 1.5 3C12 8 12 3 12 3Z" />,
  puzzle: <path d="M10 3.5A1.8 1.8 0 0 1 13.5 4V6H18v4.5h2a1.8 1.8 0 0 1 0 3.5h-2V18.5h-4.5v2a1.8 1.8 0 0 1-3.5 0v-2H5.5V14H4a1.8 1.8 0 0 1 0-3.5h1.5V6H10V3.5Z" />,
  eye: (
    <>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  layers: <path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9.5 9 5 9-5m-18 4 9 5 9-5" />,
  send: <path d="M21 3 3 10.5l7 2.5m11-10-6.5 18-4.5-8m11-10L10 13" />,
  trash: (
    <>
      <path d="M5 7h14M9 7V4h6v3M7 7l1 14h8l1-14" />
      <path d="M10 11v6M14 11v6" />
    </>
  ),
  grid: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1" />
      <rect x="13" y="4" width="7" height="7" rx="1" />
      <rect x="4" y="13" width="7" height="7" rx="1" />
      <rect x="13" y="13" width="7" height="7" rx="1" />
    </>
  ),
  ban: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M5.5 5.5l13 13" />
    </>
  ),
  file: (
    <>
      <path d="M6 3h8l4 4v14H6V3Z" />
      <path d="M14 3v4h4M9 12h6M9 15.5h6" />
    </>
  ),
  map: <path d="m9 4-5 2v14l5-2 6 2 5-2V4l-5 2-6-2Zm0 0v14m6-12v14" />,
  spark: <path d="M12 3c.7 4.5 2.5 6.3 7 7-4.5.7-6.3 2.5-7 7-.7-4.5-2.5-6.3-7-7 4.5-.7 6.3-2.5 7-7ZM19 15.5c.3 2 1 2.8 3 3-2 .3-2.7 1-3 3-.3-2-1-2.7-3-3 2-.2 2.7-1 3-3Z" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  home: <path d="m4 11 8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1v-9Z" />,
};

export function I({ n, size = 18, className, sw = 1.7 }: { n: string; size?: number; className?: string; sw?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={sw}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden
    >
      {P[n] ?? P.spark}
    </svg>
  );
}

export const PS = { cross: "✕", circle: "◯", tri: "△", square: "▢" };
