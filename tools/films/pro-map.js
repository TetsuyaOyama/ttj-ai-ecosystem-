const TAGP=['THE VETERAN\'S MAP',GOLD];
// ---------- 台本内の小さな部品（pm 接頭辞）----------
// 文字が幅に収まるよう、大きさを下げて描く
function pmFit(s,px,py,maxw,size,col,o={}){let z=size;while(z>12&&tw(s,z,o.w||700)>maxw)z-=1;txt(s,px,py,z,col,o)}
function pmNote(a=1){txt('図は説明用のイメージ',1244,700,14,DIM,{al:'right',w:700,a})}
function pmKey(u,K){if(u<=K[0][0])return[K[0][1],K[0][2]||0];for(let i=0;i<K.length-1;i++){if(u<K[i+1][0]){const f=ease(seg(u,K[i][0],K[i+1][0]));return[K[i][1]+(K[i+1][1]-K[i][1])*f,(K[i][2]||0)+((K[i+1][2]||0)-(K[i][2]||0))*f]}}const L=K[K.length-1];return[L[1],L[2]||0]}
function pmPoly(pts,o={}){x.save();x.globalAlpha*=(o.a??1);x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();if(o.glow){x.shadowColor=o.glow;x.shadowBlur=o.blur||14}if(o.fill){x.fillStyle=o.fill;x.fill()}if(o.stroke){x.shadowBlur=o.glow?(o.blur||14):0;x.strokeStyle=o.stroke;x.lineWidth=o.lw||2;if(o.dash)x.setLineDash(o.dash);x.stroke()}x.restore()}
function pmHex(px,py,r,o={}){const P=[];for(let i=0;i<6;i++){const q=Math.PI/3*i+Math.PI/6;P.push([px+Math.cos(q)*r,py+Math.sin(q)*r])}pmPoly(P,o)}
function pmTri(px,py,r,o={}){pmPoly([[px,py-r],[px+r*.95,py+r*.7],[px-r*.95,py+r*.7]],o)}
function pmDashRing(px,py,r,col,a=1,lw=3,dash=[9,8]){x.save();x.globalAlpha*=a;x.setLineDash(dash);x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.arc(px,py,r,0,7);x.stroke();x.restore()}
function pmSector(cx,cy,r0,r1,ang,span,o={}){x.save();x.globalAlpha*=(o.a??1);x.beginPath();x.arc(cx,cy,r1,ang-span/2,ang+span/2);x.arc(cx,cy,r0,ang+span/2,ang-span/2,true);x.closePath();if(o.glow){x.shadowColor=o.glow;x.shadowBlur=o.blur||14}if(o.fill){x.fillStyle=o.fill;x.fill()}if(o.stroke){x.shadowBlur=0;x.strokeStyle=o.stroke;x.lineWidth=o.lw||2;if(o.dash)x.setLineDash(o.dash);x.stroke()}x.restore()}
// 押印。k 0→1 で、大きく落ちてきて定着する
function pmStamp(px,py,s,col,k){if(k<=0)return;const sc=1+(1-out(k))*.9;x.save();x.translate(px,py);x.rotate(-.1);x.scale(sc,sc);x.globalAlpha*=clamp(k*3);const w=tw(s,28,900)+36;x.beginPath();x.roundRect(-w/2,-28,w,56,8);x.fillStyle='rgba(8,16,30,.94)';x.fill();x.strokeStyle=col;x.lineWidth=4;x.shadowColor=col;x.shadowBlur=12;x.stroke();x.shadowBlur=0;x.fillStyle=col;x.font=`900 28px ${FONT}`;x.textAlign='center';x.textBaseline='middle';x.fillText(s,0,2);x.restore()}
function pmPhone(px,py,a=1,on=0,col=TEAL){rr(px-28,py-50,56,100,12,{fill:'rgba(8,16,30,.95)',stroke:on>.5?col:DIM,lw:3,a,glow:on>.5?col:null});rr(px-20,py-38,40,68,4,{fill:on>.5?'#10303a':'#111c30',a});circ(px,py+42,3.5,on>.5?col:DIM,{a})}
function pmSig(px,py,t,col,a=1){for(let i=0;i<3;i++){const p=((t*.7)+i/3)%1;x.save();x.globalAlpha*=a*(1-p);x.strokeStyle=col;x.lineWidth=3;x.shadowColor=col;x.shadowBlur=8;x.beginPath();x.arc(px,py-58,12+p*36,-Math.PI*.85,-Math.PI*.15);x.stroke();x.restore()}}
function pmLamp(px,py,label,on,col,a=1,sz=17){const k=clamp(on);circ(px,py,12,mix('#2a3447',col,k),{a,glow:k>.5?col:null,blur:16});circ(px,py,12,'rgba(255,255,255,.3)',{stroke:1,lw:1.5,a});txt(label,px+22,py+1,sz,k>.5?col:DIM,{al:'left',w:900,a})}
function pmMeter(px,py,r,ang,run,a=1,ringCol){const c=run?GOLD:DIM,rc=ringCol||c;circ(px,py,r,'rgba(8,16,30,.95)',{a});circ(px,py,r,rc,{stroke:1,lw:3,a,glow:run||ringCol?rc:null,blur:14});
  for(let i=0;i<12;i++){const q=i/12*Math.PI*2;line(px+Math.cos(q)*r*.78,py+Math.sin(q)*r*.78,px+Math.cos(q)*r*.92,py+Math.sin(q)*r*.92,c,2,{a:a*.8})}
  line(px,py,px+Math.cos(ang)*r*.7,py+Math.sin(ang)*r*.7,run?GOLD2:DIM,4,{a});circ(px,py,5,run?GOLD2:DIM,{a});txt('請求',px,py+r*.5,Math.round(r*.26),c,{w:900,a:a*.9})}
function pmCoins(px,py,u,a=1){for(let i=0;i<3;i++){const p=((u*.7)+i/3)%1;circ(px+(i-1)*20,py-p*40,7,GOLD,{a:a*(1-p),glow:GOLD,blur:10})}}
// 飛んでいく札。L=[開始,終了,x0,y0,x1,y1,弧の高さ]
function pmLeg(L,u){const f=ease(seg(u,L[0],L[1]));return[L[2]+(L[4]-L[2])*f,L[3]+(L[5]-L[3])*f-Math.sin(Math.PI*f)*L[6]]}
function pmLegsPos(LS,u){let p=[LS[0][2],LS[0][3]];for(const L of LS){if(u>=L[0])p=pmLeg(L,u)}return p}

