const TAGV=['REACTIVE POWER',TEAL];
// ---------- 台本内の小さな部品（rv 接頭辞）----------
const RV_W=2.4,RV_K=130;
const rvL=(a,b,k)=>a+(b-a)*k;
function rvKey(u,K){if(u<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++){if(u<K[i+1][0])return K[i][1]+(K[i+1][1]-K[i][1])*ease(seg(u,K[i][0],K[i+1][0]))}return K[K.length-1][1]}
function rvNote(a=1){txt('図は説明用のイメージ',1244,700,14,DIM,{al:'right',w:700,a})}
// 電圧 sinθ ・ 電流 sinθ − r cosθ（仕事の電流＋遅れた電流）。電力 p＝電圧×電流 を積み上げた位置 S
function rvSw(th){return .5*(th-Math.sin(2*th)/2)}
function rvSr(th,r){return r*.4*(Math.cos(2*th)-1)}
function rvSpin(u,a,b,R){return R*(u<a?0:u<b?(u-a)*(u-a)/(2*(b-a)):(b-a)/2+(u-b))}
function rvBead(px,py,col,a=1,s=1){circ(px,py,8*s,col,{a,glow:col,blur:12});circ(px,py,3*s,'#fff',{a:a*.8})}
function rvTube(x1,x2,y,h,col,a=1,o={}){rr(x1,y-h/2,x2-x1,h,h/2,{fill:col,a:a*.12});rr(x1,y-h/2,x2-x1,h,h/2,{stroke:col,lw:o.lw||2.5,a,dash:o.dash})}
function rvRotor(px,py,r,ang,a=1,col=BLUE){circ(px,py,r,'rgba(8,16,30,.95)',{a});circ(px,py,r,col,{stroke:1,lw:4,a,glow:col,blur:10});x.save();x.globalAlpha*=a;x.translate(px,py);x.rotate(ang);for(let i=0;i<3;i++){x.rotate(2.094);line(0,0,r*.62,0,INK,5)}x.restore();circ(px,py,7,INK,{a})}
function rvWash(px,py,ang,a=1){rr(px-82,py-112,164,224,16,{fill:'rgba(13,28,51,.95)',stroke:'#4d6a99',lw:3,a});line(px-82,py-72,px+82,py-72,'#4d6a99',2,{a});circ(px-52,py-92,6,GOLD,{a});circ(px-30,py-92,6,TEAL,{a});
  circ(px,py+16,56,'rgba(8,16,30,.95)',{a});circ(px,py+16,56,BLUE,{stroke:1,lw:4,a});x.save();x.globalAlpha*=a;x.translate(px,py+16);x.rotate(ang);for(let i=0;i<3;i++){x.rotate(2.094);line(0,0,40,0,TEAL,6)}x.restore()}
function rvGauge(px,py,r,v,a=1,label,ls=22){x.save();x.globalAlpha*=a;circ(px,py,r,'rgba(8,16,30,.95)');const A0=Math.PI*.8,A1=Math.PI*2.2;x.lineWidth=11;x.lineCap='butt';[[0,.4,RED],[.4,.6,GREEN],[.6,1,GOLD]].forEach(z=>{x.strokeStyle=z[2];x.globalAlpha=a*.6;x.beginPath();x.arc(px,py,r-13,A0+(A1-A0)*z[0],A0+(A1-A0)*z[1]);x.stroke()});x.globalAlpha=a;const ok=v>=.4&&v<=.6,col=ok?GREEN:(v<.4?RED:GOLD);circ(px,py,r,col,{stroke:1,lw:3,glow:col,blur:12});const an=A0+(A1-A0)*clamp(v);line(px,py,px+Math.cos(an)*(r-20),py+Math.sin(an)*(r-20),INK,5);circ(px,py,7,INK);x.restore();if(label)txt(label,px,py+r+26,ls,INK,{w:900,a})}
function rvHouse(px,py,lit,a=1,s=1){x.save();x.globalAlpha*=a;x.translate(px,py);x.scale(s,s);x.beginPath();x.moveTo(-34,0);x.lineTo(-34,-34);x.lineTo(0,-62);x.lineTo(34,-34);x.lineTo(34,0);x.closePath();x.fillStyle='rgba(13,28,51,.95)';x.fill();x.strokeStyle='#4d6a99';x.lineWidth=2.5;x.stroke();if(lit>0){x.shadowColor='#FFD77A';x.shadowBlur=22*lit}x.fillStyle=mix('#2a3447','#FFE9B0',lit);x.fillRect(-12,-28,24,20);x.restore()}
function rvCap(px,py,col,a=1){line(px,py-40,px,py-8,col,4,{a});line(px-30,py-8,px+30,py-8,col,5,{a});line(px-30,py+8,px+30,py+8,col,5,{a});line(px,py+8,px,py+36,col,4,{a});line(px-18,py+36,px+18,py+36,col,3,{a});line(px-10,py+44,px+10,py+44,col,3,{a})}
function rvCoil(px,py,col,a=1,n=5){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=4;x.shadowColor=col;x.shadowBlur=8;x.beginPath();x.moveTo(px,py-46);x.lineTo(px,py-32);for(let i=0;i<n;i++){const cy=py-32+i*14;x.bezierCurveTo(px+26,cy+2,px+26,cy+12,px,cy+14)}x.lineTo(px,py+44);x.stroke();x.restore()}
// 低い順に並べた位相の粒が、線を流れる（n は粒の数。小数は端の粒が薄い）
function rvFlow(x1,x2,y,t,n,sp,col,a=1,s=1.25){for(let i=0;i<16;i++){const vis=clamp(n-i);if(vis<=.02)continue;const p=(t*sp+((i*.618034)%1))%1,e=Math.min(1,p*8,(1-p)*8);rvBead(x1+(x2-x1)*p,y,col,a*vis*e,s)}}
function rvWaves(cy,A,ph,phi,a,x0=100,x1=1180){line(x0,cy,x1,cy,DIM,1.5,{a:a*.5,dash:[4,8]});curve(px=>cy-A*Math.sin((px-640)/90+ph),x0,x1,GOLD,a*.6,10,120);curve(px=>cy-A*Math.sin((px-640)/90+ph-phi),x0,x1,TEAL,a,4,120)}

