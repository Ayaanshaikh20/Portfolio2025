import portraitImg from "../assets/img/ayaan-portrait.jpg";
import resumePdf from "../assets/img/ayaan_resume.pdf";
import skybloomLogo from "../assets/img/skybloom-logo.png";
import logoCareerCompass from "../assets/img/logoCareerCompass.png";
import careerCompassLogin from "../assets/img/careercompass-login.png";
import careerCompassRegister from "../assets/img/cc-register.png";
import rcoeImg from "../assets/img/rcoe-1.jpg";

export const profile = {
  name: "Muhammad Ayaan Shaikh",
  shortName: "Ayaan Shaikh",
  monogram: "AS",
  role: "Software Engineer",
  headline: "Full-Stack & Serverless AWS Engineer",
  experienceYears: "3.5+ Years",
  stackLine: "Node.js · React.js · PostgreSQL · AWS",
  summary:
    "Software engineer with 3.5 years of experience building serverless AWS applications, secure role-based platforms, and real-time products using Node.js, React.js, and PostgreSQL. Delivered enterprise and government-facing systems end to end, from automated vendor verification to a WhatsApp chatbot serving 10K+ messages a month.",
  location: "Mumbai, India",
  email: "work.ayaanshaikh@gmail.com",
  github: "https://github.com/Ayaanshaikh20",
  linkedin: "https://www.linkedin.com/in/ayaanshaikh20",
  portrait: portraitImg,
  resumePdf,
};

export const telemetryMetrics = [
  {
    value: "3.5+ yrs",
    label: "Engineering",
    detail: "Enterprise & Gov Systems",
  },
  {
    value: "10K+/mo",
    label: "Message Volume",
    detail: "WhatsApp Cloud API Bot",
  },
  {
    value: "-40%",
    label: "Import Latency",
    detail: "FastAPI Parallel Pipeline",
  },
  {
    value: "811/1000",
    label: "AWS CLF-C02",
    detail: "Certified Cloud Practitioner",
  },
];

export const architectureBlueprints = {
  onboarding: {
    id: "onboarding",
    title: "Serverless Vendor Onboarding & KYC Pipeline",
    subtitle: "Godrej Infotech · Sole Developer",
    layers: [
      {
        id: "client",
        tag: "FRONTEND",
        name: "AWS Amplify",
        tech: "React Portal",
        detail: "Multi-step vendor onboarding UI, S3 pre-signed uploads, and risk review workflows.",
      },
      {
        id: "gateway",
        tag: "INGRESS",
        name: "API Gateway",
        tech: "REST Endpoints",
        detail: "Request validation, auth enforcement, and routing into serverless compute handlers.",
      },
      {
        id: "compute",
        tag: "COMPUTE",
        name: "AWS Lambda",
        tech: "Node.js Runtime",
        detail: "Orchestrates GSTIN, PAN, UIN, and bank account verification with risk-based scoring.",
      },
      {
        id: "integrations",
        tag: "EXTERNAL + STORAGE",
        name: "KYC APIs · S3 · SES",
        tech: "Async & Docs",
        detail: "Third-party identity checks, encrypted S3 document persistence, and SES approval notifications.",
      },
    ],
  },
  whatsapp: {
    id: "whatsapp",
    title: "Government WhatsApp Webhook & RBAC Platform",
    subtitle: "State Intelligence Department, Bengaluru",
    layers: [
      {
        id: "channel",
        tag: "CHANNEL",
        name: "WhatsApp Cloud API",
        tech: "Meta Webhooks",
        detail: "Receives and dispatches verified inbound/outbound webhook events across 10+ services.",
      },
      {
        id: "api",
        tag: "SERVER",
        name: "Node.js + Express",
        tech: "Webhook Router",
        detail: "Handles 10K+ monthly messages with deterministic state routing and payload verification.",
      },
      {
        id: "auth",
        tag: "SECURITY",
        name: "RBAC + Admin Panel",
        tech: "Access Controls",
        detail: "Granular role-based access control governing sensitive department data and audit views.",
      },
      {
        id: "db",
        tag: "DATA",
        name: "SQL Database",
        tech: "Relational Store",
        detail: "Stores structured session state, service records, and role-scoped query results.",
      },
    ],
  },
  skybloom: {
    id: "skybloom",
    title: "Skybloom Real-Time Social Commerce Backend",
    subtitle: "OVHcloud Linux VPS · Mauritius",
    layers: [
      {
        id: "mobile",
        tag: "CLIENT",
        name: "Mobile App",
        tech: "Firebase Auth",
        detail: "Authenticated mobile requests plus persistent WebSocket connections for live chat.",
      },
      {
        id: "proxy",
        tag: "EDGE",
        name: "Nginx Reverse Proxy",
        tech: "OVHcloud VPS",
        detail: "TLS termination, HTTP/WS proxying, rate limiting, and request-level access logs.",
      },
      {
        id: "runtime",
        tag: "RUNTIME",
        name: "Node.js + PM2",
        tech: "REST + Socket.IO",
        detail: "Clustered API processes, real-time Socket.IO chat rooms, and Multer image compression (-25% upload time).",
      },
      {
        id: "persistence",
        tag: "STORAGE",
        name: "PostgreSQL + R2",
        tech: "Relational + Object",
        detail: "Normalized PostgreSQL commerce schema paired with zero-egress Cloudflare R2 media storage.",
      },
    ],
  },
};

