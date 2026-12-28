import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

const socials = [
  { label: "GitHub", handle: "siddhu-uta", href: "https://github.com/siddhu-uta" },
  { label: "LinkedIn", handle: "vinayak-siddhu-bandaru", href: "https://www.linkedin.com/in/vinayak-siddhu-bandaru/" },
  { label: "Phone", handle: "+1 (817) 860-8968", href: "tel:+18178608968" },
];

const ContactSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="relative py-14 sm:py-20 overflow-hidden" ref={ref} style={{ background: "var(--bg)" }}>
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
          className="mb-12"
        >
          <span className="kicker">03 — Contact</span>
        </motion.div>

        {/* Giant email CTA */}
        <motion.a
          href="mailto:vinayaksiddhu.devs@gmail.com"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
          className="group block"
        >
          <p className="font-display text-2xl sm:text-3xl mb-4" style={{ color: "var(--ink-dim)" }}>
            Let's build something <span className="italic" style={{ color: "var(--accent)" }}>together.</span>
          </p>
          <div className="flex items-start gap-3">
            <h2
              className="min-w-0 font-display italic leading-[0.92] tracking-[-0.02em] transition-colors"
              style={{ color: "var(--ink)", fontSize: "clamp(2rem, 7.5vw, 6.5rem)", overflowWrap: "anywhere" }}
            >
              vinayaksiddhu.devs
              <span className="not-italic" style={{ color: "var(--ink-faint)" }}>@gmail.com</span>
            </h2>
            <ArrowUpRight
              className="shrink-0 mt-2 opacity-40 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1"
              style={{ color: "var(--accent)", width: "clamp(26px,4vw,52px)", height: "clamp(26px,4vw,52px)" }}
            />
          </div>
        </motion.a>

        {/* Social grid */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease, delay: 0.25 }}
          className="mt-20 grid sm:grid-cols-3 border-t"
          style={{ borderColor: "var(--border-hair)" }}
        >
          {socials.map((s, i) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group flex flex-col gap-2 py-7 sm:px-6 transition-colors"
              style={{
                borderBottom: "1px solid var(--border-hair)",
                borderLeft: i > 0 ? "1px solid var(--border-hair)" : "none",
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "var(--accent-soft)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "transparent")}
            >
              <span className="kicker">{s.label}</span>
              <span className="flex items-center gap-1.5 text-base font-medium" style={{ color: "var(--ink)" }}>
                {s.handle}
                <ArrowUpRight size={14} className="opacity-40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: "var(--accent)" }} />
              </span>
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