// ---- 波と粒の帯（3・4 の中心の絵）----
// 上：電圧の波（金）と電流の波（青緑）。電流＝仕事の電流＋遅れた電流。下：電圧×電流の向きに、粒が進む／戻る
function rvBX(i,th,r,pk,lane,P,L){const sw=rvSw(th),sr=rvSr(th,r),tot=sw+sr,mine=lane===0?sw:sr+r*.4,s=(1-pk)*tot+pk*mine;return((i*P+RV_K*s)%L+L)%L}
function rvCore(u,t,r,o={}){
  const a=o.a??1,th=t*RV_W,cx=600,cy=250,sc=70,Av=44,phi=Math.atan(r),pk=o.peel||0,xa=210,xb=1050,N=9,L=xb-xa,P=L/N,yb=510,yT=yb-45*pk,yB=yb+45*pk;
  // 波
  txt('電圧',150,cy-22,26,GOLD,{w:900,a});txt('電流',150,cy+22,26,TEAL,{w:900,a});
  line(xa,cy,xb,cy,DIM,1.5,{a:a*.5,dash:[4,8]});
  const vy=px=>cy-Av*Math.sin(th+(px-cx)/sc),iy=px=>cy-Av*(Math.sin(th+(px-cx)/sc)-r*Math.cos(th+(px-cx)/sc));
  curve(vy,xa,xb,GOLD,a*.6,9,120);curve(iy,xa,xb,TEAL,a,4,120);
  line(cx,196,cx,382,INK,1.5,{a:a*.3,dash:[3,6]});circ(cx,vy(cx),7,GOLD,{a});circ(cx,iy(cx),6,TEAL,{a});
  // 遅れの矢印
  if(phi>.08){const m0=((Math.PI/2-th)%(2*Math.PI)+2*Math.PI)%(2*Math.PI);let pv=cx+m0*sc;if(pv+phi*sc>xb-14)pv-=2*Math.PI*sc;const pi=pv+phi*sc,ay=338,k=seg(phi,.08,.3)*a*(1-pk*.7);
    if(pv>xa+10){line(pv,vy(pv)+8,pv,ay,GOLD,1.5,{a:k*.6,dash:[3,5]});line(pi,iy(pi)+8,pi,ay,TEAL,1.5,{a:k*.6,dash:[3,5]});arrow(pv,ay,pi,ay,RED,{lw:4,glow:1,a:k});txt('遅れ',pi+14,ay,26,RED,{al:'left',w:900,a:k})}}
  // いまの向き
  const p=Math.sin(th)*(Math.sin(th)-r*Math.cos(th)),ka=a*(1-pk);
  if(ka>.02){const len=14+Math.abs(p)*90,dir=p>=0?1:-1,col=p>=0?GREEN:RED;arrow(cx-dir*len,405,cx+dir*len,405,col,{lw:7,h:18,glow:1,a:ka});txt('いまの向き',cx-120,405,22,DIM,{al:'right',w:700,a:ka})}
  // 帯
  const ba=a*seg(u,o.b0??1.2,(o.b0??1.2)+.8);
  rr(58,yb-34,108,68,12,{fill:'rgba(8,16,30,.9)',stroke:BLUE,lw:2.5,a:ba});txt('発電所',112,yb,22,INK,{w:900,a:ba});
  if(pk<.98)rvTube(xa,xb,yb,46,mix('#EFDD9A',p>=0?'#8FD3A6':'#F0756A',Math.min(1,Math.abs(p)*1.6)*.9),ba*(1-pk));
  if(pk>0.02){rvTube(xa,xb,yT,46,GREEN,ba*pk);rvTube(xa,xb,yB,46,RED,ba*pk)}
  const col0='#EFDD9A',colW=mix(col0,GREEN,pk),colR=mix(col0,RED,pk);
  const bead=(lane,y,col,mk)=>{for(let i=0;i<N;i++){const d=rvBX(i,th,r,pk,lane,P,L),al=Math.min(1,d/36,(L-d)/36);rvBead(xa+d,y,col,ba*al,i===mk?1.6:1.25)}
    for(let k=1;k<=10;k++){const d0=rvBX(mk,th-k*.06*RV_W,r,pk,lane,P,L),d1=rvBX(mk,th,r,pk,lane,P,L);if(Math.abs(d0-d1)<260)circ(xa+d0,y,5,'#fff',{a:ba*(1-k/11)*.5})}
    const dm=rvBX(mk,th,r,pk,lane,P,L);circ(xa+dm,y,16,'#fff',{stroke:1,lw:2,a:ba*.8})};
  if(pk<=.02)bead(0,yb,colW,4);else{bead(0,yT,colW,4);bead(1,yB,colR,4)}
  // 負荷（モーター）とコイル
  const ca=a*seg(u,o.c0??99,(o.c0??99)+.8);
  if(ca>0){rvCoil(1150,262,GOLD,ca);txt('コイル',1150,334,24,GOLD,{w:900,a:ca})}
  rvRotor(1150,yT,48,rvSw(th)*2.2,ba,BLUE);txt('モーター',1150,yT+76,22,INK,{w:900,a:ba});
  // 剥がれた帯の名前
  const la=a*seg(pk,.7,1);if(la>0){txt('仕事になる分（有効電力）',xa+10,yT-40,26,GREEN,{al:'left',w:900,a:la});txt('行って戻る分（無効電力）',xa+10,yB+42,26,RED,{al:'left',w:900,a:la})}
}

