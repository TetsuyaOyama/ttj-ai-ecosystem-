# ANCHORS-v49（探索結果のみ。編集はしていない）

対象：/home/claude/site-work/v46/out/index.html（1,819,080 バイト / 16,521 行）
方法：Python で行ごとに部分文字列を検索（UTF-8 のまま）。「回数」はファイル全体の出現数。抜き書きは該当行の前後を切り出したもので、長い行では省略している。CSS・JS のコメント内の出現も回数に含む。

## [1] 表紙

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 「AGIの進歩が」（表紙の説明文） | 3430 | `<span class="ls-short">AGIの進歩が産業と宇宙へ波及する条件を、出典と体験装置で検証します。</span>` | 1 | `span.ls-short`（`#cover .land-sub` の中）。CSS：L430 の基本規則は `display:none`。L527 は `display:block`（L524 の `@media (max-width:700px) and (max-height:720px)` の中）。L3317 も `display:block`（L3306 の `@media (max-width:700px)` の中）。つまりスマホ幅では表示される。 |
| 「ブログ部屋」ボタン（全出現） | 3401 / 3451 / 3620 / 3620 | 3401: `<b>ブログ部屋 ↗</b>`（メニューの一覧）／3451: `...rel="noopener">ブログ部屋 ↗</a>`（表紙）／3620: `<span class="ttj-blog-promo-t">ブログ部屋 — AIの進化・科学・未来社会の読みものを更新しています。</span>` と `<a class="df-btn ttj-blog-btn" ...>ブログ部屋 ↗</a>` | 4 | 3451 は表紙のリンク。3620 は `p.ttj-blog-promo`（レポート内の案内）。 |
| 「AGI仮説の検証日まで」 | 3433 | `<div class="cd-label">AGI仮説の検証日まで — 2030.01.01 JST</div>` | 1 | `div.cd-label`（表紙の検証カウントダウン `.cd-wrap` の中）。CSS の非表示規則は未確認。 |
| 「2030年は予言ではなく」 | 3442 | `<p class="ttj-hypothesis">2030年は予言ではなく、見立てを検証する基準日である。` | 1 | `p.ttj-hypothesis`。CSS：L481 `.ttj-hypothesis,.land-scroll-cue{display:none}` は L469 `@media (max-width:700px)` の並びにある（行の位置からの判断で、閉じ括弧までは確認していない）。L486 は L484 `@media (max-height:700px) and (min-width:701px)` の中。 |
| TED-AI の囲み（「TED-AI」） | 3446 | `<details class="ted-ai"><summary class="ted-k">TED-AI</summary><p class="ted-t">ほぼすべての認知課題で…` | 6（表紙の本文は 3446 の 2 か所） | `details.ted-ai`。CSS の表示規則：L2571 `@media (max-height:700px){#cover .ted-ai{display:none}}`。L2567 はスマホ幅で閉じた札の余白のみ。他の 4 件は CSS／JS のコメント（L2547, L2573, L3254, L13131）。 |
| TED-AI 囲みの「運命」 | 3446 | `…当社はこれを運命と受け取ることにした。</p>` | 2 | 3446 が表紙の文。もう 1 件は L11495 のボタン「運命を計測する」（別の機能）。 |
| 「new website published」 | 3426 | `<span class="ls-pub">(new website published Apr 2025!)</span>` | 1 | `span.ls-pub`（`p.land-since > span.ls-yr` の中）。CSS：L407（配色）、L3329（字間のみ）。非表示ではない。 |
| 「8つの講座」 | 見つからず | 「8つの講座」（連続表記）は 0 件 | 0 | 下の「8 つの講座」を参照。 |
| 「8 つの講座」 | 3453 | `<span class="lec-s">現場の経験から作った 8 つの講座</span>` | 2 | 3453 は `aria-label="講義室（現場の経験から作った 8 つの講座）"` と `span.lec-s`。`div.lec-row` の中。 |
| 「つの講座」 | 3453 | （上と同じ行） | 2 | 同上。 |
| 「構想画を拡大」 | 3455 / 3505 / 3506 / 3507 / 3508 | 3455: `<button type="button" class="df-link ttj-art-tag" data-ttj-art="hero">構想画を拡大 ↗</button>`／3505–3508: `<span>構想画を拡大 ↗</span>` が 4 件（各 `button.ttj-art-button`） | 9 | 9 件のうち 4 件は aria-label の「…の構想画を拡大」。3455 は構想画タブ（`data-ttj-art="hero"`）。 |
| 「演出をもう一度見る」 | 3456 | `<button type="button" class="df-link land-replay" id="replay-btn" aria-label="冒頭の演出をもう一度見る">演出をもう一度見る ↻</button>` | 4 | `button#replay-btn.land-replay`。3456 に 2 件（aria-label と本文）。L507 はCSS コメント、L4772 は JS コメント。 |

