/* host3d.js — 3D 専用の演出の枠（window.TTJ3DHost）。2D 版が無い演出（03 水星解体・04 ダイソンスウォーム）用。
 演出 02 の枠（mf-…）と同じ見た目・同じ操作：HUD（段階名・進み具合・段階の一覧）、「もう一度見る」「演出を飛ばす」、演出ボタンの列、
 時計（idle→play→done）、IO（見えたら再生・見えなくなったら止める）、visibilitychange、ResizeObserver、seek／replay／still、prefers-reduced-motion（静止のコマだけ）。
 3D が使えないとき（WebGL なし・読み込み失敗・例外・コンテキスト喪失）は、枠の高さを変えずに、題・段階の一覧・説明文の静止のパネルにする。
 定義：TTJ3DHost.define(cfg)。cfg の主な項目：key, id, scene（TTJ3D の登録名）, global（window の名前）, hash, after（直前の枠の選択子）, kicker, title, stages, end, still, doneName,
 keywords[{at,dur,word,wordSub,sub}], aria, alt, desc, skipTo()／skipHref, extraHtml, toc{title,order}。
 stages の各要素は [開始秒, 段階名, 考証の印]。印は 実機あり／研究段階／構想／可視化（§13-2。空なら出さない）。
 tags[{id,at,end,label,mark,dir,m}]：3D の物に付く名札。id はシーンの instance.project(id)（画面座標 {x,y,on}）の名前。at〜end の間だけ、段階の進みに合わせて出入りする。
   dir は名札の向き（ur／ul／dr／dl。既定 ur）。m:0 なら幅 700 以下では出さない（スマホでは主役を隠さないよう、数と大きさを絞る）。
 シーンの instance が monitor(t) を持てば、右上に「建造モニター」を出す（rows[{id,big,label,text,unit,bar,a,note,na}]、status{text,a}）。 */
