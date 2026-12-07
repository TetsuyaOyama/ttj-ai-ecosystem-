#!/usr/bin/env python3
"""ヘッダー右上の 2 つのボタンの見た目を測って写す。python3 -I tests/shot_header.py out-v51/index.html"""
import pathlib, sys
from playwright.sync_api import sync_playwright

f = pathlib.Path(sys.argv[1]).resolve().as_uri()
out = pathlib.Path('/home/claude/site-out-shots/v51'); out.mkdir(parents=True, exist_ok=True)
JS = """(()=>{const g=e=>{if(!e)return null;const s=getComputedStyle(e);return {text:e.textContent.trim(),border:s.borderTopColor,bg:s.backgroundColor,shadow:s.boxShadow,color:s.color,weight:s.fontWeight,h:Math.round(e.getBoundingClientRect().height)}};
return {menu:g(document.getElementById('sn-menu-btn')),toc:g(document.querySelector('.sn-toc-btn'))}})()"""
with sync_playwright() as pw:
    b = pw.chromium.launch()
    for vw, vh in ((393, 745), (1280, 800)):
        c = b.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=2, reduced_motion='reduce')
        p = c.new_page(); errs = []
        p.on('pageerror', lambda e: errs.append(str(e)))
        p.route('**/*', lambda r: r.continue_() if r.request.url.startswith('file:') else r.abort())
        p.goto(f); p.wait_for_timeout(2500); p.keyboard.press('Escape'); p.wait_for_timeout(1500)
        print(vw, p.evaluate(JS), 'errors:', errs)
        p.screenshot(path=str(out / f'header-{vw}.png'), clip={'x': 0, 'y': 0, 'width': vw, 'height': 70})
        c.close()
    b.close()
