# 絵の部品（kit）の追加：グラフと市場（k-chart.js）、サーバーと施設（k-dc.js）

金融（金利・金利デリバティブ・指数オプション）と、計算サーバーのアニメーション解説を、**その道の実務者が見て感心する水準**で作る。そのための部品を足す。
作品の書き手は、この部品を組み合わせて場面を作る。**部品の見た目と正確さが、作品の品質の上限になる。**

## 最初に読むもの

1. `tools/films/kit/SPEC.md` の「共通の決まり」（そのまま全部あてはまる）
2. `tools/films/kit/KIT-A.md` `KIT-B.md`（すでにある部品。同じ名前を作らない。使えるものは中で使ってよい）
3. `tools/films/helpers.js` `engine.js` `kit/k0.js` `kit/k-stage.js` `kit/k-struct.js`（書き方と見た目の調子）
4. 見本の絵：`python3 tools/films/build.py kitdemo-a,kitdemo-b && python3 tools/films/sheet.py kitdemo-a && python3 tools/films/sheet.py kitdemo-b` → `tools/films/out/kitdemo-a_0.jpg` … を Read で見る

## 共通の決まり（追加）

- 見た目は、いまの kit と同じ調子：**暗い地（`'rgba(8,16,30,.95)'`）＋色の線（太さ 2.5〜3）＋うすい発光**。グラフは、金融の端末や計測器の画面のように、**細く、正確に、品よく**。目盛の字は 14px 以上、軸の名前は 15px 以上、札は 16px 以上。
- グラフの形は、**本物の式で計算して描く**（下の `K.bs` `K.bond`）。それらしい曲線を手で描かない。
- 進みぐあいは `o.k`（0〜1）、濃さは `o.a`、時間で動くものは `o.t`（通しの秒）を受け取る。部品の中で時計を持たない。`Math.random()` を使わず `rnd(i)`。
- `K` 以外のグローバル名を増やさない（ファイル全体を `(function(){ … })();` で包む）。`x.save()`〜`x.restore()`。`globalAlpha` は掛ける。
- 字は折り返さない。幅が決まる所は `K.fit`。
- 実在の会社・製品・団体・指数の名前や、ロゴと分かる形を描かない。
- 2 人で分けて作る。担当（C か D）は依頼文にある。**相手のファイル、いまある kit のファイル、`build.py` などの道具にはさわらない。**

## 担当 C：`kit/k-chart.js`（グラフと市場のしくみ）

### 作図の土台

| 関数 | 中身 |
|---|---|
| `K.plot(px,py,w,h,cfg)` | 左上 (px,py)、大きさ w×h の作図面を描き、座標の変換を返す：`{X(v),Y(v),x0,y0,x1,y1,xr,yr}`（x0..x1, y0..y1 は軸の内側の画面座標。Y は上が大きい値）。`cfg`：`xr:[最小,最大]`、`yr:[最小,最大]`、`xt:[目盛の値…]`、`yt:[…]`、`fx(v)` `fy(v)`（目盛の字。既定は数値そのまま）、`xl` `yl`（軸の名前）、`grid`（うすい格子。既定 true）、`zero`（y=0 の横線を少し強く）、`frame`（暗い地の角丸の板を敷く。既定 true）、`a`。目盛の字と軸の名前のための余白は、w×h の内側に自分で取る |
| `K.fn(P,f,o)` | 関数 `y=f(x)` の曲線。`o.k`（0〜1。左から伸びる）、`o.col`、`o.lw`（既定 3）、`o.dash`、`o.n`（分割。既定 160）、`o.glow`、`o.fill`：`'zero'`（y=0 までをうすく塗る）、`o.pl:true`（0 より上を GREEN、下を RED で塗り分ける）、`o.xr:[a,b]`（描く範囲をしぼる）。作図面の外は切り取る（clip） |
| `K.pts(P,arr,o)` | 点の列 `[[x,y],…]` の折れ線。`o.k`、`o.col`、`o.lw`、`o.smooth`（なめらかな曲線でつなぐ）、`o.dots`（各点に小さな丸）、`o.labels:[…]`（点の上に字）、`o.fill` |
| `K.morph(a,b,k)` | 点の列 a から b へ、`k`（0〜1）で内挿した点の列を返す（イールドカーブが動く、板が変わる） |
| `K.dot(P,xv,yv,o)` | 点に丸。`o.label`、`o.at:'t'|'b'|'l'|'r'`（字の位置）、`o.col`、`o.r`、`o.pulse`（t を渡すと輪が広がる） |
| `K.vline(P,xv,o)` `K.hline(P,yv,o)` | 点線の縦線・横線。`o.label`（端に小さな札）、`o.col`、`o.k`、`o.solid` |
| `K.band(P,o)` | 帯の塗り。`o.x:[a,b]` か `o.y:[a,b]`（両方なら四角）。`o.col`、`o.label` |
| `K.tangent(P,f,xv,o)` | 点 xv での接線（数値微分）。`o.len`（画面上の長さ）、`o.col`、`o.label`、`o.k` |
| `K.gap(P,xv,ya,yb,o)` | x=xv の位置に、ya と yb を結ぶ縦の両矢印と札（2 本の線の差を見せる） |
| `K.move(P,xa,xb,yv,o)` | 横の矢印（「金利が上がる」「原資産が動く」）。`o.label` |
| `K.legend(px,py,items,o)` | 凡例。`items:[[色,名前,{dash}]…]`。横並び（`o.col:true` で縦） |
| `K.slider(px,py,w,v,label,o)` | つまみ。`v`（0〜1）の位置に丸。`label` と、`o.val`（右に出す値の字） |
| `K.num(px,py,v,o)` | 大きな数字。`o.fmt(v)`、`o.unit`、`o.size`（既定 44）、`o.col`、`o.label`（上に小さく）。等幅の字 |

