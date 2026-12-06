# 第22章 出典の下調べ（調査日 2026-12-06）

注意：WebFetch の一部は「保存コピー」（取得日が調査日より前）を返している。二次報道は記事の日付を併記した。URL は検索結果か取得したページで実際に出てきたものだけ。

---

## 1. NIST IR 8547 最終版

- 本文の主張：NIST が 2026-10-27 に最終版を公表。RSA・ECDSA・DH などは強度を問わず 2030 年以降に非推奨、2035 年以降に禁止。2024 年 11 月の草案は 112 ビット級だけが 2030 年の対象で、最終版で全強度に広げた。EO 14412 により連邦の高価値資産は期限付き。
- 状態：**確認できた**（草案との差分の記述だけ、NIST 原文ではなく二次資料で確認）
- 一次資料：
  - NIST CSRC、Transition to Post-Quantum Cryptography Standards（NIST IR 8547、Final）、公開日 2026-10-27（ページには October 2026 とも表示）。https://csrc.nist.gov/pubs/ir/8547/final
  - 同 PDF：https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf （表紙は 2026 年 10 月。NIST の編集審査委員会の承認は 2026-10-21）
  - NIST CSRC のニュース（作成 10/26、更新 10/27）：https://csrc.nist.gov/news/2026/transition-to-pqc-standards-nist-ir-8547
  - DOI：https://doi.org/10.6028/NIST.IR.8547
- 最終版の中身（PDF の表の読み取り）：RSA 署名と ECDSA と有限体 DH/MQV と ECDH は 112 ビット以上で「2030 年以降に非推奨、2035 年以降に禁止」。EdDSA は 128 ビット以上で同じ。文章でも、量子に脆弱な署名はすべて 2030 年以降に非推奨と書かれている。RSA の鍵確立（SP 800-56B）は表にあるが、抽出結果から年が読み取れず未確認。
- 抄録に EO 14412 と OMB M-26-15 への言及あり（EO 14412 の存在は確認できた。「鍵交換は 2030 年末、署名は 2031 年末」という期限の数字は NIST の抄録からは確認できず、未確認）。
- 査読・検証：NIST の公式文書（査読の対象外）。
- 食い違い・注意：
  - 草案との差分（112 ビット級のみ→全強度）は、二次資料 PostQuantum.com の記事（後述）が書いている。2024-11-12 の草案の存在は NIST のページでも確認できた。草案本文との照合はしていない。
  - NIST のニュースページ自体には、RSA や ECDSA、2030、2035 という語はなかった。年と algorithm は PDF 側の記述。

## 2. 「2026年後半に実際に公開された成果」3 つ

### (a) AI による VP≠VNP の証明
- 本文の主張：AI が VP≠VNP を証明した成果が公開された。
- 状態：**一部だけ確認**（公開は報道で確認。原文の所在は GitHub のコミットだけ、中身は未確認）
- 一次資料（報道経由）：Anthropic の論文「VP != VNP over every field」（社内の Claude 研究モデルの成果とされる）。GitHub の anthropics/formal-math リポジトリのコミット（"vp-vnp: VP != VNP, paper and Lean proof"）。報道によれば公開日は 2026-11-23。OpenAI も同日に 30 ページの論文「VP and VNP are different」を公開リポジトリに追加（リンクは報道に出ていない）。両方に Lean 形式化あり。
  - 二次資料：Let's Data Science、Anthropic and OpenAI Publish Rival AI Proofs That VP != VNP、2026-11-25。https://letsdatascience.com/news/anthropic-and-openai-publish-rival-ai-proofs-that-vp-vnp-c371500a
  - コミットの URL（二次資料が載せた）：github.com/anthropics/formal-math/commit/918c8e2778aee18b0283dc5a33ed39ab3cd63a96 ※こちらは自分では開けていない（許可リスト外）。
  - arXiv の番号は報道に出ていない。見つからない。
