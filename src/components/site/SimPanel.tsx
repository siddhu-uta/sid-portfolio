import type { ReactNode } from "react";

type Props = {
  title: string;
  status?: ReactNode;
  caption: string;
  children: ReactNode;
  className?: string;
};

export default function SimPanel({ title, status, caption, children, className = "" }: Props) {
  return (
    <figure className={`sim ${className}`}>
      <div className="sim-bar">
        <span className="sim-title">
          <i className="live-dot" aria-hidden /> {title}
        </span>
        {status && <span className="sim-status">{status}</span>}
      </div>
      <div className="sim-body">{children}</div>
      <figcaption className="sim-caption">{caption}</figcaption>
    </figure>
  );
}
