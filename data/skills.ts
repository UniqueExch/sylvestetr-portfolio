export type SkillCategory = {
  id: string;
  label: string;
  items: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming",
    items: ["Python", "JavaScript", "TypeScript", "SQL", "Postgres", "HTML", "CSS"],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    items: [
      "AWS",
      "EC2",
      "S3",
      "IAM",
      "VPC",
      "CloudFront",
      "Route 53",
      "Auto Scaling",
      "Linux",
      "Git",
      "GitHub",
      "Docker",
    ],
  },
  {
    id: "web",
    label: "Web Development",
    items: ["React", "Next.js", "TypeScript", "REST APIs", "Responsive Design"],
  },
];
