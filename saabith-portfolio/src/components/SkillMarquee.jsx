import React from "react";
import { MARQUEE_ITEMS } from "../data/portfolioData";

export default function SkillMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Technologies and tools ticker"
      className="relative py-6 border-y border-white/[0.06] bg-slate-950/40 backdrop-blur-sm overflow-hidden marquee-track marquee-mask"
    >
      <div className="flex w-max animate-marquee gap-4 items-center">
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-3 px-4 py-1.5 rounded-full border border-white/[0.07] bg-white/[0.025] whitespace-nowrap"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                idx % 2 === 0 ? "bg-teal-400" : "bg-violet-400"
              }`}
              aria-hidden="true"
            />
            <span className="font-mono text-xs tracking-wide text-slate-300">
              {item}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
