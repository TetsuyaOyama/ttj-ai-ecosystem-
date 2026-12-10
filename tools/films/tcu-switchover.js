const TAGT=['FOUR KEYS TO THE SWITCHOVER',GOLD];
// ---------- 部品（この作品だけで使う。接頭辞 tc） ----------
function tcMini(cx,gy,sc,o={}){x.save();x.translate(cx,gy);x.scale(sc,sc);car(0,0,Object.assign({lights:0},o));x.restore()}
function tcNote(a=1,s='図は説明用のイメージ'){txt(s,1244,702,16,DIM,{al:'right',w:700,a})}
function tcKf(fr,u){if(u<=fr[0][0])return fr[0][1];for(let i=0;i<fr.length-1;i++){if(u<fr[i+1][0]){return fr[i][1]+(fr[i+1][1]-fr[i][1])*ease(seg(u,fr[i][0],fr[i+1][0]))}}return fr[fr.length-1][1]}
function tcTruck(px,py,label,col,a=1,sz=24){x.save();x.translate(px,py);x.scale(1.3,1.3);px=0;py=0;rr(px-62,py-52,100,46,8,{fill:'#0b1730',stroke:col,lw:3,a,glow:col,blur:10});rr(px+42,py-40,34,34,6,{fill:'#0b1730',stroke:col,lw:3,a});for(const wx of[px-34,px+50]){circ(wx,py-4,10,'#05080e',{a});circ(wx,py-4,10,col,{stroke:1,lw:2,a})}txt(label,px-12,py-29,sz,col,{w:900,a});x.restore()}
function tcEnv(px,py,col,a=1,s=1){rr(px-20*s,py-14*s,40*s,28*s,5,{fill:'#1c2431',stroke:col,lw:2.5,a,glow:col,blur:8});x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=2;x.beginPath();x.moveTo(px-20*s,py-14*s);x.lineTo(px,py+2*s);x.lineTo(px+20*s,py-14*s);x.stroke();x.restore()}
function tcLane(x1,x2,y,col,a=1,h=30){rr(x1,y-h/2,x2-x1,h,h/2,{fill:col,a:a*.14});rr(x1,y-h/2,x2-x1,h,h/2,{stroke:col,lw:2.5,a,glow:col,blur:8})}
function tcGlyph(k,px,py,col,a=1){if(k===0)circ(px,py,14,col,{stroke:1,lw:3.5,a});else if(k===1)rr(px-13,py-13,26,26,3,{stroke:col,lw:3.5,a});else{x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=3.5;x.lineJoin='round';x.beginPath();x.moveTo(px,py-15);x.lineTo(px+15,py+12);x.lineTo(px-15,py+12);x.closePath();x.stroke();x.restore()}}
function tcPk(pts,p,col,lab){if(p<=0||p>=1)return;const q=along(pts,ease(p));circ(q[0],q[1],9,col,{glow:col,blur:22});circ(q[0],q[1],4,'#fff');if(lab)pill(lab,q[0],q[1]-36,col,{size:20})}
const TCK=[GOLD,TEAL,BLUE,GREEN];

// ===== 1 題 =====
scene(6,'',TAGT,(u,d,t)=>{bgSky(t,.05,0);tcMini(300,540,.9,{lights:1});const a=seg(u,.6,1.6);for(let i=0;i<4;i++)keyIcon(520+i*80,470,40,TCK[i],a*seg(u,1.4+i*.3,1.8+i*.3));title('切りかえの4つの鍵','3Gが止まる日、クルマの通信機は何を決めるか',a,{y:215,size:84})},'deep');
cap(1,5.6,'3Gが止まる日。走っているクルマの通信機は、その先の道を、自分で選ばなければならない。');ev(.6,'ding');

