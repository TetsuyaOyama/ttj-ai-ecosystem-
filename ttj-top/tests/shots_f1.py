#!/usr/bin/env python3
"""v49 査読反映後の写真（f1-）。python3 -I tests/shots_f1.py"""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).resolve().parent.parent
IDX = HERE / 'out-v49' / 'index.html'; OUT = Path('/home/claude/site-out-shots/v49'); OUT.mkdir(parents=True, exist_ok=True)

def new(pw, vw, vh):
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': vw, 'height': vh}, reduced_motion='reduce'); p = c.new_page(); errs = []
    p.on('pageerror', lambda e: errs.append(str(e)[:150]))
    p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(('file:', 'data:', 'blob:')) else r.abort())
    p.goto('file://' + str(IDX), wait_until='load', timeout=180000); p.wait_for_timeout(5000); return b, p, errs

def shot(p, name): p.screenshot(path=str(OUT / ('f1-' + name + '.png'))); print('saved', name)

with sync_playwright() as pw:
    for vw, vh in ((1280, 800), (390, 844)):
        b, p, errs = new(pw, vw, vh)
        shot(p, '%d-cover' % vw)
        if vw == 390:
            p.evaluate("document.getElementById('cg-films').scrollIntoView({block:'start'})"); p.wait_for_timeout(1500)
            r = p.evaluate("Math.round(document.getElementById('cg-films').getBoundingClientRect().height)")
            p.set_viewport_size({'width': vw, 'height': min(r + 40, 3000)}); p.wait_for_timeout(1500)
            p.evaluate("document.getElementById('cg-films').scrollIntoView({block:'start'})"); p.wait_for_timeout(2500)
            shot(p, '390-cg'); p.set_viewport_size({'width': vw, 'height': vh}); p.wait_for_timeout(500)
        if vw == 1280:
            p.evaluate("document.getElementById('ttj-start').scrollIntoView({block:'start'})"); p.wait_for_timeout(1500)
            r = p.evaluate("(()=>{var a=document.getElementById('ttj-start').getBoundingClientRect(),b=(document.getElementById('ttj-howto')||document.getElementById('ttj-structure')).getBoundingClientRect();return Math.round(b.bottom-a.top+60)})()")
            p.set_viewport_size({'width': vw, 'height': min(max(r, vh), 3600)}); p.wait_for_timeout(1500)
            p.evaluate("document.getElementById('ttj-start').scrollIntoView({block:'start'})"); p.wait_for_timeout(2500)
            shot(p, '1280-howto'); p.set_viewport_size({'width': vw, 'height': vh}); p.wait_for_timeout(500)
        # 目次から第 6 部へ
        p.evaluate("scrollTo(0,0)"); p.wait_for_timeout(500)
        ok = p.evaluate("(()=>{var a=[].filter.call(document.querySelectorAll('a[data-ttj-go=\"accel\"]'),function(e){return /06/.test(e.textContent)})[0];if(!a)return false;a.click();return true})()"); p.wait_for_timeout(3000)
        print('part6 link', ok, p.evaluate("Math.round(document.getElementById('ttj-report-section-18').getBoundingClientRect().top)"))
        shot(p, '%d-part6' % vw)
        if vw == 390:
            p.evaluate("scrollTo(0,0)"); p.wait_for_timeout(500)
            p.evaluate("document.querySelector('.ttj-reading-dock a[href=\"#ttj-toc\"]').click()"); p.wait_for_timeout(1500)
            p.evaluate("(()=>{var d=document.querySelector('dialog[open]');var it=d.querySelector('[data-chtoc-key=\"rsa-2026\"]');it.scrollIntoView({block:'center'})})()"); p.wait_for_timeout(800)
            shot(p, '390-drawer')
        if vw == 1280:
            p.evaluate("scrollTo(0,0)"); p.wait_for_timeout(500)
            p.evaluate("(()=>{var h=document.querySelector('#ttj-report-section-21 .accordion-header');h.scrollIntoView({block:'start'});h.click()})()"); p.wait_for_timeout(2500)
            shot(p, '1280-ch22-open')
            p.evaluate("(()=>{var e=document.querySelector('#ttj-report-section-21 .ttj26-source');e.scrollIntoView({block:'center'})})()"); p.wait_for_timeout(1200)
            shot(p, '1280-ch22-sources')
        print('errors', vw, errs); b.close()
