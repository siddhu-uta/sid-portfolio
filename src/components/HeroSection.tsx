import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const roles = ["Backend Engineer", "Cloud Architect", "Distributed Systems", "AWS Specialist"];

const ease = [0.16, 1, 0.3, 1] as const;

const HeroSection = () => {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const cur = roles[i];
    let t: ReturnType<typeof setTimeout>;
    if (typing) {
      if (txt.length < cur.length) t = setTimeout(() => setTxt(cur.slice(0, txt.length + 1)), 60);
      else t = setTimeout(() => setTyping(false), 2200);
    } else {
      if (txt.length > 0) t = setTimeout(() => setTxt(txt.slice(0, -1)), 30);
      else { setI((p) => (p + 1) % roles.length); setTyping(true); }
    }
    return () => clearTimeout(t);
  }, [txt, typing, i]);

  return (
    <section id="top" className="relative min-h-[82vh] flex flex-col justify-center overflow-hidden">
      {/* Background watermark */}
      <div className="absolute -right-6 sm:right-4 bottom-4 watermark text-[28vw] sm:text-[20vw] font-display italic">
        VS
      </div>

      {/* Soft radial wash */}
      <div
        className="absolute -top-40 -left-40 w-[60vw] h-[60vw] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, var(--accent-soft), transparent 60%)" }}
      />

      <div className="max-w-6xl mx-auto w-full px-6 sm:px-10 pt-28 pb-20 relative z-10">
        {/* Status row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease }}
          className="flex items-center gap-3 mb-10"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-70" style={{ background: "var(--accent)" }} />
            <span className="relative inline-flex h-2 w-2 rounded-full" style={{ background: "var(--accent)" }} />
          </span>
          <span className="kicker">Available for full-time roles</span>
          <span className="hidden sm:block flex-1 h-px" style={{ background: "var(--border-hair)" }} />
          <span className="kicker hidden sm:block">Arlington, TX · 2026</span>
        </motion.div>

        {/* Headline */}
        <h1 className="font-display leading-[0.9] tracking-[-0.02em]" style={{ color: "var(--ink)" }}>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.05 }}
              className="block text-[15vw] sm:text-[11vw] lg:text-[9.5rem]"
            >
              Vinayak
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.16 }}
              className="block italic text-[15vw] sm:text-[11vw] lg:text-[9.5rem]"
              style={{ color: "var(--ink-dim)" }}
            >
              Siddhu.
            </motion.span>
          </span>
        </h1>

        {/* Sub-grid: role + description */}
        <div className="mt-12 grid md:grid-cols-[1fr_auto] gap-10 md:items-end">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.35 }}
            className="max-w-xl"
          >
            <p className="font-mono text-sm mb-5" style={{ color: "var(--accent)" }}>
              {"// "}
              <span style={{ color: "var(--ink)" }}>{txt}</span>
              <span className="cursor-blink" style={{ color: "var(--ink)" }}>_</span>
            </p>
            <p className="text-lg sm:text-xl leading-relaxed" style={{ color: "var(--ink-dim)" }}>
              I build <span style={{ color: "var(--ink)" }}>scalable distributed systems</span> and cloud-native backends.
              MS&nbsp;CS at UT Arlington, engineering for performance, resilience, and clean architecture.
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease, delay: 0.45 }}
            className="flex flex-col gap-3 md:items-end"
          >
            <a
              href="#projects"
              className="group inline-flex items-center justify-between gap-6 px-6 py-3.5 text-sm font-medium transition-all"
              style={{ background: "var(--accent)", color: "var(--accent-ink)", borderRadius: "2px" }}
            >
              View selected work
              <ArrowDownRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-between gap-6 px-6 py-3.5 text-sm font-medium transition-colors"
              style={{ border: "1px solid var(--border-mid)", color: "var(--ink)", borderRadius: "2px" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--ink)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--border-mid)")}
            >
              Download résumé
              <ArrowDownRight size={17} className="transition-transform group-hover:translate-y-0.5" />
            </a>
          </motion.div>
        </div>

        {/* Social strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-14 pt-6 flex flex-wrap items-center gap-x-8 gap-y-3"
          style={{ borderTop: "1px solid var(--border-hair)" }}
        >
          {[
            { label: "GitHub", href: "https://github.com/siddhu-uta" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/vinayak-siddhu-bandaru/" },
            { label: "Email", href: "mailto:vinayaksiddhu.devs@gmail.com" },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-sm font-medium link-ul"
              style={{ color: "var(--ink-dim)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--ink)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--ink-dim)")}
            >
              {s.label}
              <ArrowUpRight size={13} className="opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
