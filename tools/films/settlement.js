const TAGT=['SETTLING BETWEEN CARRIERS',TEAL];
// ---------- 台本内の小さな部品（st 接頭辞）----------
function stNote(a=1,s='図は説明用のイメージ'){txt(s,1244,700,14,DIM,{al:'right',w:700,a})}
function stBox(px,py,w,h,col,a=1,glow=0){rr(px,py,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a,glow:glow?col:null,blur:16})}
// 記録の紙
function stDoc(px,py,col,a=1,s=1){const w=34*s,h=44*s;x.save();x.globalAlpha*=a;x.fillStyle='#1c2431';x.strokeStyle=col;x.lineWidth=Math.max(1.8,2.5*s);x.shadowColor=col;x.shadowBlur=8;x.beginPath();x.moveTo(px-w/2,py-h/2);x.lineTo(px+w/2-9*s,py-h/2);x.lineTo(px+w/2,py-h/2+9*s);x.lineTo(px+w/2,py+h/2);x.lineTo(px-w/2,py+h/2);x.closePath();x.fill();x.stroke();x.shadowBlur=0;x.lineWidth=1.8;for(let i=0;i<3;i++){x.beginPath();x.moveTo(px-w/2+7*s,py-h/2+16*s+i*9*s);x.lineTo(px+w/2-7*s,py-h/2+16*s+i*9*s);x.stroke()}x.restore()}
// 道（流れる破線つき）
function stRoad(x1,x2,y,col,a=1,t=0,dir=1){rr(x1,y-15,x2-x1,30,15,{fill:'rgba(147,160,181,.07)',stroke:col,lw:2,a:a*.55});line(x1+16,y,x2-16,y,col,2,{a:a*.35,dash:[10,14],off:-t*dir*34})}
// 台車。kind: doc（記録）/ coin（お金）
function stCart(px,py,kind,col,a=1){rr(px-32,py-20,64,24,6,{fill:'#10192c',stroke:col,lw:2.5,a,glow:col,blur:10});for(const k of[-18,18]){circ(px+k,py+8,6.5,'#05080e',{a});circ(px+k,py+8,6.5,col,{stroke:1,lw:2,a})}
  if(kind==='doc')stDoc(px,py-44,col,a,.8);else coins(px,py-26,3,col,a)}
function stPhone(px,py,a=1,on=0,col=TEAL){rr(px-28,py-50,56,100,12,{fill:'rgba(8,16,30,.95)',stroke:on>.5?col:DIM,lw:3,a,glow:on>.5?col:null});rr(px-20,py-38,40,68,4,{fill:on>.5?'#10303a':'#111c30',a});circ(px,py+42,3.5,on>.5?col:DIM,{a})}
function stSig(px,py,t,col,a=1){for(let i=0;i<3;i++){const p=((t*.7)+i/3)%1;x.save();x.globalAlpha*=a*(1-p);x.strokeStyle=col;x.lineWidth=3;x.shadowColor=col;x.shadowBlur=8;x.beginPath();x.arc(px,py-58,12+p*36,-Math.PI*.85,-Math.PI*.15);x.stroke();x.restore()}}
// 砂時計
function stGlass(px,py,u,col,a=1){const k=(u*.28)%1;x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=3;x.shadowColor=col;x.shadowBlur=8;x.beginPath();x.moveTo(px-15,py-22);x.lineTo(px+15,py-22);x.lineTo(px,py);x.closePath();x.moveTo(px-15,py+22);x.lineTo(px+15,py+22);x.lineTo(px,py);x.closePath();x.stroke();x.shadowBlur=0;x.fillStyle=col;x.globalAlpha*=.75;x.beginPath();x.moveTo(px-15*(1-k),py-22+22*k);x.lineTo(px+15*(1-k),py-22+22*k);x.lineTo(px,py);x.closePath();x.fill();x.beginPath();x.moveTo(px-15*k,py+22-22*k);x.lineTo(px+15*k,py+22-22*k);x.lineTo(px+15,py+22);x.lineTo(px-15,py+22);x.closePath();x.fill();x.restore()}
function stLens(px,py,a=1,col=INK){circ(px,py,22,col,{stroke:1,lw:4,a,glow:col,blur:10});line(px+16,py+16,px+38,py+38,col,6,{a})}
// 駒の形。k=0 丸 1 四角 2 三角 3 星。hole なら穴（点線）
function stTok(k,px,py,s,col,a=1,o={}){x.save();x.globalAlpha*=a;x.fillStyle=o.hole?'#04070f':col;x.strokeStyle=o.hole?col:'rgba(255,255,255,.55)';x.lineWidth=o.hole?2.5:1.5;if(o.hole)x.setLineDash([6,5]);else{x.shadowColor=col;x.shadowBlur=10}
  x.beginPath();if(k===0)x.arc(px,py,s*.5,0,7);else if(k===1)x.roundRect(px-s*.46,py-s*.46,s*.92,s*.92,6);else if(k===2){x.moveTo(px,py-s*.52);x.lineTo(px+s*.52,py+s*.4);x.lineTo(px-s*.52,py+s*.4);x.closePath()}
  else{for(let i=0;i<10;i++){const r=i%2?s*.26:s*.55,an=-Math.PI/2+i*Math.PI/5,qx=px+Math.cos(an)*r,qy=py+Math.sin(an)*r;i?x.lineTo(qx,qy):x.moveTo(qx,qy)}x.closePath()}
  x.fill();x.stroke();x.restore()}
// 荷の形（場面 2）。k=0 角丸 1 面取り 2 まる長
function stShape(k,cx,cy,w,h){x.beginPath();if(k===0)x.roundRect(cx-w/2,cy-h/2,w,h,12);else if(k===1){const c=h*.28,l=cx-w/2,r=cx+w/2,tp=cy-h/2,b=cy+h/2;x.moveTo(l+c,tp);x.lineTo(r-c,tp);x.lineTo(r,tp+c);x.lineTo(r,b-c);x.lineTo(r-c,b);x.lineTo(l+c,b);x.lineTo(l,b-c);x.lineTo(l,tp+c);x.closePath()}else x.roundRect(cx-w/2,cy-h/2,w,h,h/2)}
const ST_CR=[['卸',BLUE],['法人・IoT',GOLD],['ローミング',TEAL]];
function stCrate(k,px,py,a=1,sc=1){const col=ST_CR[k][1];x.save();x.translate(px,py);x.scale(sc,sc);x.globalAlpha*=a;stShape(k,0,0,124,92);x.fillStyle='#0b1730';x.fill();x.shadowColor=col;x.shadowBlur=12;x.strokeStyle=col;x.lineWidth=3;x.stroke();x.shadowBlur=0;x.lineWidth=2.5;x.lineCap='round';
  if(k===0){x.beginPath();x.moveTo(-22,-12);x.lineTo(0,-32);x.lineTo(22,-12);x.closePath();x.stroke();for(const q of[-12,0,12]){x.beginPath();x.moveTo(q,-8);x.lineTo(q,4);x.stroke()}x.beginPath();x.moveTo(-24,8);x.lineTo(24,8);x.stroke()}
  else if(k===1){for(let i=0;i<4;i++)for(let j=0;j<2;j++){x.fillStyle=col;x.beginPath();x.arc(-27+i*18,-26+j*15,4.5,0,7);x.fill()}}
  else{x.beginPath();x.arc(-20,-26,7,0,7);x.stroke();x.beginPath();x.arc(-20,-3,16,Math.PI*1.15,Math.PI*1.85);x.stroke();x.beginPath();x.moveTo(4,-8);x.lineTo(22,-26);x.lineTo(40,-8);x.closePath();x.stroke();x.beginPath();x.moveTo(22,-8);x.lineTo(22,2);x.stroke()}
  txt(ST_CR[k][0],0,28,k===1?20:19,INK,{w:900});x.restore()}
