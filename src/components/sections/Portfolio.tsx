import { ArrowUpRight } from "lucide-react";
import { ProjectImage } from "@/components/ui/ProjectImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { placeholderCount, type Project, projects } from "@/data/projects";
import { siteConfig } from "@/data/site";

const GATEWAYS = [
  {
    href: siteConfig.links.works,
    title: "制作実績",
    description: "制作の過程を録画した動画と、実際に触れられるデモ。",
  },
  {
    href: siteConfig.links.profile,
    title: "プロフィール・開発実績",
    description: "業種別に整理した、システム・アプリ・AIの開発実績。",
  },
] as const;

const PENDING = "準備中";

function createPlaceholder(index: number): Project {
  return {
    id: `placeholder-${index}`,
    title: "制作実績を準備しています",
    summary: "プロジェクトの概要は、公開の準備が整い次第こちらに掲載します。",
    technologies: [],
    scope: [],
    solved: "",
  };
}

function ProjectRow({ project, flipped }: { project: Project; flipped: boolean }) {
  const details = [
    { term: "使用技術", value: project.technologies.join(" / ") },
    { term: "担当範囲", value: project.scope.join("、") },
    { term: "解決した課題", value: project.solved },
  ];

  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
      <Reveal className={`lg:col-span-7 ${flipped ? "lg:order-2" : ""}`}>
        <ProjectImage image={project.image} />
      </Reveal>
      <Reveal delay={0.12} className="lg:col-span-5">
        <h3 className="font-mincho text-[clamp(1.4rem,1.2rem+0.9vw,1.95rem)] leading-snug font-semibold text-snow">
          {project.title}
        </h3>
        <p className="mt-4 leading-loose text-ice">{project.summary}</p>
        <dl className="mt-7 border-t border-white/12 text-[0.95rem]">
          {details.map(({ term, value }) => (
            <div key={term} className="grid grid-cols-[7.5em_1fr] gap-4 border-b border-white/12 py-3.5">
              <dt className="text-ice/75">{term}</dt>
              <dd className={value ? "leading-relaxed text-snow" : "text-ice/60"}>{value || PENDING}</dd>
            </div>
          ))}
        </dl>
        {project.href && (
          <a href={project.href} target="_blank" rel="noopener noreferrer" className="text-link mt-7">
            詳細を見る
            <ArrowUpRight aria-hidden className="size-4" strokeWidth={1.6} />
            <span className="sr-only">: {project.title}(新しいタブで開きます)</span>
          </a>
        )}
      </Reveal>
    </article>
  );
}

export function Portfolio() {
  const entries =
    projects.length > 0 ? projects : Array.from({ length: placeholderCount }, (_, index) => createPlaceholder(index));

  return (
    <section
      id="works"
      data-mood="night"
      aria-labelledby="works-title"
      className="relative py-[clamp(7rem,14vw,12rem)]"
    >
      <div className="shell">
        <SectionHeading
          id="works-title"
          title="A Year of Creation."
          subtitle="アイデアを形にし、課題を解決してきたプロジェクト。"
        />

        <ul className="mt-[clamp(3.5rem,7vw,6rem)] grid gap-6 md:grid-cols-2 lg:gap-8">
          {GATEWAYS.map((gateway, index) => (
            <li key={gateway.href}>
              <Reveal delay={index * 0.12} className="h-full">
                <a href={gateway.href} target="_blank" rel="noopener noreferrer" className="gateway">
                  <span className="block font-mincho [word-break:auto-phrase] text-[clamp(1.4rem,1.2rem+0.9vw,1.95rem)] font-semibold text-snow">
                    {gateway.title}
                    <span className="sr-only">(新しいタブで開きます)</span>
                  </span>
                  <span className="mt-3 block leading-relaxed text-ice">{gateway.description}</span>
                  <ArrowUpRight aria-hidden strokeWidth={1.1} className="gateway__arrow" />
                </a>
              </Reveal>
            </li>
          ))}
        </ul>

        {entries.length > 0 && (
          <div className="mt-[clamp(5rem,10vw,9rem)] grid gap-[clamp(4.5rem,9vw,8rem)]">
            {entries.map((project, index) => (
              <ProjectRow key={project.id} project={project} flipped={index % 2 === 1} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
