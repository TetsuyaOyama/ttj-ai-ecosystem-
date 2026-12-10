const TAGS=['材料と規格',TEAL],TAGF=['事実：公開資料にもとづく',BLUE],TAGD=['体験記と一般の話を分ける',GOLD],TAGN=['つまずきやすい点',RED],TAGE=['体験記',GOLD],TAGM=['事実と、現場の目安',BLUE],TAGG=['一般の話：拾い出し',BLUE];
// ---------- 部品（この作品だけで使う。接頭辞 pz） ----------
const PZM='#8fa0bd',PZBG='#09111f',PZWALL='rgba(217,184,74,.9)';
const pzL=(a,b,k)=>a+(b-a)*k;
const pzK=(u,K)=>{if(u<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++){if(u<K[i+1][0])return K[i][1]+(K[i+1][1]-K[i][1])*ease(seg(u,K[i][0],K[i+1][0]))}return K[K.length-1][1]};
function pzNote(a=1,s='図は説明用のイメージ'){txt(s,1244,704,14,DIM,{al:'right',w:700,a})}
function pzTok(T,px,py,size,a=1){let cx=px;T.forEach(k=>{const w=tw(k[0],size,900);txt(k[0],cx,py,size,k[1],{al:'left',w:900,a});cx+=w})}
// 管の断面。wall は肉厚（px）
function pzRing(cx,cy,R,wall,a=1,fill=PZM){circ(cx,cy,R,fill,{a});circ(cx,cy,Math.max(1,R-wall),PZBG,{a});circ(cx,cy,R,'rgba(245,241,227,.75)',{stroke:1,lw:2.5,a});circ(cx,cy,Math.max(1,R-wall),'rgba(245,241,227,.4)',{stroke:1,lw:1.5,a})}
// 呼び名のゼッケン。k は裏返しの横幅（1→0→1）
function pzBib(px,py,s,col,a=1,k=1){const w=Math.max(88,tw(s,30,900)+34),h=46;x.save();x.translate(px,py);x.scale(Math.max(.03,Math.abs(k)),1);rr(-w/2,-h/2,w,h,9,{fill:'#14203a',stroke:col,lw:3,a,glow:col,blur:10});txt(s,0,2,30,col,{w:900,a});x.restore()}
function pzDim(x1,x2,y,col,a=1,k=1){const m=(x1+x2)/2,h=(x2-x1)/2*k;if(h<1)return;line(m-h,y,m+h,y,col,3,{a});line(m-h,y-9,m-h,y+9,col,3,{a});line(m+h,y-9,m+h,y+9,col,3,{a})}
function pzElbow(px,py,s,col,a=1){x.save();x.globalAlpha*=a;x.lineCap='butt';x.lineJoin='round';const P=()=>{x.beginPath();x.moveTo(px-s,py-s*1.05);x.lineTo(px-s,py);x.arc(px,py,s,Math.PI,Math.PI/2,true);x.lineTo(px+s*1.05,py+s)};x.strokeStyle=col;x.lineWidth=s*.5;P();x.stroke();x.strokeStyle=PZBG;x.lineWidth=s*.22;P();x.stroke();x.restore()}
function pzCrate(px,py,w,h,a=1,open=0){rr(px-w/2,py-h,w,h,5,{fill:'rgba(217,184,74,.2)',stroke:GOLD,lw:2.5,a});line(px-w/2+6,py-h*.45,px+w/2-6,py-h*.45,GOLD,2,{a:a*.55});
  const th=open*1.15,L=w/2;if(open<=0)line(px-w/2,py-h,px+w/2,py-h,GOLD,5,{a});else{line(px-w/2,py-h,px-w/2+Math.cos(th)*L,py-h-Math.sin(th)*L,GOLD,5,{a});line(px+w/2,py-h,px+w/2-Math.cos(th)*L,py-h-Math.sin(th)*L,GOLD,5,{a})}}
function pzSmallCrate(px,py,sz,a=1){rr(px-sz/2,py-sz/2,sz,sz,4,{fill:'rgba(217,184,74,.25)',stroke:GOLD,lw:2.2,a});line(px-sz/2+4,py,px+sz/2-4,py,GOLD,1.8,{a:a*.6})}
// トラック。py は地面、sc は拡大率
function pzTruck(px,py,dir,a=1,load=0,sc=1){x.save();x.translate(px,py);x.scale(dir*sc,sc);rr(-40,-42,58,34,5,{fill:'#14203a',stroke:GOLD,lw:2.5/sc,a});rr(22,-34,28,26,5,{fill:'#14203a',stroke:TEAL,lw:2.5/sc,a});for(const wx of[-22,32]){circ(wx,-6,9,'#05080e',{a});circ(wx,-6,9,DIM,{stroke:1,lw:2/sc,a})}x.restore();
  for(let i=0;i<load;i++)pzSmallCrate(px+dir*(-30+i*28)*sc*.6+dir*(-4),py-42*sc-14,26,a)}
// 火花。cx,cy から右上へ。粒の寿命のおわりに枝分かれ（burst）
function pzSparks(cx,cy,u,n,o){for(let i=0;i<n;i++){const p=((u*o.rate)+rnd(i*1.7+o.seed))%1,th=-(.12+rnd(i+3+o.seed)*.8),v=o.v*(.55+.6*rnd(i+5+o.seed)),tau=p*o.life,tau2=Math.max(0,tau-o.tail);
  const px=cx+Math.cos(th)*v*tau,py=cy+Math.sin(th)*v*tau+.5*o.g*tau*tau,qx=cx+Math.cos(th)*v*tau2,qy=cy+Math.sin(th)*v*tau2+.5*o.g*tau2*tau2,al=(1-seg(p,.72,1))*o.a;
  line(qx,qy,px,py,o.col,o.lw,{a:al,glow:o.glow?o.col:null,blur:10});
  if(o.burst&&p>.5){const k=seg(p,.5,.95),r=6+16*k;for(let j=0;j<5;j++){const an=j*1.2566+rnd(i+j*3)*.8;line(px,py,px+Math.cos(an)*r,py+Math.sin(an)*r,o.col2,1.8,{a:(1-k)*.95*o.a})}}}}
