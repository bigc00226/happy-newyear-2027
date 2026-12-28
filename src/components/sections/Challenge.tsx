"use client";

import { useRef } from "react";
import { type MotionValue, useScroll, useTransform } from "framer-motion";
import * as m from "framer-motion/m";
import { useMediaQuery } from "@/hooks/useMediaQuery";

type StageProps = {
  children: React.ReactNode;
  progress: MotionValue<number>;
  /** [現れ始め, 現れ切り, 消え始め, 消え切り]。後半2つを省くと、最後まで表示し続ける。値は 0〜1。 */
  range: readonly [number, number, number, number] | readonly [number, number];
  pinned: boolean;
};

/** 固定表示中に、スクロール量に応じて入れ替わる一段落。 */
function Stage({ children, progress, range, pinned }: StageProps) {
  const opacity = useTransform(progress, [...range], range.length === 4 ? [0, 1, 1, 0] : [0, 1]);
  const y = useTransform(progress, [...range], range.length === 4 ? [26, 0, 0, -26] : [26, 0]);
  return (
    // key: 表示モードが変わったら作り直し、前のモードの透明度が要素に残らないようにする
    <m.div key={pinned ? "pinned" : "static"} data-stage className="challenge__stage" style={pinned ? { opacity, y } : undefined}>
      {children}
    </m.div>
  );
}

export function Challenge() {
  const ref = useRef<HTMLElement>(null);
  // 動きを減らす設定や、高さの足りない画面では、固定せず通常の縦並びで読ませる
  const pinned = useMediaQuery("(prefers-reduced-motion: no-preference) and (min-height: 560px)", true);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const light = useTransform(scrollYProgress, [0, 0.3, 0.82, 0.96], [0.06, 0.3, 0.62, 1]);
  const haloScale = useTransform(scrollYProgress, [0, 1], [0.55, 1.12]);
  const beam = useTransform(scrollYProgress, [0.7, 0.96], [0, 1]);

  const mode = pinned ? "pinned" : "static";

  return (
    <section
      ref={ref}
      id="challenge"
      data-mood="abyss"
      data-pin
      aria-labelledby="challenge-title"
      className="challenge"
    >
      <div data-pin-frame className="challenge__frame">
        <h2 id="challenge-title" className="display-heading challenge__heading">
          <span className="inline-block">それでも、</span>
          <span className="inline-block">夢がひとつ残っている。</span>
        </h2>

        <div className="challenge__number" role="img" aria-label="01 — まだ到達していない1位">
          <m.div
            key={`halo-${mode}`}
            aria-hidden
            className="challenge__halo"
            style={pinned ? { opacity: light, scale: haloScale } : undefined}
          />
          <m.div
            key={`beam-${mode}`}
            aria-hidden
            className="challenge__beam"
            style={{ opacity: pinned ? beam : 0.6 }}
          />
          <span aria-hidden className="challenge__digits challenge__digits--dark">
            01
          </span>
          <m.span
            key={`digits-${mode}`}
            aria-hidden
            className="challenge__digits challenge__digits--lit gold-text"
            style={pinned ? { opacity: light } : undefined}
          >
            01
          </m.span>
        </div>

        <div className="challenge__stages">
          <Stage progress={scrollYProgress} pinned={pinned} range={[0.02, 0.09, 0.21, 0.26]}>
            <p className="font-mincho text-[clamp(1.45rem,1rem+2.1vw,2.9rem)] leading-normal font-semibold text-snow">
              <span className="inline-block">まだ、一度も</span>
              <span className="inline-block">1位を獲得していない。</span>
            </p>
          </Stage>
          <Stage progress={scrollYProgress} pinned={pinned} range={[0.27, 0.33, 0.45, 0.5]}>
            <p>エンジニア部門2位、デザイナー部門3位。</p>
            <p>これまで多くの成果を積み重ねてきました。</p>
            <p>しかし、まだ一度も1位には到達していません。</p>
          </Stage>
          <Stage progress={scrollYProgress} pinned={pinned} range={[0.51, 0.57, 0.7, 0.75]}>
            <p>だからこそ、挑戦を終わらせる理由はありません。</p>
            <p>過去の実績に満足するのではなく、昨日よりも優れた技術者になること。</p>
            <p>そして、お客様にとって本当に価値のあるサービスを生み出すこと。</p>
          </Stage>
          <Stage progress={scrollYProgress} pinned={pinned} range={[0.76, 0.84]}>
            <p>2027年も、さらなる高みを目指して挑戦を続けます。</p>
            <p className="challenge__next">
              次なる挑戦へ
            </p>
          </Stage>
        </div>
      </div>
    </section>
  );
}
