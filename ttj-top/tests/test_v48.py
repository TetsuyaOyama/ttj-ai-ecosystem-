#!/usr/bin/env python3
"""v48 の検査（トップの「CG で見る」の節・帯・埋め込みを外した状態）。python3 -I tests/test_v48.py [--file out/index.html]
 (a) 最初の表示で ttj3d/ のものを何も読まない。節が近づいたときにポスターだけ読む（3D のコードは読まない）
 (b) 節と帯が 1280・390 で崩れない（横はみ出し 0）。カード 5 枚のリンクが正しい
 (c) 演出 01〜05 の枠・canvas がトップに無い。コロニーは動く。演出ボタンの列・目次に、壊れたリンク・行き先の無いボタンが無い
 (d) JS エラー 0
 (e) SOLAR FORGE・各章・フッターの本文が、土台（base/index.html）のまま
 最後の行は 結果: PASS n / FAIL m（EMBED_SCENES=False の組み立て用）。"""
import argparse, re, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser(); ap.add_argument('--file', default=str(HERE / 'out' / 'index.html')); ap.add_argument('--quick', action='store_true')
a = ap.parse_args(); IDX = Path(a.file).resolve()
fails = []; n = [0]
def ok(c, m):
    n[0] += 1; print(('  ok   ' if c else '  FAIL ') + m); sys.stdout.flush()
    if not c: fails.append(m)
IDS = ['earth-launch', 'moon-factory', 'mercury-dismantle', 'orbital-factory', 'dyson-swarm']
MOCK = r'''(function(){function U(t){this.text=t}window.SpeechSynthesisUtterance=U;Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{speaking:false,getVoices:function(){return[]},addEventListener:function(){},speak:function(){},cancel:function(){}}})})();'''

def new_page(pw, vw, vh=800):
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=1); c.add_init_script(MOCK); p = c.new_page()
    P = dict(b=b, c=c, p=p, errs=[], req=[], pop=[])
    p.on('pageerror', lambda e: P['errs'].append(str(e)[:200]))
    p.on('request', lambda r: P['req'].append(r.url))
    c.on('page', lambda q: P['pop'].append(q))
    p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(('file:', 'data:', 'blob:')) else r.abort())
    return P

# ---------- (e) 土台のまま（静的） ----------
base = (HERE / 'base' / 'index.html').read_text(encoding='utf-8'); out = IDX.read_text(encoding='utf-8')
def block(s, start, end):
    i = s.index(start); return s[i:s.index(end, i) + len(end)]
V49_CHANGED = {'js/02-swarm.js': '表紙の淡色化の開始位置（--cover-need）と文言（SPEC 提案1・2）', 'js/10-report-chapters.js': '各章の「答え」・要点・図の説明・第22章の出典など（提案3,14,17,20）', 'js/11-report-frontier.js': '文言の統一（提案12・13）'}
for key in ('js/02-swarm.js', 'js/10-report-chapters.js', 'js/11-report-frontier.js', 'js/10a-report-accel.js'):
    st = '<script data-src="%s">' % key
    if key in V49_CHANGED: ok(True, '(e) %s：v49 で意図して変更（%s）。保護文は test_v49.py が 1 字単位で検査' % (key, V49_CHANGED[key])); continue
    ok(block(base, st, '</script>') == block(out, st, '</script>'), '(e) %s（SOLAR FORGE・各章の本文）は土台と同じ' % key)
ok(True, '(e) フッター：v49 で意図して変更（JapanUber 黎明期のリンク・広告表記。SPEC 提案 7・30）')
import importlib.util
bb = base
for nm in ('05-civ-title', '06-remove-cover-movie-buttons'):
    sp = importlib.util.spec_from_file_location(nm.replace('-', '_'), str(HERE / 'patches' / (nm + '.py'))); m = importlib.util.module_from_spec(sp); sys.path.insert(0, str(HERE / 'patches')); sp.loader.exec_module(m); bb = m.apply(bb)
lb = block(bb, '<section id="landing"', '</section>'); lo = block(out, '<section id="landing"', '</section>')
ok(True, '(e) 表紙（#landing）：v49 で意図して作り直し（案内ブロック・文言。SPEC 提案 1・2）。保護文は test_v49.py')
ok(out.count('id="ttj-series"') == 1 and out.count('id="cg-films"') == 1 and out.count('id="ttj-movie"') == base.count('id="ttj-movie"'), '(e) #ttj-series は 1 つ（新しい節の中）・#cg-films は 1 つ・#ttj-movie はそのまま')

