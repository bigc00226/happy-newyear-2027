/** Apple-Works の紹介。件数は asOf 時点のもの。サイト側が増えたらここを更新します。 */
export const showcase = {
  title: "Apple-Works",
  description:
    "デザインから実装・確認・公開まで。制作の一部始終を録画した、動画のポートフォリオです。画面とコードが形になっていく過程を、そのままご覧いただけます。",
  /** 配色ごとの画面。Apple-Works 側にも明暗の表示があるため、それぞれに合わせる */
  image: { src: "/works/apple-works.webp", alt: "Apple-Works のトップページ" },
  imageLight: { src: "/works/apple-works-light.webp", alt: "Apple-Works のトップページ" },
  totals: [
    { label: "制作動画", value: 104, unit: "本" },
    { label: "公開中のデモ", value: 13, unit: "件" },
  ],
  fields: [
    { label: "ウェブ制作", value: 40 },
    { label: "システム開発", value: 21 },
    { label: "AI", value: 17 },
    { label: "モバイルアプリ", value: 16 },
    { label: "データ基盤", value: 10 },
  ],
  asOf: "2026年12月28日時点",
} as const;
