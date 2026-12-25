import type { ReactNode } from "react";

/** Small decorative line icons. They are hidden from screen readers. */
function Icon({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`size-5 shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

// Arrows nudge in their direction when the surrounding "group" link is hovered.
export const ArrowLeftIcon = () => (
  <Icon className="transition-transform motion-safe:group-hover:-translate-x-1">
    <path d="M19 12H5m6-6-6 6 6 6" />
  </Icon>
);

export const ArrowRightIcon = () => (
  <Icon className="transition-transform motion-safe:group-hover:translate-x-1">
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </Icon>
);

export const DownloadIcon = () => (
  <Icon className="transition-transform motion-safe:group-hover:translate-y-0.5">
    <path d="M12 4v11m-5-5 5 5 5-5M5 20h14" />
  </Icon>
);

export const CheckIcon = () => (
  <Icon className="text-accent">
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Icon>
);

export const SunIcon = () => (
  <Icon>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 3v1.5m0 15V21m9-9h-1.5m-15 0H3m15.4-6.4-1.1 1.1M6.7 17.3l-1.1 1.1m12.8 0-1.1-1.1M6.7 6.7 5.6 5.6" />
  </Icon>
);

export const MoonIcon = () => (
  <Icon>
    <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
  </Icon>
);

export const MenuIcon = ({ open }: { open: boolean }) => (
  <Icon>
    <path d={open ? "m6 6 12 12M18 6 6 18" : "M4 8h16M4 16h16"} />
  </Icon>
);

export const StarIcon = () => (
  <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="currentColor" aria-hidden="true">
    <path d="m12 2.5 2.9 6.2 6.8.8-5 4.6 1.3 6.7-6-3.3-6 3.3 1.3-6.7-5-4.6 6.8-.8Z" />
  </svg>
);
