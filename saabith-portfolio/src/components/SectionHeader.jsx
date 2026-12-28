import React from "react";
import { motion } from "framer-motion";

export default function SectionHeader({ eyebrow, title, highlight, subtitle, center = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={center ? "text-center max-w-2xl mx-auto mb-14" : "max-w-2xl mb-12"}
    >
      <div
        className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-teal-400/25 bg-teal-400/[0.06] mb-5 ${
          center ? "mx-auto" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-teal-400 animate-pulse" />
        <span className="font-mono text-xs tracking-wider uppercase text-teal-300">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-50 leading-tight">
        {title}{" "}
        {highlight && <span className="text-gradient-static">{highlight}</span>}
      </h2>
      {subtitle && (
        <p className="mt-4 text-slate-400 text-base sm:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
