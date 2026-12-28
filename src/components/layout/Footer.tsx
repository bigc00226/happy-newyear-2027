import { AvatarBadge } from "@/components/avatar/AvatarBadge";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-midnight">
      <div className="shell flex flex-col gap-6 py-10 text-sm text-ice/80 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <AvatarBadge className="size-12" />
          <p>
            <span lang="en" className="block font-display text-lg leading-snug text-snow">
              {siteConfig.name}
            </span>
            <span>{siteConfig.role}</span>
          </p>
        </div>
        <p lang="en">© 2027 {siteConfig.name}</p>
      </div>
    </footer>
  );
}
