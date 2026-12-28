import { useState, useEffect } from "react";
import { Menu, X, Moon, Sun } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Work", href: "#projects", index: "01" },
  { label: "Experience", href: "#experience", index: "02" },
  { label: "Contact", href: "#contact", index: "03" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [active, setActive] = useState("");

  useEffect(() => {
    document.documentElement.classList.remove("light");
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const ids = ["projects", "experience", "contact"];
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 140) { setActive(id); return; }
      }
      setActive("");
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggleTheme = () => {
    setIsDark((d) => !d);
    document.documentElement.classList.toggle("light");
  };

  return (
    <nav className="fixed top-0 inset-x-0 z-50">
      <div
        className="transition-all duration-500"
        style={{
          background: scrolled ? "var(--nav-bg)" : "transparent",
          backdropFilter: scrolled ? "blur(14px) saturate(140%)" : "none",
          WebkitBackdropFilter: scrolled ? "blur(14px) saturate(140%)" : "none",
          borderBottom: `1px solid ${scrolled ? "var(--border-hair)" : "transparent"}`,
        }}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between">
          {/* Wordmark */}
          <a href="#top" className="group flex items-baseline gap-2 select-none">
            <span className="font-display text-2xl leading-none" style={{ color: "var(--ink)" }}>
              Vinayak
            </span>
            <span className="font-display italic text-2xl leading-none" style={{ color: "var(--accent)" }}>
              Siddhu
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-9">
            {navLinks.map((l) => {
              const on = active === l.href.slice(1);
              return (
                <a
                  key={l.href}
                  href={l.href}
                  className="group flex items-center gap-1.5 transition-colors"
                  style={{ color: on ? "var(--ink)" : "var(--ink-dim)" }}
                  onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = "var(--ink)")}
                  onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.color = on ? "var(--ink)" : "var(--ink-dim)")}
                >
                  <span className="font-mono text-[10px]" style={{ color: "var(--accent)" }}>{l.index}</span>
                  <span className="text-sm font-medium tracking-tight">{l.label}</span>
                </a>
              );
            })}

            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="ml-1 h-8 w-8 grid place-items-center rounded-full transition-colors hairline"
              style={{ border: "1px solid var(--border-mid)", color: "var(--ink-dim)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "var(--ink)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "var(--ink-dim)")}
            >
              {isDark ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>

          {/* Mobile */}
          <div className="flex md:hidden items-center gap-2">
            <button onClick={toggleTheme} aria-label="Toggle theme" className="h-8 w-8 grid place-items-center" style={{ color: "var(--ink-dim)" }}>
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <button onClick={() => setMobileOpen((o) => !o)} aria-label="Menu" className="h-8 w-8 grid place-items-center" style={{ color: "var(--ink)" }}>
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden px-6"
            style={{ background: "var(--bg-elev)", borderBottom: "1px solid var(--border-hair)" }}
          >
            <div className="py-4 flex flex-col">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 py-3 border-b last:border-0"
                  style={{ borderColor: "var(--border-hair)" }}
                >
                  <span className="font-mono text-[10px]" style={{ color: "var(--accent)" }}>{l.index}</span>
                  <span className="font-display text-2xl" style={{ color: "var(--ink)" }}>{l.label}</span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