### 計算（正確に。demo の中で値を確かめる）

| 関数 | 中身 |
|---|---|
| `K.ncdf(z)` `K.npdf(z)` | 標準正規分布の累積と密度（累積は誤差 1e-7 以下の近似式） |
| `K.bs(S,Kx,T,r,v,type)` | ブラック–ショールズ（配当なし、連続複利）。`type:'call'|'put'`。返す値 `{price,delta,gamma,vega,theta}`（vega はボラティリティ 1.00 あたり、theta は 1 年あたり）。T≤0 のときは本質価値と、段になったデルタを返す。**確かめる値**：S=100, K=100, T=1, r=0.05, v=0.2 → call 10.4506、put 5.5735、call の delta 0.6368、gamma 0.018762、vega 37.524、call の theta −6.414 |
| `K.bond(c,y,n,o)` | 固定利付債（額面 100、クーポン年 c％、利回り年 y％、残存 n 年、年 `o.freq` 回払い。既定 1）。返す値 `{price,macD,modD,conv}`（マコーレー・修正デュレーション、コンベクシティ）。**確かめる値**：c=2, y=2, n=10 → price 100.000、modD 8.983、macD 9.162。c=2, y=3, n=10 → price 91.470 |
| `K.payoffAt(legs,S)` | 満期の損益。`legs:[{type:'call'|'put'|'under', side:1|-1, strike, prem, qty}]`（`under` は原資産や先物そのもの。`strike` を建値として使う） |

### 金融の絵

| 関数 | 中身 |
|---|---|
| `K.payoff(P,legs,o)` | 満期の損益図（`K.payoffAt` の折れ線）。利益の側を GREEN、損失の側を RED でうすく塗り、損益分岐点に小さな丸。`o.k`、`o.col`、`o.now:{T,r,v}` を渡すと、満期前の理論値の曲線（`K.bs`）を細い線で重ねる |
| `K.dist(P,mu,sd,o)` | 正規分布の山（作図面の y を密度に合わせて描く。`o.h` で山の高さの割合）。`o.tail:[from,to]`（その範囲を塗る）、`o.col`、`o.k` |
| `K.cashflows(px,py,w,items,o)` | 横の時間の線に、受け取り（上向きの矢印）と支払い（下向き）。`items:[{t:年,v:額,label,col}]`。高さは額に比例。`o.k`（左から順に生える）、`o.pv`（0〜1。各矢印が、現在の位置へ縮みながら寄っていく＝割り引く演出。縮む割合は `o.rate` で計算）、`o.tmax`、`o.h` |
| `K.tacct(px,py,w,h,cfg,o)` | T 字の貸借対照表。`cfg:{title,left:[{name,v,col,to}],right:[…],unit}`。左右それぞれ、値に比例した高さの箱を積む。`o.k`（0〜1）で各箱が `v` から `to` へ伸び縮みし、増えた分は明るい縁、減った分は点線の跡。左右の合計がそろっていることが目で分かるように、同じ縮尺で描く（`o.scale` を渡せば、2 つの表を同じ縮尺にできる） |
| `K.book(px,py,w,h,cfg,o)` | 板（気配）。`cfg:{asks:[[値段,数量]…（安い順）], bids:[[値段,数量]…（高い順）], fmt}`。まん中に値段、右に売りの数量の棒（RED 寄り）、左に買いの数量の棒（TEAL）。最良の売りと買いを強調し、その間に「スプレッド」の幅。`o.hl:[値段…]`、`o.eat:{side:'ask'|'bid',qty,k}`（成行の注文が、最良から順に数量を食う。食われた分が光って消える）、`o.queue:{price,orders:[数量…],k}`（同じ値段の注文を、先着の順に小さな箱で並べ、先頭から約定する） |
| `K.tape(px,py,w,items,k,o)` | 約定の記録が、右から流れてくる帯。`items:[[値段,数量,'up'|'down']…]` |
| `K.fall(px,py,w,h,layers,k,o)` | 損失を、決まった順に受け止める「滝」。`layers:[{name,v,col}]` を上から積み、`k`（0〜1。損失の大きさ）に応じて上の層から赤く削られる。右に「損失」の柱が伸びる。いま削られている層に矢印 |
| `K.heat(px,py,w,h,vals,o)` | 色のます目。`vals[row][col]`（0〜1）。`o.rows:[…]` `o.cols:[…]`（見出し）、`o.fmt`、色は BLUE→GOLD→RED。`o.k`（左上から順に出る） |
| `K.curveShift(P,base,o)` | イールドカーブ用の近道：`base:[[年限,利回り]…]` と `o.to:[[…]]` と `o.k` で、動く前（うすい線）と、動いている線、各点の上下の矢印を描く |

