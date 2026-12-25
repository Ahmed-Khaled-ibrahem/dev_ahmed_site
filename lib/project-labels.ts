// Allowed values and their display text. Kept free of file access so that
// client components can import it too.

export const categoryLabels = {
  mobile: "Mobile",
  web: "Web",
  iot: "IoT",
} as const;

export const statusLabels = {
  live: "Live",
  "open-source": "Open source",
  "in-progress": "In progress",
  "client-work": "Client work",
  retired: "Retired",
} as const;

export const linkLabels = {
  appStore: "App Store",
  googlePlay: "Google Play",
  website: "Website",
  github: "GitHub",
  video: "Watch video",
} as const;

export type Category = keyof typeof categoryLabels;
export type Status = keyof typeof statusLabels;
export type LinkKind = keyof typeof linkLabels;

export const categories = Object.keys(categoryLabels) as Category[];
export const statuses = Object.keys(statusLabels) as Status[];
export const linkKinds = Object.keys(linkLabels) as LinkKind[];
