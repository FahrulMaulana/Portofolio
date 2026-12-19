// ─────────────────────────────────────────────────────────────
//  Portfolio Data — Fahrul Maulana
// ─────────────────────────────────────────────────────────────

export const personalInfo = {
  name: "Fahrul Maulana",
  firstName: "Fahrul",
  lastName: "Maulana",
  role: "Backend & Full-Stack Engineer",
  tagline: "Open for collaborations & full-stack roles.",
  location: "Tangerang Selatan, Indonesia",
  coordinates: "6.34° S, 106.74° E",
  signature: "From Indonesia with Code.",
  email: "fahruluyah12@gmail.com",
  phone: "+62 812-1215-4019",
  bio: "Backend-focused Full-Stack Engineer with 3+ years of experience designing reliable APIs, third-party integrations, and SEO-ready web applications with TypeScript, Node.js, NestJS, React, Next.js, PostgreSQL, and MongoDB.",
  cvUrl: "/fahrulCV.pdf",
  profileImage: "/fahrul-avatar-3d.png",
  realProfileImage: "/fahrul-real-feathered.png",
  socials: [
    { label: "GitHub", href: "https://github.com/FahrulMaulana" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/fahrul-maulana-3297b616b" },
    { label: "Instagram", href: "https://www.instagram.com/fhlmln_828" },
    { label: "WhatsApp", href: "https://wa.me/6281212154019" },
  ],
  stats: [
    { value: "3+", label: "Years in Experience" },
    { value: "5+", label: "Clients Worldwide" },
    { value: "10+", label: "Completed Projects" },
  ],
};

// ─────────────────────────────────────────────────────────────
//  Skills (Synced with latest CV)
// ─────────────────────────────────────────────────────────────
export const skills = {
  frontend: [
    "TypeScript",
    "JavaScript (ES6+)",
    "React",
    "Next.js (App Router)",
    "Tailwind CSS",
    "Technical SEO",
    "Core Web Vitals",
    "JSON-LD",
  ],
  backend: [
    "Node.js",
    "NestJS",
    "Express.js",
    "PostgreSQL",
    "MongoDB",
    "MySQL",
    "Prisma ORM",
    "Redis",
    "Bull Queue",
    "PHP",
    "Laravel",
    "REST APIs",
  ],
  integrations: [
    "Stripe API",
    "Discogs API",
    "JWT & RBAC",
    "SSO",
    "Swagger/OpenAPI",
    "Webhooks",
    "Cloudflare Turnstile",
    "Puppeteer",
    "ExcelJS",
  ],
  tools: [
    "Git",
    "GitHub",
    "GitLab",
    "Docker",
    "Linux",
    "node-cron",
    "Query Optimization",
  ],
};

// ─────────────────────────────────────────────────────────────
//  Projects (Flagship first for the 3D Ring-Binder Showcase)
// ─────────────────────────────────────────────────────────────
export interface ProjectItem {
  id: number;
  code: string;
  title: string;
  designation: string;
  year: string;
  metric: string;
  metricLabel: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
}

export const projects: ProjectItem[] = [
  {
    id: 6,
    code: "01",
    title: "Nivessa",
    designation: "Vinyl Records E-Commerce Platform",
    year: "2025",
    metric: "100K+",
    metricLabel: "Catalog Records",
    description:
      "Full-stack e-commerce & ERP platform for one of LA's largest vinyl record stores. Built real-time two-way Discogs & UltimatePOS inventory sync with Bull queues, Redis multi-layer caching, Stripe payments, and a role-based admin CMS.",
    image: "/nivessa.png",
    tags: ["Next.js 14", "Node.js", "MongoDB", "Redis", "Stripe API", "Discogs API"],
    link: "https://nivessa.com",
  },
  {
    id: 1,
    code: "02",
    title: "PPDB — SMK Sasmita",
    designation: "New Student Admission System",
    year: "2024",
    metric: "E2E",
    metricLabel: "Admission Engine",
    description:
      "Engineered the RESTful API backbone and real-time automated scoring/selection engine evaluating applicant criteria against dynamic department quotas, with RBAC isolation, secure credential uploads, and high-throughput release-day results.",
    image: "/ppdb.png",
    tags: ["NestJS", "TypeScript", "PostgreSQL", "Prisma ORM", "JWT", "Swagger"],
    link: "https://ppdb.sasmitajaya.sch.id",
  },
  {
    id: 2,
    code: "03",
    title: "Journal Management",
    designation: "Academic Editorial & Review System",
    year: "2024",
    metric: "4-STAGE",
    metricLabel: "Approval Pipeline",
    description:
      "Architected core APIs for Pamulang University's academic journal lifecycle (simanjur.unpam.ac.id) — 4-stage approval pipeline, 6-role RBAC + University SSO, Cloudflare Turnstile, automated PDF/Word/Excel reports, and Discord error alerting.",
    image: "/majour.png",
    tags: ["NestJS", "TypeScript", "Prisma ORM", "PostgreSQL", "Puppeteer", "ExcelJS"],
    link: "https://simanjur.unpam.ac.id",
  },
  {
    id: 5,
    code: "04",
    title: "PAW Directory",
    designation: "Local Business Directory Platform",
    year: "2025",
    metric: "FAST",
    metricLabel: "Local Discovery",
    description:
      "Connects people with trusted local businesses in seconds — featuring categorized search, verified listings, and fast server-rendered browsing.",
    image: "/b2.png",
    tags: ["Next.js", "MongoDB", "Tailwind CSS"],
    link: "#",
  },
  {
    id: 3,
    code: "05",
    title: "YTMP3",
    designation: "YouTube to MP3 Downloader",
    year: "2023",
    metric: "320K",
    metricLabel: "Audio Conversion",
    description:
      "A lightweight web utility to convert and download crisp MP3 audio from YouTube videos — paste any link and receive processed audio files in seconds.",
    image: "/mp3.png",
    tags: ["Node.js", "Express", "JavaScript", "HTML/CSS"],
    link: "#",
  },
  {
    id: 4,
    code: "06",
    title: "Company Profile",
    designation: "Welding Workshop Business Website",
    year: "2024",
    metric: "100%",
    metricLabel: "Responsive Build",
    description:
      "A modern, responsive company profile showcasing fabrication services, completed workshop gallery, and instant WhatsApp quotation channels.",
    image: "/12.png",
    tags: ["React", "Tailwind CSS", "Vite"],
    link: "#",
  },
];

// ─────────────────────────────────────────────────────────────
//  Experience (Synced with latest CV — including AyiConnect)
// ─────────────────────────────────────────────────────────────
export const experiences = [
  {
    company: "AyiConnect",
    shortName: "AYICONNECT",
    role: "Frontend Developer & Technical SEO Specialist",
    type: "Remote",
    period: "Jun 2026 – Present",
    duration: "Current",
    location: "USA · Remote",
    website: "https://ayiconnection.com",
    description:
      "Building and optimizing responsive, SEO-ready marketplace pages and reusable UI components focused on Core Web Vitals (LCP, CLS, INP). Managing site-wide multilingual crawlability — dynamic metadata, canonical tags, hreflang, XML sitemaps, robots.txt, and Schema.org JSON-LD structured data.",
    skills: [
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Core Web Vitals",
      "JSON-LD",
      "Technical SEO",
    ],
    logo: "",
    badge: "AC",
  },
  {
    company: "Pamulang University",
    shortName: "PAMULANG UNIV.",
    role: "Backend Developer",
    type: "Full-time",
    period: "Jan 2024 – Present",
    duration: "Current",
    location: "Tangerang Selatan, Indonesia · On-site",
    website: "https://unpam.ac.id",
    description:
      "Designing and building scalable NestJS, TypeScript, and Prisma ORM REST APIs powering internal university platforms across registration, scheduling, admissions, and document management. Implemented normalized PostgreSQL schemas, JWT + granular RBAC, Swagger/OpenAPI docs, and slow-query optimization.",
    skills: [
      "TypeScript",
      "Node.js",
      "NestJS",
      "Prisma ORM",
      "PostgreSQL",
      "Swagger/OpenAPI",
      "JWT",
      "Laravel",
    ],
    logo: "/UNPAM_logo1.png",
    badge: "UP",
  },
  {
    company: "Nivessa Vinyl Records",
    shortName: "NIVESSA",
    role: "Full-Stack Developer",
    type: "Remote",
    period: "Oct 2025 – Oct 2026",
    duration: "1 yr 1 mo",
    location: "Los Angeles, CA, USA · Remote",
    website: "https://nivessa.com",
    description:
      "Engineered a real-time two-way inventory sync pipeline uniting Discogs API, UltimatePOS (MySQL), and MongoDB ERP via Bull queue workers & node-cron. Optimized 100K+ catalog aggregations with compound indexes and Redis multi-layer caching, integrated Stripe payments, and built an audit-logged admin CMS.",
    skills: [
      "TypeScript",
      "Node.js",
      "Express",
      "Next.js 14",
      "MongoDB",
      "MySQL",
      "Redis",
      "Bull",
      "Stripe API",
      "Discogs API",
    ],
    logo: "/image.png",
    badge: "NV",
  },
  {
    company: "Nexinus™",
    shortName: "NEXINUS",
    role: "Full-Stack Developer",
    type: "Remote",
    period: "Jun 2025 – Dec 2025",
    duration: "7 mos",
    location: "Haldia, India · Remote",
    website: "",
    description:
      "Built and maintained backend REST APIs with Node.js/NestJS, Prisma ORM, and PostgreSQL/MySQL alongside responsive React.js interfaces, end-to-end authentication, request/form validation, and async collaboration across a distributed international team.",
    skills: [
      "TypeScript",
      "Node.js",
      "NestJS",
      "React",
      "Prisma ORM",
      "PostgreSQL",
      "MySQL",
    ],
    logo: "/nexinus_logo.jpeg",
    badge: "NX",
  },
];

// ─────────────────────────────────────────────────────────────
//  Capabilities / Services (Merged with latest Tech Stack)
// ─────────────────────────────────────────────────────────────
export const services = [
  {
    id: "01",
    title: "Frontend & Technical SEO",
    shortTitle: "FRONTEND & SEO",
    description:
      "Fast, accessible, SEO-ready React & Next.js interfaces engineered for top Core Web Vitals (LCP, CLS, INP), multilingual hreflang, clean semantic HTML, and Schema.org JSON-LD structured data.",
    stack: skills.frontend,
  },
  {
    id: "02",
    title: "Backend Architecture & Databases",
    shortTitle: "BACKEND & DATA",
    description:
      "Resilient RESTful APIs, normalized PostgreSQL & MongoDB schemas, Redis multi-layer caching, and idempotent Bull/node-cron background pipelines built with TypeScript, Node.js, NestJS, and Prisma ORM.",
    stack: skills.backend,
  },
  {
    id: "03",
    title: "Integrations, Payments & Security",
    shortTitle: "INTEGRATIONS",
    description:
      "Production third-party sync pipelines and enterprise security — Stripe payments, Discogs & POS integrations, JWT + granular RBAC, SSO, Swagger/OpenAPI, Cloudflare Turnstile, and automated PDF/Excel reporting.",
    stack: skills.integrations,
  },
  {
    id: "04",
    title: "DevOps, Performance & Tooling",
    shortTitle: "DEVOPS & SCALE",
    description:
      "Database indexing & slow-query tuning, Dockerized services, Git/GitHub/GitLab workflows, and Linux production operations built for high reliability and clear async team collaboration.",
    stack: skills.tools,
  },
];

// ─────────────────────────────────────────────────────────────
//  Process Steps
// ─────────────────────────────────────────────────────────────
export interface ProcessStep {
  number: string;
  cadence: string;
  subtitle: string;
  title: string;
  description: string;
  deliverables: string[];
  artifacts: string[];
}

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    cadence: "Week 01",
    subtitle: "Discovery & System Architecture",
    title: "Plan & Architect",
    description:
      "Understanding product goals, user flows, database schemas, and technical constraints before a single line of code is written — eliminating costly rewrites later.",
    deliverables: [
      "Product Scope & Technical Spec",
      "Database ER Diagram & Schema",
      "REST API Contract & Auth Flow",
      "Component & Route Architecture",
    ],
    artifacts: ["System Blueprint", "PostgreSQL / MongoDB", "API Spec", "Milestones"],
  },
  {
    number: "02",
    cadence: "Week 02–05",
    subtitle: "Parallel Frontend & Backend Sprints",
    title: "Build & Develop",
    description:
      "Engineering responsive interfaces and resilient server-side APIs in parallel — clean, strongly typed, modular, and reviewed against real user scenarios.",
    deliverables: [
      "Responsive React / Next.js UI",
      "Scalable Node.js / NestJS APIs",
      "JWT Auth, Validation & Security",
      "Weekly Staging Demos & QA",
    ],
    artifacts: ["TypeScript", "React / Next.js", "NestJS / Node.js", "Docker"],
  },
  {
    number: "03",
    cadence: "Launch & Beyond",
    subtitle: "Production Rollout & Continuous Scale",
    title: "Launch & Support",
    description:
      "Smooth production deployment with performance auditing, observability, and ongoing iteration so your product stays fast, reliable, and ready to scale.",
    deliverables: [
      "Production Deployment & CI/CD",
      "Core Web Vitals & SEO Tuning",
      "Error Monitoring & Health Checks",
      "Post-Launch Feature Iteration",
    ],
    artifacts: ["Linux / AWS", "GitHub Actions", "Lighthouse Audit", "SLA Support"],
  },
];

