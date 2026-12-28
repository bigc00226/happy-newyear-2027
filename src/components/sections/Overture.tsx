"use client";

import { useEffect, useRef } from "react";
import { animate, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import * as m from "framer-motion/m";
import { WinterScene } from "@/components/scene/WinterScene";

/** 開いた直後に、スクロールを待たずに現れる「初日の出の気配」の強さ */
const FIRST_LIGHT = 0.26;

/**
 * ファーストビューと挨拶を1枚の連続した風景でつなぐ序章。
 * スクロールに合わせて、同じ景色の夜が明けていく。
 */
export function Overture({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const firstLight = useMotionValue(0);

  useEffect(() => {
    if (reduced) {
      firstLight.set(FIRST_LIGHT);
      return;
    }
    const controls = animate(firstLight, FIRST_LIGHT, { duration: 7, delay: 1.8, ease: "easeInOut" });
    return () => controls.stop();
  }, [firstLight, reduced]);

  const dawn = useTransform([scrollYProgress, firstLight], ([scroll, light]: number[]) => {
    const progress = Math.min(1, Math.max(0, (scroll - 0.04) / 0.62));
    return light + (1 - light) * progress;
  });
  const opacity = useTransform(scrollYProgress, [0.89, 1], [1, 0]);

  return (
    <div ref={ref} id="top" className="relative">
      <div className="absolute inset-0 -z-20">
        <m.div className="sticky top-0 h-svh overflow-hidden" style={{ opacity }}>
          <WinterScene dawn={dawn} travel={scrollYProgress} preload />
        </m.div>
      </div>
      {children}
    </div>
  );
}
