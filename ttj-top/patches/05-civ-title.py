"""05: 冒頭の演出の最後に出る一文 #sw-civ（DESIGN-3D §10）。
 「文明、点灯。」→ 大きく「惑星文明から、恒星文明へ。」、その下に小さく薄く「カルダシェフ・スケール II：恒星の全出力を使う文明」。
 同じ要素の中に span で入れる（JS の civ: $('sw-civ') と透明度の制御はそのまま。aria-hidden もそのまま）。
 折り返し：本文は「、」の後ろ、副題は「：」の後ろだけで折れる（それぞれの塊の中では折れない）。幅は 92vw まで。"""
from helpers import rep
CSS_OLD = """#sw-civ{position:fixed;z-index:6;left:50%;bottom:17vh;transform:translateX(-50%);opacity:0;pointer-events:none;white-space:nowrap;
  font-family:var(--df-font-serif);font-weight:500;font-size:clamp(24px,2.7vw,40px);letter-spacing:.14em;padding-left:.14em;color:var(--df-text)}
"""
CSS_NEW = """#sw-civ{position:fixed;z-index:6;left:50%;bottom:17vh;transform:translateX(-50%);opacity:0;pointer-events:none;text-align:center;width:max-content;max-width:92vw;
  font-family:var(--df-font-serif);font-weight:500;font-size:clamp(24px,2.7vw,40px);line-height:1.5;letter-spacing:.14em;padding-left:.14em;color:var(--df-text)}
#sw-civ .sw-civ-b{display:inline-block;white-space:nowrap}
#sw-civ small{display:block;margin-top:.55em;font-family:var(--df-font-sans,var(--df-font-serif));font-weight:400;font-size:clamp(12px,1.05vw,16px);line-height:1.7;letter-spacing:.12em;padding-left:.12em;color:var(--df-text-dim,rgba(201,255,228,.6))}
"""
CSS_M_OLD = "  #sw-civ{bottom:25vh;letter-spacing:.1em;font-size:22px}\n"
CSS_M_NEW = "  #sw-civ{bottom:25vh;letter-spacing:.06em;padding-left:.06em;font-size:21px}\n  #sw-civ small{font-size:11.5px;letter-spacing:.05em;padding-left:.05em;margin-top:.7em}\n"
HTML_OLD = '<div id="sw-civ" aria-hidden="true">文明、点灯。</div>'
HTML_NEW = ('<div id="sw-civ" aria-hidden="true"><span class="sw-civ-b">惑星文明から、</span><span class="sw-civ-b">恒星文明へ。</span>'
            '<small><span class="sw-civ-b">カルダシェフ・スケール II：</span><span class="sw-civ-b">恒星の全出力を使う文明</span></small></div>')
def apply(s):
    s = rep(s, CSS_OLD, CSS_NEW, label='05-css')
    s = rep(s, CSS_M_OLD, CSS_M_NEW, label='05-css-m')
    s = rep(s, HTML_OLD, HTML_NEW, label='05-html')
    return s