export const engineeringPrinciples = [
  { code: "01", label: "Strongly Typed Codebases" },
  { code: "02", label: "Performance & SEO First" },
  { code: "03", label: "Async Remote-Ready" },
  { code: "04", label: "End-to-End Ownership" },
];

// ─────────────────────────────────────────────────────────────
//  Testimonials / Clients / Blogs (Preserved for compatibility)
// ─────────────────────────────────────────────────────────────
export const testimonials = [
  {
    quote:
      "Working with Fahrul was one of the best decisions we made for our web platform. He understood our vision, delivered clean & scalable code, and communicated clearly throughout the project.",
    name: "Ahmad Rizky",
    designation: "CTO, TechStartup ID",
    initials: "AR",
  },
  {
    quote:
      "Fahrul immediately understood our product goals and translated them into a beautifully optimized web experience. His technical expertise and collaborative spirit made a complex project feel effortless.",
    name: "Siti Rahayu",
    designation: "Co-Founder, EduPlatform",
    initials: "SR",
  },
  {
    quote:
      "Working with Fahrul was a game-changer for our platform revamp. He delivered scalable, high-quality code and brought clarity to the entire process. Communication was seamless from start to finish.",
    name: "Budi Santoso",
    designation: "Head of Product, DigiKreasi",
    initials: "BS",
  },
];

