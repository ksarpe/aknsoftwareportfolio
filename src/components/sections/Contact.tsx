import { Mail } from "lucide-react";

const CONTACT_DETAILS = [
  { label: "Typical response time", value: "Within 24 hours" },
  { label: "Project start", value: "2–4 weeks" },
  { label: "Engagement types", value: "Fixed-scope · Retainer" },
  { label: "Location", value: "Remote — worldwide" },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-6 py-32"
      style={{ borderBottom: "1px solid var(--border)" }}
    >
      <div className="grid md:grid-cols-12 gap-16">
        <div className="md:col-span-6">
          <p className="tag mb-8">Start a project</p>
          <h2
            className="text-5xl md:text-6xl font-semibold leading-tight mb-10"
            style={{ letterSpacing: "-0.05em" }}
          >
            Have a challenge<br />
            <span style={{ color: "var(--accent)" }}>worth solving?</span>
          </h2>
          <a
            id="contact-email-link"
            href="mailto:hello@aknsoftware.com"
            className="btn-primary"
          >
            <Mail className="w-4 h-4" />
            hello@aknsoftware.com
          </a>
        </div>

        <div className="md:col-span-6 md:pl-8 flex flex-col justify-center gap-0">
          {CONTACT_DETAILS.map((item) => (
            <div
              key={item.label}
              className="flex justify-between items-center py-5"
              style={{ borderBottom: "1px solid var(--border)" }}
            >
              <div className="text-sm" style={{ color: "var(--muted)" }}>{item.label}</div>
              <div className="text-sm font-medium">{item.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
