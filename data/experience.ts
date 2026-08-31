export type ExperienceItem = {
  id: string;
  title: string;
  organization?: string;
  period?: string;
  kind: "practice" | "employment";
  description: string;
  tags: string[];
};

/**
 * Replace these practice-area entries with employment history when available.
 * Do not invent employers, titles, or dates.
 */
export const experience: ExperienceItem[] = [
  {
    id: "software-development",
    title: "Software Development",
    kind: "practice",
    description:
      "Application design and implementation across backend and web surfaces, with attention to structure, APIs, and maintainable code.",
    tags: ["Python", "TypeScript", "React", "Next.js", "REST APIs"],
  },
  {
    id: "cloud-computing",
    title: "Cloud Computing",
    kind: "practice",
    description:
      "AWS-oriented work covering compute, storage, identity, networking, and content delivery as building blocks for cloud systems.",
    tags: ["AWS", "EC2", "S3", "IAM", "VPC", "CloudFront"],
  },
  {
    id: "full-stack",
    title: "Full Stack",
    kind: "practice",
    description:
      "Building complete applications across frontend and backend — interfaces, APIs, and databases that work as one system.",
    tags: ["Next.js", "React", "TypeScript", "Python", "Postgres", "REST APIs"],
  },
  {
    id: "technical-projects",
    title: "Technical Projects",
    kind: "practice",
    description:
      "Independent and academic projects spanning software, cloud, and web product ideas. See Featured Projects.",
    tags: ["Projects", "Python", "AWS", "Next.js", "Postgres"],
  },
];
