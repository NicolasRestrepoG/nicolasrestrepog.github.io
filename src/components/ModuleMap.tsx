import { useCallback, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import StatusPill from "./StatusPill";
import { useMounted } from "../lib/hooks";
import type { OsModule, OsSection } from "../data/os-modules";
import type { Status } from "../lib/status";

type Props = {
  sections: OsSection[];
  path: { label: string; modules: string[]; status: Status; note?: string }[];
};

type Mode = "section" | "event";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export default function ModuleMap({ sections, path }: Props) {
  const mounted = useMounted();
  const [mode, setMode] = useState<Mode>("section");
  const [selected, setSelected] = useState<string | null>(null);
  const [open, setOpen] = useState<Set<string>>(() => new Set([sections[0]?.id]));
  const [line, setLine] = useState<string>("");
  const gridRef = useRef<HTMLDivElement>(null);
  const cards = useRef(new Map<string, HTMLButtonElement>());
  const panelHeads = useRef<HTMLHeadingElement[]>([]);
  const returnFocus = useRef<string | null>(null);

  const all = sections.flatMap((s) => s.modules);
  const byId = new Map(all.map((m) => [m.id, m]));
  const stepsFor = new Map<string, number[]>();
  path.forEach((p, i) => p.modules.forEach((id) => stepsFor.set(id, [...(stepsFor.get(id) ?? []), i + 1])));
  const following = mode === "event";
  const current = selected ? byId.get(selected) : undefined;

  // Draw the event path through the cards (desktop only; hidden by CSS on small screens).
  const measure = useCallback(() => {
    const grid = gridRef.current;
    if (!grid || !following) return setLine("");
    const box = grid.getBoundingClientRect();
    const pts = path.map((p) => {
      const rects = p.modules.map((id) => cards.current.get(id)?.getBoundingClientRect()).filter(Boolean) as DOMRect[];
      const x = rects.reduce((a, r) => a + r.left + r.width / 2, 0) / rects.length - box.left;
      const y = rects.reduce((a, r) => a + r.top + r.height / 2, 0) / rects.length - box.top;
      return `${Math.round(x)},${Math.round(y)}`;
    });
    setLine(pts.join(" "));
  }, [following, path]);

  useIsoLayoutEffect(() => {
    if (!mounted) return;
    measure();
    const ro = new ResizeObserver(measure);
    if (gridRef.current) ro.observe(gridRef.current);
    return () => ro.disconnect();
  }, [mounted, measure, selected]);

  // Move focus into the panel when a module is opened.
  useEffect(() => {
    if (!selected) return;
    const visible = panelHeads.current.find((h) => h && h.offsetParent !== null);
    visible?.focus();
  }, [selected]);

  function select(id: string) {
    returnFocus.current = id;
    setSelected((s) => (s === id ? null : id));
  }
  function close() {
    const back = returnFocus.current ?? selected;
    setSelected(null);
    if (back) requestAnimationFrame(() => cards.current.get(back)?.focus());
  }
  function onKeyDown(e: KeyboardEvent) {
    if (e.key === "Escape" && selected) {
      e.preventDefault();
      close();
    }
  }
  function toggleSection(id: string) {
    setOpen((o) => {
      const n = new Set(o);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  }

  if (!mounted) return <StaticMap sections={sections} />;

  panelHeads.current = [];
  const panel = (m: OsModule, cls: string) => (
    <section
      id={`mm-panel-${m.id}`}
      className={`mm-panel ${cls}`}
      aria-labelledby={`mm-panel-h-${m.id}-${cls.includes("md:hidden") ? "m" : "d"}`}
    >
      <div className="flex items-start justify-between gap-3">
        <h3
          id={`mm-panel-h-${m.id}-${cls.includes("md:hidden") ? "m" : "d"}`}
          tabIndex={-1}
          ref={(el) => {
            if (el) panelHeads.current.push(el);
          }}
          className="font-sans text-lg font-semibold tracking-tight outline-offset-4"
        >
          {m.name}
        </h3>
        <button type="button" onClick={close} className="mm-close" aria-label={`Close ${m.name} details`}>
          ✕
        </button>
      </div>
      <dl className="mt-3 space-y-3 text-[0.9375rem] leading-relaxed">
        <div>
          <dt className="label">What it does</dt>
          <dd className="mt-1">{m.what}</dd>
          {m.groups && (
            <dd className="mt-2">
              <ul className="space-y-1.5">
                {m.groups.map((g) => (
                  <li key={g.name}>
                    <span className="font-sans font-semibold">{g.name}:</span> {g.text}
                  </li>
                ))}
              </ul>
            </dd>
          )}
        </div>
        {m.who && (
          <div>
            <dt className="label">Who uses it</dt>
            <dd className="mt-1">{m.who}</dd>
          </div>
        )}
        <div>
          <dt className="label">Status</dt>
          <dd className="mt-1.5">
            <StatusPill status={m.status} />
            {m.statusNote && <span className="ml-2 text-muted">{m.statusNote}</span>}
          </dd>
        </div>
      </dl>
      {m.link && (
        <a href={m.link} className="mono mt-4 inline-block">
          Read the case study ↓
        </a>
      )}
    </section>
  );

  return (
    <div className="mm not-prose wide" onKeyDown={onKeyDown}>
      <div className="seg mb-5" role="group" aria-label="View">
        <button type="button" aria-pressed={mode === "section"} onClick={() => setMode("section")}>
          By section
        </button>
        <button type="button" aria-pressed={mode === "event"} onClick={() => setMode("event")}>
          Follow an event
        </button>
      </div>

      <div className="md:grid md:grid-cols-[minmax(0,1fr)_17rem] md:gap-6">
        <div ref={gridRef} className="relative grid gap-3 md:grid-cols-5">
          {following && line && (
            <svg className="mm-path pointer-events-none absolute inset-0 hidden h-full w-full md:block" aria-hidden="true">
              <polyline points={line} />
            </svg>
          )}
          {sections.map((s) => {
            const expanded = following || open.has(s.id);
            const sectionInPath = s.modules.some((m) => stepsFor.has(m.id));
            return (
              <div key={s.id} className={`mm-col${following && !sectionInPath ? " is-dim" : ""}`}>
                <h3 className="hidden md:block label mb-3 min-h-[2.4em]">{s.name}</h3>
                <h3 className="md:hidden">
                  <button
                    type="button"
                    className="mm-acc"
                    aria-expanded={expanded}
                    aria-controls={`mm-sec-${s.id}`}
                    onClick={() => toggleSection(s.id)}
                    disabled={following}
                  >
                    <span>{s.name}</span>
                    <span className="mono text-muted">
                      {s.modules.length} {s.modules.length === 1 ? "module" : "modules"} <span aria-hidden="true">{expanded ? "−" : "+"}</span>
                    </span>
                  </button>
                </h3>
                <ul id={`mm-sec-${s.id}`} className={`space-y-2 ${expanded ? "" : "max-md:hidden"}`}>
                  {s.modules.map((m) => {
                    const steps = stepsFor.get(m.id);
                    const dim = following && !steps;
                    return (
                      <li key={m.id}>
                        <button
                          type="button"
                          ref={(el) => {
                            if (el) cards.current.set(m.id, el);
                          }}
                          className={`mm-card${selected === m.id ? " is-selected" : ""}${dim ? " is-dim" : ""}`}
                          aria-expanded={selected === m.id}
                          aria-controls={`mm-panel-${m.id}`}
                          onClick={() => select(m.id)}
                        >
                          <span className="block font-semibold leading-tight">{m.name}</span>
                          <span className="mt-1.5 flex flex-wrap items-center gap-1.5">
                            <StatusPill status={m.status} />
                            {following &&
                              steps?.map((n) => (
                                <span key={n} className="mm-step" aria-label={`step ${n}`}>
                                  {n}
                                </span>
                              ))}
                          </span>
                        </button>
                        {selected === m.id && panel(m, "mt-2 md:hidden")}
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="hidden md:block">
          <div className="sticky top-20">
            {current ? (
              panel(current, "")
            ) : (
              <p className="mm-hint">Select a module to see what it does, who uses it and its status.</p>
            )}
          </div>
        </div>
      </div>

      {following && (
        <div className="mt-6">
          <p className="text-[0.9375rem] italic text-muted">
            The life of an event in BeatHub OS. Some steps are live; others are in progress or planned to complete the cycle.
          </p>
          <ol className="mm-steps mt-3">
            {path.map((p, i) => (
              <li key={i}>
                <span>{p.label}</span> <StatusPill status={p.status} />
                {p.note && <span className="text-muted"> · {p.note}</span>}
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}

function StaticMap({ sections }: { sections: OsSection[] }) {
  return (
    <div className="mm not-prose wide grid gap-x-10 gap-y-8 md:grid-cols-2">
      {sections.map((s) => (
        <div key={s.id}>
          <h3 className="label mb-3">{s.name}</h3>
          <ul className="space-y-3">
            {s.modules.map((m) => (
              <li key={m.id} className="text-[0.9375rem] leading-relaxed">
                <span className="font-sans font-semibold">{m.name}</span> <StatusPill status={m.status} />
                <br />
                {m.what}
                {m.groups && <> {m.groups.map((g) => g.name).join(", ")}.</>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