// 1 題（現行のまま）
scene(6,'',TAGP,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  const C=[TEAL,BLUE,GOLD,GREEN];
  for(let i=0;i<4;i++){const k=out(seg(u,.7+i*.25,1.4+i*.25));rr(380,300+i*52,520,40,10,{fill:'rgba(8,16,30,.9)',stroke:C[i],lw:3,a:k})}
  for(let i=0;i<3;i++){const k=seg(u,2.4+i*.3,3+i*.3);circ(640,340+i*52+26,7+Math.sin(t*4+i)*1.5,RED,{glow:RED,a:k})}
  title('ベテランの地図','4つの面と、部門のつなぎ目',a,{y:170,size:84,k:'THE VETERAN\'S MAP'})},'deep');
cap(1,5.6,'網は正しいのに、請求が合わない。事故は、面と面のつなぎ目で起きる。その地図を描こう。');ev(.6,'ding');ev(2.6,'tick');

// 2 入口：問い合わせ票が、網と請求のあいだを往復する
scene(9,'網は正しい。請求も正しい。それでも合わない',TAGP,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.2,.9)),gp=seg(u,5.6,6.4);
  rr(445,225,390,270,18,{stroke:mix(DIM,RED,gp),lw:3,dash:[10,8],a:a0,fill:gp>0?'rgba(240,117,106,'+(.09*gp)+')':null});
  [[250,'網の担当',TEAL],[1030,'請求の担当',GOLD]].forEach(q=>{person(q[0],345,q[1],q[2],a0);rr(q[0]-115,415,230,40,10,{fill:'rgba(8,16,30,.95)',stroke:q[2],lw:2.5,a:a0})});
  // 利用者のスマホと、合わない請求書
  pmPhone(470,610,a0,0,DIM);rr(780,562,72,96,6,{fill:'rgba(8,16,30,.95)',stroke:INK,lw:2.5,a:a0});[0,1,2].forEach(i=>line(792,582+i*16,840,582+i*16,DIM,3,{a:a0}));txt('請求',816,640,15,GOLD,{w:900,a:a0});txt('≠',816,606,40,RED,{w:900,a:seg(u,.3,.9),glow:RED});
  const LS=[[.6,1.4,640,585,330,430,70],[2.2,3.0,330,430,950,430,130],[3.9,4.7,950,430,330,430,130],[5.3,6.0,330,430,950,430,130],[6.5,7.2,950,430,640,440,50]];
  // 軌跡
  LS.forEach(L=>{const f=seg(u,L[0],L[1]);if(f<=0)return;for(let k=0;k<=14;k++){const q=k/14;if(q>f)break;circ(L[2]+(L[4]-L[2])*q,L[3]+(L[5]-L[3])*q-Math.sin(Math.PI*q)*L[6],3,DIM,{a:.55})}});
  // 押印と、往復のたびの確認
  pmStamp(250,262,'網は正しい',TEAL,seg(u,1.5,1.9));pmStamp(1030,262,'請求は正しい',GOLD,seg(u,3.1,3.5));
  [[4.7,250,TEAL],[6.0,1030,GOLD]].forEach(r=>{const k=seg(u,r[0],r[0]+.7);if(k>0&&k<1)ring(r[1],345,50+k*70,r[2],1-k,3)});
  // あいだ
  txt('どちらの持ち場でもない',640,265,25,RED,{w:900,a:gp});txt('？',640,350,110,RED,{w:900,a:seg(u,6.4,7),glow:RED});
  const tk=pmLegsPos(LS,u),ta=seg(u,.2,.6);rr(tk[0]-95,tk[1]-27,190,54,10,{fill:'rgba(8,16,30,.97)',stroke:INK,lw:3,a:ta,glow:GOLD,blur:14});txt('請求が合わない',tk[0],tk[1]+1,22,GOLD2,{w:900,a:ta})},'tense');
cap(.4,5.2,'請求が合わない、と問い合わせが来る。網も請求も、自分は正しいと答える。');cap(5.4,8.6,'原因は、どちらの持ち場でもない、あいだにある。');ev(.7,'whoosh');ev(1.5,'press');ev(3.1,'press');ev(4.8,'tick');ev(6.1,'tick');ev(6.9,'no');

