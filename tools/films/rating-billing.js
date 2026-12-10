const TAGR=['RATING AND BILLING',GOLD];
// ---------- 台本内の小さな部品（rb 接頭辞）----------
function rbNote(a=1,s='図は説明用のイメージ'){txt(s,1244,700,16,DIM,{al:'right',w:700,a})}
function rbBox(px,py,w,h,col,a=1,glow=0){rr(px,py,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a,glow:glow?col:null,blur:16})}
// 記録の紙。notch=1 で、更新後の「耳つき」の形
function rbDoc(px,py,col,a=1,s=1,notch=0){const w=40*s,h=52*s;x.save();x.globalAlpha*=a;x.fillStyle='#1c2431';x.strokeStyle=col;x.lineWidth=Math.max(2,2.6*s);x.shadowColor=col;x.shadowBlur=8;x.beginPath();x.moveTo(px-w/2,py-h/2);x.lineTo(px+w/2-10*s,py-h/2);x.lineTo(px+w/2,py-h/2+10*s);x.lineTo(px+w/2,py+h/2);x.lineTo(px-w/2,py+h/2);x.closePath();x.fill();x.stroke();x.shadowBlur=0;x.lineWidth=Math.max(1.5,2*s);
  for(let i=0;i<3;i++){x.beginPath();x.moveTo(px-w/2+7*s,py-h/2+18*s+i*10*s);x.lineTo(px+w/2-8*s,py-h/2+18*s+i*10*s);x.stroke()}
  if(notch){x.fillStyle=col;x.beginPath();x.moveTo(px+w/2,py-5*s);x.lineTo(px+w/2+15*s,py+3*s);x.lineTo(px+w/2,py+11*s);x.closePath();x.fill()}x.restore()}
// 装置ごとにばらばらの「生の形」。k=0 丸 1 四角 2 三角
function rbRaw(k,px,py,s,col,a=1){x.save();x.globalAlpha*=a;x.fillStyle='#1c2431';x.strokeStyle=col;x.lineWidth=3;x.shadowColor=col;x.shadowBlur=8;x.beginPath();if(k===0)x.arc(px,py,s*.5,0,7);else if(k===1)x.roundRect(px-s*.45,py-s*.45,s*.9,s*.9,5);else{x.moveTo(px,py-s*.52);x.lineTo(px+s*.52,py+s*.42);x.lineTo(px-s*.52,py+s*.42);x.closePath()}x.fill();x.stroke();x.restore()}
function rbCoin(px,py,r,col,a=1,s='¥'){circ(px,py,r,'rgba(8,16,30,.95)',{a});circ(px,py,r,col,{stroke:1,lw:Math.max(2,r*.16),a,glow:col,blur:8});if(s)txt(s,px,py+1,r*1.1,col,{w:900,a})}
function rbBelt(x1,x2,y,col,a,t){rr(x1,y-16,x2-x1,32,16,{fill:'rgba(147,160,181,.07)',stroke:col,lw:2,a:a*.55});line(x1+18,y,x2-18,y,col,2,{a:a*.35,dash:[10,14],off:-t*34})}
// 天秤。ang<0 で左が下がる。L,R は皿の上に描く関数（皿の中心を渡す）
function rbScale(cx,py,ang,col,a,L,R){const bl=150,c=Math.cos(ang),s=Math.sin(ang),lx=cx-bl*c,ly=py-bl*s,rx=cx+bl*c,ry=py+bl*s;
  line(cx,py,cx,py+192,DIM,5,{a});line(cx-52,py+192,cx+52,py+192,DIM,6,{a});
  line(lx,ly,rx,ry,col,7,{a,glow:col,blur:10});circ(cx,py,9,INK,{a});
  [[lx,ly,L],[rx,ry,R]].forEach(q=>{const px=q[0],yy=q[1];line(px,yy,px-48,yy+112,col,2.5,{a:a*.8});line(px,yy,px+48,yy+112,col,2.5,{a:a*.8});if(q[2])q[2](px,yy+112);line(px-60,yy+112,px+60,yy+112,col,6,{a});circ(px,yy,6,col,{a})})}
function rbDocStack(px,py,n,col,a=1){for(let i=0;i<n;i++)rr(px-26,py-12-i*10,52,10,3,{fill:'#1c2431',stroke:col,lw:2,a})}
function rbCoinStack(px,py,n,col,a=1){for(let i=0;i<n;i++){x.save();x.globalAlpha*=a;x.fillStyle='#10192c';x.strokeStyle=col;x.lineWidth=2.5;x.beginPath();x.ellipse(px,py-8-i*10,30,9,0,0,7);x.fill();x.stroke();x.restore()}}
function rbEnv(px,py,col,a=1,s=1){rr(px-26*s,py-18*s,52*s,36*s,6,{fill:'#1c2431',stroke:col,lw:2.5,a,glow:col,blur:10});x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=2.5;x.beginPath();x.moveTo(px-26*s,py-18*s);x.lineTo(px,py+3*s);x.lineTo(px+26*s,py-18*s);x.stroke();x.restore()}
const rbX=(s,px,py,sz,a=1)=>txt('×',px,py,sz,RED,{w:900,a,glow:RED});

// ===== 1 題 =====
scene(6,'',TAGR,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5),X=i=>260+i*152;
  for(let i=0;i<6;i++){const b=seg(u,1+i*.25,1.5+i*.25);circ(X(i),510,20,i%2?TEAL:GOLD,{stroke:1,lw:3,a:a*b});if(i<5)arrow(X(i)+28,510,X(i+1)-28,510,DIM,{a:a*b,lw:3})}
  const p=ease(seg(u,1.6,5)),q=along([[X(0),510],[X(5),510]],p);
  if(p>0&&p<1){if(p<.45)rbDoc(q[0],q[1]-52,GOLD,a,.8);else rbCoin(q[0],q[1]-52,22,GREEN,a)}
  title('記録から請求まで','鎖の各段で、持ち主と数と金額を合わせる',a,{y:240,size:84,k:'FROM RATING TO THE BILL'})},'deep');