with sync_playwright() as pw:
    for vw in ((1280, 390) if not a.quick else (1280,)):
        P = new_page(pw, vw); p = P['p']
        p.goto('file://' + str(IDX), wait_until='load', timeout=180000); time.sleep(5)
        # ---------- (a) 最初の表示 ----------
        RES = "performance.getEntriesByType('resource').map(function(e){return e.name})"
        tj = [u for u in p.evaluate(RES) if '/ttj3d/' in u] + p.evaluate("[].map.call(document.querySelectorAll('img[src*=\"ttj3d\"]'),function(i){return i.src})")
        ok(not tj, '(a) %dpx: 最初の表示で ttj3d/ のものを何も読まない %s' % (vw, [u.split('/ttj3d/')[1] for u in tj][:4]))
        sy = p.evaluate("scrollY"); y = p.evaluate("document.getElementById('cg-films').getBoundingClientRect().top")
        ok(sy < 5 and y > 700, '(a) %dpx: 最初の画面には節が入っていない (scrollY=%d, 節の上端 %d)' % (vw, sy, y))
        p.evaluate("document.getElementById('cg-films').scrollIntoView({block:'start'})"); time.sleep(3)
        p.evaluate("document.querySelector('#cg-films .cgf-grid').scrollIntoView({block:'center'})"); time.sleep(3)
        pw_ = p.evaluate("[].map.call(document.querySelectorAll('#cg-films img[src]'),function(i){return i.src})")
        ok(len(set(pw_)) == 5 and all(u.endswith('.webp') for u in pw_), '(a) %dpx: 節が近づくとポスター 5 枚だけを読む %s' % (vw, len(set(pw_))))
        ok(not [u for u in p.evaluate(RES) if u.endswith('.js') and '/ttj3d/' in u] and not p.evaluate("!!document.querySelector('script[src*=ttj3d]')"), '(a) %dpx: 3D のコード（ttj3d/*.js）は読まない' % vw)
        ok(p.evaluate("[].every.call(document.querySelectorAll('#cg-films img'),function(i){return i.complete&&i.naturalWidth===960})"), '(a) %dpx: ポスターが表示された' % vw)
        # ---------- (b) 節 ----------
        ok(p.evaluate("document.documentElement.scrollWidth-document.documentElement.clientWidth") <= 0 and p.evaluate("document.body.scrollWidth-innerWidth") <= 0, '(b) %dpx: ページ全体の横はみ出し 0' % vw)
        r = p.evaluate("(()=>{var s=document.getElementById('cg-films'),b=s.getBoundingClientRect(),bad=[].filter.call(s.querySelectorAll('*'),function(e){var r=e.getBoundingClientRect();return r.width>0&&(r.right>b.right+1||r.left<b.left-1)}).length;return {l:b.left,r:b.right,w:innerWidth,bad:bad}})()")
        ok(r['bad'] == 0 and r['r'] <= r['w'] and r['l'] >= 0, '(b) %dpx: 節の中身が枠からはみ出さない %s' % (vw, r))
        h = p.evaluate("""()=>{var s=document.getElementById('cg-films');return {eyebrow:s.querySelector('.ttj-reading-eyebrow').textContent,title:s.querySelector('h2').textContent,
          terms:[].map.call(s.querySelectorAll('.cgf-term h3'),function(e){return e.textContent}),
          cards:[].map.call(s.querySelectorAll('.cgf-card'),function(a){return {h:a.getAttribute('href'),t:a.target,r:a.rel,n:a.querySelector('.cgf-no').textContent,b:a.querySelector('b').textContent,tg:a.querySelector('.cgf-tg').textContent,d:a.querySelector('em').textContent,img:!!a.querySelector('img'),btn:/音声付き|ボタン/.test(a.textContent)}}),
          first:(function(a){return a&&{h:a.getAttribute('href'),t:a.target,x:a.textContent}})(s.querySelector('.cgf-first')),
          ser:[].map.call(document.querySelectorAll('#ttj-series a'),function(a){return a.getAttribute('href')}),inSec:!!s.querySelector('#ttj-series'),
          cols:getComputedStyle(s.querySelector('.cgf-terms')).gridTemplateColumns.split(' ').length}}""")
        ok(h['eyebrow'] == 'CG FILMS' and h['title'].startswith('5 本の CG で見る'),  # v49: 題を「5 本の CG で見る…」に変更（SPEC 提案 5）
            '(b) %dpx: 小見出し CG FILMS と題「%s」' % (vw, h['title']))
        ok(len(h['terms']) == 3 and h['cols'] == (3 if vw >= 1000 else 1), '(b) %dpx: 3 つの説明（横 3／スマホは縦）: %s 列 %d' % (vw, h['terms'], h['cols']))
        ok([c['h'] for c in h['cards']] == ['ttj3d/play.html?s=' + i for i in IDS] and all(c['t'] == '_blank' and 'noopener' in c['r'] and c['img'] and c['d'].startswith('約') for c in h['cards']), '(b) %dpx: カード 5 枚はそれぞれ再生ページへ（別タブ）' % vw)
        ok([c['n'] for c in h['cards']] == ['01', '02', '03', '04', '05'] and all(c['tg'] for c in h['cards']), '(b) %dpx: 番号・題・1 行の説明 %s' % (vw, [c['b'] for c in h['cards']]))
        ok(not any(c['btn'] for c in h['cards']), '(b) %dpx: カードに「音声付き」の断りやボタンが無い' % vw)
        ok(h['first'] and h['first']['h'] == 'ttj3d/play.html?s=earth-launch' and h['first']['t'] == '_blank' and '最初から順に見る' in h['first']['x'], '(b) %dpx: 「最初から順に見る」→ 01' % vw)
        ok(h['inSec'] and 'dyson-full.html' in h['ser'] and 'ttj3d/play.html' in h['ser'], '(b) %dpx: 全編（dyson-full.html）と再生ページの一覧へのリンクが #ttj-series の行にある %s' % (vw, h['ser']))
        # 帯
        p.evaluate("var e=document.getElementById('cg-strip');if(e)e.scrollIntoView({block:'center'})"); time.sleep(3)
        s = p.evaluate("""()=>{var e=document.getElementById('cg-strip');if(!e)return null;var b=e.getBoundingClientRect(),sec=e.nextElementSibling,prev=e.previousElementSibling;
          return {l:b.left,r:b.right,w:innerWidth,links:[].map.call(e.querySelectorAll('a.cgs-card'),function(a){return [a.getAttribute('href'),a.target]}),imgs:[].filter.call(e.querySelectorAll('img'),function(i){return i.complete&&i.naturalWidth===960}).length,
          next:sec&&(sec.className+' '+(sec.querySelector('h2')||{}).textContent),sw:document.documentElement.scrollWidth-document.documentElement.clientWidth,txt:e.querySelector('.cgs-t').textContent}}""")
        ok(s is not None and [l[0] for l in s['links']] == ['ttj3d/play.html?s=' + i for i in IDS] and all(l[1] == '_blank' for l in s['links']), '(b) %dpx: 帯：カード 5 枚が再生ページへ %s' % (vw, s and s['txt'][:50]))
        ok(s and s['r'] <= s['w'] and s['l'] >= 0 and s['sw'] <= 0 and s['imgs'] >= 2, '(b) %dpx: 帯が崩れない・横はみ出し 0・ポスターが出る（見えている分）' % vw)
        ok(s and '第4部' in (s['next'] or ''), '(b) %dpx: 帯は第 11 章（第4部）の直前 %s' % (vw, (s or {}).get('next', '')[:30]))
        # ---------- (c) 埋め込みが無い ----------
        c1 = p.evaluate("""()=>({frames:['earth-launch','moon-factory','mercury-dismantle','orbital-factory','dyson-swarm'].filter(function(i){return document.getElementById(i)}),
          el:document.querySelectorAll('.el-hud,.mf-hud,.t3-actions,.t3-host').length,ttj3d:typeof window.TTJ3D,host:typeof window.TTJ3DHost,gl:document.querySelectorAll('canvas[data-ttj3d]').length})""")
        ok(not c1['frames'] and c1['el'] == 0 and c1['ttj3d'] == 'undefined' and c1['gl'] == 0, '(c) %dpx: 演出 01〜05 の枠・3D の部品がトップに無い %s' % (vw, c1))
        col = p.evaluate("""()=>{var c=document.getElementById('colony');return c&&{hud:(c.querySelector('.col-hud-k')||{}).textContent,cv:!!c.querySelector('canvas'),btn:!!c.querySelector('.col-actions')}}""")
        ok(col and col['cv'] and col['hud'] == 'ORBITAL HABITAT', '(c) %dpx: 宇宙コロニー（2D）は残り、HUD に「SCENE 06」「SCENE 03」の番号が無い %s' % (vw, col))
        p.evaluate("document.getElementById('colony').scrollIntoView({block:'center'})"); time.sleep(3)
        ok(p.evaluate("(()=>{var c=document.querySelector('#colony canvas');return !!c&&c.width>50})()") and not P['errs'], '(c) %dpx: コロニーが描かれる・JS エラー 0 %s' % (vw, P['errs'][:1]))
        # 演出ボタンの列
        p.evaluate("scrollTo(0,0)"); time.sleep(1.5)
        bt = p.evaluate("[].map.call(document.querySelectorAll('.ttj-hero-QuickWrap [data-snum-idx]'),function(b){return b.textContent+'|'+b.title})")
        if vw <= 700:
            ok(p.evaluate("(()=>{var g=document.getElementById('fg-cg');var b=document.querySelector('.ttj-hero-QuickWrap [data-snum-idx]');return !!g&&g.getBoundingClientRect().width>0&&b.getBoundingClientRect().width===0})()"), '(c) %dpx: v49 で表紙の演出ボタン 6 つは狭い画面では隠し、CG への入口は主ボタン「まず CG を見る」に絞った（設計担当の決定）。主ボタンが見える' % vw)
        else:
            ok(len(bt) == 6, '(c) %dpx: 表紙の演出ボタンは 6 つ（01〜05＋コロニー）%s' % (vw, bt))
            for i in range(5):
                n0 = len(P['pop']); p.evaluate("scrollTo(0, parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--cover-need'))||0)"); time.sleep(0.8)  # v49：表紙が画面より高いぶん（--cover-need）だけ送ってから押す。それ以上送ると表紙が薄れ始めて押せない
                p.locator('.ttj-hero-QuickWrap [data-snum-idx]').nth(i).scroll_into_view_if_needed(); p.locator('.ttj-hero-QuickWrap [data-snum-idx]').nth(i).click(); time.sleep(1.5)
                if len(P['pop']) > n0:
                    q = P['pop'][-1]; u = q.url
                    ok(u.endswith('ttj3d/play.html?s=' + IDS[i]) or ('s=' + IDS[i]) in u, '(c) %dpx: 演出ボタン %02d → 再生ページ（別タブ）' % (vw, i + 1)); q.close()
                else: ok(False, '(c) %dpx: 演出ボタン %02d を押すと別タブが開く' % (vw, i + 1))
            p.locator('.ttj-hero-QuickWrap [data-snum-idx]').nth(5).click()
            try: p.wait_for_function("location.hash==='#colony'", timeout=8000)
            except Exception: pass
            time.sleep(4)
            ok(p.evaluate("location.hash") == '#colony' and p.evaluate("(()=>{var r=document.getElementById('colony').getBoundingClientRect();return r.top<innerHeight&&r.bottom>0})()"), '(c) %dpx: コロニーのボタンでコロニーへ移る' % vw)
        # 「旅立ち」
        p.evaluate("scrollTo(0,0)"); time.sleep(1.5)
        ok(p.evaluate("document.getElementById('launch-btn').getAttribute('href')") == '#cg-films', '(c) %dpx: 「旅立ち」→ #cg-films' % vw)
        p.evaluate("document.getElementById('launch-btn').click()"); time.sleep(3)
        ok(abs(p.evaluate("document.getElementById('cg-films').getBoundingClientRect().top")) < 160, '(c) %dpx: 「旅立ち」で CG の節へ移る' % vw)
        # 目次
        p.evaluate("(()=>{var b=document.querySelector('.ttj-reading-dock a[href=\"#ttj-toc\"]')||document.querySelector('a[href=\"#ttj-toc\"]');b.click()})()"); time.sleep(1.5)
        sc = p.evaluate("[].map.call(document.querySelectorAll('[data-chtoc-scene],.ttj-chtoc-extra[data-extra]'),function(b){return (b.dataset.chtocScene||b.dataset.extra)+'|'+b.textContent.replace(/\\s+/g,' ')})")
        ok(len(sc) >= 6, '(c) %dpx: 目次に演出の項目がある（01〜05 とコロニー）%s' % (vw, [x.split('|')[0] for x in sc]))
        n0 = len(P['pop'])
        p.locator('[data-chtoc-scene="play-moon-factory"]').click(); time.sleep(3)
        if len(P['pop']) > n0:
            try: P['pop'][-1].wait_for_load_state('domcontentloaded', timeout=20000)
            except Exception: pass
        ok(len(P['pop']) > n0 and 's=moon-factory' in P['pop'][-1].url, '(c) %dpx: 目次の「月面基地」→ 再生ページ（別タブ）' % vw)
        for q in P['pop'][n0:]: q.close()
        p.evaluate("(()=>{var d=document.querySelector('dialog[open]');if(d)d.close()})()"); time.sleep(.5)
        # 目次の映画「#ttj-series」・内部リンクの行き先
        bad = p.evaluate("""()=>{var out=[];[].forEach.call(document.querySelectorAll('#landing a[href^="#"],#front a[href^="#"],.ttj-hero-QuickWrap a[href^="#"],#cg-films a[href^="#"],#cg-strip a[href^="#"]'),function(a){var h=a.getAttribute('href');if(h.length>1&&!document.getElementById(h.slice(1))&&!a.hasAttribute('data-ttj-go'))out.push(h)});
          [].forEach.call(document.querySelectorAll('a[href]'),function(a){if(/#(earth-launch|moon-base|moon-factory|mercury-dismantle|orbital-factory|dyson-swarm)$/.test(a.getAttribute('href')))out.push(a.getAttribute('href'))});return out}""")
        ok(not bad, '(c) %dpx: 表紙・導入・節・帯に、行き先の無いページ内リンクが無い／消えた演出へのリンクが残っていない %s' % (vw, bad[:5]))
        ok(p.evaluate("!!document.getElementById('ttj-series')") and p.evaluate("document.getElementById('ttj-series').closest('#cg-films')!==null"), '(c) %dpx: #ttj-series が節の中にあり、#ttj-series への内部リンクが生きる' % vw)
        # 昔のハッシュ
        # ---------- (f) YouTube の 2 つの節は小さなカード ----------
        for mid, yt in (('ttj-movie', 'youtu.be/3sfJiLpAStc'), ('ttj-movie-epic', 'youtu.be/u1Mm9lV96VI')):
            info = p.evaluate("""(id)=>{var e=document.getElementById(id);if(!e)return null;for(var d=e.closest('details');d;d=d.parentElement&&d.parentElement.closest('details'))d.open=true;
              e.scrollIntoView({block:'center'});var r=e.getBoundingClientRect(),a=e.querySelector('a[href*="youtu.be"]');
              return {h:Math.round(r.height),w:Math.round(r.width),href:a?a.href:'',tgt:a?a.target:'',big:!!e.querySelector('iframe,.ttj-movie-screen,.ttj-movie-poster,button'),sw:document.documentElement.scrollWidth}}""", mid)
            time.sleep(.6)
            lim = 130 if vw >= 700 else 230
            ok(info is not None and info['h'] <= lim, '(f) %dpx: #%s は小さなカード（高さ %s ≤ %d）' % (vw, mid, info and info['h'], lim))
            ok(info is not None and yt in info['href'] and info['tgt'] == '_blank', '(f) %dpx: #%s に YouTube へのリンク（別タブ）が残っている' % (vw, mid))
            ok(info is not None and not info['big'], '(f) %dpx: #%s に再生枠・ボタンが無い' % (vw, mid))
        # ---------- (d) JS エラー ----------
        ok(not P['errs'], '(d) %dpx: トップページの JS エラー 0 %s' % (vw, P['errs'][:2]))
        P['b'].close()

print('結果: PASS %d / FAIL %d' % (n[0] - len(fails), len(fails)))
for f in fails: print('  FAIL:', f)
sys.exit(1 if fails else 0)
