#!/usr/bin/env python3
"""演出 03「水星解体」・04「軌道工場」・05「ダイソンスウォーム」と、3D 専用の枠・演出ボタン 6 本化の検査（§13）。
  python3 -I tests/test_3d_dyson.py [--file out/index.html] [--shots DIR] [--quick]
静的（足した <script>/<style> の数、外部通信・作者名なし、パッチ 40 と一緒に当たるか）＋ヘッドレスブラウザ
（?gl=1 / ?gl=0 / 3D 失敗 / prefers-reduced-motion / 演出ボタン / 幅 390 / 同時に見える位置）。最後の行は 結果: PASS n / FAIL m"""
import argparse, re, sys, time, subprocess, os
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser(); ap.add_argument('--file', default=str(HERE/'out'/'index.html')); ap.add_argument('--shots', default=''); ap.add_argument('--quick', action='store_true')
a = ap.parse_args(); OUT = Path(a.file).resolve(); fails = []; n = [0]
def ok(c, m):
    n[0] += 1; print(('  ok   ' if c else '  FAIL ') + m); sys.stdout.flush()
    if not c: fails.append(m)
html = OUT.read_text(encoding='utf-8'); base = (HERE/'base'/'index.html').read_text(encoding='utf-8')
# ---- 静的 ----
EXT = 'id="ttj3d-three-src"' not in html; D = OUT.parent / 'ttj3d'
for i in ('ttj3d-host-css', 'ttj3d-host', 'ttj3d-cfg-mercury-dismantle', 'ttj3d-cfg-orbital-factory', 'ttj3d-cfg-dyson-swarm'):
    ok(html.count('id="%s"' % i) == 1, '%s が 1 つ' % i)
add_s = html.count('<script') - base.count('<script'); add_c = html.count('</script>') - base.count('</script>')
ok(add_s == add_c, '<script> の開きと閉じが同数（入れ子事故なし）: +%d / +%d' % (add_s, add_c))
mine = ''.join(re.search(r'<(script|style) id="%s">(.*?)</\1>' % i, html, re.S).group(2) for i in ('ttj3d-host-css', 'ttj3d-host', 'ttj3d-cfg-mercury-dismantle', 'ttj3d-cfg-orbital-factory', 'ttj3d-cfg-dyson-swarm'))
if EXT:
    ok(all((D/f).exists() for f in ('dyson-common.js', 'mercury.js', 'orbital-factory.js', 'dyson.js')) and html.count('id="ttj3d-f-') == 0, 'external: ttj3d/ に dyson-common・mercury・orbital-factory・dyson がある・index.html には入っていない')
    mine += ''.join((D/f).read_text(encoding='utf-8') for f in ('dyson-common.js', 'mercury.js', 'orbital-factory.js', 'dyson.js'))
else:
    for k in ('dyson-common', 'mercury', 'orbital-factory', 'dyson'):
        ok(html.count('id="ttj3d-f-%s"' % k) == 1, 'inline: ttj3d-f-%s が 1 つ' % k)
        mine += re.search(r'<script id="ttj3d-f-%s">(.*?)</script>' % k, html, re.S).group(1)
ok(not re.search(r'https?://|fetch\(|XMLHttpRequest|WebSocket|sendBeacon|@import|url\(', mine), '足した部分に外部通信なし（相対リンクは dyson-full.html のみ）')
ok(mine.count('dyson-full.html') == 1, 'dyson-full.html へのリンクは 1 か所（演出 05 の枠だけ）')
_NG = [''.join(chr(c) for c in w) for w in ([0x3066, 0x3063, 0x3061], [0x30d3, 0x30c3, 0x30b0, 0x30de, 0x30a6, 0x30f3, 0x30c6, 0x30f3])]  # 入っていてはいけない語（平文で書かない）
ok(not re.search('|'.join(map(re.escape, _NG)) + r'|作者|[\w.-]+@[\w.-]+', mine), '足した部分に作者名・ハンドルなし')
ok('target="_blank" rel="noopener"' in mine, '別タブのリンクに rel=noopener')
print('  サイズ: 土台 %d → 出力 %d バイト（+%d）' % (len(base.encode()), len(html.encode()), len(html.encode()) - len(base.encode())))
r = subprocess.run(['python3', '-I', str(HERE/'apply.py'), '--pick', '10,20,30,40,50', '--out', '/tmp/v47dyson/index-with40.html'], capture_output=True, text=True, cwd=str(HERE))
ok(r.returncode == 0, 'パッチ 40 と一緒に当たる（10,20,30,40,50）: %s' % (r.stdout.strip().splitlines()[-1] if r.returncode == 0 else r.stderr.strip()[-200:]))