cap(1,5.6,'記録が料金になり、請求書になるまで。各段で何が起き、どう合わせるのか。');ev(.6,'ding');

// ===== 2 六つの段：記録が姿を変えて請求になる =====
scene(11,'記録は、六つの段を通って請求になる',TAGR,(u,d,t)=>{bgPlant(t);
  const NX=i=>110+i*212,NY=410,NM=['収集','メディエーション','レーティング','累積','請求書','収納・督促'],NC=[BLUE,TEAL,GOLD,GREEN,BLUE,TEAL],a0=out(seg(u,.2,.8));
  rbBelt(70,1210,NY,DIM,a0,t);
  // 請求の問い合わせ：どこから？と、さかのぼる
  const q0=win(u,.4,3,.4);if(q0>0){pill('この請求の額は、どこから？',830,222,GOLD,{a:q0,size:34});const ex=NX(4)+(NX(0)-NX(4))*ease(seg(u,.9,2.4));arrow(NX(4),276,ex,276,GOLD,{a:q0,lw:5,dash:[10,8]})}
  const TK=[[1.8,0,0],[2.2,1,0],[2.35,1,1],[2.8,2,0],[3.2,0,2],[3.6,1,0]];
  const lv=TK.filter(q=>!q[2]).reduce((s,q)=>s+seg(u,q[0]+2.9,q[0]+3.2),0)/4;
  NM.forEach((n,i)=>{const a=out(seg(u,.4+i*.25,1+i*.25));circ(NX(i),NY,48,'rgba(8,16,30,.95)',{a});
    if(i===3&&lv>0){x.save();x.beginPath();x.arc(NX(i),NY,44,0,7);x.clip();x.fillStyle='rgba(143,211,166,.55)';x.fillRect(NX(i)-48,NY+44-88*lv,96,88*lv);x.restore()}
    circ(NX(i),NY,48,NC[i],{stroke:1,lw:4,a,glow:NC[i]});txt(n,NX(i),i%2?NY-92:NY+96,34,INK,{w:900,a})});
  // 累積：一つの契約に、金額が積み重なる
  {const ca=seg(u,2.2,2.8);rr(556,540,380,112,14,{fill:'rgba(143,211,166,.06)',stroke:GREEN,lw:2.5,a:ca,dash:[8,6]});txt('一つの契約',746,566,28,GREEN,{w:900,a:ca});
   TK.filter(q=>!q[2]).forEach((q,i)=>{const s0=q[0]+3,v=seg(u,s0,s0+.8);if(v<=0)return;const sx=NX(3),sy=NY+30,tx=610+i*76,ty=618,e=ease(v);rbCoin(sx+(tx-sx)*e,sy+(ty-sy)*e-Math.sin(Math.PI*e)*26,20,GREEN,1)})}
  TK.forEach(q=>{const p=seg(u,q[0],q[0]+3.2);if(p<=0||p>=1)return;const px=NX(0)+(NX(3)-NX(0))*p;let py=NY,al=1;
    if(q[2]){py+=seg(px,NX(1)-30,NX(1)+40)*128;al=1-seg(px,NX(1)+10,NX(1)+90)}
    const raw=1-seg(px,NX(1)-70,NX(1)-5),sc=1-seg(px,NX(3)-50,NX(3)-8),tag=seg(px,NX(2)-45,NX(2)+30);
    if(raw>0)rbRaw(q[1],px,py,58*sc,[GOLD,TEAL,BLUE][q[1]],al*raw);if(raw<1)rbDoc(px,py,GOLD2,al*(1-raw)*sc,1.2*sc);
    if(tag>0&&!q[2])rbCoin(px+34,py-36,20*sc,GREEN,tag);
    if(q[2]&&px>NX(1)+10){const l=seg(px,NX(1)+30,NX(1)+80)*al;pill(q[2]===1?'重複':'外す',NX(1)+8,NY+206,RED,{a:l,size:30})}});
  // 請求書が出て、お金が入る
  const bp=ease(seg(u,6.9,7.9));if(u>6.9){const bx=NX(3)+(NX(4)-NX(3))*bp;rbDoc(bx,NY,BLUE,seg(u,6.9,7.3),1.3);if(bp>.9)rbCoin(bx+3,NY+4,15,GOLD,1)}
  const cp=ease(seg(u,8.2,9.2));if(u>8.2&&cp<1)rbCoin(NX(4)+(NX(5)-NX(4))*cp,NY-6,22,GOLD,1);
  check(NX(5),NY,40,GREEN,seg(u,9.2,9.6));
  const pa=seg(u,6.4,6.9)*(1-seg(u,8.9,9.3));pill('累積で初めて、一つの契約の合計が決まる',640,690,GREEN,{a:pa,size:34});
  const ga=seg(u,9.4,10);for(let i=0;i<5;i++){const gx=NX(i)+106,k=.55+.45*Math.sin(t*5+i);circ(gx,NY,22,RED,{stroke:1,lw:3,a:ga*k,glow:RED});txt('!',gx,NY+1,30,RED,{w:900,a:ga*k})}
  pill('各段は別の部門が持つ。事故は、つなぎ目で起きる',640,690,GOLD,{a:ga,size:34});rbNote(seg(u,2,2.6))},'cool');