// ===== 2 3つの荷物が、古い橋を渡っていた：橋が崩れ、荷物は別々の形の関門へ =====
scene(12,'3つの荷物が、古い橋を渡っていた',TAGT,(u,d,t)=>{bgPlant(t);
  rr(0,590,1280,130,0,{fill:'rgba(30,70,110,.4)'});for(let i=0;i<10;i++){const ox=i*150-((t*30)%150),oy=615+(i%3)*28;line(ox,oy,ox+70,oy,'rgba(127,168,245,.3)',3)}
  const TY=405;
  for(const px of[260,560,860,1160]){const g=px>700?seg(u,3.6+(1180-px)/40*.13,4.8+(1180-px)/40*.13):0;line(px,430,px,590,'rgba(147,160,181,.5)',10,{a:1-g})}
  for(let k=0;k<27;k++){const px=100+k*40;let f=0;if(px>=700){const s0=2.8+(1180-px)/40*.13;f=seg(u,s0,s0+.9)}
    x.save();x.translate(px+20,420+f*f*300);x.rotate(f*(k%2?.9:-.7));x.globalAlpha*=1-f*.9;rr(-18,-9,36,18,3,{fill:'rgba(217,184,74,.32)',stroke:GOLD,lw:2});x.restore()}
  txt('回線交換（CS）＝ 声専用の古い道',110,505,32,GOLD,{al:'left',w:900,a:1-seg(u,4.5,6)*.55});
  const LY=[300,400,500],LC=[GOLD,TEAL,RED],LN=['音声','SMS','緊急通報'],LL=['VoLTE','SMS over IP','IMSの緊急呼'],CAP=[560,370,180],ST=[6.8,7.4,8.0],OP=[9.3,9.9,10.5];
  LY.forEach((ly,i)=>{const g=seg(u,5.6+i*.3,6.6+i*.3);if(g>0){const pts=[[640,420],[690,420],[740,ly],[1230,ly]];path(pts,g,LC[i],22,{a:.16});path(pts,g,LC[i],4,{a:.9,glow:LC[i]})}});
  txt('IMS ＝ データの新しい道',700,182,32,GREEN,{al:'left',w:900,a:seg(u,6,6.8)});
  LY.forEach((ly,i)=>{const og=seg(u,OP[i]-.6,OP[i]),ga=seg(u,6.4,7);if(ga>0){rr(973,ly-62,14,62*(1-og),3,{fill:LC[i],a:ga,glow:LC[i],blur:10});tcGlyph(i,980,ly-84,LC[i],ga*(1-og*.5));txt(LL[i],870,ly+40,26,LC[i],{w:900,a:ga})}});
  [0,1,2].forEach(i=>{const cap=CAP[i],X0=150-i*230;let px,py;
    if(u<ST[i]){px=Math.min(X0+130*u,cap);py=TY}
    else if(u<OP[i]){const p=ease(seg(u,ST[i],ST[i]+2));const q=along([[cap,TY],[680,TY],[730,LY[i]-12],[935,LY[i]-12]],p);px=q[0];py=q[1]}
    else{const q=along([[935,LY[i]-12],[1260,LY[i]-12]],seg(u,OP[i],OP[i]+1.5));px=q[0];py=q[1]}
    tcTruck(px,py,LN[i],LC[i],1,i===2?20:26)});
  const df=seg(u,4.6,5.2);if(df>0){pill('止まるのは電波だけではない。この道ごと消える',640,240,RED,{a:df,size:28})}
  pill('3つとも、別々の条件で、新しい道へ移す',640,650,GREEN,{a:seg(u,10.6,11.2),size:28});
  if(u>3.1&&u<5)for(let i=0;i<6;i++)circ(700+rnd(i+u*3)*280,430+rnd(i+9)*120,3+rnd(i)*4,'#c9d3e6',{a:.4})},'tense');
cap(.4,4.4,'音声、SMS、緊急通報。3つの荷物が、回線交換（CS）という古い橋を渡っていた。');
cap(4.6,8.4,'3Gが止まると、橋ごと消える。電波だけでは終わらない。');
cap(8.6,11.6,'移る先は、データの道のIMS。ただし3つは、別々の条件で動く。');
ev(2.9,'down');ev(4.2,'thud');ev(6,'whoosh');ev(9.3,'ok');ev(9.9,'ok');ev(10.5,'ok');

// ===== 3 SMSの道は3つある：手紙が走り、道が消え、黙って落ちる =====
scene(12,'SMSの道は3つある',TAGT,(u,d,t)=>{bgPlant(t);
  const LY=[260,400,540],LC=[GOLD,TEAL,GREEN],LN=['3Gの電波で送る','LTEのまま、交換機の道で送る','IMSで送る'],a0=seg(u,.2,.8);
  const k1=seg(u,3.4,4.2),lever=ease(seg(u,5.2,5.9));
  rr(1000,195,250,415,16,{fill:'rgba(8,16,30,.94)',stroke:BLUE,lw:3,a:a0});txt('通信機の設定',1125,224,30,BLUE,{w:900,a:a0});
  circ(130,400,52,'rgba(8,16,30,.95)',{a:a0});circ(130,400,52,TEAL,{stroke:1,lw:3,a:a0,glow:TEAL});txt('網',130,400,40,INK,{w:900,a:a0});
  for(let i=0;i<3;i++){const ga=seg(u,.3+i*.2,.9+i*.2),y=LY[i];line(182,400,230,y,LC[i],2,{a:ga*.6});
    if(i===0){for(let j=0;j<14;j++){const f=seg(u,3.4+j*.04,4.2+j*.04);x.save();x.translate(230+j*55+27,y+f*f*220);x.rotate(f*(j%2?.8:-.6));x.globalAlpha*=ga*(1-f*.9);rr(-26,-15,52,30,8,{fill:'rgba(217,184,74,.14)',stroke:GOLD,lw:2.5});x.restore()}}
    else tcLane(230,1000,y,LC[i],ga);
    txt(LN[i],240,y-34,28,LC[i],{al:'left',w:900,a:ga*(i===0?1-k1*.5:1)})}
  tower(700,274,70,'',{col:GOLD,on:1-k1,a:seg(u,.3,.9)*(1-k1*.5)});
  if(k1>0)txt('停波で消える',745,222,30,RED,{al:'left',w:900,a:k1});
  rr(740,378,120,44,10,{fill:'rgba(8,16,30,.95)',stroke:TEAL,lw:2.5,a:a0});txt('交換機',800,401,26,INK,{w:900,a:a0});
  rr(740,518,120,44,10,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:2.5,a:a0});txt('IMS',800,541,26,INK,{w:900,a:a0});
  // 弁と切りかえ
  const ta=seg(u,4.4,5);rr(880,300,100,34,17,{fill:'#0b1730',stroke:DIM,lw:2.5,a:ta});circ(898+lever*64,317,12,mix(GREEN,RED,lever),{a:ta,glow:lever>.5?RED:GREEN,blur:10});txt('網の運用：'+(lever>.5?'やめる':'残す'),880,284,24,lever>.5?RED:GREEN,{w:900,a:ta});
  rr(922,352,16,96*lever,3,{fill:RED,a:1,glow:RED,blur:10});
  // ポート
  const sel=seg(u,3,3.6);for(let i=0;i<3;i++){const on=sel>0&&i===1,al=sel>0&&i!==1?.35:1;circ(1032,LY[i],16,LC[i],{stroke:1,lw:3,a:a0*al,glow:on?LC[i]:null});if(on){circ(1032,LY[i],8,LC[i],{a:sel});const q=(t*.8)%1;ring(1032,LY[i],18+q*14,LC[i],(1-q)*.6*sel,2)}}
  if(sel>0)txt('ここを使う設定',1130,LY[1]+36,24,TEAL,{w:900,a:sel});
  // 手紙
  let cnt=0;
  for(let i=0;i<3;i++){const gap=i===1?9.4:3.0;for(let j=0;j<12;j++){const L=.6+j*.8;if(L>gap)continue;const arr=L+2.4,p=(u-L)/2.4;
    let ok=true;if(i===0)ok=arr<3.6;if(i===1)ok=(L+2.13)<5.6;
    if(ok&&arr<=u)cnt++;
    if(p<=0||p>=1)continue;const px=230+p*790;let al=1;
    if(i===0&&u>3.4)al=1-seg(u,3.4,3.9);
    if(i===1&&!ok){al=1-seg(px,905,940);if(px>=905&&px<960){const q=seg(px,905,960);ring(930,LY[1],16+q*34,RED,(1-q)*.8,3)}}
    al*=1-seg(p,.94,1);if(al>.02)tcEnv(px,LY[i],LC[i],al,.9)}}
  txt('届いた　'+cnt,1125,578,34,cnt>0?INK:DIM,{w:900,a:a0});
  txt('送信は成功',130,482,28,GREEN,{w:900,a:seg(u,1,1.6)});check(130,516,26,GREEN,seg(u,1,1.6));
  if(u>6.4&&u<7.6)txt('届かない',1125,612,30,RED,{w:900,a:seg(u,6.4,6.9)});
  pill('残すかどうかは、事業者しだい',640,650,GOLD,{a:seg(u,4.2,4.8)*(1-seg(u,7.3,7.8)),size:28});
  pill('設定と、網に残った道がかみ合わないと、SMSだけが黙って届かない',640,654,RED,{a:seg(u,7.8,8.5),size:26})},'cool');