// ---- 1 title ----
scene(6,'',TAGV,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5),phi=.9*ease(seg(u,1,4));rvWaves(480,70,t*1.4,phi,a);
  title('電圧と無効電力','仕事をしないのに、欠かせない電力',a,{y:200,size:80,k:'VOLTAGE AND REACTIVE POWER'})},'cool');
cap(.8,5.8,'電気には、仕事をする電力と、仕事をしないのに欠かせない電力がある。');ev(.6,'ding');ev(3,'tick');

// ---- 2 入口：洗濯機のモーターに、電気が 2 通りに入る ----
const RV2=[[170,615],[1030,615],[1030,566]];
scene(12,'洗濯機のモーターには、電気が 2 通りに入る',TAGV,(u,d,t)=>{bgPlant(t);
  const ha=seg(u,.2,1),th=t*RV_W;
  // 家
  x.save();x.globalAlpha*=ha;x.beginPath();x.moveTo(540,650);x.lineTo(540,340);x.lineTo(885,210);x.lineTo(1230,340);x.lineTo(1230,650);x.closePath();x.fillStyle='rgba(13,28,51,.55)';x.fill();x.strokeStyle='#4d6a99';x.lineWidth=3;x.stroke();x.restore();
  const ws=rvSpin(u,2.2,4,4.5);rvWash(710,455,ws,ha);txt('洗濯機',710,318,24,INK,{w:900,a:ha});
  // 中のモーターの拡大
  const za=seg(u,.8,1.6);line(792,520,962,498,DIM,2,{a:za*.8,dash:[4,6]});rvRotor(1030,498,66,ws*1.2,za,BLUE);txt('中のモーター',1030,352,24,INK,{w:900,a:za});
  // 磁気の輪（赤い粒が入っているあいだ）
  const ra=seg(u,4.6,5.6),pul=.5+.5*Math.sin(t*2.8);
  for(let i=0;i<3;i++){x.save();x.globalAlpha*=ra*(.25+.55*pul)*(1-i*.25);x.strokeStyle=TEAL;x.lineWidth=3.5;x.shadowColor=TEAL;x.shadowBlur=10;x.beginPath();x.ellipse(1030,498,80+i*15,78+i*15,0,0,7);x.stroke();x.restore()}
  if(ra>0)txt('磁気の輪',1030,384,22,TEAL,{w:900,a:ra*(.5+.5*pul)});
  // 発電所と線
  rr(50,570,110,90,12,{fill:'rgba(8,16,30,.9)',stroke:BLUE,lw:2.5,a:ha});txt('発電所',105,615,22,INK,{w:900,a:ha});
  path(RV2,ha,'#566177',5);
  // 緑の粒：入って、回して、消える
  const ga=seg(u,1.4,2.2);for(let i=0;i<7;i++){const p=((t*.14)+i/7)%1,q=along(RV2,p);rvBead(q[0],q[1],GREEN,ga*Math.min(1,p*8,(1-p)*8),1.3)}
  // 赤い粒：入って、行って戻る
  for(let i=0;i<5;i++){const q=along(RV2,.62+.2*Math.sin(t*2.8+i*.9)+.1*(i/5)),da=ra*(.7+.3*Math.sin(t*2.8+i));rvBead(q[0],q[1],RED,da,1.3)}
  // 名前
  const g1=seg(u,3.6,4.3),r1=seg(u,7.4,8.1);
  pill('仕事になる分（有効電力）',295,330,GREEN,{a:g1,size:24});pill('行って戻る分（無効電力）',295,410,RED,{a:r1,size:24});
},'warm');
cap(.4,3.6,'洗濯機のモーターへ、電気が入っていく。まず、回す分。');cap(3.8,7.4,'次は、磁気をつくる分。入っては出ていく、行って戻る電気。');cap(7.6,11.6,'仕事をする分を有効電力、行って戻る分を無効電力と呼ぶ。');ev(1.4,'whoosh');ev(2.4,'tick');ev(4.8,'tick');ev(8.6,'ding');

