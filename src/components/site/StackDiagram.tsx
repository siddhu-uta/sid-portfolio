import { useEffect, useState } from "react";
import { layers } from "@/data/portfolio";

export default function StackDiagram() {
  const [active, setActive] = useState(0);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    if (hovering) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const t = setInterval(() => setActive((a) => (a + 1) % layers.length), 1600);
    return () => clearInterval(t);
  }, [hovering]);

  return (
    <div className="stack" aria-label="How I build: four layers, from interface to infrastructure">
      <div className="stack-head">
        <span>The full path</span>
        <span>request ↓</span>
      </div>
      <ol className="stack-layers" onMouseLeave={() => setHovering(false)}>
        {layers.map((l, i) => (
          <li
            key={l.id}
            className={`stack-layer ${i === active ? "on" : ""} ${i < active ? "past" : ""}`}
            onMouseEnter={() => {
              setHovering(true);
              setActive(i);
            }}
          >
            <span className="stack-id">{l.id}</span>
            <span className="stack-name">{l.name}</span>
            <span className="stack-line">{l.line}</span>
            <span className="stack-tech">{l.tech}</span>
            <i className="stack-packet" aria-hidden />
          </li>
        ))}
      </ol>
    </div>
  );
}