function pzWheel(px,py,u,a=1){circ(px,py,42,'#1c2431',{a});circ(px,py,42,DIM,{stroke:1,lw:3,a});for(let i=0;i<6;i++){const an=u*9+i*1.0472;line(px+Math.cos(an)*10,py+Math.sin(an)*10,px+Math.cos(an)*36,py+Math.sin(an)*36,'rgba(147,160,181,.55)',3,{a})}circ(px,py,7,DIM,{a})}
// 材料の格子（20×10）。クロムは 21 マス＝ 10.5％
const PZ_CR=[...Array(200).keys()].sort((a,b)=>rnd(a*2.3+1)-rnd(b*2.3+1)).slice(0,21),PZ_CRT={};PZ_CR.forEach((v,j)=>PZ_CRT[v]=j);
function pzGrid(ox,oy,cs,a,u,t0=1,dt=.1){for(let i=0;i<200;i++){const c=i%20,r=Math.floor(i/20),j=PZ_CRT[i],on=j===undefined?0:seg(u,t0+j*dt,t0+j*dt+.3);
  rr(ox+c*cs+1.5,oy+r*cs+1.5,cs-3,cs-3,Math.max(2,cs*.14),{fill:mix('#46536c',TEAL,on),a:a*(.75+.25*on),glow:on>.5&&cs>20?TEAL:null,blur:8})}}
// 結晶の板（六角形の粒）。torchX までの頂点に点（dots）
const PZ_R=44,PZ_DX=PZ_R*1.7320508,PZ_DY=PZ_R*1.5;
function pzHexV(cx,cy){const p=[];for(let i=0;i<6;i++){const an=Math.PI/6+i*Math.PI/3;p.push([cx+Math.cos(an)*PZ_R,cy+Math.sin(an)*PZ_R])}return p}
function pzPlate(ox0,oy0,xT,heat,dots,a){for(let r=0;r<4;r++)for(let c=0;c<6;c++){const cx=ox0+c*PZ_DX+(r%2)*PZ_DX/2,cy=oy0+r*PZ_DY,h=xT==null?0:clamp(1-Math.abs(cx-xT)/140)*heat,p=pzHexV(cx,cy);
    x.save();x.globalAlpha*=a;x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();x.fillStyle=`rgba(255,140,60,${h*.28})`;x.fill();x.strokeStyle=mix('#8793a8','#ffb347',h);x.lineWidth=3;x.stroke();x.restore()}
  if(dots&&xT!=null)for(let r=0;r<4;r++)for(let c=0;c<6;c++){const cx=ox0+c*PZ_DX+(r%2)*PZ_DX/2,cy=oy0+r*PZ_DY;pzHexV(cx,cy).forEach(q=>{if(rnd(Math.round(q[0])*.131+Math.round(q[1])*.717)>.3){const k=seg(xT,q[0]-30,q[0]+6);if(k>0)circ(q[0],q[1],6*k,RED,{a:a*k,glow:RED,blur:10})}})}}
function pzTorch(px,a=1){if(a<=0)return;rr(px-12,184,24,34,5,{fill:'#39445c',stroke:DIM,lw:2,a});x.save();x.globalAlpha*=a;x.fillStyle='#ff9a3c';x.shadowColor='#ff9a3c';x.shadowBlur=20;x.beginPath();x.ellipse(px,246,10,26,0,0,7);x.fill();x.shadowBlur=0;x.fillStyle='#fff3c4';x.beginPath();x.ellipse(px,240,4.5,14,0,0,7);x.fill();x.restore()}
// 図面の経路（拾い出し）
const PZ9=[[80,330],[390,330],[390,240],[638,240],[638,330],[824,330]];
function pzElbowSym(px,py,col,a=1,on=0,sc=1){circ(px,py,15*sc,PZBG,{a});circ(px,py,15*sc,col,{stroke:1,lw:3,a,glow:on?col:null,blur:14});x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=3;x.lineCap='round';x.beginPath();x.moveTo(px-6*sc,py-7*sc);x.quadraticCurveTo(px-6*sc,py+5*sc,px+7*sc,py+5*sc);x.stroke();x.restore()}
function pzValveSym(px,py,col,a=1,on=0,sc=1){x.save();x.globalAlpha*=a;x.fillStyle=PZBG;x.strokeStyle=col;x.lineWidth=3;if(on){x.shadowColor=col;x.shadowBlur=14}for(const s of[-1,1]){x.beginPath();x.moveTo(px+s*20*sc,py-15*sc);x.lineTo(px+s*20*sc,py+15*sc);x.lineTo(px,py);x.closePath();x.fill();x.stroke()}x.restore()}

// ===== 1 題 =====
scene(6,'',TAGS,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  title('管のサイズと拾い出し','呼び径とスケジュールを読む',a,{y:250,size:80,k:'配管溶接の講座 第 2 章'});
  [[3.2,'Sch 20'],[3.9,'Sch 40'],[5.5,'Sch 80']].forEach((r,i)=>{const cx=400+i*240,cy=490,R=84,k=ease(seg(u,1.4+i*.5,2.8+i*.5));
    pzRing(cx,cy,R,r[0]*3.3*k+1,a,'#aab8d2');circ(cx,cy,R,GOLD,{stroke:1,lw:3,a:a*.8,glow:GOLD});txt(r[1],cx,cy+R+34,24,GOLD2,{w:900,a:a*k})})},'warm');
cap(.8,5.6,'管の太さを表す呼び径と、厚さを表すスケジュール。そして、材料の拾い出し。');ev(.6,'ding');

