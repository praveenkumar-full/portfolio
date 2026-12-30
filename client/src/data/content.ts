import type { FAQItem, Project, ServiceItem, Skill, SocialLink, TimelineItem } from "@/types";

export const profile = {
  name: "Praveen Kumar C",
  location: "Tiruchirappalli, Tamil Nadu, India",
  role: "Full Stack & AI Developer",
  taglines: [
    "SaaS Product Engineer",
    "CRM Platform Architect",
    "Website Design & UI",
    "Full Stack & AI Developer",
  ],
  email: "djpraveenkumar5@gmail.com",
  phone: "+91 8903164053",
  resumeUrl: "/files/Praveenupdate.pdf",
  avatar: "/images/profile-headshot.png",
  logo: "/images/logo.png",
  heroImage: "/images/profile-headshot.png",
  about: [
    "Full Stack & AI Developer at Senchola Technology Solutions in Tiruchirappalli, building multi-tenant SaaS products, custom CRM platforms, and high-converting business websites. I turn complex product specs into fast, reliable software with clean UI and scalable backends.",
    "Across React, Next.js, Python/FastAPI, Java/Spring Boot, WordPress, and Generative AI workflows, I focus on shipping maintainable systems—from WhatsApp CRM automation to polished brand portals.",
  ],
};

export const coursework = [
  "B2B SaaS Products",
  "CRM Engineering",
  "Website Design & UI",
  "Generative AI & RAG",
  "Microservices & APIs",
  "Cloud & DevOps",
];

export const skills: Skill[] = [
  // Frontend & Web (8)
  { name: "React", icon: "react", category: "frontend", badge: "Component UI" },
  { name: "Next.js", icon: "next", category: "frontend", badge: "App Router & SSR" },
  { name: "TypeScript", icon: "typescript", category: "frontend", badge: "Type Safety" },
  { name: "JavaScript", icon: "javascript", category: "frontend", badge: "ES6+ Runtime" },
  { name: "Tailwind CSS", icon: "tailwind", category: "frontend", badge: "Design Systems" },
  { name: "HTML5", icon: "html", category: "frontend", badge: "Semantic Web" },
  { name: "WordPress", icon: "wordpress", category: "frontend", badge: "Custom CMS" },
  { name: "Elementor", icon: "elementor", category: "frontend", badge: "Page Builder" },

  // Backend & APIs (6)
  { name: "Python", icon: "python", category: "backend", badge: "AI & Services" },
  { name: "FastAPI", icon: "fastapi", category: "backend", badge: "Async REST APIs" },
  { name: "Java", icon: "java", category: "backend", badge: "Enterprise OOP" },
  { name: "Spring Boot", icon: "spring", category: "backend", badge: "Microservices" },
  { name: "Node.js", icon: "node", category: "backend", badge: "Event-Driven" },
  { name: "Express.js", icon: "express", category: "backend", badge: "API Middleware" },

  // AI & Agents (6)
  { name: "Generative AI", icon: "generative", category: "ai", badge: "Applied GenAI" },
  { name: "LLMs", icon: "llm", category: "ai", badge: "API & Tool Use" },
  { name: "LangChain", icon: "langchain", category: "ai", badge: "Agent Pipelines" },
  { name: "LangGraph", icon: "langgraph", category: "ai", badge: "Stateful Graphs" },
  { name: "RAG", icon: "rag", category: "ai", badge: "Grounded Search" },
  { name: "Prompt Engineering", icon: "prompt", category: "ai", badge: "Structured JSON" },

  // Databases & Cache (6)
  { name: "PostgreSQL", icon: "postgres", category: "database", badge: "Relational DB" },
  { name: "MySQL", icon: "mysql", category: "database", badge: "Multi-Tenant SQL" },
  { name: "MongoDB", icon: "mongo", category: "database", badge: "Document & ACID" },
  { name: "Redis", icon: "redis", category: "database", badge: "Cache & Queues" },
  { name: "Vector DBs", icon: "vector", category: "database", badge: "Semantic Index" },
  { name: "SQL", icon: "sql", category: "database", badge: "Query Tuning" },

  // Tools & Cloud (6)
  { name: "Git", icon: "git", category: "tools", badge: "Branch Workflows" },
  { name: "GitHub", icon: "github", category: "tools", badge: "Repos & Actions" },
  { name: "Docker", icon: "docker", category: "tools", badge: "Containers" },
  { name: "Linux", icon: "linux", category: "tools", badge: "Server Ops" },
  { name: "Postman", icon: "postman", category: "tools", badge: "API QA" },
  { name: "Vercel", icon: "vercel", category: "tools", badge: "Edge Deploy" },
];

