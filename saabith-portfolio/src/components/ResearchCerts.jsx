import React from "react";
import { motion } from "framer-motion";
import {
  FileText,
  MapPin,
  Award,
  Clock,
  CheckCircle2,
  BookOpen,
} from "lucide-react";
import { CERTIFICATIONS, RESEARCH_PAPER } from "../data/portfolioData";
import SectionHeader from "./SectionHeader";

const STATUS_STYLE = {
  amber: {
    pill: "border-amber-400/35 bg-amber-400/10 text-amber-300",
    icon: Clock,
  },
  violet: {
    pill: "border-violet-400/35 bg-violet-500/10 text-violet-300",
    icon: BookOpen,
  },
  teal: {
    pill: "border-teal-400/35 bg-teal-400/10 text-teal-300",
    icon: CheckCircle2,
  },
};

export default function ResearchCerts() {
  return (
    <section id="research" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="05 // Research & Credentials"
          title="Publication &"
          highlight="Certifications"
          subtitle="Clear status tracking on accepted research, completed training, and credentials actively in progress."
        />

        {/* Featured Research Paper */}
        <motion.article
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-8"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-[1px] rounded-3xl bg-gradient-to-r from-teal-400/30 via-sky-400/20 to-violet-500/35 blur-sm opacity-70"
          />
          <div className="relative glass-card rounded-3xl p-6 sm:p-9 overflow-hidden">
            <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-violet-500/15 blur-3xl pointer-events-none" />

            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider px-3 py-1 rounded-full border border-teal-400/30 bg-teal-400/10 text-teal-300">
                <FileText size={13} />
                Conference Paper
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-3 py-1 rounded-full border border-amber-400/35 bg-amber-400/10 text-amber-200">
                <Clock size={12} />
                {RESEARCH_PAPER.status}
              </span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-snug max-w-4xl">
              &ldquo;{RESEARCH_PAPER.title}&rdquo;
            </h3>

            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300 font-mono">
              <span className="inline-flex items-center gap-1.5 text-violet-300">
                <MapPin size={14} />
                {RESEARCH_PAPER.venue}
              </span>
              <span className="text-slate-400">
                Status: Accepted for presentation — not yet published
              </span>
            </div>

            <p className="mt-5 text-sm sm:text-base text-slate-300 leading-relaxed max-w-4xl">
              {RESEARCH_PAPER.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {RESEARCH_PAPER.tags.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-slate-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.article>

        {/* Certifications & Training Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {CERTIFICATIONS.map((cert, idx) => {
            const st = STATUS_STYLE[cert.statusTone] || STATUS_STYLE.teal;
            const StatusIcon = st.icon;
            return (
              <motion.article
                key={cert.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="glass-card glass-card-hover rounded-3xl p-6 flex flex-col"
              >
                <div className="flex items-start justify-between gap-3 mb-4">
                  <span className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-sky-300">
                    <Award size={20} />
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border ${st.pill}`}
                  >
                    <StatusIcon size={11} />
                    {cert.status}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-white leading-snug">
                  {cert.title}
                </h3>
                <p className="font-mono text-xs text-teal-300 mt-1.5">
                  {cert.issuer}
                </p>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed flex-1">
                  {cert.detail}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