// ===== 2 入口：箱を開けたら、一回り小さい（体験記） =====
scene(11,'届いた箱が、一回り小さい',TAGE,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,.9);pill('体験記：新人のころの「材料拾い」',640,192,GOLD,{a:a0,size:21});
  // 伝票と新人
  const aS=out(seg(u,.5,1.3));card(60,236,270,150,GOLD,aS,0);txt('伝票',92,268,24,GOLD,{al:'left',w:900,a:aS});txt('エルボ　○○A',92,314,24,INK,{al:'left',w:700,a:aS});txt('チーズ　○○A',92,352,24,INK,{al:'left',w:700,a:aS});
  person(400,340,'新人',TEAL,aS);const bq=out(seg(u,1.4,2.2))*(1-seg(u,4.8,5.4));if(bq>0){pill('A と B の読み替え？',400,268,RED,{a:bq,size:21});circ(400,292,4,RED,{a:bq});circ(400,302,3,RED,{a:bq})}
  // ベルトコンベアと箱
  const by=520;rr(60,by,640,14,7,{stroke:DIM,lw:2.5,a:a0});for(let i=0;i<14;i++){const px=70+((i*46+u*50)%620);line(px,by+7,px+12,by+7,'rgba(147,160,181,.45)',3,{a:a0})}
  const cxp=pzL(120,560,ease(seg(u,1.4,3.8))),op=seg(u,4.2,5.0);pzCrate(cxp,by,150,104,a0,op);
  // 開けた箱から、小さなエルボが大きな見せ場へ
  const ec=ease(seg(u,5.0,6.4)),ex=pzL(560,990,ec),ey=pzL(430,400,ec)-Math.sin(Math.PI*ec)*70,es=pzL(22,64,ec);
  const aV=out(seg(u,5.4,6.2));card(780,236,440,300,DIM,aV,0);
  if(aV>0){pzElbow(1000,400,86,GOLD,aV*.3);txt('注文の大きさ',1000,516,22,GOLD,{w:900,a:aV*seg(u,6.2,6.8)})}
  if(u>=5.0)pzElbow(ex,ey,es,TEAL,1);
  if(ec>=1){txt('届いた大きさ',1000,262,26,TEAL,{w:900,a:seg(u,6.4,7)});pill('一回り小さい',1000,568,RED,{a:seg(u,6.9,7.5),size:24})}
  // 店を往復するトラック
  const ty=650,N=[[160,'現場'],[660,'ホームセンター'],[1120,'資材屋']];const na=seg(u,7,7.6);line(160,ty-2,1120,ty-2,DIM,3,{a:na,dash:[3,9]});N.forEach(n=>{circ(n[0],ty-2,8,GOLD,{a:na});txt(n[1],n[0],ty+36,20,INK,{w:900,a:na})});
  if(na>0){const K=[[7.2,160],[8.2,660],[8.5,660],[9.4,160],[9.6,160],[10.8,1120]],tx=pzK(u,K),dr=pzK(u+.06,K)>=tx?1:-1;pzTruck(tx,ty-14,dr,na,0,.9)}
  },'warm');
cap(.5,4.6,'箱を開けたら、サイズが一回り小さい。通販でも、ありがちな失敗だ。');cap(4.8,8.4,'ミリの呼び名とインチの呼び名を、頭の中で読みちがえた、という体験記。');cap(8.6,10.8,'朝から、店を往復する羽目になった。');ev(1.4,'whoosh');ev(4.4,'thud');ev(5.2,'whoosh');ev(7,'no');ev(7.4,'tick');

// ===== 3 呼び径 ＝ ゼッケン =====
scene(12,'呼び径 ＝ 管の太さの呼び名',TAGF,(u,d,t)=>{bgPlant(t);
  const S=1.5,BASE=548,P=[[150,'25A',34.0,3.4],[330,'50A',60.5,3.9],[600,'100A',114.3,6.0],[980,'200A',216.3,8.2]];
  line(70,BASE+4,1210,BASE+4,'rgba(147,160,181,.35)',2,{a:seg(u,.3,.9)});
  P.forEach((p,i)=>{const R=p[2]/2*S,cx=p[0],cy=BASE-R,a=out(seg(u,.3+i*.35,1+i*.35)),m=seg(u,2.4+i*1.4,3.4+i*1.4),meas=m>0&&m<1;
    pzRing(cx,cy,R*a,p[3]*S,a);if(meas)circ(cx,cy,R,TEAL,{stroke:1,lw:4,a:.9,glow:TEAL});
    let k=1,s=p[1],col=GOLD;if(i===2){const f=seg(u,9,10.2);if(f>0){k=f<.5?1-2*f:2*f-1;if(f>=.5){s='4B';col=BLUE}}}
    const by=cy-R-32;line(cx,by+23,cx,cy-R+2,col,2,{a:a*.6,dash:[3,4]});pzBib(cx,by,s,col,a,k);
    pzDim(cx-R,cx+R,BASE+28,TEAL,a*seg(u,2.4+i*1.4,2.7+i*1.4),ease(m));
    if(m>0)txt((p[2]*ease(m)).toFixed(1)+' mm',cx,BASE+66,i===3?32:30,TEAL,{w:900,a:seg(u,2.4+i*1.4,2.9+i*1.4)})});
  {const ca=seg(u,6.3,6.9)*(1-seg(u,10.2,10.7));txt('100',215,270,72,GOLD,{w:900,a:ca,glow:GOLD});txt('≠',335,270,72,RED,{w:900,a:ca,glow:RED});txt('114.3',470,270,72,TEAL,{w:900,a:ca,glow:TEAL});txt('番号は、実測ではない',340,330,26,INK,{w:900,a:ca*seg(u,7,7.6)})}
  pill('インチ式の名前もある。10A は 3/8B',640,666,BLUE,{a:seg(u,10.4,11),size:22});
  txt('出典：STPG の寸法表（メーカーの建設用資材ハンドブック 2025 年 9 月改訂版）。大きさは実寸の比',1244,704,13,DIM,{al:'right',w:700,a:seg(u,1,1.6)})},'road');
cap(.5,4.4,'管の太さは、呼び径で呼ぶ。競技のゼッケンのように、25A、50A と番号を付ける。');cap(4.6,8.8,'測ってみると、100A の外径は 114.3 mm。番号とは、一致しない。');cap(9,11.6,'インチ式の B の呼び名もある。10A は 3/8B、100A は 4B。');
for(let i=0;i<4;i++)ev(.6+i*.35,'tick');ev(5.4,'ok');ev(8,'no');ev(9.6,'whoosh');

