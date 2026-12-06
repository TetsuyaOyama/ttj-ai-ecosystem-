"""84: v49 各章の分かりやすさ（SPEC-v49 提案 3・4・8・14〜20・29・30、食い違い 25 の確認）。
 ・各章の閉じた見出しの下に「答え：」1 行（評価の 22 個の文。「既存」の 8 章は章の中に同じ文があることを組み立て時に確かめる）。
 ・第 5・6・11・12 章の冒頭に「この章の技術の段階」。第 6 章の 2 つの英字ラベルの横に小さく注記。
 ・12 章に繰り返し出た定型文は、小さな印「2026.07 固定版をもとに改稿」だけにする（説明は 83 の「読み方」に 1 回）。
 ・第 19・20 章の「要点」（数字は本文に同じ数字があるものだけ。無い句は削った）。第 22 章は「結論を先に書く」の文を導入文の前へ。
 ・第 20・21 章：「提供された内容メモ」→「動画の内容メモ」。第 21 章の冒頭の断定を「動画は…と描く」に。
 ・第 22 章：10 の対策の注記、出典の行の書式、NIST 一次資料・arXiv の追加、「実際に公開された成果」の言い換え、「第18章の台帳に」→「本章のこの節に」。
 ・PROJECTION S2：命題は書き換えず、下に 1 行（測り方は未確定）。
 ・第 6 章の 3 文のうち評価が言い換えを示した 2 文。各章の画像の説明に「構想画：」（第 3・16 章は食い違いを直す）。
 ・第 15 章：付録コラムの見出し、詩の上の注記（本文は 1 字も変えない）。広告の表記。
 PROJECTION A〜F・P1〜P6・詩・付録コラムの本文には触れない。"""
import json, os, sys, html
from helpers import rep, insert_before, insert_after
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from v49_answers import ANSWERS

STAGE = {
    'robotics': '人型ロボットの全身の制御モデル（課題ごとの成績が公開）【実機あり】／有償の現場での 1 年以上の継続運用【研究段階】（PROJECTION C の判定対象）',
    'industry': 'ロボットの基盤モデル【実機あり】／自己複製する生産の循環【構想】',
    'space': '軌道上での製造【研究段階】／現地資源の利用（ISRU）【研究段階】／自己複製する工場【構想】／ダイソン・スウォーム【構想】',
    'space-now': 'AI が計画した火星での走行【実機あり】／軌道上の GW 級 AI 計算設備【構想】',
}
POINTS = {
    'accel': '<b>要点</b>　（1）測られているのは主にソフトウェア系の採点しやすい課題で、16時間を超える値はMETR自身が信頼できないとしている。'
             '（2）倍加時間は期間の切り方で88.6日〜196.5日と2倍以上違う。'
             '（3）「加速している」と「まだ2倍ではない」という評価が、同じ時期に併存している。',
    'singularity-2100': '<b>要点</b>　（1）動画の年表は「最速の場合」の想定で、律速要因が外れる時期は動画の設定である（原典の多くは時期を特定していない）。2026年の出来事として挙げた27件のうち、16件を確認し、8件は一部を確認した。'
                        '（2）本レポートの見立てでは、筋書き全体の速さは段階②（計算資源が増えなくても、ソフトウェアの改良が加速し続けること）で決まる。原典の補正後の推計は約0.5〜2で、1をまたぐ。'
                        '（3）段階③以降は、第7章の「遅い時計」の側にあり、電力・設備・制度の条件で決まる。①〜④と経済・国際合意の段は、PROJECTION A〜F と P1〜P6 の期限で答え合わせできる（表10）。',
}

