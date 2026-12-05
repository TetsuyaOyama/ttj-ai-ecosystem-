# アニメーション解説（tools/films）の仕組み：調査メモ

調査日: 2026-12-05
対象: `/home/claude/ttj-ai-ecosystem`（読み取りのみ。ファイルは編集していない。git 操作もしていない。リポジトリは git 管理下ではないと環境が報告している）
見本ページ: `showcase/esim-rsp/midnight-esim-kitchen.html`（題: 厨房から、路上まで。eSIMを作る・守る・つながる（約2分20秒））
表記: 「推測」は読んだコードからの推測。実際の動作は確かめていない（音・読み上げ・実機の全画面は未確認）。

---

## 0. 要点

- 1 作品 = 1 HTML。CSS と JS はすべて HTML の中に入る。描画は canvas 2D（1280×720 の固定座標）。外部のライブラリ・フォント・画像は使わない。例外は `../analytics.js` の読み込み 1 本（テンプレートに常に入る。後述）。
- 台本（`<slug>.js`）は「場面・字幕・効果音」の配列を作るだけ。描画の部品（helpers／engine）、再生（render／player）、音（audio）は共通。`build.py` がこれらを 1 つの HTML に連結する。
- 時計は実時間（requestAnimationFrame）。動画や音声のファイルは使わない。効果音と音楽は Web Audio で合成する。
- 読み上げは `speechSynthesis`。字幕が切りかわる時刻に発話を開始し、発話の終わりは待たない（時間の決め打ち）。
- 発見（重要）: 見本の `midnight-esim-kitchen.html` は、`build.py` で作られた型ではない。`films.json` に対応する slug がなく、`build.py` は関連リンクの中だけに、この名前を直接書いている。中身は全部インラインの手組みで、場面の時間を後から一括で 19 秒ずらすパッチ（`SH=19`）が入り、総時間 139 秒が直書きされている。つまり、この HTML は今のツール列で再生成できない（推測: 先に手で作られ、後からツールの型を寄せたもの）。新しいサイトでは、ツールの型（`engine.js` の API と `build.py` の連結）を基準にするのがよい。見本は見た目と操作の確認に使う。
- もう 1 つの発見: `publish.sh` は、公開前に「外部への `src`／`href`」を含むページを失敗扱いにする。フッターの他ページへのリンクは相対パスなので通る。外部リンクは通らない。

---

## 1. tools/films の全体

### 1-1 ファイル一覧（行数・バイト数は `wc` の値）

| ファイル | 行 | バイト | 役割 |
|---|---:|---:|---|
| `README.md` | 97 | 7,994 | 道具の説明。手順、台本の書き方、つまずいた点 |
| `films.json` | 1,369 | 40,995 | 作品の台帳（50 作品）。置き場所 `dir`、題 `title`、見出し `kicker`・`h1`、説明 `desc`、戻り先 `back`、読み替え `say`、埋め込み `embed`・`embed_raw`、所要時間 `mins` |
| `helpers.js` | 55 | 11,112 | 描画の部品（文字 `txt`、角丸 `rr`、線 `line`、丸 `circ`、札 `pill`・`card`、矢印、経路 `along`、背景 `bgKitchen`・`bgRoad`・`bgPlant`、車 `car`、基地局 `tower` など）。色とフォントの定義 |
| `engine.js` | 46 | 8,137 | 台本の API（`scene`・`cap`・`ev`）、`MOOD` の表、追加の部品（`bgSky`、`mobo`、`G4`・`R3`・`S4` の定型の並び、`endcard`、`title`） |
| `render.js` | 8 | 909 | `render(t)`。時刻 t から場面を選び、場面を描き、字幕（canvas の時）を描き、フェードを掛ける |
| `audio.js` | 46 | 5,522 | `window.SND`。効果音 19 種、音楽（和音パッド＋アルペジオ＋低音）、読み上げ |
| `player.js` | 21 | 2,869 | 再生・一時停止、シーク、全画面、音と読み上げの切りかえ、キー操作、タブが隠れたときの停止 |
| `style.css` | 34 | 3,336 | 見た目（色、幅、スマホと全画面と埋め込みの扱い） |
| `gtlib.inc` | 19 | 3,210 | ガスタービン断面図の部品。使う台本の先頭に貼る（`#include` の仕組みはない） |
| `build.py` | 55 | 3,744 | 台本から HTML を組み立てる |
| `site.py` | 81 | 6,289 | トップページ・講座の入口・講座の章に、作品へのリンクと埋め込みを入れる |
| `sheet.py` | 25 | 1,561 | Playwright で各場面を 1 枚ずつ描き、確認用の JPEG を並べる（Pillow が要る） |
| `publish.sh` | 44 | 2,424 | 検査 → commit → push → PR → squash マージ → main へ同期 |
| `.gitignore` | — | 5 | `out/` を無視 |
| `<slug>.js`（台本） | 34〜69 | 8,537〜14,058 | 作品 1 本ずつ。50 本ある（`films.json` の作品と対応） |

