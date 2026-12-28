import React from "react";
import { motion } from "framer-motion";
import { Cloud, Code2, Server, Sparkles } from "lucide-react";
import { SKILL_GROUPS } from "../data/portfolioData";
import SectionHeader from "./SectionHeader";

const ICON_MAP = {
  server: Server,
  cloud: Cloud,
  code: Code2,
  sparkles: Sparkles,
};

const TONE_STYLES = {
  teal: {
    iconWrap: "bg-teal-400/10 border-teal-400/25 text-teal-300",
    badge: "border-teal-400/30 bg-teal-400/10 text-teal-300",
    bar: "from-teal-300 to-sky-400",
    pillHover: "hover:border-teal-400/35 hover:text-teal-200",
  },
  violet: {
    iconWrap: "bg-violet-500/15 border-violet-400/25 text-violet-300",
    badge: "border-violet-400/30 bg-violet-500/10 text-violet-300",
    bar: "from-violet-400 to-fuchsia-400",
    pillHover: "hover:border-violet-400/35 hover:text-violet-200",
  },
  sky: {
    iconWrap: "bg-sky-400/10 border-sky-400/25 text-sky-300",
    badge: "border-sky-400/30 bg-sky-400/10 text-sky-300",
    bar: "from-sky-400 to-teal-300",
    pillHover: "hover:border-sky-400/35 hover:text-sky-200",
  },
  fuchsia: {
    iconWrap: "bg-fuchsia-500/10 border-fuchsia-400/25 text-fuchsia-300",
    badge: "border-fuchsia-400/30 bg-fuchsia-500/10 text-fuchsia-300",
    bar: "from-fuchsia-400 to-violet-400",
    pillHover: "hover:border-fuchsia-400/35 hover:text-fuchsia-200",
  },
};

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="02 // Technical Stack"
          title="Skills by"
          highlight="Real-World Context"
          subtitle="Clear separation between daily production strengths and tools practiced through internships, labs, and GenAI builds."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = ICON_MAP[group.iconKey] || Server;
            const styles = TONE_STYLES[group.badgeTone] || TONE_STYLES.teal;

            return (
              <motion.article
                key={group.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="glass-card glass-card-hover rounded-3xl p-6 sm:p-7 flex flex-col"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3.5">
                    <div className={`p-3 rounded-2xl border ${styles.iconWrap}`}>
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-white">
                        {group.title}
                      </h3>
                      <span
                        className={`inline-block mt-1 font-mono text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${styles.badge}`}
                      >
                        {group.badge}
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-slate-400 leading-relaxed mb-6">
                  {group.description}
                </p>

                {/* Proficiency bars */}
                <div className="space-y-4">
                  {group.items.map((item, barIdx) => (
                    <div key={item.name}>
                      <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5 gap-2">
                        <span className="text-slate-200 font-medium">{item.name}</span>
                        <span className="font-mono text-xs text-slate-400 tabular-nums shrink-0">
                          {item.level}%
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.level}%` }}
                          viewport={{ once: true, amount: "some" }}
                          transition={{
                            duration: 0.85,
                            delay: 0.1 + barIdx * 0.06,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`h-full rounded-full bg-gradient-to-r ${styles.bar}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Extra tool pills */}
                <div className="mt-6 pt-5 border-t border-white/[0.07] flex flex-wrap gap-2">
                  {group.pills.map((pill) => (
                    <span
                      key={pill}
                      className={`font-mono text-[11px] px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-slate-300 transition-colors ${styles.pillHover}`}
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
