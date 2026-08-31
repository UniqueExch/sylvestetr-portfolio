export type ProjectFlowStep = {
  number: string;
  title: string;
  description: string;
};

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
  flow?: ProjectFlowStep[];
  surfaces?: string[];
  apiCapabilities?: string[];
  apiIntro?: string;
  security?: string[];
  notes?: string[];
};

export const projects: Project[] = [
  {
    slug: "lockflow",
    name: "LOCKFLOW",
    shortDescription:
      "A full-stack smart parcel locker platform for sending, receiving, tracking and returning parcels through a secure locker network.",
    overview:
      "LOCKFLOW is a locker-native delivery product: book a compartment, drop a parcel, notify the recipient, then collect with a QR code or PIN. The public site covers the customer loop plus business, developer, security, pricing, tracking, returns, and role-specific areas for customers, couriers, hosts and admins.\n\nThe live deployment is labelled Demo mode. Homepage figures such as city locker count and uptime are product UI, not independently verified operational metrics.",
    problem:
      "Last-metre delivery fails when nobody is at the door. Missed knocks create failed drops, extra van miles, and work for staff in apartments, campuses, hospitals and retail. Parcels need a secure place that is available outside a doorbell window.",
    solution:
      "A shared locker network people already pass through. Users reserve a size (XS–XL), receive a short-lived QR or access code, drop the parcel, and the recipient is notified automatically. Collection uses the same QR/PIN model. Returns, tracking, courier drop-off, host locations and a merchant-style API sit around that core loop so the product can serve people, businesses and operators from one system.",
    architecture:
      "Next.js App Router (TypeScript/React) on Vercel, with Prisma against PostgreSQL. Domain models cover users and roles (customer, business, admin, courier, host), lockers and compartments, bookings, parcels and tracking events, payments, access codes, QR tokens, notifications, locker telemetry (heartbeat, door, tamper, temperature, network) and maintenance tickets.\n\nIntended hardware path, as described on the security page: an authorised access event is approved by the backend, forwarded through an IoT gateway, and acknowledged by the locker controller. Hardware commands stay server-side. A Leaflet map is used for locker discovery. Auth is NextAuth; forms use React Hook Form and Zod. The developers surface documents a merchant API shape: Merchant → LOCKFLOW API → locker network → customer, including POST /v1/deliveries.",
    features: [
      "Find a locker and send, receive or return a parcel",
      "Book → drop → notify → collect with QR or PIN",
      "Live locker twin: session, QR, connectivity, tamper and sensor state",
      "Tracking and returns / reverse logistics",
      "Customer, courier, host, business and admin surfaces",
      "Developer API docs: create delivery, reserve locker, availability, access codes, open locker, track, returns, status, history",
      "Security model: unique compartments, short-lived tokens, audit logs, device auth, tamper monitoring",
      "Pricing, business and host-a-locker product pages",
    ],
    challenges: [
      "Modelling lockers, compartments and parcel state so drop, transit, collect and return stay consistent",
      "Short-lived QR/PIN access without leaving compartments open in software",
      "Representing IoT telemetry (heartbeat, door, temperature, tamper) in a twin while the public site is still a demo",
      "Serving several roles from one codebase without mixing customer, courier, host and admin concerns",
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "React",
      "Prisma",
      "PostgreSQL",
      "NextAuth",
      "Zod",
      "React Hook Form",
      "Leaflet",
      "QR codes",
      "Tailwind CSS",
      "Vercel",
    ],
    tags: ["Web", "Next.js", "Product"],
    githubUrl: "https://github.com/UniqueExch/Lockflow",
    liveUrl: "https://lockflow.vercel.app/",
    isPlaceholder: false,
    isConcept: false,
    flow: [
      {
        number: "01",
        title: "Book",
        description: "Choose a locker and parcel size.",
      },
      {
        number: "02",
        title: "Drop",
        description: "Receive a secure QR or access code and place the parcel inside.",
      },
      {
        number: "03",
        title: "Notify",
        description: "The recipient is notified automatically after drop-off.",
      },
      {
        number: "04",
        title: "Collect",
        description: "The recipient scans the QR code or enters the PIN.",
      },
    ],
    surfaces: [
      "Public: home, how it works, lockers, send, receive, scan, tracking, returns, pricing, business, developers, security",
      "Signed-in: login, customer dashboard",
      "Operations: courier, host, admin",
    ],
    apiIntro:
      "Merchant → LOCKFLOW API → locker network → customer. Documented capabilities:",
    apiCapabilities: [
      "Create delivery",
      "Reserve locker",
      "Get locker availability",
      "Generate access code",
      "Open locker",
      "Track parcel",
      "Create return",
      "Get locker status",
      "Get transaction history",
    ],
    security: [
      "Locker stays locked until the backend approves an access event",
      "Unique compartment access and short-lived tokens",
      "QR authentication and encrypted communication",
      "Device authentication, tamper monitoring, audit logs, role-based access",
      "Hardware commands remain server-side",
    ],
    notes: [
      "The live site is explicitly Demo mode. Pricing is described as placeholder commercial packaging that can change without touching the booking engine.",
    ],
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
  "Data",
  "Cloud",
  "Python",
  "Web",
] as const;
