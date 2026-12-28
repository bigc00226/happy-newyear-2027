import { ArrowUpRight } from "lucide-react";

type ActionLinkProps = {
  href: string;
  children: React.ReactNode;
  variant?: "gold" | "frost";
};

/** 外部サイトを新しいタブで開くボタン。 */
export function ActionLink({ href, children, variant = "frost" }: ActionLinkProps) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`action action--${variant}`}>
      <span>{children}</span>
      <ArrowUpRight aria-hidden className="action__icon size-[1.1em]" strokeWidth={1.6} />
      <span className="sr-only">(新しいタブで開きます)</span>
    </a>
  );
}
