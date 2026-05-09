const SERVICES = [
  {
    number: "01",
    title: "Software Engineering",
    description:
      "We architect and build production-grade applications from the ground up. Clean code, robust infrastructure, and end-to-end ownership — from database schema to deployment pipeline.",
    tags: ["Next.js", "Node.js", "TypeScript", "PostgreSQL"],
    icon: "⬡",
  },
  {
    number: "02",
    title: "SaaS Development",
    description:
      "We design and ship scalable SaaS products: multi-tenant architectures, billing integrations, role-based access, and the operational tooling that keeps them running reliably at scale.",
    tags: ["Serverless", "Prisma", "Stripe", "NeonDB"],
    icon: "⬡",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="max-w-7xl mx-auto px-6 py-28"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      <div className="mb-16">
        <p className="tag mb-6">What we do</p>
        <h2
          className="text-3xl font-semibold"
          style={{ letterSpacing: "-0.03em" }}
        >
          Our services
        </h2>
      </div>

      <div
        className="grid md:grid-cols-2 gap-px"
        style={{ background: "var(--border)" }}
      >
        {SERVICES.map((s) => (
          <div
            key={s.number}
            className="flex flex-col p-10 gap-8"
            style={{ background: "var(--bg)" }}
          >
            {/* top row: number + subtle rule */}
            <div className="flex items-center justify-between">
              <span
                className="font-mono text-xs font-semibold"
                style={{ color: "var(--accent)", letterSpacing: "0.08em" }}
              >
                {s.number}
              </span>
              <span
                className="block flex-1 mx-4"
                style={{ height: "1px", background: "var(--border)" }}
              />
            </div>

            {/* title */}
            <h3
              className="text-xl font-semibold leading-snug"
              style={{ letterSpacing: "-0.02em" }}
            >
              {s.title}
            </h3>

            {/* description */}
            <p
              className="text-sm leading-relaxed flex-1"
              style={{ color: "var(--muted)" }}
            >
              {s.description}
            </p>

            {/* tags */}
            <div
              className="flex flex-wrap gap-2 pt-2"
              style={{ borderTop: "1px solid var(--border)" }}
            >
              {s.tags.map((t) => (
                <span key={t} className="tag">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
