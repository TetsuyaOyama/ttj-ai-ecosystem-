"""90: 館内図を「宇宙船の見取り図」にする（SPEC-v50-shipmap.md）。
 ・題 FLOOR PLAN → DECK PLAN
 ・いまの ul.sn-plan（R-01〜R-10）は <details class="ship-list"> に入れて残す（中身は 1 字も変えない。JS が使えない端末では開いたまま）
 ・見取り図（SVG の線画 + 本物の <button> の区画）と案内カードは、JS が #ship-mount に組み立てる。
   行き先（href・target・rel・data-nav）は、ul.sn-plan の各 a／button から読み取って写す（URL をここに書かない）
 ・Tab の循環の対象を「いま見えているもの」に直す（一覧が閉じていても外へ出ない）
"""
from helpers import rep, insert_before

CSS = r'''<style id="ttj-v50-shipmap">
/* ===== 館内図：宇宙船の見取り図（v50） ===== */
.sn-overlay .sn-here-line{margin:2px 0 10px}
.ship-mount:empty{display:none}
.ship{position:relative;margin:0 auto;width:min(100%,420px,calc(min(56vh,480px)*.9));aspect-ratio:9/10;min-height:366px;box-sizing:border-box;border:1px solid var(--df-line);border-radius:4px}
.ship::before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.35;
  background:repeating-linear-gradient(0deg,var(--df-line) 0 1px,transparent 1px 24px),repeating-linear-gradient(90deg,var(--df-line) 0 1px,transparent 1px 24px)}
.ship-svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.ship-name{position:absolute;left:8px;bottom:6px;z-index:1;font-family:var(--df-font-mono);font-size:10px;line-height:1.2;letter-spacing:.14em;color:var(--df-text-dim);white-space:nowrap;pointer-events:none}
.ship-svg path{vector-effect:non-scaling-stroke;fill:none;stroke-width:1;stroke-linejoin:round;stroke-linecap:round}
.ship-svg .sv-hull{fill:var(--df-void);stroke:var(--df-line-strong);stroke-width:1.2}
.ship-svg .sv-inner{stroke:var(--df-line);stroke-dasharray:3 3}
.ship-svg .sv-line{stroke:var(--df-line);stroke-width:1}
.ship-svg .sv-fin{fill:var(--df-void);stroke:var(--df-line-strong)}
.ship-svg .sv-tick{stroke:var(--df-line-strong);stroke-width:1}
.ship-svg .sv-data{stroke:var(--df-data);stroke-width:1;opacity:.75}
.ship-svg .sv-noz{stroke:var(--df-line-strong);fill:var(--df-void)}
.ship-svg .sv-flame{stroke:var(--df-sun-hot);fill:var(--df-sun-soft);animation:ship-flame 2.8s ease-in-out infinite}
.ship-svg .sv-flame:nth-of-type(2n){animation-delay:-1.1s}
@keyframes ship-flame{0%,100%{opacity:.35}50%{opacity:1}}
.ship-scan{position:absolute;left:0;right:0;top:2%;height:1px;pointer-events:none;opacity:0;background:linear-gradient(90deg,transparent,var(--df-data) 30%,var(--df-data) 70%,transparent);animation:ship-scan 9s linear infinite}
@keyframes ship-scan{0%{top:2%;opacity:0}4%{opacity:.55}40%{top:97%;opacity:.55}44%{top:97%;opacity:0}100%{top:97%;opacity:0}}
.ship-cell{position:absolute;z-index:2;box-sizing:border-box;margin:0;padding:2px 4px;display:grid;align-content:center;justify-items:start;row-gap:0;text-align:left;cursor:pointer;
  color:var(--df-text);background:var(--df-panel-solid);border:1px solid var(--df-line-strong);border-radius:3px;font-family:var(--df-font-sans);overflow:hidden;
  transition:border-color .2s,box-shadow .2s,background-color .2s}
.ship-cell i{font-style:normal;font-family:var(--df-font-mono);font-size:10px;line-height:1;letter-spacing:.06em;color:var(--df-sun);white-space:nowrap}
.ship-cell b{font-size:12px;font-weight:600;line-height:1.15;letter-spacing:.02em;white-space:nowrap;max-width:100%}
.ship-cell small{font-size:10px;line-height:1.15;color:var(--df-text-dim);letter-spacing:0;white-space:nowrap;max-width:100%}
.ship-cell.wide{grid-template-columns:minmax(0,1fr) auto;column-gap:4px;align-content:center}
.ship-cell.wide b{grid-column:1;grid-row:1}
.ship-cell.wide i{grid-column:2;grid-row:1;justify-self:end}
.ship-cell.wide small{grid-column:1/-1;grid-row:2}
.ship-cell.wide[data-room=report] small{grid-column:1}
.ship-cell .ship-here{grid-column:2;grid-row:2;justify-self:end;font-style:normal;font-size:10px;line-height:1.15;color:var(--df-sun-hot);white-space:nowrap}
.ship-cell:not([aria-current=page]) .ship-here{display:none}
.ship-cell .ship-here::before{content:"";display:inline-block;width:5px;height:5px;margin-right:3px;border-radius:50%;background:var(--df-sun);vertical-align:1px;animation:ship-blink 1.6s ease-in-out infinite}
@keyframes ship-blink{0%,100%{opacity:.25}50%{opacity:1}}
@media (hover:hover){.ship-cell:hover{border-color:var(--df-sun-line);background:linear-gradient(var(--df-sun-soft),var(--df-sun-soft)),var(--df-panel-solid)}}
.ship-cell[aria-pressed=true]{border-color:var(--df-sun);background:linear-gradient(var(--df-sun-soft),var(--df-sun-soft)),var(--df-panel-solid);box-shadow:0 0 0 1px var(--df-sun-line),0 0 12px var(--df-sun-line)}
.ship-cell[aria-pressed=true] b{color:var(--df-sun-hot)}
.ship-cell.glow{box-shadow:0 0 0 1px var(--df-sun-line),0 0 10px var(--df-sun-line);animation:ship-glow 3.2s ease-in-out infinite}
.ship-cell.glow[aria-pressed=true]{animation:none;box-shadow:0 0 0 1px var(--df-sun),0 0 14px var(--df-sun-line)}
@keyframes ship-glow{0%,100%{box-shadow:0 0 0 1px var(--df-sun-line),0 0 6px var(--df-sun-line)}50%{box-shadow:0 0 0 1px var(--df-sun-line),0 0 14px var(--df-sun-line)}}
.ship-cell:focus-visible,.ship-info a:focus-visible,.ship-info button:focus-visible,.ship-list summary:focus-visible{outline:2px solid var(--df-sun-hot);outline-offset:2px}
.ship-info{box-sizing:border-box;height:140px;margin:10px 0 0;padding:10px 12px;overflow:hidden;background:var(--df-panel);border:1px solid var(--df-line);border-left:3px solid var(--df-sun);border-radius:3px;display:flex;flex-direction:column;gap:2px}
.ship-info .si-head{display:flex;align-items:baseline;gap:8px;min-width:0}
.ship-info .si-tag{font-family:var(--df-font-mono);font-size:12px;letter-spacing:.1em;color:var(--df-sun);white-space:nowrap}
.ship-info .si-room{font-size:12px;font-weight:600;letter-spacing:.06em;color:var(--df-text-2);white-space:nowrap}
.ship-info .si-name{margin:0;font-size:16px;font-weight:500;line-height:1.35;color:var(--df-text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.ship-info .si-desc{margin:0;font-size:13px;line-height:1.5;color:var(--df-text-dim);letter-spacing:.03em;height:39px;overflow:hidden}
.ship-info .si-go{align-self:flex-end;margin-top:auto;display:inline-flex;align-items:center;min-height:40px;padding:0 14px;font:inherit;font-size:14px;color:var(--df-text);text-decoration:none;
  background:var(--df-sun-soft);border:1px solid var(--df-sun-line);border-radius:var(--df-radius-sm);cursor:pointer}
@media (hover:hover){.ship-info .si-go:hover{border-color:var(--df-sun)}}
.ship-list{margin:14px 0 0;border:1px solid var(--df-line);border-radius:var(--df-radius)}
.ship-list>summary{min-height:44px;padding:0 16px;display:flex;align-items:center;cursor:pointer;font-family:var(--df-font-mono);font-size:13px;letter-spacing:.14em;color:var(--df-text-2);list-style:none}
.ship-list>summary::-webkit-details-marker{display:none}
.ship-list>summary::after{content:"+";margin-left:auto;color:var(--df-sun)}
.ship-list[open]>summary::after{content:"−"}
.ship-list>.sn-plan{margin:2px 14px 14px}
@media (prefers-reduced-motion:reduce){
  .ship-scan{display:none;animation:none}
  .ship-svg .sv-flame{animation:none;opacity:.8}
  .ship-cell,.ship-cell.glow,.ship-cell .ship-here::before{animation:none;transition:none}
}
</style>
'''

