import React, { useEffect, useState } from "react";
import { MotionConfig, AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import CursorGlow from "./components/CursorGlow";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import SkillMarquee from "./components/SkillMarquee";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import ResearchCerts from "./components/ResearchCerts";
import Services from "./components/Services";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 520);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#030712] text-slate-200 overflow-x-clip">
        {/* Skip link for keyboard accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-teal-300 focus:text-slate-950 focus:font-semibold"
        >
          Skip to main content
        </a>

        {/* Global atmospheric background layers */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        >
          {/* Architectural grid */}
          <div className="absolute inset-0 bg-grid-pattern opacity-60" />
          {/* Film/noise texture */}
          <div className="absolute inset-0 bg-noise opacity-[0.035]" />
          {/* Soft drifting ambient orbs */}
          <div className="absolute -top-40 -left-32 h-[540px] w-[540px] rounded-full bg-teal-500/[0.11] blur-[120px] animate-orb-float" />
          <div className="absolute top-[38%] -right-40 h-[560px] w-[560px] rounded-full bg-violet-600/[0.12] blur-[130px] animate-orb-float-reverse" />
          <div className="absolute -bottom-44 left-[28%] h-[480px] w-[480px] rounded-full bg-sky-500/[0.09] blur-[120px] animate-orb-float" />
        </div>

        {/* Desktop-only subtle cursor glow */}
        <CursorGlow />

        <Navbar />

        <main id="main-content" className="relative z-10">
          <Hero />
          <SkillMarquee />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <ResearchCerts />
          <Services />
          <Contact />
        </main>

        <Footer />

        {/* Back to top button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="fixed bottom-6 right-6 z-40 p-3 rounded-2xl glass-card border border-teal-400/30 text-teal-300 hover:bg-teal-400/15 hover:border-teal-300 shadow-[0_8px_30px_-10px_rgba(20,241,217,0.45)] transition-colors"
            >
              <ArrowUp size={20} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
