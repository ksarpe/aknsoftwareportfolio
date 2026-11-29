/** My projects — shown in the phone and linked from the bottom strip. */
export const PROJECTS = [
  {
    name: "Beezz.app",
    href: "https://beezz.app",
    shot: "/work/beezz/mobile-1.png",
    logo: "/logos/beezz.svg",
  },
  {
    name: "Debatly",
    href: "https://debatly.app",
    shot: "/work/debatly/mobile-1.png",
    logo: "/logos/debatly.png",
  },
  {
    name: "SkinSoClean",
    href: "https://skinsoclean.com",
    shot: "/work/skinsoclean/mobile-1.png",
    logo: "/logos/skinsoclean.svg",
  },
] as const;

export type Project = (typeof PROJECTS)[number];
