/**
 * 制作実績データ。
 *
 * 追加するには、下の `projects` に1件分のオブジェクトを足すだけです。
 * 画像は /public/works/ に置き、`image.src` に "/works/ファイル名" を指定します。
 *
 * {
 *   id: "reservation-system",
 *   title: "予約管理システム",
 *   summary: "どんなプロジェクトか",
 *   image: { src: "/works/reservation.webp", alt: "予約カレンダー画面" },
 *   technologies: ["Next.js", "PostgreSQL"],
 *   scope: ["要件定義", "設計", "実装"],
 *   solved: "どんな課題を、どう解決したか",
 *   href: "https://...",
 * }
 */
export type Project = {
  id: string;
  title: string;
  summary: string;
  image?: { src: string; alt: string };
  technologies: readonly string[];
  scope: readonly string[];
  solved: string;
  /** 詳細ページのURL。未設定ならリンクは表示されません。 */
  href?: string;
};

/** 実際の制作実績をここに追加します。 */
export const projects: readonly Project[] = [];

/**
 * 実績が未登録の間に表示する枠の数。1件でも登録すると枠は自動で消えます。
 * 0 にすると、ポートフォリオサイトへの案内だけが表示されます。
 */
export const placeholderCount = 1;
