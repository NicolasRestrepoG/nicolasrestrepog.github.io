import { sequence, type FlowNode } from "../../lib/diagram";
import type { FlowDiagramProps } from "../../components/FlowDiagram";

// ---------- How it's built: layered architecture ----------

export const osArchitecture: FlowDiagramProps = {
  id: "os-architecture",
  width: 720,
  height: 570,
  minWidth: 600,
  className: "wide",
  title: "BeatHub OS architecture, layer by layer",
  label:
    "Users reach an Angular app that calls one NestJS API; the API hands ML and AI requests to Helios, which pulls data from the warehouse and calls the Lens model and GPT models, while the API also reads the operational and app-data databases and the warehouse's gold layer.",
  caption:
    "BeatHub OS, layer by layer. Helios is where reliability lives today: it decides the path, orders the calls, combines several models when a request needs them, and returns one answer.",
  playLabel: "Follow a Lens request",
  bands: [
    { y: 0, h: 80, label: "Users" },
    { y: 90, h: 80, label: "Frontend", tech: "Angular · Azure App Service" },
    { y: 180, h: 110, label: "Backend", tech: "NestJS · Azure App Service" },
    { y: 300, h: 80, label: "Decoupled services", tech: "FastAPI · Azure App Service" },
    { y: 390, h: 80, label: "Intelligence", tech: "Azure ML · Azure AI Foundry" },
    { y: 480, h: 86, label: "Data", tech: "SQL · AWS" },
  ],
  nodes: [
    { id: "users", x: 260, y: 24, w: 200, h: 46, title: "7 companies", sub: "140+ monthly active users", tone: "muted" },
    { id: "fe", x: 210, y: 114, w: 300, h: 46, title: "Angular app", sub: "five sections · features granted per user" },
    {
      id: "api",
      x: 20,
      y: 204,
      w: 670,
      h: 74,
      title: "NestJS API",
      sub: [
        "sign-in: Microsoft Entra ID SSO, or username + password · OTP 2FA",
        "permissions per user and company · notifications and signals · audit log · module APIs",
      ],
    },
    { id: "helios", x: 260, y: 324, w: 260, h: 46, title: "Helios", sub: "ML/AI routing and orchestration", tone: "accent" },
    { id: "collab", x: 560, y: 324, w: 130, h: 46, title: "Audience Collab", sub: "survey app" },
    { id: "ml", x: 260, y: 414, w: 120, h: 46, title: "ML models", sub: "Lens" },
    { id: "gpt41", x: 410, y: 414, w: 135, h: 46, title: "GPT-4.1 mini", sub: "Lens analysis" },
    { id: "gpt51", x: 560, y: 414, w: 130, h: 46, title: "GPT-5.1", sub: "BeatHub AI" },
    { id: "opdb", x: 20, y: 504, w: 140, h: 46, title: "Operational DB", sub: "SQL" },
    { id: "appdb", x: 175, y: 504, w: 140, h: 46, title: "App-data DBs", sub: "SQL" },
    { id: "dw", x: 430, y: 504, w: 260, h: 46, title: "Data warehouse", sub: "Project Genesis · gold layer" },
  ],
  edges: [
    { id: "users-fe", from: "users", to: "fe", points: [[360, 70], [360, 114]], arrow: "both" },
    { id: "fe-api", from: "fe", to: "api", points: [[360, 160], [360, 204]], arrow: "both" },
    { id: "api-opdb", from: "api", to: "opdb", points: [[90, 278], [90, 504]], arrow: "both" },
    { id: "api-appdb", from: "api", to: "appdb", points: [[245, 278], [245, 504]], arrow: "both" },
    { id: "appdb-dw", from: "appdb", to: "dw", points: [[315, 527], [430, 527]], label: "feed", labelAt: [372, 520] },
    { id: "api-helios", from: "api", to: "helios", points: [[390, 278], [390, 324]], arrow: "both" },
    { id: "api-collab", from: "api", to: "collab", points: [[625, 278], [625, 324]], arrow: "both" },
    { id: "helios-ml", from: "helios", to: "ml", points: [[320, 370], [320, 414]], arrow: "both" },
    { id: "helios-gpt41", from: "helios", to: "gpt41", points: [[477, 370], [477, 414]], arrow: "both" },
    { id: "helios-gpt51", from: "helios", to: "gpt51", points: [[510, 370], [510, 393], [625, 393], [625, 414]], arrow: "both" },
    { id: "helios-dw", from: "helios", to: "dw", points: [[395, 370], [395, 487], [450, 487], [450, 504]], arrow: "both" },
    {
      id: "api-dw",
      from: "api",
      to: "dw",
      points: [[690, 250], [706, 250], [706, 527], [690, 527]],
      arrow: "both",
    },
  ],
  steps: [
    { edgeIds: ["users-fe"], caption: "A promoter clicks “Forecast” on an event." },
    { edgeIds: ["fe-api"], caption: "The Angular app calls the NestJS API, which checks the user's permissions." },
    { edgeIds: ["api-helios"], caption: "The API hands the request to Helios." },
    { edgeIds: ["helios-dw"], caption: "Helios identifies it as an ML request and pulls the event's features from the warehouse." },
    { edgeIds: ["helios-ml"], caption: "Helios calls the Lens model on Azure ML." },
    { edgeIds: ["helios-gpt41"], caption: "Helios sends the baseline and sales-adjusted curves to GPT-4.1 mini to explain what changed." },
    { edgeIds: ["helios", "api-helios"], back: ["api-helios"], caption: "Helios builds the charts and assembles one response the app understands." },
    { edgeIds: ["fe-api", "users-fe"], back: ["fe-api", "users-fe"], caption: "The promoter sees the forecast and recommended actions." },
  ],
};

