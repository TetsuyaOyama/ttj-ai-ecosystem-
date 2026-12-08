#!/usr/bin/env python3
"""v55 の確認：表紙の寸法（out-v54 と比較）／外部通信 0／再生ボタン／コンソールエラー／ジャンプ。
 python3 -I tests/check_v55.py [--new out-v55/index.html] [--old out-v54/index.html]"""
import argparse, json, time
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser(); ap.add_argument('--new', default=str(HERE / 'out-v55' / 'index.html')); ap.add_argument('--old', default=str(HERE / 'out-v54' / 'index.html'))
a = ap.parse_args()
MEASURE = """()=>{
 function R(sel){var e=document.querySelector(sel);if(!e)return null;var r=e.getBoundingClientRect();return {top:Math.round(r.top),bottom:Math.round(r.bottom),left:Math.round(r.left),right:Math.round(r.right),w:Math.round(r.width),h:Math.round(r.height),disp:getComputedStyle(e).display}}
 return {vh:innerHeight,vw:innerWidth,sw:document.documentElement.scrollWidth,
  launch:R('#launch-btn'),fgcg:R('#fg-cg'),fgread:R('#fg-read'),gloss:R('#cover .land-cta-row a[href="#ttj-glossary"]'),ask:R('#cover .land-cta-row a[href="#ttj-start"]'),blog:R('#cover .ttj-blog-mid'),
  lec:R('#cover .lec-row'),cover:R('#cover'),guide:R('#cover .first-guide'),text:(document.getElementById('launch-btn')||document.getElementById('fg-cg')||{}).textContent}}"""
SIZES = ((393, 659), (393, 745), (393, 852), (1280, 800))
def load(pw, f, vw, vh, block=True):
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': vw, 'height': vh}); p = c.new_page()
    P = dict(b=b, p=p, errs=[], ext=[], con=[])
    p.on('pageerror', lambda e: P['errs'].append(str(e)[:200]))
    p.on('console', lambda m: P['con'].append(m.text[:200]) if m.type == 'error' else None)
    def route(r):
        u = r.request.url
        if u.startswith(('file:', 'data:', 'blob:')): r.continue_()
        else: P['ext'].append(u); r.abort()
    p.route('**/*', route)
    p.goto('file://' + f, wait_until='load', timeout=180000); time.sleep(5)
    return P
out = {}
with sync_playwright() as pw:
    for tag, f in (('old', a.old), ('new', a.new)):
        for vw, vh in SIZES:
            P = load(pw, f, vw, vh); m = P['p'].evaluate(MEASURE)
            print(tag, vw, vh, json.dumps({k: (v if not isinstance(v, dict) else (v['top'], v['bottom'], v['left'], v['right'])) for k, v in m.items()}, ensure_ascii=False))
            P['b'].close()
    # 通信・再生・ジャンプ・エラー
    for vw, vh in ((393, 745), (1280, 800)):
        P = load(pw, a.new, vw, vh); p = P['p']
        print('NEW %d: ページを開いただけの外部通信 %d 件 %s' % (vw, len(P['ext']), P['ext'][:3]))
        print('NEW %d: iframe 数（開いただけ）= %d' % (vw, p.evaluate("document.querySelectorAll('#feature-film iframe').length")))
        p.evaluate("scrollTo(0,0)"); time.sleep(1)
        p.evaluate("document.getElementById('launch-btn').click()"); time.sleep(3)
        print('NEW %d: 表紙のボタン → hash=%s, #feature-film top=%s' % (vw, p.evaluate('location.hash'), p.evaluate("Math.round(document.getElementById('feature-film').getBoundingClientRect().top)")))
        p.evaluate("document.getElementById('ff-play').click()"); time.sleep(1.5)
        print('NEW %d: 再生後 iframe 数=%d src=%s title=%s allow=%s rp=%s fs=%s' % (vw, *p.evaluate("(()=>{var l=document.querySelectorAll('#feature-film iframe');var f=l[0];return [l.length,f&&f.src,f&&f.title,f&&f.allow,f&&f.referrerPolicy,f&&f.hasAttribute('allowfullscreen')]})()")[:1], *p.evaluate("(()=>{var f=document.querySelector('#feature-film iframe');return [f&&f.src,f&&f.title,f&&f.allow,f&&f.referrerPolicy,f&&f.hasAttribute('allowfullscreen')]})()")))
        p.evaluate("document.getElementById('ff-play').hidden||0");
        print('NEW %d: 再生後の外部通信 %s' % (vw, [u[:90] for u in P['ext']]))
        print('NEW %d: errors pageerror=%s console=%s' % (vw, P['errs'], P['con'][:3]))
        P['b'].close()
    for vw, vh in ((393, 745), (1280, 800)):
        P = load(pw, a.old, vw, vh); print('OLD %d: errors pageerror=%s console=%s ext=%d' % (vw, P['errs'], P['con'][:3], len(P['ext']))); P['b'].close()
