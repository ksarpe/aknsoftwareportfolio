import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import s from "./page.module.css";

const APP_STORE = "https://apps.apple.com/app/id6829196256";
const GOOGLE_PLAY = "https://play.google.com/store/apps/details?id=com.aknsoftware.wildcamp";
const SUPPORT = "mailto:hello@aknsoftware.com?subject=Frosthood";

const DESCRIPTION =
  "Frosthood is a winter survival RPG for iPhone, iPad and Android: chop, haul and build a camp in the snow, then go deeper into the wild to face wolves, yetis and a frost dragon.";

export const metadata: Metadata = {
  metadataBase: new URL("https://aknsoftware.com"),
  title: "Frosthood: Winter Survival RPG - AKN Software",
  description: DESCRIPTION,
  alternates: { canonical: "/frosthood/" },
  // Safari on iPhone shows the App Store banner for the game at the top of this page.
  itunes: { appId: "6829196256" },
  openGraph: {
    title: "Frosthood: Winter Survival RPG",
    description: DESCRIPTION,
    url: "/frosthood/",
    type: "website",
    images: [{ url: "/frosthood/og.jpg", width: 1024, height: 500, alt: "Frosthood" }],
  },
};

const SHOTS = [
  { src: "/frosthood/02-stack.webp", alt: "Carrying a tall stack of logs home through the snowy forest" },
  { src: "/frosthood/03-ride.webp", alt: "Riding a tamed boar into a fight with an ice bear" },
  { src: "/frosthood/06-camp.webp", alt: "The winter camp from above, with its furnace and workshops" },
] as const;

const FEATURES = [
  {
    title: "Chop, haul, build",
    text: "Fell pines, mine rocks and hunt boars with one thumb. Everything goes onto your back as a growing stack: walk it home and every upgrade adds a new piece to your camp.",
  },
  {
    title: "Go deeper into the wild",
    text: "Boars near the fire, wolf packs in the old forest, ice bears, yetis and a frost dragon in the frozen wilds. The further you go, the bigger the trees and the tougher the creatures.",
  },
  {
    title: "Rune stones and saddles",
    text: "Strike an ancient rune stone, hold off its guardians and open the loot sack: runes for your axe and pickaxe, gems and, with luck, a saddle for a mount you can ride.",
  },
  {
    title: "A saga to follow",
    text: "Quests chapter by chapter, wanderers with stories of their own, a frozen valley to reclaim, and a camp that keeps working while you are away.",
  },
] as const;

function StoreButtons() {
  return (
    <div className={s.stores}>
      <a className={s.store} href={APP_STORE} target="_blank" rel="noopener noreferrer">
        <span className={s.storeSmall}>Download on the</span>
        <span className={s.storeBig}>App Store</span>
      </a>
      <a className={s.store} href={GOOGLE_PLAY} target="_blank" rel="noopener noreferrer">
        <span className={s.storeSmall}>Get it on</span>
        <span className={s.storeBig}>Google Play</span>
      </a>
    </div>
  );
}

/** The game's own page: what Frosthood is, where to get it, its privacy policy and support. */
export default function FrosthoodPage() {
  return (
    <div className={s.page}>
      <header className={s.bar}>
        <Link className={s.brand} href="/">
          AKN Software
        </Link>
        <a className={s.barLink} href={SUPPORT}>
          hello@aknsoftware.com
        </a>
      </header>

      <main className={s.main}>
        <section className={s.hero}>
          <div className={s.glow} aria-hidden="true" />
          <Image
            className={s.logo}
            src="/frosthood/logo.webp"
            alt="Frosthood"
            width={800}
            height={528}
            priority
          />
          <h1 className={s.tagline}>
            <span className={s.srOnly}>Frosthood: </span>Winter Survival RPG
          </h1>
          <p className={s.lead}>
            Survive the frozen wild and build a cozy camp in the snow. Grab your axe, gather
            everything you need, carry it home on your back and turn it into a camp that grows
            piece by piece.
          </p>
          <StoreButtons />
          <p className={s.facts}>
            Free on iPhone, iPad and Android · English and Polish · Contains ads and in-app
            purchases
          </p>
        </section>

        <section className={s.shots} aria-label="Screenshots">
          {SHOTS.map((shot) => (
            <Image
              key={shot.src}
              className={s.shot}
              src={shot.src}
              alt={shot.alt}
              width={720}
              height={1280}
              sizes="(max-width: 700px) 80vw, 300px"
            />
          ))}
        </section>

        <section className={s.features}>
          {FEATURES.map((f) => (
            <div key={f.title} className={s.feature}>
              <h2 className={s.featureTitle}>{f.title}</h2>
              <p className={s.featureText}>{f.text}</p>
            </div>
          ))}
        </section>

        <section className={s.cta}>
          <Image
            className={s.icon}
            src="/logos/frosthood.png"
            alt=""
            width={96}
            height={96}
          />
          <p className={s.ctaText}>Can you survive the winter?</p>
          <StoreButtons />
        </section>
      </main>

      <footer className={s.footer}>
        <nav className={s.footerLinks} aria-label="Frosthood">
          <a href="/frosthood/privacy/">Privacy policy</a>
          <a href={SUPPORT}>Support: hello@aknsoftware.com</a>
          <Link href="/">aknsoftware.com</Link>
        </nav>
        <p>© 2026 AKN Software</p>
      </footer>
    </div>
  );
}
