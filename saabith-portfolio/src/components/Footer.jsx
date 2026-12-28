import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const QUICK_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#research", label: "Research" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#02050d]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400/20 to-violet-500/25 border border-white/15">
              <span className="font-display font-bold text-sm text-gradient-static">
                {PROFILE.monogram}
              </span>
            </span>
            <div>
              <p className="font-display font-semibold text-sm text-white">
                {PROFILE.name}
              </p>
              <p className="font-mono text-[11px] text-slate-400">
                System Engineer · Aspiring DevOps &amp; AI Engineer
              </p>
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {QUICK_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs sm:text-sm text-slate-400 hover:text-teal-300 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex items-center gap-2.5">
            {[
              { href: PROFILE.linkedin, label: "LinkedIn", icon: <Linkedin size={16} />, ext: true },
              { href: PROFILE.github, label: "GitHub", icon: <Github size={16} />, ext: true },
              { href: `mailto:${PROFILE.email}`, label: "Email", icon: <Mail size={16} />, ext: false },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.ext ? "_blank" : undefined}
                rel={s.ext ? "noreferrer" : undefined}
                aria-label={s.label}
                className="p-2.5 rounded-xl border border-white/10 bg-white/[0.03] text-slate-400 hover:text-teal-300 hover:border-teal-400/35 transition-colors"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Saabith K. All rights reserved.</p>
          <p className="font-mono text-slate-400">Built with ❤️ in Kochi</p>
        </div>
      </div>
    </footer>
  );
}
