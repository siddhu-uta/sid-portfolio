import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const experiences = [
  {
    period: "May 2026 — Present",
    role: "Software Engineering Intern",
    company: "State Farm",
    location: "Remote",
    logo: "statefarm.png",
    bullets: [
      "Resolved 15+ service tickets and delivered new Java 17 Spring Boot features across internal backend platforms, applying Hibernate/JPA query optimization to reduce API latency and improve throughput under production load.",
      "Contributed to GitLab CI/CD pipelines supporting continuous delivery across dev, staging, and production environments, reducing manual release overhead by 40% and enabling same-day rollout cycles.",
      "Supporting legacy application modernization by analyzing mainframe-era service behavior, documenting system contracts, and assisting migration of critical workflows to Spring Boot microservices.",
      "Participating in Agile sprints on a persistent product team; authored 60+ JUnit and Mockito tests and contributed CI/CD process improvements, reducing pre-release defect escape rate.",
    ],
  },
  {
    period: "Aug 2025 — Present",
    role: "Student Assistant — Software Engineer",
    company: "University of Texas at Arlington",
    location: "Arlington, TX",
    logo: "uta.png",
    bullets: [
      "Developed internal web tools and automation scripts eliminating 5+ hours/week of manual report generation for department staff using Python and Shell.",
      "Designed and deployed a course management utility backed by PostgreSQL, tracking enrollment, section capacity, and waitlist status across 8+ graduate CS course sections in real time.",
      "Built and exposed 4 Spring Boot REST endpoints consumed by 3 internal department teams, enforcing JWT-based authentication and request schema validation.",
      "Refactored a legacy Python reporting pipeline processing 1,000+ student records per run, cutting undetected batch failures by 30% via structured logging and early-exit error propagation.",
    ],
  },
];

const education = [
  { school: "University of Texas at Arlington", degree: "M.S. Computer Science", period: "2025 — 2027", loc: "Arlington, TX" },
  { school: "Institute of Aeronautical Engineering", degree: "B.Tech, Computer Science & IT", period: "2021 — 2025", loc: "Hyderabad, IN" },
];

const ease = [0.16, 1, 0.3, 1] as const;

const ExperienceSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="relative py-14 sm:py-20" ref={ref} style={{ background: "var(--bg-elev)" }}>
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
          className="mb-10 pb-5"
          style={{ borderBottom: "1px solid var(--border-hair)" }}
        >
          <span className="kicker">02 — Career</span>
          <h2 className="font-display text-5xl sm:text-6xl mt-3" style={{ color: "var(--ink)" }}>
            Where I've <span className="italic" style={{ color: "var(--accent)" }}>worked</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="space-y-0">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease, delay: i * 0.12 }}
              className="grid lg:grid-cols-[200px_1fr] gap-4 lg:gap-12 py-10"
              style={{ borderBottom: "1px solid var(--border-hair)" }}
            >
              {/* Left meta */}
              <div className="lg:sticky lg:top-24 self-start flex lg:flex-col items-center lg:items-start gap-4">
                <div
                  className="h-14 w-14 shrink-0 grid place-items-center overflow-hidden"
                  style={{ border: "1px solid var(--border-hair)", borderRadius: "5px", background: "var(--surface)" }}
                >
                  <img
                    src={`${import.meta.env.BASE_URL}logos/${exp.logo}`}
                    alt={`${exp.company} logo`}
                    className="h-full w-full object-contain p-2"
                    loading="lazy"
                  />
                </div>
                <div>
                  <p className="font-mono text-xs" style={{ color: "var(--accent)" }}>{exp.period}</p>
                  <p className="font-mono text-[11px] mt-2" style={{ color: "var(--ink-faint)" }}>{exp.location}</p>
                </div>
              </div>

              {/* Right content */}
              <div>
                <h3 className="font-display text-3xl sm:text-4xl leading-tight" style={{ color: "var(--ink)" }}>
                  {exp.role}
                </h3>
                <p className="mt-1.5 text-base font-medium" style={{ color: "var(--ink-dim)" }}>{exp.company}</p>

                <ul className="mt-6 space-y-3 max-w-2xl">
                  {exp.bullets.map((b, j) => (
                    <li key={j} className="flex gap-3 text-[15px] leading-relaxed" style={{ color: "var(--ink-dim)" }}>
                      <span className="font-mono pt-0.5 shrink-0" style={{ color: "var(--accent)" }}>
                        {String(j + 1).padStart(2, "0")}
                      </span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease, delay: 0.3 }}
          className="grid lg:grid-cols-[200px_1fr] gap-4 lg:gap-12 pt-10"
        >
          <div className="self-start">
            <span className="kicker">Education</span>
          </div>
          <div className="grid sm:grid-cols-2 gap-x-12 gap-y-8 max-w-2xl">
            {education.map((e) => (
              <div key={e.school}>
                <p className="font-mono text-[11px]" style={{ color: "var(--ink-faint)" }}>{e.period} · {e.loc}</p>
                <h4 className="font-display text-2xl mt-1.5 leading-tight" style={{ color: "var(--ink)" }}>{e.school}</h4>
                <p className="text-sm mt-1" style={{ color: "var(--ink-dim)" }}>{e.degree}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ExperienceSection;
