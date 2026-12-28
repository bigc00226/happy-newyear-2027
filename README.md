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
| お問い合わせ先 | 環境変数 `NEXT_PUBLIC_CONTACT_URL`(URL または `mailto:`)。未設定の間、相談ボタンは「準備中」になります |
| 公開URL | 環境変数 `NEXT_PUBLIC_SITE_URL`。Vercel では未設定でも自動で解決されます |
| 表示名・リンク・SEO文言 | `src/data/site.ts` |
| 制作実績 | `src/data/projects.ts` の `projects` に追加。画像は `public/works/` へ |
| Apple-Works の件数 | `src/data/projects.ts` の `showcase`。サイト側の本数が増えたら `asOf` の日付と一緒に更新 |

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
public/scene/   風景の画像。`-night` と `-dawn` は同じ構図の光違い
```

## 演出について

- 風景は、同じ構図の「夜」と「夜明け」の画像を重ね、スクロール量で透過させています。
- 雪は3層です。奥の2層は文字の後ろ、手前の1層だけ文字の前に描きます。処理落ちが続く端末では粒子を自動で減らします。
- 順位の数字は、途中で実際より上の順位が表示されないよう、大きい数字から実際の順位へ向かって動きます。
- OS の「視差効果を減らす」設定では、動きを止めた静的な表示に切り替わります。
