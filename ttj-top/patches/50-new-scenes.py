"""50: 演出 03「水星解体」・04「軌道工場」・05「ダイソンスウォーム」（3D 専用）と、演出ボタンの 6 本化。
 (1) 3D 専用の枠 host3d（CSS・JS）と、2 つのシーン、共有の部品を、98-colony.js の直前（＝演出 02 の <script> の後ろ）に置く。
     枠は #moon-factory の直後に差し込まれる（MutationObserver。演出 02 が無いモードでは出ない）。
 (2) 95-hero-scene-nav.js：SCENES を 5 つ（01 地球離脱／02 月面基地／03 水星解体／04 ダイソン群／05 宇宙コロニー）に。枠の中の列にも 03・04 を足す。
 (3) 99-toc-fix.js：目次の SCENES の群に 03・04 を足し、コロニーを 05 に。98-colony.js の HUD の「SCENE 03」を「SCENE 05」に。
 パッチ 40（演出 02 の 3D 化）とは、目印も書き換え先も重ならない（40 は 97-moon-factory.js の中だけ。50 は 98-colony.js の直前、95、99、98 の 1 行）。 """
import config
from helpers import rep, insert_before
ANCHOR = '<script data-src="themes/green/js/98-colony.js">'

def apply(s):
    if not config.EMBED_SCENES:      # 埋め込みの演出を外すビルド（既定）。トップページに 3D のコードを入れない（config.py の EMBED_SCENES）
        return s
    # 枠（host3d）と、各枠の定義（cfg）は、どちらのモードでも index.html に入る。演出本体（dyson-common / mercury / dyson）は inline のときだけ。
    add = '<style id="ttj3d-host-css">\n' + config.read('host3d.css') + '\n</style>\n'
    add += '<script id="ttj3d-host">\n' + config.read('host3d.js') + '\n</script>\n'
    for sc in config.SCENES:
        if sc['cfg']:
            add += '<script id="ttj3d-cfg-%s">\n' % sc['id'] + config.read(sc['cfg']) + '\n</script>\n'
    for k in ('dyson-common', 'mercury', 'orbital-factory', 'dyson'):
        add += config.inline_tag(k)
    s = insert_before(s, ANCHOR, add, label='50-scenes')
    # --- 演出ボタン（95-hero-scene-nav.js） ---
    s = rep(s, " {num:'03',key:'colony',hash:'#colony',short:'宇宙コロニー',title:'演出 03：スペースコロニーの1日',",
        " {num:'03',key:'mercury',hash:'#mercury-dismantle',short:'水星解体',title:'演出 03：水星解体',\n"
        " go:function(){if(window.__mercury&&window.__mercury.goto){window.__mercury.goto(true);return true}return false}},\n"
        " {num:'04',key:'orbital',hash:'#orbital-factory',short:'軌道工場',title:'演出 04：軌道工場',\n"
        " go:function(){if(window.__orbital&&window.__orbital.goto){window.__orbital.goto(true);return true}return false}},\n"
        " {num:'05',key:'dyson',hash:'#dyson-swarm',short:'ダイソン群',title:'演出 05：ダイソンスウォーム',\n"
        " go:function(){if(window.__dyson&&window.__dyson.goto){window.__dyson.goto(true);return true}return false}},\n"
        " {num:'06',key:'colony',hash:'#colony',short:'宇宙コロニー',title:'演出 06：スペースコロニーの1日',", label='50-nav-scenes')
    s = rep(s, "var fallback=document.querySelector(idx===0?'#earth-launch':idx===1?'#moon-factory':'#colony');",
        "var fallback=document.querySelector(['#earth-launch','#moon-factory','#mercury-dismantle','#orbital-factory','#dyson-swarm','#colony'][idx]);", label='50-nav-fallback')
    s = rep(s, " {sel:'#moon-factory .mf-actions',key:'moon'},\n",
        " {sel:'#moon-factory .mf-actions',key:'moon'},\n {sel:'#mercury-dismantle .t3-actions',key:'mercury'},\n {sel:'#orbital-factory .t3-actions',key:'orbital'},\n {sel:'#dyson-swarm .t3-actions',key:'dyson'},\n", label='50-nav-decorate')
    # --- 目次（99-toc-fix.js）の SCENES の群 ---
    s = rep(s, "    { no: '演出03', key: 'colony', hash: '#colony', title: 'SCENE 03：スペースコロニーで暮らす未来（朝→夜）',",
        "    { no: '演出03', key: 'mercury-dismantle', hash: '#mercury-dismantle', title: 'SCENE 03：水星解体 — 採掘・荷にする・電磁射出・自己複製',\n"
        "      go: function(){\n"
        "        if (window.__mercury && typeof window.__mercury.goto === 'function') { window.__mercury.goto(true); return true; }\n"
        "        var el = document.getElementById('mercury-dismantle');\n"
        "        if (el) { scrollToElement(el, 'center'); return true; }\n"
        "        return false;\n"
        "      }\n"
        "    },\n"
        "    { no: '演出04', key: 'orbital-factory', hash: '#orbital-factory', title: 'SCENE 04：軌道工場 — 荷を受け、溶かし、パネルに組んで出荷',\n"
        "      go: function(){\n"
        "        if (window.__orbital && typeof window.__orbital.goto === 'function') { window.__orbital.goto(true); return true; }\n"
        "        var el = document.getElementById('orbital-factory');\n"
        "        if (el) { scrollToElement(el, 'center'); return true; }\n"
        "        return false;\n"
        "      }\n"
        "    },\n"
        "    { no: '演出05', key: 'dyson-swarm', hash: '#dyson-swarm', title: 'SCENE 05：ダイソンスウォーム — パネルの増殖と送電',\n"
        "      go: function(){\n"
        "        if (window.__dyson && typeof window.__dyson.goto === 'function') { window.__dyson.goto(true); return true; }\n"
        "        var el = document.getElementById('dyson-swarm');\n"
        "        if (el) { scrollToElement(el, 'center'); return true; }\n"
        "        return false;\n"
        "      }\n"
        "    },\n"
        "    { no: '演出06', key: 'colony', hash: '#colony', title: 'SCENE 06：スペースコロニーで暮らす未来（朝→夜）',", label='50-toc-items')
    s = rep(s, "      if (s.key === 'colony') return !!(document.getElementById('colony') || window.__colony);",
        "      if (s.key === 'mercury-dismantle') return !!(document.getElementById('mercury-dismantle') || window.__mercury);\n"
        "      if (s.key === 'orbital-factory') return !!(document.getElementById('orbital-factory') || window.__orbital);\n"
        "      if (s.key === 'dyson-swarm') return !!(document.getElementById('dyson-swarm') || window.__dyson);\n"
        "      if (s.key === 'colony') return !!(document.getElementById('colony') || window.__colony);", label='50-toc-filter')
    s = rep(s, 'SCENE 03 / ORBITAL HABITAT', 'SCENE 06 / ORBITAL HABITAT', label='50-col-hud')
    return s