### 1-2 台本 1 本の形

`scene`、`cap`、`ev` の 3 つの関数だけで書く。`engine.js` の定義（要点）:

```js
function scene(dur,title,tag,fn,mood,mode){SC.push([_T,_T+dur,fn,title,tag]);if(mood)CH.push([_T,MOOD[mood],mode||'']);_T+=dur}
function cap(a,b,s){const c=SC[SC.length-1];CAP.push([c[0]+a,c[0]+b,s])}
function ev(a,n){const c=SC[SC.length-1];EV.push([c[0]+a,n])}
```

- `scene` は「秒数・題・右上の札・描画関数・音の雰囲気（mood）・音の動き（mode）」を取る。描画関数には `(u,d,t)` が渡される（u は場面内の秒、d は場面の長さ、t は通しの秒）。
- `cap` と `ev` の時刻は、直前に作った場面の中の秒（相対）。
- 内部の表は 4 本: `SC`（場面: 開始・終了・描画・題・札）、`CAP`（字幕: 開始・終了・文）、`EV`（効果音: 時刻・名前）、`CH`（和音: 開始・4 つの周波数・mode）。

見本（`rsp-three-ways.js`、同じ道具で作られた作品）は、場面 7、字幕 15、効果音 31 の構成。`elec-basics.js` は場面 10、字幕 20。

台本の抜き出し（README の例を短くしたもの）:

```js
const TAG=['HANDOVER',TEAL];
scene(14,'場面の題',TAG,(u,d,t)=>{
  bgPlant(t);
  card(100,150,520,160,GOLD,seg(u,1,1.6));
  txt('文字',640,300,22,INK,{w:900,a:seg(u,2,2.6)});
},'road');
cap(.5,7,'字幕。読み上げもこの文を使う。');
ev(2,'tick');
```

### 1-3 ビルドの流れ（`build.py`）

1. `films.json` から、slug の項目（題、説明、見出し、戻り先など）を読む。
2. 1 つの文字列テンプレートに、次を順に差しこむ:
   - `style.css` を `<style>` に
   - `helpers.js`、`engine.js`、`<slug>.js`、`render.js`、`audio.js`、`player.js` を、それぞれ別の `<script>` に
   - `window.SAYX`（`films.json` の `say`）を、インラインの `<script>` に
   - 関連リンク（同じ家族の作品。`fam()` で「tel」「fin」などに分ける。通信の作品には、見本のページへのリンクを直書き）
   - フッター（`footer`）と `<title>`、`<meta name="description">`
3. 出力先: 既定は `tools/films/out/<slug>.html`（`.gitignore` で無視）。`--repo` を付けると `showcase/<dir>/<slug>.html`。
4. `site.py <slug>` が、トップページの「アニメーション解説」欄に作品のボタンを入れ、講座の入口に「アニメーション解説：」のリンクを入れ、`embed` の指定がある章に `<iframe src="…?embed=1">` を入れる。何度実行しても同じ結果になる（既にあれば入れない）。
5. `sheet.py <slug> [秒…]` で、各場面の 8 割の時点を描いて確認用の JPEG を作る（人が目で見る検査）。
6. `publish.sh <ブランチ> "<題名>" "<本文>"`: 次を検査してから commit・push・PR・squash マージする。検査は、タグの釣り合い（div、section、script、footer）、外部の `src`／`href` がないこと、`FILMS_FORBIDDEN_WORDS` の語がないこと（語の一覧はリポジトリに書かない）。

テンプレートには、どの作品でも `<script defer src="../analytics.js"></script>` が入る。このファイルは `showcase/analytics.js`（ファイルの先頭コメントでは、2026-11-15 から Cloudflare Web Analytics が有効と書かれている）。

