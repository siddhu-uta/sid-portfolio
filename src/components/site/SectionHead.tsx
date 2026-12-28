import type { ReactNode } from "react";

export default function SectionHead({ left, right, title }: { left: string; right: string; title?: ReactNode }) {
  return (
    <header className="shead">
      <div className="shead-rule">
        <span>{left}</span>
        <span>{right}</span>
      </div>
      {title && <h2 className="display shead-title">{title}</h2>}
    </header>
  );
}
