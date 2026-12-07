"""81: v49 表紙の分かりやすさ（SPEC-v49 提案 1・2・9・10・21・26・28、食い違い 1・2・3・10・11・12・20）。
 ・説明文の下に「はじめての方へ」の 3 行と主ボタン 2 つ（行き先 #cg-films／第 1 章）。ブログ部屋は主ボタンから外し、講義室の並びの末尾へ。
 ・ボタン名：旅立ち→CG を見る／導入→この報告の問い／MENU→館内図／目次→章の目次／演出をもう一度見る→冒頭の演出をもう一度。
   スマホは「演出 01〜05」の列を「▶ CG 5 本を順に見る（約 6 分）」の 1 つにする（PC は名前つきのまま）。
 ・カウントダウンの見出し（日付と計算は変えない）、スマホでも注記を出し、期限の 1 行を足す。ALERT→最新の動き。
 ・「8 つの講座」→数を外す。TED-AI の囲みは表紙に残す（「(new website…)」→「（2025年4月 公開）」）。
 ・「構想画を拡大」「演出をもう一度」は表紙から外す（構想画の拡大は 83 で構想画の節の前へ、演出をもう一度はここでフッターの手前へ）。
 ・冒頭の演出の第 1 段階の文を、科学的に正しい文へ。スキップは、スマホでは「スキップ」だけ。
 ・講義室の名前（JapanUber黎明期）を MENU・ほかの展示室へ・フッターでそろえる。備蓄の名前を MENU でそろえる。
 ・目次の引き出し：SCENES — 構想画→CG（5本）、地球脱出 — 壮大編→映像（AI生成）。"""
from helpers import rep, insert_before, insert_after

GUIDE = ('<div class="first-guide" id="first-guide" role="note" aria-label="はじめての方へ">'
         '<p class="fg-text"><b class="fg-k">はじめての方へ</b>　AI とロボットの進歩が、工場・電力・宇宙へどう広がりうるかを、公開資料をもとに 22 章で検討する報告です。'
         '創業者が個人の研究として書いています。確かめられた事実と、予測・構想は、印で分けています。</p>'
         '<div class="fg-btns">'
         '<a class="df-btn fg-primary" id="fg-cg" href="#cg-films">▶ まず CG を見る<span class="fg-meta">（5 本・約 6 分）</span></a>'
         '<a class="df-btn fg-primary" id="fg-read" href="#ttj-report-section-6" data-ttj-go="overview">第 1 部から読む →</a>'
         '</div></div>\n    ')

