"use client";

import * as m from "framer-motion/m";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** 出現時の縦移動量(px) */
  y?: number;
};

/** スクロールで画面に入ったときに、静かに立ち上がる共通の出現モーション。 */
export function Reveal({ children, className, delay = 0, y = 28 }: RevealProps) {
  return (
    <m.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </m.div>
  );
}
