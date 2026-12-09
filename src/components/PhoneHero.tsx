"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import {
  animate,
  motion,
  type MotionStyle,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import AppLogo from "./AppLogo";
import { PROJECTS, linkProps } from "./projects";

/**
 * Scroll stops: 0 is the hero with the tilted phone, 1 brings the phone up close
 * on the first project, and every stop after that shows the next project.
 */
const LAST = PROJECTS.length;

const beezz = PROJECTS[0];

/** Seconds for the page to glide from one stop to the next. */
const GLIDE = 0.9;

/** After a wheel step, ignore the wheel this long (ms), plus while a trackpad's momentum keeps coming. */
const WHEEL_LOCK = 850;
const MOMENTUM_GAP = 160;

/** How far the phone travels and grows to sit up close in the middle of the screen. */
type Geometry = {
  dx: number;
  dy: number;
  scale: number;
  /** The caption follows the phone down as it grows, so it stays just under it. */
  captionDy: number;
  narrow: boolean;
};

const AT_REST: Geometry = { dx: 0, dy: 0, scale: 1, captionDy: 0, narrow: false };

const clamp = (v: number, min: number, max: number) => Math.min(Math.max(v, min), max);

function measure(
  stage: HTMLElement,
  showcase: HTMLElement,
  phone: HTMLElement,
  caption: HTMLElement,
): Geometry {
  const vw = stage.clientWidth;
  const vh = stage.clientHeight;
  const narrow = vw <= 900;
  const stageBox = stage.getBoundingClientRect();
  // The showcase itself is never transformed, so its box is the phone's resting place.
  const box = showcase.getBoundingClientRect();
  const ph = phone.offsetHeight;
  const pw = phone.offsetWidth;
  const captionH = caption.offsetHeight;
  const gap = parseFloat(getComputedStyle(showcase).rowGap) || 0;
  const edge = clamp(vh * 0.04, 16, 40);
  // On wide screens the scroll arrow stays beside the phone: keep room for it on both sides.
  const side = narrow ? 0 : ph * 0.07 + 48;

  const fitH = (vh - 2 * edge - gap - captionH) / ph;
  const fitW = (vw - 2 * edge) / (pw + 2 * side);
  const scale = Math.max(1, Math.min(fitH, fitW));

  const blockTop = (vh - (ph * scale + gap + captionH)) / 2;
  const top = box.top - stageBox.top;
  const centerX = box.left - stageBox.left + box.width / 2;

  return {
    dx: vw / 2 - centerX,
    dy: blockTop + (ph * scale) / 2 - (top + ph / 2),
    captionDy: blockTop + ph * scale - (top + ph),
    scale,
    narrow,
  };
}

/**
 * One black screen with a tilted phone. Scrolling first brings the phone up close,
 * straightened and centred, then scrolls its screen through the projects one by one.
 */
