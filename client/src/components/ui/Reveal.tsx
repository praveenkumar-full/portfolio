import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export interface RevealProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  distance?: number;
  duration?: number;
  className?: string;
}

const EASE_OUT_SNAPPY = [0.16, 1, 0.3, 1] as const;

export function Reveal({
  children,
  delay = 0,
  direction = "up",
  distance = 28,
  duration,
  className,
}: RevealProps) {
  const reduceMotion = useReducedMotion();

  const offset = reduceMotion
    ? { x: 0, y: 0 }
    : direction === "up"
      ? { x: 0, y: distance }
      : direction === "down"
        ? { x: 0, y: -distance }
        : direction === "left"
          ? { x: -distance, y: 0 }
          : direction === "right"
            ? { x: distance, y: 0 }
            : { x: 0, y: 0 };

  // Scale duration mildly with travel distance so perceived velocity stays cohesive
  const computedDuration =
    duration ?? Math.min(0.75, Math.max(0.42, 0.48 + Math.max(0, distance - 24) * 0.004));

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { duration: computedDuration, delay, ease: EASE_OUT_SNAPPY }
      }
    >
      {children}
    </motion.div>
  );
}