// ---- 3 波がそろう ----
scene(9,'電圧と電流の波が重なると、電気は進む一方',TAGV,(u,d,t)=>{bgPlant(t);const a=seg(u,.3,1);rvCore(u,t,0,{a});
  pill('向きがそろっている間は、いつも負荷へ',640,640,GREEN,{a:seg(u,5.4,6.1),size:24});rvNote(seg(u,1,1.6))},'cool');
cap(.4,3.8,'電圧の波と電流の波が、ぴったり重なっている。');cap(4.1,8.6,'向きがそろっている間、電力は負荷へ向かって流れる。');ev(1.4,'tick');ev(2.4,'whoosh');ev(5.6,'ok');

// ---- 4 遅れる：帯が 2 本に剥がれる（見せ場）----
scene(15,'電流が遅れると、電気が行って戻る',TAGV,(u,d,t)=>{bgPlant(t);const a=seg(u,.2,.6),r=1.2*ease(seg(u,2,7)),pk=ease(seg(u,9,11.4));rvCore(u,t,r,{a,b0:0,peel:pk,c0:.4});
  pill('ずれが大きいほど、行って戻る分がふえる',640,650,GOLD,{a:seg(u,12.4,13.1),size:24});rvNote(seg(u,1,1.6))},'tense');
cap(.4,4.8,'コイルのある機器では、電流の波が、電圧の波より遅れる。');cap(5.2,9,'ずれると、向きが逆になる間、電力が電源へ戻る。');cap(9.4,14.4,'仕事をする分と、行って戻る分。2 つが重なって流れていた。');ev(.6,'tick');ev(3,'dn');ev(5.6,'tick');ev(9.4,'whoosh');ev(12.6,'ding');

// ---- 5 行って戻る分も、線をふさぐ ----
scene(12,'行って戻る分も、線の容量を使う',TAGV,(u,d,t)=>{bgPlant(t);
  const ha=seg(u,.2,1),w=.72,r=.62*ease(seg(u,4.4,9)),I=Math.sqrt(w*w+r*r),lim=1,xa=200,xb=930,yc=400;
  rr(50,yc-45,110,90,12,{fill:'rgba(8,16,30,.9)',stroke:BLUE,lw:2.5,a:ha});txt('発電所',105,yc,22,INK,{w:900,a:ha});
  // 管とその縁（容量）
  const near=seg(I,.78,1),tc=mix(TEAL,'#F0756A',near);
  rr(xa-14,yc-62,xb-xa+28,124,62,{stroke:mix(DIM,RED,near),lw:3,dash:[10,8],a:ha});rvTube(xa,xb,yc,84,tc,ha,{lw:3});
  txt('線の容量',xb-20,yc-84,22,mix(DIM,RED,near),{al:'right',w:900,a:ha});
  // 緑の粒（仕事）
  for(let i=0;i<7;i++){const p=((t*.12)+i/7)%1;rvBead(xa+30+p*(xb-xa-60),yc-18,GREEN,ha*seg(u,1.4,2.2)*Math.min(1,p*8,(1-p)*8))}
  // 赤い粒（行って戻る）：ふえていく
  const nr=8*ease(seg(u,4.4,9));for(let i=0;i<8;i++){const vis=clamp(nr-i);if(vis<.02)continue;const bx=xa+60+i*((xb-xa-120)/7);rvBead(bx+34*Math.sin(t*2.8+i*.8),yc+18,RED,ha*vis)}
  // 凡例
  rvBead(220,305,GREEN,ha*seg(u,1.6,2.2),.8);txt('仕事になる分',246,305,22,GREEN,{al:'left',w:900,a:seg(u,1.6,2.2)});rvBead(470,305,RED,seg(u,4.2,4.8),.8);txt('行って戻る分',496,305,22,RED,{al:'left',w:900,a:seg(u,4.2,4.8)});
  // 棒
  const bx0=330,bw=590,ba=seg(u,2,2.8);
  txt('電流',bx0-16,540,24,INK,{al:'right',w:900,a:ba});rr(bx0,526,bw,28,6,{stroke:DIM,lw:2,a:ba});rr(bx0,526,bw*I/lim,28,6,{fill:mix(TEAL,RED,near),a:ba*.9});line(bx0+bw,516,bx0+bw,564,RED,3,{a:ba});
  const ta=seg(u,6,6.8);txt('熱になる損失',bx0-16,600,24,INK,{al:'right',w:900,a:ta});rr(bx0,586,bw,28,6,{stroke:DIM,lw:2,a:ta});rr(bx0,586,bw*I*I/lim,28,6,{fill:mix(GOLD,RED,near),a:ta*.9});if(ta>0)txt('電流の 2 乗でふえる',bx0+bw+14,600,20,GOLD,{al:'left',w:900,a:seg(u,8,8.8)});
  // 町と電圧
  for(let i=0;i<3;i++)rvHouse(1010+i*80,yc+66,.9,ha,1.05);line(930,yc,1230,yc,'#566177',4,{a:ha*.6});
  const v=.5-.3*(r/.62);rvGauge(1110,225,66,v,ha,'町の電圧');
  if(u>9.4)pill('仕事をしないのに、線の容量を使う',560,215,RED,{a:seg(u,9.4,10.1),size:24});if(u>10.4)pill('受け側の電圧が下がる',560,270,RED,{a:seg(u,10.4,11.1),size:24});rvNote(seg(u,1,1.6))},'tense');
