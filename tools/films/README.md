# アニメーション解説の道具（tools/films）

`showcase/` にある「アニメーション解説」（canvas のアニメーション＋字幕＋合成音＋端末の読み上げ）を作り、サイトにつなぎ、公開するための道具一式です。どの作業セッションからでも、同じ型で続きを作れます。

1 作品は 1 つの HTML です。CSS・JS は中に書き、外部ライブラリ・CDN・画像は使いません（読みこむのは `../analytics.js` だけ）。

## ファイル

| ファイル | 役割 |
|---|---|
| `films.json` | 作品の台帳。置き場所、題名、説明、読み上げの読みかえ、埋め込み先の章 |
| `<slug>.js` | 作品ごとの台本（場面・字幕・効果音）。1 作品 1 ファイル |
| `helpers.js` `engine.js` | 描画の部品（文字、箱、線、矢印、車、基地局、グラフなど）と、場面を登録する関数 |
| `render.js` `audio.js` `player.js` `style.css` | 再生、音、操作ボタン、全画面、埋め込み表示、見た目 |
| `gtlib.inc` | ガスタービンの断面図の部品。使う台本の先頭に貼る |
| `build.py` | 台本から HTML を組み立てる |
| `sheet.py` | 各場面を 1 枚ずつ描いて並べた確認用の画像を作る（Playwright と Pillow が要る） |
| `site.py` | トップページ・講義の入口・講義の章に、作品をつなぐ |
| `publish.sh` | ブランチからプルリクエスト、マージまで |

## 新しい作品を作る手順

リポジトリのルートで実行します。

```sh
# 1. films.json に作品を足し、tools/films/<slug>.js に台本を書く
# 2. 手元で組み立てて、全場面を目で見る
python3 tools/films/build.py <slug>            # tools/films/out/<slug>.html
python3 tools/films/sheet.py <slug>            # tools/films/out/<slug>_0.jpg, _1.jpg …（各場面の 8 割の時点）
python3 tools/films/sheet.py <slug> 17 64      # 秒を指定して描く

# 3. 公開用に組み立てて、サイトにつなぐ
git checkout -B anim-xxx
python3 tools/films/build.py <同じ家族の全slug> <同じ一覧> --repo    # showcase/<dir>/<slug>.html
python3 tools/films/site.py <新しいslug>

# 4. 公開する
tools/films/publish.sh anim-xxx "題名" "本文"
```

- `build.py` の第 2 引数は「公開済みとして、ページ下の関連リンクに出す作品」の一覧です。新しい作品を足したら、同じ家族（同じ講座。通信と金融は複数の講座で 1 家族）の作品を全部作り直すと、どのページからも新作へたどれます。
- `site.py` は何度実行しても結果が同じです。`--dir <講座>` でその講座の全作品を、`--all` で全作品をつなぎ直します。
- **講座を作り直しても、埋め込みは自動で戻ります。** `courses/_framework/build.py --publish` が、出力のあとに `site.py --dir <講座>` を呼びます。

## films.json の項目

```json
"handover": {
  "dir": "core-network",              // showcase の中の置き場所
  "short": "ハンドオーバー",            // ボタンとリンクの文言
  "title": "…", "kicker": "…", "h1": "…", "desc": "…",
  "back": ["./index.html", "コアネットワーク講義に戻る"],
  "say": [["X2", "エックスツー"]],     // 読み上げの読みかえ（字幕は変えない）
  "embed": "ch11-title",              // 同じ講座のこの見出しの直後に埋めこむ（任意）
  "embed_raw": ["sdv-dojo/index.html", "<見出しの HTML そのまま>\n", "../core-network/x.html"],  // 別の講座に埋めこむとき（任意）
  "mins": "2分"
}
```

新しい講座（`dir`）に初めて作品を置くときは、`site.py` の `SEC` に 1 行足します（トップページのどの欄の、どの枠に入れるか）。

## 台本の書き方

