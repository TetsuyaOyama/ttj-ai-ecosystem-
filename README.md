# TTJ AI Ecosystem

AI エージェント × 通信 × 半導体 × 計算サーバー × 発電 × 金融

作者のこれまでの経験を活かしつつ、Claude Code を軸にした AI 開発環境と、通信・半導体・計算サーバー・発電・金融を、学べる形にまとめた学習用作品です。

発電は、作者が発電所の現場にいた頃の実地の疑問を出発点に、家庭の電気 1 軒ぶんから発電所の 1 軸、発電所全体までを、図を動かしながら感覚でつかめる仕組みにしています。金融は、金利と国債、取引所の金利デリバティブ、指数オプションの 3 講座で、利回り曲線や損益図を自分の手で動かして確かめられます。通信は eSIM・IoT の実務と 4G・5G のコアネットワーク、半導体は基礎から製造装置と輸送まで、計算サーバーは機器と制御を扱い、AI は開発環境の実例に、Claude API の入門と学習ロードマップを加えました。

どの講義も、公開資料を出典に、数字には時点と条件を付けています。図は見るだけでなく、スライダーやボタンで動かして確かめられます。講義は、検証の済んだ分から順に公開しています。一部の資料と講義は、公開資料を出典に企業名を挙げて整理しています。

**[▶ デモを見る（ショーケース）](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/)**

![ポートフォリオのトップページ](docs/images/portfolio.png)

## 分野の一覧

1. AI・開発環境（Claude Code）
2. 通信
3. 半導体
4. 計算サーバー
5. 自作PC
6. 発電・ガスタービン
7. 金融
8. 現場の仕事（配管溶接・ハイヤー）

## 作品

### 1. AI・開発環境

#### AI 学習ロードマップ ― AI を使う側になるための道筋

プロンプトの基礎、体系的な入門、エージェント、動かしてみる段階の順に、段階を追って学ぶ道筋です。公式の教材を中心に 20 件を並べ、教材ごとに料金と状態の札と確認日を付けました。最後は、自分の環境づくり（AI エコシステム図へ続く）につながります。序章と第01〜07章、付録（教材の一覧・用語集・総合テスト）を公開しています。教材の状態と料金は、確認日の時点の情報です。

[講座を開く](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/ai-roadmap/)

![AI 学習ロードマップの画面](docs/images/ai-roadmap.png)

この講座の元データ（章の HTML・図のデータ・検証記録）は `courses/ai/` にあり、これまでの講座と同じ基盤（`courses/_framework/`）で 1 枚の HTML に組み立てます（`courses/_framework/build.py` の `--publish courses/ai-publish.json` で公開範囲と出力先を指定）。検証の記録は `courses/ai/REVIEW.md` です。教材の一覧（`courses/ai/tools/resources.json`）から章の表と付録を作る道具は `courses/ai/tools/` にあります。

#### Claude API 入門

はじめての 1 回の呼び出しから、料金の見積もり、ツールの利用、利用例、これからの広がりまでを、図と動かせる部品で学ぶ入門（序章＋全15章）。公式の資料ではなく学習用のまとめで、最新の情報は公式ドキュメントで確かめてください。

[講座を開く](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/claude-api/)

![Claude API 入門の画面](docs/images/claude-api.png)

この講座の元データは `courses/claude-api/` にあり、これまでの講座と同じ基盤（`courses/_framework/`）で 1 枚の HTML に組み立てます（`--publish courses/claude-api-publish.json` で公開範囲と出力先を指定）。検証の記録は `courses/claude-api/REVIEW.md` です。

#### 証明する機械 ― AI と数学の 28 か月

2024 年の数学オリンピック銀メダルから、2026 年 11 月のリーマン予想の証明主張までをたどるスライド（全 13 枚）です。粒子の群れが、スライドごとの題材の形に組み替わります。各スライドに確かさの札（公式採点、機械検証ずみ、主張・精査中など）を付け、出典は最後のスライドにまとめました。2026 年 11 月 26 日時点の公開情報にもとづきます。外部ライブラリは使わず、1 枚の HTML です。

[スライドを開く](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/proof-machine/)

![証明する機械の画面](docs/images/proof-machine.png)

#### AI エコシステム図

このリポジトリの Claude Code 構成（入口・ハーネス・振り分け・公開）をインタラクティブに図解します。

[デモを開く](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/ai-ecosystem/)

![AI エコシステム図の画面](docs/images/ai-ecosystem.png)

