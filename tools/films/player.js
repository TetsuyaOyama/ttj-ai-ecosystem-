(function(){const D=window.DUR,pp=document.getElementById('pp'),bar=document.getElementById('bar'),tm=document.getElementById('tm'),big=document.getElementById('big'),cv=document.getElementById('c'),st=document.getElementById('stage');
const pb=document.getElementById('pbar'),vst=document.getElementById('vst');pb.setAttribute('aria-valuemax',Math.round(D));
let t=0,playing=false,last=0;const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');bar.max=D;
let ct=0;
function show(){fit();ct=!playing&&t===0?Math.min(3,D-.01):Math.min(t,D-.01);render(ct);capUI(ct);bar.value=t;tm.textContent=fmt(t)+' / '+fmt(D);pb.style.setProperty('--p',(t/D*100).toFixed(2)+'%');pb.setAttribute('aria-valuenow',Math.round(t));if(window.PX)PX.tick(t,playing)}
// 場面の終わりの保持：再生が自然に場面の終わりへ着いたとき、絵を止めて秒数と字幕の一覧を出す（最後の場面は止めない）
const HK='ttj-film-hold2',capEl=document.getElementById('cap');let HS=5,hd=null,fp=-1;
try{const r=localStorage.getItem(HK);if(r==='5'||r==='0'||r==='10')HS=+r}catch(e){}
const hl=document.createElement('div');hl.className='hl';
hl.innerHTML='<div class="hbot"><button class="hcd" id="hcd" type="button" hidden><span>次へ ▶</span><svg viewBox="0 0 36 36" aria-hidden="true"><circle class="bg" cx="18" cy="18" r="15"/><circle class="ar" cx="18" cy="18" r="15"/></svg><b></b></button></div>';
st.appendChild(hl);hl.insertBefore(capEl,hl.firstChild);// 字幕（#cap）は絵の上端に重ねる
function fit(){if(st.classList.contains('fsx')){if(hl.getAttribute('style'))hl.removeAttribute('style');return}const r=cv.getBoundingClientRect(),q=st.getBoundingClientRect(),w=Math.min(r.width,r.height*16/9);if(!w)return;hl.style.cssText='left:'+(r.left-q.left+(r.width-w)/2).toFixed(1)+'px;top:'+(r.top-q.top).toFixed(1)+'px;width:'+w.toFixed(1)+'px;height:'+(w*9/16).toFixed(1)+'px'}
addEventListener('resize',()=>{fit();cs.force=1;capUI(ct);holdUI()});
const hbot=hl.querySelector('.hbot'),hcd=hbot.firstChild,har=hcd.querySelector('.ar'),hnum=hcd.querySelector('b');
// 題字の場面（最初の場面、または字幕が1本もない場面）は保持しない
const sceneCaps=i=>{const s=SCENES[i];return CAP.filter(c=>c[0]>=s[0]&&c[0]<s[1])};
function holdAt(pt,nt){if(!HS||!window.SCENES)return 0;for(let i=0;i<SCENES.length-1;i++){const s=SCENES[i];if(pt>=s[0]&&pt<s[1])return i>0&&nt>=s[1]&&!s[2]&&sceneCaps(i).length?s[1]:0}return 0}
function startHold(e){hd={e,l:HS,n:HS};window.HOLD=1;hl.classList.add('hold');capUI(ct);holdUI();ui()}
// 字幕：場面の最初から、その場面の字幕を全部「／」でつないで左上に出す。読み上げ中の1本だけ少し明るい
const cs={si:-2,fs:null,w:0,force:1,caps:[],spans:[],box:null,cur:-2,user:0};
function sceneAt(tt){const i=SCENES.findIndex(s=>tt>=s[0]&&tt<s[1]);return i<0?SCENES.length-1:i}
function capUI(tt){
  if(!window.SCENES)return;
  const si=sceneAt(tt),fsx=st.classList.contains('fsx'),w=hl.clientWidth;
  if(si!==cs.si||fsx!==cs.fs||w!==cs.w||cs.force){
    cs.si=si;cs.fs=fsx;cs.w=w;cs.force=0;cs.cur=-2;cs.user=0;cs.caps=sceneCaps(si);cs.spans=[];cs.box=null;capEl.textContent='';capEl.style.fontSize=Math.max(5,Math.min(11,w*.0105)).toFixed(2)+'px';// 絵の中の小さい字（札の14px＝幅の1.1%）と同じ比率
    if(cs.caps.length){const box=document.createElement('div');box.className='hlist';
      cs.caps.forEach((c,i)=>{if(i){const m=document.createElement('i');m.textContent=' ／ ';box.appendChild(m)}const sp=document.createElement('span');sp.textContent=c[2];box.appendChild(sp);cs.spans.push(sp)});
      ['pointerdown','wheel','touchstart'].forEach(k=>box.addEventListener(k,()=>{cs.user=1},{passive:true}));
      capEl.appendChild(box);cs.box=box;box.classList.toggle('sc',box.scrollHeight>box.clientHeight+1)}}
  const cur=hd?-1:cs.caps.findIndex(c=>tt>=c[0]&&tt<c[1]);
  if(cur!==cs.cur){cs.spans.forEach((sp,i)=>sp.classList.toggle('now',i===cur));cs.cur=cur;const b=cs.box;
    if(cur>=0&&b&&b.scrollHeight>b.clientHeight+1&&!cs.user){const sp=cs.spans[cur];b.scrollTop=Math.max(0,sp.offsetTop-parseFloat(getComputedStyle(b).lineHeight||0))}}}
function holdUI(){
  if(!hd){hcd.hidden=true;hl.classList.remove('hold');return}
  const k=Math.ceil(hd.l);hcd.hidden=false;hnum.textContent=k;har.style.strokeDashoffset=(94.25*(1-Math.max(0,hd.l/hd.n))).toFixed(1);hcd.setAttribute('aria-label','次の場面へ（あと'+k+'秒）');
  const b=cs.box;if(b&&b.scrollHeight>b.clientHeight+1&&!cs.user){const q=Math.max(0,Math.min(1,(1-hd.l/hd.n-.1)/.75));b.scrollTop=q*(b.scrollHeight-b.clientHeight)}}
function cancelHold(){hd=null;fp=-1;window.HOLD=0;holdUI()}
function endHold(cut){if(!hd)return;const e=hd.e;hd=null;window.HOLD=0;holdUI();fp=t;t=e;if(cut)SND.seek();show();ui()}
hcd.onclick=e=>{e.stopPropagation();endHold(true)};
const hb=document.createElement('button');hb.id='hold';hb.type='button';vst.parentNode.insertBefore(hb,vst);
function hbUI(){const v=HS?HS+'秒':'なし';hb.textContent='止め '+v;hb.dataset.v=HS;hb.setAttribute('aria-label','場面の終わりで画面を止める時間。いまは'+v+'。押すと切りかえ')}
hb.onclick=()=>{HS=HS===5?10:HS===10?0:5;try{localStorage.setItem(HK,HS)}catch(e){}hbUI();if(hd&&!HS)endHold(true)};hbUI();
function loop(now){if(!playing)return;const dt=Math.min(.1,(now-last)/1000);last=now;
  if(hd){hd.l-=dt;if(hd.l>0){SND.bgm(dt,t);holdUI();requestAnimationFrame(loop);return}endHold(false)}
  const dr=dt*(window.FRATE||1),pt=fp>=0?fp:t,e=fp>=0?0:holdAt(pt,t+dr);fp=-1;t+=dr;if(e)t=Math.max(pt,e-.02);SND.frame(pt,t);if(t>=D){t=D;playing=false;SND.stop();ui()}if(e)startHold(e);show();if(playing)requestAnimationFrame(loop)}
function ui(){pp.textContent=playing?'❚❚':'▶';big.hidden=playing||!!hd;big.textContent=t>=D?'↻':'▶';big.classList.toggle('pz',!playing&&t>0&&t<D);if(window.PX)PX.ui(t,playing,!!hd)}
function toggle(){if(!playing&&t>=D)t=0;playing=!playing;last=performance.now();if(playing)SND.start(t);else SND.stop();ui();if(playing)requestAnimationFrame(loop)}
pp.onclick=toggle;
// 絵をタップ：1回で再生・一時停止。指で2回すばやく：左半分は3秒戻る、右半分は3秒進む
const sk=document.getElementById('skip');let tapT=0,tapS=0,tapH=0,skH=0;
function side(e){const r=st.getBoundingClientRect(),v=st.classList.contains('fsx')&&innerHeight>innerWidth;return (v?(e.clientY-r.top)/r.height:(e.clientX-r.left)/r.width)<.5?-1:1}
function skip(d){cancelHold();t=Math.max(0,Math.min(D-.05,t+d*3));SND.seek();if(playing)SND.start(t);show();ui();sk.textContent=d<0?'◀◀ 3秒':'3秒 ▶▶';sk.className='skip on '+(d<0?'l':'r');clearTimeout(skH);skH=setTimeout(()=>sk.className='skip',600)}
let lastTouch=-9999;
function tap(e){if(e.pointerType!=='touch'&&e.pointerType!=='pen'){toggle();return}
  lastTouch=performance.now();
  const now=performance.now(),sd=side(e);
  if(now-tapT<320&&sd===tapS){clearTimeout(tapH);tapT=0;skip(sd);return}
  tapT=now;tapS=sd;clearTimeout(tapH);tapH=setTimeout(()=>{tapT=0;toggle()},330)}
big.onclick=tap;cv.onclick=tap;
// マウスのダブルクリック：1回目で絵の上に #big が出て宛先が変わるので、絵ではなく stage 全体で受ける。2回のクリックで再生状態は元に戻っているので、送り戻しだけ行う
st.addEventListener('dblclick',e=>{if(performance.now()-lastTouch<1200||e.target.closest('.hcd,.hlist,.pbar,.fsclose'))return;skip(side(e))});

bar.oninput=()=>{cancelHold();t=+bar.value;SND.seek();show();ui()};
function pseek(e){const r=pb.getBoundingClientRect(),v=st.classList.contains('fsx')&&r.height>r.width;let k=v?(e.clientY-r.top)/r.height:(e.clientX-r.left)/r.width;k=Math.max(0,Math.min(1,k));cancelHold();t=k*D;SND.seek();show();ui()}
let pdn=false;pb.addEventListener('pointerdown',e=>{pdn=true;pb.classList.add('on');try{pb.setPointerCapture(e.pointerId)}catch(_){}pseek(e);e.preventDefault();e.stopPropagation()});
pb.addEventListener('pointermove',e=>{if(pdn){pseek(e);e.preventDefault()}});
const pup=e=>{if(pdn){pdn=false;setTimeout(()=>pb.classList.remove('on'),900)}};pb.addEventListener('pointerup',pup);pb.addEventListener('pointercancel',pup);pb.addEventListener('click',e=>e.stopPropagation());
const snd=document.getElementById('snd'),vo=document.getElementById('vo');
snd.onclick=()=>{const v=snd.getAttribute('aria-pressed')!=='true';snd.setAttribute('aria-pressed',v);snd.textContent=v?'♪ 音 ON':'♪ 音 OFF';SND.setOn(v)};
vo.onclick=()=>{const v=vo.getAttribute('aria-pressed')!=='true';vo.setAttribute('aria-pressed',v);vo.textContent=v?'読み上げ ON':'読み上げ OFF';SND.setVo(v)};
if(!SND.hasVoice()){vo.disabled=true;vo.setAttribute('aria-pressed','false');vo.textContent='読み上げ 不可';vst.textContent='この画面では端末の読み上げが使えません'}
// 全画面：絵と × と下端の細い進行バーだけ（操作の行は絵の下に残り、全画面の幕に隠れる）
function setFs(v){if(v===st.classList.contains('fsx'))return;
  st.classList.toggle('fsx',v);document.documentElement.style.overflow=v?'hidden':'';cs.force=1;holdUI();show()}
function fsToggle(){const v=!st.classList.contains('fsx');setFs(v);try{if(v){if(st.requestFullscreen)st.requestFullscreen().then(()=>{try{screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}).catch(()=>{})}else if(document.fullscreenElement)document.exitFullscreen()}catch(e){}}
document.getElementById('fs').onclick=document.documentElement.classList.contains('embed')?()=>{try{window.open(location.pathname,'_blank')}catch(e){}}:fsToggle;document.getElementById('fsx').onclick=fsToggle;
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&st.classList.contains('fsx'))setFs(false)});
document.addEventListener('keydown',e=>{const tg=e.target.tagName,m=e.ctrlKey||e.altKey||e.metaKey;
  if(tg!=='INPUT'&&tg!=='BUTTON'&&e.code==='Space'){e.preventDefault();toggle();return}
  if(m||tg==='INPUT'||tg==='TEXTAREA')return;
  if(e.key==='ArrowLeft'){e.preventDefault();skip(-1)}
  else if(e.key==='ArrowRight'){e.preventDefault();if(hd)endHold(true);else skip(1)}
  else if(e.key==='Enter'&&hd){e.preventDefault();endHold(true)}
  else if(e.key==='Escape'&&st.classList.contains('fsx')&&!document.fullscreenElement)setFs(false)});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing){playing=false;SND.stop();ui()}});
// 追加の操作（速さ・場面の一覧・見た印。player-x.js）が使う入口
window.PLAYER={D,hbot,get t(){return t},get playing(){return playing},toggle,seek(v,play){cancelHold();t=Math.max(0,Math.min(D-.05,v));SND.seek();if(play&&!playing)toggle();else{if(playing)SND.start(t);show();ui()}}};
t=reduce?3:0;show();ui();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(show);
})();
