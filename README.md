# SAKEDARUMA LP

SAKEDARUMAのランディングページです。静的HTML/CSS/JSのみで構成しているため、GitHub Pagesにそのまま公開できます。

## 公開方法

このリポジトリはGitHub ActionsでGitHub Pagesへデプロイする構成になっています。

1. このフォルダの中身をGitHubリポジトリへpush
2. GitHubの `Settings` → `Pages`
3. `Build and deployment` の `Source` を `GitHub Actions` に設定
4. `main` ブランチへpushすると自動で公開されます

## 楽天CTA

現在のCTAは楽天の商品ページURLです。

```txt
https://item.rakuten.co.jp/maisonmagma/mm-da/
```

商品ページURLを変更する場合は、`index.html` 内の上記URLを差し替えてください。

## Google Analytics

GA4の測定IDを取得したら、`index.html` の以下を差し替えてください。

```js
window.SAKEDARUMA_GA_ID = "G-XXXXXXXXXX";
```

`G-XXXXXXXXXX` のままなら、Google Analyticsタグは読み込まれません。IDを入れるとページビューと楽天CTAクリックイベントが計測されます。