## [2] 表紙・ヘッダーのボタン

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 「旅立ち」 | 3449 | `<a class="df-btn mb-btn" id="launch-btn" href="#cg-films"><span>旅立ち</span></a>` | 2 | ボタン（`a.df-btn#launch-btn`、`span.mb-split` の中）。他の 1 件は L2638 のコメント。 |
| 「導入」 | 3450 | `<a class="df-btn" href="#ttj-start">導入</a>` | 32 | ボタン（リンク）。`>導入<` の完全一致は 1 件。他は CSS／JS コメントや「導入へ戻る」など。 |
| 「MENU」 | 3383 | `<button class="sn-menu-btn" id="sn-menu-btn" type="button" aria-expanded="false" aria-controls="sn-overlay">MENU</button>` | 7 | ボタン（ヘッダー）。他はコメント（L283, L2573, L12935, L12949, L13100）と、L3650 の説明文「MENU から」。 |
| 「目次」 | 3649 / 16101 | 3649: `<a href="#ttj-toc" class="dk-rep">目次</a>`（読書ドック）／16101: JS が作る同じリンク（`data-open-chtoc="1"`） | 55（`>目次<` は 2 件） | リンク（ボタンではない）。見出しとしての「目次」は L3488 の `<h2 id="ttj-toc-title" class="ttj-toc-heading">全22章の目次</h2>`。表紙の「目次」（390 幅で 8px の位置）は、この文字列の HTML 要素を特定できず。 |
| 演出 01〜05（スマホ用の並び） | 15363–15367 ほか | `{num:'01',key:'play-earth-launch',...,title:'演出 01：地球離脱（音と読み上げつき。別のタブで開く）'}` | 「演出 01」1 件（L15363）／「演出 0」6 件（L15363–15367 ほか、L15547）／「演出0」7 件（L15516–15557） | 全部 JS の配列。HTML の見えるボタンは見つからず。L15363–15367 が `演出 01`〜`05` の表記（空白あり）、L15516–15557 が `演出01`〜`05`（空白なし）。L15547 はコメント。 |

## [3] 第1章〜第22章

### 第1〜18章（JS で描画）

| 項目 | 行番号 | 内容 | 回数 | メモ |
|---|---|---|---|---|
| 章の並び（データ） | 6511 | `const ttjCoursePlan=[{"key": "overview", "old": 6, "part": 1, "title": "AIの進歩を、知能・生産・暮らしの地図で見る", "question": "AIの能力向上が…"}, …]` | 18 件 | 1 行に 18 件まとまっている。キー順：overview, agents, science, intelligence-lab, robotics, industry, energy, economy, control, governance, space, space-now, civilization-lab, gallery, filter, story, values, ledger。「old」の値（6, 0, 1, 8…）の意味は未確認。 |
| 章の入れ物（開始行） | 6529（描画関数） | `'<h2 class="accordion-header"><span class="ttj-ch-no">'+(f.no\|\|(f.supp?'補':String(index+1).padStart(2,'0')))+'</span>…` | — | DOM は実行時に作られる。静的な HTML には章の入れ物がない。`id` は描画コードの中に見つからず（見つからず）。 |
| 閉じた状態の見出し | 6529 | `<h2 class="accordion-header"><span class="ttj-ch-no">…</span><span class="ttj-ch-sp">　</span><span class="ttj-ch-title">…</span></h2>` | — | 要素：`h2.accordion-header` > `span.ttj-ch-no` と `span.ttj-ch-title`。 |
| 「問い」の要素 | 6529 | `<p class="ttj-chapter-deck"><span class="ttj-chapter-kind">…</span>'+ttjEscape(f.question)+'</p>` | — | `p.ttj-chapter-deck`（中に `span.ttj-chapter-kind` と問いの文）。 |

### 第19〜22章（HTML に静的に書かれている）

| 章 | 開始行 | id | 閉じた状態の見出し要素 | 問いに当たる要素 | メモ |
|---|---|---|---|---|---|
| 19 | 5781 | なし（`data-ttj26-chapter="19"`） | 未特定（見つからず） | `p.ttj26-lead`（5782）。問いの要素とは断定できない。 | `article.ttj26-essay.ttj27-accel`。`span`/`p.ttj26-chapter-code` は 5782。 |
| 20 | 5913 | なし（`data-ttj26-chapter="20"`） | 未特定（見つからず） | `p.ttj26-lead`（5914） | `article.ttj26-essay.ttj27-accel.ttj28-check`。`ttj26-chapter-code` は 5914。 |
| 21 | 6303 | なし（`data-ttj26-chapter="21"`） | 未特定（見つからず） | `ttj26-lead` は 6305 付近（未確認） | `article.ttj26-essay.ttj28-check`。`ttj26-chapter-code` は 6305。 |
| 22 | 6442 | なし（`data-ttj26-chapter="22"`） | 未特定（見つからず） | `p.ttj26-lead`（6443） | `article.ttj26-essay.ttj29-rsa`。`ttj26-chapter-code` は 6443。 |

