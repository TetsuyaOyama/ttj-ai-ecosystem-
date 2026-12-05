/* player.js — 再生ページ（play.html?s=<演出の id>）の本体。
 構成：(1) SND 効果音・音楽（Web Audio の合成だけ）と読み上げ  (2) 台本の読み取り（scripts.js の TTJPLAY）  (3) 画面（舞台・字幕・操作列・全画面）
 (4) 時計と再生  (5) 3D の読み込み（loader.js の TTJ3D → three → kit → 演出）。3D が使えないときは舞台に説明を出し、字幕・読み上げ・音だけで再生できる。
 公開（検査用）：window.__play。外部への通信なし。 */
(function(){
'use strict';
var P=window.TTJPLAY,app=document.getElementById('app');
if(!P||!app)return;
function $(i){return document.getElementById(i)}
function c01(x){return x<0?0:x>1?1:x}
function sm(x){x=c01(x);return x*x*(3-2*x)}
function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function fmt(s){s=Math.max(0,Math.floor(s+1e-6));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')}
var store={get:function(k,d){try{var v=localStorage.getItem('ttj3d.play.'+k);return v==null?d:v}catch(e){return d}},set:function(k,v){try{localStorage.setItem('ttj3d.play.'+k,v)}catch(e){}}};
var qm=location.search.match(/[?&]gl=([01])/),GLQ=qm?'&gl='+qm[1]:'';
var BADGES=['実機あり','研究段階','構想','可視化'];

/* ================= (1) 音と読み上げ ================= */
var SND=(function(){
 var S={on:true,vo:true,ctx:null,master:null,pad:null,jv:null,voicesAt:0,noVoiceGrace:false};
 var syn=window.speechSynthesis||null,tok=0,nb=null,log=[],FX={};
 function ac(){
  if(!S.ctx){
   var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;
   try{S.ctx=new C()}catch(e){return null}
   var c=S.ctx;S.master=c.createGain();S.master.gain.value=S.on?.55:0;
   try{var cp=c.createDynamicsCompressor();cp.threshold.value=-18;cp.ratio.value=4;S.master.connect(cp);cp.connect(c.destination)}catch(e){S.master.connect(c.destination)}
  }
  if(S.ctx.state==='suspended')try{S.ctx.resume().catch(function(){})}catch(e){}
  return S.ctx;
 }
 /* 部品（手本の audio.js の tone／noise と同じ作り） */
 function tone(f,dur,o){o=o||{};var c=S.ctx;if(!c)return;var t0=c.currentTime+(o.at||0),os=c.createOscillator(),g=c.createGain();
  os.type=o.type||'sine';os.frequency.setValueAtTime(f,t0);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t0+dur);
  var v=o.vol||.08,atk=Math.min(o.atk||.01,dur*.6);g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(v,t0+atk);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
  os.connect(g);g.connect(S.master);os.start(t0);os.stop(t0+dur+.05)}
 function noise(dur,f1,f2,vol,at){var c=S.ctx;if(!c)return;at=at||0;
  if(!nb){nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate);var d=nb.getChannelData(0);for(var i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  var t0=c.currentTime+at,src=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();src.buffer=nb;src.loop=dur>1.9;f.type='bandpass';f.Q.value=1.1;
  f.frequency.setValueAtTime(f1,t0);f.frequency.exponentialRampToValueAtTime(f2,t0+dur);
  g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(vol,t0+dur*.35);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);
  src.connect(f);f.connect(g);g.connect(S.master);src.start(t0);src.stop(t0+dur+.05)}
 /* 効果音。手本にある種類（tick・blip・ping・ding・big・thud・click・whoosh・up・dn・start）から宇宙の場面に合うものを選び、足りない分を同じ作り方で足した。
    宇宙は真空で音は伝わらない。これはすべて演出の音（ページの説明文にも書いてある） */
 FX={
  tick:function(){tone(1400,.05,{type:'square',vol:.02})},
  blip:function(){tone(1175,.1,{vol:.045,type:'triangle'})},
  ping:function(){tone(1760,.7,{vol:.035})},
  ding:function(){tone(1568,.9,{vol:.06});tone(2349,.7,{vol:.03})},
  chime:function(){[784,988,1319].forEach(function(f,i){tone(f,1.5,{at:i*.16,vol:.045})})},
  big:function(){[523,659,784,1047].forEach(function(f,i){tone(f,1.1,{at:i*.12,vol:.055,type:'triangle'})})},
  up:function(){tone(523,.14,{vol:.06});tone(784,.22,{vol:.06,at:.1})},
  dn:function(){tone(784,.14,{vol:.06});tone(523,.22,{vol:.06,at:.1})},
  click:function(){noise(.04,4000,2500,.1);tone(900,.05,{vol:.04,at:.03})},
  lock:function(){noise(.05,3800,2200,.09);tone(180,.14,{to:90,vol:.09});noise(.05,3000,1500,.05,.16);tone(240,.12,{to:120,vol:.07,at:.16})},
  thud:function(){tone(120,.4,{to:40,vol:.2});noise(.16,700,150,.09)},
  dock:function(){tone(95,.45,{to:48,vol:.18});noise(.12,1200,300,.07);tone(660,1.1,{vol:.035,type:'triangle',at:.12});tone(990,.9,{vol:.02,at:.12})},
  clang:function(){tone(520,1,{vol:.04,type:'triangle'});tone(1330,.6,{vol:.025});noise(.05,3500,2000,.06)},
  whoosh:function(){noise(1,300,2600,.1)},
  hiss:function(){noise(1.5,2400,5200,.035)},
  swell:function(){noise(3.4,300,1400,.07);tone(110,3.4,{to:220,vol:.03,type:'triangle',atk:1.6})},
  rumble:function(){tone(55,3,{to:63,type:'sawtooth',vol:.045,atk:.7});noise(3,160,420,.05)},
  ignite:function(){noise(1.3,200,1800,.11);tone(60,1.5,{to:170,type:'sawtooth',vol:.07,atk:.3})},
  launch:function(){tone(180,2.4,{to:1500,vol:.045,atk:.5});noise(2.2,300,3200,.09);tone(90,2.4,{to:300,type:'sawtooth',vol:.035})},
  rail:function(){tone(90,4.6,{to:1200,type:'triangle',vol:.04,atk:2.2});for(var i=0;i<8;i++)tone(900+i*140,.1,{vol:.025,type:'triangle',at:.5+i*.45})},
  beam:function(){tone(660,2.4,{vol:.028,atk:.7});tone(663.5,2.4,{vol:.028,atk:.7});tone(1320,2.4,{vol:.012,atk:.7})},
  power:function(){tone(80,1.8,{to:240,type:'triangle',vol:.055,atk:.5});tone(160,1.8,{to:480,vol:.02,atk:.7})},
  hum:function(){tone(98,3.2,{type:'triangle',vol:.035,atk:1});tone(147,3.2,{vol:.018,atk:1})}
 };
 function fx(name){
  log.push({name:name,at:Date.now()});if(log.length>400)log.shift();
  if(!S.on||!S.ctx||!FX[name])return;try{FX[name]()}catch(e){}
 }
 /* 音楽：静かな和音のパッド（4 声＋低い 1 声）。段階が変わるたびに和音を滑らかに替える。ときどき、高い音を 1 つだけ静かに鳴らす */
 function padOn(ch){
  var c=S.ctx;if(!c||S.pad||!ch)return;
  var g=c.createGain(),f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=800;g.gain.value=.0001;g.gain.exponentialRampToValueAtTime(.05,c.currentTime+1.6);
  var os=ch.concat([ch[0]/2]).map(function(fr,i){var o=c.createOscillator();o.type=(i%2||i===4)?'sine':'triangle';o.frequency.value=fr;o.detune.value=(i-2)*5;
   var og=c.createGain();og.gain.value=i===4?.9:.7;o.connect(og);og.connect(f);o.start();return o});
  f.connect(g);g.connect(S.master);S.pad={g:g,os:os};
 }
 function padOff(){var c=S.ctx,p=S.pad;if(!c||!p)return;S.pad=null;p.g.gain.cancelScheduledValues(c.currentTime);p.g.gain.setTargetAtTime(.0001,c.currentTime,.12);p.os.forEach(function(o){try{o.stop(c.currentTime+.9)}catch(e){}})}
 function chord(ch){var c=S.ctx;if(!c||!S.pad||!ch)return;var all=ch.concat([ch[0]/2]);S.pad.os.forEach(function(o,i){o.frequency.setTargetAtTime(all[i],c.currentTime,.7)})}
 function note(f,dur,vol){if(S.on&&S.ctx)tone(f,dur,{vol:vol||.014,atk:.05})}
 /* 読み上げ：端末の音声（Web Speech API）。声の選び方は手本の audio.js と同じ（ja で始まる声のうち、端末内の声を優先） */
 function voices(){
  if(!syn)return;
  try{var v=syn.getVoices().filter(function(x){return /^ja/i.test(x.lang)||/japan|日本/i.test(x.name)});S.jv=v.find(function(x){return x.localService})||v[0]||null;if(S.jv)S.voicesAt=Date.now()}catch(e){}
 }
 if(syn){voices();try{syn.addEventListener('voiceschanged',function(){voices();if(SND.onvoice)SND.onvoice()})}catch(e){}setTimeout(function(){S.noVoiceGrace=true;voices();if(SND.onvoice)SND.onvoice()},2500)}
 function voiceState(){return !syn?'unsupported':S.jv?'ok':(S.noVoiceGrace?'none':'pending')}
 function sayText(sub){
  if(sub.say)return sub.say;var s=sub.text,tb=P.say||[];for(var i=0;i<tb.length;i++)s=(tb[i][0] instanceof RegExp)?s.replace(tb[i][0],tb[i][1]):s.split(tb[i][0]).join(tb[i][1]);return s;
 }
 function speak(sub){
  var vs=voiceState();if(!syn||!S.vo||vs==='none'||vs==='unsupported')return;
  var my=++tok,s=sayText(sub);
  function go(){if(my!==tok)return;try{var u=new SpeechSynthesisUtterance(s);u.lang='ja-JP';if(S.jv)u.voice=S.jv;u.rate=1;u.pitch=1;u.volume=1;syn.speak(u)}catch(e){}}
  try{if(syn.speaking||syn.pending){syn.cancel();setTimeout(go,90)}else go()}catch(e){}   /* 前の発話が残っていたら止めてから（待ち行列を延ばさない）。cancel の直後の speak は取りこぼす端末があるので少し置く */
 }
 function hush(){tok++;try{syn&&syn.cancel()}catch(e){}}
 function unlock(){   /* 利用者の操作の中で無音の発話を 1 つ。iOS・Android で、以後の発話を許してもらう（手本と同じ） */
  if(!syn)return;try{var u=new SpeechSynthesisUtterance(' ');u.volume=0;syn.speak(u)}catch(e){}voices();
 }
 return {S:S,FX:FX,log:log,fx:fx,note:note,pulse:function(){if(S.on&&S.ctx)tone(55,.6,{to:42,vol:.05,atk:.03})},start:function(ch){ac();unlock();padOn(ch)},stop:function(){padOff();hush()},pause:function(){padOff();hush()},end:function(){padOff()},
  chord:chord,speak:speak,hush:hush,voiceState:voiceState,voices:voices,sayText:sayText,
  setOn:function(v){S.on=v;if(S.master)S.master.gain.value=v?.55:0},setVo:function(v){S.vo=v;if(!v)hush()},hasSpeech:function(){return !!syn},onvoice:null};
})();

/* ================= (2) 台本の読み取り ================= */
function entryOf(id){var o=P.order,i;for(i=0;i<o.length;i++)if(o[i].id===id)return o[i];return null}
function resolve(id){
 var d=P.scenes[id],c=P.cfg[id]||{},o=entryOf(id)||{};if(!d)return null;
 var S={id:id,num:o.num||'',anchor:o.anchor||id,title:d.title||c.title||o.title||id,tagline:d.tagline||'',stretch:d.stretch||1.6,
  stages:(d.stages||c.stages||[[0,'']]).map(function(a){return [a[0],a[1],a[2]||'']}),end:d.end||c.end||30,keywords:d.keywords||c.keywords||[],desc:d.desc||c.desc||'',
  mood:d.mood||(P.auto[id]&&P.auto[id].mood)||'orbit',blip:d.stageBlip!==false};
 S.kicker=d.kicker||(c.kicker?('SCENE '+S.num+' / '+c.kicker):('SCENE '+S.num));
 S.still=d.still||c.still||S.end;S.poster=d.poster!=null?d.poster:S.still;S.D=S.end*S.stretch;
 S.subs=(d.subs||[]).slice().sort(function(a,b){return a.at-b.at});
 var raw=d.cues||(P.auto[id]&&P.auto[id].cues)||[],cues=[];
 raw.forEach(function(q){
  if(q.at!=null){cues.push({at:q.at,name:q.name});return}
  var idx=-1;
  if(q.stage!=null)idx=q.stage;else if(q.stageName){var re=new RegExp(q.stageName);for(var i=0;i<S.stages.length;i++)if(re.test(S.stages[i][1])){idx=i;break}}
  if(idx<0||!S.stages[idx])return;
  cues.push({at:(S.stages[idx][0]+(q.dt||0))*S.stretch,name:q.name});
 });
 if(S.blip)for(var k=1;k<S.stages.length;k++)cues.push({at:S.stages[k][0]*S.stretch,name:'blip'});
 S.cues=cues.filter(function(q){return q.at>=0&&q.at<S.D}).sort(function(a,b){return a.at-b.at});
 return S;
}
function stageIdx(S,st){var k=0;for(var i=0;i<S.stages.length;i++)if(st>=S.stages[i][0])k=i;return k}
function title1(S){return S.title+(S.tagline?' — '+S.tagline:'')+'（'+P.durText(S.D)+'）'}
function linkTo(id){return 'play.html?s='+encodeURIComponent(id)+GLQ}
function readyList(){return P.order.filter(function(o){return o.ready&&P.scenes[o.id]})}

/* ================= 一覧 ================= */
function renderList(note){
 document.title='音と読み上げつきで見る — 演出の一覧';
 var back='../index.html#'+((P.order[0]&&P.order[0].anchor)||'cg-films');
 var h='<div class="top"><a href="'+back+'">← トップページへ戻る</a></div><div class="kicker">TTJ3D / SCENES</div><h1>音と読み上げつきで見る — 演出の一覧</h1>';
 if(note)h+='<p class="mute">'+esc(note)+'</p>';
 h+='<p class="intro">トップページの CG の演出を、効果音・音楽・読み上げ・字幕つきで、ゆっくり見るためのページです。見たい演出を選んでください。</p><ul class="lst pst">';
 P.order.forEach(function(o){
  var S=o.ready&&P.scenes[o.id]?resolve(o.id):null;
  if(S)h+='<li><a href="'+linkTo(o.id)+'"><span class="ph"><img src="posters/'+esc(o.id)+'.webp" width="960" height="540" alt="" loading="lazy" decoding="async"><i class="pl" aria-hidden="true">▶</i><em>'+esc(P.durText(S.D))+'</em></span><span class="no">SCENE '+esc(o.num)+'</span><b>'+esc(S.title)+'</b><span class="tg">'+esc(S.tagline)+'</span></a></li>';
  else h+='<li><div class="soon"><span class="no">SCENE '+esc(o.num)+'</span><b>'+esc(o.title)+'</b><span class="tg">準備中</span></div></li>';
 });
 h+='</ul><footer><a href="'+back+'">← トップページへ戻る</a></footer>';
 app.innerHTML=h;
}

/* ================= 演出の再生ページ ================= */
function renderScene(S,opts){
 document.title=S.title+' | 音と読み上げつきで見る';
 var rl=readyList(),ci=-1;rl.forEach(function(o,i){if(o.id===S.id)ci=i});
 var prev=ci>0?rl[ci-1]:null,next=ci>=0&&ci<rl.length-1?rl[ci+1]:null;
 function pnl(o,dir){if(!o)return '<span class="none"><a>　</a></span>';var T=P.scenes[o.id]&&resolve(o.id);return '<a href="'+linkTo(o.id)+'" rel="'+dir+'">'+(dir==='prev'?'← 前の演出　':'次の演出　')+esc(o.num)+' '+esc(T?T.title:o.title)+(dir==='next'?' →':'')+'</a>'}
 var stepsH=S.stages.map(function(s){return '<li>'+esc(s[1])+'</li>'}).join('');
 var kwH=S.keywords.map(function(k){return '<div class="p-kw" aria-hidden="true"><div class="p-kw-w">'+esc(k.word)+(k.wordSub?' <small>― '+esc(k.wordSub)+'</small>':'')+'</div><div class="p-kw-r"></div><div class="p-kw-s">'+esc(k.sub)+'</div></div>'}).join('');
 var scrH=S.subs.map(function(s,i){var si=stageIdx(S,s.at/S.stretch);return '<li data-i="'+i+'"><small>'+esc(S.stages[si][1])+'　'+fmt(s.at)+'</small>'+esc(s.text)+'</li>'}).join('');
 var legend=BADGES.map(function(b){return '<span><i class="bd" data-b="'+b+'">'+b+'</i></span>'}).join('');
 var h='<div class="top"><a href="../index.html#'+esc(S.anchor)+'">← トップページへ戻る</a><a href="play.html'+(GLQ?'?'+GLQ.slice(1):'')+'">演出の一覧</a></div>'
 +'<div class="kicker">'+esc(S.kicker)+'</div><h1>'+esc(title1(S))+'</h1>'
 +'<div class="stage" id="stage"><div class="stage-in" id="sin"><canvas id="c" width="1280" height="720" role="img" aria-label="'+esc(S.title+'の構想画（CG の演出）')+'"></canvas>'
 +'<div class="p-hud" aria-hidden="true"><span class="p-hud-k">'+esc(S.kicker)+'</span><span class="p-hud-stage" id="hst"></span><span class="p-hud-bar"><i id="hbar"></i></span><ol class="p-hud-steps" id="hsteps">'+stepsH+'</ol></div>'
 +'<div class="p-clock" id="clk" aria-hidden="true">0:00 / '+fmt(S.D)+'</div>'
 +'<div class="p-mon" id="mon" aria-hidden="true" hidden><div class="p-mon-k">建造モニター（想定）</div></div>'+kwH
 +'<div class="p-labels" id="lbs" aria-hidden="true"></div>'
 +'<div class="p-load" id="ld">LOADING …</div>'
 +'<div class="p-nogl" id="nogl" hidden><span class="st">'+esc(S.kicker)+'</span><b>この端末では CG を再生できません</b><p>'+esc(S.desc||S.tagline)+'</p><p>字幕と読み上げ、効果音と音楽だけで、最後まで聞くことができます。下の「読み上げだけ再生」を押してください。</p></div>'
 +'<div class="p-end" id="pend" hidden>'+(next?'<a class="endb primary" id="nextb" href="'+linkTo(next.id)+'"><span>次の演出へ ▶</span><small>'+esc(next.num)+' '+esc((P.scenes[next.id]&&resolve(next.id).title)||next.title)+'</small></a><button type="button" class="endb" id="againb">もう一度 ↻</button>'
 :'<button type="button" class="endb primary" id="againb"><span>最初から ↻</span></button><a class="endb" id="homeb" href="../index.html#'+esc(S.anchor)+'">← トップへ戻る</a>')+'</div>'
 +'<div class="fscap" aria-hidden="true"><span id="fscap"></span></div>'
 +'<button type="button" class="big" id="big" disabled aria-label="再生"><div id="bigi">…</div><span id="bigs">読み込み中</span></button>'
 +'<button type="button" class="fsclose" id="fsx" aria-label="全画面を閉じる">×</button></div></div>'
 +'<div class="scene" id="scene">&nbsp;</div><div class="cap" id="cap" aria-live="off"></div>'
 +'<div class="ctl"><button type="button" id="pp" aria-label="再生・一時停止" disabled>▶</button><input id="bar" type="range" min="0" max="'+S.D+'" step="0.1" value="0" aria-label="再生位置"><span class="time" id="tm">0:00 / '+fmt(S.D)+'</span><button type="button" id="fs" aria-label="全画面">⛶</button></div>'
 +'<div class="ctl sw"><button type="button" id="snd" aria-pressed="true">♪ 音 ON</button><button type="button" id="vo" aria-pressed="true">読み上げ ON</button><span class="vst" id="vst"></span></div>'
 +'<p class="mute">音が出ないときは、スマホのマナーモード（消音）を解除して、もう一度再生してください。</p>'
 +'<div class="note"><p>画面をタップで再生・一時停止。スマホは横向きにすると見やすくなります。効果音と音楽はこのページが鳴らし、読み上げは端末の音声を使います（端末によって声が変わり、出ない場合もあります）。宇宙は真空なので、実際には音は伝わりません。ここでの音は、演出のためのものです。</p>'
 +'<p>未来の構想を含む想像図です。実在の設備や計画の記録ではありません。ゆっくり見られるよう、トップページの演出を '+S.stretch+' 倍の長さに引き伸ばしています。画面の名札の印は、次の意味です。</p>'
 +'<div class="legend">'+legend+'</div><p>実機あり＝同じ仕組みが、実際の宇宙機ですでに使われている（この絵の大きさのものは無い）／研究段階＝実験や小さな試作まで／構想＝まだ実現していない考え／可視化＝本当は目に見えないものを、説明のために色や線で見せている。</p></div>'
 +'<details class="script" id="scr"><summary>台本の全文を読む</summary><ol>'+scrH+'</ol></details>'
 +'<nav class="pn" aria-label="前後の演出">'+pnl(prev,'prev')+pnl(next,'next')+'</nav>'
 +'<h2 class="sub">演出の一覧</h2><ul class="lst">'+P.order.map(function(o){var T=o.ready&&P.scenes[o.id]?resolve(o.id):null;
   return T?'<li><a href="'+linkTo(o.id)+'"'+(o.id===S.id?' class="cur" aria-current="page"':'')+'><span class="no">SCENE '+esc(o.num)+'</span><b>'+esc(T.title)+'</b><span class="du">'+esc(P.durText(T.D))+'</span></a></li>'
   :'<li><div class="soon"><span class="no">SCENE '+esc(o.num)+'</span><b>'+esc(o.title)+'</b><span class="tg">準備中</span></div></li>'}).join('')+'</ul>'
 +'<footer><a href="../index.html#'+esc(S.anchor)+'">← トップページへ戻る</a></footer>';
 app.innerHTML=h;
 run(S,opts||{});
}

/* ================= (3)(4)(5) 画面・時計・3D ================= */
function run(S,opts){
 var offs=[];function on(t,ev,fn){t.addEventListener(ev,fn);offs.push(function(){t.removeEventListener(ev,fn)})}
 var cv=$('c'),stage=$('stage'),sin=$('sin'),big=$('big'),bigi=$('bigi'),bigs=$('bigs'),pp=$('pp'),bar=$('bar'),tm=$('tm'),clk=$('clk'),capEl=$('cap'),fscap=$('fscap'),sceneEl=$('scene'),
  hst=$('hst'),hbar=$('hbar'),hsteps=[].slice.call($('hsteps').children),mon=$('mon'),lbs=$('lbs'),ld=$('ld'),nogl=$('nogl'),sndB=$('snd'),voB=$('vo'),vst=$('vst'),
  pend=$('pend'),kws=[].slice.call(sin.querySelectorAll('.p-kw')),scrLi=[].slice.call($('scr').querySelectorAll('li')),scr=$('scr');
 var dead=false,d0=P.scenes[S.id],started=false,D=S.D,t=0,playing=false,last=0,mode='loading',view=null,dirty=true,raf=0,ended=false,lastCapI=-2,lastStage=-1,lastLi=-1,monRows={},monSt=null,lbEls={},
  mood=P.moods[S.mood]||P.moods.orbit,chordKey=-1,stepKey=-1,mobile=Math.min(window.innerWidth,window.innerHeight)<700,fsOn=false,asked=false,pulseKey=-1,pt0=0;
 var stText=document.createTextNode('');hst.appendChild(stText);
 function setRes(){var w=mobile?960:1280;if(!mobile&&fsOn&&Math.max(screen.width,screen.height)*(window.devicePixelRatio||1)>=1800)w=1920;var h=w*9/16;if(cv.width!==w){cv.width=w;cv.height=h;dirty=true}}
 setRes();

 /* ---- 設定（localStorage に保存。失敗しても動く） ---- */
 SND.S.on=store.get('snd','1')!=='0';SND.S.vo=store.get('vo','1')!=='0';
 function uiSw(){
  sndB.setAttribute('aria-pressed',SND.S.on);sndB.textContent=SND.S.on?'♪ 音 ON':'♪ 音 OFF';
  var vs=SND.voiceState();
  if(vs==='none'||vs==='unsupported'){voB.disabled=true;voB.setAttribute('aria-pressed','false');voB.textContent='読み上げ：この端末では使えません';vst.textContent=vs==='unsupported'?'この画面では端末の読み上げが使えません。字幕でお読みください。':'日本語の声が見つかりません。字幕でお読みください。'}
  else{voB.disabled=false;voB.setAttribute('aria-pressed',SND.S.vo);voB.textContent=SND.S.vo?'読み上げ ON':'読み上げ OFF';vst.textContent=''}
 }
 SND.setOn(SND.S.on);SND.onvoice=uiSw;uiSw();
 sndB.onclick=function(){var v=!SND.S.on;SND.setOn(v);store.set('snd',v?'1':'0');uiSw()};
 voB.onclick=function(){var v=!SND.S.vo;SND.setVo(v);store.set('vo',v?'1':'0');uiSw()};

 /* ---- 字幕・場面名・名札・モニター ---- */
 function subAt(x){for(var i=0;i<S.subs.length;i++)if(x>=S.subs[i].at&&x<S.subs[i].end)return i;return -1}
 function setText(n,s){if(n.nodeValue!==s)n.nodeValue=s}
 function monUpdate(st,inst){
  var m=null;try{m=inst&&inst.monitor?inst.monitor(st):null}catch(e){m=null}
  if(!m||!m.rows){mon.hidden=true;return}
  mon.hidden=false;
  m.rows.forEach(function(r){
   var o=monRows[r.id];
   if(!o){
    var el=document.createElement('div');el.className='p-mon-row'+(r.big?'':' aux');
    el.innerHTML='<div class="p-mon-l"></div><div class="p-mon-v"><b></b><u></u></div>'+(r.big?'<div class="p-mon-bar"><i></i></div>':'')+'<div class="p-mon-n"></div>';
    var s0=mon.querySelector('.p-mon-st');if(s0)mon.insertBefore(el,s0);else mon.appendChild(el);
    o={el:el,v:document.createTextNode(''),n:document.createTextNode(r.note||''),bar:el.querySelector('.p-mon-bar i'),nEl:el.querySelector('.p-mon-n'),big:!!r.big};
    el.querySelector('.p-mon-l').textContent=r.label;el.querySelector('.p-mon-v b').appendChild(o.v);el.querySelector('.p-mon-v u').textContent=r.unit||'';o.nEl.appendChild(o.n);monRows[r.id]=o;
   }
   setText(o.v,r.text);if(o.bar)o.bar.style.transform='scaleX('+c01(r.bar||0)+')';
   var a=c01(r.a==null?1:r.a),na=c01(r.na||0);o.el.style.display=(a<.01&&!o.big)?'none':'';o.el.style.opacity=a;o.nEl.style.opacity=na;o.nEl.style.maxHeight=(30*na)+'px';
  });
  if(m.status){
   if(!monSt){var se=document.createElement('div');se.className='p-mon-st';se.innerHTML='<div><i></i></div>';mon.appendChild(se);monSt={el:se,t:document.createTextNode('')};se.firstChild.appendChild(monSt.t)}
   setText(monSt.t,m.status.text);monSt.el.style.opacity=c01(m.status.a);monSt.el.style.maxHeight=(44*c01(m.status.a))+'px';monSt.el.style.display=m.status.a<.01?'none':'';
  }
 }
 /* 名札の受け口：シーンの instance が labels(t, env) を持っていれば表示する。返り値は
    [{id, text, badge?:'実機あり'|'研究段階'|'構想'|'可視化', pos:[x,y,z]（世界座標。instance.camera で画面に投影する）または sx,sy（舞台の左上を 0、右下を 1）, a?:0〜1}] */
 function labelsUpdate(st,inst){
  var list=null;
  if(inst&&typeof inst.labels==='function'){try{list=inst.labels(st,{w:cv.width,h:cv.height,aspect:cv.width/cv.height,mobile:mobile,id:S.id,reduced:false})}catch(e){list=null}}
  var seen={};
  if(list&&list.length)for(var i=0;i<list.length;i++){
   var L=list[i],id=L.id||('l'+i),x=null,y=null,vis=true;
   if(L.sx!=null&&L.sy!=null){x=L.sx;y=L.sy}
   else if(L.pos&&window.THREE&&inst.camera){var v=new THREE.Vector3(L.pos[0],L.pos[1],L.pos[2]).project(inst.camera);x=v.x*.5+.5;y=.5-v.y*.5;if(v.z>1||v.z<-1)vis=false}
   else vis=false;
   var a=L.a==null?1:c01(L.a);if(x<-.05||x>1.05||y<-.05||y>1.05)vis=false;if(!vis||a<.02)continue;
   var el=lbEls[id];
   if(!el){el=lbEls[id]=document.createElement('div');el.className='p-lb';el.innerHTML='<span class="p-lb-t"><span class="tx"></span><i class="bd" hidden></i></span>';lbs.appendChild(el)}
   el.querySelector('.tx').textContent=L.text||'';var bd=el.querySelector('.bd');if(L.badge){bd.hidden=false;bd.dataset.b=L.badge;bd.textContent=L.badge}else bd.hidden=true;
   el.style.left=(x*100)+'%';el.style.top=(y*100)+'%';el.style.opacity=a;el.classList.toggle('l',x>.66);el.style.display='';seen[id]=1;
  }
  for(var k in lbEls)if(!seen[k])lbEls[k].style.display='none';
 }
 function overlay(st,t2,inst){
  var k=stageIdx(S,st),done=st>=S.end;
  if(k!==lastStage){lastStage=k;var s=S.stages[k];stText.nodeValue=s[1];var oldB=hst.querySelector('.bd');if(oldB)oldB.remove();
   if(s[2]){var b=document.createElement('i');b.className='bd';b.dataset.b=s[2];b.textContent=s[2];hst.appendChild(b)}
   hsteps.forEach(function(li,q){li.classList.toggle('on',q===k);li.classList.toggle('past',q<k)});
   sceneEl.innerHTML=esc(s[1])+(s[2]?'<i class="bd" data-b="'+esc(s[2])+'">'+esc(s[2])+'</i>':'')+'<em>'+(k+1)+' / '+S.stages.length+'</em>'}
  hbar.style.transform='scaleX('+c01(st/S.end)+')';
  for(var i=0;i<S.keywords.length;i++){var kk=S.keywords[i],lt=st-kk.at,el=kws[i];
   if(lt>=0&&lt<kk.dur){el.style.opacity=sm(lt/.6)*(1-sm((lt-(kk.dur-.8))/.8));el.style.transform='translateY('+((1-sm(lt/.6))*10)+'px)'}else if(el.style.opacity!=='0')el.style.opacity=0}
  monUpdate(st,inst);labelsUpdate(st,inst);
  var ci=subAt(t2);
  if(ci!==lastCapI){lastCapI=ci;var tx=ci>=0?S.subs[ci].text:'';capEl.textContent=tx;fscap.textContent=tx;
   if(ci!==lastLi){lastLi=ci;scrLi.forEach(function(li,q){li.classList.toggle('on',q===ci)})}}
 }
 function paint(){
  dirty=false;
  var st=Math.min(t/S.stretch,S.end),inst=null;
  if(!started&&t===0&&d0.poster!=null)st=d0.poster;
  if(mode==='gl'&&view){
   var ok=false;try{ok=view.render(st)}catch(e){ok=false}
   if(!ok){var ks=window.TTJ3D&&TTJ3D.stats;if(view.dead||(ks&&(ks.failed||ks.lost)))toNoGl('render')}
   else inst=view.inst;
  }
  bar.value=t;tm.textContent=fmt(t)+' / '+fmt(D);clk.textContent=fmt(t)+' / '+fmt(D);
  if(mode==='gl'||mode==='nogl')overlay(st,t,inst);
 }
 /* ---- 3D が使えないとき：舞台に説明。字幕・読み上げ・音は使える ---- */
 function toNoGl(why){
  if(mode==='nogl')return;mode='nogl';S.nogl=why;stage.dataset.m='nogl';
  if(view){try{view.dispose()}catch(e){}view=null}
  cv.style.display='none';nogl.hidden=false;ld.hidden=true;lbs.style.display='none';mon.hidden=true;sin.querySelector('.p-hud').style.display='none';kws.forEach(function(k){k.style.display='none'});
  scr.open=true;ready();
  bigi.textContent='▶';bigs.textContent='読み上げだけ再生';big.setAttribute('aria-label','読み上げだけ再生');
  dirty=true;schedule();
 }
 function ready(){big.disabled=false;pp.disabled=false;ld.hidden=true;uiPlay();if(opts&&opts.autoplay&&!playing&&!ended&&t===0&&!dead){opts.autoplay=false;play()}}
 /* ---- 時計 ---- */
 function uiPlay(){
  pp.textContent=playing?'❚❚':'▶';big.hidden=playing||ended;pend.hidden=!ended||playing;
  if(mode==='gl'){bigi.textContent=ended?'↻':'▶';bigs.textContent=ended?'もう一度':'音と読み上げつきで再生'}
  else if(mode==='nogl'){bigi.textContent=ended?'↻':'▶';bigs.textContent=ended?'もう一度':'読み上げだけ再生'}
  big.setAttribute('aria-label',playing?'一時停止':'再生');
 }
 function schedule(){if(!raf&&(playing||dirty))raf=requestAnimationFrame(loop)}
 function loop(now){
  raf=0;
  if(playing){
   var pt=t;t+=Math.max(0,Math.min(.1,(now-last)/1000));last=now;if(t>=D)t=D;
   frameAudio(pt,t);
   if(t>=D){playing=false;ended=true;SND.end();uiPlay()}
   paint();
  }else if(dirty)paint();
  schedule();
 }
 /* 効果音・音楽・読み上げ：前の時刻より後で、今の時刻以下のものを 1 回だけ */
 function frameAudio(pt,tt){
  var i,q;
  for(i=0;i<S.cues.length;i++){q=S.cues[i];if(q.at>pt&&q.at<=tt)SND.fx(q.name)}
  for(i=0;i<S.subs.length;i++){q=S.subs[i];if(q.at>pt&&q.at<=tt)SND.speak(q)}
  var k=stageIdx(S,tt/S.stretch);
  if(k!==chordKey){chordKey=k;SND.chord(mood.prog[k%mood.prog.length])}
  var step=Math.floor(tt/(mood.step||1));
  if(step!==stepKey){stepKey=step;var ch=mood.prog[k%mood.prog.length],ix=mood.arp[((step%mood.arp.length)+mood.arp.length)%mood.arp.length];
   if(ix>=0&&tt>.8&&tt<D-1.5)SND.note(ch[ix]*(ix<2?2:1)*2,(mood.step||1)*2.2,.014);
   if(mood.pulse&&step%Math.max(1,Math.round(mood.pulse/(mood.step||1)))===0)SND.pulse()}
 }
 function play(){
  if(big.disabled)return;
  if(ended||t>=D){t=0;ended=false;lastCapI=-2}
  started=true;playing=true;last=performance.now();chordKey=-1;stepKey=-1;
  SND.start(mood.prog[stageIdx(S,t/S.stretch)%mood.prog.length]);uiSw();
  uiPlay();dirty=true;schedule();
 }
 function pause(){if(!playing)return;playing=false;SND.pause();uiPlay()}
 function toggle(){playing?pause():play()}
 function seek(x,keep){
  started=true;t=Math.max(0,Math.min(D,+x));ended=false;SND.hush();lastCapI=-2;dirty=true;
  if(playing){last=performance.now()}
  bar.value=t;tm.textContent=fmt(t)+' / '+fmt(D);clk.textContent=tm.textContent;uiPlay();schedule();
 }
 pp.onclick=toggle;big.onclick=toggle;cv.onclick=toggle;
 bar.oninput=function(){seek(+bar.value)};
 on(document,'keydown',function(e){
  var tg=e.target&&e.target.tagName;if(tg==='INPUT'||tg==='BUTTON'||tg==='SUMMARY'||tg==='A')return;
  if(e.code==='Space'){e.preventDefault();toggle()}
  else if(e.code==='ArrowRight'){seek(t+5)}else if(e.code==='ArrowLeft'){seek(t-5)}
 });
 on(document,'visibilitychange',function(){if(document.hidden&&playing)pause();else if(!document.hidden){dirty=true;schedule()}});
 on(window,'pagehide',function(){SND.stop()});
 /* ---- 全画面：Fullscreen API。使えない端末では、ページ内で舞台を画面いっぱいにする（擬似全画面。縦向きは舞台を 90 度回す） ---- */
 function fit(){var w=sin.offsetWidth||stage.clientWidth||1100;stage.style.setProperty('--u',(w/100)+'px')}
 function setFs(v){fsOn=v;stage.classList.toggle('fsx',v);document.documentElement.style.overflow=v?'hidden':'';setRes();fit();dirty=true;schedule()}
 function fsToggle(){
  var v=!stage.classList.contains('fsx');
  if(v){
   setFs(true);
   try{if(stage.requestFullscreen){stage.requestFullscreen().then(function(){try{screen.orientation.lock('landscape').catch(function(){})}catch(e){}}).catch(function(){})}}catch(e){}
  }else{setFs(false);try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}}
 }
 $('fs').onclick=fsToggle;$('fsx').onclick=fsToggle;
 on(document,'fullscreenchange',function(){if(!document.fullscreenElement&&stage.classList.contains('fsx'))setFs(false);else{fit();dirty=true;schedule()}});
 var ro=null;if(window.ResizeObserver){ro=new ResizeObserver(function(){fit();dirty=true;schedule()});ro.observe(sin)}else on(window,'resize',function(){fit();dirty=true;schedule()});
 fit();
 /* ---- 3D の読み込み：loader.js の TTJ3D → three → kit → 演出。失敗したら nogl ---- */
 function boot(){
  var T3=window.TTJ3D;
  if(!T3||!T3.supported()){toNoGl('unsupported');return}
  T3.load(S.id,function(ok){
   if(!ok){toNoGl('load');return}
   try{if(T3.ensure())view=T3.attach(cv,S.id,{reduce:false,mobile:mobile})}catch(e){view=null}
   if(!view){toNoGl('attach');return}
   mode='gl';stage.dataset.m='gl';
   paint();                                                           /* 再生前のコマ（ここで演出の組み立てもする）。S.poster があれば、再生を始めるまではそのコマを出す */
   if(mode!=='gl')return;
   cv.dataset.gl='3d';ready();dirty=true;paint();
  });
 }
 SND.onvoice=function(){uiSw();if(mode==='nogl')uiPlay()};
 var ab=$('againb');if(ab)ab.onclick=function(){play()};
 var nb=$('nextb');if(nb)nb.addEventListener('click',function(e){if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();go(nb.getAttribute('href').replace(/^.*[?&]s=([^&]*).*$/,'$1'),true)});
 function destroy(){dead=true;try{playing=false;SND.stop()}catch(e){}if(raf)cancelAnimationFrame(raf);raf=0;if(view){try{view.dispose()}catch(e){}view=null}offs.forEach(function(f){try{f()}catch(e){}});if(ro)ro.disconnect();document.documentElement.style.overflow='';try{if(document.fullscreenElement)document.exitFullscreen()}catch(e){}}
 curDestroy=destroy;
 boot();
 window.__play={S:S,SND:SND,get t(){return t},get D(){return D},get playing(){return playing},get mode(){return mode},get view(){return view},get ended(){return ended},
  play:play,pause:pause,toggle:toggle,seek:seek,paint:paint,fsToggle:fsToggle,get fs(){return fsOn}};
}

/* ================= 入口 ================= */
var curDestroy=null;
function route(opts){
 if(curDestroy){curDestroy();curDestroy=null}window.__play=null;
 var m=location.search.match(/[?&]s=([^&#]*)/),sid=m?decodeURIComponent(m[1]):'',o=sid?entryOf(sid):null;
 if(sid&&o&&o.ready&&P.scenes[sid])renderScene(resolve(sid),opts);
 else if(sid&&o)renderList('「'+o.title+'」の再生ページは、準備中です。');
 else if(sid)renderList('指定された演出が見つかりません。下の一覧から選んでください。');
 else renderList('');
}
/* 「次の演出へ ▶」：同じページの中で次の演出に替えて、そのまま再生を始める（押した操作が音と読み上げの許可になる） */
function go(id,autoplay){try{history.pushState(null,'',linkTo(id))}catch(e){location.href=linkTo(id);return}window.scrollTo(0,0);route({autoplay:!!autoplay})}
window.addEventListener('popstate',function(){route({})});
route({});
})();
