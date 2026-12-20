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

`svelte-check` の型チェックはTypeScript 6までで、7からは `.svelte` 内の型検査ができませんでした。TypeScript 7.1のContent Mappersと[`@sveltejs/ts-content-mapper`](https://www.npmjs.com/package/@sveltejs/ts-content-mapper)により、TypeScript 7からの型チェックができるようになりました。

https://www.npmjs.com/package/@sveltejs/ts-content-mapper

## なぜこれまでTypeScript 6でなければ動かなかったのか

`.svelte` はTypeScriptではサポートされていない拡張子です。言語ツール側は[svelte2tsx](https://github.com/sveltejs/language-tools/tree/master/packages/svelte2tsx)でこれをTypeScriptに変換し、TypeScript 6のCompiler APIに渡して型を見ていました。`svelte-check` も同じ仕組みで動いています。

TypeScript 7はコンパイラをGoで書き直していて、言語ツールが頼っていたAPIはそのまま残っていません。7.0には変換済みソースを渡す暫定モードがありましたが、TypeScript 6が必要で、7だけでは `.svelte` を型チェックできませんでした。

## Content Mappersは何をするか

TypeScript 7.1は[Content Mapper](https://www.typescriptlang.org/docs/handbook/content-mappers/introduction.html)を追加しました。VueやAstro、Svelteのような別形式を、エディタ向けのVolarがすでにやっていた方法で、コンパイラへ接続する新たなサポートAPIです。

登録した拡張子のファイルがプログラムに入ると、APIが中身を仮想のTypeScriptとして変換します。そのTypeScript内でどの範囲が元ファイルのどの部分に当たるかの情報も返します。これによりエディタ上での型エラーやホバー、定義ジャンプは、その対応表を元に `.svelte` へ反映されます。

変換はTypeScriptの外で動くプロセスなので、`tsc` を動かす際には `--runExternalCode` が必要です。

## Svelte版Content Mapperがやっていること

`@sveltejs/ts-content-mapper` がそのSvelte版のContent Mapperライブラリです。

[パッケージのマニフェスト](https://github.com/sveltejs/language-tools/tree/master/packages/typescript-content-mapper)で `.svelte` を担当すると宣言し、中身の変換はsvelte2tsxが担当します。マッパー自身はTypeScriptを持たず、プロジェクトにある7.1以降でscriptを解析します。

[`svelte-check` 4.8.0](https://github.com/sveltejs/language-tools/pull/3219)以降からは、プロジェクトの `typescript` のバージョンが7.1以降ならこの仕組みを使うようになります。

## 設定方法

TypeScript 7.1をプロジェクトの `typescript` にする場合は、パッケージを入れて `tsconfig.json` に登録します。

```sh
npm install --save-dev typescript@^7.1 @sveltejs/ts-content-mapper
```

```json:tsconfig.json
{
  "contentMappers": [
    { "package": "@sveltejs/ts-content-mapper" },
  ]
}
```

パッケージ自体が `.svelte` の拡張子宣言をしているので、設定時の `extensions` は省略できます。`svelte-check` にはフラグなしで動作できます。

## 注意点

このライブラリは実験的であることに加えて以下の制約もあります。

- Svelte 5が必要
- SvelteKitの `+page.ts` や `+server.ts` は対象外なので、`load` などへ明示的な型注釈が必要

また、Svelteの設定がパッケージごとに違うモノレポでは、TypeScriptのプロジェクトも分ける必要があります。

## Svelteでもtsrsで速くできるか

[ANDPADの記事](https://tech.andpad.co.jp/entry/2026/11/30/100000)では、vue-tscをtsrsとVizeに置き換えて、Nuxtの型チェックを速くしています。Svelteでも、型チェッカーをtsrsへ替えるところまでは同じです。

tsrsはTypeScript 7のコンパイラをRustへ移植したもので、`tsc` の代わりになります。TypeScript 5/6がなく、tsrs 7.1以降だけのとき、`svelte-check` はこの経路を自動で使います。5や6が残っている場合は `svelte-check --tsgo` です。

```sh
npm install --save-dev svelte-check tsrs @sveltejs/ts-content-mapper
```

```json:tsconfig.json
{
  "contentMappers": [
    { "package": "@sveltejs/ts-content-mapper" }
  ]
}
```

`extensions` を省略できるのは、マッパーのpackage.jsonにある既定の拡張子を、登録が受け継ぐようになってからです。これはTypeScript 7.1のbetaのあと、[TypeScript#65047](https://github.com/microsoft/TypeScript/pull/65047)で入りました。tsrsは移植元のTypeScriptに追従します。`7.1.0-beta.tsrs9` までは継承がなく、省略すると `contentMapper.extensions` の型エラーになります。`7.1.0-rc.1` 以降は `tsc` と同じく省略できます。ANDPADの記事で `extensions` を書いているのは、当時のtsrsが `7.1.0-beta.tsrs2` だったためです。

Vueの記事との違いは変換側です。あちらはContent MapperもRust製のVizeに替えています。Svelteの `@sveltejs/ts-content-mapper` はNode上のsvelte2tsxのままです。速くなるのは型チェッカーで、`.svelte` の変換そのものがRustになるわけではありません。

`tsrs --runExternalCode --noEmit` だけでも型チェックは走ります。未使用のCSSとSvelteコンパイラ警告は `svelte-check` が足します。tsrs単体では出ません。

ANDPADの計測では、Content Mapperを揃えたまま型チェッカーだけをTypeScript 7.1からtsrsへ替えると約2.6倍でした。12.6倍は、vue-tscからVizeとtsrsへの一括置換の結果です。Svelteにはそのまま当てはまりません。診断の差は、実験的サポートの範囲です。

## 関連資料

- [Content Mapper APIの応用例～CSS Modules、言語ファイル～ by uhyo - Speaker Deck](https://speakerdeck.com/uhyo/content-mapper-api-no-ouyou-rei-css-modules-gengo-fairu)
- [TypeScript 7.1 の content mapper で、.vue も .astro も tsc だけで型チェックできる！ | ashunar0](https://ashunar0.dev/posts/typescript-content-mapper/)
- [5分でContent Mappersを完全に理解する by yamanoku - Speaker Deck](https://speakerdeck.com/yamanoku/understanding-content-mappers-in-5-min)