// 2 針のゲージ。aL=自分の側 aR=相手の側（上向きを 0 とした角度）。state 0 未確認 1 合っている 2 ずれ
function stDial(cx,cy,r,aL,aR,state,a=1,hl=0){const col=state===1?GREEN:state===2?RED:DIM;circ(cx,cy,r,'rgba(8,16,30,.95)',{a});circ(cx,cy,r,col,{stroke:1,lw:hl?5:3.5,a,glow:hl||state?col:null,blur:14});
  for(let i=0;i<9;i++){const q=-Math.PI*.75+i/8*Math.PI*1.5;line(cx+Math.sin(q)*r*.8,cy-Math.cos(q)*r*.8,cx+Math.sin(q)*r*.92,cy-Math.cos(q)*r*.92,col,2,{a:a*.6})}
  if(state===0){txt('？',cx,cy,36,DIM,{w:900,a})}else{const n=(an,c,L)=>line(cx,cy,cx+Math.sin(an)*r*L,cy-Math.cos(an)*r*L,c,5,{a,glow:c,blur:8});n(aR,TEAL,.7);n(aL,GOLD,.78);circ(cx,cy,6,INK,{a})}}

// ===== 1 題 =====
scene(6,'',TAGT,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5),ra=seg(u,1,1.8);
  bank(190,525,'',BLUE,ra);bank(1090,525,'',TEAL,ra);
  stRoad(270,1010,480,GOLD,ra,t,1);stRoad(270,1010,570,GREEN,ra,t,1);
  const p1=(t*.1)%1,p2=(t*.24+.3)%1;
  stCart(270+p1*740,480,'doc',GOLD,ra*Math.min(1,p1*8,(1-p1)*8));stCart(270+p2*740,570,'coin',GREEN,ra*Math.min(1,p2*8,(1-p2)*8));
  title('事業者間の請求','記録とお金が、別々の道で合うまで',a,{y:240,size:84,k:'SETTLING BETWEEN CARRIERS'})},'deep');
cap(1,5.6,'卸、法人、ローミング。事業者と事業者のあいだで、金額が合うまでの話だ。');ev(.6,'ding');

// ===== 2 三つの形：同じ鎖に載せると詰まる =====
scene(10,'三つの形は、請求の単位が違う',TAGT,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,1)),XS=[730,565,400],ENT=[1,2,3],LY=[300,430,560],LN=[['相手が事業者'],['相手が契約'],['相手が事業者でも、','利用者は自分の利用者']];
  const ph2=seg(u,5.2,6);
  // --- 前半：新しい商品の企画が来て、1 本の鎖の口に載せようとする ---
  if(ph2<1){const b=a0*(1-ph2);
    stBox(840,186,400,128,RED,b,0);txt('新しい商品の企画',1040,222,24,INK,{w:900,a:b});txt('請求の形：',910,278,24,DIM,{al:'left',w:700,a:b});txt('？',1090,278,56,RED,{w:900,a:b*(.6+.4*Math.sin(t*5)),glow:RED});
    rr(40,551,780,22,6,{fill:'rgba(147,160,181,.1)',stroke:DIM,lw:2,a:b});line(52,562,808,562,DIM,2,{a:b*.5,dash:[10,14],off:-t*30});
    stBox(820,376,230,197,GOLD,b,1);txt('料金の鎖',935,412,28,GOLD,{w:900,a:b});
    rr(803,470,64,64,6,{fill:'#04070f',a:b});rr(826,470,18,64,3,{fill:'#04070f',stroke:RED,lw:2,a:b});rr(803,493,64,18,3,{fill:'#04070f',stroke:RED,lw:2,a:b});
    const jam=seg(u,4.2,4.8)*(1-ph2);if(jam>0){ring(840,502,52+Math.sin(u*10)*3,RED,jam,4);pill('同じ鎖に載せると、無理が出る',500,640,RED,{a:jam,size:22})}
    [0,1,2].forEach(k=>{const m=ease(seg(u,ENT[k],ENT[k]+1.4)),sh=(u>ENT[k]+1.4&&u<5.2?Math.sin(u*22+k)*(2+k*.4)*seg(u,4.2,4.5):0),px=-80+(XS[k]+80)*m+sh;stCrate(k,px,492,b,1.25)})}
  // --- 後半：形ごとの別レーン。形の合う口を通る ---
  if(ph2>0){LY.forEach((y,k)=>{const col=ST_CR[k][1],b=a0*ph2,la=seg(u,6.2+k*.3,6.9+k*.3);rr(40,y-11,750,22,6,{fill:'rgba(147,160,181,.1)',stroke:DIM,lw:2,a:b});line(52,y,778,y,DIM,2,{a:b*.5,dash:[10,14],off:-t*30});
      rr(790,y-111,80,108,10,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a:b});txt('料金の鎖',830,y-124,15,col,{w:900,a:b});stShape(k,806,y-57,40,32);x.save();x.globalAlpha*=b;x.fillStyle='#04070f';x.fill();x.strokeStyle=col;x.lineWidth=2;x.stroke();x.restore();
      LN[k].forEach((s,i)=>txt(s,985,y-70+i*26+(LN[k].length>1?0:20),k===2?18:20,INK,{al:'left',w:900,a:la}));
      txt(['卸','法人・IoT','ローミング'][k],985,y-102,16,col,{al:'left',w:900,a:la})});
    [0,1,2].forEach(k=>{const mv=ease(seg(u,5.4,6.6)),sl=ease(seg(u,6.8+k*.3,8.6+k*.3)),px0=XS[k],py0=492,px1=170+sl*690,py1=LY[k]-57;const px=sl>0?px1:px0+(170-px0)*mv,py=sl>0?py1:py0+(py1-py0)*mv,sc=sl>0?1:1.25-.25*mv;
      x.save();x.beginPath();x.rect(0,0,792,H);x.clip();stCrate(k,px,py,1,sc);x.restore();
      const o=seg(u,8.2+k*.3,8.8+k*.3);if(o>0){coins(915,LY[k]-18,k+2,ST_CR[k][1],o);check(950,LY[k]-52,20,GREEN,o)}})}
  pill('形を、商品の定義の時点で明記する',640,660,GREEN,{a:seg(u,9,9.6),size:20});
  txt('荷の形は、たとえの絵',1244,700,14,DIM,{al:'right',w:700,a:seg(u,1,1.6)})},'cool');
