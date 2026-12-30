import { useEffect } from "react";
import { profile } from "@/data/content";

interface HeadSEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
}

export function HeadSEO({
  title = `${profile.name} | SaaS, CRM & Web Developer · Tiruchirappalli`,
  description = `${profile.name} — Full Stack & AI Developer in Tiruchirappalli, Tamil Nadu building B2B SaaS products, custom CRM platforms (wacrm), modern websites, and Generative AI systems.`,
  keywords = "Praveen Kumar C, SaaS Developer, CRM Developer, WhatsApp CRM, wacrm, Website Design, WordPress Elementor, Full Stack Developer Tiruchirappalli, AI Developer Tamil Nadu, React, Next.js, FastAPI, Spring Boot, LangChain, LangGraph, Senchola Technology Solutions",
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