export const experiences = [
  {
    id: "godrej",
    company: "Godrej Infotech Ltd.",
    role: "Assistant Manager",
    period: "Dec 2025 – Present",
    location: "Mumbai, India",
    badge: "Current",
    coreStack: ["AWS Lambda", "API Gateway", "AWS CDK", "Amplify", "S3", "SES", "React.js", "Node.js"],
    initiatives: [
      {
        name: "Business Partner Onboarding Portal",
        tag: "Sole Developer · Serverless",
        impact: "Automated KYC & Risk Scoring",
        description:
          "Architected and shipped a serverless onboarding portal (AWS Lambda, API Gateway, Amplify) automating GSTIN, PAN, UIN, and bank account verification via third-party APIs, complete with risk-based scoring, approval workflows, S3 document uploads, and SES email notifications.",
        architectureId: "onboarding",
      },
      {
        name: "DGFT eBRC Integration",
        tag: "Data Pipeline",
        impact: "S3 -> Power BI / Power Automate",
        description:
          "Designed an Amazon API Gateway REST API that ingests JSON payloads directly into Amazon S3, enabling downstream Power BI reporting and automated Power Automate workflows.",
      },
      {
        name: "POCRR Infrastructure Migration",
        tag: "Infrastructure as Code",
        impact: "AWS CDK",
        description:
          "Migrated the serverless backend infrastructure to AWS CDK, establishing version-controlled infrastructure definitions and repeatable deployments.",
      },
      {
        name: "Welding System (WPQ / WPS / PQR)",
        tag: "Master Data & Validation",
        impact: "Reduced Data Duplication",
        description:
          "Engineered a centralized Dropdown Value Master to eliminate duplicate master records and implemented regex and form validations across WPQ, WPS, and PQR modules.",
      },
      {
        name: "CCM Access Control",
        tag: "Session Security",
        impact: "Concurrent-Login Guard",
        description:
          "Implemented concurrent-login control to govern simultaneous user sessions and strengthen enterprise access security.",
      },
    ],
  },
  {
    id: "prosoft",
    company: "Prosoft E-Solutions India Pvt. Ltd.",
    role: "Software Developer",
    period: "May 2024 – Dec 2025",
    location: "Belgaum, India",
    coreStack: ["Node.js", "Express.js", "React.js", "FastAPI", "SQL", "WhatsApp Cloud API"],
    initiatives: [
      {
        name: "WhatsApp Chatbot — State Intelligence Department, Bengaluru",
        tag: "Government Production System",
        impact: "10+ Services · 10K+ Monthly Messages",
        description:
          "Built a webhook-driven backend with Node.js, Express.js, and SQL integrating the WhatsApp Cloud API; supports 10+ citizen and department services with role-based access control (RBAC) and admin controls.",
        architectureId: "whatsapp",
      },
      {
        name: "C5 CAT Analyzer — IPDR File Import Module",
        tag: "Data Processing & UI Modernization",
        impact: "40% Faster Import Processing",
        description:
          "Modernized the legacy interface in React.js with multilingual support and built a PDF, Excel, and XLSX import pipeline featuring drag-and-drop column mapping, cutting import processing time by 40% via FastAPI and parallel processing.",
      },
    ],
  },
  {
    id: "codearray",
    company: "CodeArray Technologies Pvt. Ltd.",
    role: "Associate Software Engineer",
    period: "Jun 2023 – May 2024",
    location: "Mumbai, India",
    coreStack: ["React.js", "Redux Toolkit", "REST APIs", "RBAC"],
    initiatives: [
      {
        name: "Clinicsoft & EZ Order Platforms",
        tag: "Enterprise Admin & RBAC",
        impact: "Role-Specific Workflows",
        description:
          "Developed RBAC modules and configurable admin dashboards for Clinicsoft and EZ Order using React.js, Redux Toolkit, and REST APIs, including structured order-processing workflows and granular access controls.",
      },
    ],
  },
];

