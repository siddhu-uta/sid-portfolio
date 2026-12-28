import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    no: "01",
    title: "StreamVault",
    kind: "Data Pipeline & Analytics Platform",
    year: "2025",
    tech: ["AWS Lambda", "SQS", "DynamoDB", "S3", "SAM", "GitHub Actions"],
    github: "https://github.com/siddhu-uta",
    blurb:
      "A serverless data-ingestion pipeline on AWS — API Gateway with Cognito JWT auth and per-route throttling, a fault-tolerant SQS pipeline with DLQ retries, and a batch Lambda consumer for high-availability event processing.",
    points: [
      "DynamoDB schema tuned for sub-millisecond queries (PK/SK/GSI, 7-day TTL), with events persisted to S3 as time-partitioned JSON Lines for AI/ML workloads.",
      "End-to-end observability via AWS X-Ray tracing, CloudWatch EMF metrics, and SNS alerts — full IaC with SAM and gated GitHub Actions CI/CD.",
    ],
  },
  {
    no: "02",
    title: "TicketOps",
    kind: "Ticketing REST API",
    year: "2024",
    tech: ["Java", "Spring Boot", "PostgreSQL", "Docker", "Kubernetes", "Terraform"],
    github: "https://github.com/siddhu-uta",
    blurb:
      "A scalable Spring Boot REST API with Hibernate/JPA and Flyway migrations for ticket creation, pagination, and threaded comments — containerized with environment-driven config for full parity.",
    points: [
      "Supabase-managed PostgreSQL with SSL enforcement and connection pooling for cloud-native, zero-provisioning deployments.",
      "Terraform and Ansible automation orchestrating Docker Swarm and AWS EKS deployments through Azure DevOps CI/CD across environments.",
    ],
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

const ProjectsSection = () => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="relative py-14 sm:py-20" ref={ref} style={{ background: "var(--bg)" }}>
      <div className="max-w-6xl mx-auto px-6 sm:px-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease }}
          className="flex items-end justify-between mb-10 pb-5"
          style={{ borderBottom: "1px solid var(--border-hair)" }}
        >
          <div>
            <span className="kicker">01 — Selected Work</span>
            <h2 className="font-display text-5xl sm:text-6xl mt-3" style={{ color: "var(--ink)" }}>
              Things I've <span className="italic" style={{ color: "var(--accent)" }}>built</span>
            </h2>
          </div>
          <span className="hidden sm:block font-mono text-xs" style={{ color: "var(--ink-faint)" }}>
            [ {projects.length} repos ]
          </span>
        </motion.div>

        {/* Project rows */}
        <div>
          {projects.map((p, idx) => (
            <motion.a
              key={p.title}
              href={p.github}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 28 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, ease, delay: idx * 0.12 }}
              className="group block py-10 sm:py-12 transition-colors"
              style={{ borderBottom: "1px solid var(--border-hair)" }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "var(--accent-soft)")}
              onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "transparent")}
            >
              <div className="grid lg:grid-cols-[auto_1fr_1.1fr] gap-6 lg:gap-12 items-start px-1 sm:px-3">
                {/* No. */}
                <span className="font-mono text-sm pt-2" style={{ color: "var(--accent)" }}>{p.no}</span>

                {/* Title block */}
                <div>
                  <div className="flex items-center gap-3">
                    <h3
                      className="font-display text-4xl sm:text-5xl leading-none transition-transform duration-500 group-hover:translate-x-1"
                      style={{ color: "var(--ink)" }}
                    >
                      {p.title}
                    </h3>
                    <ArrowUpRight
                      size={26}
                      className="opacity-0 -translate-x-2 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0"
                      style={{ color: "var(--accent)" }}
                    />
                  </div>
                  <p className="mt-3 text-sm" style={{ color: "var(--ink-dim)" }}>{p.kind}</p>
                  <p className="mt-1 font-mono text-xs" style={{ color: "var(--ink-faint)" }}>↳ {p.year}</p>

                  <div className="flex flex-wrap gap-1.5 mt-5">
                    {p.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[11px] px-2 py-1"
                        style={{ color: "var(--ink-dim)", border: "1px solid var(--border-hair)", borderRadius: "2px" }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div className="lg:pt-1">
                  <p className="text-base leading-relaxed" style={{ color: "var(--ink-dim)" }}>{p.blurb}</p>
                  <ul className="mt-4 space-y-2.5">
                    {p.points.map((pt, j) => (
                      <li key={j} className="flex gap-3 text-sm leading-relaxed" style={{ color: "var(--ink-faint)" }}>
                        <span className="font-mono pt-px" style={{ color: "var(--accent)" }}>—</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Footer link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="mt-12"
        >
          <a
            href="https://github.com/siddhu-uta"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-sm link-ul"
            style={{ color: "var(--ink)" }}
          >
            More on github.com/siddhu-uta
            <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: "var(--accent)" }} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
