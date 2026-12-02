export type SkillGroup = {
  group: string;
  items: string[];
  links?: { label: string; href: string }[];
};

export const skills: SkillGroup[] = [
  {
    group: "Languages",
    items: ["Python", "TypeScript / JavaScript", "C#", "SQL (T-SQL)"],
    links: [
      { label: "ALPR", href: "/projects/alpr" },
      { label: "BeatHub OS", href: "/projects/beathub-os" },
    ],
  },
  {
    group: "ML & AI",
    items: ["PyTorch", "scikit-learn", "CatBoost", "Azure ML", "Azure AI Foundry", "AWS SageMaker", "AWS Bedrock", "Claude Managed Agents"],
    links: [
      { label: "ALPR", href: "/projects/alpr" },
      { label: "BeatHub Lens", href: "/projects/beathub-os#case-study-beathub-lens" },
    ],
  },
  {
    group: "Data engineering",
    items: ["Databricks", "PySpark", "Azure Data Factory", "AWS Glue", "AWS Athena", "MongoDB"],
    links: [{ label: "Project Genesis", href: "/projects/beathub-os#other-work-at-beathub" }],
  },
  {
    group: "Applications",
    items: ["Angular", "React", "React Native / Expo", "NestJS", ".NET Framework", "Firebase"],
    links: [{ label: "BeatHub OS", href: "/projects/beathub-os" }],
  },
  {
    group: "Cloud & infrastructure",
    items: ["Azure App Service", "Azure Functions", "AWS EC2", "AWS Lambda", "Microsoft Entra ID", "Git"],
    links: [{ label: "BeatHub OS", href: "/projects/beathub-os" }],
  },
  {
    group: "Integration & automation",
    items: ["Make", "SAP", "HubSpot"],
    links: [{ label: "Business automation", href: "/projects/beathub-os#other-work-at-beathub" }],
  },
  {
    group: "Coursework",
    items: ["Go", "Java", "TensorFlow", "C", "OCaml", "MATLAB", "LaTeX"],
  },
];
