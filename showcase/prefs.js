/* TTJ 表示の設定：字の大きさ（ttj-fs）と英語表示（ttj-lang）。依存なし・外部通信なし。 */
(function () {
  var NATIVE = ['top','telecom-flows','learning-map','esim-rsp','cc-platforms','ai-roadmap','grid','carrier-pro','sdv-dojo','piping','claude-api','hire','core-network','pc','ird','idxopt','rates','semi','server','power'];
  var D = document, H = D.documentElement, S = D.currentScript, W = window;
  function g(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function p(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function A(n) { return S && S.getAttribute(n); }
  var PAGE = A('data-page') || (function () { var a = location.pathname.split('/'); if (/\./.test(a[a.length - 1])) a.pop(); return a[a.length - 1] || 'top'; })();
  var OFF = parseInt(A('data-offset'), 10) || 0, ZM = S && S.hasAttribute('data-zoom');
  var NAT = NATIVE.indexOf(PAGE) >= 0;
  var GT = /(^|\.)translate\.goog$|^translate\.google/.test(location.hostname) || /[?&]_x_tr_sl=/.test(location.search);
  var DBG = (location.search.match(/[?&]i18n-debug=([^&]*)/) || [])[1];
  var BASE = S && S.src ? S.src.replace(/[^\/]*$/, '') : '';
  var F = 'Meiryo,"メイリオ","Hiragino Kaku Gothic ProN","Hiragino Sans","Yu Gothic UI","Noto Sans JP",system-ui,sans-serif';
  var L = {
    ja: { d: '字を小さく', u: '字を大きく', l: '英語で表示', s: ['小', '標準', '大'], t: 'EN' },
    en: { d: 'Smaller text', u: 'Larger text', l: 'Show in Japanese', s: ['S', 'M', 'L'], t: '日本語' }
  };
  var PCT = ['93.75%', '100%', '118.75%'], ZZ = [0.94, 1, 1.18], LV = 'sml', zs;
  var f = g('ttj-fs'), si = f && f.length === 1 ? LV.indexOf(f) : -1;
  if (si < 0) si = 1;
  var lg = g('ttj-lang') === 'en' ? 'en' : 'ja';
  function size(i, save) {
    si = i;
    if (save) p('ttj-fs', LV.charAt(i));
    if (ZM) { if (!zs) { zs = D.createElement('style'); (D.head || H).appendChild(zs); } zs.textContent = 'body{zoom:' + ZZ[i] + '}'; }
    else H.style.fontSize = PCT[i];
  }
  size(si);

  /* ---- 翻訳（翻訳済みのページだけ） ---- */
  var T, on = 0, store = [], obs, OL, miss = [];
  var HAS = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };
  var INL = /^(a|abbr|b|bdi|bdo|br|cite|code|data|dfn|em|i|img|kbd|mark|q|s|samp|small|span|strong|sub|sup|time|tspan|u|var|wbr)$/;
  var JP = /[぀-ヿ㐀-鿿ｦ-ﾟ]/;
  function nk(s) { return s.replace(/\s+/g, ' ').trim(); }

  function lab(x) { return HAS(T, x) ? T[x] : x; }
  var RXS = [
    [/^(<b>)?読了 (\d+) \/ (\d+) 章(<\/b>)?(?:（公開済みの章が対象。準備中 (\d+) 章）|（公開済み (\d+) 章・準備中 (\d+) 章）)?$/, function (m) {
      return (m[1] || '') + 'Read ' + m[2] + ' / ' + m[3] + ' chapters' + (m[4] || '') + (m[5] !== undefined ? ' (published chapters only; ' + m[5] + ' in preparation)' : m[6] !== undefined ? ' (' + m[6] + ' published · ' + m[7] + ' in preparation)' : ''); }],
    [/^<b>(正解|不正解（正解は (.)）|未回答（正解は (.)）)<\/b>([\s\S]*)$/, function (m) {
      var s = T['\u0001' + m[4]]; if (s == null) return null;
      return '<b>' + (m[1] === '正解' ? 'Correct' : m[1].charAt(0) === '不' ? 'Incorrect (the answer is ' + m[2] + ')' : 'Unanswered (the answer is ' + m[3] + ')') + '</b>' + s; }],
    [/^読了 (\d+) \/ (\d+)$/, function (m) { return 'Read ' + m[1] + ' / ' + m[2]; }],
    [/^読了 (\d+)\/(\d+)$/, function (m) { return 'Read ' + m[1] + '/' + m[2]; }],
    [/^読了 (\d+) 章$/, function (m) { return 'Read ' + m[1] + ' chapters'; }],
    [/^(.+)：(\d+) 件を採点済み（(\d+) \/ (\d+) 問正解）$/, function (m) { return lab(m[1]) + ': ' + m[2] + ' graded (' + m[3] + ' / ' + m[4] + ' correct)'; }],
    [/^(.+)：まだ受けていません$/, function (m) { return lab(m[1]) + ': not taken yet'; }],
    [/^(.+)：(\d+) \/ (\d+) ケース正解$/, function (m) { return lab(m[1]) + ': ' + m[2] + ' / ' + m[3] + ' cases correct'; }],
    [/^(.+)：(\d+) \/ (\d+) 問正解（(.*)）$/, function (m) { return lab(m[1]) + ': ' + m[2] + ' / ' + m[3] + ' correct' + (m[4] ? ' (' + m[4] + ')' : ''); }],
    [/^結果：(\d+) \/ (\d+) 問正解$/, function (m) { return 'Result: ' + m[1] + ' / ' + m[2] + ' correct'; }],
    [/^総合：(\d+) \/ (\d+) 問正解$/, function (m) { return 'Total: ' + m[1] + ' / ' + m[2] + ' correct'; }],
    [/^正解したケース：(\d+) \/ (\d+)（回答済み (\d+)）$/, function (m) { return 'Cases correct: ' + m[1] + ' / ' + m[2] + ' (answered ' + m[3] + ')'; }],
    [/^不正解（正解は (.)）$/, function (m) { return 'Incorrect (the answer is ' + m[1] + ')'; }],
    [/^未回答（正解は (.)）$/, function (m) { return 'Unanswered (the answer is ' + m[1] + ')'; }],
    [/^続きから読む（(.*)）$/, function (m) { return 'Continue reading (' + lab(m[1]) + ')'; }]
  ];
  var COMMON = { '正解': 'Correct', '正解です': 'Correct', 'ダークに切替': 'Switch to dark', 'ライトに切替': 'Switch to light', 'ダークテーマに切り替え': 'Switch to dark theme', 'ライトテーマに切り替え': 'Switch to light theme', 'やり直す': 'Retry', '採点する': 'Grade', '答え合わせ': 'Check answers', '最初に戻る': 'Back to start', '一致する行はありません。': 'No matching rows.', '段階は合っています': 'The stage is right', '段階が違います': 'The stage is wrong', '対象は合っています': 'The target is right', '対象が違います': 'The target is wrong', '⏸ 一時停止': '⏸ Pause', '▶ 再生': '▶ Play', '◀ 前へ': '◀ Back', '次へ ▶': 'Next ▶' };
  function look(k) {
    if (HAS(T, k)) return T[k];
    if (HAS(COMMON, k)) return COMMON[k];
    for (var i = 0; i < RXS.length; i++) { var m = k.match(RXS[i][0]); if (m) return RXS[i][1](m); }
    var ns = [], tp = k.replace(/\d[\d,]*(?:\.\d+)?/g, function (x) { ns.push(x); return '{' + ns.length + '}'; });
    if (ns.length || tp !== k) { }
    if (HAS(T, '\u0002' + tp)) {
      return T['\u0002' + tp].replace(/\{(\d+)(?:\*(\d+))?\}/g, function (all, n, mul) {
        var s = ns[n - 1]; if (s == null) return all;
        if (!mul) return s;
        var v = Math.round(parseFloat(s.replace(/,/g, '')) * mul * 100) / 100;
        return v.toLocaleString('en-US', { maximumFractionDigits: 2 });
      });
    }
    return null;
  }
  function attrs(el) {
    ['title', 'aria-label', 'alt', 'placeholder'].forEach(function (a) {
      if (!el.hasAttribute(a)) return;
      var o = el.getAttribute(a), k = nk(o);
      var v = look(k);
      if (v != null) { store.push([el, 'a:' + a, o]); el.setAttribute(a, v); }
      else if (DBG && JP.test(k)) miss.push({ t: 'a', k: k });
    });
  }
  function txt(x) {
    var d = x.data, k = nk(d);
    if (!k) return;
    var v = look(k);
    if (v != null) { var m = d.match(/^(\s*)[\s\S]*?(\s*)$/); store.push([x, 't', d]); x.data = m[1] + v + m[2]; }
    else if (DBG && JP.test(k)) miss.push({ t: 't', k: k });
  }
  function walk(el) {
    var n = el.localName;
    if (/^(script|style|noscript|template|textarea)$/.test(n) || (el.id && el.id.indexOf('ttj-') === 0)) return;
    attrs(el);
    var c = el.children, leaf = 1, i;
    for (i = 0; i < c.length; i++) if (!INL.test(c[i].localName)) { leaf = 0; break; }
    if (leaf && el.firstChild) {
      var k = nk(el.innerHTML);
      var v = look(k);
      if (v != null) { store.push([el, 'h', el.innerHTML]); el.innerHTML = v; return; }
      if (DBG && JP.test(k)) miss.push({ t: 'e', k: k });
      if (DBG === 'extract' || !c.length) return;
    }
    var ch = el.childNodes;
    for (i = 0; i < ch.length; i++) { if (ch[i].nodeType === 1) walk(ch[i]); else if (ch[i].nodeType === 3) txt(ch[i]); }
  }
  function doc() {
    var t = nk(D.title);
    if (HAS(T, t)) { store.push([D, 'd', D.title]); D.title = T[t]; }
    else if (DBG && JP.test(t)) miss.push({ t: 'a', k: t });
    var ms = D.querySelectorAll('meta[name="description"],meta[property="og:title"],meta[property="og:description"],meta[name="twitter:title"],meta[name="twitter:description"]');
    for (var i = 0; i < ms.length; i++) {
      var o = ms[i].getAttribute('content') || '', k = nk(o);
      if (HAS(T, k)) { store.push([ms[i], 'a:content', o]); ms[i].setAttribute('content', T[k]); }
      else if (DBG && JP.test(k)) miss.push({ t: 'e', k: k });
    }
  }
  function run(fn) { if (obs) obs.disconnect(); fn(); if (obs) obs.observe(D.body, { childList: true, subtree: true }); }
  function watch() {
    obs = new MutationObserver(function (rs) {
      if (!on) return;
      var seen = [];
      rs.forEach(function (r) { if (seen.indexOf(r.target) < 0) seen.push(r.target); });
      run(function () { seen.forEach(function (t) { if (t.nodeType === 1 && D.body.contains(t)) walk(t); }); });
    });
    obs.observe(D.body, { childList: true, subtree: true });
  }
  function enable() {
    T = W.TTJ_I18N; on = 1; OL = H.getAttribute('lang');
    H.setAttribute('lang', 'en');
    if (!obs) watch();
    run(function () { walk(D.body); doc(); });
    W.__ttjMiss = miss;
    if (DBG) setTimeout(report, 400);
  }
  function disable() {
    on = 0;
    if (obs) obs.disconnect();
    while (store.length) {
      var s = store.pop(), x = s[0];
      if (s[1] === 'h') x.innerHTML = s[2]; else if (s[1] === 't') x.data = s[2]; else if (s[1] === 'd') D.title = s[2]; else x.setAttribute(s[1].slice(2), s[2]);
    }
    H.setAttribute('lang', OL || 'ja');
    if (obs) obs.observe(D.body, { childList: true, subtree: true });
  }
  function report() {
    var w = D.createTreeWalker(D.body, 4), n, r = [], c = 0;
    while ((n = w.nextNode())) {
      var e = n.parentNode;
      if (/^(script|style|noscript)$/.test(e.localName) || (e.closest && e.closest('[id^="ttj-"]'))) continue;
      if (JP.test(n.data)) { c++; if (r.length < 30) r.push(nk(n.data)); }
    }
    console.log('[i18n-debug] 日本語のまま残った節: ' + c, r);
  }
  function load(cb) {
    if (W.TTJ_I18N) return cb(1);
    var s = D.createElement('script');
    s.src = BASE + 'i18n/' + PAGE + '.en.js';
    s.onload = function () { cb(!!W.TTJ_I18N); };
    s.onerror = function () { cb(0); };
    (D.head || H).appendChild(s);
  }
  function setLang(l) {
    lg = l; p('ttj-lang', l);
    if (l === 'en') load(function (ok) { if (ok) { enable(); ui(); } else { lg = 'ja'; ui(); bar(); } });
    else { disable(); ui(); }
  }

  /* ---- 画面の部品 ---- */
  var box, bd, bu, bl, tt, tm;
  function mk(t, fn, lab) {
    var b = D.createElement('button');
    b.type = 'button'; b.textContent = t; if (lab) b.setAttribute('aria-label', lab);
    b.addEventListener('click', fn);
    return b;
  }
  function say(m, ms) {
    tt.textContent = m; tt.style.display = 'block'; clearTimeout(tm);
    tm = setTimeout(function () { tt.style.display = 'none'; }, ms || 1000);
  }
  function cur() { return NAT && lg === 'en' ? L.en : L.ja; }
  function ui() {
    var l = cur();
    bd.setAttribute('aria-label', l.d); bu.setAttribute('aria-label', l.u); bl.setAttribute('aria-label', l.l);
    bl.textContent = l.t;
    bd.setAttribute('aria-disabled', si === 0); bu.setAttribute('aria-disabled', si === 2);
  }
  function step(d) { var n = si + d; if (n < 0 || n > 2) return; size(n, 1); ui(); say(cur().s[n]); }
  function go() {
    if (location.protocol === 'file:') { say('公開ページでのみ使えます', 2500); return; }
    p('ttj-lang', 'en');
    location.href = 'https://translate.google.com/translate?sl=ja&tl=en&hl=en&u=' + encodeURIComponent(location.origin + location.pathname);
  }
  function bar() {
    if (GT || D.getElementById('ttj-bar')) return;
    try { if (sessionStorage.getItem('ttj-bar-x')) return; } catch (e) {}
    var b = D.createElement('div');
    b.id = 'ttj-bar'; b.setAttribute('lang', 'en');
    var s = D.createElement('span'); s.textContent = 'This page has not been translated yet.';
    b.appendChild(s);
    b.appendChild(mk('Open machine translation (Google) ↗', go));
    var x = mk('×', function () { try { sessionStorage.setItem('ttj-bar-x', '1'); } catch (e) {} b.parentNode.removeChild(b); }, 'Close');
    x.className = 'x'; b.appendChild(x);
    H.appendChild(b);
  }
  function init() {
    var st = D.createElement('style');
    st.textContent = '#ttj-prefs{position:fixed;right:12px;z-index:2147483000;display:flex;height:36px;box-sizing:border-box;border:1px solid rgba(255,255,255,.4);border-radius:12px;background:rgba(14,22,38,.88);box-shadow:0 2px 8px rgba(0,0,0,.4);overflow:hidden;font:700 13px/1 ' + F + ';-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}' +
      '#ttj-prefs button{min-width:40px;height:34px;margin:0;padding:0 10px;border:0;border-radius:0;background:none;color:#F5F1E3;font:inherit;letter-spacing:0;cursor:pointer;touch-action:manipulation}' +
      '#ttj-prefs button+button{border-left:1px solid rgba(255,255,255,.22)}#ttj-prefs button[aria-disabled=true]{opacity:.35;cursor:default}' +
      '#ttj-prefs button:focus-visible,#ttj-bar button:focus-visible{outline:2px solid #E7C65A;outline-offset:-2px}' +
      '#ttj-prefs-t{position:fixed;right:12px;z-index:2147483000;display:none;padding:6px 12px;border-radius:8px;background:rgba(14,22,38,.92);border:1px solid rgba(255,255,255,.4);color:#F5F1E3;font:700 13px/1.3 ' + F + '}' +
      '#ttj-bar{position:fixed;top:0;left:0;right:0;z-index:2147483001;display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:2px 10px;box-sizing:border-box;padding:5px 44px 5px 10px;background:#14233D;color:#F5F1E3;border-bottom:1px solid rgba(255,255,255,.3);box-shadow:0 2px 8px rgba(0,0,0,.4);font:12px/1.4 ' + F + ';text-align:center}' +
      '#ttj-bar button{margin:0;padding:3px 10px;border:1px solid rgba(255,255,255,.45);border-radius:6px;background:rgba(255,255,255,.08);color:#F5F1E3;font:inherit;cursor:pointer}' +
      '#ttj-bar button.x{position:absolute;right:4px;top:50%;transform:translateY(-50%);width:36px;height:32px;padding:0;border:0;background:none;font-size:20px;line-height:1}' +
      '@media print{#ttj-prefs,#ttj-prefs-t,#ttj-bar{display:none!important}.ttj-prefs-spacer{display:none!important}}';
    (D.head || H).appendChild(st);
    box = D.createElement('div'); box.id = 'ttj-prefs'; box.setAttribute('role', 'group');
    var b0 = 'calc(12px + env(safe-area-inset-bottom,0px) + ' + OFF + 'px)';
    box.style.bottom = b0;
    bd = mk('A−', function () { step(-1); }); bu = mk('A＋', function () { step(1); }); bl = mk('EN', function () { if (NAT) setLang(lg === 'en' ? 'ja' : 'en'); else go(); });
    box.appendChild(bd); box.appendChild(bu); if (!GT) box.appendChild(bl);
    tt = D.createElement('div'); tt.id = 'ttj-prefs-t'; tt.setAttribute('role', 'status'); tt.setAttribute('aria-live', 'polite');
    tt.style.bottom = 'calc(56px + env(safe-area-inset-bottom,0px) + ' + OFF + 'px)';
    H.appendChild(box); H.appendChild(tt);
    if (H.scrollHeight > innerHeight + 99) {
      var sp = D.createElement('div'); sp.className = 'ttj-prefs-spacer'; sp.setAttribute('aria-hidden', 'true');
      sp.style.cssText = 'height:' + (56 + OFF) + 'px;pointer-events:none';
      D.body.appendChild(sp);
    }
    ui();
    if (lg === 'en' && !GT) {
      if (NAT) load(function (ok) { if (ok) { enable(); ui(); } else { lg = 'ja'; ui(); bar(); } });
      else bar();
    }
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', init); else init();
})();
