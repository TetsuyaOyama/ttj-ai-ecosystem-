"""82: v49 CG の節（#cg-films）と、CG と宇宙の章の両方向の導線（SPEC-v49 提案 5・6・27・23、食い違い 6・21・23）。
 ・見出しを「5 本の CG で見る：…（約 6 分）」に。順：リード文 →「▶ 最初から順に見る」→ サムネイル 5 枚（印つき）→ 印の凡例 1 行 → 定義カード 3 枚（スマホは折りたたみ）。
 ・サムネイルの印は、台本（script-*.js の stages）と枠の定義（cfg-*.js の label の mark）に出る印のうち、回数の多い上位 1〜2 個（組み立て時に数える）。
 ・出典：Kardashev（1964）の原論文を主に、Wikipedia は「参考」。太陽の出力は約 3.8×10²⁶ W にそろえる。「実写版」→「映像版」。
 ・CG 側：「考証の根拠」の行。章側：第 11・12・13 章の冒頭に「▶ この章を CG で見る」（ttj3d/play.html?s=<id>）。"""
import os, re
from helpers import rep, insert_before

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, 'data')
ORDER = ['実機あり', '研究段階', '構想', '可視化']
FILMS = [  # id, 番号, 題, 所要
    ('earth-launch', '01', '地球離脱', '約50秒', '約 50 秒', 'script-earth-launch.js', None),
    ('moon-factory', '02', '月面基地', '約1分10秒', '約 1 分 10 秒', 'script-moon-factory.js', None),
    ('mercury-dismantle', '03', '水星解体', '約1分5秒', '約 1 分 5 秒', 'script-mercury.js', 'cfg-mercury.js'),
    ('orbital-factory', '04', '軌道工場', '約1分35秒', '約 1 分 35 秒', 'script-orbital-factory.js', 'cfg-orbital-factory.js'),
    ('dyson-swarm', '05', 'ダイソンスウォーム', '約1分10秒', '約 1 分 10 秒', 'script-dyson.js', 'cfg-dyson.js'),
]


def marks_of(script, cfg):
    """台本の stages の印と、枠の定義の label の mark を数え、回数の多い順（同数は 実機あり→研究段階→構想→可視化）に上位 2 個。"""
    cnt = dict.fromkeys(ORDER, 0)
    for fn in (script, cfg):
        if not fn: continue
        for line in open(os.path.join(DATA, fn), encoding='utf-8').read().split('\n'):
            if 'stages:' in line:
                for m in re.finditer(r"\[\s*[\d.]+\s*,\s*['\"][^'\"]*['\"]\s*,\s*['\"]([^'\"]+)['\"]\s*\]", line):
                    if m.group(1) in cnt: cnt[m.group(1)] += 1
            for m in re.finditer(r"mark:\s*['\"]([^'\"]+)['\"]", line):
                if m.group(1) in cnt: cnt[m.group(1)] += 1
    top = sorted([k for k in ORDER if cnt[k] > 0], key=lambda k: (-cnt[k], ORDER.index(k)))[:2]
    return top, cnt


LEGEND = ('<p class="cgf-legend"><b>名札の印：</b>'
          '<span class="cgf-bd" data-b="実機あり">【実機あり】</span>同じ仕組みが、実際の宇宙機ですでに使われている（この絵の大きさのものは無い）／'
          '<span class="cgf-bd" data-b="研究段階">【研究段階】</span>実験や小さな試作まで／'
          '<span class="cgf-bd" data-b="構想">【構想】</span>まだ実現していない考え／'
          '<span class="cgf-bd" data-b="可視化">【可視化】</span>本当は目に見えないものを、説明のために色や線で見せている。宇宙の場面の音は演出です（宇宙には空気が無く、音は伝わりません）。</p>')

BASIS = ('<p class="cgf-basis"><span>考証の根拠：</span>'
         '01 地球離脱・03 水星解体・04 軌道工場 → <a href="#ttj-report-section-10" data-ttj-go="space">第11章</a>（輸送費、軌道上の工場、水星の解体の試算）／'
         '02 月面基地 → <a href="#ttj-report-section-5" data-ttj-go="space-now">第12章</a>（現地で作るものと、地球から運ぶもの）／'
         '05 ダイソンスウォーム → <a href="#ttj-report-section-11" data-ttj-go="civilization-lab">第13章</a>（文明のエネルギーの階段）</p>')

