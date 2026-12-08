#!/usr/bin/env python3
"""v49 の検査（分かりやすさの改善）。python3 -I tests/test_v49.py [--file out-v49/index.html]
 (1) JS エラー 0（1280・390）・外部への通信 0
 (2) 表紙の主ボタン 2 つの行き先 (#launch-btn「▶ 映像 2:55」→ #feature-film / #fg-read → 第1章。v55 で #fg-cg を #launch-btn に置き換え)
 (3) 移した節の id がそれぞれ 1 つ。ページ内リンクで行き先の無いもの 0
 (4) 目次・用語ボタン・用語集リンク・映像リンクで移動できる
 (5) 保護する本文（PROJECTION A〜F・P1〜P6・創業者の詩・付録コラムの本文）が土台と 1 字も違わない
 (6) 22 章すべてに「答え」があり、閉じた状態で見える
 (7) スライダー 4 つに名前がある
最後の行は 結果: PASS n / FAIL m。"""
import argparse, re, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser(); ap.add_argument('--file', default=str(HERE / 'out-v49' / 'index.html'))
a = ap.parse_args(); IDX = Path(a.file).resolve()
fails = []; n = [0]
def ok(c, m):
    n[0] += 1; print(('  ok   ' if c else '  FAIL ') + m); sys.stdout.flush()
    if not c: fails.append(m)

# ---------- (5) 保護する本文（静的・土台と比較） ----------
base = (HERE / 'base' / 'index.html').read_text(encoding='utf-8'); out = IDX.read_text(encoding='utf-8')
def cut(s, start, end):
    i = s.find(start)
    if i < 0: return None
    j = s.find(end, i)
    return None if j < 0 else s[i:j]
for X in 'ABCDEF':
    st = 'PROJECTION %s / 主観的な見立て' % X
    b = cut(base, st, '</p>'); o = cut(out, st, '</p>')
    ok(b is not None and len(b) > 40 and b == o, '(5) PROJECTION %s の本文は土台と同じ（%s 字）' % (X, len(b or '')))
for k in range(1, 7):
    st = '<li><b>P%d｜' % k
    b = cut(base, st, '</li>'); o = cut(out, st, '</li>')
    ok(b is not None and len(b) > 40 and b == o, '(5) 予測台帳 P%d は土台と同じ（%s 字）' % (k, len(b or '')))
b = cut(base, '<div class="prophecy-inner">', '<details class="aux-column">'); o = cut(out, '<div class="prophecy-inner">', '<details class="aux-column">')
ok(b is not None and len(b) > 100 and b == o, '(5) 創業者の詩は土台と同じ（%s 字）' % len(b or ''))
b = cut(base, '<div class="aux-body">', '</details>'); o = cut(out, '<div class="aux-body">', '</details>')
ok(b is not None and len(b) > 100 and b == o, '(5) 付録コラムの本文は土台と同じ（%s 字）' % len(b or ''))
ok(out.count('class="aux-body"') == base.count('class="aux-body"') and out.count('<div class="prophecy-inner">') == 1, '(5) 詩は 1 つ・コラム（aux-body）の数は土台と同じ（重複なし）')
# 基準外：作者名・メール等が増えていない
for w in ('@gmail', 'mailto:'):
    ok(out.count(w) <= base.count(w), '(5) %s の数が土台より増えていない（土台 %d / 今 %d）' % (w, base.count(w), out.count(w)))
ok(re.search(r'VERSION\s*=\s*[\'"]48b[\'"]', (HERE / 'patches' / 'config.py').read_text(encoding='utf-8')) is not None, '(5) patches/config.py の VERSION は 48b のまま')

MOCK = r'''(function(){function U(t){this.text=t}window.SpeechSynthesisUtterance=U;Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{speaking:false,getVoices:function(){return[]},addEventListener:function(){},speak:function(){},cancel:function(){}}})})();'''
def new_page(pw, vw, vh=800):
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=1); c.add_init_script(MOCK); p = c.new_page()
    P = dict(b=b, c=c, p=p, errs=[], ext=[])
    p.on('pageerror', lambda e: P['errs'].append(str(e)[:200]))
    def route(r):
        u = r.request.url
        if u.startswith(('file:', 'data:', 'blob:')): r.continue_()
        else: P['ext'].append(u); r.abort()
    p.route('**/*', route); return P

