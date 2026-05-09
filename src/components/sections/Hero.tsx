"use client";

import { ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";

const WORDS = ["results.", "impact.", "products.", "value.", "software."];

const TYPING_SPEED = 80; // ms per character typed
const ERASING_SPEED = 45; // ms per character erased
const PAUSE_AFTER = 2200; // ms to hold the full word
const PAUSE_BEFORE = 350; // ms to pause before typing next

function useTypewriter(words: string[]) {
  const [display, setDisplay] = useState(words[0]);
  const [wordIdx, setWordIdx] = useState(0);
  const [phase, setPhase] = useState<"hold" | "erase" | "pause" | "type">(
    "hold",
  );
  const [charIdx, setCharIdx] = useState(words[0].length);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === "hold") {
      timeout = setTimeout(() => setPhase("erase"), PAUSE_AFTER);
    } else if (phase === "erase") {
      if (charIdx > 0) {
        timeout = setTimeout(() => {
          const next = charIdx - 1;
          setCharIdx(next);
          setDisplay(words[wordIdx].slice(0, next));
        }, ERASING_SPEED);
      } else {
        setPhase("pause");
      }
    } else if (phase === "pause") {
      timeout = setTimeout(() => {
        const nextWord = (wordIdx + 1) % words.length;
        setWordIdx(nextWord);
        setCharIdx(0);
        setDisplay("");
        setPhase("type");
      }, PAUSE_BEFORE);
    } else if (phase === "type") {
      const target = words[wordIdx];
      if (charIdx < target.length) {
        timeout = setTimeout(() => {
          const next = charIdx + 1;
          setCharIdx(next);
          setDisplay(target.slice(0, next));
        }, TYPING_SPEED);
      } else {
        setPhase("hold");
      }
    }

    return () => clearTimeout(timeout);
  }, [phase, charIdx, wordIdx, words]);

  return { display, isTyping: phase === "type" || phase === "erase" };
}

export default function Hero() {
  const { display, isTyping } = useTypewriter(WORDS);

  return (
    <section
      className="max-w-7xl mx-auto px-6 pt-28 pb-32"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      <div className="max-w-4xl">
        <h1
          className="text-6xl md:text-8xl font-semibold leading-none mb-10"
          style={{ letterSpacing: "-0.05em" }}
        >
          Expert
          <br />
          engineering.
          <br />
          <span style={{ color: "var(--accent)" }}>
            Real{" "}
            <span style={{ position: "relative", display: "inline-block" }}>
              {display}
              {/* blinking cursor */}
              <span
                style={{
                  display: "inline-block",
                  width: "3px",
                  height: "0.85em",
                  background: "var(--accent)",
                  marginLeft: "2px",
                  verticalAlign: "middle",
                  animation: isTyping ? "none" : "blink 1s step-end infinite",
                }}
              />
            </span>
          </span>
        </h1>
        <p
          className="text-lg leading-relaxed mb-12 max-w-2xl"
          style={{ color: "var(--muted)" }}
        >
          We design and deploy high-performance software and scalable SaaS
          applications — rooted in the latest industry standards and driven by
          personal family values.
        </p>
        <div className="flex flex-wrap gap-4">
          <a href="#work" className="btn-primary">
            See our work <ArrowRight className="w-4 h-4" />
          </a>
          <a href="#about" className="btn-secondary">
            About us
          </a>
        </div>
      </div>
    </section>
  );
}
