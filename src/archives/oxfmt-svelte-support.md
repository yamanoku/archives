---
title: OxfmtのSvelteサポートがやってきた！
description: OxfmtネイティブでSvelteをサポートするようになった話です
date: 2026-12-24
author: yamanoku
source: qiita.com
category: tech
topic: frontend
noindex: true
---

RustのフロントエンドツールチェインシリーズのOxcによるフォーマットツール「[Oxfmt](https://oxc.rs/docs/guide/usage/formatter)」で `.svelte` をネイティブでフォーマットできるようになり、Vite+のv1.12.0でも使えるようになりました。設定不要で `vp fmt` によりSvelteファイルを整形してくれます。

## Oxfmt以外の `.svelte` をフォーマットツールについて

Oxfmtの紹介をする前に、これまで `.svelte` をフォーマットしてきたツールについて簡単に紹介します。

これまで `.svelte` をフォーマットしてきたツールはPrettier（[`prettier-plugin-svelte`](https://github.com/sveltejs/prettier-plugin-svelte)）です。PrettierプラグインはSvelteチームがメンテナンスしていて、[Svelte for VS Code](https://marketplace.visualstudio.com/items?itemName=svelte.svelte-vscode)にも含まれています。エディタのフォーマットも、中身はこのプラグインが使われています。

他にも[Biome](https://biomejs.dev/internals/language-support/)があります。こちらはv2.3から実験的に実装され、v2.4でパーサが改善されています。こちらは `html.experimentalFullSupportEnabled` を有効にする必要があります。

## 実験的サポートから、ネイティブ対応へ

Svelteファイルのフォーマットツールとして、この度Oxfmtが加わりました。

実験的サポートが入っていたのはv0.49.0からです。

https://github.com/oxc-project/oxc/pull/21700

その実装は同梱した `prettier-plugin-svelte` で、使うには次の2つが必要でした。

1. v5以降の `svelte`（`svelte/compiler`）をインストールする
2. 設定で `svelte: true` にする。未指定の `.svelte` はスキップされる

```ts:vite.config.ts
import { defineConfig } from "vite-plus";

export default defineConfig({
 fmt: {
   svelte: true,
 },
});
```

`<script>` 内のJavaScriptにはOxfmt自身が当たり、importの並び替えも使えられるようになっていました。

今年の12月21日にリリースされたOxfmtのv0.84.0では実験的サポートが外れて、`.svelte` は `prettier-plugin-svelte` ではなく、Rustの[oxc_formatter_htmlish](https://github.com/oxc-project/oxc/tree/main/crates/oxc_formatter_htmlish)によってフォーマットされるようになりました。

https://github.com/oxc-project/oxc/pull/31592

https://github.com/oxc-project/oxc/pull/31593

ネイティブ対応となったことにより、`fmt` の `svelte` オプションがなくても対象になり、追加のパッケージは要りません。

ただし、MDX内にSvelteコードフェンス（` ```svelte `）を使用する場合においては `prettier-plugin-svelte` と `svelte` パッケージが必要です。

## Svelteチームとの協力

このネイティブ実装の方針は、[oxfmt: Native Svelte formatter](https://github.com/oxc-project/oxc/issues/28266)のIssueにてSvelteチームのメンバーと協力して決めたものであることにも触れておきます。

11月、Rust製のSvelteツールチェイン「[rsvelte](https://github.com/baseballyama/rsvelte)」を作っている[baseballyama](https://github.com/baseballyama)さんから、そのフォーマッタをOxfmtの依存にできる、という協力の申し出がありました。rsvelteはSvelteリポジトリでも使われていて、Svelte organizationへ移してチームでメンテナンスする案もあったようです。

Oxfmtを実装する[VoidZero](https://voidzero.dev/)メンバーの[Yuji Sugiura](https://github.com/leaysgur)さんの返答は**フォーマッタ自体をOxfmt側に置きたい**というものでした。

Svelte以外にもHTML、Vue、Angularは同じhtmlishのパーサとレイアウトエンジンでフォーマットしており、そこに合流させられれば出力が揃います。Tailwind CSSのクラス並べ替えや埋め込み言語も、ほかの言語と同じ仕組みにしたい、という理由です。

Oxfmt側のパーサはrsvelteと共有できるかもしれない、という話も検討されています。ただし直接依存関係に入れると、Oxcのパーサーの重複でバイナリサイズが増加する可能性するかもしれません。

そのため、baseballyamaさんからは**rsvelteを独立したエコシステムにはしたくなく、長期的にはOxcの中に置きたい**という返事がありました。oxfmtとoxlintにはネイティブのプラグインがないので、SvelteのパーサがOxc側にあればrsvelteはそれを使える、という提案でした。

最終的に方針は次のようにまとまりました。

- Svelteチームの目的は、ユーザーに速いツールチェインを渡すこと。そのための実現方法にはこだわらない
- OxcがSvelteをネイティブ対応できるなら、Svelteチームはそれを支援する
- 最初の実装はOxc側で進めて、Svelteチームは仕様との互換、エッジケース、必要なら `prettier-plugin-svelte` の調整する

## Vite+ 1.12.0から同梱

そして12月24日にリリースされたVite+ 1.12.0は、同梱されているOxfmtをv0.83.0からv0.84.0にアップデートしました。[リリースノート](https://github.com/voidzero-dev/vite-plus/releases/tag/v1.12.0)にも、`.svelte` を `prettier-plugin-svelte` なしでOxfmt自身が整形する、と記載されています。

`vp fmt` と `vp check` は、プロジェクトに入れた `oxfmt` ではなく、Vite+のものを使います。v1.12.0以降は、`svelte: true` を書かなくても `.svelte` が整形されます。

## `fmt` の `svelte` オプション

Svelteのフォーマットに関する項目は[設定リファレンス](https://oxc.rs/docs/guide/usage/formatter/config-file-reference.html#svelte)にある3つで、`prettier-plugin-svelte` のものから引き継いだものです。既定のままにするならば変更は不要です。

- `allowShorthand`
  - 属性名と式が同じなら、`<input value={value} />` を `<input {value} />` にします
- `indentScriptAndStyle`
  - `<script>` と `<style>` の中を一段インデントします
- `sortOrder`
  - 既定は `options-scripts-markup-styles`
  - `<svelte:options>`、`<script>`、マークアップ、`<style>` の順
  - `none` は書いた順のままにします

## 置き換え前に見る差分

0.84.0には、表示が変わる既知の差分があります。`.svelte` のSVG `<text>` のなかで、`{#if}` のようなブロックが改行されると、Svelteはその改行を空白として描画します[^1]。

[^1]: [formatter: Diff with Prettier on Svelte blocks inside SVG `<text>` (adds a rendered space) · Issue #32157 · oxc-project/oxc](https://github.com/oxc-project/oxc/issues/32157)

この差分は報告後にクローズされていますが、1.12.0が同梱するのは修正前の0.84.0です。SVGのテキストを含むコンポーネントがあるなら、フォーマット差分を確認してください。

## 参考情報

- [oxlint v1.64.0 / oxfmt v0.49.0](https://github.com/oxc-project/oxc/releases/tag/apps_v1.64.0)
- [feat(oxfmt): Experimental .svelte support](https://github.com/oxc-project/oxc/pull/21700)
- [feat(formatter_htmlish): support `.svelte` files](https://github.com/oxc-project/oxc/pull/31592)
- [feat(oxfmt)!: format `.svelte` natively](https://github.com/oxc-project/oxc/pull/31593)
- [oxfmt: Native Svelte formatter](https://github.com/oxc-project/oxc/issues/28266)
- [vite-plus v1.12.0](https://github.com/voidzero-dev/vite-plus/releases/tag/v1.12.0)
- [Configuration file reference | Oxfmt](https://oxc.rs/docs/guide/usage/formatter/config-file-reference.html#svelte)
