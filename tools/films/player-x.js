// 追加の操作：再生の速さ、場面の一覧（ロング版は作品の一覧も）、見た印と「つづきから」、終わったあとの「次は」。
// player.js の window.PLAYER と、ページが渡す window.FILMX（{id,next:[href,題],long,room}）を使う。
(function(){const P=window.PLAYER,X=window.FILMX||{},emb=document.documentElement.classList.contains('embed');if(!P)return;
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
const get=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
// ---- 速さ
const RK='ttj-film-rate',RS=[1,1.25,1.5,.75];let ri=0;try{const r=+localStorage.getItem(RK);if(RS.indexOf(r)>0)ri=RS.indexOf(r)}catch(e){}
const vst=document.getElementById('vst'),sp=document.createElement('button');sp.id='spd';sp.type='button';vst.parentNode.insertBefore(sp,vst);
function rate(){const r=RS[ri];window.FRATE=r;SND.setRate(r);sp.textContent='速さ '+(r===1?'1.0':r)+'×';sp.dataset.v=r;sp.setAttribute('aria-label','再生の速さ。いまは'+r+'倍。押すと切りかえ')}
sp.onclick=()=>{ri=(ri+1)%RS.length;try{localStorage.setItem(RK,RS[ri])}catch(e){}rate()};rate();
// ---- 見た印（この端末の中だけに保存）
const SK='ttj-films-seen',LK='ttj-films-last';
function seen(id){if(!id)return;const o=get(SK)||{};if(!o[id]){o[id]=1;put(SK,o)}}
// ---- 場面の一覧（ロング版は、作品の一覧の中に場面を入れる）
const xl=document.getElementById('xl'),SEGS=(window.SEGS||[]),long=SEGS.length>0;let rows=[],frows=[];
if(xl&&!emb&&window.SCENES){
  const lab=i=>SCT[i]||(i===0?'題':i===SCENES.length-1?'しめ':'—');
  const mk=(i)=>{const b=document.createElement('button');b.type='button';b.className='xs';b.innerHTML='<b>'+fmt(SCENES[i][0])+'</b><span></span>';b.lastChild.textContent=lab(i);b.onclick=()=>P.seek(SCENES[i][0]+.02,true);rows[i]=b;const li=document.createElement('li');li.appendChild(b);return li};
  const d=document.createElement('details');d.className='scl';const sm=document.createElement('summary');d.appendChild(sm);
  if(long){sm.textContent='作品と場面の一覧（'+SEGS.length+' 本）';d.open=true;const ol=document.createElement('ol');ol.className='segs';
    SEGS.forEach((g,k)=>{const li=document.createElement('li'),b=document.createElement('button');b.type='button';b.className='xf';b.innerHTML='<i>'+(k+1)+'</i><span></span><b>'+fmt(g[0])+'</b>';b.children[1].textContent=g[3];b.onclick=()=>P.seek(g[0]+.02,true);li.appendChild(b);
      const o2=document.createElement('ol');SCENES.forEach((s,i)=>{if(s[0]>=g[4]-.001&&s[0]<g[1]-.001&&SCT[i])o2.appendChild(mk(i))});li.appendChild(o2);ol.appendChild(li);frows[k]=li});
    d.appendChild(ol)}
  else{sm.textContent='場面の一覧（'+SCENES.length+' 場面）';const ol=document.createElement('ol');SCENES.forEach((s,i)=>ol.appendChild(mk(i)));d.appendChild(ol)}
  xl.appendChild(d);
  if(long){const nav=document.createElement('div');nav.className='xnav';nav.innerHTML='<button type="button" id="xprev" aria-label="前の作品へ">⏮ 前の作品</button><button type="button" id="xnext" aria-label="次の作品へ">次の作品 ⏭</button>';xl.insertBefore(nav,d);
    const cur=()=>{let k=SEGS.findIndex(g=>P.t<g[1]);return k<0?SEGS.length-1:k};
    nav.firstChild.onclick=()=>{const k=cur();P.seek(SEGS[P.t-SEGS[k][0]>4?k:Math.max(0,k-1)][0]+.02,true)};nav.lastChild.onclick=()=>{const k=cur();if(k<SEGS.length-1)P.seek(SEGS[k+1][0]+.02,true)}}}
// ---- 終わったあとの「次は」（絵の右下。埋めこみでは出さない）
let nx=null;if(X.next&&!emb&&P.hbot){nx=document.createElement('a');nx.className='nx';nx.href=X.next[0];nx.hidden=true;nx.textContent='次は ▶ '+X.next[1];nx.addEventListener('click',e=>e.stopPropagation());P.hbot.appendChild(nx)}
// ---- つづきから（ロング版。前に見た位置が残っていれば、最初の画面に出す）
let rs=null;if(long&&!emb&&P.hbot){const L=get(LK);if(L&&L.id===X.id&&L.t>8&&L.t<P.D-12){rs=document.createElement('button');rs.type='button';rs.className='nx rs';rs.textContent='つづきから（'+fmt(L.t)+'）▶';rs.onclick=e=>{e.stopPropagation();rs.hidden=true;P.seek(L.t,true)};P.hbot.appendChild(rs)}}
// ---- ロング版：「#作品の名前」で開いたら、その作品の頭から
if(long&&location.hash.length>1){const g=SEGS.find(g=>g[2]===decodeURIComponent(location.hash.slice(1)));if(g)setTimeout(()=>P.seek(g[0]+.6,false),0)}
let ci=-1,ck=-1,pt=0,lastSave=0;
window.PX={tick(t,playing){
    if(rows.length){let i=SCENES.findIndex(s=>t>=s[0]&&t<s[1]);if(i<0)i=SCENES.length-1;if(i!==ci){if(rows[ci])rows[ci].classList.remove('cur');if(rows[i])rows[i].classList.add('cur');ci=i}}
    if(long){let k=SEGS.findIndex(g=>t<g[1]);if(k<0)k=SEGS.length-1;if(k!==ck){if(frows[ck])frows[ck].classList.remove('cur');if(frows[k])frows[k].classList.add('cur');ck=k}
      if(playing)for(const g of SEGS)if(pt<g[1]-1&&t>=g[1]-1&&t-pt<1.5)seen(g[2])}
    else if(playing&&X.id){const e=SCENES[SCENES.length-1][0];if(pt<e&&t>=e&&t-pt<1.5)seen(X.id)}   // 1 本の作品：しめの場面まで来たら「見た」
    if(playing&&rs)rs.hidden=true;
    const now=Date.now();if(playing&&now-lastSave>5000&&X.id){lastSave=now;put(LK,{id:X.id,t:Math.round(t),at:now})}
    pt=t},
  ui(t,playing,hold){const end=t>=P.D-.01;if(end){if(!long)seen(X.id);if(X.id)put(LK,{id:X.id,t:0,at:Date.now(),done:1})}
    else if(!playing&&X.id&&t>3)put(LK,{id:X.id,t:Math.round(t),at:Date.now()});
    if(nx)nx.hidden=!end}};
PX.tick(P.t,false);
})();
