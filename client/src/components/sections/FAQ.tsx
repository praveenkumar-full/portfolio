import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { faqs } from "@/data/content";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  const items = faqs.slice(0, 4);

  return (
    <section
      id="faq"
      aria-label="Frequently Asked Questions"
      className="relative overflow-hidden py-24 sm:py-28"
    >
      <div className="section-container max-w-3xl">
        {/* Heading */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: shouldReduceMotion ? 0.16 : 0.45, ease: EASE_OUT }}
          className="mb-12"
        >
          <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.26em] text-accent">
            FAQ
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Common questions.
          </h2>
        </motion.div>

        {/* Minimal Editorial Hairline Accordion */}
        <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {items.map((faq, index) => {
            const isOpen = openIndex === index;
            const cleanQuestion = faq.question.replace(/^\d+\.\s*/, "");
            const panelId = `faq-panel-${faq.id}`;
            const num = String(index + 1).padStart(2, "0");

            return (
              <div key={faq.id} className="group">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent/60 sm:py-7"
                >
                  <div className="flex items-baseline gap-4 sm:gap-6">
                    <span className="shrink-0 font-mono text-xs text-accent/80">
                      {num}
                    </span>
                    <span
                      className={`font-display text-base font-semibold tracking-tight transition-colors duration-200 sm:text-lg ${
                        isOpen
                          ? "text-white"
                          : "text-slate-200 group-hover:text-white"
                      }`}
                    >
                      {cleanQuestion}
                    </span>
                  </div>

                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: shouldReduceMotion ? 0.1 : 0.22, ease: EASE_OUT }}
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                      isOpen
                        ? "border-accent/40 bg-accent/10 text-accent"
                        : "border-white/[0.1] text-slate-400 group-hover:border-white/25 group-hover:text-white"
                    }`}
                    aria-hidden="true"
                  >
                    <Plus size={15} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      initial={
                        shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
                      }
                      animate={
                        shouldReduceMotion
                          ? { opacity: 1 }
                          : { height: "auto", opacity: 1 }
                      }
                      exit={
                        shouldReduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: shouldReduceMotion ? 0.15 : 0.28, ease: EASE_OUT }}
                      className="overflow-hidden"
                    >
                      <p className="pb-6 pl-8 pr-6 text-sm leading-relaxed text-slate-400 sm:pb-7 sm:pl-11 sm:text-base">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Clean Bottom Nudge */}
        <div className="mt-10 flex items-center gap-2 text-sm text-slate-400">
          <span>Still have a question?</span>
          <a
            href="#contact"
            className="group inline-flex items-center gap-1 font-medium text-accent transition-colors hover:text-white"
          >
            Start a conversation
            <ArrowRight
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
}
