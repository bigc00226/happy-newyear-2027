# New Year 2027 – A New Beginning, A New Challenge

2027年の新年の挨拶と、1年間の活動実績を伝える特別サイトです。

## 開発

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 本番ビルド
npm run lint
```

## 公開前に設定すること

| 内容 | 場所 |
| --- | --- |
| 相談の窓口 | `src/data/site.ts` の `links.profile`(クラウドワークスのプロフィール) |
| 相談の手順 | `src/data/consultation.ts`。画面写真は `public/contact/` へ。枠で囲むボタンの位置も同じファイルで指定します |
| 公開URL | 環境変数 `NEXT_PUBLIC_SITE_URL`。Vercel では未設定でも自動で解決されます |
| 表示名・リンク・SEO文言 | `src/data/site.ts` |
| 最初に見せる配色 | `src/data/site.ts` の `defaultTheme`。`"light"`(朝。現在の設定)か `"dark"`(夜)。訪問者がヘッダーのスイッチで選んだ配色は、その端末に保存され優先されます |
| 制作実績(Apple-Works の紹介文・件数・画像) | `src/data/projects.ts` の `showcase`。サイト側の本数が増えたら `asOf` の日付と一緒に更新 |

環境変数の見本は `.env.example` にあります。変更後は再ビルドが必要です。

## 構成

```
src/
  app/          ページ、SEO(metadata / OGP / sitemap / robots)、グローバルCSS
  data/         文言とデータ。内容の更新は基本的にここだけ
  components/
    atmosphere/ 背景グラデーションと、雪・金の粒子(Canvas)
    scene/      夜 → 夜明けの風景(画像レイヤーの合成)
    sections/   ページの各セクション
    ui/         ボタン、メダル、カードなど
  lib/          配色の切り替え(theme.ts)
public/scene/   風景の画像。`-night`・`-dawn`(暗い配色)と `-day`(明るい配色)は同じ構図の光違い
```

## 配色について

- 色は `src/app/globals.css` 冒頭の役割名(`ink` 文字、`soft` 補助文字、`accent` 金の文字、`page` 背景など)で指定しています。新しい部品にもこの名前を使うと、明暗の両方に自動で対応します。
- 使っていない配色の風景画像は、切り替えるまで読み込みません。

## 演出について

- 風景は、同じ構図の「夜」と「夜明け」の画像を重ね、スクロール量で透過させています。
- 雪は3層です。奥の2層は文字の後ろ、手前の1層だけ文字の前に描きます。処理落ちが続く端末では粒子を自動で減らします。
- 順位の数字は、途中で実際より上の順位が表示されないよう、大きい数字から実際の順位へ向かって動きます。
- OS の「視差効果を減らす」設定では、動きを止めた静的な表示に切り替わります。
