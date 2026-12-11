# 通信 全アニメ化プロジェクト：新作 61 本の指示書

通信の講義（通信の講義室 55 章、コアネットワーク講義 34 章）の、まだアニメーションが無い章を、1 章 1 本のアニメーション解説にする。
これまでの作品（1 本 2 分、札が中心）より、**長く（2 分半〜3 分半）、絵で語る、質の高い作品**にする。そのために、通信専用の絵の部品（kit）を用意した。

## 最初に読むもの（この順で、全部）

1. `tools/films/README.md` — 作品の型、台本の書き方、つまずいた点
2. `tools/films/kit/KIT-A.md` と `tools/films/kit/KIT-B.md` — 絵の部品の使い方。**見本の画像も Read で見る**：`tools/films/out/kitdemo-a_0.jpg`〜`_3.jpg`、`kitdemo-b_0.jpg`〜`_2.jpg`（無ければ `python3 tools/films/build.py kitdemo-a,kitdemo-b` → `python3 tools/films/sheet.py kitdemo-a` で作る）。見本の台本 `tools/films/kitdemo-a.js` `kitdemo-b.js` は、部品の呼び方の実例。
3. 担当の章の本文（下の「章の読み方」）。**書く前に、全部読む。**

## お手本（最初に作った 3 本）

- `tools/films/pdu-session.js` — やりとり（シーケンス図）が中心の作品。包む（`K.encap`）、トンネルと粒、落とし穴 2 場面。
- `tools/films/data-trouble.js` — 切り分け・点検が中心の作品。工程（`K.steps`）、端末の窓、点検の表、切り分けの木。
- `tools/films/sim-anatomy.js` — 番号・中身の解剖が中心の作品。`K.digits`、カメラで寄る、表を 1 行ずつ灯す。

**自分の作品にいちばん近い 1 本の台本を読み、その絵を見る**（`python3 tools/films/build.py pdu-session && python3 tools/films/sheet.py pdu-session` → `tools/films/out/pdu-session_0.jpg`〜）。場面の運び、部品の組み合わせ方、字幕の間の取り方を、この水準にそろえる。丸写しはしない（自分の章の筋で組む）。

### お手本を作って分かったこと（同じ所でつまずかないために）

- **`K.camTo`**：カメラは、指定した (cx,cy) を画面の中心（640,360）へ運ぶ。寄る前を `[640,360,1]` にしておけば絵は動かない。カメラの外に固定で出す見出しや札は、`camTo` の**あと**に描く（先に描くと、拡大された絵の下に隠れる）。
- **`K.spot`**：まわりが暗くなる。強調したい行や札は、`K.spot` のあとに描き直す。
- **`K.table`**：`k=0` でも枠と見出しが出る。出したくない間は `a` で消しておく。
- **`K.seq`**：線が 3〜5 本のときは `rowH:90〜100` で行間を広げ、下半分が空かないようにする。人が 2〜3 人のときは `x0,x1` を狭めて、横に表や札を並べる。`note`（矢印の下の小さい字）は短く、要る所だけ。
- **本文に「だれが、だれに聞くか」が書かれていない手順は、矢印にしない。** 自分の中の動き（自分に戻る輪）か、札で書く。矢印を足すと、本文にないやりとりを作ることになる。
- **筋のために置いた架空の経過**（「成功」「許可あり」「拒否なし」など、その 1 件の結果）は、その場面の右下に「架空の 1 件の例」と出す。
- **画像の確認**：`sheet.py <slug>` は全場面を `_0.jpg`〜 に、`sheet.py <slug> 31 47.5` のように秒を付けると `_x0.jpg`〜 に出す（全場面の画像は上書きされない）。
- 字幕の速さは、`lint.py` の PACE（1 秒 6 字）が 0 になればよい。

## 中身の出どころ（いちばん大事）

