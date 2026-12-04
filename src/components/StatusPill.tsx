import { STATUS_TONE, type Status } from "../lib/status";

// React twin of StatusBadge.astro, for islands. Styles live in global.css.
export default function StatusPill({ status }: { status: Status }) {
  return <span className={`badge badge-${STATUS_TONE[status]}`}>{status}</span>;
}
