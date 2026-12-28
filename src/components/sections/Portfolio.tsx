import { ArrowUpRight } from "lucide-react";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorksShowcase } from "@/components/ui/WorksShowcase";
import { projects, projectsNote } from "@/data/projects";
import { siteConfig } from "@/data/site";

export function Portfolio() {
  return (
    <section
      id="works"
      data-mood="ice"
      aria-labelledby="works-title"
      className="relative py-[clamp(7rem,14vw,12rem)]"
    >
      <div className="shell">
        <SectionHeading
          id="works-title"
          title="つくり続けた一年。"
          subtitle="アイデアを形にし、課題を解決してきたプロジェクト。"
        />

        <div className="mt-[clamp(3.5rem,7vw,6rem)]">
          <WorksShowcase />
        </div>

        {projects.length > 0 && (
          <>
            <ul className="mt-[clamp(4.5rem,8vw,7rem)] grid gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-7">
              {projects.map((project, index) => (
                <li key={project.id}>
                  <Reveal delay={(index % 3) * 0.1} className="h-full">
                    <ProjectCard project={project} />
                  </Reveal>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-soft/85">{projectsNote}</p>
          </>
        )}

        <Reveal className="mt-12">
          <a href={siteConfig.links.portfolio} target="_blank" rel="noopener noreferrer" className="gateway">
            <span className="block font-mincho text-[clamp(1.25rem,1.1rem+0.7vw,1.65rem)] font-semibold text-ink">
              業種別の開発実績を見る
              <span className="sr-only">(新しいタブで開きます)</span>
            </span>
            <span className="mt-2 block leading-relaxed text-soft">
              システム・アプリ・AIの開発実績を、業種ごとに整理したポートフォリオです。
            </span>
            <ArrowUpRight aria-hidden strokeWidth={1.1} className="gateway__arrow" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
