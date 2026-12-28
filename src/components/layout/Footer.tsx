import { AvatarBadge } from "@/components/avatar/AvatarBadge";
import { siteConfig } from "@/data/site";

const LINKS = [
  { href: siteConfig.links.works, label: "制作実績" },
  { href: siteConfig.links.profile, label: "CrowdWorksプロフィール" },
  { href: siteConfig.links.ranking, label: "CrowdWorksランキング" },
] as const;

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-midnight">
      <div className="shell grid gap-8 py-10 text-sm text-ice/85 lg:grid-cols-[1fr_auto] lg:items-center">
        <div className="flex items-center gap-4">
          <AvatarBadge className="size-12" />
          <p>
            <span lang="en" className="block font-display text-lg leading-snug text-snow">
              {siteConfig.name}
            </span>
            <span>{siteConfig.role}</span>
          </p>
        </div>
        <ul className="flex flex-col gap-x-8 sm:flex-row sm:flex-wrap">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="nav-link inline-block">
                {link.label}
                <span className="sr-only">(新しいタブで開きます)</span>
              </a>
            </li>
          ))}
        </ul>
        <p lang="en" className="lg:col-span-2">
          © 2027 {siteConfig.name}
        </p>
      </div>
    </footer>
  );
}
