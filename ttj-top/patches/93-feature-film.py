"""93: 作者の指示（2026-12-08）。新しく公開した映像（3D・2 分 55 秒）を、トップのいちばんの看板動画として置く。ほかの YouTube 動画は外す。
 (1) 表紙のすぐ後（#front の先頭）に節 #feature-film を新設。ポスターは自前の画像（film-poster.jpg）。押したときに初めて YouTube の埋め込みを作る。
 (2) 表紙の主ボタン：「▶ 映像 2:55」（#launch-btn、行き先 #feature-film、金色の光）。「まず CG を見る」（#fg-cg）の位置に置く（表紙の配置・高さは変えない）。
     CG への入口は、新しい節の末尾の 1 行（#cg-films へ）に移す。
 (3) おまけ映像の 2 枚（#ttj-movie・#ttj-movie-epic）と、その行き先（目次・目次の引き出し）を外す。古いプレーヤーの JS に残る埋め込み URL は about:blank に。
     出典一覧の watch?v=ABzx7g1GG-4（他人の動画への出典リンク）と、#cg-films の 5 本の CG は、そのまま。
 色は既存の変数だけ（金色は --df-warn。このページの --df-sun は緑なので、金色には使えない）。"""
from helpers import rep, insert_before

VID = 'p2sncNQTOFk'
OLD_IDS = ('3sfJiLpAStc', 'u1Mm9lV96VI')
TITLE = 'TTJ — 惑星文明から、恒星文明へ（3D 映像）'

SECTION = (
    '<section id="feature-film" class="ttj-block" aria-labelledby="feature-film-title">'
    '<p class="ttj-reading-eyebrow">FEATURE FILM</p>'
    '<h2 id="feature-film-title" class="ff-title"><span class="nw">惑星文明から、</span><span class="nw">恒星文明へ。</span></h2>'
    '<p class="ff-lead">AI が AI を改良し、ロボットがロボットを作り、産業は地球を離れて、月・水星・太陽のまわりへ。その見通しを、2 分 55 秒の 3D 映像にしました。</p>'
    '<div class="ff-screen" id="ff-screen">'
    '<img class="ff-poster" src="film-poster.jpg" width="1280" height="720" loading="lazy" decoding="async" alt="金色のパネルの輪が太陽を囲む、3D 映像の 1 場面">'
    '<button type="button" class="ff-play" id="ff-play" aria-label="映像を再生する（YouTube の埋め込みを読み込む）">'
    '<span class="ff-mark" aria-hidden="true">▶</span><span class="ff-time" aria-hidden="true">再生 2:55</span></button>'
    '</div>'
    '<p class="ff-links"><a href="https://youtu.be/' + VID + '" target="_blank" rel="noopener">YouTube で開く ↗</a></p>'
    '<p class="ff-note">未来の構想を含む想像図です。映像と音は、AI を使ってプログラムで一から合成しています。</p>'
    '<p class="ff-more"><a href="#cg-films">映像のもとになった 5 本の CG（操作できる版）は、この下にあります。</a></p>'
    '<script>\n'
    '(function(){\n'
    '  var b=document.getElementById("ff-play"),s=document.getElementById("ff-screen");\n'
    '  if(!b||!s)return;\n'
    '  b.addEventListener("click",function(){\n'
    '    if(s.querySelector("iframe"))return;\n'
    '    var f=document.createElement("iframe");\n'
    '    f.title="' + TITLE + '";\n'
    '    f.src="https://www.youtube-nocookie.com/embed/' + VID + '?autoplay=1&playsinline=1&controls=1&rel=0&hl=ja";\n'
    '    f.allow="autoplay; encrypted-media; picture-in-picture; fullscreen; web-share";\n'
    '    f.referrerPolicy="strict-origin-when-cross-origin";\n'
    '    f.setAttribute("allowfullscreen","");\n'
    '    b.hidden=true;var p=s.querySelector(".ff-poster");if(p)p.hidden=true;\n'
    '    s.classList.add("is-playing");s.append(f);\n'
    '  });\n'
    '})();\n'
    '</script>'
    '</section>\n'
)

