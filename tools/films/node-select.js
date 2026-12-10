const TAGN=['HOW THE NETWORK PICKS A NODE',TEAL];
// ---------- 台本内の小さな部品（ns 接頭辞）----------
const nsL=(a,b,k)=>a+(b-a)*k;
function nsNote(a=1){txt('図は説明用のイメージ',1244,700,14,DIM,{al:'right',w:700,a})}
// 装置の箱。load を渡すと、箱の下に負荷バーが付く
function nsNode(px,py,label,col,a=1,o={}){const w=o.w||150,h=o.h||(o.sub||o.load!==undefined?68:56),k=o.dim?.4:1,A=a*k;
  rr(px-w/2,py-h/2,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:o.on?(o.onCol||col):col,lw:o.on?3.8:2.4,a:A,glow:o.on?(o.onCol||col):null});
  if(o.sub){txt(label,px,py-10,o.size||26,col,{w:900,a:A});txt(o.sub,px,py+17,o.subSize||16,o.subCol||DIM,{w:700,a:A})}
  else if(o.load!==undefined){txt(label,px,py-10,o.size||26,col,{w:900,a:A});rr(px-46,py+10,92,10,4,{stroke:DIM,lw:1.5,a:A});if(o.load>0)rr(px-45,py+11,Math.max(2,90*o.load),8,3,{fill:mix(GREEN,RED,clamp(o.load*1.4-.2)),a:A})}
  else txt(label,px,py,o.size||26,col,{w:900,a:A})}
// 小さな装置（棚に並ぶサーバー）
function nsSrv(px,py,col,a=1,o={}){const w=o.w||104,h=o.h||46,k=o.dim?.4:1;
  rr(px-w/2,py-h/2,w,h,9,{fill:'rgba(8,16,30,.95)',stroke:col,lw:o.on?3.6:2.2,a:a*k,glow:o.on?col:null});
  line(px-w/2+14,py-8,px+w/2-34,py-8,col,2,{a:a*k*.6});line(px-w/2+14,py+8,px+w/2-34,py+8,col,2,{a:a*k*.6});circ(px+w/2-18,py,5,o.on?col:DIM,{a:a*k,glow:o.on?col:null})}
function nsPhone(px,py,a=1,col=GOLD,on=0){rr(px-30,py-54,60,108,12,{fill:'#0b1730',stroke:col,lw:3,a,glow:on?col:null});rr(px-22,py-40,44,70,4,{fill:'#111c30',a});circ(px,py+43,4,DIM,{a})}
function nsDot(px,py,col,a=1,r=9){circ(px,py,r,col,{a,glow:col,blur:20});circ(px,py,r*.45,'#fff',{a})}
function nsFrame(px,py,w,h,col,label,a=1){rr(px,py,w,h,16,{stroke:col,lw:2.5,a,fill:'rgba(8,16,30,.4)'});if(label)txt(label,px+20,py+20,18,col,{al:'left',w:900,a})}
function nsX(px,py,s,a=1){line(px-s,py-s,px+s,py+s,RED,6,{a,glow:RED});line(px-s,py+s,px+s,py-s,RED,6,{a,glow:RED})}
// 区間の値の補間
function nsKf(u,K){if(u<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++){if(u<K[i+1][0])return nsL(K[i][1],K[i+1][1],ease(seg(u,K[i][0],K[i+1][0])))}return K[K.length-1][1]}
// 「いま選んでいる」光が巡回して止まる。-1：まだ、n：最終
function nsPick(u,a,b,fin,n=3){if(u<a)return -1;if(u>=b)return fin;return Math.floor((u-a)/.22)%n}
// 札（チップ）の並び。chips=[{s,col,bad}]
function nsLay(chips,size,gap){const w=chips.map(c=>tw(c.s,size,900)+26);const tot=w.reduce((p,q)=>p+q,0)+gap*(chips.length-1);let p=-tot/2;const xs=w.map(ww=>{const c=p+ww/2;p+=ww+gap;return c});return{w,tot,xs}}
function nsChip(px,py,w,s,col,a,size,bad,glow){const h=size+14;rr(px-w/2,py-h/2,w,h,10,{fill:'rgba(8,16,30,.96)',stroke:bad?RED:col,lw:bad?3.4:2.4,a,glow:bad?RED:(glow?col:null)});txt(s,px,py+1,size,bad?RED:col,{w:900,a})}
function nsTile(cx,cy,chips,size,o={}){const L=nsLay(chips,size,8),a=o.a??1;x.save();x.translate(cx,cy);x.rotate(o.rot||0);
  chips.forEach((c,i)=>{const of=(o.off&&o.off[i])||[0,0];nsChip(L.xs[i]+of[0],of[1],L.w[i],c.s,c.col,a,size,c.bad,o.glow)});
  if(o.ring){rr(-L.tot/2-8,-(size+14)/2-8,L.tot+16,size+30,14,{stroke:GOLD,lw:3,a:a*o.ring,glow:GOLD})}x.restore();return L}

// ===== 1 題 =====
scene(6,'',TAGN,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  const seq=[0,4,1,3,2],X=i=>465+i*86,st=1.6,sp=.5,fin=u>=st+sp*4;
  for(let i=0;i<5;i++){const k=out(seg(u,.8+i*.15,1.5+i*.15)),sel=fin&&i===2;rr(430+i*86,440,70,56,10,{stroke:sel?GOLD:DIM,lw:2.5,a:k,fill:sel?'rgba(217,184,74,.2)':null,glow:sel?GOLD:null})}
  let j=0,mf=0;if(u>=st){j=Math.min(4,Math.floor((u-st)/sp));mf=j>=4?0:(u-st)/sp-j}
  const p0=seq[j],p1=seq[Math.min(j+1,4)],mx=nsL(X(p0),X(p1),ease(mf)),my=416-40*Math.sin(Math.PI*mf);
  nsDot(mx,my,GOLD,seg(u,1.2,1.7),10);
  title('ノードの選び方','たくさんの装置から、相手をどう決めるか',a,{y:210,size:84,k:'HOW THE NETWORK PICKS A NODE'})},'deep');
