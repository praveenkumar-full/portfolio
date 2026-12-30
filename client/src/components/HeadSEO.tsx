import { useEffect } from "react";
import { profile } from "@/data/content";

interface HeadSEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
}

export function HeadSEO({
  title = `${profile.name} | CRM, ERP, SaaS, Web & Agentic AI Engineer`,
  description = `${profile.name} builds CRM, ERP, SaaS, and HRMS products, modern websites, custom apps, and Agentic AI systems from Tiruchirappalli, Tamil Nadu, India.`,
  keywords = "Praveen Kumar C, CRM Developer, ERP Developer, SaaS Product Engineer, HRMS Software, Website Design, Custom Apps, Agentic AI Engineer, LangChain, LangGraph, RAG, WhatsApp CRM, wacrm, FastAPI, Spring Boot, React, Next.js, Tiruchirappalli, Tamil Nadu, India",
  canonicalUrl = "https://praveenkumar.dev/",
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
    updateMeta("meta[name='twitter:title']", title);
    updateMeta("meta[name='twitter:description']", description);

    const canonical = document.querySelector("link[rel='canonical']");
    if (canonical) {
      canonical.setAttribute("href", canonicalUrl);
    }
  }, [title, description, keywords, canonicalUrl]);

  return null;
}
