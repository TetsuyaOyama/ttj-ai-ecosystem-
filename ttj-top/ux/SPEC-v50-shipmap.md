# SPEC v50 — 館内図を「宇宙船の見取り図」にする

決めた人：設計担当（Fable）。作者の希望：「館内図を、宇宙船ぽくカッコよく。インタラクティブなエリア地図とか」。

## 0. 守ること
- `base/index.html`・`out/`・`out-v49/`（いまの本番と同じ中身）は触らない。新しいパッチ `patches/90-shipmap.py` だけで足す（`apply(s)->s`、`helpers.rep/insert_before/insert_after`、目印は 1 回だけ出る文字列）。組み立ては `python3 -I apply.py --out out-v50/index.html`、`out-v50/ttj3d` は `cp -r out-v49/ttj3d out-v50/`。
- リンク先（href）・`target`・`rel`・`data-nav`・`data-room` は、いまの館内図（`<ul class="sn-plan">`）にあるものをそのまま使う。**新しい外部リンクや外部への通信は足さない。** URL の文字列をパッチに直接書かない（公開ブランチの語の検査に掛かる語が URL に入っている）。**リンクは、ページにある `ul.sn-plan` の各 `a`／`button` から JS で読み取って使う。**
- 創業者メモ（`aside.sn-memo`）の文は 1 字も変えない。
- 既存の開閉の仕組み（`openMenu`／`closeMenu`、Esc、外側クリック、リンクを押したら閉じる、Tab のフォーカスの循環）を壊さない。循環の対象は `ov.querySelectorAll('button,a[href]')` なので、**区画は本物の `<button>`、行き先は本物の `<a href>`（R-01 は `<button data-nav="report">`）で作る。**
- 実在の作品の宇宙船に似せない（特定の作品を思わせる形・名前・配色・用語を使わない）。船の名前は付けない。人物は描かない。実在の社名を足さない。
- 文体：案内は「です・ます」か体言止め。JS エラー 0。`prefers-reduced-motion: reduce` では動きを止める。
- 配色と書体は、ページの CSS 変数（`--df-sun` `--df-sun-hot` `--df-data` `--df-line` `--df-line-strong` `--df-text` `--df-text-2` `--df-text-dim` `--df-panel-solid` `--df-void` `--df-warn`、`--df-font-mono` `--df-font-sans`）だけで組む。

## 1. いまの作り（Haiku の洗い出し。行番号は out-v49/index.html）
- ボタン：行 3383 `<button class="sn-menu-btn" id="sn-menu-btn" … aria-controls="sn-overlay">館内図</button>`
- パネル：行 3387〜3405 `<div class="sn-overlay" id="sn-overlay" hidden role="dialog" aria-modal="true" aria-label="館内図メニュー">` → `.sn-overlay-inner` → `.sn-overlay-top`（`<span class="df-label">FLOOR PLAN / 館内図</span>` と `#sn-close`「閉じる ×」）→ `<p class="sn-here-line" id="sn-here-line">現在地：<b>未来レポート</b></p>` → `<ul class="sn-plan">`（R-01〜R-10）→ `<aside class="sn-memo">`。
- `ul.sn-plan` の中身：`li[data-room]` が 10 個。R-01 report は `<button type="button" data-nav="report">`、R-02 power／R-03 semi／R-04 server／R-05 sdv／R-06 finance／R-07 piping／R-08 hire／R-09 bichiku／R-10 blog は `<a href target="_blank" rel="noopener">`。各項目は `<i>R-0x</i><b>名前</b><small>説明</small>`。R-10 の `a` は class `ttj-blog-glow`。
- JS：行 4923〜4949（`// ---- 全画面メニュー`）。`ov` の click で `e.target.closest('a')` なら閉じる。keydown で Esc と Tab の循環。
- CSS：行 265〜286（`.sn-overlay` `.sn-overlay-inner`（スマホ：max-width 640px、PC ≥981px：右寄せの幅 min(460px,100%)）`.sn-plan` …）、2574〜2585。
- `li[aria-current=page]` で現在地を示す規則がある（現在地は R-01）。

## 2. 作るもの
パネルの中身の順：上の帯（題と「閉じる ×」）→ **見取り図** → **区画の案内カード** → 「一覧で見る」（いまの `ul.sn-plan` を `<details>` に入れて残す）→ 創業者メモ（そのまま）。
題は `DECK PLAN / 館内図`（「FLOOR PLAN」を「DECK PLAN」に）。`#sn-here-line`（現在地の行）は残し、見取り図の上に置く。

### 2-1. 見取り図（縦長、船首が上）
- 入れ物 `div.ship`：幅はパネルの中いっぱい（最大 420px、中央）、縦横比は 5:8 くらい。スマホ（幅 393・高さ 659）で、**上の帯＋現在地＋見取り図＋案内カードが、スクロールせずにほぼ収まる**高さにする（見取り図の高さは `min(56vh, 480px)` を目安に調整）。
- 背景の線画は `<svg aria-hidden="true">`：船体の外形（先のとがった船首、ふくらんだ胴、左右に小さな張り出し、船尾にエンジンの噴射口 3 つ）、甲板の仕切り線、細い目盛り、通信アンテナ、噴射の光。線は細い緑（`--df-line-strong`）、ところどころ `--df-data`。**線画だけで宇宙船と分かること。** 立体の陰影や写真風にはしない（設計図・計器の雰囲気）。
- その上に、区画の `<button class="ship-cell" data-room="…">` を、船体の中に収まるよう絶対配置（％指定）。区画の並び（船首→船尾）：

