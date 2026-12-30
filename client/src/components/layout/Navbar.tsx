import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/content";
import { PremiumButton } from "@/components/ui/PremiumButton";

const SECTION_FALLBACK_MAP: Record<string, string> = {
  about: "experience",
  faq: "contact",
};

export function Navbar() {
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>(navLinks[0]?.id ?? "home");

  const validNavIds = useMemo(() => new Set<string>(navLinks.map((l) => l.id)), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observedIds = Array.from(
      new Set([...navLinks.map((l) => l.id), ...Object.keys(SECTION_FALLBACK_MAP)])
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length === 0) return;

        const hitId = visible[0].target.id;
        if (validNavIds.has(hitId)) {
          setActive(hitId);
        } else if (SECTION_FALLBACK_MAP[hitId] && validNavIds.has(SECTION_FALLBACK_MAP[hitId])) {
          setActive(SECTION_FALLBACK_MAP[hitId]);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    for (const id of observedIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [validNavIds]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const goTo = (id: string) => {
    setOpen(false);
    setActive(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
    }
  };

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5">
        <nav
          aria-label="Main Navigation"
          className={`pointer-events-auto mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full px-3.5 sm:px-4 transition-all duration-300 ease-out ${
            scrolled
              ? "border border-white/15 bg-[#070a12]/80 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
              : "border border-white/[0.08] bg-[#070a12]/35 backdrop-blur-md"
          }`}
        >
          {/* Brand Logo Mark */}
          <button
            type="button"
            onClick={() => goTo("home")}
            className="group flex items-center gap-2.5 rounded-full py-1 pl-1 pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
            aria-label={`${profile.name} Home`}
          >
            <img
              src={profile.logo}
              alt={`${profile.name} Logo`}
              width={28}
              height={28}
              className="h-7 w-7 rounded-full border border-white/10 object-cover transition-transform duration-200 group-hover:scale-105"
            />
            <span className="font-display text-base font-bold tracking-tight text-white">
              PK<span className="text-cyan-400">.</span>
            </span>
          </button>

          {/* Desktop Center Links with Spring Pill */}
          <ul className="hidden items-center gap-0.5 md:flex">
            {navLinks.map((link) => {
              const isActive = active === link.id;
              return (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => goTo(link.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 ${
                      isActive ? "text-white" : "text-slate-400 hover:text-slate-100"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={
                          prefersReduced
                            ? { duration: 0.12 }
                            : { type: "spring", stiffness: 420, damping: 34, mass: 0.8 }
                        }
                        className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.08]"
                      />
                    )}
                    {link.label}
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden items-center gap-2 md:flex">
            <PremiumButton
              variant="primary"
              size="sm"
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                goTo("contact");
              }}
              className="!px-4 !py-1.5 !text-[13px]"
            >
              Let&apos;s Talk
            </PremiumButton>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-200 transition-colors hover:border-white/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 md:hidden"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#070a12]/95 px-6 pb-10 pt-6 backdrop-blur-2xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0.12 : 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src={profile.logo}
                  alt={`${profile.name} Logo`}
                  width={28}
                  height={28}
                  className="h-7 w-7 rounded-full border border-white/10 object-cover"
                />
                <span className="font-display text-base font-bold tracking-tight text-white">
                  PK<span className="text-cyan-400">.</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-white transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                aria-label="Close navigation menu"
              >
                <X size={20} />
              </button>
            </div>

            {/* Links */}
            <ul className="my-auto flex flex-col gap-2 py-8">
              {navLinks.map((link, index) => {
                const isActive = active === link.id;
                return (
                  <motion.li
                    key={link.id}
                    initial={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, x: -8 }}
                    transition={
                      prefersReduced
                        ? { duration: 0.12 }
                        : {
                            type: "spring",
                            stiffness: 360,
                            damping: 30,
                            delay: index * 0.04,
                          }
                    }
                  >
                    <button
                      type="button"
                      onClick={() => goTo(link.id)}
                      aria-current={isActive ? "page" : undefined}
                      className={`group flex w-full items-center justify-between border-b border-white/[0.07] py-4 text-left font-display text-2xl font-semibold tracking-tight transition-colors ${
                        isActive ? "text-cyan-400" : "text-slate-200 hover:text-white"
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="font-mono text-xs text-slate-500 transition-colors group-hover:text-cyan-400">
                        0{index + 1}
                      </span>
                    </button>
                  </motion.li>
                );
              })}
            </ul>

            {/* Bottom Actions */}
            <div className="flex flex-col gap-3">
              <PremiumButton
                variant="primary"
                size="lg"
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  goTo("contact");
                }}
                className="w-full justify-center"
              >
                Let&apos;s Talk
                <ArrowUpRight size={17} />
              </PremiumButton>
              <a
                href={profile.resumeUrl}
                download
                onClick={() => setOpen(false)}
                className="inline-flex h-11 w-full items-center justify-center rounded-full border border-white/12 bg-white/[0.03] text-sm font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white"
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
