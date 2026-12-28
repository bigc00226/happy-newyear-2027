import { ArrowUpRight } from "lucide-react";

type BrowserFrameProps = {
  href: string;
  /** 読み上げ用のリンク名 */
  label: string;
  children: React.ReactNode;
};

/** ブラウザーの枠に入れた画面写真。どこを押しても、そのページが新しいタブで開く。 */
export function BrowserFrame({ href, label, children }: BrowserFrameProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="browser-frame"
      aria-label={`${label}(新しいタブで開きます)`}
    >
      <span aria-hidden className="browser-frame__bar">
        <span className="browser-frame__address">{new URL(href).host}</span>
        <ArrowUpRight className="size-4" strokeWidth={1.6} />
      </span>
      {children}
    </a>
  );
}