cap(1,5.6,'同じ役割の装置が、いくつもある。そのなかから、どれか1つを選ぶ。網は、これをどうやっているのか。');ev(.6,'ding');ev(4.2,'ok');

// ===== 2 入口：スマホがつながるたびに =====
const NS2={S:[222,388],A:[600,285],B:[600,360],C:[1050,450],D:[1050,540]};
scene(12,'入口 ＝ スマホがつながるたびに、どれかに決める',TAGN,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.3,.9),S=NS2.S,P=(p,q)=>seg(u,p,q),g=(n)=>[n[0]-86,n[1]];
  nsPhone(80,440,a,GOLD,u<1.2?1:0);txt('スマホ',80,515,17,DIM,{w:700,a});tower(215,505,120,'基地局',{a});
  if(u>.4&&u<1.3){const q=((u-.4)*1.1)%1;ring(80,440,40+q*50,GOLD,(1-q)*.7,3)}
  nsFrame(470,205,260,205,GREEN,'近い拠点',a);nsFrame(900,360,300,240,DIM,'遠い拠点',a);
  [NS2.A,NS2.B,NS2.C,NS2.D].forEach(n=>line(S[0],S[1],n[0]-86,n[1],DIM,2,{dash:[4,9],a:a*.3}));
  const aOn=u>1.9&&u<3.4,cOn=u>5.0&&u<5.9,load=P(8.7,11.5);
  nsNode(...NS2.A,'出口の装置',GREEN,a,{w:170,load:u>7.6?load:0,on:aOn||load>.8,onCol:load>.8?RED:GREEN});
  nsNode(...NS2.B,'出口の装置',GREEN,a,{w:170,load:0});
  nsNode(...NS2.C,'出口の装置',DIM,a,{w:170,on:cOn,onCol:RED});
  nsNode(...NS2.D,'合わない相手',RED,a,{w:170});
  // 近い：すぐ着く
  if(u>1&&u<1.95)nsDot(...along([S,g(NS2.A)],ease(P(1,1.9))),GOLD);
  if(u>1.9&&u<3.3)check(NS2.A[0]+112,NS2.A[1],26,GREEN,seg(u,1.9,2.2)*(1-seg(u,3,3.3)));
  // 遠い：ゆっくり着く
  if(u>2.8&&u<5.05)nsDot(...along([S,g(NS2.C)],P(2.8,5.0)),GOLD);
  // 合わない：着いて、失敗
  if(u>5.5&&u<6.55)nsDot(...along([S,g(NS2.D)],ease(P(5.5,6.5))),GOLD);
  if(u>=6.5&&u<7.7){nsX(NS2.D[0]-112,NS2.D[1],16,seg(u,6.5,6.8)*(1-seg(u,7.3,7.7)))}
  if(u>6.9&&u<7.8)nsDot(...along([g(NS2.D),S],ease(P(6.9,7.7))),RED,1-seg(u,7.4,7.8));
  // 偏る：同じ装置ばかり
  for(let i=0;i<6;i++){const s0=8.0+i*.5;if(u>s0&&u<s0+.8)nsDot(...along([S,g(NS2.A)],ease(P(s0,s0+.75))),GOLD,1,7)}
  // かかる時間
  const ta1=win(u,.9,2.7,.25)*a,ta2=win(u,2.7,5.7,.25)*a,k1=P(1,1.9)*.2,k2=P(2.8,5.0)*.9;
  [[ta1,k1],[ta2,k2]].forEach(q=>{if(q[0]>0){txt('かかる時間',330,668,19,INK,{al:'right',w:900,a:q[0]});rr(350,657,430,22,6,{stroke:DIM,lw:2,a:q[0]});if(q[1]>0)rr(352,659,Math.max(2,426*q[1]),18,4,{fill:mix(GREEN,RED,clamp(q[1]/.8)),a:q[0]})}});
  pill('遠い拠点を経由して、遅くなる',640,632,RED,{a:win(u,4.6,6.0,.4),size:22});
  pill('合わない相手に届いて、失敗する',640,632,RED,{a:win(u,6.9,8.2,.4),size:22});
  pill('同じ装置ばかり選ぶと、負荷が偏る',640,632,RED,{a:seg(u,10.2,10.8),size:22});
  nsNote(seg(u,1,1.6))},'tense');
cap(.5,5.4,'スマホがつながるたびに、網は使う装置を1つ決める。同じ役割の装置が、いくつもあるからだ。');
cap(5.7,11.6,'遠い拠点を選ぶと遅くなる。合わない相手に届くと失敗する。同じ装置ばかり選ぶと、負荷が偏る。');
ev(1,'whoosh');ev(1.9,'tick');ev(2.8,'whoosh');ev(6.5,'no');ev(8.2,'tick');ev(10.2,'alarm');