- **事実・数字・用語・手順の順番は、担当の章の本文に書いてあるものだけ。**（同じ講座のほかの章に、はっきり書いてあることは使ってよい。そのときは、どの章かを報告に書く。） 自分の知識で足さない。規格の知識で「正しく直す」こともしない（本文と違うことを言わない）。本文があいまいな所は、作品でもあいまいなままにするか、その話を使わない。
- メッセージ名・装置名・規格の番号は、本文の表記のまま。規格をつくる団体の名前（3GPP、GSMA、ETSI など）と規格の番号は、本文にあれば使ってよい。
- **実在の通信事業者・メーカー・自動車会社・顧客・製品・サービスの名前を書かない。** 本文に出てきても、作品では「通信事業者」「チップメーカー」「自動車メーカー」のように役割の言葉にする。国の名前は、本文が制度の説明として挙げている場合だけ。
- **特定の案件が分かるような細かい運用を描かない。** とくに次は、どの作品でも**描かない・書かない**：
  - **Output File に電話番号（MSISDN）を足す・加工する、という話。** Output File の項目の例に、MSISDN や電話番号を並べない。
  - 特定の会社のシステム名、ファイル名の付け方、実際の数量や日付。
  - Input File / Output File は、本文にある一般的な往復（注文の情報が行き、作った結果と鍵が、暗号で守られて戻る）として描く。
- 本文が「例」「架空」としている値（番号の例など）は、画面にも「例」「架空」と出す。絵の都合で作った量（グラフの高さ、粒の数）を出す場面は、右下に小さく「図は説明用のイメージ」。
- 作者についての情報（勤め先、いつ・どこで働いたか）を描かない。作者の表記は、最後の場面の「TTJ」だけ。
- 作業の手順書にしない。セキュリティの作品は「何を、何から、どう守るか」の考え方まで。攻撃のやり方を具体的に描かない。

## 章の読み方

```sh
cd /home/claude/ttj-ai-ecosystem-
python3 tools/films/chtext.py sdv-dojo 27          # 通信の講義室 CHAPTER 27（本文＋その章の図のデータ）
python3 tools/films/chtext.py core-network ch19    # コアネットワーク講義 第19章
```

となりの作品と話が重ならないように、下の表の「重なりに注意」の作品の台本（`tools/films/<slug>.js`）を、あればざっと見る。同じ話は、**別の切り口**にするか、短くふれるだけにする。

## 作品の作り（ここが「ハイクオリティ」の中身）

- **長さは 150〜200 秒、11〜14 場面。** 1 場面は 12〜18 秒。
- **筋を 1 本、通す。** 章の全部を詰めこまない。その章でいちばん大事な 1 本の筋（1 台のクルマ、1 枚の SIM、1 通の SMS、1 件の障害…）を選び、最初から最後まで同じ登場人物で追う。章にある表を、そのまま札にして並べない。
- 型：
  1. **題**（`title()`。6〜8 秒）
  2. **つかみ**（`K.qa` の問い、または、具体的な困りごとの絵。「なぜ、これを知る必要があるのか」）
  3. **しくみ**（7〜9 場面）。**1 場面に、動く絵を 1 つ。** 絵は kit の部品で組む：やりとりは `K.seq`、状態は `K.states`、番号は `K.digits`、台帳は `K.table`、機器との会話やログは `K.console`、工程は `K.steps`、切り分けは `K.tree`、分担は `K.matrix`、層は `K.stack`、包むは `K.encap`、登場する機器や会社は `K.phone/tcu/sim/server/db/cloud/factory/office/…` と `K.node`、領域は `K.zone`、流れは `K.link`＋`K.flowDots`。
  4. **落とし穴**（現場でつまずく所、まちがえやすい所。本文にあるものだけ。1〜2 場面）
  5. **まとめ**（`K.recap`。3〜4 行）
  6. **しめ**（`endcard(u,t,'しめの一言','副題')`。**14 秒**。`scene(14,'',TAG,(u,d,t)=>endcard(…),'bright')`）
