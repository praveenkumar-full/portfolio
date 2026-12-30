import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Flame,
  Globe,
  Layers,
  Map,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import type { Project } from "@/types";
import { projects } from "@/data/content";
import { PremiumButton } from "@/components/ui/PremiumButton";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const ICONS = {
  shield: ShieldCheck,
  flame: Flame,
  map: Map,
  globe: Globe,
  cpu: Cpu,
  layers: Layers,
  activity: Activity,
} as const;

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "saas", label: "SaaS & ERP" },
  { id: "crm", label: "CRM Systems" },
  { id: "web-design", label: "Websites" },
  { id: "ai", label: "Agentic AI" },
] as const;

const CATEGORY_LABELS: Record<string, string> = {
  saas: "SaaS / ERP",
  crm: "CRM System",
  "web-design": "Website",
  ai: "Agentic AI",
};

type PreviewKind = NonNullable<Project["preview"]>;

function resolvePreview(project: Project): PreviewKind {
  if (project.preview) return project.preview;
  const id = project.id.toLowerCase();
  if (id.includes("wacrm")) return "wacrm";
  if (id.includes("verna")) return "verna";
  if (id.includes("trichy")) return "trichy";
  if (id.includes("crm")) return "custom-crm";
  if (id.includes("block")) return "blockchain";
  if (id.includes("disaster")) return "disaster";
  return "saas";
}