cap(.4,3.2,'SMSの道は3つ。3Gの電波、LTEのまま交換機を通す道、IMSだ。');
cap(3.4,7.4,'交換機の道は、3Gが止まっても残せる。残すかどうかは、事業者しだいだ。');
cap(7.6,11.6,'設定と網の道がかみ合わないと、SMSだけが黙って届かなくなる。');
ev(.8,'tick');ev(3.4,'down');ev(5.4,'thud');ev(7.8,'alarm');

// ===== 4 分かれ道：同じ網、データだけのクルマ。設定だけが違う =====
scene(13,'分かれ道 ＝ LTEに残るか、離れるか',TAGT,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),stg=u<2.6?0:u<4.4?1:2;
  const dg=x.createRadialGradient(560,440,10,560,440,340);dg.addColorStop(0,'rgba(92,195,199,.22)');dg.addColorStop(1,'rgba(92,195,199,0)');x.fillStyle=dg;x.fillRect(180,200,760,460);
  const S=[[210,'音声は使えるか？',BLUE],[640,'利用設定は？',GOLD],[1070,'残る？　離れる？',GREEN]];
  S.forEach((s,i)=>{const on=stg===i;rr(s[0]-170,172,340,56,14,{fill:'rgba(8,16,30,.95)',stroke:s[2],lw:on?4:2,a:a0*(on?1:.5),glow:on?s[2]:null});txt(s[1],s[0],201,30,on?INK:DIM,{w:900,a:a0});if(i<2)arrow(s[0]+176,200,S[i+1][0]-176,200,DIM,{a:a0,lw:3})});
  const RA=372,RB=548;
  for(const r of[RA,RB]){rr(0,r,1280,40,0,{fill:'#0b1424',a:a0});for(let n=-1;n<16;n++){const ox=n*90-((t*130)%90);line(ox,r+20,ox+40,r+20,'rgba(245,241,227,.25)',3,{a:a0})}}
  tower(560,462,150,'',{col:TEAL,a:a0});txt('LTE基地局',560,484,24,DIM,{w:700,a:a0});
  const vOk=u<2.6;rr(620,246,300,66,14,{fill:'rgba(8,16,30,.95)',stroke:vOk?GREEN:RED,lw:3,a:a0,glow:vOk?GREEN:RED,blur:12});circ(652,279,13,vOk?GREEN:RED,{a:a0,glow:vOk?GREEN:RED});txt(vOk?'音声：使える':'音声：使えない',678,279,30,vOk?GREEN:RED,{al:'left',w:900,a:a0});
  if(u>2.6&&u<3.4)ring(652,279,13+seg(u,2.6,3.4)*40,RED,1-seg(u,2.6,3.4),4);
  const xA=tcKf([[.4,80],[2.2,420]],u),xB=tcKf([[.4,80],[2.2,420],[5.4,420],[8.8,1010]],u);
  const gA=RA+8,gB=RB+8,lk=seg(u,2,2.6);
  const beam=(cx,gy,col,alive)=>{if(alive<=0)return;for(let i=0;i<4;i++){const p=((t*.5)+i/4)%1,q=along([[cx+12,gy-62],[560,gy>440?430:330]],p);circ(q[0],q[1],5,col,{a:alive*Math.min(1,p*6,(1-p)*6),glow:col,blur:10})}};
  beam(xA,gA,GOLD,a0);beam(xB,gB,GOLD,u<7.2?a0:0);
  tcMini(xA,gA,.42,{lights:1,a:a0});
  tcMini(xB,gB,.42,{lights:u>8.2?0:1,a:a0*(u>8.2?.75:1)});
  const tg=lk*(1-seg(u,7.4,8));
  [[xA,gA,'データ中心',TEAL,1],[xB,gB,'音声中心',GOLD,tg]].forEach(c=>{if(c[4]>0){txt('データしか使わない',c[0]+8,c[1]-124,24,INK,{w:700,a:c[4]});pill('設定：'+c[2],c[0]+8,c[1]-80,c[3],{a:c[4],size:28,glow:stg>=1?c[3]:null})}});
  if(u>4.4)pill('LTEに残る（音声なし）',190,352,GREEN,{a:seg(u,4.4,5),size:26});
  if(u>4.8)pill('LTEを離れる',150,528,RED,{a:seg(u,4.8,5.4),size:26});
  if(u>4.4&&u<8)check(xA+10,gA-134,22,GREEN,seg(u,4.4,4.8));
  const rd=seg(u,7.6,8.2);
  if(rd>0){const cx=xB+10,cy=gB-60;const ang=t*3.2;x.save();x.globalAlpha*=rd*(1-seg(u,11.6,12.2));const rg=x.createRadialGradient(cx,cy,5,cx,cy,170);rg.addColorStop(0,'rgba(240,117,106,.4)');rg.addColorStop(1,'rgba(240,117,106,0)');x.fillStyle=rg;x.beginPath();x.moveTo(cx,cy);x.arc(cx,cy,170,ang,ang+.7);x.closePath();x.fill();x.restore();
    ring(cx,cy,60+((t*.7)%1)*110,RED,(1-((t*.7)%1))*.5*rd,2);
    [[1150,'3G'],[1226,'2G']].forEach(p=>{line(p[0],gB,p[0],gB-50,DIM,4,{a:rd});rr(p[0]-32,gB-98,64,44,6,{fill:'#0b1730',stroke:DIM,lw:2.5,a:rd});txt(p[1],p[0],gB-76,28,DIM,{w:900,a:rd});txt('✕',p[0],gB-132,38,RED,{w:900,a:seg(u,9,9.6)})})}
  txt('3Gも2Gもなければ、',1090,278,32,RED,{w:900,a:seg(u,9.6,10.2)});txt('移る先がない',1090,322,38,RED,{w:900,a:seg(u,9.9,10.5),glow:RED});
  txt('→ データ通信ごと、圏外',830,448,36,RED,{w:900,a:seg(u,11,11.6),glow:RED});
  pill('データしか使っていないサービスでも、巻きこまれる',640,664,GOLD,{a:seg(u,11.8,12.4),size:28})},'tense');
