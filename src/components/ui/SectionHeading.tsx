import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  id: string;
  title: React.ReactNode;
  subtitle?: string;
  className?: string;
};

export function SectionHeading({ id, title, subtitle, className = "" }: SectionHeadingProps) {
  return (
    <Reveal className={className}>
      <h2 id={id} lang="en" className="display-heading">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-6 font-mincho text-[clamp(1.05rem,0.95rem+0.5vw,1.4rem)] leading-relaxed text-ice">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}
