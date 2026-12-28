import { ArrowUpRight } from "lucide-react";
import { showcase } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { ActionLink } from "./ActionLink";
import { CountUp } from "./CountUp";
import { ProjectImage } from "./ProjectImage";
import { Reveal } from "./Reveal";

const SIZES = "(min-width: 1024px) 46rem, 92vw";

/** 制作ポートフォリオ「Apple-Works」の紹介。画面の画像もボタンも、どちらからでも開ける。 */
export function WorksShowcase() {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
      <Reveal className="lg:col-span-7">
        <a
          href={siteConfig.links.works}
          target="_blank"
          rel="noopener noreferrer"
          className="browser-frame"
          aria-label={`${showcase.title} を開く(新しいタブで開きます)`}
        >
          <span aria-hidden className="browser-frame__bar">
            <span className="browser-frame__address">{new URL(siteConfig.links.works).host}</span>
            <ArrowUpRight className="size-4" strokeWidth={1.6} />
          </span>
          <span className="theme-dark block">
            <ProjectImage image={showcase.image} sizes={SIZES} />
          </span>
          <span className="theme-light block">
            <ProjectImage image={showcase.imageLight} sizes={SIZES} />
          </span>
        </a>
      </Reveal>

      <Reveal delay={0.12} className="lg:col-span-5">
        <h3 lang="en" className="font-mincho text-[clamp(2rem,1.6rem+1.6vw,2.9rem)] leading-tight font-semibold text-ink">
          {showcase.title}
        </h3>
        <p className="mt-4 leading-loose text-soft">{showcase.description}</p>

        <dl className="mt-7 flex gap-10">
          {showcase.totals.map((total) => (
            <div key={total.label} className="flex flex-col-reverse">
              <dt className="text-sm text-soft">{total.label}</dt>
              <dd className="flex items-baseline gap-1.5 text-accent">
                <span className="font-display text-[clamp(2.75rem,2.2rem+2vw,4rem)] leading-none tabular-nums">
                  <CountUp value={total.value} />
                </span>
                <span className="font-mincho font-semibold">{total.unit}</span>
              </dd>
            </div>
          ))}
        </dl>

        <dl className="mt-6 flex flex-wrap gap-x-5 gap-y-1.5 border-t border-line pt-5 text-[0.95rem]">
          {showcase.fields.map((field) => (
            <div key={field.label} className="flex gap-1.5">
              <dt className="text-soft">{field.label}</dt>
              <dd className="text-ink tabular-nums">{field.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-[0.8rem] text-soft/80">{showcase.asOf}</p>

        <div className="mt-7 grid sm:inline-grid">
          <ActionLink href={siteConfig.links.works} variant="gold">
            Apple-Worksを見る
          </ActionLink>
        </div>
      </Reveal>
    </div>
  );
}
