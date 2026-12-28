import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Briefcase, Calendar, MapPin, CheckCircle2 } from "lucide-react";
import { EXPERIENCES } from "../data/portfolioData";
import SectionHeader from "./SectionHeader";

const DOT_TONES = {
  teal: "bg-teal-400 shadow-[0_0_16px_rgba(20,241,217,0.75)]",
  sky: "bg-sky-400 shadow-[0_0_16px_rgba(56,189,248,0.75)]",
  violet: "bg-violet-400 shadow-[0_0_16px_rgba(167,139,250,0.75)]",
};

const BADGE_TONES = {
  teal: "border-teal-400/30 bg-teal-400/10 text-teal-300",
  sky: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  violet: "border-violet-400/30 bg-violet-500/10 text-violet-300",
};

export default function Experience() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 60%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="py-24 sm:py-32 relative">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="03 // Experience"
          title="Career"
          highlight="Timeline"
          subtitle="Hands-on roles spanning enterprise IT support, Linux lab leadership, and DevOps internship training."
        />

        <div ref={containerRef} className="relative pl-7 sm:pl-11">
          {/* Static background rail */}
          <div
            aria-hidden="true"
            className="absolute left-[9px] sm:left-[13px] top-3 bottom-3 w-[2px] bg-white/[0.08] rounded-full"
          />
          {/* Animated gradient fill rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY }}
            className="absolute left-[9px] sm:left-[13px] top-3 bottom-3 w-[2px] origin-top rounded-full bg-gradient-to-b from-teal-400 via-sky-400 to-violet-500"
          />

          <div className="space-y-8 sm:space-y-10">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={`${exp.company}-${exp.role}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                {/* Glowing node */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[25px] sm:-left-[37px] top-7 h-3.5 w-3.5 rounded-full ring-4 ring-[#030712] ${
                    DOT_TONES[exp.tone] || DOT_TONES.teal
                  }`}
                />

                <div className="glass-card glass-card-hover rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border mb-3 ${
                          BADGE_TONES[exp.tone] || BADGE_TONES.teal
                        }`}
                      >
                        <Briefcase size={11} />
                        {exp.type}
                      </span>
                      <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                        {exp.role}
                      </h3>
                      <p className="text-base font-medium text-teal-300 mt-0.5">
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1.5 text-xs font-mono text-slate-400 shrink-0">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={13} className="text-violet-400" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin size={13} className="text-teal-400" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed mb-5">
                    {exp.summary}
                  </p>

                  <ul className="space-y-2.5">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li
                        key={bIdx}
                        className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                      >
                        <CheckCircle2
                          size={15}
                          className="text-teal-400 shrink-0 mt-0.5"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-4 border-t border-white/[0.07] flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
