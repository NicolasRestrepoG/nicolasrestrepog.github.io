import { sequence } from "../../lib/diagram";
import type { FlowDiagramProps } from "../../components/FlowDiagram";
import type { RoleView } from "../../components/RoleSwitcher";

// ---------- Consent flow: one visit ----------

const consent = sequence({
  width: 660,
  rowH: 44,
  lanes: [
    { id: "patient", title: "Patient", sub: "mobile app" },
    { id: "provider", title: "Provider", sub: "web portal" },
    { id: "medid", title: "MedID" },
  ],
  messages: [
    { id: "c1", from: "patient", to: "provider", label: "shows QR code (works offline)" },
    { id: "c2", from: "provider", to: "medid", label: "scans QR code" },
    { id: "c3", at: "medid", title: "verifies the code", sub: "opens a pending session" },
    { id: "c4", from: "medid", to: "patient", label: "one-time code · push + SMS", accent: true },
    { id: "c5", from: "patient", to: "provider", label: "reads the code" },
    { id: "c6", from: "provider", to: "medid", label: "enters the code" },
    { id: "c7", at: "medid", title: "checked once", sub: "expires after 2 minutes" },
    { id: "c8", from: "medid", to: "provider", label: "full record for this visit" },
    { id: "c9", at: "medid", title: "access logged", sub: "immutable log" },
    { id: "c10", from: "medid", to: "patient", label: "notification · log visible" },
  ],
});

export const medidConsent: FlowDiagramProps = {
  id: "medid-consent",
  width: 660,
  height: consent.height,
  minWidth: 560,
  className: "wide",
  nodes: consent.nodes,
  edges: consent.edges,
  guides: consent.guides,
  title: "How a provider gets access to a patient's MedID record",
  label:
    "The patient shows a QR code, the provider scans it, MedID sends the patient a one-time code, the patient reads it to the provider, MedID checks it once and opens the full record for that visit, then logs the access and notifies the patient.",
  caption: "One visit, from reception to record. Nothing opens without the code the patient gives.",
  playLabel: "Follow a visit",
  steps: [
    { edgeIds: ["c1"], caption: "The patient shows their MedID QR code at reception. It works offline." },
    { edgeIds: ["c2", "c3"], caption: "The provider scans it. MedID verifies the code and opens a pending session." },
    { edgeIds: ["c4"], caption: "MedID sends the patient a one-time code by push notification and SMS." },
    { edgeIds: ["c5"], caption: "The patient reads the code to the provider." },
    { edgeIds: ["c6", "c7"], caption: "The code is checked once and expires after 2 minutes." },
    { edgeIds: ["c8"], caption: "The provider gets the patient's full record for this visit." },
    { edgeIds: ["c9", "c10"], caption: "The access is written to an immutable log; the patient is notified and can review it any time." },
  ],
};

// ---------- One record, six views (synthetic) ----------

export const medidPatient = "Laura Gómez, 34";

export const medidViews: RoleView[] = [
  {
    id: "patient",
    role: "Patient",
    screen: "My record",
    items: [
      { label: "Full history across providers", detail: "3 providers · 12 visits" },
      { label: "Results and prescriptions" },
      { label: "My QR code", detail: "show at reception · works offline" },
      { label: "Access log", detail: "Dr. Ruiz, Clínica Norte · today 10:42" },
    ],
  },
  {
    id: "doctor",
    role: "Doctor",
    screen: "Consultation",
    items: [
      { label: "Cross-provider history for this visit" },
      { label: "New consultation note" },
      { label: "Prescribe", detail: "Penicillin: patient is allergic", warn: true },
    ],
  },
  {
    id: "pharmacist",
    role: "Pharmacist",
    screen: "Dispensing",
    items: [
      { label: "Active prescriptions" },
      { label: "Dispensing confirmation" },
    ],
  },
  {
    id: "receptionist",
    role: "Receptionist",
    screen: "Front desk",
    items: [
      { label: "QR check-in" },
      { label: "Today's queue" },
      { label: "Appointment status", detail: "checked in · waiting" },
    ],
  },
  {
    id: "auditor",
    role: "Auditor",
    screen: "Access audit",
    items: [
      { label: "Who accessed what, when, and why" },
      { label: "Emergency accesses flagged for review", warn: true },
    ],
  },
  {
    id: "admin",
    role: "Provider admin",
    screen: "Institution settings",
    items: [{ label: "Staff roles and permissions at their institution" }],
  },
];

// ---------- Architecture (from the MedID technical spec, v1.0, March 2026) ----------