// ===== 4 スケジュール ＝ 肉厚の選び方（見せ場） =====
scene(14,'スケジュール ＝ 肉厚の選び方',TAGF,(u,d,t)=>{bgPlant(t);
  const R=150,s=R/30.25,CX=270,CY=440,a0=seg(u,.3,.9),X0=540,X1=1230;
  const wall=pzK(u,[[0,3.2],[2.8,3.2],[4.4,3.9],[6,3.9],[7.6,5.5]]),wp=wall*s,gv=pzK(u,[[0,.12],[2.8,.12],[4.4,.5],[6,.5],[7.6,.9]]),sch=u<3.6?0:u<6.8?1:2;
  [['Sch 20',3.2],['Sch 40',3.9],['Sch 80',5.5]].forEach((c,i)=>{const on=i===sch;pill(c[0],640+i*140,214,on?GOLD:DIM,{a:a0*(on?1:.55),size:24,fill:on?'rgba(217,184,74,.25)':null,glow:on?GOLD:null})});
  // 圧力計
  {const gx=1140,gy=246,gr=44,g=gv;x.save();x.globalAlpha*=a0;x.lineWidth=7;x.lineCap='round';x.strokeStyle='#2a3447';x.beginPath();x.arc(gx,gy,gr,Math.PI,2*Math.PI);x.stroke();x.strokeStyle=mix(GREEN,RED,g);x.shadowColor=x.strokeStyle;x.shadowBlur=10;x.beginPath();x.arc(gx,gy,gr,Math.PI,Math.PI+g*Math.PI);x.stroke();x.restore();
    line(gx,gy,gx+Math.cos(Math.PI+g*Math.PI)*(gr-6),gy+Math.sin(Math.PI+g*Math.PI)*(gr-6),INK,4,{a:a0});circ(gx,gy,5,INK,{a:a0});txt('圧力',gx,gy+24,24,INK,{w:900,a:a0})}
  // 断面（外径の点線は動かない）
  circ(CX,CY,R+7,'rgba(92,195,199,.5)',{stroke:1,lw:2,a:a0});pzRing(CX,CY,R,wp,a0,PZWALL);
  txt('肉厚 '+wall.toFixed(1)+' mm',CX,246,30,GOLD,{w:900,a:a0});line(CX,264,CX,CY-R+wp/2,GOLD,2.5,{a:a0});
  const mk=seg(u,1.2,1.9);pzDim(CX-R,CX+R,CY+R+30,TEAL,mk,ease(mk));txt('外径 60.5 mm',CX,CY+R+64,28,TEAL,{w:900,a:seg(u,1.5,2.1)});txt('どの番号でも同じ',CX,CY+R+96,22,TEAL,{w:700,a:seg(u,2.2,2.8)});
  // 横から見た管：壁が内側へ育って、通り道が細くなる
  rr(X0,CY-R,X1-X0,wp,0,{fill:PZWALL,a:a0});rr(X0,CY+R-wp,X1-X0,wp,0,{fill:PZWALL,a:a0});line(X0,CY-R,X1,CY-R,'rgba(245,241,227,.75)',2.5,{a:a0});line(X0,CY+R,X1,CY+R,'rgba(245,241,227,.75)',2.5,{a:a0});line(X0,CY-R+wp,X1,CY-R+wp,'rgba(245,241,227,.45)',1.5,{a:a0});line(X0,CY+R-wp,X1,CY+R-wp,'rgba(245,241,227,.45)',1.5,{a:a0});
  txt('通り道',(X0+X1)/2,CY,34,TEAL,{w:900,a:a0*.55});
  for(let i=0;i<34;i++){const p=((u*.17)+i/34)%1,px=X0+14+p*(X1-X0-28),f=(rnd(i*2.3)*2-1)*.9,py=CY+f*(R-wp-9);circ(px,py,6,TEAL,{a:a0*Math.min(1,p*10,(1-p)*10),glow:TEAL,blur:8})}
  {const len=8+gv*46,pa=a0*(.45+.55*gv);for(let i=0;i<8;i++){const px=X0+70+i*88;for(const sg of[-1,1]){const y1=CY+sg*(R-wp-8),y0=y1-sg*len;arrow(px,y0,px,y1,RED,{a:pa,lw:3.5,h:9})}}}
  // 外径＝肉厚＋内径＋肉厚の帯
  const bw=X1-X0,wb=wall/60.5*bw;rr(X0,656,wb,28,4,{fill:GOLD,a:a0});rr(X0+bw-wb,656,wb,28,4,{fill:GOLD,a:a0});rr(X0+wb,656,bw-2*wb,28,4,{fill:TEAL,a:a0*.9});txt('内径 ＝ 外径 − 肉厚 × 2',X0+bw/2,671,20,'#06101c',{w:900,a:a0});
  pill('外径は同じ。肉厚が内側へ増え、内径が小さくなる',885,614,GOLD,{a:seg(u,9,9.6)*(1-seg(u,11.2,11.8)),size:21});
  pill('圧力が高いほど、厚い管を選ぶ',885,614,GREEN,{a:seg(u,11.8,12.4),size:24});
  pzNote(seg(u,1,1.6),'図は説明用のイメージ（圧力計の針は目安）')},'cool');
cap(.5,3.4,'同じ 50A の管。外径は 60.5 mm で、変わらない。');cap(3.6,8.8,'スケジュールの番号で、肉厚を選ぶ。3.2、3.9、5.5 mm と、内側へ厚くなる。');cap(9,13.6,'番号が大きいほど、内径は小さい。圧力が高いほど、厚い管を選ぶ。');
ev(1.4,'tick');ev(3,'thud');ev(6.2,'thud');ev(9.2,'ok');ev(11.8,'up');

