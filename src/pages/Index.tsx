import { useEffect, useState, type CSSProperties } from "react";
import { ArrowDown, ArrowUpRight, Check, Copy, Menu, Plus, X } from "lucide-react";
import { education, experience, profile, projects, toolbox, type ProjectKey } from "@/data/portfolio";
import StackDiagram from "@/components/site/StackDiagram";
import ContextFlowSim from "@/components/site/ContextFlowSim";
import StreamVaultSim from "@/components/site/StreamVaultSim";
import CommerceSim from "@/components/site/CommerceSim";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";

const sims: Record<ProjectKey, () => JSX.Element> = {
  contextflow: ContextFlowSim,
  streamvault: StreamVaultSim,
  commerce: CommerceSim,
};

const nav = [
  ["Work", "work"],
  ["Experience", "experience"],
  ["About", "about"],
  ["Contact", "contact"],
];

function useLocalTime() {
  const fmt = () =>
    new Intl.DateTimeFormat("en-US", {
      hour: "numeric",
      minute: "2-digit",
      timeZone: profile.timezone,
      timeZoneName: "short",
    }).format(new Date());
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const t = setInterval(() => setTime(fmt()), 20_000);
    return () => clearInterval(t);
  }, []);
  return time;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`topbar ${scrolled ? "scrolled" : ""} ${open ? "open" : ""}`}>
      <a className="brand" href="#top" aria-label="Sid, back to top">
        sid<span>_</span>
      </a>
      <nav aria-label="Main" className="topnav">
        {nav.map(([label, id], i) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
            <sup>0{i + 1}</sup>
            {label}
          </a>
        ))}
        <a className="btn btn-ink small" href={profile.resume} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>
          Résumé <ArrowUpRight size={15} />
        </a>
      </nav>
      <button className="menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Hero() {
  const time = useLocalTime();
  return (
    <section className="hero wrap" id="top">
      <div className="meta-row">
        <span>{profile.name}</span>
        <span className="hide-sm">{profile.role} · {profile.location}</span>
        <span>
          <i className="live-dot" aria-hidden /> Local time {time}
        </span>
      </div>

      <h1 className="display hero-title" aria-label="Interface to infrastructure.">
        <span className="ht-line ht-1" aria-hidden>Interface</span>
        <span className="ht-line ht-2" aria-hidden>
          <em className="serif-i">to</em> infrastructure<span className="dot">.</span>
        </span>
      </h1>

      <div className="hero-grid">
        <div className="hero-intro">
          <p className="lede">
            Hi, I’m <b>Sid</b>, a software engineer who builds the whole path: the interface you touch, the services
            behind it, the AI that reasons over it, and the cloud that keeps it running.
          </p>
          <div className="hero-cta">
            <a className="btn btn-lime" href="#work">
              See the work <ArrowDown size={17} />
            </a>
            <a className="btn btn-line" href="#contact">
              Get in touch <ArrowUpRight size={17} />
            </a>
          </div>
          <p className="status">
            <i className="live-dot" aria-hidden /> Open to opportunities · MS CS, UT Arlington ’27
          </p>
        </div>
        <StackDiagram />
      </div>

      <dl className="proof">
        {[
          ["60+", "automated tests written at State Farm"],
          ["40%", "less manual release overhead"],
          ["400+", "documents grounded by ContextFlow"],
          ["3", "systems built end to end, below"],
        ].map(([v, l]) => (
          <div key={l}>
            <dt className="display">{v}</dt>
            <dd>{l}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Work() {
  return (
    <section id="work" aria-label="Selected work">
      {projects.map((p, i) => {
        const Sim = sims[p.key];
        return (
          <article key={p.key} className={`plate plate-${p.key}`} aria-labelledby={`${p.key}-title`}>
            <div className="wrap">
              <SectionHead left={`Selected work · ${String(i + 1).padStart(2, "0")} / 0${projects.length}`} right={p.category} />
              <h3
                id={`${p.key}-title`}
                className="display plate-name"
                style={{ "--chars": p.name.length } as CSSProperties}
              >
                {p.name}
              </h3>
              <div className="plate-grid">
                <Reveal className="plate-copy">
                  <p className="plate-tagline serif-i">{p.tagline}</p>
                  <p className="plate-desc">{p.description}</p>
                  <dl className="plate-facts">
                    {p.facts.map((f) => (
                      <div key={f.label}>
                        <dt className="display">{f.value}</dt>
                        <dd>{f.label}</dd>
                      </div>
                    ))}
                  </dl>
                  <ol className="flowline" aria-label={`${p.name} architecture`}>
                    {p.stages.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ol>
                  <ul className="chips" aria-label="Stack">
                    {p.stack.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                  <details className="howto">
                    <summary>
                      How it’s built <Plus size={18} />
                    </summary>
                    <p>{p.detail}</p>
                  </details>
                </Reveal>
                <Reveal className="plate-sim" delay={0.12}>
                  <Sim />
                </Reveal>
              </div>
            </div>
          </article>
        );
      })}
      <div className="wrap more-work">
        <a className="btn btn-line" href={profile.github} target="_blank" rel="noreferrer">
          More on GitHub <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="wrap section" id="experience">
      <SectionHead left="Experience" right="Where I’ve worked" title="Real teams." />
      <ol className="xp">
        {experience.map((x) => (
          <li key={x.org}>
            <Reveal className="xp-row">
              <div className="xp-when">
                <span>{x.dates}</span>
                <span>{x.place}</span>
              </div>
              <div className="xp-who">
                <h3 className="display">{x.org}</h3>
                <p>
                  {x.role} <span className="tag">{x.kind}</span>
                </p>
              </div>
              <div className="xp-what">
                <p>{x.summary}</p>
                {x.impact.length > 0 && (
                  <dl className="xp-impact">
                    {x.impact.map((m) => (
                      <div key={m.label}>
                        <dt className="display">{m.value}</dt>
                        <dd>{m.label}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                {x.tools && <p className="xp-tools">{x.tools}</p>}
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
      <a className="text-link" href={profile.resume} download>
        Download résumé (PDF) <ArrowDown size={15} />
      </a>
    </section>
  );
}

function About() {
  return (
    <section className="about" id="about">
      <div className="wrap section">
        <SectionHead
          left="About"
          right="The person behind the code"
          title={<>Curious by nature. <em className="serif-i">Engineer by choice.</em></>}
        />
        <div className="about-grid">
          <Reveal className="about-copy">
            <p className="lede">
              I’m Vinayak Siddhu Bandaru, a software engineer pursuing an MS in Computer Science at the University of
              Texas at Arlington.
            </p>
            <p>
              I enjoy the space where application design meets distributed systems: connecting useful interfaces to
              reliable services, and bringing intelligence into the workflow.
            </p>
            <div className="edu">
              <span className="kicker">Education</span>
              <strong>{education.degree}</strong>
              <span>{education.school}</span>
              <span className="muted">{education.dates}</span>
            </div>
          </Reveal>
          <Reveal className="toolbox" delay={0.1}>
            {toolbox.map((g, i) => (
              <div className="tool-group" key={g.title}>
                <h3>
                  <span>0{i + 1}</span>
                  {g.title}
                </h3>
                <ul>
                  {g.items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <SectionHead left="Contact" right="What’s next?" />
        <a className="display contact-title" href={`mailto:${profile.email}`}>
          Say hello<span className="dot">.</span>
          <ArrowUpRight className="contact-arrow" aria-hidden />
        </a>
        <div className="contact-row">
          <div>
            <p className="serif-i contact-lead">Have a role, a project, or a good problem?</p>
            <div className="email">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <button onClick={copy} aria-label={copied ? "Email copied" : "Copy email address"}>
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </button>
              <span role="status" className="copied">{copied ? "Copied" : ""}</span>
            </div>
          </div>
          <div className="contact-links">
            <a className="btn btn-ink" href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <ArrowUpRight size={16} />
            </a>
            <a className="btn btn-ink" href={profile.github} target="_blank" rel="noreferrer">
              GitHub <ArrowUpRight size={16} />
            </a>
            <a className="btn btn-line" href={profile.resume} target="_blank" rel="noreferrer">
              Résumé <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Index() {
  return (
    <div className="site">
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Work />
        <Experience />
        <About />
        <Contact />
      </main>
      <footer className="foot wrap">
        <a className="brand" href="#top">sid<span>_</span></a>
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