cap(.5,4.8,'請求の形は三つある。相手も、請求の単位も、形ごとに違う。');cap(5,9.6,'同じ料金の鎖に載せると無理が出る。どの形かを、商品の定義で明記する。');ev(1.3,'tick');ev(2.3,'tick');ev(3.3,'tick');ev(4.4,'no');ev(5.6,'whoosh');ev(8.6,'ok');

// ===== 3 卸：識別子の範囲で、卸先ごとに切り出す =====
const SB_BAND=[[120,460],[470,810],[820,1160]],SB_COL=[TEAL,BLUE,GREEN],SB_BX=[290,640,990],SB_ORD=[0,1,2,1,0,2,1,0,2,0,1,2,2,0,1];
const SB=(()=>{const cnt=[0,0,0],r=[];SB_ORD.forEach((b,i)=>{const s=1.4+i*.27,w=SB_BAND[b][1]-SB_BAND[b][0];r.push({b,s,px:SB_BAND[b][0]+36+rnd(i+3)*(w-72),k:cnt[b]++})});return r})();
function stBin(bx,col,a=1,glow=0){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=3.5;x.lineJoin='round';if(glow){x.shadowColor=col;x.shadowBlur=16}x.beginPath();x.moveTo(bx-125,452);x.lineTo(bx-125,598);x.lineTo(bx+125,598);x.lineTo(bx+125,452);x.stroke();x.restore()}
scene(11,'卸：卸先ごとに記録を切り出す',TAGT,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,1));
  txt('料金の考え方',60,198,16,DIM,{al:'left',w:700,a:a0});
  [['帯域の単位',240],['回線の単位',390],['使った量',520]].forEach((q,i)=>{const hl=u>1.6&&u<3.6&&Math.floor((u-1.6)/.6)%3===i;pill(q[0],q[1],198,GOLD,{a:seg(u,.4+i*.2,1+i*.2),size:19,glow:hl?GOLD:null})});
  const k=seg(u,1.2,1.9);txt('選ぶ基準',700,184,15,DIM,{al:'left',w:700,a:k});txt('卸先が何を買うつもりか',700,208,18,INK,{al:'left',w:900,a:k});txt('卸元が何を測れるか',960,208,18,INK,{al:'left',w:900,a:seg(u,1.6,2.2)});
  // 識別子の数直線
  SB_BAND.forEach((b,i)=>{const a=seg(u,1+i*.15,1.6+i*.15);rr(b[0],294,b[1]-b[0],16,8,{fill:SB_COL[i],a:a*.85,glow:SB_COL[i],blur:8});txt('卸先 '+'ABC'[i],SB_BX[i],268,21,SB_COL[i],{w:900,a})});
  txt('回線の識別子の範囲で分ける',640,336,16,DIM,{w:700,a:seg(u,1.4,2)});
  SB_BX.forEach((bx,i)=>{const bad=i===0&&u>8;stBin(bx,bad?mix(TEAL,RED,seg(u,7.9,8.4)):SB_COL[i],seg(u,1.2,1.8),bad);txt('卸先 '+'ABC'[i]+' の請求',bx,626,18,SB_COL[i],{w:900,a:seg(u,1.4,2)})});
  // 記録の粒
  const blk=(px,py,col,a=1)=>{rr(px-17,py-8,34,16,4,{fill:col,a:a*.92,glow:col,blur:8});rr(px-17,py-8,34,16,4,{stroke:'#fff',lw:1,a:a*.45})};
  const route=(sx,bi,k)=>[[sx,312],[sx,372],[SB_BX[bi],430],[SB_BX[bi],586-k*17]];
  SB.forEach(q=>{const v=u-q.s;if(v<0)return;if(v<.3){blk(q.px,302,SB_COL[q.b],seg(v,0,.15));return}const p=ease(seg(v,.3,1.15)),pt=along(route(q.px,q.b,q.k),p);blk(pt[0],pt[1],SB_COL[q.b],1);if(p>0&&p<1)line(q.px,312,pt[0],pt[1],SB_COL[q.b],1.5,{a:.25,dash:[3,6]})});
  // 混ざる 1 件（卸先 C の利用が、A の範囲に入る）
  const sv=u-6.4;if(sv>=0){if(sv<.4){blk(300,302,GREEN,seg(sv,0,.2));ring(300,302,20+sv*60,RED,1-sv/.4,3)}else{const p=ease(seg(sv,.4,1.4)),pt=along(route(300,0,5),p);blk(pt[0],pt[1],GREEN,1);if(p>=1){ring(SB_BX[0],574,24+(sv-1.4)*40,RED,clamp(1-(sv-1.4)/.8),4)}}}
  const m=seg(u,7.9,8.4)*(1-seg(u,9.4,9.8));if(m>0){txt('？',SB_BX[0]+60,500,64,RED,{w:900,a:m,glow:RED});pill('ほかの卸先の利用が混ざると、請求も説明もできない',640,676,RED,{a:m,size:19})}
  // 記録を渡す
  const g=seg(u,9.6,10.2);if(g>0){SB_BX.forEach((bx,i)=>{arrow(bx,640,bx,668,GREEN,{a:g,lw:3,h:9});if(u>9.8){const q=((u-9.8)*.9+i*.3)%1;stDoc(bx,636+q*30,GREEN,g*(1-q)*.9,.4)}});pill('卸先が自分の利用者に課金できるよう、記録を渡す',640,692,GREEN,{a:g,size:18})}},'warm');
cap(.5,3.8,'料金の考え方は三つ。選ぶ基準は、卸先が買うものと、卸元が測れるものだ。');cap(4,7.4,'記録は、回線の識別子の範囲で、卸先ごとに切り出す。');cap(7.6,10.7,'他の卸先の利用が混ざると、請求も説明もできない。');ev(1.6,'tick');ev(6.8,'no');ev(9.6,'ok');for(let i=0;i<4;i++)ev(2+i*.9,'blip');