CSS = r'''<style id="ttj-v49-cg">
#cg-films .cgf-legend{margin:12px 0 4px;font-size:13.5px;line-height:1.85;color:var(--df-text-2,#9ec2b0)}
#cg-films .cgf-legend b{color:var(--df-text,#e6fff2);font-weight:600}
#cg-films .cgf-bd{font-style:normal;font-weight:600;white-space:nowrap}
#cg-films .cgf-bd[data-b="実機あり"]{color:#00ff85}
#cg-films .cgf-bd[data-b="研究段階"]{color:#2fe6c8}
#cg-films .cgf-bd[data-b="構想"]{color:#ffc247}
#cg-films .cgf-bd[data-b="可視化"]{color:#b4c4bc}
#cg-films .cgf-bds{display:flex;flex-wrap:wrap;gap:2px 8px;padding:0 12px 10px;font-size:12px;line-height:1.5}
@media (max-width:640px){
 #cg-films .cgf-card{grid-template-rows:auto auto auto 1fr}
 #cg-films .cgf-ph{grid-row:1/5}
 #cg-films .cgf-bds{grid-column:2;padding:0 12px 8px}
}
#cg-films .cgf-terms-fold{margin:16px 0 0}
#cg-films .cgf-terms-fold>summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-size:14px;color:var(--df-text,#e6fff2);list-style:revert}
#cg-films .cgf-terms-fold>summary::after{content:"－";margin-left:auto;font-family:var(--df-font-mono,monospace);color:var(--df-sun,#7cffbe)}
#cg-films .cgf-terms-fold:not([open])>summary::after{content:"＋"}
#cg-films .cgf-terms-fold>.cgf-terms{margin-top:6px}
#cg-films .cgf-basis{margin:10px 0 6px;font-size:14px;line-height:1.9;color:var(--df-text-2,#9ec2b0)}
#cg-films .cgf-basis>span{color:var(--df-text,#e6fff2)}
#cg-films .cgf-basis a{color:var(--df-sun,#7cffbe)}
.ttj-flow-context .ttj-cg-link{margin:8px 0 0;font-size:14px;line-height:1.9}
.ttj-flow-context .ttj-cg-link a{color:var(--df-sun,#7cffbe);white-space:nowrap}
</style>
'''