CNT = "(s)=>{var c=document.querySelector(s),g=c.getContext('2d'),d=g.getImageData(0,0,c.width,c.height).data,t=0,k=0;for(var i=0;i<d.length;i+=4*97){t+=d[i]+d[i+1]+d[i+2];k++}return t/k}"
def block_ext(p): p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(('file:', 'data:', 'blob:')) else r.abort())
def run(pw, q, vw=1280, vh=800, init=None, fn=None, reduced=False, wait='__dyson'):
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=1, reduced_motion='reduce' if reduced else 'no-preference'); p = c.new_page(); errs = []
    p.on('pageerror', lambda e: errs.append(str(e)[:200])); block_ext(p)
    if init: p.add_init_script(init)
    p.goto('file://' + str(OUT) + q, wait_until='domcontentloaded', timeout=150000)
    p.wait_for_function('!!(window.__dyson&&window.__dyson.seek&&window.__orbital&&window.__mercury)', timeout=150000, polling=300)
    r = fn(p); b.close(); return r, errs
def hide_fixed(p): p.evaluate("()=>document.querySelectorAll('body *').forEach(e=>{var c=getComputedStyle(e);if(c.position==='fixed'&&!e.closest('.t3-scene'))e.style.setProperty('display','none','important')})")
def wait_gl(p, sid, to=60000):
    try: p.wait_for_function("id=>document.getElementById(id).dataset.gl==='3d'", arg=sid, timeout=to)
    except Exception: pass
def wait_cond(p, js, arg=None, to=25000):
    try: p.wait_for_function(js, arg=arg, timeout=to); return True
    except Exception: return False
def goto_scene(p, sid): p.evaluate("id=>document.getElementById(id).scrollIntoView({block:'center'})", sid); time.sleep(.6)
def seek(p, g, t):
    p.wait_for_function("id=>TTJ3D.state(id)==='ready'||!TTJ3D.supported()||TTJ3D.state(id)==='failed'", arg=SIDOF[g], timeout=60000)
    p.evaluate("([g,t])=>{TTJ3D.settle();window[g].seek(t)}", [g, t]); time.sleep(.35)
SIDOF = {'__mercury': 'mercury-dismantle', '__orbital': 'orbital-factory', '__dyson': 'dyson-swarm'}
SC = [('mercury-dismantle', '__mercury', [1, 4.5, 10, 18, 26, 33, 38, 40.5], ['接近', '接近', '採掘と選鉱', '荷にする', '電磁射出', '弧を描く荷', '自己複製', '稼働中']),
      ('orbital-factory', '__orbital', [2, 10, 19, 27, 36, 45, 53, 58, 60.5], ['荷を受ける', '工場の全景', '太陽炉', '酸素と金属に分ける', 'ケイ素と薄膜', '基板と枠、組み立て', '検査と出荷', '編隊で周回', '稼働中']),
      ('dyson-swarm', '__dyson', [1, 10, 22, 30, 36, 44, 46.5], ['最初の一枚', '倍々に増える', 'リング群', '完成', '送電', '送電', '稼働中'])]