export const projects: Project[] = [
  {
    id: "wacrm-whatsapp",
    title: "wacrm — WhatsApp Business CRM",
    tagline: "Multi-agent inbox, Kanban sales pipeline, and broadcast engine.",
    role: "Full Stack Developer",
    category: "crm",
    preview: "wacrm",
    description:
      "Commercial WhatsApp Business CRM uniting shared multi-agent inboxes, Kanban deal stages, and template broadcasts on Meta Cloud API webhooks.",
    icon: "layers",
    tags: ["Java", "Spring Boot", "React", "MySQL", "WhatsApp API"],
    deliverables: ["Shared Inbox UI", "Kanban Pipeline", "Webhook Ingestion"],
    featured: true,
    metrics: [
      { label: "Inbox", value: "Multi-Agent" },
      { label: "Isolation", value: "Multi-Tenant" },
      { label: "Integration", value: "HMAC Webhooks" },
    ],
    architectureHighlights: [
      "Verified Meta Cloud API webhooks with HMAC-SHA256 for real-time message sync.",
      "Built drag-and-drop Kanban deal pipeline with quick replies and ticket routing.",
      "Designed tenant-isolated MySQL schemas with role-based access control.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/Praveenkumarc20/praveen-port" },
    ],
  },
  {
    id: "nexusforce-saas",
    title: "NexusForce AI — Multi-Tenant B2B SaaS",
    tagline: "ACID-safe operations engine with async workers and live radar.",
    role: "Backend & SaaS Architect",
    category: "saas",
    preview: "saas",
    description:
      "High-concurrency B2B SaaS platform combining MongoDB ACID transactions, BullMQ/Redis async queues, and a real-time Socket.io operations radar.",
    icon: "cpu",
    tags: ["Node.js", "React", "Redis", "MongoDB", "Docker"],
    deliverables: ["Async Worker Queue", "Live Telemetry Radar", "Rate Limiting"],
    featured: true,
    metrics: [
      { label: "API Latency", value: "<50ms" },
      { label: "Queues", value: "BullMQ + Redis" },
      { label: "Integrity", value: "ACID Sessions" },
    ],
    architectureHighlights: [
      "MongoDB ACID transactions prevent inventory race conditions during traffic spikes.",
      "BullMQ and Redis workers offload PDF invoicing and email delivery off the main thread.",
      "Redis sliding-window rate limiting protects APIs alongside Docker Compose deployment.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/Praveenkumarc20/praveen-port" },
    ],
  },
  {
    id: "verna-construction",
    title: "Verna Construction — Brand Website",
    tagline: "Editorial construction portal in deep forest green and warm cream.",
    role: "Web Designer & Developer",
    category: "web-design",
    preview: "verna",
    description:
      "Responsive corporate website built with WordPress, Astra, and Elementor featuring the #004741 & #F0EDE4 brand palette, transparent header, and Contact Form 7.",
    icon: "globe",
    tags: ["WordPress", "Elementor", "Astra", "Custom CSS", "Contact Form 7"],
    deliverables: ["Brand UI System", "Transparent Header", "Lead Capture"],
    featured: true,
    metrics: [
      { label: "Platform", value: "WordPress CMS" },
      { label: "Palette", value: "#004741 / #F0EDE4" },
      { label: "Forms", value: "Contact Form 7" },
    ],
    architectureHighlights: [
      "Customized Astra and ElementsKit transparent header with smooth sticky scroll states.",
      "Crafted custom CSS refinements for typography, spacing, and mobile breakpoints.",
      "Integrated validated Contact Form 7 inquiry flows with automated email routing.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/Praveenkumarc20/praveen-port" },
    ],
  },
  {
    id: "trichypreneurs-web",
    title: "Trichypreneurs — Business Community Portal",
    tagline: "Clean, structured web presence for regional entrepreneurs.",
    role: "UI & WordPress Developer",
    category: "web-design",
    preview: "trichy",
    description:
      "Modern responsive community portal featuring refined UI customization, intuitive navigation hierarchy, and mobile-first content architecture.",
    icon: "map",
    tags: ["WordPress", "UI Design", "Responsive", "Custom CSS"],
    deliverables: ["Information Architecture", "UI Customization", "Mobile Layout"],
    featured: true,
    metrics: [
      { label: "Focus", value: "UX & Navigation" },
      { label: "Layout", value: "Mobile-First" },
      { label: "CMS", value: "Editable Portal" },
    ],
    architectureHighlights: [
      "Streamlined multi-page navigation so members reach events and listings in fewer clicks.",
      "Refined component spacing, contrast, and typography across desktop and mobile screens.",
      "Structured reusable page blocks for fast non-technical content updates.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/Praveenkumarc20/praveen-port" },
    ],
  },
  {
    id: "custom-crm",
    title: "Custom Business CRM",
    tagline: "Tailored lead workflows, customer records, and backend sync.",
    role: "Full Stack Developer",
    category: "crm",
    preview: "custom-crm",
    description:
      "Bespoke internal CRM automating follow-up workflows, centralized client records, and structured relational reporting across teams.",
    icon: "layers",
    tags: ["React", "Spring Boot", "PostgreSQL", "REST APIs"],
    deliverables: ["Workflow Automation", "Client Records", "REST Backend"],
    featured: false,
    metrics: [
      { label: "Workflows", value: "Automated" },
      { label: "Storage", value: "Relational DB" },
      { label: "Access", value: "Role-Based" },
    ],
    architectureHighlights: [
      "Centralized lead lifecycle tracking from initial inquiry through conversion.",
      "Built RESTful backend endpoints with clean validation and audit-friendly schema.",
      "Designed fast filterable tables for daily sales and support operations.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/Praveenkumarc20/praveen-port" },
    ],
  },
  {
    id: "blockchain-counterfeit",
    title: "Counterfeit Detection Platform",
    tagline: "Tamper-proof supply-chain product verification via smart contracts.",
    role: "Backend Developer",
    category: "saas",
    preview: "blockchain",
    description:
      "Supply-chain verification platform pairing Spring Boot REST APIs with smart contracts for immutable product authenticity checks.",
    icon: "shield",
    tags: ["Java", "Spring Boot", "Smart Contracts", "SQL"],
    deliverables: ["Verification API", "Ledger Integration", "Retail Lookup"],
    featured: false,
    metrics: [
      { label: "Ledger", value: "Immutable" },
      { label: "Backend", value: "Spring Boot" },
      { label: "Trust", value: "End-to-End" },
    ],
    architectureHighlights: [
      "Recorded cryptographic product hashes on-chain from manufacturer to retail point.",
      "Exposed Spring Boot endpoints for instant QR/serial authenticity validation.",
      "Prevented duplicate or tampered entries across distribution stages.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/Praveenkumarc20/praveen-port" },
    ],
  },
  {
    id: "disaster-ai",
    title: "Disaster Intensity AI Analytics",
    tagline: "ML severity classification paired with live telemetry charts.",
    role: "AI & Frontend Developer",
    category: "ai",
    preview: "disaster",
    description:
      "Predictive analytics web app classifying environmental disaster severity from sensor telemetry using Python ML models and live dashboards.",
    icon: "activity",
    tags: ["Python", "AI/ML", "React", "Telemetry"],
    deliverables: ["ML Classifier", "Live Dashboard", "Risk Alerts"],
    featured: false,
    metrics: [
      { label: "Engine", value: "Python ML" },
      { label: "Input", value: "Sensor Feeds" },
      { label: "UI", value: "Live Charts" },
    ],
    architectureHighlights: [
      "Ingested environmental telemetry feeds to score real-time disaster intensity.",
      "Trained ML classification models to categorize risk thresholds automatically.",
      "Visualized severity trends and warning states inside a responsive React dashboard.",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/Praveenkumarc20/praveen-port" },
    ],
  },
];

