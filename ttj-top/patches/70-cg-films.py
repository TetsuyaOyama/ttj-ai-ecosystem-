"""70: トップページの「CG で見る」の節（#cg-films）と、埋め込みの演出を外したあとの整え（DESIGN-3D.md 第 15 節）。
 config.EMBED_SCENES が False（既定）のときだけ働く（True のときは何もしない＝これまでどおり、演出 01〜05 をトップに埋め込む）。
 external の組み立てだけ（再生ページ ttj3d/play.html が要る）。
 やること：
  (1) 表紙のすぐ下（#ttj-start の前）に、節 #cg-films を置く。3 つの言葉の説明、ポスター 5 枚のカード（全体が再生ページへのリンク）、全編・一覧へのリンク。
      既存の #ttj-series（ダイソンスウォームCG解説の節）は、この節に吸収する（id="ttj-series" の行を節の中に残す。#ttj-series への内部リンクと目次が生きる）。
  (2) 表紙の「旅立ち」ボタンの行き先を #cg-films に。
  (3) 2D 版の演出（96・97）を、トップでは動かさない（フラグ window.__ttjNoEmbed。コードは消さない）。
  (4) 外した場所（第 11 章の前）に、小さな帯 #cg-strip（一行の案内＋ポスター 5 枚の小さな並び）を実行時に置く。
  (5) 演出ボタンの列（95）と目次（99・__ttjTocExtras）を実態に合わせる：01〜05 は再生ページへのリンク（別タブ）、宇宙コロニー（2D）は今までどおりその場へ。
  (6) 宇宙コロニーの HUD の「SCENE 03」の番号を外す。
 ポスターは、節（帯）が近づいたときに読む（最初の表示では画像も 3D のコードも読まない）。"""
import json
import config
from helpers import rep, insert_before

DIR = 'ttj3d/play.html?s='

def esc(t):
    return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;').replace('"', '&quot;')

# ---- 3 つの言葉の説明（出典で確かめた事実だけ。DESIGN-3D.md 15-1。出典は下の SRC に） ----
TERMS = [
    ('ダイソンスウォーム',
     '恒星のまわりに、光を受ける板（発電衛星）を無数にめぐらせ、その光を集めて使う構想である。固い殻ではなく、独立した板の「群れ」と考える。実現した例は無い。',
     '由来：物理学者ダイソンの1960年の論文。高度な文明は星の光を遠赤外線に変えているだろうと述べ、その赤外線を探すことを提案した。'),
    ('カルダシェフ・スケール タイプII',
     '文明を、使えるエネルギーの大きさで分ける物差しである。タイプIは惑星ひとつ分、タイプIIは恒星ひとつの全出力（太陽なら約4×10<sup>26</sup> W）、タイプIIIは銀河ひとつ分とされる。',
     '由来：1964年、天文学者カルダシェフの提案。いまの人類は、タイプIにも届いていない（セーガンの補間式で約0.73）。'),
    ('太陽系種',
     '地球ひとつにとどまらず、太陽系全体を暮らしと産業の場にする種、という見方である。学術用語ではなく、このサイトでの呼び方である。',
     'ここで見る5本のCGは、その見方に沿って描いた想像図である。'),
]
SRC = ('出典：<a href="https://www.osti.gov/biblio/4165164" target="_blank" rel="noopener">OSTI「Search for Artificial Stellar Sources of Infrared Radiation」（Science 131）</a>'
       '／<a href="https://en.wikipedia.org/wiki/Kardashev_scale" target="_blank" rel="noopener">Wikipedia「Kardashev scale」</a>')

def total_text(cards):
    return '約%d分' % round(sum(c['D'] for c in cards) / 60.0)