cap(.4,4,'通信機は、まず、この網で音声が使えるかを自分で判断する。');
cap(4.2,8.6,'使えないとき、データ中心ならLTEに残る。音声中心なら、LTEを離れる。');
cap(8.8,12.6,'3Gも2Gもなければ移る先がない。データしか使わなくても、通信ごと圏外だ。');
ev(2.6,'no');ev(4.4,'ok');ev(4.8,'no');ev(5.6,'whoosh');ev(9.6,'alarm');ev(11,'down');

// ===== 5 4つの鍵：4つの関門。持ち主が別。1つ欠けると車が止まる =====
scene(13,'4つの鍵 ＝ 全部そろって、初めて開く',TAGT,(u,d,t)=>{bgPlant(t);
  const GX=[200,470,740,1010],GN=['通信機の能力','事前設定','SIMと加入者データ','網'],OW=['通信機の作り手','クルマの作り手','ホームの事業者','在圏の事業者'];
  const CT=[['IMSや新しい緊急通報に','対応しているか'],['利用設定、SMSの道','出口の名前'],['IMSの契約','出口の許可'],['対応の表示','残っている道']];
  const T1=[1.2,2.4,3.6,4.8],T2=[8,9,9.8,10.4],a0=seg(u,.2,.8),lerp=(a,b,k)=>a+(b-a)*k;
  rr(0,470,1280,46,0,{fill:'#0b1424',a:a0});for(let n=-1;n<16;n++){const ox=n*90-((t*110)%90);line(ox,493,ox+40,493,'rgba(245,241,227,.22)',3,{a:a0})}
  const open=i=>{const r1=seg(u,T1[i]+.5,T1[i]+1.1);if(u<7)return r1;const r2=i===1?0:seg(u,T2[i]+.5,T2[i]+1.1);return Math.max(1-seg(u,7,7.5),r2)};
  GX.forEach((gx,i)=>{const c=TCK[i],bad=i===1&&u>9.4,o=open(i);
    rr(gx-128,170,256,56,12,{fill:'rgba(8,16,30,.95)',stroke:bad?RED:c,lw:2.5,a:a0});txt(OW[i],gx,198,26,bad?RED:INK,{w:900,a:a0});
    rr(gx-128,300,256,58,12,{fill:'rgba(8,16,30,.95)',stroke:bad?RED:c,lw:3,a:a0,glow:o>.5?c:null});txt(GN[i],gx-6,329,27,bad?RED:c,{w:900,a:a0});
    rr(gx-9,358,18,112*(1-o),3,{fill:bad?RED:c,a:a0*.85,glow:bad?RED:c,blur:10});
    circ(gx+116,308,6,o>.5?GREEN:RED,{a:a0,glow:o>.5?GREEN:RED});
    txt(CT[i][0],gx,536,22,INK,{w:700,a:a0});txt(CT[i][1],gx,561,22,INK,{w:700,a:a0});
    const tk=u<7?T1[i]:T2[i];if(u>=tk&&u<tk+1.1&&!(u>=7&&i===1)){const p=seg(u,tk,tk+.6);keyIcon(gx-20,lerp(238,326,ease(p)),38,c,1-seg(u,tk+.6,tk+1.1));if(p>=1&&u<tk+.9)ring(gx,328,18+seg(u,tk+.6,tk+.9)*30,c,1-seg(u,tk+.6,tk+.9),3)}
    if(u>=7&&i===1){const p=seg(u,T2[1],T2[1]+.9),kp=p<.5?lerp(238,282,p*2):lerp(282,238,(p-.5)*2);keyIcon(gx-20,kp,38,RED,1-seg(u,T2[1]+.9,T2[1]+1.4));if(u>T2[1]+.4)txt('✕',gx+50,268,40,RED,{w:900,a:seg(u,T2[1]+.4,T2[1]+.7)})}
    if(bad){lockIcon(gx,392,40,RED,seg(u,9.4,9.8));txt('出荷の日のまま',gx,606,24,RED,{w:900,a:seg(u,9.6,10.2)})}});
  const cx=u<7.2?tcKf([[.3,40],[1.4,106],[2,106],[3.1,376],[3.2,376],[4.3,646],[4.4,646],[5.5,916],[5.6,916],[7,1360]],u):tcKf([[7.3,40],[8.6,106],[9.1,106],[9.9,376]],u);
  tcMini(cx,486,.45,{lights:1,a:a0});
  if(u>6&&u<7.2)pill('全部そろって、初めて開く',640,640,GREEN,{a:seg(u,6,6.5)*(1-seg(u,6.8,7.2)),size:30});
  if(u>10.6)banner('1つ欠ければ、ほかがそろっていても動かない',RED,seg(u,10.6,11.2),634,30);
  pill('4つの鍵は、別々の会社が持っている',640,704,GOLD,{a:seg(u,12,12.6),size:26})},'road');
