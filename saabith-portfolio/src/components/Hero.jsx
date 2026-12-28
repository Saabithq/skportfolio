import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  ChevronDown,
} from "lucide-react";
import { HERO_STATS, PROFILE, ROTATING_ROLES } from "../data/portfolioData";
import HeroCanvas from "./HeroCanvas";
import MagneticButton from "./MagneticButton";

function AnimatedCounter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: "some" });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(prefersReduced ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const duration = value > 100 ? 1250 : 900;
    const startTime = performance.now();
    let rafId;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, value, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

function RoleTyper() {
  const prefersReduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState(ROTATING_ROLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced) {
      setText(ROTATING_ROLES[0]);
      return undefined;
    }

    const current = ROTATING_ROLES[roleIndex];
    let delay = isDeleting ? 34 : 68;

    if (!isDeleting && text === current) {
      delay = 1900;
    } else if (isDeleting && text === "") {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && text === current) {
        setIsDeleting(true);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROTATING_ROLES.length);
      } else {
        setText(
          isDeleting
            ? current.slice(0, text.length - 1)
            : current.slice(0, text.length + 1)
        );
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [text, isDeleting, roleIndex, prefersReduced]);

  return (
    <div
      className="inline-flex items-center gap-2 font-mono text-base sm:text-xl text-teal-300 min-h-[1.9em]"
      aria-live="polite"
      aria-atomic="true"
    >
      <span className="text-violet-400 select-none">&gt;_</span>
      <span>{text}</span>
      <span
        aria-hidden="true"
        className="inline-block w-[2px] h-5 sm:h-6 bg-teal-300 animate-pulse"
      />
    </div>
  );
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-center pt-28 pb-16 sm:pt-32 sm:pb-20 overflow-hidden"
    >
      {/* Interactive canvas particle + terminal background */}
      <HeroCanvas />

      {/* Hero radial accent bloom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(92vw,760px)] h-[420px] rounded-full bg-gradient-to-tr from-teal-500/15 via-sky-500/10 to-violet-600/20 blur-[110px]"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 w-full text-center">
        {/* Availability & location pill */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-4 py-2 rounded-full border border-teal-400/25 bg-slate-950/60 backdrop-blur-md mb-8"
        >
          <span className="inline-flex items-center gap-2 text-xs font-mono text-teal-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-400" />
            </span>
            {PROFILE.availability}
          </span>
          <span className="hidden sm:inline text-slate-600">|</span>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-300">
            <MapPin size={12} className="text-violet-400" />
            Kochi, Kerala · Open worldwide
          </span>
        </motion.div>

        {/* Main display headline */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.26em] text-slate-400 mb-3">
            Hello, I&apos;m
          </p>
          <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight leading-[1.03]">
            <span className="text-gradient-animated">{PROFILE.name}</span>
          </h1>
        </motion.div>

        {/* Typing role subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.18 }}
          className="mt-5 sm:mt-6"
        >
          <RoleTyper />
        </motion.div>

        {/* One-line value proposition */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.28 }}
          className="mt-6 max-w-2xl mx-auto text-base sm:text-xl text-slate-300 leading-relaxed"
        >
          {PROFILE.valueProp}
        </motion.p>

        {/* Primary CTA group */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.38 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4"
        >
          <MagneticButton
            as="a"
            href="#projects"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm sm:text-base text-slate-950 bg-gradient-to-r from-teal-300 via-sky-300 to-violet-400 hover:brightness-110 shadow-[0_0_32px_-8px_rgba(20,241,217,0.6)] transition-all"
          >
            <span>View Projects</span>
            <ArrowUpRight size={18} />
          </MagneticButton>

          <MagneticButton
            as="a"
            href={PROFILE.cvPath}
            download="Saabith_K_CV.pdf"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-medium text-sm sm:text-base text-slate-100 glass-card hover:border-teal-400/45 hover:bg-white/[0.06] transition-all"
          >
            <Download size={17} className="text-teal-300" />
            <span>Download CV</span>
          </MagneticButton>

          <MagneticButton
            as="a"
            href="#contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl font-medium text-sm sm:text-base text-slate-300 border border-white/15 hover:border-violet-400/50 hover:text-white hover:bg-violet-500/10 transition-all"
          >
            <Mail size={17} className="text-violet-300" />
            <span>Contact Me</span>
          </MagneticButton>
        </motion.div>

        {/* Social icons */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.48 }}
          className="mt-9 flex items-center justify-center gap-3"
        >
          {[
            {
              href: PROFILE.linkedin,
              label: "LinkedIn profile",
              icon: <Linkedin size={19} />,
              external: true,
            },
            {
              href: PROFILE.github,
              label: "GitHub profile",
              icon: <Github size={19} />,
              external: true,
            },
            {
              href: `mailto:${PROFILE.email}`,
              label: "Send email to Saabith K",
              icon: <Mail size={19} />,
              external: false,
            },
          ].map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target={social.external ? "_blank" : undefined}
              rel={social.external ? "noreferrer" : undefined}
              aria-label={social.label}
              whileHover={{ y: -3, scale: 1.06 }}
              whileTap={{ scale: 0.96 }}
              className="p-3 rounded-xl glass-card text-slate-300 hover:text-teal-300 hover:border-teal-400/40 transition-colors"
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>

        {/* Animated stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.58 }}
          className="mt-14 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 max-w-5xl mx-auto"
        >
          {HERO_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className="glass-card glass-card-hover rounded-2xl p-5 text-center"
            >
              <div
                className={`font-display text-3xl sm:text-4xl font-bold tracking-tight ${
                  idx % 2 === 0 ? "text-teal-300" : "text-violet-300"
                }`}
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-400 font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Scroll cue */}
        <motion.a
          href="#about"
          aria-label="Scroll to About section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.6 }}
          className="mt-10 inline-flex flex-col items-center gap-1.5 text-slate-500 hover:text-teal-300 transition-colors"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
            scroll
          </span>
          <ChevronDown size={16} className="animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}