### 本文の文（各文の出現）

| 文 | 行番号 | 抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 競争力を決めるのは、AIに任せられる仕事の範囲 | 5907 | `<p class=\"ttj26-takeaway\">競争力を決めるのは、AIに任せられる仕事の範囲と、その完了を確かめる仕組みである。</p>` | 1 | JS の文字列の中（エスケープあり）。章は特定できず。 |
| 研究自動化の鍵は | 5907 | `<p class=\"ttj26-takeaway\">研究自動化の鍵は、AIと実験装置と検証の工程を、一つの循環としてつなぐことにある。</p>` | 1 | 同上 |
| ロボットの実力は、最高の実演と | 5907 | `<p class=\"ttj26-takeaway\">ロボットの実力は、最高の実演と、働き続けた実績の両方で評価する。</p>` | 1 | 同上 |
| AI設備の計画には、電力を確保できる時期を | 5907 | `<!--lab:power--><p class=\"ttj26-takeaway\">AI設備の計画には、電力を確保できる時期を、最初から組み込む必要がある。</p>` | 1 | 同上 |
| 自動化の範囲を広げるのであれば | 5907 | `<p class=\"ttj26-takeaway\">自動化の範囲を広げるのであれば、同じ速さで、検証と復旧の仕組みも整える必要がある。</p>` | 1 | 同上 |
| ロボットとの宇宙開拓は、通信・保守・運用 | 5907 | `<p class=\"ttj26-takeaway\">ロボットとの宇宙開拓は、通信・保守・運用という具体的な課題から研究する。</p>` | 1 | 同上（JS の文字列） |
| 答えは、データと曲線の選び方で動く | 5900 | `<p class="ttj26-takeaway">答えは、データと曲線の選び方で動く。どの仮定に結論が依存しているかを…</p>` | 1 | 章 19 の静的な記述（5781〜5912 の間）。エスケープなし。 |
| 最速の筋書きは、成立条件の一覧として読めば | 6293 | `<p class="ttj26-takeaway">最速の筋書きは、成立条件の一覧として読めば検証できる。…</p>` | 1 | 章 20 の静的な記述（5913〜6302 の間）。 |

## [4] 読み方・凡例・その他

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 「読み方」の節（見出し） | 3463 | `<article class="ttj-ask"><p class="ttj-ask-no">03 / HOW</p><h3>読み方</h3>` | 7（うち見出しは 3463） | `article.ttj-ask` の中。`id` はなし。上位は `section#ttj-start`（3463）。 |
| 凡例「出典ブロック」 | 3463 / 3488 | `<li><span class="ttj-badge b-fact">出典ブロック</span>発表・研究で確かめた内容</li>` | 2 | `ul.ttj-badge-legend`（aria-label「本文の書き分け」）。 |
| 「ほかの12章」 | 3463 / 3571 | 3463: `…ほかの12章は、第1章の「確度の地図」…` ／ 3571: `<dt>ほかの12章</dt>` | 2 | 3571 は版の一覧（`dl`）。 |
| HIGH-CONFIDENCE EXTRAPOLATION | 5184 | `<span class="tier t-ext">HIGH-CONFIDENCE EXTRAPOLATION</span>` | 1 | `span.tier.t-ext` |
| TTJ BASE SCENARIO | 5140 / 5184 | 5140: `<span class="tier t-base">3. TTJ BASE SCENARIO</span>`／5184: `<span class="tier t-base">TTJ BASE SCENARIO — 基本シナリオ</span>` | 2 | `span.tier.t-base` |
| 「この章の用語」（第5・6・11・12・13章） | 6526 | `<div class="ttj-term-chips"><span>この章の用語</span>'+terms+'</div>` | 1 | JS の描画テンプレートに 1 件のみ。章ごとに個別の行はなし（5・6・11・12・13 章とも見つからず）。 |