// ===== 3 だれが、だれを選ぶのか =====
const N3={B:[100,430],M:[[360,340],[360,430],[360,520]],S:[[900,285],[900,341],[900,397]],P:[[900,520],[900,572],[900,624]]};
scene(11,'だれが、だれを選ぶのか',TAGN,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.3,.9),P=(p,q)=>seg(u,p,q);
  const iM=nsPick(u,1.3,2.9,1),iS=nsPick(u,4.3,5.9,1),iP=nsPick(u,6.9,8.5,1);
  // 枠
  rr(290,262,140,310,14,{stroke:TEAL,lw:2.5,a,fill:'rgba(8,16,30,.4)'});txt('制御の装置',360,220,26,TEAL,{w:900,a});txt('MME／AMF',360,246,16,DIM,{w:700,a});
  rr(810,205,180,225,14,{stroke:BLUE,lw:2.5,a,fill:'rgba(8,16,30,.4)'});txt('中継の装置',900,226,24,BLUE,{w:900,a});txt('S-GW／SMF',900,250,15,DIM,{w:700,a});
  rr(810,440,180,225,14,{stroke:GOLD,lw:2.5,a,fill:'rgba(8,16,30,.4)'});txt('出口の装置',900,462,24,GOLD,{w:900,a});txt('P-GW／SMF',900,486,15,DIM,{w:700,a});
  // 候補への薄い線
  N3.M.forEach(n=>line(160,430,n[0]-52,n[1],DIM,2,{dash:[4,9],a:a*.25}));
  N3.S.forEach(n=>line(412,430,n[0]-52,n[1],DIM,2,{dash:[4,9],a:a*(u>3.6?.25:0)}));
  N3.P.forEach(n=>line(412,430,n[0]-52,n[1],DIM,2,{dash:[4,9],a:a*(u>6.2?.25:0)}));
  // 選ばれた道
  path([[160,430],[308,430]],P(2.9,3.7),GOLD,4,{glow:GOLD});
  path([[412,430],[848,341]],P(5.9,6.8),BLUE,4,{glow:BLUE});
  path([[412,430],[848,572]],P(8.5,9.4),GOLD,4,{glow:GOLD});
  // 装置
  N3.M.forEach((n,i)=>nsSrv(...n,TEAL,a,{on:iM===i,dim:u>=2.9&&i!==1}));
  N3.S.forEach((n,i)=>nsSrv(...n,BLUE,a,{on:iS===i,dim:u>=5.9&&i!==1}));
  N3.P.forEach((n,i)=>nsSrv(...n,GOLD,a,{on:iP===i,dim:u>=8.5&&i!==1}));
  nsNode(...N3.B,'基地局',TEAL,a,{w:120});
  if(u>2.9&&u<3.75)nsDot(...along([[160,430],[308,430]],ease(P(2.9,3.7))),GOLD);
  if(u>5.9&&u<6.85)nsDot(...along([[412,430],[848,341]],ease(P(5.9,6.8))),BLUE);
  if(u>8.5&&u<9.45)nsDot(...along([[412,430],[848,572]],ease(P(8.5,9.4))),GOLD);
  pill('重みか、指名で',230,480,TEAL,{a:seg(u,3.2,3.8),size:18});
  pill('位置の名前から',630,385,BLUE,{a:seg(u,6.2,6.8),size:19});
  pill('接続先の名前から',630,500,GOLD,{a:seg(u,8.8,9.4),size:19});
  pill('出口を選ぶのは、制御の装置。中継の装置ではない',330,665,RED,{a:seg(u,9.6,10.2),size:18});
  pill('5G では、SMF が UPF も選ぶ',330,615,DIM,{a:seg(u,9.8,10.4),size:18,tc:INK})},'road');
cap(.5,5.8,'基地局は、制御の装置（MME／AMF）を1つ選ぶ。その装置が、次の相手を選んでいく。');
cap(6.1,10.6,'位置から中継の装置（S-GW）、接続先から出口の装置（P-GW）。選ぶのは制御の装置。');
ev(1.3,'tick');ev(2.9,'ok');ev(4.3,'tick');ev(5.9,'ok');ev(6.9,'tick');ev(8.5,'ok');ev(9.6,'tick');

// ===== 4 4G：名前を組み立てて、DNS に渡す =====
scene(11,'4G ＝ 宛名を組み立てて、DNS に渡す',TAGN,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.3,.9),P=(p,q)=>seg(u,p,q),size=24;
  const rows=[
    {y:300,t0:1.0,ps:3.6,col:BLUE,chips:[{s:'位置の印',col:BLUE},{s:'mnc001.mcc001',col:TEAL},{s:'3gppnetwork.org',col:'#C9D3E6'}],node:[1150,300,'中継の装置',BLUE,'S-GW']},
    {y:470,t0:4.2,ps:6.8,col:GOLD,chips:[{s:'接続先 internet',col:GOLD},{s:'mnc001.mcc001',col:TEAL},{s:'3gppnetwork.org',col:'#C9D3E6'}],node:[1150,470,'出口の装置',GOLD,'P-GW']}];
  nsNode(930,385,'DNS',TEAL,a,{w:170,h:84,sub:'名前から相手を引く',subSize:15});
  rows.forEach(r=>{const L=nsLay(r.chips,size,10),cx=470;
    r.chips.forEach((c,i)=>{const s0=r.t0+i*.45,e=ease(P(s0,s0+.75)),al=P(s0,s0+.3),dx=[-320,0,320][i],dy=[90,-120,90][i];
      nsChip(cx+L.xs[i]+dx*(1-e),r.y+dy*(1-e),L.w[i],c.s,c.col,al*a,size,false,e>.98)});
    const gl=P(r.t0+2.0,r.t0+2.5);if(gl>0)rr(cx-L.tot/2-8,r.y-26,L.tot+16,52,14,{stroke:GOLD,lw:3,a:gl*.9*a,glow:GOLD});
    const end=cx+L.tot/2+10;
    // 名前が DNS へ、答えが装置へ
    const pk=[[end,r.y],[843,385]],pk2=[[1017,385],[r.node[0]-84,r.node[1]]];
    path(pk,P(r.ps,r.ps+1),DIM,2,{a:.6});
    if(u>r.ps&&u<r.ps+1.05)nsDot(...along(pk,ease(P(r.ps,r.ps+1))),r.col);
    if(u>r.ps+1&&u<r.ps+2.05){nsDot(...along(pk2,ease(P(r.ps+1,r.ps+2))),r.col)}
    if(u>r.ps+.8)path(pk2,P(r.ps+1,r.ps+2),DIM,2,{a:.6});
    nsNode(r.node[0],r.node[1],r.node[2],r.node[3],a,{w:170,sub:r.node[4],on:u>r.ps+2});
  });
  nsNode(930,385,'DNS',TEAL,a,{w:170,h:84,sub:'名前から相手を引く',subSize:15,on:(u>3.8&&u<5)||(u>7&&u<8.2)});
  txt('値は説明用の架空の例',1244,700,14,DIM,{al:'right',w:700,a:seg(u,1,1.6)})},'cool');
cap(.5,5.2,'宛名ラベルを作るように、位置や接続先の値に、網の印を決まりの順で並べて名前にする。');
cap(5.5,8.6,'その名前を、電話帳のような DNS に渡して、相手を引く。');
cap(8.8,10.8,'位置からは中継の装置（S-GW）、接続先（APN）からは出口の装置（P-GW）。');
ev(1.2,'tick');ev(1.65,'tick');ev(2.1,'tick');ev(3.4,'ok');ev(4.4,'tick');ev(4.85,'tick');ev(5.3,'tick');ev(6.6,'ok');ev(5.6,'whoosh');ev(8.2,'ok');