cap(.4,6.6,'通信機の能力、事前設定、SIMと加入者データ、網。鍵は4つ要る。');
cap(6.8,12.8,'1つ欠ければ、ほかがそろっていても動かない。4つの鍵は、別々の会社が持っている。');
for(let i=0;i<4;i++)ev(1.2+i*1.2,'tick');ev(8,'tick');ev(9.8,'tick');ev(10.4,'tick');ev(9.2,'no');ev(10.8,'buzz');

// ===== 6 事前設定：出荷の日の写真のまま。直す道も同じ橋の上 =====
scene(13,'事前設定 ＝ 出荷の日の前提が、15年残る',TAGT,(u,d,t)=>{bgPlant(t);
  const k=seg(u,6.1,6.8),a1=1-k;
  if(a1>0){x.save();x.globalAlpha=a1;
    const s=u*150;
    x.save();x.translate(0,56);
    line(0,432,1280,432,'rgba(147,160,181,.45)',3);for(let n=-1;n<16;n++){const ox=n*90-(s%90);line(ox,452,ox+40,452,'rgba(245,241,227,.22)',3)}
    const wt=(w,lab,col,dark)=>{const px=w-s;if(px<-80||px>1340)return;tower(px,430,150,'',{col:dark?'#56627a':col,a:dark?.7:1});txt(lab,px,468,26,dark?DIM:col,{w:900});if(dark)txt('✕',px,300,48,RED,{w:900})};
    wt(550,'4G',BLUE);wt(700,'3G',GOLD);wt(850,'4G',BLUE);wt(1300,'4G',BLUE);wt(1400,'3G',GOLD,true);wt(1600,'3G',GOLD,true);wt(1750,'4G',BLUE);
    const sl=930-s;if(sl>-40&&sl<1320){line(sl,240,sl,432,RED,3,{dash:[8,6]});txt('3G停波',sl,222,28,RED,{w:900})}
    x.restore();
    rr(140,190,1000,10,5,{fill:'#253044'});const pr=u*.1177;rr(140,190,1000*pr,10,5,{fill:GOLD,a:.8});circ(140+1000*pr,195,11,GOLD2,{glow:GOLD});line(140+500,180,140+500,210,RED,3);
    txt('出荷',140,172,26,GOLD,{al:'left',w:900});txt('15年',1140,172,26,DIM,{al:'right',w:900});
    tcMini(300,494,.5,{lights:1});
    rr(130,290,340,116,14,{fill:'rgba(8,16,30,.96)',stroke:GOLD,lw:3});tower(180,388,64,'',{col:GOLD});
    txt('出荷の日の設定',330,312,24,GOLD2,{w:900});txt('音声中心',330,346,34,INK,{w:900});txt('通話は3Gへ降りる',335,382,24,INK,{w:700});
    const sw=seg(u,4.8,5.4);if(sw>0){const tx=1400-s;if(tx>440)arrow(400,406,Math.min(tx-20,720),476,RED,{lw:4,dash:[8,8],a:sw});txt('降りる先がない',640,452,32,RED,{w:900,a:sw,glow:RED})}
    pill('網は変わる。クルマの設定は、出荷の日のまま',640,650,RED,{a:seg(u,5.2,5.8),size:30});
    tcNote(.9,'年数は説明用のイメージ');x.restore()}
  if(k>0){x.save();x.globalAlpha=k;x.translate(0,40);
    rr(50,300,240,220,16,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3});txt('サーバー',170,375,36,GOLD,{w:900});txt('直す指示',170,430,28,INK,{w:700});
    const fl=u>11.5;rr(990,300,250,220,16,{fill:'rgba(8,16,30,.95)',stroke:fl?GREEN:BLUE,lw:3,glow:fl?GREEN:null});txt('通信機',1115,340,30,BLUE,{w:900});txt('設定',1115,376,24,DIM,{w:700});txt(fl?'データ中心':'音声中心',1115,432,34,fl?GREEN:GOLD,{w:900});if(fl)check(1115,482,30,GREEN,seg(u,11.5,11.9));
    const YU=340,YL=500;
    for(let j=0;j<14;j++){const f=seg(u,8.1+j*.06,8.9+j*.06);x.save();x.translate(310+j*49+25,YU+f*f*240);x.rotate(f*(j%2?.8:-.6));x.globalAlpha*=1-f*.9;rr(-23,-12,46,24,6,{fill:'rgba(92,195,199,.14)',stroke:TEAL,lw:2.5});x.restore()}
    txt('SMSの道',640,290,32,TEAL,{w:900});
    tcLane(310,990,YL,GREEN,1);txt('出荷の前に用意した、別の道',640,550,30,GREEN,{w:900});
    const p1=seg(u,7.2,9.8);if(p1>0&&p1<1){let px=310+p1*680,py=YU;if(px>640){const f=seg(u,8.55,9.6);py=YU+f*f*260;px=640+f*60}tcEnv(px,py,TEAL,1-seg(u,9.4,9.9),1.3)}
    const p2=seg(u,9.4,11.4);if(p2>0&&p2<1)tcEnv(310+p2*680,YL,GREEN,1,1.3);
    if(u>8.9)txt('直す手段も、一緒に切れる',640,225,34,RED,{w:900,a:seg(u,8.9,9.5),glow:RED});
    pill('遠隔で直す道を、出荷の前に用意しておく',640,640,GREEN,{a:seg(u,11.8,12.4),size:30});
    x.restore()}},'deep');