## [5] id="cg-films"（映画の節）

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 節の開始・見出し | 3462 | `<section id="cg-films" class="ttj-block" aria-labelledby="cg-films-title">…<h2 id="cg-films-title" class="cgf-title">` | 1 | `section#cg-films`、見出し `h2.cgf-title`。 |
| 「最初から順に見る」 | 3462 | `<a class="df-btn cgf-first" href="ttj3d/play.html?s=earth-launch" target="_blank" rel="noopener">▶ 最初から順に見る</a>` | 1 | `a.df-btn.cgf-first` |
| 5 枚のカード（play.html?s=） | 3462 | `<li><a class="cgf-card" href="ttj3d/play.html?s=earth-launch" …`（1）、`…?s=moon-factory`（2）、`…?s=mercury-dismantle`（3）ほか | 「play.html?s=」18 件 | `ul.cgf-grid` > `li` > `a.cgf-card`。カードの 5 行は同じ行（3462）の中。 |
| 定義カード 3 枚の入れ物 | 3462 | `<div class="cgf-terms"><article class="cgf-term"><h3>ダイソンスウォ…` | 「cgf-term」11 件 | `div.cgf-terms` と `article.cgf-term`（3462 の中）。3 枚の数は未数え。 |
| 出典「Kardashev」 | 3462 / 3516 | 3462: `<a href="https://en.wikipedia.org/wiki/Kardashev_scale" …>Wikipedia「Kardashev scale」</a>` | 11 | 3462 の出典のほか、3516 の用語集に出る。 |
| 出典「Wikipedia」 | 3462 等 | 3462 のほか、3516（用語のリンク）、5541、5662、10360 | 21（「wikipedia」小文字を含む） | 大文字の「Wikipedia」は 5 件（3462, 3516, 5541, 5662, 10360）。 |
| 「もとになった章へ戻る」 | 3462 | `<p class="cgf-back"><span>もとになった章へ戻る：</span><a href="#ttj-report-section-19" …>第20章 シンギュラリティ…` | 1 | `p.cgf-back`。 |
| 「4×10」（太陽の出力） | 3462 | `太陽なら約4×10<sup>26</sup> W` | 1 | 3462 の定義カード本文。 |
| 「3.8×10」 | 5265 / 5298 | 5265: `太陽の出力は<b>約3.8×10<sup>26</sup>W</b>である。` ／ 5298: `（約3.8×10^26 W）級のエネルギー…` | 2 | 5265 は `li`、5298 は説明文。 |
| 「実写版」 | 3462 | `おまけ：実写版「7つのブレーキ」全編版（序章＋全7話・13分8秒）は…` | 1 | `p.cgf-bonus`。 |
| 「このセクションの風景としてどうぞ」 | 見つからず | 0 件 | 0 | 試した語句：「このセクションの風景としてどうぞ」。 |
| id="cg-strip" | 16487 | `id="cg-strip"`（CSS のセレクタで 16422–16424 にも） | 1（id）／21（cg-strip 全体） | id は JS の文字列（16487）。HTML の静的要素は見つからず。 |

## [8] 固定時の文言・最新の解説

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 「固定時（2026.07）の文言のまま」 | 5908 | `<p>予測の命題・確率・期限・判定基準と出典は、固定時（2026.07）の文言のままである。説明の文章は2026年11月に改稿した。` | 1 | `div.ttj26-archive-note` の中（JS の文字列、エスケープあり）。 |
| 「最新の解説と予測」 | 5908 | `…最新の解説と予測（PROJECTION）は第2・3・5・7・9・12章（2026.09.06）にあ…` | 1 | 同じ行。 |
| 別の類似文（参考） | 3571 | `<p class="ttj-flow-archive">予測の命題・確率・期限・判定基準は、固定時の文言のまま保存している。` | 1 | 「固定時（2026.07）」の括弧はない。 |

## [10] ALERT

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| ALERT（表示） | 3440 | `<div class="cd-alert" role="note"><span class="cd-alert-k">⚠ ALERT</span>予測の前倒しが相次いでいる。` | 3（表示は 3440 の 1 件） | `div.cd-alert` > `span.cd-alert-k`。他 2 件は CSS コメント（L3275, L3351）。 |

## [11] 「旧版の説明を参照する」

| 項目 | 行番号 | 抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 「旧版の説明を参照する」 | 3516（3 件とも同じ行） | `<details class="ttj-term-history"><summary>旧版の説明を参照する</summary><div class="g-def">…` | 18 | 全件が `details.ttj-term-history` > `summary`。用語集（3516）の中。 |