// ===== 5 名前の決まりは 2 つ：桁と並び（仕分け機） =====
function ns5Wall(open,shake,a){const sx=Math.sin(shake*40)*5*Math.max(0,1-shake);
  rr(930,300,290,270,16,{fill:'rgba(8,16,30,.8)',stroke:TEAL,lw:3,a});txt('DNS',1075,326,24,TEAL,{w:900,a});
  for(let i=0;i<3;i++){const e=out(seg(open,0,1)),yy=nsL(480,440-i*44,e);if(e>0){rr(950,yy,250,36,8,{fill:'#0d2a22',stroke:GREEN,lw:2,a:a*e});txt('候補の記録',1075,yy+19,16,GREEN,{w:900,a:a*e})}}
  const dy=nsL(0,26,ease(open));rr(950+sx,480+dy-10,250,70,12,{fill:'#10223d',stroke:TEAL,lw:3,a,glow:open>.5?TEAL:null});txt('mnc001.mcc001',1075+sx,515+dy-10,21,TEAL,{w:900,a});rr(1060+sx,486+dy-10,30,8,4,{fill:TEAL,a:a*.6})}
scene(12,'名前の決まりは、2つだけ ＝ 桁と並び',TAGN,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.3,.9),P=(p,q)=>seg(u,p,q),size=24,Y=430,X0=280,X1=700;
  rr(50,Y+28,880,34,17,{fill:'rgba(147,160,181,.12)',stroke:DIM,lw:2.5,a});for(let i=0;i<22;i++){const cxr=70+i*40;circ(cxr,Y+45,11,DIM,{stroke:1,lw:2,a:a*.7});const an=u*3+i;line(cxr,Y+45,cxr+Math.cos(an)*9,Y+45+Math.sin(an)*9,DIM,2,{a:a*.7})}
  const open=P(6.2,6.7)*(1-P(6.9,7.3))+P(10.0,10.5),shake=(u>2.6&&u<3.4)?(u-2.6)/.8:0;ns5Wall(open,shake,a);
  const bin=seg(u,3.2,3.6)*(1-seg(u,6.6,7.2));
  if(bin>0){rr(540,590,360,80,10,{stroke:RED,lw:2.5,a:bin*a,dash:[8,6],fill:'rgba(240,117,106,.08)'});txt('該当なし（0件）',720,642,22,RED,{w:900,a:bin})}
  // A：MNC が 2 桁
  const cA=[{s:'位置の印',col:BLUE},{s:'mnc01',col:TEAL,bad:true},{s:'mcc001',col:TEAL},{s:'…',col:'#C9D3E6'}];
  if(u>=1&&u<3.9){const mv=ease(P(1,2.6)),fall=P(3.0,3.8),cx=nsL(X0,X1,mv),cy=Y+215*fall*fall,al=a*P(1,1.3)*(1-seg(u,3.5,3.9));
    nsTile(cx,cy,cA,size,{a:al,rot:.5*fall});if(u>2.6&&u<3.1)nsX(cx,Y-52,14,1)}
  // A を直す：0 を足す
  if(u>=3.9&&u<6.9){const fix=P(4.3,4.9),ok=u>=4.9,mv=ease(P(5.2,6.2)),cx=nsL(X0,X1,mv),al=a*P(3.9,4.3)*(1-seg(u,6.4,6.9));
    const cc=[{s:'位置の印',col:BLUE},{s:ok?'mnc001':'mnc01',col:TEAL,bad:!ok},{s:'mcc001',col:TEAL},{s:'…',col:'#C9D3E6'}];
    const L=nsTile(cx,Y,cc,size,{a:al,ring:ok?P(4.9,5.3)*(1-P(5.8,6.2)):0});
    if(u>=4.3&&u<4.9){const e=ease(P(4.3,4.9));nsChip(cx+L.xs[1]-30,Y-110*(1-e)-34*e,36,'0',GOLD,al*e,size,false,true)}
    pill('桁をそろえる（01 → 001）',420,340,GOLD,{a:win(u,4.3,6.2,.3),size:21});
    if(u>6.0&&u<7)check(X1-40,Y-52,26,GREEN,seg(u,6.1,6.4)*(1-seg(u,6.7,7)))}
  // B：並びが逆
  if(u>=7&&u<10.6){const e=ease(P(7.9,8.7)),swapped=u>=8.7,mv=ease(P(8.9,9.9)),cx=nsL(X0,X1,mv),al=a*P(7,7.4)*(1-seg(u,10.2,10.6));
    const cc=swapped?[{s:'位置の印',col:BLUE},{s:'mnc001',col:TEAL},{s:'mcc001',col:TEAL},{s:'…',col:'#C9D3E6'}]:[{s:'位置の印',col:BLUE},{s:'mcc001',col:TEAL,bad:u<7.9},{s:'mnc001',col:TEAL,bad:u<7.9},{s:'…',col:'#C9D3E6'}];
    const L=nsLay(cc,size,8),sw=(u>=7.9&&u<8.7)?e:(u>=8.7?1:0),dx=sw*(L.xs[2]-L.xs[1]);
    const off=[[0,0],[(u>=7.9&&u<8.7)?dx:0,-30*Math.sin(Math.PI*e)],[(u>=7.9&&u<8.7)?-dx:0,30*Math.sin(Math.PI*e)],[0,0]];
    nsTile(cx,Y,cc,size,{a:al,off,ring:swapped?P(8.7,9.1)*(1-P(9.5,9.9)):0});
    txt('IMSI などの並び：mcc → mnc',X0+60,Y-80,19,DIM,{w:900,a:a*win(u,7.3,8.4,.3)});
    pill('名前の中では、mnc が先',480,340,GOLD,{a:win(u,8.2,10,.3),size:21});
    if(u>9.8&&u<10.8)check(X1-40,Y-52,26,GREEN,seg(u,9.9,10.2)*(1-seg(u,10.5,10.8)))}
  pill('桁や並びがちがうと、引いても何も返らない',640,640,RED,{a:seg(u,10.8,11.4),size:22});
  txt('宅配の仕分け機のようなもの',60,520,19,DIM,{al:'left',w:700,a:a*win(u,.6,12,.5)})},'tense');
