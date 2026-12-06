# v46 組み立て（v47 の 3D 演出つき）

`base/index.html`（届いた最新版。**編集しない**）に、`patches/NN-*.py` を名前順に当てて `out/` に出す。

## 組み立て

```
python3 -I apply.py                       # 既定 = external：out/index.html + out/ttj3d/*.js
python3 -I apply.py --mode inline --out out-inline/index.html   # 1 ファイル（3D の本体も中に入る）
python3 -I apply.py --pick 05,06          # 一部のパッチだけ（確認用）
```

- external：`index.html` には小さなローダー（`TTJ3D`：`mode`／`supported()`／`state(id)`／`load(id,cb)`／`_test`）、既存の演出（01・02）の差し替え部分、3D 専用の枠（`host3d` と各枠の定義）だけが入る。3D の本体は `ttj3d/` にあり、演出の枠が画面に近づいたとき（枠の上下 1 画面分）に、`three → kit → [dyson-common] → 演出` の順に `<script src>` で読む。読み込み中・失敗時は、01・02 は 2D のまま、03・04 は静止のパネル。失敗の警告は 1 回だけ。
- inline：同じソースが `<script>` で index.html に入る（three は `type="text/plain"` で、最初に 3D が要るときだけ実行）。

## ファイルの並び

```
apply.py                  組み立て
patches/config.py         版の印（VERSION）と、ファイル表（FILES）・演出表（SCENES）。ここだけ直せば演出を足せる・外せる
patches/NN-*.py           05 冒頭の一文／06 表紙ボタン 2 つの削除／10 ローダー＋three／20 kit／30 演出 01／40 演出 02／50 演出 03・04 と演出ボタン 5 本化
patches/data/             外部ファイルの元（ttj3d-kit.js, scene-*.js, three.r128.min.js）、ローダー、host3d.js/css、枠の定義 cfg-*.js
tests/                    test_v47.py（external 用）、test_3d_pilot / moon / dyson（どちらの方式でも通る）
out/ttj3d/*.js            external の出力（three.r128.min.js, kit.js, earth-launch.js, moon-factory.js, dyson-common.js, mercury.js, dyson.js）
```

## 版の印を変える

`patches/config.py` の `VERSION`（例 `'47a'`）。`ttj3d/` の中身を変えて配るときは必ず上げる（`?v=47a` がキャッシュ対策）。1 か所だけ。

## 演出を足す・外す

1. `patches/data/` に `scene-xxx.js` を置く（`TTJ3D.register('id',{build})` だけ。枠の定義は書かない）。
2. `patches/config.py` の `FILES` に 1 行、`SCENES` に 1 行（読み込むファイルと、枠の選択子）。3D 専用の枠なら `cfg` に定義ファイルを置く。
3. 既存の 2D 演出を 3D にするときは、`30-…`・`40-…` と同じ形のパッチ（`try3d`：`TTJ3D.state(id)` を見て、idle なら `load`、loading は 2D のまま、failed なら無効）を足す。

## テスト（ヘッドレス Chromium。1 つずつ順に。重いので同時に走らせない）

```
python3 -I apply.py && python3 -I apply.py --mode inline --out out-inline/index.html
python3 -I tests/test_v47.py                               # external：最初は読まない／近づくと読む／ファイル欠け／01→05 通し／演出ボタン
python3 -I tests/test_3d_pilot.py                          # 演出 01 と共通部（out/index.html）
python3 -I tests/test_3d_moon.py
python3 -I tests/test_3d_dyson.py [--quick]
python3 -I tests/test_3d_pilot.py --file out-inline/index.html   # inline でも同じ検査が通る
```

`file://` で開く（`ttj3d/` が `index.html` の隣にあること）。外へは出ない（ネットワークは遮断して検査）。

## 再生ページ（音と読み上げつき）：`ttj3d/play.html?s=<演出の id>`

トップページの演出は無音のまま。各枠の操作列に、リンク「音と読み上げつきで見る ↗」（別タブ）があり、1 枚の再生ページで全演出を、効果音・音楽・読み上げ・字幕つきで、ゆっくり（既定 1.6 倍の長さ）見られる。`s` が無い・不明なら、演出の一覧。

```
python3 -I apply.py --out out-player/index.html     # external：out-player/index.html + out-player/ttj3d/（play.html ほか）。--out を付けると ttj3d/ も同じ場所に出る
python3 -I tests/test_player.py [--file out-player/index.html] [--quick]
```

