import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { ProjectImage } from "./ProjectImage";

/** カード全体が詳細ページへのリンクになる、制作実績の1件。 */
export function ProjectCard({ project }: { project: Project }) {
  const details = [
    { term: "使用技術", value: project.technologies.join(" / ") },
    { term: "担当範囲", value: project.scope?.join("、") },
    { term: "解決した課題", value: project.solved },
  ].filter((detail) => detail.value);

  return (
    <article className="project-card">
      <ProjectImage image={project.image} sizes="(min-width: 1280px) 24rem, (min-width: 768px) 46vw, 92vw" />
      <div className="flex grow flex-col p-6">
        <p className="text-sm text-gold-light">{project.field}</p>
        <h3 className="mt-1.5 font-mincho text-[1.25rem] leading-snug font-semibold text-snow">
          <a href={project.href} target="_blank" rel="noopener noreferrer" className="project-card__link">
            {project.title}
            <span className="sr-only">(新しいタブで開きます)</span>
          </a>
        </h3>
        <p className="mt-3 text-[0.95rem] leading-relaxed text-ice">{project.summary}</p>
        <dl className="mt-5 grid gap-3 border-t border-white/12 pt-5 text-[0.9rem] leading-relaxed">
          {details.map(({ term, value }) => (
            <div key={term}>
              <dt className="text-[0.8rem] text-ice/80">{term}</dt>
              <dd className="text-snow">{value}</dd>
            </div>
          ))}
        </dl>
        <p aria-hidden className="project-card__more">
          制作の過程を見る
          <ArrowUpRight className="size-4" strokeWidth={1.6} />
        </p>
      </div>
    </article>
  );
}