cap(.5,6.4,'名前の決まりは2つ。1つ目は、MNC を3桁にそろえる。2桁だと合わない。');
cap(6.8,11.6,'2つ目は並び。IMSI では mcc が先だが、名前の中では mnc が先になる。');
ev(2.6,'no');ev(3.2,'thud');ev(4.9,'ok');ev(6.3,'ok');ev(7.9,'tick');ev(8.7,'ok');ev(10.1,'ok');ev(10.8,'no');

// ===== 6 DNS の答えは「候補の一覧」（見せ場） =====
function ns6Card(px,py,c,a,o={}){const sel=o.sel;
  rr(px,py,520,82,12,{fill:'rgba(8,16,30,.96)',stroke:sel?GOLD:c.col,lw:sel?4:2.4,a,glow:sel?GOLD:null});
  txt('用途：'+c.use,px+18,py+27,22,INK,{al:'left',w:900,a});txt('優先度：'+c.pri,px+300,py+27,19,c.pri==='高'?GREEN:DIM,{al:'left',w:900,a});
  if(o.ip>0){txt('ホスト名',px+18,py+60,17,DIM,{al:'left',w:700,a:a*(1-o.ip)});txt('→ IP アドレス（A／AAAA）',px+18,py+60,17,GOLD,{al:'left',w:900,a:a*o.ip})}else txt('ホスト名',px+18,py+60,17,DIM,{al:'left',w:700,a});
  if(c.site)txt(c.site,px+196,py+60,18,c.site==='同じ拠点'?GREEN:DIM,{al:'left',w:900,a:a*(1-(o.ip||0))});
  txt('重み',px+338,py+60,15,DIM,{al:'left',w:700,a});rr(px+376,py+53,124,14,5,{stroke:DIM,lw:1.5,a});rr(px+377,py+54,Math.max(2,122*c.w*(o.wk??1)),12,4,{fill:sel?GOLD:TEAL,a:a*.9})}
function ns6Stage(px,py,label,st,a){const col=st===2?GREEN:(st===1?GOLD:DIM);rr(px,py-30,390,60,14,{fill:'rgba(8,16,30,.9)',stroke:col,lw:st===1?3.6:2.2,a,glow:st===1?GOLD:null});txt(label,px+24,py+1,22,st===0?DIM:INK,{al:'left',w:900,a});if(st===2)check(px+350,py,26,GREEN,a)}
const NS6C=[{use:'S-GW',pri:'高',site:'同じ拠点',w:.45,col:GREEN},{use:'MME 間',pri:'高',site:'',w:.5,col:BLUE},{use:'S-GW',pri:'低',site:'遠い拠点',w:.6,col:DIM},{use:'S-GW',pri:'高',site:'同じ拠点',w:.85,col:GREEN}];
scene(15,'DNS の答えは「候補の一覧」',TAGN,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.3,.9),P=(p,q)=>seg(u,p,q),SL=[235,335,435,535],cv=1-seg(u,9.8,10.4);
  nsNode(110,330,'MME',BLUE,a*cv,{w:120});nsNode(110,500,'DNS',TEAL,a*cv,{w:120,on:u>2&&u<3.4});
  if(cv>0)txt('候補の記録（NAPTR）',110,555,15,TEAL,{w:900,a:a*cv*P(2.2,2.8)});
  if(u>1&&u<2.05)nsDot(...along([[110,364],[110,466]],ease(P(1,2))),BLUE);
  if(u>1&&u<2.1)pill('この名前は？',110,415,BLUE,{a:win(u,1,2.1,.2)*cv,size:17});
  // ふるいの段
  const s1=u<4.0?0:(u<5.5?1:2),s2=u<5.7?0:(u<7.2?1:2),s3=u<7.5?0:(u<9.3?1:2),sa=P(3.4,4)*cv;
  ns6Stage(830,310,'① 用途が合う',s1,sa);ns6Stage(830,400,'② 優先度が高い',s2,sa);ns6Stage(830,490,'③ 近さ・同じなら重み',s3,sa);
  // カード：B(0) D(1) C(2) A(3)
  const yB=nsKf(u,[[5.0,SL[0]],[5.8,300],[6.6,300],[7.2,350]]),yD=SL[1],yC=nsKf(u,[[5.0,SL[2]],[5.8,390]]),yA=nsKf(u,[[5.0,SL[3]],[5.8,480],[6.6,480],[7.2,460]]);
  const em=i=>out(P(2.2+i*.25,2.9+i*.25)),cx=i=>nsL(170,250,em(i));
  const rD=P(4.0,4.8),rC=P(5.8,6.6),selA=u>8.6,ipA=P(9.2,9.9),wk=1,bdim=P(8.8,9.2),cyc=(u>7.6&&u<8.6)?Math.floor((u-7.6)/.2)%2:-1;
  [[0,yB],[3,yA],[2,yC],[1,yD]].forEach(o=>{const i=o[0],c=NS6C[i],al=a*cv*em(i);if(al<=0)return;
    let py=o[1],px=cx(i),f=1;
    if(i===1){f=1-rD}
    if(i===2){f=1-rC}
    const dm=(i===0)?(1-.6*bdim):1;
    ns6Card(px,py,c,al*f*dm,{sel:(i===3&&(selA||cyc===1))||(i===0&&cyc===0),ip:i===3?ipA:0,wk:wk});
    if(i===1&&rD>0)nsX(px+260,py+41,18,Math.sin(Math.PI*rD)*al);
  });
  if(u>4.3&&u<6.4)pill('用途がちがう',560,640,RED,{a:win(u,4.2,5.8,.3)*cv,size:20});
  if(u>6.0&&u<8.0)pill('優先度が低い：あとで',560,640,DIM,{a:win(u,6.0,7.6,.3)*cv,size:20,tc:INK});
  if(u>8.4)pill('同じなら、重みで選ぶ（負荷分散）',560,640,GOLD,{a:seg(u,8.4,9)*cv,size:20});
  // ===== 同じ拠点の組 =====
  const mp=P(10.4,11.2),iP=nsPick(u,11.8,13.0,0,2);
  if(mp>0){nsFrame(260,205,390,330,GREEN,'同じ拠点',mp);nsFrame(690,205,390,330,DIM,'遠い拠点',mp);
    const lk=P(13.0,13.8);
    nsNode(455,330,'中継の装置',BLUE,mp,{w:200,sub:'S-GW',on:u>11,onCol:GOLD});
    nsNode(455,450,'出口の装置',GOLD,mp,{w:200,sub:'P-GW',on:iP===0,dim:u>=13&&iP!==0,onCol:GOLD});
    nsNode(885,330,'中継の装置',BLUE,mp,{w:200,sub:'S-GW',dim:u>11});
    nsNode(885,450,'出口の装置',GOLD,mp,{w:200,sub:'P-GW',on:u<13&&u>11.8&&Math.floor((u-11.8)/.22)%2===1,dim:u>=13});
    if(lk>0){line(455,364,455,416,GOLD,6,{a:lk,glow:GOLD});pill('同じ拠点の組',455,580,GOLD,{a:lk,size:22})}
    if(u>11)pill('さっき選んだ',455,265,GOLD,{a:seg(u,11,11.5)*(1-seg(u,12.6,13)),size:17})}
  nsNote(seg(u,2.4,3)*cv)},'warm');