- 査読・検証：報道では、どちらも査読を経ておらず、人間の数学者による検証も未了。Lean の機械検証はあるが、形式化した主張が意図と合うかは人の確認が要る。
- 食い違い：本文は「いずれも実際に公開された成果」とだけ書く。公開は事実だが、証明が正しいと確定したわけではない。本文に「未査読」の一言を足すのが安全。
- 補足：Shtetl-Optimized の投稿（scottaaronson.blog/?p=10379）が関連として報道に挙がるが、自分では開けていない。

### (b) 行列乗算の指数 ω＝9/4
- 本文の主張：ω＝9/4 を示す論文が公開された。
- 状態：**確認できた**（論文の所在は確認。正しさの検証は未了）
- 一次資料：
  - OpenAI の先行プレプリント：2026 年 10 月初め、複素数上で ω≤9/4（報道による。原文は未取得）。
  - Rafael Pass、「Matrix Multiplication from Polynomial Packings」、arXiv 2610.28627、2026-10-30。ω≤9/4 の構成的な証明で、上の OpenAI の非構成的な結果の別証明と位置づけている。https://arxiv.org/abs/2610.28627 （https://arxiv.org/pdf/2610.28627 も検索結果に出た）
  - OpenAI、「The matrix multiplication exponent is nine fourths」、2026-11-24。OpenAI の GitHub にあるとされる。arXiv の番号なし。URL は二次資料にあった（github.com/openai/math/blob/main/preprints/The-matrix-multiplication-exponent-is-nine-fourths-November-24-2026/paper.pdf）。自分では開けていない。二次資料：Let's Data Science、2026-11-25。https://letsdatascience.com/news/openai-preprint-claims-matrix-multiplication-exponent-is-exa-7997d3b1
  - 関連の arXiv 検索結果（中身は未確認）：2611.04175、2611.09716、2610.30054。
- 査読・検証：報道では査読なし。Pass の論文は、Lean 4 の形式化（約 3,600 行、Aristotle 生成）を自分では検証していないと明記。結果は OpenAI の先行プレプリントに依存。アルゴリズムは「銀河的」で実用の意味はない。
- 食い違い：11 月 24 日の OpenAI 論文は「ω がちょうど 9/4」という主張（下界を含む）と報じられており、「ω≤9/4 を示す」より強い。本文の「9/4 を示す論文」は上界だけを指すのか、等号まで含むのかを確認して書き分けたい。下界の議論が専門家に検証されたかは確認できず。

### (c) HAWK の鍵回復の高速化
- 本文の主張：NIST の追加署名コンテストの署名方式 HAWK で、鍵回復が速くなった。
- 状態：**確認できた**
- 一次資料：Steve Weis、"HAWK-n Key Recovery Reduces to SVP in Dimension n/2 + 1"、NIST の pqc-forum への投稿、2026-07-28。https://groups.google.com/a/list.nist.gov/g/pqc-forum/c/2r2u6SbHun4/m/ATcKPbF8BAAJ
  - 論文本体は Anthropic の PDF（スレッド内のリンク。anthropic.com/document/hawk_key_recovery.pdf）。自分では開けていない。
  - 内容：HAWK-512 の鍵回復コストが 2^150 から 2^108、HAWK-1024 が 2^288 から 2^182（AGPS'20 のゲート数モデル）。HAWK-256 の秘密鍵は 1 台のサーバーで数時間で復元できたという。Falcon や ML-DSA には影響しない。投稿は Claude が攻撃を見つけたと述べている。
  - IACR ePrint の番号は確認できず（検索で出た ePrint の複数の番号が該当するかは未確認なので書かない）。
- 査読・検証：スレッド内で Daniel Apon が独立に確認（7/28）。HAWK チームが 7/29 に、必要なブロックサイズが約半分になることを認め、NIST の追加署名プロセスから HAWK を取り下げた。NIST の Dustin Moody も 7/29 に、Round 3 のページで HAWK が withdrawn になったと確認。別途 Hengyi Luo、Mureau と Pellet-Mary が約 3n/4 次元に落とす類似の攻撃を投稿。
- 食い違い：本文は「高速化」とだけ書く。HAWK が取り下げられた点は本文にない。足す価値あり。公開日は 11 月ではなく 7 月（「2026年後半」には入る）。

