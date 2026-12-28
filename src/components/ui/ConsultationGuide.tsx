import { consultationNote, consultationSteps, type ConsultationScreen } from "@/data/consultation";
import { siteConfig } from "@/data/site";
import { ActionLink } from "./ActionLink";
import { BrowserFrame } from "./BrowserFrame";
import { ProjectImage } from "./ProjectImage";

/** 画面写真に、押すボタンを囲む枠を重ねる。位置は割合に直すため、表示幅が変わってもずれない。 */
function Screen({ screen, sizes, className }: { screen: ConsultationScreen; sizes: string; className: string }) {
  const { width, height, button } = screen;
  return (
    <span className={`block ${className}`} style={{ "--aspect": `${width} / ${height}` } as React.CSSProperties}>
      <ProjectImage image={screen} sizes={sizes}>
        <span
          aria-hidden
          className="guide-screen__spot"
          style={{
            left: `${(button.left / width) * 100}%`,
            top: `${(button.top / height) * 100}%`,
            width: `${(button.width / width) * 100}%`,
            height: `${(button.height / height) * 100}%`,
          }}
        />
      </ProjectImage>
    </span>
  );
}

/** クラウドワークスで相談するまでの手順を、実際の画面で案内する。 */
export function ConsultationGuide() {
  const { profile } = siteConfig.links;
  return (
    <div className="guide">
      <h3 className="font-mincho text-[clamp(1.5rem,1.2rem+1.4vw,2.1rem)] leading-snug font-semibold text-ink">
        ご相談の流れ
      </h3>
      <ol className="mt-8 lg:mt-10">
        {consultationSteps.map((step, index) => (
          <li key={step.id} className="guide__step">
            <div>
              <h4 className="flex items-baseline gap-3.5 font-mincho text-[clamp(1.1rem,0.4rem+3.1vw,1.3rem)] leading-snug font-semibold text-ink">
                <span className="font-display text-[2.4rem] leading-none text-accent">{index + 1}</span>
                <span>
                  {step.title.map((phrase) => (
                    <span key={phrase} className="inline-block">
                      {phrase}
                    </span>
                  ))}
                </span>
              </h4>
              <p className="mt-4 leading-loose text-soft">{step.description}</p>
              {step.fields && (
                <dl className="mt-5 grid gap-3.5 border-t border-line pt-5 text-[0.95rem] leading-relaxed">
                  {step.fields.map((field) => (
                    <div key={field.label}>
                      <dt className="font-medium text-ink">
                        {field.label}
                        <span className="ml-2 text-[0.8rem] font-normal text-accent">
                          {field.required ? "必須" : "任意"}
                        </span>
                      </dt>
                      <dd className="text-soft">{field.note}</dd>
                    </div>
                  ))}
                </dl>
              )}
              {index === 0 && (
                <div className="mt-6 grid sm:inline-grid">
                  <ActionLink href={profile}>マイプロフィールを開く</ActionLink>
                </div>
              )}
            </div>
            <BrowserFrame href={profile} label="クラウドワークスのマイプロフィールを開く">
              <Screen screen={step.screen} sizes="(min-width: 1024px) 46rem, 88vw" className="max-sm:hidden" />
              <Screen screen={step.narrowScreen} sizes="88vw" className="sm:hidden" />
            </BrowserFrame>
          </li>
        ))}
      </ol>
      <p className="mt-8 border-t border-line pt-5 text-sm leading-relaxed text-soft">{consultationNote}</p>
    </div>
  );
}