cap(.5,5.4,'DNS は、答えを1つだけ返すのではない。候補の記録（NAPTR）を、一覧で返す。');
cap(5.7,9.8,'用途が合う記録だけが残る。優先度の高いもの、近いもの、同じなら重みで選ぶ。');
cap(10.4,14.6,'出口の装置（P-GW）も、中継の装置と同じ拠点の組が好まれる。');
ev(1.9,'whoosh');for(let i=0;i<4;i++)ev(2.3+i*.25,'tick');ev(4.4,'no');ev(6,'tick');ev(8.6,'ok');ev(9.4,'tick');ev(11,'tick');ev(13.1,'ok');

// ===== 7 基地局：重みで振り分け、札があれば指名 =====
const NS7Y=[260,400,540],NS7W=[.5,.3,.2],NS7S=[0,1,0,2,0,1,0,0,2,1];
scene(10,'基地局による選択 ＝ 重みで振り分け、札があれば指名',TAGN,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.3,.9),P=(p,q)=>seg(u,p,q),gu=u>=6.3;
  const cnt=[0,0,0];NS7S.forEach((k,i)=>{if(u>=1.0+i*.42+.6)cnt[k]++});if(u>=7.5)cnt[1]++;
  nsNode(110,430,'基地局',TEAL,a,{w:140});
  NS7Y.forEach((y,k)=>{const sel=gu&&k===1,dm=gu&&u<8.8&&k!==1;
    line(180,430,620,y,DIM,2,{dash:[4,9],a:a*(dm?.15:.3)});
    rr(620,y-50,300,100,14,{fill:'rgba(8,16,30,.95)',stroke:sel?GOLD:TEAL,lw:sel?3.8:2.5,a:a*(dm?.4:1),glow:sel?GOLD:null});
    txt('制御の装置 '+(k+1),640,y-24,21,INK,{al:'left',w:900,a:a*(dm?.4:1)});
    txt('重み',640,y+4,15,DIM,{al:'left',w:700,a:a*(dm?.4:1)});rr(682,y-2,130,12,4,{stroke:DIM,lw:1.5,a:a*(dm?.4:1)});rr(683,y-1,Math.max(2,128*NS7W[k]/.5),10,3,{fill:TEAL,a:a*.85*(dm?.4:1)});
    for(let j=0;j<cnt[k];j++){const gd=(gu&&k===1&&j===cnt[k]-1&&u>=7.5);circ(646+j*20,y+34,7,gd?GOLD:GREEN,{a:a*(dm?.4:1),glow:gd?GOLD:null})}});
  // 札のない接続
  NS7S.forEach((k,i)=>{const s0=1.0+i*.42;if(u>s0&&u<s0+.62)nsDot(...along([[180,430],[618,NS7Y[k]]],ease(P(s0,s0+.6))),GREEN,1,8)});
  // 札つき
  if(u>6.3&&u<7.55){const p=ease(P(6.4,7.5)),q=along([[180,430],[618,NS7Y[1]]],p);nsDot(...q,GOLD,1,10);pill('札（GUTI）：制御の装置 2',q[0]-30,q[1]-38,GOLD,{size:17,a:seg(u,6.3,6.7)})}
  pill('初回で札がない：重みで振り分け',330,540,GREEN,{a:seg(u,5.2,5.8),size:19});
  pill('札がある：元の装置を指名',330,590,GOLD,{a:seg(u,7.6,8.2),size:19});
  pill('5G の基地局も、選び方はほぼ同じ',330,640,TEAL,{a:seg(u,8.6,9.2),size:19});
  nsNote(seg(u,1,1.6))},'road');
cap(.5,5.8,'基地局は、全部の制御の装置に接続を持つ。初回で札（GUTI）がなければ重みで振り分ける。');
cap(6.1,9.6,'前にもらった札（GUTI）があれば、中の印で元の装置を指名する。');
ev(1.2,'tick');ev(2.5,'tick');ev(3.8,'tick');ev(5.2,'ok');ev(6.4,'whoosh');ev(7.5,'ok');

