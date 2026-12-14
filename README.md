# CRAFT WEB — ホームページ制作サイト

まちの会社のためのホームページ制作「CRAFT WEB」のサービスサイトです。
制作サンプル（建設・電気工事／飲食店／車屋）3種類をあわせて公開しています。
すべて静的ファイル（HTML / CSS / JavaScript）で、サーバーなしでもブラウザで開けます。

- 公開URL: https://craftweb-sendai.github.io/craft-web/
- お問い合わせ: craftweb.sendai@gmail.com

## ファイル構成

```
├── index.html              サービスサイト本体（料金・サンプル・制作の流れ・お問い合わせ）
├── css/style.css
├── js/main.js
├── assets/                 画像（AI生成・圧縮済み）
└── samples/
    ├── kensetsu/index.html 制作サンプル① 建設・電気工事
    ├── inshoku/index.html  制作サンプル② 飲食店
    └── kurumaya/index.html 制作サンプル③ 車屋・整備
```

## 内容を変える場所

| 変えたいもの | 場所 |
| --- | --- |
| 屋号「CRAFT WEB」 | `index.html` の header / footer、`css/style.css` の色（`--accent` など） |
| 料金・プラン名 | `index.html` の `#price` セクション |
| 連絡先メールアドレス | `index.html` の `#contact`、`js/main.js` の `MAIL_TO` |
| 営業時間・対応エリア | `index.html` の `#contact` |
| サンプルの社名・住所・電話 | 各 `samples/*/index.html` |
| 色・フォント | 各 `style.css` 冒頭の `:root` の変数 |

## お問い合わせフォームについて

フォームは入力内容を整えて、`craftweb.sendai@gmail.com` 宛てのメール作成画面を開く方式（mailto）です。
サーバーや外部サービスを使わずに運用できます。
フォーム送信サービス（Formspree など）に切り替える場合は、`index.html` の `<form>` の `action` を差し替え、
`js/main.js` の送信処理を通常の送信に戻してください。

## 注意

制作サンプル3サイトに登場する会社名・店名・住所・電話番号・料金・在庫はすべて架空のもので、
実在の企業・店舗とは関係ありません。画像はすべてAIで生成したイメージです。
