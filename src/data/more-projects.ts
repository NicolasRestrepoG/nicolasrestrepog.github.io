import type { Status } from "../lib/status";

export const moreProjects: { title: string; status?: Status; meta?: string; body: string }[] = [
  {
    title: "Project Markowitz",
    status: "In progress",
    body: "A multi-agent system I'm building to trade stocks and ETFs autonomously through my own brokerage account, over 14–21-day holding periods. Currently in training. No results yet.",
  },
  {
    title: "Live entertainment calendar",
    status: "Prototype",
    body: "I wrote the orchestrator around a Claude Managed Agent that compiles Colombia's live events daily and enriches them with Spotify and Chartmetric data. After Cloudflare blocked direct scraping, I moved it to a tiered source architecture (internal data → official APIs → partner agreements → managed scraping).",
  },
  {
    title: "Pheko",
    meta: "BU team project · Fall 2023",
    body: "Mobile app connecting households with scrap collectors: route planning, digital payments and safety features (Firebase). I was a team member and stepped in to lead development.",
  },
];