### 2. 通信

[![学習全体マップ：通信の講義室とコア講義の89章を1枚で俯瞰](docs/images/learning-map.png)](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/learning-map/)

**学習全体マップ** は、通信の講義室（55章）とコアネットワーク講義（34章）を、通信の流れ（横）と習熟の段（縦）で1枚に並べた地図です。点を押すと該当の章へ移動し、読了の状況も反映されます。

- **[▶ 学習全体マップを開く](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/learning-map/)**

#### 通信の講義室 ― eSIM・IoT 実務大全

全55章・14部の独習教材です。eSIM/RSP、VoLTE・SMS、IoT/車載の実務、セキュリティ、IMEI までを、ラボ・ログ演習・理解度チェック付きで学べます。

[デモを開く](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/sdv-dojo/)

![通信の講義室の画面](docs/images/sdv-dojo.png)

#### コアネットワーク講義 ― 4G EPC / 5G 5GC

全34章の独習教材です。4G EPC と 5G 5GC のノード・インタフェース・識別子・手順を対にして学びます。構成図、シーケンス再生、識別子の解剖、鍵階層、状態遷移、切り分け演習、確認問題付きです。

[デモを開く](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/core-network/)

![コアネットワーク講義の画面](docs/images/core-network.png)

#### eSIM / RSP 解説ツール

SGP.22・SGP.02・SGP.32 の構成を比べ、プロファイルのダウンロード手順をアニメーションで追えます。

[デモを開く](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/esim-rsp/)

![eSIM / RSP 解説ツールの画面](docs/images/esim-rsp.png)

#### 通信フロー可視化

VoLTE・IMS登録・SMS over SGs/IP・S8HR のシーケンスを、ステップ再生で確認できます。

[デモを開く](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/telecom-flows/)

![通信フロー可視化の画面](docs/images/telecom-flows.png)

#### コネクテッドカー通信プラットフォーム資料 ― 主要事業者と業界動向

国内外の通信事業者・専業プラットフォーム・eSIM 供給者、約30社と、業界の動き（SGP.32、恒久ローミング、衛星・NTN、NG eCall、2G/3G 停波など）を、公開情報だけを出典に整理した資料です。出典156件、実務者のチェックポイントと比較表つき。個人の整理であり、各社の数字は自己申告で単位と時点がそろっていません。

[資料を開く](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/cc-platforms/)

![コネクテッドカー通信プラットフォーム資料の画面](docs/images/cc-platforms.png)

### 3. 半導体

#### 半導体講義 ― 基礎・製造装置・装置輸送