export const services: ServiceItem[] = [
  {
    id: "saas-engineering",
    title: "SaaS Product Engineering",
    description:
      "End-to-end multi-tenant B2B web products with crisp UI, clean APIs, and production-ready architecture.",
    tags: ["Multi-Tenant", "React & Next.js", "PostgreSQL"],
    icon: "layers",
  },
  {
    id: "crm-platforms",
    title: "CRM Platforms & Automation",
    description:
      "Custom business CRMs and WhatsApp shared inboxes featuring Kanban pipelines, webhooks, and workflow automation.",
    tags: ["WhatsApp API", "Pipelines", "Webhooks"],
    icon: "cpu",
  },
  {
    id: "website-design",
    title: "Website Design & WordPress",
    description:
      "Fast, mobile-first corporate websites and brand portals crafted with custom CSS, Elementor, and modern UI systems.",
    tags: ["WordPress", "Elementor", "Responsive UI"],
    icon: "globe",
  },
  {
    id: "ai-backend",
    title: "AI Agents & Backend APIs",
    description:
      "RAG pipelines, LangChain/LangGraph workflows, and resilient REST microservices built with FastAPI and Spring Boot.",
    tags: ["RAG & LLMs", "FastAPI", "Spring Boot"],
    icon: "code",
  },
];