### 見本と説明書

- `tools/films/kitdemo-c.js`：全部の部品を見せる見本（8〜10 場面。1 場面に 2〜3 部品）。計算の確かめ値を、画面の隅に小さく出す場面を 1 つ入れる。
- `tools/films/kit/KIT-C.md`：書き手むけの説明書（`KIT-B.md` と同じ形。関数ごとに、引数、返す値、短い使用例、つまずきやすい点）。

## 担当 D：`kit/k-dc.js`（サーバーと施設）

### 機器（アイコン。引数は `(px,py,o)`。`o.s, o.a, o.col, o.on, o.label, o.sub, o.t`）

| 関数 | 絵 |
|---|---|
| `K.cpuChip` | CPU を上から（四角い金属のふた、まわりに細かい端子）。`o.hot`（0〜1 で赤みを帯びる） |
| `K.gpuCard` | 拡張カード（横長の基板、大きな冷却板、端子の歯、補助電源の口） |
| `K.dimm` | メモリ（細長い基板にチップが並ぶ、下に端子、切り欠き） |
| `K.nvme` | 小型の記憶装置（細長い板） |
| `K.psu` | 電源ユニット（箱、ファンの格子、取っ手、小さなランプ） |
| `K.fan` | ファン。`o.t` で回る。`o.rpm` |
| `K.optic` | 光トランシーバ（細長い金属の箱、先に光の口、`o.on` で光る） |
| `K.switchBox` | ネットワークスイッチ（横長の箱に口が並ぶ、`o.t` でランプがまたたく） |
| `K.upsBox` | 無停電電源（背の高い箱、表示窓、蓄電池の印） |
| `K.battRack` | 蓄電池の棚（`o.level` 0〜1 の残量） |
| `K.genset` | 非常用発電機（エンジン＋発電機の箱、排気の管。`o.on` で振動の線） |
| `K.xfmr` | 変圧器（2 つの巻線の記号を入れた箱、放熱のひだ） |
| `K.breaker` | 遮断器の記号。`o.open`（0〜1。開いている度合い） |
| `K.cdu` | 冷却液の分配装置（箱、ポンプの丸、2 本の管の口） |
| `K.chiller` | 冷凍機（横長の箱、上にファン） |
| `K.ctower` | 冷却塔（台形の塔、上に湯気。`o.t`） |
| `K.crah` | 空調機（箱、下向きか横向きの風の口） |

### 構造の絵

