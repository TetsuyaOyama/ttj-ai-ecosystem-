/* ttj3d-loader.js — window.TTJ3D の入口（小さい。いつも index.html に入る）。
 3D の本体（three・kit・各演出）は、external では ttj3d/*.js を必要になったときだけ読み、inline では index.html の中に最初から入っている。
 公開：mode（?gl=0/1）、supported()、state(id)（idle/loading/ready/failed）、load(id,cb)、_test。表は apply.py が埋める（patches/config.py）。 */
(function(){
'use strict';
if(window.TTJ3D)return;
var TABLE=/*@TABLE@*/null;
var T3={},qs=(location.search.match(/[?&]gl=([01])/)||[])[1]||'';
T3.mode=qs==='1'?'on':qs==='0'?'off':'auto';
T3._test={failBuild:false,failRender:false};
T3.load_mode=TABLE.mode;T3.version=TABLE.v;
var warned=false,probe=null;
T3._warn=function(m,e){if(warned)return;warned=true;try{console.warn('[TTJ3D] '+m+(e?' : '+(e.message||e):''))}catch(_){}};
/* kit が読まれるまでの代わり（kit が上書きする） */
T3.ensure=function(){return false};T3.settle=function(){};T3.attach=function(){return null};
T3.supported=function(){
 if(T3.mode==='off')return false;
 if(T3.stats&&(T3.stats.failed))return false;
 if(probe!=null)return probe;
 var ok=false;
 try{var c=document.createElement('canvas');c.width=c.height=8;ok=!!(window.WebGLRenderingContext&&(c.getContext('webgl2')||c.getContext('webgl')||c.getContext('experimental-webgl')))}catch(_){ok=false}
 try{if(ok&&T3.mode!=='on'&&navigator.connection&&navigator.connection.saveData)ok=false}catch(_){}
 probe=ok;return ok;
};
/* ---- 外部ファイルの読み込み（inline のときは何もしない：全部 index.html の中） ---- */
var FST={},SST={},SCB={};   /* ファイルごとの状態 {s:'loading'|'ok'|'bad',cbs:[]}、演出ごとの状態、演出ごとの待ち */
function loadFile(key,cb){
 var f=FST[key];
 if(f){if(f.s==='ok')return cb(true);if(f.s==='bad')return cb(false);f.cbs.push(cb);return}
 f=FST[key]={s:'loading',cbs:[cb]};
 var el=document.createElement('script');el.async=false;
 el.src=TABLE.dir+TABLE.files[key]+'?v='+TABLE.v;
 function fin(ok){f.s=ok?'ok':'bad';el.onload=el.onerror=null;var q=f.cbs.splice(0);for(var i=0;i<q.length;i++)q[i](ok)}
 el.onload=function(){fin(true)};
 el.onerror=function(){T3._warn('外部ファイル '+TABLE.dir+TABLE.files[key]+' を読めませんでした。2D の絵（または静止のパネル）のままにします');fin(false)};
 (document.head||document.documentElement).appendChild(el);
}
function chain(keys,cb){
 var i=0;(function next(){if(i>=keys.length)return cb(true);loadFile(keys[i++],function(ok){ok?next():cb(false)})})();
}
T3.state=function(id){
 if(TABLE.mode==='inline')return TABLE.scenes[id]?'ready':'failed';
 if(!TABLE.scenes[id])return 'failed';
 return SST[id]||'idle';
};
T3.load=function(id,cb){
 var st=T3.state(id);
 if(st==='ready'||st==='failed'){if(cb)setTimeout(function(){cb(st==='ready')},0);return}
 if(cb)(SCB[id]=SCB[id]||[]).push(cb);
 if(st==='loading')return;
 if(!T3.supported()){SST[id]='failed';var q0=SCB[id]||[];SCB[id]=[];setTimeout(function(){q0.forEach(function(f){f(false)})},0);return}
 SST[id]='loading';
 chain(TABLE.base.concat(TABLE.scenes[id].files),function(ok){
  SST[id]=ok?'ready':'failed';
  var q=SCB[id]||[];SCB[id]=[];q.forEach(function(f){try{f(ok)}catch(e){}});
 });
};
/* 枠が画面に近づいたら先に読む（external のみ）。枠は後から作られるものもあるので、読み込み完了（load）の後で探して観察する */
function watch(){
 if(TABLE.mode==='inline'||!window.IntersectionObserver||!T3.supported())return;
 var seen={},io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);T3.load(e.target.getAttribute('data-ttj3d-id'))}})},{rootMargin:'100% 0px 100% 0px',threshold:0});
 function scan(){
  Object.keys(TABLE.scenes).forEach(function(id){
   if(seen[id])return;var el=document.querySelector(TABLE.scenes[id].sel);
   if(el){seen[id]=1;el.setAttribute('data-ttj3d-id',id);io.observe(el)}
  });
  return Object.keys(seen).length===Object.keys(TABLE.scenes).length;
 }
 if(!scan()){var n=0,iv=setInterval(function(){if(scan()||++n>40)clearInterval(iv)},500)}
}
if(document.readyState==='complete')setTimeout(watch,0);else window.addEventListener('load',function(){setTimeout(watch,0)});
window.TTJ3D=T3;
})();
