#!/usr/bin/env python3
"""v48 の画面写真（目で確かめる用）。python3 -I tests/shots_v48.py [--out DIR] [--round N]
 トップ：表紙→CG の節、節の全体、帯（埋め込みを外した場所）、再生ページの一覧、「次の演出へ」。1280 と 390。"""
import argparse, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser(); ap.add_argument('--out', default='/home/claude/site-out-shots/v48'); ap.add_argument('--round', default='r1'); ap.add_argument('--only', default='')
a = ap.parse_args(); OUT = Path(a.out); OUT.mkdir(parents=True, exist_ok=True)
IDX = HERE / 'out' / 'index.html'; PLAY = HERE / 'out' / 'ttj3d' / 'play.html'
MOCK = r'''(function(){function U(t){this.text=t}window.SpeechSynthesisUtterance=U;Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{speaking:false,getVoices:function(){return[]},addEventListener:function(){},speak:function(){},cancel:function(){}}})})();'''
def page(pw, vw, vh):
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=1); p = c.new_page()
    p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(('file:', 'data:', 'blob:')) else r.abort())
    p.add_init_script(MOCK); return b, p
def shot(p, name, **k):
    f = OUT / f'{a.round}-{name}.png'; p.screenshot(path=str(f), timeout=120000, **k); print(f); sys.stdout.flush()
with sync_playwright() as pw:
    for vw, vh, tag in ((1280, 800, 'pc'), (390, 844, 'sp')):
        if a.only and a.only not in tag: continue
        b, p = page(pw, vw, vh)
        p.goto('file://' + str(IDX), wait_until='load', timeout=180000)
        p.wait_for_timeout(4000)
        # 表紙の下から CG の節へ
        p.evaluate("document.getElementById('cg-films').scrollIntoView({block:'start'})"); p.wait_for_timeout(1500)
        p.evaluate("window.scrollBy(0,-Math.round(innerHeight*0.45))"); p.wait_for_timeout(1200)
        shot(p, f'{tag}-1-cover-to-cg')
        p.evaluate("document.getElementById('cg-films').scrollIntoView({block:'start'})"); p.wait_for_timeout(1500)
        shot(p, f'{tag}-2-cg-top')
        r = p.evaluate("(()=>{var r=document.getElementById('cg-films').getBoundingClientRect();return {y:r.top+scrollY,h:r.height}})()")
        # 節の全体（高さ分の窓で）
        p.set_viewport_size({'width': vw, 'height': min(int(r['h']) + 40, 3200)}); p.wait_for_timeout(1500)
        p.evaluate("document.getElementById('cg-films').scrollIntoView({block:'start'})"); p.wait_for_timeout(2500)
        shot(p, f'{tag}-3-cg-whole')
        p.set_viewport_size({'width': vw, 'height': vh}); p.wait_for_timeout(500)
        # 帯
        p.evaluate("var e=document.getElementById('cg-strip');if(e)e.scrollIntoView({block:'center'})"); p.wait_for_timeout(2500)
        shot(p, f'{tag}-4-strip')
        b.close()
        b, p = page(pw, vw, vh)
        p.goto('file://' + str(PLAY), wait_until='load', timeout=120000); p.wait_for_timeout(2500)
        shot(p, f'{tag}-5-playlist', full_page=True)
        b.close()
        b, p = page(pw, vw, vh)
        p.goto('file://' + str(PLAY) + '?s=earth-launch', wait_until='load', timeout=120000)
        p.wait_for_function("window.__play&&window.__play.mode!=='loading'", timeout=150000, polling=300); p.wait_for_timeout(500)
        p.evaluate("window.__play.seek(window.__play.D-0.2)"); p.evaluate("window.__play.play&&window.__play.play()"); p.wait_for_timeout(2500)
        shot(p, f'{tag}-6-end-next')
        b.close()