cap(.4,3,'請求の金額は、どの記録から出たのか。さかのぼると、六つの段がある。');cap(3.2,7.8,'メディエーションは形をそろえ、重複を除く。レーティングは料金表を当てて金額にする。');cap(8.2,10.8,'各段は、別の部門や別の製品が持つことが多い。');ev(.4,'tick');ev(1.8,'whoosh');ev(4.6,'no');ev(5.4,'no');ev(7,'ok');ev(8.4,'ding');ev(9.4,'alarm');

// ===== 3 つなぎ目：渡した側は正常、受けた側は読めない =====
scene(12,'つなぎ目の事故：渡した側は正常、受けた側は読めない',TAGR,(u,d,t)=>{bgPlant(t);
  const z=out(seg(u,.2,.8)),Y=420,D=2;
  rr(30,185,590,390,16,{fill:'rgba(127,168,245,.06)',stroke:BLUE,lw:2,dash:[8,8],a:z});rr(660,185,590,390,16,{fill:'rgba(92,195,199,.06)',stroke:TEAL,lw:2,dash:[8,8],a:z});
  txt('網の担当',325,222,38,BLUE,{w:900,a:z});txt('請求の担当',955,222,38,TEAL,{w:900,a:z});
  rbBelt(250,490,Y,DIM,z,t);rbBelt(790,1030,Y,DIM,z,t);
  const bad=seg(u,6.4,6.9)*(1-seg(u,8.6,9.2)),rc=mix(TEAL,RED,bad),fix=seg(u,8.6,9.2);
  rbBox(50,370,200,100,BLUE,z);txt('網の装置',150,Y,34,INK,{w:900,a:z});
  rbBox(490,320,300,170,GOLD,z,1);txt('メディエーション',640,358,34,INK,{w:900,a:z});
  rbBox(1030,370,200,100,rc,z,bad>.5);txt('後段',1130,Y-14,38,INK,{w:900,a:z});txt('読む側',1130,Y+28,28,DIM,{w:700,a:z});
  const sw=24+fix*8;rr(1022,Y-sw,16,sw*2,3,{fill:'#04070f',stroke:rc,lw:2,a:z});if(fix>0){x.save();x.globalAlpha*=fix;x.fillStyle=GOLD2;x.beginPath();x.moveTo(1038,Y-8);x.lineTo(1026,Y);x.lineTo(1038,Y+8);x.closePath();x.fill();x.restore()}
  // 灯
  circ(70,528,16,mix('#2a3447',GREEN,z),{glow:GREEN,a:z});txt('正常',100,528,34,GREEN,{al:'left',w:900,a:z});
  const lr=mix(GREEN,RED,bad),lt=bad>.5?'読めない':'読めた';circ(1050,528,16,lr,{glow:lr,a:seg(u,2.4,3)});txt(lt,1078,528,34,bad>.5?RED:GREEN,{al:'left',w:900,a:seg(u,2.4,3)});
  const up=win(u,3.4,5.2,.4);pill('ソフトの更新',150,300,GOLD,{a:up,size:32});
  const run=(s,nt,ok)=>{const p=(u-s)/D;if(p<=0)return;const age=u-s-D;if(p<1){rbDoc(270+748*p,Y,nt?GOLD2:INK,1,1.25,nt);return}
    if(ok){check(1130,320,34,GREEN,1-seg(age,.3,.9));return}
    rbDoc(1005-age*26,Y+age*age*300,GOLD2,1-seg(age,.35,.9),1.25,1);if(age>.1)rbX('',1070,Y-52,56,seg(age,.1,.3)*(1-seg(age,.9,1.4)))};
  [.7,1.2,1.7].forEach(s=>run(s,0,1));[4.4,4.9,5.4].forEach(s=>run(s,1,0));[8.2,8.8].forEach(s=>run(s,1,1));
  const nb=seg(u,6.6,7.2)*(1-seg(u,8.4,8.8));if(nb>0){circ(300,632,22,DIM,{stroke:1,lw:3,a:nb});txt('!',300,633,28,DIM,{w:900,a:nb});line(276,656,324,608,RED,5,{a:nb});txt('障害の表示は出ない',344,632,36,RED,{al:'left',w:900,a:nb})}
  const ct=out(seg(u,8.2,8.9));card(470,505,340,76,GOLD,ct,0);txt('受け渡しの契約',640,544,36,GOLD,{w:900,a:ct});
  [[150,325],[640,296],[1130,325]].forEach((q,i)=>{const a=seg(u,9.2+i*.25,9.7+i*.25);if(a>0)pill('持ち主',q[0],q[1],GOLD2,{a,size:32})});
  pill('外す条件は、請求の側が確認する',640,650,GREEN,{a:seg(u,10.6,11.2),size:34});rbNote(seg(u,1,1.6))},'tense');
cap(.4,4.2,'網から請求へ。記録は、メディエーションを通って後段に渡る。');cap(4.4,8.4,'網の側は正常でも、請求の側は読めない。障害の表示も出ない。');cap(8.8,11.8,'段ごとに持ち主を置き、渡す項目は契約として文書にする。');ev(.8,'tick');ev(1.3,'tick');ev(1.8,'tick');ev(4.4,'blip');ev(6.4,'no');ev(6.9,'no');ev(7.4,'no');ev(8.5,'tick');ev(10.3,'ok');ev(10.8,'ok');

