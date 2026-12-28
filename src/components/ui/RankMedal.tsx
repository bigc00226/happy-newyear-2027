"use client";

import { useEffect, useId, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import type { Rank } from "@/data/achievements";

const START_RANK = 99;

/**
 * 順位のメダル。数字は大きい順位から実際の順位へと「登って」いく。
 * 1から数え上げると途中で実際より上の順位が表示されるため、必ず下位側から止める。
 */
export function RankMedal({ division, inscription, rank }: Rank) {
  const ref = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();
  const pathId = useId();

  useEffect(() => {
    const node = numberRef.current;
    if (!node || !inView || reduced) return;
    const controls = animate(START_RANK, rank, {
      duration: 2.2,
      ease: [0.12, 0.8, 0.2, 1],
      onUpdate: (value) => {
        node.textContent = String(Math.max(rank, Math.ceil(value)));
      },
      onComplete: () => {
        node.textContent = String(rank);
      },
    });
    return () => {
      controls.stop();
      node.textContent = String(rank);
    };
  }, [inView, rank, reduced]);

  return (
    <figure className="flex w-full flex-col items-center">
      <div ref={ref} aria-hidden className="medal">
        <div className="medal__reed" />
        <div className="medal__rim" />
        <div className="medal__face" />
        <svg viewBox="0 0 200 200" className="medal__inscription">
          <defs>
            <path id={pathId} d="M100 100 m-73 0 a73 73 0 1 1 146 0 a73 73 0 1 1 -146 0" />
          </defs>
          <circle cx="100" cy="100" r="62" className="medal__ring" />
          <text>
            <textPath href={`#${pathId}`} textLength="446" lengthAdjust="spacing">
              {`${inscription} ✦ ${inscription} ✦ `}
            </textPath>
          </text>
        </svg>
        <span ref={numberRef} className="medal__number">
          {rank}
        </span>
        <div className="medal__sheen" />
      </div>
      <figcaption className="mt-9 text-center">
        <span className="block text-[0.95rem] text-ice">{division}</span>
        <span className="mt-1 block font-mincho text-[2rem] leading-tight font-semibold text-snow">
          第{rank}位
        </span>
      </figcaption>
    </figure>
  );
}
