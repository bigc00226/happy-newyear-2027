"use client";

import { useRef } from "react";
import { useScroll, useTransform } from "framer-motion";
import * as m from "framer-motion/m";
import { WinterScene } from "@/components/scene/WinterScene";
import { ActionLink } from "@/components/ui/ActionLink";
import { ConsultationGuide } from "@/components/ui/ConsultationGuide";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site";

/** 冒頭と同じ景色に戻り、相談の手順を案内したあと、今度は日が昇り切る。物語の結び。 */
export function Closing() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const dawn = useTransform(scrollYProgress, [0.25, 0.9], [0.3, 1]);
  // 風景は、この章の先頭が画面の上端に届くまでに現れ終える
  const { scrollYProgress: arrival } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const opacity = useTransform(arrival, [0.2, 0.8], [0, 1]);

  return (
    <section
      ref={ref}
      id="contact"
      data-mood="dawn"
      aria-labelledby="contact-title"
      className="relative pb-[64svh]"
    >
      <div className="closing__scene absolute inset-0 -z-20">
        <m.div className="sticky top-0 h-svh overflow-hidden" style={{ opacity }}>
          <WinterScene dawn={dawn} travel={scrollYProgress} />
        </m.div>
      </div>
      <div className="relative">
        <div aria-hidden className="closing__veil" />
        <div className="shell relative pt-[clamp(6.5rem,17svh,13rem)] text-center">
          <Reveal>
            <h2 id="contact-title" className="display-heading mx-auto max-w-5xl">
              <span className="inline-block">ともに、</span>
              <span className="inline-block">特別なものを</span>
              <span className="inline-block">創りましょう。</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 font-mincho sm:mt-8 text-[clamp(1.25rem,1rem+1.3vw,1.95rem)] leading-relaxed font-semibold text-ink">
              <span className="inline-block">2027年、新しい挑戦を</span>
              <span className="inline-block">一緒に始めませんか？</span>
            </p>
            <div className="mx-auto mt-5 max-w-[42em] sm:mt-7 space-y-2 leading-loose text-ink">
              <p>Webサイト制作からWebシステム、AI開発まで。</p>
              <p>
                <span className="inline-block">お客様のアイデアを技術で形にし、</span>
                <span className="inline-block">ビジネスの可能性を広げる</span>
                <span className="inline-block">お手伝いをいたします。</span>
              </p>
              <p>
                <span className="inline-block">新しい一年が、皆様にとって</span>
                <span className="inline-block">実り多い一年となりますように。</span>
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.05} className="mt-7 grid sm:mt-10 justify-center max-sm:grid-cols-1">
            <ActionLink href={siteConfig.links.profile} variant="gold">
              クラウドワークスで相談する
            </ActionLink>
          </Reveal>
          <Reveal className="mt-[clamp(4rem,8vw,6.5rem)] text-left">
            <ConsultationGuide />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