(function(){
'use strict';
if(window.TTJ3DHost)return;
var area=document.getElementById('content-area');if(!area)return;
var REDUCE=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
var HOST=window.TTJ3DHost={defs:[],frames:{}};
function c01(x){return x<0?0:x>1?1:x}
function sm(t){t=c01(t);return t*t*(3-2*t)}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
var viewing={};
var MKCLS={'実機あり':'a','研究段階':'b','構想':'c','可視化':'d'};
function mkHTML(m,cls){return m&&MKCLS[m]?'<b class="t3-mk mk-'+MKCLS[m]+(cls?' '+cls:'')+'">【'+esc(m)+'】</b>':''}
function syncBody(){var any=false;for(var k in viewing)if(viewing[k])any=true;document.body.classList.toggle('t3-view',any)}

function sceneHTML(cfg,skipHref){
 return '<section class="t3-scene" id="'+cfg.id+'" data-t3="idle" data-gl="" aria-label="'+esc(cfg.aria)+'">'
 +'<div class="t3-stage"><canvas role="img" aria-label="'+esc(cfg.alt)+'"></canvas>'
 +'<div class="t3-frame" aria-hidden="true"><i></i><i></i><i></i><i></i></div>'
 +'<div class="t3-hud" aria-hidden="true"><span class="t3-hud-k">'+esc(cfg.kicker)+'</span><span class="t3-hud-row"><span class="t3-hud-stage">'+esc(cfg.stages[0][1])+'</span><span class="t3-hud-mk"></span></span><span class="t3-hud-bar"><i></i></span>'
 +'<ol class="t3-hud-steps">'+cfg.stages.map(function(s){return '<li>'+esc(s[1])+'</li>'}).join('')+'</ol></div>'
 +'<div class="t3-tags" aria-hidden="true">'+(cfg.tags||[]).map(function(g,i){return '<div class="t3-tag d-'+(g.dir||'ur')+(g.m===0?' no-m':'')+'" data-i="'+i+'"><i class="t3-tag-dot"></i><span class="t3-tag-b"><span class="t3-tag-l">'+esc(g.label)+'</span>'+mkHTML(g.mark)+'</span></div>'}).join('')+'</div>'
 +'<div class="t3-mon" aria-hidden="true" hidden><div class="t3-mon-k">建造モニター</div></div>'
 +(cfg.keywords||[]).map(function(k){return '<div class="t3-kw" aria-hidden="true"><div class="t3-kw-w">'+esc(k.word)+(k.wordSub?' <small>― '+esc(k.wordSub)+'</small>':'')+'</div><div class="t3-kw-r"></div><div class="t3-kw-s">'+esc(k.sub)+'</div></div>'}).join('')
 +'<div class="t3-fallback" hidden><span class="t3-fb-k">'+esc(cfg.kicker)+'</span><h3 class="t3-fb-t">'+esc(cfg.title)+'</h3>'
 +'<ol class="t3-fb-steps">'+cfg.stages.map(function(s){return '<li>'+esc(s[1])+mkHTML(s[2],'sm')+'</li>'}).join('')+'</ol>'
 +'<p class="t3-fb-d">'+esc(cfg.desc)+'</p><p class="t3-fb-n">この演出は、WebGL が使える環境で再生できます。</p></div></div>'
 +'<p class="t3-legend">考証の印：<b class="t3-mk mk-a">【実機あり】</b>同じ仕組みが実際の宇宙機で使われている（大きさは別） <b class="t3-mk mk-b">【研究段階】</b>実験や小さな試作まで <b class="t3-mk mk-c">【構想】</b>まだ実現していない考え <b class="t3-mk mk-d">【可視化】</b>見えないものを色や線で見せている。未来の構想を含む想像図です。</p>'
 +'<div class="t3-bar"><div class="t3-actions"><button type="button" class="df-btn t3-replay">もう一度見る ↻</button><a class="df-btn t3-skip" href="'+esc(skipHref)+'">演出を飛ばす ↓</a></div>'
 +(cfg.extraHtml||'')+'</div></section>';
}

function Frame(cfg,root){
 var cv=root.querySelector('canvas'),ctx=cv.getContext('2d'),T=0,state='idle',raf=0,last=0,visible=false,dead=false,still=false,frozen=false,wantReplay=false,view=null,mode='3d',warmed=false,asked=false,lastStage=-1,
  mobile=Math.min(window.innerWidth,window.innerHeight)<700,END=cfg.end,STILL=cfg.still,STAGES=cfg.stages;
 var hudStage=root.querySelector('.t3-hud-stage'),hudMk=root.querySelector('.t3-hud-mk'),tagEls=[].slice.call(root.querySelectorAll('.t3-tag')),stageEl=root.querySelector('.t3-stage'),box={w:1,h:1},hudBar=root.querySelector('.t3-hud-bar i'),steps=[].slice.call(root.querySelectorAll('.t3-hud-steps li')),
  kws=[].slice.call(root.querySelectorAll('.t3-kw')),monEl=root.querySelector('.t3-mon'),fb=root.querySelector('.t3-fallback'),monRows={},monSt=null,
  stText=document.createTextNode(STAGES[0][1]);
 hudStage.textContent='';hudStage.appendChild(stText);   /* 文字の更新は nodeValue で（body の MutationObserver を毎フレーム起こさない） */
 function setState(s){state=s;root.dataset.t3=s}
 function stageOf(t){var k=0;for(var q=0;q<STAGES.length;q++)if(t>=STAGES[q][0])k=q;return k}
 function setText(node,s){if(node.nodeValue!==s)node.nodeValue=s}
 /* ---- 建造モニター ---- */
 function monUpdate(t){
  var m=null;try{m=view&&view.inst&&view.inst.monitor?view.inst.monitor(t):null}catch(_){m=null}
  if(!m){monEl.hidden=true;return}
  monEl.hidden=false;
  m.rows.forEach(function(r){
   var o=monRows[r.id];
   if(!o){
    var el=document.createElement('div');el.className='t3-mon-row'+(r.big?'':' aux');
    el.innerHTML='<div class="t3-mon-l"></div><div class="t3-mon-v"><b></b><u></u></div>'+(r.big?'<div class="t3-mon-bar"><i></i></div>':'')+'<div class="t3-mon-n"></div>';
    var st=monEl.querySelector('.t3-mon-st');if(st)monEl.insertBefore(el,st);else monEl.appendChild(el);
    o=monRows[r.id]={el:el,v:document.createTextNode(''),n:document.createTextNode(r.note||''),bar:el.querySelector('.t3-mon-bar i'),nEl:el.querySelector('.t3-mon-n'),big:!!r.big};
    el.querySelector('.t3-mon-l').textContent=r.label;el.querySelector('.t3-mon-v b').appendChild(o.v);el.querySelector('.t3-mon-v u').textContent=r.unit||'';o.nEl.appendChild(o.n);
   }
   setText(o.v,r.text);
   if(o.bar)o.bar.style.transform='scaleX('+c01(r.bar||0)+')';
   var a=c01(r.a==null?1:r.a),na=c01(r.na||0);
   o.el.style.display=(a<.01&&!o.big)?'none':'';o.el.style.opacity=a;o.nEl.style.opacity=na;o.nEl.style.maxHeight=(30*na)+'px';
   if(!o.big)o.el.style.maxHeight=((60+30*na)*a)+'px';
  });
  if(m.status){
   if(!monSt){var se=document.createElement('div');se.className='t3-mon-st';se.innerHTML='<div><i></i></div>';monEl.appendChild(se);monSt={el:se,t:document.createTextNode('')};se.firstChild.appendChild(monSt.t)}
   setText(monSt.t,m.status.text);monSt.el.style.opacity=c01(m.status.a);monSt.el.style.maxHeight=(44*c01(m.status.a))+'px';monSt.el.style.display=m.status.a<.01?'none':'';
  }
 }
 /* ---- 名札：3D の位置を画面の座標にして、段階の進みに合わせて出し入れする。同時に出るのは 3〜5 枚（cfg の at〜end の組み方で決まる） ---- */
 function tagUpdate(t){
  var tg=cfg.tags||[],inst=view&&view.inst,pj=inst&&inst.project;
  for(var i=0;i<tg.length;i++){
   var g=tg[i],el=tagEls[i],lt=t-g.at,on=false;
   if(pj&&lt>=0&&t<g.end&&!(mobile&&g.m===0)){
    var p=null;try{p=pj(g.id)}catch(_){p=null}
    if(p&&p.on){
     var op=sm(lt/.5)*(1-sm((t-(g.end-.6))/.6)),x=p.x*box.w,y=p.y*box.h;
     if(op>.01){on=true;el.style.opacity=op;var tr='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)';if(el._tr!==tr){el._tr=tr;el.style.transform=tr}}
    }
   }
   if(!on&&el._on!==false){el.style.opacity=0}
   el._on=on;
  }
 }
 function kwUpdate(t){
  var ks=cfg.keywords||[];
  for(var i=0;i<ks.length;i++){
   var lt=t-ks[i].at,el=kws[i];
   if(lt>=0&&lt<ks[i].dur){var op=sm(lt/.6)*(1-sm((lt-(ks[i].dur-.8))/.8));el.style.opacity=op;el.style.transform='translateY('+((1-sm(lt/.6))*10)+'px)'}
   else if(el.style.opacity!=='0'){el.style.opacity=0}
  }
 }
 function hudUpdate(t){
  var k=stageOf(t),done=t>=END;
  if(k!==lastStage||done!==(lastStage===99)){lastStage=done?99:k;var nm=done?cfg.doneName:STAGES[k][1],mk=done?'':(STAGES[k][2]||'');setText(stText,nm);hudMk.innerHTML=mkHTML(mk);
   steps.forEach(function(li,q){li.classList.toggle('on',!done&&q===k);li.classList.toggle('past',done||q<k)});root.dataset.stage=nm}
  hudBar.style.transform='scaleX('+c01(t/END)+')';
  kwUpdate(t);monUpdate(t);tagUpdate(t);
 }
 /* ---- 3D が使えないとき：静止のパネル（枠の高さは変えない） ---- */
 function toFallback(){
  if(mode==='none')return;mode='none';if(raf){cancelAnimationFrame(raf);raf=0}
  root.dataset.gl='none';fb.hidden=false;if(view){try{view.dispose()}catch(_){}view=null}
 }
 function resize(){
  var r=cv.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,mobile?1.5:2),w=Math.round(Math.max(2,r.width)*dpr),h=Math.round(Math.max(2,r.height)*dpr);
  if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
  box.w=Math.max(1,r.width);box.h=Math.max(1,r.height);
 }
 function draw(){
  if(mode==='none'||dead)return;
  if(!view){
   /* 外部ファイル方式：読み込み中は静止のパネル。読めたら次のコマから 3D。読めなければパネルのまま */
   var ls=TTJ3D.state(cfg.scene);
   if(ls==='failed'){toFallback();return}
   if(ls!=='ready'){
    fb.hidden=false;root.dataset.gl='loading';
    if(!asked){asked=true;TTJ3D.load(cfg.scene,function(ok){if(dead||mode==='none')return;if(!ok){toFallback();return}fb.hidden=true;resize();draw()})}
    return;
   }
   try{if(TTJ3D.ensure())view=TTJ3D.attach(cv,cfg.scene,{reduce:REDUCE,mobile:mobile})}catch(e){view=null}
   if(!view){toFallback();return}
   fb.hidden=true;
  }
  var ok=false;try{ok=view.render(T)}catch(e){ok=false}
  if(ok){root.dataset.gl='3d';hudUpdate(T);return}
  var st=window.TTJ3D&&TTJ3D.stats;
  if(view.dead||(st&&(st.failed||st.lost)))toFallback();   /* 描けなかった理由が「失敗」のときだけ静止のパネルへ（枠が 0 の大きさのときは何もしない） */
 }
 function frame(ts){
  raf=0;if(dead||frozen||!visible||document.hidden||(state!=='play'&&!(state==='done'&&!still)))return;
  if(!last)last=ts;var dt=Math.min(.1,(ts-last)/1000);last=ts;
  T+=dt;if(state==='play'&&T>=END)setState('done');
  draw();schedule();
 }
 function schedule(){if(!raf&&!dead&&!frozen&&visible&&!document.hidden&&mode!=='none'&&(state==='play'||(state==='done'&&!still)))raf=requestAnimationFrame(frame)}
 function reset(){T=0;last=0;lastStage=-1}
 function play(){reset();still=false;frozen=false;setState('play');resize();draw();last=0;schedule()}
 function showStill(){still=true;frozen=false;reset();resize();T=STILL;setState('done');draw()}
 function seek(t){still=true;frozen=true;if(raf){cancelAnimationFrame(raf);raf=0}reset();resize();T=t;setState(t>=END?'done':'play');draw()}
 /* 画面に近づいたら先に組み立てて、最初のコマを描いておく（再生の頭で止まらない） */
 function warm(){if(warmed||dead||mode==='none'||state!=='idle')return;warmed=true;resize();var t0=T;T=0;draw();T=t0}
 var io=new IntersectionObserver(function(es){es.forEach(function(e){
  visible=e.isIntersecting;root.dataset.inview=visible?'1':'0';viewing[cfg.key]=visible&&e.intersectionRatio>=.3;syncBody();
  if(visible){
   if(mode==='none'){return}
   if(wantReplay){wantReplay=false;still=false;play()}
   else if(state==='idle'){if(REDUCE)showStill();else play()}
   else{last=0;schedule()}
  }else{if(raf){cancelAnimationFrame(raf);raf=0}}
 })},{threshold:.35});
 io.observe(root);
 var ioNear=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){setTimeout(function(){if(!dead&&state==='idle')warm()},180)}})},{rootMargin:'60% 0px 60% 0px',threshold:0});
 ioNear.observe(root);
 function onVis(){if(document.hidden){if(raf){cancelAnimationFrame(raf);raf=0}}else{last=0;schedule()}}
 document.addEventListener('visibilitychange',onVis);
 var ro=new ResizeObserver(function(){resize();if(state!=='idle'&&mode!=='none')draw()});ro.observe(cv);
 root.querySelector('.t3-replay').addEventListener('click',function(){still=false;play()});
 resize();
 function gotoScene(smooth){wantReplay=true;root.scrollIntoView({block:'center',behavior:(smooth&&!REDUCE)?'smooth':'auto'});setTimeout(function(){if(wantReplay&&visible){wantReplay=false;still=false;play()}},smooth?900:200)}
 if(!(window.TTJ3D&&TTJ3D.supported()))toFallback();
 return {goto:gotoScene,get state(){return state},get T(){return T},get stage(){return root.dataset.stage||''},get playing(){return !!raf},get mode(){return mode},get view(){return view},
  replay:function(){still=false;play()},seek:seek,still:showStill,stages:STAGES,end:END,stillT:STILL,
  destroy:function(){dead=true;if(raf)cancelAnimationFrame(raf);io.disconnect();ioNear.disconnect();ro.disconnect();document.removeEventListener('visibilitychange',onVis);if(view){try{view.dispose()}catch(_){}view=null}delete viewing[cfg.key];syncBody()}};
}