// ===== 8 5G：名簿（NRF）に登録して、条件で探す =====
const NS8Y=[312,392,472],NS8D=[[1,1,1],[1,1,0],[1,1,1]],NS8LD=[.3,.5,.75],NS8C=[BLUE,GOLD,GREEN],NS8N=['接続先','スライス','位置'],NS8S=['DNN','S-NSSAI','TAI'];
scene(12,'5G ＝ 名簿（NRF）に登録して、条件で探す',TAGN,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.3,.9),P=(p,q)=>seg(u,p,q);
  nsNode(110,330,'AMF',BLUE,a,{w:140,sub:'探す側'});
  rr(440,215,400,320,16,{fill:'rgba(8,16,30,.95)',stroke:TEAL,lw:3,a});txt('NRF（登録の名簿）',640,242,22,TEAL,{w:900,a});
  txt('扱える範囲',560,268,13,DIM,{w:700,a});txt('負荷',770,268,13,DIM,{w:700,a});
  // 走査
  const sc=P(7.4,9.0),sy=nsL(278,512,sc);
  NS8Y.forEach((y,i)=>{const reg=P(1.9+i*.9,2.2+i*.9),judged=sc>0&&sy>y;const pass=NS8D[i].every(v=>v),dim=judged&&!pass?.4:1;
    nsNode(1090,y,'SMF '+(i+1),GREEN,a,{w:130,on:u>1.0+i*.9&&u<1.9+i*.9});
    if(u>1.0+i*.9&&u<2.0+i*.9){const q=((u-1.0-i*.9)*1)%1;ring(1090,y,34+q*30,GREEN,(1-q)*.8,3)}
    if(reg>0){rr(460,y-32,360,64,10,{fill:'#0b1730',stroke:judged&&pass?GREEN:DIM,lw:judged&&pass?3:2,a:reg*dim});
      txt('SMF '+(i+1),478,y,19,INK,{al:'left',w:900,a:reg*dim});
      NS8C.forEach((c,k)=>{const px=560+k*40;circ(px,y,10,c,{a:reg*dim,stroke:!NS8D[i][k],lw:2.5});if(NS8D[i][k])circ(px,y,10,c,{a:reg*dim})});
      rr(700,y-6,100,12,4,{stroke:DIM,lw:1.5,a:reg*dim});rr(701,y-5,Math.max(2,98*NS8LD[i]),10,3,{fill:TEAL,a:reg*dim*.85});
      if(judged){if(pass)check(826,y,22,GREEN,P(7.4,9)>0?1:0);else nsX(826,y,12,1)}}
    // 名札が飛ぶ
    const f=P(1.2+i*.9,1.95+i*.9);if(f>0&&f<1)nsDot(...along([[1025,y],[828,y]],ease(f)),GREEN,1,8)});
  if(sc>0&&sc<1)rr(448,sy-2,384,4,2,{fill:GOLD,a:1,glow:GOLD});
  // 条件の札
  const rq=P(5.6,6.1)*(1-P(7.0,7.3)),rx=nsL(300,372,ease(P(6.1,7.0)));
  NS8C.forEach((c,k)=>{if(rq>0){rr(rx-62,258+k*44-17,124,36,10,{fill:'#0b1730',stroke:c,lw:2.5,a:rq,glow:c});txt(NS8N[k],rx,258+k*44+1,17,c,{w:900,a:rq})}});
  if(rq>0)txt('探す条件',rx,224,16,GOLD,{w:900,a:rq});
  // 候補の一覧
  const rs=P(9.2,10.2);
  if(rs>0){const lx=nsL(640,315,ease(rs));[0,2].forEach((i,n)=>{rr(lx-70,300+n*50-20,140,40,10,{fill:'#0b1730',stroke:GREEN,lw:2.5,a:rs,glow:i===2&&u>10.6?GOLD:null});txt('SMF '+(i+1),lx,300+n*50,19,INK,{w:900,a:rs})});txt('候補の一覧',lx,262,16,GOLD,{w:900,a:rs})}
  // 選ぶ
  const pk=[[110,366],[110,610],[1090,610],[1090,508]],pp=P(10.4,11.2);path(pk,pp,GOLD,4,{glow:GOLD});if(pp>0&&pp<1)nsDot(...along(pk,pp),GOLD);
  if(u>11.1)rr(1020,442,140,60,12,{stroke:GOLD,lw:4,a:seg(u,11.1,11.5),glow:GOLD});
  pill('各機能は、起動すると、自分の名札を登録する',640,190,GREEN,{a:win(u,.6,4.3,.4),size:21});
  pill('名札：種類・扱える範囲・負荷など',640,190,INK,{a:win(u,4.4,5.5,.3),size:20,tc:INK});
  pill('探す側は、条件を渡して、候補をもらう',640,655,GOLD,{a:seg(u,10.6,11.2),size:21});
  nsNote(seg(u,1,1.6))},'cool');
cap(.5,5.6,'5G では、各機能が起動すると、名札を NRF（登録の名簿）に登録する。');
cap(5.9,11.8,'探す側（AMF）は条件を渡す。合う機能だけが候補の一覧で返り、そこから1つを選ぶ。');
for(let i=0;i<3;i++)ev(1.0+i*.9,'tick');ev(6.1,'whoosh');ev(7.6,'tick');ev(8.6,'tick');ev(9.4,'whoosh');ev(11.8,'ok');

