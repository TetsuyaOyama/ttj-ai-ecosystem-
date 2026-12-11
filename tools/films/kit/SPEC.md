# 通信の絵の部品（kit）：作る人への仕様

通信のアニメーション解説（1280×720 の canvas）で、これから 60 本あまりの作品が共通に使う「絵の部品」を作る。
作品の書き手は、この部品を組み合わせて場面を作る。**部品の見た目が、60 本の品質の上限になる。** ていねいに、きれいに。

## 最初に読むもの

1. `tools/films/README.md`（作品の型と、検査のやり方）
2. `tools/films/helpers.js` と `tools/films/engine.js`（すでにある部品：`txt, tw, rr, line, circ, pill, along, path, packet, check, chip, keyIcon, lockIcon, car, tower, waves, box, card, big, banner, arrow, ring, person, bank, axes, curve, pipe` と色の定数、`clamp, ease, out, seg, win, rnd, mix`）
3. `tools/films/kit/k0.js`（土台。`K.at, K.lerp, K.pulse, K.fit, K.lines, K.mtxt, K.mtw, K.mono`）
4. 見た目の手本：`engine.js` の `person()` `bank()` `card()`、`helpers.js` の `chip()` `car()` `tower()`。**暗い地（'rgba(8,16,30,.95)'）＋色の線（太さ 2.5〜3）＋うすい発光**の線画。この調子にそろえる。

## 共通の決まり

- すべて `K.名前 = function(...)` の形で、グローバルの `K` に足す。**`K` 以外のグローバル名を増やさない**（ファイルの中だけで使う関数や定数は、ファイル全体を `(function(){ ... })();` で包んで外に出さない）。
- 描画は `x`（canvas の 2D コンテキスト）に行う。**状態を汚さない**：`x.save()` 〜 `x.restore()` で包む。`globalAlpha` は「掛ける」（`x.globalAlpha*=a`）。
- 最後の引数はオプション `o={}`。共通のキー：`a`（濃さ 0〜1、既定 1）、`col`（主の色）、`label`（下に出す名前）、`sub`（名前の下の小さい補足）、`on`（0〜1。点灯・有効の度合い。既定 1）、`s`（倍率。既定 1）。
- アイコンは中心 (px,py)、`s=1` でおよそ 96×96 に収まる大きさ。`o.label` は py+62*s に 17px・太さ 700・`INK`、`o.sub` はその 22px 下に 14px・`DIM`。名前は `K.fit` で幅 170*s に収める。
- **文字は途中で折り返さない。** 幅が決まっている所は `K.fit` で字を縮めて 1 行に収める。2 行にする所は、呼ぶ側が配列で渡す。
- 色は `GOLD, GOLD2, TEAL, RED, INK, DIM, GREEN, BLUE` と、`mix()` で作る中間色だけ。
- 毎フレーム呼ばれる。重い処理（毎回の大きな配列の生成、`getImageData`）をしない。乱数は `rnd(i)`（決まった値）を使い、`Math.random()` を使わない（コマごとに絵がちらつくため）。
- 時間で動かすものは、引数で `t`（通しの秒）や `k`（0〜1 の進みぐあい）を受け取る。部品の中で時計を持たない。
- 実在の会社・製品・団体の名前や、それと分かる形（ロゴなど）を描かない。

## 作るもの

2 人で分けて作る。自分の担当（A か B）は、依頼文に書いてある。**相手の担当のファイルにはさわらない。**

### 担当 A：`kit/k-stage.js`（舞台）と `kit/k-icons.js`（アイコン）

**舞台（k-stage.js）**