// ===== 4 料金表の版：利用した時点の版を当てる =====
scene(10,'料金表は版で持つ。計算には利用した時点の版を使う',TAGR,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,.9)),TX=[250,390,530,790,990],AY=270,TY=478;
  line(90,AY,1190,AY,DIM,3,{a:a0});arrow(1150,AY,1190,AY,DIM,{a:a0,lw:3});txt('利用した日時',1040,AY-56,32,DIM,{w:700,a:a0});
  line(640,215,640,545,RED,3,{dash:[8,7],a:a0});txt('改定',640,192,38,RED,{w:900,a:a0});
  rr(90,TY,545,90,12,{fill:'rgba(92,195,199,.14)',stroke:TEAL,lw:3,a:a0});txt('料金表　旧版',362,TY+45,40,TEAL,{w:900,a:a0});
  rr(645,TY,545,90,12,{fill:'rgba(217,184,74,.14)',stroke:GOLD,lw:3,a:a0});txt('料金表　新版',917,TY+45,40,GOLD,{w:900,a:a0});
  const k=ease(seg(u,4.7,6.2)),g=ease(seg(u,1.8,3.2));
  TX.forEach((px,i)=>{const pre=i<3,ta=seg(u,.7+i*.25,1.2+i*.25);
    const tx0=pre?910:px,tx=tx0+(px-tx0)*k,col=pre?mix(RED,GREEN,k):GREEN;
    if(g>0)line(tx,TY-4,px,AY+34,col,3.5,{a:ta*Math.min(1,g*1.5),dash:[8,7],off:-t*30,glow:col});
    rbDoc(px,AY,INK,ta,1.15);
    const cc=pre?mix(GOLD,TEAL,k):GOLD,ca=seg(u,2.6+i*.15,3.1+i*.15);rbCoin(px,AY+96,28,cc,ca);
    if(pre){const w=ca*(1-k);if(w>0)rbX('',px,AY+96,58,w)}});
  const w1=win(u,2.8,5,.4);pill('改定前の利用に、新しい価格',330,422,RED,{a:w1,size:34});
  const w2=seg(u,6.4,7);pill('利用した時点の版を当てる',640,418,GREEN,{a:w2,size:36});rbNote(1)},'warm');
cap(.5,4.6,'今の料金表を過去の記録に当てると、改定前の利用に新しい価格が付く。');cap(4.9,9.6,'料金表は版で管理し、計算には、利用した時点の版を使う。');ev(.7,'tick');ev(2.8,'no');ev(5.2,'ok');ev(6.2,'ok');

// ===== 5 再計算：元の記録があれば、直して回せる =====
scene(10,'誤りは、元の記録から計算し直す',TAGR,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,.9)),Y1=300,Y2=520,fx=seg(u,2.6,3.2);
  rbBelt(262,468,Y1,DIM,a0,t);rbBelt(732,1230,Y1,DIM,a0,t);rbBelt(262,468,Y2,DIM,seg(u,6,6.6),t);
  rbBox(60,Y1-55,200,110,TEAL,a0);txt('元の記録',160,Y1+34,34,INK,{w:900,a:a0});for(let i=0;i<4;i++)if(u<3+i*.35||u>3+i*.35+.5)rbDoc(100+i*26,Y1-14,TEAL,a0,.7);
  rbBox(470,Y1-65,260,130,GOLD,a0,u>3&&u<6);txt('レーティング',600,Y1+8,36,INK,{w:900,a:a0});
  const fc=mix(RED,GREEN,fx);pill('料金表',600,Y1-104,fc,{a:a0,size:34});if(fx>0&&fx<1)ring(600,Y1-104,56+fx*40,GREEN,1-fx,4);
  for(let i=0;i<4;i++){const px=860+i*92,ok=u>3.4+i*.35+1.4;rbCoin(px,Y1,34,ok?GREEN:RED,seg(u,1+i*.2,1.5+i*.2));if(!ok)rbX('',px,Y1,50,seg(u,1.4+i*.2,1.9+i*.2))}
  for(let i=0;i<4;i++){const s=3+i*.35,p=seg(u,s,s+1.2);if(p>0&&p<1)rbDoc(290+(470-290)*p,Y1-4,GOLD2,Math.min(1,(1-p)*3),1)}
  txt('誤り',1000,Y1+74,34,RED,{w:900,a:seg(u,1.6,2.2)*(1-seg(u,3.6,4.2))});txt('直った',1000,Y1+74,34,GREEN,{w:900,a:seg(u,5.2,5.8)});
  const b2=seg(u,6,6.6);rbBox(60,Y2-55,200,110,DIM,b2);txt('加工後だけ',160,Y2+2,34,INK,{w:900,a:b2});
  rbBox(470,Y2-65,260,130,DIM,b2);txt('レーティング',600,Y2+8,36,DIM,{w:900,a:b2});
  for(let i=0;i<3;i++){const s=6.6+i*.45,v=u-s;if(v<0)continue;const p=ease(seg(v,0,1.1)),bk=seg(v,1.1,1.8),px=130+(420-130)*p-bk*110,al=Math.min(1,v*4)*(1-seg(v,1.7,2.1));
    rbDoc(px,Y2-4,DIM,al,1);
    if(v>1&&v<2.2)rbX('',444,Y2-4,60,Math.min(1,(v-1)*4)*(1-seg(v,1.9,2.2)))}
  pill('加工後の形だけだと、再計算できない',640,650,RED,{a:seg(u,8.4,9),size:34});
  pill('元の記録を保っておく',660,420,GREEN,{a:seg(u,5.8,6.4)*(1-seg(u,8.2,8.6)),size:34});rbNote(1)},'warm');
cap(.5,5.8,'料金表や設定の誤りは、元の記録から計算し直す。これが再計算（リレーティング）だ。');cap(6.2,9.8,'記録を加工後の形だけで持つと、再計算ができない。');ev(1,'tick');ev(2.8,'ok');ev(4.6,'ok');ev(7.7,'no');ev(8.2,'no');

