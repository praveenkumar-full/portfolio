import { useState, type FormEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  XCircle,
} from "lucide-react";

const PROJECT_TYPES = [
  "CRM",
  "ERP",
  "SaaS",
  "HRMS",
  "Website",
  "App",
  "Agentic AI",
] as const;
import { profile, socials } from "@/data/content";
import type { ContactForm, ContactStatus } from "@/types";
import { api } from "@/lib/api";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { PremiumButton } from "@/components/ui/PremiumButton";

const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const INITIAL_FORM: ContactForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

type FieldErrors = Partial<Record<keyof ContactForm, string>>;

function validateForm(form: ContactForm): FieldErrors {
  const errors: FieldErrors = {};
  if (form.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (form.message.trim().length < 10) {
    errors.message = "Please add a brief message (at least 10 characters).";
  }
  return errors;
}

export function Contact() {
  const [form, setForm] = useState<ContactForm>(INITIAL_FORM);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<ContactStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const contactCards = [
    {
      id: "email",
      icon: Mail,
      label: "Email",
      value: profile.email,
      href: `mailto:${profile.email}`,
      copyable: true,
    },
    {
      id: "phone",
      icon: Phone,
      label: "Phone",
      value: profile.phone,
      href: `tel:${profile.phone.replace(/\s/g, "")}`,
      copyable: true,
    },
    {
      id: "location",
      icon: MapPin,
      label: "Location",
      value: profile.location,
      copyable: false,
    },
  ];

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 2000);
    } catch {
      // Clipboard API unavailable (insecure context) — fail silently.
    }
  };

  const updateField = (field: keyof ContactForm, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "submitting") return;

    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("idle");
      return;
    }

    setErrors({});
    setStatus("submitting");
    setErrorMessage("");

    try {
      await api.sendContactMessage(form);
      setStatus("success");
      setForm(INITIAL_FORM);
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  };

  const inputBase =
    "w-full rounded-xl border bg-ink-950/70 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-accent focus:ring-1 focus:ring-accent/30";

  return (
    <section
      id="contact"
      aria-label="Contact Information and Inquiry Form"
      className="relative overflow-hidden py-24 sm:py-28"
    >
      <div
        className="pointer-events-none absolute -bottom-32 left-1/2 -z-10 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-indigo-500/[0.06] blur-[130px]"
        aria-hidden="true"
      />

      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.15fr] lg:items-start lg:gap-16">
          {/* Left Column: CTA Headline + Direct Contact Cards */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: shouldReduceMotion ? 0.16 : 0.45, ease: EASE_OUT }}
          >
            <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.26em] text-accent">
              Contact
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Let&apos;s build something remarkable.
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400 sm:text-base">
              Available for CRM, ERP, SaaS, HRMS products, websites, custom apps, and Agentic AI builds.
            </p>

            {/* 1-Click WhatsApp Quick Chat */}
            <a
              href={`https://wa.me/${profile.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
                "Hi Praveen, I saw your portfolio and would like to discuss a project."
              )}`}
              target="_blank"
              rel="noreferrer"
              className="group mt-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-400/[0.08] px-4 py-2.5 text-sm font-medium text-emerald-300 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-400/60 hover:bg-emerald-400/[0.15] hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/60"
            >
              <MessageCircle size={17} className="transition-transform duration-200 group-hover:scale-110" />
              <span>Chat directly on WhatsApp</span>
            </a>

            {/* Direct Contact Cards with Copy-to-Clipboard */}
            <address className="mt-8 space-y-3 not-italic">
              {contactCards.map((item) => {
                const Icon = item.icon;
                const isCopied = copiedId === item.id;

                return (
                  <div
                    key={item.id}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-ink-900/60 p-4 backdrop-blur-xl transition-colors duration-200 hover:border-accent/35"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/[0.08] text-accent">
                        <Icon size={18} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                          {item.label}
                        </p>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="block truncate text-sm font-medium text-white transition-colors hover:text-accent"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="truncate text-sm font-medium text-white">
                            {item.value}
                          </p>
                        )}
                      </div>
                    </div>

                    {item.copyable && (
                      <button
                        type="button"
                        onClick={() => handleCopy(item.id, item.value)}
                        aria-label={`Copy ${item.label.toLowerCase()} to clipboard`}
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[10px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 ${
                          isCopied
                            ? "border-emerald-400/35 bg-emerald-400/10 text-emerald-300"
                            : "border-white/[0.08] bg-white/[0.03] text-slate-400 hover:border-accent/40 hover:text-white"
                        }`}
                      >
                        <AnimatePresence mode="wait" initial={false}>
                          {isCopied ? (
                            <motion.span
                              key="copied"
                              initial={{ opacity: 0, scale: 0.85 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.85 }}
                              transition={{ duration: 0.15 }}
                              className="inline-flex items-center gap-1"
                            >
                              <Check size={12} /> Copied
                            </motion.span>
                          ) : (
                            <motion.span
                              key="copy"
                              initial={{ opacity: 0, scale: 0.85 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.85 }}
                              transition={{ duration: 0.15 }}
                              className="inline-flex items-center gap-1"
                            >
                              <Copy size={12} /> Copy
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </button>
                    )}
                  </div>
                );
              })}
            </address>

            {/* Social Row */}
            <div className="mt-8 flex items-center gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.id}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer me"
                  aria-label={`Connect on ${s.label}`}
                  title={`${profile.name} on ${s.label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-300 transition-all duration-200 hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
                >
                  <SocialIcon icon={s.icon} size={18} />
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Minimal Inquiry Form */}
          <motion.form
            onSubmit={handleSubmit}
            noValidate
            aria-label="Send message form"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{
              duration: shouldReduceMotion ? 0.16 : 0.45,
              delay: shouldReduceMotion ? 0 : 0.08,
              ease: EASE_OUT,
            }}
            className="space-y-5 rounded-2xl border border-white/[0.08] bg-ink-900/65 p-6 backdrop-blur-xl sm:p-8"
          >
            {/* Quick Project Type Selector Pills */}
            <div>
              <span className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                What are you building?
              </span>
              <div className="flex flex-wrap gap-2">
                {PROJECT_TYPES.map((type) => {
                  const targetSubject = `Project Inquiry: ${type}`;
                  const isSelected = form.subject === targetSubject;
                  return (
                    <button
                      key={type}
                      type="button"
                      onClick={() => updateField("subject", targetSubject)}
                      aria-pressed={isSelected}
                      className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60 ${
                        isSelected
                          ? "border-accent/60 bg-accent/15 text-accent"
                          : "border-white/[0.08] bg-white/[0.03] text-slate-300 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      {type}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400"
                >
                  Full Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "err-name" : undefined}
                  className={`${inputBase} ${
                    errors.name ? "border-rose-400/60" : "border-white/[0.09]"
                  }`}
                />
                {errors.name && (
                  <p id="err-name" className="mt-1.5 text-xs text-rose-400">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400"
                >
                  Email Address *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "err-email" : undefined}
                  className={`${inputBase} ${
                    errors.email ? "border-rose-400/60" : "border-white/[0.09]"
                  }`}
                />
                {errors.email && (
                  <p id="err-email" className="mt-1.5 text-xs text-rose-400">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-phone"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400"
                >
                  Phone (Optional)
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  value={form.phone || ""}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="+91 ..."
                  className={`${inputBase} border-white/[0.09]`}
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400"
                >
                  Topic (Optional)
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject || ""}
                  onChange={(e) => updateField("subject", e.target.value)}
                  placeholder="SaaS / CRM / Website / Role"
                  className={`${inputBase} border-white/[0.09]`}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[11px] uppercase tracking-wider text-slate-400"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={(e) => updateField("message", e.target.value)}
                placeholder="Tell me briefly about your project, timeline, or role..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "err-message" : undefined}
                className={`${inputBase} resize-none ${
                  errors.message ? "border-rose-400/60" : "border-white/[0.09]"
                }`}
              />
              {errors.message && (
                <p id="err-message" className="mt-1.5 text-xs text-rose-400">
                  {errors.message}
                </p>
              )}
            </div>

            <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <PremiumButton
                type="submit"
                variant="primary"
                size="md"
                disabled={status === "submitting"}
                className="w-full sm:w-auto"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                    <span>Sending…</span>
                  </>
                ) : (
                  <>
                    <Send size={16} aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </PremiumButton>

              <p className="font-mono text-[11px] text-slate-500">
                Typical reply within 24 hours
              </p>
            </div>

            <AnimatePresence mode="wait">
              {status === "success" && (
                <motion.p
                  key="success"
                  role="status"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-400/[0.08] px-4 py-3 text-sm font-medium text-emerald-300"
                >
                  <CheckCircle2 size={16} className="shrink-0" />
                  Message sent — I&apos;ll get back to you shortly.
                </motion.p>
              )}
              {status === "error" && (
                <motion.p
                  key="error"
                  role="alert"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-2 rounded-xl border border-rose-400/25 bg-rose-400/[0.08] px-4 py-3 text-sm font-medium text-rose-300"
                >
                  <XCircle size={16} className="shrink-0" />
                  {errorMessage}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
