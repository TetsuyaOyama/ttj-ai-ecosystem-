// ---------- 通信の絵の部品（kit）：グラフと市場のしくみ（担当 C）。K.plot / fn / pts / morph / dot / vline / hline / band / tangent / gap / move / legend / slider / num / ncdf / npdf / bs / bond / payoffAt / payoff / dist / cashflows / tacct / book / tape / fall / heat / curveShift ----------
(function(){
const PANEL='rgba(8,16,30,.95)',TAGBG='rgba(6,12,24,.92)',GRID='rgba(147,160,181,.13)',AX='rgba(147,160,181,.66)';
const MINUS='−';
function rgba(c,a){let m;if(c[0]==='#'){const h=[parseInt(c.slice(1,3),16),parseInt(c.slice(3,5),16),parseInt(c.slice(5,7),16)];return 'rgba('+h[0]+','+h[1]+','+h[2]+','+a+')'}
  if((m=c.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/)))return 'rgba('+m[1]+','+m[2]+','+m[3]+','+a+')';return c}
function fmtAuto(v){if(!isFinite(v))return '—';return Math.abs(v-Math.round(v))<1e-6?String(Math.round(v)):(Math.abs(v)<10?v.toFixed(2):v.toFixed(1))}
function fmtNum(v){if(!isFinite(v))return '—';if(Math.abs(v)<1e-9)return '0';let s=String(parseFloat(v.toPrecision(10)));return s.replace('-',MINUS)}
// 台本からも使えるように出しておく：K.MINUS（全角のマイナス）、K.fmt（数の字）、K.signed(v,桁,単位)＝符号つきの字（+1.23 / −1.23）
K.MINUS=MINUS;K.fmt=fmtNum;K.signed=function(v,d,unit){d=d??2;const z=Math.abs(v)<0.5*Math.pow(10,-d);return (z?'±':v>0?'+':MINUS)+Math.abs(v).toFixed(d)+(unit||'')};
function niceTicks(lo,hi,n){const rg=hi-lo;if(!(rg>0))return [lo];const raw=rg/n,mag=Math.pow(10,Math.floor(Math.log10(raw)));let st=mag;for(const c of [1,2,5,10]){st=c*mag;if(st>=raw)break}
  const out=[];for(let v=Math.ceil(lo/st-1e-9)*st;v<=hi+st*1e-9;v+=st)out.push(parseFloat(v.toPrecision(12)));return out}
const lightDim=()=>mix(DIM,INK,.45);
// 小さな札（暗い地＋色の細い枠）。al:'c'|'l'|'r'（cx は中心／左端／右端）。box:[xmin,xmax] に収める。返り値 [左,上,幅,高さ]
function tag(s,cx,cy,col,o){o=o||{};const size=o.size||16,w=tw(s,size,700)+16,h=size+10;let L=o.al==='l'?cx:o.al==='r'?cx-w:cx-w/2;
  if(o.box)L=Math.max(o.box[0],Math.min(o.box[1]-w,L));
  rr(L,cy-h/2,w,h,7,{fill:TAGBG,stroke:col,lw:1.5,a:o.a??1});txt(s,L+w/2,cy+1,size,o.tc||col,{w:700,a:o.a??1});return [L,cy-h/2,w,h]}
function clipP(P,fn){x.save();x.beginPath();x.rect(P.x0-1,P.y0-1,P.x1-P.x0+2,P.y1-P.y0+2);x.clip();fn();x.restore()}
const AP=(P,o)=>((o&&o.a)??1)*((P&&P.a)??1);
function trace(pts){x.beginPath();let pen=false;for(const p of pts){if(!p){pen=false;continue}if(pen)x.lineTo(p[0],p[1]);else{x.moveTo(p[0],p[1]);pen=true}}}
function polyFill(pts,base){const q=pts.filter(Boolean);if(q.length<2)return false;x.beginPath();x.moveTo(q[0][0],base);for(const p of q)x.lineTo(p[0],p[1]);x.lineTo(q[q.length-1][0],base);x.closePath();return true}
function samp(P,f,xr,k,n){const kk=clamp(k),m=Math.max(2,Math.ceil(n*kk)),xe=xr[0]+(xr[1]-xr[0])*kk,r=[];
  for(let i=0;i<=m;i++){const xv=xr[0]+(xe-xr[0])*i/m,yv=f(xv);r.push(isFinite(yv)?[P.X(xv),Math.max(-1e5,Math.min(1e5,P.Y(yv)))]:null)}return r}
function stroke(pts,col,lw,o){o=o||{};x.save();x.globalAlpha*=(o.a??1);if(o.glow!==false){x.shadowColor=rgba(col,.55);x.shadowBlur=o.blur||9}if(o.dash)x.setLineDash(o.dash);
  x.lineCap='round';x.lineJoin='round';x.strokeStyle=col;x.lineWidth=lw;trace(pts);x.stroke();x.restore()}
// 0 より上を GREEN、下を RED で塗る（pts は画面座標、base は y=0 の画面 y）
function plFill(P,pts,base,a,fa){const b=Math.max(P.y0,Math.min(P.y1,base));
  x.save();x.beginPath();x.rect(P.x0,P.y0,P.x1-P.x0,b-P.y0);x.clip();if(polyFill(pts,b)){x.fillStyle=rgba(GREEN,fa);x.globalAlpha*=a;x.fill()}x.restore();
  x.save();x.beginPath();x.rect(P.x0,b,P.x1-P.x0,P.y1-b);x.clip();if(polyFill(pts,b)){x.fillStyle=rgba(RED,fa);x.globalAlpha*=a;x.fill()}x.restore()}
const baseY=P=>Math.max(P.y0,Math.min(P.y1,P.Y(0)));

// ============ K.plot：作図面 ============
K.plot=function(px,py,w,h,cfg){
  cfg=cfg||{};const a=cfg.a??1,xr=cfg.xr||[0,1],yr=cfg.yr||[0,1];
  const xt=cfg.xt||niceTicks(xr[0],xr[1],Math.max(3,Math.floor(w/110))),yt=cfg.yt||niceTicks(yr[0],yr[1],Math.max(3,Math.floor(h/58)));
  const fx=cfg.fx||fmtNum,fy=cfg.fy||fmtNum,TS=14;
  let ylw=0;for(const v of yt)ylw=Math.max(ylw,K.mtw(fy(v),TS,600));
  const lastW=xt.length?K.mtw(fx(xt[xt.length-1]),TS,600):0;
  const Lm=ylw+22,Rm=Math.max(18,lastW/2+8),Tm=cfg.yl?38:16,Bm=34+(cfg.xl?26:0);
  const x0=px+Lm,x1=px+w-Rm,y0=py+Tm,y1=py+h-Bm;
  const X=v=>x0+(v-xr[0])/(xr[1]-xr[0])*(x1-x0),Y=v=>y1-(v-yr[0])/(yr[1]-yr[0])*(y1-y0);
  x.save();x.globalAlpha*=a;
  if(cfg.frame!==false)rr(px,py,w,h,14,{fill:PANEL,stroke:'rgba(147,160,181,.28)',lw:1.5});
  const inX=v=>v>=xr[0]-(xr[1]-xr[0])*1e-9&&v<=xr[1]+(xr[1]-xr[0])*1e-9,inY=v=>v>=yr[0]-(yr[1]-yr[0])*1e-9&&v<=yr[1]+(yr[1]-yr[0])*1e-9;
  if(cfg.grid!==false){for(const v of xt)if(inX(v))line(X(v),y0,X(v),y1,GRID,1);for(const v of yt)if(inY(v))line(x0,Y(v),x1,Y(v),GRID,1)}
  if(cfg.zero&&yr[0]<0&&yr[1]>0)line(x0,Y(0),x1,Y(0),'rgba(200,210,225,.55)',1.6);
  line(x0,y0,x0,y1,AX,1.5);line(x0,y1,x1,y1,AX,1.5);
  for(const v of xt)if(inX(v))line(X(v),y1,X(v),y1+5,AX,1.2);
  for(const v of yt)if(inY(v))line(x0-5,Y(v),x0,Y(v),AX,1.2);
  let lastR=-1e9;for(const v of xt){if(!inX(v))continue;const s=fx(v),ww=K.mtw(s,TS,600),cx=X(v),l=cx-ww/2;if(l<lastR+8)continue;K.mtxt(s,cx,y1+21,TS,DIM,{w:600});lastR=cx+ww/2}
  for(const v of yt)if(inY(v))K.mtxt(fy(v),x0-10,Y(v),TS,DIM,{w:600,al:'right'});
  if(cfg.xl)txt(cfg.xl,x1,py+h-15,16,lightDim(),{al:'right',w:700});
  if(cfg.yl)txt(cfg.yl,px+16,py+18,16,lightDim(),{al:'left',w:700});
  x.restore();
  const P={X,Y,x0,y0,x1,y1,xr,yr,a,px,py,w,h};P.clip=fn=>clipP(P,fn);return P};

// ============ K.fn：関数の曲線 ============
K.fn=function(P,f,o){o=o||{};const k=o.k??1;if(k<=0)return null;
  const xr=o.xr||P.xr,col=o.col||GOLD,lw=o.lw??3,a=AP(P,o),pts=samp(P,f,xr,k,o.n||160),q=pts.filter(Boolean);
  x.save();x.globalAlpha*=a;
  clipP(P,()=>{
    if(o.pl)plFill(P,pts,P.Y(0),1,o.fillA??.2);
    else if(o.fill){const b=baseY(P);if(polyFill(pts,b)){x.fillStyle=rgba(col,o.fillA??.16);x.fill()}}
    stroke(pts,col,lw,{dash:o.dash,glow:o.glow});
  });
  x.restore();return q.length?q[q.length-1]:null};

// ============ K.pts：点の列の折れ線 ============
function smoothPts(S){if(S.length<3)return S.slice();const r=[];for(let i=0;i<S.length-1;i++){const p0=S[Math.max(0,i-1)],p1=S[i],p2=S[i+1],p3=S[Math.min(S.length-1,i+2)];
    for(let j=0;j<12;j++){const t=j/12,t2=t*t,t3=t2*t;r.push([.5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),
      .5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)])}}r.push(S[S.length-1]);return r}