// ===== 6 締め：遅れて届く記録 =====
scene(10,'締めのあとに届く記録を、どうするか',TAGR,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,.9)),lid=ease(seg(u,1.6,2.4)),isA=u>=5.6&&u<8.4,isB=u>=8.4;
  rr(60,190,540,140,12,{fill:'rgba(92,195,199,.12)',stroke:isB?GOLD:TEAL,lw:isB?4:3,a:a0,glow:isB?GOLD:null});txt('今月',108,232,38,TEAL,{al:'left',w:900,a:a0});
  rr(680,190,540,140,12,{fill:'rgba(127,168,245,.12)',stroke:isA?GOLD:BLUE,lw:isA?4:3,a:a0,glow:isA?GOLD:null});txt('来月',728,232,38,BLUE,{al:'left',w:900,a:a0});
  for(let k=0;k<8;k++)rbDoc(190+k*50,288,INK,seg(u,.7+k*.15,1.1+k*.15)*.85,.6);
  rr(630,172,20,170*lid,4,{fill:RED,a:a0,glow:RED});line(640,172,640,342,RED,3,{dash:[8,6],a:a0*(1-lid)});txt('締め',640,372,38,RED,{w:900,a:a0});
  const path=[[1190,404],[960,404],[760,340],[670,278]],lp=ease(seg(u,2.6,4.8));
  if(u>2.6&&u<5.4){const pt=along(path,lp),shake=u>4.8?Math.sin(u*40)*4:0;rbDoc(pt[0]+shake,pt[1],GOLD,1,1.25);pill('ローミングの記録',Math.max(Math.min(pt[0],1040),840),pt[1]+58,GOLD,{a:seg(u,2.6,3),size:30})}
  if(u>4.7&&u<5.5)ring(660,278,28+seg(u,4.7,5.5)*28,RED,1-seg(u,4.7,5.5),4);
  const A=out(seg(u,5.6,6.2))*(isB?.4:1),B=out(seg(u,7.6,8.2));
  card(40,430,590,196,GOLD,A,0);txt('次の月に回す',335,468,38,GOLD,{w:900,a:A});txt('処理は軽い',335,514,34,GREEN,{w:900,a:A});txt('利用者には',335,556,30,RED,{w:900,a:Math.min(A,seg(u,6.9,7.5))});txt('「身に覚えのない過去の利用」',335,594,30,RED,{w:900,a:Math.min(A,seg(u,6.9,7.5))});
  card(650,430,590,196,TEAL,B,0);txt('請求し直す',945,468,38,TEAL,{w:900,a:B});txt('正確になる',945,514,34,GREEN,{w:900,a:B});txt('手間と説明が増える',945,566,34,RED,{w:900,a:seg(u,8.8,9.4)});
  const mA=ease(seg(u,6.2,7.4));if(u>6.2&&u<8.4){const q=along([[670,278],[740,210],[860,282]],mA);rbDoc(q[0],q[1],GOLD,1,1.25)}
  const mB=ease(seg(u,8.2,9.2));if(u>8.2){const q=along([[860,282],[760,204],[640,198],[540,204],[480,288]],mB);rbDoc(q[0],q[1],GOLD,1,mB<1?1.25:.6)}
  pill('商品や相手ごとに、先に決めておく',640,668,GREEN,{a:seg(u,9.2,9.8),size:34})},'warm');
cap(.4,4.8,'請求は月などで締める。でも、ローミングの記録は、締めのあとに届く。');cap(5.2,9.8,'次の月に回すか、請求し直すか。商品や相手ごとに、先に決める。');ev(1.8,'thud');ev(4.8,'no');ev(6.4,'tick');ev(8.4,'tick');ev(9.4,'ok');

