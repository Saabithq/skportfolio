import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { PROFILE } from "../data/portfolioData";
import MagneticButton from "./MagneticButton";

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "contact", label: "Contact" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      if (window.scrollY < 80) {
        setActiveSection("home");
        return;
      }
      const scrollPos = window.scrollY + 140;
      const allIds = ["home", ...NAV_ITEMS.map((i) => i.id)];
      let current = "home";
      for (const id of allIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Scroll progress bar */}
      <motion.div
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-gradient-to-r from-teal-400 via-sky-400 to-violet-500"
        style={{ scaleX }}
      />

      <div
        className={`transition-all duration-300 ${
          scrolled || menuOpen
            ? "bg-[#030712]/80 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_12px_40px_-20px_rgba(0,0,0,0.9)]"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className="max-w-7xl mx-auto px-5 sm:px-8 h-16 sm:h-[72px] flex items-center justify-between"
        >
          {/* Brand monogram */}
          <a
            href="#home"
            className="group flex items-center gap-3 focus-visible:outline-none"
            aria-label="Saabith K — Home"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400/20 via-sky-400/15 to-violet-500/25 border border-white/15 group-hover:border-teal-400/50 transition-colors">
              <span className="font-display font-bold text-sm text-gradient-static">
                {PROFILE.monogram}
              </span>
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-display font-semibold text-sm text-slate-100 tracking-tight">
                {PROFILE.name}
              </span>
              <span className="font-mono text-[10px] text-slate-400 mt-1">
                sys.eng // kochi
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1 rounded-full border border-white/[0.07] bg-slate-950/50 backdrop-blur-md px-2 py-1.5">
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={active ? "true" : undefined}
                  className={`relative px-3.5 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    active ? "text-teal-300" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-white/[0.08] border border-teal-400/25"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              );
            })}
          </div>

          {/* Right CTA + Mobile trigger */}
          <div className="flex items-center gap-3">
            <MagneticButton
              as="a"
              href={PROFILE.cvPath}
              download="Saabith_K_CV.pdf"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-slate-950 bg-gradient-to-r from-teal-300 via-teal-400 to-sky-400 hover:brightness-110 shadow-[0_0_24px_-6px_rgba(20,241,217,0.55)] transition-all"
              aria-label="Download Saabith K CV as PDF"
            >
              <Download size={15} />
              <span>Download CV</span>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-menu"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-xl border border-white/10 bg-white/[0.04] text-slate-200 hover:text-teal-300 hover:border-teal-400/35 transition-colors"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="md:hidden overflow-hidden border-t border-white/[0.08] bg-[#040916]/95 backdrop-blur-xl"
            >
              <div className="px-5 py-5 space-y-1.5">
                {NAV_ITEMS.map((item) => {
                  const active = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? "true" : undefined}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                        active
                          ? "bg-teal-400/10 text-teal-300 border border-teal-400/25"
                          : "text-slate-300 hover:bg-white/[0.04] hover:text-white border border-transparent"
                      }`}
                    >
                      <span>{item.label}</span>
                      <span className="font-mono text-[10px] text-slate-500">
                        /{item.id}
                      </span>
                    </a>
                  );
                })}
                <a
                  href={PROFILE.cvPath}
                  download="Saabith_K_CV.pdf"
                  onClick={() => setMenuOpen(false)}
                  className="mt-3 flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl text-sm font-semibold text-slate-950 bg-gradient-to-r from-teal-300 via-teal-400 to-sky-400"
                >
                  <Download size={16} />
                  <span>Download CV</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
