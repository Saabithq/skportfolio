import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Github,
  MapPin,
  Copy,
  Check,
  Send,
  AlertCircle,
  Clock,
  RefreshCw,
} from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import SectionHeader from "./SectionHeader";
import MagneticButton from "./MagneticButton";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Please share a short message (at least 10 characters).";
    }
    return next;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `Portfolio Inquiry from ${form.name || "Visitor"}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
  )}`;

  return (
    <section id="contact" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="07 // Get in Touch"
          title="Let&apos;s"
          highlight="Connect"
          subtitle="Hiring for System Engineering, Linux/Windows Administration, entry-level DevOps, or Python/GenAI roles? I'd love to talk."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Info Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 space-y-5"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-7 space-y-6">
              {/* Availability badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-teal-400/30 bg-teal-400/10 text-teal-300 font-mono text-xs">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400" />
                </span>
                {PROFILE.availability}
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3.5">
                  <span className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-teal-300 shrink-0">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Location
                    </p>
                    <p className="text-sm sm:text-base text-slate-100 mt-0.5">
                      {PROFILE.relocationText}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sky-300 shrink-0">
                    <Clock size={18} />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Notice Period
                    </p>
                    <p className="text-sm sm:text-base text-slate-100 mt-0.5">
                      {PROFILE.noticePeriod}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <span className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-violet-300 shrink-0">
                    <RefreshCw size={18} />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Work Flexibility
                    </p>
                    <p className="text-sm sm:text-base text-slate-100 mt-0.5">
                      {PROFILE.shifts}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-white/[0.08] space-y-3">
                {/* Email row with copy button */}
                <div className="flex items-center justify-between gap-2 p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-center gap-3 text-sm text-slate-200 hover:text-teal-300 transition-colors min-w-0"
                  >
                    <Mail size={16} className="text-teal-300 shrink-0" />
                    <span className="truncate font-mono">{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={copied ? "Email copied" : "Copy email address"}
                    className="p-1.5 rounded-lg hover:bg-white/10 text-slate-400 hover:text-teal-300 transition-colors shrink-0"
                  >
                    {copied ? <Check size={15} className="text-teal-300" /> : <Copy size={15} />}
                  </button>
                </div>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-slate-200 hover:border-sky-400/35 hover:text-sky-300 transition-colors"
                >
                  <Linkedin size={16} className="text-sky-400 shrink-0" />
                  <span className="font-mono truncate">{PROFILE.linkedinLabel}</span>
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-sm text-slate-200 hover:border-violet-400/35 hover:text-violet-300 transition-colors"
                >
                  <Github size={16} className="text-violet-400 shrink-0" />
                  <span className="font-mono truncate">{PROFILE.githubLabel}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-7"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 text-center space-y-5"
                  role="status"
                  aria-live="polite"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-400/15 border border-teal-400/35 text-teal-300">
                    <Check size={30} />
                  </div>
                  <div className="space-y-2 max-w-md mx-auto">
                    <h3 className="font-display text-2xl font-bold text-white">
                      Message Ready to Send
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Thanks, <strong className="text-white">{form.name}</strong>! Your message passed validation. Because this site is hosted statically on GitHub Pages, click below to launch it directly in your email app — or email{" "}
                      <span className="font-mono text-teal-300">{PROFILE.email}</span>.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={mailtoHref}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-teal-300 via-sky-300 to-violet-400 hover:brightness-110 transition-all"
                    >
                      <Mail size={16} />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({ name: "", email: "", message: "" });
                      }}
                      className="w-full sm:w-auto px-6 py-3 rounded-xl text-sm font-medium text-slate-300 border border-white/15 hover:bg-white/[0.05] hover:text-white transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-xs uppercase tracking-wider text-slate-300 mb-2"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        className={`w-full rounded-xl bg-slate-950/70 border px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-2 ${
                          errors.name
                            ? "border-rose-400/60 focus:ring-rose-400/30"
                            : "border-white/12 focus:border-teal-400/60 focus:ring-teal-400/20"
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                        >
                          <AlertCircle size={12} />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-xs uppercase tracking-wider text-slate-300 mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        className={`w-full rounded-xl bg-slate-950/70 border px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 transition-colors focus:outline-none focus:ring-2 ${
                          errors.email
                            ? "border-rose-400/60 focus:ring-rose-400/30"
                            : "border-white/12 focus:border-teal-400/60 focus:ring-teal-400/20"
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                        >
                          <AlertCircle size={12} />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-xs uppercase tracking-wider text-slate-300 mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about the role, project, or opportunity..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      className={`w-full rounded-xl bg-slate-950/70 border px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 resize-y transition-colors focus:outline-none focus:ring-2 ${
                        errors.message
                          ? "border-rose-400/60 focus:ring-rose-400/30"
                          : "border-white/12 focus:border-teal-400/60 focus:ring-teal-400/20"
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-rose-300"
                      >
                        <AlertCircle size={12} />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-1">
                    <p className="text-xs text-slate-400">
                      Direct inquiries always welcome at{" "}
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-teal-300 hover:underline font-mono"
                      >
                        {PROFILE.email}
                      </a>
                    </p>
                    <MagneticButton
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm text-slate-950 bg-gradient-to-r from-teal-300 via-sky-300 to-violet-400 hover:brightness-110 shadow-[0_0_28px_-8px_rgba(20,241,217,0.55)] transition-all"
                    >
                      <span>Send Message</span>
                      <Send size={15} />
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
