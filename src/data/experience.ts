export type Experience = {
  org: string;
  place?: string;
  role: string;
  dates: string; // must match the CV exactly
  mode?: string;
  body?: string;
  href?: string;
};

export const experience: Experience[] = [
  {
    org: "BeatHub Entertainment",
    place: "Bogotá",
    role: "Product & Innovation Group Manager",
    dates: "Oct 2024 – Present",
    body: "I created and lead the group's Product & Innovation division: a 13-person data and product team, including the 9-person Center for Data Excellence (data engineering, data science, analytics). I own the group's AI strategy, all system integrations and automation, and new technology business lines.",
    href: "/projects/beathub-os",
  },
  {
    org: "Tuboleta",
    place: "part of BeatHub",
    role: "Software Development Intern",
    dates: "Jun 2023 – Jun 2024",
    mode: "Part-time, alongside my final year at BU",
    body: "Helped found the company's data analytics area, led a 5-person forecasting pilot that became the basis for BeatHub Lens, built the company's first automated data platform, and built App Center in C#/.NET, the prototype that grew into BeatHub OS.",
  },
  {
    org: "KPP Search",
    place: "London",
    role: "Freelance Software Engineer",
    dates: "Jan 2023 – Jan 2024",
    mode: "Remote",
    body: "Designed and built the candidate–vacancy matching platform I had proposed as an intern (Angular, Node.js, MongoDB). It matches every candidate against every open role, not only the one a recruiter has in mind.",
  },
  {
    org: "KPP Search",
    place: "London",
    role: "Search Intern",
    dates: "Oct 2022 – Dec 2022",
    mode: "On-site, study-abroad semester",
    body: "Worked as a headhunter, found the bottlenecks in the recruiting process, and pitched an automation plan to the CEO, who hired me to build it.",
  },
  {
    org: "Boston University",
    role: "B.A. Computer Science, Minor in Business Administration & Management",
    dates: "Class of 2024",
  },
];