// ===== 5 重さ：壁を帯にのばす =====
scene(14,'1 m あたりの重さの式',TAGF,(u,d,t)=>{bgPlant(t);
  const CX=205,CY=425,RO=100,wl=3.9*RO/30.25,RM=RO-wl/2,L=2*Math.PI*RM,a0=seg(u,.3,.9),k=ease(seg(u,1.4,4.4));
  circ(CX,CY,RO-wl,PZBG,{a:a0*(1-k)});if(k>0){x.save();x.globalAlpha*=a0*.5;x.setLineDash([6,6]);x.strokeStyle=INK;x.lineWidth=1.5;x.beginPath();x.arc(CX,CY,RO,0,7);x.stroke();x.restore()}
  {const P0=[pzL(CX,470,k),pzL(CY-RM,250,k)],kap=(1-k)/RM,N=170,ds=L/N;x.save();x.globalAlpha*=a0;x.strokeStyle=GOLD;x.lineWidth=wl;x.lineJoin='round';x.shadowColor=GOLD;x.shadowBlur=k>0?10:0;x.beginPath();let px=P0[0],py=P0[1],h=0;x.moveTo(px,py);for(let i=0;i<N;i++){h+=kap*ds;px+=Math.cos(h)*ds;py+=Math.sin(h)*ds;x.lineTo(px,py)}x.stroke();x.restore()}
  txt('50A',CX,CY-14,36,INK,{w:900,a:a0});txt('Sch 40',CX,CY+24,26,INK,{w:900,a:a0});
  {const ca=seg(u,.8,1.3)*(1-seg(u,2.4,3));if(ca>0){line(CX-10,CY-RO-14,CX-10,CY-RO+wl+14,RED,4,{a:ca,glow:RED});txt('一か所で切って',CX+30,CY-RO-34,24,RED,{al:'left',w:900,a:ca})}
   const pa=seg(u,2.2,2.8)*(1-seg(u,4.2,4.7));txt('平らにのばす',820,520,34,GOLD2,{w:900,a:pa})}
  pzDim(CX-RO,CX+RO,CY+RO+26,TEAL,a0,1);txt('外径 60.5 mm',CX,CY+RO+58,24,TEAL,{w:900,a:a0});txt('肉厚 3.9 mm',CX,CY+RO+90,24,GOLD,{w:900,a:a0});
  // 帯の説明
  const sa=seg(u,4.4,5.2);txt('肉厚 ＝ 帯の幅',478,214,24,GOLD,{al:'left',w:900,a:sa});line(500,226,500,243,GOLD,2,{a:sa});
  pzDim(470,470+L,292,TEAL,sa,sa);pzTok([['一周ぶんの長さ ＝ （',INK],['外径',TEAL],[' − ',INK],['肉厚',GOLD],['）に比例',INK]],478,332,26,sa);
  // 式と例
  const fa=1-seg(u,10,10.6);if(fa>0){
    txt('1 m あたりの重さ（kg/m）',470,432,24,INK,{al:'left',w:900,a:seg(u,5.8,6.4)*fa});
    pzTok([['＝ 0.02466 × ',INK],['肉厚',GOLD],[' × （',INK],['外径',TEAL],[' − ',INK],['肉厚',GOLD],['）',INK]],470,482,36,seg(u,6.2,7)*fa);
    txt('長さは mm で入れる',470,520,18,DIM,{al:'left',w:700,a:seg(u,7.2,7.8)*fa});
    txt('たとえば 50A・Sch 40',470,566,24,GREEN,{al:'left',w:900,a:seg(u,8,8.6)*fa});
    pzTok([['0.02466 × ',INK],['3.9',GOLD],[' × （',INK],['60.5',TEAL],[' − ',INK],['3.9',GOLD],['）＝ 5.44 kg/m',INK]],470,610,30,seg(u,8.4,9.2)*fa);
    const ck=seg(u,9.4,10);txt('寸法表の 5.44 kg/m と、一致する',470,654,22,GREEN,{al:'left',w:900,a:ck*fa});check(1190,606,28,GREEN,ck*fa)}
  // 3 本の棒の長さ比べ
  const ba=seg(u,10.2,10.8);if(ba>0){txt('同じ 50A でも、肉厚で、1 m の重さが変わる',470,420,26,GOLD2,{al:'left',w:900,a:ba});
    [['Sch 20',4.52,TEAL],['Sch 40',5.44,GOLD],['Sch 80',7.46,RED]].forEach((r,i)=>{const y=486+i*70,g=ease(seg(u,10.6+i*.5,11.8+i*.5)),a=seg(u,10.4+i*.5,11+i*.5);txt(r[0],470,y,26,r[2],{al:'left',w:900,a});rr(580,y-17,r[1]*70*g,34,6,{fill:r[2],a:a*.85,glow:r[2],blur:10});txt((r[1]*g).toFixed(2)+' kg/m',580+r[1]*70*g+14,y,24,INK,{al:'left',w:900,a})})}
  txt('式は、メーカーのカタログの寸法表の備考にある式。学習用の目安で、設計や発注には使えない',1244,704,13,DIM,{al:'right',w:700,a:seg(u,1,1.6)})},'road');
cap(.5,4.6,'管の壁を、平らにのばしてみる。この帯の大きさが、重さのもとになる。');cap(4.8,10,'重さは、肉厚と外径の式で出せる。50A の Sch 40 は 5.44 kg/m。');cap(10.2,13.6,'同じ 50A でも、肉厚が増えるほど、重くなる。');
ev(1.4,'whoosh');ev(6.2,'tick');ev(8.4,'tick');ev(9.4,'ok');ev(10.6,'tick');ev(11.1,'tick');ev(11.6,'tick');

// ===== 6 材料：クロム 10.5％と、火花の見分け =====
scene(12,'炭素鋼とステンレス鋼',TAGM,(u,d,t)=>{bgPlant(t);
  const tr=ease(seg(u,6,7.2)),cs=pzL(34,14,tr),ox=pzL(110,60,tr),oy=pzL(210,192,tr),a0=seg(u,.3,.9);
  if(u<7.4)txt('ステンレス鋼 ＝ 鉄にクロムをまぜた合金',ox+(cs*20)/2,oy-28,26,INK,{w:900,a:a0*(1-seg(u,5.6,6.2))});
  pzGrid(ox,oy,cs,a0,u,1,.1);
  let cnt=0;PZ_CR.forEach((v,j)=>{if(u>=1+j*.1+.15)cnt++});
  const ra=a0*(1-seg(u,5.8,6.6));
  if(ra>0){txt((cnt/200*100).toFixed(1)+'％',1030,290,76,TEAL,{w:900,a:ra,glow:TEAL});txt('クロム（重量比）',1030,226,28,TEAL,{w:900,a:ra*seg(u,1.2,1.8)});txt('以上を加えた合金',1030,350,32,TEAL,{w:900,a:ra*seg(u,3.2,3.8)});
    const ca=ra*seg(u,3.8,4.4);rr(110,560,680*.012,16,2,{fill:GOLD,a:ca});line(110+4,578,110+4,596,GOLD,2,{a:ca});txt('炭素 1.2％以下',110,616,24,GOLD,{al:'left',w:900,a:ca});
    txt('グレーは鉄が中心（ニッケルなどを加えた鋼種もある）',110,660,18,DIM,{al:'left',w:700,a:ra*seg(u,4.4,5)});{const ga=ra*seg(u,4.6,5.2);txt('めっきではなく、',1030,470,26,GREEN,{w:900,a:ga});txt('鋼材そのものの性質で、錆びにくい',1030,508,26,GREEN,{w:900,a:ga})}}
  if(u>=6){const ta=seg(u,6.4,7.2);txt('ステンレス鋼',200,350,24,TEAL,{w:900,a:ta});
    const A=[300,'炭素鋼（鉄）','明るく、枝分かれ',0],B=[830,'ステンレス鋼','暗い赤橙色で、短く少ない',1];
    pill('現場の目安：グラインダーの火花',640,196,GOLD,{a:seg(u,7,7.6),size:22});
    [A,B].forEach((p,i)=>{const X=p[0],aa=seg(u,6.8+i*.3,7.6+i*.3);rr(X-210,548,210,38,6,{fill:i?'#3a4f66':'#4a566e',stroke:PZM,lw:2.5,a:aa});pzWheel(X+8,516,u,aa);
      if(aa>.5){if(i===0)pzSparks(X+48,526,u,46,{rate:.9,seed:0,v:380,g:380,life:1,tail:.07,col:'#FFE9A8',col2:'#FFB347',lw:2.6,burst:1,glow:1,a:1});else pzSparks(X+48,526,u,9,{rate:.7,seed:40,v:250,g:380,life:.8,tail:.06,col:'#c2553a',col2:'#c2553a',lw:2.2,burst:0,glow:0,a:.8})}
      txt(p[1],X-60,626,28,i?TEAL:GOLD2,{w:900,a:aa});txt(p[2],X-60,662,22,INK,{w:700,a:aa})})}
  txt('出典：メーカーの製品解説（2026 年 11 月 21 日確認）。火花は筆者の経験の目安',1244,704,13,DIM,{al:'right',w:700,a:seg(u,1,1.6)})},'cool');
