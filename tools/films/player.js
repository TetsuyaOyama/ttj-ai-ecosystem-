(function(){const D=window.DUR,pp=document.getElementById('pp'),bar=document.getElementById('bar'),tm=document.getElementById('tm'),big=document.getElementById('big'),cv=document.getElementById('c'),st=document.getElementById('stage');
const pb=document.getElementById('pbar');pb.setAttribute('aria-valuemax',Math.round(D));
let t=0,playing=false,last=0;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');bar.max=D;
function show(){render(!playing&&t===0?Math.min(3,D-.01):Math.min(t,D-.01));bar.value=t;tm.textContent=fmt(t)+' / '+fmt(D);pb.style.setProperty('--p',(t/D*100).toFixed(2)+'%');pb.setAttribute('aria-valuenow',Math.round(t))}
function loop(now){if(!playing)return;const pt=t;t+=Math.min(.1,(now-last)/1000);last=now;SND.frame(pt,t);if(t>=D){t=D;playing=false;SND.stop();ui()}show();if(playing)requestAnimationFrame(loop)}
function ui(){pp.textContent=playing?'❚❚':'▶';big.hidden=playing;big.textContent=t>=D?'↻':'▶'}
function toggle(){if(!playing&&t>=D)t=0;playing=!playing;last=performance.now();if(playing)SND.start(t);else SND.stop();ui();if(playing)requestAnimationFrame(loop)}
pp.onclick=toggle;
// 絵をタップ：1回で再生・一時停止。指で2回すばやく：左半分は3秒戻る、右半分は3秒進む
const sk=document.getElementById('skip');let tapT=0,tapS=0,tapH=0,skH=0;
function side(e){const r=st.getBoundingClientRect(),v=st.classList.contains('fsx')&&innerHeight>innerWidth;return (v?(e.clientY-r.top)/r.height:(e.clientX-r.left)/r.width)<.5?-1:1}
function skip(d){t=Math.max(0,Math.min(D-.05,t+d*3));SND.seek();if(playing)SND.start(t);show();ui();sk.textContent=d<0?'◀◀ 3秒':'3秒 ▶▶';sk.className='skip on '+(d<0?'l':'r');clearTimeout(skH);skH=setTimeout(()=>sk.className='skip',600)}
let lastTouch=-9999;
function tap(e){if(e.pointerType!=='touch'&&e.pointerType!=='pen'){toggle();return}
  lastTouch=performance.now();
  const now=performance.now(),sd=side(e);
  if(now-tapT<320&&sd===tapS){clearTimeout(tapH);tapT=0;skip(sd);return}
  tapT=now;tapS=sd;clearTimeout(tapH);tapH=setTimeout(()=>{tapT=0;toggle()},330)}
big.onclick=tap;cv.onclick=tap;
cv.addEventListener('dblclick',e=>{if(performance.now()-lastTouch<1200)return;toggle();toggle();skip(side(e))});

bar.oninput=()=>{t=+bar.value;SND.seek();show();ui()};
function pseek(e){const r=pb.getBoundingClientRect(),v=st.classList.contains('fsx')&&r.height>r.width;let k=v?(e.clientY-r.top)/r.height:(e.clientX-r.left)/r.width;k=Math.max(0,Math.min(1,k));t=k*D;SND.seek();show();ui()}
let pdn=false;pb.addEventListener('pointerdown',e=>{pdn=true;pb.classList.add('on');try{pb.setPointerCapture(e.pointerId)}catch(_){}pseek(e);e.preventDefault();e.stopPropagation()});
pb.addEventListener('pointermove',e=>{if(pdn){pseek(e);e.preventDefault()}});
const pup=e=>{if(pdn){pdn=false;setTimeout(()=>pb.classList.remove('on'),900)}};pb.addEventListener('pointerup',pup);pb.addEventListener('pointercancel',pup);pb.addEventListener('click',e=>e.stopPropagation());
const snd=document.getElementById('snd'),vo=document.getElementById('vo'),vst=document.getElementById('vst');
snd.onclick=()=>{const v=snd.getAttribute('aria-pressed')!=='true';snd.setAttribute('aria-pressed',v);snd.textContent=v?'♪ 音 ON':'♪ 音 OFF';SND.setOn(v)};
vo.onclick=()=>{const v=vo.getAttribute('aria-pressed')!=='true';vo.setAttribute('aria-pressed',v);vo.textContent=v?'読み上げ ON':'読み上げ OFF';SND.setVo(v)};
if(!SND.hasVoice()){vo.disabled=true;vo.setAttribute('aria-pressed','false');vo.textContent='読み上げ 不可';vst.textContent='この画面では端末の読み上げが使えません'}
function setFs(v){st.classList.toggle('fsx',v);window.FSCAP=v;document.documentElement.style.overflow=v?'hidden':'';show()}
function fsToggle(){const v=!st.classList.contains('fsx');setFs(v);try{if(v){if(st.requestFullscreen)st.requestFullscreen().then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}else if(document.fullscreenElement)document.exitFullscreen()}catch(e){}}
document.getElementById('fs').onclick=document.documentElement.classList.contains('embed')?()=>{try{window.open(location.pathname,'_blank')}catch(e){}}:fsToggle;document.getElementById('fsx').onclick=fsToggle;
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&st.classList.contains('fsx'))setFs(false)});
document.addEventListener('keydown',e=>{if(e.target.tagName!=='INPUT'&&e.target.tagName!=='BUTTON'&&e.code==='Space'){e.preventDefault();toggle()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing){playing=false;SND.stop();ui()}});
t=reduce?3:0;show();ui();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(show);
})();