// ===== 9 DNS と NRF：変化の伝わり方と、見つからないとき =====
function ns9TTL(px,py,r,k,a){circ(px,py,r,DIM,{stroke:1,lw:3,a:a*.5});if(k>.01){x.save();x.globalAlpha*=a;x.strokeStyle=GOLD;x.lineWidth=6;x.lineCap='round';x.shadowColor=GOLD;x.shadowBlur=10;x.beginPath();x.arc(px,py,r,-Math.PI/2,-Math.PI/2+Math.PI*2*k);x.stroke();x.restore()}txt('TTL',px,py,18,GOLD,{w:900,a})}
scene(12,'DNS と NRF ＝ 変化の伝わり方と、見つからないとき',TAGN,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.3,.9),P=(p,q)=>seg(u,p,q),A=a*(1-seg(u,6.6,7.2)),B=a*seg(u,7,7.6);
  rr(30,185,600,415,18,{stroke:BLUE,lw:2.2,a:a*.7,fill:'rgba(8,16,30,.35)'});rr(650,185,600,415,18,{stroke:GREEN,lw:2.2,a:a*.7,fill:'rgba(8,16,30,.35)'});
  txt('DNS（4G）',330,215,26,BLUE,{w:900,a});txt('NRF（5G）',950,215,26,GREEN,{w:900,a});
  // --- 前半：同じ時刻に、記録を変える ---
  if(A>0){
    nsNode(100,360,'管理者',BLUE,A,{w:120});nsNode(290,360,'DNS',BLUE,A,{w:130,h:90,sub:u<1.9?'記録：旧':'記録：新',subCol:u<1.9?DIM:GOLD,subSize:16,on:u>1.8&&u<2.6,onCol:GOLD});
    nsNode(500,360,'MME',BLUE,A,{w:130,h:90,sub:u<6.2?'覚えた答え：旧':'覚え直し',subCol:u<6.2?RED:GREEN,subSize:15});
    line(162,360,224,360,DIM,2,{a:A*.6,dash:[4,8]});line(356,360,434,360,DIM,2,{a:A*.6,dash:[4,8]});
    if(u>1.2&&u<1.85)nsDot(...along([[162,360],[224,360]],ease(P(1.2,1.8))),BLUE,A);
    pill('書きかえ',193,322,BLUE,{a:win(u,1.1,2.1,.2)*A,size:16});
    ns9TTL(500,500,36,1-P(1.8,6.2),A*P(1.6,2.1));
    pill('古い答え',500,298,RED,{a:win(u,3.8,6.4,.3)*A,size:19});
    nsNode(740,360,'SMF',GREEN,A,{w:110,on:u<1.6,dim:u>=1.6});
    if(u>=1.6){nsX(785,330,11,A*seg(u,1.6,1.9));pill('停止',740,418,RED,{a:A*seg(u,1.6,2),size:17})}
    nsNode(950,360,'NRF',GREEN,A,{w:150,h:90,sub:u<2.1?'SMF あり':'SMF なし',subCol:u<2.1?DIM:GREEN,subSize:16});
    nsNode(1160,360,'AMF',GREEN,A,{w:130,h:90,sub:u<3.3?'SMF あり':'SMF なし',subCol:u<3.3?DIM:GREEN,subSize:16});
    line(796,360,874,360,DIM,2,{a:A*.6,dash:[4,8]});line(1026,360,1094,360,DIM,2,{a:A*.6,dash:[4,8]});
    if(u>1.7&&u<2.2)nsDot(...along([[796,360],[874,360]],ease(P(1.7,2.15))),GREEN,A);
    if(u>2.3&&u<3.3)nsDot(...along([[1026,360],[1094,360]],ease(P(2.3,3.25))),GREEN,A);
    pill('お知らせ',1060,322,GREEN,{a:win(u,2.2,3.5,.2)*A,size:16});
    if(u>3.4)check(1160,300,22,GREEN,A*seg(u,3.4,3.8));
    pill('TTL（覚えておく時間）が切れるまで、古いまま',330,560,RED,{a:win(u,4.4,6.8,.3)*a*(1-seg(u,6.6,7.2)),size:19});
    pill('停止は、通知で伝わる',950,560,GREEN,{a:win(u,3.8,6.8,.3)*a*(1-seg(u,6.6,7.2)),size:19})}
  // --- 後半：見つからないとき ---
  if(B>0){
    nsNode(120,400,'MME',BLUE,B,{w:120});nsNode(320,400,'DNS',BLUE,B,{w:130});
    line(182,400,254,400,DIM,2,{a:B*.6,dash:[4,8]});
    if(u>7.8&&u<8.6)nsDot(...along([[182,400],[254,400]],ease(P(7.8,8.5))),BLUE,B);
    const r1=P(8.6,9.1);
    if(r1>0){rr(450,340,130,120,10,{fill:'#0b1730',stroke:RED,lw:3,a:B*r1,glow:RED});txt('0件',515,392,36,RED,{w:900,a:B*r1});nsX(515,430,12,B*r1*.9);txt('答えがない',515,490,18,RED,{w:900,a:B*r1})}
    nsNode(740,400,'AMF',GREEN,B,{w:110});nsNode(940,400,'NRF',GREEN,B,{w:130});
    line(796,400,874,400,DIM,2,{a:B*.6,dash:[4,8]});
    if(u>7.8&&u<8.6)nsDot(...along([[796,400],[874,400]],ease(P(7.8,8.5))),GREEN,B);
    const r2=P(8.6,9.1),op=P(9.9,10.4);
    if(r2>0){rr(1070,360,150,90,10,{fill:'#0b1730',stroke:GREEN,lw:3,a:B*r2,glow:GREEN});
      if(op<=0){line(1070,360,1145,410,GREEN,2.5,{a:B*r2});line(1220,360,1145,410,GREEN,2.5,{a:B*r2})}
      else{rr(1090,348-op*30,110,70,6,{fill:'#10223d',stroke:DIM,lw:2,a:B*op});txt('空',1145,383-op*30,26,GOLD,{w:900,a:B*op})}
      check(1145,410,24,GREEN,B*r2);txt('成功',1145,480,22,GREEN,{w:900,a:B*r2});if(op>0)txt('でも、候補は空',1145,512,18,GOLD,{w:900,a:B*op})}
    pill('エラーではないので、成功のログだけでは見落とす',640,635,GOLD,{a:seg(u,10.6,11.2)*B,size:21})}
  },'bright');
cap(.5,6.6,'記録を直しても、TTL（覚えておく時間）の間は古い答えが残る。NRF は通知で伝える。');
cap(7.0,10.6,'見つからないとき、DNS の答えは0件。NRF は、成功のまま、候補が空で返る。');
cap(10.7,11.8,'成功と出るので、ログだけでは見落としやすい。');
ev(1.2,'tick');ev(1.6,'no');ev(2.3,'ping');ev(3.8,'down');ev(6.2,'up');ev(8.6,'no');ev(9,'ok');ev(9.9,'whoosh');ev(10.6,'alarm');

// ===== 10 終 =====
scene(14,'',TAGN,(u,d,t)=>{endcard(u,t,'名前を引くか、条件で探すか。','ノードの選び方：たくさんの装置から、1つを決める')},'bright');
cap(.8,6.5,'どの装置を使うか。その選び方で、通信の速さも、つながりやすさも変わる。');ev(2,'big');