K.pts=function(P,arr,o){o=o||{};const k=clamp(o.k??1);if(k<=0||!arr||!arr.length)return [];
  const col=o.col||GOLD,lw=o.lw??3,a=AP(P,o),S=arr.map(p=>[P.X(p[0]),P.Y(p[1])]);
  const D=o.smooth?smoothPts(S):S,cum=[0];for(let i=1;i<D.length;i++)cum.push(cum[i-1]+Math.hypot(D[i][0]-D[i-1][0],D[i][1]-D[i-1][1]));
  const total=cum[cum.length-1]||1,lim=total*k,cut=[D[0]];for(let i=1;i<D.length;i++){if(cum[i]<=lim)cut.push(D[i]);else{const f=(lim-cum[i-1])/(cum[i]-cum[i-1]||1);cut.push([D[i-1][0]+(D[i][0]-D[i-1][0])*f,D[i-1][1]+(D[i][1]-D[i-1][1])*f]);break}}
  x.save();x.globalAlpha*=a;
  clipP(P,()=>{if(o.fill&&cut.length>1){const b=baseY(P);if(polyFill(cut,b)){x.fillStyle=rgba(col,o.fillA??.14);x.fill()}}stroke(cut,col,lw,{dash:o.dash,glow:o.glow})});
  // 各点が線に届いたかを、道のり（折れ線上の位置）で調べる
  const at=[];if(!o.smooth){let c=0;at.push(0);for(let i=1;i<S.length;i++){c+=Math.hypot(S[i][0]-S[i-1][0],S[i][1]-S[i-1][1]);at.push(c)}}
  else{for(let i=0;i<S.length;i++)at.push(cum[Math.min(D.length-1,i*12)])}
  let lastLab=null;S.forEach((p,i)=>{const reach=lim-at[i];if(reach<-1e-6)return;const pop=k>=.999?1:clamp(reach/30+(i===0?1:0));
    if(o.dots)circ(p[0],p[1],5*(.4+.6*pop),col,{glow:col,blur:8,a:pop});
    if(o.labels&&o.labels[i]!=null&&o.labels[i]!==''){const s=String(o.labels[i]),below=p[1]-26<P.y0,ww=tw(s,15,700),lx=Math.max(P.x0+ww/2,Math.min(P.x1-ww/2,p[0])),ly=p[1]+(below?24:-22);
      if(!lastLab||lx-ww/2>lastLab[1]+6||(!o.thin&&Math.abs(ly-lastLab[2])>26)){txt(s,lx,ly,15,INK,{w:700,a:pop,glow:'rgba(8,16,30,.95)',blur:6});lastLab=[lx-ww/2,lx+ww/2,ly]}}});
  x.restore();return S};

K.morph=function(a,b,k){k=clamp(k);const n=a.length;return a.map((p,i)=>{let q;
  if(b.length===n)q=b[i];else{const f=n>1?i/(n-1)*(b.length-1):0,j=Math.floor(f),t=f-j,q0=b[j],q1=b[Math.min(j+1,b.length-1)];q=[q0[0]+(q1[0]-q0[0])*t,q0[1]+(q1[1]-q0[1])*t]}
  return [p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k]})};

// ============ K.dot / vline / hline / band ============
K.dot=function(P,xv,yv,o){o=o||{};const X=P.X(xv),Y=P.Y(yv),r=o.r||6,col=o.col||GOLD,a=AP(P,o);
  if(o.pulse!=null)for(let j=0;j<2;j++){const p=((o.pulse*.8)+j/2)%1;circ(X,Y,r+3+p*24,col,{stroke:1,lw:2,a:a*(1-p)*.8})}
  circ(X,Y,r,col,{glow:col,blur:12,a});circ(X,Y,r*.4,'#fff',{a});
  if(o.label){const at=o.at||'t',bx=[P.x0+2,P.x1-2];
    if(at==='t')tag(o.label,X,Y-r-17,col,{a,box:bx});else if(at==='b')tag(o.label,X,Y+r+17,col,{a,box:bx});
    else if(at==='l')tag(o.label,X-r-8,Y,col,{a,al:'r',box:bx});else tag(o.label,X+r+8,Y,col,{a,al:'l',box:bx})}
  return [X,Y]};
