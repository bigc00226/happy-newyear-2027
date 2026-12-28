import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";

type ActionLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "gold" | "frost" | "vermilion";
};

export function ActionLink({ href, children, variant = "frost" }: ActionLinkProps) {
  const external = /^https?:/.test(href);
  const Icon = href.startsWith("mailto:") ? Mail : ArrowUpRight;

  return (
    <a
      href={href}
      className={`action action--${variant}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span>{children}</span>
      <Icon aria-hidden className="action__icon size-[1.1em]" strokeWidth={1.6} />
      {external && <span className="sr-only">(新しいタブで開きます)</span>}
    </a>
  );
}

/** リンク先が未設定の間は、押せないことが分かる準備中表示になります。 */
export function ContactAction() {
  const { contact } = siteConfig.links;
  const label = "プロジェクトについて相談する";

  if (contact) {
    return (
      <ActionLink href={contact} variant="vermilion">
        {label}
      </ActionLink>
    );
  }

  return (
    <button type="button" disabled className="action action--pending">
      <span>{label}</span>
      <span className="action__status">準備中</span>
    </button>
  );
}