---

## 2. 再生ページの HTML の構造（見本 `midnight-esim-kitchen.html` を例に）

### 2-1 マークアップ（抜き出し）

```html
<body><div class="wrap">
<div class="kicker">MIDNIGHT eSIM KITCHEN</div>
<h1>厨房から、路上まで。eSIMを作る・守る・つながる（約2分20秒）</h1>
<div class="stage" id="stage"><canvas id="c" width="1280" height="720" aria-label="アニメーション本編"></canvas><button class="big" id="big" aria-label="再生">▶</button><button class="fsclose" id="fsx" aria-label="全画面を閉じる">×</button></div>
<div class="scene" id="scene">&nbsp;</div>
<div class="cap" id="cap" aria-live="off"></div>
<div class="ctl"><button id="pp" aria-label="再生・一時停止">▶</button><input id="bar" type="range" min="0" max="139" step="0.1" value="0" aria-label="再生位置"><span class="time" id="tm">0:00 / 2:19</span><button id="fs" aria-label="全画面">⛶</button></div>
<div class="ctl"><button id="snd" aria-pressed="true">♪ 音 ON</button><button id="vo" aria-pressed="true">読み上げ ON</button><span class="time" id="vst"></span></div>
<p class="mute">音が出ないときは、スマホのマナーモード（消音）を解除して、もう一度再生してください。</p>
<p class="note">…（2-4 の本文）…</p>
<footer>…（他ページへのリンク。作品ごと）…</footer>
</div>
```

見出しの順は、英字の kicker → h1（題。所要時間つき）→ 舞台（canvas）→ 場面の題（`#scene`、14px の金色）→ 字幕（`#cap`、18px の太字）→ 操作列 → 音と読み上げの切りかえ → 注意（`.mute`）→ 説明（`.note`）→ フッター。依頼文の「舞台の下に大きな字幕」は、実際には場面の題が字幕の上に 1 行入る。

- 見出しと題、説明は `films.json` から入る（テンプレート）。
- 舞台の上の大きな再生ボタン（`#big`）は、再生中は隠れる（`hidden`）。終わったあとは「↻」になる。
- 全画面の閉じる（`#fsx`）は、全画面のときだけ表示する。
- 埋め込み（`?embed=1`）のときは、`<html>` に `embed` のクラスが付き、見出し・説明・場面の題・フッターが隠れる。

### 2-2 CSS の要点（`style.css`、見本と同じ内容）

- 色（`:root`）: 背景 `#060F1D`（navy-900）、金 `#D9B84A`（gold-400）、淡い金 `#EFDD9A`（gold-200）、文字 `#F5F1E3`（ink）、補助文字 `#B9BDC9`（ink-dim）、罫線 `#33507A`（line）。
- 字の形: `"Hiragino Sans","Hiragino Kaku Gothic ProN","Noto Sans JP","Yu Gothic",Meiryo,system-ui,sans-serif`（ウェブフォントは読まない）。
- 幅: `.wrap` は最大 1100px。舞台は枠線 1px（`#33507A`）、角丸 12px、`canvas` は幅 100%、`max-height: 66vh`。
- スマホ（横向き・高さ 520px 以下）: 見出し・説明・注意を隠し、canvas を画面の高さいっぱいに。字幕は 16px。
- 全画面（自作の方式）: `.stage.fsx` が `position: fixed; inset: 0; z-index: 9999` で画面いっぱいに広がる。縦向きのときは canvas を 90 度回す（`transform: rotate(90deg)`）。`:fullscreen` の見た目も用意。
- 埋め込み（`.embed`）: 余白なし、字幕は 16px。

### 2-3 舞台の描き方

canvas 2D だけ（`cv.getContext('2d')`）。SVG や DOM の図形や WebGL は使わない。字幕だけ、通常の画面では DOM（`#cap`）に出す。全画面（CSS の方式）のときは canvas の中に描く（`window.FSCAP` が真のとき、`render.js` が字幕の札を描く）。

---

## 3. 時間と再生の仕組み（`player.js` と `render.js`）

### 3-1 時計