K.vline=function(P,xv,o){o=o||{};const X=P.X(xv),col=o.col||lightDim(),k=clamp(o.k??1),a=AP(P,o);if(k<=0)return;
  const yTop=o.to!=null?Math.max(P.y0,P.Y(o.to)):P.y0,ye=P.y1-(P.y1-yTop)*k;
  x.save();x.globalAlpha*=a;line(X,P.y1,X,ye,col,1.6,{dash:o.solid?null:[3,6]});x.restore();
  if(o.label&&k>.6)tag(o.label,X,o.at==='b'?P.y1-16:P.y0+14,col,{a:a*seg(k,.6,1),box:[P.x0+2,P.x1-2]})};
K.hline=function(P,yv,o){o=o||{};const Y=P.Y(yv),col=o.col||lightDim(),k=clamp(o.k??1),a=AP(P,o);if(k<=0)return;
  const xEnd=o.to!=null?Math.min(P.x1,P.X(o.to)):P.x1,xe=P.x0+(xEnd-P.x0)*k;
  x.save();x.globalAlpha*=a;line(P.x0,Y,xe,Y,col,1.6,{dash:o.solid?null:[3,6]});x.restore();
  if(o.label&&k>.6){const below=Y-22<P.y0;tag(o.label,P.x1-6,Y+(below?17:-17),col,{a:a*seg(k,.6,1),al:'r',box:[P.x0+2,P.x1-2]})}};
K.band=function(P,o){o=o||{};const col=o.col||BLUE,a=AP(P,o);let L=P.x0,R=P.x1,T=P.y0,B=P.y1;
  if(o.x){L=Math.max(P.x0,P.X(o.x[0]));R=Math.min(P.x1,P.X(o.x[1]))}
  if(o.y){T=Math.max(P.y0,P.Y(o.y[1]));B=Math.min(P.y1,P.Y(o.y[0]))}
  if(R<=L||B<=T)return;
  x.save();x.globalAlpha*=a;x.fillStyle=rgba(col,o.fillA??.13);x.fillRect(L,T,R-L,B-T);
  x.strokeStyle=rgba(col,.4);x.lineWidth=1.2;x.setLineDash([5,5]);x.beginPath();
  if(o.x){x.moveTo(L,T);x.lineTo(L,B);x.moveTo(R,T);x.lineTo(R,B)}if(o.y){x.moveTo(L,T);x.lineTo(R,T);x.moveTo(L,B);x.lineTo(R,B)}x.stroke();x.restore();
  if(o.label){const s=String(o.label);
    if(o.x&&!o.y)txt(s,(L+R)/2,T+16,16,col,{w:700,a});
    else txt(s,R-8,T+(B-T>36?16:(B-T)/2),16,col,{w:700,al:'right',a})}};

// ============ K.tangent / gap / move ============
K.tangent=function(P,f,xv,o){o=o||{};const col=o.col||TEAL,k=clamp(o.k??1),a=AP(P,o),len=o.len||190;if(k<=0)return NaN;
  const h=(P.xr[1]-P.xr[0])*1e-4,m=(f(xv+h)-f(xv-h))/(2*h),sx=(P.x1-P.x0)/(P.xr[1]-P.xr[0]),sy=(P.y1-P.y0)/(P.yr[1]-P.yr[0]);
  const X=P.X(xv),Y=P.Y(f(xv)),vx=sx,vy=-m*sy,L=Math.hypot(vx,vy),ux=vx/L,uy=vy/L,e=len/2*k;
  x.save();x.globalAlpha*=a;clipP(P,()=>{line(X-ux*e,Y-uy*e,X+ux*e,Y+uy*e,col,2.4,{glow:col,blur:8})});x.restore();
  circ(X,Y,4.5,col,{a});
  if(o.label&&k>.7){const ex=X+ux*len/2,ey=Y+uy*len/2;tag(o.label,ex,ey-20,col,{a:a*seg(k,.7,1),box:[P.x0+2,P.x1-2],al:'r'})}
  return m};
K.gap=function(P,xv,ya,yb,o){o=o||{};const col=o.col||GOLD,k=clamp(o.k??1),a=AP(P,o);if(k<=0)return;
  const X=P.X(xv),A=P.Y(ya),B=P.Y(yb),M=(A+B)/2,hh=(B-A)/2*k;
  if(Math.abs(A-B)>14){arrow(X,M,X,M+hh,col,{a,lw:2.2,h:9});arrow(X,M,X,M-hh,col,{a,lw:2.2,h:9})}else line(X,Math.min(A,B),X,Math.max(A,B),col,2.2,{a});
  if(o.label&&k>.7){const rightRoom=P.x1-X;const s=String(o.label),ww=tw(s,16,700)+16;
    if(rightRoom>ww+16)tag(o.label,X+10,M,col,{a:a*seg(k,.7,1),al:'l'});else tag(o.label,X-10,M,col,{a:a*seg(k,.7,1),al:'r'})}};
K.move=function(P,xa,xb,yv,o){o=o||{};const col=o.col||GOLD,k=clamp(o.k??1),a=AP(P,o);if(k<=0)return;
  const A=P.X(xa),B=P.X(xb),Y=P.Y(yv),E=A+(B-A)*k;
  if(Math.abs(E-A)>2)arrow(A,Y,E,Y,col,{a,lw:3,h:12,glow:1});
  if(o.label&&k>.5)tag(o.label,(A+B)/2,Y-20,col,{a:a*seg(k,.5,1),box:[P.x0+2,P.x1-2]})};

// ============ K.legend / slider / num ============
K.legend=function(px,py,items,o){o=o||{};const a=o.a??1,sz=16,sw=32,vert=!!o.col;
  const ws=items.map(it=>sw+8+tw(String(it[1]),sz,600));let W,Hh;
  if(vert){W=Math.max(...ws)+20;Hh=items.length*28+12}else{W=ws.reduce((s,v)=>s+v,0)+(items.length-1)*22+20;Hh=36}
  x.save();x.globalAlpha*=a;
  if(o.bg!==false)rr(px,py,W,Hh,9,{fill:'rgba(6,12,24,.86)',stroke:'rgba(147,160,181,.28)',lw:1.2});
  let cx=px+10;items.forEach((it,i)=>{const c=it[0],op=it[2]||{},cy=vert?py+6+14+i*28:py+Hh/2;
    line(cx,cy,cx+sw,cy,c,3,{dash:op.dash||null,glow:c,blur:6});txt(String(it[1]),cx+sw+8,cy+1,sz,INK,{al:'left',w:600});
    if(!vert)cx+=ws[i]+22});
  x.restore();return {w:W,h:Hh}};
K.slider=function(px,py,w,v,label,o){o=o||{};const col=o.col||GOLD,a=o.a??1,vv=clamp(v);x.save();x.globalAlpha*=a;
  line(px,py,px+w,py,'rgba(147,160,181,.5)',3);line(px,py,px+w*vv,py,col,3.5,{glow:col,blur:8});
  for(let i=0;i<=4;i++)line(px+w*i/4,py+8,px+w*i/4,py+13,'rgba(147,160,181,.5)',1.2);
  circ(px+w*vv,py,10,col,{glow:col,blur:14});circ(px+w*vv,py,4,'#fff');
  if(label)txt(label,px,py-24,16,lightDim(),{al:'left',w:700});
  if(o.val!=null)K.mtxt(String(o.val),px+w,py-24,19,col,{al:'right',w:700});
  x.restore();return px+w*vv};
