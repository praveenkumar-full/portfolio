import { motion, useReducedMotion } from "framer-motion";
import type { MouseEventHandler, ReactNode } from "react";

export interface PremiumButtonProps {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  href?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  children: ReactNode;
  title?: string;
  ariaLabel?: string;
}

const EASE_OUT_SNAPPY = [0.16, 1, 0.3, 1] as const;

const SIZE_CLASSES: Record<NonNullable<PremiumButtonProps["size"]>, string> = {
  sm: "px-4 py-2 text-xs gap-1.5",
  md: "px-5 py-2.5 text-sm gap-2",
  lg: "px-7 py-3.5 text-sm md:text-[15px] gap-2.5",
};

const VARIANT_CLASSES: Record<NonNullable<PremiumButtonProps["variant"]>, string> = {
  primary:
    "group relative overflow-hidden bg-gradient-to-r from-accent via-cyan-300 to-sky-400 text-ink-950 font-semibold shadow-[0_8px_28px_-10px_rgba(34,211,238,0.65)] hover:shadow-[0_12px_34px_-8px_rgba(34,211,238,0.8)] border border-white/25",
  secondary:
    "group relative overflow-hidden bg-ink-900/70 text-white font-medium backdrop-blur-md border border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:border-accent/50 hover:bg-ink-800/80 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_10px_28px_-14px_rgba(34,211,238,0.45)]",
  ghost:
    "text-slate-300 font-medium hover:text-white hover:bg-white/[0.06] border border-transparent hover:border-white/[0.08]",
};

export function PremiumButton({
  variant = "primary",
  size = "md",
  href,
  download,
  target,
  rel,
  onClick,
  type = "button",
  disabled = false,
  className = "",
  children,
  title,
  ariaLabel,
}: PremiumButtonProps) {
  const reduceMotion = useReducedMotion();

  const baseClasses = [
    "inline-flex items-center justify-center rounded-full whitespace-nowrap select-none cursor-pointer",
    "transition-[color,background-color,border-color,box-shadow] duration-200 ease-out",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-950",
    disabled ? "opacity-50 pointer-events-none cursor-not-allowed" : "",
    SIZE_CLASSES[size],
    VARIANT_CLASSES[variant],
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const motionProps =
    reduceMotion || disabled
      ? {}
      : {
          whileHover: { y: -2 },
          whileTap: { scale: 0.97 },
          transition: { duration: 0.18, ease: EASE_OUT_SNAPPY },
        };

  const innerContent = (
    <>
      {variant === "primary" && !reduceMotion && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-[120%] w-[65%] -skew-x-[18deg] bg-gradient-to-r from-transparent via-white/45 to-transparent transition-transform duration-[640ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-[360%]"
        />
      )}
      {variant === "secondary" && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100"
        />
      )}
      <span className="relative z-10 inline-flex items-center justify-center gap-[inherit]">
        {children}
      </span>
    </>
  );

  if (href) {
    const resolvedRel = target === "_blank" && !rel ? "noopener noreferrer" : rel;
    return (
      <motion.a
        href={href}
        download={download}
        target={target}
        rel={resolvedRel}
        onClick={onClick}
        title={title}
        aria-label={ariaLabel}
        aria-disabled={disabled || undefined}
        className={baseClasses}
        {...motionProps}
      >
        {innerContent}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      title={title}
      aria-label={ariaLabel}
      className={baseClasses}
      {...motionProps}
    >
      {innerContent}
    </motion.button>
  );
}
