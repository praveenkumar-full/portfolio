import type { FAQItem, Project, ServiceItem, Skill, SocialLink, TimelineItem } from "@/types";

export const SITE_URL = "https://praveenkumar-personalportfolio.netlify.app/";

export const profile = {
  name: "Praveen Kumar C",
  location: "Tiruchirappalli, Tamil Nadu, India",
  role: "Product, Web & Agentic AI Engineer",
  taglines: [
    "CRM, ERP & SaaS Engineer",
    "HRMS & Business Apps",
    "Website Design & UI",
    "Agentic AI & APIs",
  ],
  email: "djpraveenkumar5@gmail.com",
  phone: "+91 8903164053",
  resumeUrl: "/files/Praveenupdate.pdf",
  avatar: "/images/profile-headshot.png",
  logo: "/images/logo.png",
  heroImage: "/images/profile-headshot.png",
  about: [
    "Full Stack & AI Engineer at Senchola Technology Solutions in Tiruchirappalli. I build clean business products—CRM, ERP, SaaS, HRMS workflows, custom apps, and brand websites.",
    "Focused on practical delivery, responsive UI, solid backend APIs, and Agentic AI automation that teams actually enjoy using.",
  ],
};

export const coursework = [
  "CRM & ERP Systems",
  "SaaS & HRMS",
  "Websites & Apps",
  "Agentic AI & RAG",
  "FastAPI & Spring Boot",
  "Docker & Linux",
];

export const skills: Skill[] = [
  // Frontend & Web (8)
  { name: "React", icon: "react", category: "frontend", badge: "Web Apps" },
  { name: "Next.js", icon: "next", category: "frontend", badge: "SSR & SEO" },
  { name: "TypeScript", icon: "typescript", category: "frontend", badge: "Type Safety" },
  { name: "JavaScript", icon: "javascript", category: "frontend", badge: "ES6+" },
  { name: "Tailwind CSS", icon: "tailwind", category: "frontend", badge: "Responsive UI" },
  { name: "HTML5", icon: "html", category: "frontend", badge: "Semantic Web" },
  { name: "WordPress", icon: "wordpress", category: "frontend", badge: "Business Sites" },
  { name: "Elementor", icon: "elementor", category: "frontend", badge: "Visual Design" },

  // Backend & APIs (6)
  { name: "Python", icon: "python", category: "backend", badge: "AI & APIs" },
  { name: "FastAPI", icon: "fastapi", category: "backend", badge: "Async REST" },
  { name: "Java", icon: "java", category: "backend", badge: "Enterprise" },
  { name: "Spring Boot", icon: "spring", category: "backend", badge: "Microservices" },
  { name: "Node.js", icon: "node", category: "backend", badge: "Realtime" },
  { name: "Express.js", icon: "express", category: "backend", badge: "REST APIs" },

  // AI & Agents (6)
  { name: "Generative AI", icon: "generative", category: "ai", badge: "GenAI" },
  { name: "LLMs", icon: "llm", category: "ai", badge: "Tool Calling" },
  { name: "LangChain", icon: "langchain", category: "ai", badge: "Pipelines" },
  { name: "LangGraph", icon: "langgraph", category: "ai", badge: "Agents" },
  { name: "RAG", icon: "rag", category: "ai", badge: "Knowledge Search" },
  { name: "Prompt Engineering", icon: "prompt", category: "ai", badge: "JSON Output" },

  // Databases & Cache (6)
  { name: "PostgreSQL", icon: "postgres", category: "database", badge: "Relational" },
  { name: "MySQL", icon: "mysql", category: "database", badge: "Multi-Tenant" },
  { name: "MongoDB", icon: "mongo", category: "database", badge: "ACID Docs" },
  { name: "Redis", icon: "redis", category: "database", badge: "Cache & Queue" },
  { name: "Vector DBs", icon: "vector", category: "database", badge: "Embeddings" },
  { name: "SQL", icon: "sql", category: "database", badge: "Optimization" },

  // Tools & Cloud (6)
  { name: "Git", icon: "git", category: "tools", badge: "Version Control" },
  { name: "GitHub", icon: "github", category: "tools", badge: "CI & Repos" },
  { name: "Docker", icon: "docker", category: "tools", badge: "Containers" },
  { name: "Linux", icon: "linux", category: "tools", badge: "Servers" },
  { name: "Postman", icon: "postman", category: "tools", badge: "API Testing" },
  { name: "Vercel", icon: "vercel", category: "tools", badge: "Hosting" },
];