K.num=function(px,py,v,o){o=o||{};const size=o.size||44,col=o.col||INK,a=o.a??1,s=(o.fmt||String)(v),unit=o.unit||'';
  const nw=K.mtw(s,size,700),us=Math.round(size*.42),uw=unit?tw(unit,Math.max(16,us),600)+8:0,W=nw+uw,al=o.al||'c';
  const L=al==='l'?px:al==='r'?px-W:px-W/2;
  K.mtxt(s,L,py,size,col,{al:'left',w:700,a,glow:rgba(col,.45),blur:14});
  if(unit)txt(unit,L+nw+8,py+size*.12,Math.max(16,us),DIM,{al:'left',w:600,a});
  if(o.label)txt(o.label,al==='c'?px:al==='l'?px:px,py-size*.78,16,lightDim(),{al:al==='c'?'center':al==='l'?'left':'right',w:700,a});
  return W};

// ============ 計算 ============
K.npdf=z=>Math.exp(-z*z/2)/2.5066282746310002;
// 標準正規分布の累積。倍精度いっぱいまで合う式（有理式の近似と、裾の連分数）。値段の丸めの境目で 1 けた違わないように、精度の高い式にしている。
K.ncdf=function(z){const a=Math.abs(z);let c;
  if(a>37)c=0;
  else{const e=Math.exp(-a*a/2);
    if(a<7.07106781186547){let b=3.52624965998911e-2*a+.700383064443688;b=b*a+6.37396220353165;b=b*a+33.912866078383;b=b*a+112.079291497871;b=b*a+221.213596169931;b=b*a+220.206867912376;c=e*b;
      b=8.83883476483184e-2*a+1.75566716318264;b=b*a+16.064177579207;b=b*a+86.7807322029461;b=b*a+296.564248779674;b=b*a+637.333633378831;b=b*a+793.826512519948;b=b*a+440.413735824752;c=c/b}
    else{let b=a+.65;b=a+4/b;b=a+3/b;b=a+2/b;b=a+1/b;c=e/b/2.506628274631}}
  return z>0?1-c:c};
K.bs=function(S,Kx,T,r,v,type){type=type||'call';const call=type==='call';
  if(T<=0||v<=0||S<=0){const df=T>0?Math.exp(-r*T):1,iv=call?Math.max(S-Kx*df,0):Math.max(Kx*df-S,0);
    const d=call?(S>Kx*df?1:0):(S<Kx*df?-1:0);return {price:iv,delta:d,gamma:0,vega:0,theta:0,d1:0,d2:0}}
  const sq=Math.sqrt(T),d1=(Math.log(S/Kx)+(r+v*v/2)*T)/(v*sq),d2=d1-v*sq,df=Math.exp(-r*T),pd=K.npdf(d1);
  const price=call?S*K.ncdf(d1)-Kx*df*K.ncdf(d2):Kx*df*K.ncdf(-d2)-S*K.ncdf(-d1);
  const delta=call?K.ncdf(d1):K.ncdf(d1)-1,gamma=pd/(S*v*sq),vega=S*pd*sq;
  const theta=call?-S*pd*v/(2*sq)-r*Kx*df*K.ncdf(d2):-S*pd*v/(2*sq)+r*Kx*df*K.ncdf(-d2);
  return {price,delta,gamma,vega,theta,d1,d2}};
K.bond=function(c,y,n,o){o=o||{};const f=o.freq||1,N=Math.max(1,Math.round(n*f)),i=y/100/f,cp=c/f;let pv=0,wt=0,cv=0;
  for(let j=1;j<=N;j++){const cf=cp+(j===N?100:0),d=Math.pow(1+i,-j);pv+=cf*d;wt+=(j/f)*cf*d;cv+=j*(j+1)*cf*Math.pow(1+i,-j-2)}
  const macD=wt/pv;return {price:pv,macD,modD:macD/(1+i),conv:cv/pv/(f*f)}};
K.payoffAt=function(legs,S){let s=0;for(const l of legs){const q=l.qty==null?1:l.qty,sd=l.side==null?1:l.side,pr=l.prem||0;
  const v=l.type==='call'?Math.max(S-l.strike,0)-pr:l.type==='put'?Math.max(l.strike-S,0)-pr:(S-l.strike)-pr;s+=sd*q*v}return s};

// ============ K.payoff：満期の損益図 ============
K.payoff=function(P,legs,o){o=o||{};const k=clamp(o.k??1),col=o.col||GOLD,a=AP(P,o);
  const f=S=>K.payoffAt(legs,S),xs=[],n=240;for(let i=0;i<=n;i++)xs.push(P.xr[0]+(P.xr[1]-P.xr[0])*i/n);
  for(const l of legs)if(l.strike>P.xr[0]&&l.strike<P.xr[1])xs.push(l.strike);xs.sort((p,q)=>p-q);
  const cutX=P.xr[0]+(P.xr[1]-P.xr[0])*k,vs=xs.filter(v=>v<=cutX);if(vs.length&&vs[vs.length-1]<cutX)vs.push(cutX);
  const ys=vs.map(f),pts=vs.map((v,i)=>[P.X(v),P.Y(ys[i])]),be=[];
  for(let i=1;i<vs.length;i++){const y1=ys[i-1],y2=ys[i];const z1=Math.abs(y1)<1e-9?0:y1,z2=Math.abs(y2)<1e-9?0:y2;if((z1<0&&z2>=0)||(z1>0&&z2<=0))be.push(vs[i-1]-z1*(vs[i]-vs[i-1])/(z2-z1))}
  const nowF=T=>S=>{let s=0;for(const l of legs){const q=l.qty==null?1:l.qty,sd=l.side==null?1:l.side,pr=l.prem||0;
    const v=l.type==='under'?(S-l.strike)-pr:K.bs(S,l.strike,T.T,T.r||0,T.v,l.type).price-pr;s+=sd*q*v}return s};
  x.save();x.globalAlpha*=a;
  if(k>0){clipP(P,()=>{plFill(P,pts,P.Y(0),1,.2);
    const nows=o.now?(Array.isArray(o.now)?o.now:[o.now]):[],pal=[TEAL,BLUE,GREEN,GOLD2];
    nows.forEach((nw,i)=>{const c=nw.col||pal[i%pal.length],g=nowF(nw);stroke(samp(P,g,P.xr,k,120),c,2,{glow:false})});
    stroke(pts,col,3,{})});
    if(k>=.999||true)for(const b of be){circ(P.X(b),P.Y(0),5.5,col,{a:1});circ(P.X(b),P.Y(0),3,'rgba(8,16,30,1)')}
    if(o.beLabel)for(const b of be)tag((o.beFmt||fmtNum)(Math.round(b*100)/100),P.X(b),P.Y(0)+(P.Y(0)+30<P.y1?24:-24),col,{box:[P.x0+2,P.x1-2]})}
  x.restore();return {f,be,now:o.now?nowF(Array.isArray(o.now)?o.now[0]:o.now):null}};

