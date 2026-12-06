import re
from pathlib import Path
p = Path('/home/claude/site-work/v46/patches/v49_answers.py'); s = p.read_text(encoding='utf-8')
def r(a, b):
    global s
    assert s.count(a) == 1, a[:40]; s = s.replace(a, b)
r("この章はその地図であり、層 2 から先は仮説である。", "この章はその地図であり、層 2 は傾向線の外挿、層 3 から先が本レポートの仮説である。")
r("というのが本レポートの仮説である。材料・部品・電源への依存は残る。", "というのが本レポートの仮説である。材料・部品・電源・保守への依存を含めて検討する必要がある。")
r("第 20 章で検証した動画の筋書きの見取り図。年と数字はすべて動画の設定で、本レポートの予測ではない。", "第 20 章で検証した動画の筋書きの見取り図。年表の年代と数字は動画の設定で、本レポートの予測ではない。")
r("2026 年 11 月 30 日時点で、RSA-2048 が破られた証拠は公開されていない（判定保留）", "2026 年 11 月 30 日時点で、RSA-2048 が破られた証拠は公開されていない（判定保留）")
out = []
for l in s.split('\n'):
    if l.startswith('    (') and l.rstrip().endswith('False),'):
        l = re.sub(r'(?<=[0-9%]) (?=[年月日章倍桁つ本])', '', l)
        l = re.sub(r'(?<=[第年月]) (?=[0-9])', '', l)
    out.append(l)
p.write_text('\n'.join(out), encoding='utf-8')