## 3. 本文の出典の行「Groupp」「PostQuantum」

### 「Rumors that AI broke RSA spread fast, but no one has shown a break」（Groupp、確認 2026.11.30）
- 状態：**見つからない**
- この題の完全一致の検索で 2 回、発行元名「Groupp」で 2 回検索したが、該当する記事も発行元のサイトも出なかった。公開日は確定できない。URL は書かない。
- 内容が近い別の報道（本文の出典とは別。置き換えの候補）：
  - MIT Technology Review の解説、2026-11-30。https://www.technologyreview.com/2026/11/30/1150115/explain-ai-potential-threat-encryption/amp/ （中身は未読）
  - Science Times、2026-12-01。https://www.sciencetimes.com/articles/62984/20261201/ai-encryption-scare-fades-after-rsa-rumors-new-quantum-security-risks-emerge.htm （中身は未読）
  - Let's Data Science、Aaronson の報道、2026-11-28。https://letsdatascience.com/news/scott-aaronson-says-ai-labs-hold-unconfirmed-cryptography-bo-adddba8a
- 注意：「Groupp」は誤記か、別の名前の可能性がある。サイト作者に元の URL を確かめてもらうのが確実。

### 「NIST IR 8547 Final: What Changed From the Draft」（PostQuantum、確認 2026.11.30）
- 状態：**一部だけ確認**
- 発行元 PostQuantum.com（Marin Ivezic）に、IR 8547 最終版の記事は実在する。公開日 2026-10-28。https://postquantum.com/security-pqc/nist-ir-8547-final/
- 食い違い：取得した記事の題は「NIST Finalizes Its Post-Quantum Transition Plan, Deprecating RSA and ECC at All Approved Key Sizes After 2030」で、本文の引用題とは違う。URL の末尾は nist-ir-8547-final で一致。題が一致する別記事があるのか、本文の題が意訳なのかは確認できず。題か URL のどちらかを直す必要がある。
- 記事の内容：2026-10-27 の公表、全承認強度で 2030 年以降に非推奨・2035 年以降に禁止、2024-11-12 の草案は 112 ビット級だけ（RSA-2048、P-224 など）が 2030 年の対象で、P-256、RSA-3072、Ed25519 は 2035 年の禁止まで使える扱いだった。本文の記述と合う。

## 4. 他の出典の行で公開日が欠けているもの

- 本文の出典の行（「↗」付き）は 3 つだけ（Aaronson、Groupp、PostQuantum）。
- Aaronson「Shtetl-Optimized」：本文は「公開 2026.11.24–25」と日付を持つ。報道では、「ほぼ確信」の投稿は 11 月 25 日、多項式時間の噂への言及は 11 月 24 日（Let's Data Science の記事、2026-11-28）。一致するが、ブログ原文は自分では開けていない（記事に URL がなく、ブログ内の別の投稿の番号は検索で確認できず）。
- 出典の行がないが本文が事実として書いている項目（行を足すなら要調査）：
  - Nature の解説（11/26）：未調査。
  - Google の因数分解論文（11/25）：未調査。
  - RSA-896 の分解（2026 年 9 月）：未調査。検索で fourweekmba.com の「AI-Aided Records 1,152 Bits Short」という記事が出た（中身は未読）。
  - CIRG（cirg.org、暗号の専門家 21 人）：Ground News、Implicator.ai などが報道。https://implicator.ai/21-prominent-cryptographers-form-incident-review-group-amid （中身は未読）。cirg.org 自体は未確認。
  - Bruckhoff 氏の X 投稿（11/26、11/28）、Musk の反応、イングランド銀行：未調査。
  - EO 14412 の期限（2030 年末/2031 年末）：上記のとおり未確認。

## 調査の限界
- 検索 11 回、ページ取得 11 回。一部の取得は保存コピー。
- 取得した本文は、要約を介して読んだ内容で、原文の逐語確認ではない。