CSS = r'''<style id="ttj-v55-feature-film">
/* ---- 看板動画（#feature-film）：このページでいちばん目立つ節。色は既存の変数のみ（金色は --df-warn） ---- */
#feature-film.ttj-block{scroll-margin-top:84px;padding:clamp(18px,3.4vw,40px);border-color:rgba(255,194,71,.5);box-shadow:0 0 0 1px rgba(255,194,71,.16),0 0 34px rgba(255,194,71,.16),var(--df-shadow)}
#feature-film .ttj-reading-eyebrow{color:var(--df-warn,#ffc247);text-shadow:0 0 10px rgba(255,194,71,.45)}
#feature-film .nw{display:inline-block}
#feature-film .ff-title{margin:0 0 .4em;font-family:var(--df-font-serif);font-weight:700;font-size:clamp(1.5rem,3.8vw,2.5rem);line-height:1.35;letter-spacing:.03em;color:var(--df-text)}
#feature-film .ff-lead{max-width:46em;margin:0 0 16px;font-size:var(--df-fs,17px);line-height:1.9;color:var(--df-text-2)}
#feature-film .ff-screen{position:relative;width:100%;max-width:1100px;aspect-ratio:16/9;overflow:hidden;border:1px solid rgba(255,194,71,.6);border-radius:var(--df-radius-sm);background:var(--df-void);box-shadow:0 0 0 1px rgba(255,194,71,.2),0 0 28px rgba(255,194,71,.22)}
#feature-film .ff-poster{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover}
#feature-film .ff-screen iframe{position:absolute;inset:0;display:block;width:100%;height:100%;border:0;background:var(--df-void)}
#feature-film .ff-screen [hidden]{display:none!important}
#feature-film .ff-play{position:absolute;inset:0;display:block;width:100%;height:100%;margin:0;padding:0;border:0;background:linear-gradient(180deg,rgba(2,8,6,0) 45%,rgba(2,8,6,.78) 100%);color:var(--df-text);cursor:pointer;-webkit-tap-highlight-color:transparent}
#feature-film .ff-mark{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);display:grid;place-items:center;width:clamp(64px,11vw,104px);height:clamp(64px,11vw,104px);padding-left:.12em;border-radius:50%;border:2px solid var(--df-warn,#ffc247);background:rgba(2,8,6,.62);color:var(--df-warn,#ffc247);font-size:clamp(24px,4.4vw,40px);line-height:1;box-shadow:0 0 0 1px rgba(255,194,71,.45),0 0 22px rgba(255,194,71,.5);animation:ttjFilmPulse 2.6s ease-in-out infinite;transition:background .25s ease,color .25s ease}
#feature-film .ff-play:hover .ff-mark,#feature-film .ff-play:focus-visible .ff-mark{background:var(--df-warn,#ffc247);color:var(--df-void)}
#feature-film .ff-play:focus-visible{outline:2px solid var(--df-warn,#ffc247);outline-offset:-4px}
#feature-film .ff-time{position:absolute;left:0;right:0;bottom:3.5%;display:block;text-align:center;font-family:var(--df-font-mono);font-size:12px;letter-spacing:.14em;color:var(--df-text)}
#feature-film .ff-links{margin:12px 0 0}
#feature-film .ff-links a{display:inline-flex;align-items:center;min-height:44px;font-size:15px}
#feature-film .ff-note{margin:2px 0 0;font-size:13.5px;line-height:1.8;color:var(--df-text-dim)}
#feature-film .ff-more{margin:10px 0 0;font-size:14px;line-height:1.8}
#feature-film .ff-more a{display:inline-block;min-height:44px;padding:10px 0;box-sizing:border-box}
@keyframes ttjFilmPulse{0%,100%{box-shadow:0 0 0 1px rgba(255,194,71,.4),0 0 14px rgba(255,194,71,.35)}50%{box-shadow:0 0 0 1px rgba(255,194,71,.9),0 0 34px rgba(255,194,71,.75)}}
@keyframes ttjFilmBtn{0%,100%{box-shadow:0 0 0 1px rgba(255,194,71,.5),0 0 8px rgba(255,194,71,.35)}50%{box-shadow:0 0 0 1px rgba(255,194,71,.95),0 0 18px rgba(255,194,71,.72)}}
@media (max-width:700px){
  #feature-film.ttj-block{padding:14px 6px 12px}
  #feature-film .ttj-reading-eyebrow,#feature-film .ff-title,#feature-film .ff-lead,#feature-film .ff-links,#feature-film .ff-note,#feature-film .ff-more{padding-left:8px;padding-right:8px}
  #feature-film .ff-lead{font-size:15px;line-height:1.8;margin-bottom:14px}
}
/* 表紙の「▶ 映像 2:55」：表紙でいちばん目立つ主ボタン（金色の光）。配置と高さは、元の主ボタン（#fg-cg）と同じ */
#cover .first-guide .fg-film{font-weight:700;color:var(--df-text);border-color:var(--df-warn,#ffc247);background:rgba(255,194,71,.16);box-shadow:0 0 0 1px rgba(255,194,71,.6),0 0 14px rgba(255,194,71,.5);animation:ttjFilmBtn 2.6s ease-in-out infinite;white-space:nowrap}
#cover .first-guide .fg-film:hover,#cover .first-guide .fg-film:focus-visible{background:rgba(255,194,71,.3);border-color:var(--df-warn,#ffc247)}
@media (prefers-reduced-motion:reduce){
  #feature-film .ff-mark,#cover .first-guide .fg-film{animation:none}
}
</style>
'''