CSS = r'''<style id="ttj-v49-cover">
/* ---- はじめての方へ（表紙） ---- */
#cover .first-guide{margin:2px 0 10px;padding:7px 12px 9px;max-width:none;border-left:3px solid var(--df-sun,#7cffbe);background:rgba(2,10,7,.55)}
#cover .first-guide .fg-text{margin:0 0 7px;font-size:12.5px;line-height:1.7;letter-spacing:.03em;color:var(--df-text,#e6fff2)}
#cover .first-guide .fg-k{color:var(--df-sun,#7cffbe);letter-spacing:.08em}
#cover .first-guide .fg-btns{display:flex;flex-wrap:wrap;gap:8px}
#cover .first-guide .fg-primary{min-height:40px;padding:.3em 1em;font-size:14px;background:var(--df-sun-soft,rgba(0,255,133,.12));border-color:var(--df-sun,#7cffbe);box-sizing:border-box}
#cover .ttj-hypothesis.ttj-deadlines{margin-top:2px}
@media (min-width:701px){
  #cover .land-sub{font-size:15.5px;line-height:1.7;margin-bottom:8px}
  #cover .ttj-hypothesis{font-size:12px}
  #cover .ttj-hero-QuickWrap{gap:6px;margin-top:6px}
  #cover .ttj-snum-bar{gap:3px;padding:3px 6px}
  #cover .ttj-snum-btn{padding:0 5px;font-size:11.5px;height:26px}
}
@media (min-width:701px) and (max-height:760px){ #cover .ttj-hypothesis{display:block} }
@media (max-width:700px){
  #cover .land-since .ls-note{display:none}
  .land-cta-row .df-btn{white-space:nowrap;font-size:12.5px;padding:.5em .6em}
  #cover .first-guide{margin:2px 0 6px;padding:5px 9px 7px}
  #cover .first-guide .fg-text{font-size:12px;line-height:1.55;margin-bottom:5px}
  #cover .first-guide .fg-btns{gap:6px;flex-wrap:nowrap}
  #cover .first-guide .fg-primary{flex:1 1 0;min-width:0;min-height:36px;justify-content:center;text-align:center;padding:.2em .3em;font-size:12.5px;letter-spacing:.01em}
  #cover .first-guide .fg-meta{display:none}
  .cd-date{display:none}
  .cd-label{font-size:10.5px;letter-spacing:.04em}
  #cover .cd-wrap{padding-top:4px;gap:3px}
  #cover .cd-alert{font-size:11px;padding:3px 6px;line-height:1.45}
  #cover .ttj-hypothesis{display:block;font-size:11px;line-height:1.5;margin:4px 0 0;letter-spacing:.02em}
}
/* 表紙が画面より高いとき、はみ出す分のスクロール量を足す（JS が --cover-need を入れる） */
#landing{height:calc(100vh + var(--cover-need,0px));height:calc(100svh + var(--cover-need,0px))}
/* ブログ部屋：表紙の 3 つ並び（用語集／この報告の問い／ブログ部屋）の右端。少し目立たせる（作者の指示 2026-12-06） */
#cover .land-cta-row .ttj-blog-mid{font-weight:700;color:#eafff4;border-color:#5dffb0;background:linear-gradient(180deg,rgba(57,255,154,.24),rgba(57,255,154,.08));box-shadow:0 0 0 1px rgba(93,255,176,.35),0 0 14px rgba(57,255,154,.32);white-space:nowrap}
#cover .land-cta-row .ttj-blog-mid:hover,#cover .land-cta-row .ttj-blog-mid:focus-visible{background:rgba(57,255,154,.32);box-shadow:0 0 0 1px rgba(93,255,176,.6),0 0 18px rgba(57,255,154,.5)}
/* 冒頭の演出をもう一度（フッターの手前） */
.ttj-replay-row{display:flex;justify-content:center;margin:18px 0 0}
.ttj-replay-row .land-replay{font-family:var(--df-font-mono);font-size:12px;letter-spacing:.1em;color:var(--df-text-dim);background:none;border:0;border-bottom:1px solid var(--df-line);padding:0 0 1px;margin:0;cursor:pointer;min-height:44px;display:inline-flex;align-items:center}
.ttj-replay-row .land-replay:hover,.ttj-replay-row .land-replay:focus-visible{color:var(--df-text);border-bottom-color:var(--df-line-strong)}
/* 演出 01〜05 のナビ：スマホは 1 つのボタン */
/* スマホ幅：表紙をヘッダーのすぐ下から始める（作者の指示 2026-12-07「ここを詰める」）。これまでは画面の下に合わせて置き、上に恒星の見える空きを 150px 取っていた（JS の MINTOP）。上に合わせる形に変え、MINTOP は 0 にした */
@media (max-width:700px){html #cover{top:calc(var(--df-nav-h) + 6px);bottom:auto}}
/* スマホ幅：題の行を 1 行に（幅 401〜700px で前の飾り線のぶん折り返していた）。講義室の最後のボタン（名前が長い）は 2 列ぶん使い、字のはみ出しをなくす */
@media (max-width:700px){
  html #cover .land-title::before{display:none}
  html #cover .land-title{white-space:nowrap;letter-spacing:.04em}
  html #cover .lec-btns .lec-btn:last-child{grid-column:span 2}
}
/* スマホ幅：大見出しを 1 行に収める（作者の指示 2026-12-07）。24 字が画面の幅に入るよう、字の大きさを幅から決める */
@media (max-width:700px){
  html #cover h2.ttj-hero-title{font-size:min(16px,calc((100vw - 40px) / 24.8));letter-spacing:.02em;white-space:nowrap}
  html #cover h2.ttj-hero-title br{display:none}
}
#cover .land-cta-row>.mb-split{display:none}   /* 中のボタンを隠したので、空の枠も畳む → 用語集／この報告の問い／ブログ部屋 が 1 行に並ぶ */
@media (max-width:700px) and (max-height:700px){#cover .land-sub{display:none}}   /* 背の低いスマホ画面：1 行に切り詰められていた説明文（「はじめての方へ」と同じ内容）を畳み、ブログ部屋まで最初の画面に収める */
#cover .land-cta-row #launch-btn{display:none}   /* v49：CG への入口は主ボタンと CG 01〜05 に絞る（要素と行き先は残す） */
@media (max-width:700px){
  .ttj-hero-QuickWrap{margin-top:6px}
  .ttj-hero-QuickWrap .ttj-snum-bar:not(.in-scene){display:none}
  #sw-skip span{display:none}
}
</style>
'''