JS = r'''<script id="ttj-v50-shipmap-js">
(function(){
  var ov = document.getElementById('sn-overlay'), mount = document.getElementById('ship-mount');
  var plan = ov && ov.querySelector('ul.sn-plan'), det = ov && ov.querySelector('details.ship-list');
  if (!ov || !mount || !plan || !det) return;
  var NS = 'http://www.w3.org/2000/svg';
  // 区画の表。g = [左, 上, 幅, 高さ]（見取り図の枠に対する %）。w = 横長（名前と番号が同じ行）
  var CELLS = [
    { k:'bridge', tag:'BRIDGE', name:'艦橋', short:'この報告の問い', g:[35,9,30,9.5], w:1, go:'#ttj-start', target:'ttj-start',
      formal:'この報告の問い', desc:'この報告が何を確かめようとしているか' },
    { k:'obs', tag:'OBS', name:'展望デッキ', short:'CG 5本', g:[32,19.5,36,8.5], w:1, go:'#cg-films', target:'cg-films',
      formal:'音と読み上げつきの CG 5 本', desc:'音と読み上げつきの CG 5 本（約 6 分）' },
    { k:'report', name:'書庫デッキ', short:'未来レポート', g:[22,29,56,9], w:1 },
    { k:'sdv', name:'通信アレイ', short:'通信', g:[15.6,39.5,33.8,11] },
    { k:'server', name:'演算コア', short:'サーバー', g:[50.6,39.5,33.8,11] },
    { k:'semi', name:'製造区画', short:'半導体', g:[15.6,51.5,33.8,11] },
    { k:'finance', name:'金庫区画', short:'金融', g:[50.6,51.5,33.8,11] },
    { k:'piping', name:'配管整備区画', short:'配管溶接', g:[15.6,63.5,33.8,11] },
    { k:'hire', name:'発着ベイ', short:'JapanUber黎明期', g:[50.6,63.5,33.8,11] },
    { k:'bichiku', name:'貯蔵庫', short:'備蓄ガイド', g:[27.5,75.5,45,8], w:1 },
    { k:'power', name:'機関室', short:'発電', g:[33,84.5,34,8.5], w:1 },
    { k:'blog', name:'エアロック', short:'ブログ部屋 ↗', g:[73,76,26.5,13.5], glow:1 }
  ];
  // 船体の左半分の輪郭（x, y。右半分は左右対称）
  var L = [[50,3],[41,5.5],[34,9],[31,15],[28,22],[20,29],[14.5,35],[12,42],[12,70],[16,76],[23,82],[29.5,88],[31,93]];
  function xAt(y){
    for (var i = 1; i < L.length; i++){ if (y <= L[i][1]){ var a = L[i-1], b = L[i], t = (y - a[1]) / (b[1] - a[1]); return a[0] + (b[0] - a[0]) * t; } }
    return L[L.length-1][0];
  }
  function f(n){ return (Math.round(n * 100) / 100); }
  function el(tag, attrs, parent){
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e); return e;
  }
  function pathOf(pts, close){ return 'M' + pts.map(function(p){ return f(p[0]) + ' ' + f(p[1]); }).join(' L') + (close ? ' Z' : ''); }
  function mirror(pts){ return pts.map(function(p){ return [100 - p[0], p[1]]; }); }

  function drawSvg(){
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('preserveAspectRatio', 'none');
    svg.setAttribute('class', 'ship-svg'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
    // 左右の張り出し（小さな翼）
    el('path', { 'class': 'sv-fin', d: pathOf([[12.5,44],[2,60],[2,72],[12.5,69]], true) }, svg);
    el('path', { 'class': 'sv-fin', d: pathOf(mirror([[12.5,44],[2,60],[2,72],[12.5,69]]), true) }, svg);
    el('path', { 'class': 'sv-line', d: 'M4 62 L12 58 M4 68 L12 65' }, svg);
    el('path', { 'class': 'sv-line', d: 'M96 62 L88 58 M96 68 L88 65' }, svg);
    // エアロックの連結部
    el('path', { 'class': 'sv-line', d: 'M72 80 L66 80 M72 86 L66 86' }, svg);
    // 噴射口と噴射の光
    [39, 50, 61].forEach(function(x){
      el('path', { 'class': 'sv-noz', d: pathOf([[x-4.5,93],[x+4.5,93],[x+3.5,96.5],[x-3.5,96.5]], true) }, svg);
      el('path', { 'class': 'sv-flame', d: pathOf([[x-3,96.8],[x,100],[x+3,96.8]], true) }, svg);
    });
    // 船体と内側の線
    var R = mirror(L).reverse();
    el('path', { 'class': 'sv-hull', d: pathOf(L.concat(R), true) }, svg);
    var inner = L.slice(1).map(function(p){ return [p[0] + 1.8, p[1]]; });
    el('path', { 'class': 'sv-inner', d: pathOf(inner.concat(mirror(inner).reverse())) }, svg);
    // 甲板の仕切り線
    [19, 28.5, 38.8, 51, 63, 75, 84].forEach(function(y){
      el('path', { 'class': 'sv-line', d: 'M' + f(xAt(y)) + ' ' + y + ' L' + f(100 - xAt(y)) + ' ' + y }, svg);
    });
    el('path', { 'class': 'sv-line', d: 'M50 39 L50 75' }, svg);
    el('path', { 'class': 'sv-data', d: 'M50 3 L50 9 M50 19 L50 19.5', 'stroke-dasharray': '2 2' }, svg);
    // 通信アンテナ
    el('path', { 'class': 'sv-data', d: 'M50 3 L50 0.3 M46.5 1.4 L53.5 1.4 M44 3 Q50 -0.8 56 3' }, svg);
    el('path', { 'class': 'sv-data', d: 'M3 58 L3 51 M1.2 52 L4.8 52' }, svg);
    // 目盛り
    var d1 = '', d2 = '';
    for (var y = 4; y <= 96; y += 4){
      var major = (y % 20 === 0), w = major ? 2.6 : 1.5;
      d1 += 'M0 ' + y + ' L' + w + ' ' + y + ' ';
      if (y < 74 || y > 90) d2 += 'M100 ' + y + ' L' + (100 - w) + ' ' + y + ' ';
    }
    el('path', { 'class': 'sv-tick', d: d1 + d2 }, svg);
    return svg;
  }

  function src(k){
    var li = plan.querySelector('li[data-room="' + k + '"]');
    if (!li) return null;
    var act = li.querySelector('a[href],button');
    return { li: li, act: act, tag: (li.querySelector('i') || {}).textContent || '', formal: (li.querySelector('b') || {}).textContent || '', desc: (li.querySelector('small') || {}).textContent || '' };
  }

  function build(){
    var box = document.createElement('div');
    box.className = 'ship'; box.setAttribute('role', 'group');
    box.setAttribute('aria-label', '館内の見取り図。区画を選ぶと、下に案内が出ます');
    box.appendChild(drawSvg());
    var scan = document.createElement('div'); scan.className = 'ship-scan'; scan.setAttribute('aria-hidden', 'true'); box.appendChild(scan);
    // 船の名前の小さな銘板（作者の指示 2026-12-07。名前だけを小さく。船の形・区画は独自のまま）
    var nm = document.createElement('div'); nm.className = 'ship-name'; nm.textContent = '宇宙船 バグズ5号'; box.appendChild(nm);
    var made = [];
    CELLS.forEach(function(c){
      var s = null;
      if (c.go){ if (!document.getElementById(c.target)) return; }   // ページ内の行き先が無ければ、その区画は作らない
      else { s = src(c.k); if (!s || !s.act) return; }
      var b = document.createElement('button'); b.type = 'button';
      b.className = 'ship-cell' + (c.w ? ' wide' : '') + (c.glow ? ' glow' : '');
      b.setAttribute('data-room', c.k); b.setAttribute('aria-pressed', 'false');
      b.style.left = c.g[0] + '%'; b.style.top = c.g[1] + '%'; b.style.width = c.g[2] + '%'; b.style.height = c.g[3] + '%';
      var i = document.createElement('i'); i.textContent = c.tag || s.tag;
      var n = document.createElement('b'); n.textContent = c.name;
      var m = document.createElement('small'); m.textContent = c.short;
      b.appendChild(i); b.appendChild(n); b.appendChild(m);
      if (c.k === 'report'){ var h = document.createElement('em'); h.className = 'ship-here'; h.textContent = '現在地'; b.appendChild(h); }
      b.addEventListener('click', function(){ select(c.k); });
      box.appendChild(b); made.push({ c: c, s: s, b: b });
    });
    if (!made.length) throw new Error('no cells');
    var info = document.createElement('div'); info.className = 'ship-info'; info.id = 'ship-info'; info.setAttribute('aria-live', 'polite');
    info.innerHTML = '<div class="si-head"><span class="si-tag"></span><span class="si-room"></span></div><p class="si-name"></p><p class="si-desc"></p><div class="si-act"></div>';
    mount.appendChild(box); mount.appendChild(info);
    var T = { tag: info.querySelector('.si-tag'), room: info.querySelector('.si-room'), name: info.querySelector('.si-name'), desc: info.querySelector('.si-desc'), act: info.querySelector('.si-act') };

    function goEl(c, s){
      var e, ext = false;
      if (c.go){ e = document.createElement('a'); e.setAttribute('href', c.go); }
      else if (s.act.tagName === 'A'){
        e = document.createElement('a');
        ['href', 'target', 'rel'].forEach(function(k){ if (s.act.hasAttribute(k)) e.setAttribute(k, s.act.getAttribute(k)); });
        ext = e.getAttribute('target') === '_blank';
      } else { e = document.createElement('button'); e.type = 'button'; e.setAttribute('data-nav', s.act.getAttribute('data-nav')); }
      e.className = 'si-go'; e.textContent = ext ? '入る ↗（別のタブ）' : '入る →';
      return e;
    }
    function select(k){
      made.forEach(function(o){
        var on = o.c.k === k;
        o.b.setAttribute('aria-pressed', on ? 'true' : 'false');
        if (!on) return;
        T.tag.textContent = o.c.tag || o.s.tag; T.room.textContent = o.c.name;
        T.name.textContent = o.c.formal || o.s.formal; T.desc.textContent = o.c.desc || o.s.desc;
        T.act.textContent = ''; T.act.style.display = 'flex'; T.act.style.justifyContent = 'flex-end'; T.act.style.marginTop = 'auto';
        T.act.appendChild(goEl(o.c, o.s));
      });
    }
    function syncHere(){
      var cur = null;
      made.forEach(function(o){
        if (!o.s) return;
        var on = o.s.li.getAttribute('aria-current') === 'page';
        if (on) { o.b.setAttribute('aria-current', 'page'); cur = o.c.k; } else o.b.removeAttribute('aria-current');
      });
      return cur;
    }
    // ページ内の行き先：レポート以外の部屋にいるときは、先にレポートへ戻ってから飛ぶ
    info.addEventListener('click', function(e){
      var a = e.target.closest('a[href^="#"]'); if (!a) return;
      var back = document.getElementById('sn-back');
      if (back && !back.hidden){
        e.preventDefault();
        var t = document.getElementById(a.getAttribute('href').slice(1));
        back.click();
        setTimeout(function(){ if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 150);
      }
    });
    function onOpen(){ var cur = syncHere(); select(cur || 'report'); }
    new MutationObserver(function(){ if (!ov.hidden) onOpen(); }).observe(ov, { attributes: true, attributeFilter: ['hidden'] });
    onOpen();
    // 作れたので、一覧は閉じる（JS・SVG が使えないときは開いたまま）
    det.open = false;
  }
  try { build(); }
  catch (err){ mount.textContent = ''; det.open = true; if (window.console) console.warn('[shipmap] 見取り図を作れなかったので、一覧を表示します', err); }
})();
</script>
'''

OLD_FOCUS = "const c = [...ov.querySelectorAll('button,a[href]')], f = c[0], l = c[c.length - 1];"
NEW_FOCUS = "const c = [...ov.querySelectorAll('button,a[href],summary')].filter(x => { const d = x.closest('details'); return (!d || d.open || x.parentElement === d) && x.getClientRects().length; }), f = c[0], l = c[c.length - 1];"


def apply(s):
    s = rep(s, 'FLOOR PLAN / 館内図', 'DECK PLAN / 館内図', label='90-title')
    s = rep(s, '    <ul class="sn-plan">\n',
            '    <div class="ship-mount" id="ship-mount"></div>\n    <details class="ship-list" open><summary>一覧で見る</summary>\n    <ul class="sn-plan">\n', label='90-wrap-open')
    s = rep(s, '    </ul>\n    <aside class="sn-memo"', '    </ul>\n    </details>\n    <aside class="sn-memo"', label='90-wrap-close')
    s = rep(s, OLD_FOCUS, NEW_FOCUS, label='90-focus')
    s = insert_before(s, '</body>', CSS + JS, label='90-css-js')
    return s
