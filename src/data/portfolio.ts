// ─────────────────────────────────────────────────────────────
//  Portfolio Data — Fahrul Maulana
// ─────────────────────────────────────────────────────────────

export const personalInfo = {
  name: "Fahrul Maulana",
  firstName: "Fahrul",
  lastName: "Maulana",
  role: "Full Stack Developer",
  tagline: "Open for collaborations & full-stack roles.",
  location: "Tangerang Selatan, Indonesia",
  coordinates: "6.34° S, 106.74° E",
  signature: "From Indonesia with Code.",
  email: "fahruluyah12@gmail.com",
  phone: "+62 812-1215-4019",
  bio: "I craft fast, scalable, and user-friendly web applications with modern JavaScript frameworks — combining React on the frontend with robust server-side solutions using Node.js.",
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
//  Skills
// ─────────────────────────────────────────────────────────────
export const skills = {
  frontend: [
    "HTML",
    "CSS",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Tailwind CSS",
    "Vite",
  ],
  backend: [
    "Node.js",
    "NestJS",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "PHP",
    "Laravel",
    "REST API",
  ],
  tools: ["Git", "GitHub", "Docker", "Postman", "VS Code", "Linux", "AWS"],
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
    metric: "300K+",
    metricLabel: "Catalog Records",
    description:
      "Full-stack e-commerce platform for one of LA's largest vinyl record stores. Features a 300,000+ product catalog, cart & wishlist, buy/sell/trade system, live events listings, in-store inventory management, and worldwide shipping.",
    image: "/nivessa.png",
    tags: ["Next.js", "Node.js", "PostgreSQL", "REST API"],
    link: "https://nivessa.com",
  },
  {
    id: 1,
    code: "02",
    title: "PPDB",
    designation: "Digital Enrollment Platform",
    year: "2024",
    metric: "E2E",
    metricLabel: "Admission Suite",
    description:
      "PPDB has streamlined the entire student admission process for SMK Sasmita with an intuitive registration flow, automated verification, and secure role-based dashboards.",
    image: "/ppdb.png",
    tags: ["NestJS", "React", "PostgreSQL", "JWT"],
    link: "#",
  },
  {
    id: 2,
    code: "03",
    title: "Journal Management",
    designation: "Research Submission & Review System",
    year: "2024",
    metric: "3-TIER",
    metricLabel: "Editorial Workflow",
    description:
      "Brings clarity, control, and speed to academic journal publishing — uniting authors, peer reviewers, and chief editors in a structured submission pipeline.",
    image: "/majour.png",
    tags: ["Next.js", "Node.js", "MongoDB", "REST API"],
    link: "#",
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
//  Experience
// ─────────────────────────────────────────────────────────────
export const experiences = [
  {
    company: "Nivessa Vinyl Records",
    shortName: "NIVESSA",
    role: "Full Stack Developer",
    type: "Part-time",
    period: "Oct 2025 – Present",
    duration: "8 mos",
    location: "Los Angeles, California · Remote",
    description:
      "Building and maintaining full-stack features for a vinyl records platform, handling everything from API design to frontend UI. Working remotely across time zones to deliver music discovery and catalog management features.",
    skills: ["MongoDB", "Next.js", "Node.js", "TypeScript"],
    logo: "/image.png",
    badge: "NV",
  },
  {
    company: "Pamulang University",
    shortName: "PAMULANG UNIV.",
    role: "Back End Developer",
    type: "Full-time · Apprenticeship",
    period: "Jan 2024 – Present",
    duration: "2 yrs 5 mos",
    location: "Tangerang Selatan, Banten, Indonesia · On-site",
    description:
      "Started as an intern at Yayasan Sasmita Jaya (Pamulang University), building an Online Student Admission (PMB) system for SMK 1 & SMK 2 Sasmita end-to-end. Continued as a full-time Back End Developer, designing RESTful APIs, managing databases, and collaborating with cross-functional teams.",
    skills: ["NestJS", "Node.js", "PostgreSQL", "PHP", "Laravel", "JavaScript", "REST API"],
    logo: "/UNPAM_logo1.png",
    badge: "UP",
  },
  {
    company: "Nexinus™",
    shortName: "NEXINUS",
    role: "Fullstack Developer",
    type: "Part-time",
    period: "Jun 2025 – Dec 2025",
    duration: "7 mos",
    location: "Haldia, West Bengal, India · Remote",
    description:
      "Contributed as a remote fullstack developer, building web application features from UI components to backend services. Collaborated with an international team to ship product updates, improve performance, and integrate third-party APIs.",
    skills: ["React", "Node.js", "MongoDB", "Next.js"],
    logo: "/nexinus_logo.jpeg",
    badge: "NX",
  },
];

// ─────────────────────────────────────────────────────────────
//  Capabilities / Services (Merged with Tech Stack)
// ─────────────────────────────────────────────────────────────
export const services = [
  {
    id: "01",
    title: "Frontend Engineering",
    shortTitle: "FRONTEND",
    description:
      "Pixel-perfect, responsive interfaces using React, Next.js, and Tailwind CSS. Translating editorial designs into fast, accessible, and expressive user experiences.",
    stack: skills.frontend,
  },
  {
    id: "02",
    title: "Server Logic & API Development",
    shortTitle: "BACKEND & API",
    description:
      "Scalable RESTful architectures, secure authentication flows, and reliable database modeling built with Node.js, NestJS, Express, PostgreSQL, and MongoDB.",
    stack: skills.backend,
  },
  {
    id: "03",
    title: "Full Stack Application Delivery",
    shortTitle: "FULL STACK",
    description:
      "End-to-end web products engineered from zero to production — uniting high-craft interfaces with resilient server-side systems for e-commerce, edtech, and SaaS.",
    stack: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "MongoDB", "JWT"],
  },
  {
    id: "04",
    title: "DevOps, Cloud & Tooling",
    shortTitle: "DEVOPS & TOOLS",
    description:
      "Clean Git workflows, containerized environments, API testing suites, and cloud-ready deployments built for stability and maintainable team collaboration.",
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
  { name: "Pamulang University", logo: "/UNPAM_logo1.png" },
  { name: "Nivessa Vinyl", logo: null },
  { name: "Nexinus", logo: "/nexinus_logo.jpeg" },
  { name: "Indian Jaya", logo: null },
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