| 段 | 区画（区画名／表示する短い名前） | 対応 |
|---|---|---|
| 船首 | 艦橋／この報告の問い | ページ内 `#ttj-start` |
| 2 | 展望デッキ／CG 5本 | ページ内 `#cg-films` |
| 3 | 書庫デッキ／未来レポート（全幅・少し大きく） | R-01 report（`data-nav="report"`） |
| 4 左・右 | 通信アレイ／通信 ・ 演算コア／サーバー | R-05 sdv ・ R-04 server |
| 5 左・右 | 製造区画／半導体 ・ 金庫区画／金融 | R-03 semi ・ R-06 finance |
| 6 左・右 | 配管整備区画／配管溶接 ・ 発着ベイ／JapanUber黎明期 | R-07 piping ・ R-08 hire |
| 7 | 貯蔵庫／備蓄ガイド | R-09 bichiku |
| 船尾 | 機関室／発電 | R-02 power |
| 右舷の張り出し | エアロック／ブログ部屋 ↗（光る枠。いまの `ttj-blog-glow` の目立ち方を引き継ぐ） | R-10 blog |

  - `#ttj-start` と `#cg-films` がページに在ることを確かめる（無ければ、その区画は作らず報告）。この 2 つは新しい入口なので、案内カードの文は「この報告が何を確かめようとしているか」「音と読み上げつきの CG 5 本（約 6 分）」。
- 各区画のボタンの中：小さな番号（R-0x。新しい 2 つは `R-00a` などにせず、番号なしで `BRIDGE`／`OBS` の英字ラベル）＋区画名（和文、太め）＋短い名前（小さく）。字が枠からはみ出さないこと（幅 320〜430 で確かめる）。
- 現在地（書庫デッキ＝未来レポート）には、点滅する小さな灯と「現在地」の字。
- 動き（控えめに）：噴射の光がゆっくり明滅、船体の上を細い走査線が数秒に 1 回通る、選んだ区画の枠が光る。`prefers-reduced-motion: reduce` では全部止める。

### 2-2. 選ぶ・入る
- 区画を押す → その区画が「選択中」（`aria-pressed="true"`、明るい枠と淡い塗り）になり、下の案内カードが切り替わる。**押しただけでは移動しない。**
- 案内カード `div.ship-info`（`aria-live="polite"`、高さは固定して、切り替えでガタつかせない）：番号／区画名／正式な名前（`ul.sn-plan` の `<b>` の文字）／説明（`<small>` の文字）／**「入る →」**（別タブで開くものは「入る ↗（別のタブ）」）。「入る」は、`ul.sn-plan` の該当の `a` から href・target・rel を写した本物の `<a>`。R-01 は `<button type="button" data-nav="report">`（既存の `data-nav` の処理がパネルの中の新しいボタンでも働くか確かめる。働かないなら、元の R-01 のボタンを `.click()` する）。ページ内の 2 つは `<a href="#…">`。
- 開いたとき：最初に選ばれているのは現在地（書庫デッキ）。フォーカスは今までどおり「閉じる ×」。
- キーボード：Tab で区画を順に回れる（船首→船尾の順）。Enter／Space で選択。選択後、案内カードの「入る」に Tab で行ける。Esc で閉じる。フォーカスの見える枠を付ける。
- PC：区画にマウスを乗せると少し明るくなる（選択は押したとき）。

### 2-3. 一覧（残す）
- いまの `ul.sn-plan` は `<details class="ship-list"><summary>一覧で見る</summary>…</details>` の中にそのまま入れる（中身は 1 字も変えない）。JS が動かない・SVG が出ない端末では、`details` を開いた状態にして一覧だけでも使えるようにする（見取り図は JS が組み立て、成功したら `details` を閉じる、の順）。

## 3. 確かめ
- `tests/test_v50.py` を足す：JS エラー 0（1280×800、393×659、393×745）／館内図を開く → 区画が 11 個（ページ内 2 ＋ R-01〜R-10。作れなかったものは理由つきで減らす）／各区画を押すと案内カードの名前と「入る」の href が `ul.sn-plan` の該当と一致／押しただけではページが移動しない／「入る」（ページ内の 1 つ）を押すとパネルが閉じて飛ぶ／R-01 の「入る」で閉じる／Esc で閉じる／Tab がパネルの外へ出ない／`prefers-reduced-motion` で動きが止まる／区画の字が枠からはみ出していない（scrollWidth ≤ clientWidth）／創業者メモの文が out-v49 と同じ。
- 既存の `tests/test_v49.py` と `tests/test_v48.py --file out-v50/index.html` も通ること（意図して変えた所だけ、理由を書いて直す）。
- 写真：`/home/claude/site-out-shots/v50/` に、開いた直後・区画を 1 つ選んだ状態・エアロックを選んだ状態・「一覧で見る」を開いた状態を、393×659・393×745・1280×800 で。**自分で開いて見て**、宇宙船に見えるか、字が読めるか、重なりが無いかを確かめ、足りなければ直す（2 周まで）。
- ファイルの作成・編集は Write／Edit。Bash は単純な 1 コマンドずつ（長い処理はスクリプトをファイルにしてから実行）。index.html は長い行があるので Read で全体を読まない。

## 4. 報告
作ったもの／仕様と違う形にした所と理由／検査の結果／見ていない・弱い点／作者に確かめたい点、を短い箇条書きで。
