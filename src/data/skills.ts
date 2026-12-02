export type SkillGroup = {
  group: string;
  items: string[];
  links?: { label: string; href: string }[];
};

export const skills: SkillGroup[] = [
  {
    group: "Languages",
    items: ["Python", "TypeScript / JavaScript", "C#", "SQL (T-SQL)", "Java", "Go", "OCaml"],
    links: [
      { label: "ALPR", href: "/projects/alpr" },
      { label: "BeatHub OS", href: "/projects/beathub-os" },
    ],
  },
  {
    group: "ML & AI",
    items: ["PyTorch", "scikit-learn", "CatBoost", "Azure ML", "computer vision (CNNs, detection/OCR)", "multi-agent LLM systems", "Claude Managed Agents"],
    links: [
      { label: "ALPR", href: "/projects/alpr" },
      { label: "BeatHub Lens", href: "/projects/beathub-os#lens" },
      { label: "BeatHub AI", href: "/projects/beathub-os#beathub-ai" },
    ],
  },
  {
    group: "Data",
    items: ["AWS", "Azure Data Factory", "Databricks", "Power BI", "SQL Server", "MongoDB"],
    links: [{ label: "Project Genesis", href: "/projects/beathub-os#other-work-at-beathub" }],
  },
  {
    group: "Applications",
    items: ["Angular", "NestJS", "Node.js", "React", "React Native / Expo", ".NET", "Firebase"],
    links: [
      { label: "BeatHub OS", href: "/projects/beathub-os" },
      { label: "MedID", href: "/projects/medid" },
    ],
  },
  {
    group: "Cloud & identity",
    items: ["AWS", "Azure", "Microsoft Entra ID", "Git"],
    links: [{ label: "BeatHub OS", href: "/projects/beathub-os" }],
  },
  {
    group: "Integration & automation",
    items: ["Make", "SAP", "HubSpot"],
    links: [{ label: "Business automation", href: "/projects/beathub-os#other-work-at-beathub" }],
  },
  {
    group: "Spoken languages",
    items: ["Spanish (native)", "English (fluent)", "French (intermediate)"],
  },
];