CSS = r'''<style id="ttj-v49-chapters">
#content-area .ttj-flow-section .ttj-chapter-answer{margin:0;padding:0 72px 22px clamp(20px,3.4vw,40px);font-size:14.5px;line-height:1.85;color:var(--df-text-2,#9ec2b0)}
#content-area .ttj-flow-section .ttj-chapter-answer b{color:var(--df-sun,#7cffbe);font-weight:600;margin-right:.4em}
#content-area .ttj-flow-section .ttj-chapter-deck:has(+ .ttj-chapter-answer){padding-bottom:4px}
@media (max-width:700px){#content-area .ttj-flow-section .ttj-chapter-answer{padding-right:20px}}
.ttj-flow-context .ttj-stage-line{margin:8px 0 0;font-size:14px;line-height:1.9;color:var(--df-text-2,#9ec2b0)}
.ttj-flow-context .ttj-stage-line b{color:var(--df-text,#e6fff2)}
.ttj26-archive-note{padding-top:2px;padding-bottom:2px}
.ttj26-archive-note b{font-size:12.5px;font-weight:500;color:var(--df-text-dim)}
.ttj-keypoints{margin:0 0 14px;padding:10px 14px;border-left:3px solid var(--df-sun,#7cffbe);background:rgba(6,19,13,.55);font-size:14.5px;line-height:1.95;color:var(--df-text,#e6fff2)}
.ttj-keypoints b{color:var(--df-sun,#7cffbe)}
.ttj-tier-note{margin-left:.5em;font-size:11.5px;font-weight:400;color:var(--df-text-dim);letter-spacing:.02em}
.ttj26-conclusion{margin:0 0 10px;font-size:1.02em}
.ttj-s2-note{margin-top:6px}
.prophecy-note{margin:18px 0 6px;font-size:12.5px;line-height:1.7;color:var(--df-text-dim);text-align:center}
</style>
'''