- 基準は実時間。`requestAnimationFrame` の各コマで `t += min(0.1, (now − last) / 1000)`。1 コマで進む量は最大 0.1 秒。タブの切りかえなどで止まっても、一気に飛ばない。
- 動画要素や `AudioContext.currentTime` は時計に使わない（音はこの時計に合わせて鳴らす）。
- 再生中の 1 コマごとに `SND.frame(前の t, 今の t)` を呼ぶ。効果音と字幕の発話は「前の時刻より後で、今の時刻以下」の範囲を探して鳴らす。
- `reduce`（`prefers-reduced-motion`）のときは、開始を 3 秒の位置にする（絵が静止する）。再生の自動開始はしない。

### 3-2 データの形

見本（`midnight-esim-kitchen.html`）は、関数を使わずに配列を直接作っている（上の「手組み」の型）:

```js
const CAP=[[1.2,5.6,'深夜0時。eSIMの厨房が、静かに火を入れる。'],
[6.6,11.6,'まずレシピ。プロファイルの「型」を、MNOの注文どおりに組み立てる。'], …];
const EV=[[.2,'buzz'],[.7,'buzz'],[7,'tick'],[8.05,'tick'], …];
const CH=[[0,[146.8,174.6,261.6,329.6]],[61,[110,164.8,246.9,261.6]],[115,[82.4,164.8,174.6,246.9]],[131,[130.8,196,329.6,392]]];
```

- 字幕 `CAP` と効果音 `EV` は、通し時刻（秒）の絶対値。`CH` は和音の切りかえ（時刻、4 つの周波数、mode）。
- 場面 `SC` は `[開始, 終了, 描画関数, 題, 札]`。`render(t)` は `t` を含む場面を探す（見つからなければ最後の場面）。
- 見本では、この配列の後に、場面 42 秒以降を 19 秒ずらす即時関数（`SH=19`）がある。`DUR` は 139 と直書き（台本の `_T` を使わない）。

### 3-3 操作

- 再生・一時停止（`#pp`、舞台のタップ `cv.onclick`、`#big`）: `toggle()`。終わった状態から押すと最初から（`t = 0`）。
- 終わり: `t ≥ D` で停止し、`SND.stop()`、表示を「↻」に。
- シーク（`#bar`、`oninput`）: `t` を設定し、`SND.seek()`（読み上げを止める）、絵を描き直す。再生中なら、そのまま続く（効果音の抜けはあり得る。推測）。
- 時刻表示: `fmt(s)` で「m:ss」。`#tm` に「現在 / 総時間」。
- キーボード: Space で再生・停止（入力欄とボタンにフォーカスがあるときは無効）。
- タブが隠れたとき（`visibilitychange`）: 再生を止め、`SND.stop()`。戻っても自動では再開しない。

### 3-4 全画面（Fullscreen API と iOS）

- `fsToggle()`: まず CSS の全画面（`.fsx`）に切りかえ、同時に `stage.requestFullscreen()` を呼ぶ。成功したら `screen.orientation.lock('landscape')`（失敗しても無視）。
- 戻るとき: `fullscreenchange` で、ブラウザ側が閉じたら `.fsx` も外す。
- iOS（iPhone）: 要素の `requestFullscreen` が使えない前提で、CSS の全画面（`.fsx`）を主に使う。縦向きは canvas を 90 度回す。README の「iPhone は要素の全画面表示ができない」に対応（推測: 作者の実機での確認に基づく。今回は未確認）。
- 埋め込みのとき（`?embed=1`）の全画面ボタン: 新しいタブで同じページを開く（`window.open(location.pathname, '_blank')`）。
- `document.documentElement.style.overflow = 'hidden'` を全画面のときだけ入れる。

---

## 4. 読み上げ（端末の音声）

### 4-1 声の選び方（`audio.js`）

```js
const syn=window.speechSynthesis;
function voices(){if(!syn)return;try{const v=syn.getVoices().filter(v=>/^ja/i.test(v.lang));S.jv=v.find(v=>v.localService)||v[0]||null}catch(e){}}
if(syn){voices();try{syn.addEventListener('voiceschanged',voices)}catch(e){}}
```

- 日本語（`lang` が `ja` で始まる）の声だけを候補にする。端末内で動く声（`localService`）を優先し、なければ最初の日本語の声。見つからなければ `null`（既定の声）。
- `voiceschanged` を聞いて、声の一覧が後から届いた場合に選び直す。
- 日本語の声がない端末でも、発話の言語は `ja-JP` として設定する。その場合どう鳴るかは未確認（推測: 既定の声で読まれるか、ほとんど聞こえない）。
- 読み上げ機能そのものがないと（`!syn`）、「読み上げ 不可」と表示し、ボタンを無効にする（`hasVoice()`）。