cap(.4,6,'事前設定は、出荷の日の前提のまま残る。網のほうだけが変わる。');
cap(6.6,9.8,'直す指示をSMSで届ける設計は、SMSの道と一緒に切れる。');
cap(10,12.8,'遠隔で直す道を、出荷の前に用意しておく。');
ev(4.8,'alarm');ev(5.6,'no');ev(8.5,'down');ev(9.5,'no');ev(11.5,'ok');

// ===== 7 緊急通報：監視には映らない。事故の瞬間に初めて分かる =====
scene(12,'緊急通報 ＝ 事故の瞬間まで、見えない',TAGT,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8);
  rr(60,172,1160,150,16,{fill:'rgba(8,16,30,.94)',stroke:GREEN,lw:2.5,a:a0});txt('ふだんの監視',190,198,30,GREEN,{w:900,a:a0});txt('異常なし',1060,198,36,GREEN,{w:900,a:a0,glow:GREEN});
  for(let i=0;i<6;i++){const x0=90+i*190,cy=270;rr(x0,226,170,80,10,{stroke:i<5?'rgba(143,211,166,.4)':'rgba(147,160,181,.3)',lw:1.5,a:a0});
    if(i<5){x.save();x.globalAlpha*=a0;x.strokeStyle=GREEN;x.lineWidth=2.5;x.shadowColor=GREEN;x.shadowBlur=8;x.beginPath();for(let px=0;px<=166;px+=4){const ph=((px+t*90+i*23)%85)/85,v=Math.exp(-Math.pow((ph-.3)*14,2))*34-Math.exp(-Math.pow((ph-.38)*20,2))*12;px?x.lineTo(x0+2+px,cy-v):x.moveTo(x0+2+px,cy-v)}x.stroke();x.restore()}
    else{line(x0+8,cy,x0+162,cy,DIM,2,{a:a0*.5,dash:[3,7]});txt('通報専用',x0+85,cy-14,26,DIM,{w:900,a:a0});txt('線なし',x0+85,cy+18,24,DIM,{w:700,a:a0})}}
  const ca=seg(u,2.2,2.9),wk=u>7;
  tcMini(170,520,.5,{lights:0,a:ca,sos:wk});if(!wk)zz(210,420,u,ca);
  txt('通報専用の通信機',170,558,26,INK,{w:900,a:ca});txt('新しい方式に対応',170,590,24,GOLD2,{w:700,a:ca});
  rr(510,426,260,100,14,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,a:ca});txt('在圏の網',640,458,32,BLUE,{w:900,a:ca});txt('対応を表示',640,497,26,INK,{w:700,a:ca});
  rr(950,426,300,100,14,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:3,a:ca});txt('受付の側',1100,458,32,RED,{w:900,a:ca});txt('データつきの通報を受ける',1100,497,24,INK,{w:700,a:ca});
  line(290,476,510,476,DIM,2,{a:ca,dash:[4,8]});line(770,476,950,476,DIM,2,{a:ca,dash:[4,8]});
  const bad=u>5.4;
  [[170,GOLD,1],[640,bad?RED:GREEN,bad?0:1],[1100,GREEN,1]].forEach((l,i)=>{const s=seg(u,3+i*.6,3.5+i*.6);if(s>0){circ(l[0],388,15,l[1],{a:s,glow:l[1]});if(l[2])check(l[0],388,16,'#0b1730',s);else txt('✕',l[0],388,22,'#0b1730',{w:900,a:s})}});
  if(bad)txt('対応の表示が、なくなった',640,352,28,RED,{w:900,a:seg(u,5.4,6)*(1-seg(u,8.4,8.9))});
  if(u>7){tcPk([[250,476],[510,476]],seg(u,7.2,8.4),RED,'通報');if(u>8.4){txt('✕',510,476,64,RED,{w:900,a:seg(u,8.4,8.8),glow:RED});txt('事故の瞬間に、初めて分かる',640,352,32,RED,{w:900,a:seg(u,8.6,9.2),glow:RED})}}
  const tq=seg(u,9.6,10.2);if(tq>0){rr(980,610,250,54,12,{fill:'rgba(8,16,30,.95)',stroke:TEAL,lw:3,a:tq,glow:TEAL});txt('試験の受け口',1105,637,28,TEAL,{w:900,a:tq});path([[300,637],[975,637]],tq,TEAL,3,{dash:[8,8],a:.8});tcPk([[300,637],[975,637]],seg(u,10.3,11.4),TEAL,'試験')}
  pill('試しにかけられない。だから、試験の受け口を計画に入れる',640,690,TEAL,{a:seg(u,10.8,11.4),size:26})},'tense');