| 関数 | 中身 |
|---|---|
| `K.bg(kind,t,o)` | 背景を全面に描く。`kind`：`'grid'`（紺の地に、ゆっくり流れる方眼。`bgPlant` より少し品よく、四すみを暗く落とす）／`'night'`（星と街の影。道路は描かない。下 1/4 は暗い地面）／`'room'`（機械室。奥にラックの影が並び、小さなランプがまたたく）／`'factory'`（工場。奥に梁と照明、下に流れるコンベアの線）／`'world'`（点で描いた世界地図ふうの模様。大陸は「それらしい点のかたまり」でよい。正確な地図にしない）／`'desk'`（机の上。下 1/3 が机の面、上は壁とやわらかい照明）／`'paper'`（設計図。青い地に白い細線の方眼と、すみの枠）。**どれも暗く・うすく。前に置く絵と字のじゃまをしない。** `o.dim`（0〜1）でさらに暗くできる |
| `K.cam(cx,cy,z,fn)` | (cx,cy) が画面の中心に来るように、倍率 z で `fn()` を描く（`x.translate/scale` を save/restore で包む） |
| `K.camTo(k,A,B,fn)` | `A=[cx,cy,z]` から `B=[cx,cy,z]` へ、`k`（0〜1。中で `ease`）で動くカメラ。`K.cam` を使う |
| `K.spot(px,py,r,a)` | (px,py) の半径 r だけ明るく残し、まわりを暗くする（放射グラデーションを全面に重ねる）。`a` は暗さ 0〜1 |
| `K.zone(px,py,w,h,label,col,o)` | 点線の角丸の囲み＋左上の小さな見出し札。「自分の国の網」「工場」「OEM」のような領域を表す。`o.fill`（うすい塗り。既定あり）、`o.a` |
| `K.callout(px,py,tx,ty,text,col,o)` | 点 (px,py) に小さな丸、そこから (tx,ty) へ細い線、(tx,ty) に `pill` の札。`o.size` |
| `K.link(pts,col,o)` | 折れ線のつなぎ線。`o.flow`（数値。入れると点線が流れる。`t` を渡す）、`o.arrow`（終点に矢じり）、`o.k`（0〜1。線が伸びる途中）、`o.lw`、`o.dim`（うすい点線にする） |
| `K.flowDots(pts,t,col,o)` | 折れ線の上を、粒が等間隔で流れ続ける。`o.n`（粒の数。既定 5）、`o.speed`、`o.r`、`o.a`、`o.rev`（逆向き） |
| `K.rings(px,py,t,col,o)` | 点から広がる電波の輪（全周）。`o.n`、`o.max`（最大半径）、`o.a` |
| `K.burst(px,py,k,col,o)` | 強調の火花。`k` 0→1 で放射の短い線が広がって消える |
| `K.stamp(text,px,py,col,k,o)` | はんこ。`k` 0→1 で大きい状態から縮んで押され、少し傾いて止まる。二重の角丸枠＋太字。`o.size`、`o.rot` |
| `K.cross(px,py,s,col,a)` | ×印（`check` の対） |
| `K.pin(px,py,col,label,o)` | 地図のピン（しずく形）。`o.a`、`o.bounce`（k 0→1 で落ちてきて弾む） |
| `K.badge(n,px,py,col,o)` | 丸の中に数字や 1 文字。`o.r`（半径。既定 18）、`o.fill`（塗りつぶすか） |
| `K.lower(text,sub,a,o)` | 画面の左下に出す帯（題と補足）。左に色の縦線。`o.col` |

**アイコン（k-icons.js）** 引数はすべて `(px,py,o)`。`o.s, o.a, o.col, o.on, o.label, o.sub`。

