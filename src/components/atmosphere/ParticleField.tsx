"use client";

import { useEffect, useRef } from "react";
import { getTheme, subscribeTheme } from "@/lib/theme";

type Flake = {
  x: number;
  y: number;
  /** 0 = 背景, 1 = 中景, 2 = 前景 */
  layer: 0 | 1 | 2;
  size: number;
  speed: number;
  sway: number;
  phase: number;
  alpha: number;
};

type Mote = { x: number; y: number; size: number; speed: number; phase: number };

/** 層ごとの大きさ・速度・濃度。差をつけるほど奥行きが強くなります。 */
const LAYERS = [
  { share: 0.58, size: [1.2, 2.6], speed: [14, 26], sway: 8, alpha: [0.35, 0.7] },
  { share: 0.32, size: [3, 6], speed: [30, 52], sway: 18, alpha: [0.5, 0.85] },
  { share: 0.1, size: [14, 38], speed: [78, 130], sway: 42, alpha: [0.16, 0.34] },
] as const;

/** シーンごとの粒子量: [奥の雪, 手前の雪, 金の粒子] */
const INTENSITY: Record<string, readonly [number, number, number]> = {
  night: [1, 1, 0],
  gold: [0.28, 0, 1],
  abyss: [0.3, 0, 0.45],
  ice: [0.5, 0.15, 0],
  dawn: [0.75, 0.6, 0.35],
};

const random = (min: number, max: number) => min + Math.random() * (max - min);

function createSprite(size: number, stops: readonly [number, string][]) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const context = canvas.getContext("2d");
  if (context) {
    const half = size / 2;
    const gradient = context.createRadialGradient(half, half, 0, half, half, half);
    for (const [offset, color] of stops) gradient.addColorStop(offset, color);
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
  }
  return canvas;
}

/**
 * 雪(3層)と金の粒子を描く固定Canvas。
 * 背景・中景は文字の後ろ、前景だけを文字の手前に描くことで遠近感を出します。
 */