cap(.4,5,'緊急通報は、通信機、網、受付の側の3者がそろって動く。');
cap(5.2,8.6,'通報専用の通信機は、ふだん網に登録していない。監視には何も映らない。');
cap(8.8,11.6,'影響が出るのは事故の瞬間。試験の受け口を、計画に入れておく。');
ev(3.2,'tick');ev(3.8,'tick');ev(4.4,'tick');ev(5.5,'no');ev(7,'wake');ev(8.4,'alarm');ev(10.4,'ok');

// ===== 8 海外：国境のゲート。確かめる単位は相手の事業者ごと =====
scene(11,'海外 ＝ 確かめる単位は、相手の事業者ごと',TAGT,(u,d,t)=>{bgPlant(t);
  const LY=[290,385,480,575],NM=['相手A','相手B','相手C','相手D'],V=[[1,1,0],[0,1,1],[0,0,0],[1,0,0]],CX=[700,910,1120],HD=['IMSの音声','交換機の道のSMS','2G・3G'],a0=seg(u,.2,.8);
  line(470,240,470,625,RED,3,{dash:[10,8],a:a0});txt('国境',470,214,30,RED,{w:900,a:a0});
  HD.forEach((h,j)=>txt(h,CX[j],214,24,INK,{w:900,a:a0}));
  LY.forEach((y,i)=>{const sc=1.4+i*2.2,ra=seg(u,.3+i*.15,.8+i*.15),pass=i!==2;
    rr(40,y-40,1200,80,14,{stroke:'rgba(147,160,181,.25)',lw:2,a:ra});txt(NM[i],110,y-2,32,INK,{w:900,a:ra});
    V[i].forEach((v,j)=>{const on=seg(u,sc+j*.3,sc+j*.3+.3);const c=v?GREEN:RED;circ(CX[j]-50,y-2,16,on>0?c:'#2a3447',{a:ra,glow:on>.5?c:null});txt(on>.5?(v?'あり':'なし'):'？',CX[j]-24,y-2,30,on>.5?c:DIM,{al:'left',w:900,a:ra})});
    const cx=tcKf([[.4+i*2.2,215],[1.2+i*2.2,380],[sc+1.5,380],[sc+2.2,pass?560:380]],u);
    const bar=pass?1-seg(u,sc+1.3,sc+1.9):1;rr(462,y-38,16,70*bar,3,{fill:pass?GREEN:RED,a:ra,glow:pass?GREEN:RED,blur:8});
    tcMini(cx,y+22,.3,{lights:1,a:ra*(pass?1:1-seg(u,sc+1.8,sc+2.6)*.55)});
    if(u>sc+1.9){const q=seg(u,sc+1.9,sc+2.3);if(pass)check(cx+58,y-14,22,GREEN,q);else txt('✕',380,y-26,44,RED,{w:900,a:q,glow:RED})}});
  const rc=seg(u,5.6,6.2);if(rc>0)rr(36,LY[2]-46,1208,92,16,{stroke:RED,lw:4,a:rc*(1-seg(u,9.6,10.2)*.6),glow:RED});
  txt('音声中心の通信機は、ここで圏外になる',640,641,32,RED,{w:900,a:seg(u,6.2,6.8),glow:RED});
  pill('同じ国でも、事業者ごとに違う。国内で動いた設定が、国境で崩れる',640,689,GOLD,{a:seg(u,8.8,9.4),size:24});tcNote(.9,'表は説明用の例')},'deep');