## [12] 節の開始行と id

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 「22の章を、6つの部屋でたどる」 | 3486 | `<h2 id="ttj-structure-title" class="ttj-structure-title">22の章を、6つの部屋でたどる</h2>` | 1 | `section#ttj-structure` の中。 |
| 「全22章の目次」 | 3488 | `<h2 id="ttj-toc-title" class="ttj-toc-heading">全22章の目次</h2>` | 3（うち見出し 3488） | `nav#ttj-toc`。他は 3463 のリンク「全22章の目次を見る」と JS（L6528）。 |
| 「知能から文明まで、6つの部屋で読む」 | 3571 | `<h2 class="ttj-reading-report-title">知能から文明まで、6つの部屋で読む</h2>` | 1 | id なし。 |
| 「未来レポートを読む」 | 3583 | `<div class="ttj-reading-tools" id="ttj-tools"><h2 id="ttj-current-room">未来レポートを読む</h2>` | 1 | `div#ttj-tools`。 |
| 構想画 4 点のタブ：「SCENE 01」 | 3505 | `<figcaption><small>SCENE 01 / ORBITAL FORGE</small><h3>地球軌道の産業拠点</h3>` | 3 | 他は L13640（JS の HUD）、L15516（演出の配列）。 |
| 「SCENE 02」〜「SCENE 04」（構想画） | 3506 / 3507 / 3508 | `<small>SCENE 02 / THE RECURSIVE FACTORY</small>`、`SCENE 03 / BEYOND THE GRAVITY WELL`、`SCENE 04 / A WORLD WORTH LIVING IN` | 各 1 | `figcaption` の中。 |
| 「VISUAL SPECULATION」 | 3510 | `<p class="ttj-art-note">VISUAL SPECULATION — 4点のSF画は、AIによる構想表現である。` | 1 | `p.ttj-art-note` |
| id="ttj-movie" | 3512 | `<div id="ttj-movie" class="ttj-movie-merged ttj-movie-compact">` | 1 | 映画の節。 |
| id="ttj-movie-epic" | 3514 | `<div id="ttj-movie-epic" class="ttj-movie-merged ttj-movie-compact">` | 1 | 映画（壮大編）。 |
| 用語集「用語集：26語」 | 3516 | `<details class="ttj-block ttj-fold" id="ttj-glossary"><summary class="ttj-fold-head"><span class="ttj-fold-label">用語集：26語</span><h2 class="ttj-heading">用語の定義</h2>` | 1 | `details#ttj-glossary`。 |
| 「用語の定義」 | 3516 | （上と同じ行） | 1 | `h2.ttj-heading` |
| 「ほかの展示室へ」 | 1821 / 1889 / 2590（CSS コメント） | `/* #god-gate：レポート末尾の「ほかの展示室へ」 */` ほか | 4 | HTML の要素は見つからず（コメントのみ確認）。 |
| 第22章の終わり | 見つからず | 6442〜6525 の範囲内。終わりの要素は未特定。 | — | 「この章の用語」の行は 6526 で、描画テンプレートにある。 |
| 右下の「用語」ボタン | 3649 | `<button type="button" class="dk-rep" data-ttj-word-open="">用語</button>` | 1 | `nav.ttj-reading-dock`（3649）の中。押したときの JS（`data-ttj-word-open` の処理）は見つからず。 |
| 目次の引き出しの中の「上の節へ」リンク（href="#..."） | 3649 / 3488 | 3649: `<a href="#ttj-start" class="dk-rep">導入へ戻る</a>`、`<a href="#ttj-toc" class="dk-rep">目次</a>`／3488: `<a href="#ttj-report-section-1" data-ttj-go="science">…` | — | 読書ドックのリンクは静的。章の目次パネル（`#ttj-chtoc-list`、3650）の中のリンクは JS で作られる（L15841, L15991–15996）。 |

## [13] 構想画・映画・震災

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 「SCENES」 | 15362 | `var SCENES=[` | 9 | JS の配列（演出用）。 |
| 「構想画／演出」 | 見つからず | 0 件 | 0 | 試した語句：「構想画／演出」。 |
| 「地球脱出」 | 2729 / 2805 / 13139 他 | `/* 96-earth-launch.css — 地球脱出の演出「重力の井戸を越える」…` | 6 | 6 件はいずれもコメント。HTML の見える文字は見つからず。演出 01 のタイトルは L15363 では「地球離脱」。 |
| 「JapanUber黎明期」 | 3376 / 3453 | 3453: `<a class="lec-btn" href="hire.html" …>JapanUber黎明期</a>` | 2 | 3376 は `a.sn-chip` 相当のメニュー。3453 は講義室のボタン。 |
| 「UVER」 | 3376 / 3399 / 3453 | 3399: `<b>新時代旅客ドライバー（UVER）の仕事 ↗</b>` | 5 | 3453 と 3376 は aria-label や同じボタン。 |
| 「震災への備え」 | 3400 | `<b>震災への備え（備蓄） ↗</b><small>災害・武力攻撃・長期供給障害への備え</small>` | 1 | `a[href="bichiku.html"]`（メニューの一覧）。 |
| 「備蓄ガイド：」 | 見つからず | 「備蓄ガイド：」（コロン付き）は 0 件 | 0 | 「備蓄ガイド」は 3 件：L510・L1889 は CSS コメント、L3595 は `<b>備蓄ガイド ↗</b>`（`button` の `bichiku-trigger`）。 |

