import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Download, MapPin } from "lucide-react";
import { coursework, profile } from "@/data/content";
import { PremiumButton } from "@/components/ui/PremiumButton";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function About() {
  const prefersReduced = useReducedMotion() ?? false;

  const shortLocation =
    profile.location.split(",").slice(0, 2).join(",").trim() || profile.location;

  return (
    <section
      id="about"
      aria-label={`About ${profile.name}`}
      className="relative py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-20">
          {/* Portrait Column */}
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={
              prefersReduced
                ? { duration: 0.16 }
                : { duration: 0.5, ease: EASE_OUT }
            }
            className="mx-auto w-full max-w-[360px]"
          >
            <div className="group relative">
              {/* Ambient hover halo */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-cyan-500/20 via-transparent to-indigo-500/20 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
              />

              {/* Architectural hairline frame */}
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0a0f1c]/70 p-2 backdrop-blur-sm">
                <div className="relative overflow-hidden rounded-xl aspect-[4/5]">
                  <img
                    src={profile.avatar}
                    alt={`${profile.name} portrait`}
                    loading="lazy"
                    width={400}
                    height={500}
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#070a12]/80 via-[#070a12]/20 to-transparent"
                  />
                </div>

                {/* Minimal corner ticks */}
                <span aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-3 w-3 rounded-tl-2xl border-l border-t border-cyan-400/50" />
                <span aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-3 w-3 rounded-tr-2xl border-r border-t border-cyan-400/50" />
                <span aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 h-3 w-3 rounded-bl-2xl border-b border-l border-cyan-400/50" />
                <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-3 w-3 rounded-br-2xl border-b border-r border-cyan-400/50" />
              </div>

              {/* Subtle floating location badge */}
              <div className="mt-4 flex justify-center sm:mt-0 sm:absolute sm:-bottom-4 sm:left-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#090d18]/90 px-4 py-1.5 font-mono text-xs text-slate-200 shadow-lg backdrop-blur-xl">
                  <MapPin size={13} className="text-cyan-400" />
                  <span>{shortLocation}</span>
                </span>
              </div>
            </div>
          </motion.div>

          {/* Editorial Bio Column */}
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={
              prefersReduced
                ? { duration: 0.16 }
                : { duration: 0.5, delay: 0.08, ease: EASE_OUT }
            }
          >
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
              About
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
              Engineering with product clarity &amp; speed<span className="text-cyan-400">.</span>
            </h2>

            <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate-400 sm:text-base">
              {profile.about.slice(0, 2).map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {/* 6 Clean Focus Tags */}
            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <p className="mb-3.5 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
                Core Focus
              </p>
              <ul className="flex flex-wrap gap-2">
                {coursework.slice(0, 6).map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-white/[0.09] bg-white/[0.025] px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-colors duration-200 hover:border-cyan-400/35 hover:text-white"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <PremiumButton
                variant="primary"
                size="md"
                href={profile.resumeUrl}
                download
                title={`Download ${profile.name} Resume`}
              >
                <Download size={16} />
                Download Resume
              </PremiumButton>
              <a
                href="#experience"
                className="group inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors hover:text-cyan-300"
              >
                View Experience
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