### 4-2 発話の設定と文の分け方

```js
function speak(txt){if(!syn||!S.vo||!S.on)return;try{if(syn.pending)syn.cancel();let s=txt;for(const [a,b] of SAY)s=s.split(a).join(b);const u=new SpeechSynthesisUtterance(s);u.lang='ja-JP';if(S.jv)u.voice=S.jv;u.rate=1.15;u.volume=1;syn.speak(u)}catch(e){}}
```

- `rate` 1.15、`volume` 1。`pitch` は設定していない（既定の 1）。
- 文の分け方: なし。字幕 1 本が発話 1 回。長い字幕も分けない。
- 読みの指定: 字幕の表示文とは別の「読み」は持っていない。代わりに、置き換えの表（`SAY`）で、発話する前に文字列を置き換える。表示は変わらない。
  - 表は 2 つ: `window.SAYX`（`films.json` の `say`、作品ごと）と、`audio.js` の中の固定の表（通信の略語、「「」「」」を消す、など）。見本の HTML では、固定の表が直接書かれている（`CMP`、`APN`、`Ki` など）。

### 4-3 字幕との同期

- 同期の取り方は「時間の決め打ち」。字幕が切りかわる時刻（`CAP` の開始）を通ったとき、`SND.frame` が発話を 1 回始める（`for(const cp of CAP)if(cp[0]>pt&&cp[0]<=t)speak(cp[2])`）。
- 発話の終わりを待たない。`onend` も `onboundary` も使っていない。時計を止めることもしない。
- 字幕の表示時間（`b − a`）は決め打ち。発話が字幕より長いと、次の字幕の発話と重なる、または待ち行列ができる（推測）。
- 推測（コードの読みから）: 次の発話を始める前に `syn.pending` が真のときだけ `cancel()` する。Web Speech の仕様では、`pending` は「まだ始まっていない発話がある」の意味。すでに話している発話は `pending` に入らない。よって、長い発話が続いているときは取り消されず、待ち行列が延びる。実際の端末での挙動は未確認。
- 一時停止・シーク・ON/OFF・タブが隠れたとき: `cancel()`（`hush()`）。`pause` と `resume` は使わない。再開は次の字幕の時刻で、途中からは読まない。

### 4-4 iOS や Android の癖への対処

- 利用者の操作（再生ボタンのクリック）の中で、無音の発話を 1 つ作る（`start()` の中の `u.volume = 0`、`syn.speak(u)`）。これで以後の発話が許される（一般的な対処）。`AudioContext` の開始も同じ操作の中で行う。
- 長文が途中で切れる対策（時間で区切って続きを話す等）は入っていない。コードにもコメントにもない。
- 「コメントに書いてある対処」は、このリポジトリのコードには 1 行もない（`audio.js`、`player.js`、`render.js` にはコメントが 0 行）。

### 4-5 ON／OFF の保存

- 保存していない（`localStorage` の使用は 0 件）。毎回、既定の「ON」から始まる。
- `#snd` は音の ON／OFF（`SND.setOn`）。OFF のときは主音量を 0 にし、読み上げも止める。`#vo` は読み上げだけ（`SND.setVo`）。

---

## 5. 音（効果音と音楽）

### 5-1 作り（`audio.js`、Web Audio で合成）

- 音声ファイルは使わない。`AudioContext` は、最初の再生（クリックの中）で作る（`ac()`）。止まっていれば `resume()`。
- 主音量（`S.master`）: 音が ON なら 0.9、OFF なら 0。
- 部品 `tone(f, dur, o)`: オシレーター 1 つ。`o` は `type`（既定 sine）、`vol`（既定 0.12）、`to`（終わりの周波数、指数で滑らせる）、`at`（開始の遅れ）、`atk`（立ち上がり、既定 0.01 秒）。包絡は指数。
- 部品 `noise(dur, f1, f2, vol, at)`: 2 秒のホワイトノイズ（最初の 1 回だけ作る）→ バンドパス（Q 1.2、周波数を f1 から f2 へ）→ 包絡。

