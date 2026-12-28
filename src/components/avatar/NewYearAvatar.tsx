"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, useInView, type Variants } from "framer-motion";
import * as m from "framer-motion/m";
import { Pause, Play } from "lucide-react";
import { avatarPhraseDuration, avatarPhrases, avatarStillPhrase } from "@/data/avatar";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { BearArt } from "./BearArt";

const letterVariants: Variants = {
  hidden: (index: number) => ({ opacity: 0, scale: 0.2, y: "45%", rotate: index % 2 ? 16 : -16 }),
  shown: (index: number) => ({
    opacity: 1,
    scale: 1,
    y: "0%",
    rotate: 0,
    transition: { type: "spring", stiffness: 480, damping: 15, delay: index * 0.075 },
  }),
  gone: (index: number) => ({
    opacity: 0,
    scale: 0.4,
    y: "-40%",
    transition: { duration: 0.14, delay: index * 0.02, ease: "easeIn" },
  }),
};

/** 枠に収まる文字の大きさ(枠の幅に対する%)。「！」は細いので6割で数える。 */
function letterSize(phrase: string): number {
  const units = Array.from(phrase).reduce((sum, letter) => sum + (letter === "！" ? 0.6 : 1), 0);
  return Math.min(16.8, 84 / units);
}

/** アバターの「嬉しい！」が、新年の言葉へ次々と変わっていく。 */
export function NewYearAvatar() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  // 表示する文字そのものが変わるため、サーバーの出力と一致してから切り替わるフックを使う
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const playing = inView && !paused && !reduced;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setStep((value) => value + 1), avatarPhraseDuration);
    return () => window.clearTimeout(timer);
  }, [playing, step]);

  const phrase = reduced ? avatarStillPhrase : avatarPhrases[step % avatarPhrases.length];

  return (
    <>
      <div
        ref={ref}
        className="avatar"
        data-playing={playing}
        role="img"
        aria-label="ハートを抱えた白いくまのアバター。「あけましておめでとう！今年もよろしく！」"
      >
        <BearArt beat={step} className="block w-full" />
        <AnimatePresence mode="wait" initial={false}>
          <m.span
            key={phrase}
            aria-hidden
            className="avatar__phrase"
            style={{ fontSize: `${letterSize(phrase)}cqw` }}
            initial="hidden"
            animate="shown"
            exit="gone"
          >
            {Array.from(phrase, (letter, index) => (
              <m.span
                key={index}
                custom={index}
                variants={letterVariants}
                className={letter === "！" ? "avatar__letter avatar__letter--mark" : "avatar__letter"}
              >
                {letter}
              </m.span>
            ))}
          </m.span>
        </AnimatePresence>
      </div>
      {!reduced && (
        <button type="button" className="avatar__toggle" onClick={() => setPaused((value) => !value)}>
          {paused ? <Play aria-hidden strokeWidth={1.8} /> : <Pause aria-hidden strokeWidth={1.8} />}
          {paused ? "動きを再生" : "動きを止める"}
        </button>
      )}
    </>
  );
}