半導体の物性から、製造工程、製造装置、装置の梱包・輸送・据付までを学ぶ講座です。序章1本と全32章（5部と付録）をすべて公開しています。序章1「髪の毛からトランジスタまで：小ささと数の多さをつかむ」は、髪の毛からトランジスタ、原子までを、ズームする図と数の階段で比べる特設ページです（[特設: 髪の毛からトランジスタまでをくらべる →](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/semi/#chI1)）。図を動かせる部品と確認問題、総合テストつき。公開情報だけを出典にしています。

[講座を開く](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/semi/)

![半導体講義の画面](docs/images/semi.png)

この講座の元データ（章の HTML・図のデータ・検証記録）と、単一 HTML に組み立てる基盤は `courses/` にあります。`courses/_framework/build.py` が `courses/semi/`（course.json、chapters/、data/）から 1 枚の HTML を作り（`--check` で重複・リンク切れなどを検査、`--publish courses/semi-publish.json` で公開範囲と出力先を指定）、`courses/_framework/test.py` が 1366px・375px、ダーク・ライトで動作を検査します。手順は `courses/PUBLISH.md`、基盤の仕様は `courses/_framework/FRAMEWORK.md`、検証の記録は `courses/semi/REVIEW-*.md` に書いてあります（基盤は Python 3 の標準ライブラリだけで動き、検査には Playwright と node を使います。パスは作者の環境のものなので、置き場所を変えるときは読み替えてください）。

### 4. 計算サーバー

#### 計算サーバー講義 ― 機器・電源と冷却・制御

計算サーバーが何でできていて、どんな機器の組で動き、電力をどう受け取り、熱をどう捨て、どう制御・運用され、誰がどう作って届けるかを学ぶ講座です。序章2本と全32章（5部と付録）をすべて公開しています。序章1「家庭 1 軒から発電所の 1 軸まで」は、家庭 1 軒からデータセンター、発電所の 1 軸までを、電力と熱で比べる特設ページです（[特設: 家庭からデータセンターまでをくらべる →](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/server/#chI1)）。序章2「GPU 1 枚から世界最速の計算機、そして未来へ」は、計算能力を、GPU 1 枚から世界最速の計算機、公表されている計画、「この伸びが続いたら」まで比べる特設ページです（[特設: 計算能力の大きさと、これからをくらべる →](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/server/#chI2)）。図を動かせる部品と確認問題、総合テストつき。公開情報だけを出典にしています。

[講座を開く](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/server/)

![計算サーバー講義の画面](docs/images/server.png)

この講座の元データ（章の HTML・図のデータ・検証記録）は `courses/server/` にあり、半導体講義と同じ基盤（`courses/_framework/`）で 1 枚の HTML に組み立てます（`courses/_framework/build.py` の `--publish courses/server-publish.json` で公開範囲と出力先を指定）。検証の記録は `courses/server/REVIEW-*.md` です。

### 5. 自作PC

#### 自作PC講義 ― 部品選びから組み立て・調整まで

PC が何の部品でできていて、部品どうしがどんな規格でつながり、電力と熱がどう流れるかを土台に、用途に合わせた部品の選び方、互換性・電力・冷却の確かめ方、安全な組み立てと最初の起動、調整と不具合の切り分け、保守とデータの保護までを学ぶ講座です。全26章（4部と付録）をすべて公開しています。図を動かせる部品と確認問題、総合テストつき。公開情報だけを出典にし、特定の製品や店は勧めません。

[講座を開く](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/pc/)

![自作PC講義の画面](docs/images/pc.png)

この講座の元データ（章の HTML・図のデータ・検証記録）は `courses/pc/` にあり、半導体講義・計算サーバー講義と同じ基盤（`courses/_framework/`）で 1 枚の HTML に組み立てます（`courses/_framework/build.py` の `--publish courses/pc-publish.json` で公開範囲と出力先を指定）。検証の記録は `courses/pc/REVIEW-*.md`（最終の記録は `REVIEW-final.md`）です。第26章（付録）の生成スクリプトと自己点検の道具は `courses/pc/tools/` にあります。

### 6. 発電・ガスタービン

#### 発電講義 ― 発電事業とコンバインドサイクル発電用ガスタービン

電力系統と発電事業の仕組みを土台に、熱とサイクルの原理、ガスタービンと発電所の機器、起動・運転・保守、建設と試運転、産業の構造と環境・脱炭素の技術までを学ぶ講座です。序章3本と全32章（5部と付録）をすべて公開しています。序章には電力の大きさの対話型の比較と、式を動かす実験台があります。序章3「家庭の電気と、発電所の規模」は、家庭の電気と発電所の規模を、円の面積と「束ねる」装置で比べる特設ページです（[特設: 家庭と発電所をくらべる →](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/power/#chI3)）。温度と比エントロピーの線図、燃焼調整の考え方、制御盤とインターロックなどの図を動かせる部品と、確認問題・総合テストつき。公開情報だけを出典にし、企業や機種の優劣は評価しません。

[講座を開く](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/power/)

![発電講義の画面](docs/images/power.png)

この講座の元データ（章の HTML・図のデータ・検証記録）は `courses/power/` にあり、これまでの講座と同じ基盤（`courses/_framework/`）で 1 枚の HTML に組み立てます（`courses/_framework/build.py` の `--publish courses/power-publish.json` で公開範囲と出力先を指定）。検証の記録は `courses/power/REVIEW-*.md`（最終の記録は `REVIEW-final.md`）です。第32章（付録）の生成スクリプトと自己点検・正答の一覧の道具は `courses/power/tools/` にあります。

### 7. 金融

#### 金利と国債、中央銀行の資金供給

金利の計算、国債の発行と流通、日銀と FRB の資金供給の仕組み、公表統計の読み方を、数値例と操作できる図で学ぶ講義です。序章2本と全30章をすべて公開しています。第04章には利回り曲線を動かす実験台があります。序章には利子と時間の関係と、桁違いの規模を並べて比べる図があります。価格と利回り、利回り曲線、デュレーションなどを動かせる部品と、確認問題・総合テストつき。公開情報だけを出典にした教育目的の講義で、投資助言ではありません。

[講座を開く](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/rates/)

![金利と国債、中央銀行の資金供給の画面](docs/images/rates.png)

この講座の元データ（章の HTML・図のデータ・検証記録）は `courses/rates/` にあり、これまでの講座と同じ基盤（`courses/_framework/`）で 1 枚の HTML に組み立てます（`courses/_framework/build.py` の `--publish courses/rates-publish.json` で公開範囲と出力先を指定）。検証の記録は `courses/rates/REVIEW-V*.md` です。第30章（付録）の生成スクリプトと自己点検・正答の一覧の道具は `courses/rates/tools/` に、金融の講座に共通の設計書と用語の規則は `courses/_finance/` にあります。

#### 取引所の金利デリバティブ

金利先物の商品、取引の仕組み、アルゴリズムの種類と規制、取引システム、清算を、公表資料に基づいて学ぶ講義です。序章1本と全29章をすべて公開しています。第16章には、限月間スプレッド・バタフライ・コンドルを動かして確かめる実験台があります。確認問題・総合テストつき。公開情報だけを出典にした教育目的の講義で、投資助言ではありません。

[講座を開く](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/ird/)

![取引所の金利デリバティブの画面](docs/images/ird.png)

#### 指数オプション取引

日経225オプションと S&P 500 系のオプションを題材に、商品と決済、理論価格、インプライド・ボラティリティ、グリークス、損益図、証拠金と清算、市場の構造を学ぶ講義です。序章2本と全28章をすべて公開しています。価格・グリークス・損益図を動かして確かめる実験台つきで、確認問題・総合テストもあります。公開情報だけを出典にした教育目的の講義で、投資助言ではありません。

[講座を開く](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/idxopt/)

![指数オプション取引の画面](docs/images/idxopt.png)

この講座の元データ（章の HTML・図のデータ・検証記録）は `courses/idxopt/` にあり、これまでの講座と同じ基盤（`courses/_framework/`）で 1 枚の HTML に組み立てます（`courses/_framework/build.py` の `--publish courses/idxopt-publish.json` で公開範囲と出力先を指定）。検証の記録は `courses/idxopt/REVIEW-X*.md` です。第28章（付録）の道具と自己点検・正答の一覧は `courses/idxopt/tools/` にあります。

この講座の元データ（章の HTML・図のデータ・検証記録）は `courses/ird/` にあり、金利と国債の講座と同じ基盤（`courses/_framework/`）で 1 枚の HTML に組み立てます（`courses/_framework/build.py` の `--publish courses/ird-publish.json` で公開範囲と出力先を指定）。検証の記録は `courses/ird/REVIEW-W*.md` と `REVIEW-ADD-16.md` です。付録の生成の道具と自己点検・正答の一覧の道具は `courses/ird/tools/` にあります。

### 8. 現場の仕事

#### 配管溶接の現場 ― 配管と溶接の仕事

配管溶接の仕事を、この仕事を知らない人のために、体験記と公開資料でまとめた講座です。序章＋全10章＋特別章＋用語集。材料と図面、切る・合わせる・溶接する、検査、資格、安全、段取り、発電所の高圧配管、ロボットと AI まで。体験記と調べた事実は、見た目でも文でも分けて書いています。作業の手引きではありません。

[講座を開く](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/piping/)

#### 新時代旅客ドライバー（UVER）の仕事

第二種免許を取って東京でハイヤーの運転手として働いた体験記を軸に、仕組み・免許・勤務・収入・料金・安全・自動運転までをまとめた講座です。序章＋全10章＋用語集。体験記と調べた事実は、見た目でも文でも分けて書いています。

[講座を開く](https://tetsuyaoyama.github.io/ttj-ai-ecosystem-/showcase/hire/)

## このリポジトリの見どころ

- [claude/settings.json](claude/settings.json) — `sudo`・force push・`.env` 読み取りを拒否し、`git push` や `rm` は確認に回す権限ルール。
- [claude/hooks/bash_guard.py](claude/hooks/bash_guard.py) — `rm -rf /` や `curl ... | sh` など、権限ルールで防ぎきれない危険なコマンドを止めるフック。
- [claude/agents/](claude/agents/) — haiku / sonnet / opus / fable の4モデルに作業を振り分けるサブエージェント定義。
- [claude/skills/](claude/skills/) — 公開前レビュー、通信SVG作成、X下書きなど、用途別のスキル7本。
- [design-system/tokens.css](design-system/tokens.css) — 紺×金の TTJ デザイントークン（ダークは濃いグレー×金）。見本ページ付き。
- [deploy/github-actions/](deploy/github-actions/) — Cloudflare Pages へ自動公開する GitHub Actions ワークフロー。

## 外部リソースとアクセス解析

各ページは、単一の HTML ファイルで、外部のフォント・画像・スクリプトを読み込みません。例外は `showcase/analytics.js` の 1 本だけです。全ページの末尾で相対パスで読み込みますが、中の識別子が空の間（いまの状態）は何もせず、外部への通信は 1 件も起きません。識別子を書くと、クッキーを使わず個人を追跡しない型のアクセス解析（Cloudflare Web Analytics または GoatCounter）の公式の計測スクリプトを、その 1 か所から全ページに読み込みます。Do Not Track が有効な閲覧者には読み込まず、有効なときだけ各ページのフッターに注記を出します。有効にする手順は [docs/analytics.md](docs/analytics.md) です。

## 作者

TTJ

作者のこれまでの経験を活かしつつ、AI・開発環境、通信、半導体、計算サーバー、発電、金融を、学べる形にまとめた学習用作品です。

**作者メモ**

> 基礎ではステンレス鋼の研究、配管溶接・配管防熱から、2000年代初頭のインターンシップを起点に、総合電機メーカー（あのインスパイア ザ ◯クスト的な標語を投票させていただきました。先日役目終わりましたが）、新聞社編集局、半導体と半導体製造装置、デリバティブ取引所、商社にて輸送機器システムグローバルビジネス、発電所向けガスタービン（コンバインドサイクル、制御システム関連や建設現場代理での履行含む）プロジェクト、IT業界へ移ってのコンサル会社/自動車メーカー情シス→通信業界と、かなり業界横断で携わってきた。
>
> 分野は異なるが、方法は一貫している。現場に入り、結果から方策を更新する。**実地の強化学習**である。
>
> その学習は、進化したAIが産業へ波及するこの時代を見据えて続けてきた。講座の並びは、その足跡と重なる。
>
> 泥とカビだらけの工場の屋根裏を匍匐前進で這いずり回り、高所の危険箇所で作業をした。あのとき、AI革命とロボット普及の必要性を確信した。AIに追い越されるまでが人類史との覚悟あり、過渡期で何かを残したかった人。

## セットアップ

ここから下は、この環境を自分の WSL に入れて使うための手順です。

元画像の AI エコシステムを TTJ 向けに置き換えた Claude Code 環境です。
モデル振り分け・フック・権限ルール・スキル・サブエージェントを `~/.claude/` に一括導入します。
全ファイル日本語、WSL2(Ubuntu) 上の Claude Code で使う前提です。

### 1. 全体図

元画像の11列との対応は [docs/ecosystem-map.md](docs/ecosystem-map.md)、設計の詳細は [docs/spec.md](docs/spec.md) を参照してください。

```
人（TTJ）
  ↓ 入口：ターミナル(WSL) / Claudeアプリ / クロ(Discord・任意) / 定期タスク
Claude Code（司令塔 = ~/.claude/）
  ↓ ハーネス：CLAUDE.md・権限ルール・フック8本・記憶メモ・APIキー1か所
振り分け：Codex に頼む / スキル7本 / サブエージェント5体 / 外部API(xAI・OpenAI・Claude)
  ↓
成果物：HTML・SVG・Markdown・X下書き
  ↓ 公開前チェック（checker → codex-review）
公開：GitHub Pages ＋ Cloudflare Pages
```

### 2. 導入手順（Windows）

1. **WSL2 + Ubuntu を入れる**。管理者権限の PowerShell で `wsl --install -d Ubuntu` を実行し、再起動後に Ubuntu のユーザー名とパスワードを設定する。以降の作業はすべて Ubuntu のターミナル内で行う。
2. **Node.js と Claude Code CLI を入れる**。Node.js は公式手順（nvm など）で導入し、Claude Code は Anthropic の公式手順に従って入れる。`claude --version` で確認する。
3. **リポジトリを取得する**。
   ```bash
   git clone <このリポジトリのURL> ~/ttj-ai-ecosystem
   cd ~/ttj-ai-ecosystem
   ```
4. **インストールする**。
   ```bash
   bash install.sh
   ```
   `claude/` 以下が `~/.claude/` にコピーされます。既存ファイルは `~/.claude/backup-<日時>/` に退避され、`settings.json` は差分を見せて確認します（`-y` で省略可）。記憶メモ `memory/MEMORY.md` と `skills/.env` は既にあれば上書きしません。
5. **APIキーを書く**。`~/.claude/skills/.env` を自分で編集する（Claude はこのファイルを読まない決まり）。キーは `ANTHROPIC_API_KEY` / `OPENAI_API_KEY` / `XAI_API_KEY` / `XAI_MODEL` / `DISCORD_BOT_TOKEN` / `CLOUDFLARE_API_TOKEN` / `CLOUDFLARE_ACCOUNT_ID`。使うものだけ埋めればよい。
6. **起動して動作確認する**。WSL 内で `claude` を起動し、再起動後にフックと権限が効いていることを確かめる（例：`.env` を読ませようとするとブロックされる）。

Codex CLI は OpenAI の公式手順に従って導入してください。入れなくても `codex-review` スキルは reviewer エージェントで代替できます。

### 3. 中身の一覧

- `claude/` — `~/.claude/` に置くもの（CLAUDE.md、settings.json、hooks、agents、skills、memory）
- `design-system/` — 紺×金の TTJ デザイントークン（tokens.css）と見本ページ
- `templates/` — 各リポジトリに置く `project-CLAUDE.md` の雛形
- `bots/` — Grok Bot（X下書き・ニュース要約、定期実行）とクロ（Discord Bot、任意）
- `deploy/` — Cloudflare Pages の導入手順と GitHub Actions ワークフロー

### 4. モデルの使い分け

| 区分 | モデル | 担当 | エージェント |
|---|---|---|---|
| 軽い | haiku | ファイル確認・検索・差分/書式/JSONチェック | scout / checker |
| 方針決定済み | sonnet | 決まった編集・置換・実装・ライティング | builder |
| 判断がいる | opus | 文章/プロンプトの練り直し・レビュー | reviewer / architect |
| 特に重要 | fable | 全体設計・方針決め・複雑な変更・最終確認 | architect（使える環境なら） |

最初から重いモデルを使わず、軽い側で試して必要なら上げます。メインモデルの切り替えは人が行います。

### 5. 安全の仕組み

権限ルール（`settings.json`）とフック（`hooks/*.py`）で、次のものが止まるか確認になります。

- **拒否**：`sudo`、`git push --force` / `-f`、`.env`・`*.pem` の読み取り
- **フックでブロック**：`rm -rf /`・`rm -rf ~`、`--force-with-lease`、`.env` を cat/grep 等で読む操作、`curl ... | sh`、`id_rsa` 系の読み取り
- **確認が出る**：`git push`、`git reset --hard`、`rm`、`npx wrangler`（deploy 以外）、`gh`

止められたときは Claude に回避させず、**人が自分のターミナルで実行**してください。

### 6. 各リポジトリへの適用

- **CLAUDE.md**：`templates/project-CLAUDE.md` を 公開サイトのリポジトリ直下に `CLAUDE.md` としてコピーし、内容をそのサイト用に書き換える。
- **Cloudflare**：`deploy/github-actions/deploy-cloudflare-pages.yml` をサイトのリポジトリの `.github/workflows/` にコピーし、Secrets（`CLOUDFLARE_API_TOKEN`、`CLOUDFLARE_ACCOUNT_ID`）と Variables（`CF_PAGES_PROJECT`）を登録する。詳細は [deploy/cloudflare/README.md](deploy/cloudflare/README.md)。
- **Bot**：[bots/grok-bot/README.md](bots/grok-bot/README.md)、[bots/kuro-discord-bot/README.md](bots/kuro-discord-bot/README.md) を参照。

### 7. よくある質問

- **フックが動かない**：フックは `python3` が必要です。`python3 --version` で確認し、無ければ `sudo apt install python3`。インストール後に Claude Code を再起動する。
- **Windows ネイティブで動かしていい？**：いけません。PowerShell ではなく、WSL の Ubuntu 内で `claude` を起動してください（フックとパスが WSL 前提）。
- **設定が反映されない**：Claude Code を再起動する。`settings.json` を維持した場合は新しい設定が入っていないので、`bash install.sh` をやり直して上書きを承認する。
- **上書きされた設定を戻したい**：`~/.claude/backup-<日時>/` から戻す。
- **Claude が .env を読めない**：仕様です。キーは自分で編集し、必要な処理はスクリプトが自分で読みます。
- **cron が動かない（Grok Bot）**：WSL では `sudo service cron start` が必要なことがあります。確実に回すなら Windows タスクスケジューラを使う（bots/grok-bot/README.md）。
