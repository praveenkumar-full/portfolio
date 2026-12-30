export interface Skill {
  name: string;
  icon?: string;
  category: "ai" | "backend" | "frontend" | "database" | "tools";
  badge?: string;
}

export interface TimelineItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  description: string;
  tags?: string[];
}

export interface Project {
  id: string;
  title: string;
  category: "saas" | "crm" | "web-design" | "ai";
  description: string;
  icon: "shield" | "flame" | "map" | "globe" | "cpu" | "layers" | "activity";
  tags: string[];
  metrics?: { label: string; value: string }[];
  architectureHighlights?: string[];
  links?: {
    label: string;
    href: string;
  }[];
  featured?: boolean;
  tagline?: string;
  role?: string;
  preview?: "wacrm" | "saas" | "verna" | "trichy" | "custom-crm" | "blockchain" | "disaster";
  deliverables?: string[];
}

export interface SocialLink {
  id: string;
  label: string;
  href: string;
  icon: "github" | "linkedin" | "instagram" | "twitter";
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
  phone?: string;
  subject?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  icon: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export type ContactStatus = "idle" | "submitting" | "success" | "error";
