import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-midnight">
      <div className="shell flex flex-col gap-6 py-10 text-sm text-ice/80 sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span lang="en" className="font-display text-lg text-snow">
            {siteConfig.name}
          </span>
          <span className="ml-4">{siteConfig.role}</span>
        </p>
        <p lang="en">© 2027 {siteConfig.name}</p>
      </div>
    </footer>
  );
}