効果音（`FX`、19 種。作り方は `tone` と `noise` の組み合わせ）:

| 名前 | 作り |
|---|---|
| tick | 方形波 1400Hz、0.05 秒、音量 0.03 |
| buzz | ノコギリ波 110Hz＋220Hz、0.9 秒（低い唸り） |
| ding | 正弦波 1568Hz（0.9 秒）＋ 2349Hz（0.7 秒） |
| ok | 正弦波 659→880→1319Hz を 0.09 秒ずつずらして鳴らす（各 0.5 秒、音量 0.1） |
| big | 三角波 523→659→784→1047Hz を 0.1 秒ずつずらす（各 0.9 秒、音量 0.11） |
| thud | 正弦波 140Hz→45Hz（0.25 秒）＋ノイズ 900→200Hz（0.12 秒） |
| press | 正弦波 190Hz→80Hz（0.09 秒）＋ノイズ 3000→1500Hz（0.05 秒） |
| click | ノイズ 4000→2500Hz（0.04 秒）＋正弦波 900Hz（0.05 秒、0.03 秒遅れ） |
| whoosh | ノイズ 300→2600Hz、0.7 秒 |
| down | ノイズ 2600→200Hz（1.6 秒）＋正弦波 900→160Hz（音量 0.04） |
| up | 正弦波 523Hz（0.14 秒）→ 784Hz（0.2 秒、0.1 秒遅れ） |
| dn | up の逆（784Hz → 523Hz） |
| blip | 三角波 1175Hz、0.08 秒 |
| ping | 正弦波 1760Hz、0.5 秒、音量 0.035 |
| start | ノコギリ波 70→140Hz（0.9 秒）＋ノイズ 200→900Hz |
| wake | 三角波 440・554・659・880Hz を 0.07 秒ずつずらす（各 0.35 秒） |
| alarm | 方形波 988Hz と 740Hz を交互に、0.5 秒の周期で 4 回 |
| drop | 三角波 440→180Hz、0.7 秒 |
| no | 方形波 220Hz（0.18 秒）→ 165Hz（0.3 秒、0.18 秒遅れ） |

### 5-2 音楽

- 和音の進行は `CH`（時刻と 4 つの周波数と mode）。`engine.js` の `MOOD` は名前付きの和音（warm、road、tense、bright、cool、deep）。例: `warm` は 146.8／174.6／261.6／329.6Hz。
- 和音パッド: 1 つの和音に 4 つのオシレーター（偶数番は三角波、奇数番は正弦波。`detune` を −7.5〜＋7.5 セント）。ローパス 900Hz。フェードイン 1.2 秒で音量 0.05。和音が変わるとき、周波数を `setTargetAtTime`（時定数 0.4 秒）で滑らせる。
- アルペジオ（mode が `none` 以外のとき）: 0.5 秒ごとに 1 音。三角波、0.6 秒、音量 0.028。音の順は `[0,2,1,3,2,1,3,2]`（和音の音を 1 オクターブ上げる）。8 回に 1 回は休む。`t > 1` から `DUR − 2` まで。
- 脈（mode が `pulse` のとき）: 0.5 秒ごと、偶数番で正弦波 55Hz→40Hz（0.25 秒、音量 0.16）。
- 発話や字幕の時刻とは独立した時計（`lastStep = floor(t × 2)`）で鳴る。

### 5-3 キュー（効果音の出し方）

- `EV` の `[時刻, 名前]` を、`SND.frame(pt, t)` が「前の時刻より後で、今の時刻以下」の範囲で鳴らす。時刻の値は通し時刻。
- 効果音は、`FX[名前]` があるものだけ鳴る（名前が違うと黙る。エラーにはならない）。

### 5-4 API（`window.SND`）

| 関数 | 役割 |
|---|---|
| `start(t)` | `AudioContext` を作る（または再開）。無音の発話で読み上げを解禁。和音パッドを鳴らす |
| `stop()` | パッドを止め、読み上げを止める |
| `seek()` | 読み上げを止める（音は続く） |
| `frame(pt, t)` | 毎コマ: 和音の更新、効果音、アルペジオ、字幕の発話 |
| `setOn(v)` | 音の ON／OFF（主音量と読み上げ） |
| `setVo(v)` | 読み上げの ON／OFF |
| `hasVoice()` | `speechSynthesis` があるか |
| `S` | 状態（`on`、`vo`、`ctx`、`pad`、`jv`） |