export const projects: Project[] = [
  {
    id: "wacrm-whatsapp",
    title: "wacrm — WhatsApp Business CRM",
    tagline: "Shared inbox, contacts, Kanban sales pipeline, and broadcast campaigns.",
    role: "Senchola · Live Work",
    category: "crm",
    preview: "wacrm",
    description:
      "Web-based CRM built for WhatsApp Business operations—unifying customer conversations, contact tagging, Kanban pipelines, and campaign automation.",
    icon: "layers",
    tags: ["Java", "Spring Boot", "React", "MySQL", "Tailwind CSS"],
    deliverables: ["Shared Inbox", "Kanban Pipeline", "Backend & DB"],
    featured: true,
    metrics: [
      { label: "Type", value: "WhatsApp CRM" },
      { label: "Stack", value: "Spring + React" },
      { label: "Database", value: "MySQL" },
    ],
    architectureHighlights: [
      "Centralized shared inbox for managing multi-customer WhatsApp conversations.",
      "Contact tagging, Kanban deal pipeline, and broadcast campaign workflows.",
      "Backend REST API integration and relational MySQL database connectivity.",
    ],
  },
  {
    id: "verna-construction",
    title: "Verna Construction Website",
    tagline: "Brand website in forest green (#004741) and cream (#F0EDE4).",
    role: "Senchola · Client Website",
    category: "web-design",
    preview: "verna",
    description:
      "Clean, responsive corporate website customized on WordPress with Astra, Elementor, transparent navigation header, custom CSS, and inquiry forms.",
    icon: "globe",
    tags: ["WordPress", "Elementor", "Astra", "ElementsKit", "Custom CSS"],
    deliverables: ["Brand Palette", "Header & Layout", "Contact Form 7"],
    featured: true,
    metrics: [
      { label: "Platform", value: "WordPress" },
      { label: "Palette", value: "#004741 / #F0EDE4" },
      { label: "Forms", value: "Contact Form 7" },
    ],
    architectureHighlights: [
      "Applied consistent #004741 & #F0EDE4 brand identity across all sections.",
      "Built transparent header navigation and responsive Elementor page layouts.",
      "Refined typography and spacing with custom CSS plus Contact Form 7 inquiries.",
    ],
  },
  {
    id: "trichypreneurs-web",
    title: "Trichypreneurs Website",
    tagline: "UI customization, clean content structure, and smoother navigation.",
    role: "Senchola · Web Work",
    category: "web-design",
    preview: "trichy",
    description:
      "Business community website project focused on clear content presentation, refined interface layout, and a better browsing experience across screens.",
    icon: "map",
    tags: ["Website Design", "UI Customization", "Responsive Layout", "Navigation"],
    deliverables: ["Page Sections", "Navigation UX", "Site Maintenance"],
    featured: true,
    metrics: [
      { label: "Scope", value: "Website UI" },
      { label: "Focus", value: "Clear UX" },
      { label: "Status", value: "Maintained" },
    ],
    architectureHighlights: [
      "Customized website sections for clearer visual hierarchy and readability.",
      "Improved navigation flow and frontend layout consistency.",
      "Handled ongoing visual enhancements and content presentation updates.",
    ],
  },
  {
    id: "custom-crm",
    title: "Custom Business CRM",
    tagline: "Tailored customer records, workflow logic, and backend integration.",
    role: "Senchola · CRM Work",
    category: "crm",
    preview: "custom-crm",
    description:
      "Business-specific CRM application designed to organize customer data, support operational workflows, and connect frontend actions to backend storage.",
    icon: "layers",
    tags: ["CRM Workflows", "Frontend & Backend", "Database", "Debugging"],
    deliverables: ["Workflow Logic", "Data Integration", "Bug Fixes"],
    featured: false,
    metrics: [
      { label: "Scope", value: "Custom CRM" },
      { label: "Focus", value: "Workflows" },
      { label: "Support", value: "Maintenance" },
    ],
    architectureHighlights: [
      "Implemented customer-management features tailored to team workflows.",
      "Supported frontend-to-backend integration and relational data handling.",
      "Investigated bugs and delivered reliable feature enhancements.",
    ],
  },
  {
    id: "nexusforce-saas",
    title: "NexusForce AI — B2B SaaS & ERP",
    tagline: "Multi-tenant operations engine with async queues and live radar.",
    role: "Personal SaaS Build",
    category: "saas",
    preview: "saas",
    description:
      "Multi-tenant B2B SaaS and ERP operations engine featuring MongoDB ACID transactions, BullMQ/Redis async workers, rate limiting, and live telemetry.",
    icon: "cpu",
    tags: ["Node.js", "React", "Redis", "MongoDB", "Docker"],
    deliverables: ["Worker Queues", "Live Radar", "Docker Setup"],
    featured: true,
    metrics: [
      { label: "Latency", value: "<50ms" },
      { label: "Queues", value: "BullMQ + Redis" },
      { label: "Model", value: "Multi-Tenant" },
    ],
    architectureHighlights: [
      "ACID transactions prevent inventory conflicts during concurrent orders.",
      "BullMQ and Redis process PDF invoices and email notifications asynchronously.",
      "Real-time Socket.io radar with sliding-window API rate limiting.",
    ],
  },
  {
    id: "blockchain-counterfeit",
    title: "Counterfeit Product Detection",
    tagline: "Supply-chain product authenticity verification with smart contracts.",
    role: "Academic Project",
    category: "saas",
    preview: "blockchain",
    description:
      "Web solution using blockchain smart contracts and Spring Boot REST APIs to verify product authenticity across online and offline retail.",
    icon: "shield",
    tags: ["Java", "Spring Boot", "Blockchain", "SQL", "REST APIs"],
    deliverables: ["Verification API", "Smart Contracts", "Lookup Flow"],
    featured: false,
    metrics: [
      { label: "Backend", value: "Spring Boot" },
      { label: "Ledger", value: "Immutable" },
      { label: "Type", value: "Final Year" },
    ],
    architectureHighlights: [
      "Recorded tamper-proof product hashes from manufacturer to retail.",
      "Exposed REST endpoints for instant authenticity checks.",
      "Maintained clean transactional verification records in SQL.",
    ],
  },
  {
    id: "disaster-ai",
    title: "Disaster Intensity AI Analysis",
    tagline: "Sensor telemetry classification and live risk dashboards.",
    role: "Academic Project",
    category: "ai",
    preview: "disaster",
    description:
      "Predictive web app analyzing environmental sensor data with Python ML models to classify disaster intensity on interactive dashboards.",
    icon: "activity",
    tags: ["Python", "AI/ML", "React", "Dashboards"],
    deliverables: ["ML Model", "Telemetry UI", "Severity Alerts"],
    featured: false,
    metrics: [
      { label: "Engine", value: "Python ML" },
      { label: "Input", value: "Sensor Data" },
      { label: "UI", value: "React Charts" },
    ],
    architectureHighlights: [
      "Classified disaster severity levels from real-time telemetry feeds.",
      "Displayed visual risk trends inside a responsive React dashboard.",
    ],
  },
];