// ---------- FacePass: sequence ----------

const facepassSeq = sequence({
  width: 760,
  lanes: [
    { id: "ticketing", title: "Ticketing" },
    { id: "integration", title: "Integration" },
    { id: "access", title: "Access control" },
    { id: "registry", title: "Face registry" },
    { id: "gate", title: "Gate" },
  ],
  messages: [
    { id: "f1", at: "ticketing", title: "ticket bought", sub: "or received" },
    { id: "f2", from: "ticketing", to: "integration", label: "webhook" },
    { id: "f3", from: "integration", to: "access", label: "ticket + holder" },
    { id: "f4", from: "access", to: "registry", label: "link face to ticket" },
    { id: "f5", at: "registry", title: "fan enrolls once", sub: "web app" },
    { id: "f6", from: "registry", to: "gate", label: "templates, pre-event" },
    { id: "f7", at: "gate", title: "match on device", sub: "no cloud call", accent: true },
    { id: "f8", at: "gate", title: "turnstile opens", sub: "<3 s · QR fallback" },
  ],
});

export const facepassFlow: FlowDiagramProps = {
  id: "facepass-flow",
  className: "wide",
  width: 760,
  height: facepassSeq.height,
  minWidth: 600,
  nodes: facepassSeq.nodes,
  edges: facepassSeq.edges,
  guides: facepassSeq.guides,
  title: "How a fan gets through a FacePass gate",
  label:
    "A ticket purchase triggers a webhook to access control, the fan enrolls their face once and it is linked to the ticket, face templates are sent to the gate before the event, and the gate matches the face on the device and opens the turnstile.",
  caption: "FacePass, from ticket to turnstile. Matching happens on the gate device, not in the cloud.",
  playLabel: "Follow a fan",
  steps: [
    { edgeIds: ["f1"], caption: "A fan buys or receives a ticket." },
    { edgeIds: ["f2", "f3"], caption: "A webhook sends the ticket and its current holder to access control." },
    { edgeIds: ["f4", "f5"], caption: "The fan enrolls once through a web app with biometric onboarding; their face is linked to the ticket." },
    { edgeIds: ["f6"], caption: "The face template is sent to the gate devices before the event." },
    { edgeIds: ["f7"], caption: "At the gate, the device matches the face locally, with no cloud call." },
    { edgeIds: ["f8"], caption: "The turnstile opens in under 3 seconds. A QR code still works on the same turnstile as a fallback." },
  ],
};

// ---------- BeatHub AI: before (free collaboration) ----------

