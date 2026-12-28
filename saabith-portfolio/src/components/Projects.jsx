import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Check,
  BookOpenCheck,
  Activity,
  TrendingUp,
  GraduationCap,
  Workflow,
  Award,
} from "lucide-react";
import { PROJECT_CATEGORIES, PROJECTS } from "../data/portfolioData";
import SectionHeader from "./SectionHeader";
import TiltCard from "./TiltCard";

function ProjectVisual({ type }) {
  switch (type) {
    case "rag":
      return (
        <div className="relative h-full w-full bg-gradient-to-br from-[#071826] via-[#0c1433] to-[#1a103a] p-5 flex flex-col justify-between overflow-hidden">
          <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-teal-400/20 blur-2xl" />
          <div className="absolute -left-8 -bottom-10 h-32 w-32 rounded-full bg-violet-500/25 blur-2xl" />
          <div className="relative flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-1 rounded-md bg-black/40 border border-teal-400/30 text-teal-300">
              <BookOpenCheck size={12} />
              STRICT_RAG_PIPELINE
            </span>
            <span className="font-mono text-[10px] text-slate-400">cite=true</span>
          </div>
          <div className="relative grid grid-cols-3 gap-2 my-3">
            {[
              { label: "Syllabus PDF", val: "Chunk + Embed" },
              { label: "FAISS / Chroma", val: "Threshold Gate" },
              { label: "LLaMA-3 / Gemini", val: "Cite or Refuse" },
            ].map((node, i) => (
              <div
                key={node.label}
                className={`rounded-lg p-2 border bg-slate-950/65 backdrop-blur-sm ${
                  i === 1 ? "border-violet-400/40" : "border-teal-400/25"
                }`}
              >
                <div className="font-mono text-[9px] text-teal-300 truncate">{node.label}</div>
                <div className="text-[10px] text-slate-300 mt-1 leading-tight">{node.val}</div>
              </div>
            ))}
          </div>
          <div className="relative font-mono text-[10px] text-slate-300 bg-black/45 border border-white/10 rounded-lg px-3 py-1.5 flex items-center justify-between">
            <span className="text-teal-300">grounding: strict</span>
            <span className="text-violet-300">hallucination: guarded</span>
          </div>
        </div>
      );

    case "emotion":
      return (
        <div className="relative h-full w-full bg-gradient-to-br from-[#061a24] via-[#0c1630] to-[#191030] p-5 flex flex-col justify-between overflow-hidden">
          <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-sky-400/20 blur-2xl" />
          <div className="relative flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-1 rounded-md bg-black/40 border border-sky-400/30 text-sky-300">
              <Activity size={12} />
              POST /emotionDetector
            </span>
            <span className="font-mono text-[10px] text-teal-300">200 OK</span>
          </div>
          <div className="relative space-y-2 my-2">
            {[
              { label: "joy", width: "78%", color: "bg-teal-400" },
              { label: "optimism", width: "54%", color: "bg-sky-400" },
              { label: "sadness", width: "16%", color: "bg-violet-400" },
            ].map((bar) => (
              <div key={bar.label} className="flex items-center gap-2 font-mono text-[10px]">
                <span className="w-16 text-slate-300">{bar.label}</span>
                <div className="flex-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div className={`h-full rounded-full ${bar.color}`} style={{ width: bar.width }} />
                </div>
              </div>
            ))}
          </div>
          <div className="relative font-mono text-[10px] text-slate-400 flex items-center justify-between">
            <span>Flask REST API</span>
            <span className="text-teal-300">unittest: passed</span>
          </div>
        </div>
      );

    case "finance":
      return (
        <div className="relative h-full w-full bg-gradient-to-br from-[#071c22] via-[#0b132b] to-[#1e1138] p-5 flex flex-col justify-between overflow-hidden">
          <div className="absolute -left-6 top-6 h-32 w-32 rounded-full bg-teal-400/15 blur-2xl" />
          <div className="relative flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-1 rounded-md bg-black/40 border border-teal-400/30 text-teal-300">
              <TrendingUp size={12} />
              VECTOR_INSIGHTS
            </span>
            <span className="font-mono text-[10px] text-violet-300">semantic query</span>
          </div>
          <div className="relative flex items-end gap-2 h-16 px-1">
            {[36, 58, 42, 76, 62, 88, 52, 72].map((h, i) => (
              <div
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-t-md ${
                  i % 2 === 0
                    ? "bg-gradient-to-t from-teal-500/40 to-teal-300/90"
                    : "bg-gradient-to-t from-violet-600/40 to-violet-300/90"
                }`}
              />
            ))}
          </div>
          <div className="relative font-mono text-[10px] text-slate-300 flex items-center justify-between bg-black/40 border border-white/10 rounded-lg px-3 py-1.5">
            <span>search(&quot;cloud bills&quot;)</span>
            <span className="text-teal-300">top_k matches</span>
          </div>
        </div>
      );

    case "student":
      return (
        <div className="relative h-full w-full bg-gradient-to-br from-[#09182c] via-[#101334] to-[#1e1036] p-5 flex flex-col justify-between overflow-hidden">
          <div className="absolute right-0 bottom-0 h-32 w-32 rounded-full bg-violet-500/20 blur-2xl" />
          <div className="relative flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-1 rounded-md bg-black/40 border border-violet-400/30 text-violet-300">
              <GraduationCap size={12} />
              EDU_PORTAL + PDF_QA
            </span>
            <span className="font-mono text-[10px] text-sky-300">Gemini API</span>
          </div>
          <div className="relative space-y-2 my-2">
            <div className="rounded-lg bg-white/[0.06] border border-white/10 px-3 py-1.5 text-[10px] text-slate-200">
              Q: Summarize module 3 lecture notes PDF
            </div>
            <div className="rounded-lg bg-teal-400/10 border border-teal-400/25 px-3 py-1.5 text-[10px] text-teal-200">
              A: Key concepts extracted with schedule view...
            </div>
          </div>
          <div className="relative font-mono text-[10px] text-slate-400 flex items-center justify-between">
            <span>Flask · Streamlit</span>
            <span className="text-sky-300">AI Document Q&amp;A</span>
          </div>
        </div>
      );

    case "devops":
    default:
      return (
        <div className="relative h-full w-full bg-gradient-to-br from-[#071525] via-[#0e1535] to-[#1b0f35] p-5 flex flex-col justify-between overflow-hidden">
          <div className="absolute -right-6 -bottom-6 h-36 w-36 rounded-full bg-teal-400/15 blur-2xl" />
          <div className="relative flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] px-2.5 py-1 rounded-md bg-black/40 border border-sky-400/30 text-sky-300">
              <Workflow size={12} />
              CICD_INFRA_STACK
            </span>
            <span className="font-mono text-[10px] text-teal-300">healthy</span>
          </div>
          <div className="relative flex items-center justify-between gap-1.5 my-2">
            {["Terraform", "Docker", "CI/CD", "Grafana"].map((stage, i) => (
              <React.Fragment key={stage}>
                <div className="flex-1 rounded-lg bg-slate-950/70 border border-white/10 px-2 py-2.5 text-center">
                  <div className="h-1.5 w-1.5 rounded-full bg-teal-400 mx-auto mb-1.5" />
                  <span className="font-mono text-[9px] text-slate-200 block truncate">
                    {stage}
                  </span>
                </div>
                {i < 3 && (
                  <span className="text-slate-500 font-mono text-[10px]" aria-hidden="true">
                    →
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>
          <div className="relative font-mono text-[10px] text-slate-300 flex items-center justify-between bg-black/40 border border-white/10 rounded-lg px-3 py-1.5">
            <span>aws · k8s · prometheus</span>
            <span className="text-violet-300">automated</span>
          </div>
        </div>
      );
  }
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 sm:py-32 relative">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <SectionHeader
          eyebrow="04 // Selected Work"
          title="Featured"
          highlight="Projects"
          subtitle="Practical GenAI/RAG systems, Python/Flask APIs, and Cloud/DevOps labs built to solve concrete engineering problems."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
        >
          {PROJECT_CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  active
                    ? "text-slate-950"
                    : "text-slate-300 glass-card hover:text-white hover:border-teal-400/30"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="project-filter-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-teal-300 via-sky-300 to-violet-400"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Project Grid */}
        <motion.div
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={project.featured && activeCategory === "all" ? "md:col-span-2 lg:col-span-2" : ""}
              >
                <TiltCard className="glass-card glass-card-hover rounded-3xl flex flex-col">
                  {/* Bespoke header artwork */}
                  <div
                    className={`relative border-b border-white/[0.08] overflow-hidden ${
                      project.featured && activeCategory === "all"
                        ? "h-52 sm:h-56"
                        : "h-44 sm:h-48"
                    }`}
                  >
                    <ProjectVisual type={project.visual} />
                  </div>

                  {/* Card body */}
                  <div className="relative z-20 p-6 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono text-[10px] tracking-wide px-2.5 py-1 rounded-full border ${
                          project.featured
                            ? "border-amber-400/35 bg-amber-400/10 text-amber-200"
                            : "border-white/12 bg-white/[0.04] text-slate-300"
                        }`}
                      >
                        {project.featured && <Award size={11} />}
                        {project.badge}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs text-teal-300 mt-1">
                      {project.subtitle}
                    </p>

                    <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                      {project.description}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {project.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-xs text-slate-300"
                        >
                          <Check size={13} className="text-teal-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Tech tags */}
                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {project.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08] text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="mt-6 pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium text-teal-300 hover:text-teal-200 transition-colors"
                      >
                        <Github size={16} />
                        <span>
                          {project.github === "https://github.com/Saabithq"
                            ? "View on GitHub Profile"
                            : "View Repository"}
                        </span>
                        <ArrowUpRight size={15} />
                      </a>
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-mono text-violet-300 hover:text-violet-200 transition-colors"
                        >
                          Live Demo
                          <ArrowUpRight size={14} />
                        </a>
                      )}
                    </div>
                  </div>
                </TiltCard>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