- マナーモードの注意: 条件はなく、常に `<p class="mute">` を表示する（静的な HTML）。音が鳴らなかったかどうかを判定していない。

---

## 6. 注意書き・説明文の文言

### 6-1 共通（テンプレートに入るもの。全作品で同じ文）

注意（`.mute`、常に表示）:

> 音が出ないときは、スマホのマナーモード（消音）を解除して、もう一度再生してください。

説明（`.note`、常に表示。見本から。テンプレートも同じ文）:

> 画面をタップで再生・一時停止。スマホは横向きにすると細かい文字まで読めます。効果音と音楽はこのページが鳴らし、読み上げは端末の音声を使います（端末によって声が変わり、出ない場合もあります）。しくみを伝えるための簡略化した図解で、実際の手順や信号の細部は省いています。

フッターの「© TTJ」と「ポートフォリオに戻る」（`../index.html`）も共通。

### 6-2 作品ごとに違うもの（`films.json`）

- `title`（`<title>` は「題 | TTJ」）、`desc`（meta の説明）、`kicker`（英字の見出し）、`h1`（題）、`back`（戻り先の href と文言）、`say`（読みの置き換え）、`mins`（埋め込みの所要時間。ページには出ない）。
- フッターの関連リンクは `build.py` で作る（同じ家族の作品）。見本は、テンプレートとは別に、リンクを手で書いた形（通信の 6 本と、実務ノート 1 本、戻り先 2 本）。

### 6-3 見本の題（確認用）

- `<title>`: 「MIDNIGHT eSIM KITCHEN — 厨房から、路上まで | TTJ」
- `kicker`: 「MIDNIGHT eSIM KITCHEN」
- `h1`: 「厨房から、路上まで。eSIMを作る・守る・つながる（約2分20秒）」

---

## 7. 再利用しやすさ（別サイトで「舞台の中身だけ替える」場合）

### 7-1 そのまま持っていける部分

| 部分 | ファイル | 注意 |
|---|---|---|
| 再生の殻（時計、再生・停止・シーク、終わり、タップで再生、Space、タブが隠れたときの停止） | `player.js` | ID（`pp`、`bar`、`tm`、`big`、`cv`、`stage`、`snd`、`vo`、`vst`、`fs`、`fsx`）に依存する。canvas の ID は `c` |
| 操作列の見た目 | `style.css`（`.ctl`、`.big`、`.cap`、`.scene`、`.mute`、`.note`、`.stage`） | 金の色は `:root` で変えられる |
| 全画面（CSS の方式、縦向きの 90 度） | `style.css`、`player.js` | iOS 実機の確認は未確認 |
| 読み上げ | `audio.js` の `speak`、`voices`、`SAY` | 表は作品ごとに替える |
| 音（効果音の作り、和音パッド、アルペジオ） | `audio.js` | 音の名前と `EV` の名前を合わせる |
| 字幕の描き方（canvas の中の札） | `render.js` | 全画面のときだけ使う |

### 7-2 フィルム固有で、替える部分

- `helpers.js` の図の部品（`car`、`tower`、`bgKitchen`、`bgPlant` など）と、`engine.js` の図の部品（`mobo`、`G4`、`R3`、`S4` など）。舞台が Three.js になるなら、描画関数（`SC` の 3 番目）を Three.js の呼び出しに替える。ただし `render(t)` は canvas の `x` を前提にしているので、舞台を WebGL の canvas にするなら、`render.js` の字幕の描画も変える必要がある（`window.FSCAP` の札は `x`（canvas 2D）に描いている）。
- `films.json`、台本（`<slug>.js`）、`gtlib.inc`。

### 7-3 外に出すべきもの（別サイトへ持っていくとき）

| 依存 | 場所 | 対処 |
|---|---|---|
| `../analytics.js`（Cloudflare Web Analytics。ファイル内では有効と書かれ、外部通信を行う） | テンプレートの最後、見本の最後の行 | 外す。`data-analytics-note` の段落も外す |
| フッターの他ページへのリンク、`../index.html`（ポートフォリオ） | フッター | 別サイトの構造に合わせて替える |
| 戻り先（`back`） | 見出しの下のリンク（テンプレートにはない。見本は `./index.html`） | 替える |
| 埋め込み（`?embed=1` の `iframe`）の受け口 | `site.py` の `embed_block`、`player.js` の `window.open` | 別サイトで埋め込みを使うなら残す |
| `window.SAYX`（`films.json` の読み替え） | テンプレートのインラインの `<script>` | 残してよい |
| `counter.js`（閲覧カウンター） | この道具では読んでいない（見本も読まない） | 外部通信が増えないように注意 |

