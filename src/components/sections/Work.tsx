import { ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    name: "Planelia",
    category: "SaaS / Interior Tech",
    year: "2026",
    description:
      "A professional-grade 2D floor planning and panel layout tool for interior contractors. Features polygon clipping, wild-cut optimization, and cloud sync.",
    status: "Live",
    statusColor: "accent",
  },
];

export default function Work() {
  return (
    <section
      id="work"
      className="max-w-7xl mx-auto px-6 py-28"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      <div className="mb-16">
        <p className="tag mb-6">Selected projects</p>
        <h2 className="text-3xl font-semibold" style={{ letterSpacing: "-0.03em" }}>
          Our work
        </h2>
      </div>

      {PROJECTS.map((p, i) => (
        <div
          key={i}
          className="grid md:grid-cols-12 gap-6 py-10 row-hover px-4 -mx-4 cursor-pointer group"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <div className="md:col-span-4">
            <h3
              className="text-xl font-semibold mb-2"
              style={{ letterSpacing: "-0.02em" }}
            >
              {p.name}
            </h3>
            <div className="flex items-center gap-3">
              <span className="text-xs" style={{ color: "var(--muted)" }}>{p.category}</span>
              <span style={{ color: "var(--border)" }}>/</span>
              <span className="text-xs font-mono" style={{ color: "var(--muted)" }}>{p.year}</span>
            </div>
          </div>
          <div className="md:col-span-6">
            <p className="text-sm leading-relaxed" style={{ color: "var(--muted)" }}>
              {p.description}
            </p>
          </div>
          <div className="md:col-span-2 flex items-start justify-between">
            <span
              className="text-xs font-mono px-2 py-1"
              style={{
                border: `1px solid ${p.statusColor === "accent" ? "var(--accent)" : "var(--border)"}`,
                color: p.statusColor === "accent" ? "var(--accent)" : "var(--muted)",
                background: p.statusColor === "accent" ? "var(--accent-dim)" : "transparent",
              }}
            >
              {p.status}
            </span>
            <ArrowUpRight
              className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity mt-1"
              style={{ color: "var(--accent)" }}
            />
          </div>
        </div>
      ))}
    </section>
  );
}
