// ─────────────────────────────────────────────────────────────
//  All site content lives here. Edit this file, not the components.
//  Lines marked  // VERIFY  are drafts — confirm or rewrite them
//  before publishing so everything on the site is accurate.
// ─────────────────────────────────────────────────────────────

export type Link = { label: string; href: string };

export type Project = {
  id: string;
  name: string;
  year: string;
  status: "active" | "shipped" | "in-progress";
  summary: string;
  stack: string[];
  role: string;
  securityNotes: string[];
  links: Link[];
};

export type Job = {
  org: string;
  title: string;
  period: string;
  location: string;
  summary: string;
};

export const profile = {
  name: "Aarush Patel",
  handle: "aarush",
  role: "Software Developer · Security & Data",
  location: "Brossard, QC",
  timezone: "America/Toronto",
  status: "Seeking Winter / Summer 2027 internships",
  tagline:
    "CS Technology student building secure, well-tested systems — from microservices to market-data pipelines.",
  intro: [
    "Computer Science Technology student at Champlain College Saint-Lambert (DEC, June 2027).",
    "Heading to Concordia in Fall 2027 for cybersecurity or data science.",
    "I like systems that are fast, observable, and hard to break.",
  ],
  email: "aarushpatel55823@gmail.com",
  github: "https://github.com/AarushP06",
  linkedin: "https://www.linkedin.com/in/aarup2006/",
  resume: "/resume.pdf",
  resumeFr: "/resume-fr.pdf",
  // Put a photo at /public/me.jpg (portrait, about 800x1000). Set to "" to show initials instead.
  photo: "/me.jpg",
};

export const focus = [
  "APPSEC",
  "CLOUD",
  "MICROSERVICES",
  "AUTH & IAM",
  "DATA PIPELINES",
  "DOCKER",
  "FULL-STACK",
  "THREAT MODELING",
];