cap(.5,4.2,'ステンレス鋼は、鉄にクロムを重量比で 10.5％以上加えた合金。炭素は 1.2％以下。');cap(4.4,6.8,'めっきではなく、鋼材そのものの性質で、錆びにくい。');cap(7,11.6,'現場の目安は火花。炭素鋼は明るく枝分かれ、ステンレスは暗く短い。');
ev(1,'tick');ev(3.4,'up');ev(6.2,'whoosh');ev(7.6,'press');ev(8.6,'blip');

// ===== 7 ステンレスは、熱に注意 =====
scene(13,'ステンレスは、熱に注意',TAGM,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,.9),OX=215,OY=290,tx=(u0)=>pzL(165,690,seg(u,2.4,6.4)),X1=tx(u),XT=u<2.4?null:X1,hot=u<2.4?0:1-seg(u,6.4,7.6);
  // 温度計
  const TY=v=>545-300*v/1000,lv=pzK(u,[[0,20],[2,20],[2.7,680],[6.4,680],[8,60]]);
  rr(74,TY(1000),22,TY(0)-TY(1000),11,{fill:'#14203a',stroke:INK,lw:2.5,a:a0});rr(74,TY(800),22,TY(550)-TY(800),0,{fill:'rgba(240,117,106,.35)',a:a0});line(66,TY(800),104,TY(800),RED,2,{a:a0});line(66,TY(550),104,TY(550),RED,2,{a:a0});
  txt('800℃',112,TY(800),20,RED,{al:'left',w:900,a:a0});txt('550℃',112,TY(550),20,RED,{al:'left',w:900,a:a0});rr(79,TY(lv),12,TY(0)-TY(lv)+8,6,{fill:lv>540&&lv<810?RED:GOLD,a:a0});circ(85,TY(0)+14,17,lv>540?RED:GOLD,{a:a0});
  // 2 枚の板（同じ炎が通る）
  const L=a0;txt('炭素量を抑えない鋼種',OX+235,566,24,INK,{w:900,a:a0});txt('炭素量を抑えた鋼種',OX+235+530,566,24,INK,{w:900,a:a0});
  pzPlate(OX,OY,XT,hot,1,a0);pzPlate(OX+530,OY,XT==null?null:XT+530,hot,0,a0);
  if(u<2.4)txt('結晶の粒（線が、粒の境目）',OX+235,226,22,DIM,{w:700,a:seg(u,.6,1.2)*(1-seg(u,1.8,2.3))});
  if(u>=2.2&&u<7){const ta=seg(u,2.2,2.6)*(1-seg(u,6.6,7));pzTorch(X1,ta);pzTorch(X1+530,ta)}
  pill('結晶の境目に、クロムの炭化物が出る',OX+235,606,RED,{a:seg(u,4,4.6),size:21});
  // 腐食が、境目の線をたどる
  const COR=[];for(let c=0;c<6;c++){const cx=OX+c*PZ_DX;COR.push([cx-PZ_DX/2,OY+2*PZ_DY-PZ_R/2],[cx,OY+2*PZ_DY-PZ_R]);if(c===5)COR.push([cx+PZ_DX/2,OY+2*PZ_DY-PZ_R/2])}
  const cp=seg(u,7.6,10.4);if(cp>0){path(COR,cp,'#7a3319',12,{a:a0});path(COR,cp,'#c4572b',5,{a:a0*.95});const q=along(COR,cp);circ(q[0],q[1],8,'#e0743a',{a:cp<1?1:0,glow:'#e0743a',blur:16})}
  pill('そこから腐食が進む（鋭敏化）',OX+235,648,RED,{a:seg(u,8.2,8.8),size:21});
  const gk=seg(u,9,9.6);check(OX+530+235,OY+PZ_DY*1.5,56,GREEN,gk);pill('対策：炭素量を抑えた鋼種',OX+235+530,606,GREEN,{a:seg(u,9.4,10),size:22});
  pill('この「熱の入れすぎに注意」は、第 5 章の溶接入熱につながる',640,192,GOLD,{a:seg(u,10.8,11.4),size:20});
  txt('図は説明用のイメージ。出典：業界資料（発行者・年の記載なし）。起きることがある、という話',1244,704,13,DIM,{al:'right',w:700,a:seg(u,1,1.6)})},'tense');
cap(.5,4.2,'ステンレス鋼は、溶接で熱を加えるときに注意が要る。');cap(4.4,7.6,'550〜800℃に熱すると、結晶の境目にクロムの炭化物が出る。');cap(7.8,12.6,'そこから腐食が進む鋭敏化が、起きることがある。対策は、炭素量を抑えた鋼種。');
ev(2.4,'whoosh');ev(4,'alarm');ev(8,'no');ev(9.4,'ok');ev(10.8,'tick');

