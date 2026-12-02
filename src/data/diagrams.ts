export type Box = { x: number; y: number; w: number; h?: number; title: string; sub?: string | string[]; accent?: boolean };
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

export const beathubOs: DiagramSpec = {
  id: "d-beathub-os",
  width: 680,
  height: 384,
  boxes: [
    { x: 230, y: 20, w: 220, title: "Angular frontend", sub: "modules per user" },
    { x: 230, y: 130, w: 220, title: "NestJS API", sub: "TypeScript", accent: true },
    { x: 20, y: 40, w: 170, title: "Auth", sub: "Entra ID + 2FA" },
    { x: 20, y: 130, w: 170, title: "Notifications", sub: "and signals" },
    { x: 20, y: 220, w: 170, title: "Admin console", sub: "full audit trail" },
    { x: 490, y: 40, w: 170, title: "External APIs" },
    { x: 490, y: 130, w: 170, title: "Operational DB", sub: "SQL" },
    { x: 490, y: 220, w: 170, title: "App-data DBs", sub: "SQL" },
    { x: 490, y: 310, w: 170, title: "Data warehouse", sub: "Project Genesis" },
  ],
  arrows: [
    { points: [[340, 74], [340, 130]], both: true },
    { points: [[230, 157], [190, 157]] },
    { points: [[230, 157], [210, 157], [210, 67], [190, 67]] },
    { points: [[230, 157], [210, 157], [210, 247], [190, 247]] },
    { points: [[450, 157], [490, 157]] },
    { points: [[450, 157], [470, 157], [470, 67], [490, 67]] },
    { points: [[450, 157], [470, 157], [470, 247], [490, 247]] },
    { points: [[575, 274], [575, 310]] },
  ],
  alt: "The Angular frontend calls a NestJS API, which uses auth through Entra ID with 2FA, notification and signals services and an admin console on one side, and external APIs, an operational database and app-data databases on the other; the app-data databases feed the data warehouse.",
  caption: "BeatHub OS, high level. Users are assigned to companies, and features are granted per user.",
};

export const lens: DiagramSpec = {
  id: "d-lens",
  width: 700,
  height: 224,
  boxes: [
    { x: 20, y: 20, w: 140, title: "Sources", sub: "internal + external" },
    { x: 193, y: 20, w: 140, title: "Data warehouse", sub: "Project Genesis" },
    { x: 366, y: 20, w: 140, title: "Features", sub: "sales, macro, artist" },
    { x: 539, y: 20, w: 140, title: "CatBoost", sub: "per-section forecast", accent: true },
    { x: 539, y: 150, w: 140, title: "Sales curves", sub: "baseline vs adjusted" },
    { x: 366, y: 150, w: 140, title: "LLM analysis", sub: "what changed" },
    { x: 193, y: 150, w: 140, title: "Dashboard", sub: "recommended actions" },
  ],
  arrows: [
    { points: [[160, 47], [193, 47]] },
    { points: [[333, 47], [366, 47]] },
    { points: [[506, 47], [539, 47]] },
    { points: [[609, 74], [609, 150]] },
    { points: [[539, 177], [506, 177]] },
    { points: [[366, 177], [333, 177]] },
  ],
  alt: "Data from internal and external sources lands in the data warehouse, becomes features for a CatBoost forecast, which produces a baseline and a sales-adjusted curve; an LLM interprets the difference and a dashboard shows recommended actions.",
  caption: "BeatHub Lens pipeline. For events on sale, the gap between the baseline and sales-adjusted curves drives the recommendations.",
};

export const alpr: DiagramSpec = {
  id: "d-alpr",
  width: 680,
  height: 320,
  labels: [
    { x: 20, y: 30, text: "SOURCE · CHINA" },
    { x: 250, y: 30, text: "MODEL" },
    { x: 480, y: 130, text: "TARGET · COLOMBIA" },
  ],
  boxes: [
    { x: 20, y: 40, w: 180, title: "CCPD", sub: "Chinese plates" },
    { x: 250, y: 40, w: 180, title: "Plate detector", sub: "third-party in V0" },
    { x: 250, y: 140, w: 180, title: "CNN recognizer", sub: "written from scratch", accent: true },
    { x: 480, y: 140, w: 180, h: 70, title: "Colombian test sets", sub: ["diplomatic, motorcycle,", "public, private"] },
    { x: 20, y: 250, w: 180, title: "DIVIPOLA check", sub: "municipality on plate" },
    { x: 250, y: 250, w: 180, title: "Accuracy", sub: "per plate type" },
    { x: 480, y: 250, w: 180, title: "Adaptation", sub: "methods compared" },
  ],
  arrows: [
    { points: [[200, 67], [250, 67]] },
    { points: [[340, 94], [340, 140]] },
    { points: [[430, 167], [480, 167]] },
    { points: [[570, 210], [570, 250]] },
    { points: [[480, 277], [430, 277]] },
    { points: [[200, 277], [250, 277]] },
    { points: [[340, 194], [340, 250]], dashed: true },
  ],
  alt: "A plate detector and a CNN recognizer trained on the Chinese CCPD dataset are tested on Colombian diplomatic, motorcycle, public and private plates, then adaptation methods are applied, and accuracy is measured per plate type with DIVIPOLA validating municipality names.",
  caption: "ALPR experiment. Dashed: the baseline, measured before any adaptation.",
};

export const medid: DiagramSpec = {
  id: "d-medid",
  width: 680,
  height: 290,
  labels: [{ x: 340, y: 40, text: "LIVE SYNC", anchor: "middle" }],
  boxes: [
    { x: 100, y: 20, w: 200, title: "Web apps", sub: "React" },
    { x: 380, y: 20, w: 200, title: "Mobile app", sub: "React Native · Expo" },
    { x: 20, y: 120, w: 640, title: "NestJS microservices", sub: "one record, a view for every role", accent: true },
    { x: 20, y: 220, w: 148, title: "AI agents" },
    { x: 184, y: 220, w: 148, title: "Data" },
    { x: 348, y: 220, w: 148, title: "Integrations", sub: "providers, APIs" },
    { x: 512, y: 220, w: 148, title: "Async", sub: "audit, sync" },
  ],
  arrows: [
    { points: [[300, 50], [380, 50]], dashed: true },
    { points: [[200, 74], [200, 120]], both: true },
    { points: [[480, 74], [480, 120]], both: true },
    { points: [[94, 174], [94, 220]], both: true },
    { points: [[258, 174], [258, 220]], both: true },
    { points: [[422, 174], [422, 220]], both: true },
    { points: [[586, 174], [586, 220]], both: true },
  ],
  alt: "React web apps and a React Native mobile app call NestJS microservices that sit on an AI agent layer, a data layer, an integrations layer for providers and hospital systems, and an async layer for audit and sync; what a doctor enters syncs to the patient's app in real time.",
  caption: "MedID layers. What a doctor enters on the web syncs to the patient's app in real time.",
};
