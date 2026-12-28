import React from "react";
import { motion } from "framer-motion";
import { GraduationCap, MapPin, Clock, RefreshCw, ShieldCheck } from "lucide-react";
import { EDUCATION, PROFILE, WHOAMI_LINES } from "../data/portfolioData";
import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="01 // About Me"
          title="Grounded in"
          highlight="Systems. Building for Cloud & AI."
          subtitle="An honest snapshot of where my production strength sits today — and the DevOps and GenAI engineering I'm actively building toward."
        />

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left column: First-person story + Education */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-5 text-slate-300 leading-relaxed text-[15px] sm:text-base">
              <p>
                I&apos;m <strong className="text-white font-semibold">Saabith K</strong>, a System Engineer at{" "}
                <strong className="text-teal-300 font-medium">Sutherland Global, Kochi</strong> (since September 2025),
                supporting Windows and Linux enterprise systems for{" "}
                <strong className="text-white font-medium">5,000+ users</strong>. My day-to-day focus is keeping
                endpoints, identity, virtualization, and networks healthy — resolving 50+ incidents a week with calm,
                methodical troubleshooting.
              </p>
              <p>
                Before Sutherland, I spent over two and a half years as a{" "}
                <strong className="text-sky-300 font-medium">Computer Science Lab Instructor</strong> at MEA
                Engineering College (Feb 2023 – Sep 2025), managing campus Linux labs and teaching approximately{" "}
                <strong className="text-white font-medium">900 B.Tech students</strong>. Alongside that, I completed a
                part-time remote <strong className="text-violet-300 font-medium">DevOps Internship at Techmindz</strong>{" "}
                (Jan–Jun 2024) to get hands-on with AWS, Terraform, Docker, CI/CD, and monitoring.
              </p>

              {/* Honest positioning callout */}
              <div className="rounded-2xl border border-teal-400/25 bg-teal-400/[0.05] p-4 sm:p-5 flex items-start gap-3.5">
                <ShieldCheck size={20} className="text-teal-300 shrink-0 mt-0.5" />
                <p className="text-sm text-slate-200 leading-relaxed">
                  <strong className="text-teal-300 font-semibold">Straightforward positioning:</strong> My proven
                  production strength is <span className="text-white">enterprise systems &amp; IT support</span>. My
                  DevOps and GenAI capabilities are built through internship, structured training, and real projects —
                  <span className="text-slate-300"> no inflated titles, no fake claims.</span>
                </p>
              </div>

              {/* Quick logistics strip */}
              <div className="pt-2 grid sm:grid-cols-3 gap-3">
                <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07] px-3.5 py-2.5">
                  <MapPin size={15} className="text-teal-300 shrink-0" />
                  <span className="text-xs text-slate-300">Open to relocate worldwide</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07] px-3.5 py-2.5">
                  <Clock size={15} className="text-sky-300 shrink-0" />
                  <span className="text-xs text-slate-300">Notice period: {PROFILE.noticePeriod}</span>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl bg-white/[0.03] border border-white/[0.07] px-3.5 py-2.5">
                  <RefreshCw size={15} className="text-violet-300 shrink-0" />
                  <span className="text-xs text-slate-300">{PROFILE.shifts}</span>
                </div>
              </div>
            </div>

            {/* Education cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {EDUCATION.map((edu) => (
                <div key={edu.degree} className="glass-card glass-card-hover rounded-2xl p-5 flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <span className="p-2 rounded-lg bg-violet-500/15 border border-violet-400/20 text-violet-300">
                      <GraduationCap size={18} />
                    </span>
                    <span
                      className={`font-mono text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                        edu.status === "Completed"
                          ? "border-teal-400/30 bg-teal-400/10 text-teal-300"
                          : "border-amber-400/30 bg-amber-400/10 text-amber-300"
                      }`}
                    >
                      {edu.status}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-base text-white leading-snug">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-slate-300 mt-1">{edu.institution}</p>
                    <p className="font-mono text-xs text-slate-400 mt-1">{edu.period}</p>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed mt-auto">{edu.note}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right column: Portrait + terminal whoami card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            {/* Portrait frame */}
            <div className="relative group max-w-sm mx-auto lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-teal-400/35 via-sky-500/20 to-violet-500/40 blur-xl opacity-60 group-hover:opacity-90 transition-opacity duration-500"
              />
              <div className="relative glass-card rounded-3xl p-2 overflow-hidden">
                <div className="relative aspect-[4/3] sm:aspect-square lg:aspect-[5/4] rounded-2xl overflow-hidden bg-[#1e2548]">
                  <img
                    src={PROFILE.portrait}
                    alt="Portrait of Saabith K, System Engineer based in Kochi, Kerala"
                    loading="lazy"
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#030712]/80 via-[#030712]/20 to-transparent"
                  />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between">
                    <span className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-[#030712]/75 backdrop-blur-md border border-white/10 text-teal-300">
                      saabith@kochi:~$
                    </span>
                    <span className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-[#030712]/75 backdrop-blur-md border border-white/10 text-slate-300">
                      IST (UTC+5:30)
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Terminal-style whoami card */}
            <div
              className="glass-card rounded-2xl overflow-hidden border border-white/15"
              role="region"
              aria-label="Terminal profile summary"
            >
              <div className="flex items-center justify-between px-4 py-2.5 bg-slate-950/75 border-b border-white/[0.08]">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-teal-400/80" />
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  whoami — bash
                </span>
                <span className="font-mono text-[10px] text-teal-400/80">utf-8</span>
              </div>

              <div className="p-4 sm:p-5 font-mono text-xs leading-6 bg-[#030712]/65 overflow-x-auto">
                <div className="text-slate-400 mb-2">
                  <span className="text-teal-400">saabith@k-box</span>
                  <span className="text-slate-500">:</span>
                  <span className="text-violet-400">~</span>
                  <span className="text-slate-500">$ </span>
                  <span className="text-slate-100">whoami --verbose</span>
                </div>
                <div className="space-y-1">
                  {WHOAMI_LINES.map((line) => (
                    <div key={line.key} className="flex gap-2">
                      <span className="text-sky-400 shrink-0">{line.key}:</span>
                      <span className="text-slate-300 break-words">{line.value}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-2.5 text-slate-400 flex items-center gap-1">
                  <span className="text-teal-400">saabith@k-box</span>
                  <span className="text-slate-500">:</span>
                  <span className="text-violet-400">~</span>
                  <span className="text-slate-500">$</span>
                  <span
                    aria-hidden="true"
                    className="inline-block w-2 h-3.5 bg-teal-300/90 ml-1 animate-pulse"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