// ===== 7 漏れの四つの型、過大の三つの型 =====
scene(12,'漏れの四つの型、過大の三つの型',TAGR,(u,d,t)=>{bgPlant(t);
  const NX=[150,480,810,1140],NY=400,NM=['網','メディエーション','レーティング','累積'],NC=[BLUE,TEAL,GOLD,GREEN],a0=out(seg(u,.2,.7)),ov=seg(u,6.2,6.8),SP=400;
  rbBelt(90,1200,NY,DIM,a0,t);
  NM.forEach((n,i)=>{circ(NX[i],NY,50,'rgba(8,16,30,.95)',{a:a0});circ(NX[i],NY,50,NC[i],{stroke:1,lw:4,a:a0,glow:NC[i]});txt(n,NX[i],NY+90,i?34:40,INK,{w:900,a:a0})});
  txt('漏れ：取りこぼす',640,210,44,RED,{w:900,a:seg(u,.3,.8)*(1-ov)});txt('過大：取りすぎる',640,210,44,GOLD,{w:900,a:ov});
  const lab=(s,i,t0,t1,col)=>pill(s,NX[i],574,col,{a:win(u,t0,t1,.3),size:34});
  const xs=(s,from)=>NX[from]+(u-s)*SP,DS=1.25;
  {const g=win(u,.8,2.4,.3);if(g>0){rbDoc(NX[0]+100,NY-50,RED,g*.8,DS);txt('？',NX[0]+100,NY-50,48,RED,{w:900,a:g})}lab('記録が出ない',0,.9,2.6,RED)}
  {const px=xs(1.6,0);if(u>1.6&&px<NX[1])rbDoc(px,NY,INK,1,DS);const f=u-(1.6+(NX[1]-NX[0])/SP);if(f>0&&f<1.4){rbDoc(NX[1]+f*30,NY+f*f*120,INK,1-seg(f,.5,1.4),DS);rbX('',NX[1]+10,NY+100,56,seg(f,.1,.3)*(1-seg(f,.8,1.4)))}lab('途中で捨てられる',1,2.4,4.2,RED)}
  {const px=xs(2.8,0);if(u>2.8&&px<NX[3]-60){rbDoc(px,NY,INK,1,DS);const c=seg(px,NX[2]-40,NX[2]+20);rbCoin(px+36,NY-40,21,RED,c,'？')}lab('料金が当たらない',2,4.4,6,RED)}
  {const px=xs(3.4,0);if(u>3.4){const hov=px>NX[3]-95;rbDoc(Math.min(px,NX[3]-95),NY+(hov?Math.sin(u*9)*4:0),INK,1-seg(u,6.2,6.6),DS);if(hov)ring(NX[3]-95,NY,46,RED,(1-seg(u,6.2,6.6))*(.5+.5*Math.sin(u*8)),3)}lab('請求先がない',3,5.7,6.6,RED)}
  const extra=[[9.1,NX[3]-100],[9.9,NX[3]],[11.5,NX[3]+100]];extra.forEach(q=>{const c=seg(u,q[0],q[0]+.3);if(c>0)rbCoin(q[1],NY-135,28,RED,c)});
  {const px=xs(6.6,0);if(u>6.6&&px<NX[3]-60){const sp=seg(px,NX[1]-30,NX[1]+60);rbDoc(px,NY,INK,1,DS);rbDoc(px-sp*34,NY-sp*70,GOLD2,sp,DS)}lab('重複',1,7.4,9,GOLD)}
  {const lg=seg(u,8.2,8.7)*ov;if(lg>0){rbBox(NX[3]-110,NY-262,220,60,DIM,lg);txt('台帳：解約',NX[3],NY-232,34,DIM,{w:900,a:lg});line(NX[3]-88,NY-232,NX[3]+88,NY-232,RED,4,{a:lg})}
    const px=xs(8.0,1);if(u>8&&px<NX[3]-60)rbDoc(px,NY,INK,1,DS);lab('解約後の課金',3,9.1,10.5,GOLD)}
  {const px=xs(9.8,1);if(u>9.8&&px<NX[3]-60){rbDoc(px,NY,GOLD2,1,DS);pill('試験',px,NY-62,GOLD,{size:30})}lab('試験用の回線への課金',2,10,11.8,GOLD)}
  rbNote(1)},'tense');
cap(.4,6,'漏れの型は四つ。記録が出ない、捨てられる、料金が当たらない、請求先がない。');cap(6.3,11.8,'過大の型は三つ。重複、解約後の課金、試験用の回線への課金だ。');ev(1.2,'no');ev(3.3,'no');ev(4.6,'no');ev(5.9,'no');ev(9.1,'up');ev(9.9,'up');ev(11.5,'up');

// ===== 8 二つの見つけ方：件数は合っているのに、金額だけが傾く =====
scene(12,'二つの見つけ方：件数は広く、試験は深く',TAGR,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,.9)),X=[130,385,640,895,1150],NY=262,NM=['網','収集','メディエーション','レーティング','累積'],NC=[BLUE,TEAL,TEAL,GOLD,GREEN],TD=3.4;
  rbBelt(70,1210,NY,DIM,a0,t);
  NM.forEach((n,i)=>{circ(X[i],NY,28,'rgba(8,16,30,.95)',{a:a0});circ(X[i],NY,28,NC[i],{stroke:1,lw:3.5,a:a0});txt(n,X[i],NY+58,i>1?30:34,INK,{w:900,a:a0})});
  const S=[.5,.92,1.34,1.76,2.18,2.6,5.4],cnt=X.map((xx,k)=>S.filter(s=>u>=s+TD*(xx-130)/1020).length);
  X.forEach((xx,k)=>{rr(xx-46,352,92,50,10,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:2.5,a:a0});txt(String(cnt[k]),xx,378,38,GREEN,{w:900,a:a0})});
  S.forEach((s,i)=>{const p=(u-s)/TD;if(p<=0||p>=1)return;const px=130+1020*p,pr=i===6,al=1-seg(p,.96,1);rbDoc(px,NY,pr?GOLD:INK,al,pr?1.1:.9);if(px>X[3]-30)rbCoin(px+30,NY-34,15,pr?GOLD:GREEN,al*seg(px,X[3]-30,X[3]+20),'');if(pr)pill('試験',px,NY-62,GOLD,{size:30,a:al})});
  const cx1=340,cx2=940,py=490,sa=out(seg(u,.5,1.2));
  txt('件数',cx1-80,424,44,TEAL,{w:900,a:sa});txt('合っている',cx1+10,424,36,GREEN,{al:'left',w:900,a:seg(u,3.2,3.8)});
  rbScale(cx1,py,0,TEAL,sa,(px,yy)=>rbDocStack(px,yy,cnt[0],TEAL),(px,yy)=>rbDocStack(px,yy,cnt[4],TEAL));
  const tl=-.2*ease(seg(u,9,9.9)),ma=out(seg(u,5,5.7));
  txt('金額',cx2-80,424,44,GOLD,{w:900,a:ma});txt('合わない',cx2+10,424,36,RED,{al:'left',w:900,a:seg(u,9.9,10.5)});
  rbScale(cx2,py,tl,GOLD,ma,(px,yy)=>rbCoinStack(px,yy,Math.floor(7*seg(u,6.4,7.4)),GOLD,ma),(px,yy)=>rbCoinStack(px,yy,u>8.8?Math.floor(1+3*seg(u,8.8,9.3)):0,RED,ma));
  txt('期待した金額',cx2-105,668,30,GOLD,{w:700,a:seg(u,6.4,7)});txt('請求の金額',cx2+115,668,30,RED,{w:700,a:seg(u,8.8,9.4)});
  txt('網が作った数',cx1-105,668,30,TEAL,{w:700,a:sa});txt('通った数',cx1+115,668,30,TEAL,{w:700,a:sa});
  pill('件数が合っていても、金額は違うことがある',640,206,RED,{a:seg(u,10.2,10.8),size:36});rbNote(1)},'cool');