// ===== 4 法人・IoT：契約を単位にする =====
scene(12,'法人・IoT：契約を単位にする',TAGT,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,1)),BY=490,SCL=230,N=12,H0=[.9,.35,.7,.2,1,.45,.6,.3,.85,.15,.55,.4],avg=H0.reduce((p,c)=>p+c,0)/N,lv=ease(seg(u,3.4,5.4)),BX=i=>96+i*44;
  const tall=[0,2,4,6,8,10],shrt=[1,3,5,7,9,11],hh=i=>(H0[i]*(1-lv)+avg*lv)*SCL;
  // 左：回線ごとのばらつきを、契約全体でならす
  rr(64,BY-262,540,282,14,{stroke:GOLD,lw:2.5,dash:[8,6],a:seg(u,2.4,3)});txt('契約',590,BY-242,17,GOLD,{al:'right',w:900,a:seg(u,2.4,3)});
  H0.forEach((h,i)=>{const a=seg(u,.5+i*.07,1+i*.07),sp=(i===3||i===9);rr(BX(i)-13,BY-hh(i),26,hh(i),4,{fill:sp?DIM:GOLD,a:a*(sp?.7:.88),glow:sp?null:GOLD,blur:6})});
  line(70,BY+2,600,BY+2,DIM,2,{a:a0});
  txt('回線ごとの使用量',335,BY+40,16,DIM,{w:700,a:seg(u,1.2,1.8)});
  tall.forEach((ti,m)=>{const si=shrt[m],v=seg(u,3.5+m*.28,4.5+m*.28);if(v>0&&v<1){const fx=BX(ti),fy=BY-H0[ti]*SCL+4,tx=BX(si),ty=BY-avg*SCL-8,px=fx+(tx-fx)*v,py=fy+(ty-fy)*v-Math.sin(Math.PI*v)*70;circ(px,py,5.5,GOLD2,{glow:GOLD,a:1})}});
  pill('ばらつきを、契約全体でならす',335,BY+106,GOLD,{a:seg(u,5.2,5.8),size:18});
  // 右：明細の山が、確認できる量を超える
  const dl=BY-160;line(690,BY+2,900,BY+2,DIM,3,{a:a0});line(670,dl,1130,dl,GOLD,2,{dash:[8,7],a:seg(u,4.6,5.2)});txt('ここまでが、紙や表計算で確認できる量',880,dl-18,15,DIM,{al:'left',w:700,a:seg(u,4.8,5.4)});
  const n=Math.floor(38*seg(u,5.2,7.6)),sq=ease(seg(u,8.2,9));
  if(sq<1)for(let k=0;k<n;k++){const yy=BY-4-k*6.4*(1-sq*.9),over=yy<dl;rr(795-50+(rnd(k+2)-.5)*10,yy-4,100,5.5,2,{fill:over?RED:'#e8e2cf',a:.9*(1-sq)})}
  const ov=seg(u,7.4,7.9)*(1-seg(u,8.4,8.8));if(ov>0)txt('超える',930,BY-250,22,RED,{w:900,a:ov});
  const sa=seg(u,8.4,9.1);if(sa>0){const mv=ease(seg(u,9.2,10.2)),sx=780+(1000-780)*mv;stBox(sx-62,BY-52,124,50,TEAL,sa,0);txt('契約ごとの集計',sx,BY-27,17,INK,{w:900,a:sa})}
  const ap=seg(u,9.6,10.2);if(ap>0){stBox(1100,BY-70,130,90,BLUE,ap,0);txt('顧客の',1165,BY-42,17,INK,{w:900,a:ap});txt('システム',1165,BY-16,17,INK,{w:900,a:ap});arrow(1070,BY-27,1096,BY-27,TEAL,{a:ap,lw:4});txt('API',1040,BY-84,20,TEAL,{w:900,a:ap})}
  // 休止中・最初の通信
  const q=seg(u,10.2,10.8);if(q>0){[3,9].forEach(i=>{ring(BX(i),BY-hh(i)/2,32,RED,q*(.6+.4*Math.sin(t*6)),3);txt('？',BX(i),BY-hh(i)-30,30,RED,{w:900,a:q})});
    txt('休止中',BX(3),BY+58,15,RED,{w:900,a:q});txt('最初の通信',BX(9),BY+58,15,RED,{w:900,a:q});
    pill('休止中の数え方と、最初の通信の時点は、回線の状態と網の記録の両方に関わる',640,656,RED,{a:q,size:17})}
  stNote(seg(u,1,1.6))},'cool');
cap(.5,5.2,'法人・IoT は、請求の単位が契約だ。共有の枠が、回線ごとのばらつきをならす。');cap(5.5,8.7,'回線ごとの明細は、数が多いと、紙や表計算では確認できない。');cap(9,11.7,'契約ごとの集計にして、顧客のシステムが取りこめる形（API）で渡す。');ev(3.5,'tick');ev(5.2,'ok');ev(7.5,'no');ev(9.2,'whoosh');ev(10.3,'tick');

