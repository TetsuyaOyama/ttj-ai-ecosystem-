#!/usr/bin/env python3
"""v55 の追加確認：目次の引き出し・章の目次の映像の項目／reduced-motion／空の入れ物／折りたたみの末尾。"""
import sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).resolve().parent.parent
IDX = str(HERE / 'out-v55' / 'index.html')
with sync_playwright() as pw:
    for rm in ('no-preference', 'reduce'):
        b = pw.chromium.launch(); c = b.new_context(viewport={'width': 393, 'height': 745}, reduced_motion=rm); p = c.new_page()
        errs = []; p.on('pageerror', lambda e: errs.append(str(e)[:200]))
        p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(('file:', 'data:', 'blob:')) else r.abort())
        p.goto('file://' + IDX, wait_until='load', timeout=180000); time.sleep(5)
        print(rm, 'animation:', p.evaluate("({btn:getComputedStyle(document.getElementById('launch-btn')).animationName,mark:getComputedStyle(document.querySelector('#feature-film .ff-mark')).animationName})"), 'errs', errs)
        if rm == 'no-preference':
            print('empty li/ol/section in toc & fold:', p.evaluate("[].filter.call(document.querySelectorAll('#ttj-toc li,#ttj-toc ol,#ttj-frontier .ttj-fold-content > .ttj-rule:last-child,#ttj-after > details:empty'),function(e){return !e.textContent.trim()&&!e.querySelector('img,svg')}).length"))
            print('toc movie part:', p.evaluate("(()=>{var g=document.querySelector('[data-toc-part=movie]');return [].map.call(g.querySelectorAll('li a'),a=>a.getAttribute('href')+' '+a.textContent)})()"))
            print('fold last child:', p.evaluate("(()=>{var f=document.querySelector('#ttj-frontier .ttj-fold-content');return f.lastElementChild.className+' / '+f.lastElementChild.tagName})()"))
            # 目次の引き出しから
            p.evaluate("document.querySelector('.ttj-reading-dock a[href=\"#ttj-toc\"]').click()"); time.sleep(1.5)
            items = p.evaluate("[].map.call(document.querySelectorAll('[data-chtoc-movie]'),b=>b.dataset.chtocMovie+' '+b.textContent)")
            print('drawer movie items:', items)
            p.evaluate("document.querySelector('[data-chtoc-movie=film]').click()"); time.sleep(3)
            print('drawer film -> hash', p.evaluate('location.hash'), 'top', p.evaluate("Math.round(document.getElementById('feature-film').getBoundingClientRect().top)"))
            # #cg-films への 1 行
            p.evaluate("scrollTo(0,0)"); time.sleep(1)
            p.evaluate("document.querySelector('#feature-film .ff-more a').click()"); time.sleep(3)
            print('ff-more -> hash', p.evaluate('location.hash'), 'cg top', p.evaluate("Math.round(document.getElementById('cg-films').getBoundingClientRect().top)"))
            # 古いプレーヤー JS の URL
            print('about:blank refs:', p.evaluate("document.documentElement.outerHTML.split(\"'about:blank'\").length-1"))
        b.close()
