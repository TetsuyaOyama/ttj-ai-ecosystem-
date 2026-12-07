#!/usr/bin/env python3
"""v50 の検査（館内図 = 宇宙船の見取り図）。python3 -I tests/test_v50.py [--file out-v50/index.html]
 (a) 静的：創業者メモ・ul.sn-plan が out-v49 と同じ／題が DECK PLAN／details は初期状態で open（JS 不可でも一覧が使える）
 (b) 1280×800・393×659・393×745：JS エラー 0・外部通信 0／開くと区画 12 個（ページ内 2 ＋ R-01〜R-10）／一覧は閉じている
 (c) 各区画を押す → 案内カードの名前・説明・「入る」の href/target/rel（または data-nav）が ul.sn-plan と一致。押しただけでは動かない
 (d) 「入る」：ページ内→閉じて飛ぶ／R-01→閉じる／外部リンク→閉じる／Esc で閉じる
 (e) Tab・Shift+Tab がパネルの外へ出ない（一覧が閉じていても開いていても）
 (f) 字の大きさ（区画名 ≥12px・短い名前 ≥10px）と、区画の字が枠からはみ出さない（幅 320〜430）／案内カードの高さが選択で変わらない
 (g) prefers-reduced-motion で動きが止まる
 期待値は ul.sn-plan から読み取る（URL をこのファイルに書かない）。最後の行は 結果: PASS n / FAIL m。"""
import argparse, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser(); ap.add_argument('--file', default=str(HERE / 'out-v50' / 'index.html'))
a = ap.parse_args(); IDX = Path(a.file).resolve()
fails = []; n = [0]
def ok(c, m):
    n[0] += 1; print(('  ok   ' if c else '  FAIL ') + m); sys.stdout.flush()
    if not c: fails.append(m)

# ---------- (a) 静的 ----------
out = IDX.read_text(encoding='utf-8'); v49 = (HERE / 'out-v49' / 'index.html').read_text(encoding='utf-8')
def cut(s, st, en):
    i = s.find(st)
    if i < 0: return None
    j = s.find(en, i)
    return None if j < 0 else s[i:j + len(en)]
m49 = cut(v49, '<aside class="sn-memo"', '</aside>'); m50 = cut(out, '<aside class="sn-memo"', '</aside>')
ok(m49 is not None and len(m49) > 300 and m49 == m50, '(a) 創業者メモは out-v49 と 1 字も違わない（%s 字）' % len(m49 or ''))
u49 = cut(v49, '<ul class="sn-plan">', '</ul>'); u50 = cut(out, '<ul class="sn-plan">', '</ul>')
import re as _re  # v54：配管溶接・ハイヤーの href だけ公開ショーケースへ付け替えた。それ以外は 1 字も違わない（付け替え先を元の名前に戻して比べる）
u50 = _re.sub(r'href="https://[^"]+/showcase/(piping|hire)/"', lambda m: 'href="%s.html"' % m.group(1), u50 or '')
ok(u49 is not None and u49 == u50, '(a) ul.sn-plan（一覧）は out-v49 と、piping/hire の href の付け替えを除いて 1 字も違わない')
ok('DECK PLAN / 館内図' in out and 'FLOOR PLAN' not in out, '(a) 題は DECK PLAN / 館内図')
ok('<details class="ship-list" open>' in out, '(a) 一覧の details は初期状態で open（JS が使えない端末でも使える）')
for w in ('http://', 'https://'):
    pass

MOCK = r'''(function(){function U(t){this.text=t}window.SpeechSynthesisUtterance=U;Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{speaking:false,getVoices:function(){return[]},addEventListener:function(){},speak:function(){},cancel:function(){}}})})();'''
def new_page(pw, vw, vh, **kw):
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=1, **kw); c.add_init_script(MOCK); p = c.new_page()
    P = dict(b=b, c=c, p=p, errs=[], ext=[])
    p.on('pageerror', lambda e: P['errs'].append(str(e)[:200]))
    def route(r):
        u = r.request.url
        if u.startswith(('file:', 'data:', 'blob:')): r.continue_()
        else: P['ext'].append(u); r.abort()
    p.route('**/*', route); return P
def load(P):
    P['p'].goto('file://' + str(IDX), wait_until='load', timeout=180000); time.sleep(4)
def open_menu(p):
    p.click('#sn-menu-btn'); time.sleep(1.0)
def is_open(p): return p.evaluate("!document.getElementById('sn-overlay').hidden")
def in_panel(p): return p.evaluate("document.getElementById('sn-overlay').contains(document.activeElement)")

