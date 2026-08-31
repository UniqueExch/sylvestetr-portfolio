export const principles = [
  {
    number: "01",
    title: "Understand the Problem",
    description:
      "Clarify users, constraints, and what success looks like before choosing tools or writing code.",
    icon: "search",
  },
  {
    number: "02",
    title: "Design the Architecture",
    description:
      "Map data flow, services, and interfaces so the system can grow without unnecessary complexity.",
    icon: "layers",
  },
  {
    number: "03",
    title: "Build & Test",
    description:
      "Implement in reviewable steps with checks that catch regressions early and keep behaviour explicit.",
    icon: "code",
  },
  {
    number: "04",
    title: "Deploy & Improve",
    description:
      "Ship, observe, and iterate. Feedback from real use is part of the design, not an afterthought.",
    icon: "rocket",
  },
] as const;
