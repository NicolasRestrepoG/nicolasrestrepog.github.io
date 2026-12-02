export type Experience = {
  org: string;
  place?: string;
  role: string;
  dates: string; // must match the CV exactly
  mode?: string;
  body: string;
  href?: string;
};

export const experience: Experience[] = [
  {
    org: "BeatHub Entertainment",
    place: "Colombia",
    role: "Product & Innovation Group Manager",
    dates: "[Start date] – present", // TODO: exact start date, same as the CV
    body: "Lead the Center for Data Excellence (data science, engineering, insights), integrations and automation, AI strategy and new technology business lines across the group's six companies. Architect of BeatHub OS; director of Project Genesis.",
    href: "/projects/beathub-os",
  },
  {
    org: "Tuboleta",
    role: "Intern",
    dates: "Jun 2023 – Jun 2024",
    mode: "Part-time, remote",
    body: "Designed and coded an “app center” prototype in C#/.NET with embedded BI dashboards, and a contract-management app for the legal team. It became the seed of BeatHub OS.",
  },
  {
    org: "KPP Search",
    place: "London",
    role: "Headhunter → built the candidate matching system",
    dates: "Fall 2022 – 2023",
    mode: "On-site in Fall 2022, then part-time, remote",
    body: "Started out screening LinkedIn profiles by hand. Proposed a matching system to the CEO and built it alone, from design to delivery, on MongoDB. It matches every candidate against every open role, not only the one the recruiter has in mind, and was built to raise candidate reuse and cut screening time.",
  },
];