## [14] 長文の章と数字（第19・20・22章）

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 「この章は長文である」 | 13055 | `p.textContent = 'この章は長文である（読了の目安 約' + min + '分）。` | 1 | JS が作る文（静的な記述なし）。 |
| 「結論を先に書く」 | 6443 | 第22章の本文（6442 開始） | 1 | 章 22 の中。 |
| 88.6 | 5796（章 19）、5068（前の節のボタン） | 5796: `…2024年以降で88.6日である。` | 13 | 章 19 の中は 5796 の 1 件。他はボタン `data-ext-preset="88.6"`（5068）など。 |
| 196.5 | 5796（章 19）、5066（前の節のボタン） | 5796: `…通期（2019年〜）で196.5日、…` | 8 | 同上 |
| 2027年5月 | 5697（章 19 より前）、5823（章 19）、6052（章 20） | 5823: `…超人的AI研究者（SAR）の中央値は、Danielが2027年5月、…` | 3 | 章 19 の中は 5823。 |
| 2028年7月 | 見つからず | 0 件 | 0 | 試した語句：「2028年7月」。 |
| 16時間 | 5794 / 5811（章 19）、5095（章 18 側） | 5811: `…16時間を超…` | 10 | 章 19 の中は 5794 と 5811。 |
| 27件 | 6031 / 6042 / 6150（章 20） | 6150: `…うち、16件を確認でき、8件は一部を確認できた。` | 3 | 章 20 の中。 |
| 16件 | 6150（章 20） | `…27件のうち、16件を確認でき、8件は一部を確認できた。` | 1 | 章 20 の中。 |
| 8件 | 6033 / 6057（章 20）ほか | 6033: `…数字の検算（18件。表9）…` などの表セル | 6 | 章 20 の中の表。 |
| 0.5〜2 | 5944 / 5954 / 6076（章 20） | 5944: `…計算資源を一定とする補正後は約0.5〜2（…` | 5 | 章 20 の中。 |
| 「0.5」「約0.5」 | 5944 / 5954 / 6076 | 「約0.5」は 6 件 | 「約0.5」6 件、「0.5」単独（「「0.5」」の形）は 0 件 | 上の「0.5〜2」と同じ行。 |

## [15] 第6部

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 「第6部」 | 3488 / 15488 | `<span class="ttj-toc-parttitle">第6部　加速の測定・7つのブレーキと2100年の分岐</span>` | 2 | 3488 は目次（`nav#ttj-toc`）。15488 は JS の表示名。 |
| 「加速の測定」 | 3487 / 3488 / 6512 ほか | `<strong>加速の測定・2100年の分岐</strong>`（3487）／`<p class="ttj-toc-partlead">本編を締めくくる四つの章。測定と…`（3488） | 4 | 6512 は章の計画データ（JS）。 |
| 第6部の導入文 | 3488 | `<p class="ttj-toc-partlead">本編を締めくくる四つの章。測定と…</p>` | 1 | `p.ttj-toc-partlead`。 |
| 「提供された内容メモ」 | 5923 / 6292 / 6309 | 6309: `…提供された内容メモの記載…` | 3 | 5923 は章 20 の中、6292 も章 20 の中、6309 は章 21 の中。 |

## [16] 「一夜にして爆発するのではなく」

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 「一夜にして爆発するのではなく」 | 6309 | `<p>シンギュラリティ後の変化は一夜にして爆発するのではなく、物理・社会の「7つのブレーキ（律速要因）」…` | 1 | 章 21 の中（6303 以降）。 |

## [17] 第22章

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 「10の対策」の一覧の直前の行 | 6461 / 6462 | 6461: `<h3>2. 続報 — 「パラノイアのための10の対策」</h3>`／6462: `<p>2日後の11月28日、…10の対策を投稿した。` | 3 | 直前の行は 6461（見出し）。一覧そのものの行は未特定。 |
| 「Groupp」（公開） | 6479 | `<span>公開 Groupp ／ 確認 2026.11.30</span>` | 1 | `span` の中（出典）。 |
| 「PostQuantum」（公開） | 6492 | `<span>公開 PostQuantum ／ 確認 2026.11.30</span>` | 1 | 同上。 |
| 「実際に公開された成果である」 | 6485 | `…いずれも2026年後半に実際に公開された成果である。` | 1 | 章 22。 |
| 「第18章の台帳に」 | 6501 | `<p>本章は第18章の台帳に、この一件を次の形で残す。` | 1 | 章 22。 |
| 「IR 8547」 | 6489 / 6491 / 6492 | 6491: `<span class="ttj26-label">FACT / NIST IR 8547 最終版（2026.10.27）</span>` | 3 | 章 22。 |

