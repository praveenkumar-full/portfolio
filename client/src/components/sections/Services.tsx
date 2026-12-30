import { useState, type MouseEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Bot,
  Code2,
  Cpu,
  Globe,
  Layers,
  Layout,
  Sparkles,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { services } from "@/data/content";
import type { ServiceItem } from "@/types";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const ICON_MAP: Record<string, LucideIcon> = {
  code: Code2,
  layers: Layers,
  cpu: Cpu,
  globe: Globe,
  workflow: Workflow,
  bot: Bot,
  layout: Layout,
  sparkles: Sparkles,
};

function ServiceCard({
  service,
  index,
  prefersReduced,
}: {
  service: ServiceItem;
  index: number;
  prefersReduced: boolean;
}) {
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });
  const Icon = ICON_MAP[service.icon] ?? Sparkles;

  const handleMove = (e: MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSpot({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <motion.article
      initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={
        prefersReduced
          ? { duration: 0.16 }
          : { duration: 0.45, delay: index * 0.06, ease: EASE_OUT }
      }
      whileHover={prefersReduced ? undefined : { y: -4 }}
      onMouseMove={handleMove}
      onMouseLeave={() => setSpot((s) => ({ ...s, active: false }))}
      className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0f1c]/70 p-7 sm:p-8 backdrop-blur-md transition-[border-color,box-shadow,background-color] duration-300 ease-out hover:border-cyan-400/35 hover:bg-[#0c1324]/80 hover:shadow-[0_20px_50px_-24px_rgba(34,211,238,0.22)]"
    >
      {/* Dynamic spotlight interior glow */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: spot.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${spot.x}px ${spot.y}px, rgba(34, 211, 238, 0.1), rgba(99, 102, 241, 0.04) 45%, transparent 72%)`,
          }}
        />
      )}

      {/* Subtle top hairline accent */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />

      <div className="relative z-10">
        <div className="mb-7 flex items-center justify-between">
          <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-300 transition-all duration-200 group-hover:border-cyan-400/40 group-hover:bg-cyan-400/[0.14]">
            <Icon size={20} strokeWidth={1.75} />
          </div>
          <span className="font-mono text-xs tracking-wider text-slate-500 transition-colors duration-200 group-hover:text-cyan-400">
            0{index + 1}
          </span>
        </div>

        <h3 className="font-display text-xl font-semibold tracking-tight text-white transition-colors duration-200 group-hover:text-cyan-200 sm:text-[22px]">
          {service.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-[15px]">
          {service.description}
        </p>
      </div>

      {/* 3 subtle hairline tags */}
      <div className="relative z-10 mt-7 flex flex-wrap gap-2 border-t border-white/[0.06] pt-5">
        {service.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/[0.08] bg-white/[0.02] px-3 py-1 font-mono text-[11px] text-slate-300 transition-colors duration-200 group-hover:border-white/15 group-hover:text-white"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export function Services() {
  const prefersReduced = useReducedMotion() ?? false;

  return (
    <section
      id="services"
      aria-label="Capabilities and Services"
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Clean Editorial Header */}
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={
            prefersReduced
              ? { duration: 0.16 }
              : { duration: 0.45, ease: EASE_OUT }
          }
          className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
              Capabilities
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              What I Build<span className="text-cyan-400">.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
            From CRM, ERP, SaaS &amp; HRMS platforms to brand websites, custom apps, and Agentic AI.
          </p>
        </motion.div>

        {/* Crisp 2x2 Bento Grid */}
        <div className="grid gap-5 md:grid-cols-2">
          {services.slice(0, 4).map((service, index) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={index}
              prefersReduced={prefersReduced}
            />
          ))}
        </div>

        {/* Clean 3-Step Client Process Strip */}
        <motion.div
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={
            prefersReduced
              ? { duration: 0.16 }
              : { duration: 0.45, delay: 0.12, ease: EASE_OUT }
          }
          className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.06] backdrop-blur-md md:grid-cols-3"
        >
          {[
            { step: "01", title: "Scope & Architecture", desc: "Clear goals, screens & milestones" },
            { step: "02", title: "Build & Weekly Demos", desc: "Fast iterations with live previews" },
            { step: "03", title: "Launch & Support", desc: "Clean deployment & ongoing care" },
          ].map((item) => (
            <div
              key={item.step}
              className="flex items-center gap-4 bg-[#070a12]/75 px-6 py-4 transition-colors duration-200 hover:bg-[#0c1324]/85"
            >
              <span className="font-mono text-xs font-medium text-cyan-400">
                {item.step}
              </span>
              <div>
                <p className="font-display text-sm font-semibold text-white">
                  {item.title}
                </p>
                <p className="text-xs text-slate-400">{item.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