def section(cards):
    first = cards[0]['id']
    li = ''
    for c in cards:
        du = c['dur']
        li += ('<li><a class="cgf-card" href="%s%s" target="_blank" rel="noopener" aria-label="%s %s（%s。別のタブで開きます）">'
               '<span class="cgf-ph"><img data-src="ttj3d/posters/%s.webp" width="960" height="540" alt="" decoding="async">'
               '<i class="cgf-pl" aria-hidden="true">▶</i><em>%s</em></span>'
               '<span class="cgf-no">%s</span><b>%s</b><span class="cgf-tg">%s</span></a></li>'
               % (DIR, c['id'], esc(c['num']), esc(c['title']), esc(du), c['id'], esc(du), esc(c['num']), esc(c['title']), esc(c['tagline'])))
    terms = ''.join('<article class="cgf-term"><h3>%s</h3><p>%s</p><p class="cgf-org">%s</p></article>' % (h, a, b) for h, a, b in TERMS)
    return (
        '<section id="cg-films" class="ttj-block" aria-labelledby="cg-films-title">'
        '<p class="ttj-reading-eyebrow">CG FILMS</p>'
        '<h2 id="cg-films-title" class="cgf-title"><span class="nw">ダイソンスウォーム、</span><span class="nw">カルダシェフ・スケール タイプII、</span><span class="nw">太陽系種 —— とは？</span></h2>'
        '<p class="cgf-lead">このサイトが追っている「文明の行き先」を、音と読み上げつきのCG %d本（合計 %s）で見られる。地球を発ち、月で工場を建て、水星を崩し、太陽のまわりにパネルの群れを広げるまで。未来の構想を含む想像図である。</p>'
        '<div class="cgf-terms">%s</div>'
        '<p class="cgf-src">%s</p>'
        '<div class="cgf-row"><a class="df-btn cgf-first" href="%s%s" target="_blank" rel="noopener">▶ 最初から順に見る</a><span class="cgf-note">01 から 05 まで、1 本ずつ（別のタブで開く）</span></div>'
        '<ul class="cgf-grid">%s</ul>'
        '<div id="ttj-series" class="cgf-more">'
        '<p class="cgf-links"><a href="dyson-full.html" target="_blank" rel="noopener">ナレーション付きの全編（ダイソンスウォーム建造・277秒）→</a>'
        '<a href="ttj3d/play.html" target="_blank" rel="noopener">再生ページの一覧 →</a></p>'
        '<p class="cgf-back"><span>もとになった章へ戻る：</span><a href="#ttj-report-section-19" data-ttj-go="singularity-2100">第20章 シンギュラリティの分岐点</a><a href="#ttj-report-section-20" data-ttj-go="chronicle">第21章 7つのブレーキと2100年の未来</a></p>'
        '<p class="cgf-bonus">おまけ：実写版「7つのブレーキ」全編版（序章＋全7話・13分8秒）は <a href="https://youtu.be/yX0aIRn-rfo" target="_blank" rel="noopener">YouTubeで開く ↗</a>（チャンネル：Voice from JPN）</p>'
        '</div></section>\n'
        % (len(cards), total_text(cards), terms, SRC, DIR, first, li))

