import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Zen_Kaku_Gothic_New, Zen_Old_Mincho } from "next/font/google";
import localFont from "next/font/local";
import { siteConfig } from "@/data/site";
import { themeColors, themeScript } from "@/lib/theme";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

// 日本語フォントは文字範囲ごとに分割配信されるため、プリロードはしない
const mincho = Zen_Old_Mincho({
  weight: ["400", "600"],
  variable: "--font-zen-mincho",
  display: "swap",
  preload: false,
});

const gothic = Zen_Kaku_Gothic_New({
  weight: ["400", "500"],
  variable: "--font-zen-gothic",
  display: "swap",
  preload: false,
});

// アバターの文字専用。必要な文字だけを抜き出した軽量版 (SIL OFL 1.1)
const maru = localFont({
  src: "./fonts/zen-maru-gothic-subset.woff2",
  weight: "900",
  variable: "--font-zen-maru",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: siteConfig.title,
  description: siteConfig.description,
  authors: [{ name: siteConfig.name, url: siteConfig.links.profile }],
  creator: siteConfig.name,
  keywords: [
    "Webサイト制作",
    "Webシステム開発",
    "AI開発",
    "モバイルアプリ開発",
    "Next.js",
    "フリーランスエンジニア",
    "CrowdWorks",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: "/",
    siteName: `${siteConfig.name} | 新年のご挨拶 2027`,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export const viewport: Viewport = {
  themeColor: themeColors[siteConfig.defaultTheme],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="ja"
      data-scene="night"
      data-theme={siteConfig.defaultTheme}
      suppressHydrationWarning
      className={`${bodoni.variable} ${mincho.variable} ${gothic.variable} ${maru.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <noscript>
          <style>{`.theme-switch{display:none!important}[data-reveal],[data-stage]{opacity:1!important;transform:none!important}[data-stage]{position:static!important}[data-pin]{height:auto!important}[data-pin-frame]{position:static!important;height:auto!important;overflow:visible!important}`}</style>
        </noscript>
        {children}
      </body>
    </html>
  );
}
