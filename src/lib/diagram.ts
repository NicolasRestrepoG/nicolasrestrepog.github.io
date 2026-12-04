// Shared types and layout helpers for the SVG diagrams (FlowDiagram and the static ones built on it).

export type Pt = [number, number];

export type FlowNode = {
  id: string;
  x: number;
  y: number;
  w: number;
  h?: number;
  title: string;
  sub?: string | string[];
  tone?: "accent" | "muted" | "note" | "ghost";
};

export type FlowEdge = {
  id: string;
  from?: string;
  to?: string;
  /** Explicit path. Without it the edge is routed between `from` and `to`. */
  points?: Pt[];
  /** Force a straight vertical edge at this x (for stacked nodes that overlap horizontally). */
  x?: number;
  arrow?: "end" | "both" | "none";
  dashed?: boolean;
  accent?: boolean;
  label?: string;
  labelAt?: Pt;
  labelAnchor?: "start" | "middle" | "end";
};

export type FlowBand = {
  x?: number;
  y: number;
  w?: number;
  h: number;
  label: string;
  tech?: string;
  accent?: boolean;
};

export type FlowText = {
  x: number;
  y: number;
  text: string;
  anchor?: "start" | "middle" | "end";
  tone?: "accent" | "muted" | "label";
};

export type FlowGuide = { x1: number; y1: number; x2: number; y2: number };

export type FlowStep = {
  /** Edge ids (or node ids) lit during this step. */
  edgeIds: string[];
  caption: string;
  /** Edges travelled against their drawn direction during this step. */
  back?: string[];
};

export const NODE_H = 48;

const nh = (n: FlowNode) => n.h ?? NODE_H;

/** Orthogonal route between two boxes: vertical if one is above the other, horizontal otherwise. */
export function route(a: FlowNode, b: FlowNode, x?: number): Pt[] {
  const acx = a.x + a.w / 2;
  const bcx = b.x + b.w / 2;
  const acy = a.y + nh(a) / 2;
  const bcy = b.y + nh(b) / 2;

  if (b.y >= a.y + nh(a)) {
    const x1 = x ?? acx;
    const x2 = x ?? bcx;
    const y1 = a.y + nh(a);
    const y2 = b.y;
    if (x1 === x2) return [[x1, y1], [x2, y2]];
    const my = (y1 + y2) / 2;
    return [[x1, y1], [x1, my], [x2, my], [x2, y2]];
  }
  if (a.y >= b.y + nh(b)) return route(b, a, x).reverse();

  const right = b.x >= a.x + a.w;
  const x1 = right ? a.x + a.w : a.x;
  const x2 = right ? b.x : b.x + b.w;
  if (acy === bcy) return [[x1, acy], [x2, bcy]];
  const mx = (x1 + x2) / 2;
  return [[x1, acy], [mx, acy], [mx, bcy], [x2, bcy]];
}

export function edgePoints(e: FlowEdge, byId: Map<string, FlowNode>): Pt[] {
  if (e.points) return e.points;
  const a = e.from ? byId.get(e.from) : undefined;
  const b = e.to ? byId.get(e.to) : undefined;
  if (!a || !b) throw new Error(`Edge ${e.id} needs points or valid from/to`);
  return route(a, b, e.x);
}

// ---------- Sequence (swimlane) layout ----------

export type Lane = { id: string; title: string; sub?: string };
export type Message =
  | { id: string; from: string; to: string; label: string; accent?: boolean }
  | { id: string; at: string; title: string; sub?: string; accent?: boolean };

/**
 * Lays out a sequence diagram: lane headers across the top, a dashed lifeline per lane,
 * and one row per message (an arrow between lanes, or a note box on a single lane).
 */
export function sequence(opts: { lanes: Lane[]; messages: Message[]; width: number; rowH?: number }) {
  const { lanes, messages, width, rowH = 46 } = opts;
  const m = 16;
  const span = (width - 2 * m) / lanes.length;
  const cx = new Map(lanes.map((l, i) => [l.id, m + span * (i + 0.5)]));
  const headW = Math.min(span - 14, 170);
  const top = 82;

  const nodes: FlowNode[] = lanes.map((l) => ({
    id: `lane-${l.id}`,
    x: cx.get(l.id)! - headW / 2,
    y: 8,
    w: headW,
    h: 52,
    title: l.title,
    sub: l.sub,
    tone: "muted",
  }));
  const edges: FlowEdge[] = [];

  messages.forEach((msg, i) => {
    const y = top + i * rowH + rowH / 2;
    if ("at" in msg) {
      const w = Math.min(span - 12, 190);
      const h = msg.sub ? 38 : 28;
      nodes.push({
        id: msg.id,
        x: cx.get(msg.at)! - w / 2,
        y: y - h / 2,
        w,
        h,
        title: msg.title,
        sub: msg.sub,
        tone: msg.accent ? "accent" : "note",
      });
    } else {
      const x1 = cx.get(msg.from)!;
      const x2 = cx.get(msg.to)!;
      const dir = Math.sign(x2 - x1);
      edges.push({
        id: msg.id,
        points: [[x1 + dir * 3, y + 6], [x2 - dir * 3, y + 6]],
        accent: msg.accent,
        label: msg.label,
        labelAt: [(x1 + x2) / 2, y - 2],
      });
    }
  });

  const height = top + messages.length * rowH + 14;
  const guides: FlowGuide[] = lanes.map((l) => ({ x1: cx.get(l.id)!, y1: 60, x2: cx.get(l.id)!, y2: height - 6 }));
  return { nodes, edges, guides, height };
}
