from pathlib import Path
p = Path('/home/claude/site-work/v46/patches/84-chapters.py'); s = p.read_text(encoding='utf-8')
def r(a, b, c=1):
    global s
    assert s.count(a) == c, (s.count(a), a[:60]); s = s.replace(a, b)
r("'robotics': '人型ロボットの課題ごとの評価【実機あり】／有償の現場での 1 年以上の連続運用【研究段階】（PROJECTION C の判定対象）'", "'robotics': '人型ロボットの全身の制御モデル（課題ごとの成績が公開）【実機あり】／有償の現場での 1 年以上の継続運用【研究段階】（PROJECTION C の判定対象）'")
# POINTS
i = s.index("POINTS = {"); j = s.index("}\n", i) + 2
NEWP = '''POINTS = {
    'accel': '<b>要点</b>　（1）測られているのは主にソフトウェア系の採点しやすい課題で、16時間を超える値はMETR自身が信頼できないとしている。'
             '（2）倍加時間は期間の切り方で88.6日〜196.5日と2倍以上違う。'
             '（3）「加速している」と「まだ2倍ではない」という評価が、同じ時期に併存している。',
    'singularity-2100': '<b>要点</b>　（1）動画の年表は「最速の場合」の想定で、律速要因が外れる時期は動画の設定である（原典の多くは時期を特定していない）。2026年の出来事として挙げた27件のうち、16件を確認し、8件は一部を確認した。'
                        '（2）本レポートの見立てでは、筋書き全体の速さは段階②（計算資源が増えなくても、ソフトウェアの改良が加速し続けること）で決まる。原典の補正後の推計は約0.5〜2で、1をまたぐ。'
                        '（3）段階③以降は、第7章の「遅い時計」の側にあり、電力・設備・制度の条件で決まる。①〜④と経済・国際合意の段は、PROJECTION A〜F と P1〜P6 の期限で答え合わせできる（表10）。',
}
'''
s = s[:i] + NEWP + s[j:]
r("note = '<small class=\"ttj-tier-note\">（第1章の地図では、本レポートの仮説の層）</small>'\n", "note1 = '<small class=\"ttj-tier-note\">（第1章の地図の層2：傾向線の外挿）</small>'\n    note2 = '<small class=\"ttj-tier-note\">（第1章の地図の層3：本レポートの仮説）</small>'\n")
r("'<span class=\"tier t-ext\">HIGH-CONFIDENCE EXTRAPOLATION</span>' + note", "'<span class=\"tier t-ext\">HIGH-CONFIDENCE EXTRAPOLATION</span>' + note1")
r("'<span class=\"tier t-base\">TTJ BASE SCENARIO — 基本シナリオ</span>' + note", "'<span class=\"tier t-base\">TTJ BASE SCENARIO — 基本シナリオ</span>' + note2")
r("段階②", "段階②", 1)
r("2・10項目（ECDSA・ECCへの移行）は、量子計算機に対しては RSA と同じく弱く、第4節の NIST の移行計画とは向きが異なる。", "「Ed25519に置き換える」「ECDSAを優先する」「純粋なECCへ移す」の3項目は楕円曲線暗号への移行で、楕円曲線暗号も量子コンピュータに対してはRSAと同じく弱い。第4節のNISTの移行計画とは向きが異なる。")
r("行列乗算の指数ω＝9/4を示す論文（2026年10月30日にarXivへ投稿。未査読）", "行列乗算の指数ω＝9/4を示す論文（2026年10月30日にarXivへ投稿された論文は、上界 ω≤9/4 を示すもの。未査読）")
r("'段階的に加速すると描く。対象動画（'", "'段階的に加速すると描く。本章は、この動画（'")
p.write_text(s, encoding='utf-8'); print('ok')