- 出力（`ttj3d/`）：`play.html`（枠だけ）／`player.css`／`player.js`（時計・字幕・音・読み上げ・全画面・3D の読み込み）／`loader.js`（`TTJ3D` のローダー。トップページと同じ元ファイル、表だけ再生ページ用）／`scripts.js`（台本。下）。元は `patches/data/` の同名ファイル。組み立ては `patches/play_build.py`（`apply.py` が external のときに呼ぶ）。inline では出さない（再生ページは external 専用）。
- 3D の本体は、トップページと同じ `three → kit → [dyson-common] → 演出` を、同じフォルダから `<script src>` で読む。3D が使えない（WebGL なし・`?gl=0`・読み込み失敗・例外）ときは、舞台に「この端末では CG を再生できません」と出し、台本の全文（段階名つき）を開いて、「読み上げだけ再生」（字幕・読み上げ・音は動く）にする。
- 外部への通信は無い（解析・カウンター・外部フォントなし）。設定（音／読み上げの ON・OFF）は `localStorage`（保存できなくても動く）。

### 台本の直し方（文言を直すときに触る所）

台本は演出ごとに 1 ファイル：`patches/data/script-<演出>.js`（`script-earth-launch.js`、`script-moon-factory.js`、`script-mercury.js`、`script-orbital-factory.js`、`script-dyson.js`）。`TTJPLAY.define('<id>', {…})` の中の：

| 項目 | 意味 |
|---|---|
| `subs: [{at, end, text, say?}]` | 字幕。`at`・`end` は**再生ページの秒**（シーンの秒 × `stretch`）。**`text` の字数 ≤ (`end` − `at`) × 4.2**。`say` は読みを変えたいときだけ（かな書きなど）。字幕の開始で読み上げが始まる（終わりは待たない） |
| `cues: [{at, name}]` | 効果音。`at` は再生ページの秒。`name` は `player.js` の `FX` の名前（tick／blip／ping／ding／chime／big／up／dn／click／lock／thud／dock／clang／whoosh／hiss／swell／rumble／ignite／launch／rail／beam／power／hum）。段階に結びつけるなら `{stage:n, dt, name}` か `{stageName:'射出', dt, name}`（`dt` はシーンの秒。段階の名前・秒が変わっても追従） |
| `mood` | 音楽の雰囲気（`scripts.js` の `TTJPLAY.moods`：ascent／lunar／forge／orbit／solar）。和音は段階が変わるたびに次へ |
| `stretch` | 引き伸ばし（既定 1.6）。変えたら `subs`・`cues` の秒も直す（`script-earth-launch.js` と `script-moon-factory.js` は先頭の `K` で効果音が追従する。字幕は手で） |
| `title`・`kicker`・`tagline`・`stages`・`end`・`still`・`keywords` | 題・英字の見出し・一言・段階（`[秒, 名前, 印?]`）・終わり・静止・キーワード字幕。03 以降は、枠の定義（`cfg-*.js`）にあれば省略できる（`stages`・`end`・`still`・`keywords`・`title`・`kicker`・`desc` を cfg から取る） |

- 03〜05 の台本が無い（またはそのシーンが `SCENES` に無い）演出は、一覧に「準備中」と出て、再生ページには入れない。`scripts.js` の `TTJPLAY.auto` に、03〜05 の効果音と雰囲気が、段階の名前に結びつけて入っている（台本が `cues`／`mood` を持てば、そちらが優先）。
- 検査：字数・重なり・演出の長さ・効果音の名前は `tests/test_player.py` の (a)。

### 名札・建造モニター・キーワード字幕（演出 03 以降）

再生ページは、枠の定義（`cfg-*.js` の `keywords`）と、シーンの instance の `monitor(t)`・`labels(t, env)` を読んで、舞台の上に出す（`host3d.js` とは別に、同じデータを読む小さな表示を持つ）。`t` はシーンの秒（引き伸ばす前）。

