import { BearArt } from "./BearArt";

/** フッターや問い合わせ付近で使う、小さなアバター。 */
export function AvatarBadge({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`avatar-badge ${className}`}>
      <BearArt compact className="size-full" />
    </span>
  );
}