CSS = r'''<style id="ttj-v48-cgfilms">
#front #cg-films{padding:clamp(22px,4vw,44px)}
#cg-films .cgf-title{margin:0 0 .6em;max-width:30em;font-size:clamp(1.25rem,2.8vw,1.9rem);line-height:1.5;letter-spacing:.02em}
#cg-films .nw{display:inline-block}
#cg-films .cgf-lead,#cg-films .cgf-term p,#cg-films .cgf-tg{word-break:auto-phrase;line-break:strict;text-wrap:pretty}
#cg-films .cgf-lead{max-width:48em;margin:0 0 20px;font-size:var(--df-fs,15px);line-height:1.95;color:var(--df-text-2)}
#cg-films .cgf-terms{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(10px,1.6vw,16px);margin:0 0 8px}
#cg-films .cgf-term{margin:0;padding:14px 16px 12px;border:1px solid var(--df-line);border-radius:var(--df-radius-sm,6px);background:rgba(0,255,133,.03)}
#cg-films .cgf-term h3{margin:0 0 6px;font-size:15px;letter-spacing:.04em;color:#c9ffe4}
#cg-films .cgf-term p{margin:0;font-size:13.5px;line-height:1.85;color:var(--df-text-2)}
#cg-films .cgf-term .cgf-org{margin-top:6px;padding-top:6px;border-top:1px dashed var(--df-line);font-size:12.5px;line-height:1.75;color:var(--df-text-dim)}
#cg-films .cgf-src{margin:0 0 22px;font-size:12px;line-height:1.8;color:var(--df-text-dim)}
#cg-films .cgf-src a,#cg-films .cgf-more a{color:#7cffbe}
#cg-films .cgf-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px;margin:0 0 14px}
#cg-films .cgf-note{font-size:12.5px;color:var(--df-text-dim)}
#cg-films .cgf-grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(8px,1.2vw,14px)}
#cg-films .cgf-card,#cg-strip .cgs-card{position:relative;display:grid;align-content:start;gap:3px;height:100%;border:1px solid var(--df-line);border-radius:var(--df-radius-sm,6px);background:rgba(0,255,133,.03);text-decoration:none;color:var(--df-text,#e6f5ec);overflow:hidden;transition:border-color .15s,background .15s}
#cg-films .cgf-card:hover,#cg-films .cgf-card:focus-visible,#cg-strip .cgs-card:hover,#cg-strip .cgs-card:focus-visible{border-color:#7cffbe;background:rgba(0,255,133,.09)}
#cg-films .cgf-card:focus-visible,#cg-strip .cgs-card:focus-visible{outline:2px solid #00ff85;outline-offset:2px}
.cgf-ph{position:relative;display:block;aspect-ratio:16/9;background:#03100b;border-bottom:1px solid var(--df-line);overflow:hidden}
.cgf-ph img{display:block;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .3s}
.cgf-ph img.on{opacity:1}
.cgf-pl{position:absolute;left:8px;bottom:7px;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:11px;background:rgba(2,8,6,.72);border:1px solid var(--df-line);color:#c9ffe4}
.cgf-ph em{position:absolute;right:7px;bottom:7px;padding:1px 6px;font-style:normal;font-family:var(--df-font-mono,monospace);font-size:11px;background:rgba(2,8,6,.72);border:1px solid var(--df-line);color:#c9ffe4}
#cg-films .cgf-no{padding:6px 12px 0;font-family:var(--df-font-mono,monospace);font-size:11.5px;letter-spacing:.14em;color:#7cffbe}
#cg-films .cgf-card b{padding:0 12px;font-size:14.5px;letter-spacing:.03em}
#cg-films .cgf-tg{padding:0 12px 10px;font-size:12.5px;line-height:1.65;color:var(--df-text-dim)}
#cg-films .cgf-more{margin-top:18px;padding-top:14px;border-top:1px solid var(--df-line);scroll-margin-top:12px}
#cg-films .cgf-more p{margin:0 0 8px;font-size:13px;line-height:1.8;color:var(--df-text-2)}
#cg-films .cgf-links{display:flex;flex-wrap:wrap;gap:6px 22px}
#cg-films .cgf-back{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center}
#cg-films .cgf-back a{padding:4px 10px;border:1px solid rgba(124,255,190,.4);border-radius:3px;text-decoration:none;font-size:12.5px}
#cg-films .cgf-bonus{font-size:12.5px!important;color:var(--df-text-dim)!important}
@media (max-width:1100px){#cg-films .cgf-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:860px){#cg-films .cgf-terms{grid-template-columns:minmax(0,1fr)}}
@media (max-width:640px){
 #cg-films .cgf-title{font-size:1.08rem;letter-spacing:0}
 #cg-films .cgf-grid{grid-template-columns:minmax(0,1fr)}
 #cg-films .cgf-card{grid-template-columns:42% minmax(0,1fr);grid-template-rows:auto auto 1fr;column-gap:0;align-items:start}
 #cg-films .cgf-ph{grid-row:1/4;grid-column:1;height:100%;aspect-ratio:auto;min-height:84px;border-bottom:0;border-right:1px solid var(--df-line)}
 #cg-films .cgf-no,#cg-films .cgf-card b,#cg-films .cgf-tg{grid-column:2}
 #cg-films .cgf-no{padding-top:8px}
 #cg-films .cgf-tg{padding-bottom:8px}
 #cg-films .cgf-row .df-btn{flex:1 1 100%;text-align:center}
}
#cg-strip{margin:clamp(22px,4vw,40px) 0;padding:14px clamp(12px,2vw,18px) 16px;border:1px solid var(--df-line);border-radius:var(--df-radius-sm,6px);background:rgba(0,255,133,.025)}
#cg-strip .cgs-t{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 14px;margin:0 0 10px;font-size:13.5px;line-height:1.7;color:var(--df-text-2)}
#cg-strip .cgs-t b{font-family:var(--df-font-mono,monospace);font-weight:400;font-size:11.5px;letter-spacing:.16em;color:#7cffbe}
#cg-strip .cgs-t a{color:#7cffbe;font-size:12.5px}
#cg-strip .cgs-grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}
#cg-strip .cgs-card{gap:0;font-size:12.5px}
#cg-strip .cgs-card .cgf-pl{width:20px;height:20px;font-size:9px;left:6px;bottom:5px}
#cg-strip .cgs-card .cgf-ph em{font-size:10px;right:5px;bottom:5px}
#cg-strip .cgs-n{padding:5px 8px 6px;line-height:1.45;color:var(--df-text-2)}
#cg-strip .cgs-n i{font-style:normal;font-family:var(--df-font-mono,monospace);font-size:10.5px;letter-spacing:.1em;color:#7cffbe;margin-right:.5em}
@media (max-width:700px){
 #cg-strip .cgs-grid{display:flex;overflow-x:auto;scroll-snap-type:x proximity;gap:8px;padding-bottom:6px;-webkit-overflow-scrolling:touch}
 #cg-strip .cgs-grid>li{flex:0 0 44%;scroll-snap-align:start;min-width:0}
}
</style>
'''