// 3 4 つの面：下から板が積まれ、板ごとに別の動きがある
scene(11,'4つの面と、面をまたぐ場所',TAGP,(u,d,t)=>{bgPlant(t);
  const L=330,R=1090,sk=64,h=76;
  const P=[['業務面',['受注・回線管理・請求','（BSS）'],GREEN,190],['管理面',['設定と監視','（OSS）'],GOLD,302],['制御面',['接続や移動の手続き','（シグナリング）'],BLUE,414],['ユーザー面',['利用者のデータそのものが流れる'],TEAL,526]];
  const xs=L+sk/2+46,xe=R+sk/2-64;
  P.forEach((p,i)=>{const ta=.3+(3-i)*1.1,a=out(seg(u,ta,ta+.6)),y=p[3],c=p[2];if(a<=0)return;const yo=(1-a)*-34;x.save();x.translate(0,yo);
    pmPoly([[L+sk,y],[R+sk,y],[R,y+h],[L,y+h]],{fill:'rgba(8,16,30,.92)',stroke:c,lw:3,a,glow:c});
    txt(p[0],40,y+24,32,c,{al:'left',w:900,a});p[1].forEach((s,k)=>txt(s,40,y+50+k*18,15,INK,{al:'left',w:700,a}));
    const cy=y+h/2;
    if(i===3){for(let k=0;k<10;k++){const px=xs+((t*.22+k/10)%1)*(xe-xs);circ(px,cy,6,TEAL,{a,glow:TEAL,blur:10})}}
    if(i===2){circ(xs,cy,11,BLUE,{stroke:1,lw:3,a});circ(xe,cy,11,BLUE,{stroke:1,lw:3,a});const ph=(t*.55)%2,f=ph<1?ph:2-ph,px=xs+(xe-xs)*ease(f),px2=xs+(xe-xs)*ease(1-f);circ(px,cy-9,6,BLUE,{a,glow:BLUE});circ(px2,cy+9,6,GOLD2,{a:a*.8,glow:GOLD2})}
    if(i===1){for(let k=0;k<12;k++){const hh=10+30*(.5+.5*Math.sin(t*2.3+k*1.3));rr(xs+20+k*45,y+h-14-hh,16,hh,3,{fill:GOLD,a:a*.85})}}
    if(i===0){const idx=Math.floor((t*1.1)%3);[0,1,2].forEach(k=>{const dx=xs+90+k*250,on=idx===k;rr(dx-24,cy-30,48,60,6,{fill:on?'rgba(143,211,166,.25)':'rgba(8,16,30,.95)',stroke:GREEN,lw:on?3.5:2.5,a,glow:on?GREEN:null});[0,1,2].forEach(m=>line(dx-14,cy-16+m*14,dx+14,cy-16+m*14,on?GREEN:DIM,3,{a}));if(k<2)arrow(dx+36,cy,dx+214,cy,DIM,{a:a*.7,lw:2.5,h:9});if(k===2)circ(dx+58,cy,13,GOLD,{a:a*(on?1:.35),glow:on?GOLD:null})})}
    const ck=seg(u,5.4+(3-i)*.25,5.9+(3-i)*.25);if(ck>0)check(R+sk/2-24,cy,26,GREEN,ck);
    x.restore()});
  // 面と面のつなぎ目
  const SX=[560,780,980];
  for(let i=0;i<3;i++){const y0=P[i][3]+h,y1=P[i+1][3],a=seg(u,6+i*.3,6.6+i*.3),bad=seg(u,7.2+i*.45,7.8+i*.45);if(a<=0)continue;const c=mix('#93A0B5','#F0756A',bad);
    line(SX[i],y0+2,SX[i],y1-2,c,3,{a,dash:[4,5]});circ(SX[i],y0+2,6,c,{a});circ(SX[i],y1-2,6,c,{a});
    if(bad>0){const k=seg(u,7.4+i*.45,8.2+i*.45);circ(SX[i],(y0+y1)/2,10+k*26,RED,{stroke:1,lw:3,a:(1-k)*bad,glow:RED});{const cy=(y0+y1)/2;line(SX[i]-13,cy-13,SX[i]+13,cy+13,RED,6,{a:bad,glow:RED});line(SX[i]+13,cy-13,SX[i]-13,cy+13,RED,6,{a:bad,glow:RED})}}}
  // 虫めがね：最初に聞く問い
  const mz=seg(u,8.8,9.2);if(mz>0){const m=pmKey(u,[[8.8,SX[0],P[0][3]+h+18],[9.5,SX[1],P[1][3]+h+18],[10.2,SX[2],P[2][3]+h+18]]);circ(m[0],m[1],30,GOLD,{stroke:1,lw:4,a:mz,glow:GOLD});line(m[0]+22,m[1]+22,m[0]+44,m[1]+44,GOLD,6,{a:mz})}
  pill('最初に聞く：どの面とどの面のあいだか',640,650,GOLD,{a:seg(u,8.4,9),size:23})},'cool');
cap(.4,5.2,'通信事業は、4つの面で考える。下から、データ、手続き、設定と監視、業務。');cap(5.4,8.6,'各部門は自分の面ではよく設計する。ただ、課題と障害は面のあいだで起きる。');cap(8.8,10.8,'最初に聞く。どの面とどの面のあいだか。');for(let i=0;i<4;i++)ev(.4+i*1.1,'tick');ev(7.4,'alarm');ev(9,'ping');

// 4 1 本の回線の情報は、1 か所にない：輪が 6 つに割れて飛ぶ
const PMB=[[215,226,'加入者データベース','4G：HSS ／ 5G：UDM・UDR',TEAL,-150,1],[640,226,'ポリシーの装置','PCRF ／ PCF',TEAL,-90,1.5],[1065,226,'課金の装置','OCS ／ CHF',TEAL,-30,2],[1065,556,'eSIM の管理サーバー','',BLUE,30,5.4],[640,556,'SIM の台帳','ICCID・IMSI・鍵の対応',GOLD,90,4.9],[215,556,'回線管理の台帳','BSS 側',GREEN,150,4.4]];
scene(11,'1本の回線の情報は、1か所にない',TAGP,(u,d,t)=>{bgPlant(t);const C=[640,391],a0=out(seg(u,.2,.8)),rad=q=>q*Math.PI/180;
  // 箱
  PMB.forEach(b=>{const k=seg(u,b[6]+.4,b[6]+1.2),bx=b[0],by=b[1];rr(bx-190,by-48,380,96,14,{fill:'rgba(8,16,30,.95)',stroke:mix('#4a5568',b[4],k),lw:3,a:a0,glow:k>.5?b[4]:null,blur:12});
    txt(b[2],bx-190+100,by-(b[3]?10:0),24,INK,{al:'left',w:900,a:a0});if(b[3])txt(b[3],bx-190+100,by+22,15,DIM,{al:'left',w:700,a:a0})});
  txt('網の側',50,336,19,TEAL,{al:'left',w:900,a:seg(u,1,1.6)});txt('請求・SIM・eSIM の側',50,452,19,GOLD,{al:'left',w:900,a:seg(u,4.4,5)});
  // つなぐ線
  PMB.forEach((b,i)=>{const k=seg(u,7.4+i*.1,8+i*.1);if(k<=0)return;const an=rad(b[5]),sx=C[0]+Math.cos(an)*78,sy=C[1]+Math.sin(an)*78,ex=b[0]+(b[0]<640?150:b[0]>640?-150:0),ey=b[1]+(b[1]<391?48:-48);
    line(sx,sy,ex,ey,b[4],2.5,{a:k*.8,dash:[7,7],off:-t*18});const q=((t*.5)+i*.17)%1;circ(sx+(ex-sx)*q,sy+(ey-sy)*q,4.5,b[4],{a:k,glow:b[4]})});
  // 回線の輪（6 つの扇）
  PMB.forEach((b,i)=>{const an=rad(b[5]),f=ease(seg(u,b[6],b[6]+.9)),lx=b[0]-190+50,ly=b[1],cx=C[0]+(lx-C[0])*f,cy=C[1]+(ly-C[1])*f,r0=46+(14-46)*f,r1=72+(30-72)*f;
    if(f>0&&f<1)pmSector(C[0],C[1],46,72,an,rad(58),{stroke:b[4],lw:1.5,dash:[4,5],a:a0*.4});
    if(f>=1)circ(lx,ly,32,b[4],{stroke:1,lw:2,a:.7});
    pmSector(cx,cy,r0,r1,an,rad(58),{fill:b[4],a:a0,glow:f>0?b[4]:null,blur:12})});
  circ(C[0],C[1],44,'#0a1526',{a:a0});txt('1本の',C[0],C[1]-13,21,GOLD,{w:900,a:a0});txt('回線',C[0],C[1]+13,21,GOLD,{w:900,a:a0});
  pill('置き場所と、つなぐ線を、変更のたびに確かめる',640,654,GREEN,{a:seg(u,8.8,9.4),size:22});
  txt('一部ずつ',C[0],C[1]+98,21,GOLD2,{w:900,a:seg(u,3.4,4)*(1-seg(u,7.2,7.6))})},'warm');