const agentCenters: [number, number][] = [
  [220, 30],
  [363, 88],
  [308, 178],
  [132, 178],
  [77, 88],
];
const agents: FlowNode[] = agentCenters.map(([cx, cy], i) => ({
  id: `a${i}`,
  x: cx - 55,
  y: cy - 17,
  w: 110,
  h: 34,
  title: `Agent ${i + 1}`,
}));
const mesh = agentCenters.flatMap((a, i) =>
  agentCenters.slice(i + 1).map((b, j) => ({
    id: `m${i}-${i + j + 1}`,
    points: [a, b] as [number, number][],
    arrow: "none" as const,
    label: "?",
    labelAt: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 4] as [number, number],
  })),
);

export const aiBefore: FlowDiagramProps = {
  id: "ai-before",
  width: 440,
  height: 212,
  className: "fd-narrow",
  nodes: agents,
  edges: mesh,
  title: "BeatHub AI before: free collaboration",
  label: "Five agents connected to each other in a mesh, each deciding which other agent to ask and when.",
  caption: "Before: free collaboration. Agents decided among themselves who to ask and when. Answers weren't consistent.",
};

// ---------- BeatHub AI: after (coded handoffs, Nov 2026) ----------

export const aiAfter: FlowDiagramProps = {
  id: "ai-after",
  className: "wide",
  width: 720,
  height: 345,
  minWidth: 600,
  title: "BeatHub AI after: coded handoffs",
  label:
    "A question goes through a cache, then an input agent writes a standard plan, a coded orchestrator runs each step against the warehouse and the Lens API, and an output agent turns the results into a JSON response that BeatHub OS renders.",
  caption: "After: coded handoffs (November 2026). The orchestrator is code, not an agent.",
  playLabel: "Follow a question: “How is this event going, and how will it end?”",
  nodes: [
    { id: "q", x: 10, y: 20, w: 120, h: 52, title: "User question", tone: "muted" },
    { id: "cache", x: 160, y: 20, w: 110, h: 52, title: "Cache", sub: "hit → answer" },
    { id: "input", x: 300, y: 20, w: 180, h: 52, title: "Input agent", sub: "concert sales & marketing" },
    { id: "plan", x: 510, y: 20, w: 200, h: 52, title: "Plan", sub: "JSON: header + steps" },
    { id: "orch", x: 410, y: 136, w: 300, h: 60, title: "Coded orchestrator", sub: "runs the plan step by step", tone: "accent" },
    { id: "output", x: 10, y: 136, w: 190, h: 60, title: "Output agent", sub: ["analysis, insights,", "charts and layout"] },
    { id: "s1", x: 360, y: 260, w: 112, h: 58, title: "Warehouse", sub: ["how the event", "is selling"] },
    { id: "s2", x: 482, y: 260, w: 112, h: 58, title: "Warehouse", sub: ["similar events,", "same point"] },
    { id: "s3", x: 604, y: 260, w: 106, h: 58, title: "Lens API", sub: "forecast" },
    { id: "json", x: 10, y: 260, w: 140, h: 58, title: "JSON response" },
    { id: "render", x: 170, y: 260, w: 170, h: 58, title: "BeatHub OS", sub: "renders it", tone: "muted" },
  ],
  edges: [
    { id: "q-cache", from: "q", to: "cache", points: [[130, 46], [160, 46]] },
    { id: "cache-input", from: "cache", to: "input", points: [[270, 46], [300, 46]], label: "miss", labelAt: [285, 38] },
    { id: "input-plan", from: "input", to: "plan", points: [[480, 46], [510, 46]] },
    { id: "plan-orch", from: "plan", to: "orch", points: [[610, 72], [610, 136]] },
    { id: "orch-s1", from: "orch", to: "s1", points: [[416, 196], [416, 260]], arrow: "both" },
    { id: "orch-s2", from: "orch", to: "s2", points: [[538, 196], [538, 260]], arrow: "both" },
    { id: "orch-s3", from: "orch", to: "s3", points: [[657, 196], [657, 260]], arrow: "both" },
    { id: "orch-output", from: "orch", to: "output", points: [[410, 166], [200, 166]] },
    { id: "output-json", from: "output", to: "json", points: [[80, 196], [80, 260]] },
    { id: "json-render", from: "json", to: "render", points: [[150, 289], [170, 289]] },
    { id: "cache-hit", from: "cache", to: "render", points: [[215, 72], [215, 260]], dashed: true, label: "hit", labelAt: [224, 110], labelAnchor: "start" },
  ],
  texts: [
    { x: 600, y: 124, text: "Reliability lives here, in code.", anchor: "end", tone: "accent" },
    { x: 360, y: 338, text: "Cost: every new area needs more code between agents.", tone: "muted" },
  ],
  steps: [
    { edgeIds: ["q-cache"], caption: "The question reaches the cache. It hasn't been answered before, so it's a miss." },
    { edgeIds: ["cache-input"], caption: "The input agent, an expert in concert sales and marketing, reads the question." },
    { edgeIds: ["input-plan"], caption: "It writes a plan in a standard JSON format: a header and a list of steps." },
    { edgeIds: ["plan-orch"], caption: "The coded orchestrator takes the plan and runs it one step at a time." },
    { edgeIds: ["orch-s1"], caption: "Step 1: the warehouse returns how the event is selling." },
    { edgeIds: ["orch-s2"], caption: "Step 2: the warehouse returns similar events at the same point in their sales." },
    { edgeIds: ["orch-s3"], caption: "Step 3: the Lens API returns the forecast." },
    { edgeIds: ["orch-output"], caption: "The output agent analyzes the results and chooses the insights, charts and layout." },
    { edgeIds: ["output-json", "json-render"], caption: "It returns a JSON response, and BeatHub OS renders it." },
  ],
};

