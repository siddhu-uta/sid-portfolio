import { useEffect, useReducer, useRef } from "react";
import { useInView } from "framer-motion";
import SimPanel from "./SimPanel";

type Status = "queued" | "processing" | "stored" | "retry" | "dlq" | "skipped";
type Evt = { key: number; id: string; type: string; status: Status; attempts: number; poison: boolean };
type Stats = { received: number; stored: number; retries: number; dlq: number; skipped: number };
type State = { events: Evt[]; stats: Stats; seq: number; poisonNext: boolean };
type Action = { type: "tick"; id: string; kind: string } | { type: "poison" } | { type: "redeliver" };

const types = ["order.created", "payment.captured", "user.signed_up", "invoice.sent", "item.shipped"];
const MAX_ATTEMPTS = 3;
const KEEP = 7;

const label: Record<Status, string> = {
  queued: "queued",
  processing: "lambda",
  stored: "stored",
  retry: "retry",
  dlq: "→ DLQ",
  skipped: "duplicate, skipped",
};

const seed: [string, string][] = [
  ["3a7f", "order.created"],
  ["91c2", "payment.captured"],
  ["c04e", "user.signed_up"],
  ["5d18", "invoice.sent"],
  ["e6b9", "item.shipped"],
];

const initial: State = {
  events: seed.map(([id, type], i) => ({ key: i, id, type, status: "stored", attempts: 1, poison: false })),
  stats: { received: seed.length, stored: seed.length, retries: 0, dlq: 0, skipped: 0 },
  seq: seed.length,
  poisonNext: false,
};

function reducer(state: State, action: Action): State {
  const stats = { ...state.stats };
  switch (action.type) {
    case "poison":
      return { ...state, poisonNext: true };
    case "redeliver": {
      const done = state.events.find((e) => e.status === "stored");
      if (!done) return state;
      stats.received++;
      stats.skipped++;
      const dup: Evt = { ...done, key: state.seq, status: "skipped" };
      return { ...state, seq: state.seq + 1, stats, events: [dup, ...state.events].slice(0, KEEP) };
    }
    case "tick": {
      const events = state.events.map((e): Evt => {
        switch (e.status) {
          case "queued":
          case "retry":
            return { ...e, status: "processing" };
          case "processing": {
            const attempts = e.attempts + 1;
            if (!e.poison) {
              stats.stored++;
              return { ...e, attempts, status: "stored" };
            }
            if (attempts >= MAX_ATTEMPTS) {
              stats.dlq++;
              return { ...e, attempts, status: "dlq" };
            }
            stats.retries++;
            return { ...e, attempts, status: "retry" };
          }
          default:
            return e;
        }
      });
      stats.received++;
      const fresh: Evt = {
        key: state.seq,
        id: action.id,
        type: action.kind,
        status: "queued",
        attempts: 0,
        poison: state.poisonNext,
      };
      return { events: [fresh, ...events].slice(0, KEEP), stats, seq: state.seq + 1, poisonNext: false };
    }
  }
}

export default function StreamVaultSim() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [{ events, stats, poisonNext }, dispatch] = useReducer(reducer, initial);

  useEffect(() => {
    if (!inView) return;
    const t = setInterval(() => {
      dispatch({
        type: "tick",
        id: Math.floor(Math.random() * 0xffff).toString(16).padStart(4, "0"),
        kind: types[Math.floor(Math.random() * types.length)],
      });
    }, 1100);
    return () => clearInterval(t);
  }, [inView]);

  return (
    <div ref={ref}>
      <SimPanel
        title="streamvault / consumer"
        status={`${stats.received} received`}
        caption="A simulation of the consumer's behaviour with generated events, not live data."
        className="sim-dark"
      >
        <div className="sv-pipe" aria-hidden>
          {["API GW", "SQS", "Lambda", "DynamoDB"].map((s, i) => (
            <span key={s} className="sv-node" style={{ animationDelay: `${i * 0.275}s` }}>{s}</span>
          ))}
        </div>

        <ul className="sv-log">
          {events.map((e) => (
            <li key={e.key} className={`sv-row s-${e.status}`}>
              <span className="sv-id">#{e.id}</span>
              <span className="sv-type">{e.type}</span>
              <span className="sv-attempts">{e.poison && e.attempts > 0 ? `try ${e.attempts}/${MAX_ATTEMPTS}` : ""}</span>
              <span className="sv-status">{label[e.status]}</span>
            </li>
          ))}
          {events.length === 0 && <li className="sv-row sv-empty">Waiting for events…</li>}
        </ul>

        <div className="sv-stats">
          <div><b>{stats.stored}</b>stored</div>
          <div><b>{stats.retries}</b>retries</div>
          <div><b>{stats.dlq}</b>dead-lettered</div>
          <div><b>{stats.skipped}</b>dupes skipped</div>
        </div>

        <div className="sim-actions">
          <button className="sim-btn" disabled={poisonNext} onClick={() => dispatch({ type: "poison" })}>
            {poisonNext ? "Poison message queued…" : "Send a poison message"}
          </button>
          <button className="sim-btn ghost" onClick={() => dispatch({ type: "redeliver" })}>
            Redeliver an event
          </button>
        </div>
      </SimPanel>
    </div>
  );
}