cap(.4,4.2,'1本の回線の情報は、1か所にない。網の側の3か所に、一部ずつある。');cap(4.6,9.4,'回線管理、SIM、eSIM の側にも、同じ回線の別の一部がある。');for(let i=0;i<6;i++)ev(PMB[i][6]+.7,'tick');ev(7.6,'ok');

// 5 見せ場：同じ変更が台帳へ時間差で書かれる。網が先
const PMR=[[205,'加入者データベース',TEAL],[250,'ポリシーの装置',TEAL],[295,'課金の装置',TEAL],[395,'回線管理の台帳',GREEN],[440,'SIM の台帳',GOLD],[485,'eSIM の管理サーバー',BLUE]];
function pmDrift(u,t,mode,T0,T1){
  const X0=310,X1=810,WT=mode===1?[.14,.22,.3,.6,.76,.92]:[.62,.78,.92,.12,.2,.3];
  const p=seg(u,T0,T1),cur=X0+p*(X1-X0),nd=Math.max(WT[0],WT[1],WT[2]),bd=Math.max(WT[3],WT[4],WT[5]),netOn=p>=nd,billOn=p>=bd,bad2=!netOn&&billOn,bad1=netOn&&!billOn;
  const a0=out(seg(u,.2,.8));
  txt('網の側',60,176,19,TEAL,{al:'left',w:900,a:a0});txt('請求の側',60,364,19,GOLD,{al:'left',w:900,a:a0});txt('回線の変更（例：開通）',X0,172,19,GOLD2,{al:'left',w:900,a:a0});
  // ずれの帯
  const xa=X0+Math.min(nd,bd)*(X1-X0),xb=X0+Math.max(nd,bd)*(X1-X0);
  if(cur>xa){const wR=Math.min(cur,xb)-xa;rr(xa,188,wR,322,6,{fill:'rgba(240,117,106,.14)'});line(xa,188,xa,510,RED,2,{dash:[6,6],a:.8});if(wR>70)txt('ずれ',xa+wR/2,528,24,RED,{w:900,glow:RED})}
  // 台帳の行
  PMR.forEach((r,i)=>{const y=r[0],wx=X0+WT[i]*(X1-X0);txt(r[1],X0-16,y,18,INK,{al:'right',w:700,a:a0});line(X0,y,X1,y,'rgba(147,160,181,.28)',2,{dash:[3,8],a:a0});
    if(cur>X0)line(X0,y,Math.min(cur,wx),y,'#6b7688',6,{a:a0});
    if(cur>wx){line(wx,y,cur,y,r[2],6,{glow:r[2],a:a0});circ(wx,y,10,r[2],{glow:r[2]});const k=seg(cur,wx,wx+60);if(k<1)circ(wx,y,12+k*26,r[2],{stroke:1,lw:3,a:1-k})}});
  if(p>0){const ca=1-seg(u,T1+.5,T1+1);line(cur,188,cur,510,GOLD,3,{glow:GOLD,a:ca});circ(cur,188,7,GOLD,{a:ca,glow:GOLD})}
  arrow(X0,552,X1,552,DIM,{lw:2,a:a0});txt('時間',X1+14,552,17,DIM,{al:'left',w:700,a:a0});
  // 右：利用者の側で何が起きるか
  const PX=1040;
  pmPhone(PX,250,a0,netOn?1:0,TEAL);if(netOn)pmSig(PX,250,t,TEAL);
  if(bad2){line(PX-30,205,PX+30,295,RED,6,{glow:RED});line(PX+30,205,PX-30,295,RED,6,{glow:RED})}
  pmLamp(PX-66,325,'つながる',netOn?1:0,TEAL,a0,19);
  pmMeter(PX,500,52,u*4,billOn,a0,(bad1||bad2)?RED:null);if(billOn)pmCoins(PX,446,u);
  pmLamp(PX-76,578,'請求が走る',billOn?1:0,GOLD,a0,19);
  if(netOn)for(let i=0;i<6;i++){const q=((u*.8)+i/6)%1;let px=PX,py=348+q*74,col=TEAL,al=1;if(!billOn&&q>.5){const e=(q-.5)/.5;px+=e*90;py+=e*34;col=RED;al=1-e}circ(px,py,6,col,{a:al,glow:col,blur:10})}
  if(bad1){txt('使えるのに、請求されない',PX,636,26,RED,{w:900,glow:RED,a:seg(p,nd,nd+.05)});txt('取りこぼし',PX+112,414,17,RED,{w:900,a:seg(p,nd+.04,nd+.1)})}
  if(bad2)txt('請求されるのに、使えない',PX,636,26,RED,{w:900,glow:RED,a:seg(p,bd,bd+.05)});
  if(p>=Math.max(nd,bd))txt('あとから、そろった',PX,636,21,GOLD2,{w:700,a:seg(p,Math.max(nd,bd),Math.max(nd,bd)+.04)})}
scene(11,'同じ変更でも、書く順序で収益が漏れる',TAGP,(u,d,t)=>{bgPlant(t);pmDrift(u,t,1,1.4,7.6);
  pill('書く時点が、台帳ごとにそろわない',560,604,GOLD,{a:seg(u,3,3.6),size:21});pmNote(seg(u,.6,1.2))},'tense');
cap(.4,4.6,'回線の変更は、台帳に1つずつ書かれる。時点は、そろわない。');cap(4.8,9.6,'網が先なら、使えるのに請求されない。収益の漏れだ。');ev(1.6,'tick');ev(2.2,'tick');ev(3.3,'ok');ev(4,'tick');ev(5.2,'dn');ev(7.1,'tick');