def _cut_card(s, cid):
    """カード 1 枚（直前の区切り線つき）を、出力から取り除く。"""
    head = '<div class="ttj-rule"></div>\n<div id="%s" class="ttj-movie-merged ttj-movie-compact">' % cid
    assert s.count(head) == 1, '[93] カード %s が 1 つではない' % cid
    a = s.index(head)
    b = s.index('</a></div>\n', a) + len('</a></div>\n')
    assert b - a < 1400 and s[a:b].count('<div id=') == 1 and s[a:b].count('youtu.be/') == 1, '[93] カード %s の切り出し範囲が不正' % cid
    return s[:a] + s[b:]


def apply(s):
    # ---------- (3) おまけ映像の 2 枚を外す ----------
    s = _cut_card(s, 'ttj-movie')
    s = _cut_card(s, 'ttj-movie-epic')
    # 目次（章の目次の「映像」の部）：外す映像の項目を、新しい看板動画の項目に差し替える（部の入れ物を空にしない）
    s = rep(s, '<li><a class="ttj-movie-jump" href="#ttj-movie-epic"><span class="ttj-toc-no">序章</span><span>映像：電磁レールからダイソンスウォームまで（AI生成）</span></a></li>',
               '<li><a class="ttj-movie-jump" href="#feature-film"><span class="ttj-toc-no">序章</span><span>映像：惑星文明から、恒星文明へ（3D 映像）</span></a></li>', label='93-toc')
    # 目次の引き出し（JS）：同じく差し替え。行き先の対応も直す
    s = rep(s, '<button type="button" class="ttj-chtoc-extra" data-chtoc-movie="epic"><span class="ttj-chtoc-no">映像</span><span>電磁レールからダイソンスウォームまで（AI生成）</span></button>',
               '<button type="button" class="ttj-chtoc-extra" data-chtoc-movie="film"><span class="ttj-chtoc-no">映像</span><span>惑星文明から、恒星文明へ（3D 映像）</span></button>', label='93-drawer')
    s = rep(s, "getAttribute('data-chtoc-movie') === 'epic' ? '#ttj-movie-epic' : '#ttj-series'", "getAttribute('data-chtoc-movie') === 'film' ? '#feature-film' : '#ttj-series'", label='93-drawer-go')
    # 古いプレーヤーの JS に残る埋め込み URL（該当の要素が無いので実行はされない）
    for vid in OLD_IDS:
        s = rep(s, "'https://www.youtube-nocookie.com/embed/%s?autoplay=1&playsinline=1&controls=1&rel=0&hl=ja'" % vid, "'about:blank'", label='93-oldjs-' + vid)
        assert vid not in s, '[93] 外した動画の id が残っている: ' + vid
    # ---------- (1) 看板動画の節 ----------
    s = rep(s, '<div id="front">\n<section id="cg-films" class="ttj-block"', '<div id="front">\n' + SECTION + '<section id="cg-films" class="ttj-block"', label='93-section')
    # ---------- (2) 表紙のボタン ----------
    s = rep(s, '<a class="df-btn fg-primary" id="fg-cg" href="#cg-films">▶ まず CG を見る<span class="fg-meta">（5 本・約 6 分）</span></a>',
               '<a class="df-btn fg-primary fg-film" id="launch-btn" href="#feature-film" aria-label="映像を見る（2 分 55 秒）">▶ 映像 2:55</a>', label='93-cover-btn')
    s = rep(s, '      <span class="mb-split" role="group" aria-label="読み始める場所を選ぶ"><a class="df-btn mb-btn" id="launch-btn" href="#cg-films"><span>CG を見る</span></a></span>\n', '', label='93-cover-old')
    s = insert_before(s, '</body>', CSS, label='93-css')
    # ---------- 仕上げの確認 ----------
    for vid in OLD_IDS:
        assert vid not in s, '[93] ' + vid
    assert s.count(VID) == 2, '[93] %s の出現が 2 か所ではない: %d' % (VID, s.count(VID))
    assert s.count('youtube-nocookie.com/embed/' + VID) == 1 and s.count('youtu.be/' + VID) == 1
    assert 'id="ttj-movie"' not in s and 'id="ttj-movie-epic"' not in s and 'おまけ映像' not in s
    import re
    assert not re.search(r'(?<!\[)href="#ttj-movie', s) and 'id="fg-cg"' not in s   # JS の a[href="#ttj-movie"] の探し方は、要素が無いので実行されない（残す）
    assert s.count('id="launch-btn"') == 1 and s.count('id="feature-film"') == 1 and s.count('id="cg-films"') == 1
    assert s.count('watch?v=ABzx7g1GG-4') == 2   # 出典リンク（そのまま）
    return s