// ---------- Project Genesis: medallion ----------

const colX = [6, 136, 266, 396, 526, 656];
const W = 108;
const sources = ["ticketing", "ERP", "CRM", "payments", "point of sale"];
const consumers = [
  ["BeatHub OS", ""],
  ["Dashboards", ""],
  ["ML models", ""],
];

export const genesisMedallion: FlowDiagramProps = {
  id: "genesis-medallion",
  className: "wide",
  width: 770,
  height: 236,
  minWidth: 620,
  title: "Project Genesis medallion architecture",
  label:
    "Data flows from source systems into a raw bronze layer, a cleaned silver layer per source, a source-agnostic Silver BeatHub layer where each metric is calculated once, and a business-ready gold layer that feeds BeatHub OS, dashboards and ML models.",
  caption:
    "Project Genesis medallion architecture. The extra layer is what lets seven companies with different systems share one definition of every metric.",
  texts: [
    { x: colX[0], y: 22, text: "Sources", tone: "label" },
    { x: colX[1], y: 22, text: "Medallion layers", tone: "label" },
    { x: colX[5], y: 22, text: "Consumers", tone: "label" },
  ],
  nodes: [
    ...sources.map((s, i) => ({ id: `src${i}`, x: colX[0], y: 40 + i * 38, w: W, h: 30, title: s, tone: "note" as const })),
    { id: "bronze", x: colX[1], y: 40, w: W, h: 182, title: "Bronze", sub: ["raw,", "as received"] },
    { id: "silver", x: colX[2], y: 40, w: W, h: 182, title: "Silver", sub: ["cleaned and", "validated,", "per source"] },
    {
      id: "silverbh",
      x: colX[3],
      y: 40,
      w: W,
      h: 182,
      title: "Silver BeatHub",
      sub: ["source-agnostic", "one group-wide", "standard;", "each metric", "calculated once"],
      tone: "accent",
    },
    { id: "gold", x: colX[4], y: 40, w: W, h: 182, title: "Gold", sub: "business-ready" },
    ...consumers.map(([t], i) => ({ id: `out${i}`, x: colX[5], y: 40 + i * 66, w: W, h: 50, title: t, tone: "muted" as const })),
  ],
  edges: [
    ...sources.map((_, i) => ({ id: `e-src${i}`, points: [[colX[0] + W, 55 + i * 38], [colX[1], 55 + i * 38]] as [number, number][] })),
    { id: "b-s", points: [[colX[1] + W, 131], [colX[2], 131]] },
    { id: "s-sbh", points: [[colX[2] + W, 131], [colX[3], 131]] },
    { id: "sbh-g", points: [[colX[3] + W, 131], [colX[4], 131]], accent: true },
    ...consumers.map((_, i) => ({ id: `e-out${i}`, points: [[colX[4] + W, 65 + i * 66], [colX[5], 65 + i * 66]] as [number, number][] })),
  ],
};