// 6 同じ変更で、順序だけが逆。請求が先
scene(10,'同じ変更で順序が逆なら、苦情になる',TAGP,(u,d,t)=>{bgPlant(t);pmDrift(u,t,2,1.0,5.6);
  pill('同じ変更。書く順序だけが、逆になる',560,604,GOLD,{a:seg(u,.3,.9),size:21});
  pill('どこか 1 つの装置の故障とは限らない',560,654,GOLD2,{a:seg(u,6.8,7.4),size:20});pmNote(seg(u,.6,1.2))},'tense');
cap(.4,4.4,'同じ変更でも、順序が逆になると、請求が先に走る。');cap(4.6,8,'請求されるのに、使えない。苦情になる。');cap(8.2,9.6,'故障ではなく、順序と時点のずれだ。');ev(1.2,'tick');ev(2.5,'alarm');ev(5.3,'no');

// 7 つなぎ目 5 か所：受け渡しの場所で、それぞれ別の形で落ちる
scene(15,'部門のつなぎ目と、典型的な事故',TAGP,(u,d,t)=>{bgPlant(t);
  const J=[['営業','受注','商品の約束を、網の機能に落とせるか','網で実現できない'],['受注','開通','各台帳に書く順序と、前提の依存','設定の順序が食い違う'],['開通','課金','開始の基準を、どの時点に置くか','開始の時点がずれる'],['網の変更','課金','受入試験が変更の手順に入っているか','記録の形式が変わり、読めない'],['障害対応','請求','障害時間の記録と、請求への反映の手順','障害中の扱いが、決まっていない']];
  const S0=.6,DJ=2.55,RX=[160,400,640,880,1120];
  // 下の道すじ
  J.forEach((j,i)=>{const lu=u-S0-i*DJ,act=lu>=0&&lu<DJ,past=lu>=DJ;if(i<4)line(RX[i]+14,634,RX[i+1]-14,634,'rgba(147,160,181,.35)',2,{a:seg(u,.2,.7)});
    circ(RX[i],634,10,past?RED:act?GOLD:'#2a3447',{glow:act?GOLD:past?RED:null,a:seg(u,.2,.7)});txt(j[0]+'→'+j[1],RX[i],664,18,act?GOLD:past?INK:DIM,{w:900,a:seg(u,.2,.7)})});
  const i=Math.min(4,Math.max(0,Math.floor((u-S0)/DJ))),lu=u-S0-i*DJ,J_=J[i],CY=325;
  if(u>=S0&&u<S0+DJ*5){const JA=win(lu,0,DJ,.3);x.save();x.globalAlpha=JA;
    txt(J_[0]+'  →  '+J_[1],640,205,42,INK,{w:900});
    rr(90,250,260,150,18,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3.5,glow:GOLD,blur:14});txt(J_[0],220,CY,i>=3?38:44,GOLD,{w:900});
    const rbad=(i===1&&lu>1.0)?RED:TEAL;rr(930,250,260,150,18,{fill:'rgba(8,16,30,.95)',stroke:rbad,lw:3.5,glow:rbad,blur:14});txt(J_[1],1060,i===0||i===3?CY-22:CY,44,rbad,{w:900});
    const FT=[1.15,1.5,1.7,1.65,1.9];
    if(i===0){const p=pmKey(lu,[[.3,440],[1.0,830],[1.12,830],[1.5,600]]),sh=lu>1&&lu<1.3?Math.sin(lu*60)*3:0;
      circ(930,CY,46,TEAL,{stroke:1,lw:5,glow:TEAL});txt('網の機能',1060,CY+34,22,TEAL,{w:900});pmTri(p[0]+sh,CY,44,{fill:'#2a2410',stroke:GOLD,lw:4,glow:GOLD});txt('商品',p[0]+sh,CY+14,23,GOLD2,{w:900});
      const xk=seg(lu,1.0,1.3);if(xk>0){line(876,CY-22,920,CY+22,RED,8,{a:xk,glow:RED});line(920,CY-22,876,CY+22,RED,8,{a:xk,glow:RED})}}
    if(i===1){const p1=440+440*ease(seg(lu,.3,1.7)),p2=440+440*ease(seg(lu,.3,1.0));
      arrow(440,282,880,282,DIM,{a:.6,lw:2.5,dash:[6,6]});txt('決めた順：① → ②',640,256,22,DIM,{w:900});
      circ(p1,318,34,'rgba(8,16,30,.95)',{});circ(p1,318,34,GOLD,{stroke:1,lw:4,glow:GOLD});txt('①',p1,319,38,GOLD,{w:900});
      circ(p2,370,34,'rgba(8,16,30,.95)',{});circ(p2,370,34,BLUE,{stroke:1,lw:4,glow:BLUE});txt('②',p2,371,38,BLUE,{w:900});
      const k=seg(lu,1.0,1.3);if(k>0)txt('先に着く',860,420,24,RED,{w:900,a:k})}
    if(i===2){const k1=out(seg(lu,.3,.7)),k2=out(seg(lu,1.0,1.4));line(440,370,880,370,DIM,4);
      line(560,370,560,300,TEAL,5,{a:k1});pill('使える',560,272,TEAL,{size:28,a:k1});line(780,370,780,300,GOLD,5,{a:k2});pill('課金開始',780,272,GOLD,{size:28,a:k2});
      const b=seg(lu,1.4,1.7);if(b>0){line(560,415,560+220*b,415,RED,5,{glow:RED});line(560,402,560,428,RED,5);line(560+220*b,402,560+220*b,428,RED,5)}}
    if(i===3){const p=pmKey(lu,[[.3,440],[1.35,830],[1.5,830],[1.9,600]]),hexa=p[0]>=640,sh=lu>1.3&&lu<1.6?Math.sin(lu*60)*3:0;
      rr(898,CY-34,64,64,10,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:5,glow:BLUE});txt('課金の読み口',1060,CY+34,22,BLUE,{w:900});
      if(hexa)pmHex(p[0]+sh,CY-2,44,{fill:'#2a2410',stroke:GOLD,lw:4,glow:GOLD});else rr(p[0]-38,CY-40,76,76,10,{fill:'#2a2410',stroke:GOLD,lw:4,glow:GOLD});txt('記録',p[0]+sh,CY-1,24,GOLD2,{w:900});
      const pk=seg(lu,.7,.9)*(1-seg(lu,1.4,1.5));pill('形式が変わる',640,262,GOLD,{size:26,a:pk});
      const xk=seg(lu,1.35,1.65);if(xk>0){line(870,CY-26,914,CY+18,RED,8,{a:xk,glow:RED});line(914,CY-26,870,CY+18,RED,8,{a:xk,glow:RED})}}
    if(i===4){const e=seg(lu,.3,1.7),px=440+440*e;line(440,CY+10,880,CY+10,DIM,4);rr(580,CY-30,160,80,10,{fill:'rgba(240,117,106,.2)',stroke:RED,lw:3,dash:[7,6]});txt('障害',660,CY-52,28,RED,{w:900});
      line(440,CY+10,px,CY+10,GOLD,8,{glow:GOLD});circ(px,CY+10,13,GOLD,{glow:GOLD});const q=seg(lu,.9,1.3);txt('？',660,CY+10,66,RED,{w:900,a:q,glow:RED})}
    const fa=seg(lu,FT[i],FT[i]+.3);txt(J_[3],640,462,36,RED,{w:900,a:fa,glow:RED});
    txt('先に確かめること',640,510,19,DIM,{w:700,a:seg(lu,1.6,1.9)});pill(J_[2],640,556,TEAL,{size:28,a:seg(lu,1.6,1.9)});
    x.restore()}
  if(u>13.3){J.forEach((j,k)=>{const a=out(seg(u,13.4+k*.12,13.8+k*.12));pill(j[0]+' → '+j[1],[260,640,1020,450,830][k],[290,290,290,390,390][k],RED,{size:32,a})});
    pill('自分の持ち場は、どこにあたるか',640,510,GOLD,{a:seg(u,14.1,14.6),size:32})}},'warm');
