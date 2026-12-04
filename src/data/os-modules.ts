import type { Status } from "../lib/status";

export type OsModule = {
  id: string;
  name: string;
  status: Status;
  statusNote?: string;
  what: string;
  who?: string;
  /** Capability groups, listed instead of a single "what" paragraph (Admin). */
  groups?: { name: string; text: string }[];
  link?: string;
};

export type OsSection = { id: string; name: string; modules: OsModule[] };

export const osSections: OsSection[] = [
  {
    id: "intelligence",
    name: "BeatHub Intelligence",
    modules: [
      {
        id: "analytics",
        name: "Analytics",
        status: "Live",
        what: "Every dashboard the user has access to, inside the platform: search, filters, favorites, and interaction without leaving the app. Dashboard URLs are encrypted to prevent leaks.",
        who: "Everyone with access, across all seven companies.",
      },
      {
        id: "lens",
        name: "BeatHub Lens",
        status: "Live",
        what: "Forecasts an event's ticket sales, average ticket price and sales curve per seating section in two clicks, for a simulated event or one on sale, and turns the result into recommended actions.",
        who: "Promoters, talent buyers, finance and leadership.",
        link: "#lens",
      },
      {
        id: "ai",
        name: "BeatHub AI",
        status: "Beta",
        what: "A multi-agent decision assistant that answers questions using the warehouse, the group's ML models and the web.",
        who: "The data team, in a controlled beta.",
        link: "#beathub-ai",
      },
    ],
  },
  {
    id: "apps",
    name: "BeatHub Apps",
    modules: [
      {
        id: "bidsheets",
        name: "Bidsheets",
        status: "Live",
        statusNote: "Since Feb 2026",
        what: "Each event's business model, built on standardized data for artists, venues and costs, with sections designed to minimize manual input and human error. A summary dashboard shows every KPI and compares the budget against real execution, synced from the finance system through the warehouse.",
        who: "Promoters, finance and leadership.",
        link: "#bidsheets",
      },
      {
        id: "events",
        name: "Events",
        status: "Live",
        what: "The app that makes the rest possible. Every company registers its events here and gets one group-wide event code; it flags and prevents duplicates and handles operational edge cases. That shared code is what lets the warehouse join data across all seven companies.",
        who: "Every company's event teams.",
        link: "#events",
      },
      {
        id: "payhub",
        name: "PayHub",
        status: "Live",
        what: "Monitors the custom payment-method integrations in Tuboleta's ticketing, alerts when something fails, and shows usage insights.",
        who: "Ticketing and payments teams.",
      },
      {
        id: "risk",
        name: "Risk Manager",
        status: "Live",
        what: "The event team answers a standard questionnaire; it scores the event's risk, lists the specific risks, and recommends a mitigation for each.",
        who: "Operations and production teams.",
      },
      {
        id: "facepass",
        name: "FacePass",
        status: "Live",
        statusNote: "Monitoring module; the access system itself is in pilot",
        what: "Real-time monitoring of biometric entry: registrations per event, ticket sync, integration health and live access performance.",
        who: "The access-control team.",
        link: "#facepass",
      },
      {
        id: "biteup",
        name: "BiteUp",
        status: "Pilot",
        statusNote: "Ready for its first pilot",
        what: "Back office for in-arena food & beverage ordering: configure the app per event on top of the point-of-sale integration, track performance, audit transactions.",
        who: "Food & beverage operations.",
      },
      {
        id: "liquidador",
        name: "Liquidador",
        status: "In approval",
        what: "Event settlement, the step that closes an event's cycle.",
      },
    ],
  },
  {
    id: "admin",
    name: "Admin & governance",
    modules: [
      {
        id: "admin",
        name: "Admin",
        status: "Live",
        what: "Platform administration, in four capability groups.",
        groups: [
          { name: "Access", text: "Users, permissions, feature and dashboard assignment, real-time action tracking." },
          { name: "Master data", text: "The group's venues, cities and promoters, each with a unique code and duplicate audits." },
          { name: "Content", text: "Dashboards and reports, and the in-app catalog of apps." },
          { name: "Observability", text: "Logs, cache performance, and usage analytics per module." },
        ],
        who: "About 10 platform admins.",
      },
    ],
  },
  {
    id: "insight",
    name: "Insight",
    modules: [
      {
        id: "insight",
        name: "Insight",
        status: "In design",
        what: "Real-time event data for promoters, adapted to each stage of an event.",
        who: "Promoters.",
      },
    ],
  },
  {
    id: "venue360",
    name: "Venue 360",
    modules: [
      {
        id: "venue360",
        name: "Venue 360",
        status: "In design",
        what: "An operating system for a venue's day-to-day operations.",
        who: "Venue teams.",
      },
    ],
  },
];

/** The life of an event in BeatHub OS, in order. The path runs through the middle of each step's modules. */
export const eventPath: { label: string; modules: string[]; status: Status; note?: string }[] = [
  { label: "Bidsheets: build the business model", modules: ["bidsheets"], status: "Live" },
  { label: "Lens: forecast demand", modules: ["lens"], status: "Live" },
  { label: "Events: register the event's group-wide code", modules: ["events"], status: "Live" },
  { label: "Lens + Analytics: track sales against the forecast", modules: ["analytics", "lens"], status: "Live" },
  { label: "Risk Manager: assess the event's risks", modules: ["risk"], status: "Live" },
  { label: "FacePass / BiteUp: event day, entry and food & beverage", modules: ["facepass", "biteup"], status: "Pilot", note: "BiteUp: ready for first pilot" },
  { label: "Settlement: Liquidador", modules: ["liquidador"], status: "In approval" },
  { label: "Analytics: post-event review", modules: ["analytics"], status: "Live" },
];