// ============ K.dist：正規分布の山 ============
K.dist=function(P,mu,sd,o){o=o||{};const col=o.col||BLUE,k=clamp(o.k??1),a=AP(P,o),hf=o.h??.82,H=P.y1-P.y0;
  const dmax=K.npdf(0)/sd,pdf=v=>K.npdf((v-mu)/sd)/sd,Yd=v=>o.raw?P.Y(pdf(v)):P.y1-pdf(v)/dmax*H*hf;
  const fp=v=>{const yy=Yd(v);return o.raw?pdf(v):(P.y1-yy)};
  const sampD=(xa,xb)=>{const r=[],m=140;for(let i=0;i<=m;i++){const v=xa+(xb-xa)*i/m;r.push([P.X(v),Yd(v)])}return r};
  if(k<=0)return {pdf,p:null};
  const xe=P.xr[0]+(P.xr[1]-P.xr[0])*k,body=sampD(P.xr[0],xe);
  x.save();x.globalAlpha*=a;
  clipP(P,()=>{if(polyFill(body,P.y1)){x.fillStyle=rgba(col,.12);x.fill()}
    if(o.tail){const lo=Math.max(P.xr[0],o.tail[0]),hi=Math.min(xe,o.tail[1]);if(hi>lo){const t=sampD(lo,hi);if(polyFill(t,P.y1)){x.fillStyle=rgba(o.tailCol||RED,.42);x.fill()}
      if(lo>P.xr[0]+1e-9)stroke([[P.X(lo),P.y1],[P.X(lo),Yd(lo)]],o.tailCol||RED,1.5,{glow:false});if(hi<P.xr[1]-1e-9&&hi<xe)stroke([[P.X(hi),P.y1],[P.X(hi),Yd(hi)]],o.tailCol||RED,1.5,{glow:false})}}
    stroke(body,col,3,{})});
  if(o.mark!==false&&mu>=P.xr[0]&&mu<=xe)line(P.X(mu),P.y1,P.X(mu),Yd(mu),rgba(col,.7),1.5,{dash:[3,6]});
  let p=null;if(o.tail){const lo=Math.max(-1e9,o.tail[0]),hi=Math.min(1e9,o.tail[1]);p=K.ncdf((hi-mu)/sd)-K.ncdf((lo-mu)/sd)}
  if(o.tail&&o.tailLabel&&k>.6){const lo=Math.max(P.xr[0],o.tail[0]),hi=Math.min(P.xr[1],o.tail[1]),mid=(lo+hi)/2;let s=String(o.tailLabel);if(o.showP)s+='  '+(p*100).toFixed(1)+'%';
    tag(s,P.X(mid),Math.max(P.y0+16,Math.min(Math.min(Yd(lo),Yd(hi)),P.y1-30)-26),o.tailCol||RED,{a:seg(k,.6,1),box:[P.x0+2,P.x1-2]})}
  x.restore();return {pdf,p}};

// ============ K.cashflows：受け取りと支払いの矢印 ============
K.cashflows=function(px,py,w,items,o){o=o||{};const k=clamp(o.k??1),pv=clamp(o.pv??0),rate=(o.rate??3)/100,a=o.a??1;
  const tmax=o.tmax||Math.max(1,...items.map(i=>i.t)),hmax=o.h||120,vmax=Math.max(...items.map(i=>Math.abs(i.v)))||1,sc=hmax/vmax;
  const xt=t=>px+t/tmax*w,pe=ease(pv),n=items.length,fmt=o.fmt||fmtNum;
  const sorted=items.map((it,i)=>({it,i})).sort((p,q)=>p.it.t-q.it.t||p.i-q.i);
  const cur=items.map(it=>it.v*Math.pow(1+rate,-it.t*pv)),pvAll=items.reduce((s,it)=>s+it.v*Math.pow(1+rate,-it.t),0);
  x.save();x.globalAlpha*=a;
  line(px-14,py,px+w+16,py,'rgba(147,160,181,.7)',2);line(px+w+16,py,px+w+8,py-5,'rgba(147,160,181,.7)',2);line(px+w+16,py,px+w+8,py+5,'rgba(147,160,181,.7)',2);
  const step=tmax<=12?1:tmax<=24?2:5,hasDown=items.some(it=>it.v<0);
  for(let t=0;t<=tmax+1e-9;t+=step){const X=xt(t);line(X,py-5,X,py+5,'rgba(147,160,181,.7)',1.5);
    const hit=items.some(it=>it.v<0&&Math.abs(xt(it.t)-X)<22)&&k>0;if(!hit)K.mtxt(String(t),X,py+(hasDown?22:22),14,DIM,{w:600})}
  txt(o.unit||'年',px+w+34,py,16,lightDim(),{al:'left',w:700});
  // 割り引くとき、元の位置に点線の影を残す
  if(pe>.02)items.forEach(it=>{const X=xt(it.t),L=it.v*sc;line(X,py,X,py-L,rgba(it.col||(it.v>=0?GREEN:RED),.35),1.5,{dash:[3,5],a:Math.min(1,pe*3)})});
  const cumPos=[],cumNeg=[];let sp=0,sn=0;sorted.forEach(({i})=>{if(items[i].v>=0){cumPos[i]=sp;sp+=cur[i]*sc}else{cumNeg[i]=sn;sn+=-cur[i]*sc}});
  sorted.forEach(({it,i},rank)=>{const p=ease(clamp(k*n-rank));if(p<=0)return;const col=it.col||(it.v>=0?GREEN:RED),up=it.v>=0;
    const X=xt(it.t)+(px-xt(it.t))*pe,sg=up?1:-1,base=(up?-cumPos[i]:cumNeg[i])*pe-sg*1.5*pe,len=Math.max(0,Math.abs(cur[i])*sc*p-3*pe),tipY=py+base-len*sg,hd=Math.min(11,Math.abs(len)*.5);
    x.save();x.globalAlpha*=(pe>.5?.92:1);line(X,py+base,X,tipY,col,3.2,{glow:col,blur:8});
    if(Math.abs(len)>3){const dir=sg;line(X,tipY,X-hd*.8,tipY+dir*hd,col,3.2);line(X,tipY,X+hd*.8,tipY+dir*hd,col,3.2)}x.restore();
    const la=seg(p,.7,1)*(1-seg(pe,0,.35));
    if(la>0){const s=it.label!=null?it.label:fmt(it.v),gap=Math.min(120,w/Math.max(2,tmax)*.95);
      K.fit(s,X,tipY+(up?-18:18),Math.max(60,gap),16,col,{w:700,a:la,glow:'rgba(8,16,30,.95)',blur:6,min:14})}});
  if(pe>.97){const pf=o.pvfmt||(v=>v.toFixed(1)),la=seg(pv,.97,1),pre=o.pvLabel!=null?o.pvLabel:'現在価値 ';
    if(sp>0)tag(pre+pf(sp/sc),px+18,py-sp-14,GREEN,{al:'l',a:la});if(sn>0)tag(pre+MINUS+pf(sn/sc),px+18,py+sn+14,RED,{al:'l',a:la})}
  if(pv>0&&o.rateLabel)tag(o.rateLabel,px+w/2,py+(hasDown?-hmax-34:hmax+34),GOLD,{a:seg(pv,0,.2)*(1-seg(pv,.9,1))});
  x.restore();return {x:xt,scale:sc,pvSum:pvAll,pvAt:i=>cur[i]}};

