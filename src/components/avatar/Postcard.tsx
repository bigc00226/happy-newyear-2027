import { siteConfig } from "@/data/site";
import { NewYearAvatar } from "./NewYearAvatar";

/** アバターが差出人の年賀状。 */
export function Postcard() {
  return (
    <figure className="postcard">
      <NewYearAvatar />
      <figcaption className="postcard__sender">
        <span className="postcard__date">令和九年 元旦</span>
        <span lang="en" className="postcard__name">
          {siteConfig.name}
        </span>
        <span className="postcard__role">{siteConfig.role}</span>
      </figcaption>
      <span aria-hidden className="hanko postcard__hanko">
        賀正
      </span>
    </figure>
  );
}
