# generateOgImageにまつわる仕様書

## 概要

```sh
.
|-- README.md ... 仕様書
|-- generateOgImage.mjs ... 実行ファイル
|-- checkAddedOgImages.mjs ... 追加記事のOG画像有無チェック
|-- template.html ... OGP画像用のテンプレートファイル
`-- lib/ ... ライブラリディレクトリ
    `-- tests/ ... テストディレクトリ
```

## 実行

リポジトリルートで:

```bash
npm run generateOgImage
```

## 挙動について

1. `src/archives` 配下のマークダウンファイルと `public/og-images` 配下の PNG を照合し、OG画像が未生成の記事を取得する
   - `index.md` と `404.md` は対象外
   - 未生成の記事が存在しない場合は処理を終了する
1. `puppeteer`を起動する
1. マークダウンファイルを配列として取得してくる
   1. マークダウンファイルのfrontmatterから`title`を取得する
   1. テンプレートファイル（`tools/ogp/template.html`）を開く
   1. `title`を`budoux`の`loadDefaultJapaneseParser()`でparseする
   1. テンプレートファイルの`<h1>`要素へparseされた`title`を挿入する
   1. スクリーンショットを撮る
   1. スクリーンショットを撮ったファイルについてをコンソールで表示する
1. `puppeteer`を終了する

## 使用するライブラリ

- budoux
  - さまざまなプラットフォームで読みやすいテキスト折り返し（改行）を行う
  - `tests/budoux.test.mjs`にてスナップショットテストを行っている
- gray-matter
  - マークダウンファイルのfrontmatterを取得する
  - `getPostTitle`で使用している
- puppeteer
  - OGP画像を生成するために使用する
  - `tests/puppeteer.test.mjs`で必要な挙動をテストしている
- Tailwind CSS
  - テンプレートファイルのスタイリングに使用する
  - CDN経由で読み込む

## テストについて

Node.jsのテストランナーを活用しています。

スナップショットテストを行うため `--experimental-test-snapshots` オプションを使用しています。v22.3.0以降で使用可能です。

## 追加記事のOG画像チェック

`archives-ci` の `prettier-archives` のあと、`og-image` ジョブが追加された記事に対応する PNG がコミットされているかを見る。追加がなければその場で成功する。ローカルでは:

```bash
npm run checkAddedOgImage
```

`BASE_SHA` と `HEAD_SHA`（または第1・第2引数）で比較範囲を指定する。未指定の `HEAD_SHA` は `HEAD`。

1. 比較範囲で `src/archives/` 直下に追加・リネームされた `.md` を取る
1. `index.md` と `404.md` は対象外
1. 対応する `public/og-images/<記事名>.png` が比較先のコミットに無ければ失敗する
1. 未生成なら `npm run generateOgImage` で作ってコミットする