PLAN_JS = """(k)=>{const li=document.querySelector('ul.sn-plan li[data-room="'+k+'"]');if(!li)return null;const a=li.querySelector('a,button');
 return {b:li.querySelector('b').textContent,small:li.querySelector('small').textContent,tag:li.querySelector('i').textContent,
  tag_name:a.tagName,href:a.getAttribute('href'),target:a.getAttribute('target'),rel:a.getAttribute('rel'),nav:a.getAttribute('data-nav')}}"""
ROOMS = ['report', 'power', 'semi', 'server', 'sdv', 'finance', 'piping', 'hire', 'bichiku', 'blog']
LOCAL = {'bridge': '#ttj-start', 'obs': '#cg-films'}

with sync_playwright() as pw:
    for vw, vh in ((1280, 800), (393, 659), (393, 745)):
        tag = '%dx%d' % (vw, vh)
        P = new_page(pw, vw, vh); p = P['p']; load(P)
        ok(p.evaluate("document.querySelector('details.ship-list')!==null && !document.querySelector('details.ship-list').open"), '(b) %s: 見取り図ができて、一覧(details)は閉じている' % tag)
        open_menu(p)
        cells = p.evaluate("[...document.querySelectorAll('#sn-overlay .ship-cell')].map(b=>b.dataset.room)")
        ok(len(cells) == 12 and cells == ['bridge', 'obs', 'report', 'sdv', 'server', 'semi', 'finance', 'piping', 'hire', 'bichiku', 'power', 'blog'],
           '(b) %s: 区画は 12 個（船首→船尾の順）%s' % (tag, cells))
        ok(all(p.evaluate("(k)=>document.querySelector('#sn-overlay .ship-cell[data-room=\"'+k+'\"]').tagName", k) == 'BUTTON' for k in cells), '(b) %s: 区画はすべて本物の <button>' % tag)
        sel = p.evaluate("[...document.querySelectorAll('.ship-cell[aria-pressed=true]')].map(b=>b.dataset.room)")
        ok(sel == ['report'], '(b) %s: 開いたとき選ばれているのは現在地（書庫デッキ）だけ %s' % (tag, sel))
        ok(p.evaluate("document.activeElement.id") == 'sn-close', '(b) %s: フォーカスは「閉じる ×」' % tag)
        ok(p.evaluate("document.querySelector('.ship-cell[data-room=report]').getAttribute('aria-current')") == 'page', '(b) %s: 現在地の区画に aria-current=page（点滅の灯と「現在地」）' % tag)
        ok(p.evaluate("getComputedStyle(document.querySelector('.ship-here')).display") != 'none', '(b) %s: 「現在地」の字が出ている' % tag)
        url0 = p.url; y0 = p.evaluate('scrollY'); h0 = None
        # (c) 各区画
        for k in list(LOCAL) + ROOMS:
            p.click('.ship-cell[data-room=%s]' % k); time.sleep(.15)
            got = p.evaluate("""()=>{const i=document.getElementById('ship-info'),g=i.querySelector('.si-go');return {name:i.querySelector('.si-name').textContent,desc:i.querySelector('.si-desc').textContent,
              tag:g.tagName,href:g.getAttribute('href'),target:g.getAttribute('target'),rel:g.getAttribute('rel'),nav:g.getAttribute('data-nav'),txt:g.textContent,h:Math.round(i.getBoundingClientRect().height),
              pressed:[...document.querySelectorAll('.ship-cell[aria-pressed=true]')].map(b=>b.dataset.room)}}""")
            if h0 is None: h0 = got['h']
            if k in LOCAL:
                ok(got['tag'] == 'A' and got['href'] == LOCAL[k] and got['pressed'] == [k] and got['name'] and got['desc'], '(c) %s %s: ページ内の入口 %s（案内カードに名前と説明）' % (tag, k, got['href']))
            else:
                e = p.evaluate(PLAN_JS, k)
                same = got['name'] == e['b'] and got['desc'] == e['small']
                if e['tag_name'] == 'A':
                    same = same and got['tag'] == 'A' and got['href'] == e['href'] and got['target'] == e['target'] and got['rel'] == e['rel'] and got['txt'].startswith('入る ↗')
                else:
                    same = same and got['tag'] == 'BUTTON' and got['nav'] == e['nav'] and got['txt'] == '入る →'
                ok(same and got['pressed'] == [k], '(c) %s %s: 案内カードの名前・説明・「入る」が ul.sn-plan と一致' % (tag, k))
            ok(got['h'] == h0, '(c) %s %s: 案内カードの高さが変わらない（%s）' % (tag, k, got['h']))
        ok(p.url == url0 and p.evaluate('scrollY') == y0 and is_open(p), '(c) %s: 区画を押しただけではページは動かず、パネルも開いたまま' % tag)
        # (d) 入る
        p.click('.ship-cell[data-room=bridge]'); p.click('#ship-info .si-go'); time.sleep(1.8)
        top = p.evaluate("document.getElementById('ttj-start').getBoundingClientRect().top")
        ok((not is_open(p)) and p.evaluate('scrollY') > 100 and top < 400, '(d) %s: 艦橋の「入る」→ パネルが閉じて #ttj-start へ飛ぶ（top=%d）' % (tag, top))
        open_menu(p); p.click('.ship-cell[data-room=obs]'); p.click('#ship-info .si-go'); time.sleep(1.8)
        top = p.evaluate("document.getElementById('cg-films').getBoundingClientRect().top")
        ok((not is_open(p)) and top < 400, '(d) %s: 展望デッキの「入る」→ パネルが閉じて #cg-films へ飛ぶ（top=%d）' % (tag, top))
        open_menu(p); p.click('.ship-cell[data-room=report]'); p.click('#ship-info .si-go'); time.sleep(1.5)
        ok(not is_open(p), '(d) %s: R-01 の「入る」でパネルが閉じる' % tag)
        open_menu(p); p.click('.ship-cell[data-room=blog]'); p.click('#ship-info .si-go'); time.sleep(.8)
        ok(not is_open(p), '(d) %s: 外部リンクの「入る」でパネルが閉じる' % tag)
        open_menu(p); p.keyboard.press('Escape'); time.sleep(.5)
        ok(not is_open(p), '(d) %s: Esc で閉じる' % tag)
        # (e) Tab
        for opened in (False, True):
            open_menu(p)
            if opened: p.click('.ship-list summary'); time.sleep(.2); p.focus('#sn-close')
            stay = True; seen = set()
            for _ in range(40):
                p.keyboard.press('Tab'); stay = stay and in_panel(p); seen.add(p.evaluate("document.activeElement.dataset.room||document.activeElement.className||document.activeElement.tagName"))
            for _ in range(40):
                p.keyboard.press('Shift+Tab'); stay = stay and in_panel(p)
            ok(stay and is_open(p), '(e) %s: 一覧が%sとき、Tab/Shift+Tab を 40 回ずつ押してもパネルの外へ出ない' % (tag, '開いた' if opened else '閉じた'))
            p.keyboard.press('Escape'); time.sleep(.4)
        # キーボードで区画を選ぶ（Enter／Space）。順は船首→船尾
        open_menu(p); p.focus('#sn-close'); p.keyboard.press('Tab')
        first = p.evaluate("document.activeElement.dataset.room")
        p.keyboard.press('Tab'); second = p.evaluate("document.activeElement.dataset.room")
        ok((first, second) == ('bridge', 'obs'), '(e) %s: 「閉じる」の次の Tab は 艦橋 → 展望デッキ の順 %s' % (tag, (first, second)))
        p.keyboard.press('Enter'); ok(p.evaluate("document.querySelector('.ship-cell[data-room=obs]').getAttribute('aria-pressed')") == 'true', '(e) %s: Enter で区画を選べる' % tag)
        p.keyboard.press('Tab'); p.keyboard.press('Space'); ok(p.evaluate("document.querySelector('.ship-cell[data-room=report]').getAttribute('aria-pressed')") == 'true', '(e) %s: Space で区画を選べる' % tag)
        p.keyboard.press('Escape'); time.sleep(.3)
        ok(not P['errs'], '(b) %s: JS エラー 0 %s' % (tag, P['errs'][:2]))
        newx = [u for u in P['ext'] if 'fonts.googleapis.com' not in u and 'fonts.gstatic.com' not in u]
        ok(not newx, '(b) %s: 新しい外部通信 0（もとからある Web フォントの読み込み %d 件は遮断して確認）%s' % (tag, len(P['ext']) - len(newx), newx[:2]))
        P['b'].close()

    # (f) 字の大きさとはみ出し（幅 320〜430）
    for vw, vh in ((320, 568), (360, 740), (393, 659), (430, 932), (1280, 800)):
        P = new_page(pw, vw, vh); p = P['p']; load(P); open_menu(p)
        r = p.evaluate("""()=>{const bad=[];let minB=99,minS=99;
          document.querySelectorAll('.ship-cell').forEach(c=>{
            const nm=c.dataset.room;
            [['b',c.querySelector('b')],['small',c.querySelector('small')],['i',c.querySelector('i')]].forEach(([t,e])=>{ if(e.scrollWidth>e.clientWidth+0.5) bad.push(nm+':'+t+' '+e.scrollWidth+'>'+e.clientWidth)});
            if(c.scrollWidth>c.clientWidth+0.5) bad.push(nm+':cell-w '+c.scrollWidth+'>'+c.clientWidth);
            if(c.scrollHeight>c.clientHeight+1) bad.push(nm+':cell-h '+c.scrollHeight+'>'+c.clientHeight);
            minB=Math.min(minB,parseFloat(getComputedStyle(c.querySelector('b')).fontSize)); minS=Math.min(minS,parseFloat(getComputedStyle(c.querySelector('small')).fontSize));});
          // 区画どうしの重なり
          const rs=[...document.querySelectorAll('.ship-cell')].map(c=>[c.dataset.room,c.getBoundingClientRect()]);
          for(let i=0;i<rs.length;i++)for(let j=i+1;j<rs.length;j++){const a=rs[i][1],b=rs[j][1];if(a.left<b.right-.5&&b.left<a.right-.5&&a.top<b.bottom-.5&&b.top<a.bottom-.5)bad.push('overlap '+rs[i][0]+'/'+rs[j][0]);}
          const ship=document.querySelector('.ship').getBoundingClientRect();
          rs.forEach(([k,b])=>{if(b.left<ship.left-.5||b.right>ship.right+.5||b.top<ship.top-.5||b.bottom>ship.bottom+.5)bad.push('outside '+k)});
          const info=document.getElementById('ship-info');
          const ib=[...info.children].map(e=>e.scrollWidth>e.clientWidth+.5?e.className+' '+e.scrollWidth+'>'+e.clientWidth:null).filter(Boolean);
          return {bad:bad.concat(ib),minB,minS,sw:document.documentElement.scrollWidth,iw:innerWidth,shipH:Math.round(ship.height),shipW:Math.round(ship.width)}}""")
        ok(not r['bad'], '(f) %dpx: 区画の字が枠からはみ出さない・区画が重ならない・船の外に出ない・案内カードも %s' % (vw, r['bad'][:5]))
        ok(r['minB'] >= 12 and r['minS'] >= 10, '(f) %dpx: 区画名 %spx（≥12）／短い名前 %spx（≥10）' % (vw, r['minB'], r['minS']))
        ok(r['sw'] <= r['iw'], '(f) %dpx: 横はみ出し 0（船 %dx%d）' % (vw, r['shipW'], r['shipH']))
        P['b'].close()

    # (g) reduced motion
    P = new_page(pw, 393, 745, reduced_motion='reduce'); p = P['p']; load(P); open_menu(p)
    g = p.evaluate("""()=>({scan:getComputedStyle(document.querySelector('.ship-scan')).display, flame:getComputedStyle(document.querySelector('.sv-flame')).animationName,
        glow:getComputedStyle(document.querySelector('.ship-cell.glow')).animationName, blink:getComputedStyle(document.querySelector('.ship-here'),'::before').animationName})""")
    ok(g['scan'] == 'none' and g['flame'] == 'none' and g['glow'] == 'none' and g['blink'] == 'none', '(g) reduced-motion：走査線・噴射・枠の光・現在地の灯が止まる %s' % g)
    P['b'].close()
    P = new_page(pw, 393, 745); p = P['p']; load(P); open_menu(p)
    g = p.evaluate("""()=>({scan:getComputedStyle(document.querySelector('.ship-scan')).animationName, flame:getComputedStyle(document.querySelector('.sv-flame')).animationName,
        glow:getComputedStyle(document.querySelector('.ship-cell.glow')).animationName})""")
    ok(g['scan'] != 'none' and g['flame'] != 'none' and g['glow'] != 'none', '(g) 通常：走査線・噴射・枠の光は動く %s' % g)
    P['b'].close()

    # (h) JS が使えないとき：一覧がそのまま使える
    P = new_page(pw, 393, 745, java_script_enabled=False); p = P['p']; load(P)
    ok(p.evaluate("document.querySelector('details.ship-list').open") is True and p.evaluate("document.querySelectorAll('ul.sn-plan li').length") == 10, '(h) JS なし：一覧（10 区画）は開いたまま')
    P['b'].close()

print('結果: PASS %d / FAIL %d' % (n[0] - len(fails), len(fails)))
if fails:
    print('FAILED:'); [print('  -', f) for f in fails]
sys.exit(1 if fails else 0)
