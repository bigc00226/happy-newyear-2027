import { CrowdWorksPanel } from "@/components/ui/CrowdWorksPanel";
import { GlassExhibit } from "@/components/ui/GlassExhibit";
import { RankMedal } from "@/components/ui/RankMedal";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { achievements } from "@/data/achievements";

export function Achievements() {
  return (
    <section
      id="achievements"
      data-mood="gold"
      aria-labelledby="achievements-title"
      className="relative py-[clamp(7rem,14vw,12rem)]"
    >
      <div className="shell">
        <SectionHeading
          id="achievements-title"
          title={
            <>
              <span className="inline-block">一年。</span>
              <span className="inline-block">数えきれない挑戦。</span>
              <em className="gold-text inline-block not-italic">確かな成果。</em>
            </>
          }
          subtitle="CrowdWorksで積み重ねてきた、一年間の挑戦と成果。"
          className="max-w-4xl"
        />

        <ol className="mt-[clamp(4rem,8vw,7rem)] grid gap-6 lg:grid-cols-2 lg:gap-8">
          {achievements.map((achievement, index) => {
            const paired = achievement.ranks.length > 1;
            return (
              <li key={achievement.id} className={paired ? "lg:col-span-2" : ""}>
                <GlassExhibit delay={paired ? 0 : (index % 2) * 0.18} className="h-full">
                  <div
                    className={
                      paired
                        ? "grid items-center gap-14 px-7 pt-16 pb-14 md:px-14 lg:grid-cols-[1fr_1.35fr] lg:py-20"
                        : "flex h-full flex-col items-center px-7 pt-16 pb-14 md:px-14"
                    }
                  >
                    <div className={paired ? "max-lg:order-2 max-lg:text-center" : "order-2 mt-9 text-center"}>
                      <h3
                        className={`font-mincho leading-snug font-semibold text-gold-light ${
                          paired ? "text-[clamp(1.5rem,1.2rem+1.4vw,2.35rem)]" : "text-[1.4rem]"
                        }`}
                      >
                        {achievement.title}
                      </h3>
                      <p className="mx-auto mt-4 max-w-[27em] leading-loose text-ice lg:mx-0">
                        {achievement.description}
                      </p>
                    </div>
                    <div className={paired ? "grid grid-cols-2 gap-5 sm:gap-12" : "order-1 w-full [--medal-size:clamp(12rem,30vw,17rem)]"}>
                      {achievement.ranks.map((rank) => (
                        <RankMedal key={rank.division} {...rank} />
                      ))}
                    </div>
                  </div>
                </GlassExhibit>
              </li>
            );
          })}
        </ol>

        <Reveal className="mt-6 lg:mt-8">
          <CrowdWorksPanel />
          <p className="mt-6 text-sm leading-relaxed text-ice/75">
            CrowdWorks内のランキングに基づく実績です。メダルは当サイトのために制作したイメージです。
          </p>
        </Reveal>
      </div>
    </section>
  );
}
