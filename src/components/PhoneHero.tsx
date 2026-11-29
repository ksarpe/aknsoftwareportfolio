import AppLogo from "./AppLogo";
import PhoneShowcase from "./PhoneShowcase";
import { PROJECTS } from "./projects";

/** Copies of the list inside one half of the strip — wide enough for any screen. */
const REPEAT = 5;

function ProjectStrip() {
  // Two identical halves; the track slides by exactly one half, so the loop is seamless.
  const half = (copy: number) =>
    Array.from({ length: REPEAT }, (_, r) =>
      PROJECTS.map((p) => {
        const isFirst = copy === 0 && r === 0;
        return (
          <a
            key={`${copy}-${r}-${p.name}`}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="strip-link"
            aria-hidden={isFirst ? undefined : true}
            tabIndex={isFirst ? undefined : -1}
          >
            <AppLogo project={p} size={18} />
            {p.name}
            <span className="strip-arrow" aria-hidden="true">
              ↗
            </span>
          </a>
        );
      }),
    );

  return (
    <nav className="strip" aria-label="Projects">
      <div className="strip-track">
        <div className="strip-half">{half(0)}</div>
        <div className="strip-half" aria-hidden="true">
          {half(1)}
        </div>
      </div>
    </nav>
  );
}

const beezz = PROJECTS[0];

export default function PhoneHero() {
  return (
    <main className="stage">
      {/* The AKN mark, barely there, behind everything. */}
      <div className="stage-watermark" aria-hidden="true">
        AKN
      </div>

      <header className="stage-bar">
        <span className="stage-brand">AKN Software</span>
        <a className="stage-link" href="mailto:hello@aknsoftware.com">
          hello@aknsoftware.com
        </a>
      </header>

      <div className="stage-center">
        <section className="hero-copy">
          <h1 className="hero-title">
            I build apps
            <br />
            <span className="hero-title-dim">people actually use.</span>
          </h1>
          <p className="hero-lead">
            I design, build and ship mobile apps, websites and SaaS&nbsp;- from the
            first sketch to the App Store, Google Play and the web.
          </p>
          <a className="hero-cta" href="mailto:hello@aknsoftware.com">
            Work with me
          </a>
          <a
            className="hero-credit"
            href={beezz.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <AppLogo project={beezz} size={38} />
            <span className="hero-credit-text">
              <span>
                Creator of <strong>Beezz</strong>&nbsp;- a top budgeting app in Poland
              </span>
              <span className="hero-credit-stat">30,000+ downloads in 3 months</span>
            </span>
          </a>
        </section>

        <PhoneShowcase />
      </div>

      <ProjectStrip />
    </main>
  );
}
