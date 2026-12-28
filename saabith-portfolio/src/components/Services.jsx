import React from "react";
import { motion } from "framer-motion";
import { Cloud, Cpu, ShieldCheck, Terminal } from "lucide-react";
import { SERVICES } from "../data/portfolioData";
import SectionHeader from "./SectionHeader";

const ICON_MAP = {
  shield: ShieldCheck,
  terminal: Terminal,
  cloud: Cloud,
  cpu: Cpu,
};

const ACCENT_MAP = {
  teal: {
    icon: "text-teal-300 bg-teal-400/10 border-teal-400/25",
    tag: "text-teal-300 border-teal-400/25 bg-teal-400/[0.07]",
  },
  sky: {
    icon: "text-sky-300 bg-sky-400/10 border-sky-400/25",
    tag: "text-sky-300 border-sky-400/25 bg-sky-400/[0.07]",
  },
  violet: {
    icon: "text-violet-300 bg-violet-500/15 border-violet-400/25",
    tag: "text-violet-300 border-violet-400/25 bg-violet-500/[0.08]",
  },
  fuchsia: {
    icon: "text-fuchsia-300 bg-fuchsia-500/10 border-fuchsia-400/25",
    tag: "text-fuchsia-300 border-fuchsia-400/25 bg-fuchsia-500/[0.08]",
  },
};

export default function Services() {
  return (
    <section id="services" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="06 // Capabilities"
          title="What I"
          highlight="Can Do"
          subtitle="Where I can contribute immediately in production — and where I bring strong momentum on entry-level Cloud, DevOps, and AI work."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.iconKey] || ShieldCheck;
            const accent = ACCENT_MAP[service.accent] || ACCENT_MAP.teal;

            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group glass-card glass-card-hover rounded-3xl p-6 flex flex-col"
              >
                <div className="flex items-center justify-between gap-2 mb-5">
                  <div className={`p-3 rounded-2xl border transition-transform duration-300 group-hover:-translate-y-0.5 ${accent.icon}`}>
                    <Icon size={22} />
                  </div>
                  <span className={`font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border ${accent.tag}`}>
                    {service.tag}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-white leading-snug">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm text-slate-400 leading-relaxed flex-1">
                  {service.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