cap(.4,5.6,'行って戻る電気も、電流として線を流れる。線の容量を使う。');cap(6,11.6,'電流がふえると、損失は 2 乗でふえ、受け側の電圧も下がる。');ev(1.4,'tick');ev(4.6,'dn');ev(6.2,'tick');ev(9.6,'down');

// ---- 共通の舞台：発電所から町までの「電圧の水面」（6・7・8）----
const RV={X0:180,X1:1000,LY:548,YN:318,BT:290,BB:346,WB:440,HX:[1065,1135,1205]};
const rvF=S=>px=>RV.YN+S*Math.pow(clamp((px-RV.X0)/(RV.X1-RV.X0)),1.25);
function rvStage(S,a,o={}){const f0=rvF(S),f=px=>f0(px)+2.5*Math.sin(px/38-(o.t||0)*3)*clamp((px-RV.X0)/80),ye=f(RV.X1),col=ye>RV.YN?mix(TEAL,RED,clamp((ye-RV.YN-18)/50)):mix(TEAL,GOLD,clamp((RV.YN-ye-18)/50));
  rr(RV.X0-12,RV.BT,RV.X1-RV.X0+24,RV.BB-RV.BT,12,{stroke:GREEN,lw:2,dash:[8,8],a:a*.8});txt('収めたい幅',RV.X0+66,RV.BT-18,22,GREEN,{w:700,a:a*.9});
  x.save();x.globalAlpha*=a;x.beginPath();x.moveTo(RV.X0,RV.WB);for(let px=RV.X0;px<=RV.X1;px+=10)x.lineTo(px,f(px));x.lineTo(RV.X1,f(RV.X1));x.lineTo(RV.X1,RV.WB);x.closePath();x.globalAlpha*=.24;x.fillStyle=col;x.fill();x.restore();
  curve(f,RV.X0,RV.X1,col,a,5,80);circ(RV.X1,ye,9,col,{a,glow:col});txt('町の電圧',RV.X1-16,ye+(S>=0?34:-26),24,col,{al:'right',w:900,a});
  rr(50,RV.LY-46,110,92,12,{fill:'rgba(8,16,30,.9)',stroke:BLUE,lw:2.5,a});txt('発電所',105,RV.LY,22,INK,{w:900,a});
  if(o.cable){line(170,RV.LY-5,1020,RV.LY-5,'#566177',3,{a});line(170,RV.LY+5,1020,RV.LY+5,'#566177',3,{a});line(170,RV.LY,1020,RV.LY,TEAL,2,{a:a*.5,dash:[3,9]})}else line(170,RV.LY,1020,RV.LY,'#566177',5,{a});
  const lit=o.lit??.8;RV.HX.forEach((hx,i)=>{rvHouse(hx,RV.LY,lit,a,1.15)});
  if(o.motors>0)RV.HX.forEach((hx,i)=>rvRotor(hx,430,22,o.t*3+i,a*o.motors,BLUE));return col}
function rvPile(n,t,x0,y,col,a=1){for(let i=0;i<14;i++){const vis=clamp(n-i);if(vis<.02)continue;rvBead(x0-(i%7)*26+Math.sin(t*5+i*2)*3,y-18-Math.floor(i/7)*24+Math.cos(t*4+i)*3,col,a*vis)}}

// ---- 6 足りないと下がる、余ると上がる ----
scene(13,'足りないと下がる。余ると上がる',TAGV,(u,d,t)=>{bgPlant(t);const a=seg(u,.2,.9);
  const S=rvKey(u,[[0,0],[2.8,0],[5.2,90],[7,90],[8.8,-80],[13,-80]]),lit=rvKey(u,[[0,.55],[3,.55],[5,1],[7,1],[8.4,.15],[13,.15]]);
  rvStage(S,a,{lit,motors:clamp((lit-.6)/.4),t});
  const f=rvF(S);txt('水面の高さ ＝ 電圧',560,395,26,TEAL,{w:900,a:seg(u,.6,1.2)*(1-seg(u,3,3.6))});
  const n=rvKey(u,[[0,5],[3,5],[5,14],[7,14],[8.4,1.5],[13,1.5]]);rvFlow(190,1010,RV.LY,t,n,.16,RED,a);
  rvPile(rvKey(u,[[0,0],[7.4,0],[9.4,10],[13,10]]),t,985,RV.LY,RED,a);
  if(u>.4&&u<3)txt('つりあっていれば、電圧は幅の中',640,205,26,GREEN,{w:900,a:seg(u,.4,1)*(1-seg(u,2.6,3))});
  if(u>3.8&&u<7.2)banner('足りない → 電圧が下がる',RED,seg(u,3.8,4.4)*(1-seg(u,6.8,7.2)),205,28);
  if(u>8.8&&u<11.2)banner('余る → 電圧が上がる',GOLD,seg(u,8.8,9.4)*(1-seg(u,10.8,11.2)),205,28);
  pill('有効電力 ⇔ 周波数',360,650,GOLD,{a:seg(u,11.2,11.9),size:24});pill('無効電力 ⇔ 電圧',880,650,RED,{a:seg(u,11.7,12.4),size:24});rvNote(seg(u,1,1.6))},'road');
