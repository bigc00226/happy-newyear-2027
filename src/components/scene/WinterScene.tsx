"use client";

import { useEffect } from "react";
import { type MotionValue, useSpring, useTransform } from "framer-motion";
import * as m from "framer-motion/m";
import { Plate } from "./Plate";

type WinterSceneProps = {
  /** 0 = 夜, 1 = 夜明け */
  dawn: MotionValue<number>;
  /** 0→1 のカメラ移動量(スクロール連動の縦パララックス) */
  travel: MotionValue<number>;
  /** ファーストビューの場合 true。夜の画像を優先して読み込みます。 */
  preload?: boolean;
};

type LayerProps = {
  children: React.ReactNode;
  /** 0 = 無限遠, 1 = 最前景 */
  depth: number;
  x: MotionValue<number>;
  y: MotionValue<number>;
  travel: MotionValue<number>;
  className?: string;
};

function Layer({ children, depth, x, y, travel, className = "" }: LayerProps) {
  const translateX = useTransform(x, (value) => value * depth * -34);
  const translateY = useTransform(
    [y, travel],
    ([pointer, scroll]: number[]) => pointer * depth * -16 + scroll * (depth - 0.25) * -90,
  );
  return (
    <m.div className={`scene__layer ${className}`} style={{ x: translateX, y: translateY }}>
      {children}
    </m.div>
  );
}

/**
 * 3Dレンダリングした「夜」と「夜明け」の2組の背景を重ね、
 * dawn の値で光だけを移り変わらせる冬の情景。
 * 明るい配色では「昼」の1組に替わり、dawn は昇る太陽と暖かな光の強さになる。
 */
export function WinterScene({ dawn, travel, preload = false }: WinterSceneProps) {
  const x = useSpring(0, { stiffness: 40, damping: 18, mass: 0.8 });
  const y = useSpring(0, { stiffness: 40, damping: 18, mass: 0.8 });

  useEffect(() => {
    const allowed = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    const handleMove = (event: PointerEvent) => {
      if (!allowed.matches) return;
      x.set((event.clientX / window.innerWidth) * 2 - 1);
      y.set((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [x, y]);

  const moonOpacity = useTransform(dawn, [0.3, 0.75], [1, 0]);
  const sunY = useTransform(dawn, [0.25, 1], ["70%", "-45%"]);
  const sunOpacity = useTransform(dawn, [0.2, 0.55], [0, 1]);
  const glowOpacity = useTransform(dawn, [0, 0.3, 1], [0, 0.75, 1]);
  const layer = { x, y, travel };

  return (
    <div aria-hidden className="scene">
      <Layer depth={0} {...layer}>
        <Plate name="sky" dawn={dawn} preload={preload} />
      </Layer>
      <Layer depth={0.06} {...layer}>
        <m.div className="scene__moon theme-dark" style={{ opacity: moonOpacity }}>
          <Plate name="moon" preload={preload} />
        </m.div>
      </Layer>
      <m.div className="scene__glow" style={{ opacity: glowOpacity }} />
      <Layer depth={0.1} {...layer}>
        <m.div className="scene__sun" style={{ y: sunY, opacity: sunOpacity }} />
      </Layer>
      <Layer depth={0.2} {...layer} className="scene__ground">
        <Plate name="mountains" dawn={dawn} preload={preload} />
      </Layer>
      <div className="scene__mist" />
      <Layer depth={0.48} {...layer} className="scene__ground">
        <Plate name="village" dawn={dawn} preload={preload} />
      </Layer>
      <Layer depth={1} {...layer} className="scene__ground scene__ground--front">
        <Plate name="foreground" dawn={dawn} />
      </Layer>
    </div>
  );
}
