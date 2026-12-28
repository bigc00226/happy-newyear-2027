"use client";

import { useRef } from "react";
import { useMotionTemplate, useReducedMotion, useSpring } from "framer-motion";
import * as m from "framer-motion/m";

type GlassExhibitProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

const spring = { stiffness: 120, damping: 20, mass: 0.6 };

/** ガラスの展示ケース。立体的に起き上がって登場し、カーソルに合わせてわずかに傾く。 */
export function GlassExhibit({ children, className = "", delay = 0 }: GlassExhibitProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);
  const lightX = useSpring(50, spring);
  const lightY = useSpring(0, spring);
  const reflection = useMotionTemplate`radial-gradient(36rem circle at ${lightX}% ${lightY}%, rgb(255 255 255 / var(--glint)), transparent 62%)`;

  const handleMove = (event: React.PointerEvent) => {
    if (reduced || event.pointerType !== "mouse" || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    rotateX.set((0.5 - y) * 5);
    rotateY.set((x - 0.5) * 6);
    lightX.set(x * 100);
    lightY.set(y * 100);
  };

  const handleLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    lightX.set(50);
    lightY.set(0);
  };

  return (
    <m.div
      data-reveal
      ref={ref}
      className={`exhibit-wrap ${className}`}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      initial={{ opacity: 0, y: 90, rotateX: 24, scale: 0.94 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.4, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <m.div className="exhibit" style={{ rotateX, rotateY }}>
        <div aria-hidden className="exhibit__spotlight" />
        <m.div aria-hidden className="absolute inset-0" style={{ background: reflection }} />
        <div className="relative h-full">{children}</div>
      </m.div>
    </m.div>
  );
}