cap(.4,5.2,'一つは件数の比較。段ごとに数えて比べ、外れたら人に知らせる。常時、広く見る。');cap(5.5,11.6,'もう一つは試験の通信。金額を端から端まで確かめる。件数が合っていても、ここで見つかる。');ev(.6,'tick');ev(5.4,'whoosh');ev(9.2,'no');ev(10.2,'alarm');

// ===== 9 丸める場所と、たどれる請求 =====
scene(10,'丸める場所を先に決める。金額はたどれるようにする',TAGR,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,.9)),f=(1-seg(u,5.4,5.9)),g=seg(u,6,6.6);
  if(f>0){x.save();x.globalAlpha*=f;
    txt('段ごとにばらばらに丸める',340,205,38,RED,{w:900,a:a0});txt('決めた一か所で丸める',940,205,38,GREEN,{w:900,a:a0});line(640,180,640,660,DIM,2,{dash:[4,8],a:a0*.6});
    for(let i=0;i<3;i++){const y=290+i*66,T=1.2+i*.6,tr=seg(u,T,T+.5),ca=seg(u,.5+i*.2,1+i*.2);
      rr(150,y-28,140,56,10,{fill:'rgba(8,16,30,.95)',stroke:INK,lw:2.5,a:ca});txt(tr>.5?'1':'1.4',220,y,42,tr>.5?RED:INK,{w:900,a:ca});
      if(u>T&&u<T+1.3){const v=(u-T)/1.3;rr(284+v*10,y-8+v*v*50,22,14,3,{fill:RED,a:1-v*.2})}
      if(u>T+1.3)txt('0.4',360,y,34,RED,{w:900,a:.85*seg(u,T+1.3,T+1.7)});
      rr(790,y-28,140,56,10,{fill:'rgba(8,16,30,.95)',stroke:INK,lw:2.5,a:ca});txt('1.4',860,y,42,INK,{w:900,a:ca})}
    line(130,495,560,495,DIM,2,{a:seg(u,3.2,3.7)});line(730,495,1150,495,DIM,2,{a:seg(u,3.2,3.7)});
    const r1=seg(u,3.4,4),r2=seg(u,4.2,4.8);
    txt('明細の合計',130,538,34,INK,{al:'left',w:900,a:r1});txt('3',560,538,46,INK,{al:'right',w:900,a:r1});txt('請求の合計',130,594,34,INK,{al:'left',w:900,a:r2});txt('4',560,594,46,INK,{al:'right',w:900,a:r2});
    txt('明細の合計',730,538,34,INK,{al:'left',w:900,a:r1});txt('4.2',1150,538,46,INK,{al:'right',w:900,a:r1});txt('丸めて',730,594,34,INK,{al:'left',w:900,a:r2});txt('4',1150,594,46,INK,{al:'right',w:900,a:r2});
    const bd=seg(u,4.6,5);txt('合わない',340,652,42,RED,{w:900,a:bd,glow:RED});txt('合う',940,652,42,GREEN,{w:900,a:bd,glow:GREEN});check(1030,648,38,GREEN,bd);x.restore()}
  if(g>0){const B=[['請求の金額',GOLD,225],['どの記録から',TEAL,640],['どの料金表（版）で',BLUE,1055]];
    B.forEach((b,i)=>{const a=out(seg(u,6.1+i*.3,6.7+i*.3));rbBox(b[2]-165,230,330,170,b[1],a,1);txt(b[0],b[2],360,34,INK,{w:900,a});
      if(i===0)rbCoin(b[2],290,30,GOLD,a);
      if(i===1)for(let k=0;k<3;k++)rbDoc(b[2]-36+k*36,290,TEAL,a,.8);
      if(i===2){rr(b[2]-60,268,56,44,5,{fill:'#10192c',stroke:TEAL,lw:2.5,a});rr(b[2]+4,268,56,44,5,{fill:'#10192c',stroke:GOLD,lw:2.5,a});txt('旧',b[2]-32,290,26,TEAL,{w:900,a});txt('新',b[2]+32,290,26,GOLD,{w:900,a})}});
    arrow(395,315,470,315,DIM,{a:g,lw:4});arrow(810,315,885,315,DIM,{a:g,lw:4});
    const p=ease(seg(u,6.8,8.4));
    line(225,402,225,460,GOLD,3,{a:g,dash:[6,6]});path([[225,460],[640,460],[1055,460]],p,GOLD,5,{glow:GOLD});const q=along([[225,460],[640,460],[1055,460]],p);circ(q[0],q[1],11,GOLD,{glow:GOLD,a:p>0&&p<1?1:0});line(640,402,640,460,GOLD,3,{a:seg(u,7.4,7.8),dash:[6,6]});line(1055,402,1055,460,GOLD,3,{a:seg(u,8.2,8.6),dash:[6,6]});
    [['問い合わせの対応',250],['監査',640],['再計算',1030]].forEach((q2,i)=>pill(q2[0],q2[1],545,GOLD,{a:seg(u,8.4+i*.25,8.9+i*.25),size:34}));
    txt('すべて、この追跡に頼る',640,625,36,INK,{w:900,a:seg(u,9,9.6)})}
  rbNote(1,'数字は説明用のイメージ')},'warm');