function ProjectPreviewVisual({
  preview,
  title,
  expanded = false,
}: {
  preview: PreviewKind;
  title: string;
  expanded?: boolean;
}) {
  const heightClass = expanded ? "h-56 sm:h-64" : "h-48 sm:h-52";

  if (preview === "wacrm") {
    return (
      <div
        role="img"
        aria-label={`${title} interface preview`}
        className={`relative ${heightClass} w-full overflow-hidden bg-[#081214] p-3.5 text-left select-none`}
      >
        <div
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-emerald-500/15 blur-2xl"
          aria-hidden="true"
        />
        <div className="flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#0b1719]/95 shadow-2xl">
          {/* Top Chrome */}
          <div className="flex items-center justify-between border-b border-white/[0.07] px-3 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span className="font-mono text-[10px] font-medium tracking-wide text-slate-200">
                wacrm · inbox
              </span>
            </div>
            <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-[9px] font-medium text-emerald-300">
              Kanban: Qualified
            </span>
          </div>

          {/* Split Body */}
          <div className="grid min-h-0 flex-1 grid-cols-[0.95fr_1.45fr]">
            {/* Contact List */}
            <div className="flex flex-col gap-1 border-r border-white/[0.06] p-2">
              {[
                { name: "Arjun K.", msg: "Share pricing?", active: true, badge: "2" },
                { name: "Meera R.", msg: "Demo confirmed", active: false, badge: "" },
                { name: "Verna Ops", msg: "API webhook ok", active: false, badge: "" },
              ].map((c) => (
                <div
                  key={c.name}
                  className={`flex items-center gap-2 rounded-lg px-2 py-1.5 ${
                    c.active ? "bg-emerald-500/12 ring-1 ring-emerald-400/25" : "bg-white/[0.02]"
                  }`}
                >
                  <div className="relative shrink-0">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500/30 to-cyan-500/20 text-[9px] font-semibold text-emerald-200">
                      {c.name.slice(0, 1)}
                    </div>
                    <span
                      className={`absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border border-[#0b1719] ${
                        c.active ? "bg-emerald-400" : "bg-slate-500"
                      }`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="truncate text-[10px] font-medium text-slate-100">
                        {c.name}
                      </span>
                      {c.badge && (
                        <span className="flex h-3.5 min-w-[14px] items-center justify-center rounded-full bg-emerald-500 px-1 text-[8px] font-bold text-[#05201a]">
                          {c.badge}
                        </span>
                      )}
                    </div>
                    <p className="truncate text-[9px] text-slate-400">{c.msg}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Pane */}
            <div className="flex flex-col justify-between p-2.5">
              <div className="space-y-1.5">
                <div className="max-w-[85%] rounded-xl rounded-tl-sm border border-white/[0.06] bg-white/[0.05] px-2.5 py-1.5 text-[9.5px] leading-snug text-slate-200">
                  Can we connect 5 sales agents?
                </div>
                <div className="ml-auto max-w-[88%] rounded-xl rounded-tr-sm border border-emerald-400/20 bg-emerald-500/18 px-2.5 py-1.5 text-[9.5px] leading-snug text-emerald-100">
                  Yes — RBAC &amp; auto-routing are live.
                  <span className="ml-1 font-mono text-[8px] text-emerald-300/80">✓✓</span>
                </div>
                {expanded && (
                  <div className="max-w-[78%] rounded-xl rounded-tl-sm border border-white/[0.06] bg-white/[0.05] px-2.5 py-1.5 text-[9.5px] leading-snug text-slate-300">
                    Awesome, let&apos;s launch today.
                  </div>
                )}
              </div>

              <div className="mt-2 flex items-center justify-between rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1">
                <span className="text-[9px] text-slate-500">Reply via WhatsApp API…</span>
                <span className="h-3.5 w-3.5 rounded bg-emerald-500/80" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (preview === "saas") {
    const bars = [38, 54, 46, 68, 59, 82, 74, 91, 86];
    return (
      <div
        role="img"
        aria-label={`${title} interface preview`}
        className={`relative ${heightClass} w-full overflow-hidden bg-[#090d1a] p-3.5 text-left select-none`}
      >
        <div
          className="pointer-events-none absolute -left-8 -top-8 h-32 w-32 rounded-full bg-indigo-500/20 blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-10 -right-8 h-28 w-28 rounded-full bg-cyan-400/15 blur-2xl"
          aria-hidden="true"
        />
        <div className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.09] bg-[#0c1224]/95 p-3 shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="flex h-4 w-4 items-center justify-center rounded bg-gradient-to-br from-cyan-400 to-indigo-500 text-[8px] font-bold text-ink-950">
                N
              </span>
              <span className="rounded border border-white/[0.08] bg-white/[0.04] px-1.5 py-0.5 font-mono text-[9px] text-slate-300">
                tenant · acme
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 font-mono text-[9px] text-cyan-300">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              &lt;50ms
            </span>
          </div>

          {/* KPI + Sparkbars */}
          <div className="my-2 grid grid-cols-[1fr_1.45fr] items-end gap-3">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-wider text-slate-500">
                Uptime
              </p>
              <p className="font-display text-lg font-bold leading-tight text-white">
                99.98%
              </p>
              <p className="mt-0.5 font-mono text-[9px] text-emerald-400">
                +18.4% throughput
              </p>
            </div>
            <div className="flex h-16 items-end gap-1.5 rounded-lg border border-white/[0.05] bg-white/[0.02] px-2 pb-2 pt-3">
              {bars.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t-sm bg-gradient-to-t from-indigo-500/70 via-cyan-400/80 to-cyan-300"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>

          {/* Live Worker Strip */}
          <div className="grid grid-cols-2 gap-2 border-t border-white/[0.06] pt-2">
            <div className="flex items-center justify-between rounded-md bg-white/[0.03] px-2 py-1">
              <span className="font-mono text-[9px] text-slate-300">BullMQ Queue</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </div>
            <div className="flex items-center justify-between rounded-md bg-white/[0.03] px-2 py-1">
              <span className="font-mono text-[9px] text-slate-300">Redis Cache</span>
              <span className="font-mono text-[8.5px] text-cyan-300">98% hit</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (preview === "verna") {
    return (
      <div
        role="img"
        aria-label={`${title} website design preview`}
        className={`relative ${heightClass} w-full overflow-hidden bg-[#003a35] p-3.5 text-left select-none`}
      >
        <div className="flex h-full flex-col overflow-hidden rounded-xl border border-[#F0EDE4]/15 bg-[#F0EDE4] shadow-2xl">
          {/* Deep Green Brand Hero + Transparent Nav */}
          <div className="relative flex flex-[1.15] flex-col justify-between bg-[#004741] px-3.5 py-2.5 text-[#F0EDE4]">
            <div className="flex items-center justify-between">
              <span className="font-display text-[10px] font-semibold tracking-[0.22em]">
                VERNA
              </span>
              <div className="flex items-center gap-2.5 text-[8.5px] text-[#F0EDE4]/75">
                <span>Projects</span>
                <span>About</span>
                <span className="rounded-full border border-[#F0EDE4]/35 px-2 py-0.5 text-[#F0EDE4]">
                  Inquire
                </span>
              </div>
            </div>
            <div className="flex items-end justify-between gap-3">
              <div className="space-y-1 pb-0.5">
                <p className="font-mono text-[7.5px] uppercase tracking-[0.2em] text-[#C8B99B]">
                  Architecture &amp; Build
                </p>
                <p className="font-display text-sm font-semibold leading-tight text-[#F0EDE4]">
                  Crafting enduring spaces.
                </p>
              </div>
              <div className="h-11 w-14 shrink-0 rounded-t-md border border-[#F0EDE4]/20 bg-gradient-to-br from-[#0f645c] to-[#00312d] p-1.5">
                <div className="grid h-full grid-cols-2 gap-1">
                  <div className="rounded-[2px] bg-[#F0EDE4]/25" />
                  <div className="rounded-[2px] bg-[#F0EDE4]/15" />
                  <div className="col-span-2 rounded-[2px] bg-[#C8B99B]/40" />
                </div>
              </div>
            </div>
          </div>

          {/* Cream Editorial Lower Section */}
          <div className="flex flex-[0.85] items-center justify-between gap-3 bg-[#F0EDE4] px-3.5 py-2.5">
            <div className="flex-1 space-y-1.5">
              <div className="h-1.5 w-3/4 rounded-full bg-[#004741]/85" />
              <div className="h-1 w-full rounded-full bg-[#004741]/25" />
              <div className="h-1 w-4/5 rounded-full bg-[#004741]/20" />
            </div>
            <div className="flex shrink-0 gap-1.5">
              <div className="h-8 w-8 rounded bg-[#004741]/12 ring-1 ring-[#004741]/20" />
              <div className="h-8 w-8 rounded bg-[#004741]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (preview === "trichy") {
    return (
      <div
        role="img"
        aria-label={`${title} community portal preview`}
        className={`relative ${heightClass} w-full overflow-hidden bg-[#0a0d17] p-3.5 text-left select-none`}
      >
        <div
          className="pointer-events-none absolute -right-8 top-0 h-28 w-28 rounded-full bg-indigo-500/20 blur-2xl"
          aria-hidden="true"
        />
        <div className="flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.09] bg-[#101627] shadow-2xl">
          {/* Sleek Header */}
          <div className="flex items-center justify-between border-b border-white/[0.07] px-3 py-2">
            <span className="font-display text-[10px] font-bold tracking-tight text-white">
              Trichy<span className="text-cyan-400">preneurs</span>
            </span>
            <div className="flex items-center gap-1">
              {["Home", "Network", "Events"].map((tab, i) => (
                <span
                  key={tab}
                  className={`rounded-full px-2 py-0.5 text-[8px] font-medium ${
                    i === 1
                      ? "bg-cyan-400/15 text-cyan-300"
                      : "text-slate-400"
                  }`}
                >
                  {tab}
                </span>
              ))}
            </div>
          </div>

          {/* Hero Banner */}
          <div className="mx-3 mt-2.5 flex items-center justify-between rounded-lg border border-indigo-400/20 bg-gradient-to-r from-indigo-500/20 via-cyan-500/10 to-transparent px-2.5 py-2">
            <div className="space-y-1">
              <div className="h-1.5 w-24 rounded-full bg-white/85" />
              <div className="h-1 w-16 rounded-full bg-slate-400/50" />
            </div>
            <span className="rounded-md bg-white px-2 py-0.5 text-[8px] font-semibold text-ink-950">
              Join
            </span>
          </div>

          {/* Card Grid */}
          <div className="grid flex-1 grid-cols-3 gap-2 p-3">
            {[
              { color: "from-cyan-400/30 to-blue-500/20", tag: "Founders" },
              { color: "from-indigo-400/30 to-purple-500/20", tag: "Meetups" },
              { color: "from-emerald-400/30 to-teal-500/20", tag: "Growth" },
            ].map((card) => (
              <div
                key={card.tag}
                className="flex flex-col justify-between rounded-lg border border-white/[0.06] bg-white/[0.03] p-2"
              >
                <div className={`h-5 w-5 rounded-md bg-gradient-to-br ${card.color}`} />
                <div className="space-y-1">
                  <span className="block text-[8.5px] font-medium text-slate-200">
                    {card.tag}
                  </span>
                  <div className="h-1 w-full rounded-full bg-white/10" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (preview === "custom-crm") {
    const rows = [
      { lead: "Apex Logistics", stage: "Won", val: "$18k", cls: "border-emerald-400/25 bg-emerald-400/10 text-emerald-300" },
      { lead: "Nova Retail", stage: "Proposal", val: "$12k", cls: "border-cyan-400/25 bg-cyan-400/10 text-cyan-300" },
      { lead: "Kaveri Foods", stage: "Lead", val: "$6.5k", cls: "border-indigo-400/25 bg-indigo-400/10 text-indigo-300" },
    ];
    return (
      <div
        role="img"
        aria-label={`${title} pipeline preview`}
        className={`relative ${heightClass} w-full overflow-hidden bg-[#0a0f18] p-3.5 text-left select-none`}
      >
        <div className="flex h-full flex-col overflow-hidden rounded-xl border border-white/[0.08] bg-[#0e1522] shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-3 py-2">
            <span className="font-mono text-[9.5px] font-medium text-slate-200">
              Pipeline · Active Deals
            </span>
            <span className="rounded bg-white/[0.05] px-1.5 py-0.5 font-mono text-[8.5px] text-slate-400">
              Q4 View
            </span>
          </div>
          <div className="flex flex-1 flex-col justify-center gap-1.5 p-2.5">
            {rows.map((r) => (
              <div
                key={r.lead}
                className="flex items-center justify-between rounded-lg border border-white/[0.05] bg-white/[0.025] px-2.5 py-2"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-[8.5px] font-semibold text-slate-200">
                    {r.lead[0]}
                  </span>
                  <span className="truncate text-[10px] font-medium text-slate-200">
                    {r.lead}
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono text-[9px] text-slate-400">{r.val}</span>
                  <span className={`rounded-full border px-2 py-0.5 font-mono text-[8.5px] ${r.cls}`}>
                    {r.stage}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (preview === "blockchain") {
    return (
      <div
        role="img"
        aria-label={`${title} verification ledger preview`}
        className={`relative ${heightClass} w-full overflow-hidden bg-[#080d16] p-3.5 text-left select-none`}
      >
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-28 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/12 blur-2xl"
          aria-hidden="true"
        />
        <div className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#0c1422]/95 p-3 shadow-2xl">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[9.5px] text-slate-300">
              Ledger · Supply Chain
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2 py-0.5 font-mono text-[8.5px] text-emerald-300">
              <ShieldCheck size={10} /> Verified
            </span>
          </div>

          <div className="flex items-center justify-between gap-1 py-2">
            {[
              { id: "#084A", role: "Origin" },
              { id: "#084B", role: "Transit" },
              { id: "#084C", role: "Retail" },
            ].map((node, i) => (
              <div key={node.id} className="flex flex-1 items-center gap-1">
                <div className="flex-1 rounded-lg border border-cyan-400/25 bg-cyan-400/[0.06] px-2 py-2 text-center">
                  <p className="font-mono text-[9px] font-semibold text-cyan-300">
                    {node.id}
                  </p>
                  <p className="text-[8px] text-slate-400">{node.role}</p>
                </div>
                {i < 2 && <div className="h-[1.5px] w-3 shrink-0 bg-cyan-400/40" />}
              </div>
            ))}
          </div>

          <div className="rounded-lg border border-white/[0.06] bg-white/[0.025] px-2.5 py-1.5 font-mono text-[8.5px] text-slate-400 truncate">
            sha256: <span className="text-slate-200">9f86d081884c7d659a2feaa0c55ad015</span>
          </div>
        </div>
      </div>
    );
  }

  // "disaster" predictive telemetry chart
  const fillId = expanded ? "disaster-fill-modal" : "disaster-fill-card";
  const strokeId = expanded ? "disaster-stroke-modal" : "disaster-stroke-card";
  return (
    <div
      role="img"
      aria-label={`${title} telemetry analytics preview`}
      className={`relative ${heightClass} w-full overflow-hidden bg-[#090d16] p-3.5 text-left select-none`}
    >
      <div className="flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/[0.08] bg-[#0e1421] p-3 shadow-2xl">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9.5px] text-slate-300">
            Telemetry · Intensity AI
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-amber-400/25 bg-amber-400/10 px-2 py-0.5 font-mono text-[8.5px] text-amber-300">
            ML Live
          </span>
        </div>

        <div className="relative my-1 h-24 w-full">
          <svg viewBox="0 0 260 88" className="h-full w-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id={fillId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
              </linearGradient>
              <linearGradient id={strokeId} x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#818cf8" />
                <stop offset="55%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#f59e0b" />
              </linearGradient>
            </defs>
            <line
              x1="0"
              y1="26"
              x2="260"
              y2="26"
              stroke="rgba(255,255,255,0.08)"
              strokeDasharray="4 4"
            />
            <line
              x1="0"
              y1="56"
              x2="260"
              y2="56"
              stroke="rgba(255,255,255,0.05)"
              strokeDasharray="4 4"
            />
            <path
              d="M0 72 C24 68, 36 46, 62 50 C88 54, 102 22, 132 28 C160 34, 174 58, 198 42 C222 26, 238 14, 260 20 L260 88 L0 88 Z"
              fill={`url(#${fillId})`}
            />
            <path
              d="M0 72 C24 68, 36 46, 62 50 C88 54, 102 22, 132 28 C160 34, 174 58, 198 42 C222 26, 238 14, 260 20"
              fill="none"
              stroke={`url(#${strokeId})`}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="132" cy="28" r="4" fill="#22d3ee" />
            <circle cx="242" cy="18" r="4" fill="#f59e0b" />
          </svg>
        </div>

        <div className="flex items-center justify-between border-t border-white/[0.06] pt-2 font-mono text-[8.5px] text-slate-400">
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" /> Seismic
          </span>
          <span className="flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" /> Sensor Feed
          </span>
          <span className="text-amber-300">Peak: Moderate</span>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const openModal = (project: Project, triggerEl?: HTMLElement | null) => {
    lastTriggerRef.current = triggerEl ?? (document.activeElement as HTMLElement | null);
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  };

  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section
      id="projects"
      aria-label="Selected Works — SaaS, CRM & Website Design"
      className="relative overflow-hidden py-24 sm:py-28"
    >
      {/* Subtle Ambient Glow */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/3 -z-10 h-[520px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.04] blur-[140px]"
        aria-hidden="true"
      />

      <div className="section-container">
        {/* Clean Editorial Heading */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: shouldReduceMotion ? 0.16 : 0.45, ease: EASE_OUT }}
          className="mb-12 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.26em] text-accent">
              Selected Work
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              SaaS Products, CRM Platforms &amp; Websites.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
              Production interfaces, multi-tenant platforms, and brand websites built for speed and clarity.
            </p>
          </div>

          <span className="font-mono text-xs text-slate-500">
            Showing {filteredProjects.length} of {projects.length} projects
          </span>
        </motion.div>

        {/* Animated Spring Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-10 flex flex-wrap items-center gap-1.5 rounded-2xl border border-white/[0.08] bg-white/[0.025] p-1.5 backdrop-blur-xl sm:inline-flex"
        >
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative rounded-xl px-4 py-2 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 sm:text-sm ${
                  isActive ? "text-ink-950 font-semibold" : "text-slate-400 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-project-tab"
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.12 }
                        : { type: "spring", stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-xl bg-accent shadow-lg shadow-accent/20"
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5 whitespace-nowrap">
                  {cat.id === "all" && <Sparkles size={13} />}
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <motion.div
          layout={!shouldReduceMotion}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const previewKind = resolvePreview(project);
              const categoryLabel =
                CATEGORY_LABELS[project.category] ?? project.category;

              return (
                <motion.article
                  key={project.id}
                  layout={!shouldReduceMotion}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, y: 18, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.96 }
                  }
                  transition={{
                    duration: shouldReduceMotion ? 0.15 : 0.35,
                    delay: shouldReduceMotion ? 0 : Math.min(index * 0.04, 0.24),
                    ease: EASE_OUT,
                  }}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-ink-900/70 backdrop-blur-xl transition-colors duration-300 hover:border-accent/40"
                >
                  {/* Clickable Card Surface */}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={(e) => openModal(project, e.currentTarget)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        openModal(project, e.currentTarget);
                      }
                    }}
                    aria-label={`Open case study for ${project.title}`}
                    className="flex h-full cursor-pointer flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/60"
                  >
                    {/* Preview Mockup Frame */}
                    <div className="relative overflow-hidden border-b border-white/[0.06]">
                      <div
                        className={`transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          shouldReduceMotion ? "" : "group-hover:scale-[1.03]"
                        }`}
                      >
                        <ProjectPreviewVisual preview={previewKind} title={project.title} />
                      </div>
                      <div
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-ink-900/50 to-transparent"
                        aria-hidden="true"
                      />
                    </div>

                    {/* Tight Card Content */}
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="rounded-full border border-accent/20 bg-accent/[0.08] px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-accent">
                          {categoryLabel}
                        </span>
                        {project.featured && (
                          <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                            Featured
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-white transition-colors duration-200 group-hover:text-accent">
                        {project.title}
                      </h3>

                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-400">
                        {project.tagline || project.description}
                      </p>

                      <div className="mt-auto pt-5">
                        {/* Top 3 Tags */}
                        <div className="mb-4 flex flex-wrap gap-1.5">
                          {project.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {/* Case Study Action Row */}
                        <div className="flex items-center justify-between border-t border-white/[0.06] pt-3.5 text-xs font-semibold text-slate-200 transition-colors group-hover:text-accent">
                          <span>Case Study</span>
                          <ArrowUpRight
                            size={15}
                            className={`transition-transform duration-200 ${
                              shouldReduceMotion
                                ? ""
                                : "group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            }`}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Case Study Slide-Over / Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            onClick={closeModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/80 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 20, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.98 }
              }
              transition={{ duration: shouldReduceMotion ? 0.14 : 0.3, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/[0.12] bg-ink-900 shadow-2xl"
            >
              {/* Close Button */}
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeModal}
                aria-label="Close case study"
                className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-ink-950/75 text-slate-300 backdrop-blur-md transition-colors hover:border-accent/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <X size={18} />
              </button>

              {/* Expanded Preview Header */}
              <div className="border-b border-white/[0.08]">
                <ProjectPreviewVisual
                  preview={resolvePreview(selectedProject)}
                  title={selectedProject.title}
                  expanded
                />
              </div>

              <div className="p-6 sm:p-8">
                {/* Category + Title */}
                <div className="mb-5 flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/25 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-accent">
                    {(() => {
                      const Icon = ICONS[selectedProject.icon] ?? Layers;
                      return <Icon size={11} />;
                    })()}
                    {CATEGORY_LABELS[selectedProject.category] ?? selectedProject.category}
                  </span>
                  {selectedProject.role && (
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] text-slate-400">
                      {selectedProject.role}
                    </span>
                  )}
                </div>

                <h3
                  id="case-study-title"
                  className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>

                {/* Summary */}
                <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {selectedProject.description}
                </p>

                {/* Metrics Row */}
                {selectedProject.metrics && selectedProject.metrics.length > 0 && (
                  <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    {selectedProject.metrics.slice(0, 4).map((m) => (
                      <div
                        key={m.label}
                        className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-3.5 py-3"
                      >
                        <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                          {m.label}
                        </p>
                        <p className="mt-1 font-display text-sm font-bold text-white sm:text-base">
                          {m.value}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Key Highlights (max 4 bullets) */}
                {selectedProject.architectureHighlights &&
                  selectedProject.architectureHighlights.length > 0 && (
                    <div className="mt-6 border-t border-white/[0.08] pt-5">
                      <h4 className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-accent">
                        Key Highlights
                      </h4>
                      <ul className="space-y-2.5">
                        {selectedProject.architectureHighlights.slice(0, 4).map((highlight, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                          >
                            <CheckCircle2
                              size={15}
                              className="mt-1 shrink-0 text-accent"
                            />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                {/* Deliverables */}
                {selectedProject.deliverables && selectedProject.deliverables.length > 0 && (
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                      Delivered:
                    </span>
                    {selectedProject.deliverables.slice(0, 4).map((d) => (
                      <span
                        key={d}
                        className="rounded-md border border-indigo-400/20 bg-indigo-400/[0.07] px-2 py-0.5 font-mono text-[10px] text-indigo-200"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                )}

                {/* Tech Tags */}
                <div className="mt-6 flex flex-wrap gap-1.5">
                  {selectedProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Links */}
                <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
                  <PremiumButton variant="ghost" size="sm" onClick={closeModal}>
                    Close
                  </PremiumButton>
                  <div className="flex flex-wrap items-center gap-2.5">
                    {selectedProject.links?.map((link) => (
                      <PremiumButton
                        key={link.label}
                        variant="secondary"
                        size="sm"
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <span>{link.label}</span>
                        <ExternalLink size={14} />
                      </PremiumButton>
                    ))}
                    <PremiumButton
                      variant="primary"
                      size="sm"
                      href="#contact"
                      onClick={closeModal}
                    >
                      <span>Discuss Similar Project</span>
                      <ArrowUpRight size={14} />
                    </PremiumButton>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