export const projects = [
  {
    id: "skybloom",
    name: "Skybloom",
    subtitle: "Live E-Commerce Mobile App — Backend Architecture",
    role: "Backend Developer · Mauritius",
    status: "Live Production",
    logo: skybloomLogo,
    logoBg: "bg-white",
    playStoreUrl: "https://play.google.com/store/apps/details?id=com.skybloom",
    highlightsMetric: "25% Faster Uploads · Real-Time Socket.IO",
    summary:
      "End-to-end backend services, normalized PostgreSQL schema, real-time messaging, and Linux VPS infrastructure powering a live social commerce mobile platform.",
    bullets: [
      "Designed the PostgreSQL schema and core backend services for a social commerce platform; integrated Firebase Authentication, rate limiting, and operational monitoring.",
      "Deployed on an OVHcloud Linux VPS managed with PM2 behind an Nginx reverse proxy, with structured server-side logging for troubleshooting.",
      "Implemented Socket.IO real-time chat and Cloudflare R2 image storage; improved upload performance by 25% using Multer and image compression.",
    ],
    stack: [
      "Node.js",
      "PostgreSQL",
      "Socket.IO",
      "Firebase Auth",
      "Cloudflare R2",
      "Multer",
      "Nginx",
      "PM2",
      "Linux VPS",
    ],
    architectureId: "skybloom",
  },
  {
    id: "careercompass",
    name: "CareerCompass",
    subtitle: "Full-Stack Job Application & Pipeline Tracker",
    role: "Full-Stack Developer",
    status: "Live",
    logo: logoCareerCompass,
    logoBg: "bg-white",
    liveUrl: "https://careercompass.shaikhayaan.com/",
    repoUrl: "https://github.com/Ayaanshaikh20/CareerCompass/",
    screenshots: [
      { label: "Sign In", src: careerCompassLogin },
      { label: "Onboarding", src: careerCompassRegister },
    ],
    summary:
      "Full-stack application tracker designed to centralize multi-platform job pipelines with session-safe JWT auth and serverless AWS deployment.",
    bullets: [
      "Built a full-stack job tracking web application allowing users to organize and monitor applications across platforms.",
      "Implemented JWT authentication and authorization paired with Axios interceptors for session-safe access control.",
      "Developed Node.js and Express.js REST services backed by PostgreSQL, paired with a responsive Material UI and Vite frontend.",
      "Deployed the frontend via AWS Amplify auto-builds and the serverless API backend on AWS Lambda.",
    ],
    stack: [
      "React",
      "Vite",
      "Material UI",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "JWT",
      "AWS Lambda",
      "AWS Amplify",
    ],
  },
];

export const skillDomains = [
  {
    index: "01",
    category: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    index: "02",
    category: "Backend & Real-Time",
    items: ["Node.js", "Express.js", "REST APIs", "Socket.IO", "FastAPI"],
  },
  {
    index: "03",
    category: "Frontend & State",
    items: ["React.js", "Next.js", "Vite", "Redux Toolkit", "TanStack Query", "Tailwind CSS"],
  },
  {
    index: "04",
    category: "Databases & Storage",
    items: ["PostgreSQL", "DynamoDB", "Amazon S3", "Cloudflare R2"],
  },
  {
    index: "05",
    category: "Cloud & AWS",
    items: ["AWS Lambda", "API Gateway", "IAM", "EventBridge", "SES", "AWS CDK", "Amplify"],
  },
  {
    index: "06",
    category: "DevOps & Tooling",
    items: ["Linux", "Nginx", "PM2", "GitHub Actions", "Git", "GitHub", "Kiro IDE", "Amazon Q Developer"],
  },
];

export const certification = {
  name: "AWS Certified Cloud Practitioner",
  code: "CLF-C02",
  issuer: "Amazon Web Services",
  score: "811 / 1000",
  validity: "Sep 2026 – Sep 2029",
  focusAreas: [
    "Serverless & Event-Driven AWS Services",
    "IAM Least-Privilege & Security Controls",
    "Cloud Architecture, Billing & Operations",
  ],
};

export const education = {
  degree: "B.E. in Computer Engineering",
  institution: "Rizvi College of Engineering",
  location: "Mumbai, India",
  period: "Aug 2019 – May 2023",
  grade: "8.23 CGPA",
  image: rcoeImg,
};