/* ---- 差し込み：直前の枠（after）の直後。直前の枠が無い（月面基地の枠が無いモード）ときは出さない ---- */
function mountOne(cfg){
 if(HOST.frames[cfg.key]||document.getElementById(cfg.id))return !!HOST.frames[cfg.key];
 var ref=area.querySelector(cfg.after);if(!ref)return false;
 var skipHref=cfg.skipHref;if(!skipHref){var ps=area.querySelector('#moon-factory .mf-skip');skipHref=ps?ps.getAttribute('href'):'#content-area'}
 ref.insertAdjacentHTML('afterend',sceneHTML(cfg,skipHref));
 var root=document.getElementById(cfg.id),fr=Frame(cfg,root);HOST.frames[cfg.key]=fr;window[cfg.global]=fr;
 root.querySelector('.t3-skip').addEventListener('click',function(e){
  e.preventDefault();var tg=cfg.skipTo?cfg.skipTo():document.getElementById((this.getAttribute('href')||'').replace('#',''));if(!tg)return;
  tg.scrollIntoView({block:'start',behavior:REDUCE?'auto':'smooth'});var hh=tg.querySelector&&tg.querySelector('h2');if(hh){hh.setAttribute('tabindex','-1');hh.focus({preventScroll:true})}
 });
 if(location.hash===cfg.hash)setTimeout(function(){fr.goto(false)},90);
 return true;
}
function sync(){
 HOST.defs.forEach(function(cfg){
  var has=!!document.getElementById(cfg.id),pre=area.querySelector(cfg.after);
  if(!has&&pre)mountOne(cfg);
  else if(has&&!pre&&HOST.frames[cfg.key]){HOST.frames[cfg.key].destroy();delete HOST.frames[cfg.key];window[cfg.global]=null;var r=document.getElementById(cfg.id);if(r)r.remove()}
 });
}
HOST.define=function(cfg){
 HOST.defs.push(cfg);
 (window.__ttjTocExtras=window.__ttjTocExtras||[]).push({id:cfg.key,title:cfg.toc.title,order:cfg.toc.order,go:function(){var f=HOST.frames[cfg.key];if(f){try{history.replaceState(null,'',cfg.hash)}catch(_){}f.goto(true)}}});
 sync();
};
new MutationObserver(sync).observe(area,{childList:true});
[200,800,2000].forEach(function(ms){setTimeout(sync,ms)});
window.addEventListener('hashchange',function(){HOST.defs.forEach(function(c){if(location.hash===c.hash&&HOST.frames[c.key])HOST.frames[c.key].goto(true)})});
})();
