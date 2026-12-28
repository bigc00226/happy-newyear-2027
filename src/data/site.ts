/**
 * サイト全体の設定。名前・URL・リンク先はすべてここ(または環境変数)で変更します。
 */
function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

/** 配色。dark = 夜の風景, light = 朝の風景 */
export type Theme = "dark" | "light";

export const siteConfig = {
  /** フッターとSEOメタデータに表示する名前 */
  name: "Love Apple",
  role: "システム & AI エンジニア",
  url: resolveSiteUrl(),
  title: "謹賀新年 2027 | 新しい年。新しい挑戦。新しい可能性。",
  description:
    "2027年 新年のご挨拶。CrowdWorksエンジニア部門第2位の活動実績と、Webサイト制作・Webシステム開発・AI開発・モバイルアプリ開発の制作実績をご紹介します。新しい挑戦を、一緒に始めませんか。",
  /** 初めて訪れた人に見せる配色。以降は、本人がヘッダーのスイッチで選んだ配色が優先されます。 */
  defaultTheme: "dark" as Theme,
  links: {
    works: "https://apple-works.vercel.app/",
    portfolio: "https://loveapple-portfolio.vercel.app/works",
    /** CrowdWorks の公開プロフィールとランキング */
    profile: "https://crowdworks.jp/public/employees/7102715",
    ranking: "https://crowdworks.jp/public/employees/7102715/ranking",
    /**
     * お問い合わせ先。未設定(null)の間、相談ボタンは「準備中」として無効表示されます。
     * .env.local の NEXT_PUBLIC_CONTACT_URL か、この値を直接書き換えてください。
     * 例: "https://example.com/contact" / "mailto:you@example.com"
     */
    contact: process.env.NEXT_PUBLIC_CONTACT_URL || (null as string | null),
  },
} as const;

export const navigation = [
  { href: "#greeting", label: "ご挨拶" },
  { href: "#achievements", label: "実績" },
  { href: "#challenge", label: "挑戦" },
  { href: "#works", label: "制作実績" },
] as const;
