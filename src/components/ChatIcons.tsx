import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

export const SettingsIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 3v2.2" />
    <path d="M12 18.8V21" />
    <path d="m4.9 4.9 1.6 1.6" />
    <path d="m17.5 17.5 1.6 1.6" />
    <path d="M3 12h2.2" />
    <path d="M18.8 12H21" />
    <path d="m4.9 19.1 1.6-1.6" />
    <path d="m17.5 6.5 1.6-1.6" />
    <circle cx="12" cy="12" r="3.5" />
  </svg>
);

export const ChatIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M5.5 18.5 3.5 20V6.8A2.8 2.8 0 0 1 6.3 4h11.4a2.8 2.8 0 0 1 2.8 2.8v7.4a2.8 2.8 0 0 1-2.8 2.8H8.8z" />
    <path d="M8 9.5h8M8 13h5" />
  </svg>
);

export const SparklesIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 3.5 13.8 8.8 19 10.6 13.8 12.4 12 17.7 10.2 12.4 5 10.6 10.2 8.8Z" />
    <path d="m18.2 15.4.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6Z" />
  </svg>
);

export const CopyIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="9" y="9" width="10" height="10" rx="2" />
    <path d="M6 15H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v1" />
  </svg>
);

export const TrashIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M4 7h16" />
    <path d="M9.5 3h5" />
    <path d="M7 7l1 12a2 2 0 0 0 2 1.8h4a2 2 0 0 0 2-1.8L17 7" />
    <path d="M10 11v5M14 11v5" />
  </svg>
);

export const HistoryIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M3.8 12A8.2 8.2 0 1 0 6 6.4" />
    <path d="M3 4.8v4.4h4.4" />
    <path d="M12 8v4l2.6 1.7" />
  </svg>
);

export const BotIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="5" y="7" width="14" height="11" rx="3" />
    <path d="M12 3v4M8.5 12h.01M15.5 12h.01M9 15.5c1 .8 2 .9 3 .9s2-.1 3-.9" />
  </svg>
);

export const PersonIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="12" cy="8" r="3.2" />
    <path d="M5.2 18.5a7.1 7.1 0 0 1 13.6 0" />
  </svg>
);

export const SearchIcon = (p: P) => (
  <svg {...base} {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </svg>
);

export const PlusIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const DownloadIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M12 4v10" />
    <path d="m7.5 10.5 4.5 4.5 4.5-4.5" />
    <path d="M5 20h14" />
  </svg>
);

export const RefreshIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M20 12a8 8 0 0 0-13.7-5.7L4 8.5" />
    <path d="M4 4v4.5h4.5" />
    <path d="M4 12a8 8 0 0 0 13.7 5.7L20 15.5" />
    <path d="M15.5 15.5H20V20" />
  </svg>
);

export const SidebarIcon = (p: P) => (
  <svg {...base} {...p}>
    <rect x="3.5" y="4" width="17" height="16" rx="2.5" />
    <path d="M9 4v16" />
  </svg>
);

export const EyeIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="M2.5 12s3.5-5.5 9.5-5.5S21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="2.5" />
  </svg>
);

export const EyeOffIcon = (p: P) => (
  <svg {...base} {...p}>
    <path d="m3 3 18 18" />
    <path d="M10.7 6.7A10.6 10.6 0 0 1 12 6.5c6 0 9.5 5.5 9.5 5.5a19.8 19.8 0 0 1-3.3 3.9" />
    <path d="M6.2 8.2A19.8 19.8 0 0 0 2.5 12s3.5 5.5 9.5 5.5c1 0 2-.1 2.9-.4" />
    <path d="M10.6 10.6A2.5 2.5 0 0 0 12 14.5a2.5 2.5 0 0 0 1.8-.8" />
  </svg>
);