cap(.4,5.6,'営業から受注、受注から開通。商品の約束が網に合わず、設定の順序が食い違う。');cap(5.8,10.7,'開通から課金は、開始の時点がずれる。網の変更から課金は、形式が読めなくなる。');cap(10.9,14.6,'障害対応から請求は、障害中の扱いが未定。つなぎ目ごとに、先に確かめることがある。');for(let i=0;i<5;i++){ev(.6+i*2.55+1.2,'no');ev(.6+i*2.55+1.7,'tick')}ev(13.5,'ding');

// 8 どちらの担当でもない場所：前提の球が穴に落ちる
scene(9,'どちらの部門の担当でもない場所',TAGP,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.2,.8)),H=[640,392],fx=seg(u,5.6,6.2);
  const Cs=[[470,300,'営業','商品を売る',GOLD],[810,300,'網','機能を提供する',TEAL],[640,548,'課金','記録を計算する',BLUE]];
  Cs.forEach((c,i)=>{const R=96*(1-.06*Math.sin(Math.PI*seg(u,2.8+i*.2,3.8+i*.2)));circ(c[0],c[1],R,'rgba(8,16,30,.96)',{a:a0});circ(c[0],c[1],R,c[4],{stroke:1,lw:3.5,a:a0,glow:c[4]});txt(c[2],c[0],c[1]-12,36,c[4],{w:900,a:a0});txt(c[3],c[0],c[1]+30,18,INK,{w:700,a:a0});
    const dx=H[0]-c[0],dy=H[1]-c[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;arrow(c[0]+ux*108,c[1]+uy*108,H[0]-ux*76,H[1]-uy*76,DIM,{a:seg(u,1,1.6)*.9,lw:2.5,dash:[6,6],off:-t*15,h:10})});
  pmDashRing(H[0],H[1],66,mix(RED,GREEN,fx),a0,3.5,fx>.5?[1,0]:[9,8]);
  const by=200+(H[1]-200)*ease(seg(u,1.7,3.1))-(u>3.1&&u<4.2?Math.abs(Math.sin((u-3.1)*6))*16*(1-seg(u,3.1,4.2)):0);
  circ(H[0],by,40,'rgba(8,16,30,.97)',{a:seg(u,1.2,1.7)});circ(H[0],by,40,fx>.5?GREEN:GOLD2,{stroke:1,lw:3.5,a:seg(u,1.2,1.7),glow:fx>.5?GREEN:GOLD2});txt('前提',H[0],by+1,27,fx>.5?GREEN:GOLD2,{w:900,a:seg(u,1.2,1.7)});
  if(fx>.3)check(H[0]+46,by-34,26,GREEN,fx);
  pill('三者の前提は、だれが突きあわせる？',640,188,GOLD2,{a:seg(u,.5,1.1),size:22});
  txt('担当不在',640,300,26,RED,{w:900,a:seg(u,3.6,4.2)*(1-fx),glow:RED});txt('担当を置く',640,300,26,GREEN,{w:900,a:fx,glow:GREEN});
  pill('つなぎ目の事故は、放置されやすい',200,470,RED,{a:seg(u,4.4,5),size:21});pill('担当を、先に決めておく',1090,470,GREEN,{a:seg(u,6.4,7),size:24})},'cool');
cap(.4,5.4,'営業は売り、網は機能を出し、課金は記録を計算する。三者の前提を確かめるのは誰か。');cap(5.6,8.6,'決めておかないと、担当は不在になる。先に決める。');ev(1.7,'whoosh');ev(3.1,'thud');ev(4,'no');ev(5.8,'ok');