cap(.4,5.4,'丸めの場所は、先に決める。ばらばらに丸めると、合計が合わなくなる。');cap(5.8,9.8,'請求の金額は、どの記録から、どの料金表で出たか、たどれるようにする。');ev(1.4,'tick');ev(2,'tick');ev(2.6,'tick');ev(4.6,'no');ev(4.9,'ok');ev(7.2,'tick');ev(8.6,'ok');

// ===== 10 網の変更を、請求の受入試験につなぐ =====
scene(13,'網の変更を、請求の受入試験につなぐ',TAGR,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,.9)),GX=780,TY=290,key=K=>{if(u<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++)if(u<K[i+1][0])return K[i][1]+(K[i+1][1]-K[i][1])*ease(seg(u,K[i][0],K[i+1][0]));return K[K.length-1][1]};
  const rod=key([[0,1],[7.6,1],[7.9,0],[8.4,0],[8.7,1],[9.3,1],[9.6,0],[10.0,0],[10.2,1],[10.7,1],[10.9,0]]),ga=out(seg(u,1,1.6));
  const ang=rod>.5?0:1.35*(1-rod),ex=GX+Math.sin(ang)*110,ey=236+Math.cos(ang)*110,rcol=mix(GREEN,RED,rod);
  txt('受入試験',GX,200,40,GOLD,{w:900,a:ga});rr(GX-34,228,68,12,4,{fill:DIM,a:ga});line(GX,236,ex,ey,rcol,12,{a:ga,glow:rcol});
  rbBelt(60,930,TY,DIM,a0,t);
  const P=[[3.2,4.3,0],[6.6,7.5,1],[8.8,9.4,1],[10.2,10.8,1]];let rs=0;P.forEach(q=>{if(u>q[1])rs=q[2]?1:2});
  const rc=rs===0?DIM:rs===1?GREEN:RED;rbBox(660,470,240,110,rc,a0,rs>0);txt('請求の側',780,508,36,INK,{w:900,a:a0});txt(rs===1?'読めた':rs===2?'読めない':'',780,552,32,rc,{w:900});
  rbBox(945,235,330,300,GREEN,a0);txt('変更の実施',1110,270,36,GREEN,{w:900,a:a0});
  const T=[['新しい装置',[[0,220,290],[6.5,220,290],[7,640,290],[7.6,640,290],[9,1110,340]]],['ソフトの更新',[[0,220,360],[8,220,360],[8.3,220,290],[8.7,640,290],[9.6,640,290],[10.5,1110,410]]],['新しい料金の区分',[[0,220,430],[9.6,220,430],[10,220,290],[10.4,640,290],[11,640,290],[11.8,1110,480]]]];
  // 1 枚目は、試験に落ちて戻り、直してから再び門へ
  T[0][1]=[[0,220,290],[1.8,220,290],[3,640,290],[4.6,640,290],[5,520,290],[6,520,290],[6.5,640,290],[7.6,640,290],[9,1110,340]];
  T.forEach((q,i)=>{const w=tw(q[0],32,900)+40,K=q[1];let px,py;{const xs=K.map(k=>[k[0],k[1]]),ys=K.map(k=>[k[0],k[2]]);px=key(xs);py=key(ys)}
    const a=seg(u,.4+i*.2,1+i*.2),sh=(i===0&&u>4.2&&u<4.7)?Math.sin(u*50)*5:0;
    rr(px-w/2+sh,py-30,w,60,10,{fill:'#1c2431',stroke:GOLD,lw:3,a,glow:GOLD,blur:10});txt(q[0],px+sh,py+1,32,GOLD2,{w:900,a})});
  P.forEach(q=>{const p=seg(u,q[0],q[1]);if(p>0&&p<1){const yy=335+130*ease(p);rbDoc(GX,yy,GOLD,1,.9);pill('試験',GX-74,yy,GOLD,{size:28})}
    if(p>=1&&q[2]){const e=seg(u,q[1]+.1,q[1]+.9);if(e>0&&e<1){rbEnv(GX+80,335+130*ease(e),TEAL,1,1);pill('通知',GX+168,335+130*ease(e),TEAL,{size:28})}}
    if(p>=1&&!q[2]&&u<q[1]+1)rbX('',GX,470,64,1-seg(u,q[1]+.6,q[1]+1))});
  pill('直す',520,380,GOLD,{a:win(u,5,6.4,.3),size:34});
  pill('変更の通知を請求の側へ出す責任も、手順に書く',640,655,GREEN,{a:seg(u,11.6,12.3),size:32});rbNote(0)},'tense');
cap(.4,5.8,'新しい装置、ソフトの更新、新しい料金の区分は、記録の形式を変える。');cap(6,12.4,'だから、請求の側の受入試験と変更の通知を、網の変更の手順に入れる。');ev(1,'tick');ev(4.3,'no');ev(5.2,'tick');ev(7.5,'ok');ev(7.9,'tick');ev(9.4,'ok');ev(10.8,'ok');ev(11.8,'ok');

scene(14,'',TAGR,(u,d,t)=>{endcard(u,t,'数が合うだけでは、足りない。','料金計算から請求まで：持ち主、版、突きあわせ')},'bright');
cap(.8,6.5,'段ごとに持ち主を決め、料金表は版で持ち、元の記録を残す。');cap(7,12.8,'件数と試験の通信で突きあわせ、網の変更のたびに、請求の側でも確かめる。');ev(2,'big');
