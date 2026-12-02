
export type Box = { x: number; y: number; w: number; h?: number; title: string; sub?: string; accent?: boolean };
export type Arrow = { points: [number, number][]; dashed?: boolean; both?: boolean };
export type Label = { x: number; y: number; text: string; anchor?: "start" | "middle" | "end" };

export type DiagramSpec = {
  id: string;
  width: number;
  height: number;
  boxes: Box[];
  arrows: Arrow[];
  labels?: Label[];
  alt: string;
  caption: string;
};

const H = 54;

export const beathubOs: DiagramSpec = {
  id: "d-beathub-os",
  width: 680,
  height: 400,
  boxes: [
    { x: 40, y: 20, w: 186, title: "Angular web app", sub: "modules + admin console" },
    { x: 247, y: 20, w: 186, title: "Microsoft Entra ID", sub: "single sign-on + 2FA" },
    { x: 454, y: 20, w: 186, title: "External APIs", sub: "ERP, ticketing, data" },
    { x: 40, y: 120, w: 600, title: "NestJS API", sub: "business logic, access control, full audit", accent: true },
    { x: 40, y: 220, w: 186, title: "Services", sub: "notifications, signals" },
    { x: 247, y: 220, w: 186, title: "Operational DB", sub: "SQL" },
    { x: 454, y: 220, w: 186, title: "App-data DBs", sub: "SQL, one per app" },
    { x: 247, y: 320, w: 393, title: "Data warehouse", sub: "Project Genesis · analytics, ML, AI" },
  ],
  arrows: [
    { points: [[133, 20 + H], [133, 120]], both: true },
    { points: [[340, 20 + H], [340, 120]], both: true },
    { points: [[547, 20 + H], [547, 120]], both: true },
    { points: [[133, 120 + H], [133, 220]], both: true },
    { points: [[340, 120 + H], [340, 220]], both: true },
    { points: [[547, 120 + H], [547, 220]], both: true },
    { points: [[547, 220 + H], [547, 320]] },
    { points: [[340, 220 + H], [340, 320]], dashed: true },
  ],
  alt: "The Angular web app, Entra ID sign-in and external APIs all talk to a single NestJS API, which uses supporting services, an operational database and per-app databases; the app databases feed the group's data warehouse.",
  caption: "BeatHub OS, high level. One API in the middle; app data flows on to the warehouse that powers analytics and ML.",
};

export const lens: DiagramSpec = {
  id: "d-lens",
  width: 680,
  height: 230,
  boxes: [
    { x: 20, y: 20, w: 180, title: "Sources", sub: "sales, macro, artists" },
    { x: 250, y: 20, w: 180, title: "Warehouse", sub: "Project Genesis" },
    { x: 480, y: 20, w: 180, title: "Features", sub: "behavior, signals" },
    { x: 480, y: 150, w: 180, title: "CatBoost model", sub: "final sales + revenue", accent: true },
    { x: 250, y: 150, w: 180, title: "AI analysis", sub: "recommended actions" },
    { x: 20, y: 150, w: 180, title: "Dashboard", sub: "two clicks" },
  ],
  arrows: [
    { points: [[200, 47], [250, 47]] },
    { points: [[430, 47], [480, 47]] },
    { points: [[570, 20 + H], [570, 150]] },
    { points: [[480, 177], [430, 177]] },
    { points: [[250, 177], [200, 177]] },
  ],
  alt: "Sales, macroeconomic, artist and industry data land in the warehouse, become model features, feed a CatBoost forecast, are summarized by an AI analysis step and shown on a dashboard.",
  caption: "BeatHub Lens pipeline, from raw sources to a two-click forecast.",
};

export const alpr: DiagramSpec = {
  id: "d-alpr",
  width: 680,
  height: 320,
  labels: [
    { x: 20, y: 26, text: "SOURCE · CHINA" },
    { x: 250, y: 26, text: "MODEL" },
    { x: 480, y: 26, text: "TARGET · COLOMBIA" },
  ],
  boxes: [
    { x: 20, y: 40, w: 180, title: "CCPD", sub: "large, labeled" },
    { x: 250, y: 40, w: 180, title: "Detector", sub: "CNN, from scratch" },
    { x: 250, y: 140, w: 180, title: "Recognizer", sub: "characters + format" },
    { x: 480, y: 40, w: 180, title: "Colombian plates", sub: "small dataset" },
    { x: 480, y: 140, w: 180, title: "Adaptation", sub: "new charset + format", accent: true },
    { x: 250, y: 240, w: 180, title: "DIVIPOLA check", sub: "municipality on plate" },
    { x: 480, y: 240, w: 180, title: "Evaluation", sub: "gap at each stage" },
  ],
  arrows: [
    { points: [[200, 67], [250, 67]] },
    { points: [[340, 40 + H], [340, 140]] },
    { points: [[430, 167], [480, 167]] },
    { points: [[570, 40 + H], [570, 140]] },
    { points: [[570, 140 + H], [570, 240]] },
    { points: [[430, 267], [480, 267]] },
    { points: [[480, 67], [430, 67]], dashed: true },
  ],
  alt: "A detector and recognizer are trained on the Chinese CCPD dataset, then adapted with a small set of Colombian plates; results are validated against DIVIPOLA municipality names and evaluated stage by stage.",
  caption: "ALPR domain-shift setup. Dashed: detection tested directly on Colombian plates, before any adaptation.",
};

export const healthApp: DiagramSpec = {
  id: "d-health",
  width: 680,
  height: 290,
  boxes: [
    { x: 130, y: 20, w: 200, title: "Web apps", sub: "React" },
    { x: 350, y: 20, w: 200, title: "Mobile app", sub: "React Native · Expo" },
    { x: 20, y: 120, w: 640, title: "NestJS microservices", sub: "six stakeholder views", accent: true },
    { x: 20, y: 220, w: 148, title: "AI agents", sub: "agent layer" },
    { x: 184, y: 220, w: 148, title: "Data", sub: "patient-owned" },
    { x: 348, y: 220, w: 148, title: "Integrations", sub: "providers, APIs" },
    { x: 512, y: 220, w: 148, title: "Async", sub: "audit, sync" },
  ],
  arrows: [
    { points: [[230, 20 + H], [230, 120]], both: true },
    { points: [[450, 20 + H], [450, 120]], both: true },
    { points: [[94, 120 + H], [94, 220]], both: true },
    { points: [[258, 120 + H], [258, 220]], both: true },
    { points: [[422, 120 + H], [422, 220]], both: true },
    { points: [[586, 120 + H], [586, 220]], both: true },
  ],
  alt: "React web apps and a React Native mobile app call NestJS microservices, which sit on an AI agent layer, a patient-owned data layer, an integrations layer for providers and hospital systems, and an async layer for audit and sync.",
  caption: "Healthcare app layers. A doctor's input syncs to the patient's app in real time.",
};