JS = r'''<script>
/* 70-cg-films：ポスターを近づいたときに読む／第 11 章の前の帯 #cg-strip／昔のハッシュ（#earth-launch など）を #cg-films へ */
(function(){
'use strict';
var ST=/*@ST@*/[],DIR='ttj3d/play.html?s=',TOT='/*@TOT@*/';
var io=null;
function show(img){if(img.dataset.src){img.onload=function(){img.classList.add('on')};img.src=img.dataset.src;delete img.dataset.src;if(img.complete&&img.naturalWidth)img.classList.add('on')}}
function watch(root){
 var im=[].slice.call(root.querySelectorAll('img[data-src]'));
 if(!im.length)return;
 if(!('IntersectionObserver' in window)){addEventListener('load',function(){im.forEach(show)});return}
 if(!io)io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);show(e.target)}})},{rootMargin:'0px'});
 im.forEach(function(i){io.observe(i)});
}
function esc(t){return String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
function stripHTML(){
 return '<aside id="cg-strip" aria-label="CG の再生ページ"><p class="cgs-t"><b>CG FILMS</b><span>宇宙の章の CG（'+ST.length+'本・合計 '+TOT+'）は、音と読み上げつきの再生ページで見られる。</span><a href="#cg-films">くわしくは「CG で見る」へ ↑</a></p><ul class="cgs-grid">'
 +ST.map(function(c){return '<li><a class="cgs-card" href="'+DIR+encodeURIComponent(c.id)+'" target="_blank" rel="noopener" aria-label="'+esc(c.num+' '+c.title+'（'+c.dur+'。別のタブで開きます）')+'"><span class="cgf-ph"><img data-src="ttj3d/posters/'+c.id+'.webp" width="960" height="540" alt="" decoding="async"><i class="cgf-pl" aria-hidden="true">▶</i><em>'+esc(c.dur)+'</em></span><span class="cgs-n"><i>'+esc(c.num)+'</i>'+esc(c.title)+'</span></a></li>'}).join('')
 +'</ul></aside>';
}
var area=document.getElementById('content-area');
function mount(){
 if(!area||area.querySelector('#cg-strip'))return;
 var h=area.querySelector('h2[data-orig^="第3段階"]');if(!h)return;
 var sec=h.closest('.section');if(!sec)return;
 var ref=sec.previousElementSibling&&sec.previousElementSibling.classList.contains('ttj-part-divider')?sec.previousElementSibling:sec;
 ref.insertAdjacentHTML('beforebegin',stripHTML());
 watch(area.querySelector('#cg-strip'));
}
if(area){
 new MutationObserver(function(){if(!area.querySelector('#cg-strip')&&area.querySelector('.ttj-flow-section'))mount()}).observe(area,{childList:true});
 mount();
}
var sec0=document.getElementById('cg-films');if(sec0)watch(sec0);
var OLD=/^#(earth-launch|moon-base|moon-factory|mercury-dismantle|orbital-factory|dyson-swarm)$/;
function oldHash(){if(OLD.test(location.hash)){var el=document.getElementById('cg-films');if(el){try{history.replaceState(null,'','#cg-films')}catch(_){}el.scrollIntoView({block:'start'})}}}
addEventListener('load',function(){setTimeout(oldHash,300)});addEventListener('hashchange',oldHash);
})();
</script>
'''