export const experience: TimelineItem[] = [
  {
    id: "senchola-fullstack",
    title: "Full Stack Developer & AI Engineer",
    subtitle: "Senchola Technology Solutions · Tiruchirappalli, Tamil Nadu",
    period: "Aug 2026 – Present",
    description:
      "Building SaaS products, wacrm WhatsApp CRM, custom business CRMs, and client websites including Verna Construction and Trichypreneurs. Own frontend/backend delivery, API integrations, databases, and proactive production IT support.",
    tags: ["SaaS & CRM", "wacrm", "WordPress & UI", "IT Support"],
  },
  {
    id: "process-associate",
    title: "Process Associate — E-Pub & Data Annotation",
    subtitle: "Tamil Nadu, India",
    period: "Jul 2024 – Jun 2025",
    description:
      "Delivered EPUB3/XML structural validation and high-accuracy ML dataset annotation, ensuring WCAG accessibility compliance and clean training data for downstream NLP workflows.",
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
      "Graduated with 7.09 CGPA. Built core foundations in data structures, software engineering, SQL databases, and web development.",
    tags: ["B.Tech IT", "CGPA 7.09", "DSA", "DBMS"],
  },
];

export const faqs: FAQItem[] = [
  {
    id: "faq-1",
    question: "What types of projects do you build?",
    answer:
      "I focus on three core tracks: multi-tenant SaaS products, custom CRM platforms (including WhatsApp Business CRMs), and polished corporate websites—backed by FastAPI, Spring Boot, or AI automation where needed.",
  },
  {
    id: "faq-2",
    question: "Which stack do you recommend for startups and SMBs?",
    answer:
      "For custom SaaS and CRMs: React or Next.js on the frontend with FastAPI, Spring Boot, or Node.js and PostgreSQL/MySQL on the backend. For fast, editable brand websites: WordPress, Astra, and Elementor with custom CSS.",
  },
  {
    id: "faq-3",
    question: "Do you handle AI features like RAG or workflow agents?",
    answer:
      "Yes. I build LLM integrations, structured JSON outputs, RAG knowledge search with vector databases, and stateful LangChain/LangGraph agents tailored to real business workflows.",
  },
  {
    id: "faq-4",
    question: "How can we start a project or role discussion?",
    answer:
      "I am open to full-time roles, remote collaborations, and freelance builds. Reach out via email at djpraveenkumar5@gmail.com, call +91 8903164053, or use the contact form below.",
  },
];

export const socials: SocialLink[] = [
  { id: "github", label: "GitHub", href: "https://github.com/Praveenkumarc20", icon: "github" },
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