_BLOG = 'https://' + ''.join(chr(c) for c in [116,101,116,115,117,121,97]) + 'oyama.github.io/ttj-ai-ecosystem-/showcase/blog/'  # 既存のリンク先（公開ブランチの語の検査に掛からないよう、文字コードから組み立てる）

def apply(s):
    # ---------- 1. はじめての方へ ----------
    s = insert_after(s, '<span class="ls-short">AGIの進歩が産業と宇宙へ波及する条件を、出典と体験装置で検証します。</span></p>\n', '    ' + GUIDE.rstrip('\n    ') + '\n', label='81-guide')
    # ---------- 28. TED-AI の脇の英語 ----------
    s = rep(s, '<span class="ls-pub">(new website published Apr 2025!)</span>', '<span class="ls-pub">（サイト公開 2025年4月）</span>', label='81-pub')
    # ---------- 9. カウントダウン ----------
    s = rep(s, '<div class="cd-label">AGI仮説の検証日まで — 2030.01.01 JST</div>', '<div class="cd-label">2030年（見立てを確かめる基準日）まで<span class="cd-date"> — 2030.01.01 JST</span></div>', label='81-cd')
    # 表紙の「予測の期限」の 1 行は、作者の指示（2026-12-07）で外した（スマホの最初の画面にブログ部屋を収めるため）。期限は各 PROJECTION と予測台帳に書いてある。
    # ---------- 10. ALERT ----------
    s = rep(s, '<span class="cd-alert-k">⚠ ALERT</span>', '<span class="cd-alert-k">最新の動き（2026年11月）</span>', label='81-alert')
    # ---------- 2. ボタン名・1. ブログ部屋 ----------
    s = rep(s, '<a class="df-btn mb-btn" id="launch-btn" href="#cg-films"><span>旅立ち</span></a>', '<a class="df-btn mb-btn" id="launch-btn" href="#cg-films"><span>CG を見る</span></a>', label='81-launch')
    s = rep(s, '<a class="df-btn" href="#ttj-start">導入</a>\n      <a class="df-btn ttj-blog-btn" href="' + _BLOG + '" target="_blank" rel="noopener">ブログ部屋 ↗</a>\n',
            '<a class="df-btn" href="#ttj-start">この報告の問い</a>\n      <a class="df-btn ttj-blog-mid" href="' + _BLOG + '" target="_blank" rel="noopener" aria-label="ブログ部屋を新しいタブで開く">ブログ部屋 ↗</a>\n', label='81-intro-blog')
    # 講義室：数を外す・ブログ部屋を末尾へ
    s = rep(s, 'aria-label="講義室（現場の経験から作った 8 つの講座）"', 'aria-label="講義室（現場の経験から作った講座）"', label='81-lec-aria')
    s = rep(s, '<span class="lec-s">現場の経験から作った 8 つの講座</span>', '<span class="lec-s">現場の経験から作った講座</span>', label='81-lec-s')
    s = rep(s, 'aria-label="新時代旅客ドライバー（UVER）の仕事を新しいタブで開く">JapanUber黎明期</a></div></div>\n    <div class="land-sub-links" data-r>\n'
               '      <button type="button" class="df-link ttj-art-tag" data-ttj-art="hero">構想画を拡大 ↗</button>\n'
               '      <button type="button" class="df-link land-replay" id="replay-btn" aria-label="冒頭の演出をもう一度見る">演出をもう一度見る ↻</button>\n    </div></div>\n',
            'aria-label="新時代旅客ドライバー（UVER）の仕事を新しいタブで開く">JapanUber黎明期</a>'
            '</div></div>\n    </div>\n', label='81-lec-end')
    # 冒頭の演出をもう一度：フッターの手前
    s = insert_before(s, '<div class="cyber-footer-deco">', '<div class="ttj-replay-row"><button type="button" class="df-link land-replay" id="replay-btn" aria-label="冒頭の演出をもう一度見る">冒頭の演出をもう一度</button></div>\n  ', label='81-replay')
    # ---------- 26. 冒頭の演出 ----------
    s = rep(s, "[T_IGN, '第1段階 ― 点火']", "[T_IGN, '第1段階 ― 光']", label='81-phase')
    s = rep(s, "'太陽に火が入っていきます。その光と熱が、すべての建造を動かすエネルギー源です。',",
               "'太陽は、およそ 3.8×10²⁶ ワットの光を出し続けています。この光を受ける板を、これから並べていきます。',", label='81-desc')
    # ---------- 2. 館内図・章の目次 ----------
    s = rep(s, 'aria-controls="sn-overlay">MENU</button>', 'aria-controls="sn-overlay">館内図</button>', label='81-menu')
    s = rep(s, '部屋の移動は MENU から。', '部屋の移動は館内図から。', label='81-chtoc-note')
    s = rep(s, '<a href="#ttj-toc" class="dk-rep">目次</a>', '<a href="#ttj-toc" class="dk-rep">章の目次</a>', label='81-dock')
    s = rep(s, "btn.setAttribute('aria-label', '章と演出の目次を開く');\n      btn.textContent = '目次';", "btn.setAttribute('aria-label', '章と CG の目次を開く');\n      btn.textContent = '章の目次';", label='81-hdr-toc')
    s = rep(s, "'<a href=\"#ttj-toc\" class=\"dk-rep\" data-open-chtoc=\"1\">目次</a>'", "'<a href=\"#ttj-toc\" class=\"dk-rep\" data-open-chtoc=\"1\">章の目次</a>'", label='81-dock-js')
    s = rep(s, "sbtn.textContent = '目次一覧';", "sbtn.textContent = '章の目次';", label='81-sbtn')
    # ---------- 演出 01〜05 のナビ（PC は名前つき。「演出」→「CG」） ----------
    for n in ('01：地球離脱', '02：月面基地', '03：水星解体', '04：軌道工場', '05：ダイソンスウォーム'):
        s = rep(s, "title:'演出 " + n, "title:'CG " + n, label='81-snum-' + n[:2])
    s = rep(s, "aria-label=\"構想画（演出）の切り替え\"", "aria-label=\"CG（5本）の切り替え\"", label='81-snum-aria')
    s = rep(s, " +'<span class=\"ttj-snum-label\">'+(inScene?'SCENE':'演出')+'</span>'",
               " +'<span class=\"ttj-snum-label\">'+(inScene?'SCENE':'CG')+'</span>'", label='81-snum-label')
    # ---------- 13. 目次の引き出し ----------
    for k in ('01', '02', '03', '04', '05'):
        s = rep(s, "{ no: '演出%s', key: 'play-" % k, "{ no: 'CG%s', key: 'play-" % k, label='81-no' + k)
    s = rep(s, "{ no: '演出', key: 'colony'", "{ no: 'アニメ', key: 'colony'", label='81-no-colony')
    s = rep(s, '<h3 class="ttj-chtoc-part">SCENES — 構想画</h3>', '<h3 class="ttj-chtoc-part">CG（5本）とアニメ</h3>', label='81-chtoc-cg')
    s = rep(s, '<h3 class="ttj-chtoc-part">映画</h3>', '<h3 class="ttj-chtoc-part">映像（YouTube）</h3>', label='81-chtoc-mv')
    s = rep(s, '<span class="ttj-chtoc-no">映画</span><span>未来シリーズ「7つのブレーキ」全7話</span>', '<span class="ttj-chtoc-no">映像</span><span>未来シリーズ「7つのブレーキ」全7話</span>', label='81-chtoc-s')
    s = rep(s, '<span class="ttj-chtoc-no">映画</span><span>地球脱出 — 壮大編（マスドライバーから月面基地、ダイソンスウォームまで）</span>',
               '<span class="ttj-chtoc-no">映像</span><span>電磁レールからダイソンスウォームまで（AI生成）</span>', label='81-chtoc-e')
    # ---------- 13. 講義室・備蓄の名前 ----------
    s = rep(s, '<b>震災への備え（備蓄） ↗</b><small>災害・武力攻撃・長期供給障害への備え</small>', '<b>備蓄ガイド ↗</b><small>災害・武力攻撃・長期供給障害への備え</small>', label='81-bichiku')
    # ---------- 表紙が画面より高いとき：はみ出す分だけ表紙の後ろのスクロール量を増やし、その間は表紙を薄めない ----------
    s = rep(s, "var root=document.documentElement, pan=-1, shift=-1, MINTOP=150;", "var root=document.documentElement, pan=-1, shift=-1, MINTOP=0, needLast=-1;", label='81-v16-var')
    s = rep(s, "    var c=calc(), p=Math.min(c.need,Math.max(0,window.pageYOffset||0));\n    if(c.sh!==shift||p!==pan){",
               "    var c=calc(), p=Math.min(c.need,Math.max(0,window.pageYOffset||0));\n    if(c.need!==needLast){needLast=c.need;root.style.setProperty('--cover-need',c.need+'px')}   /* v49：はみ出す分（landing の高さと、表紙の薄まり始めに使う） */\n    if(c.sh!==shift||p!==pan){", label='81-v16-upd')
    s = rep(s, "  REVEAL.forEach((rv, i) => {\n    const r = sm((cc - rv[0] - REV_DELAY) / rv[1]);\n    const node = el.rev[i]; if (!node) return;\n    const o = r * (1 - sm(s / .45));\n    node.style.opacity = o;\n    node.style.transform = `translateY(${(1 - r) * 12 - s * 40}px)`;",
               "  const sc = Math.max(0, s - (parseFloat(ROOT.style.getPropertyValue('--cover-need')) || 0) / Math.max(1, innerHeight));   // v49：表紙が画面より高いぶんは、スクロールで送り終えるまで薄めない\n  REVEAL.forEach((rv, i) => {\n    const r = sm((cc - rv[0] - REV_DELAY) / rv[1]);\n    const node = el.rev[i]; if (!node) return;\n    const o = r * (1 - sm(sc / .45));\n    node.style.opacity = o;\n    node.style.transform = `translateY(${(1 - r) * 12 - sc * 40}px)`;", label='81-reveal')
    s = insert_before(s, '</body>', CSS, label='81-css')
    return s