def section_edit(sec):
    # 見出し
    sec = rep(sec, '<h2 id="cg-films-title" class="cgf-title"><span class="nw">ダイソンスウォーム、</span><span class="nw">カルダシェフ・スケール タイプII、</span><span class="nw">太陽系種 —— とは？</span></h2>',
              '<h2 id="cg-films-title" class="cgf-title"><span class="nw">5 本の CG で見る：</span><span class="nw">地球を発ち、</span><span class="nw">太陽のまわりに発電パネルの群れを</span><span class="nw">広げるまで（約 6 分）</span></h2>', label='82-h2')
    # 部品に切る
    i_terms = sec.index('<div class="cgf-terms">'); i_src = sec.index('<p class="cgf-src">'); i_row = sec.index('<div class="cgf-row">')
    i_grid = sec.index('<ul class="cgf-grid">'); i_more = sec.index('<div id="ttj-series" class="cgf-more">')
    assert i_terms < i_src < i_row < i_grid < i_more, 'CG の節の並びが想定と違う'
    head, terms, src, row, grid, more = sec[:i_terms], sec[i_terms:i_src], sec[i_src:i_row], sec[i_row:i_grid], sec[i_grid:i_more], sec[i_more:]
    # 太陽の出力
    terms = rep(terms, '太陽なら約4×10<sup>26</sup> W', '太陽なら約3.8×10<sup>26</sup> W', label='82-sun')
    # 出典：原論文を主に、Wikipedia は参考
    src = rep(src, '／<a href="https://en.wikipedia.org/wiki/Kardashev_scale" target="_blank" rel="noopener">Wikipedia「Kardashev scale」</a>',
              '／<a href="https://articles.adsabs.harvard.edu/pdf/1964SvA.....8..217K" target="_blank" rel="noopener">N. S. Kardashev「Transmission of Information by Extraterrestrial Civilizations」（1964、原論文）</a>'
              '／参考：<a href="https://en.wikipedia.org/wiki/Kardashev_scale" target="_blank" rel="noopener">Wikipedia「Kardashev scale」</a>', label='82-src')
    # サムネイルの印
    for fid, no, name, dur, durj, script, cfg in FILMS:
        top, cnt = marks_of(script, cfg)
        assert top, f'印が見つからない: {fid}'
        bds = '<span class="cgf-bds" aria-hidden="true">' + ''.join('<i class="cgf-bd" data-b="%s">【%s】</i>' % (k, k) for k in top) + '</span>'
        al = '%s %s（%s。別のタブで開きます）' % (no, name, dur)
        grid = rep(grid, 'aria-label="%s"' % al, 'aria-label="%s。名札の印：%s"' % (al, '、'.join(top)), label='82-al-' + fid)
        # カード末尾（その本の cgf-tg の直後）へ
        m = re.search(r'(href="ttj3d/play\.html\?s=%s"[^>]*>.*?<span class="cgf-tg">[^<]*</span>)(</a>)' % re.escape(fid), grid, flags=re.S)
        assert m, f'カードが見つからない: {fid}'
        grid = grid[:m.end(1)] + bds + grid[m.end(1):]
        print(f'[82] 印 {fid}: {top} {cnt}')
    # 再構成：リード →「最初から順に見る」→ サムネイル → 凡例 → 定義カード（折りたたみ）→ 出典 → もう一つ
    fold = ('<details class="cgf-terms-fold" open><summary>CG に出てくる 3 つの言葉</summary>' + terms + '</details>'
            '<script>(function(){var d=document.querySelector("#cg-films .cgf-terms-fold");if(d&&window.matchMedia&&matchMedia("(max-width:700px)").matches)d.open=false})();</script>')
    # もう一つの部分：考証の根拠・おまけ
    more = rep(more, '<p class="cgf-back">', BASIS + '<p class="cgf-back">', label='82-basis')
    more = rep(more, 'おまけ：実写版「7つのブレーキ」', 'おまけ：映像版「7つのブレーキ」', label='82-bonus')
    return head + row + grid + LEGEND + fold + src + more


def apply(s):
    i = s.index('<section id="cg-films"'); j = s.index('</section>', i) + len('</section>')
    assert s.count('<section id="cg-films"') == 1
    s = s[:i] + section_edit(s[i:j]) + s[j:]
    # ---- 章側：第 11・12・13 章の冒頭に「この章を CG で見る」 ----
    def link(fid, label):
        return '<a href="ttj3d/play.html?s=%s" target="_blank" rel="noopener">%s</a>' % (fid, label)
    cg = {
        'space': [('earth-launch', '01 地球離脱（約 50 秒）'), ('mercury-dismantle', '03 水星解体（約 1 分 5 秒）'), ('orbital-factory', '04 軌道工場（約 1 分 35 秒）')],
        'space-now': [('moon-factory', '02 月面基地（約 1 分 10 秒）')],
        'civilization-lab': [('dyson-swarm', '05 ダイソンスウォーム（約 1 分 10 秒）')],
    }
    def jsstr(h):  # JS のダブルクォート文字列にする
        return '"' + h.replace('\\', '\\\\').replace('"', '\\"') + '"'
    js = 'window.TTJ_V49=window.TTJ_V49||{};\nTTJ_V49.cg={' + ','.join(
        '"%s":%s' % (k, jsstr('<p class="ttj-cg-link">▶ この章を CG で見る：' + '／'.join(link(a_, b_) for a_, b_ in v) + '</p>')) for k, v in cg.items()) + '};\n'
    s = insert_before(s, 'function ttjChapterHTML(d,index){', js, label='82-js')
    s = rep(s, "'+terms+'</div><details><summary>原題・版の位置づけ</summary>", "'+terms+'</div>'+((window.TTJ_V49&&TTJ_V49.cg&&TTJ_V49.cg[f.key])||'')+'<details><summary>原題・版の位置づけ</summary>", label='82-ctx')
    s = insert_before(s, '</body>', CSS, label='82-css')
    return s
