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

export function Hero() {
  const prefersReduced = useReducedMotion();

  const enter = (delay = 0) => ({
    initial: prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: prefersReduced
      ? { duration: 0.16, delay: 0 }
      : { duration: 0.5, delay, ease: EASE_OUT },
  });

  return (
    <section
      id="home"
      aria-label="Hero Introduction"
      itemScope
      itemType="https://schema.org/Person"
      className="relative isolate flex min-h-[100dvh] flex-col justify-between px-6 pb-8 pt-28 sm:px-8 sm:pb-10 sm:pt-32"
    >
      <meta itemProp="name" content={profile.name} />
      <meta itemProp="jobTitle" content={profile.role} />
      <meta itemProp="email" content={profile.email} />
      <meta itemProp="telephone" content={profile.phone} />
      <meta itemProp="address" content={profile.location} />

      <div className="hidden sm:block" aria-hidden="true" />

      {/* Clean Centered Statement */}
      <div className="mx-auto my-auto flex w-full max-w-4xl flex-col items-center py-8 text-center">
        <motion.div {...enter(0.02)}>
          <span className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 font-mono text-[11px] tracking-wide text-slate-300 backdrop-blur-md sm:text-xs">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {!prefersReduced && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Available for Projects &amp; Roles · Trichy, India
          </span>
        </motion.div>

        <motion.h1
          {...enter(0.08)}
          className="mt-8 font-display text-[40px] font-bold leading-[1.04] tracking-[-0.035em] text-white sm:text-6xl lg:text-[74px]"
        >
          Products, Websites &amp;
          <br />
          <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-indigo-400 bg-clip-text text-transparent">
            Agentic AI Systems.
          </span>
        </motion.h1>

        <motion.p
          {...enter(0.14)}
          className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
        >
          {profile.name} — Clean software engineering built for real business outcomes.
        </motion.p>

        {/* Single Crisp Capability Row */}
        <motion.ul
          {...enter(0.19)}
          aria-label="Core product capabilities"
          className="mt-6 flex flex-wrap items-center justify-center gap-2"
        >
          {PRODUCT_TAGS.map((item) => (
            <li
              key={item}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1 font-mono text-[11px] font-medium text-slate-200 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-white"
            >
              <span className="h-1 w-1 rounded-full bg-cyan-400" aria-hidden="true" />
              {item}
            </li>
          ))}
        </motion.ul>

        <motion.div
          {...enter(0.24)}
          className="mt-9 flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row"
        >
          <PremiumButton
            variant="primary"
            size="lg"
            href="#projects"
            className="group w-full sm:w-auto"
          >
            View My Work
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

      {/* Minimal Bottom Social & Scroll Bar */}
      <motion.div
        {...enter(0.3)}
        className="mx-auto flex w-full max-w-6xl items-center justify-between px-1"
      >
        <div className="flex items-center gap-2">
          {socials.map((s) => (
            <a
              key={s.id}
              href={s.href}
              target="_blank"
              rel="noreferrer me"
              aria-label={`Connect with ${profile.name} on ${s.label}`}
              title={s.label}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] text-slate-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
            >
              <SocialIcon icon={s.icon} size={15} />
            </a>
          ))}
        </div>

        <a
          href="#services"
          aria-label="Scroll to Services section"
          className="group inline-flex items-center gap-2 rounded-full px-2 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500 transition-colors hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
        >
          <span>Scroll</span>
          <ArrowDown
            size={14}
            className="transition-transform duration-200 group-hover:translate-y-0.5"
          />
        </a>
      </motion.div>
    </section>
  );
}