- **札（カード）だけの場面は、1 作品に 2 つまで。** `G4` `R3` `S4` に頼らない。
- **見せ方に緩急をつける。** 1 作品に 1〜3 回、`K.camTo`（寄る・引く）か `K.spot`（そこだけ明るく）で、見てほしい所へ目を連れていく。大事な瞬間に `K.burst` `K.stamp` `K.rings`。やりすぎない。
- **背景は `K.bg(kind,t)`。** 場面の内容に合うものを選び（機械室の話は `'room'`、工場は `'factory'`、国をまたぐ話は `'world'`、机の上の作業は `'desk'`、設計の話は `'paper'`、ふつうは `'grid'`）、1 作品の中で 2〜3 種類を使い分ける。
- **右上の札（TAG）**は `const TAG=['英語の短い題',色]`。色は、下の表の「路線の色」。題・強調・`K.recap` の色も、この色を主に使う（同じ路線の作品が、同じ色でそろう）。
- **字の大きさ：** 本文 18px 以上、札や名前 16px 以上、小さな注記でも 14px 以上。`K.node` や `K.seq` の名前は**短く（8 字まで）**。長いと字が縮んで読めなくなる。
- **字幕（`cap`）は、読み上げにも使う。** 1 本 60 字まで。**1 秒に 6 字**で読まれると考え、次の字幕までの秒数×6 が、その字幕の字数以上になるように置く（例：36 字の字幕のあとは、6 秒あけてから次の字幕）。場面の最後の字幕は、場面の終わりまでに読み切れる長さにする。1 場面に 2〜3 本。
- 字幕は、絵の説明ではなく「語り」。やさしい言葉で、短く。専門用語は、最初に出るときに役割で言いかえる（「登録の係（AMF）」など）。
- 効果音（`ev`）は、絵の動きに合わせて。1 場面に 2〜4 個。
- 足りない絵は、台本の先頭に、作品ごとの接頭辞をつけた関数で書く（例：`sa_card()`）。**`K` という名前の変数や、kit と同じ名前の関数を作らない。** グローバルの名前（`TAG` 以外）は、接頭辞をつける（ロング版で、ほかの作品と 1 ページに入るため）。

## 確かめ方（全部やる）

```sh
python3 tools/films/build.py <slug>          # tools/films/out/<slug>.html（--repo は付けない）
python3 tools/films/sheet.py <slug>          # 各場面の 8 割の時点の絵 → out/<slug>_0.jpg, _1.jpg, …
python3 tools/films/sheet.py <slug> 31 47.5  # 秒を指定（動きの途中、場面の終わりぎわを見る）
python3 tools/films/lint.py <slug>           # 機械の点検（字の重なり・はみ出し・隠れ・小さい字・字幕の速さ）
```

1. `sheet.py` の `errors` が、`ERR_FILE_NOT_FOUND`（1 件。無視してよい）だけであること。
2. **出てきた画像を Read で開いて、全場面を自分の目で見る。** 字の重なり、札からのはみ出し、線の下に隠れた字、空っぽの場面、間のびした場面、絵が小さすぎる場面を直す。動きのある場面は、途中の秒でも描いて見る。
3. **`lint.py` の ERROR を 0 にする。** `PACE`（読み上げが間に合わない）の WARN も 0 にする。`SMALL` は、kit の部品が出すものを除き 0 にする。どうしても残るものは、理由を完了報告に書く。
4. 直したら、もう一度 2 と 3。気になる点がなくなるまで。

## 作品ごとの付け足しの情報（小さなファイルに書く）

`tools/films/meta/<slug>.json` に、次の形で書く（あとで台帳に取りこむ）：

```json
{"sub":"題の副題（20 字まで。作品の中身に合うもの）",
 "desc":"作品の説明（80〜120 字。何を、どう描くか。『…を描くアニメーション解説。』で終える）",
 "say":[["S1-MME","エスワンエムエムイー"],["TEID","ティーイーアイディー"]]}
```

