import type { Status } from "../lib/status";

export const moreProjects: { title: string; status?: Status; meta?: string; body: string }[] = [
  {
    title: "AI equities trader",
    status: "In progress",
    body: "Daily signals with roughly 21-day holds, backtested from 1990 against the S&P 500 over multiple windows longer than two years. Results go up once the backtest is done, with max drawdown and how survivorship and look-ahead bias were handled.",
  },
  {
    title: "Pheko",
    meta: "Boston University team project · Fall 2023",
    body: "Mobile app connecting households with scrap collectors: route planning, digital payments and safety features, on Firebase. I was a team member and stepped in to lead development when the team hit difficulties.",
  },
];
