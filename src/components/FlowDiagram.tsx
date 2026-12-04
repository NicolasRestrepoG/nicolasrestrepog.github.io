import { useEffect, useMemo, useState } from "react";
import {
  edgePoints,
  NODE_H,
  type FlowBand,
  type FlowEdge,
  type FlowGuide,
  type FlowNode,
  type FlowStep,
  type FlowText,
  type Pt,
} from "../lib/diagram";
import { useMounted, useReducedMotion } from "../lib/hooks";

export type FlowDiagramProps = {
  id: string;
  width: number;
  height: number;
  nodes: FlowNode[];
  edges: FlowEdge[];
  bands?: FlowBand[];
  guides?: FlowGuide[];
  texts?: FlowText[];
  steps?: FlowStep[];
  /** SVG <title>. */
  title: string;
  /** One-sentence description of the flow (aria-label). */
  label: string;
  caption: string;
  playLabel?: string;
  /** Below this rendered width the diagram scrolls sideways instead of shrinking. */
  minWidth?: number;
  className?: string;
};

const STEP_MS = 1400;
const toStr = (pts: Pt[]) => pts.map(([x, y]) => `${x},${y}`).join(" ");

export default function FlowDiagram(props: FlowDiagramProps) {
  const { id, width, height, nodes, edges, bands = [], guides = [], texts = [], steps = [], title, label, caption } = props;
  const mounted = useMounted();
  const reduced = useReducedMotion();
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const last = steps.length - 1;
  const interactive = mounted && steps.length > 0;

  const byId = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);
  const paths = useMemo(() => new Map(edges.map((e) => [e.id, edgePoints(e, byId)])), [edges, byId]);
  const edgeById = useMemo(() => new Map(edges.map((e) => [e.id, e])), [edges]);

  useEffect(() => {
    if (!playing) return;
    if (step >= last) {
      setPlaying(false);
      return;
    }
    const t = setTimeout(() => setStep((s) => s + 1), step < 0 ? 0 : STEP_MS);
    return () => clearTimeout(t);
  }, [playing, step, last]);

  useEffect(() => {
    if (reduced) setPlaying(false);
  }, [reduced]);

  const current = step >= 0 ? steps[step] : undefined;
  const currentIds = new Set(current?.edgeIds ?? []);
  const doneIds = new Set(steps.slice(0, Math.max(step, 0)).flatMap((s) => s.edgeIds));
  const litNodes = new Set<string>();
  for (const sid of currentIds) {
    if (byId.has(sid)) litNodes.add(sid);
    const e = edgeById.get(sid);
    if (e?.from) litNodes.add(e.from);
    if (e?.to) litNodes.add(e.to);
  }

  const head = `${id}-head`;
  const headAccent = `${id}-head-accent`;

  function togglePlay() {
    if (playing) return setPlaying(false);
    if (step >= last) setStep(-1);
    setPlaying(true);
  }
  const go = (s: number) => {
    setPlaying(false);
    setStep(Math.min(Math.max(s, -1), last));
  };

  return (
    <figure className={`fd not-prose ${props.className ?? ""}`} id={id}>
      <div className="fd-canvas">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={label}
          style={props.minWidth ? { minWidth: props.minWidth } : undefined}
        >
          <title>{title}</title>
          <defs>
            {[
              [head, "fd-head"],
              [headAccent, "fd-head is-accent"],
            ].map(([mid, cls]) => (
              <marker key={mid} id={mid} viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
                <path d="M0,1 L10,5 L0,9 z" className={cls} />
              </marker>
            ))}
          </defs>

          {bands.map((b, i) => {
            const x = b.x ?? 0;
            const w = b.w ?? width;
            return (
              <rect key={`b${i}`} x={x} y={b.y} width={w} height={b.h} rx="6" className={`fd-band${b.accent ? " is-accent" : ""}`} />
            );
          })}

          {guides.map((g, i) => (
            <line key={`g${i}`} x1={g.x1} y1={g.y1} x2={g.x2} y2={g.y2} className="fd-guide" />
          ))}

          {edges.map((e) => {
            const pts = paths.get(e.id)!;
            const done = doneIds.has(e.id) && !currentIds.has(e.id);
            const accent = e.accent || done;
            const arrow = e.arrow ?? "end";
            const marker = `url(#${accent ? headAccent : head})`;
            return (
              <polyline
                key={e.id}
                points={toStr(pts)}
                className={`fd-edge${e.dashed ? " is-dashed" : ""}${e.accent ? " is-accent" : ""}${done ? " is-done" : ""}`}
                markerEnd={arrow !== "none" ? marker : undefined}
                markerStart={arrow === "both" ? marker : undefined}
              />
            );
          })}

          {current &&
            current.edgeIds
              .filter((eid) => paths.has(eid))
              .map((eid) => {
                const pts = paths.get(eid)!;
                const back = current.back?.includes(eid);
                return (
                  <polyline
                    key={`${step}-${eid}`}
                    points={toStr(back ? [...pts].reverse() : pts)}
                    pathLength={1}
                    className="fd-flow"
                    markerEnd={`url(#${headAccent})`}
                  />
                );
              })}

          {bands.map((b, i) => {
            const x = b.x ?? 0;
            const w = b.w ?? width;
            return (
              <g key={`bl${i}`}>
                {/* Background plates keep edges from running through the labels (mono: ~0.66em per char). */}
                <rect x={x + 8} y={b.y + 6} width={b.label.length * 6.95 + 8} height={16} className="fd-band-plate" />
                <text x={x + 12} y={b.y + 17} className="fd-band-label">{b.label}</text>
                {b.tech && (
                  <>
                    <rect x={x + w - 28 - b.tech.length * 6.35} y={b.y + 6} width={b.tech.length * 6.35 + 8} height={16} className="fd-band-plate" />
                    <text x={x + w - 24} y={b.y + 17} textAnchor="end" className="fd-band-tech">{b.tech}</text>
                  </>
                )}
              </g>
            );
          })}

          {edges
            .filter((e) => e.label)
            .map((e) => {
              const pts = paths.get(e.id)!;
              const [lx, ly] = e.labelAt ?? [(pts[0][0] + pts[pts.length - 1][0]) / 2, (pts[0][1] + pts[pts.length - 1][1]) / 2 - 6];
              return (
                <text key={`l-${e.id}`} x={lx} y={ly} textAnchor={e.labelAnchor ?? "middle"} className={`fd-edge-label${currentIds.has(e.id) ? " is-lit" : ""}`}>
                  {e.label}
                </text>
              );
            })}

          {nodes.map((n) => {
            const h = n.h ?? NODE_H;
            const cx = n.x + n.w / 2;
            const subs = n.sub ? [n.sub].flat() : [];
            const small = n.tone === "note";
            const lineH = 14;
            const titleY = n.y + h / 2 + (small ? 4 : 5) - (subs.length * lineH) / 2;
            return (
              <g key={n.id} className={`fd-node${n.tone ? ` is-${n.tone}` : ""}${litNodes.has(n.id) ? " is-lit" : ""}`}>
                <rect x={n.x} y={n.y} width={n.w} height={h} rx="5" />
                <text x={cx} y={titleY} textAnchor="middle" className="fd-title">{n.title}</text>
                {subs.map((s, i) => (
                  <text key={i} x={cx} y={titleY + (small ? 14 : 16) + i * lineH} textAnchor="middle" className="fd-sub">{s}</text>
                ))}
              </g>
            );
          })}

          {texts.map((t, i) => (
            <text key={`t${i}`} x={t.x} y={t.y} textAnchor={t.anchor ?? "start"} className={`fd-text is-${t.tone ?? "muted"}`}>
              {t.text}
            </text>
          ))}
        </svg>
      </div>
      {props.minWidth && (
        <p className="fd-scroll-hint" aria-hidden="true">
          Scroll sideways to see the whole diagram →
        </p>
      )}

      {interactive && (
        <div className="fd-controls">
          {!reduced && (
            <button type="button" className="fd-btn is-primary" onClick={togglePlay} aria-pressed={playing}>
              <span aria-hidden="true">{playing ? "❚❚" : "▶"}</span> {playing ? "Pause" : props.playLabel ?? "Play"}
            </button>
          )}
          <button type="button" className="fd-btn" onClick={() => go(step - 1)} disabled={step <= 0} aria-label="Previous step">
            ← Prev
          </button>
          <button type="button" className="fd-btn" onClick={() => go(step + 1)} disabled={step >= last} aria-label="Next step">
            Next →
          </button>
          <button type="button" className="fd-btn" onClick={() => go(-1)} disabled={step < 0} aria-label="Reset">
            Reset
          </button>
          <span className="fd-counter mono" aria-hidden="true">
            {step >= 0 ? step + 1 : 0} / {steps.length}
          </span>
        </div>
      )}

      {interactive && (
        <p className="fd-caption-live" aria-live="polite">
          {current ? (
            <>
              <span className="mono">{step + 1} / {steps.length}</span> {current.caption}
            </>
          ) : (
            <span className="text-muted">{reduced ? "Use Next to step through the flow." : "Press play, or step through with Next."}</span>
          )}
        </p>
      )}

      {steps.length > 0 && (
        <ol className="fd-steps">
          {steps.map((s, i) => (
            <li key={i} className={i === step ? "is-current" : i < step ? "is-done" : undefined} aria-current={i === step ? "step" : undefined}>
              {s.caption}
            </li>
          ))}
        </ol>
      )}

      <figcaption className="fd-figcaption">{caption}</figcaption>
    </figure>
  );
}
