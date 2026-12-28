import React, { useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function TiltCard({ children, className = "", maxTilt = 5.5 }) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const [state, setState] = useState({
    rotateX: 0,
    rotateY: 0,
    spotX: 50,
    spotY: 50,
    active: false,
  });

  const handleMove = (e) => {
    if (prefersReduced || !ref.current) return;
    if (window.matchMedia && !window.matchMedia("(pointer: fine)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;
    setState({
      rotateX: (0.5 - py) * maxTilt * 2,
      rotateY: (px - 0.5) * maxTilt * 2,
      spotX: px * 100,
      spotY: py * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setState((prev) => ({
      ...prev,
      rotateX: 0,
      rotateY: 0,
      active: false,
    }));
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        perspective: "1000px",
      }}
      className="h-full"
    >
      <div
        style={{
          transform: prefersReduced
            ? "none"
            : `rotateX(${state.rotateX.toFixed(2)}deg) rotateY(${state.rotateY.toFixed(2)}deg)`,
          transition: state.active
            ? "transform 0.12s ease-out"
            : "transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
          transformStyle: "preserve-3d",
        }}
        className={`relative h-full overflow-hidden ${className}`}
      >
        {/* Radial cursor spotlight overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{
            opacity: state.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${state.spotX}% ${state.spotY}%, rgba(20, 241, 217, 0.11), rgba(139, 92, 246, 0.06) 40%, transparent 72%)`,
          }}
        />
        {children}
      </div>
    </div>
  );
}
