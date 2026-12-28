"use client";

import { useState } from "react";
import Image from "next/image";
import type { MotionValue } from "framer-motion";
import * as m from "framer-motion/m";
import { siteConfig } from "@/data/site";

export type PlateName = "sky" | "moon" | "mountains" | "village" | "foreground";

type PlateProps = {
  name: PlateName;
  /**
   * 渡すと「夜」の上に「夜明け」の画像を重ね、この値で透過させます。
   * 明るい配色では、代わりに「昼」の画像を表示します。
   */
  dawn?: MotionValue<number>;
  preload?: boolean;
};

const SIZES: Record<PlateName, string> = {
  sky: "106vw",
  moon: "(min-width: 768px) 20vw, 40vw",
  // 縦長画面では横に大きくはみ出して表示されるため、実際の描画幅を伝える
  mountains: "(max-aspect-ratio: 1/1) 125vh, 104vw",
  village: "(max-aspect-ratio: 1/1) 125vh, 104vw",
  foreground: "(max-aspect-ratio: 1/1) 125vh, 104vw",
};

function PlateImage({ src, name, preload }: { src: string; name: PlateName; preload: boolean }) {
  const [failed, setFailed] = useState(false);
  // 読み込めない場合は画像を外し、背後のCSSグラデーションだけで情景を成立させる
  if (failed) return null;
  return (
    <Image
      src={src}
      alt=""
      fill
      sizes={SIZES[name]}
      quality={75}
      preload={preload}
      loading={preload ? undefined : "lazy"}
      draggable={false}
      onError={() => setFailed(true)}
      className="scene__image"
    />
  );
}

export function Plate({ name, dawn, preload = false }: PlateProps) {
  // 使わない配色の画像は display: none の遅延読み込みになり、切り替えるまで通信しない。
  // 先読みするのは、初めて訪れた人が見る配色だけ
  const { defaultTheme } = siteConfig;
  // dawn のない画像は月だけ。暗い配色でのみ表示される
  if (!dawn) {
    return <PlateImage src={`/scene/${name}.webp`} name={name} preload={preload && defaultTheme === "dark"} />;
  }
  return (
    <>
      <div className="theme-dark absolute inset-0">
        <PlateImage src={`/scene/${name}-night.webp`} name={name} preload={preload && defaultTheme === "dark"} />
        <m.div className="absolute inset-0 will-change-[opacity]" style={{ opacity: dawn }}>
          <PlateImage src={`/scene/${name}-dawn.webp`} name={name} preload={false} />
        </m.div>
      </div>
      <div className="theme-light absolute inset-0">
        <PlateImage src={`/scene/${name}-day.webp`} name={name} preload={preload && defaultTheme === "light"} />
      </div>
    </>
  );
}
