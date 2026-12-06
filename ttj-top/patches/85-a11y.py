"""85: v49 スライダー 4 つに名前を付ける（SPEC-v49 提案 21 相当：aria-label）。"""
from helpers import rep

SLIDERS = [
    ('<input type="range" id="sim-alpha" min="0" max="99" value="50">', 'sim-alpha', 'ソフトウェア改良の加速（α）'),
    ('<input type="range" id="sim-hw" ', 'sim-hw', '計算資源の増え方'),
    ('<input type="range" id="kg-rate" min="3" max="50" value="20">', 'kg-rate', '年あたりの成長率'),
    ('<input type="range" id="kg-year" min="2026" max="2300" value="2100">', 'kg-year', '見る年'),
]


def apply(s):
    for old, i, label in SLIDERS:
        s = rep(s, old, old.replace('<input type="range" id="%s"' % i, '<input type="range" id="%s" aria-label="%s"' % (i, label), 1), label='85-' + i)
    return s