export const medidArchitecture: FlowDiagramProps = {
  id: "medid-architecture",
  width: 760,
  height: 584,
  minWidth: 620,
  className: "wide",
  title: "MedID architecture on AWS",
  label:
    "Mobile, web and admin clients go through a CDN, firewall and API gateway to NestJS microservices grouped as core, clinical, integration, intelligence and platform, which use queues and events, PostgreSQL, Redis, object storage, search and an imaging store, and connect to insurers, national registries, hospital systems and imaging archives; a doctor's entry reaches the patient's app through the clinical service, an event and the notification service.",
  caption: "The architecture I designed for MedID, on AWS. Insurers and institutions are shown generically. Accent: how a doctor's entry reaches the patient's app.",
  bands: [
    { y: 0, h: 80, label: "Clients" },
    { y: 90, h: 72, label: "Edge" },
    { y: 172, h: 146, label: "Services · NestJS microservices" },
    { y: 328, h: 72, label: "Async" },
    { y: 410, h: 80, label: "Data" },
    { y: 500, h: 80, label: "External", tech: "reached through the integration services" },
  ],
  nodes: [
    { id: "web", x: 20, y: 24, w: 220, h: 46, title: "Web portal", sub: "Next.js" },
    { id: "admin", x: 270, y: 24, w: 220, h: 46, title: "Admin console", sub: "Next.js" },
    { id: "mobile", x: 520, y: 24, w: 220, h: 46, title: "Mobile app", sub: "React Native + Expo" },
    { id: "gw", x: 20, y: 114, w: 560, h: 38, title: "CDN · web application firewall · API gateway" },
    { id: "core", x: 20, y: 196, w: 150, h: 108, title: "Core", sub: ["auth: QR, OTP,", "sessions", "users", "audit"] },
    { id: "clinical", x: 182, y: 196, w: 190, h: 108, title: "Clinical", sub: ["clinical records", "appointments", "prescriptions", "orders · results", "imaging"], tone: "accent" },
    { id: "integ", x: 384, y: 196, w: 160, h: 108, title: "Integration", sub: ["insurer integration", "onboarding", "notifications"], tone: "accent" },
    { id: "intel", x: 556, y: 196, w: 100, h: 108, title: "Intelligence", sub: "AI service" },
    { id: "platform", x: 666, y: 196, w: 74, h: 108, title: "Platform", sub: "admin" },
    { id: "queue", x: 180, y: 350, w: 560, h: 44, title: "Queues and events", sub: "audit events · notifications · document processing" },
    { id: "pg", x: 20, y: 434, w: 160, h: 46, title: "PostgreSQL", sub: "a schema per service" },
    { id: "redis", x: 192, y: 434, w: 130, h: 46, title: "Redis", sub: "codes, sessions" },
    { id: "obj", x: 334, y: 434, w: 130, h: 46, title: "Object storage", sub: "documents" },
    { id: "search", x: 476, y: 434, w: 120, h: 46, title: "Search", sub: "logs" },
    { id: "imgstore", x: 608, y: 434, w: 132, h: 46, title: "Imaging store", sub: "medical images" },
    { id: "ins", x: 20, y: 524, w: 160, h: 46, title: "Insurers", sub: "one adapter each", tone: "muted" },
    { id: "reg", x: 192, y: 524, w: 180, h: 46, title: "National registries", sub: "identity, providers", tone: "muted" },
    { id: "hosp", x: 384, y: 524, w: 170, h: 46, title: "Hospital systems", sub: "HL7 FHIR", tone: "muted" },
    { id: "pacs", x: 566, y: 524, w: 174, h: 46, title: "Imaging archives", sub: "DICOM", tone: "muted" },
  ],
  edges: [
    { id: "web-gw", from: "web", to: "gw", points: [[130, 70], [130, 114]], accent: true },
    { id: "admin-gw", from: "admin", to: "gw", points: [[380, 70], [380, 114]], arrow: "both" },
    { id: "mobile-gw", from: "mobile", to: "gw", points: [[550, 70], [550, 114]], arrow: "both" },
    { id: "gw-core", from: "gw", to: "core", points: [[95, 152], [95, 196]], arrow: "both" },
    { id: "gw-clinical", from: "gw", to: "clinical", points: [[277, 152], [277, 196]], accent: true },
    { id: "core-pg", from: "core", to: "pg", points: [[95, 304], [95, 434]], arrow: "both", label: "read / write", labelAt: [87, 376], labelAnchor: "end" },
    { id: "clinical-queue", from: "clinical", to: "queue", points: [[277, 304], [277, 350]], accent: true, label: "event", labelAt: [285, 331], labelAnchor: "start" },
    { id: "queue-integ", from: "queue", to: "integ", points: [[464, 350], [464, 304]], accent: true },
    { id: "integ-mobile", from: "integ", to: "mobile", points: [[530, 196], [530, 166], [660, 166], [660, 70]], accent: true, label: "push", labelAt: [668, 130], labelAnchor: "start" },
  ],
};
