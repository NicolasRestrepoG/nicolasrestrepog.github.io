import { useState } from "react";
import { useMounted } from "../lib/hooks";

type Props = {
  rows: { before: string; after: string }[];
  beforeTitle: string;
  afterTitle: string;
};

// Side by side on desktop. On mobile a toggle shows one column at a time;
// without JS both columns are shown, one after the other.
export default function BeforeAfter({ rows, beforeTitle, afterTitle }: Props) {
  const mounted = useMounted();
  const [side, setSide] = useState<"before" | "after">("before");
  const hide = (s: "before" | "after") => (mounted && side !== s ? "max-md:hidden" : "");

  return (
    <div className="ba not-prose">
      {mounted && (
        <div className="ba-toggle md:hidden" role="group" aria-label="Show">
          {(["before", "after"] as const).map((s) => (
            <button key={s} type="button" aria-pressed={side === s} onClick={() => setSide(s)}>
              {s === "before" ? beforeTitle : afterTitle}
            </button>
          ))}
        </div>
      )}
      <div className="ba-grid">
        <p className={`ba-head order-1 md:order-0 ${hide("before")}`}>{beforeTitle}</p>
        <p className={`ba-head is-after order-3 md:order-0 ${hide("after")}`}>{afterTitle}</p>
        {rows.map((r, i) => [
          <p key={`b${i}`} className={`ba-cell order-2 md:order-0 ${hide("before")}`}>{r.before}</p>,
          <p key={`a${i}`} className={`ba-cell is-after order-4 md:order-0 ${hide("after")}`}>{r.after}</p>,
        ])}
      </div>
    </div>
  );
}
