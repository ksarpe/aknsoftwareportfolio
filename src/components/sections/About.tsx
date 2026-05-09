export default function About() {
  return (
    <section
      id="about"
      className="max-w-7xl mx-auto px-6 py-28"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      <div className="grid md:grid-cols-12 gap-16">
        <div className="md:col-span-4">
          <p className="tag mb-6">Who we are</p>
          <h2
            className="text-3xl font-semibold"
            style={{ letterSpacing: "-0.03em" }}
          >
            Technology built<br />on values.
          </h2>
        </div>
        <div className="md:col-span-8 space-y-6">
          <p className="text-base leading-relaxed" style={{ color: "var(--muted)" }}>
            AKN Software is a modern technology company founded by{" "}
            <span style={{ color: "var(--fg)", fontWeight: 500 }}>Kasper Janowski</span>,
            built on a foundation of expert engineering driven by personal family values.
          </p>
          <p className="text-base leading-relaxed" style={{ color: "var(--muted)" }}>
            We specialize in designing and deploying high-performance software and scalable SaaS
            applications, providing clients with robust solutions rooted in the latest industry standards.
          </p>
          <p className="text-base leading-relaxed" style={{ color: "var(--muted)" }}>
            Our mission is to transform complex technical challenges into intuitive digital tools
            that empower and accelerate the growth of contemporary businesses.
          </p>
          <div
            className="pt-6 mt-6 flex items-center gap-4"
            style={{ borderTop: "1px solid var(--border)" }}
          >
            <div
              className="w-10 h-10 flex items-center justify-center text-xs font-bold"
              style={{ background: "var(--accent)", color: "#0a0a0a" }}
            >
              KJ
            </div>
            <div>
              <div className="font-semibold text-sm" style={{ color: "var(--fg)" }}>Kasper Janowski</div>
              <div className="text-xs" style={{ color: "var(--muted)" }}>Founder & Lead Engineer</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