export function ParticleField() {
  const backRef = useRef<HTMLCanvasElement>(null);
  const frontRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const back = backRef.current;
    const front = frontRef.current;
    const backContext = back?.getContext("2d");
    const frontContext = front?.getContext("2d");
    if (!back || !front || !backContext || !frontContext) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sprites = {
      dark: {
        flake: createSprite(32, [
          [0, "rgba(255,255,255,1)"],
          [0.45, "rgba(245,251,255,.85)"],
          [1, "rgba(220,240,255,0)"],
        ]),
        bokeh: createSprite(96, [
          [0, "rgba(255,255,255,.75)"],
          [0.55, "rgba(235,247,255,.45)"],
          [1, "rgba(215,238,255,0)"],
        ]),
        gold: createSprite(48, [
          [0, "rgba(255,244,214,1)"],
          [0.18, "rgba(240,206,132,.8)"],
          [0.5, "rgba(216,181,109,.22)"],
          [1, "rgba(216,181,109,0)"],
        ]),
      },
      // 明るい背景でも雪が見えるよう、白い粒のふちに淡い青の影をつける
      light: {
        flake: createSprite(32, [
          [0, "rgba(255,255,255,1)"],
          [0.4, "rgba(255,255,255,.95)"],
          [0.62, "rgba(122,168,208,.6)"],
          [1, "rgba(122,168,208,0)"],
        ]),
        bokeh: createSprite(96, [
          [0, "rgba(255,255,255,.8)"],
          [0.6, "rgba(255,255,255,.5)"],
          [0.8, "rgba(160,196,226,.26)"],
          [1, "rgba(160,196,226,0)"],
        ]),
        gold: createSprite(48, [
          [0, "rgba(226,166,54,1)"],
          [0.2, "rgba(222,170,72,.7)"],
          [0.5, "rgba(222,176,90,.24)"],
          [1, "rgba(222,176,90,0)"],
        ]),
      },
    };

    let width = 0;
    let height = 0;
    let flakes: Flake[] = [];
    let motes: Mote[] = [];
    let frame = 0;
    let last = 0;
    let lastScroll = window.scrollY;
    let wind = 0;
    /** 1 = 全粒子。処理落ちが続く端末では自動で下げる */
    let quality = 1;
    let slowFrames = 0;
    const level: [number, number, number] = [1, 1, 0];

    const createFlake = (layer: 0 | 1 | 2): Flake => {
      const spec = LAYERS[layer];
      return {
        layer,
        x: random(0, width),
        y: random(0, height),
        size: random(spec.size[0], spec.size[1]),
        speed: random(spec.speed[0], spec.speed[1]),
        sway: spec.sway * random(0.5, 1.2),
        phase: random(0, Math.PI * 2),
        alpha: random(spec.alpha[0], spec.alpha[1]),
      };
    };

    const resize = () => {
      const mobile = window.innerWidth < 768;
      const ratio = Math.min(window.devicePixelRatio || 1, mobile ? 1.25 : 1.5);
      // 前景の雪はもともとぼけているため、半分の解像度で十分
      const widthChanged = window.innerWidth !== width;
      width = window.innerWidth;
      height = window.innerHeight;
      for (const [canvas, context, scale] of [
        [back, backContext, ratio],
        [front, frontContext, 0.5],
      ] as const) {
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
        context.setTransform(scale, 0, 0, scale, 0, 0);
      }
      // スマートフォンのアドレスバー開閉(高さだけの変化)では粒子を作り直さない
      if (!widthChanged && flakes.length > 0) return;
      const total = mobile ? 90 : Math.min(300, Math.round((width * height) / 6200));
      flakes = LAYERS.flatMap((spec, layer) =>
        Array.from({ length: Math.round(total * spec.share) }, () =>
          createFlake(layer as 0 | 1 | 2),
        ),
      );
      motes = Array.from({ length: mobile ? 22 : 64 }, () => ({
        x: random(0, width),
        y: random(0, height),
        size: random(3, 13),
        speed: random(5, 18),
        phase: random(0, Math.PI * 2),
      }));
    };

    const draw = (time: number, delta: number, scrollShift: number) => {
      const seconds = time / 1000;
      const theme = getTheme();
      const sprite = sprites[theme];
      // 明るい配色では文字が濃色になるため、文字の手前を舞う雪を控えめにする
      const frontStrength = reduced.matches ? 0 : theme === "light" ? 0.55 : 1;
      const target = INTENSITY[document.documentElement.dataset.scene ?? "night"] ?? INTENSITY.night;
      for (let i = 0; i < 3; i++) level[i] += (target[i] - level[i]) * Math.min(1, delta * 1.4);
      const windTarget = Math.sin(seconds * 0.11) * 14 + Math.sin(seconds * 0.043) * 10;
      wind += (windTarget - wind) * Math.min(1, delta);

      backContext.clearRect(0, 0, width, height);
      frontContext.clearRect(0, 0, width, height);

      const step = Math.round(1 / quality);
      for (let index = 0; index < flakes.length; index += step) {
        const flake = flakes[index];
        const depth = flake.layer === 0 ? 0.35 : flake.layer === 1 ? 0.7 : 1.5;
        flake.y += flake.speed * delta - scrollShift * depth * 0.16;
        flake.x += (wind * depth + Math.cos(seconds * 0.7 + flake.phase) * flake.sway * 0.4) * delta;
        const margin = flake.size;
        if (flake.y > height + margin) flake.y = -margin;
        else if (flake.y < -margin) flake.y = height + margin;
        if (flake.x > width + margin) flake.x = -margin;
        else if (flake.x < -margin) flake.x = width + margin;

        // 静止画では、手前の大きな雪が文字に重なったままになるため描かない
        const strength = flake.layer === 2 ? level[1] * frontStrength : level[0];
        if (strength < 0.01) continue;
        const context = flake.layer === 2 ? frontContext : backContext;
        context.globalAlpha = flake.alpha * strength;
        context.drawImage(
          flake.layer === 2 ? sprite.bokeh : sprite.flake,
          flake.x - flake.size / 2,
          flake.y - flake.size / 2,
          flake.size,
          flake.size,
        );
      }

      if (level[2] > 0.01) {
        for (const mote of motes) {
          mote.y -= mote.speed * delta + scrollShift * 0.08;
          mote.x += Math.sin(seconds * 0.5 + mote.phase) * 6 * delta;
          if (mote.y < -20) mote.y = height + 20;
          else if (mote.y > height + 20) mote.y = -20;
          backContext.globalAlpha = level[2] * (0.35 + 0.45 * Math.sin(seconds * 1.1 + mote.phase) ** 2);
          backContext.drawImage(sprite.gold, mote.x, mote.y, mote.size, mote.size);
        }
      }
    };

    const tick = (time: number) => {
      const elapsed = time - last;
      const delta = Math.min(elapsed / 1000, 0.05);
      last = time;
      slowFrames = elapsed > 30 ? slowFrames + 1 : Math.max(0, slowFrames - 2);
      if (slowFrames > 45 && quality > 0.25) {
        quality /= 2;
        slowFrames = 0;
      }
      const shift = Math.max(-120, Math.min(120, window.scrollY - lastScroll));
      lastScroll = window.scrollY;
      draw(time, delta, shift);
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      cancelAnimationFrame(frame);
      if (reduced.matches) {
        // 動きを減らす設定では、降り積もる途中の静止画として一度だけ描く
        draw(0, 0, 0);
        return;
      }
      if (document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const handleResize = () => {
      resize();
      if (reduced.matches) draw(0, 0, 0);
    };

    resize();
    start();
    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", start);
    reduced.addEventListener("change", start);
    const unsubscribeTheme = subscribeTheme(start);
    return () => {
      unsubscribeTheme();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("visibilitychange", start);
      reduced.removeEventListener("change", start);
    };
  }, []);

  return (
    <>
      <canvas ref={backRef} aria-hidden className="particles particles--back" />
      <canvas ref={frontRef} aria-hidden className="particles particles--front" />
    </>
  );
}