def apply(s):
    if config.EMBED_SCENES:      # 旧版（埋め込みの演出つき）：何もしない
        return s
    if config.MODE != 'external':
        return s                 # 再生ページ（ttj3d/play.html）が出るのは external だけ
    import play_build
    cards = play_build.cards(config)
    assert len(cards) == 5, [c['id'] for c in cards]

    # (1) 節 #cg-films（表紙のすぐ下、導入の前）
    s = insert_before(s, '<section id="ttj-start" class="ttj-block" aria-labelledby="ttj-start-title">', section(cards), label='70-section')
    # 既存の #ttj-series（折りたたみの中）を取り除く（新しい節に吸収。id="ttj-series" は新しい節の行が持つ）
    a = '<div class="ttj-rule"></div><div id="ttj-series" class="ttj-movie-merged">'
    assert s.count(a) == 1
    i = s.index(a)
    tail = '</div></div></details>'
    j = s.index(tail, i)
    assert 'ttj-movie-bonus' in s[i:j] and 'dyson-full.html' in s[i:j] and s[i:j].count('<details') == 0
    s = s[:i] + s[j + len('</div></div>'):]
    assert s.count('id="ttj-series"') == 1
    # (2) 表紙の「旅立ち」
    s = rep(s, 'id="launch-btn" href="#earth-launch"', 'id="launch-btn" href="#cg-films"', label='70-launch')
    # (3) 2D 版の演出（96・97）を、トップでは動かさない
    s = insert_before(s, '<script data-src="themes/green/js/96-earth-launch.js">', '<script>window.__ttjNoEmbed=true</script>\n', label='70-flag')
    s = rep(s, "function mountAuto(){\n if(!area||modeOn()){teardown();return}", "function mountAuto(){\n if(!area||modeOn()||window.__ttjNoEmbed){teardown();return}", label='70-96-mount')
    s = rep(s, "(window.__ttjTocExtras=window.__ttjTocExtras||[]).push({\n id:'launch'", "if(!window.__ttjNoEmbed)(window.__ttjTocExtras=window.__ttjTocExtras||[]).push({\n id:'launch'", label='70-96-toc')
    s = rep(s, "function mount(){\n  if(area.querySelector('#moon-factory'))return;", "function mount(){\n  if(window.__ttjNoEmbed||area.querySelector('#moon-factory'))return;", label='70-97-mount')
    s = rep(s, "(window.__ttjTocExtras=window.__ttjTocExtras||[]).push({id:'moon'", "if(!window.__ttjNoEmbed)(window.__ttjTocExtras=window.__ttjTocExtras||[]).push({id:'moon'", label='70-97-toc')
    # (6) コロニーの HUD の番号
    s = rep(s, 'SCENE 03 / ORBITAL HABITAT', 'ORBITAL HABITAT', label='70-colony-hud')
    # (5) 演出ボタンの列（95）：01〜05 は再生ページへ（別タブ）、コロニーは今までどおり
    a = "var SCENES=[\n {num:'01',key:'launch'"
    assert s.count(a) == 1
    i = s.index(a); j = s.index('];', i) + 2
    items = ''
    shorts = {'earth-launch': '地球離脱', 'moon-factory': '月面基地', 'mercury-dismantle': '水星解体', 'orbital-factory': '軌道工場', 'dyson-swarm': 'ダイソン群'}
    for c in cards:
        items += " {num:'%s',key:'play-%s',href:PLAY+'%s',short:'%s',title:'演出 %s：%s（音と読み上げつき。別のタブで開く）'},\n" % (c['num'], c['id'], c['id'], shorts.get(c['id'], c['title']), c['num'], c['title'])
    new95 = ("var PLAY='ttj3d/play.html?s=';\nvar SCENES=[\n" + items +
             " {num:'↓',key:'colony',hash:'#colony',short:'宇宙コロニー',title:'宇宙コロニーの1日（この下の演出）',\n"
             " go:function(){if(window.__colony&&window.__colony.instances&&window.__colony.instances[0]){window.__colony.instances[0].goto(true);return true}return false}}\n];")
    s = s[:i] + new95 + s[j:]
    s = rep(s, """function jumpScene(idx){
 var s=SCENES[idx];if(!s)return;
 try{history.replaceState(null,'',s.hash)}catch(_){}
 if(!s.go()){
 var fallback=document.querySelector(idx===0?'#earth-launch':idx===1?'#moon-factory':'#colony');""",
        """function jumpScene(idx){
 var s=SCENES[idx];if(!s)return;
 if(s.href){window.open(s.href,'_blank','noopener');return}
 try{history.replaceState(null,'',s.hash)}catch(_){}
 if(!s.go()){
 var fallback=document.querySelector('#colony');""", label='70-95-jump')
    s = rep(s, "if(inScene&&curIdx>0){\n var ps=SCENES[curIdx-1];", "if(inScene&&curIdx>0&&!SCENES[curIdx-1].href){\n var ps=SCENES[curIdx-1];", label='70-95-prev')
    s = rep(s, " {sel:'#earth-launch .el-actions',key:'launch'},\n {sel:'#moon-factory .mf-actions',key:'moon'},\n", "", label='70-95-decorate')
    # (5) 目次（99-toc-fix.js の SCENE_ITEMS）
    s = rep(s, "    { no: '演出03', key: 'colony', hash: '#colony', title: 'SCENE 03：スペースコロニーで暮らす未来（朝→夜）',",
            "    { no: '演出', key: 'colony', hash: '#colony', title: 'スペースコロニーで暮らす未来（朝→夜）',", label='70-99-colony')
    pitems = ''
    for c in cards:
        pitems += ("    { no: '演出%s', key: 'play-%s', hash: '#cg-films', play: true, title: '%s（音と読み上げつき。別のタブで開く）',\n"
                   "      go: function(){ window.open('%s%s', '_blank', 'noopener'); return true; } },\n" % (c['num'], c['id'], c['title'], DIR, c['id']))
    s = rep(s, "  ];\n\n  var quickWrapLaidOut = false;", "  ];\n  /* 演出 01〜05 は、トップに埋め込まず、再生ページ（別タブ）へ（config.EMBED_SCENES=False） */\n  SCENE_ITEMS = [\n" + pitems + "    SCENE_ITEMS[SCENE_ITEMS.length - 1]\n  ];\n\n  var quickWrapLaidOut = false;", label='70-99-items')
    s = rep(s, "      if (s.key === 'earth-launch') return !!(document.getElementById('earth-launch') || window.__earthLaunch);", "      if (s.play) return true;\n      if (s.key === 'earth-launch') return !!(document.getElementById('earth-launch') || window.__earthLaunch);", label='70-99-avail')
    # 目次の項目を押したとき：再生ページは、押した操作の中でそのまま開く（時間をおくと、ポップアップとして止められることがある）
    s = rep(s, "              try { history.replaceState(null, '', SCENE_ITEMS[i].hash); } catch (_) {}\n              setTimeout(SCENE_ITEMS[i].go, 30);",
            "              if (SCENE_ITEMS[i].play) { SCENE_ITEMS[i].go(); break; }\n              try { history.replaceState(null, '', SCENE_ITEMS[i].hash); } catch (_) {}\n              setTimeout(SCENE_ITEMS[i].go, 30);", label='70-99-click')
    # 目次パネル（__ttjTocExtras）：01〜05 を再生ページへ
    extras = ''.join("(window.__ttjTocExtras=window.__ttjTocExtras||[]).push({id:'play-%s',title:'%s（音と読み上げつき。別のタブで開く）',order:%s,go:function(){window.open('%s%s','_blank','noopener')}});\n" % (c['id'], c['title'], i * 0.1, DIR, c['id']) for i, c in enumerate(cards))
    # 節・帯のスタイルとスクリプト（本文の最後）
    st = [dict(id=c['id'], num=c['num'], title=c['title'], dur=c['dur']) for c in cards]
    js = JS.replace('/*@ST@*/[]', json.dumps(st, ensure_ascii=False, separators=(',', ':'))).replace('/*@TOT@*/', total_text(cards))
    js = js.replace("var io=null;", extras + "var io=null;", 1)
    s = insert_before(s, '</body>', CSS + js, label='70-tail')
    return s
