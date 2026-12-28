import React, { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function CursorGlow() {
  const prefersReduced = useReducedMotion();
  const [pos, setPos] = useState({ x: -300, y: -300 });
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersReduced) return;
    const finePointer = window.matchMedia("(pointer: fine)");
    if (!finePointer.matches) return;
    setEnabled(true);

    let frame = null;
    let targetX = -300;
    let targetY = -300;

    const onMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setVisible(true);
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        setPos({ x: targetX, y: targetY });
        frame = null;
      });
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [prefersReduced]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div
        className="absolute h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          left: pos.x,
          top: pos.y,
          background:
            "radial-gradient(circle, rgba(20, 241, 217, 0.085) 0%, rgba(139, 92, 246, 0.05) 38%, transparent 70%)",
          filter: "blur(8px)",
          willChange: "left, top",
        }}
      />
    </div>
  );
}