// ===== 8 「ひろい」は、2 つある =====
scene(8,'「ひろい」は、2 つある',TAGD,(u,d,t)=>{bgPlant(t);x.save();x.translate(0,30);
  const a0=seg(u,.3,.9);pill('材料拾い（体験記の言葉）',330,200,GREEN,{a:a0,size:22});pill('拾い出し（一般の話）',950,200,BLUE,{a:a0,size:22});
  // 左：置き場から、トラックへ
  line(60,470,590,470,DIM,2.5,{a:a0});line(70,420,250,420,DIM,4,{a:a0});line(80,420,80,470,DIM,3,{a:a0});line(240,420,240,470,DIM,3,{a:a0});txt('置き場',160,500,22,INK,{w:900,a:a0});
  let load=0;for(let i=0;i<3;i++){const tk=seg(u,1.2+i*1.0,2.1+i*1.0);if(tk>=1)load++;else{const sx=110+i*48,sy=398,ex=410+i*30,ey=368;const q=ease(tk),px=pzL(sx,ex,q),py=pzL(sy,ey,q)-Math.sin(Math.PI*q)*90;pzSmallCrate(px,py,28,a0)}}
  pzTruck(470,470,1,a0,load,1.6);
  // 右：図面をなぞって、数える
  rr(690,250,520,330,10,{fill:'rgba(243,234,210,.06)',stroke:DIM,lw:2.5,a:a0});const R8=[[740,450],[890,450],[890,360],[1030,360],[1030,450],[1160,450]];
  path(R8,seg(u,.8,1.4),PZM,12,{a:a0});path(R8,seg(u,.8,1.4),PZBG,5,{a:a0});
  const pp=seg(u,2.2,6),q=along(R8,ease(pp));if(pp>0&&pp<1){circ(q[0],q[1],9,GOLD,{glow:GOLD,blur:20});circ(q[0],q[1],4,'#fff')}
  [[890,450],[890,360],[1030,360],[1030,450]].forEach((c,i)=>{const k=seg(u,2.8+i*.9,3.3+i*.9);if(k>0){circ(c[0],c[1],17,GREEN,{stroke:1,lw:3,a:k});txt(String(i+1),c[0]+(i%2?24:-26),c[1]+(i<1||i>2?24:-24),24,GREEN,{w:900,a:k})}});
  txt('≠',640,380,72,GOLD,{w:900,a:seg(u,5.4,6),glow:GOLD});
  x.restore();pill('集めて、積み込む',330,640,GREEN,{a:seg(u,5,5.6),size:26});pill('見て、数える',950,640,BLUE,{a:seg(u,5.4,6),size:26});pill('別の作業',616,560,GOLD,{a:seg(u,6,6.6),size:24})},'bright');
cap(.5,4.4,'体験記の「材料拾い」は、置き場で材料を集めて、積み込む作業。');cap(4.6,7.6,'図面から必要な数を数えるのは、別の作業。拾い出しと呼ぶ。');ev(1.6,'tick');ev(2.6,'thud');ev(3.6,'thud');ev(5.6,'ding');

// ===== 9 拾い出し：長さを積んで本数、記号を数える =====
scene(13,'拾い出しの考え方',TAGG,(u,d,t)=>{bgPlant(t);
  const dist=ease(seg(u,1.2,4.4))*924,Lall=924,fx=1-seg(u,7.2,7.8),BY=420,SY=540;
  path(PZ9,seg(u,.3,1.2),PZM,14,{a:1});path(PZ9,seg(u,.3,1.2),PZBG,6,{a:1});
  [[235,296,'5 m',TEAL,310/Lall],[514,206,'4 m',GOLD,648/Lall],[731,296,'3 m',BLUE,1]].forEach(r=>{txt(r[2],r[0],r[1],32,r[3],{w:900,a:seg(dist/Lall,r[4]-.04,r[4])*fx})});
  const wA=clamp(dist,0,310),wB=clamp(dist-400,0,248),wC=clamp(dist-738,0,186);
  if(fx>0){rr(80,BY-15,wA,30,3,{fill:TEAL,a:.9*fx});rr(390,BY-15,wB,30,3,{fill:GOLD,a:.9*fx});rr(638,BY-15,wC,30,3,{fill:BLUE,a:.9*fx});
    txt('合計 12 m',452,BY+50,32,INK,{w:900,a:seg(u,4.3,4.9)*fx});
    const cu=seg(u,4.6,5.2);[328,576].forEach(cx=>line(cx,BY-28,cx,BY+20,RED,3,{a:cu*fx,dash:[6,4]}));
    for(let i=0;i<3;i++){const k=ease(seg(u,5.2+i*.35,6+i*.35));rr(80+i*252,pzL(BY-15,SY-15,k),248,30,3,{fill:[TEAL,GOLD,BLUE][i],a:.9*k*fx});txt('4 m',80+i*252+124,pzL(BY,SY,k),22,'#06101c',{w:900,a:k*fx})}
    const m4=seg(u,6.4,7);rr(80+3*252,SY-15,248,30,3,{stroke:GOLD,lw:2.5,dash:[8,5],a:m4*fx});txt('余り・切り代',80+3*252+124,SY,22,GOLD,{w:900,a:m4*fx});
    txt('12 m ÷ 1 本 4 m ＝ 3 本',1040,284,34,GOLD2,{w:900,a:seg(u,5.6,6.2)*fx});txt('少し多めに数えて、4 本',1040,340,32,GOLD,{w:900,a:seg(u,6.6,7.2)*fx})}
  // 記号を 1 つずつ数える
  const F=[[390,330,'e'],[390,240,'e'],[514,240,'v'],[638,240,'e'],[638,330,'e']];
  const sa=seg(u,7.2,7.8);F.forEach(f=>{if(f[2]==='e')pzElbowSym(f[0],f[1],BLUE,sa,0,1.35);else pzValveSym(f[0],f[1],RED,sa,0,1.35)});
  const CNT=[[0,7.8,1],[1,8.4,2],[3,9.4,3],[4,10,4]];CNT.forEach(c=>{const f=F[c[0]],k=seg(u,c[1],c[1]+.4);if(k>0){circ(f[0],f[1],29,GREEN,{stroke:1,lw:3.5,a:k,glow:GREEN});const up=c[0]===1||c[0]===3;txt(String(c[2]),f[0]+(up?0:40),f[1]+(up?-44:36),32,GREEN,{w:900,a:k})}});
  const fp=pzK(u,[[7.6,0],[8,0],[8.4,1],[8.9,2],[9.4,3],[9.9,4]]);if(u>7.6&&u<10.8){const a=Math.floor(fp),b=Math.min(4,a+1),k=fp-a,px=pzL(F[a][0],F[b][0],k),py=pzL(F[a][1],F[b][1],k);circ(px,py-58,9,GOLD,{glow:GOLD,blur:16,a:seg(u,7.6,8)*(1-seg(u,10.4,10.8))})}
  txt('数えた：4 つ',1040,300,40,GREEN,{w:900,a:seg(u,10.2,10.8)});txt('図面にあるのは：5 つ',1040,356,40,INK,{w:900,a:seg(u,10.6,11.2)});
  // 数えた材料が届いて、組み立てて、止まる
  const tr=seg(u,10.6,11.2);if(tr>0){rr(440,500,400,76,12,{fill:'rgba(8,16,30,.9)',stroke:GOLD,lw:2.5,a:tr});for(let i=0;i<4;i++){const fl=seg(u,11.2+i*.4,11.7+i*.4);if(fl<1)pzElbow(490+i*100,540,16,GOLD,tr)}txt('数えた材料',640,482,26,GOLD2,{w:900,a:tr})}
  [[0,11.2],[1,11.6],[3,12],[4,12.4]].forEach((fl,i)=>{const f=F[fl[0]],k=seg(u,fl[1],fl[1]+.5);if(k>0&&k<1){const px=pzL(490+i*100,f[0],ease(k)),py=pzL(540,f[1],ease(k))-Math.sin(Math.PI*k)*50;pzElbow(px,py,16,GOLD,1)}if(k>=1)circ(f[0],f[1],24,GOLD,{a:.9,glow:GOLD,blur:12})});
  const st=seg(u,12.2,12.8);if(st>0){const f=F[2];circ(f[0],f[1],44,RED,{stroke:1,lw:4,a:st*(.6+.4*Math.sin(u*14)),glow:RED});banner('1 つ足りない。作業が止まる',RED,st,640,30)}
  pzNote(seg(u,1,1.6),'数字は説明用のイメージ（長さも、1 本の長さも仮定）')},'warm');