export const services: ServiceItem[] = [
  {
    id: "saas-erp-hrms",
    title: "SaaS, ERP & HRMS Platforms",
    description:
      "Multi-tenant B2B products, inventory/billing ERP modules, and role-based HRMS workflows built for daily operations.",
    tags: ["SaaS & ERP", "HRMS", "Multi-Tenant"],
    icon: "layers",
  },
  {
    id: "crm-platforms",
    title: "CRM & Workflow Automation",
    description:
      "Custom CRMs and WhatsApp shared inboxes with Kanban pipelines, broadcasts, and automated backend sync.",
    tags: ["WhatsApp CRM", "Pipelines", "Automation"],
    icon: "cpu",
  },
  {
    id: "websites-apps",
    title: "Websites & Custom Apps",
    description:
      "Clean, fast corporate websites, responsive React/Next.js web apps, and editable WordPress business portals.",
    tags: ["Websites", "Apps", "WordPress"],
    icon: "globe",
  },
  {
    id: "agentic-ai-backend",
    title: "Agentic AI & Backend APIs",
    description:
      "RAG knowledge search, LangGraph AI agents, and reliable REST APIs powered by FastAPI and Spring Boot.",
    tags: ["Agentic AI", "RAG & LLMs", "FastAPI"],
    icon: "bot",
  },
];