cap(.4,5.6,'海外では、条件が相手の事業者ごとに違う。IMSの音声、SMSの古い道、2G・3G。');
cap(5.8,10.4,'全部ない網では、音声中心の通信機は圏外になる。確かめる単位は、国ではなく事業者だ。');
for(let i=0;i<4;i++)ev(1.4+i*2.2,'tick');ev(6,'alarm');

// ===== 9 段取り：台帳に鍵のランプ → 仕分け → 先に直し、少しずつ止める =====
scene(13,'段取り ＝ 直す手段が生きているうちに',TAGT,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),lerp2=(a,b,k)=>a+(b-a)*k;
  rr(50,172,500,318,16,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:3,a:a0});txt('台帳',104,200,34,GOLD,{w:900,a:a0});txt('車種・型・版ごと',300,200,24,DIM,{w:700,a:a0});
  const BX=[640,800,960,1120],BL=[['設定で','直る'],['更新が','要る'],['交換が','要る'],['役目を','終える']];
  BX.forEach((bx,i)=>{rr(bx-72,172,144,262,14,{fill:'rgba(8,16,30,.94)',stroke:TCK[i],lw:2.5,a:seg(u,4,4.6)});txt(BL[i][0],bx,200,28,TCK[i],{w:900,a:seg(u,4,4.6)});txt(BL[i][1],bx,236,28,TCK[i],{w:900,a:seg(u,4,4.6)})});
  const DEST=[0,1,2,-1,0,3];
  for(let i=0;i<6;i++){const y=256+i*38,ra=seg(u,.6+i*.45,1.1+i*.45),stuck=i===3,fl=seg(u,4.8+i*.45,5.7+i*.45);
    txt('車種'+'ABCDEF'[i],70,y,26,INK,{al:'left',w:900,a:ra});
    for(let j=0;j<4;j++){const on=seg(u,1+i*.45+j*.18,1.3+i*.45+j*.18),unk=stuck&&j>=2,cxx=330+j*55;
      if(unk)circ(cxx,y,13,DIM,{stroke:1,lw:2,a:ra*on});else circ(cxx,y,13,TCK[j],{a:ra*on,glow:TCK[j],blur:8});
      if(unk&&on>.5)txt('？',cxx,y+1,22,RED,{w:900,a:ra})}
    if(stuck&&u>3.6){const pa=.5+.5*Math.sin(t*6);rr(56,y-18,490,36,10,{stroke:RED,lw:3,a:seg(u,3.6,4.2)*(.5+.5*pa),glow:RED})}
    let cx=215,cy=y+3;
    if(!stuck&&fl>0){const dst=DEST[i];let n=0;for(let q=0;q<i;q++)if(DEST[q]===dst)n++;const e=ease(fl);cx=lerp2(215,BX[dst],e);cy=lerp2(y+3,410-n*44,e)-Math.sin(e*Math.PI)*50}
    tcMini(cx,cy+14,.22,{lights:0,a:ra})}
  const tl=seg(u,8.4,9);
  rr(50,522,660,48,10,{fill:'rgba(143,211,166,.14)',stroke:GREEN,lw:2.5,a:tl});txt('先に直す（SMSなどの道が生きているうち）',380,547,26,GREEN,{w:900,a:tl});
  if(tl>0)line(740,500,740,600,RED,4,{a:tl,dash:[8,6]});txt('停波',740,484,28,RED,{w:900,a:tl});
  if(u>9&&u<10.6)circ(tcKf([[9,80],[10.4,700]],u),546,10,GOLD2,{glow:GOLD});
  for(let i=0;i<3;i++){const bx=830+i*140,off=seg(u,10.6+i*.5,11.1+i*.5);tower(bx,596,62,'',{col:mix(TEAL,'#56627a',off),on:1-off,a:tl});rr(bx-40,606,80,12,4,{stroke:DIM,lw:1.5,a:tl});rr(bx-40,606,80*seg(u,10.8+i*.5,11.8+i*.5),12,4,{fill:GREEN,a:tl})}
  txt('少しずつ止める',1000,504,28,TEAL,{w:900,a:tl});txt('機種ごとに成功率',1240,640,24,GREEN,{al:'right',w:700,a:seg(u,10.8,11.4)});
  pill('答えが出ない車種が、最優先の調査対象',640,676,RED,{a:seg(u,11.6,12.2),size:28})},'road');
cap(.4,4.4,'台帳から始める。車種と通信機ごとに、4つの鍵を並べる。');
cap(4.6,8.2,'直る、更新が要る、交換が要る、役目を終える。に分ける。');
cap(8.6,12.6,'直す作業は停波より先に。止めるのは少しずつ。答えが出ない車種が最優先。');
for(let i=0;i<6;i++)ev(.8+i*.45,'tick');ev(4.8,'whoosh');ev(9,'ok');ev(11,'down');ev(11.8,'alarm');

// ===== 10 終 =====
scene(14,'',TAGT,(u,d,t)=>{endcard(u,t,'能力、設定、契約、網。','切りかえの4つの鍵：1つでも欠ければ、つながらない')},'bright');
cap(.8,6.5,'次に止まるのは、いつか4Gだ。この4つの鍵の台帳は、そのときも使える。');ev(2,'big');