IDS = ['feature-film', 'cg-films', 'ttj-glossary', 'ttj-frontier', 'ttj-series', 'ttj-after', 'ttj-courses', 'ttj-howto-more', 'first-guide']
with sync_playwright() as pw:
    for vw in (1280, 390):
        P = new_page(pw, vw, 800 if vw > 700 else 844); p = P['p']
        p.goto('file://' + str(IDX), wait_until='load', timeout=180000); time.sleep(5)
        # (3) id が 1 つ・ページ内リンク
        cnt = p.evaluate("(ids)=>ids.map(i=>document.querySelectorAll('#'+i).length)", IDS)
        ok(cnt == [1] * len(IDS), '(3) %dpx: 移した・作った節の id がそれぞれ 1 つ %s' % (vw, dict(zip(IDS, cnt))))
        dup = p.evaluate("(()=>{var m={},d=[];[].forEach.call(document.querySelectorAll('[id]'),e=>{m[e.id]=(m[e.id]||0)+1});for(var k in m)if(m[k]>1)d.push(k);return d})()")
        ok(not dup, '(3) %dpx: 重複した id が 0 %s' % (vw, dup[:8]))
        broken = p.evaluate("(()=>{var b=[];[].forEach.call(document.querySelectorAll('a[href^=\"#\"]'),a=>{var h=a.getAttribute('href');if(h.length>1&&!document.getElementById(h.slice(1))&&!a.hasAttribute('data-ttj-go'))b.push(h)});return b})()")
        newb = [h for h in broken if ('href="%s"' % h) not in base or ('id="%s"' % h[1:]) in base]
        ok(not newb, '(3) %dpx: v49 で増えた「行き先の無いページ内リンク」は 0（土台からある %s は報告のみ）' % (vw, [h for h in broken if h not in newb]))
        # (2) 主ボタン
        h1 = p.evaluate("document.getElementById('launch-btn')&&document.getElementById('launch-btn').getAttribute('href')"); h2 = p.evaluate("document.getElementById('fg-read')&&document.getElementById('fg-read').getAttribute('href')")
        ok(h1 == '#feature-film' and h2 == '#ttj-report-section-6', '(2) %dpx: 主ボタンの行き先 %s / %s' % (vw, h1, h2))
        p.evaluate("document.getElementById('launch-btn').click()"); time.sleep(3)
        ok(abs(p.evaluate("document.getElementById('feature-film').getBoundingClientRect().top")) < 200, '(2) %dpx: 「▶ 映像 2:55」で看板動画の節へ移る' % vw)
        p.evaluate("scrollTo(0,0)"); time.sleep(1.5)
        p.evaluate("document.getElementById('fg-read').click()"); time.sleep(3)
        ok(p.evaluate("(()=>{var s=document.getElementById('ttj-report-section-6');var r=s.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0})()"), '(2) %dpx: 「読む」で第 1 章へ移る' % vw)
        # (6) 答え
        r = p.evaluate("(()=>{var s=[].slice.call(document.querySelectorAll('.ttj-flow-section'));return {n:s.length,a:s.filter(x=>{var e=x.querySelector('.ttj-chapter-answer');return e&&e.textContent.replace('答え：','').trim().length>20}).length,vis:s.filter(x=>{var e=x.querySelector('.ttj-chapter-answer');return e&&e.getBoundingClientRect().height>0}).length}})()")
        ok(r['n'] == 22 and r['a'] == 22 and r['vis'] >= 21, '(6) %dpx: 22 章すべてに「答え」がある（閉じた状態で見える %d 章。開いた 1 章は章の中の同じ文）%s' % (vw, r['vis'], r))
        # (7) スライダー
        sl = p.evaluate("['sim-alpha','sim-hw','kg-rate','kg-year'].map(i=>(document.getElementById(i)||{getAttribute:()=>null}).getAttribute('aria-label'))")
        ok(all(sl), '(7) %dpx: 4 つのスライダーに名前がある %s' % (vw, sl))
        # (8) 設計担当の決定：CG への入口の重複・名前・引き出しの第 22 章
        ok(p.evaluate("(()=>{var b=document.getElementById('launch-btn');return !!b&&!!b.closest('.first-guide')&&b.getBoundingClientRect().width>0&&b.textContent.trim()==='▶ 映像 2:55'&&!document.querySelector('#cover .land-cta-row #launch-btn')&&!document.getElementById('fg-cg')})()") and p.evaluate("!document.querySelector('.ttj-snum-cgall')") and p.evaluate("[].every.call(document.querySelectorAll('.ttj-hero-QuickWrap .ttj-snum-bar:not(.in-scene)'),function(b){return vw>700||getComputedStyle(b).display==='none'})".replace('vw>700', str(vw > 700).lower())), '(8) %dpx: 表紙の主ボタンは「▶ 映像 2:55」1 つ（v55。CG を見る・まず CG を見る は表紙から外した）で、スマホの「CG 5 本を順に見る」の帯は出ない' % vw)
        ok(p.evaluate("document.querySelector('.ttj-reading-dock .dk-rep').textContent.trim()") == '問いへ戻る' and '導入へ戻る' not in out, '(8) %dpx: 右下の浮きボタンは「問いへ戻る」' % vw)
        ok('はじめての方へ' in out and '営利目的ではありません' not in out.split('id="first-guide"')[1].split('</div></div>')[0], '(8) %dpx: 「はじめての方へ」から「営利目的ではありません」を外した' % vw)
        p.evaluate("document.querySelector('.ttj-reading-dock a[href=\"#ttj-toc\"]').click()"); time.sleep(1.5)
        ok(p.evaluate("!!document.querySelector('.ttj-chtoc-item[data-chtoc-key=\"rsa-2026\"]')"), '(8) %dpx: 目次の引き出しに第 22 章がある' % vw)
        p.evaluate("(()=>{var d=document.querySelector('dialog[open]');if(d)d.close()})()"); time.sleep(0.5)
        # (4) 用語ボタン・用語集リンク・映像リンク
        for sel, tid in (('a.df-btn[href="#ttj-glossary"]', 'ttj-glossary'), ('a.ttj-movie-jump[href="#feature-film"]', 'feature-film'), ('a.ttj-movie-jump[href="#ttj-series"]', 'ttj-series')):
            p.evaluate("scrollTo(0,0)"); time.sleep(1)
            c = p.evaluate("(s)=>{var a=document.querySelector(s);if(!a)return false;a.click();return true}", sel); time.sleep(3)
            ok(c and p.evaluate("(i)=>{var e=document.getElementById(i);var r=e.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0}", tid), '(4) %dpx: %s から #%s へ移れる' % (vw, sel, tid))
        p.evaluate("scrollTo(0,0)"); time.sleep(1)
        p.evaluate("document.querySelector('[data-ttj-word-open]').click()"); time.sleep(2.5)
        ok(p.evaluate("(()=>{var d=document.querySelector('dialog[open]');return !!d&&d.getBoundingClientRect().height>0&&d.textContent.length>30})()"), '(4) %dpx: 用語ボタン（AI：技術の総称）で用語のカードが開く' % vw)
        p.keyboard.press('Escape'); time.sleep(0.5)
        # 目次
        p.evaluate("scrollTo(0,0)"); time.sleep(1)
        tk = p.evaluate("(()=>{var a=document.querySelector('#ttj-toc a[data-ttj-go]');if(!a)return null;var k=a.getAttribute('data-ttj-go');a.click();return k})()"); time.sleep(3)
        ok(tk and p.evaluate("(k)=>{var s=document.querySelector('.ttj-flow-section[data-ttj-key=\"'+k+'\"]');if(!s)return false;var r=s.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0}", tk), '(4) %dpx: 目次の章の項目から章へ移れる (%s)' % (vw, tk))
        # (1) JS エラー・外部通信
        for y in (0, 3000, 9000, 20000, 40000): p.evaluate("scrollTo(0,%d)" % y); time.sleep(0.6)
        ok(not P['errs'], '(1) %dpx: JS エラー 0 %s' % (vw, P['errs'][:3]))
        newx = [u for u in P['ext'] if u.split('?')[0] not in base and u.split('/')[2] not in base]
        ok(not newx, '(1) %dpx: v49 で増えた外部への通信は 0（土台からあるフォント・広告画像 %d 件は除く）%s' % (vw, len(P['ext']) - len(newx), newx[:3]))
        P['b'].close()
print('結果: PASS %d / FAIL %d' % (n[0] - len(fails), len(fails)))
sys.exit(1 if fails else 0)
