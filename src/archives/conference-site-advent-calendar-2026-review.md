---
title: やまのくの技術カンファレンスサイト探訪 Advent Calendar 2026の総括
description: やまのくの技術カンファレンスサイト探訪 Advent Calendar 2026の全25サイトを総括した振り返りです
date: 2026-12-26
author: yamanoku
source: weblog.yamanoku.net
category: retrospective
topic: frontend
noindex: true
---

![記事サムネイル](https://weblog.yamanoku.net/note-images/4ad42732-342a-475f-991b-47cc64bef5c7)

これは2026年12月1日から25日まで、ひとりアドベントカレンダーとして企画した「[やまのくの技術カンファレンスサイト探訪 Advent Calendar 2026](https://weblog.yamanoku.net/%E3%82%84%E3%81%BE%E3%81%AE%E3%81%8F%E3%81%AE%E6%8A%80%E8%A1%93%E3%82%AB%E3%83%B3%E3%83%95%E3%82%A1%E3%83%AC%E3%83%B3%E3%82%B9%E3%82%B5%E3%82%A4%E3%83%88%E6%8E%A2%E8%A8%AA_Advent_Calendar_2026)」に関する振り返り記事です。

このアドベントカレンダーは、今年開催された国内の技術カンファレンスの中から25のWebサイトを1日1サイトずつ訪問し、ページ構成やデザイン、採用技術、各サイトならではの工夫を紹介してきました。Webフロントエンド、バックエンド言語、ネイティブアプリ、SRE、アクセシビリティ、キャリアなど、幅広いカンファレンスサイトを巡ってみると、それぞれの文化や運営の想いがWebサイトのかたちに表れてました。

この記事では、全25日分の公開記事で確認できた内容をもとに、以下の3つの視点から全体の傾向をまとめてみます。

1. ページ構成の傾向
2. Webサイトの採用技術・ホスティングの傾向
3. サイト固有の特徴的なもの

## 1. ページ構成の傾向

全25サイトのページ構成を整理すると、TOPページ1枚にすべての情報を収める「1ページ完結型」と、目的別にページを分ける「複数ページ型」に大きく分かれました。

| 分類                                     | サイト数 |
| ---------------------------------------- | -------: |
| 1ページ完結型（TOPページのみ）           |  6サイト |
| 少ページ型（2〜4ページ／系統）           |  9サイト |
| 中規模型（5〜7ページ／系統・複数ページ） |  6サイト |
| 多ページ型（10ページ前後・配下多数）     |  4サイト |

### 1ページ完結型と複数ページ型の使い分け

#### 1ページ完結型

[SRE Kaigi 2026](https://2026.srekaigi.net/)、[YAPC::Tokyo 2026](https://yapcjapan.org/2026tokyo/)、[try! Swift Tokyo 2026](https://tryswift.jp/2026/)、[フロントエンドカンファレンス名古屋 2026](https://nagoya.fec.or.jp/2026/)、[PHPerKaigi 2026](https://phperkaigi.jp/2026/)、[きのこカンファレンス2026](https://kinoko-conf.dev/index.html)の6サイトは、1ページ内に開催概要・タイムテーブル・スポンサー・スタッフなどのセクションを縦に並べる構成です。情報を一覧しやすく、ファーストビューからフッターまで一貫した世界観を味わえます。

#### 複数ページ型

ほかカンファレンスは1ページのみで完結させず、タイムテーブルやスピーカー詳細、スポンサー、当日案内、会場アクセス、お知らせ、行動規範などを個別ページに分ける構成です。

[Kaigi on Rails 2026](https://kaigionrails.org/2026/)、[PyCon JP 2026](https://2026.pycon.jp/ja)、[RubyKaigi 2026](https://rubykaigi.org/2026/)、[Vue Fes Japan 2026](https://vuefes.jp/2026/)といった大規模・複数日開催のカンファレンスでは、観光案内やサイドイベント、スポンサー向けの案内、グラフィック素材などを含めた多ページ構成になっていました。

#### よく見られた共通コンテンツ

タイムテーブル／Schedule、スピーカー／登壇者、スポンサー、スタッフ、会場・アクセス、お知らせ／News、行動規範は多くのサイトで用意されていました。

また、ジョブボード専用ページを設けたり、過去開催サイトへのリンクを残しているサイトも多く見られました。

### 外部サービスや公式アプリとの役割分担

すべての機能を公式サイト単体で抱え込まず、外部サービスと上手に連携しているサイトも目立ちました。

#### fortee との連携

[フロントエンドカンファレンス東京 2026](https://tokyo.fec.or.jp/2026/)ではタイムテーブルやチケット購入を fortee 側へ案内しています。

[iOSDC Japan 2026](https://iosdc.jp/2026/)と[PHPerKaigi 2026](https://phperkaigi.jp/2026/)では、お知らせ・スポンサー・スタッフ一覧のデータを fortee の API から読み込んで公式サイト上に組み立てる仕組みを採用しています。

#### その他の連携・分離

[Go Conference 2026](https://gocon.jp/2026/)は Sessionize API からタイムテーブルデータを定期同期しており、[フロントエンドカンファレンス名古屋 2026](https://nagoya.fec.or.jp/2026/)はタイムテーブル・チケットを外部サイトへ案内しています。

スポンサー向けの資料は各サイト、Google Docsで共有することが多い中で、[フロントエンド・PHPカンファレンス北海道 2026](https://frontend-php-con.hokkaido.jp/)では行動規範とプライバシーポリシーを Gist で公開しています。

[Kaigi on Rails 2026](https://kaigionrails.org/2026/)や[DroidKaigi 2026](https://2026.droidkaigi.jp/)では、Webサイトとは別に公式カンファレンスアプリが提供されています。

### モーダルによる詳細表示の傾向

1ページ完結型や少ページ型のサイトを中心に、画面遷移をせずに情報を確認できるモーダルUIの活用が見られました。

#### セッション詳細モーダル

- [SRE Kaigi 2026](https://2026.srekaigi.net/)（URLが `#timetable?session-hall-1035` のように変化し、直リンク共有にも対応）
- [try! Swift Tokyo 2026](https://tryswift.jp/2026/)（スピーカー・セッション詳細、URLは不変）
- [FlutterKaigi 2026](https://2026.flutterkaigi.jp/)（セッション詳細）

#### スポンサー詳細モーダル

企業ロゴを押すとロゴ・URL・SNS・紹介文をモーダル表示されました。

- [iOSDC Japan 2026](https://iosdc.jp/2026/)
- [PHPerKaigi 2026](https://phperkaigi.jp/2026/)

## 2. Webサイトの採用技術・ホスティングの傾向

公開記事内で確認できた技術スタックを分類すると、静的サイト生成（SSG）や静的エクスポートを軸にしながら、実に多彩なフレームワークや言語が選ばれていました。

### フレームワーク・静的サイトジェネレーターの内訳

| 採用技術             | サイト数 | 該当サイト                                                                                               |
| -------------------- | -------: | -------------------------------------------------------------------------------------------------------- |
| Astro                |  7サイト | FEC東京、Go Conference、BuriKaigi、DroidKaigi、FEC福岡、アクセシビリティカンファレンスCHIBA、YAPC::Tokyo |
| Next.js / React      |  5サイト | JSConf JP、FEC関西、TSKaigi、SRE Kaigi、PyCon JP                                                         |
| フレームワークなし   |  5サイト | iOSDC Japan、FEC名古屋、PHPerKaigi、きのこカンファレンス、RubyKaigi                                      |
| Nuxt / Vue.js        |  2サイト | FEC北海道、Vue Fes Japan                                                                                 |
| Ruby製SSG            |  2サイト | RubyWorld Conference、Kaigi on Rails                                                                     |
| SvelteKit            |  1サイト | アクセシビリティカンファレンス福岡                                                                       |
| Dart製SSG（Jaspr）   |  1サイト | FlutterKaigi                                                                                             |
| Swift製SSG（Ignite） |  1サイト | try! Swift Tokyo                                                                                         |
| Laravel              |  1サイト | Laravel Live Japan                                                                                       |

全体では **Astro（7サイト）** が最多で、次いで **Next.js / React（5サイト）**、**フレームワークなしの静的サイト（5サイト）** が続く結果となりました。

### カンファレンスの対象言語・エコシステムとサイト採用技術の関係

25サイトを通して見ていて面白かったのが、カンファレンスのテーマとなる言語やエコシステムをそのまま公式サイトの制作に活かしているケースが多い点です。

#### Ruby

[RubyWorld Conference 2026](https://2026.rubyworld-conf.org/ja/)は Ruby 製 SSG の **nanoc**、[Kaigi on Rails 2026](https://kaigionrails.org/2026/)は Ruby 製 SSG の **Bridgetown** を採用しています。

#### PHP系

[Laravel Live Japan 2026](https://laravellive.jp/ja)は **Laravel + Laravel Livewire + Alpine.js** で構築されています。

#### Swift

[try! Swift Tokyo 2026](https://tryswift.jp/2026/)は Swift でサイトを生成できる **Ignite** を使い、フッターにも「Created in Swift with Ignite」と記されています。

#### Flutter / Dart

[FlutterKaigi 2026](https://2026.flutterkaigi.jp/)は Dart による静的サイト生成フレームワーク **Jaspr** を採用し、melos や FVM を組み合わせています。

#### Vue.js

[Vue Fes Japan 2026](https://vuefes.jp/2026/)は **Nuxt 4 + Vue 3.6.0-beta.1**、[フロントエンド・PHPカンファレンス北海道 2026](https://frontend-php-con.hokkaido.jp/)は **Nuxt 4** に Rust 製 Vue ツールチェイン **Vize** の Nuxt 向けプラグインを導入しています。

#### TypeScript

[JSConf JP 2026](https://jsconf.jp/2026/)は Go によるネイティブ版の **TypeScript 7.0.2** や Temporal API を取り入れており、[TSKaigi 2026](https://2026.tskaigi.org/)は基調講演のテーマでもある TypeScript 7 のネイティブ版 **tsgo（`@typescript/native-preview`）** を型チェックに実践投入しています。

### CSS設計・ライブラリ・フォントの傾向

#### Tailwind CSS

全25サイトのうち10サイトで Tailwind CSS の利用が確認できました。[フロントエンドカンファレンス名古屋 2026](https://nagoya.fec.or.jp/2026/)のようにフレームワークを使わず素の HTML に Tailwind CSS v4 を組み合わせる構成や、[RubyKaigi 2026](https://rubykaigi.org/2026/)のように一部のユーティリティとして Tailwind CSS を使いつつ `l-` / `c-` 接頭辞のクラス設計を併用する構成もありました。

#### モダンCSSの積極的な活用

`@container scroll-state(stuck: top)` によるトラック名固定（[JSConf JP 2026](https://jsconf.jp/2026/)）、`:root` のカラー変数をすべて `oklch` で定義（[Kaigi on Rails 2026](https://kaigionrails.org/2026/)）、`@property` アットルールによるカスタムプロパティ定義（[アクセシビリティカンファレンスCHIBA 2026](https://a11y-chiba.com/2026/)）、CSS Grid の `min()` を使った動的列数計算（[PHPerKaigi 2026](https://phperkaigi.jp/2026/)）、`input type="radio"` と CSS のみのタブ切り替え（[FlutterKaigi 2026](https://2026.flutterkaigi.jp/)）、ViewTransition API によるページ遷移（[フロントエンド・PHPカンファレンス北海道 2026](https://frontend-php-con.hokkaido.jp/)）など、新しいWeb標準技術の実践が随所に見られました。

#### アニメーション・3D表現

GSAP（TSKaigi、iOSDC Japan、YAPC::Tokyo）、motion（BuriKaigi）、Three.js・TresJS（Vue Fes Japan）などが使われています。

#### フォント活用

日本語フォントとしてはNoto Sans JPの採用が多く（9サイトで確認）、そのほか FONTPLUS の UD フォント（みんなの文字ゴシック・UD角ゴ）や、LINE Seed の自前配信（PHPerKaigi）といった個性的な選定も見られました。

### 配信基盤・ホスティングと開発・運用の仕組み

公開記事内で配信基盤やホスティング先を確認できたサイトでは、以下の3サービスに集中していました。

- Cloudflare（Pages / Workers / CDN配信）: 9サイト
- GitHub Pages: 7サイト
- Netlify: 4サイト

#### ソースコードの公開

25サイト中13サイトで公式サイトの GitHub リポジトリ公開を確認できました。

公式サイトのリポジトリ公開を確認できなかったサイトでも、[Kaigi on Rails 2026](https://github.com/kaigionrails/conference-app)と[DroidKaigi 2026](https://github.com/DroidKaigi/conference-app-2026)は公式カンファレンスアプリのソースを公開しています。

#### GitHub Actions による運営の自動化

- [TSKaigi 2026](https://2026.tskaigi.org/)（Issueフォームからスタッフ・サイドイベントのPRを自動作成）
- [Go Conference 2026](https://gocon.jp/2026/)（Sessionize API から水・土曜朝にタイムテーブル同期PRを自動作成）
- [フロントエンドカンファレンス福岡 2026](https://frontend-conf.fukuoka.jp/2026/)（プロポーザルやサブイベントをIssueフォームで受付し、承認ラベル付与で自動PR作成）

#### 品質チェック

サイトのソースコードを公開しているものでは以下ツールを活用してコードの品質チェック・整形がされていました。

- Biome
- ESLint
- Prettier
- oxlint
- Markuplint
- textlint
- cspell

## 3. サイト固有の特徴的なもの

ここからは、25サイトそれぞれの個性が光っていたポイントを5つのテーマに分けて振り返ります。

### ご当地色・世界観の表現

開催地やテーマを視覚的にも文章でも丁寧に表現しているサイトが数多くありました。

- **[RubyWorld Conference 2026](https://x.com/yamanoku/status/2128044947412803769)**: 島根県松江市開催ならではの、島根県知事・松江市長からの主催者代表挨拶、「しまね情報」バナー、後援団体に向けた「開催趣意書」の掲載。
- **[フロントエンドカンファレンス関西2026](https://x.com/yamanoku/status/2128426051181449639)**: 大阪城・通天閣・銀杏・たこ焼きの手描き風背景イラスト、公式キャラ「たこやん」（チケット種別ごとにイラストが変化）とサイドイベントのイカ、「フロントエンドは、みんなの話やで。」「気軽においでや〜。」の関西弁、「まいどルーム」「おおきにルーム」の部屋名。
- **[フロントエンドカンファレンス東京 2026](https://x.com/yamanoku/status/2129194372453540169)**: 七宝柄・青海波・提灯・鶴・達磨といった和風モチーフと、のれんが裾から捲れてはけていくオープニングアニメーション。
- **[Kaigi on Rails 2026](https://x.com/yamanoku/status/2129503363956150438)**: 渋谷開催にちなんだ、フッター付近でゆるやかに瞬くハチ公のドット絵スプライト。
- **[YAPC::Tokyo 2026](https://x.com/yamanoku/status/2132761913880932388)**: テーマ「パッチワーク」を、SVGデータURIのダッシュ線（`::before`）や、SVGマスク＋`stroke-dasharray` のステッチ線による布の切れ端風スピーカー写真で表現。
- **[try! Swift Tokyo 2026](https://x.com/yamanoku/status/2133142652275314936)**: 2017年から続く、富士山・東京タワー・五重塔・鳥居をネオン調で描いたイラストと白い半円のファーストビュー。
- **[PyCon JP 2026](https://x.com/yamanoku/status/2133855894471573583)**: 広島開催にちなんだ鳥居・楓・ヘビのヒーロービジュアルと、周辺案内をまとめた広島観光ページ。
- **[RubyKaigi 2026](https://x.com/yamanoku/status/2135690504209854500)**: 函館開催を象徴する赤レンガの背景と白い星形マーク（PCでは右、スマートフォンでは上に配置）や、貸切トラム・シャトルバスの案内。
- **[フロントエンド・PHPカンファレンス北海道 2026](https://x.com/yamanoku/status/2136045705387237686)**: 北海道地図を背景に、フロントエンドとPHPの合同開催を表す青いカニ（FE / KANI）とピンクのPHPゾウ（PHP / ZOU）を配置したビジュアル。

### インタラクション・演出・レイアウトの工夫

スクロールやホバー、時間経過など、Webならではの動きやレイアウトで魅せる工夫も豊富でした。

- **[JSConf JP 2026](https://x.com/yamanoku/status/2127702095432417346)**: 切り絵風の有機的なトップビジュアル、ページ遷移時のトランジション、リロードするたびに切り替わるスピーカー一覧。
- **[iOSDC Japan 2026](https://x.com/yamanoku/status/2131345138156716424)**: 基板配線モチーフのデザイン、デスクトップ表示でのグラデーション装飾スクロールバー（`::-webkit-scrollbar`）、フッター到達時に展開する回路線のSVGアニメーション。
- **[Laravel Live Japan 2026](https://x.com/yamanoku/status/2132416488380473444)**: スクロールすると当日のライブアーカイブ動画が重なるファーストビュー、スピーカー写真のホバー演出（オレンジドット調から通常写真へ切り替え）、トラベルガイドでの「DAY MODE / NIGHT MODE」切り替え。
- **[フロントエンドカンファレンス名古屋 2026](https://x.com/yamanoku/status/2133484759125008579)**: デスクトップやタブレット表示でも右端のスマートフォンサイズ枠の中だけがスクロールする大胆なレイアウト（左側にチケット導線を配置）と、3Dマスコットの浮遊アニメーション。
- **[PyCon JP 2026](https://x.com/yamanoku/status/2133855894471573583)**: TOPページ・下層ページ・スクロール時で色が切り替わるヘッダーと、タイムテーブルページのヘッダー下部に表示される赤いスクロール進捗インジケーター。
- **[FlutterKaigi 2026](https://x.com/yamanoku/status/2134228973823680970)**: 公式写真アルバムの写真を散らしたヒーローイメージ、Bento Grid 形式のイベント情報、JavaScriptを使わず `input type="radio"` と CSS だけで動くタイムテーブルタブ切り替え。
- **[PHPerKaigi 2026](https://x.com/yamanoku/status/2134974589339836916)**: `<picture>` 要素によるPC／スマートフォン画像の切り替え、14枚の写真マーキー、1.4秒ごとにフェード切り替えするスポンサー背景。
- **[フロントエンド・PHPカンファレンス北海道 2026](https://x.com/yamanoku/status/2136045705387237686)**: 方眼パターンと黒枠線・ドロップシャドウ、`// VENUE` や `[01]. OVERVIEW` のようなコード風見出し装飾、ViewTransition API によるページ遷移。
- **[Vue Fes Japan 2026](https://x.com/yamanoku/status/2136374464313282576)**: アニメーション有効時に15秒ごとに切り替わる4つのテーマカラー（緑・紫・オレンジ・青）と、Three.js のシェーダーで描画される球体（ヘッダーのボタンで静止画PNGに切り替え可能）。また、チケット（ネームカード）ページでは、氏名・ロール・アバター画像を Canvas からテクスチャ生成し、TresJS（`@tresjs/core`）と Three.js でストラップ付きの 3D ネームカードとして描画。ポインターでドラッグすると Verlet 積分のロープ物理シミュレーションで揺れるようになってます。

### マイタイムテーブル・当日案内など実用機能

参加者がカンファレンス前日・当日に迷わず動けるようにする実用的な機能も充実していました。

#### 当日・事前準備を助けるページ

[BuriKaigi 2026](https://x.com/yamanoku/status/2130244222716620996)の当日案内ページ（部屋別ハッシュタグのX投稿＆コピー、時間帯別に切り替えられる会場マップ）、[フロントエンドカンファレンス福岡 2026](https://x.com/yamanoku/status/2131697452747227521)のタイムテーブル表示切り替え（リスト／グリッド）とサブイベントのICSカレンダー購読・不具合報告導線、[PyCon JP 2026](https://x.com/yamanoku/status/2133855894471573583)の会場・難易度絞り込みや「1日の流れ」アンカー・ICSダウンロード・スポンサー検討者向け「Why sponsor?」、[RubyKaigi 2026](https://x.com/yamanoku/status/2135690504209854500)の6日間46件に及ぶ Events 一覧や Onsite 情報などが光っていました。

#### マイタイムテーブル機能の広がり

[TSKaigi 2026](https://x.com/yamanoku/status/2128803256214446272)では、会場の羽田空港にちなんで共有ページが空港の発着案内板風になり、時刻に応じて「SCHEDULED」「BOARDING」「ARRIVED」と状態が変化します。URLクエリ・QRコード共有や画像保存、チュートリアルツアー機能まで備えています。このマイタイムテーブル機能は先駆けとして作られており、[Vue Fes Japan 2026](https://x.com/yamanoku/status/2136374464313282576)でも同様に参考にされ取り入れられています。

### 多言語対応・アクセシビリティ配慮

#### 多言語対応

計12サイトで日本語・英語の対応がされています。

[Kaigi on Rails 2026](https://kaigionrails.org/2026/)（英語デフォルト）や[RubyKaigi 2026](https://rubykaigi.org/2026/)（Policiesの言語切り替えを除き全編英語）のように英語を基準とする国際色豊かなサイト、[Laravel Live Japan 2026](https://laravellive.jp/travel-guide)のように海外参加者向けのトラベルガイドを英語版限定で用意するサイト、[フロントエンドカンファレンス福岡 2026](https://frontend-conf.fukuoka.jp/2026/)のように `?hl=` と `Accept-Language` で切り替えるサイト、[PyCon JP 2026](https://2026.pycon.jp/ja)のようにスマートフォン表示でも言語トグルを常に表示し続けるサイトなど、実装もさまざまでした。

#### アクセシビリティやマークアップの配慮

- [RubyWorld Conference 2026](https://2026.rubyworld-conf.org/ja/venue/)の会場マップ画像に付与された詳細な代替テキスト、[フロントエンドカンファレンス関西2026](https://2026.frontend-conf.osaka.jp/)の `caption` や `scope` を備えた `<table>` タイムテーブル
- [フロントエンドカンファレンス東京 2026](https://tokyo.fec.or.jp/2026/)・[YAPC::Tokyo 2026](https://yapcjapan.org/2026tokyo/)・[Vue Fes Japan 2026](https://vuefes.jp/2026/)の `prefers-reduced-motion` 対応
- [アクセシビリティカンファレンスCHIBA 2026](https://a11y-chiba.com/2026/)の会場マップにおける `<figure>` / `<figcaption>` や会場周辺案内の `role="group"` / `aria-label`
- [アクセシビリティカンファレンス福岡2026](https://fukuoka.a11yconf.net/)の感覚器アイコン（口・耳・目・鼻・手）やUDフォント・電子公告・サウンドロゴなど

### 遊び心・イースターエッグ・コミュニティらしさ

思わず笑顔になってしまう遊び心も、技術カンファレンスサイトならではの醍醐味です。

- **[Go Conference 2026](https://x.com/yamanoku/status/2129885770341380549)**: 飛行機や熱気球、ハンググライダーに乗って世界地図の上空を飛ぶゴーファーたち、最上位スポンサーの「Goルド」表記、スタッフ一覧の「Goコミュニティのここが好き！」コメント（リロードでカード位置が変化）。
- **[DroidKaigi 2026](https://x.com/yamanoku/status/2130643002037350513)**: 画面右下の「落書きをはじめる」ボタンを押すと画面全体がキャンバスになり、4色のペンでサイト上に自由に落書きできる仕掛け。手書き風の丸デザインとも調和しています。
- **[きのこカンファレンス2026](https://x.com/yamanoku/status/2135325941849113065)**: HTML の先頭コメントに仕込まれたきのこのアスキーアート、`bounce` で跳ねるきのこバッジ、「はらぺこ」スポンサー区分、そして7色グラデーションと `15vw` の「工事中⚠️」・`<marquee>` が流れる「ギャラリー(工事中)」ページ。

## 全25サイト一覧表

公開記事へのリンク（カンファレンス名）と公式サイトURL、ページ構成、記事内で確認できた主な採用技術、注目ポイントを1日目から25日目までまとめました。公開記事内で記載がなかった項目は `—` としています。

|  日 | カンファレンス名（公開記事）                                                                                                                       | ページ構成                  | 主な採用技術（記事内確認分）                                                          | 注目ポイント                                                                                                             |
| --: | -------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
|   1 | [JSConf JP 2026](https://x.com/yamanoku/status/2127702095432417346)（[公式](https://jsconf.jp/2026/)）                                             | 複数（7項目）               | Next.js 16、TS 7.0.2（ネイティブ版）、Turbopack、oxlint、oxfmt、Temporal API          | 切り絵風ビジュアル、リロードで変わるスピーカー、`scroll-state` 固定、ビルド時OG画像生成                                  |
|   2 | [RubyWorld Conference 2026](https://x.com/yamanoku/status/2128044947412803769)（[公式](https://2026.rubyworld-conf.org/ja/)）                      | 複数                        | nanoc（Ruby製SSG）                                                                    | 島根県・松江市との連携（挨拶・バナー）、開催趣意書、会場マップの詳細な代替テキスト                                       |
|   3 | [フロントエンドカンファレンス関西2026](https://x.com/yamanoku/status/2128426051181449639)（[公式](https://2026.frontend-conf.osaka.jp/)）          | 複数（4ページ）             | Next.js 15、React 19、TS 5.9、Tailwind CSS、Biome、Cloudflare Pages                   | 大阪モチーフの手描き風SVG、「たこやん」＆イカ、関西弁、構造化された `<table>`                                            |
|   4 | [TSKaigi 2026](https://x.com/yamanoku/status/2128803256214446272)（[公式](https://2026.tskaigi.org/)）                                             | 複数                        | Next.js 16、Tailwind CSS v4、tsgo、Biome、Vitest、GSAP、satori、Cloudflare Pages      | 羽田空港発着案内板風のマイタイムテーブル、ツアー機能、GitHub Issueフォーム自動PR                                         |
|   5 | [フロントエンドカンファレンス東京 2026](https://x.com/yamanoku/status/2129194372453540169)（[公式](https://tokyo.fec.or.jp/2026/)）                | 複数（2種・fortee連携）     | Astro 7.4.5、TS 5.9、Lightning CSS、ESLint/Stylelint/Markuplint、GitHub Pages         | 七宝柄・青海波など和風モチーフ、のれんオープニング、`prefers-reduced-motion` 対応                                        |
|   6 | [Kaigi on Rails 2026](https://x.com/yamanoku/status/2129503363956150438)（[公式](https://kaigionrails.org/2026/)）                                 | 複数（10ページ）            | Bridgetown（Ruby製SSG）、`oklch`、schema.org、GitHub Pages                            | マゼンタ×ライム配色、渋谷ハチ公のドット絵、タイプライター風演出、英語デフォルト                                          |
|   7 | [Go Conference 2026](https://x.com/yamanoku/status/2129885770341380549)（[公式](https://gocon.jp/2026/)）                                          | 複数（7ページ）             | Astro 5.17.1（i18n）、Satori+sharp、Netlify / GitHub Pages                            | 空飛ぶゴーファー、「Goルド」、Sessionize API定期同期PR、スタッフのGo好きコメント                                         |
|   8 | [BuriKaigi 2026](https://x.com/yamanoku/status/2130244222716620996)（[公式](https://burikaigi.dev/2026/)）                                         | 複数（5ページ）             | Astro、Tailwind CSS、motion、GitHub Pages、Cloudflare Workers Previews                | 当日案内のハッシュタグコピー、時間帯別会場マップ切替、歴代サイトリソース保持                                             |
|   9 | [DroidKaigi 2026](https://x.com/yamanoku/status/2130643002037350513)（[公式](https://2026.droidkaigi.jp/)）                                        | 複数（4ページ）             | Astro、Tailwind CSS                                                                   | サイト上に描ける「落書きをはじめる」機能、手書き風デザイン、歴代ロゴ、公式アプリ                                         |
|  10 | [SRE Kaigi 2026](https://x.com/yamanoku/status/2130973593765085644)（[公式](https://2026.srekaigi.net/)）                                          | 1ページ（12セクション）     | Next.js、Tailwind CSS、Cloudflare                                                     | URLが変わり直リンクできるセッション詳細モーダル、スポンサー紹介動画、託児所案内                                          |
|  11 | [iOSDC Japan 2026](https://x.com/yamanoku/status/2131345138156716424)（[公式](https://iosdc.jp/2026/)）                                            | 複数（2ページ）             | HTML / CSS / JS、GSAP、fortee API                                                     | 基板配線モチーフ、グラデーションスクロールバー、フッター回路線SVGアニメーション                                          |
|  12 | [フロントエンドカンファレンス福岡 2026](https://x.com/yamanoku/status/2131697452747227521)（[公式](https://frontend-conf.fukuoka.jp/2026/)）       | 複数（6系統＋404）          | Astro 5、TS、MDX、Vitest、Netlify                                                     | リスト／グリッド切替タイムテーブル、ICS購読、`?hl=`＋`Accept-Language`、Issue自動PR                                      |
|  13 | [アクセシビリティカンファレンスCHIBA 2026](https://x.com/yamanoku/status/2132053838521827463)（[公式](https://a11y-chiba.com/2026/)）              | 複数（2ページ）             | Astro、CSS `@property`、Cloudflare                                                    | 6px黒枠＋4キャラ、会場マップの `<figure>`/`<figcaption>`、`role="group"`/`aria-label`                                    |
|  14 | [Laravel Live Japan 2026](https://x.com/yamanoku/status/2132416488380473444)（[公式](https://laravellive.jp/ja)）                                  | 複数（3系統）               | Laravel、Livewire、Alpine.js、Tailwind CSS、Cloudflare                                | スクロールで重なるライブ映像、英語版トラベルガイド、DAY / NIGHT MODE切替                                                 |
|  15 | [YAPC::Tokyo 2026](https://x.com/yamanoku/status/2132761913880932388)（[公式](https://yapcjapan.org/2026tokyo/)）                                  | 1ページ                     | Astro 6.4.2、TS 5.9.3、Tailwind CSS v4、GSAP、remark、GitHub Pages                    | テーマ「パッチワーク」のSVGステッチ線と布切れ風マスク、Perl+Mustacheからの刷新                                           |
|  16 | [try! Swift Tokyo 2026](https://x.com/yamanoku/status/2133142652275314936)（[公式](https://tryswift.jp/2026/)）                                    | 1ページ                     | Ignite v0.6.0（Swift製SSG）、Bootstrap v5.3.5、Cloudflare                             | 2017年から続く東京ネオン調イラストデザイン、スピーカー・セッション詳細モーダル                                           |
|  17 | [フロントエンドカンファレンス名古屋 2026](https://x.com/yamanoku/status/2133484759125008579)（[公式](https://nagoya.fec.or.jp/2026/)）             | 1ページ                     | HTML、Tailwind CSS v4、Bun、Biome、Lefthook、GitHub Pages                             | 右端のスマホサイズ枠内だけがスクロールするSP特化レイアウト、3Dマスコット浮遊演出                                         |
|  18 | [PyCon JP 2026](https://x.com/yamanoku/status/2133855894471573583)（[公式](https://2026.pycon.jp/ja)）                                             | 複数（大見出し7・配下多数） | Next.js、React、Tailwind CSS、Font Awesome                                            | ヘッダー色変化、スクロール進捗バー、豊富な絞り込みUI、「Why sponsor?」、広島観光                                         |
|  19 | [FlutterKaigi 2026](https://x.com/yamanoku/status/2134228973823680970)（[公式](https://2026.flutterkaigi.jp/)）                                    | 複数（2ページ）             | Jaspr 0.23.4（Dart製SSG）、melos v7、FVM、Cloudflare Workers                          | Bento Grid、JS不使用のCSSのみタブ切替、セッション詳細モーダル、PR自動プレビュー                                          |
|  20 | [アクセシビリティカンファレンス福岡2026](https://x.com/yamanoku/status/2134594878244110356)（[公式](https://fukuoka.a11yconf.net/)）               | 複数（4ページ）             | SvelteKit、FONTPLUS（UDフォント）                                                     | 5色フレーム、感覚器アイコン、画像ボーダー、電子公告（貸借対照表PDF）・サウンドロゴ                                       |
|  21 | [PHPerKaigi 2026](https://x.com/yamanoku/status/2134974589339836916)（[公式](https://phperkaigi.jp/2026/)）                                        | 1ページ                     | HTML / CSS / JS、LINE Seed（自前配信）、fortee API                                    | `<picture>` による画像切替、14枚の写真マーキー、CSS Grid動的列数とスポンサーモーダル                                     |
|  22 | [きのこカンファレンス2026](https://x.com/yamanoku/status/2135325941849113065)（[公式](https://kinoko-conf.dev/index.html)）                        | 1ページ（＋ギャラリー）     | ビルドなし HTML / CSS / JS（JSON fetch）、Netlify                                     | HTMLコメントのきのこAA、`bounce` 演出、「はらぺこ」スポンサー、`<marquee>` 工事中ページ                                  |
|  23 | [RubyKaigi 2026](https://x.com/yamanoku/status/2135690504209854500)（[公式](https://rubykaigi.org/2026/)）                                         | 複数（10ページ）            | HTML / CSS / JS、Tailwind CSS（一部）、GitHub Pages                                   | 函館の赤レンガと星形マーク、英語サイト、6日間46件のEvents、Onsite・Past Kaigis                                           |
|  24 | [フロントエンド・PHPカンファレンス北海道 2026](https://x.com/yamanoku/status/2136045705387237686)（[公式](https://frontend-php-con.hokkaido.jp/)） | 複数（3系統）               | Nuxt 4、Vite+、Vize、Nitro、Cloudflare Workers                                        | カニ×ゾウの合同ビジュアル、コード風見出し装飾、ViewTransition API、Vize導入                                              |
|  25 | [Vue Fes Japan 2026](https://x.com/yamanoku/status/2136374464313282576)（[公式](https://vuefes.jp/2026/)）                                         | 複数（10ページ）            | Nuxt 4、Vue 3.6.0-beta.1、Vite+、Three.js / TresJS、oxlint、textlint、cspell、Netlify | 15秒ごとの4色テーマカラー切替、Three.jsシェーダー球体、3Dネームカード（ロープ物理演算＋動的OGP）、マイタイムテーブル機能 |

## まとめ

25日間にわたって国内の技術カンファレンスサイトを巡ってみて改めて感じたのは、同じ「技術カンファレンスサイト」という枠組みの中にも、多様さとそれぞれの楽しさがあると思いました。

情報を1ページにぎゅっと凝縮する形もあれば、観光情報や当日案内まで丁寧に整えた多ページ構成もあります。Astro や Next.js のようなモダンなフロントエンド技術から、Swift の Ignite、Dart の Jaspr、Ruby の nanoc / Bridgetown、Laravel、そして素の HTML / CSS / JavaScript まで、コミュニティの得意分野や運営体制に合った技術選定がなされていました。

今回紹介できた25サイト以外にも、2026年にはたくさんの技術カンファレンスが開催され、その数だけ個性豊かなWebサイトが生まれています。

これからカンファレンスサイトを制作・リニューアルされる方にとって、このまとめが何かヒントや発見のきっかけになれば嬉しいです。
