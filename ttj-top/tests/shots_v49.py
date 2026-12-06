#!/usr/bin/env python3
"""v49 の画面写真。python3 -I tests/shots_v49.py [--file out-v49/index.html] [--out DIR] [--round r1] [--only cover,cg,...]
面：cover（表紙）／cg（CG の節）／howto（読み方・コース）／toc（全22章の目次）／ch1（第1章を閉じた状態）／ch11（第11章の冒頭を開いた状態）／after22（第22章の後ろ）／drawer（章の目次の引き出し）／menu（館内図）
幅 1280 と 390。表紙は冒頭の演出を省いた状態（動きを減らす設定）で撮る。"""
import argparse, sys
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser()
ap.add_argument('--file', default=str(HERE / 'out-v49' / 'index.html')); ap.add_argument('--out', default='/home/claude/site-out-shots/v49')
ap.add_argument('--round', default='r1'); ap.add_argument('--only', default='')
a = ap.parse_args(); OUT = Path(a.out); OUT.mkdir(parents=True, exist_ok=True); IDX = Path(a.file).resolve()
only = [x for x in a.only.split(',') if x]
MOCK = r'''(function(){function U(t){this.text=t}window.SpeechSynthesisUtterance=U;Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{speaking:false,getVoices:function(){return[]},addEventListener:function(){},speak:function(){},cancel:function(){}}})})();'''
def want(k): return not only or k in only
def new(pw, vw, vh, reduced=True):
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=1, reduced_motion='reduce' if reduced else 'no-preference')
    c.add_init_script(MOCK); p = c.new_page(); errs = []
    p.on('pageerror', lambda e: errs.append(str(e)[:200]))
    p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(('file:', 'data:', 'blob:')) else r.abort())
    p.goto('file://' + str(IDX), wait_until='load', timeout=180000); p.wait_for_timeout(3500)
    return b, p, errs
def shot(p, vw, name, **k):
    f = OUT / f'{a.round}-{vw}-{name}.png'; p.screenshot(path=str(f), timeout=120000, **k); print(f); sys.stdout.flush()
def openchap(p, no):
    p.evaluate("(n)=>{var s=document.getElementById('ttj-report-section-'+n);if(!s)return;var h=s.querySelector('h2.accordion-header');if(h&&h.getAttribute('aria-expanded')!=='true')h.click()}", no)
    p.wait_for_timeout(1200)
with sync_playwright() as pw:
    for vw, vh in ((1280, 800), (390, 844)):
        b, p, errs = new(pw, vw, vh)
        if want('cover'):
            shot(p, vw, 'cover')
            p.evaluate("window.scrollBy(0, 380)"); p.wait_for_timeout(1200); shot(p, vw, 'cover-scrolled')
            p.evaluate("window.scrollBy(0, 380)"); p.wait_for_timeout(1200); shot(p, vw, 'cover-scrolled2')
            p.evaluate("window.scrollTo(0, 0)"); p.wait_for_timeout(600)
        if want('cg'):
            p.evaluate("document.getElementById('cg-films').scrollIntoView({block:'start'})"); p.wait_for_timeout(1800)
            r = p.evaluate("(()=>{var r=document.getElementById('cg-films').getBoundingClientRect();return Math.round(r.height)})()")
            p.set_viewport_size({'width': vw, 'height': min(r + 40, 3000)}); p.wait_for_timeout(1500)
            p.evaluate("document.getElementById('cg-films').scrollIntoView({block:'start'})"); p.wait_for_timeout(2500)
            shot(p, vw, 'cg'); p.set_viewport_size({'width': vw, 'height': vh}); p.wait_for_timeout(500)
        if want('howto'):
            p.evaluate("document.getElementById('ttj-start').scrollIntoView({block:'start'})"); p.wait_for_timeout(1500)
            r = p.evaluate("(()=>{var a=document.getElementById('ttj-start').getBoundingClientRect(),b=(document.getElementById('ttj-howto')||document.getElementById('ttj-structure')).getBoundingClientRect();return Math.round(b.bottom-a.top)})()")
            p.set_viewport_size({'width': vw, 'height': min(max(r, vh), 3600)}); p.wait_for_timeout(1500)
            p.evaluate("document.getElementById('ttj-start').scrollIntoView({block:'start'})"); p.wait_for_timeout(2500)
            shot(p, vw, 'howto'); p.set_viewport_size({'width': vw, 'height': vh}); p.wait_for_timeout(500)
        if want('toc'):
            p.evaluate("document.getElementById('ttj-toc').scrollIntoView({block:'start'})"); p.wait_for_timeout(1800)
            shot(p, vw, 'toc')
            r = p.evaluate("Math.round(document.getElementById('ttj-toc').getBoundingClientRect().height)")
            p.set_viewport_size({'width': vw, 'height': min(r + 60, 3600)}); p.wait_for_timeout(1500)
            p.evaluate("document.getElementById('ttj-toc').scrollIntoView({block:'start'})"); p.wait_for_timeout(2500)
            shot(p, vw, 'toc-whole'); p.set_viewport_size({'width': vw, 'height': vh}); p.wait_for_timeout(500)
        if want('ch1'):
            p.evaluate("var e=document.getElementById('ttj-report-section-6');e.scrollIntoView({block:'start'})"); p.wait_for_timeout(1500)
            shot(p, vw, 'ch1-closed')
            p.evaluate("var e=document.getElementById('ttj-report-section-6');e.scrollIntoView({block:'start'});window.scrollBy(0,-120)"); p.wait_for_timeout(800)
            r = p.evaluate("(()=>{var s=document.querySelector('#content-area .section');return Math.round(s.getBoundingClientRect().height)})()")
            p.set_viewport_size({'width': vw, 'height': min(max(r * 3 + 80, vh), 3000)}); p.wait_for_timeout(800)
            p.evaluate("document.getElementById('ttj-report-section-6').scrollIntoView({block:'start'})"); p.wait_for_timeout(1500)
            shot(p, vw, 'ch1-closed-3chapters'); p.set_viewport_size({'width': vw, 'height': vh})
        if want('ch11'):
            openchap(p, 10)
            p.evaluate("var e=document.getElementById('ttj-report-section-10');e.scrollIntoView({block:'start'})"); p.wait_for_timeout(1500)
            shot(p, vw, 'ch11-open')
            p.evaluate("var e=document.getElementById('ttj-report-section-10');window.scrollBy(0,520)"); p.wait_for_timeout(1000)
            shot(p, vw, 'ch11-open-2')
        if want('after22'):
            p.evaluate("var e=document.getElementById('god-gate');e.scrollIntoView({block:'end'});window.scrollBy(0,600)"); p.wait_for_timeout(1500)
            shot(p, vw, 'after22-gate')
            p.evaluate("var e=document.getElementById('ttj-after');if(e)e.scrollIntoView({block:'start'})"); p.wait_for_timeout(1500)
            shot(p, vw, 'after22-art')
        if want('drawer'):
            p.evaluate("document.querySelector('.ttj-reading-dock a[href=\"#ttj-toc\"]').click()"); p.wait_for_timeout(1500)
            shot(p, vw, 'drawer')
            p.evaluate("(()=>{var d=document.querySelector('dialog[open]');if(d)d.close()})()")
        if want('menu'):
            p.evaluate("document.getElementById('sn-menu-btn').click()"); p.wait_for_timeout(1200)
            shot(p, vw, 'menu')
        print('errors', vw, errs); b.close()
