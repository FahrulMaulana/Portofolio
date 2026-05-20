// ─────────────────────────────────────────────────────────────
//  Portfolio Data — Fahrul Maulana
// ─────────────────────────────────────────────────────────────

export const personalInfo = {
  name: "Fahrul Maulana",
  firstName: "Fahrul",
  lastName: "Maulana",
  role: "Full Stack Developer",
  tagline: "Hey, 👋 I'm a Full Stack Developer",
  email: "fahrulmaulana.dev@gmail.com",
  phone: "+62 812-1215-4019",
  bio: "I craft fast, scalable, and user-friendly web applications with modern JavaScript frameworks — combining React on the frontend with robust server-side solutions using Node.js.",
  cvUrl: "/fahrulCV.pdf",
  profileImage: "/foto1.png",
  socials: [
    { label: "GitHub",     href: "https://github.com/FahrulMaulana" },
    { label: "LinkedIn",   href: "https://www.linkedin.com/in/fahrul-maulana-3297b616b" },
    { label: "Instagram",  href: "https://www.instagram.com/fhlmln_828" },
    { label: "WhatsApp",   href: "https://wa.me/6281212154019" },
  ],
  stats: [
    { value: "2+",  label: "Years in Experience" },
    { value: "5+",  label: "Clients Worldwide" },
    { value: "10+", label: "Completed Projects" },
  ],
};

// ─────────────────────────────────────────────────────────────
//  Skills
// ─────────────────────────────────────────────────────────────
export const skills = {
  frontend: [
    "HTML", "CSS", "JavaScript", "TypeScript",
    "React", "Next.js", "Tailwind CSS", "Vite",
  ],
  backend: [
    "Node.js", "NestJS", "Express.js",
    "MongoDB", "PostgreSQL", "PHP", "Laravel", "REST API",
  ],
  tools: [
    "Git", "GitHub", "Docker", "Postman",
    "VS Code", "Linux", "AWS",
  ],
};

// ─────────────────────────────────────────────────────────────
//  Projects
// ─────────────────────────────────────────────────────────────
export const projects = [
  {
    id: 1,
    title: "PPDB",
    designation: "Digital Enrollment Platform",
    description:
      "PPDB has streamlined the entire student admission process with its intuitive interface and powerful features. Built for modern schools that need a reliable digital solution.",
    image: "/ppdb.png",
    tags: ["NestJS", "React", "PostgreSQL", "JWT"],
    link: "#",
  },
  {
    id: 2,
    title: "Journal Management",
    designation: "Research Submission & Review System",
    description:
      "This platform brings clarity, control, and convenience to managing academic journals. Built for editors, reviewers, and authors alike.",
    image: "/majour.png",
    tags: ["Next.js", "Node.js", "MongoDB", "REST API"],
    link: "#",
  },
  {
    id: 3,
    title: "YTMP3",
    designation: "YouTube to MP3 Downloader",
    description:
      "A simple application to download MP3 audio from YouTube videos. Users paste a YouTube link and get high-quality audio files in seconds.",
    image: "/mp3.png",
    tags: ["Node.js", "Express", "JavaScript", "HTML/CSS"],
    link: "#",
  },
  {
    id: 4,
    title: "Company Profile",
    designation: "Welding Workshop Business Website",
    description:
      "A modern and responsive company profile website showcasing services, project gallery, and contact information in a clean user-friendly layout.",
    image: "/12.png",
    tags: ["React", "Tailwind CSS", "Vite"],
    link: "#",
  },
  {
    id: 5,
    title: "PAW Directory",
    designation: "Local Business Directory Platform",
    description:
      "PAW directory connects people with trusted local businesses in seconds — the easiest way to discover what's around you.",
    image: "/b2.png",
    tags: ["Next.js", "MongoDB", "Tailwind CSS"],
    link: "#",
  },
];

// ─────────────────────────────────────────────────────────────
//  Experience
// ─────────────────────────────────────────────────────────────
export const experiences = [
  {
    company: "Nivessa Vinyl Records",
    role: "Full Stack Developer",
    type: "Part-time",
    period: "Oct 2025 – Present",
    duration: "8 mos",
    location: "Los Angeles, California · Remote",
    description:
      "Building and maintaining full-stack features for a vinyl records platform, handling everything from API design to frontend UI. Working remotely across time zones to deliver music discovery and catalog management features.",
    skills: ["MongoDB", "Next.js", "Node.js", "TypeScript"],
    logo: "/nivessa_logo.png",
    badge: "NV",
  },
  {
    company: "Universitas Pamulang",
    role: "Back End Developer",
    type: "Full-time",
    period: "Sep 2024 – Present",
    duration: "1 yr 9 mos",
    location: "Tangerang Selatan, Banten, Indonesia · On-site",
    description:
      "Developing and maintaining server-side systems for the university's internal digital infrastructure. Responsible for designing RESTful APIs, managing databases, and collaborating with cross-functional teams to deliver reliable backend services.",
    skills: ["NestJS", "Node.js", "PostgreSQL", "PHP", "Laravel", "JavaScript", "REST API"],
    logo: "/UNPAM_logo1.png",
    badge: "UP",
  },
  {
    company: "Universitas Pamulang",
    role: "Back End Developer",
    type: "Apprenticeship",
    period: "Jan 2024 – Aug 2024",
    duration: "8 mos",
    location: "Tangerang Selatan, Banten, Indonesia",
    description:
      "Interned at Yayasan Sasmita Jaya (Universitas Pamulang), where I built an Online Student Admission (PMB) system for SMK 1 Sasmita & SMK 2 Sasmita — one of the foundation's many business initiatives. Handled backend architecture, API development, and database design end-to-end.",
    skills: ["NestJS", "JavaScript", "Node.js", "PostgreSQL", "REST API"],
    logo: "/UNPAM_logo1.png",
    badge: "UP",
  },
  {
    company: "Nexinus™",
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
//  Services
// ─────────────────────────────────────────────────────────────
export const services = [
  {
    id: "01",
    title: "Custom Web Development",
    description:
      "Build complete web applications from scratch — frontend to backend — optimized for speed, security, and scalability. Every line of code is clean, documented, and performance-focused.",
  },
  {
    id: "02",
    title: "Frontend Engineering",
    description:
      "Pixel-perfect, responsive interfaces using React, Next.js, and Tailwind CSS. I translate designs into fast, accessible, and interactive user experiences that work flawlessly on all devices.",
  },
  {
    id: "03",
    title: "Server Logic & API Development",
    description:
      "RESTful and efficient backend services built with Node.js, NestJS, and Express. I design scalable architectures, secure API endpoints, and reliable database integrations.",
  },
  {
    id: "04",
    title: "Full Stack Application Development",
    description:
      "End-to-end web applications that handle everything from UI/UX to databases. I bridge the gap between frontend and backend for a seamless, cohesive product experience.",
  },
];

// ─────────────────────────────────────────────────────────────
//  Testimonials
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

// ─────────────────────────────────────────────────────────────
//  Clients (marquee logos / names)
// ─────────────────────────────────────────────────────────────
export const clients = [
  { name: "Universitas Pamulang", logo: "/UNPAM_logo1.png" },
  { name: "Nivessa Vinyl",        logo: null },
  { name: "Nexinus",              logo: "/nexinus_logo.jpeg" },
  { name: "Indian Jaya",          logo: null },
  { name: "PAW Directory",        logo: null },
  { name: "SMK Sasmita",          logo: null },
];

// ─────────────────────────────────────────────────────────────
//  Blog Posts
// ─────────────────────────────────────────────────────────────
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