// ===== 5 ローミング：記録とお金は、別の道を通る =====
scene(15,'ローミング：記録とお金は、別の道を通る',TAGT,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,1)),RY=275,MY=415,RA=1075;
  card(40,195,190,370,BLUE,a0,0);card(1050,195,190,370,TEAL,a0,0);txt('在圏の事業者',135,224,20,BLUE,{w:900,a:a0});txt('ホームの事業者',1145,224,20,TEAL,{w:900,a:a0});
  stRoad(230,RA,RY,GOLD,a0,t,1);stRoad(230,RA,MY,GREEN,a0,t,1);
  const held=u>4.6&&u<8.4;
  stBox(545,RY-30,190,60,GOLD,a0,held);txt('記録の仲介',640,RY,19,INK,{w:900,a:a0});stBox(545,MY-30,190,60,GREEN,a0,0);txt('お金の仲介',640,MY,19,INK,{w:900,a:a0});
  txt('記録の流れ（TAP）',390,RY+36,16,GOLD,{w:900,a:a0});txt('お金の流れ',390,MY+36,16,GREEN,{w:900,a:a0});
  // 在圏：通話 → 1 回の利用から、記録とお金の荷が出る
  const fk=seg(u,1.6,2.6);line(135,428,135,345,DIM,2.5,{a:a0*.8,dash:[3,7]});line(135,345,226,RY+2,GOLD,2.5,{a:a0*.8,dash:[3,7]});line(135,345,226,MY-2,GREEN,2.5,{a:a0*.8,dash:[3,7]});txt('1 回の利用',135,322,16,DIM,{w:700,a:a0});
  const on=u>1.2&&u<2.6;stPhone(135,480,a0,on?1:0,TEAL);if(on)stSig(135,480,t,TEAL,a0);
  const pd=seg(u,2,2.6);if(pd>0&&pd<1){stDoc(180+(240-180)*pd,RY,GOLD,1-seg(pd,.8,1),.7);coins(180+(240-180)*pd,MY+8,2,GREEN,1-seg(pd,.8,1))}
  // 受け皿
  [[RY,GOLD,'記録',seg(u,10.6,10.9)],[MY,GREEN,'お金',seg(u,5.8,6.1)]].forEach(q=>{stBox(RA,q[0]-24,140,48,q[1],a0,q[3]>.5);circ(RA+22,q[0],9,mix('#2a3447',q[1],q[3]),{a:a0,glow:q[3]>.5?q[1]:null});txt(q[2],RA+60,q[0]+1,20,q[3]>.5?INK:DIM,{w:900,a:a0});if(q[3]>0){if(q[2]==='記録')stDoc(RA+112,q[0],q[1],q[3],.55);else coins(RA+112,q[0]+8,2,q[1],q[3])}});
  // お金の台車：仲介を止まらずに通る
  const m=seg(u,2.6,5.8);if(m>0&&m<1)stCart(250+790*m,MY,'coin',GREEN,1);
  // 記録の台車：仲介の手前で止まり、あとから進む
  const r1=seg(u,2.6,4.6),r2=seg(u,8.4,10.6);let rx=null;if(r2>0&&r2<1)rx=500+540*r2;else if(r2<=0&&r1>0)rx=250+250*ease(r1)+(r1>=1?Math.sin(u*14)*2*seg(u,4.8,5.2):0);
  if(rx!==null)stCart(rx,RY,'doc',GOLD,1);
  if(held){stGlass(640,RY-62,u,GOLD,seg(u,4.6,5.1)*(1-seg(u,8,8.4)))}
  const late=seg(u,5.8,6.4)*(1-seg(u,10.4,10.8));
  txt('こちらは正常に見える',1145,MY+44,15,GREEN,{w:700,a:seg(u,6.2,6.8)*(1-seg(u,10.4,10.8))});
  // 請求書：記録がないと、書けない
  const bf=seg(u,10.6,11.2),bl=seg(u,6.2,6.8);rr(1105,484,80,60,6,{fill:'#1c2431',stroke:bf>0?GOLD:DIM,lw:2.5,a:a0,dash:bf>0?null:[6,5],glow:bf>0?GOLD:null});
  for(let i=0;i<4;i++)line(1118,498+i*11,1172,498+i*11,GOLD,2.5,{a:bf});if(bf<1)txt('？',1145,514,36,RED,{w:900,a:bl*(1-bf)});
  txt('利用者への請求書',1145,555,14,DIM,{w:700,a:a0});
  pill('お金は届いたのに、記録がまだ届かない',640,520,RED,{a:late,size:20});
  // 別々に見る：届くまでの長さ
  const gb=seg(u,11,11.6),g1=seg(u,11.4,12.6),g2=seg(u,11.4,13.4);
  if(gb>0){txt('記録',330,520,18,GOLD,{al:'right',w:900,a:gb});txt('お金',330,570,18,GREEN,{al:'right',w:900,a:gb});
    rr(345,509,560*g2,22,6,{fill:GOLD,a:.9*gb});rr(345+224,509,Math.max(0,560*g2-224),22,6,{fill:RED,a:.95*gb});rr(345,559,224*g1,22,6,{fill:GREEN,a:.9*gb});
    txt('遅れ',345+224+(560-224)/2,520,15,'#1b0d0d',{w:900,a:seg(u,13,13.6)});
    pill('記録と、お金は、別々に管理して、それぞれの遅れを見えるようにする',640,640,GREEN,{a:seg(u,13.4,14),size:18})}
  stNote(seg(u,1,1.6),'図は説明用のイメージ（速さ・向きは図の都合）')},'tense');
cap(.4,5.4,'在圏の事業者が記録を作り、ホームへ送る。お金は、別の仲介を通る。');cap(5.7,10.3,'経路が別なので、片方だけ遅れる。お金は届いたのに、記録がまだ届かない。');cap(10.8,14.7,'片方が遅れても、もう片方からは見えない。遅れは、別々に見えるようにする。');ev(1.2,'ding');ev(2.4,'whoosh');ev(4.6,'no');ev(5.8,'ok');ev(6.4,'alarm');ev(10.6,'ok');ev(13.4,'ok');

// ===== 6 金額も別物 =====
function stStack(px,py,n,col,a=1,k=1){for(let i=0;i<n;i++){const v=clamp(k*n-i);if(v<=0)continue;x.save();x.globalAlpha*=a*Math.min(1,v*2);x.fillStyle='rgba(8,16,30,.95)';x.strokeStyle=col;x.lineWidth=3;x.shadowColor=col;x.shadowBlur=9;x.beginPath();x.ellipse(px,py-i*16-(1-clamp(v))*30,40,13,0,0,7);x.fill();x.stroke();x.restore()}}
scene(9,'利用者への金額と、事業者間の金額は別物',TAGT,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,1)),LX=300,RX=980;
  stBox(LX-130,290,260,110,TEAL,a0,0);txt('利用者向けの料金表',LX,345,21,INK,{w:900,a:a0});stBox(RX-130,290,260,110,GOLD,a0,0);txt('卸の料金表',RX,345,22,INK,{w:900,a:a0});
  const da=seg(u,.8,1.4);if(da>0){line(612,250,LX+70,288,GOLD,2.5,{a:da*.6,dash:[4,7]});line(668,250,RX-70,288,GOLD,2.5,{a:da*.6,dash:[4,7]});stDoc(640,215,GOLD,da,1.6);txt('同じ記録',720,215,18,INK,{al:'left',w:900,a:da})}
  [[LX,TEAL],[RX,GOLD]].forEach((q,i)=>{const p=ease(seg(u,1.8,3));if(p>0&&p<1){const pt=along([[640,225],[q[0]+(i?-70:70),282],[q[0],300]],p);stDoc(pt[0],pt[1],GOLD,1-seg(p,.85,1),1.2)}
    const f=seg(u,2.9,3.2)*(1-seg(u,3.2,3.7));if(f>0)rr(q[0]-130,290,260,110,12,{stroke:q[1],lw:5,a:f,glow:q[1]})});
  line(LX,402,LX,430,TEAL,2,{a:seg(u,3,3.6)*.6,dash:[3,6]});line(RX,402,RX,430,GOLD,2,{a:seg(u,3,3.6)*.6,dash:[3,6]});
  stStack(LX,572,7,TEAL,1,seg(u,3.4,5));stStack(RX,572,4,GOLD,1,seg(u,3.4,4.6));
  txt('利用者に請求する金額',LX,612,22,TEAL,{w:900,a:seg(u,4.6,5.2)});txt('事業者間で精算する金額',RX,612,22,GOLD,{w:900,a:seg(u,4.6,5.2)});
  const ne=seg(u,5.2,5.8);txt('≠',640,500,100,RED,{w:900,a:ne,glow:RED});
  // 混ぜて検算 → 取り違える
  const lx=640+Math.sin((u-5.8)*2.4)*290,ls=seg(u,5.8,6.4)*(1-seg(u,8.6,8.9));if(ls>0){stLens(lx,430,ls);txt('？',lx+10,385,34,RED,{w:900,a:ls*(.5+.5*Math.sin(u*9))})}
  pill('混ぜて検算すると、原因を取り違える',640,664,RED,{a:seg(u,6.8,7.4),size:20});stNote(seg(u,1,1.6),'コインの高さは説明用のイメージ')},'warm');