- `monitor(t)`：`host3d` と同じ形（`{rows:[{id,big,label,text,unit,bar,a,note,na}], status:{text,a}}`）。
- `labels(t, env)`（新規の受け口。無ければ何も出ない）：`[{id, text, badge?, pos | sx,sy, a?}]`。`badge` は `実機あり`／`研究段階`／`構想`／`可視化`。位置は、世界座標の `pos:[x,y,z]`（`instance.camera` で画面に投影。カメラの後ろ・画面の外なら出さない）か、舞台の左上を (0,0)・右下を (1,1) とする `sx, sy`。`a`（0〜1）で出し入れ。`env = {w, h, aspect, mobile, id, reduced}`。
- 段階の印は、台本か cfg の `stages` の 3 つ目の要素（`[秒, '名前', '構想']`）。

### 演出を足す・台本を足す手順（再生ページ）

1. シーンが `TTJ3D.register` され、`config.py` の `FILES`・`SCENES` に載っている（トップページ側の手順は上）。3D 専用の枠なら `cfg`。
2. `patches/data/script-<演出>.js` を置く（上の形）。`config.py` の `PLAY`（再生ページの並びと題。台本のファイル名）に 1 行（既に 03〜05 は入っている）。
3. `python3 -I apply.py --out out-player/index.html`。出力の最後の行「再生できる演出」に出れば成功。トップページの枠にもリンク（`patches/60-watch-links.py`）が付く。
4. `python3 -I tests/test_player.py`。


## トップの「CG で見る」の節と `EMBED_SCENES`（v48）

トップページは、演出 01〜05（地球離脱・月面基地・水星解体・軌道工場・ダイソンスウォーム）を**埋め込まない**。代わりに、表紙のすぐ下の節 `#cg-films`（`patches/70-cg-films.py`）と、第 11 章（第4部）の前の小さな帯 `#cg-strip` から、音と読み上げつきの再生ページ（`ttj3d/play.html?s=<id>`、別タブ）へ送る。

- 切り替え：`patches/config.py` の `EMBED_SCENES`。
  - `False`（既定）：10・20・30・40・50・60 のパッチは何もしない（3D のコード・`host3d`・`cfg-*.js` はトップに入らない）。70 が節・帯を足し、2D 版（96・97）の呼び出しを止める（`window.__ttjNoEmbed`。コードは残してある）。演出ボタンの列（95）と目次（99）は、01〜05 を再生ページへのリンク（別タブ）に、宇宙コロニー（2D）はこれまでどおりその場へ。
  - `True`：これまでどおり（埋め込みの演出つき。70 は何もしない）。`python3 -I apply.py --embed --out out-embed/index.html` で組み立てる（出力先は `out/` と分けること）。`tests/test_v47.py`・`tests/test_3d_*.py` はこちら用。
- カードの題・一言・所要時間は、台本（`script-*.js`）から組み立て時に取る（`play_build.cards`。node が要る）。台本を直したら、もう一度 `python3 -I apply.py`。
- ポスター（`patches/data/posters/<id>.webp`、960×540、各 80KB 以下）を作り直す：先に `python3 -I apply.py` で `out/ttj3d/` を作り、`python3 -I tools/make_posters.py`（`--only <id>` で 1 枚だけ）。ヘッドレスの Chromium で再生ページの「止めのコマ」（台本の `still`）を撮り、WebP にする。絵（シーン）を変えたときだけ要る。そのあと、もう一度 `python3 -I apply.py`（`out/ttj3d/posters/` に出る）。
- ポスターは、節・帯が近づいたときに読む（最初の表示では、`ttj3d/` のものを何も読まない）。
- 再生ページ：演出の一覧はポスターつき。最後まで見ると「次の演出へ ▶」（自動では進まない。押すと同じページの中で次に替わり、再生が始まる）。05 の最後は「最初から」「トップへ戻る」。「← トップページへ戻る」は `../index.html#cg-films`。
- 検査：`python3 -I tests/test_v48.py`（EMBED_SCENES=False の組み立て用）、`python3 -I tests/test_player.py`。画面写真は `python3 -I tests/shots_v48.py`。
- 文体の決まり（v49）：案内（表紙・ボタン・演出・凡例）は「です・ます」、本文・出典・予測は「だ・である」。用語は、CG ＝音と読み上げつきの 5 本、構想画 ＝ AI の静止画、映像 ＝ YouTube、冒頭の演出 ＝ 表紙の前のアニメーション。v49 の検査：`python3 -I tests/test_v49.py --file out-v49/index.html`、画面写真：`python3 -I tests/shots_v49.py`。
