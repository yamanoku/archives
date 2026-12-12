---
title: 'Vue RouterのNavigation APIサポートと最近のフレームワーク対応状況'
description: 'Vue RouterのNavigation APIサポートと最近のフレームワーク対応状況について紹介します。'
author: yamanoku
date: 2026-12-12
source: zenn.com
category: tech
topic: frontend
noindex: true
---

## History APIの後継API、Navigation API

Vue RouterのHTML5モードは、`createWebHistory()` がHistory APIの `pushState` と `popstate` をラップする形でページ遷移の履歴管理をしていました。

https://router.vuejs.org/guide/essentials/history-mode.html

しかしHistory APIにはデバイスごとでの挙動の違いや扱いづらい点がありました。その欠点を補った新たなAPIの[Navigation API](https://developer.mozilla.org/ja/docs/Web/API/Navigation_API)が登場しました。ナビゲーションの開始や傍受、履歴エントリを、SPAの遷移として扱えるWeb APIです。2026年1月には[Baseline Newly Available](https://web-platform-dx.github.io/web-features-explorer/features/navigation)となっており、最新のモダンブラウザであれば動作できます。

12/11にリリースされた[Vue Router 5.7.0](https://github.com/vuejs/router/releases/tag/v5.7.0)では、このAPIを履歴実装に使う `createNavigationHistory()` がExperimentalとして入りました。

https://github.com/vuejs/router/pull/2999

5.7.0はv6前の最後のminorアップデートとされていて、リリース告知でも実験的なNavigation API対応が挙げられています。

https://x.com/posva/status/2131069242925633751

今回はこの `createNavigationHistory()` がどう動作して、どこまで `createWebHistory()` と同じように扱えるのか、現時点での実装とE2Eテスト観点から紹介します。

## `createNavigationHistory` とは何か

`vue-router/experimental` からexportされる履歴操作アダプタで `createRouter()` に設定できます。

```ts
import { createRouter, createWebHistory, type RouterHistory } from 'vue-router';
import { createNavigationHistory } from 'vue-router/experimental';

const history = (
  'navigation' in window ? createNavigationHistory() : createWebHistory()
) as RouterHistory;

export const router = createRouter({
  history,
});
```

戻り値の型は `EXPERIMENTAL_RouterHistory` です。

https://github.com/vuejs/router/blob/v5.7.0/packages/router/src/history/common.ts#L150-L159

安定版の `RouterHistory` が持つ `base` と `state` を持たないため、上の例では `as RouterHistory` として型キャストしています。`experimental_createRouter()` なら、この型をそのまま受け取れます。

ソースには、次のルールが書かれています。

- ルーターが使う面だけを実装する
- `router.push()` に渡した `state` は `navigation.currentEntry.getState()` へ
- `window.history.state` は `null` となる
- ほかのエントリは `navigation.entries()` より確認する
- Navigation APIが無いブラウザは非対応なので、`createWebHistory()` へフォールバックする
- `base` に `#` は含められない
  - ハッシュモードは `createWebHashHistory()` からしか使えない
  - `base` の初期値は `createWebHistory()` と同じく、引数が無ければ `<base>` 要素か `/` です。

https://github.com/vuejs/router/blob/v5.7.0/packages/router/src/history/navigation.ts

## 基本的な挙動

E2E上では、次の挙動がテストされています。

- [`push` と `replace`、ブラウザの戻る・進む、`router.go()`、および `<RouterLink>` のクリック](https://github.com/vuejs/router/blob/v5.7.0/packages/router/e2e/specs/navigation-history.spec.ts#L29-L50)
- [リロード後も、Navigation API側のエントリの `state` が残る](https://github.com/vuejs/router/blob/v5.7.0/packages/router/e2e/specs/navigation-history.spec.ts#L52-L67)
- [戻る操作をナビゲーションガードが拒否したとき、URLを前へ戻す](https://github.com/vuejs/router/blob/v5.7.0/packages/router/e2e/specs/navigation-history.spec.ts#L69-L97)
- [`#bottom-link` のようなフラグメントだけの遷移](https://github.com/vuejs/router/blob/v5.7.0/packages/router/e2e/specs/navigation-history.spec.ts#L99-L106)
- [履歴ごとのスクロール位置の復元](https://github.com/vuejs/router/blob/v5.7.0/packages/router/e2e/specs/navigation-history.spec.ts#L108-L126)

stateの置き場所だけ、History APIと違う点があります。`{ path: '/foo', state: { a: 1 } }` のように渡した値は `navigation.currentEntry.getState()` から読めます。

## `createWebHistory` との違い

`createNavigationHistory()` と、これまで使われてきた `createWebHistory()` との違いをまとめます。

|                      | `createWebHistory`                    | `createNavigationHistory`                                       |
| -------------------- | ------------------------------------- | --------------------------------------------------------------- |
| Web API              | History API                           | Navigation API                                                  |
| stateの場所          | `history.state`                       | `navigation.currentEntry.getState()`。`history.state` は `null` |
| ハッシュルーティング | `createWebHashHistory()` で使用できる | 使用できない                                                    |

ルーターから呼ぶ `push` や `replace`、`go` は同じ動作を実現していますが、内部のAPI処理は異なります。

| 操作                             | `createWebHistory`                                        | `createNavigationHistory`                                                                   |
| -------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| `push`                           | 現在のエントリに `forward` を書いてから `pushState`       | `navigate()` に `history: 'push'`                                                           |
| `replace`                        | `replaceState`。`position` は維持                         | URLが変わるなら `history: 'replace'`。<br>同じURLで `state` だけなら `updateCurrentEntry()` |
| `go`                             | 常に `history.go()`                                       | 同一オリジンの履歴内は `traverseTo()`。<br>範囲外と `go(0)` は `history.go()`               |
| ブラウザの戻る・進む             | `popstate`                                                | `currententrychange`                                                                        |
| ハッシュだけ                     | `state` の無い `popstate` を受け、`replace` で付け直す    | `hashChange`                                                                                |
| 失敗                             | `pushState` が例外なら `location.assign()` か `replace()` | `committed` が `AbortError` 以外なら `location.assign()` か `replace()`                     |
| ナビゲーションガード拒否時の復元 | `popstate` を一時停止                                     | 対象エントリの `key` で一時停止                                                             |

ナビゲーションガード拒否時の復元については、`go(delta, false)` によって移動処理を一時停止している間に別のナビゲーションが発生すると、URLとルーターとの状態がずれてしまうというコメントがあります。WebKitでは中断され、ChromiumとFirefoxでは遅れてコミットされ、ブラウザ間で挙動が一致しないため現在はpause/resumeで擬似的に対処していると書かれています。

https://github.com/vuejs/router/blob/v5.7.0/packages/router/src/history/navigation.ts#L54-L59

## フォーカス・スクロール管理はルーター側に委ねる

Navigation APIの `NavigateEvent.intercept()` は、遷移後のフォーカスのリセット処理やスクロールの復元を自動で行います。一方で `createNavigationHistory()` は、双方の設定を `manual` としています。コメントには「スクロールとフォーカスはルーターが扱う」と書かれています。

https://github.com/vuejs/router/blob/v5.7.0/packages/router/src/history/navigation.ts#L127-L128

スクリーンリーダーへページ遷移を伝えることや遷移先へフォーカスを移すこと、スクロール位置の復元など、これまで通りアプリケーション側で独自で制御する必要があります。

## 注意点

`createNavigationHistory()` は**Experimental**です。今のAPIは、形と挙動にまだ変更の余地があります。本番で扱うのは控えた方が良いでしょう。

`history.state` を直接読んでいるコードは、この履歴実装では値を取れません。Vue Router自身が載せる状態は、Navigation API側への履歴とされるためです。

## ほかフレームワークでの対応状況

2026/12/12時点で各フレームワークのNavigation API対応状況をまとめます。

| フレームワーク | Navigation APIの対応状況                                            |
| -------------- | ------------------------------------------------------------------- |
| Angular        | `withExperimentalPlatformNavigation()` として実装                   |
| Remix 3        | クライアント側の遷移実装で使用中。                                  |
| React Router   | 議論のみ。本体の履歴実装には未採用                                  |
| Next.js        | 履歴の更新はHistory APIのまま。取りこぼした戻る操作の検知にだけ使用 |
| SvelteKit      | 2022年に将来の採用へ言及。履歴の実装はHistory APIのまま             |
| Nuxt           | 未定。独自対応は見当たらない                                        |

### Angular

Angularはv21.1から、`withExperimentalPlatformNavigation()` をExperimentalとして公開しています。

https://angular.dev/api/router/withExperimentalPlatformNavigation

`provideRouter()` に渡すと、ロケーション戦略がNavigation APIになります。プレーンな `<a>` をルーターが横取りしてSPA遷移にできること、スクロールとフォーカスを `manual` と `after-transition` で選べることが利点として挙げられています。`focusReset` は、この機能を有効にしたときだけ効きます。

[atscott](https://github.com/atscott)氏は2026年9月に、experimentalの次はdev previewへ上げると[Issue](https://github.com/angular/angular/issues/53321#issuecomment-5542886964)に書いています。この記事の執筆時点の公開ドキュメントは、まだExperimentalのままです。

### Remix

ここでのRemixは、React Routerへ統合されたかつてのRemixではなく、ゼロベースで作り直されたRemix 3を差します。

`remix@3.0.0-beta.6` の `packages/ui/src/runtime/navigation.ts` は、`window.navigation.navigate()` と `navigate` イベントでフレーム遷移を駆動しています。`navigate()` の `Promise` は、Navigation APIの遷移が終わると完了します。

https://github.com/remix-run/remix/blob/remix@3.0.0-beta.6/packages/ui/src/runtime/navigation.ts

同じファイルには、Safari向けの回避が残っています。サブドメインへの遷移で `canIntercept` が真になること、履歴の走査で `destination.getState()` が `null` になること、2026年8月時点では `precommitHandler` が無いことです。

https://github.com/remix-run/remix/blob/remix@3.0.0-beta.6/packages/ui/src/runtime/navigation.ts#L106-L109

https://github.com/remix-run/remix/blob/remix@3.0.0-beta.6/packages/ui/src/runtime/navigation.ts#L267-L268

https://github.com/remix-run/remix/blob/remix@3.0.0-beta.6/packages/ui/src/runtime/navigation.ts#L183

2026年8月のIssueでは、Navigation APIを使用しているため、`window.navigation` が無い環境のフォールバックとしてHistory API版を試作する、と書かれています。

https://github.com/remix-run/remix/issues/11749

### React Router

React Router本体への提案は、[2023年11月からのDiscussion](https://github.com/remix-run/react-router/discussions/11046)にあります。[ryanflorence](https://github.com/ryanflorence)氏は2024年2月に、実用的になった時点で使う、と書いています。[brophdawg11](https://github.com/brophdawg11)氏は2024年10月に、Safariへ入るまでは本腰を入れにくい、両方の実装を配るとコードが膨らむ、と書かれていました。

2026年12月現在、SafariではNavigation APIはすでに対応されていますが「Remix 3で使ってみて不具合が残っている」というbrophdawg11氏の返信が最新のステータスとなっています。

### Next.js

2023年8月に、当時のコラボレータである[dvoytenko](https://github.com/dvoytenko)氏が、`window.navigation` があるブラウザだけで実験的なルーター実装を使う提案を出しています。

https://github.com/vercel/next.js/discussions/54011

canary版でのApp Routerは、履歴の追加と置換を `history.pushState` と `history.replaceState` で行い、戻る・進むは `popstate` で受けています。その書き込みの直前には、`Use Navigation API if available` というTODOコメントが残っています。

https://github.com/vercel/next.js/blob/2b11162c804dbff92b5b9e8314ff9de3a3994258/packages/next/src/client/components/app-router.tsx#L133

外から `pushState` されたときも、Navigation APIがあるなら `navigation.navigate()` を使うよう警告したい、というTODOコメントも残されています。

https://github.com/vercel/next.js/blob/2b11162c804dbff92b5b9e8314ff9de3a3994258/packages/next/src/client/components/app-router.tsx#L383-L384

一方で、ハイドレーション前に戻る・進むが発生したかを見る処理においては、`navigation.activation` と `navigation.currentEntry` の `key` を比べています。ルーターそのものをNavigation APIへ載せ替える実装ではありません。

https://github.com/vercel/next.js/blob/2b11162c804dbff92b5b9e8314ff9de3a3994258/packages/next/src/client/components/app-router.tsx#L58-L78

### SvelteKit

[Rich Harris](https://github.com/Rich-Harris)氏は2022年7月のIssueで、履歴のstateは不変にしたい、Navigation APIはいずれ採用したい、と書いています。

https://github.com/sveltejs/kit/issues/5478

しかし、そのIssueは2026年8月にクローズとなりました。クローズされた理由は、[`$page.state` とページ離脱時の状態をキャプチャするスナップショットヘルパーが実装されたため](https://github.com/sveltejs/kit/issues/5478#issuecomment-1911758201)です。

Svelteのコアチームは今現在Navigation APIを採用することに消極的です。古いブラウザに対応しているSvelteKitユーザーがまだ十分に多いため、SvelteKit 3では現実的に変更できないと考えています。一方で、SvelteKit 4が出るときに間違いなく採用したいと語っています。

https://github.com/sveltejs/kit/issues/5277#issuecomment-4055076601

### Nuxt

Nuxtのクライアント遷移はVue Routerを扱っています。`createNavigationHistory()` をNuxtが既定で有効にするものは現在見られませんでした。

## まとめ

Vue Router 5.7.0から履歴管理にNavigation APIを扱う `createNavigationHistory()` が実験的に加わりました。`push` や `replace`、戻る・進む、フラグメント、エントリ単位のスクロール復元は、これまでのHistory APIと同様に動作しています。明確な違いは、履歴の状態の置き場所と、Navigation APIが無い環境では動作しない点です。自分のVue.jsプロジェクトでも試験的に `createNavigationHistory()` を使ってみています。

https://github.com/yamanoku/vue_portfolio_template/pull/2950

[@posva](https://github.com/posva)氏は、ルーター全体をNavigation APIへ寄せるPRは範囲が広すぎるとして見送り、今回の `createNavigationHistory()` の手法を採ったと書かれています。いまはまだBaselineのNewly Availableであり、Safari 2025では未対応だとしています。ですが来年の2027年末には広く使えるようになって、2028年の初めには既定のものとなるかもしれないと述べています。

https://github.com/vuejs/router/pull/2551#issuecomment-7583052025

Navigation APIはInteropというブラウザ間でのWeb標準の相互運用性を向上するプロジェクトにて2025、2026年に対象となっており、前述したとおり最新のモダンブラウザであれば動作できます。ですが各フレームワークのフィードバックにもあったように、一部動作で齟齬があるブラウザもあります。

ほかのフレームワークも、Experimentalとしての提供や一部APIを使ってみるもの、プロダクションコードとして使っているもの、議論のままのものに分かれています。

まだまだ不安定なAPIではありますが、従来のHistory APIよりも優れた点も多いため、ルーティングライブラリという形でなく範囲を小さく積極的に使っていき、問題があればフィードバックをしていくのが必要だと思います。引き続きNavigation APIとそれを用いたライブラリの動向を追っていき、開発に役立てていきたいです。