cap(.4,6.4,'町が無効電力を欲しがると、線を流れる量がふえて、電圧が下がる。');cap(6.8,10.6,'逆に余ると、線に残って、電圧が上がる。');cap(10.8,12.8,'電圧は、無効電力のつりあい。');ev(4,'dn');ev(8.8,'up');ev(11.4,'ding');

// ---- 7 遠くから運べない：近くで補う ----
scene(11,'無効電力は、使う場所の近くで補う',TAGV,(u,d,t)=>{bgPlant(t);const a=seg(u,.2,.9);
  const S=rvKey(u,[[0,90],[5.6,90],[8.6,0],[11,0]]);rvStage(S,a,{lit:.95,motors:1,t});
  const n=rvKey(u,[[0,12],[5.6,12],[8,3],[11,3]]);rvFlow(190,1010,RV.LY,t,n,.16,RED,a);
  const sk=seg(u,4.2,5.2),cy=RV.LY+100;
  if(sk>0){line(900,RV.LY,900,RV.LY+60*sk,GOLD,3,{a:sk});rvCap(900,cy,GOLD,seg(u,4.6,5.2));txt('コンデンサ',990,cy,24,GOLD,{al:'left',w:900,a:seg(u,5,5.6)});const rg=seg(u,5.2,5.9);if(rg>0&&rg<1)ring(900,cy,24+rg*50,GOLD,1-rg)}
  const la=seg(u,5.4,6.2);for(let i=0;i<7;i++){const q=Math.sin(t*3.2+i*.9);rvBead(965+55*q,RV.LY,GOLD,la*.95)}
  if(u>1&&u<4.8)txt('遠くから運ぶと、とちゅうで電圧が下がる',640,205,26,RED,{w:900,a:seg(u,1,1.7)*(1-seg(u,4.3,4.8))});
  if(u>5.8&&u<8.8)pill('使う場所の近くに置く',470,640,GOLD,{a:seg(u,5.8,6.5),size:24});
  if(u>8.8)banner('近くで補えば、電圧が持ち上がる',GREEN,seg(u,8.8,9.5),205,28);rvNote(seg(u,1,1.6))},'road');
cap(.4,4.6,'周波数はどこでも同じ。電圧は、場所ごとに違う。');cap(4.9,8,'遠くから運ぶと下がるので、使う場所の近くで補う。これが調相。');cap(8.2,10.8,'電力用コンデンサが、無効電力を出して電圧を上げる。');ev(1.2,'dn');ev(4.8,'click');ev(5.4,'ding');ev(8.2,'up');

// ---- 8 夜：余って上がりすぎる → リアクトルが吸う ----
scene(10,'夜は逆。余って、電圧が上がりすぎる',TAGV,(u,d,t)=>{bgPlant(t);const a=seg(u,.2,.9);
  const NB=10,tb=i=>1.2+i*.2,ta=i=>5.4+i*.17,pxp=i=>985-(i%7)*26,pyp=i=>RV.LY-18-Math.floor(i/7)*24;
  let cnt=0;for(let i=0;i<NB;i++)cnt+=seg(u,tb(i),tb(i)+1.2)*(1-seg(u,ta(i),ta(i)+.8));
  const S=-80*cnt/NB;rvStage(S,a,{cable:1,lit:.12,t});
  for(let i=0;i<26;i++)circ(rnd(i)*W,170+rnd(i+50)*100,rnd(i+7)*1.4+.4,'#dfe8ff',{a:(.3+.5*Math.abs(Math.sin(t+i)))*a*(rnd(i+9)>.5?1:0)});
  circ(100,215,24,'#EFE3B8',{glow:GOLD2,blur:30,a});circ(91,208,24,'#0a1428',{a});txt('夜：負荷が軽い',145,215,26,INK,{al:'left',w:900,a:seg(u,.4,1)});
  txt('ケーブル',520,RV.LY+42,22,DIM,{w:700,a:a*.9});
  // 粒がケーブルからわき、溜まり、リアクトルに吸われる
  for(let i=0;i<NB;i++){const k=seg(u,tb(i),tb(i)+1.2),sx=260+(i*83)%520,ab=seg(u,ta(i),ta(i)+.8);let px,py,al=1;
    if(u<tb(i))continue;
    if(ab<=0){px=rvL(sx,pxp(i),ease(k));py=rvL(RV.LY-6,pyp(i),ease(k))+(k>=1?Math.cos(t*4+i)*3:0);px+=k>=1?Math.sin(t*5+i*2)*3:0;al=seg(u,tb(i),tb(i)+.3)}
    else{const q=along([[pxp(i),pyp(i)],[900,RV.LY],[900,RV.LY+60]],ease(ab));px=q[0];py=q[1];al=1-seg(ab,.85,1)}
    rvBead(px,py,RED,a*al)}
  const sk=seg(u,4.2,5.2),cy=RV.LY+100;
  if(sk>0){line(900,RV.LY,900,RV.LY+60*sk,GOLD,3,{a:sk});rvCoil(900,cy,GOLD,seg(u,4.6,5.2));txt('リアクトル',990,cy,24,GOLD,{al:'left',w:900,a:seg(u,5,5.6)});const rg=seg(u,5.2,5.9);if(rg>0&&rg<1)ring(900,cy,24+rg*50,GOLD,1-rg)}
  if(u>3&&u<5.2)banner('余る → 電圧が上がりすぎる',GOLD,seg(u,3,3.6)*(1-seg(u,4.8,5.2)),205,28);
  if(u>7)banner('余りを吸って、電圧を下げる',TEAL,seg(u,7,7.7),205,28);rvNote(seg(u,1,1.6))},'deep');
