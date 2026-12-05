#!/usr/bin/env python3
"""演出 02「月面基地」の 3D 化の検査。python3 -I tests/test_3d_moon.py [--file out/index.html]
静的（シーン 1 つ・</script> 入れ子なし）＋ヘッドレス（?gl=1 / ?gl=0 / 失敗時 2D 復帰 / 演出 01(3D)・03(2D) 同居 / 01 と 02 同時表示）。最後の行は 結果: PASS n / FAIL m"""
import argparse, re, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser(); ap.add_argument('--file', default=str(HERE/'out'/'index.html'))
a = ap.parse_args(); OUT = Path(a.file).resolve(); fails = []; n = [0]
def ok(c, m):
    n[0] += 1; print(('  ok   ' if c else '  FAIL ') + m)
    if not c: fails.append(m)
html = OUT.read_text(encoding='utf-8')
EXT = 'id="ttj3d-three-src"' not in html; D = OUT.parent / 'ttj3d'
if EXT:
    mine = (D/'moon-factory.js').read_text(encoding='utf-8') if (D/'moon-factory.js').exists() else ''
    ok(len(mine) > 50000 and html.count('id="ttj3d-f-') == 0, 'external: ttj3d/moon-factory.js がある・index.html に演出本体が入っていない')
else:
    ok(html.count('id="ttj3d-f-moon-factory"') == 1 and html.count('id="ttj3d-f-kit"') == 1, 'inline: kit と月面基地シーンが 1 つずつ')
    i = html.index('id="ttj3d-f-moon-factory"'); j = html.index('</script>', i); mine = html[i:j]
    ok('</script' not in html[i+40:j].lower(), 'シーン内に </script> が無い')
ok('作者' not in mine, '足した部分に作者名なし')
ok('function draw2d()' in html and html.count('draw2d(') >= 2, '2D 版が draw2d として残っている')
print('  出力 %d バイト' % len(html.encode()))
def run(pw, q, vw=1280, vh=800, fn=None, wait='window.__moonFactory', pre=None):
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=1); p = c.new_page(); errs = []
    p.on('pageerror', lambda e: errs.append(str(e)[:200]))
    p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(('file:', 'data:', 'blob:')) else r.abort())
    p.goto('file://' + str(OUT) + q, wait_until='domcontentloaded', timeout=180000)
    p.wait_for_function(wait, timeout=180000)
    if pre: p.evaluate(pre)
    p.evaluate("document.getElementById('moon-factory').scrollIntoView({block:'center'})"); time.sleep(.8)
    if q != '?gl=0': p.wait_for_function("TTJ3D.state('moon-factory')==='ready'", timeout=60000)
    r = fn(p); b.close(); return r, errs
def CNT(sel): return "()=>{var c=document.querySelector('%s canvas'),g=c.getContext('2d'),d=g.getImageData(0,0,c.width,c.height).data,s=0,k=0;for(var i=0;i<d.length;i+=4*97){s+=d[i]+d[i+1]+d[i+2];k++}return s/k}" % sel
MC = CNT('#moon-factory'); GL = "document.getElementById('moon-factory').dataset.gl"
with sync_playwright() as pw:
    for q, want in (('?gl=1', '3d'), ('?gl=0', '2d')):
        def f(p):
            out = []
            for t in (1, 11, 20, 28, 36, 46.2):
                p.evaluate('t=>window.__moonFactory.seek(t)', t); time.sleep(.4); out.append(p.evaluate(MC))
            return out, p.evaluate(GL)
        (vals, gl), errs = run(pw, q, fn=f)
        ok(not errs, '%s: JS エラー 0 %s' % (q, errs[:2])); ok(gl == want, '%s: 描画方式 %s' % (q, gl)); ok(all(v > 2 for v in vals), '%s: canvas に描かれている %s' % (q, [round(v) for v in vals]))
    def f2(p):
        p.evaluate('t=>window.__moonFactory.seek(t)', 30); time.sleep(.4); return p.evaluate(MC), p.evaluate(GL)
    for flag in ('failRender', 'failBuild'):
        (v, gl), e = run(pw, '?gl=1', fn=f2, pre="()=>{TTJ3D._test.%s=true}" % flag)
        ok(gl == '2d' and v > 2 and not e, '%s → 2D に戻って描ける (gl=%s, %s) %s' % (flag, gl, round(v), e[:2]))
    # 演出 01(3D)・03(2D) 同居、01 と 02 の同時描画
    def f5(p):
        res = {}
        for sel in ('#earth-launch', '#moon-factory', '#colony'):
            el = p.query_selector(sel + ' canvas')
            if not el: res[sel] = None; continue
            el.scroll_into_view_if_needed(); time.sleep(4); res[sel] = p.evaluate(CNT(sel))
        return res
    res, e5 = run(pw, '?gl=1', fn=f5)
    ok(not e5 and all(v and v > 2 for v in res.values()), '演出 01・02・03 同居: エラー 0・描画あり %s %s' % ({k: (round(v) if v else v) for k, v in res.items()}, e5[:2]))
    def f6(p):
        p.evaluate("()=>{window.__earthLaunch.instance.seek(11);window.__moonFactory.seek(30)}"); time.sleep(.6)
        p.evaluate("()=>{window.__earthLaunch.instance.seek(12);window.__moonFactory.seek(31)}"); time.sleep(.6)
        return p.evaluate(CNT('#earth-launch')), p.evaluate(MC), p.evaluate("document.getElementById('earth-launch').dataset.gl"), p.evaluate(GL)
    (a1, a2, g1, g2), e6 = run(pw, '?gl=1', vh=3000, fn=f6)
    ok(not e6 and a1 > 2 and a2 > 2 and g1 == '3d' and g2 == '3d', '01 と 02 を続けて描画: 両方 3D で描ける (%s,%s,%s,%s) %s' % (round(a1), round(a2), g1, g2, e6[:2]))
print('結果: PASS %d / FAIL %d' % (n[0] - len(fails), len(fails))); sys.exit(1 if fails else 0)
