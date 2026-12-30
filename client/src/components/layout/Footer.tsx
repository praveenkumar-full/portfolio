import { ArrowUp } from "lucide-react";
import { profile, socials } from "@/data/content";
import { SocialIcon } from "@/components/ui/SocialIcon";

const QUICK_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Work", href: "#projects" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
] as const;

export function Footer() {
  const scrollToTop = () => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
  };

  return (
    <footer
      aria-label="Site Footer"
      className="relative border-t border-white/[0.08] bg-[#060910]/80 backdrop-blur-md"
    >
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          {/* Brand Wordmark & Tagline */}
          <div>
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 rounded-full"
            >
              <img
                src={profile.logo}
                alt={`${profile.name} Logo`}
                width={26}
                height={26}
                className="h-7 w-7 rounded-full border border-white/10 object-cover"
              />
              <span className="font-display text-lg font-bold tracking-tight text-white">
                PK<span className="text-cyan-400">.</span>
              </span>
            </a>
            <p className="mt-2.5 text-sm text-slate-400">
              SaaS Products · CRM Platforms · Modern Web Experiences
            </p>
          </div>

          {/* Socials & Back-to-Top */}
          <div className="flex items-center gap-2.5">
            {socials.map((s) => (
              <a
                key={s.id}
                href={s.href}
                target="_blank"
                rel="noreferrer me"
                aria-label={`Visit ${profile.name} on ${s.label}`}
                title={s.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.09] bg-white/[0.03] text-slate-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:text-cyan-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
              >
                <SocialIcon icon={s.icon} size={16} />
              </a>
            ))}
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              title="Back to top"
              className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 transition-all duration-200 hover:-translate-y-0.5 hover:bg-cyan-400 hover:text-[#070a12] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

        {/* Hairline Bottom Meta Row */}
        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profile.name} · Tiruchirappalli, India.
          </p>
          <nav aria-label="Footer Navigation" className="flex flex-wrap items-center gap-5">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-slate-200"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
