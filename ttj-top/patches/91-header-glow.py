"""91: ヘッダー右上の 2 つのボタンの明るさを入れ替える（作者の指示 2026-12-07）。
 ・「館内図」（#sn-menu-btn）を光らせる（これまで「章の目次」に付いていた、明るい枠と淡い塗り）。
 ・「章の目次」（.sn-toc-btn）は光らせない（これまでの「館内図」と同じ、細い枠だけ）。
 文字・大きさ・並び・動きは変えない。
"""
from helpers import insert_before

CSS = '''<style id="ttj-v51-header-glow">
/* 館内図：光らせる */
html .site-nav #sn-menu-btn.sn-menu-btn{color:#c9ffe4;font-weight:600;background:rgba(0,255,133,.14);border-color:#00ff85;box-shadow:0 0 12px rgba(0,255,133,.30);transition:background .2s ease,box-shadow .2s ease,border-color .2s ease}
html .site-nav #sn-menu-btn.sn-menu-btn:hover,html .site-nav #sn-menu-btn.sn-menu-btn:focus-visible{background:rgba(0,255,133,.26);border-color:#c8ff3d;color:#fff;box-shadow:0 0 16px rgba(0,255,133,.45)}
/* 章の目次：光らせない */
html .site-nav .sn-toc-btn{color:var(--df-text);font-weight:400;background:none;border-color:var(--df-line-strong);box-shadow:none}
html .site-nav .sn-toc-btn:hover,html .site-nav .sn-toc-btn:focus-visible{background:rgba(0,255,133,.10);border-color:var(--df-sun-line);color:#fff;box-shadow:none}
@media (prefers-reduced-motion:reduce){html .site-nav #sn-menu-btn.sn-menu-btn{transition:none}}
</style>
'''


def apply(s):
    return insert_before(s, '</body>', CSS, label='91-css')