// ============ K.tacct：T 字の貸借対照表 ============
K.tacct=function(px,py,w,h,cfg,o){o=o||{};cfg=cfg||{};const k=clamp(o.k??1),a=o.a??1,unit=cfg.unit||'',L=cfg.left||[],R=cfg.right||[];
  const tot=(arr,to)=>arr.reduce((s,b)=>s+(to?(b.to==null?b.v:b.to):b.v),0),mx=Math.max(tot(L),tot(R),tot(L,1),tot(R,1))||1;
  const titleH=cfg.title?34:4,headH=30,footH=36,avail=h-titleH-headH-footH-14,scale=o.scale??avail/mx;
  const Ttop=py+titleH+headH,stackTop=Ttop+8,cx=px+w/2,cw=(w-16)/2,fmtV=v=>(Math.abs(v-Math.round(v))<1e-6?String(Math.round(v)):v.toFixed(1))+unit;
  x.save();x.globalAlpha*=a;
  if(cfg.title)K.fit(cfg.title,cx,py+16,w-20,20,INK,{w:800});
  const lt=cfg.lt??'資産',rt=cfg.rt??'負債・純資産';
  txt(lt,px+cw/2,Ttop-16,16,lightDim(),{w:700});txt(rt,cx+8+cw/2,Ttop-16,16,lightDim(),{w:700});
  line(px,Ttop,px+w,Ttop,'rgba(245,241,227,.6)',2);
  const sides=[[L,px,0],[R,cx+8,1]],sums=[],ghosts=[];
  sides.forEach(([arr,bx,sd],si)=>{let y=stackTop,sum=0;
    arr.forEach((b,i)=>{const to=b.to==null?b.v:b.to,cur=b.v+(to-b.v)*k,hh=cur*scale,col=b.col||[TEAL,GOLD,BLUE,GREEN,RED][i%5];sum+=cur;
      if(hh>.5){rr(bx,y,cw,hh,4,{fill:PANEL});rr(bx,y,cw,hh,4,{fill:rgba(col,.2),stroke:col,lw:1.8});
        if(to>b.v&&cur>b.v){const ah=(cur-b.v)*scale;rr(bx,y+hh-ah,cw,ah,4,{fill:rgba(col,.3),stroke:mix(col,'#ffffff',.55),lw:2.4,glow:col,blur:10})}
        if(hh>=24){K.fit(String(b.name),bx+10,y+hh/2,cw-90,16,INK,{al:'left',w:700,min:14});K.mtxt(fmtV(cur),bx+cw-10,y+hh/2,16,mix(col,INK,.35),{al:'right',w:700})}}
      if(to<b.v){const gh=(b.v-cur)*scale;if(gh>1)ghosts.push([sd,y+hh,gh,col,bx])}
      y+=hh});
    sums.push([sum,y,bx])});
  const bal=Math.abs(sums[0][0]-sums[1][0])<1e-6*mx;
  line(cx,Ttop,cx,Math.max(sums[0][1],sums[1][1])+4,'rgba(245,241,227,.6)',2);
  // 減った分の跡：外側の点線のかっこ
  for(const [sd,y,gh,col,bx] of ghosts){const gx=sd===0?bx-7:bx+cw+7,d=sd===0?5:-5;x.save();x.globalAlpha*=.8;x.setLineDash([4,4]);x.strokeStyle=col;x.lineWidth=1.8;x.beginPath();
    x.moveTo(gx+d,y);x.lineTo(gx,y);x.lineTo(gx,y+gh);x.lineTo(gx+d,y+gh);x.stroke();x.restore()}
  if(bal)line(px,sums[0][1],px+w,sums[0][1],'rgba(245,241,227,.35)',1.2,{dash:[3,5]});
  sums.forEach(([s,yb,bx],i)=>{const col=bal?INK:RED;if(!bal)line(bx,yb,bx+cw,yb,RED,1.5,{dash:[3,5]});K.mtxt('合計 '+fmtV(s),bx+cw/2,yb+20,16,col,{w:700})});
  x.restore();return {scale,totals:[sums[0][0],sums[1][0]],bottom:Math.max(sums[0][1],sums[1][1])}};

