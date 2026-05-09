export default function Footer() {
  return (
    <footer className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row justify-between gap-4">
      <span className="text-xs" style={{ color: "var(--muted)" }}>
        © {new Date().getFullYear()} AKN Software. All rights reserved.
      </span>
    </footer>
  );
}
