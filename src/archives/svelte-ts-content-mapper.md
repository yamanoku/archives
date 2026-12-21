---
title: '@sveltejs/ts-content-mapperでSvelteをTypeScript 7.1で型チェックする'
description: '@sveltejs/ts-content-mapperでSvelteをTypeScript 7.1で型チェックができるようになった話です'
date: 2026-12-21
author: yamanoku
source: qiita.com
category: tech
topic: frontend
noindex: true
---

`svelte-check` の型チェックはTypeScript 6までを前提としており、TypeScript 7では `.svelte` 内の型検査をそのまま行えませんでした。

TypeScript 7.1のContent Mappersと[`@sveltejs/ts-content-mapper`](https://www.npmjs.com/package/@sveltejs/ts-content-mapper)を使うことで、TypeScript 7系でも型チェックできるようになります。

https://www.npmjs.com/package/@sveltejs/ts-content-mapper

## なぜこれまでTypeScript 6でなければ動かなかったのか

`.svelte` はTypeScriptが標準で扱えない拡張子です。言語ツール側は[svelte2tsx](https://github.com/sveltejs/language-tools/tree/master/packages/svelte2tsx)でTypeScript相当のコードへ変換し、TypeScript 6のCompiler APIに渡して型検査していました。`svelte-check` も同じ仕組みです。

TypeScript 7はコンパイラをGoで書き直しており、従来の言語ツールが依存していたAPIはそのまま残っていません。7.0にも変換済みソースを渡す暫定的な経路はありましたが、TypeScript 6側の仕組みに頼る部分があり、7系単体では `.svelte` を十分に型チェックできませんでした。

## Content Mappersは何をするのか

TypeScript 7.1で導入された[Content Mappers](https://www.typescriptlang.org/docs/handbook/content-mappers/introduction.html)は、VueやAstro、Svelteのような独自拡張子をコンパイラへつなぐためのAPIです。エディタ領域でVolarが培ってきたアプローチに近い位置づけといえます。

対象拡張子のファイルが読み込まれると、マッパー側が中身を仮想のTypeScriptへ変換し、あわせて「変換後のどの範囲が元ファイルのどの位置に対応するか」というマッピング情報を返します。これにより、エディタ上の型エラーやホバー、定義ジャンプを `.svelte` 側の位置に正しく対応づけられます。

変換処理はTypeScript本体の外で動くため、`tsc` を直接実行する場合は `--runExternalCode` オプションが必要です。

## Svelte版Content Mappersの仕組み

`@sveltejs/ts-content-mapper` は、Svelte向けのContent Mappers実装です。

`.svelte` を扱うマッパーとしての宣言自体はライブラリ側で行い、中身をTypeScriptへ変換する処理は引き続きsvelte2tsxが担います。ライブラリ自体がTypeScriptを同梱するわけではなく、プロジェクト側の7.1以降と組み合わせてスクリプト部分を解析します。

[`svelte-check` 4.8.0](https://github.com/sveltejs/language-tools/pull/3219)以降では、プロジェクトの `typescript` が7.1以上の場合にこの経路が使われます。

## 設定方法

プロジェクトの `typescript` を7.1系にする場合は、パッケージをインストールして `tsconfig.json` に登録します。

```sh
npm install --save-dev typescript@^7.1 @sveltejs/ts-content-mapper
```

```json
{
  "contentMappers": [
    { "package": "@sveltejs/ts-content-mapper" },
  ]
}
```

パッケージ自体が `.svelte` の拡張子宣言をしているので、設定時の `extensions` は省略できます。`svelte-check` にはフラグなしで動作できます。

## Svelteでもtsrsで速くできるか

[Studio](https://zenn.dev/studio/articles/vue-typecheck-vize-tsrs)や[ANDPAD](https://tech.andpad.co.jp/entry/2026/11/30/100000)、[LIXIL](https://digital.lixil.com/tech/entry/2026/12/14/170000)のテック記事では、vue-tscを[tsrs](https://github.com/oxc-project/tsrs)と[Vize](https://vizejs.dev/ja/)に置き換えて、Vue.jsやNuxtの型チェックを速くしています。

tsrsはTypeScript 7系コンパイラをRustへ移植したもので、tsc の代替として使えます。TypeScript 6がなくtsrs 7.1以降のみがある環境では、`svelte-check` はこの経路を自動で選択します。TypeScript 6が残っている場合は `svelte-check --tsgo` を使います。

Vue.js・Nuxtの事例と異なるのは変換側の構成です。
それらの事例ではContent Mappers相当の変換もRust製のVizeへ寄せていますが、Svelteの `@sveltejs/ts-content-mapper` はNode.jsのsvelte2tsxのままです。そのため高速化しやすいのは型検査の部分であり、`.svelte` の変換自体をRust化されているわけではない点に注意です。

また、tsrs はあくまでTypeScriptコンパイラ（型検査）側の置き換えなので、未使用CSSの検出やSvelteコンパイラ由来の警告などは、引き続き svelte-check 側で担います。

## 注意点

このライブラリは実験的であることに加えて以下の制約もあります。

- Svelte 5が必要
- SvelteKitの `+page.ts` や `+server.ts` は対象外なので、`load` などへ明示的な型注釈が必要

また、Svelteの設定がパッケージごとに違うモノレポでは、TypeScriptのプロジェクトも分ける必要があります。

使用してみて不具合を見つけた場合は、[sveltejs/language-tools](https://github.com/sveltejs/language-tools/)にIssueとして報告しましょう。

## 関連資料

- [Content Mapper APIの応用例～CSS Modules、言語ファイル～ by uhyo - Speaker Deck](https://speakerdeck.com/uhyo/content-mapper-api-no-ouyou-rei-css-modules-gengo-fairu)
- [TypeScript 7.1 の content mapper で、.vue も .astro も tsc だけで型チェックできる！ | ashunar0](https://ashunar0.dev/posts/typescript-content-mapper/)
- [5分でContent Mappersを完全に理解する by yamanoku - Speaker Deck](https://speakerdeck.com/yamanoku/understanding-content-mappers-in-5-min)
