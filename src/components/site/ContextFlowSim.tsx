import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import SimPanel from "./SimPanel";

const docs = [
  { name: "policies/refunds.pdf", chunks: 14 },
  { name: "faq/billing.md", chunks: 6 },
  { name: "contracts/msa-2025.pdf", chunks: 41 },
  { name: "handbook/support.docx", chunks: 22 },
];

const hits = [
  { src: "policies/refunds.pdf · p.3", text: "Refunds may be requested within 30 days of purchase.", score: 0.91, keep: true },
  { src: "faq/billing.md · §2", text: "After 30 days, annual plans are refunded pro rata.", score: 0.84, keep: true },
  { src: "contracts/msa-2025.pdf · §7.2", text: "Fees are non-cancellable except as stated herein.", score: 0.58, keep: false },
];

const question = "How long do customers have to request a refund?";
const answer: (string | number)[] = [
  "Customers can request a full refund within 30 days of purchase",
  1,
  ". After that, annual plans are refunded pro rata",
  2,
  ".",
];

const steps = ["Ingest", "Retrieve", "Answer"];

export default function ContextFlowSim() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);
  const [progress, setProgress] = useState(0);

  // Advance steps automatically while visible.
  useEffect(() => {
    if (!inView || !auto) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % 3), 4600);
    return () => clearTimeout(t);
  }, [inView, auto, step]);

  // Drive the per-step animation (0 → 1).
  useEffect(() => {
    setProgress(0);
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const loop = (now: number) => {
      const p = Math.min(1, (now - start) / 2600);
      setProgress(p);
      if (p < 1) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [step, inView]);

  const fullAnswer = answer.filter((a) => typeof a === "string").join("");
  let budget = Math.floor(progress * fullAnswer.length);

  return (
    <div ref={ref}>
      <SimPanel
        title="contextflow / query"
        status={auto ? "auto" : <button className="sim-link" onClick={() => setAuto(true)}>resume</button>}
        caption="An illustrative run with example documents. A simulation of the pipeline, not live data."
      >
        <div className="tabs" role="tablist" aria-label="ContextFlow pipeline steps">
          {steps.map((s, i) => (
            <button
              key={s}
              role="tab"
              aria-selected={step === i}
              className={step === i ? "tab on" : "tab"}
              onClick={() => {
                setAuto(false);
                setStep(i);
              }}
            >
              <span>0{i + 1}</span>
              {s}
              {step === i && <i className="tab-progress" style={{ transform: `scaleX(${progress})` }} />}
            </button>
          ))}
        </div>

        <div className="cf-stage" role="tabpanel">
          {step === 0 && (
            <ul className="cf-docs">
              {docs.map((d, i) => {
                const local = Math.max(0, Math.min(1, progress * 1.6 - i * 0.18));
                return (
                  <li key={d.name}>
                    <span className="cf-doc-name">{d.name}</span>
                    <span className="cf-bar">
                      <i style={{ transform: `scaleX(${local})` }} />
                    </span>
                    <span className="cf-count">{Math.round(local * d.chunks)}/{d.chunks}</span>
                  </li>
                );
              })}
              <li className="cf-note">Chunk → embed → upsert into pgvector, off the upload path via Kafka.</li>
            </ul>
          )}

          {step === 1 && (
            <div className="cf-retrieve">
              <p className="cf-q">“{question}”</p>
              <ol className="cf-hits">
                {hits.map((h, i) => {
                  const shown = progress > i * 0.25;
                  return (
                    <li key={h.src} className={`${shown ? "in" : ""} ${h.keep ? "" : "drop"}`}>
                      <span className="cf-score">{h.score.toFixed(2)}</span>
                      <span>
                        <b>{h.src}</b>
                        {h.text}
                      </span>
                    </li>
                  );
                })}
              </ol>
              <p className="cf-note">Below the relevance threshold, so it is left out of the context.</p>
            </div>
          )}

          {step === 2 && (
            <div className="cf-answer">
              <p className="cf-q">“{question}”</p>
              <p className="cf-a">
                {answer.map((part, i) => {
                  if (typeof part === "number") {
                    return budget > 0 || progress === 1 ? (
                      <sup key={i} className="cite">[{part}]</sup>
                    ) : null;
                  }
                  const take = Math.max(0, Math.min(part.length, budget));
                  budget -= part.length;
                  return <span key={i}>{part.slice(0, take)}</span>;
                })}
                {progress < 1 && <i className="caret" />}
              </p>
              <ul className="cf-sources">
                <li><sup className="cite">[1]</sup> policies/refunds.pdf · p.3</li>
                <li><sup className="cite">[2]</sup> faq/billing.md · §2</li>
              </ul>
            </div>
          )}
        </div>
      </SimPanel>
    </div>
  );
}