cap(.5,5.4,'利用者に請求する金額と、事業者間で精算する金額は、別の料金表で決まる別物だ。');cap(5.7,8.8,'混ぜて検算すると、合わない原因を取り違える。');ev(1.8,'whoosh');for(let i=0;i<4;i++)ev(3.4+i*.5,'tick');ev(5.3,'no');ev(6.8,'alarm');

// ===== 7 BCE：明細から集計へ =====
scene(10,'新しい精算の枠組み：明細から集計へ',TAGT,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,1)),HX=[130,250,370],TC=[GOLD,BLUE,TEAL];
  card(40,236,580,326,RED,a0,0);card(660,236,580,326,GREEN,a0,0);
  txt('明細の交換（従来）',330,268,22,RED,{w:900,a:a0});txt('集計にもとづく精算（BCE）',950,268,22,GREEN,{w:900,a:a0});
  // 左：決まった穴
  HX.forEach((hx,i)=>{stTok(i,hx,470,58,TC[i],a0,{hole:1})});line(70,506,590,506,DIM,2,{a:a0*.6});txt('記録の項目（決まった穴）',330,534,16,DIM,{w:700,a:seg(u,.8,1.4)});
  HX.forEach((hx,i)=>{const s=1+i*.5,v=ease(seg(u,s,s+.7));if(v>0){stTok(i,hx,340+(470-340)*v,58,TC[i],1);if(v>=1)check(hx+34,446,18,GREEN,seg(u,s+.7,s+1))}});
  [['IoT',3.2],['VoLTE',4.0],['5G',4.8]].forEach((q,i)=>{const v=u-q[1];if(v<0||v>1.6)return;let px=490,py,al=1;if(v<.45)py=372+(470-372)*ease(v/.45);else{const w=(v-.45)/1.15;px=490+w*100;py=470-110*Math.sin(Math.PI*w);al=1-seg(w,.7,1)}
    stTok(3,px,py,58,RED,al);txt(q[0],px,py-44,16,INK,{w:900,a:al});if(v>.45)txt('×',490,430,40,RED,{w:900,a:al*(1-seg(v,.9,1.5))})});
  const nf=seg(u,3.6,4.2);pill('新しい料金の形は、項目が足りない',270,305,RED,{a:nf*(1-seg(u,6.4,6.8)),size:17});
  // 右：集計の漏斗
  const fa=a0;x.save();x.globalAlpha*=fa;x.fillStyle='rgba(8,16,30,.9)';x.strokeStyle=GREEN;x.lineWidth=3.5;x.lineJoin='round';x.shadowColor=GREEN;x.shadowBlur=12;x.beginPath();x.moveTo(790,330);x.lineTo(1110,330);x.lineTo(980,440);x.lineTo(920,440);x.closePath();x.fill();x.stroke();x.restore();
  txt('集計の単位',950,360,20,GREEN,{w:900,a:seg(u,5,5.6)*.9});
  const KS=[0,3,1,3,2,3,0,1];KS.forEach((k,i)=>{const s=5.4+i*.3,v=seg(u,s,s+.9);if(v<=0||v>=1)return;const sx=820+(i*47)%260,pt=along([[sx,300],[sx*.55+950*.45,380],[950,440]],ease(v));stTok(k,pt[0],pt[1],40,k===3?RED:TC[k],1-seg(v,.72,1))});
  const tot=seg(u,5.8,8);stBox(885,478,130,56,GREEN,a0,0);rr(895,516,110*tot,8,4,{fill:GREEN,a:.9});txt('集計',950,495,20,INK,{w:900,a:a0});
  if(tot>=1)check(1045,505,26,GREEN,seg(u,8,8.4));
  pill('集計の単位さえ合意できれば、精算できる',950,600,GREEN,{a:seg(u,8,8.6),size:17});
  pill('IoT・VoLTE・5G の料金の形に合わせるため',330,600,GOLD,{a:seg(u,6.4,7),size:17});
  txt('細部は、業界団体の文書を参照',640,690,15,DIM,{w:700,a:seg(u,8.8,9.4)})},'warm');
cap(.5,5.2,'従来は、記録の明細を交換する。新しい料金の形が出ると、項目が足りなくなる。');cap(5.5,9.6,'集計にもとづく精算なら、集計の単位さえ合意できれば、精算できる。');for(let i=0;i<3;i++)ev(1.6+i*.5,'tick');for(let i=0;i<3;i++)ev(3.6+i*.8,'no');ev(8,'ok');