```js
const TAG=['HANDOVER',TEAL];                       // 右上の札
scene(14,'場面の題',TAG,(u,d,t)=>{                 // 秒数、題、札、描画（u=場面内の秒、d=長さ、t=通しの秒）
  bgPlant(t);                                      // 背景（bgPlant / bgRoad / bgSky / bgKitchen）
  card(100,150,520,160,GOLD,seg(u,1,1.6));         // seg(u,a,b)：a 秒から b 秒で 0→1
  txt('文字',640,300,22,INK,{w:900,a:seg(u,2,2.6)});
  pill('要点を 1 行で',640,620,GOLD,{a:seg(u,6,6.6),size:19});
},'road');                                         // 音の雰囲気（warm, road, tense, bright, cool, deep）
cap(.5,7,'字幕。読み上げもこの文を使う。');          // 場面内の開始秒、終了秒、文
ev(2,'tick');                                      // 効果音（tick, ok, no, big, thud, whoosh, alarm, up, dn, down, ping, blip, buzz, start, wake, drop, press, click, ding）
```

- 画面は 1280×720。色は `GOLD, GOLD2, TEAL, RED, INK, DIM, GREEN, BLUE` を使います。
- よく使う部品：`txt, rr, line, circ, pill, card, big, check, arrow, ring, banner, path, along, packet, axes, curve, box, person, bank, keyIcon, lockIcon, car, tower, waves, title, endcard`。
- 定型の並び：`G4`（2×2 の札）、`R3`（横長の札を縦に 3〜4 枚）、`S4`（4 工程を矢印でつなぐ）。
- 1 作品は 8〜10 場面、100〜115 秒が目安。最初は題、最後は `endcard`。

## 守ること

- **勤め先・顧客・実在の事業者名・製品名・個人名・特定の案件が分かる話を書かない。** 作者の表記は「TTJ」だけ。
- **数字は作らない。** 出すときは「説明用の例」「イメージ」と画面に書く。金融は数字をすべて架空にし、「投資の助言ではありません」と入れる。
- 文は短く、やさしい言葉で。専門用語は、役割で言いかえる（「出口の装置」「登録の係」など）。
- 公開前の検査で使う「入っていてはいけない語」の一覧は、**このリポジトリに書かない**（一覧そのものが手がかりになる）。`FILMS_FORBIDDEN_WORDS` で渡します。

## つまずいた点（同じことをしないために）

1. **文字列を `slice` で 2 行に割らない。** 単語の途中で折れます。2 行にするなら、配列で 2 つの文を渡します。
2. **全場面を必ず目で見る。** `sheet.py` の画像で、文字の重なり、札からのはみ出し、線が文字の上を通っていないかを確かめます。直したら、その場面をもう一度描いて見ます。
3. **線や粒を箱の上に引くと、箱の中の文字が消える。** 線を引いたあとで、箱と文字を描き直します。
4. **動く部品の通り道に、あとから出る文字を置かない。** 車、粒、翼など。
5. **iPhone は要素の全画面表示ができない。** `player.js` は、画面いっぱいに広げて横向きに回す代わりの方式を持っています。全画面の部分は書きかえない。
6. **講義ページへの埋め込みは、公開ページに差しこむ方式。** 講座を作り直すと消えるので、作り直しのあとは `site.py --dir <講座>` が要ります（共通基盤の `--publish` は自動で呼びます。基盤を使わない講座は手で実行します）。
7. **`publish.sh` はファイル名の変更（rename）があると止まることがある。** そのときは `git reset` で変更を「削除＋追加」に戻すか、手で commit / push / PR / merge を行います。
8. **確かめられないものを、確かめたと言わない。** この道具で確かめられるのは、描画と、再生・音の処理がエラーなく動くことまでです。実際の音、読み上げ、公開ページでの表示、実機での全画面は、人が見るまで未確認です。中身の数字や説明が規格や講義本文と合っているかも、別に確かめる必要があります。
