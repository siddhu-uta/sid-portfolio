import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Sparkles } from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    accent: "#918df6",
    skills: ["Java", "Python", "C++", "SQL", "TypeScript", "JavaScript"],
  },
  {
    title: "Frameworks",
    accent: "#2c78fc",
    skills: ["Spring Boot", "Django", "React", "Node.js", "Express"],
  },
  {
    title: "Cloud & DevOps",
    accent: "#33c758",
    skills: ["AWS", "Docker", "Kubernetes", "Jenkins", "Terraform", "Ansible", "GitHub Actions", "Azure DevOps"],
  },
  {
    title: "Databases",
    accent: "#d6409f",
    skills: ["PostgreSQL", "DynamoDB", "MongoDB", "Redis", "Supabase"],
  },
  {
    title: "Specialized Areas",
    accent: "#ffa600",
    skills: ["Distributed Systems", "Microservices", "LLMs", "Data Pipelines", "System Design", "REST APIs"],
  },
  {
    title: "Testing & Observability",
    accent: "#9580ff",
    skills: ["JUnit", "Mockito", "pytest", "CloudWatch", "Grafana"],
  },
];

const SkillsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 sm:py-32 relative overflow-hidden" ref={ref}
      style={{ background: "#fafafa" }}
    >
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-5xl mx-auto"
        >
          {/* Numbered heading */}
          <div className="flex items-baseline gap-3 mb-4">
            <span className="font-mono text-sm font-medium" style={{ color: "var(--color-muted-gray)", letterSpacing: "0.1em" }}>02 /</span>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold"
              style={{ color: "var(--color-slate-ink)", letterSpacing: "-0.03em" }}
            >
              Technical <span className="text-gradient">Skills</span>
            </h2>
          </div>
          <div className="w-12 h-1 rounded-full mb-12 bg-gradient-primary" />

          {/* Horizontal category strips */}
          <div className="space-y-0">
            {skillCategories.map((category, i) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="flex items-center gap-6 py-4"
                style={{ borderBottom: "1px solid var(--color-light-gray)" }}
              >
                {/* Category label — fixed width */}
                <div className="flex items-center gap-2.5 w-44 flex-shrink-0">
                  <div
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ background: category.accent }}
                  />
                  <span
                    className="text-xs font-bold uppercase tracking-wider"
                    style={{ color: "var(--color-slate-ink)" }}
                  >
                    {category.title}
                  </span>
                </div>

                {/* Skills pills — horizontal scrolling row */}
                <div className="flex flex-wrap gap-1.5 flex-1">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-xs font-semibold border cursor-default transition-all duration-150"
                      style={{
                        borderRadius: "9999px",
                        borderColor: "var(--color-light-gray)",
                        color: "var(--color-medium-gray)",
                        background: "#ffffff",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLSpanElement).style.borderColor = category.accent;
                        (e.currentTarget as HTMLSpanElement).style.color = category.accent;
                        (e.currentTarget as HTMLSpanElement).style.background = `${category.accent}0d`;
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLSpanElement).style.borderColor = "var(--color-light-gray)";
                        (e.currentTarget as HTMLSpanElement).style.color = "var(--color-medium-gray)";
                        (e.currentTarget as HTMLSpanElement).style.background = "#ffffff";
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Bottom callout */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-8 p-4 rounded-2xl border flex items-center gap-4"
            style={{
              borderColor: "var(--color-whisper-purple)",
              background: "rgba(145,141,246,0.04)",
            }}
          >
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(145,141,246,0.12)", color: "var(--color-radiant-violet)" }}
            >
              <Sparkles size={14} />
            </div>
            <p className="text-sm" style={{ color: "var(--color-medium-gray)" }}>
              Always exploring —{" "}
              <span style={{ color: "var(--color-slate-ink)", fontWeight: 600 }}>currently deepening expertise</span>{" "}
              in Kubernetes orchestration, serverless architectures, and LLM-powered engineering tools.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
