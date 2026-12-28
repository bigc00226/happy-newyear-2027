import { SectionHeading } from "@/components/ui/SectionHeading";
import { WorksShowcase } from "@/components/ui/WorksShowcase";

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
      </div>
    </section>
  );
}