| 関数 | 中身 |
|---|---|
| `K.board(px,py,w,h,cfg,o)` | サーバーの基板を上から見た図。`cfg.parts:[{kind:'cpu'|'dimm'|'gpu'|'nvme'|'nic'|'psu'|'fan'|'slot'|'bmc'|'vrm'|'hs', x,y,w,h（0〜1 の割合。基板の中の位置と大きさ）, label, n（同じ物を並べる数）}]`。`o.hl:[label…]`（そこだけ明るく、ほかを暗く）、`o.heat:{label:0〜1}`（熱を色で）、`o.t`、`o.front`（前面の向きの札を出す）。基板の地は暗い緑がかった紺、配線のうすい筋 |
| `K.chipDie(px,py,s,o)` | チップの中を上から：コアの格子（`o.cores:[列,行]`）。`o.load`（配列か、`(i)=>0〜1` の関数）で各コアの明るさ。`o.cache`（共有キャッシュの帯）、`o.label` |
| `K.rackElev(px,py,w,h,units,o)` | ラックの正面図。`units:[{u:段数, kind:'server'|'gpu'|'switch'|'pdu'|'blank'|'storage', label, col, on}]` を下から積む。左に U の目盛、各機器に小さなランプ（`o.t` でまたたく）。`o.hl:[番号…]`、`o.kw`（上に消費電力の札） |
| `K.hall(px,py,w,h,cfg,o)` | 機械室を上から見た図。`cfg:{rows:列の数, racks:1 列のラック数, crah:空調機の数}`。冷たい通路（BLUE のうすい帯）と熱い通路（RED のうすい帯）が交互。`o.t` で風の矢印が流れる。`o.contain`（通路をふたで囲う） |
| `K.air(px,py,w,h,t,o)` | 風の粒が流れる帯。`o.dir:'r'|'l'|'u'|'d'`、`o.from` `o.to`（入口と出口の色。途中で色が変わる＝熱をもらう）、`o.n`、`o.speed`、`o.a` |
| `K.pipeFlow(pts,t,o)` | 配管（二重線）と、中を流れる液の粒。`o.temp:[入口,出口]`（0＝冷たい BLUE、1＝熱い RED。途中でなめらかに変わる）、`o.lw`、`o.speed`、`o.rev` |
| `K.oneLine(px,py,w,items,o)` | 電力の系統を、左から右へ 1 本の線でつなぐ図（単線結線図の調子）。`items:[{kind:'grid'|'xfmr'|'swgr'|'ups'|'batt'|'gen'|'ats'|'pdu'|'rack'|'psu'|'vrm'|'chip', label, v（その下流の電圧の札。例 '交流 400V'）, note}]`。`o.k`（通電が左から進む）、`o.live:[0|1…]`（区間ごとの通電）、`o.t`（電気の粒が流れる）、`o.rows:2`（2 段に折り返す）。分岐は `o.branch:{at:番号, items:[…], label}`（下に枝を出す。蓄電池や発電機） |
| `K.gantt(px,py,w,h,rows,k,o)` | 時間の帯の図。`rows:[{name, segs:[[t0,t1,col,label]…]}]`、`o.tr:[t0,t1]`（横軸の範囲）、`o.ticks:[[t,'字']…]`、`k`（0〜1。左から現在の時刻の線が進み、過ぎた所だけ色がつく）。停電のとき、商用→蓄電池→発電機と受け持ちが替わる様子、起動の順番に使う |
| `K.wave(px,py,w,h,t,o)` | 電圧の波形（計測器の画面の調子）。`o.cycles`、`o.sag:[a,b]`（0〜1 の区間で振幅が落ちる）、`o.cut:[a,b]`（その区間は 0）、`o.col`、`o.label` |
| `K.fabric(px,py,w,h,cfg,o)` | スパインとリーフの網。`cfg:{spines:n, leaves:m, hosts:1 リーフあたりの台数}`。`o.path:[[種類,番号]…]`（例 `[['h',0],['l',0],['s',1],['l',3],['h',14]]`）を光らせ、`o.t` で粒を流す。`o.down:[['s',0]]`（止まった装置を暗く、×印） |
| `K.stackBar(px,py,w,h,items,o)` | 積み上げの棒 1 本。`items:[{name,v,col}]`。右に名前と割合。`o.k`、`o.total`（上に合計の札）、`o.horizontal` |
| `K.thermo(px,py,h,v,o)` | 温度計（`v` 0〜1）。`o.label`、`o.val`（字） |
| `K.heatSink(px,py,w,h,t,o)` | 発熱体から、ひれを通って熱が逃げる断面図（熱の粒が上へ）。`o.liquid:true` で、ひれの代わりに冷却板と液の流れ |

### 見本と説明書

- `tools/films/kitdemo-d.js`：全部の部品を見せる見本（8〜10 場面）。
- `tools/films/kit/KIT-D.md`：書き手むけの説明書（`KIT-B.md` と同じ形）。

## 確かめ方（C・D 共通。全部やる）

```sh
cd /home/claude/wt-fs
python3 tools/films/build.py kitdemo-c        # または kitdemo-d。tools/films/out/ に出る
python3 tools/films/sheet.py kitdemo-c        # 各場面の絵 → out/kitdemo-c_0.jpg …（Read で全部見る）
python3 tools/films/sheet.py kitdemo-c 5 12.5 # 動きの途中も見る
python3 tools/films/lint.py kitdemo-c         # ERROR 0 にする（OFF / OVERLAP / HIDDEN / SMALL）
```

- 画像を自分の目で見て、**字の重なり、はみ出し、線の下に隠れた字、ゆがみ、暗すぎて見えない線**を直す。`o.k` が 0、0.5、1 のとき、`o.a` が 0.3 のときも見る。
- 小さく描いたとき（`o.s:0.7`、作図面 360×240）と、大きく描いたとき（作図面 900×480）の両方で崩れないこと。
- 終わったら報告：作った関数の一覧、確かめ値の結果（C）、仕様から変えた所と理由、書き手に伝えたい注意。