cap(.4,5,'夜は負荷が軽い。ケーブルは無効電力を作り出すので、余って電圧が上がる。');cap(5.4,9.6,'分路リアクトルが、余りを吸って、電圧を下げる。');ev(2,'tick');ev(3.6,'up');ev(4.8,'click');ev(7.4,'dn');

// ---- 9 タップだけで支えると、上流が下がる ----
scene(11,'タップで支えると、上流が下がる',TAGV,(u,d,t)=>{bgPlant(t);const a=seg(u,.2,.9),LY=RV.LY;
  const vd=rvKey(u,[[0,.27],[2.2,.27],[4.2,.5],[11,.5]]),vu=rvKey(u,[[0,.5],[4.4,.5],[6.6,.27],[8.2,.27],[10.2,.5]]),n=rvKey(u,[[0,5],[2.8,5],[5.4,14],[8.2,14],[9.8,3],[11,3]]);
  // 線・変圧器
  rr(50,LY-46,110,92,12,{fill:'rgba(8,16,30,.9)',stroke:BLUE,lw:2.5,a});txt('発電所',105,LY,22,INK,{w:900,a});line(170,LY,1020,LY,'#566177',5,{a});
  rr(560,425,160,100,14,{fill:'rgba(8,16,30,.9)',stroke:BLUE,lw:2.5,a});rvCoil(610,480,GOLD,a);rvCoil(670,480,TEAL,a);line(610,524,610,LY,'#566177',3,{a});line(670,524,670,LY,'#566177',3,{a});
  // タップのつまみ
  const ang=rvKey(u,[[0,-2.2],[2.2,-2.2],[4,-.7],[11,-.7]]);circ(640,335,36,'rgba(8,16,30,.95)',{a});circ(640,335,36,GOLD,{stroke:1,lw:3,glow:GOLD,a});line(640,335,640+Math.cos(ang)*28,335+Math.sin(ang)*28,INK,5,{a});circ(640,335,6,INK,{a});
  txt('タップ切換',640,278,24,GOLD,{w:900,a});txt('巻数の比を変える',640,392,18,DIM,{w:700,a});line(640,372,640,425,DIM,2,{a:a*.6,dash:[3,5]});
  // 電圧計
  rvGauge(300,300,62,vu,a,'上流の電圧');rvGauge(980,300,62,vd,a,'下流の電圧');
  if(u>4.4)check(1085,300,34,GREEN,seg(u,4.4,5)*(1-seg(u,7,7.4)));
  // 粒
  rvFlow(190,1010,LY,t,n,.16,RED,a);
  for(let i=0;i<3;i++)rvHouse(1065+i*70,LY,.9,a,1.1);
  // コンデンサ
  const sk=seg(u,8.2,9.2),cy=LY+100;if(sk>0){line(880,LY,880,LY+60*sk,GOLD,3,{a:sk});rvCap(880,cy,GOLD,seg(u,8.6,9.2));txt('コンデンサ',970,cy,24,GOLD,{al:'left',w:900,a:seg(u,9,9.6)});const rg=seg(u,9.2,9.9);if(rg>0&&rg<1)ring(880,cy,24+rg*50,GOLD,1-rg);const la=seg(u,9.2,10);for(let i=0;i<6;i++)rvBead(940+50*Math.sin(t*3.2+i*.9),LY,GOLD,la*.95)}
  if(u>5.6&&u<8.2)pill('上流の負担が重くなる',300,435,RED,{a:seg(u,5.6,6.3)*(1-seg(u,7.8,8.2)),size:22});
  if(u>4.4&&u<8.4)txt('タップは電圧を動かす。無効電力は作らない',640,205,26,GOLD,{w:900,a:seg(u,4.4,5.1)*(1-seg(u,8,8.4))});
  if(u>9.4)txt('原因の無効電力を、調相設備で補う',640,205,26,GREEN,{w:900,a:seg(u,9.4,10.1)});rvNote(seg(u,1,1.6))},'tense');
cap(.4,4.6,'下流の電圧が低い。変圧器のタップ（巻数の比）を動かすと、持ち上がる。');cap(4.8,8.2,'だが、上流から流れる無効電力がふえて、上流の電圧が下がる。');cap(8.4,10.8,'足りない無効電力そのものは、調相設備で補う。');ev(3.2,'click');ev(4.6,'ok');ev(6.4,'dn');ev(8.8,'click');ev(9.6,'up');