def apply(s):
    # ================= 提案 3：各章の「答え」 =================
    for no, key, text, existing in ANSWERS:
        if existing:
            assert s.count(text) >= 1, f'第{no}章の「答え」の元の文が本文にない: {text[:30]}'
    ans = {key: text for _no, key, text, _e in ANSWERS}
    js = ('window.TTJ_V49=window.TTJ_V49||{};\n'
          'TTJ_V49.answers=' + json.dumps(ans, ensure_ascii=False) + ';\n'
          'TTJ_V49.stage=' + json.dumps({k: '<p class="ttj-stage-line"><b>この章の技術の段階：</b>' + html.escape(v, quote=False) + '</p>' for k, v in STAGE.items()}, ensure_ascii=False) + ';\n'
          'TTJ_V49.points=' + json.dumps(POINTS, ensure_ascii=False) + ';\n')
    s = insert_before(s, 'function ttjChapterHTML(d,index){', js, label='84-js')
    s = rep(s, "'+ttjEscape(f.question)+'</p><div class=\"content-body\"><div>'+context+",
            "'+ttjEscape(f.question)+'</p>'+((window.TTJ_V49&&TTJ_V49.answers&&TTJ_V49.answers[f.key])?'<p class=\"ttj-chapter-answer\"><b>答え：</b>'+ttjEscape(TTJ_V49.answers[f.key])+'</p>':'')+'<div class=\"content-body\"><div>'+context+", label='84-answer')
    s = rep(s, "+((window.TTJ_V49&&TTJ_V49.cg&&TTJ_V49.cg[f.key])||'')+", "+((window.TTJ_V49&&TTJ_V49.cg&&TTJ_V49.cg[f.key])||'')+((window.TTJ_V49&&TTJ_V49.stage&&TTJ_V49.stage[f.key])||'')+", label='84-stage')
    # 第 6 章：2 つの英字ラベルの横
    note1 = '<small class="ttj-tier-note">（第1章の地図の層2：傾向線の外挿）</small>'
    note2 = '<small class="ttj-tier-note">（第1章の地図の層3：本レポートの仮説）</small>'
    s = rep(s, '<span class="tier t-ext">HIGH-CONFIDENCE EXTRAPOLATION</span>', '<span class="tier t-ext">HIGH-CONFIDENCE EXTRAPOLATION</span>' + note1, label='84-tier1')
    s = rep(s, '<span class="tier t-base">TTJ BASE SCENARIO — 基本シナリオ</span>', '<span class="tier t-base">TTJ BASE SCENARIO — 基本シナリオ</span>' + note2, label='84-tier2')

    # ================= 提案 8：定型文を印だけに =================
    s = rep(s, '<p>予測の命題・確率・期限・判定基準と出典は、固定時（2026.07）の文言のままである。説明の文章は2026年11月に改稿した。最新の解説と予測（PROJECTION）は第2・3・5・7・9・12章（2026.09.06）にある。</p>', '', label='84-archive')

    # ================= 提案 14：第 19・20 章の要点（実行時に「この章は長文である」の直後へ）、第 22 章の結論 =================
    s = rep(s, "    inner.insertBefore(p, inner.firstChild);\n   }\n  });\n }\n new MutationObserver(apply)",
            "    inner.insertBefore(p, inner.firstChild);\n    const kp = window.TTJ_V49 && TTJ_V49.points && TTJ_V49.points[sec.getAttribute('data-ttj-key')];\n    if (kp){ const q = document.createElement('p'); q.className = 'ttj-keypoints'; q.innerHTML = kp; p.after(q); }\n   }\n  });\n }\n new MutationObserver(apply)", label='84-points')
    concl = '結論を先に書く。2026年11月30日の時点で、RSA-2048が破られたことを示す証拠は、公開されていない。'
    s = rep(s, '本章はこの出来事を速報として記録し、噂と、確認された事実とを分けて整理する。' + concl + '</p></div></header>',
            '本章はこの出来事を速報として記録し、噂と、確認された事実とを分けて整理する。</p></div></header>', label='84-concl-cut')
    s = rep(s, '<header class="ttj26-essay-head"><div class="ttj26-chapter-code">22</div><div><p class="ttj26-label">CHAPTER 22 / CRYPTOGRAPHY — RUMOR &amp; VERIFICATION / 2026.11.30</p><p class="ttj26-lead">',
            '<header class="ttj26-essay-head"><div class="ttj26-chapter-code">22</div><div><p class="ttj26-label">CHAPTER 22 / CRYPTOGRAPHY — RUMOR &amp; VERIFICATION / 2026.11.30</p><p class="ttj26-lead ttj26-conclusion"><b>' + concl[:7] + '</b>' + concl[7:] + '</p><p class="ttj26-lead">', label='84-concl-put')

    # ================= 提案 15・16 =================
    s = rep(s, '提供された内容メモ', '動画の内容メモ', count=3, label='84-memo')
    s = rep(s, '<p>シンギュラリティ後の変化は一夜にして爆発するのではなく、', '<p>動画は、シンギュラリティ後の変化は一夜にして爆発するのではなく、', label='84-ch21-a')
    s = rep(s, '段階的に加速する。対象動画（', '段階的に加速すると描く。本章は、この動画（', label='84-ch21-b')

    # ================= 提案 17：第 22 章 =================
    s = rep(s, '要点は次の通りである。</p>\n<ul>\n<li>RSAのSSH鍵を、Ed25519に置き換える。</li>',
            '要点は次の通りである。</p>\n<p class="ttj26-small">以下は投稿の要約であり、本レポートの推奨ではない。「Ed25519に置き換える」「ECDSAを優先する」「純粋なECCへ移す」の3項目は楕円曲線暗号への移行で、楕円曲線暗号も量子コンピュータに対してはRSAと同じく弱い。第4節のNISTの移行計画とは向きが異なる。</p>\n<ul>\n<li>RSAのSSH鍵を、Ed25519に置き換える。</li>', label='84-ch22-note')
    s = rep(s, '<span>公開 Groupp ／ 確認 2026.11.30</span>', '<span>発行 Groupp ／ 公開日 未確認 ／ 確認 2026.11.30</span>', label='84-ch22-groupp')
    s = rep(s, '<span>公開 PostQuantum ／ 確認 2026.11.30</span></div></aside>',
            '<span>発行 PostQuantum ／ 公開 2026.10.28 ／ 確認 2026.11.30</span></div>'
            '<div class="ttj26-source"><a href="https://csrc.nist.gov/pubs/ir/8547/final" target="_blank" rel="noopener noreferrer">NIST「Transition to Post-Quantum Cryptography Standards」（NIST IR 8547、最終版） ↗</a><span>発行 NIST ／ 公開 2026.10.27 ／ 確認 2026.12.06</span></div></aside>', label='84-ch22-nist')
    s = rep(s, 'AIによるVP≠VNPの証明、行列乗算の指数ω＝9/4を示す論文、NISTの暗号方式コンテストに参加していた署名方式HAWKの鍵回復の高速化——いずれも2026年後半に実際に公開された成果である。',
            'AIによるVP≠VNPの証明（公開されたと報じられている。未査読）、行列乗算の指数ω＝9/4を示す論文（2026年10月30日にarXivへ投稿された論文は、上界 ω≤9/4 を示すもの。未査読）、NISTの暗号方式コンテストに参加していた署名方式HAWKの鍵回復の高速化——いずれも2026年後半に論文や発表として公開された（査読や独立の検証の状況は、それぞれ異なる）。', label='84-ch22-results')
    s = rep(s, '<p class="ttj26-small">なお、暗号の専門家21人による',
            '<div class="ttj26-source"><a href="https://arxiv.org/abs/2610.28627" target="_blank" rel="noopener noreferrer">Rafael Pass「Matrix Multiplication from Polynomial Packings」（arXiv:2610.28627） ↗</a><span>発行 arXiv ／ 公開 2026.10.30 ／ 確認 2026.12.06</span></div>\n<p class="ttj26-small">なお、暗号の専門家21人による', label='84-ch22-arxiv')
    s = rep(s, '本章は第18章の台帳に、この一件を次の形で残す。', '本章のこの節に、この一件を次の形で残す。', label='84-ch22-ledger')

    # ================= 提案 18：PROJECTION S2（命題は書き換えない） =================
    s = rep(s, 'AI創薬・個別化診断による主要疾患の早期治癒率が有意に改善する。</p>\n<div class="ttj26-signals">',
            'AI創薬・個別化診断による主要疾患の早期治癒率が有意に改善する。</p>\n<p class="ttj26-small ttj-s2-note">3 つの条件それぞれの測り方（どの統計で判定するか）は未確定。次の改訂で定める。</p>\n<div class="ttj26-signals">', label='84-s2')

    # ================= 提案 19：第 6 章の根拠の弱い断定（評価が言い換えを示した 2 文） =================
    s = rep(s, '欠けていたのは「頭脳」である。', '本レポートの見立てでは、当時欠けていた要素の一つは「頭脳」（汎用の制御）である。', label='84-19a')
    s = rep(s, '熟練工の「勘」も、<b>学習できるデータ</b>になったのである。', '熟練工の「勘」も、<b>学習できるデータ</b>にできる可能性が示された。', label='84-19b')

    # ================= 提案 20：画像の説明 =================
    s = rep(s, '<figcaption class=\\"ttj-ch-cap\\">', '<figcaption class=\\"ttj-ch-cap\\">構想画：', count=22, label='84-cap')
    s = rep(s, 'ロボットと人が行き交う2050年代の街角。', 'ロボットと人が行き交う、2040年ごろの街角。', label='84-cap16')
    s = rep(s, '「作る」の意味が変わる未来。</figcaption>', '「作る」の意味が変わる未来。（遠い将来の構想。本章が扱う現在の研究とは別）</figcaption>', label='84-cap3')

    # ================= 提案 29：付録コラムと詩（本文は変えない） =================
    s = rep(s, '<summary>2025.12 付録コラム——超知能と医療についての私的な覚え書き（クリックで展開）</summary>',
            '<summary>私的な読み物（研究・予測ではありません）：2025.12 付録コラム——超知能と医療についての私的な覚え書き（クリックで展開）</summary>', label='84-column')
    s = rep(s, '<div class="prophecy"><div class="prophecy-inner">', '<p class="prophecy-note">創業者の詩。本レポートの予測（PROJECTION・予測台帳）とは別のものです。</p>\n    <div class="prophecy"><div class="prophecy-inner">', label='84-prophecy')

    # ================= 提案 30：広告の表記 =================
    s = rep(s, "let out = '<span class=\"ad-tag\">AD</span>';\n  if (row1.length)", "let out = '<span class=\"ad-tag\">広告（アフィリエイトリンクを含みます）</span>';\n  if (row1.length)", label='84-ad')
    s = insert_before(s, '</body>', CSS, label='84-css')
    return s
