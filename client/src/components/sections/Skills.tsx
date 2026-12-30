import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Cpu,
  Database,
  Layout,
  Sparkles,
  Terminal,
} from "lucide-react";
import { skills } from "@/data/content";
import { TechIcon } from "@/components/ui/TechIcon";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const DOMAINS = [
  {
    key: "frontend",
    label: "Frontend & Web",
    subtitle: "Responsive interfaces, design systems & custom WordPress portals.",
    icon: Layout,
    spanClass: "lg:col-span-12",
    gridClass: "grid-cols-2 sm:grid-cols-4 lg:grid-cols-8",
  },
  {
    key: "backend",
    label: "Backend & APIs",
    subtitle: "High-concurrency microservices, REST APIs & async workflows.",
    icon: Cpu,
    spanClass: "lg:col-span-6",
    gridClass: "grid-cols-2 sm:grid-cols-3",
  },
  {
    key: "ai",
    label: "AI & Agents",
    subtitle: "LLM pipelines, stateful agent graphs & semantic retrieval.",
    icon: Sparkles,
    spanClass: "lg:col-span-6",
    gridClass: "grid-cols-2 sm:grid-cols-3",
  },
  {
    key: "database",
    label: "Databases",
    subtitle: "Relational integrity, caching & vector embedding stores.",
    icon: Database,
    spanClass: "lg:col-span-6",
    gridClass: "grid-cols-2 sm:grid-cols-3",
  },
  {
    key: "tools",
    label: "Tools & Cloud",
    subtitle: "Containerized delivery, Linux ops & edge deployments.",
    icon: Terminal,
    spanClass: "lg:col-span-6",
    gridClass: "grid-cols-2 sm:grid-cols-3",
  },
] as const;

const FILTER_TABS = [
  { key: "all", label: "All" },
  ...DOMAINS.map((d) => ({ key: d.key, label: d.label })),
];

export function Skills() {
  const [activeDomain, setActiveDomain] = useState<string>("all");
  const shouldReduceMotion = useReducedMotion();

  const visibleDomains =
    activeDomain === "all"
      ? DOMAINS
      : DOMAINS.filter((d) => d.key === activeDomain);

  return (
    <section
      id="skills"
      aria-label="Technical Stack & Tools"
      className="relative overflow-hidden py-24 sm:py-28"
    >
      <div className="section-container">
        {/* Clean Header */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: shouldReduceMotion ? 0.16 : 0.45, ease: EASE_OUT }}
          className="mb-10 max-w-2xl"
        >
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.26em] text-accent">
            Tech Stack
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Tools built for production.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
            A focused toolkit spanning modern web interfaces, scalable APIs, AI systems, and cloud infrastructure.
          </p>
        </motion.div>

        {/* Spring Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter technologies by category"
          className="mb-10 flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-1.5 backdrop-blur-xl sm:inline-flex"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeDomain === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveDomain(tab.key)}
                className={`relative rounded-xl px-3.5 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 sm:text-sm ${
                  isActive ? "text-ink-950 font-semibold" : "text-slate-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-active-tab"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.12 }
                        : { type: "spring", stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-xl bg-accent shadow-lg shadow-accent/20"
                  />
                )}
                <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Clean Airy Bento Panels */}
        <motion.div
          layout={!shouldReduceMotion}
          className="grid gap-5 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {visibleDomains.map((domain, di) => {
              const Icon = domain.icon;
              const domainSkills = skills.filter((s) => s.category === domain.key);
              const isSingle = activeDomain !== "all";

              return (
                <motion.article
                  key={domain.key}
                  layout={!shouldReduceMotion}
                  initial={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.98 }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0.15 : 0.35,
                    delay: shouldReduceMotion ? 0 : di * 0.04,
                    ease: EASE_OUT,
                  }}
                  className={`${
                    isSingle ? "lg:col-span-12" : domain.spanClass
                  } rounded-2xl border border-white/[0.08] bg-ink-900/60 p-6 backdrop-blur-xl transition-colors duration-300 hover:border-white/[0.15] sm:p-7`}
                >
                  {/* Panel Header */}
                  <div className="mb-6 flex items-start justify-between gap-4 border-b border-white/[0.06] pb-4">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/[0.08] text-accent">
                        <Icon size={18} />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-bold tracking-tight text-white">
                          {domain.label}
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-400 sm:text-sm">
                          {domain.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 font-mono text-[11px] text-slate-500">
                      {domainSkills.length}
                    </span>
                  </div>

                  {/* Official Logo Tile Grid */}
                  <div
                    className={`grid gap-3 ${
                      isSingle
                        ? "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
                        : domain.gridClass
                    }`}
                  >
                    {domainSkills.map((skill, si) => (
                      <motion.div
                        key={`${domain.key}-${skill.name}`}
                        initial={
                          shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
                        }
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: "some" }}
                        whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                        transition={{
                          duration: shouldReduceMotion ? 0.14 : 0.28,
                          delay: shouldReduceMotion ? 0 : Math.min(si * 0.03, 0.24),
                          ease: EASE_OUT,
                        }}
                        className="group/tile relative flex flex-col items-center justify-center rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-5 text-center transition-colors duration-200 hover:border-accent/40 hover:bg-white/[0.045] hover:shadow-lg hover:shadow-accent/[0.08]"
                      >
                        <div className="flex h-10 w-10 items-center justify-center transition-transform duration-200 group-hover/tile:scale-105">
                          <TechIcon name={skill.icon || skill.name} size={36} />
                        </div>

                        <span className="mt-3 text-xs font-medium tracking-tight text-slate-200 transition-colors group-hover/tile:text-white">
                          {skill.name}
                        </span>

                        {/* Subtle caption revealed smoothly on hover */}
                        {skill.badge && (
                          <span className="mt-1 h-3.5 max-w-full truncate font-mono text-[9.5px] text-accent/90 opacity-0 transition-opacity duration-200 group-hover/tile:opacity-100">
                            {skill.badge}
                          </span>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
