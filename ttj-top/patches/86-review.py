"""86: v49 査読の反映（設計担当の決定）。
 ・「導入へ戻る」→「問いへ戻る」（案内の名前をそろえる。章の本文の「導入」は触らない）
 ・目次の引き出し（CHAPTER_MAP）に第 22 章を足す
 ・飛び先の見出しが固定ヘッダーの下に隠れないよう scroll-margin-top を足す
"""
from helpers import rep, insert_before

CSS = '''<style id="ttj-v49-review">
#cg-films,#ttj-after,#ttj-glossary,#ttj-frontier,#ttj-series,#ttj-movie-epic,#ttj-courses,#ttj-howto-more,#ttj-toc,#ttj-start,#ttj-structure,.ttj-part-divider,.ttj-flow-section{scroll-margin-top:84px}
</style>
'''


def apply(s):
    s = rep(s, 'aria-label="導入へスクロール"', 'aria-label="この報告の問いへスクロール"', label='86-cue')
    s = rep(s, 'class="dk-rep">導入へ戻る</a>', 'class="dk-rep">問いへ戻る</a>', label='86-dock')
    s = rep(s, '<a href="#ttj-start">← 導入へ</a>', '<a href="#ttj-start">← この報告の問いへ</a>', label='86-prev')
    s = rep(s, "title: '7つのブレーキと2100年の未来 — 2つの時計・10の分岐マップ' }\n  ];",
            "title: '7つのブレーキと2100年の未来 — 2つの時計・10の分岐マップ' },\n    { no: '22', part: 6, old: 21, key: 'rsa-2026', aliases: [], secId: 'ttj-report-section-21', title: '暗号の噂と検証 — RSA-2048は破られたのか' }\n  ];", label='86-map22')
    s = insert_before(s, '</body>', CSS, label='86-css')
    return s
