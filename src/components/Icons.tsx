import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

export const Logo = (p: P) => (
  <svg viewBox="0 0 48 48" fill="none" {...p}>
    <defs>
      <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#f2c75c" />
        <stop offset="55%" stopColor="#dd9a1c" />
        <stop offset="100%" stopColor="#3ddbb8" />
      </linearGradient>
    </defs>
    <path
      d="M24 2 30.5 17.5 46 24 30.5 30.5 24 46 17.5 30.5 2 24 17.5 17.5Z"
      stroke="url(#lg)"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="24" cy="24" r="6" fill="url(#lg)" opacity="0.9" />
  </svg>
);

export const Brush = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 20s1.5-4.5 4-5 3.5 1 3 2.5S7.5 21 4 20Z" />
    <path d="M11 17 20.2 5.6a2 2 0 0 0-2.9-2.7L6.6 13.3" />
    <path d="M13.6 8.3 16 10.6" />
  </svg>
);

export const Code = (p: P) => (
  <svg {...base} {...p}>
    <path d="M8.5 8 4 12l4.5 4" />
    <path d="M15.5 8 20 12l-4.5 4" />
    <path d="M13.6 5.5 10.4 18.5" />
  </svg>
);

export const Sparkle = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 3.5 13.7 9 19 10.7 13.7 12.4 12 18l-1.7-5.6L5 10.7 10.3 9Z" />
    <path d="M18.5 15.5l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7Z" />
  </svg>
);

export const Rocket = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5 15c-1 2-1 4.5-1 4.5s2.5 0 4.5-1" />
    <path d="M9.5 16.5 7.5 14.5a10 10 0 0 1 5-9C16 3.5 19 3.5 19.5 3.5s0 3.5-1.5 6.5a10 10 0 0 1-8.5 6.5Z" />
    <circle cx="14.5" cy="9.5" r="1.6" />
  </svg>
);

export const Chart = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 19V5" />
    <path d="M4 19h16" />
    <path d="M8 15v-3" />
    <path d="M12.5 15V8.5" />
    <path d="M17 15v-5" />
  </svg>
);

export const Shield = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 3.5 19 6v5.5c0 4.2-2.9 7.4-7 9-4.1-1.6-7-4.8-7-9V6Z" />
    <path d="m9.3 12 2 2 3.4-3.6" />
  </svg>
);

export const Globe = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M3.5 12h17" />
    <path d="M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5S14.4 18.1 12 20.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5Z" />
  </svg>
);

export const Layers = (p: P) => (
  <svg {...base} {...p}>
    <path d="m12 3.5 8 4.2-8 4.3-8-4.3Z" />
    <path d="m4 12.5 8 4.3 8-4.3" />
    <path d="m4 16.8 8 4.2 8-4.2" />
  </svg>
);

export const ArrowLeft = (p: P) => (
  <svg {...base} {...p}>
    <path d="M19 12H5" />
    <path d="m11 6-6 6 6 6" />
  </svg>
);

export const ArrowUp = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 19V5" />
    <path d="m6 11 6-6 6 6" />
  </svg>
);

export const Plus = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const Menu = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 7h16M4 12h16M4 17h10" />
  </svg>
);

export const Close = (p: P) => (
  <svg {...base} {...p}>
    <path d="m6 6 12 12M18 6 6 18" />
  </svg>
);

export const Sun = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

export const Moon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
  </svg>
);

export const Check = (p: P) => (
  <svg {...base} {...p}>
    <path d="m5 12.5 4.5 4.5L19 7" />
  </svg>
);

export const Star = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L12 17l-5.3 2.8 1.1-5.9L3.5 9.8l5.9-.8z" />
  </svg>
);

export const Quote = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M9.4 5.5C6.3 6.9 4.5 9.6 4.5 13.1c0 3.1 1.8 5.4 4.4 5.4 2.2 0 3.8-1.6 3.8-3.7 0-2-1.4-3.5-3.3-3.5-.4 0-.8.1-1 .2.3-1.6 1.5-3 3.3-3.9Zm9 0c-3.1 1.4-4.9 4.1-4.9 7.6 0 3.1 1.8 5.4 4.4 5.4 2.2 0 3.8-1.6 3.8-3.7 0-2-1.4-3.5-3.3-3.5-.4 0-.8.1-1 .2.3-1.6 1.5-3 3.3-3.9Z" />
  </svg>
);

export const Mail = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
    <path d="m4 7.5 8 5.5 8-5.5" />
  </svg>
);

export const Phone = (p: P) => (
  <svg {...base} {...p}>
    <path d="M6.5 3.5h3l1.5 4-2 1.5a10.5 10.5 0 0 0 6 6L16.5 13l4 1.5v3a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />
  </svg>
);

export const Pin = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 21s6.5-5.6 6.5-10.4A6.5 6.5 0 0 0 5.5 10.6C5.5 15.4 12 21 12 21Z" />
    <circle cx="12" cy="10.4" r="2.4" />
  </svg>
);

export const Clock = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </svg>
);

export const Send = (p: P) => (
  <svg {...base} {...p}>
    <path d="M20.5 3.5 3.5 10.2l6.6 2.4 2.4 6.6Z" />
    <path d="m10.1 12.6 4.6-4.6" />
  </svg>
);