- 外部の読み込み: フォントなし、画像なし、CDN なし（見本の HTML で `http` を含む文字列は 0 件）。`analytics.js` の 1 本だけ。
- 名前の衝突: 共通の JS は、グローバルに `W`、`H`、`x`、`cv`、`A`、`T`、`GOLD` など、短い名前を多く置く。同じページに別の JS（Three.js など）を入れると衝突しうる。即時関数で包むか、名前を替える。
- ブラウザの要求: `ctx.roundRect`（新しい Chrome や Safari が要る）、`speechSynthesis`、`AudioContext`（無ければ音は鳴らない。エラーにはしない）。

---

## 8. 色とフォント（主な値）

canvas の色（`helpers.js`）:

| 名前 | 色 | 使い道 |
|---|---|---|
| GOLD | `#D9B84A` | 強調、札の縁、ボタンの縁 |
| GOLD2 | `#EFDD9A` | 淡い金（字の色、ボタンの文字） |
| TEAL | `#5CC3C7` | 通信・基地局・電波 |
| RED | `#F0756A` | 警告、緊急 |
| INK | `#F5F1E3` | 本文の白 |
| DIM | `#93A0B5` | 補助、軸 |
| GREEN | `#8FD3A6` | 有効、正常 |
| BLUE | `#7FA8F5` | 背景の格子、光の輪 |
| PAPER | `#F3EAD2` | 紙 |
| DARK | `#1B2029` | 暗い面 |

CSS の色: `--navy-900 #060F1D`、`--gold-400 #D9B84A`、`--gold-200 #EFDD9A`、`--ink #F5F1E3`、`--ink-dim #B9BDC9`、`--line #33507A`。背景の札（canvas）は `rgba(3,7,14,.84)` や `rgba(8,16,30,.94)`。

フォント（canvas の `FONT`）: `"Noto Sans CJK JP","Noto Sans JP","Hiragino Sans","Hiragino Kaku Gothic ProN","Yu Gothic",Meiryo,system-ui,sans-serif`。見出しは太さ 900 が多い。canvas の文字は `txt(s, x, y, size, col, {w, al, a, glow})`。

---

## 9. 分からなかった点・確かめていないこと

- 実際の音、読み上げ、iPhone や Android での全画面と発話は、いずれも実行していない（コードを読んだだけ）。
- 読み上げの待ち行列（4-3 の推測）は、実機で確かめる必要がある。
- `midnight-esim-kitchen.html` の作り方の履歴は、この環境では追えない（git 管理下ではないと報告されている）。`films.json` に slug がないことと、中身の手組みから、「ツールの型より前に作られた、または手で組んだもの」と推測する。
- `sheet.py` は Playwright と Pillow が要る。実行していない。
- 「マナーモードの注意を出す条件」は、コード上は条件なし（常時表示）。作者の意図は、読んだだけでは分からない。
- 見本のページのフッターの相対リンク（`../core-network/…`）は、そのページが存在する前提。今回は存在確認をしていない。
- 「半導体」など他講座の台本は、同じ型で作られていると思われる（`films.json` の 50 作品のうち、見本以外は `build.py` で作られる型と推測）。全部は確認していない。

---

## 10. 読んだ主なファイル（すべて読み取り専用）

- `/home/claude/ttj-ai-ecosystem/tools/films/README.md`、`render.js`、`player.js`、`audio.js`、`engine.js`、`helpers.js`、`style.css`、`build.py`、`site.py`、`sheet.py`、`publish.sh`、`films.json`（一部）、`rsp-three-ways.js`（冒頭）、`elec-basics.js`（冒頭）
- `/home/claude/ttj-ai-ecosystem/showcase/esim-rsp/midnight-esim-kitchen.html`（全体を行指定で。構造と script の主要部分）
- `/home/claude/ttj-ai-ecosystem/showcase/analytics.js`（先頭コメントと CONFIG の行。ID の値は書き写していない）
