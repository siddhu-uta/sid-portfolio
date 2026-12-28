import { ArrowUp } from "lucide-react";

const Footer = () => {
  const marquee = "Backend Engineering · Cloud Architecture · Distributed Systems · ";
  return (
    <footer style={{ background: "var(--bg-elev)", borderTop: "1px solid var(--border-hair)" }}>
      {/* Marquee */}
      <div className="py-6 overflow-hidden border-b" style={{ borderColor: "var(--border-hair)" }}>
        <div className="flex whitespace-nowrap animate-marquee">
          {[0, 1].map((k) => (
            <span key={k} className="font-display italic text-3xl sm:text-4xl pr-4" style={{ color: "var(--ink-faint)" }}>
              {marquee.repeat(3)}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom row */}
      <div className="max-w-6xl mx-auto px-6 sm:px-10 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-xs" style={{ color: "var(--ink-faint)" }}>
          © {new Date().getFullYear()} Vinayak Siddhu Bandaru — Designed & built with care.
        </p>
        <a
          href="#top"
          className="group inline-flex items-center gap-2 font-mono text-xs link-ul"
          style={{ color: "var(--ink-dim)" }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--ink)")}
          onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--ink-dim)")}
        >
          Back to top
          <ArrowUp size={13} className="transition-transform group-hover:-translate-y-0.5" style={{ color: "var(--accent)" }} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
