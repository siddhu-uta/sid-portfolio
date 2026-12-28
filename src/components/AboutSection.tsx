import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, BookOpen, MapPin, Zap, BadgeCheck, Target, ShoppingBag } from "lucide-react";

const AboutSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const quickFacts = [
    { icon: GraduationCap, label: "MS Computer Science", detail: "UT Arlington, Texas" },
    { icon: BookOpen, label: "B.Tech CS & IT", detail: "Undergraduate Degree" },
    { icon: MapPin, label: "Based in", detail: "United States" },
    { icon: Zap, label: "Focus Area", detail: "Backend & Cloud Engineering" },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 relative overflow-hidden bg-white" ref={ref}>
      {/* Pale mint accent blob */}
      <div
        className="absolute top-0 right-0 w-72 h-72 rounded-full blur-[100px] opacity-50 pointer-events-none"
        style={{ background: "var(--color-pale-mint)" }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          {/* Section heading */}
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            style={{ color: "var(--color-slate-ink)", letterSpacing: "-0.013em" }}
          >
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-12 h-1 rounded-full mb-10 bg-gradient-primary" />

          <div className="grid lg:grid-cols-5 gap-10">
            {/* Bio */}
            <div className="lg:col-span-3 space-y-5">
              <p className="leading-relaxed text-base sm:text-lg" style={{ color: "var(--color-medium-gray)", letterSpacing: "-0.025px" }}>
                I'm a software engineer passionate about{" "}
                <span style={{ color: "var(--color-slate-ink)", fontWeight: 600 }}>backend engineering</span>,{" "}
                <span style={{ color: "var(--color-slate-ink)", fontWeight: 600 }}>cloud infrastructure</span>, and{" "}
                <span style={{ color: "var(--color-slate-ink)", fontWeight: 600 }}>distributed systems</span>. I thrive on
                building scalable, production-grade software that solves real problems — from
                high-throughput APIs to serverless event pipelines.
              </p>
              <p className="leading-relaxed" style={{ color: "var(--color-medium-gray)" }}>
                My experience spans designing microservices architectures, optimizing CI/CD pipelines,
                and working with cutting-edge cloud technologies. I'm particularly interested in system
                design, data pipelines, and applying LLMs to solve engineering challenges.
              </p>
              <p className="leading-relaxed" style={{ color: "var(--color-medium-gray)" }}>
                When I'm not coding, I'm exploring new technologies, contributing to open source, and
                continuously leveling up my engineering craft.
              </p>

              {/* Tags — pill shape per Design.md */}
              <div className="flex flex-wrap gap-2 pt-2">
                {[
                  { label: "Problem Solver", color: "var(--color-radiant-violet)" },
                  { label: "System Thinker", color: "var(--color-electric-blue)" },
                  { label: "Cloud Native", color: "var(--color-success-green)" },
                  { label: "Open Source", color: "var(--color-accent-pink)" },
                ].map((tag) => (
                  <span
                    key={tag.label}
                    className="px-3 py-1 text-xs font-semibold border"
                    style={{
                      borderRadius: "9999px",
                      borderColor: tag.color,
                      color: tag.color,
                      background: `${tag.color}12`,
                    }}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>

              {/* Credentials */}
              <div className="pt-4 space-y-2">
                <p
                  className="text-xs font-bold uppercase tracking-widest mb-3"
                  style={{ color: "var(--color-muted-gray)" }}
                >
                  Credentials & Training
                </p>
                <div
                  className="flex items-center gap-3 p-3 rounded-2xl border"
                  style={{ borderColor: "var(--color-light-gray)", background: "rgba(0,0,0,0.02)" }}
                >
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(145,141,246,0.1)", color: "var(--color-radiant-violet)" }}
                  >
                    <ShoppingBag size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold leading-tight" style={{ color: "var(--color-slate-ink)" }}>Walmart Global Tech — Advanced SWE</p>
                    <p className="text-[11px] mt-0.5" style={{ color: "var(--color-muted-gray)" }}>Forage Job Simulation · 2024</p>
                  </div>
                  <span
                    className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 flex-shrink-0"
                    style={{
                      borderRadius: "9999px",
                      background: "rgba(51,199,88,0.1)",
                      color: "var(--color-success-green)",
                      border: "1px solid var(--color-success-green)",
                    }}
                  >
                    <BadgeCheck size={10} />Verified
                  </span>
                </div>
                <div
                  className="flex items-center gap-3 p-3 rounded-2xl border"
                  style={{ borderColor: "rgba(145,141,246,0.3)", background: "rgba(145,141,246,0.04)" }}
                >
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(145,141,246,0.1)", color: "var(--color-radiant-violet)" }}
                  >
                    <Target size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold leading-tight" style={{ color: "var(--color-slate-ink)" }}>AWS Solutions Architect — Associate</p>
                    <p className="text-[11px] mt-0.5" style={{ color: "var(--color-muted-gray)" }}>Preparing · Expected 2025</p>
                  </div>
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 flex-shrink-0 whitespace-nowrap"
                    style={{
                      borderRadius: "9999px",
                      background: "rgba(255,166,0,0.1)",
                      color: "var(--color-warning-yellow)",
                      border: "1px solid var(--color-warning-yellow)",
                    }}
                  >
                    In Progress
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Facts */}
            <div className="lg:col-span-2 space-y-3">
              {quickFacts.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-2xl border transition-all duration-300"
                  style={{
                    borderColor: "var(--color-light-gray)",
                    background: "rgba(0,0,0,0.02)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(145,141,246,0.4)";
                    (e.currentTarget as HTMLDivElement).style.background = "rgba(145,141,246,0.04)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.borderColor = "var(--color-light-gray)";
                    (e.currentTarget as HTMLDivElement).style.background = "rgba(0,0,0,0.02)";
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(145,141,246,0.1)", color: "var(--color-radiant-violet)" }}
                  >
                    <item.icon size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-bold leading-tight" style={{ color: "var(--color-slate-ink)" }}>{item.label}</p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--color-muted-gray)" }}>{item.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
