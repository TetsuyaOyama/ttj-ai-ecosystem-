#!/usr/bin/env python3
"""再生ページ（ttj3d/play.html）の検査。python3 -I tests/test_player.py [--file out-player/index.html] [--quick]
 (a) 台本の検査：字数 ≤ 表示時間 × 4.2、字幕どうしが重ならない、演出の長さ（× stretch）に収まる、効果音の名前が実在する
 (b) 01・02 を file:// で開く：JS エラー 0・3D が描かれる・外部へ通信しない・再生／一時停止／シーク／最後まで／最初から・字幕が時刻どおり
 (c) 音と読み上げ：再生で AudioContext が始まり、キューの時刻に音の関数が呼ばれる／字幕の開始で speak が呼ばれる（speechSynthesis を差し替えて記録）／一時停止・シークで cancel される／切り替えと保存
 (d) 全画面（擬似全画面）、前後の演出・戻るリンク、一覧、準備中の演出、3D が使えないとき（?gl=0）
 (e) 名札（labels）とモニター（monitor）の受け口
 (f) トップページ（埋め込みありの組み立てだけ）の「音と読み上げつきで見る ↗」
 最後の行は 結果: PASS n / FAIL m。音と読み上げの聞こえ方は、この機械では確かめられない。"""
import argparse, re, sys, time, json
from pathlib import Path
from playwright.sync_api import sync_playwright
HERE = Path(__file__).resolve().parent.parent
ap = argparse.ArgumentParser(); ap.add_argument('--file', default=str(HERE/'out'/'index.html')); ap.add_argument('--quick', action='store_true')
a = ap.parse_args(); IDX = Path(a.file).resolve(); PLAY = IDX.parent/'ttj3d'/'play.html'
CG = 'id="cg-films"' in IDX.read_text(encoding='utf-8')   # EMBED_SCENES=False の組み立て（トップは「CG で見る」の節）
def back_of(sid): return '../index.html#cg-films' if CG else '../index.html#' + sid
fails = []; n = [0]
def ok(c, m):
    n[0] += 1; print(('  ok   ' if c else '  FAIL ') + m); sys.stdout.flush()
    if not c: fails.append(m)

MOCK = r'''
(function(){
 window.__sp={speak:[],cancel:0,log:[]};
 function U(t){this.text=t;this.lang='';this.voice=null;this.rate=1;this.pitch=1;this.volume=1}
 window.SpeechSynthesisUtterance=U;
 var vs=[{lang:'ja-JP',name:'Mock Kyoko',localService:true,voiceURI:'mock'}];
 Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{speaking:false,pending:false,paused:false,getVoices:function(){return window.__novoice?[]:vs},addEventListener:function(){},
  speak:function(u){window.__sp.speak.push({text:u.text,lang:u.lang,voice:u.voice&&u.voice.name,rate:u.rate,vol:u.volume,t:(window.__play?window.__play.t:null)})},
  cancel:function(){window.__sp.cancel++}}});
})();
'''
NOFS = "Element.prototype.requestFullscreen=undefined;"
PIX = "()=>{var c=document.getElementById('c'),g=c.getContext('2d'),d=g.getImageData(0,0,c.width,c.height).data,t=0,k=0;for(var i=0;i<d.length;i+=4*97){t+=d[i]+d[i+1]+d[i+2];k++}return t/k}"

def new_page(pw, url, vw=1280, vh=800, mock=True, extra_init=''):
    b = pw.chromium.launch(); c = b.new_context(viewport={'width': vw, 'height': vh}, device_scale_factor=1); p = c.new_page()
    P = dict(b=b, p=p, errs=[], ext=[])
    p.on('pageerror', lambda e: P['errs'].append(str(e)[:200]))
    def req(r):
        if not r.url.startswith(('file:', 'data:', 'blob:')): P['ext'].append(r.url)
    p.on('request', req)
    p.route('**/*', lambda r: r.continue_() if r.request.url.startswith(('file:', 'data:', 'blob:')) else r.abort())
    if mock: p.add_init_script(MOCK)
    if extra_init: p.add_init_script(extra_init)
    p.goto(url, wait_until='load', timeout=180000)
    return P
def wait_mode(p, to=150000): p.wait_for_function("window.__play&&window.__play.mode!=='loading'", timeout=to, polling=300)
def url(s=None, q=''):
    u = 'file://' + str(PLAY)
    if s is not None: u += '?s=' + s
    if q: u += ('&' if s is not None else '?') + q
    return u
