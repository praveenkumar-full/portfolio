import { useEffect } from "react";
import { profile, SITE_URL } from "@/data/content";

interface HeadSEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
}

export function HeadSEO({
  title = `${profile.name} | CRM, ERP, SaaS, Web & Agentic AI Engineer`,
  description = `${profile.name} — Full Stack & AI Engineer in Tiruchirappalli, Tamil Nadu, India. Building CRM, ERP, SaaS, HRMS products, modern websites, custom apps, and Agentic AI systems.`,
  keywords = "Praveen Kumar C, CRM Developer, ERP Developer, SaaS Engineer, HRMS Software, Website Design, Custom Apps, Agentic AI Engineer, WhatsApp CRM, wacrm, Verna Construction, Trichypreneurs, WordPress Elementor, FastAPI, Spring Boot, React, Next.js, LangChain, LangGraph, RAG, Tiruchirappalli, Tamil Nadu, India",
  canonicalUrl = SITE_URL,
}: HeadSEOProps) {
  useEffect(() => {
    document.title = title;

    const updateMeta = (selector: string, content: string) => {
      const element = document.querySelector(selector);
      if (element) {
        element.setAttribute("content", content);
      }
    };

    updateMeta("meta[name='description']", description);
    updateMeta("meta[name='keywords']", keywords);
    updateMeta("meta[property='og:title']", title);
    updateMeta("meta[property='og:description']", description);
    updateMeta("meta[property='og:url']", canonicalUrl);
    updateMeta("meta[name='twitter:title']", title);
    updateMeta("meta[name='twitter:description']", description);

    const canonical = document.querySelector("link[rel='canonical']");
    if (canonical) {
      canonical.setAttribute("href", canonicalUrl);
    }
  }, [title, description, keywords, canonicalUrl]);

  return null;
}