// ============ K.book：板（気配） ============
K.book=function(px,py,w,h,cfg,o){o=o||{};cfg=cfg||{};const a=o.a??1,asks=cfg.asks||[],bids=cfg.bids||[],fmt=cfg.fmt||(v=>v.toFixed(2)),nA=asks.length,nB=bids.length;
  const eat=o.eat,qu=o.queue,hl=o.hl||[];
  const headH=28,spreadH=34,footH=eat?32:0,extra=qu?16:0,avail=h-headH-spreadH-footH-8-extra,rowH=Math.min(36,avail/Math.max(1,nA+nB));
  const cwid=Math.min(130,w*.22),cx=px+w/2,barMax=(w-cwid)/2-62;
  // 食われた分を計算（最良から外へ）
  const remA=asks.map(q=>q[1]),remB=bids.map(q=>q[1]);let eatArr=null,eatSide=null,done=0,vw=0,active=-1,eaten=[];
  if(eat){eatSide=eat.side;eatArr=eatSide==='ask'?remA:remB;const src=eatSide==='ask'?asks:bids;let left=eat.qty*clamp(eat.k??1);
    eaten=src.map(()=>0);for(let i=0;i<src.length&&left>1e-9;i++){const t=Math.min(left,src[i][1]);eaten[i]=t;left-=t;done+=t;vw+=t*src[i][0];active=i;eatArr[i]=src[i][1]-t}}
  const qmax=o.qmax||Math.max(1,...asks.map(q=>q[1]),...bids.map(q=>q[1]),qu?qu.orders.reduce((s,v)=>s+v,0):0),ppq=barMax/qmax;
  const bestA=remA.findIndex(v=>v>1e-9),bestB=remB.findIndex(v=>v>1e-9);
  x.save();x.globalAlpha*=a;
  rr(px,py,w,h,14,{fill:PANEL,stroke:'rgba(147,160,181,.28)',lw:1.5});
  txt('買い（数量）',px+w/2-cwid/2-barMax/2-10,py+15,15,TEAL,{w:700});txt('値段',cx,py+15,15,DIM,{w:700});txt('売り（数量）',px+w/2+cwid/2+barMax/2+10,py+15,15,RED,{w:700});
  line(px+10,py+headH,px+w-10,py+headH,'rgba(147,160,181,.3)',1);
  let y=py+headH+4;const rowY={},rowDefs=[];
  for(let i=nA-1;i>=0;i--)rowDefs.push(['a',i]);rowDefs.push(['s',0]);for(let i=0;i<nB;i++)rowDefs.push(['b',i]);
  const boxes=[];
  for(const [kind,i] of rowDefs){
    if(kind==='s'){const sy=y,ba=bestA>=0?asks[bestA][0]:null,bb=bestB>=0?bids[bestB][0]:null;
      rr(px+8,sy+2,w-16,spreadH-4,6,{fill:rgba(GOLD,.09)});line(cx-cwid/2,sy+2,cx+cwid/2,sy+2,rgba(GOLD,.6),1.2);line(cx-cwid/2,sy+spreadH-2,cx+cwid/2,sy+spreadH-2,rgba(GOLD,.6),1.2);
      const sp=(ba!=null&&bb!=null)?(cfg.sfmt||fmt)(ba-bb):'—';K.fit('スプレッド '+sp,cx,sy+spreadH/2+1,w-40,17,GOLD,{w:700,min:14});rowY.spread=sy+spreadH/2;y+=spreadH;continue}
    const isA=kind==='a',lv=(isA?asks:bids)[i],price=lv[0],q0=lv[1],isQ=qu&&Math.abs(qu.price-price)<1e-9,rh=rowH+(isQ?extra:0),cy=y+rh/2;
    const best=isA?i===bestA:i===bestB,col=isA?RED:TEAL,isHl=hl.some(v=>Math.abs(v-price)<1e-9);rowY[price]=cy;
    if(best)rr(px+8,y+1,w-16,rh-2,6,{fill:rgba(col,.1),stroke:rgba(col,.55),lw:1.4});
    if(isHl)rr(px+6,y,w-12,rh,7,{stroke:GOLD,lw:2.2,glow:GOLD,blur:8});
    K.mtxt(fmt(price),cx,cy+1,17,best?INK:mix(col,INK,.45),{w:700});
    const eatenHere=eatSide===(isA?'ask':'bid')?eaten[i]:0,rem=q0-eatenHere,bh=rh-10,dirv=isA?1:-1,x0b=cx+dirv*cwid/2;
    const ba=best?1:.62;
    if(isQ){const ords=qu.orders,tot=ords.reduce((s,v)=>s+v,0),E=tot*clamp(qu.k??0);let cum=0;
      ords.forEach((q,j)=>{const bw=Math.max(2,q*ppq-3),bx=isA?x0b+cum*ppq:x0b-cum*ppq-bw,c0=cum,c1=cum+q,eatQ=clamp((E-c0)/q),remW=bw*(1-eatQ);cum=c1;
        const bxx=bx,by=y+5;
        if(eatQ>=1){rr(bxx,by,bw,bh,4,{stroke:rgba(col,.3),lw:1.2,dash:[3,3]});return}
        // 残り（先頭から約定していくので、中心側から減る）
        const rx=isA?bxx+(bw-remW):bxx;rr(rx,by,remW,bh,4,{fill:rgba(col,.55+.2*(j===0?1:0)),stroke:col,lw:1.6});
        if(eatQ>0){const ex=isA?bxx:bxx+remW;rr(ex,by,bw-remW,bh,4,{fill:rgba(GOLD2,.85),glow:GOLD2,blur:12})}
        if(remW>=30)K.mtxt(String(Math.round(q*(1-eatQ))),rx+remW/2,by+bh/2+1,14,INK,{w:700});
        boxes.push({x:bxx,y:by,w:bw,h:bh})});
      const edge=(isA?x0b+tot*ppq:x0b-tot*ppq);K.mtxt(String(Math.round(tot-E)),edge+(isA?8:-8),cy+1,15,mix(col,INK,.55),{w:600,al:isA?'left':'right'})}
    else{const len=Math.max(0,rem*ppq),full=q0*ppq,bx=isA?x0b:x0b-len;
      if(len>.5){const g=x.createLinearGradient(isA?x0b:x0b-len,0,isA?x0b+len:x0b,0);
        x.save();x.beginPath();x.roundRect(bx,y+5,len,rh-10,4);x.fillStyle=rgba(col,.78*ba);x.shadowColor=best?col:'transparent';x.shadowBlur=best?10:0;x.fill();x.shadowBlur=0;x.strokeStyle=rgba(col,.95*ba);x.lineWidth=1.4;x.stroke();x.restore()}
      if(eatenHere>0){const el=eatenHere*ppq,ex=isA?x0b+len:x0b-len-el,act=i===active;
        if(act||rem>1e-9){rr(ex,y+5,el,rh-10,4,{fill:rgba(GOLD2,.9),glow:GOLD2,blur:14})}
        else{rr(ex,y+5,el,rh-10,4,{fill:rgba(GOLD2,i===active?.9:.22),stroke:rgba(GOLD2,.5),lw:1.2,dash:[3,3]})}}
      const xe=isA?x0b+full+8:x0b-full-8;K.mtxt(fmtq(rem),xe,cy+1,15,rem>1e-9?mix(col,INK,.55):rgba(DIM,.6),{w:600,al:isA?'left':'right'})}
    y+=rh}
  if(eat){const side=eatSide==='ask'?'買い':'売り',vwap=done>0?fmt(vw/done):'—';
    K.fit('成行 '+side+' '+fmtq(eat.qty),px+16,py+h-20,w/2-24,16,GOLD,{al:'left',w:700,min:14});
    K.fit('約定 '+fmtq(done)+'  平均 '+vwap,px+w-16,py+h-20,w/2-24,16,INK,{al:'right',w:700,min:14})}
  x.restore();return {rowY:p=>rowY[p],spreadY:rowY.spread,rowH,boxes}};
function fmtq(v){return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,',')}

// ============ K.tape：約定の帯 ============
K.tape=function(px,py,w,items,k,o){o=o||{};const a=o.a??1,step=o.step||172,cw=step-12,ch=o.h||40,fmt=o.fmt||(v=>v.toFixed(2));
  x.save();x.globalAlpha*=a;rr(px,py,w,ch+14,10,{fill:PANEL,stroke:'rgba(147,160,181,.28)',lw:1.5});
  x.beginPath();x.rect(px+2,py,w-4,ch+14);x.clip();
  items.forEach((it,i)=>{if(k<i)return;const L=px+w-(k-i)*step,up=it[2]==='up',col=up?GREEN:RED;if(L+cw<px||L>px+w)return;
    const fa=clamp((px+w-L)/40)*clamp((L+cw-px)/50),newest=i===Math.floor(k)||(k-i)<1.15;
    x.save();x.globalAlpha*=fa;rr(L,py+7,cw,ch,8,{fill:rgba(col,newest?.2:.1),stroke:rgba(col,newest?1:.6),lw:newest?2:1.4,glow:newest?col:null,blur:12});
    x.fillStyle=col;x.beginPath();if(up){x.moveTo(L+12,py+7+ch/2+6);x.lineTo(L+24,py+7+ch/2+6);x.lineTo(L+18,py+7+ch/2-7)}else{x.moveTo(L+12,py+7+ch/2-6);x.lineTo(L+24,py+7+ch/2-6);x.lineTo(L+18,py+7+ch/2+7)}x.fill();
    K.mtxt(fmt(it[0]),L+32,py+7+ch/2+1,17,INK,{w:700,al:'left'});K.mtxt('×'+fmtq(it[1]),L+cw-10,py+7+ch/2+1,15,mix(col,INK,.5),{w:600,al:'right'});x.restore()});
  x.restore()};

