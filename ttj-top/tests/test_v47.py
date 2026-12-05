#!/usr/bin/env python3
"""外部ファイル方式（external）の検査。python3 -I tests/test_v47.py [--file out/index.html] [--quick]
 (a) 最初の表示で ttj3d/*.js を 1 つも読まない  (b) 近づくと読み込んで 3D で描く・同じファイルを 2 度読まない・?v= が付く
 (c) ttj3d/ のファイルが 1 つ欠けても JS エラーなし（2D／静止のパネル）、警告は 1 つ  (d) 演出 01→06 を上から下へ・下から上へ通し、持つ数と組み直しを記録
 (e) 演出ボタン 01〜06 が各演出へ飛ぶ。最後の行は 結果: PASS n / FAIL m
 ほかに tests/test_3d_pilot.py・test_3d_moon.py・test_3d_dyson.py（演出ごとの検査。どちらの方式でも通る）。"""
import argparse, re, sys, time, shutil, json
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser(); ap.add_argument('--file', default=str(HERE/'out'/'index.html')); ap.add_argument('--quick', action='store_true')
a = ap.parse_args(); OUT = Path(a.file).resolve(); fails = []; n = [0]
TMP = Path('/tmp/v47work/ext'); TMP.mkdir(parents=True, exist_ok=True)
def ok(c, m):
    n[0] += 1; print(('  ok   ' if c else '  FAIL ') + m); sys.stdout.flush()
    if not c: fails.append(m)
html = OUT.read_text(encoding='utf-8')
assert 'id="ttj3d-three-src"' not in html, 'このテストは external 用'
VER = re.search(r'"v":"([^"]+)"', html).group(1)
IDS = ['earth-launch', 'moon-factory', 'mercury-dismantle', 'orbital-factory', 'dyson-swarm']
PIX = "(s)=>{var c=document.querySelector(s+' canvas'),g=c.getContext('2d'),d=g.getImageData(0,0,c.width,c.height).data,t=0,k=0;for(var i=0;i<d.length;i+=4*97){t+=d[i]+d[i+1]+d[i+2];k++}return t/k}"
def new_page(pw, f, vw=1280, vh=800, q=''):
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=1); p = c.new_page()
    P = dict(b=b, p=p, errs=[], warns=[], reqs=[])
    p.on('pageerror', lambda e: P['errs'].append(str(e)[:200]))
    p.on('console', lambda m: P['warns'].append(m.text) if m.type == 'warning' and m.text.startswith('[TTJ3D]') else None)
    p.on('request', lambda r: P['reqs'].append(r.url) if '/ttj3d/' in r.url else None)
    p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(('file:', 'data:', 'blob:')) else r.abort())
    p.goto('file://' + str(f) + q, wait_until='domcontentloaded', timeout=180000)
    p.wait_for_function('!!(window.__earthLaunch&&window.__earthLaunch.instance&&window.__moonFactory&&window.__mercury&&window.__orbital&&window.__dyson&&window.TTJ3D)', timeout=180000, polling=300)
    return P
