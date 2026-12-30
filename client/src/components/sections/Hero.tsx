import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import { profile, socials } from "@/data/content";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { SocialIcon } from "@/components/ui/SocialIcon";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const PRODUCT_TAGS = [
  "CRM",
  "ERP",
  "SaaS",
  "HRMS",
  "Websites",
  "Apps",
  "Agentic AI",
] as const;

const FOCUS_PILLARS = [
  {
    index: "01",
    label: "Business Products",
    detail: "CRM, ERP, SaaS & HRMS",
    href: "#services",
  },
  {
    index: "02",
    label: "Websites & Apps",
    detail: "Brand portals & custom web apps",
    href: "#projects",
  },
  {
    index: "03",
    label: "Agentic AI",
    detail: "LLMs, RAG & workflow automation",
    href: "#skills",
  },
] as const;

export function Hero() {
  const prefersReduced = useReducedMotion();

  const enter = (delay = 0) => ({
    initial: prefersReduced ? { opacity: 0 } : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: prefersReduced
      ? { duration: 0.16, delay: 0 }
      : { duration: 0.55, delay, ease: EASE_OUT },
  });

  return (
    <section
      id="home"
      aria-label="Hero Introduction"
      itemScope
      itemType="http://schema.org/Person"
      className="relative isolate flex min-h-[100dvh] flex-col justify-between px-6 pb-10 pt-28 sm:px-8 sm:pb-12 sm:pt-32"
    >
      {/* Structured microdata */}
      <meta itemProp="name" content={profile.name} />
      <meta itemProp="jobTitle" content={profile.role} />
      <meta itemProp="email" content={profile.email} />
      <meta itemProp="telephone" content={profile.phone} />
      <meta itemProp="address" content={profile.location} />

      {/* Center Spacer */}
      <div className="hidden sm:block" aria-hidden="true" />

      {/* Main Centered Statement */}
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center text-center my-auto py-8 sm:py-10">
        {/* Live Availability Pill */}
        <motion.div {...enter(0.02)}>
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 font-mono text-[11px] sm:text-xs tracking-wide text-slate-300 backdrop-blur-md">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {!prefersReduced && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for Products, Websites &amp; AI · Trichy, India
          </span>
        </motion.div>

        {/* Bold Architectural Headline */}
        <motion.h1
          {...enter(0.09)}
          className="mt-8 font-display text-[42px] font-bold leading-[1.03] tracking-[-0.035em] text-white sm:text-6xl lg:text-[74px]"
        >
          Products, Websites &amp;
          <br />
          <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
            Agentic AI Systems.
          </span>
        </motion.h1>

        {/* One Razor-Sharp Subtitle */}
        <motion.p
          {...enter(0.16)}
          className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
        >
          {profile.name} — Engineering scalable business software and intelligent workflows that convert.
        </motion.p>

        {/* Clean 7-Domain Capability Strip */}
        <motion.ul
          {...enter(0.2)}
          aria-label="Core product domains"
          className="mt-6 flex flex-wrap items-center justify-center gap-2"
        >
          {PRODUCT_TAGS.map((item) => (
            <li
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.025] px-3 py-1 font-mono text-[11px] font-medium text-slate-300 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/35 hover:text-white"
            >
              <span className="h-1 w-1 rounded-full bg-cyan-400" aria-hidden="true" />
              {item}
            </li>
          ))}
        </motion.ul>

        {/* Primary & Secondary CTAs */}
        <motion.div
          {...enter(0.25)}
          className="mt-9 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row"
        >
          <PremiumButton
            variant="primary"
            size="lg"
            href="#projects"
            className="w-full sm:w-auto group"
          >
            View Selected Work
            <ArrowRight
              size={17}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </PremiumButton>
          <PremiumButton
            variant="secondary"
            size="lg"
            href="#contact"
            className="w-full sm:w-auto"
          >
            Start a Project
          </PremiumButton>
        </motion.div>
      </div>

      {/* Bottom Architectural 3-Column Strip + Socials & Scroll Cue */}
      <motion.div
        {...enter(0.3)}
        className="mx-auto w-full max-w-5xl"
      >
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] backdrop-blur-md sm:grid-cols-3">
          {FOCUS_PILLARS.map((pillar) => (
            <a
              key={pillar.index}
              href={pillar.href}
              className="group relative flex items-start justify-between gap-4 bg-[#070a12]/65 px-5 py-4 transition-all duration-200 ease-out hover:bg-[#0b1120]/85 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-400/60"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
              />
              <div className="transition-transform duration-200 ease-out group-hover:-translate-y-0.5">
                <p className="font-display text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                  {pillar.label}
                </p>
                <p className="mt-0.5 text-xs text-slate-400">{pillar.detail}</p>
              </div>
              <span className="font-mono text-[11px] text-slate-500 transition-colors group-hover:text-cyan-400">
                {pillar.index}
              </span>
            </a>
          ))}
        </div>

        {/* Social Links & Scroll Cue */}
        <div className="mt-5 flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            {socials.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noreferrer me"
                aria-label={`Connect with ${profile.name} on ${s.label}`}
                title={s.label}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-slate-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
              >
                <SocialIcon icon={s.icon} size={14} />
              </a>
            ))}
          </div>

          <a
            href="#services"
            aria-label="Scroll to Services section"
            className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500 transition-colors hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 rounded-full px-2 py-1"
          >
            <span>Scroll</span>
            <ArrowDown
              size={14}
              className="transition-transform duration-200 group-hover:translate-y-0.5"
            />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