export const experience: TimelineItem[] = [
  {
    id: "senchola-fullstack",
    title: "Full Stack Developer",
    subtitle: "Senchola Technology Solutions · Tiruchirappalli, Tamil Nadu",
    period: "Aug 2026 – Present",
    description:
      "Working across wacrm (WhatsApp CRM), Verna Construction, Trichypreneurs, Custom CRM, SaaS product builds, and IT support & maintenance—handling UI, backend integration, databases, and troubleshooting.",
    tags: ["wacrm", "Verna Construction", "Trichypreneurs", "IT Support"],
  },
  {
    id: "process-associate",
    title: "Process Associate — E-Pub & Data Annotation",
    subtitle: "Tamil Nadu, India",
    period: "Jul 2024 – Jun 2025",
    description:
      "Handled EPUB3/XML validation and supervised ML dataset annotation with strict WCAG accessibility and QA standards.",
    tags: ["EPUB3 & XML", "Data Annotation", "QA", "WCAG"],
  },
];

export const education: TimelineItem[] = [
  {
    id: "btech-it",
    title: "B.Tech in Information Technology",
    subtitle: "Mookambigai College of Engineering · Pudukkottai, Tamil Nadu",
    period: "Aug 2019 – May 2023",
    description:
      "Graduated with 7.09 CGPA. Core focus on software engineering, SQL databases, and web technologies.",
    tags: ["B.Tech IT", "CGPA 7.09", "DSA", "DBMS"],
  },
];

export const faqs: FAQItem[] = [
  {
    id: "faq-1",
    question: "What products and services do you build?",
    answer:
      "I build CRM, ERP, SaaS, and HRMS software, custom web applications, responsive websites, and Agentic AI workflows tailored for startups and growing businesses.",
  },
  {
    id: "faq-2",
    question: "Which projects have you worked on professionally?",
    answer:
      "At Senchola Technology Solutions I have worked on wacrm (WhatsApp CRM), Verna Construction website, Trichypreneurs website, Custom Business CRM, and ongoing IT support & maintenance.",
  },
  {
    id: "faq-3",
    question: "Which technologies do you recommend?",
    answer:
      "React/Next.js with FastAPI, Spring Boot, or Node.js and PostgreSQL/MySQL for products and apps; WordPress, Astra, and Elementor for fast editable brand websites; LangChain/LangGraph for Agentic AI.",
  },
  {
    id: "faq-4",
    question: "How can I reach you for a project or role?",
    answer:
      "Message me directly on WhatsApp (+91 8903164053), email djpraveenkumar5@gmail.com, or submit the quick project form below.",
  },
];

export const socials: SocialLink[] = [
  { id: "github", label: "GitHub", href: "https://github.com/praveenkumar-full", icon: "github" },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/praveen-kumar-full-stack-developer",
    icon: "linkedin",
  },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/djpravee_n", icon: "instagram" },
  { id: "twitter", label: "X / Twitter", href: "https://x.com/DjPraveenKumar5", icon: "twitter" },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;