// 9 変更を出す前の 4 つの問い：ベルトを進む変更の箱が、4 つの門を通る
scene(13,'変更を出す前の、ベテランの問い 4 つ',TAGP,(u,d,t)=>{bgPlant(t);x.save();x.translate(0,72);
  const GX=[300,520,740,960],ST=[.9,3.7,6.3,8.9],Q=[['だれが・どの順で','書くか'],['途中で失敗したら','戻せるか'],['数が100倍でも','成り立つか'],['相手も同じ前提で','動いているか']],BY=462,G3=GX[2];
  const sagNow=26*ease(seg(u,ST[2]+.2,ST[2]+.9))*(1-.88*ease(seg(u,ST[2]+1.1,ST[2]+1.5))),sagAt=px=>sagNow*Math.exp(-Math.pow((px-G3)/90,2));
  const a0=out(seg(u,.2,.8));
  // ベルト
  {const top=[],bot=[];for(let px=60;px<=1130;px+=14){top.push([px,BY+sagAt(px)]);bot.push([px,BY+22+sagAt(px)])}x.save();x.globalAlpha*=a0;x.beginPath();top.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));bot.reverse().forEach(p=>x.lineTo(p[0],p[1]));x.closePath();x.fillStyle='#161d29';x.fill();x.strokeStyle=DIM;x.lineWidth=2.5;x.stroke();x.restore();
    const off=(t*60)%40;for(let px=60-off;px<1130;px+=40)if(px>66)line(px,BY+11+sagAt(px),px+16,BY+11+sagAt(px+16),'rgba(245,241,227,.2)',3,{a:a0})}
  // 本番の扉
  const open=ease(seg(u,11.2,11.9));rr(1140,300,100,162,10,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:3,a:a0,glow:GREEN});txt('本番',1190,370,30,GREEN,{w:900,a:a0});rr(1140,300,50*(1-open),162,6,{fill:'rgba(143,211,166,.28)',a:a0});rr(1190+50*open,300,50*(1-open),162,6,{fill:'rgba(143,211,166,.28)',a:a0});
  txt('設計',110,500,20,DIM,{w:900,a:a0});
  // 門
  GX.forEach((gx,i)=>{const st=ST[i],pre=u<st-.5,fixed=u>st+1.3,c=pre?DIM:fixed?GREEN:GOLD,al=pre?.5:1,ga=a0*al;
    line(gx-72,BY,gx-72,298,c,4,{a:ga});line(gx+72,BY,gx+72,298,c,4,{a:ga});rr(gx-86,282,172,18,6,{fill:'rgba(8,16,30,.95)',stroke:c,lw:3,a:ga,glow:pre?null:c});
    circ(gx,252,22,'rgba(8,16,30,.97)',{a:ga});circ(gx,252,22,c,{stroke:1,lw:3,a:ga,glow:pre?null:c});if(fixed)check(gx,252,22,GREEN,a0);else txt(String(i+1),gx,253,26,c,{w:900,a:ga});
    Q[i].forEach((s,k)=>txt(s,gx,186+k*28,24,pre?DIM:INK,{w:900,a:a0*(pre?.6:1)}))});
  // 変更の箱の位置
  const px=pmKey(u,[[.1,100],[.9,300],[3.0,300],[3.9,520],[5.9,520],[6.5,740],[8.5,740],[9.1,960],[11.2,960],[12.3,1190]])[0];
  const pa=seg(u,.1,.6)*(1-seg(u,12.2,12.7));
  // 門 1：書く順
  {const gx=GX[0],st=ST[0],ta=seg(u,st+.1,st+.3)*(1-seg(u,st+2,st+2.2)),pr=[[1,0,2],[2,0,1]];const sl=k=>gx-52+52*k;
    [0,1,2].forEach(k=>{const s=pmKey(u,[[st+.2,k],[st+.55,pr[0][k]],[st+.95,pr[1][k]],[st+1.35,k]])[0],col=[GOLD,BLUE,GREEN][k];circ(sl(s),436,19,'rgba(8,16,30,.97)',{a:ta});circ(sl(s),436,19,col,{stroke:1,lw:3,a:ta,glow:col});txt(['①','②','③'][k],sl(s),437,24,col,{w:900,a:ta})});
    txt('？',gx,386,44,RED,{w:900,a:seg(u,st+.5,st+.7)*(1-seg(u,st+1.25,st+1.4)),glow:RED});txt('順序が入れかわる',gx,512,24,RED,{w:900,a:seg(u,st+.5,st+.7)*(1-seg(u,st+1.25,st+1.4))});txt('順序を決める',gx,512,24,GREEN,{w:900,a:seg(u,st+1.4,st+1.7)*(1-seg(u,st+2.0,st+2.2))})}
  // 門 2：戻せるか
  {const gx=GX[1],st=ST[1],bad=seg(u,st+.2,st+.4)*(1-seg(u,st+1.1,st+1.2)),good=seg(u,st+1.2,st+1.5)*(1-seg(u,st+2.2,st+2.4)),arc=(col,a)=>{x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=5;x.lineCap='round';x.shadowColor=col;x.shadowBlur=12;x.beginPath();x.moveTo(gx+54,412);x.quadraticCurveTo(gx,330,gx-48,404);x.stroke();x.beginPath();x.moveTo(gx-54,418);x.lineTo(gx-44,396);x.lineTo(gx-30,412);x.stroke();x.restore()};
    arc(RED,bad);arc(GREEN,good);if(bad>0){line(gx-14,360,gx+14,388,RED,6,{a:bad,glow:RED});line(gx+14,360,gx-14,388,RED,6,{a:bad,glow:RED});txt('戻せない',gx,512,24,RED,{w:900,a:bad})}
    if(good>0){check(gx,372,26,GREEN,good);pill('失敗する前提の手当て',gx,522,GREEN,{size:21,a:good})}}
  // 門 3：100 倍
  {const gx=G3,st=ST[2],k=seg(u,st+.15,st+.9),ma=seg(u,st+.1,st+.3)*(1-seg(u,st+2,st+2.2)),n=Math.floor(24*k);
    for(let m=0;m<n;m++){const col_=m%6,row=Math.floor(m/6),mx=gx-40+col_*16,my=BY+sagAt(mx)-9-row*15;rr(mx-7,my-6,14,12,3,{fill:'#2a2410',stroke:GOLD,lw:1.5,a:ma})}
    const cr=seg(u,st+.8,st+1)*(1-seg(u,st+1.1,st+1.3));if(cr>0){x.save();x.strokeStyle=RED;x.lineWidth=4;x.globalAlpha*=cr;x.shadowColor=RED;x.shadowBlur=12;x.beginPath();x.moveTo(gx-26,BY+sagNow-2);x.lineTo(gx-8,BY+sagNow+12);x.lineTo(gx+6,BY+sagNow-2);x.lineTo(gx+24,BY+sagNow+14);x.stroke();x.restore();txt('崩れる',gx,526,24,RED,{w:900,a:cr})}
    const sp=seg(u,st+1.15,st+1.5)*(1-seg(u,st+2.1,st+2.3));if(sp>0){[-62,62].forEach(o=>line(gx+o,BY+24,gx+o,570,GREEN,6,{a:sp,glow:GREEN}));check(gx,372,26,GREEN,sp);txt('本番の数でも持つ',gx,600,23,GREEN,{w:900,a:sp})}}
  // 門 4：相手の前提
  {const gx=GX[3],st=ST[3],b=seg(u,st+.2,st+.4),fx=seg(u,st+1.2,st+1.5);rr(gx-62,304,124,42,10,{fill:'rgba(8,16,30,.96)',stroke:TEAL,lw:3,a:b*a0,glow:TEAL,blur:10});txt('相手',gx,326,23,TEAL,{w:900,a:b});
    if(fx<.5)pmHex(gx,364,14,{fill:'#10303a',stroke:RED,lw:3,a:b});else rr(gx-13,351,26,26,4,{fill:'#10303a',stroke:GREEN,lw:3,a:b});
    const pa4=seg(u,st+.1,st+.4);rr(gx-12,386,24,24,4,{fill:'#2a2410',stroke:GOLD,lw:3,a:pa4*pa});
    const xk=seg(u,st+.5,st+.8)*(1-seg(u,st+1.15,st+1.25));if(xk>0){line(gx+22,350,gx+50,378,RED,6,{a:xk,glow:RED});line(gx+50,350,gx+22,378,RED,6,{a:xk,glow:RED});txt('相手の前提がちがう',gx,512,24,RED,{w:900,a:xk})}
    if(fx>0){check(gx+52,364,24,GREEN,fx);txt('前提をそろえる',gx,512,24,GREEN,{w:900,a:fx*(1-seg(u,st+2.2,st+2.5))})}}
  // 変更の箱
  {const sg=sagAt(px),hide=(u>ST[0]+.15&&u<ST[0]+2.1)||(u>ST[2]+.15&&u<ST[2]+2.1);rr(px-32,BY-52+sg,64,52,8,{fill:'#2a2410',stroke:GOLD,lw:3,a:pa*(hide?0:1),glow:GOLD,blur:12});txt('変更',px,BY-26+sg,20,GOLD2,{w:900,a:pa*(hide?0:1)})}
  x.restore();
  pill('1つでも答えられない変更は、先に設計を見直す',640,660,GOLD,{a:seg(u,11.4,12),size:26});pmNote(seg(u,.8,1.4))},'warm');