## [18] PROJECTION S2

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 「PROJECTION S2」 | 6174 / 6176 | 6174: `<h4 class="ttj27-sub">本章で置く見立て：PROJECTION S2</h4>`／6176: `<span class="ttj26-label">PROJECTION S2 / 2027–2032</span><h3>物理ボトルネックの優位性と医療革新の実装</h3>` | 2 | 章 20 の中。命題の文は 6176 の `h3` が見出し。文の全体は行の中に続く。 |

## [19] 第11〜12章付近の文

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 「欠けていたのは」 | 5192 | `…NASAの1980年夏季研究は、月面の自己複製工場を工学設計の水準まで具体化した。欠けていたのは…` | 1 | 章 19 より前の本文（章番号は未特定）。 |
| 「データになったのである」 | 見つからず | 0 件 | 0 | 試した語句：「データになったのである」。 |
| 「三つの歯車はいずれも既知」 | 5192 | `<p class="quote"><b>本レポートの読み：</b> …三つの歯車はいずれも既知であり、…` | 1 | 同じ行。 |

## [20] 原題・版・画像

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 「原題・版の位置づけ」（最初の 3 件） | 6526 | `<details><summary>原題・版の位置づけ</summary><p>'+ttjEscape(d.title)+'…` | 1 | JS のテンプレートに 1 件のみ。 |
| 「物質コンパイラが原子を組んで」 | 5904 | `<figcaption class=\"ttj-ch-cap\">第3章「科学」— 物質コンパイラが原子を組んで製品を生むところ。` | 1 | JS の文字列。 |
| 「2050年代の街角」 | 5904 | `<figcaption class=\"ttj-ch-cap\">第16章「物語」— ロボットと人が行き交う2050年代の街角。` | 1 | JS の文字列。 |
| 各章の画像の説明の class（3 例） | 5904 | `<figcaption class=\"ttj-ch-cap\">第1章「地図」…</figcaption>`（ほか第3章・第16章も同じ） | — | 3 例とも `figcaption.ttj-ch-cap`。 |

## [24] 「問い」の節

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 「THE QUESTION」 | 3463 | `<p class="ttj-reading-eyebrow">THE QUESTION / 本レポートの問い</p>` | 1 | `p.ttj-reading-eyebrow`（`section#ttj-start`）。 |
| 「01 / WHY」 | 3463 | `<article class="ttj-ask"><p class="ttj-ask-no">01 / WHY</p><h3>問題の所在</h3>` | 1 | `p.ttj-ask-no` |
| 「02 / WHAT」 | 3463 | `<p class="ttj-ask-no">02 / WHAT</p><h3>本レポートが示すこと</h3>` | 1 | 同上 |
| 「03 / HOW」 | 3463 | `<p class="ttj-ask-no">03 / HOW</p><h3>読み方</h3>` | 1 | 同上 |
| 「STRUCTURE」 | 3486 | `<p class="ttj-reading-eyebrow">STRUCTURE / 構成</p>` | 1 | `header.ttj-structure-head` の中。 |
| 「FLOOR GUIDE」 | 3488 | `<p class="ttj-reading-eyebrow">FLOOR GUIDE / 6部22章の目次</p>` | 1 | `nav#ttj-toc` の中。 |

## [25] スライダーの input

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| id="sim-alpha" | 5205 | `<input type="range" id="sim-alpha" min="0" max="99" value="50">` | 1 | |
| id="sim-hw" | 5207 | `<input type="range" id="sim-hw" min="12" max="40" value="20">` | 1 | |
| id="kg-rate" | 5283 | `<input type="range" id="kg-rate" min="3" max="50" value="20">` | 1 | |
| id="kg-year" | 5285 | `<input type="range" id="kg-year" min="2026" max="2300" value="2100">` | 1 | |

## [26] 演出の文言・スキップ

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 「太陽に火が入っていきます」 | 4565 | `'太陽に火が入っていきます。その光と熱が、すべての建造を動かすエネルギー源です。',` | 1 | JS の文字列（演出の字幕）。 |
| 「スキップ」（ESC 表示） | 3419 | `<button id="sw-skip" type="button">スキップ<span>ESC</span></button>` | 5（表示は 3419 の 1 件） | `button#sw-skip`。他 4 件はコメントと CSS。 |