export default function PhoneHero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLElement>(null);
  const showcaseRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const stopRef = useRef<HTMLDivElement>(null);

  /** Height of one scroll stop in px (100vh). */
  const stopHeight = useMotionValue(1);
  const geo = useMotionValue<Geometry>(AT_REST);

  useEffect(() => {
    const stage = stageRef.current;
    const showcase = showcaseRef.current;
    const phone = phoneRef.current;
    const caption = captionRef.current;
    const stop = stopRef.current;
    if (!stage || !showcase || !phone || !caption || !stop) return;

    const update = () => {
      stopHeight.set(stop.offsetHeight || window.innerHeight);
      geo.set(measure(stage, showcase, phone, caption));
    };
    update();

    const ro = new ResizeObserver(update);
    ro.observe(stage);
    ro.observe(showcase);
    if (copyRef.current) ro.observe(copyRef.current);
    window.addEventListener("resize", update);
    document.fonts?.ready.then(update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [stopHeight, geo]);

  const { scrollY } = useScroll();
  /** 0 → LAST as the page scrolls; whole numbers are the scroll stops. */
  const step = useTransform(() => scrollY.get() / stopHeight.get());
  const zoom = useTransform(() => clamp(step.get(), 0, 1));
  const screen = useTransform(() => clamp(step.get() - 1, 0, LAST - 1));

  // The phone comes up close: straightens, moves to the centre and grows.
  const phoneX = useTransform(() => zoom.get() * geo.get().dx);
  const phoneY = useTransform(() => zoom.get() * geo.get().dy);
  const phoneScale = useTransform(() => 1 + zoom.get() * (geo.get().scale - 1));
  const rotateX = useTransform(() => 10 * (1 - zoom.get()));
  const rotateY = useTransform(() => -18 * (1 - zoom.get()));
  const rotateZ = useTransform(() => 9 * (1 - zoom.get()));
  /** The idle float calms down once the phone is up close. */
  const bob = useTransform(() => 1 - zoom.get());
  const captionY = useTransform(() => zoom.get() * geo.get().captionDy);
  const trackY = useTransform(() => `${(-screen.get() * 100) / LAST}%`);

  // The copy steps aside to make room.
  const copyOpacity = useTransform(() => 1 - clamp(zoom.get() * 1.8, 0, 1));
  const copyX = useTransform(() => (geo.get().narrow ? 0 : -80 * zoom.get()));
  const copyY = useTransform(() => (geo.get().narrow ? -60 * zoom.get() : 0));
  const copyEvents = useTransform(() => (zoom.get() > 0.3 ? "none" : "auto"));

  // On narrow screens the up-close phone fills the width, so the arrow bows out.
  const cueOpacity = useTransform(() =>
    geo.get().narrow ? 1 - clamp(zoom.get() * 2, 0, 1) : 1,
  );
  const cueEvents = useTransform(() => (geo.get().narrow && zoom.get() > 0.5 ? "none" : "auto"));

  const [stop, setStop] = useState(0);
  useMotionValueEvent(step, "change", (v) => setStop(clamp(Math.round(v), 0, LAST)));

  const glide = useRef<ReturnType<typeof animate> | null>(null);

  /** Glide the page to a stop at our own pace, so the phone comes up close slowly. */
  const goTo = useCallback(
    (i: number) => {
      const from = window.scrollY;
      const to = clamp(i, 0, LAST) * stopHeight.get();
      glide.current?.stop();
      if (from === to) return;

      const root = document.documentElement;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const stops = Math.abs(to - from) / stopHeight.get();
      // Snapping would pull every in-between frame back to a stop: off for the glide.
      root.style.scrollSnapType = "none";
      glide.current = animate(from, to, {
        duration: reduce ? 0 : GLIDE * Math.sqrt(Math.max(stops, 1)),
        ease: [0.65, 0, 0.35, 1],
        onUpdate: (v) => window.scrollTo(0, v),
        onComplete: () => {
          root.style.scrollSnapType = "";
        },
      });
    },
    [stopHeight],
  );

  // One wheel flick or trackpad swipe moves exactly one stop. Touch screens keep native snapping.
  useEffect(() => {
    let lockedUntil = 0;
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      const now = performance.now();
      if (now < lockedUntil) {
        lockedUntil = Math.max(lockedUntil, now + MOMENTUM_GAP);
        return;
      }
      if (Math.abs(e.deltaY) < 3) return;
      const here = Math.round(window.scrollY / stopHeight.get());
      const next = clamp(here + Math.sign(e.deltaY), 0, LAST);
      if (next === here) return;
      lockedUntil = now + WHEEL_LOCK;
      goTo(next);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => {
      window.removeEventListener("wheel", onWheel);
      glide.current?.stop();
      document.documentElement.style.scrollSnapType = "";
    };
  }, [goTo, stopHeight]);

  const index = clamp(stop - 1, 0, LAST - 1);
  const current = PROJECTS[index];
  const atEnd = stop === LAST;

  return (
    <main className="scrolly" style={{ "--stops": LAST } as CSSProperties}>
      {/* Invisible snap points, one screen apart: each wheel flick or swipe moves one stop. */}
      {Array.from({ length: LAST + 1 }, (_, i) => (
        <div
          key={i}
          ref={i === 0 ? stopRef : undefined}
          className="snap-point"
          style={{ top: `${i * 100}vh` }}
          aria-hidden="true"
        />
      ))}

      <div ref={stageRef} className="stage">
        {/* The AKN mark, barely there, behind everything. */}
        <div className="stage-watermark" aria-hidden="true">
          AKN
        </div>

        <div className="stage-center">
          <motion.section
            ref={copyRef}
            className="hero-copy"
            style={{ opacity: copyOpacity, x: copyX, y: copyY, pointerEvents: copyEvents }}
          >
            <div className="hero-copy-in">
              <h1 className="hero-title">
                I build apps
                <br />
                <span className="hero-title-dim">people actually use.</span>
              </h1>
              <p className="hero-lead">
                I design, build and ship mobile apps, websites and SaaS&nbsp;- from the
                first sketch to the App Store, Google Play and the web.
              </p>
              <Link className="hero-cta" href="/kontakt/">
                Work with me
              </Link>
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
            </div>
          </motion.section>

          <div ref={showcaseRef} className="showcase">
            <motion.div className="phone-zoom" style={{ x: phoneX, y: phoneY, scale: phoneScale }}>
              <div className="stage-glow" aria-hidden="true" />

              <motion.div className="phone-float" style={{ "--bob": bob } as MotionStyle}>
                {/* Phone and arrow share one tilted plane, so the arrow sits in the same perspective. */}
                <motion.div
                  className="phone-plane"
                  style={{ transformPerspective: 2200, rotateX, rotateY, rotateZ }}
                >
                  <div ref={phoneRef} className="phone">
                    <div className="phone-screen">
                      <motion.div
                        className="phone-track"
                        style={{ y: trackY, height: `${LAST * 100}%` }}
                      >
                        {PROJECTS.map((p, i) => (
                          <div key={p.name} className="phone-page">
                            <Image
                              src={p.shot}
                              alt={`${p.name} on mobile`}
                              fill
                              sizes="(max-width: 900px) 80vw, 420px"
                              loading={i === 0 ? "eager" : "lazy"}
                              className="phone-shot"
                            />
                          </div>
                        ))}
                      </motion.div>
                      <span className="phone-island" aria-hidden="true" />
                      <span className="phone-sheen" aria-hidden="true" />
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    className="scroll-cue"
                    style={{ opacity: cueOpacity, pointerEvents: cueEvents }}
                    data-up={atEnd || undefined}
                    onClick={() => goTo(atEnd ? 0 : stop + 1)}
                    aria-label={atEnd ? "Back to the top" : "Next project"}
                  >
                    <span className="scroll-cue-label">Scroll</span>
                    <svg className="scroll-cue-arrow" viewBox="0 0 24 160" aria-hidden="true">
                      <defs>
                        {/* User-space units: a zero-width line has no bounding box to stretch over. */}
                        <linearGradient
                          id="cue-fade"
                          gradientUnits="userSpaceOnUse"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="152"
                        >
                          <stop offset="0" stopColor="currentColor" stopOpacity="0.05" />
                          <stop offset="1" stopColor="currentColor" stopOpacity="1" />
                        </linearGradient>
                      </defs>
                      <line
                        x1="12"
                        y1="2"
                        x2="12"
                        y2="152"
                        stroke="url(#cue-fade)"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M5 144 L12 153 L19 144"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle className="scroll-cue-dot" cx="12" cy="12" r="2.5" fill="currentColor" />
                    </svg>
                  </motion.button>
                </motion.div>
              </motion.div>
            </motion.div>

            <motion.div
              ref={captionRef}
              className="showcase-caption"
              style={{ x: phoneX, y: captionY }}
            >
              <a className="showcase-link" href={current.href} {...linkProps(current.href)}>
                <AppLogo project={current} size={22} />
                {current.name} <span aria-hidden="true">↗</span>
              </a>
              <div className="showcase-dots">
                {PROJECTS.map((p, i) => (
                  <button
                    key={p.name}
                    type="button"
                    className="showcase-dot"
                    aria-label={`Show ${p.name}`}
                    aria-current={i === index ? "true" : undefined}
                    onClick={() => goTo(i + 1)}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}
