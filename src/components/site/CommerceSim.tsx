import { useCallback, useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import SimPanel from "./SimPanel";

const products = [
  { id: "p-101", name: "Field Jacket", price: 128 },
  { id: "p-204", name: "Canvas Tote", price: 34 },
  { id: "p-317", name: "Trail Runner", price: 96 },
];

type Line = { key: number; lane: "req" | "evt"; text: string; tag: string };

export default function CommerceSim() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [lines, setLines] = useState<Line[]>([]);
  const [totals, setTotals] = useState({ orders: 0, revenue: 0, hits: 0, reads: 0 });
  const [pulse, setPulse] = useState<string | null>(null);
  const cache = useRef(new Set<string>());
  const seq = useRef(0);
  const lastManual = useRef(0);
  const timers = useRef<number[]>([]);

  const push = useCallback((lane: Line["lane"], text: string, tag: string) => {
    setLines((prev) => [{ key: seq.current++, lane, text, tag }, ...prev].slice(0, 6));
  }, []);

  const buy = useCallback(
    (index: number) => {
      const p = products[index];
      const hit = cache.current.has(p.id);
      cache.current.add(p.id);
      const orderId = 1040 + seq.current;
      setPulse(p.id);
      push("req", `GET /products/${p.id}`, hit ? "cache HIT" : "cache MISS");
      setTotals((t) => ({ ...t, reads: t.reads + 1, hits: t.hits + (hit ? 1 : 0) }));

      const later = (ms: number, fn: () => void) => {
        timers.current.push(window.setTimeout(fn, ms));
      };
      later(350, () => push("req", `POST /orders #${orderId}`, "201"));
      later(800, () => push("evt", "order.created", "kafka"));
      later(1200, () => push("evt", "inventory.reserved", "kafka"));
      later(1650, () => {
        push("evt", "analytics.updated", "consumer");
        setTotals((t) => ({ ...t, orders: t.orders + 1, revenue: t.revenue + p.price }));
        setPulse(null);
      });
    },
    [push],
  );

  useEffect(() => {
    if (!inView) return;
    const t = setInterval(() => {
      if (Date.now() - lastManual.current < 7000) return;
      buy(Math.floor(Math.random() * products.length));
    }, 3600);
    return () => clearInterval(t);
  }, [inView, buy]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const hitRate = totals.reads ? Math.round((totals.hits / totals.reads) * 100) : 0;

  return (
    <div ref={ref}>
      <SimPanel
        title="commerce-engine / storefront"
        status="click to buy"
        caption="A simulation of the request path and event flow with example products, not live data."
        className="sim-light"
      >
        <div className="ce-shop">
          {products.map((p, i) => (
            <button
              key={p.id}
              className={`ce-item ${pulse === p.id ? "busy" : ""}`}
              onClick={() => {
                lastManual.current = Date.now();
                buy(i);
              }}
            >
              <span className="ce-thumb" aria-hidden><i /></span>
              <span className="ce-name">{p.name}</span>
              <span className="ce-price">${p.price}</span>
              <span className="ce-buy">Buy</span>
            </button>
          ))}
        </div>

        <div className="ce-lanes">
          <p className="ce-lane-label"><span>Request path</span><span>Off the request path</span></p>
          <ul className="ce-log">
            {lines.map((l) => (
              <li key={l.key} className={`ce-line ${l.lane}`}>
                <span>{l.text}</span>
                <em>{l.tag}</em>
              </li>
            ))}
            {lines.length === 0 && <li className="ce-line empty">Place an order to watch it flow.</li>}
          </ul>
        </div>

        <div className="ce-tiles">
          <div><b>{totals.orders}</b>orders</div>
          <div><b>${totals.revenue}</b>revenue</div>
          <div><b>{hitRate}%</b>cache hit rate</div>
        </div>
      </SimPanel>
    </div>
  );
}
