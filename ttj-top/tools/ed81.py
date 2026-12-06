from pathlib import Path
p = Path('/home/claude/site-work/v46/patches/81-cover.py')
s = p.read_text(encoding='utf-8')
def r(a, b, cnt=1):
    global s
    assert s.count(a) == cnt, (s.count(a), a[:50]); s = s.replace(a, b)
r("創業者が個人の研究として書いており、営利目的ではありません。確かめられた事実と", "創業者が個人の研究として書いています。確かめられた事実と")
r("'<span class=\"ls-pub\">（2025年4月 公開）</span>'", "'<span class=\"ls-pub\">（サイト公開 2025年4月）</span>'")
r("2030年（見立てを確かめる基準年）まで", "2030年（見立てを確かめる基準日）まで")
r("A〜D・F と P1・P5 は 2030年末です。</p>", "A〜D・F と P1・P5 は 2030年末です（P2 は 2032年末、P3・P4 は 2035年末、P6 は 2045年末）。</p>")
r("'太陽は、毎秒およそ 3.8×10²⁶ ワットの光を出しています。この光を受ける板を、これから並べていきます。'", "'太陽は、およそ 3.8×10²⁶ ワットの光を出し続けています。この光を受ける板を、これから並べていきます。'")
r(""" +(inScene?'':'<a class=\\"ttj-snum-cgall\\" href=\\"#cg-films\\">▶ CG 5 本を順に見る（約 6 分）</a>')\\n +'<span""", """ +'<span""")
r("{ no: '2D', key: 'colony'", "{ no: 'アニメ', key: 'colony'")
r("'<h3 class=\"ttj-chtoc-part\">CG（5本）</h3>'", "'<h3 class=\"ttj-chtoc-part\">CG（5本）とアニメ</h3>'")
r("<span>映像：マスドライバーからダイソンスウォームまで（AI生成）</span>", "<span>電磁レールからダイソンスウォームまで（AI生成）</span>")
# 講義室・館内図・フッターの名前は v48b のまま（作者に確認）。備蓄だけそろえる
i = s.index("    s = rep(s, '<b>新時代旅客ドライバー（UVER）の仕事 ↗</b>'")
j = s.index("    s = rep(s, '<b>震災への備え（備蓄）")
s = s[:i] + s[j:]
p.write_text(s, encoding='utf-8'); print('ok')