// ===== 8 不正と高額利用：記録を待っていては、遅い =====
const ST8=[];for(let i=0;i<=60;i++){const q=i/60*.908;ST8.push([90+q*690,560-330*(q<.2?.08:.08+(q-.2)*1.3)])}
const ST8C=[424,560-330*.45];
function st8cut(p){const pts=[];for(let i=0;i<=40;i++){const q=i/40*.485;pts.push([90+q*690,560-330*(q<.2?.08:.08+(q-.2)*1.3)])}return pts}
scene(12,'不正と高額利用：記録を待っていては、遅い',TAGT,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,.9)),DY=[270,390,510],DL=[['通知を受ける担当'],['判断する担当'],['利用者への連絡を','担当する部門']],DC=[TEAL,GOLD,BLUE];
  axes(90,560,690,330,'時間','利用',a0);line(90,ST8C[1],780,ST8C[1],GOLD,2,{dash:[10,8],a:seg(u,1,1.6)});txt('上限',782,ST8C[1]-14,16,GOLD,{al:'right',w:900,a:seg(u,1,1.6)});
  // 1 回目：見る人がいない
  const c1=seg(u,.8,5.2),dim=seg(u,5.6,6);path(ST8,c1,RED,4,{glow:RED,a:1-.72*dim});
  if(c1>0&&c1<1){const e=along(ST8,c1);circ(e[0],e[1],6,'#fff',{glow:RED})}
  txt('どんどん増える',520,262,20,RED,{w:900,a:seg(u,4.4,5)*(1-dim)});
  // 席
  DY.forEach((y,i)=>{const a=seg(u,.4+i*.15,1+i*.15),pr=seg(u,6+i*.25,6.7+i*.25);stBox(880,y-48,360,96,DC[i],a,pr>.5);
    if(pr<1){circ(925,y-24,16,DIM,{stroke:1,lw:2,a:a*(1-pr),glow:null});x.save();x.globalAlpha*=a*(1-pr);x.setLineDash([5,5]);x.strokeStyle=DIM;x.lineWidth=2;x.beginPath();x.arc(925,y+26,30,Math.PI*1.12,Math.PI*1.88);x.stroke();x.restore();txt('空席',925,y+34,14,DIM,{w:700,a:a*(1-pr)})}
    if(pr>0)person(925,y+8,'',DC[i],pr);
    DL[i].forEach((s,k)=>txt(s,978,y+(DL[i].length>1?-12+k*28:0),DL[i].length>1?19:21,pr>0?INK:DIM,{al:'left',w:900,a}))});
  // 知らせ：1 回目は空席に届く
  const f1=seg(u,3.15,4.0);if(f1>0&&f1<1)packet([ST8C,[880,270]],f1,'',GREEN);
  if(u>=3.15)pill('準リアルタイムの知らせ（NRTRDE）',300,340,GREEN,{a:seg(u,3.15,3.6),size:17});
  const dg=seg(u,4,4.3)*(1-seg(u,5.2,5.6));if(dg>0){ring(880,270,10+(u-4)*22,RED,dg,3)}
  // 2 回目：席が埋まり、知らせが席を渡る
  const c2=seg(u,6.2,7.8);if(c2>0){path(st8cut(),c2,GREEN,4.5,{glow:GREEN});if(c2<1){const e=along(st8cut(),c2);circ(e[0],e[1],6,'#fff',{glow:GREEN})}}
  const f2=seg(u,7.8,8.5);if(f2>0&&f2<1)packet([ST8C,[880,270]],f2,'',GREEN);
  const f3=seg(u,8.7,9.2);if(f3>0&&f3<1)packet([[1215,318],[1215,342]],f3,'',GREEN);const f4=seg(u,9.3,9.8);if(f4>0&&f4<1)packet([[1215,438],[1215,462]],f4,'',GREEN);
  [[8.5,270],[9.2,390],[9.8,510]].forEach(q=>{const k=seg(u,q[0],q[0]+.4);if(k>0)check(1205,q[1]-28,22,GREEN,k)});
  // 上限で止める
  const fl=seg(u,10.1,11),gt_=seg(u,10,10.5);if(fl>0){line(424,ST8C[1],424+(716-424)*fl,ST8C[1],GREEN,5,{glow:GREEN});rr(556,ST8C[1]-30,10,30*gt_,3,{fill:GREEN,a:gt_,glow:GREEN});txt('動作',561,ST8C[1]-42,17,GREEN,{w:900,a:gt_})}
  // 遅れて届く、ふつうの記録
  const rl=seg(u,.6,1.2);txt('ふつうの記録は、あとから届く',800,600,15,DIM,{al:'right',w:700,a:rl});stRoad(90,800,640,DIM,rl*.8,t,1);if(u>.8){const px=130+(u-.8)*34;stCart(px,640,'doc',GOLD,rl*.9)}
  pill('見ていて、はじめて損失が止まる',1060,610,GREEN,{a:seg(u,11,11.6),size:17});stNote(rl)},'tense');
cap(.4,3.6,'高額利用は、記録が届いてから見つけたのでは遅い。');cap(3.8,5.9,'知らせが飛んでも、受ける担当がいなければ、損失は止まらない。');cap(6.1,11.8,'上限と動作を決め、受ける担当、判断する担当、連絡する部門を先に決める。');ev(1,'tick');ev(3.15,'ding');ev(4.1,'no');ev(6.8,'ok');ev(7.8,'ding');ev(8.5,'tick');ev(9.2,'tick');ev(9.8,'tick');ev(10.4,'thud');

// ===== 9 恒久的なローミング：事前に確かめる =====
function stLock(px,py,s,col,open,a=1){x.save();x.globalAlpha*=a;x.fillStyle=col;x.strokeStyle=col;x.lineWidth=s*.16;x.shadowColor=col;x.shadowBlur=10;x.beginPath();x.roundRect(px-s*.42,py-s*.08,s*.84,s*.6,s*.1);x.fill();x.beginPath();if(open){x.moveTo(px-s*.26,py-s*.08);x.lineTo(px-s*.26,py-s*.3);x.arc(px,py-s*.3,s*.26,Math.PI,0);x.lineTo(px+s*.26,py-s*.2)}else x.arc(px,py-s*.1,s*.26,Math.PI,0);x.stroke();x.restore()}
function stDev(px,py,a=1,on=0,k=1.5){x.save();x.translate(px,py);x.scale(k,k);rr(-26,-18,52,36,6,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:3,a:a*(.65+.35*on),glow:on?GREEN:null});line(0,-18,0,-32,GREEN,3,{a});circ(0,-34,3.5,GREEN,{a,glow:GREEN});x.restore()}
scene(10,'恒久的なローミング：事前に確かめる',TAGT,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,.9)),GY=360,G1=590,G2=690,A=u<4.2;
  rr(40,190,470,280,16,{fill:'rgba(127,168,245,.06)',stroke:BLUE,lw:2,dash:[8,8],a:a0});rr(770,190,470,280,16,{fill:'rgba(92,195,199,.06)',stroke:TEAL,lw:2,dash:[8,8],a:a0});
  txt('自国',275,214,22,BLUE,{w:900,a:a0});txt('国外',1005,214,22,TEAL,{w:900,a:a0});
  tower(110,440,150,'',{col:BLUE,a:a0});tower(1170,440,150,'',{col:TEAL,a:a0});
  line(30,410,1250,410,DIM,2,{a:a0*.5,dash:[3,10]});
  // 門
  [[G1,'商務の制約'],[G2,'制度の制約']].forEach((g,i)=>{const gx=g[0];line(gx,236,gx,410,DIM,3,{a:a0});
    let open=0;if(A)open=i===0&&u>1.6?1:0;else open=seg(u,4.6+i*.5,5.2+i*.5);
    const bad=A&&i===1&&u>2.8;stLock(gx,268,40,open>.5?GREEN:bad?RED:GOLD,open>.5,a0);if(open>.5)check(gx,314,24,GREEN,a0*(A?1:open));
    txt(g[1],gx,436,16,GOLD,{w:900,a:a0})});
  // 機器
  let dx,on=0;
  if(A){const m=ease(seg(u,.6,3));dx=230+(665-230)*m;on=u>.8&&u<3.1?1:0}
  else{const m=ease(seg(u,5.8,7.6));dx=230+(1000-230)*m;on=u>7.6?.5+.5*Math.sin(t*5):1}
  const fa=A?(1-seg(u,3.9,4.2)):seg(u,4.2,4.5);stDev(dx,GY,fa*a0,on);
  if(A&&u>3.1){const w=seg(u,3.1,3.5)*(1-seg(u,3.9,4.2));if(w>0){txt('×',G2-26,GY,60,RED,{w:900,a:w,glow:RED});pill('運用を始めてから止まる',640,520,RED,{a:w,size:20})}}
  if(!A){const c=seg(u,4.3,4.9);txt('先に、両方を確かめる',640,176,20,GREEN,{w:900,a:c*(1-seg(u,7.4,7.8))})}
  // 請求の主体
  const b=seg(u,7.2,7.8),sw=ease(seg(u,8,8.9)),a1=a0*(1-sw*.65);
  bank(300,585,'',BLUE,a1);bank(980,585,'',TEAL,a0);txt('いまの請求の主体',300,650,18,INK,{w:900,a:a1});txt('現地の事業者',980,650,18,INK,{w:900,a:a0});
  arrow(390,575,890,575,GOLD,{a:b,lw:4});const fg=seg(u,.6,1.2),tg=300+(980-300)*sw;rr(tg-40,520,80,34,8,{fill:'#1c2431',stroke:GOLD,lw:2.5,a:fg,glow:GOLD});txt('請求',tg,538,18,GOLD,{w:900,a:fg})},'warm');