with sync_playwright() as pw:
    # ---- ?gl=1（幅 1280）：描画・段階名・リンク・演出ボタン・同時に見える位置 ----
    def f1(p):
        res = {'pix': {}, 'stage': {}, 'gl': {}, 'h': {}, 'ms': {}}
        for sid, g, ts, names in SC:
            goto_scene(p, sid)
            for t in ts:
                seek(p, g, t); res['pix'][(sid, t)] = p.evaluate(CNT, '#%s canvas' % sid); res['stage'][(sid, t)] = p.evaluate("g=>window[g].stage", g)
            res['gl'][sid] = p.evaluate("id=>document.getElementById(id).dataset.gl", sid)
            res['h'][sid] = p.evaluate("id=>document.querySelector('#'+id+' .t3-stage').getBoundingClientRect().height", sid)
            t0 = time.time()
            for i in range(6): seek(p, g, 20 + i * .7)
            res['ms'][sid] = round((time.time() - t0) / 6 * 1000 - 350)
        res['build'] = p.evaluate("()=>JSON.stringify(TTJ3D.stats.buildMs)")
        res['full'] = p.evaluate("()=>[].map.call(document.querySelectorAll('.t3-full'),function(a){return [a.closest('.t3-scene').id,a.getAttribute('href'),a.target,a.rel]})")
        res['order'] = p.evaluate("()=>[].map.call(document.querySelectorAll('#earth-launch,#moon-factory,#mercury-dismantle,#orbital-factory,#dyson-swarm,#colony'),e=>e.id)")
        res['pos'] = p.evaluate("()=>['#earth-launch','#moon-factory','#mercury-dismantle','#orbital-factory','#dyson-swarm','#colony'].map(s=>Math.round(document.querySelector(s).getBoundingClientRect().top+pageYOffset))")
        return res
    r1, e1 = run(pw, '?gl=1', fn=f1)
    ok(not e1, '?gl=1: JS エラー 0 %s' % e1[:2])
    ok(all(v == '3d' for v in r1['gl'].values()), '?gl=1: 演出 03・04・05 は 3D で描く %s' % r1['gl'])
    ok(all(v > 2 for v in r1['pix'].values()), '?gl=1: 全部の時刻で canvas に描かれている（最小 %.1f）' % min(r1['pix'].values()))
    for sid, g, ts, names in SC:
        ok([r1['stage'][(sid, t)] for t in ts] == names, '%s: 段階名が時刻どおり %s' % (sid, [r1['stage'][(sid, t)] for t in ts]))
    print('  組み立て(ms)', r1['build'], '／ seek 1 回の描画(ms, ソフトウェア描画の参考)', r1['ms'])
    ok(r1['order'] == ['earth-launch', 'moon-factory', 'mercury-dismantle', 'orbital-factory', 'dyson-swarm', 'colony'], '枠の並び 01→02→03→04→05→06 %s' % r1['order'])
    ok(r1['pos'] == sorted(r1['pos']), '縦の並びも同じ順 %s' % r1['pos'])
    ok(len(r1['full']) == 1 and r1['full'][0][0] == 'dyson-swarm' and r1['full'][0][1] == 'dyson-full.html' and r1['full'][0][2] == '_blank' and 'noopener' in r1['full'][0][3], '全編リンクは演出 04 の枠だけ %s' % r1['full'])
    ok(abs(r1['h']['mercury-dismantle'] - r1['h']['dyson-swarm']) < 1 and abs(r1['h']['orbital-factory'] - r1['h']['dyson-swarm']) < 1, '3 つの枠の高さが同じ %s' % r1['h'])

    # ---- ?gl=0：静止のパネル（枠の高さは変わらない） ----
    def f0(p):
        res = {}
        for sid, g, ts, names in SC:
            goto_scene(p, sid); seek(p, g, 12)
            res[sid] = p.evaluate("id=>{var r=document.getElementById(id);return {gl:r.dataset.gl,fb:!r.querySelector('.t3-fallback').hidden,h:r.querySelector('.t3-stage').getBoundingClientRect().height,txt:r.querySelector('.t3-fallback').innerText,hud:getComputedStyle(r.querySelector('.t3-hud')).display,cv:getComputedStyle(r.querySelector('canvas')).display,mode:window[r.id==='dyson-swarm'?'__dyson':'__mercury'].mode}}", sid)
        return res
    r0, e0 = run(pw, '?gl=0', fn=f0)
    ok(not e0, '?gl=0: JS エラー 0 %s' % e0[:2])
    for sid in ('mercury-dismantle', 'orbital-factory', 'dyson-swarm'):
        v = r0[sid]
        ok(v['gl'] == 'none' and v['fb'] and v['mode'] == 'none' and 'WebGL' in v['txt'] and v['hud'] == 'none' and v['cv'] == 'none', '?gl=0: %s は静止のパネル（題・段階・説明・WebGL の案内）' % sid)
        ok(abs(v['h'] - r1['h'][sid]) < 1, '?gl=0: %s の枠の高さが 3D のときと同じ（%s と %s）' % (sid, v['h'], r1['h'][sid]))
    # ---- 3D を失敗させる：組み立て／描画 ----
    def ff(flag, pre):
        def f(p):
            res = {}
            for sid, g, ts, names in SC:
                goto_scene(p, sid)
                if pre: seek(p, g, 12)
            p.evaluate("f=>{TTJ3D._test[f]=true}", flag)
            for sid, g, ts, names in SC:
                seek(p, g, 14); res[sid] = p.evaluate("id=>{var r=document.getElementById(id);return [r.dataset.gl,!r.querySelector('.t3-fallback').hidden]}", sid)
            return res
        return f
    for flag, pre in (('failBuild', False), ('failRender', True)):
        rf, ef = run(pw, '?gl=1', fn=ff(flag, pre))
        ok(not ef and all(v == ['none', True] for v in rf.values()), '3D を失敗させる（%s）→ 静止のパネルに切り替わる %s %s' % (flag, rf, ef[:2]))
    # ---- prefers-reduced-motion：静止のコマだけ ----
    def fr(p):
        goto_scene(p, 'mercury-dismantle'); wait_gl(p, 'mercury-dismantle'); time.sleep(1.5)
        o = p.evaluate("()=>[__mercury.state,__mercury.T,__mercury.playing]"); o.append(p.evaluate(CNT, '#mercury-dismantle canvas')); return o
    rr_, er = run(pw, '?gl=1', fn=fr, reduced=True)
    ok(not er and rr_[0] == 'done' and abs(rr_[1] - 39.9) < .01 and not rr_[2] and rr_[3] > 2, 'prefers-reduced-motion: 静止のコマ（T=%s）だけ描いて動かさない %s' % (rr_[1], er[:2]))
    if not a.quick:
        # ---- 演出ボタン（表紙の列と各枠の中の列）／飛ばす／同時に見える位置／再生 ----
        def fn(p):
            res = {}
            res['hero'] = p.evaluate("()=>{var b=document.querySelector('.ttj-hero-QuickWrap .ttj-snum-bar');return [].map.call(b.querySelectorAll('.ttj-snum-btn'),x=>x.textContent)}")
            def st(g): return p.evaluate("g=>window[g]&&window[g].state", g)
            def hit(sel, g, label):
                p.evaluate("([sel])=>{var b=document.querySelector(sel);b.click()}", [sel]); wait_gl(p, SIDOF[g]); time.sleep(3.4); res[label] = [st(g), p.evaluate("g=>Math.round(window[g].T*10)/10", g), p.evaluate("g=>window[g].playing", g)]
            hit('.ttj-hero-QuickWrap [data-snum-idx="2"]', '__mercury', 'hero03')
            hit('.ttj-hero-QuickWrap [data-snum-idx="3"]', '__orbital', 'hero04')
            hit('.ttj-hero-QuickWrap [data-snum-idx="4"]', '__dyson', 'hero05')
            hit('#mercury-dismantle [data-snum-idx="3"]', '__orbital', 'in03to04')
            hit('#dyson-swarm .is-prev', '__orbital', 'in04prev')
            hit('#moon-factory [data-snum-idx="2"]', '__mercury', 'in02to03')
            p.evaluate("()=>document.querySelector('#dyson-swarm [data-snum-idx=\"5\"]').click()"); time.sleep(2.5)
            res['to05'] = p.evaluate("()=>{var r=document.getElementById('colony').getBoundingClientRect();return Math.abs((r.top+r.bottom)/2-innerHeight/2)<innerHeight*.45}")
            p.evaluate("()=>document.querySelector('#colony [data-snum-idx=\"4\"]').click()"); time.sleep(3)
            res['from05'] = st('__dyson')
            res['colhud'] = p.evaluate("()=>document.querySelector('#colony .col-hud-k').textContent")
            res['toc'] = p.evaluate("()=>(window.__ttjTocExtras||[]).map(x=>x.id+':'+x.order).join(',')")
            # 飛ばす
            p.evaluate("()=>window.scrollTo(0,0)"); goto_scene(p, 'mercury-dismantle'); p.evaluate("()=>document.querySelector('#mercury-dismantle .t3-skip').click()"); time.sleep(2)
            res['skip3'] = wait_cond(p, "()=>Math.abs(document.getElementById('orbital-factory').getBoundingClientRect().top)<120")
            p.evaluate("()=>document.querySelector('#orbital-factory .t3-skip').click()"); time.sleep(3)
            res['skip4a'] = wait_cond(p, "()=>Math.abs(document.getElementById('dyson-swarm').getBoundingClientRect().top)<120")
            p.evaluate("()=>document.querySelector('#dyson-swarm .t3-skip').click()"); time.sleep(5)
            wait_cond(p, "()=>1", to=1000)
            href = p.evaluate("()=>document.querySelector('#dyson-swarm .t3-skip').getAttribute('href')")
            res['skip4'] = [href, p.evaluate("h=>Math.abs(document.querySelector(h).getBoundingClientRect().top)<120", href), href == p.evaluate("()=>document.querySelector('#moon-factory .mf-skip').getAttribute('href')")]
            # 03 と 04 が同時に画面に入る位置
            p.evaluate("()=>{var e=document.getElementById('dyson-swarm');window.scrollTo(0,e.getBoundingClientRect().top+pageYOffset-innerHeight*.62)}"); time.sleep(5)
            res['both'] = [st('__orbital'), st('__dyson'), p.evaluate(CNT, '#orbital-factory canvas'), p.evaluate(CNT, '#dyson-swarm canvas'), p.evaluate("()=>[__orbital.mode,__dyson.mode]")]
            # 02 と 03 が同時に画面に入る位置
            p.evaluate("()=>{var e=document.getElementById('mercury-dismantle');window.scrollTo(0,e.getBoundingClientRect().top+pageYOffset-innerHeight*.62)}"); time.sleep(5)
            res['both23'] = [st('__mercury'), p.evaluate(CNT, '#moon-factory canvas'), p.evaluate(CNT, '#mercury-dismantle canvas'), p.evaluate("()=>[__moonFactory.state,__mercury.mode]")]
            # もう一度見る（done から再生へ）
            goto_scene(p, 'dyson-swarm'); seek(p, '__dyson', 46.6); p.evaluate("()=>document.querySelector('#dyson-swarm .t3-replay').click()"); time.sleep(1.2)
            res['replay'] = [st('__dyson'), p.evaluate("()=>__dyson.T")]
            goto_scene(p, 'earth-launch'); wait_gl(p, 'earth-launch'); p.evaluate("()=>window.__earthLaunch.instance.seek(11)"); time.sleep(1)
            res['gl'] = p.evaluate("()=>[document.getElementById('earth-launch').dataset.gl,document.getElementById('moon-factory').dataset.gl]")
            res['dock'] = p.evaluate("()=>document.body.classList.contains('t3-view')")
            res['frames'] = p.evaluate("()=>JSON.stringify(TTJ3D.stats.frameMs)")
            return res
        rn, en = run(pw, '?gl=1', fn=fn)
        ok(not en, '演出ボタン・飛ばす・同時表示: JS エラー 0 %s' % en[:2])
        ok(rn['hero'] == ['01地球離脱', '02月面基地', '03水星解体', '04軌道工場', '05ダイソン群', '06宇宙コロニー'], '表紙の列は 01〜06 %s' % rn['hero'])
        for k, g in (('hero03', 'mercury'), ('hero04', 'orbital'), ('hero05', 'dyson'), ('in03to04', 'orbital'), ('in04prev', 'orbital'), ('in02to03', 'mercury')):
            ok(rn[k][0] == 'play' and rn[k][1] > .03 and rn[k][2], '演出ボタン %s → %s が再生される %s' % (k, g, rn[k]))
        ok(rn['to05'], '05 の枠の中の「06」で宇宙コロニーへ飛ぶ')
        ok(rn['from05'] == 'play', '06 の枠の中の「05」で演出 05 へ戻れる')
        ok('SCENE 06' in rn['colhud'], '宇宙コロニーの HUD は「SCENE 06」 %s' % rn['colhud'])
        ok('mercury:1.2' in rn['toc'] and 'orbital:1.3' in rn['toc'] and 'dyson:1.4' in rn['toc'], '目次の演出の群に 03・04・05 がある（%s）' % rn['toc'])
        ok(rn['skip3'] and rn['skip4a'], '03 の「演出を飛ばす」は 04 へ、04 のは 05 へ')
        ok(rn['skip4'][1] and rn['skip4'][2], '05 の「演出を飛ばす」は、演出 02 の行き先（次の章）と同じ %s' % rn['skip4'])
        ok(rn['both'][0] == 'play' and rn['both'][1] == 'play' and rn['both'][2] > 2 and rn['both'][3] > 2 and rn['both'][4] == ['3d', '3d'], '04 と 05 が同時に画面に入る位置でも、両方描ける %s' % rn['both'])
        ok(rn['both23'][1] > 2 and rn['both23'][2] > 2 and rn['both23'][3][1] == '3d', '02 と 03 が同時に画面に入る位置でも、両方描ける %s' % rn['both23'])
        ok(rn['replay'][0] == 'play' and rn['replay'][1] < 3, '「もう一度見る」で最初から再生 %s' % rn['replay'])
        ok(rn['gl'][0] == '3d' and rn['gl'][1] == '3d', '演出 01・02 とも 3D（パッチ 40 が入っている）で、同じページで動く（data-gl=%r）' % rn['gl'])
        print('  フレーム時間（参考）', rn['frames'])
        # ---- 幅 390：列が崩れない・横にはみ出さない ----
        def fm(p):
            res = {}
            res['over'] = p.evaluate("()=>document.documentElement.scrollWidth<=innerWidth+1")
            res['bars'] = p.evaluate("()=>[].map.call(document.querySelectorAll('.ttj-snum-bar'),b=>{var r=b.getBoundingClientRect();return [Math.round(r.height),b.scrollWidth<=b.clientWidth+1,r.right<=innerWidth+1]})")
            for sid, g, ts, names in SC:
                goto_scene(p, sid); seek(p, g, ts[len(ts) // 2]); res[sid] = [p.evaluate(CNT, '#%s canvas' % sid), p.evaluate("id=>{var r=document.getElementById(id),m=r.querySelector('.t3-mon').getBoundingClientRect(),h=r.querySelector('.t3-hud').getBoundingClientRect();return [m.left>=h.right,m.right<=innerWidth]}", sid)]
            res['mobile'] = p.evaluate("()=>TTJ3D.K.mobile")
            return res
        rm, em = run(pw, '?gl=1', vw=390, vh=844, fn=fm)
        ok(not em, '幅 390: JS エラー 0 %s' % em[:2])
        ok(rm['over'], '幅 390: ページが横にはみ出さない')
        ok(all(b[0] < 50 and b[1] and b[2] for b in rm['bars']), '幅 390: 演出ボタンの列は 1 行でおさまる（折り返し・はみ出しなし）%s' % rm['bars'])
        ok(rm['mobile'] is True and all(rm[s][0] > 2 and rm[s][1] == [True, True] for s in ('mercury-dismantle', 'orbital-factory', 'dyson-swarm')), '幅 390: スマホ設定で描け、HUD とモニターが重ならない %s' % {s: rm[s] for s in ('mercury-dismantle', 'dyson-swarm')})
    # ---- 画面写真 ----
    if a.shots:
        SH = Path(a.shots); SH.mkdir(parents=True, exist_ok=True)
        for vw, vh in ((1280, 800), (390, 844)):
            def fs(p):
                hide_fixed(p)
                for sid, g, ts, names in SC:
                    goto_scene(p, sid)
                    for t in ts:
                        seek(p, g, t); p.query_selector('#%s .t3-stage' % sid).screenshot(path=str(SH / ('%s_w%d_t%03d.png' % (sid, vw, int(round(t * 10))))))
                return 1
            run(pw, '?gl=1', vw=vw, vh=vh, fn=fs)
        print('  画面写真 →', SH)
print('結果: PASS %d / FAIL %d' % (n[0] - len(fails), len(fails))); sys.exit(1 if fails else 0)