## [29] 付録コラムと予言

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 「付録コラム」 | 5577 / 5957 / 6199 | 5577: `<summary>2025.12 付録コラム——超知能と医療についての私的な覚え書き（クリックで展開）</summary>` | 3 | 5577 は `details.aux-column` の中。5957・6199 はリンク。 |
| 「PROPHECY」 | 5558 / 5565 | 5558: `<div class="p-label">PROPHECY — 創業者の予言</div>`／5565: `<div class="p-sig">— FOUNDER'S PROPHECY / TTJ.TOKYO / FIXED 2026.07</div>` | 2 | `div.p-label`、`div.p-sig`。 |
| 「創業者の予言」 | 5558 | （上と同じ行） | 1 | |

## [30] 広告枠

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 「>AD<」 | 7810 / 7823 | 7810: `let out = '<span class="ad-tag">AD</span>';` | 2 | JS の文字列（広告の表示）。 |
| 「TEDDYWORKS」 | 7780（広告）／2547（CSS コメント） | 7780: `NHKにも紹介されたTEDDYWORKSが送る、これからの懸垂器具のNEWフォルム…` | 2 | 広告の本文は JS の文字列。 |
| 「社名が似ているご縁」 | 7782 | `<span class="fa-note">社名が似ているご縁で紹介<br>個人的に…` | 1 | JS の文字列。 |

## [食13] 加速の測定

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 「加速の測定・2100年の分岐」 | 3487 / 15488 | 3487: `<a href="#ttj-report-section-18" data-ttj-go="accel"><small>06</small><strong>加速の測定・2100年の分岐</strong></a>` | 2 | 3487 は目次のリンク（`strong`）。15488 は JS の表示名。 |
| 「加速の測定・7つのブレーキ」 | 3488 / 6512 | 3488: `<span class="ttj-toc-parttitle">第6部　加速の測定・7つのブレーキと2100年の分岐</span>` | 2 | 6512 は章の計画データ（JS）。 |

## [食25] 閉じるボタン

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 「閉じる ×」 | 3389 | `<button type="button" id="sn-close" class="sn-close">閉じる ×</button>` | 11（表示は 3389 の 1 件） | `button#sn-close.sn-close`（MENU のパネル内）。他は CSS／JS のコメント（L2332, L2573 など）。 |
| 「閉じる ✕」 | 見つからず | 0 件 | 0 | 試した語句：「閉じる ✕」。 |
| 「閉じる×」 | 見つからず | 0 件 | 0 | 試した語句：「閉じる×」。 |

## [食10] 稼働年数

| 項目 | 行番号 | そのままの抜き書き | 回数 | メモ |
|---|---|---|---|---|
| 「稼働」「年目」「10.0」 | 3479 | `<div class="lm-v" id="lm-years">稼働 10.0年目</div>` | 「年目」1 件、「稼働」46 件 | 数字の初期値は HTML に静的に書かれている。この数字を作る JS の行は、`lm-years` の検索では見つからず（見つからず）。 |

---

## 見つからなかった項目（まとめ）

- 「8つの講座」（連続表記）：0 件。実際は「8 つの講座」（空白あり、3453）。
- 「構想画／演出」：0 件（試した語句）。
- 「2028年7月」：0 件（試した語句）。
- 「データになったのである」：0 件（試した語句）。
- 「このセクションの風景としてどうぞ」：0 件（試した語句）。
- 「閉じる ✕」「閉じる×」：0 件（試した語句）。
- 「備蓄ガイド：」（コロン付き）：0 件（試した語句）。「備蓄ガイド」は 3 件。
- 「定義カード 3 枚の入れ物」：`cgf-term` は 11 件あったが、3 枚の数の確認は未実施。
- 第1〜18章の固定 id：見つからず（描画時に作られる）。
- 第19〜22章の閉じた状態の見出し要素：未特定。
- 第22章の終わりの要素：未特定。
- 「用語」ボタンの JS（`data-ttj-word-open`）：処理の場所は見つからず。
- 「lm-years」を作る JS：見つからず。
- 「目次」（表紙）：`>目次<` の完全一致は 2 件（3649, 16101）。表紙の 390 幅の 目次 の要素は、この検索では特定できず。

## 注意

- 行番号は「改行で区切った行」の番号（`split("\n")` と同じ）。
- 第1〜18章と演出の一部は JS の文字列・データの中にあり、静的な HTML とは別物。
- CSS の `display:none` の判定は、行の位置による判断（閉じ括弧までは確認していない）。