export const projects: Project[] = [
  {
    id: "notify",
    name: "Notify",
    year: "2026–27",
    status: "in-progress",
    summary:
      "Notification of Obituary & Transfer of Information — a system for Sun Life Financial that flags deceased pension clients by matching obituary data to client profiles.",
    stack: ["TypeScript", "React", "REST API", "Jira / Scrum"], // VERIFY stack
    role: "Owns the statistics dashboard use case (View Dashboard); C4 architecture diagrams; sprint planning.",
    securityNotes: [
      "Handles sensitive personal data → designed around least-privilege access to client records", // VERIFY
      "Investigation and dispute flows keep an audit trail of status changes", // VERIFY
    ],
    links: [{ label: "repo", href: "https://github.com/AarushP06/Notify" }],
  },
  {
    id: "petclinic",
    name: "Champlain Pet Clinic",
    year: "2026",
    status: "shipped",
    summary:
      "Large multi-team microservices platform. I'm on the PROD (products) team: shipping features, seeding data, and reviewing pull requests across services.",
    stack: ["Java", "Spring Boot", "React", "Docker", "Microservices"],
    role: "PROD team developer · Sprint 3 scrum master · cross-team PR reviewer.",
    securityNotes: [
      "Structured code review (blocking / suggestion / nit) before anything merges",
      "Service ownership boundaries — changes to another team's service need their reviewer",
    ],
    links: [
      { label: "repo", href: "https://github.com/cgerard321/champlain_petclinic" },
    ],
  },
  {
    id: "quantlab",
    name: "QuantLab",
    year: "2026",
    status: "active",
    summary:
      "Market-data backtesting framework: load price history, run trading strategies against it, and compare results on a dashboard.",
    stack: ["Python", "pandas", "Flask", "Docker", "Vercel"],
    role: "Solo project — design, data pipeline, backtest engine, deployment.",
    securityNotes: [
      "Containerized with Docker for reproducible runs",
      "Static dashboard deployment — no exposed backend surface", // VERIFY
    ],
    links: [
      { label: "live", href: "https://quantlab-backtester.vercel.app" },
      { label: "repo", href: "https://github.com/AarushP06/quantlab-backtester" }, // VERIFY URL
    ],
  },
  {
    id: "eventticketing",
    name: "Event Ticketing",
    year: "2026",
    status: "shipped",
    summary:
      "Event booking platform: an ASP.NET Core MVC frontend that calls a separate Web API for events and reservations, with approval, cancellation and calendar views. Deployed on Azure.",
    stack: ["C#", "ASP.NET Core MVC", "Web API", "EF Core", "SQL Server", "Docker", "Azure", "Bicep", "xUnit"],
    role: "Frontend lead, plus the remaining backend features · team of 3.",
    securityNotes: [
      "Sign-in with role-based access (admin vs member); the API uses JWT",
      "Secrets live in Azure Key Vault, reached through managed identities, never in the repo",
      "Azure SQL firewall only accepts the two apps' outbound addresses",
      "Infrastructure as code (Bicep) plus automated deployment checks of access restrictions",
    ],
    links: [
      { label: "live", href: "https://u54-2330241-mvc.azurewebsites.net" },
      { label: "repo", href: "https://github.com/AarushP06/EventTicketing" },
    ],
  },
  {
    id: "swiftrover",
    name: "IoT SwiftRover",
    year: "2025",
    status: "shipped",
    summary:
      "Raspberry Pi robot that follows a black line with IR sensors, avoids obstacles with an ultrasonic sensor, and streams live MQTT telemetry to an Adafruit IO dashboard, with a Flask web app for remote monitoring and control.",
    stack: ["Python", "Raspberry Pi", "MQTT", "Adafruit IO", "Flask", "PostgreSQL (Neon)", "Render"],
    role: "Hardware and testing · team of 2 · IoT course, Fall 2025.",
    securityNotes: ["API keys and pin settings kept in a separate config file, out of the source code"],
    links: [
      { label: "live", href: "https://swiftrover.onrender.com" },
      { label: "demo video", href: "https://www.youtube.com/shorts/C6nwZ4KSzSc" },
      { label: "repo", href: "https://github.com/AarushP06/SwiftRover" },
    ],
  },
];

export const experience: Job[] = [
  {
    org: "Concordia University — CISE",
    title: "Research Intern (incoming)",
    period: "2027",
    location: "Montréal, QC",
    summary: "Full-time research internship with Prof. Amin Hammad. Project to be assigned.",
  },
  {
    org: "Léquipeur",
    title: "Sales Associate",
    period: "Nov 2025 – Present",
    location: "Quartier DIX30, Brossard, QC",
    summary: "Advise customers in English and French, turning technical product specs into clear recommendations, as part of a team of 10+ associates.",
  },
];

export const education = [
  {
    school: "Champlain College Saint-Lambert",
    detail: "DEC — Computer Science Technology",
    period: "Expected June 2027",
  },
  {
    school: "Concordia University",
    detail: "Cybersecurity or Data Science (planned)",
    period: "From Fall 2027",
  },
];

export const certs = [
  // Only list a cert as earned once you've passed the exam.
  { name: "Applied AI Certificate — Champlain College", status: "earned" },
  { name: "Generative AI — Ethical Practices & Technical Insights", status: "earned" },
  { name: "AWS Certified Cloud Practitioner", status: "planned" },
  { name: "AWS Solutions Architect – Associate", status: "planned" },
];

export const skills: Record<string, string[]> = {
  languages: ["TypeScript", "Java", "Python", "C#", "Swift", "SQL"],
  backend: ["Spring Boot", "ASP.NET Core", "Flask", "REST", "Microservices"],
  frontend: ["React", "Next.js", "Tailwind", "SwiftUI"],
  "cloud/ops": ["Docker", "Azure", "AWS (learning)", "Vercel"],
  data: ["pandas", "PostgreSQL", "MySQL", "MongoDB"],
  security: ["AuthN / AuthZ", "Code review", "Secure headers / CSP"],
};