cap(.4,6.2,'変更を出す前に、4つ自問する。誰が、どの順で書くか。失敗したら戻せるか。');cap(6.5,12.4,'100倍の数でも成り立つか。相手も同じ前提か。1つでも答えられなければ、設計を見直す。');[.9,3.7,6.3,8.9].forEach(s=>{ev(s+.5,'no');ev(s+1.4,'ok')});ev(11.3,'up');

// 10 「一致している」の意味：ずれてよい時間と、突合
scene(11,'「一致している」の意味を、先に決める',TAGP,(u,d,t)=>{bgPlant(t);
  const X0=300,X1=1180,CX=380,WD=250,S=[540,760,1000],LN=[[270,'台帳 A',TEAL,430],[350,'台帳 B',BLUE,560],[430,'台帳 C',GOLD,810]];
  const half=(cur,win,fix,A)=>{if(A<=0)return;x.save();x.globalAlpha*=A;
    if(win){rr(CX,222,WD,250,8,{fill:'rgba(143,211,166,.12)'});txt('ずれてよい時間',CX+WD/2,490,19,GREEN,{w:900})}
    line(CX,214,CX,472,GREEN,2,{dash:[6,6]});txt('値の変更',CX,206,16,GREEN,{w:700});
    LN.forEach(l=>{const y=l[0],wx=(l[0]===430&&!fix)?9999:l[3];txt(l[1],60,y,22,l[2],{al:'left',w:900});line(X0,y,X1,y,'rgba(147,160,181,.25)',2,{dash:[3,8]});
      line(X0,y,Math.min(cur,wx),y,'#6b7688',7);if(cur>wx){line(wx,y,cur,y,l[2],7,{glow:l[2]});circ(wx,y,9,l[2],{glow:l[2]})}});
    if(cur>X0)line(cur,214,cur,472,GOLD,3,{glow:GOLD,a:.8});
    S.forEach((sx,k)=>{if(cur<sx)return;const f=1-seg(cur,sx,sx+90);line(sx,214,sx,472,TEAL,3,{a:.25+.75*f,glow:TEAL});
      txt('突合',sx,166,17,TEAL,{w:900});const lab=win?[['範囲内：待つ',GREEN],['範囲外：検出',RED],['一致',GREEN]][k]:['正常？異常？',GOLD2];pill(lab[0],sx,192,lab[1],{size:19});
      if(!win)txt('？',sx,300,30,GOLD2,{w:900,a:.4+.6*f});
      if(win&&k===1){const q=seg(cur,sx,sx+40);if(q>0)circ(sx,430,16+q*14,RED,{stroke:1,lw:3,a:(1-q)})}});
    if(win&&fix&&cur>810){const f=1-seg(cur,810,930);pill('直す',810,470,GREEN,{size:18,a:Math.max(f,.0)});const rp=seg(cur,810,860);if(rp<1)circ(810,430,12+rp*30,GREEN,{stroke:1,lw:3,a:1-rp})}
    x.restore()};
  const A1=out(seg(u,.2,.7))*(1-seg(u,6.4,6.8)),A2=seg(u,6.9,7.3);
  half(X0+seg(u,1,6)*(X1-X0),true,true,A1);half(X0+seg(u,7.4,10.2)*(X1-X0),false,false,A2);
  pill('先に決める ①　ずれてよい時間の長さ',640,560,GREEN,{a:seg(u,3.8,4.4)*A1,size:21});pill('先に決める ②　残ったずれの、検出と直し方',640,612,GREEN,{a:seg(u,4.6,5.2)*A1,size:21});
  pill('決めずに突合を始めると、差分が正常か異常か分からない',640,580,RED,{a:seg(u,9,9.6),size:22});pmNote(seg(u,.6,1.2))},'cool');
cap(.4,3.6,'一致とは、同じ時点で同じ値、という意味ではない。書きこみには時間差がある。');cap(3.8,6.4,'ずれてよい時間と、残ったずれの直し方を、先に決める。');cap(6.8,10.6,'決めずに突合すると、差分が正常か異常か分からなくなる。');ev(2.4,'tick');ev(3.7,'alarm');ev(4.2,'ok');ev(5.2,'ok');ev(8.6,'no');

// 11 しめ
scene(14,'',TAGP,(u,d,t)=>{endcard(u,t,'面と面のあいだを、先に見る。','ベテランの地図：台帳は突きあわせ、つなぎ目には担当を置く')},'bright');
cap(.8,6.5,'網は正しいのに、請求が合わない。その答えは、面の境目に落ちている。');ev(2,'big');
