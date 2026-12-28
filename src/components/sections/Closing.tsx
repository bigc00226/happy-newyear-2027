"use client";

import { useRef } from "react";
import { useScroll, useTransform } from "framer-motion";
import * as m from "framer-motion/m";
import { ArrowUpRight } from "lucide-react";
import { WinterScene } from "@/components/scene/WinterScene";
import { AvatarBadge } from "@/components/avatar/AvatarBadge";
import { ActionLink, ContactAction } from "@/components/ui/ActionLink";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site";

/** 冒頭と同じ景色に戻り、今度は日が昇り切る。物語の結び。 */
export function Closing() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const dawn = useTransform(scrollYProgress, [0.25, 0.9], [0.3, 1]);
  const opacity = useTransform(scrollYProgress, [0.12, 0.5], [0, 1]);

  return (
    <section
      ref={ref}
      id="contact"
      data-mood="dawn"
      aria-labelledby="contact-title"
      className="relative min-h-[148svh]"
    >
      <div className="closing__scene absolute inset-0 -z-20">
        <m.div className="sticky top-0 h-svh overflow-hidden" style={{ opacity }}>
          <WinterScene dawn={dawn} travel={scrollYProgress} />
        </m.div>
      </div>
      <div aria-hidden className="closing__veil" />
      <div className="shell relative pt-[clamp(8rem,20svh,13rem)] pb-[56svh] text-center">
        <Reveal>
          <h2 id="contact-title" className="display-heading mx-auto max-w-5xl">
            <span className="inline-block">ともに、</span>
            <span className="inline-block">特別なものを</span>
            <span className="inline-block">創りましょう。</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-8 font-mincho text-[clamp(1.25rem,1rem+1.3vw,1.95rem)] leading-relaxed font-semibold text-ink">
            <span className="inline-block">2027年、新しい挑戦を</span>
            <span className="inline-block">一緒に始めませんか？</span>
          </p>
          <div className="mx-auto mt-7 max-w-[42em] space-y-2 leading-loose text-ink">
            <p>Webサイト制作からWebシステム、AI開発まで。</p>
            <p>お客様のアイデアを技術で形にし、ビジネスの可能性を広げるお手伝いをいたします。</p>
            <p>新しい一年が、皆様にとって実り多い一年となりますように。</p>
          </div>
        </Reveal>
        <Reveal delay={0.2} className="mt-11 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:flex-wrap sm:items-center">
          <ActionLink href={siteConfig.links.works} variant="gold">
            制作実績を見る
          </ActionLink>
          <ActionLink href={siteConfig.links.profile}>
            <span className="inline-block">クラウドワークスの</span>
            <span className="inline-block">プロフィールを見る</span>
          </ActionLink>
          <ContactAction />
        </Reveal>
        <Reveal delay={0.25} className="mt-8 flex justify-center">
          <a href={siteConfig.links.ranking} target="_blank" rel="noopener noreferrer" className="sender-note">
            <AvatarBadge className="size-15" />
            <span>
              クラウドワークスでは、このアイコンが目印です。
              <span className="sender-note__link">
                ランキングを確認する
                <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.6} />
                <span className="sr-only">(新しいタブで開きます)</span>
              </span>
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