// ---- 10 電圧が崩れる連鎖 ----
scene(13,'電圧が崩れる連鎖と、分かれ道',TAGV,(u,d,t)=>{bgPlant(t);const a=seg(u,.2,.9);
  const KB=.42,vc=k=>.82-.1*ease(k/.55)-(k>.55?Math.pow((k-.55)/.45,1.8)*.55:0),vr=k=>vc(KB)+(.82-vc(KB))*ease(seg(k,KB,KB+.3));
  let k,v,mode=0;
  if(u<8.4){k=seg(u,1.2,8.2);v=vc(k)}else if(u<9.2){const e=ease(seg(u,8.4,9.2));k=rvL(1,KB,e);v=rvL(vc(1),vc(KB),e)}else{mode=1;k=KB+(1-KB)*seg(u,9.2,12.2);v=vr(k)}
  // 左：線と粒、電圧計、コンデンサの出せる量
  rr(50,200,100,70,12,{fill:'rgba(8,16,30,.9)',stroke:BLUE,lw:2.5,a});txt('発電所',100,235,20,INK,{w:900,a});line(150,235,520,235,'#566177',5,{a});
  const nb=4+10*(1-v/.82);rvFlow(160,520,235,t,nb,.2,RED,a);for(let i=0;i<2;i++)rvHouse(560+i*66,262,.9,a,1);
  txt('電流がふえる',335,188,24,RED,{w:900,a:seg(u,2.4,3.2)*(mode?0:1)});
  const gv=.5-(.82-v)*.62;rvGauge(470,480,72,gv,a,'町の電圧');{const s0=clamp(u-1.2,0,7),orb=u<8.4?1.5*s0+2*s0*s0*s0/49:1.5*7+2*343/49+(u-8.4)*1.5;for(let i=0;i<3;i++){const an=orb+i*2.094;x.save();x.globalAlpha*=a*seg(u,1.2,2)*(u<8.4?1:Math.max(.2,1-seg(u,8.4,9.2)));x.strokeStyle=RED;x.lineWidth=5;x.lineCap='round';x.shadowColor=RED;x.shadowBlur=10;x.beginPath();x.arc(470,480,86,an-.9,an);x.stroke();x.restore()}}
  rr(110,372,140,250,10,{stroke:DIM,lw:2.5,a});const th=(250-12)*Math.pow(clamp((v-.1)/.72),1.5)*.95;rr(114,622-4-th,132,th,6,{fill:TEAL,a:a*.8,glow:TEAL,blur:10});
  txt('コンデンサの',180,332,22,TEAL,{w:900,a});txt('出せる量',180,356,22,TEAL,{w:900,a});txt('助けも弱くなる',180,652,24,RED,{w:900,a:seg(u,4.2,5)*(mode||u>8.4?0:1)});
  // 右：電圧の時間変化
  const ax=700,ay=610,aw=520,ah=330;axes(ax,ay,aw,ah,'時間','電圧',a);
  const px=kk=>ax+aw*kk,py=vv=>ay-ah*vv,drawK=u<8.4?k:1;
  curve(kk=>py(vc((kk-ax)/aw)),ax,ax+aw*drawK,RED,a,5,100);
  if(u>8.4)line(px(KB),py(vc(KB)),px(KB),ay,GREEN,2,{a:seg(u,8.4,9)*.8,dash:[4,5]});
  if(u>=9.2){curve(kk=>py(vr((kk-ax)/aw)),px(KB),px(k),GREEN,1,5,80)}
  circ(px(k),py(v),9,mode?GREEN:RED,{glow:mode?GREEN:RED});
  if(u>8.4)txt('ここで入れる',px(KB)+4,py(vc(KB))+46,24,GREEN,{al:'left',w:900,a:seg(u,8.6,9.3)});
  if(u>6.8&&u<8.6)txt('一気に崩れる',ax+aw-10,ay-ah+36,28,RED,{al:'right',w:900,a:seg(u,6.8,7.5)});
  txt('重い負荷',593,300,22,GOLD,{w:900,a:seg(u,.6,1.2)});
  if(u>9.6)pill('足りなくなる前に入れれば、持ちこたえる',950,658,GREEN,{a:seg(u,9.6,10.3),size:22});rvNote(seg(u,1,1.6))},'tense');
cap(.4,5.6,'重い負荷で無効電力が足りないと、電圧が下がり、電流がふえる。');cap(5.8,9,'ふえた電流が、さらに電圧を下げる。連鎖が止まらず、崩れる。');cap(9.3,12.8,'足りなくなる前に調相設備を入れれば、持ちこたえる。');ev(1.2,'tick');ev(4.4,'alarm');ev(7,'down');ev(8.6,'whoosh');ev(9.6,'ok');

// ---- 11 end ----
scene(7,'',TAGV,(u,d,t)=>{endcard(u,t,'足りなければ補い、余れば吸う。','無効電力：電圧を守るための、もうひとつのつりあい')},'bright');
cap(.8,6.5,'有効電力は、周波数を守る。無効電力は、電圧を守る。どちらも、毎瞬のつりあいだ。');ev(2,'big');