cap(.5,4.8,'管は、図面の長さを合計して、1 本の長さで割る。');cap(5,7.2,'切り代や余りが出るので、少し多めに数える。');cap(7.4,12.8,'継手やバルブは、記号を 1 つずつ数える。数え間違えると、作業が止まる。');
ev(1.4,'tick');ev(4.7,'tick');ev(5.6,'thud');ev(6.5,'ding');ev(7.8,'blip');ev(8.4,'blip');ev(9.4,'blip');ev(10,'blip');ev(12.2,'no');

// ===== 10 つまずきやすい 3 つの点 =====
scene(10,'つまずきやすい 3 つの点',TAGN,(u,d,t)=>{bgPlant(t);
  const C=[['呼び径の数字は','外径ではない','100A の外径は 114.3 mm',50],['番号が大きくても','外径は同じ','肉厚が増え、内径が小さくなる',445],['表にない','組み合わせがある','25A の Sch 20 のように',840]];
  C.forEach((c,i)=>{const X=c[3],a=out(seg(u,.5+i*2,1.2+i*2)),cx=X+195;card(X,190,390,380,RED,a,0);
    txt(c[0],cx,440,28,INK,{w:900,a});txt(c[1],cx,480,30,RED,{w:900,a});txt(c[2],cx,534,24,GOLD2,{w:700,a});
    ring(X+362,218,20,RED,a);line(X+352,208,X+372,228,RED,4,{a});line(X+372,208,X+352,228,RED,4,{a});
    const m=seg(u,1+i*2,1.8+i*2);
    if(i===0){pzBib(X+105,296,'100A',GOLD,a);txt('≠',X+190,296,56,RED,{w:900,a:a*m,glow:RED});const R=48;pzRing(X+300,296,R,7,a);pzDim(X+300-R,X+300+R,296+R+20,TEAL,a*m,m);txt('114.3 mm',X+300,296+R+52,24,TEAL,{w:900,a:a*m})}
    if(i===1){[[3.2,'Sch 20'],[3.9,'Sch 40'],[5.5,'Sch 80']].forEach((r,j)=>{const rx=X+78+j*116,w=r[0]*(54/30.25)*1.0;pzRing(rx,320,54,r[0]*3.4*m+1,a,PZWALL);circ(rx,320,54,TEAL,{stroke:1,lw:2,a:a*.9});txt(r[1],rx,320+54+30,22,GOLD2,{w:900,a})})}
    if(i===2){const gx=X+60,gy=270,cw=100,ch=44;['Sch 20','Sch 40','Sch 80'].forEach((h,j)=>txt(h,gx+90+j*cw,gy-8,21,GOLD2,{w:900,a}));
      [['25A',['なし','3.4','4.5']],['50A',['3.2','3.9','5.5']]].forEach((r,j)=>{txt(r[0],gx+10,gy+34+j*ch,22,INK,{al:'left',w:900,a});r[1].forEach((v,k)=>{const bad=v==='なし',px=gx+40+k*cw+10,py=gy+14+j*ch;rr(px+4,py,cw-10,ch-8,6,{fill:bad?`rgba(240,117,106,${.15+.15*Math.sin(u*6)})`:'rgba(8,16,30,.9)',stroke:bad?RED:DIM,lw:bad?3:1.8,a:a*(bad?1:.9),glow:bad?RED:null});txt(v,px+cw/2-1,py+(ch-8)/2+1,bad?22:20,bad?RED:INK,{w:900,a})})})}});
  pill('図面と現物を並べて、指差し確認',640,612,GREEN,{a:seg(u,6.8,7.4),size:24});pill('設計や発注では、最新の規格票を見る',640,664,GOLD,{a:seg(u,7.8,8.4),size:24})},'tense');
cap(.5,5,'呼び径は外径ではない。番号が大きいと、外径でなく肉厚が増える。');cap(5.2,9.6,'表にない組み合わせもある。最後は、図面と現物の指差し確認。');ev(.8,'no');ev(2.8,'no');ev(4.8,'no');ev(6.8,'ok');

// ===== 11 終 =====
scene(7,'',TAGS,(u,d,t)=>{endcard(u,t,'呼び径とスケジュールで、管の寸法を読む。','管のサイズと拾い出し')},'bright');
cap(.8,6.5,'寸法を読めれば、必要な材料を数えられる。数え間違いは、作業を止める。');ev(2,'big');
