/**
 * 制作実績データ。
 *
 * 追加するには、`projects` に1件分のオブジェクトを足すだけです。
 * 画像は /public/works/ に置き、`image.src` に "/works/ファイル名" を指定します。
 */
export type Project = {
  id: string;
  /** 分野 */
  field: string;
  title: string;
  summary: string;
  image?: { src: string; alt: string };
  technologies: readonly string[];
  /** 担当範囲。省略すると表示されません。 */
  scope?: readonly string[];
  /** 解決した課題 */
  solved: string;
  /** 詳細ページのURL */
  href: string;
};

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

const watch = (slug: string) => `https://apple-works.vercel.app/watch/${slug}`;

/** Apple-Works から抜粋した制作。内容は各動画ページの説明に基づいています。 */
export const projects: readonly Project[] = [
  {
    id: "sys-salon-booking",
    field: "システム開発",
    title: "美容室チェーン向け 予約・顧客管理システム",
    summary: "お客様のWeb予約と、スタッフの予約台帳。空き枠の計算から予約の登録までを一つにつなぎました。",
    image: { src: "/works/sys-salon-booking.webp", alt: "スタッフごとの予約が時間軸に並ぶ予約台帳の画面" },
    technologies: ["Next.js", "PostgreSQL"],
    solved: "同時に届いた予約の重複を、データベースの排他制約で防止。",
    href: watch("sys-salon-booking"),
  },
  {
    id: "app-takeout-order",
    field: "モバイルアプリ",
    title: "テイクアウト注文アプリ",
    summary: "アプリの注文が店舗の注文ボードに即時表示され、調理の状況がアプリに届きます。",
    image: { src: "/works/app-takeout-order.webp", alt: "店舗の注文ボードと、注文状況を表示するスマートフォンの画面" },
    technologies: ["React Native", "Expo", "Node.js"],
    solved: "埋まった受け取り枠を選べる問題と、調理の状況が届かない不具合を修正。",
    href: watch("app-takeout-order"),
  },
  {
    id: "ai-visual-inspection",
    field: "AI",
    title: "製造ラインの外観検査",
    summary: "良品の画像だけで学習し、キズ・欠け・印字かすれ・異物を見つける検査ステーション。",
    image: { src: "/works/ai-visual-inspection.webp", alt: "アルミキャップの異常箇所を赤く示した検査画面" },
    technologies: ["画像認識", "transformers.js", "Node.js"],
    solved: "製品の向きや照明の違いで、良品が不良と判定される問題を改善。",
    href: watch("ai-visual-inspection"),
  },
  {
    id: "ai-rag-knowledge",
    field: "AI",
    title: "社内ナレッジ RAG チャットボット",
    summary: "就業規則や経費精算規程から該当箇所を探し、根拠を示しながら答えるチャット。",
    image: { src: "/works/ai-rag-knowledge.webp", alt: "規程の該当箇所を根拠として表示するチャット画面" },
    technologies: ["RAG", "transformers.js", "Node.js"],
    solved: "言い換えで見つからない問題と、関係のない根拠を示す問題を改善。",
    href: watch("ai-rag-knowledge"),
  },
  {
    id: "sys-inventory-order",
    field: "システム開発",
    title: "食品卸の在庫・発注管理システム",
    summary: "出荷実績から安全在庫と発注点を計算し、仕入先ごとの発注書PDFの作成まで。",
    image: { src: "/works/sys-inventory-order.webp", alt: "商品ごとの発注提案が並ぶ在庫・発注管理の画面" },
    technologies: ["Node.js", "TypeScript", "PostgreSQL"],
    solved: "期限切れロットの引き当てと、バラとケースの取り違えを修正。",
    href: watch("sys-inventory-order"),
  },
  {
    id: "data-bq-dwh",
    field: "データ基盤",
    title: "業務データを集める BigQuery のデータ基盤",
    summary: "店舗とオンラインストアの業務データを毎朝集め、日次売上のレポートにつなげます。",
    image: { src: "/works/data-bq-dwh.webp", alt: "日次売上テーブルの詳細を表示した BigQuery の画面" },
    technologies: ["BigQuery", "SQL", "Python"],
    solved: "時刻の扱いの違いで、売上が翌日に計上される問題を修正。",
    href: watch("data-bq-dwh"),
  },
];

/** 一覧の下に添える注記 */
export const projectsNote = "掲載している6件は自主開発です。登場する会社・店舗・データは架空のものです。";
