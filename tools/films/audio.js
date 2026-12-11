window.SND=(function(){
const S={on:true,vo:true,ctx:null,pad:null,jv:null,rate:1};
function ac(){if(!S.ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{S.ctx=new C()}catch(e){return null}S.master=S.ctx.createGain();S.master.gain.value=S.on?.9:0;S.master.connect(S.ctx.destination)}if(S.ctx.state==='suspended')S.ctx.resume().catch(()=>{});return S.ctx}
function tone(f,dur,o={}){const c=S.ctx;if(!c)return;const t0=c.currentTime+(o.at||0),os=c.createOscillator(),g=c.createGain();os.type=o.type||'sine';os.frequency.setValueAtTime(f,t0);if(o.to)os.frequency.exponentialRampToValueAtTime(o.to,t0+dur);const v=o.vol||.12;g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(v,t0+(o.atk||.01));g.gain.exponentialRampToValueAtTime(.0001,t0+dur);os.connect(g);g.connect(S.master);os.start(t0);os.stop(t0+dur+.05)}
let nb=null;function noise(dur,f1,f2,vol,at=0){const c=S.ctx;if(!c)return;if(!nb){nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const t0=c.currentTime+at,src=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();src.buffer=nb;f.type='bandpass';f.Q.value=1.2;f.frequency.setValueAtTime(f1,t0);f.frequency.exponentialRampToValueAtTime(f2,t0+dur);g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(vol,t0+dur*.3);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);src.connect(f);f.connect(g);g.connect(S.master);src.start(t0);src.stop(t0+dur+.05)}
const FX={
 tick(){tone(1400,.05,{type:'square',vol:.03})},
 buzz(){tone(110,.9,{type:'sawtooth',vol:.03});tone(220,.9,{type:'sawtooth',vol:.02})},
 ding(){tone(1568,.9,{vol:.1});tone(2349,.7,{vol:.05})},
 ok(){[659,880,1319].forEach((f,i)=>tone(f,.5,{at:i*.09,vol:.1}))},
 big(){[523,659,784,1047].forEach((f,i)=>tone(f,.9,{at:i*.1,vol:.11,type:'triangle'}))},
 thud(){tone(140,.25,{to:45,vol:.3});noise(.12,900,200,.12)},
 press(){tone(190,.09,{to:80,vol:.14});noise(.05,3000,1500,.05)},
 click(){noise(.04,4000,2500,.12);tone(900,.05,{vol:.05,at:.03})},
 whoosh(){noise(.7,300,2600,.12)},
 down(){noise(1.6,2600,200,.1);tone(900,1.6,{to:160,vol:.04})},
 up(){tone(523,.14,{vol:.08});tone(784,.2,{vol:.08,at:.1})},
 dn(){tone(784,.14,{vol:.08});tone(523,.2,{vol:.08,at:.1})},
 blip(){tone(1175,.08,{vol:.06,type:'triangle'})},
 ping(){tone(1760,.5,{vol:.035})},
 start(){tone(70,.9,{to:140,type:'sawtooth',vol:.06});noise(.9,200,900,.05)},
 wake(){[440,554,659,880].forEach((f,i)=>tone(f,.35,{at:i*.07,vol:.1,type:'triangle'}))},
 alarm(){for(let i=0;i<4;i++){tone(988,.2,{at:i*.5,type:'square',vol:.07});tone(740,.2,{at:i*.5+.25,type:'square',vol:.07})}},
 drop(){tone(440,.7,{to:180,vol:.1,type:'triangle'})},
 no(){tone(220,.18,{type:'square',vol:.07});tone(165,.3,{type:'square',vol:.07,at:.18})}
};
function chord(t){let c=CH[0];for(const q of CH)if(t>=q[0])c=q;return c||[0,[130.8,196,329.6,392],'']}
function padOn(t){const c=S.ctx;if(!c||S.pad)return;const g=c.createGain(),f=c.createBiquadFilter();f.type='lowpass';f.frequency.value=900;g.gain.value=.0001;g.gain.exponentialRampToValueAtTime(.05,c.currentTime+1.2);const os=chord(t)[1].map((fr,i)=>{const o=c.createOscillator();o.type=i%2?'sine':'triangle';o.frequency.value=fr;o.detune.value=(i-1.5)*5;o.connect(f);o.start();return o});f.connect(g);g.connect(S.master);S.pad={g,os}}
function padOff(){const c=S.ctx,p=S.pad;if(!c||!p)return;S.pad=null;p.g.gain.cancelScheduledValues(c.currentTime);p.g.gain.setTargetAtTime(.0001,c.currentTime,.08);p.os.forEach(o=>o.stop(c.currentTime+.6))}
const SAY=(window.SAYX||[]).concat([['VoLTE','ボルテ'],['eSIM','イーシム'],['eUICC','イーユーアイシーシー'],['MQTT','エムキューティーティー'],['SMS','エスエムエス'],['LTE','エルティーイー'],['IMS','アイエムエス'],['MNO','エムエヌオー'],['CMP','シーエムピー'],['APN','エーピーエヌ'],['DNS','ディーエヌエス'],['IP','アイピー'],['4G','フォージー'],['5G','ファイブジー'],['3G','スリージー'],['Ki','ケーアイ'],['「',''],['」','']]);
const syn=window.speechSynthesis;
function voices(){if(!syn)return;try{const v=syn.getVoices().filter(v=>/^ja/i.test(v.lang));S.jv=v.find(v=>v.localService)||v[0]||null}catch(e){}}
if(syn){voices();try{syn.addEventListener('voiceschanged',voices)}catch(e){}}
function speak(txt,say){if(!syn||!S.vo||!S.on)return;try{if(syn.pending)syn.cancel();let s=txt;for(const [a,b] of (say&&say.length?say.concat(SAY):SAY))s=s.split(a).join(b);const u=new SpeechSynthesisUtterance(s);u.lang='ja-JP';if(S.jv)u.voice=S.jv;u.rate=Math.max(.8,Math.min(2,1.15*S.rate));u.volume=1;syn.speak(u)}catch(e){}}
function hush(){try{syn&&syn.cancel()}catch(e){}}
let acc=0,ms=0;
function arp(t){const cur=chord(t),ch=cur[1];if(cur[2]==='pulse'){if(ms%2===0)tone(55,.25,{to:40,vol:.16})}else if(cur[2]!=='none'&&t>1&&t<DUR-2){const n=ch[[0,2,1,3,2,1,3,2][ms%8]]*2;if(ms%8!==7)tone(n,.6,{vol:.028,type:'triangle'})}}
function beat(d,t){acc+=Math.max(0,Math.min(d,.25));while(acc>=.5){acc-=.5;ms++;arp(t)}}
return {S,hasVoice:()=>!!syn,
 start(t){ac();if(syn){try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;syn.speak(u)}catch(e){}voices()}padOn(t);acc=0;ms=Math.floor(t*2)},
 stop(){padOff();hush()},seek(){hush()},
 frame(pt,t){const c=S.ctx;if(!c)return;const cur=chord(t),ch=cur[1];if(S.pad)S.pad.os.forEach((o,i)=>o.frequency.setTargetAtTime(ch[i],c.currentTime,.4));
  for(const e of EV)if(e[0]>pt&&e[0]<=t&&FX[e[1]])FX[e[1]]();
  beat(t-pt,t);
  for(const cp of CAP)if(cp[0]>pt&&cp[0]<=t)speak(cp[2],cp[3])},
 bgm(dt,t){if(S.ctx)beat(dt,t)},// 場面末の保持中：絵の時間は止まるが、BGM（アルペジオ・パルス）は進め続ける
 setOn(v){S.on=v;if(S.master)S.master.gain.value=v?.9:0;if(!v)hush()},
 setVo(v){S.vo=v;if(!v)hush()},
 setRate(r){S.rate=r}};
})();