def tick(p, ms=600): time.sleep(ms/1000.0)
def wait_t(p, t, to=120000): p.wait_for_function("t=>__play.t>=t||__play.ended", arg=t, timeout=to, polling=200)

with sync_playwright() as pw:
    # ---------- (a) 台本の検査 ----------
    P = new_page(pw, url('earth-launch'), mock=True); p = P['p']; wait_mode(p)
    info = p.evaluate("""()=>{var out={};TTJPLAY.order.forEach(function(o){if(!o.ready)return;var S=window.__play&&__play.S.id===o.id?__play.S:null;out[o.id]={ready:true}});return {order:TTJPLAY.order,ids:Object.keys(TTJPLAY.scenes)}}""")
    ready = [o['id'] for o in info['order'] if o['ready']]
    ok('earth-launch' in ready and 'moon-factory' in ready, '(a) 一覧：01・02 は再生できる。準備中の演出 = %s' % [o['id'] for o in info['order'] if not o['ready']])
    res = p.evaluate("""(ids)=>{
      var out={},FXn=Object.keys(__play.SND.FX);
      ids.forEach(function(id){
        var d=TTJPLAY.scenes[id],c=TTJPLAY.cfg[id]||{},st=d.stretch||1.6,end=d.end||c.end,D=end*st,stages=d.stages||c.stages,bad=[],ov=[],out2=[],cn=[];
        (d.subs||[]).forEach(function(s,i){var dur=s.end-s.at;if(s.text.length>dur*4.2+1e-9)bad.push([i,s.text.length,+(dur*4.2).toFixed(1)]);if(s.end>D+1e-9||s.at<0)out2.push(i);if(i&&s.at<d.subs[i-1].end)ov.push(i)});
        (d.cues||[]).forEach(function(q){if(q.name&&FXn.indexOf(q.name)<0)cn.push(q.name);if(q.at!=null&&(q.at<0||q.at>D))out2.push('cue@'+q.at)});
        var au=(TTJPLAY.auto[id]&&TTJPLAY.auto[id].cues)||[];au.forEach(function(q){if(FXn.indexOf(q.name)<0)cn.push(q.name)});
        out[id]={n:(d.subs||[]).length,D:D,tooLong:bad,overlap:ov,outOfRange:out2,badCue:cn,stages:stages.length,moods:!!TTJPLAY.moods[d.mood||(TTJPLAY.auto[id]&&TTJPLAY.auto[id].mood)]};
      });return out}""", [i for i in info['ids']])
    for sid, r in res.items():
        ok(r['n'] > 0 and not r['tooLong'], '(a) %s: 字幕 %d 本。字数 ≤ 表示時間 × 4.2 %s' % (sid, r['n'], r['tooLong']))
        ok(not r['overlap'] and not r['outOfRange'], '(a) %s: 字幕が重ならない・演出の長さ %.1f 秒（× stretch）に収まる %s %s' % (sid, r['D'], r['overlap'], r['outOfRange']))
        ok(not r['badCue'] and r['moods'], '(a) %s: 効果音の名前がすべて実在・音楽の雰囲気が実在 %s' % (sid, r['badCue']))
    P['b'].close()

    # ---------- (b)(c) 演出ごとの再生 ----------
    for sid, firstsub, cuecheck in (('earth-launch', '夜明けの地表', ('ignite', 4.55)), ('moon-factory', '空気のない月面', ('thud', 3.6))):
        P = new_page(pw, url(sid), mock=True); p = P['p']; wait_mode(p)
        mode = p.evaluate("__play.mode"); D = p.evaluate("__play.D")
        ok(mode == 'gl' and p.evaluate(PIX) > 2, '(b) %s: 3D が舞台に描かれている (mode=%s, 平均輝度 %.1f)' % (sid, mode, p.evaluate(PIX)))
        ok(not P['errs'] and not P['ext'], '(b) %s: JS エラー 0・外部への通信 0 %s %s' % (sid, P['errs'][:2], P['ext'][:2]))
        ok(p.evaluate("document.getElementById('big').disabled") is False and p.evaluate("document.getElementById('pp').disabled") is False, '(b) %s: 読み込みが終わると再生ボタンが押せる' % sid)
        # 音の関数を記録
        p.evaluate("""()=>{window.__fx=[];var F=__play.SND.FX;Object.keys(F).forEach(function(k){var o=F[k];F[k]=function(){window.__fx.push(k);return o.apply(this,arguments)}})}""")
        # (c) 再生：AudioContext・最初の字幕・読み上げ
        p.click('#big')
        ok(p.evaluate("__play.playing") and p.evaluate("document.getElementById('big').hidden"), '(b) %s: 大きな再生ボタンで再生が始まり、ボタンは隠れる' % sid)
        ctx = p.evaluate("(function(){var c=__play.SND.S.ctx;return c?{state:c.state,rate:c.sampleRate}:null})()")
        ok(ctx is not None and ctx['state'] in ('running', 'suspended'), '(c) %s: 再生の操作で AudioContext が始まる %s' % (sid, ctx))
        wait_t(p, 1.1); cap = p.evaluate("document.getElementById('cap').textContent")
        ok(firstsub in cap, '(b) %s: 字幕が時刻どおりに出る（t=%.1f）「%s」' % (sid, p.evaluate('__play.t'), cap))
        spa = p.evaluate("window.__sp.speak"); sp = [x for x in spa if x['vol'] != 0]
        ok(len(sp) >= 1 and firstsub in sp[0]['text'] and sp[0]['lang'] == 'ja-JP' and sp[0]['voice'] == 'Mock Kyoko', '(c) %s: 字幕の開始で speak が呼ばれる（日本語の声）%s' % (sid, sp[:2]))
        ok(any(x['vol'] == 0 for x in spa), '(c) %s: 再生の操作の中で、無音の発話を 1 つ（iOS・Android で読み上げを解禁する）' % sid)
        # 一時停止：cancel・時計が止まる
        c0 = p.evaluate("window.__sp.cancel"); p.click('#pp'); tick(p, 300)
        t1 = p.evaluate("__play.t"); tick(p, 900); t2 = p.evaluate("__play.t")
        ok(not p.evaluate("__play.playing") and abs(t2 - t1) < 1e-6, '(b) %s: 一時停止で時計が止まる (%.2f → %.2f)' % (sid, t1, t2))
        ok(p.evaluate("window.__sp.cancel") > c0, '(c) %s: 一時停止で speechSynthesis.cancel() が呼ばれる' % sid)
        ok(p.evaluate("document.getElementById('big').hidden") is False, '(b) %s: 一時停止中は大きな再生ボタンが出る' % sid)
        # シーク：cancel・字幕・時刻表示
        c0 = p.evaluate("window.__sp.cancel")
        sub = p.evaluate("TTJPLAY.scenes[%s].subs[3]" % json.dumps(sid))
        p.evaluate("(x)=>{var b=document.getElementById('bar');b.value=x;b.dispatchEvent(new Event('input',{bubbles:true}))}", sub['at'] + .3); tick(p, 1500)
        ok(p.evaluate("window.__sp.cancel") > c0, '(c) %s: シークで cancel() が呼ばれる' % sid)
        ok(p.evaluate("document.getElementById('cap').textContent") == sub['text'], '(b) %s: シークした先の字幕が出る「%s」' % (sid, sub['text'][:16]))
        ok(abs(p.evaluate("__play.t") - (sub['at'] + .3)) < .11, '(b) %s: シークバーの位置へ時計が移る (t=%.2f)' % (sid, p.evaluate("__play.t")))
        ok(re.match(r'^\d+:\d\d / \d+:\d\d$', p.evaluate("document.getElementById('tm').textContent")), '(b) %s: 「m:ss / m:ss」の時刻表示' % sid)
        gap = p.evaluate("TTJPLAY.scenes[%s].subs[2].end+.1" % json.dumps(sid)); p.evaluate("(x)=>__play.seek(x)", gap); tick(p, 1200)
        ok(p.evaluate("document.getElementById('cap').textContent") == '', '(b) %s: 字幕と字幕のすき間では字幕が空' % sid)
        # キュー：直前にシークして再生し、音の関数が呼ばれる
        name, sec = cuecheck; at = sec * 1.6
        p.evaluate("(x)=>{window.__fx.length=0;__play.seek(x)}", at - .35); tick(p, 800); p.click('#big')
        wait_t(p, at + .3); tick(p, 200)
        fx = p.evaluate("window.__fx")
        ok(name in fx, '(c) %s: キューの時刻（t=%.1f）に音の関数 %s が呼ばれる %s' % (sid, at, name, fx[:6]))
        lg = p.evaluate("__play.SND.log.map(function(q){return q.name})")
        ok(name in lg, '(c) %s: 呼ばれた音のログ（SND.log）に残る' % sid)
        # 音 OFF／読み上げ OFF
        p.click('#snd'); n0 = len(p.evaluate("window.__fx")); sp0 = len([x for x in p.evaluate("window.__sp.speak") if x['vol'] != 0])
        ok(p.evaluate("document.getElementById('snd').getAttribute('aria-pressed')") == 'false' and p.evaluate("document.getElementById('snd').textContent").startswith('♪ 音 OFF'), '(c) %s: 「♪ 音 OFF」の表示' % sid)
        p.click('#vo'); ok(p.evaluate("document.getElementById('vo').textContent") == '読み上げ OFF', '(c) %s: 「読み上げ OFF」の表示' % sid)
        sp0 = len([x for x in p.evaluate("window.__sp.speak") if x['vol'] != 0])
        p.evaluate("(x)=>{__play.seek(x)}", p.evaluate("TTJPLAY.scenes[%s].subs[4].at-.2" % json.dumps(sid))); tick(p, 600)
        if not p.evaluate("__play.playing"): p.click('#big')
        wait_t(p, p.evaluate("TTJPLAY.scenes[%s].subs[4].at+.6" % json.dumps(sid)))
        ok(len([x for x in p.evaluate("window.__sp.speak") if x['vol'] != 0]) == sp0, '(c) %s: 読み上げ OFF のあいだは speak が呼ばれない' % sid)
        ok(p.evaluate("localStorage.getItem('ttj3d.play.snd')") == '0' and p.evaluate("localStorage.getItem('ttj3d.play.vo')") == '0', '(c) %s: 切り替えが localStorage に保存される' % sid)
        P['b'].close()

    # 保存の確認：同じ origin（file）で開き直す → OFF のまま
    P = new_page(pw, url('earth-launch'), mock=True, extra_init="try{localStorage.setItem('ttj3d.play.snd','0');localStorage.setItem('ttj3d.play.vo','0')}catch(e){}"); p = P['p']; wait_mode(p)
    ok(p.evaluate("document.getElementById('snd').textContent") == '♪ 音 OFF' and p.evaluate("document.getElementById('vo').textContent") == '読み上げ OFF', '(c) 開き直しても、音 OFF・読み上げ OFF が保存されている')
    p.click('#snd'); p.click('#vo')
    ok(p.evaluate("document.getElementById('snd').textContent") == '♪ 音 ON' and p.evaluate("document.getElementById('vo').textContent") == '読み上げ ON', '(c) 押すと ON に戻る')
    P['b'].close()
    # 保存が使えない（localStorage が例外）でも動く
    P = new_page(pw, url('earth-launch'), mock=True, extra_init="Object.defineProperty(window,'localStorage',{get:function(){throw new Error('denied')}})"); p = P['p']; wait_mode(p)
    p.click('#snd'); ok(not P['errs'] and p.evaluate("__play.mode") == 'gl', '(c) localStorage が使えなくても動く（JS エラー 0）%s' % P['errs'][:1])
    P['b'].close()
    # 日本語の声が無い
    P = new_page(pw, url('earth-launch'), mock=True, extra_init="window.__novoice=true"); p = P['p']; wait_mode(p); time.sleep(3)
    ok(p.evaluate("document.getElementById('vo').disabled") and '使えません' in p.evaluate("document.getElementById('vo').textContent"), '(c) 日本語の声が無いと、読み上げのボタンは「この端末では使えません」')
    P['b'].close()

    # ---------- 最後まで・最初から ----------
    P = new_page(pw, url('earth-launch'), mock=True); p = P['p']; wait_mode(p)
    D = p.evaluate("__play.D"); p.evaluate("(x)=>__play.seek(x)", D - .6); tick(p, 800); p.click('#big'); wait_t(p, D)
    tick(p, 700)
    ok(p.evaluate("__play.ended") and not p.evaluate("__play.playing"), '(b) 最後まで再生すると止まる (t=%.1f / %.1f)' % (p.evaluate("__play.t"), D))
    ok(p.evaluate("document.getElementById('bigi').textContent") == '↻', '(b) 終わると大きな「↻」（もう一度）の表示になる')
    ok(p.evaluate("!document.getElementById('pend').hidden") and p.evaluate("document.getElementById('big').hidden") and '次の演出へ' in p.evaluate("document.getElementById('nextb').textContent") and '02' in p.evaluate("document.getElementById('nextb').textContent"), '(b4) 終わると「次の演出へ ▶」（02）と「もう一度」が出る。自動では進まない')
    tick(p, 1500); ok(p.evaluate("location.search") == '?s=earth-launch', '(b4) 押すまで次へ進まない')
    p.click('#againb'); tick(p, 800)
    ok(p.evaluate("__play.t") < 3 and p.evaluate("__play.playing"), '(b) 「↻」で最初から再生し直す (t=%.2f)' % p.evaluate("__play.t"))
    P['b'].close()

    # ---------- (d) 全画面・リンク・一覧・3D なし ----------
    P = new_page(pw, url('moon-factory'), vw=1280, vh=800, mock=True, extra_init=NOFS); p = P['p']; wait_mode(p)
    p.click('#fs'); tick(p, 900)
    ok(p.evaluate("document.getElementById('stage').classList.contains('fsx')"), '(d) 全画面：Fullscreen API が無い端末では、擬似全画面（.fsx）になる')
    r = p.evaluate("(function(){var s=document.getElementById('stage').getBoundingClientRect();return [s.width,s.height]})()")
    ok(abs(r[0] - 1280) < 2 and abs(r[1] - 800) < 2, '(d) 擬似全画面で舞台が画面いっぱい %s' % r)
    ok(p.evaluate("getComputedStyle(document.getElementById('fsx')).display") != 'none', '(d) 全画面を閉じる ×  が出る')
    p.click('#fsx'); tick(p, 500)
    ok(not p.evaluate("document.getElementById('stage').classList.contains('fsx')"), '(d) × で擬似全画面が解ける')
    P['b'].close()
    P = new_page(pw, url('earth-launch'), vw=1280, vh=800, mock=True); p = P['p']; wait_mode(p)
    try:
        p.click('#fs'); tick(p, 1000); st = p.evaluate("[!!document.fullscreenElement, document.getElementById('stage').classList.contains('fsx')]")
        ok(st[1], '(d) Fullscreen API のある環境：全画面のボタンで .fsx（または全画面）になる %s' % st)
        p.keyboard.press('Escape'); p.click('#fsx') if p.evaluate("document.getElementById('stage').classList.contains('fsx')") else None
    except Exception as e: ok(False, '(d) 全画面の操作で例外 %s' % str(e)[:100])
    ok(p.evaluate("document.querySelector('.pn a[rel=next]').getAttribute('href')").startswith('play.html?s=moon-factory'), '(d) 次の演出のリンク → 02')
    ok(p.evaluate("document.querySelector('.pn a[rel=prev]')") is None, '(d) 01 には「前の演出」が無い')
    ok(p.evaluate("[].map.call(document.querySelectorAll('footer a,.top a'),function(a){return a.getAttribute('href')})").count(back_of('earth-launch')) == 2, '(d) 「← トップページへ戻る」の行き先は ' + back_of('earth-launch'))
    ok(p.evaluate("document.querySelectorAll('.lst li').length") == 5 and p.evaluate("document.querySelectorAll('.lst .soon').length") == len([o for o in info['order'] if not o['ready']]), '(d) 演出の一覧は 5 件（準備中は点線）')
    P['b'].close()
    P = new_page(pw, url('moon-factory'), mock=True); p = P['p']; wait_mode(p)
    ok(p.evaluate("document.querySelector('.pn a[rel=prev]').getAttribute('href')").startswith('play.html?s=earth-launch') and p.evaluate("document.querySelector('footer a').getAttribute('href')") == back_of('moon-factory'), '(d) 02：前の演出 → 01、戻る → #moon-factory')
    P['b'].close()
    # 一覧・不明・準備中
    nr = [o['id'] for o in info['order'] if not o['ready']]
    for q, label in ((None, '一覧'), ('nonexistent', '不明な id')) + (((nr[0], '準備中の演出'),) if nr else ()):
        P = new_page(pw, url(q), mock=True); p = P['p']; tick(p, 500)
        ok(p.evaluate("document.querySelectorAll('.lst li').length") == 5 and not P['errs'], '(d) s=%s：演出の一覧が出る（%s）' % (q, label))
        if q: ok(p.evaluate("!!document.querySelector('.mute')"), '(d) s=%s：案内の囲みが出る' % q)
        P['b'].close()
    # 3D が使えない
    P = new_page(pw, url('earth-launch', 'gl=0'), mock=True); p = P['p']; wait_mode(p, 30000)
    ok(p.evaluate("__play.mode") == 'nogl' and p.evaluate("!document.getElementById('nogl').hidden") and '再生できません' in p.evaluate("document.getElementById('nogl').textContent"), '(d) ?gl=0：舞台に「この端末では CG を再生できません」')
    ok(p.evaluate("document.getElementById('scr').open") and p.evaluate("document.querySelectorAll('#scr li').length") == p.evaluate("TTJPLAY.scenes['earth-launch'].subs.length"), '(d) 台本の全文が（段階名つきで）開いて並ぶ')
    ok(p.evaluate("document.getElementById('bigs').textContent") == '読み上げだけ再生', '(d) 大きなボタンは「読み上げだけ再生」')
    p.click('#big'); wait_t(p, 1.2)
    sp = p.evaluate("window.__sp.speak")
    ok(p.evaluate("__play.playing") and len(sp) >= 1 and not P['errs'], '(d) 3D なしでも、読み上げだけ再生できる（speak %d 回）' % len(sp))
    ok(p.evaluate("document.querySelector('#scr li.on')!==null"), '(d) 台本の全文で、いまの文が強調される')
    P['b'].close()

    # ---------- (e) 名札・モニターの受け口 ----------
    P = new_page(pw, url('earth-launch'), mock=True); p = P['p']; wait_mode(p)
    p.evaluate("""()=>{var i=__play.view.inst;i.labels=function(t,env){return [{id:'a',text:'日よけ',badge:'実機あり',pos:[0,0,0]},{id:'b',text:'画面の右',sx:.8,sy:.5,badge:'可視化'},{id:'c',text:'薄い',sx:.3,sy:.3,a:.01}]};
      i.monitor=function(t){return {rows:[{id:'x',big:true,label:'受け取った荷',text:'12',unit:'個',bar:.4,a:1,note:'想定の数値',na:1},{id:'y',label:'出荷',text:'3',unit:'枚',a:1}],status:{text:'稼働中',a:1}}}}""")
    p.evaluate("__play.seek(10)"); tick(p, 2500)
    nl = p.evaluate("[].filter.call(document.querySelectorAll('.p-lb'),function(e){return e.style.display!=='none'}).map(function(e){return e.textContent})")
    ok(any('画面の右' in x for x in nl) and not any('薄い' in x for x in nl), '(e) シーンの labels(t, env) があれば名札が出る（sx,sy／pos。a が小さいものは出ない）%s' % nl)
    ok(p.evaluate("document.querySelector('.p-lb .bd[data-b=\"可視化\"]')!==null"), '(e) 名札に印（バッジ）が付く')
    ok(p.evaluate("!document.getElementById('mon').hidden") and '受け取った荷' in p.evaluate("document.getElementById('mon').textContent") and '稼働中' in p.evaluate("document.getElementById('mon').textContent"), '(e) シーンの monitor(t) があれば建造モニターが出る')
    p.evaluate("(function(){var i=__play.view.inst;delete i.labels;delete i.monitor;__play.seek(11)})()"); tick(p, 2500)
    ok(p.evaluate("[].filter.call(document.querySelectorAll('.p-lb'),function(e){return e.style.display!=='none'}).length") == 0 and p.evaluate("document.getElementById('mon').hidden"), '(e) labels／monitor が無ければ、何も出ない')
    ok(not P['errs'], '(e) JS エラー 0 %s' % P['errs'][:1])
    P['b'].close()

    # ---------- (b4) 「次の演出へ ▶」（同じページの中で次へ。押した操作で再生が始まる）・最後の演出・一覧のポスター ----------
    P = new_page(pw, url('earth-launch'), mock=True); p = P['p']; wait_mode(p)
    D = p.evaluate("__play.D"); p.evaluate("(x)=>__play.seek(x)", D - .5); tick(p, 700); p.click('#big'); wait_t(p, D); tick(p, 600)
    p.click('#nextb'); p.wait_for_function("location.search==='?s=moon-factory'&&window.__play&&window.__play.S&&window.__play.S.id==='moon-factory'&&window.__play.mode!=='loading'", timeout=150000, polling=300); tick(p, 1500)
    ok(p.evaluate("__play.playing") and p.evaluate("__play.t") > 0.3, '(b4) 「次の演出へ」を押すと 02 に替わり、そのまま再生が始まる (t=%.1f)' % p.evaluate("__play.t"))
    ok(p.evaluate("document.querySelector('h1,h2')&&document.body.textContent.indexOf('月面基地')>=0") and not P['errs'], '(b4) 02 の画面になっている・JS エラー 0 %s' % P['errs'][:1])
    ok(p.evaluate("document.querySelectorAll('canvas#c').length") == 1, '(b4) 舞台の canvas は 1 つだけ（前の演出が片づいている）')
    p.go_back(); p.wait_for_function("window.__play&&window.__play.S&&window.__play.S.id==='earth-launch'&&window.__play.mode!=='loading'", timeout=150000, polling=300)
    ok(p.evaluate("location.search") == '?s=earth-launch' and not p.evaluate("__play.playing"), '(b4) ブラウザの「戻る」で 01 に戻る（再生はしていない）')
    P['b'].close()
    P = new_page(pw, url('dyson-swarm'), mock=True); p = P['p']; wait_mode(p)
    D = p.evaluate("__play.D"); p.evaluate("(x)=>__play.seek(x)", D - .5); tick(p, 700); p.click('#big'); wait_t(p, D); tick(p, 600)
    ok(p.evaluate("document.getElementById('nextb')") is None and '最初から' in p.evaluate("document.getElementById('againb').textContent") and p.evaluate("document.getElementById('homeb').getAttribute('href')") == back_of('dyson-swarm').replace('#cg-films', '#cg-films'), '(b4) 最後の演出：「最初から」と「トップへ戻る」（%s）' % p.evaluate("document.getElementById('homeb').getAttribute('href')"))
    P['b'].close()
    P = new_page(pw, url(), mock=True); p = P['p']; tick(p, 2500)
    ok(p.evaluate("document.querySelectorAll('.lst.pst li a img').length") == 5 and p.evaluate("[].every.call(document.querySelectorAll('.lst.pst img'),function(i){return i.complete&&i.naturalWidth>=900})"), '(b4) 一覧：ポスター 5 枚が出る')
    ok(p.evaluate("document.querySelector('.top a').getAttribute('href')") == '../index.html#cg-films' if CG else True, '(b4) 一覧の「トップページへ戻る」→ #cg-films')
    P['b'].close()

    # ---------- (f) トップページ ----------
    TOP = {}
    for vw in (() if CG else ((1280, 390) if not a.quick else (1280,))):
        P = new_page(pw, 'file://' + str(IDX), vw=vw, vh=800, mock=False)
        p = P['p']; p.wait_for_function("!!(window.__earthLaunch&&window.__moonFactory&&window.__mercury&&window.__dyson)", timeout=120000, polling=300); time.sleep(4)
        info2 = p.evaluate("""()=>[].map.call(document.querySelectorAll('.ttj-play-link'),function(a){var s=a.closest('section');return {id:s?s.id:'',href:a.getAttribute('href'),target:a.target,rel:a.rel,text:a.textContent,box:a.parentNode.className,w:a.getBoundingClientRect().width}})""")
        got = {x['id']: x for x in info2}
        for sid in ready:
            x = got.get(sid)
            ok(x is not None and x['href'] == 'ttj3d/play.html?s=' + sid and x['target'] == '_blank' and 'noopener' in x['rel'] and x['text'] == '音と読み上げつきで見る ↗', '(f) %dpx: 演出 %s の操作列に「音と読み上げつきで見る ↗」（別タブ・noopener）' % (vw, sid))
        ok('colony' not in got and not any(x['href'].endswith('colony') for x in info2), '(f) %dpx: 宇宙コロニーには付けない' % vw)
        ok(all(x['box'] in ('el-actions', 'mf-actions', 't3-actions') for x in info2), '(f) %dpx: 付け先は各枠の操作列 %s' % (vw, [x['box'] for x in info2]))
        ok(not P['errs'], '(f) %dpx: トップページの JS エラー 0 %s' % (vw, P['errs'][:1]))
        P['b'].close()

print('結果: PASS %d / FAIL %d' % (n[0] - len(fails), len(fails)))
for f in fails: print('  FAIL:', f)
sys.exit(1 if fails else 0)
