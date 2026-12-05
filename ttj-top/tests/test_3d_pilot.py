#!/usr/bin/env python3
"""演出 01 の 3D 化の検査。python3 -I tests/test_3d_pilot.py [--file out/index.html] [--shots DIR]
静的（</script> の入れ子、three の同梱、差分）＋ヘッドレスブラウザ（?gl=1 / ?gl=0 / 3D 失敗時 / 演出 02・03）。最後の行は 結果: PASS n / FAIL m"""
import argparse, re, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser(); ap.add_argument('--file', default=str(HERE/'out'/'index.html')); ap.add_argument('--shots', default='')
a = ap.parse_args(); OUT = Path(a.file).resolve(); fails = []; n = [0]
def ok(c, m):
    n[0] += 1
    print(('  ok   ' if c else '  FAIL ') + m)
    if not c: fails.append(m)
html = OUT.read_text(encoding='utf-8'); base = (HERE/'base'/'index.html').read_text(encoding='utf-8')
EXT = 'id="ttj3d-three-src"' not in html   # 外部ファイル方式か
D = OUT.parent / 'ttj3d'
if EXT:
    th = (D/'three.r128.min.js').read_text(encoding='utf-8') if (D/'three.r128.min.js').exists() else ''
    ok(len(th) > 500000 and 'SPDX-License-Identifier: MIT' in th[:300], 'external: ttj3d/three.r128.min.js がある・ライセンス表記あり')
    ok('id="ttj3d-three-src"' not in html and 'id="ttj3d-kit"' not in html and 'id="ttj3d-f-' not in html, 'external: index.html に three・kit・演出本体が入っていない')
    ok(all((D/f).exists() for f in ('kit.js', 'earth-launch.js')), 'external: kit.js / earth-launch.js がある')
    mine = ''.join(f.read_text(encoding='utf-8') for f in D.glob('*.js') if 'three' not in f.name)
else:
    m = re.search(r'<script type="text/plain" id="ttj3d-three-src"[^>]*>(.*?)</script>', html, re.S)
    ok(bool(m) and len(m.group(1)) > 500000, 'inline: three を text/plain で同梱')
    ok(m and '</script' not in m.group(1).lower() and 'SPDX-License-Identifier: MIT' in m.group(1)[:300], 'three 本体に </script> が無い・ライセンス表記あり')
    ok(html.count('id="ttj3d-f-kit"') == 1 and html.count('id="ttj3d-f-earth-launch"') == 1, 'inline: kit とシーンが 1 つずつ')
    ok(html.count('<script') - base.count('<script') == html.count('</script>') - base.count('</script>'), 'inline: <script> の開きと閉じが同数（入れ子事故なし）')
    mine = html[html.index('id="ttj3d-f-kit"'):html.index('themes/green/js/96-earth-launch.js')]
ok(html.count('id="ttj3d-loader"') == 1, 'ローダーが 1 つ')
ok('作者' not in mine, '足した部分に作者名なし')
print('  サイズ: 土台 %d → 出力 %d バイト' % (len(base.encode()), len(html.encode())))
def run(pw, q, vw=1280, vh=800, init=None, fn=None, pre=None):
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=1); p = c.new_page(); errs = []
    p.on('pageerror', lambda e: errs.append(str(e)[:200]))
    p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(('file:', 'data:', 'blob:')) else r.abort())
    if init: p.add_init_script(init)
    p.goto('file://' + str(OUT) + q, wait_until='domcontentloaded', timeout=120000)
    p.wait_for_function('window.__earthLaunch && window.__earthLaunch.instance', timeout=120000)
    if pre: p.evaluate(pre)
    p.evaluate("document.getElementById('earth-launch').scrollIntoView({block:'center'})"); time.sleep(.8)
    if q != '?gl=0': p.wait_for_function("TTJ3D.state('earth-launch')==='ready'", timeout=60000)
    r = fn(p); b.close(); return r, errs
CNT = "()=>{var c=document.querySelector('#earth-launch canvas'),g=c.getContext('2d'),d=g.getImageData(0,0,c.width,c.height).data,s=0,k=0;for(var i=0;i<d.length;i+=4*97){s+=d[i]+d[i+1]+d[i+2];k++}return s/k}"
with sync_playwright() as pw:
    for q, want in (('?gl=1', '3d'), ('?gl=0', '2d')):
        def f(p):
            out = []
            for t in (1, 11, 20, 31):
                p.evaluate('t=>window.__earthLaunch.instance.seek(t)', t); time.sleep(.3); out.append(p.evaluate(CNT))
            return out, p.evaluate("document.getElementById('earth-launch').dataset.gl")
        (vals, gl), errs = run(pw, q, fn=f)
        ok(not errs, '%s: JS エラー 0 %s' % (q, errs[:2])); ok(gl == want, '%s: 描画方式 %s' % (q, gl)); ok(all(v > 2 for v in vals), '%s: canvas に描かれている %s' % (q, [round(v) for v in vals]))
    def f2(p):
        p.evaluate('t=>window.__earthLaunch.instance.seek(t)', 11); time.sleep(.3); return p.evaluate(CNT), p.evaluate("document.getElementById('earth-launch').dataset.gl")
    (v3, gl3), errs3 = run(pw, '?gl=1', fn=f2, pre="()=>{TTJ3D._test.failRender=true}")
    ok(gl3 == '2d' and v3 > 2 and not errs3, '3D の描画が例外 → 2D に戻って描ける (gl=%s, %s) %s' % (gl3, round(v3), errs3[:2]))
    (v4, gl4), errs4 = run(pw, '?gl=1', fn=f2, pre="()=>{TTJ3D._test.failBuild=true}")
    ok(gl4 == '2d' and v4 > 2 and not errs4, '3D の組み立てが失敗 → 2D に戻る (gl=%s)' % gl4)
    # 演出 02・03・冒頭
    def f5(p):
        res = {}
        for sel in ('#moon-factory canvas', '#colony canvas'):
            el = p.query_selector(sel)
            if not el: res[sel] = None; continue
            el.scroll_into_view_if_needed(); time.sleep(1.5)
            res[sel] = p.evaluate("(s)=>{var c=document.querySelector(s),g=c.getContext('2d'),d=g.getImageData(0,0,c.width,c.height).data,t=0;for(var i=0;i<d.length;i+=4*97)t+=d[i]+d[i+1]+d[i+2];return t}", sel)
        res['cover'] = p.evaluate("()=>document.querySelectorAll('#cover canvas').length")
        return res
    res, errs5 = run(pw, '?gl=1', fn=f5)
    ok(not errs5, '演出 02・03・冒頭: JS エラー 0 %s' % errs5[:2]); ok(all(v for k, v in res.items() if k != 'cover'), '演出 02・03 の canvas に描かれている %s' % res)
print('結果: PASS %d / FAIL %d' % (n[0] - len(fails), len(fails))); sys.exit(1 if fails else 0)
