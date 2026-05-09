"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      style={{ borderBottom: "1px solid var(--border)", background: "rgba(10,10,10,0.85)", backdropFilter: "blur(12px)" }}
      className="sticky top-0 z-50"
    >
      <nav className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <a href="/" className="font-semibold text-sm tracking-tight" style={{ color: "var(--fg)", letterSpacing: "-0.01em" }}>
          AKN <span style={{ color: "var(--accent)" }}>SOFTWARE</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm transition-colors"
              style={{ color: "var(--muted)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--fg)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--muted)")}
            >
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex">
          <a href="mailto:hello@aknsoftware.com" className="btn-primary text-sm">
            Get in touch
          </a>
        </div>

        <button
          id="mobile-menu-btn"
          className="md:hidden p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          style={{ color: "var(--fg)" }}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div
          className="md:hidden px-6 pb-6 flex flex-col gap-4"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          {NAV_LINKS.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-sm py-2"
              style={{ color: "var(--muted)" }}
              onClick={() => setMobileOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a href="mailto:hello@aknsoftware.com" className="btn-primary w-fit">
            Get in touch
          </a>
        </div>
      )}
    </header>
  );
}