cap(.5,4.2,'長く国外にとどまる機器は、恒久的なローミングになる。商務と制度の両方に制約がある。');cap(4.4,7,'どちらも事前に確かめないと、運用を始めてから止まる。');cap(7.2,9.7,'請求の側は、現地の事業者への切替で、請求の主体が変わることを見ておく。');ev(.6,'tick');ev(3.1,'no');ev(4.8,'ok');ev(5.3,'ok');ev(8,'whoosh');

// ===== 10 金額が合わないときは、順に突き合わせる =====
scene(11,'金額が合わないときは、順に突き合わせる',TAGT,(u,d,t)=>{bgPlant(t);
  const DX=i=>200+i*293,CY=400,R=78,NM=['① 記録の数','② 時間帯','③ 通貨の換算','④ 料金表の版'],a0=out(seg(u,.3,1));
  const ph1=u<5.0,A1=[.55,-.35,.9,.2];
  for(let i=0;i<3;i++)arrow(DX(i)+R+16,CY,DX(i+1)-R-16,CY,DIM,{a:a0*.6,lw:3,h:10});
  // 凡例
  circ(70,700,6,GOLD,{a:a0});txt('自分の側',84,700,15,DIM,{al:'left',w:700,a:a0});circ(184,700,6,TEAL,{a:a0});txt('相手の側',198,700,15,DIM,{al:'left',w:700,a:a0});
  const st=[0,0,0,0],hl=[0,0,0,0],ang=[[0,0],[0,0],[0,0],[0,0]];
  if(ph1){const f=seg(u,1.4,2.2)*(1-seg(u,4.4,4.9));if(u>1.6){st[3]=2;ang[3]=[A1[3]-.45,A1[3]+.45]}hl[3]=u>1.2?1:0;
    if(f>0){arrow(DX(3),262,DX(3),CY-R-22,RED,{a:f,lw:4});txt('いきなり料金から',DX(3),246,18,RED,{w:900,a:f})}
    const q=seg(u,2.6,3.2)*(1-seg(u,4.4,4.9));if(q>0){[0,1,2].forEach(i=>{const px=DX(i);line(640+(i-1)*70,236,px,CY-R-48,RED,2,{a:q*.6,dash:[5,6]});txt('？',px,CY-R-30,34,RED,{w:900,a:q*(.55+.45*Math.sin(u*9+i))})});pill('原因は、どれ？',640,215,RED,{a:q,size:20})}
  }else{
    const sc=[5.4,6.7,8];
    for(let i=0;i<3;i++){const s=sc[i];hl[i]=(u>=s&&u<s+1.1)?1:0;if(u<s)continue;const k=ease(seg(u,s+.2,s+.9));
      if(i<2){st[i]=u>s+.8?1:0;if(u>s+.15){const base=A1[i];ang[i]=[base,base+.7*(1-k)];st[i]=k>=1?1:3}}
      else{ang[i]=[A1[i]-.35,A1[i]+.35];st[i]=u>s+.3?2:0}}
    if(u>=9)hl[3]=0}
  for(let i=0;i<4;i++){let s=st[i];const dim=(!ph1&&i===3)?1:0,a=a0*(dim?.55:1);
    if(s===3){stDial(DX(i),CY,R,ang[i][0],ang[i][1],0,a,hl[i]);x.save();x.globalAlpha*=a;[ang[i][1],ang[i][0]].forEach((an,j)=>line(DX(i),CY,DX(i)+Math.sin(an)*R*(j?.78:.7),CY-Math.cos(an)*R*(j?.78:.7),j?GOLD:TEAL,5,{glow:j?GOLD:TEAL,blur:8}));x.restore();circ(DX(i),CY,6,INK,{a})}
    else stDial(DX(i),CY,R,ang[i][0],ang[i][1],s,a,hl[i]);
    txt(NM[i],DX(i),CY+R+34,22,s===1?GREEN:s===2?RED:INK,{w:900,a});
    if(s===1)check(DX(i)+R*.62,CY-R*.78,30,GREEN,a);}
  if(!ph1){const o=seg(u,9.2,9.8);if(o>0){txt('差が出た。ここが原因の候補',DX(2),CY+R+72,19,GOLD,{w:900,a:o});txt('前が合ってから見る',DX(3),CY+R+72,17,DIM,{w:700,a:o})}
    const sw=[5.4,6.7,8].map((s,i)=>u>=s&&u<s+1.1?1:0);const ci=sw.indexOf(1);if(ci>=0){const rg=(u-[5.4,6.7,8][ci])*3;ring(DX(ci),CY,R+10+rg*8,TEAL,clamp(1-rg/3),4)}
    pill('前の項目が合っていないまま、次を見ても、原因は切り分けられない',640,632,GREEN,{a:seg(u,9.8,10.4),size:19})}
  stNote(seg(u,1,1.6),'針の角度は説明用のイメージ')},'cool');
cap(.5,4.9,'いきなり料金から見ると、原因の候補は、どこにでもなりうる。');cap(5.2,10.7,'順番は、記録の数、時間帯、通貨の換算、料金表の版。前から順に見て、差が出た所を候補にする。');ev(1.6,'no');ev(2.6,'alarm');ev(6.3,'ok');ev(7.6,'ok');ev(8.4,'ding');

// ===== 11 しめ =====
scene(14,'',TAGT,(u,d,t)=>{endcard(u,t,'金額は、順に突き合わせて合わせる。','事業者間の請求：卸・法人・ローミング')},'bright');
cap(.8,6.5,'相手が違えば、請求の単位が違う。記録とお金は、別の道を通る。');cap(7,12.8,'遅れを見えるようにして、合わないときは、記録の数から順に確かめる。');ev(2,'big');