export const clients = [
  { name: "AyiConnect", logo: null },
  { name: "Pamulang University", logo: "/UNPAM_logo1.png" },
  { name: "Nivessa Vinyl", logo: "/image.png" },
  { name: "Nexinus", logo: "/nexinus_logo.jpeg" },
  { name: "PAW Directory", logo: null },
  { name: "SMK Sasmita", logo: null },
];

export const blogs = [
  {
    id: 1,
    category: "Frontend",
    date: "Dec 12, 2025",
    title: "Frontend vs. Backend: Which Path Should You Choose?",
    excerpt:
      "Both paths offer rewarding careers. Here's a deep dive into the differences, salary expectations, and how to decide which direction suits you.",
    gradient: "from-blue-900/40 to-purple-900/40",
  },
  {
    id: 2,
    category: "Development",
    date: "Dec 27, 2025",
    title: "SEO for Developers: Optimizing Websites for Better Rankings",
    excerpt:
      "Learn the technical SEO fundamentals every developer should know to boost organic traffic and improve website visibility in search engines.",
    gradient: "from-emerald-900/40 to-teal-900/40",
  },
  {
    id: 3,
    category: "Freelancing",
    date: "May 31, 2025",
    title: "Working Remotely as a Full Stack Developer: My Workflow & Tools",
    excerpt:
      "My personal toolkit and daily workflow as a remote full stack developer — from project management to communication and code quality.",
    gradient: "from-orange-900/40 to-red-900/40",
  },
];
