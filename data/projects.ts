export type Project = {
  slug: string;
  name: string;
  shortDescription: string;
  problem: string;
  solution: string;
  architecture: string;
  overview: string;
  features: string[];
  challenges: string[];
  technologies: string[];
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  isPlaceholder: boolean;
  isConcept: boolean;
  results?: string[];
};

export const projects: Project[] = [
  {
    slug: "early-dementia-detection",
    name: "Early Dementia Detection Using Machine Learning",
    shortDescription:
      "A machine-learning research project investigating structured clinical and speech features for early dementia detection.",
    overview:
      "A research-oriented machine learning project exploring whether structured clinical and speech-related features can support earlier identification of dementia-related patterns.",
    problem:
      "Early signs of dementia can be subtle. The work investigates how structured features from clinical and speech data might help distinguish relevant patterns using standard ML methods.",
    solution:
      "Feature preparation, classification models with scikit-learn, and evaluation focused on whether the selected features carry useful signal — not on unverified clinical claims.",
    architecture:
      "Offline Python pipeline: data preparation with Pandas, feature engineering, scikit-learn estimators, and model evaluation. [ADD INFORMATION] if you want to document a specific dataset or notebook layout.",
    features: [
      "Structured feature preparation",
      "Classification experiments",
      "Model evaluation",
      "Analysis of clinical and speech-related signals",
    ],
    challenges: [
      "Working with mixed clinical and speech-derived features",
      "Keeping evaluation honest and avoiding overstated medical conclusions",
    ],
    technologies: ["Python", "Pandas", "Scikit-learn", "Machine Learning", "Data Analysis"],
    tags: ["Machine Learning", "Python", "Data"],
    githubUrl: undefined,
    liveUrl: undefined,
    isPlaceholder: true,
    isConcept: false,
  },
  {
    slug: "cloud-data-analytics-platform",
    name: "Cloud-Based Data Analytics Platform",
    shortDescription:
      "[ADD INFORMATION] Placeholder concept for a cloud and data-engineering analytics platform on AWS.",
    overview:
      "An editable placeholder for demonstrating cloud and data engineering skills. This is a concept, not a claimed production system.",
    problem:
      "[ADD INFORMATION] Describe the analytics or data-access problem this platform would solve.",
    solution:
      "A conceptual AWS-centred design: ingest or store data, process it with Python/SQL, and serve results through cloud storage and compute primitives.",
    architecture:
      "Illustrative flow: users or jobs reach an application layer, which uses AWS services for compute, identity, networking, and object storage. This diagram is conceptual — not a production architecture claim.",
    features: [
      "AWS-oriented storage and compute",
      "SQL and Python-oriented processing",
      "Separable ingest, process, and serve stages",
      "[ADD INFORMATION] for real modules you have built",
    ],
    challenges: [
      "[ADD INFORMATION] Access control, cost, and data layout if you implement this for real",
    ],
    technologies: ["AWS", "Python", "SQL", "Big Data", "Cloud Storage"],
    tags: ["Cloud", "Data", "AWS"],
    githubUrl: undefined,
    liveUrl: undefined,
    isPlaceholder: true,
    isConcept: true,
  },
  {
    slug: "crypto-arbitrage-system",
    name: "Multi-Exchange Cryptocurrency Arbitrage System",
    shortDescription:
      "An automated system concept for identifying and analysing price differences across cryptocurrency exchanges.",
    overview:
      "A Python automation concept that compares prices across exchanges and surfaces spreads for analysis. It does not claim trading profits or live financial returns.",
    problem:
      "The same asset can trade at different prices on different venues. Detecting those differences requires reliable API access and consistent data processing.",
    solution:
      "Poll or subscribe to public market APIs, normalise quotes, and flag spreads that exceed a threshold for further analysis — not automated profit claims.",
    architecture:
      "Collectors → normalisation → comparison engine → alerts or logs. [ADD INFORMATION] for exchange list, latency constraints, and how you handled API limits.",
    features: [
      "Multi-exchange price comparison",
      "API-driven data collection",
      "Spread analysis",
      "Automation-friendly processing",
    ],
    challenges: [
      "Inconsistent exchange APIs and rate limits",
      "Keeping analysis separate from unverified trading outcomes",
    ],
    technologies: ["Python", "APIs", "Automation", "Data Processing"],
    tags: ["Python", "APIs", "Automation"],
    githubUrl: undefined,
    liveUrl: undefined,
    isPlaceholder: true,
    isConcept: true,
  },
  {
    slug: "food-waste-marketplace",
    name: "Food Waste Exchange Marketplace",
    shortDescription:
      "A marketplace concept designed to connect businesses with usable surplus food and organizations or individuals who can make use of it.",
    overview:
      "A web marketplace concept: listings for surplus food, discovery for recipients, and APIs/data storage to keep supply and demand in sync.",
    problem:
      "Usable surplus food is often discarded because businesses and potential recipients are not connected in time.",
    solution:
      "A Next.js application with listings, structured data, and API endpoints so surplus can be published and claimed through a simple product flow.",
    architecture:
      "Next.js/React UI → REST APIs → database. [ADD INFORMATION] for auth, matching rules, and hosting if you implement a live version.",
    features: [
      "Surplus listing flow",
      "Recipient discovery",
      "API-backed data",
      "Responsive web interface",
    ],
    challenges: [
      "Trust, freshness of listings, and logistics — [ADD INFORMATION] if you scoped these",
    ],
    technologies: ["Next.js", "TypeScript", "React", "Database", "APIs"],
    tags: ["Web", "Next.js", "Product"],
    githubUrl: undefined,
    liveUrl: undefined,
    isPlaceholder: true,
    isConcept: true,
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getProjectSlugs() {
  return projects.map((project) => project.slug);
}

export const projectFilters = [
  "All",
  "Machine Learning",
  "Cloud",
  "Python",
  "Web",
] as const;