| 関数 | 絵 |
|---|---|
| `K.phone` | スマートフォン（角丸の縦長、上に小さな穴、画面に電波の棒） |
| `K.tcu` | 車の通信ユニット（横長の箱、上にアンテナ端子 2 本、中に小さなチップ、横にコネクタの歯） |
| `K.sim` | SIM カード（角を 1 つ落とした札＋金色の接点。接点は `chip()` を使ってよい）。`o.kind:'esim'` のときは、基板にはんだ付けされた四角いチップ（まわりに足） |
| `K.server` | サーバー 1 台（横長の箱が 3 段、各段に小さなランプ。`o.on` でランプの明るさ、`o.t` を渡すとまたたく） |
| `K.rack` | 背の高いラック（細い段がたくさん） |
| `K.db` | 円筒（データベース・台帳）。上面のだ円＋胴の線 2 本 |
| `K.cloud` | 雲（インターネット・外の世界） |
| `K.doc` | 書類（右上が折れた紙＋横線 4 本）。`o.lines`（線の本数） |
| `K.file` | データファイル（書類の形の下に、拡張子ふうの小さな札 `o.ext`。`o.lock:true` で右下に小さな錠） |
| `K.mail` | 封筒（SMS・通知） |
| `K.shield` | 盾（守り）。`o.mark:'check'|'lock'|'none'` で中の印 |
| `K.cert` | 証明書（紙＋下にリボンの付いた丸い印） |
| `K.factory` | 工場（のこぎり屋根＋煙突 1 本） |
| `K.office` | 会社の建物（縦長のビル、窓の格子） |
| `K.globe` | 地球儀（丸＋経線・緯線） |
| `K.sat` | 人工衛星（胴＋左右のパネル） |
| `K.gear` | 歯車。`o.rot`（回転角）を受ける |
| `K.clock` | 時計。`o.h`（0〜12 の時刻。針の位置） |
| `K.loupe` | 虫めがね |
| `K.warn` | 注意の三角（中に「！」） |
| `K.firewall` | れんがの壁（守りの壁）。`o.k` 0→1 で下から積み上がる |
| `K.safe` | 金庫（鍵を守る装置）。四角い箱＋丸いダイヤル |
| `K.router` | ルーター（平たい箱＋アンテナ 2 本＋ランプ） |
| `K.laptop` | ノート PC（画面に `>_`） |
| `K.operator` | ヘッドセットをつけた人（受付・指令台）。`person()` の調子で |
| `K.cell` | 小さな基地局（短い柱＋アンテナ板 3 枚）。`tower()` より小さく、図の中に置きやすいもの |
| `K.battery` | 電池。`o.v`（0〜1 の残量。色は残量で GREEN→GOLD→RED） |
| `K.invoice` | 請求書（紙＋「¥」の印＋金額の線） |
| `K.truck` | トラック（物を運ぶ） |
| `K.wrench` | スパナ（保守・設定） |
| `K.eye` | 目（監視・観測） |
| `K.bell` | ベル（通知・警報）。`o.ring`（0〜1。ゆれ） |
| `K.node(px,py,w,h,label,o)` | 網の装置の箱。角丸、上辺に色の細い帯、左に小さなアイコン（`o.icon` に上のアイコン名の文字列。例 `'db'`）、名前（`K.fit`）、`o.sub`（下の補足）、`o.hit`（0〜1。当たった瞬間の外側の輪）、`o.led`（右上の小さなランプの色）、`o.dim`（1 でうすく） |

### 担当 B：`kit/k-struct.js`（図の骨組み）

