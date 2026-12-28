/**
 * サイト全体の設定。名前・URL・リンク先はすべてここ(または環境変数)で変更します。
 */
function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

export const siteConfig = {
  /** フッターとSEOメタデータに表示する名前 */
  name: "Love Apple",
  role: "システム & AI エンジニア",
  url: resolveSiteUrl(),
  title: "HAPPY NEW YEAR 2027 | A New Year. A New Challenge. A New Possibility.",
  description:
    "2027年 新年のご挨拶。CrowdWorksエンジニア部門第2位の活動実績と、Webサイト制作・Webシステム開発・AI開発・モバイルアプリ開発のご紹介。新しい挑戦を、一緒に始めませんか。",
  links: {
    works: "https://apple-works.vercel.app/",
    profile: "https://loveapple-portfolio.vercel.app/works",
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
  { href: "#services", label: "サービス" },
  { href: "#works", label: "制作実績" },
] as const;
