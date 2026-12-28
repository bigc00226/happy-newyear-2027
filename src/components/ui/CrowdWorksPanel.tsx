import { AvatarBadge } from "@/components/avatar/AvatarBadge";
import { ActionLink } from "@/components/ui/ActionLink";
import { siteConfig } from "@/data/site";

/** 実績の根拠を、お客様自身がCrowdWorksで確かめられるようにする案内。 */
export function CrowdWorksPanel() {
  return (
    <div className="verify">
      <AvatarBadge className="size-20 sm:size-24" />
      <div>
        <h3 className="font-mincho text-[clamp(1.25rem,1.1rem+0.7vw,1.65rem)] leading-snug font-semibold text-snow">
          実際の順位を、CrowdWorksでご確認ください。
        </h3>
        <p className="mt-2.5 leading-relaxed text-ice">
          ランキングとプロフィールを、CrowdWorksのページで直接ご覧いただけます。
        </p>
      </div>
      <div className="verify__actions">
        <ActionLink href={siteConfig.links.ranking} variant="gold">
          ランキングを確認する
        </ActionLink>
        <ActionLink href={siteConfig.links.profile}>プロフィールを確認する</ActionLink>
      </div>
    </div>
  );
}
