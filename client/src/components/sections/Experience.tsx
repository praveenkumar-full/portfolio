import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";
import { education, experience } from "@/data/content";
import type { TimelineItem } from "@/types";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

type TabKey = "experience" | "education";

export function Experience() {
  const [activeTab, setActiveTab] = useState<TabKey>("experience");
  const shouldReduceMotion = useReducedMotion();

  const items: TimelineItem[] =
    activeTab === "experience" ? experience : education;

  return (
    <section
      id="experience"
      aria-label="Experience and Education"
      className="relative overflow-hidden py-24 sm:py-28"
    >
      <div className="section-container max-w-4xl">
        {/* Heading + Compact Switcher */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: shouldReduceMotion ? 0.16 : 0.45, ease: EASE_OUT }}
          className="mb-12 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end"
        >
          <div>
            <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.26em] text-accent">
              Background
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Experience &amp; Education.
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Switch between experience and education"
            className="inline-flex rounded-2xl border border-white/[0.08] bg-white/[0.025] p-1 backdrop-blur-xl"
          >
            {(
              [
                { id: "experience", label: "Experience", icon: Briefcase },
                { id: "education", label: "Education", icon: GraduationCap },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 sm:text-sm ${
                    isActive ? "text-ink-950 font-semibold" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="experience-active-tab"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0.12 }
                          : { type: "spring", stiffness: 420, damping: 32 }
                      }
                      className="absolute inset-0 rounded-xl bg-accent shadow-lg shadow-accent/20"
                    />
                  )}
                  <Icon size={14} className="relative z-10" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Architectural Vertical Hairline Timeline */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: shouldReduceMotion ? 0.14 : 0.28, ease: EASE_OUT }}
            className="relative ml-2 border-l border-white/[0.12] pl-7 sm:ml-3 sm:pl-10"
          >
            <div className="space-y-6">
              {items.map((item, idx) => {
                const isPresent = item.period.toLowerCase().includes("present");

                return (
                  <motion.article
                    key={item.id}
                    initial={
                      shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    transition={{
                      duration: shouldReduceMotion ? 0.14 : 0.35,
                      delay: shouldReduceMotion ? 0 : idx * 0.06,
                      ease: EASE_OUT,
                    }}
                    className="group relative"
                  >
                    {/* Hairline Node Dot */}
                    <span
                      className="absolute -left-[33px] top-6 flex h-2.5 w-2.5 items-center justify-center rounded-full border border-accent bg-ink-950 transition-transform duration-200 group-hover:scale-125 sm:-left-[45px]"
                      aria-hidden="true"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isPresent ? "bg-emerald-400" : "bg-accent"
                        }`}
                      />
                      {isPresent && !shouldReduceMotion && (
                        <span className="absolute h-4 w-4 animate-ping rounded-full bg-emerald-400/35" />
                      )}
                    </span>

                    {/* Role Card */}
                    <div className="rounded-2xl border border-white/[0.08] bg-ink-900/60 p-6 backdrop-blur-xl transition-colors duration-200 hover:border-accent/30 sm:p-7">
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div>
                          <h3 className="font-display text-lg font-bold tracking-tight text-white transition-colors group-hover:text-accent sm:text-xl">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-sm text-slate-400">
                            {item.subtitle}
                          </p>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-2">
                          {isPresent && (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                              Current
                            </span>
                          )}
                          <span className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-slate-300">
                            {item.period}
                          </span>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-slate-300">
                        {item.description}
                      </p>

                      {item.tags && item.tags.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/[0.06] pt-4">
                          {item.tags.slice(0, 4).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10.5px] text-slate-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
