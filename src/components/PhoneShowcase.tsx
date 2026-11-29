"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import AppLogo from "./AppLogo";
import { PROJECTS } from "./projects";

/** Minimum gap between page-wheel flips, so one trackpad swipe moves one screen. */
const WHEEL_LOCK_MS = 700;

/**
 * Tilted phone whose screen scrolls through the projects, one per screen.
 * The page itself never scrolls, so a wheel anywhere on it flips the phone too.
 */
export default function PhoneShowcase() {
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    let lockedUntil = 0;

    const onWheel = (e: WheelEvent) => {
      // Inside the phone the browser scrolls (and snaps) natively.
      if (el.contains(e.target as Node) || Math.abs(e.deltaY) < 4) return;
      const now = performance.now();
      if (now < lockedUntil) return;
      lockedUntil = now + WHEEL_LOCK_MS;
      el.scrollBy({ top: Math.sign(e.deltaY) * el.clientHeight, behavior: "smooth" });
    };

    window.addEventListener("wheel", onWheel, { passive: true });
    return () => window.removeEventListener("wheel", onWheel);
  }, []);

  const onScroll = () => {
    const el = scroller.current;
    if (el) setActive(Math.round(el.scrollTop / el.clientHeight));
  };

  const goTo = (i: number) => {
    const el = scroller.current;
    el?.scrollTo({ top: i * el.clientHeight, behavior: "smooth" });
  };

  const index = Math.min(active, PROJECTS.length - 1);
  const current = PROJECTS[index];
  const atEnd = index === PROJECTS.length - 1;

  return (
    <div className="showcase">
      <div className="stage-glow" aria-hidden="true" />

      <div className="phone-float">
        {/* Phone and arrow share one tilted plane, so the arrow sits in the same perspective. */}
        <div className="phone-plane">
          <div className="phone">
            <div className="phone-screen">
              <div
                ref={scroller}
                className="phone-scroll"
                onScroll={onScroll}
                tabIndex={0}
                aria-label="My work - scroll to browse"
              >
                {PROJECTS.map((p, i) => (
                  <div key={p.name} className="phone-page">
                    <Image
                      src={p.shot}
                      alt={`${p.name} on mobile`}
                      fill
                      sizes="(max-width: 900px) 50vw, 320px"
                      loading={i === 0 ? "eager" : "lazy"}
                      className="phone-shot"
                    />
                  </div>
                ))}
              </div>
              <span className="phone-island" aria-hidden="true" />
              <span className="phone-sheen" aria-hidden="true" />
            </div>
          </div>

          <button
            type="button"
            className="scroll-cue"
            data-up={atEnd || undefined}
            onClick={() => goTo(atEnd ? 0 : index + 1)}
            aria-label={atEnd ? "Back to the first project" : "Next project"}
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
              <line x1="12" y1="2" x2="12" y2="152" stroke="url(#cue-fade)" strokeWidth="1.5" />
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
          </button>
        </div>
      </div>

      <div className="showcase-caption">
        <a
          className="showcase-link"
          href={current.href}
          target="_blank"
          rel="noopener noreferrer"
        >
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
              onClick={() => goTo(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
