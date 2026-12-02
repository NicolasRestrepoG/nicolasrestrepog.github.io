export const STATUSES = [
  "Live",
  "Beta",
  "Pilot",
  "In approval",
  "In negotiation",
  "In design",
  "Designed & shelved",
  "In progress",
  "Prototype",
  "Concept",
] as const;

export type Status = (typeof STATUSES)[number];

export const STATUS_TONE: Record<Status, "green" | "blue" | "amber" | "gray" | "slate"> = {
  Live: "green",
  Beta: "blue",
  Pilot: "blue",
  "In approval": "gray",
  "In negotiation": "gray",
  "In design": "gray",
  "Designed & shelved": "slate",
  "In progress": "amber",
  Prototype: "amber",
  Concept: "gray",
};