| 関数 | 中身 |
|---|---|
| `K.seq(cfg)` | **シーケンス図。** `cfg={x0,x1,y0,y1,actors:[{id,label,sub,col,icon}],msgs:[{t,from,to,label,col,dash,note,dur}],rowH}`。返り値は `{draw(u,a,o), ax(id), my(i)}`。上に登場人物の箱（`K.node` があればそれを使い、なければ `box`）、下へ点線の縦線。メッセージは `t` 秒から `dur`（既定 .7）秒かけて矢印が伸び、札（`pill`）が矢印の真ん中の少し上に出る。いちばん新しいメッセージは明るく、古いものは少しうすく（.6）。`from===to` は自分に戻る小さな輪。`note` は矢印の下に小さく `DIM`。行の間は 46px 以上あけ、札どうしが重ならないこと。`draw` の `o.focus`（番号）で 1 本だけ強調。`ax(id)` は縦線の x、`my(i)` は i 本目の y |
| `K.table(px,py,cfg)` | **表・台帳。** `cfg={cols:[{label,w,al}],rows:[[…]],rowH,k,hl:[[r,c,col]],strike:[r],size,col,a,mono}`。見出し行は色つき、行は `k`（表示する行数。小数ぶんは次の行がうすく出る）。`hl` はそのセルを色の枠で強調、`strike` はその行に赤い取り消し線。`mono:true` でセルを等幅の字に。セルの字は `K.fit` で列の幅に収める |
| `K.digits(px,py,str,groups,o)` | **番号の解剖。** 1 文字ずつ等幅のます目に並べ、`groups=[{n,label,sub,col}]` の順に色分けする。`o.k`（何グループ目まで色と札を出すか。小数は途中）、各グループの下に角かっこ形の線と `label`（17px）・`sub`（14px）。`o.cell`（ます目の幅。既定 44）、`o.mask:[i…]`（その位置の字を「█」にして伏せる）。中心は px |
| `K.stack(px,py,w,layers,o)` | **プロトコルの積み木。** `layers=[{label,sub,col}]`（下から上）。`o.k`（下から何段出すか）、`o.hl`（強調する段）、`o.h`（1 段の高さ。既定 46）。**各段の中心の y を配列で返す**（呼ぶ側が、となりの積み木と線で結べるように） |
| `K.encap(px,py,parts,k,o)` | **包む（カプセル化）。** `parts=[{label,col,w}]`（中身→外側の順）。`k=0` は中身だけ。`k` が 1 ふえるごとに、ヘッダが左側に 1 つ、すべりこんで付く。全体を角丸の枠で囲む |
| `K.states(cfg)` | **状態の図。** `cfg={nodes:[{id,label,sub,x,y,col,w}],edges:[{from,to,label,bend}]}`。返り値 `{draw(u,a,o), pos(id)}`。`o.cur`（いまの状態。光る）、`o.from,o.to,o.k`（その矢印の上を、玉が k で動く）、`o.show`（出す矢印の本数）。矢印はゆるい曲線（`bend` で曲がり。行きと帰りが重ならないように）、札は線の真ん中 |
| `K.timeline(px,py,w,items,k,o)` | **年表・時間の帯。** `items=[{pos,label,sub,col}]`（pos 0〜1）。目もりの丸と、上下に交互の札。`k` まで線が光り、通りすぎた目もりだけ明るい |
| `K.steps(px,py,w,items,cur,o)` | **工程の鎖。** `items=[{label,sub,col}]` を横に等間隔で並べ、矢印でつなぐ。`cur`（小数可）より前は済み（小さなチェック）、`cur` は光る、後ろはうすい。`o.vert:true` で縦並び。2〜7 個まできれいに収まること |
| `K.tree(cfg)` | **切り分けの木。** `cfg={nodes:[{id,label,sub,x,y,kind:'q'|'a',col,w}],edges:[{from,to,label}]}`。`q` はひし形ふうの問い、`a` は角丸の答え。返り値 `{draw(u,a,o)}`。`o.path:[id…]` と `o.k` で、たどる道を順に光らせる（道の外はうすい） |
| `K.console(px,py,w,h,lines,k,o)` | **端末の窓。** 上に 3 つの丸と題（`o.title`）。`lines=[文字列 or {s,col}]`。`k`（何行目まで。小数ぶんは打っている途中＝タイプライター）、`o.hl`（その行に色の帯）、`o.t`（カーソルの点滅）。等幅の字（`K.mtxt`）。行が多いときは、下の行が見えるように上へ送る |
| `K.checklist(px,py,w,items,k,o)` | **点検の表。** `items=[文字列 or {label,sub,ng}]`。左に四角、`k`（小数可）個めまでチェックが入る（入る瞬間に少し大きく）。`ng:true` の行は赤い×。`o.rowH` |
| `K.bars(px,py,w,h,items,k,o)` | **棒グラフ。** `items=[{label,v,col,val}]`（v は 0〜1 の高さ、val は上に出す文字）。`k` で下から伸びる。`o.demo:true` で右下に小さく「数字は説明用のイメージ」 |
| `K.matrix(px,py,cfg)` | **分担の表（だれが・なにを）。** `cfg={rows:[…],cols:[…],cells:[[0|1|2…]],k,colW,rowH,a}`。1＝●（主担当。色つき）、2＝○（関わる）、0＝空。`k`（何行目まで）。行と列の見出しは `K.fit` |
| `K.split(a,o)` | **左右の見くらべ。** 画面を左右 2 つの `zone` ふうの枠に分け、上に見出し（`o.lt,o.rt`）と色（`o.lc,o.rc`）。真ん中に細い線。返り値は `[[x,y,w,h],[x,y,w,h]]`（中に描ける範囲） |
| `K.gauge(px,py,r,v,label,o)` | **半円の計器。** `v` 0〜1。針と、色の弧。`o.val`（真ん中の文字） |
| `K.qa(u,q,o)` | **問いの場面。** 大きくうすい「？」を背に、`q`（1〜2 行の配列）を大きく出す。`o.sub`（下の小さい 1 行）、`o.col`。u で順に現れる（最初の 2.5 秒で出そろう） |
| `K.recap(u,items,o)` | **まとめの場面。** 上に小さく「まとめ」、その下に 3〜4 行。各行は番号の丸（`K.badge` があれば使う。なければ自分で描く）＋文（`K.fit`、幅 900）＋右にチェック。`o.t0`（最初の行が出る秒。既定 .8）、`o.step`（行の間隔の秒。既定 1.6）、`o.col`、`o.title` |

