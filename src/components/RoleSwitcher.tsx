import { useState } from "react";
import { useMounted } from "../lib/hooks";

export type RoleView = {
  id: string;
  role: string;
  screen: string;
  items: { label: string; detail?: string; warn?: boolean }[];
};

type Props = { views: RoleView[]; patient: string };

function Card({ view, patient, id }: { view: RoleView; patient: string; id?: string }) {
  return (
    <div className="rs-card" id={id} role={id ? "region" : undefined} aria-live={id ? "polite" : undefined} aria-label={id ? `${view.role} view` : undefined}>
      <div className="rs-bar">
        <span className="font-sans text-[0.9375rem] font-semibold">{view.screen}</span>
        <span className="rs-tag">Synthetic data</span>
      </div>
      <div className="rs-patient">
        <span className="rs-avatar" aria-hidden="true">LG</span>
        <span>
          <span className="block font-sans text-[0.9375rem] font-medium">{patient}</span>
          <span className="mono text-muted">{view.role} view</span>
        </span>
      </div>
      <ul className="rs-items">
        {view.items.map((it) => (
          <li key={it.label} className={it.warn ? "is-warn" : undefined}>
            <span className="font-sans text-[0.9375rem]">{it.label}</span>
            {it.detail && <span className={`rs-detail${it.warn ? " is-warn" : ""}`}>{it.detail}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function RoleSwitcher({ views, patient }: Props) {
  const mounted = useMounted();
  const [active, setActive] = useState(views[0].id);

  if (!mounted) {
    return (
      <div className="rs not-prose grid gap-4 sm:grid-cols-2">
        {views.map((v) => (
          <Card key={v.id} view={v} patient={patient} />
        ))}
      </div>
    );
  }

  const view = views.find((v) => v.id === active)!;
  return (
    <div className="rs not-prose">
      <div className="seg" role="group" aria-label="Choose a role">
        {views.map((v) => (
          <button key={v.id} type="button" aria-pressed={v.id === active} aria-controls="rs-panel" onClick={() => setActive(v.id)}>
            {v.role}
          </button>
        ))}
      </div>
      <div className="mt-4 max-w-[34rem]">
        <Card view={view} patient={patient} id="rs-panel" />
      </div>
    </div>
  );
}
