import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

const TERMINAL_SNIPPETS = [
  "systemctl status sssd",
  "terraform apply -auto",
  "docker compose up -d",
  "kubectl get pods -A",
  "rag.retrieve(k=5, cite=True)",
  "python3 app.py --port 5000",
  "ansible-playbook site.yml",
  "git push origin main",
  "journalctl -u nginx -f",
  "faiss.IndexFlatIP(dim)",
];

export default function HeroCanvas() {
  const canvasRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId;
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let particles = [];
    let snippets = [];

    const setup = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 640 ? 24 : 46;
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.6 + 0.8,
        color: Math.random() > 0.42 ? "20, 241, 217" : "139, 92, 246",
        alpha: Math.random() * 0.45 + 0.2,
      }));

      const snippetCount = width < 640 ? 4 : 8;
      snippets = Array.from({ length: snippetCount }, (_, i) => ({
        text: TERMINAL_SNIPPETS[i % TERMINAL_SNIPPETS.length],
        x: Math.random() * Math.max(width - 200, 80),
        y: Math.random() * height,
        vy: -(Math.random() * 0.14 + 0.06),
        alpha: Math.random() * 0.11 + 0.045,
      }));
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = "11px 'JetBrains Mono', monospace";
      snippets.forEach((s) => {
        ctx.fillStyle = `rgba(148, 163, 184, ${s.alpha * 0.9})`;
        ctx.fillText(`$ ${s.text}`, s.x, s.y);
      });
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();
      });
    };

    setup();
    if (prefersReduced) {
      drawStatic();
      const onStaticResize = () => {
        setup();
        drawStatic();
      };
      window.addEventListener("resize", onStaticResize);
      return () => window.removeEventListener("resize", onStaticResize);
    }

    const linkDist = width < 640 ? 95 : 135;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle floating terminal-code snippets
      ctx.font = "11px 'JetBrains Mono', monospace";
      for (let i = 0; i < snippets.length; i++) {
        const s = snippets[i];
        s.y += s.vy;
        if (s.y < -20) {
          s.y = height + 20;
          s.x = Math.random() * Math.max(width - 200, 40);
        }
        ctx.fillStyle = `rgba(148, 163, 184, ${s.alpha})`;
        ctx.fillText(`$ ${s.text}`, s.x, s.y);
      }

      // Connected constellation particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < linkDist) {
            const lineAlpha = (1 - dist / linkDist) * 0.14;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${lineAlpha})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      animId = window.requestAnimationFrame(render);
    };

    render();

    const onResize = () => setup();
    window.addEventListener("resize", onResize);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, [prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-90"
    />
  );
}
