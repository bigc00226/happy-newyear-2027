"use client";

import { useEffect } from "react";

const MOODS = ["night", "gold", "abyss", "ice", "dawn"] as const;
export type Mood = (typeof MOODS)[number];

/**
 * ページ全体の背景。data-mood を持つセクションが画面中央に来るたびに
 * <html data-mood> を更新し、グラデーション(CSS)と粒子(Canvas)の両方が追従します。
 */
export function Backdrop() {
  useEffect(() => {
    const root = document.documentElement;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const mood = (entry.target as HTMLElement).dataset.mood;
          if (entry.isIntersecting && mood) root.dataset.scene = mood;
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    document.querySelectorAll("section[data-mood]").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div aria-hidden className="backdrop">
      {MOODS.map((mood) => (
        <div key={mood} className={`backdrop__layer backdrop__layer--${mood}`} />
      ))}
    </div>
  );
}
