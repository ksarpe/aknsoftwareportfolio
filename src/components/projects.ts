/** My projects — shown in the phone and linked from the bottom strip. */
export const PROJECTS = [
  {
    name: "Beezz.app",
    href: "https://beezz.app",
    shot: "/work/beezz/mobile-1.png",
    logo: "/logos/beezz.svg",
  },
  {
    name: "Frosthood",
    href: "/frosthood/",
    shot: "/work/frosthood/mobile-1.webp",
    logo: "/logos/frosthood.png",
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

/** Projects on other sites open in a new tab; pages of this site (Frosthood) open in place. */
export function linkProps(href: string) {
  return href.startsWith("http")
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
}