// ============ K.fall：損失の滝 ============
K.fall=function(px,py,w,h,layers,k,o){o=o||{};const a=o.a??1,fmt=o.fmt||fmtAuto,V=layers.reduce((s,l)=>s+l.v,0),tot=o.total||V,Lc=Math.min(V,clamp(k)*tot);
  const top=py+30,H=h-34,colX=px+36,colW=Math.max(120,w*.56),lossX=colX+colW+34,lossW=px+w-lossX-2,sc=H/V;
  x.save();x.globalAlpha*=a;
  let y=top,cum=0,idx=-1,fy=top+Lc*sc;
  layers.forEach((l,i)=>{const hh=l.v*sc,lost=clamp(Lc-cum,0,l.v),lh=lost*sc,col=l.col||[TEAL,GOLD,BLUE,GREEN,RED][i%5];
    rr(colX,y,colW,hh,5,{fill:PANEL});
    if(hh-lh>.5)rr(colX,y+lh,colW,hh-lh,5,{fill:rgba(col,.24)});
    if(lh>.5){x.save();x.beginPath();x.roundRect(colX,y,colW,hh,5);x.clip();x.fillStyle=rgba(RED,.5);x.fillRect(colX,y,colW,lh);
      x.strokeStyle=rgba(RED,.42);x.lineWidth=1.3;for(let d=-lh;d<colW+lh;d+=11){x.beginPath();x.moveTo(colX+d,y+lh);x.lineTo(colX+d+lh,y);x.stroke()}
      line(colX,y+lh,colX+colW,y+lh,RED,2.2,{glow:RED,blur:8});x.restore()}
    rr(colX,y,colW,hh,5,{stroke:lost>=l.v-1e-9?rgba(RED,.8):col,lw:2,dash:lost>=l.v-1e-9?[5,4]:null});
    if(lost>0&&lost<l.v-1e-9)idx=i;else if(lost>=l.v-1e-9&&lost>0&&idx<i&&(i===layers.length-1||Lc-cum-l.v<1e-9))idx=i;
    if(hh>=24){K.fit(String(l.name),colX+12,y+hh/2,colW-96,17,INK,{al:'left',w:700,min:14,glow:'rgba(8,16,30,.9)',blur:5});
      K.mtxt(fmt(l.v-lost)+' / '+fmt(l.v),colX+colW-10,y+hh/2,15,lost>0?mix(RED,INK,.6):mix(col,INK,.4),{w:700,al:'right',glow:'rgba(8,16,30,.9)',blur:5})}
    y+=hh;cum+=l.v});
  // 損失の柱（上から伸びる）
  rr(lossX,top,lossW,H,5,{stroke:'rgba(147,160,181,.3)',lw:1.2,dash:[3,4]});
  if(Lc>0){rr(lossX,top,lossW,Lc*sc,5,{fill:rgba(RED,.5),stroke:RED,lw:2,glow:RED,blur:10});line(colX+colW,fy,lossX,fy,RED,1.5,{dash:[4,4],a:.8})}
  K.fit('損失 '+fmt(Lc),lossX+lossW/2,py+13,lossW+40,18,RED,{w:800,min:14});
  if(Lc>0){let ci=0,c=0;for(let i=0;i<layers.length;i++){if(Lc>c+1e-9&&Lc<=c+layers[i].v+1e-9){ci=i;break}c+=layers[i].v;ci=i}
    let yy=top;for(let i=0;i<ci;i++)yy+=layers[i].v*sc;const my=yy+layers[ci].v*sc/2;arrow(px+2,my,colX-5,my,RED,{lw:3,h:10,glow:1});idx=ci}
  x.restore();return {idx,loss:Lc,y:fy}};

// ============ K.heat：色のます目 ============
const heatCol=v=>{v=clamp(v);return v<.3?mix(BLUE,TEAL,v/.3):v<.62?mix(TEAL,GOLD,(v-.3)/.32):mix(GOLD,RED,(v-.62)/.38)};
K.heat=function(px,py,w,h,vals,o){o=o||{};const a=o.a??1,k=clamp(o.k??1),Rn=vals.length,Cn=vals[0].length,rows=o.rows,cols=o.cols;
  const lw=rows?Math.max(...rows.map(s=>tw(String(s),15,600)))+16:0,th=cols?30:0,bar=o.bar?36:0;
  const gx=px+lw,gy=py+th,gw=w-lw,gh=h-th-bar,cw=gw/Cn,ch=gh/Rn,gap=2;
  x.save();x.globalAlpha*=a;
  if(cols)cols.forEach((c,j)=>K.fit(String(c),gx+cw*(j+.5),py+th/2,cw-6,15,lightDim(),{w:700,min:14}));
  if(rows)rows.forEach((r,i)=>K.fit(String(r),gx-8,gy+ch*(i+.5),lw-12,15,lightDim(),{w:700,al:'right',min:14}));
  const span=Rn+Cn+2;
  for(let i=0;i<Rn;i++)for(let j=0;j<Cn;j++){const p=ease(clamp(k*span-(i+j)));if(p<=0)continue;const v=vals[i][j],cx=gx+cw*(j+.5),cy=gy+ch*(i+.5),ww=(cw-gap)*(.7+.3*p),hh=(ch-gap)*(.7+.3*p);
    x.save();x.globalAlpha*=p;rr(cx-ww/2,cy-hh/2,ww,hh,4,{fill:heatCol(v)});
    if(o.fmt&&cw>=44&&ch>=22)K.mtxt(o.fmt(v,i,j),cx,cy+1,Math.min(16,Math.max(14,ch*.45)),'#0A1220',{w:700});x.restore()}
  for(const hc of (o.hl||[]))rr(gx+cw*hc[1]+1,gy+ch*hc[0]+1,cw-gap-0,ch-gap-0,4,{stroke:INK,lw:2.6,glow:INK,blur:8});
  if(o.bar){const bw=Math.min(gw*.6,320),bx=gx+(gw-bw)/2,by=gy+gh+10,g=x.createLinearGradient(bx,0,bx+bw,0);g.addColorStop(0,heatCol(0));g.addColorStop(.5,heatCol(.5));g.addColorStop(1,heatCol(1));
    x.fillStyle=g;x.beginPath();x.roundRect(bx,by,bw,9,4);x.fill();txt(o.lo||'小',bx-8,by+5,15,DIM,{al:'right',w:600});txt(o.hi||'大',bx+bw+8,by+5,15,DIM,{al:'left',w:600})}
  x.restore();return {cellX:j=>gx+cw*(j+.5),cellY:i=>gy+ch*(i+.5),cw,ch}};

// ============ K.curveShift：イールドカーブの動き ============
K.curveShift=function(P,base,o){o=o||{};const k=clamp(o.k??1),to=o.to||base,a=AP(P,o),cur=K.morph(base,to,k);
  K.pts(P,base,{col:o.baseCol||BLUE,lw:2,smooth:true,a:.45,dots:true,glow:false,dash:o.dash});
  const S0=base.map(p=>[P.X(p[0]),P.Y(p[1])]),S1=cur.map(p=>[P.X(p[0]),P.Y(p[1])]);
  x.save();x.globalAlpha*=a;
  S0.forEach((p,i)=>{const d=S1[i][1]-p[1];if(Math.abs(d)>12)arrow(p[0],p[1],p[0],S1[i][1]-(d>0?1:-1)*7,GOLD2,{lw:2,h:8,a:.9})});x.restore();
  const labs=o.bp?cur.map((p,i)=>{const d=Math.round((p[1]-base[i][1])*100);return d===0?'':(d>0?'+':MINUS)+Math.abs(d)+'bp'}):null;
  K.pts(P,cur,{col:o.col||GOLD,lw:3,smooth:true,dots:true,labels:labs,thin:true,a:1});
  return cur};
})();