`say` は、読み上げの読みかえ。字幕に出てくる英字の略語・記号・読みまちがえそうな語を、全部入れる（長い語を先に。例：`["IMEISV","アイエムイーアイエスブイ"]` を `["IMEI","アイエムイーアイ"]` より前に）。`VoLTE, eSIM, eUICC, MQTT, SMS, LTE, IMS, MNO, CMP, APN, DNS, IP, 4G, 5G, 3G, Ki` は入れなくてよい（最初から入っている）。

## してはいけないこと

- `films.json`、`build.py`、`site.py`、`engine.js`、`helpers.js`、`render.js`、`audio.js`、`player.js`、`kit/` の中、`showcase/`、ほかの人の台本を変更しない。kit に足りないものや不具合を見つけたら、自分の台本の中で補い、完了報告に書く。
- git の操作をしない。

## 完了報告

作品ごとに：①長さ（秒）と場面数、lint の結果（ERROR / WARN の数と、残した理由）、②使った本文の数字・固有の値（列挙）、③**本文にないのに足した事実・数字（あれば正直に。なければ「なし」）**、④本文にあったが、決まり（会社名、特定案件の運用）のために描かなかったもの、⑤kit の不具合や、足りなかった部品。

## 作品の一覧

| slug | 題 | 章を読むコマンド | 路線の色 | 重なりに注意 |
|---|---|---|---|---|
| gen-history | 世代の移りかわり — 1Gから5Gまで、声とデータの運び方 | `python3 tools/films/chtext.py sdv-dojo 1` | `'#D9B84A'`（路線1 はじめの一歩） | core-4g-to-5g, sunset-3g |
| net-skeleton | ネットワークの骨格 — 端末・無線・コアの三層 | `python3 tools/films/chtext.py sdv-dojo 2` | `'#D9B84A'`（路線1 はじめの一歩） | node-roles, packet-journey |
| what-is-core | コアネットワークとは何か — 無線の奥で、回線を成り立たせるもの | `python3 tools/films/chtext.py core-network ch01` | `'#D9B84A'`（路線1 はじめの一歩） | core-network-day |
| sim-anatomy | SIMの解剖学 — 三つの番号と、本体である鍵 | `python3 tools/films/chtext.py sdv-dojo 3` | `'#5CC3C7'`（路線2 SIMと番号） | identifiers, auth-keys |
| numbering-ledger | 採番と台帳 — IMSI・MSISDN・ICCID・EID | `python3 tools/films/chtext.py sdv-dojo 22` | `'#5CC3C7'`（路線2 SIMと番号） | number-pool, identifiers |
| number-journey | 番号情報の旅 — 対応表が、在庫からサーバーへ届くまで | `python3 tools/films/chtext.py sdv-dojo 11` | `'#5CC3C7'`（路線2 SIMと番号） | provisioning |
| imei-anatomy | IMEIの解剖学 — 15けたの中身と、検査のけた | `python3 tools/films/chtext.py sdv-dojo 53` | `'#5CC3C7'`（路線2 SIMと番号） | tac-ledger, imei-network（同じ部の 3 本。話を分ける） |
| tac-ledger | TACと機器台帳 — 型式を読む、交換で変わるもの | `python3 tools/films/chtext.py sdv-dojo 54` | `'#5CC3C7'`（路線2 SIMと番号） | imei-anatomy, imei-network |
| imei-network | IMEIとネットワーク — 照会・EIR・保護 | `python3 tools/films/chtext.py sdv-dojo 55` | `'#5CC3C7'`（路線2 SIMと番号） | imei-anatomy, tac-ledger |
| interfaces-4g | インタフェースとプロトコル — 4Gコアのつなぎ目に、何が流れるか | `python3 tools/films/chtext.py core-network ch05` | `'#7FA8F5'`（路線3 4Gコア） | node-roles |
| cup-split | 制御とデータに分ける — 無線・コア・認証を、2つの面で見る | `python3 tools/films/chtext.py sdv-dojo 27` | `'#7FA8F5'`（路線3 4Gコア） | node-roles, bearer-qos |
| nf-roles | NFと役割 — 5Gコアの登場人物 | `python3 tools/films/chtext.py core-network ch15` | `'#8FD3A6'`（路線4 5Gコア） | sbi-core |
| ref-points | 参照点とプロトコル — 5Gコアのつなぎ目 | `python3 tools/films/chtext.py core-network ch16` | `'#8FD3A6'`（路線4 5Gコア） | sbi-core, nf-roles |
| ids-5g | 5Gの識別子 — 5Gで、だれをどう呼ぶか | `python3 tools/films/chtext.py core-network ch17` | `'#8FD3A6'`（路線4 5Gコア） | identifiers |
| pdu-session | PDUセッション確立 — データの通り道ができるまで | `python3 tools/films/chtext.py core-network ch19` | `'#8FD3A6'`（路線4 5Gコア） | fiveg-register |
| qos-5g | 5GのQoSモデル — 流れごとに、扱いを決める | `python3 tools/films/chtext.py core-network ch20` | `'#8FD3A6'`（路線4 5Gコア） | bearer-qos |
| states-mobility | 状態とモビリティ — 登録・接続の状態と、動く端末 | `python3 tools/films/chtext.py core-network ch21` | `'#8FD3A6'`（路線4 5Gコア） | idle-paging, handover |
| auth-5g | 5Gの認証とセキュリティ — たしかめ合い、鍵を分ける | `python3 tools/films/chtext.py core-network ch22` | `'#8FD3A6'`（路線4 5Gコア） | auth-keys |
| fiveg-change | 5G化で変わるもの — 変わるもの、引き継ぐもの | `python3 tools/films/chtext.py sdv-dojo 40` | `'#8FD3A6'`（路線4 5Gコア） | core-4g-to-5g, interworking |
| voice-shift | 音声の移行 — 回線交換からVoLTE、VoNRへ | `python3 tools/films/chtext.py sdv-dojo 5` | `'#F0756A'`（路線5 音声・SMS・緊急通報） | volte-call, vonr-fallback |
| sms-routes | SMSの経路大全 — 受付から、クルマのアプリまで | `python3 tools/films/chtext.py sdv-dojo 32` | `'#F0756A'`（路線5 音声・SMS・緊急通報） | sms-journey, sms-trouble |
| ecall-service | eCallというサービス — 緊急通報を、独立して成り立たせる | `python3 tools/films/chtext.py sdv-dojo 38` | `'#F0756A'`（路線5 音声・SMS・緊急通報） | ecall-report |
| ip-basics | IP・DNS・TCP・TLS — インターネットの基礎を、現場の言葉で | `python3 tools/films/chtext.py sdv-dojo 28` | `'#6FC8F0'`（路線6 データ通信とIP） | — |
| apn-dnn | APNとDNN — 端末・加入者・出口の設定をそろえる | `python3 tools/films/chtext.py sdv-dojo 29` | `'#6FC8F0'`（路線6 データ通信とIP） | apn-exit |
| ip-pool-dns | IPの住所と関所 — IPプール・IPv6・DNSフィルタ | `python3 tools/films/chtext.py sdv-dojo 13` | `'#6FC8F0'`（路線6 データ通信とIP） | pool-nat-v6（講義室 30 章） |
| pool-nat-v6 | IPの割りあて設計 — IP Pool・NAT・IPv6 | `python3 tools/films/chtext.py sdv-dojo 30` | `'#6FC8F0'`（路線6 データ通信とIP） | ip-pool-dns（講義室 13 章） |
| car-to-server | クルマからサーバーまで — 1台の通信が、相手に届くまで | `python3 tools/films/chtext.py sdv-dojo 31` | `'#6FC8F0'`（路線6 データ通信とIP） | packet-journey, apn-exit |
| filtering | フィルタリングの設計 — 接続元と接続先を、しぼる | `python3 tools/films/chtext.py sdv-dojo 35` | `'#6FC8F0'`（路線6 データ通信とIP） | — |
| packet-to-invoice | パケットから請求書まで — 使った量が、請求になるまで | `python3 tools/films/chtext.py sdv-dojo 49` | `'#6FC8F0'`（路線6 データ通信とIP） | charging-core, rating-billing, charging-policy |
| who-does-what | 責任分担の地図 — 企業と装置を、一枚でつかむ | `python3 tools/films/chtext.py sdv-dojo 21` | `'#B79CF2'`（路線7 eSIMと開通） | pro-map |
| profile-anatomy | プロファイルの解剖学 — SIMの中身は、こう作られる | `python3 tools/films/chtext.py sdv-dojo 9` | `'#B79CF2'`（路線7 eSIMと開通） | who-burns, rsp-three-ways |
| who-burns | プロファイルを焼くのは誰か — SIMの中身が書きこまれるまで | `python3 tools/films/chtext.py sdv-dojo 23` | `'#B79CF2'`（路線7 eSIMと開通） | profile-anatomy |
| io-file | 受け渡しの実務 — Input FileとOutput File | `python3 tools/films/chtext.py sdv-dojo 10` | `'#B79CF2'`（路線7 eSIMと開通） | file-roundtrip（講義室 24 章） |
| file-roundtrip | 企業間のデータ往復 — 受け渡しを、設計する | `python3 tools/films/chtext.py sdv-dojo 24` | `'#B79CF2'`（路線7 eSIMと開通） | io-file（講義室 10 章） |
| rsp-routes | eSIMの3つの経路 — SGP.02・SGP.22・SGP.32 | `python3 tools/films/chtext.py sdv-dojo 25` | `'#B79CF2'`（路線7 eSIMと開通） | rsp-three-ways |
| five-states | 5つの状態をそろえる — そこで初めて「開通」と呼ぶ | `python3 tools/films/chtext.py sdv-dojo 26` | `'#B79CF2'`（路線7 eSIMと開通） | line-lifecycle, provisioning |
| cmp-layers | 回線管理プラットフォーム — コアネットワークとの受け持ちの境目 | `python3 tools/films/chtext.py sdv-dojo 12` | `'#B79CF2'`（路線7 eSIMと開通） | cmp-limits, esim-ops |
| cmp-limits | 回線管理PFの限界 — できること、できないこと | `python3 tools/films/chtext.py sdv-dojo 48` | `'#B79CF2'`（路線7 eSIMと開通） | cmp-layers, esim-ops |
| roam-s8hr-lbo | ローミングの2つの道 — S8HRとLBO | `python3 tools/films/chtext.py sdv-dojo 7` | `'#F2A65A'`（路線8 つなぎ続ける） | roaming-border, interconnect |
| sunset-plan | 3G停波を乗りこえる — 国・網・サービスごとに | `python3 tools/films/chtext.py sdv-dojo 39` | `'#F2A65A'`（路線8 つなぎ続ける） | sunset-3g, tcu-switchover |
| iot-practice | IoT通信の実務 — 機器と網の間に立つ | `python3 tools/films/chtext.py sdv-dojo 8` | `'#C5DD6A'`（路線9 クルマとIoT） | iot-design, line-lifecycle |
| at-commands | ATコマンド実践 — 機器と会話して、切り分ける | `python3 tools/films/chtext.py sdv-dojo 15` | `'#C5DD6A'`（路線9 クルマとIoT） | — |
| oem-ready | メーカーの準備 — つながるクルマに要るもの | `python3 tools/films/chtext.py sdv-dojo 36` | `'#C5DD6A'`（路線9 クルマとIoT） | tcu-ready |
| tcu-ready | TCUの量産準備 — 設定・統合・量産 | `python3 tools/films/chtext.py sdv-dojo 37` | `'#C5DD6A'`（路線9 クルマとIoT） | oem-ready |
| kickoff | はじめに取り決めること — プロジェクト初期の約束 | `python3 tools/films/chtext.py sdv-dojo 41` | `'#C5DD6A'`（路線9 クルマとIoT） | acceptance |
| acceptance | 量産・変更・復旧の点検 — チェックリストで確かめる | `python3 tools/films/chtext.py sdv-dojo 50` | `'#C5DD6A'`（路線9 クルマとIoT） | kickoff |
| observe | 位置と通信の観測 — どこで、何が見えるか | `python3 tools/films/chtext.py sdv-dojo 17` | `'#9FB3D9'`（路線10 調べる力） | attach-steps |
| fault-view | 障害の見方 — どこから見て、どう切り分けるか | `python3 tools/films/chtext.py core-network ch32` | `'#9FB3D9'`（路線10 調べる力） | incident-loop |
| log-triage | ログ・トリアージ — 怪しい一行を見つける | `python3 tools/films/chtext.py sdv-dojo 19` | `'#9FB3D9'`（路線10 調べる力） | data-trouble, sms-trouble |
| sms-trouble | SMS障害を追う — 受付から、クルマのアプリまで | `python3 tools/films/chtext.py sdv-dojo 33` | `'#9FB3D9'`（路線10 調べる力） | sms-routes, sms-journey |
| data-trouble | データ通信障害の手順 — 順番に、切り分ける | `python3 tools/films/chtext.py sdv-dojo 34` | `'#9FB3D9'`（路線10 調べる力） | log-triage, fault-view |
| capstone | 証拠から次の一手 — 実務演習 | `python3 tools/films/chtext.py sdv-dojo 52` | `'#9FB3D9'`（路線10 調べる力） | log-triage, data-trouble |
| spec-reading | 3GPP読解入門 — 仕様書という言語 | `python3 tools/films/chtext.py sdv-dojo 16` | `'#9FB3D9'`（路線10 調べる力） | spec-walk, standards-map |
| spec-walk | 規格の歩き方 — 知りたいことから、文書へ | `python3 tools/films/chtext.py core-network ch33` | `'#9FB3D9'`（路線10 調べる力） | spec-reading |
| standards-map | 規格と企業の地図 — 規格と企業の関係を読む | `python3 tools/films/chtext.py sdv-dojo 51` | `'#9FB3D9'`（路線10 調べる力） | spec-reading |
| tcu-security | TCUセキュリティの基礎 — クルマの通信機を守る | `python3 tools/films/chtext.py sdv-dojo 42` | `'#F28FB3'`（路線11 守る） | tcu-lifecycle |
| tcu-lifecycle | 一生を通して守る — 作る・起動する・更新する・手放す | `python3 tools/films/chtext.py sdv-dojo 43` | `'#F28FB3'`（路線11 守る） | tcu-security |
| backend-security | サーバーの守りの設計 — OEMサービスサーバー | `python3 tools/films/chtext.py sdv-dojo 44` | `'#F28FB3'`（路線11 守る） | backend-ops |
| backend-ops | 鍵・監視・障害対応 — サーバーの守りを回す | `python3 tools/films/chtext.py sdv-dojo 45` | `'#F28FB3'`（路線11 守る） | backend-security |
| mno-security | MNOのセキュリティ — 通信事業者の担当者が守ること | `python3 tools/films/chtext.py sdv-dojo 46` | `'#F28FB3'`（路線11 守る） | interconnect |
| security-study | 資格学習とSOC — 基礎から、監視の実務へ | `python3 tools/films/chtext.py sdv-dojo 47` | `'#F28FB3'`（路線11 守る） | mno-security, backend-ops |