def go(p, sel): p.evaluate("s=>document.querySelector(s).scrollIntoView({block:'center'})", sel); time.sleep(.5)
def st(p, i): return p.evaluate("i=>TTJ3D.state(i)", i)
def wait_ready(p, i, to=60000): p.wait_for_function("i=>TTJ3D.state(i)==='ready'", arg=i, timeout=to)
def gl(p, i): return p.evaluate("i=>document.getElementById(i).dataset.gl", i)
def names(reqs): return [re.sub(r'.*/ttj3d/', '', u) for u in reqs]
with sync_playwright() as pw:
    # (a) 最初の表示
    for vw, vh in ((1280, 800), (390, 800)):
        P = new_page(pw, OUT, vw, vh); time.sleep(5)
        ok(P['reqs'] == [], '(a) %dpx: 最初の表示で ttj3d/*.js を読まない %s' % (vw, names(P['reqs'])))
        ok(all(st(P['p'], i) == 'idle' for i in IDS) and not P['errs'], '(a) %dpx: 全演出 idle・JS エラー 0 %s' % (vw, P['errs'][:2]))
        P['b'].close()
    # (b) 近づく → 読む → 3D
    P = new_page(pw, OUT); p = P['p']
    go(p, '#earth-launch'); wait_ready(p, 'earth-launch'); time.sleep(2.5)
    r1 = names(P['reqs'])
    ok(r1[:3] == ['three.r128.min.js?v=' + VER, 'kit.js?v=' + VER, 'earth-launch.js?v=' + VER], '(b) 01 に近づく: three → kit → earth-launch の順に、?v=%s つきで読む %s' % (VER, r1))
    ok('mercury.js?v=' + VER not in r1 and 'dyson.js?v=' + VER not in r1, '(b) 01 の時点では 03・04 のファイルを読まない')
    ok(gl(p, 'earth-launch') == '3d' and p.evaluate(PIX, '#earth-launch') > 2, '(b) 01: 3D で描けている (gl=%s)' % gl(p, 'earth-launch'))
    go(p, '#moon-factory'); wait_ready(p, 'moon-factory'); time.sleep(2)
    go(p, '#mercury-dismantle'); wait_ready(p, 'mercury-dismantle'); time.sleep(2.5)
    ok(gl(p, 'mercury-dismantle') == '3d' and p.evaluate(PIX, '#mercury-dismantle') > 2, '(b) 03: 読み込み後に 3D で描けている')
    go(p, '#orbital-factory'); wait_ready(p, 'orbital-factory'); time.sleep(2.5)
    ok(gl(p, 'orbital-factory') == '3d' and p.evaluate(PIX, '#orbital-factory') > 2, '(b) 04: 読み込み後に 3D で描けている')
    go(p, '#dyson-swarm'); wait_ready(p, 'dyson-swarm'); time.sleep(2.5)
    ok(gl(p, 'dyson-swarm') == '3d' and p.evaluate(PIX, '#dyson-swarm') > 2, '(b) 05: 読み込み後に 3D で描けている')
    rr = names(P['reqs']); ok(len(rr) == len(set(rr)) and len(rr) == 8, '(b) 同じファイルを 2 度読まない・全 8 ファイル %s' % rr)
    ok(rr.index('dyson-common.js?v=' + VER) < rr.index('mercury.js?v=' + VER), '(b) dyson-common は mercury より先')
    ok(not P['errs'] and not P['warns'], '(b) JS エラー 0・警告 0 %s %s' % (P['errs'][:2], P['warns'][:2]))
    P['b'].close()
    # (c) ファイルが欠けた版
    for miss, scenes in (('earth-launch.js', ['earth-launch']), ('kit.js', ['earth-launch', 'mercury-dismantle']), ('mercury.js', ['mercury-dismantle']), ('three.r128.min.js', ['moon-factory', 'dyson-swarm']), ('dyson-common.js', ['mercury-dismantle', 'orbital-factory', 'dyson-swarm'])):
        d = TMP / ('miss-' + miss.replace('.', '_')); shutil.rmtree(d, ignore_errors=True); d.mkdir(parents=True)
        shutil.copy(OUT, d/'index.html'); shutil.copytree(OUT.parent/'ttj3d', d/'ttj3d'); (d/'ttj3d'/miss).unlink()
        P = new_page(pw, d/'index.html'); p = P['p']; res = {}
        for s in scenes:
            go(p, '#' + s)
            try: p.wait_for_function("i=>TTJ3D.state(i)==='failed'", arg=s, timeout=30000)
            except Exception: pass
            time.sleep(2)
            res[s] = (st(p, s), gl(p, s))
        okgl = all((g == '2d' and p.evaluate(PIX, '#' + s) > 2) if s in ('earth-launch', 'moon-factory') else (g == 'none' and p.evaluate("i=>!document.querySelector('#'+i+' .t3-fallback').hidden", s)) for s, (stt, g) in res.items())
        ok(okgl and all(v[0] == 'failed' for v in res.values()), '(c) %s が無い: %s は failed・01/02 は 2D で描く・03/04 は静止のパネル %s' % (miss, scenes, res))
        ok(not P['errs'] and len(P['warns']) == 1, '(c) %s が無い: JS エラー 0・[TTJ3D] 警告は 1 つ %s %s' % (miss, P['errs'][:2], len(P['warns'])))
        P['b'].close()
    # (d) 01 → 05 を上から下へ、下から上へ
    ORDER = ['#earth-launch', '#moon-factory', '#mercury-dismantle', '#orbital-factory', '#dyson-swarm', '#colony']
    for cap in ((2, 3) if not a.quick else (2,)):
        P = new_page(pw, OUT); p = P['p']; p.evaluate("c=>{TTJ3D.maxHeld=c}", cap); t0 = time.time(); held = []; bad = []
        for rnd in (ORDER, ORDER[::-1], ORDER):
            for s in rnd:
                go(p, s)
                if s != '#colony': wait_ready(p, s[1:])
                time.sleep(3)
                held.append(p.evaluate("()=>TTJ3D._built.length"))
                g = gl(p, s[1:]) if s != '#colony' else ('3d' if p.evaluate("()=>1") else '')
                v = p.evaluate(PIX, s)
                if s != '#colony' and (g != '3d' or v <= 2): bad.append((s, g, round(v)))
                elif s == '#colony' and v <= 2: bad.append((s, 'colony', round(v)))
        tt = time.time() - t0; stt = p.evaluate("()=>({b:TTJ3D.stats.builds,log:TTJ3D.stats.buildLog,q:TTJ3D.stats.q})")
        ok(not bad and not P['errs'], '(d) 上限 %d: 01→05→01→05 の全部が描ける・JS エラー 0 %s %s' % (cap, bad, P['errs'][:2]))
        ok(max(held) <= cap, '(d) 上限 %d: 同時に持つ演出は最大 %d' % (cap, max(held)))
        print('  記録 上限 %d: 組み立て %d 回（%s）、合計 %.0f 秒（待ち時間 3 秒×%d 込み）、組み立て時間 %s ms、最終 q=%.2f' % (cap, stt['b'], ','.join(l[0][:3] for l in stt['log']), tt, len(held), [l[1] for l in stt['log']], stt['q']))
        P['b'].close()
    # (e) 演出ボタン
    P = new_page(pw, OUT); p = P['p']; time.sleep(3)
    for i, s in enumerate(ORDER):
        p.evaluate("()=>window.scrollTo(0,0)"); time.sleep(.6)
        p.evaluate("i=>document.querySelector('.ttj-hero-QuickWrap [data-snum-idx=\"'+i+'\"]').click()", i); time.sleep(3.5)
        c = p.evaluate("s=>{var r=document.querySelector(s).getBoundingClientRect();return [r.top+r.height/2,innerHeight]}", s)
        ok(abs(c[0] - c[1] / 2) < c[1] * .4, '(e) 演出ボタン %02d → %s へ飛ぶ（枠の中心 %d / 画面の高さ %d）' % (i + 1, s, c[0], c[1]))
    ok(not P['errs'], '(e) JS エラー 0 %s' % P['errs'][:2]); P['b'].close()
print('結果: PASS %d / FAIL %d' % (n[0] - len(fails), len(fails))); sys.exit(1 if fails else 0)