## 見本の作品（ギャラリー）と、確かめ方

- 担当 A は `tools/films/kitdemo-a.js`、担当 B は `tools/films/kitdemo-b.js` に、**自分の部品を全部使う見本の台本**を書く（1 場面 6〜8 秒、場面ごとに 4〜8 個の部品。場面の題に、使っている部品の名前を書く）。見本の文字は、通信の話題の日本語にする（長い名前も入れて、`K.fit` が効くことを見せる）。動きのある部品は、`u` で動かして見せる。
- 組み立てと確認：
  ```sh
  cd /home/claude/ttj-ai-ecosystem-
  python3 tools/films/build.py kitdemo-a            # 未登録の台本は、kit つきで tools/films/out/ に組み立てられる
  python3 tools/films/sheet.py kitdemo-a            # 各場面の 8 割の時点の絵 → tools/films/out/kitdemo-a_0.jpg …
  python3 tools/films/sheet.py kitdemo-a 3 9.5 14   # 秒を指定して描く（動きの途中を見る）
  ```
  `sheet.py` が最後に出す `errors` が空であること（`ERR_FILE_NOT_FOUND` が 1 件出るのは `../analytics.js` が無いためで、無視してよい）。
- **出てきた画像を Read で開いて、全部の部品を自分の目で見る。** ゆがみ、線のはみ出し、字の重なり、暗すぎて見えない、発光が強すぎる、を直す。動く部品は、途中の秒でも描いて見る。納得するまでくり返す。
- 相手の担当の部品が、まだ無いことがある（`K.node` や `K.badge` など）。使うときは `K.node?…:…` のように、無くても動く形にする。

## 使い方の説明書

担当 A は `tools/films/kit/KIT-A.md`、担当 B は `tools/films/kit/KIT-B.md` を書く。作品の書き手がこれだけ読めば使えるように、**関数ごとに、引数・オプション・返り値・2〜3 行の使用例**を書く。おすすめの大きさや置き場所（例：「シーケンス図は 4 人・6 本までが読みやすい」）も書く。

## してはいけないこと

- `helpers.js` `engine.js` `render.js` `audio.js` `player.js` `build.py` `sheet.py` `films.json` `k0.js`、ほかの台本を変更しない。足りないものは、自分のファイルの中に書く。
- git の操作をしない。`showcase/` にさわらない。

## 完了報告

①書いたファイル、②部品の一覧（名前だけ）、③直しきれなかった見た目の問題、④仕様から変えた点（引数の形など。あれば理由も）。
