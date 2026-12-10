const TAGS=['5G CORE ・ SBA',BLUE];
// ---------- この作品だけで使う部品（sb 接頭辞）----------
const SBK=[GOLD,TEAL,BLUE]; // 探す条件の 3 色（種類・スライス・DNN）
function sbNF(px,py,label,sub,col,a=1,o={}){const w=o.w||150,h=o.h||66;rr(px-w/2,py-h/2,w,h,12,{fill:'#0b1730',stroke:col,lw:o.on?3.6:2.4,a,glow:o.on?col:null});txt(label,px,py-(sub?(o.up||11):0),o.size||26,INK,{w:900,a});if(sub)txt(sub,px,py+(o.dn||19),o.ss||16,col,{w:700,a})}
function sbWin(px,py,col,a=1,k=0,sc=1){const w=13*sc,h=11*sc;rr(px-w,py-h,w*2,h*2,4*sc,{fill:mix('#0b1730',col,.25+.6*k),stroke:col,lw:2.5,a,glow:k>.3?col:null,blur:14});line(px,py-h,px,py+h,col,1.5,{a:a*.7});line(px-w,py,px+w,py,col,1.5,{a:a*.7})}
function sbEnv(px,py,col,a=1){rr(px-21,py-15,42,30,5,{fill:'#1c2431',stroke:col,lw:2.5,a,glow:col});x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=2;x.beginPath();x.moveTo(px-21,py-15);x.lineTo(px,py+3);x.lineTo(px+21,py-15);x.stroke();x.restore()}
function sbMail(pts,p,label,col,o={}){if(p<=0||p>=1)return;const q=along(pts,ease(p));sbEnv(q[0],q[1],col,o.a??1);if(label)pill(label,q[0]+(o.dx??0),q[1]+(o.dy??-42),col,{size:o.size||19})}
function sbPhone(px,py,a=1,col=TEAL,on=0){rr(px-30,py-52,60,104,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a,glow:on?col:null});rr(px-22,py-40,44,70,4,{fill:'#111c30',a});circ(px,py+43,3.5,col,{a})}
function sbSteps(cur,a=1){if(a<=0)return;[['① 登録',460],['② 発見',640],['③ 呼び出し',830]].forEach((s,i)=>pill(s[0],s[1],i===cur?GOLD:DIM,{size:18,a:a*(i===cur?1:.55),glow:i===cur?GOLD:null,fill:i===cur?'rgba(60,46,8,.9)':'rgba(6,12,24,.88)'}))}
function sbSlot(px,py,c,a,o={}){if(c){circ(px,py,15,c,{a,glow:c,blur:10});circ(px,py,15,'rgba(255,255,255,.35)',{stroke:1,lw:1.5,a})}else{x.save();x.globalAlpha*=a;x.setLineDash([5,5]);x.strokeStyle=(o.bad||0)>0?RED:DIM;x.lineWidth=2.5;x.beginPath();x.arc(px,py,15,0,7);x.stroke();x.restore()}
  if((o.bad||0)>0)circ(px,py,23+3*Math.sin(o.ph||0),RED,{stroke:1,lw:3,a:a*o.bad,glow:RED})}
// 札の 1 行。cols：3 つの印の色（null は空欄）、bads：目立たせる印、ok/ng：判定の進み 0..1、hot：失敗を赤で見せる
function sbRow(px,py,w,h,name,cols,bads,a,ok,ng,hot,ph,nm){const al=a*(1-.55*ng),bc=hot&&ng>0?mix('#5a6a86',RED,ng):mix('#5a6a86',GREEN,ok);
  rr(px,py,w,h,12,{fill:'rgba(8,16,30,.94)',stroke:bc,lw:2.5+ok+(hot?ng:0),a:al,glow:ok>.5?GREEN:(hot&&ng>.5?RED:null),blur:12});
  txt(name,px+24,py+h/2+1,nm||30,INK,{al:'left',w:900,a:al});
  cols.forEach((c,i)=>sbSlot(px+w-250+i*80,py+h/2,c,al,{bad:bads[i]*(ng>0?ng:0),ph}));
  if(ok>.3)check(px+w-26,py+h/2,18,GREEN,al*ok)}
function sbBeam(y,h,x1,x2,a){if(a<=0)return;rr(x1,y-h/2,x2-x1,h,10,{fill:'rgba(217,184,74,.13)',stroke:GOLD,lw:2.5,a,glow:GOLD,blur:16})}
function sbBook(px,py,n,a=1,flash=0){for(let i=0;i<n;i++)rr(px-44,py-12-i*10,88,14,3,{fill:'#1c2431',stroke:i===n-1&&flash>0?RED:DIM,lw:2,a,glow:i===n-1&&flash>0?RED:null,blur:10});txt('規格書',px,py+22,20,DIM,{w:900,a})}
function sbPage(px,py,col,a=1){rr(px-14,py-18,28,36,3,{fill:'#1c2431',stroke:col,lw:2,a,glow:col,blur:8});for(let i=0;i<3;i++)line(px-8,py-8+i*8,px+8,py-8+i*8,col,1.5,{a:a*.8})}
function sbNote(a=1,s='図は説明用のイメージ'){txt(s,1244,700,14,DIM,{al:'right',w:700,a})}
function sbLerp(a,b,k){return a+(b-a)*k}

// ===== 1 題 =====
scene(6,'',TAGS,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  rr(160,520,960,34,17,{fill:BLUE,a:a*.18});rr(160,520,960,34,17,{stroke:BLUE,lw:2.5,a,glow:BLUE,blur:10});
  const TN=['AMF','SMF','UDM','PCF'],TC=[GOLD,TEAL,GREEN,GOLD];
  [250,480,710,940].forEach((px,i)=>{const k=out(seg(u,1.2+i*.35,1.9+i*.35)),by=sbLerp(350,420,k);line(px,by+30,px,520,BLUE,3,{a:k});rr(px-55,by-30,110,60,10,{fill:'#0b1730',stroke:TC[i],lw:2.4,a:k});txt(TN[i],px,by,22,INK,{w:900,a:k});const rk=seg(u,1.9+i*.35,2.6+i*.35);if(rk>0&&rk<1)ring(px,520,14+rk*34,BLUE,1-rk)});
  for(let i=0;i<4;i++){const q=along([[160,537],[1120,537]],((t*.3)+i/4)%1);circ(q[0],q[1],6,'#fff',{a:a,glow:BLUE})}
  title('5Gコアの考え方','機能を部品にして、たがいに呼び合う',a,{y:240,size:76,k:'HOW THE 5G CORE IS BUILT'})},'cool');
cap(1,5.6,'4Gの網は、装置と装置を、決まった線でつないでいた。5Gのコアは、考え方を変えた。');ev(.6,'ding');ev(1.9,'tick');ev(2.25,'tick');ev(2.6,'tick');ev(2.95,'tick');

// ===== 2 入口：出前アプリ =====
scene(10,'入口 ＝ 出前アプリの、お店さがし',TAGS,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),SH=[['A店',[GOLD,TEAL,BLUE],[0,0,0]],['B店',[GOLD,null,BLUE],[0,1,0]],['C店',[GOLD,TEAL,BLUE],[0,0,0]],['D店',[GOLD,TEAL,null],[0,0,1]]];
  const CP=[['ラーメン',GOLD],['営業中',TEAL],['うちまで届く',BLUE]];
  CP.forEach((c,i)=>pill(c[0],170,235+i*56,c[1],{size:24,a:seg(u,1+i*.4,1.6+i*.4)}));
  txt('さがす条件',170,188,22,INK,{w:900,a:seg(u,.8,1.4)});
  sbPhone(150,560,a0,TEAL,u>1&&u<2.8);
  const bx=380,by0=205,TI=i=>2.8+i*.8;
  txt('近くのお店',620,178,22,INK,{w:900,a:a0});
  SH.forEach((s,i)=>{const ri=seg(u,.3+i*.12,.8+i*.12),e_=seg(u,TI(i)+.1,TI(i)+.5),bad=s[2].some(v=>v);
    sbRow(bx,by0+i*66,480,54,s[0],s[1],s[2],ri,bad?0:e_,bad?e_:0,true,u*6,28)});
  const bm=seg(u,2.6,2.8)*(1-seg(u,5.3,5.6));if(bm>0){const yb=by0+27+seg(u,2.8,2.8+3*.8)*3*66;sbBeam(yb,64,bx-20,bx+500,bm)}
  const sa=seg(u,5.4,6);rr(1040,470,120,110,12,{fill:'#0b1730',stroke:GOLD,lw:2.8,a:sa,glow:GOLD,blur:12});rr(1056,530,26,50,3,{fill:GOLD,a:sa*.55});rr(1096,498,44,34,3,{fill:'#111c30',stroke:GOLD,lw:2,a:sa});txt('A店',1100,620,22,GOLD,{w:900,a:sa});
  line(215,560,1030,560,'rgba(147,160,181,.3)',2,{a:a0,dash:[3,10]});
  sbMail([[215,560],[1030,560]],seg(u,6,7.6),'注文',GOLD,{dy:-46,size:22});
  if(u>7.8&&u<9.2){const p=seg(u,7.8,9.2),q=along([[1030,560],[250,611]],ease(p));rr(q[0]-34,q[1]-20,68,40,6,{fill:'#10303a',stroke:GREEN,lw:2.8,glow:GREEN,blur:12});txt('番号',q[0],q[1]+1,20,GREEN,{w:900})}
  const kt=seg(u,9.2,9.5);if(kt>0){rr(216,591,68,40,6,{fill:'#10303a',stroke:GREEN,lw:2.8,a:kt,glow:GREEN,blur:12});txt('番号',250,612,20,GREEN,{w:900,a:kt})}
  pill('受付番号が返る。あとの変更に使える',700,664,GREEN,{a:seg(u,8.8,9.4),size:20})},'warm');
cap(.5,4.8,'出前アプリは、条件を入れると、合うお店だけが残る。');cap(5.1,9.6,'注文すると、受付番号が返る。5Gのコアの中でも、機能どうしが同じことをしている。');ev(1,'tick');ev(1.4,'tick');ev(1.8,'tick');ev(2.8,'whoosh');ev(3.6,'ok');ev(4.4,'no');ev(5.2,'ok');ev(6,'whoosh');ev(7.8,'dn');ev(9.2,'ding');

// ===== 3 4G：点と点の専用の線 =====
scene(12,'4G ＝ 点と点を、専用の線でつなぐ',TAGS,(u,d,t)=>{bgPlant(t);
  const P={hss:[190,440,'HSS',GREEN],mme:[480,440,'MME',BLUE],sgw:[770,440,'S-GW',GOLD2],pgw:[1060,440,'P-GW',GREEN],pcrf:[1060,270,'PCRF',GOLD]};
  const L=[['hss','mme','S6a','Diameter',1.4,BLUE],['mme','sgw','S11','GTPv2-C',3.2,GREEN],['pgw','pcrf','Gx','Diameter',5,BLUE]];
  L.forEach(l=>{const a=seg(u,l[4],l[4]+.8),p=P[l[0]],q=P[l[1]],vert=p[0]===q[0];
    const x1=vert?p[0]:p[0]+66,y1=vert?p[1]-34:p[1],x2=vert?q[0]:q[0]-66,y2=vert?q[1]+34:q[1];line(x1,y1,x2,y2,l[5],4,{a,glow:l[5]});
    const mx=(x1+x2)/2,my=(y1+y2)/2;if(vert){txt(l[2],mx+22,my-12,26,l[5],{al:'left',w:900,a});txt(l[3],mx+22,my+16,18,INK,{al:'left',w:700,a})}else{txt(l[2],mx,my-36,26,l[5],{w:900,a});txt(l[3],mx,my+34,18,INK,{w:700,a})}
    const pp=(u*.5+l[4]*.37)%1;if(a>.9){const q2=along([[x1,y1],[x2,y2]],pp);sbEnv(q2[0],q2[1],l[5],1)}});
  for(const k in P){const n=P[k];sbNF(n[0],n[1],n[2],'',n[3],seg(u,.2,.8),{w:130})}
  // 新しい機能
  const nd=out(seg(u,7,7.8)),ny=sbLerp(170,270,nd);
  if(nd>0){sbNF(640,ny,'新機能','',RED,nd,{w:130,on:1,size:24});
    [[480,407,9.2],[770,407,9.8],[995,270,10.4]].forEach((e,i)=>{const k=seg(u,e[2]-.7,e[2]);if(k>0){if(i<2){const c=along([[640,ny+33],[e[0],e[1]]],k);line(640,ny+33,c[0],c[1],RED,3.5,{glow:RED,dash:[10,7]})}else{const c2=along([[705,270],[995,270]],k);line(705,270,c2[0],c2[1],RED,3.5,{glow:RED,dash:[10,7]})}}
      const f=seg(u,e[2]+.1,e[2]+1.0);if(f>0&&f<1){const q=along([[e[0],e[1]],[190,590]],ease(f));sbPage(q[0],q[1],RED,1)}})}
  const pages=3+(u>10.1?1:0)+(u>10.7?1:0)+(u>11.3?1:0);sbBook(190,590,pages,seg(u,.8,1.4),seg(u,10,10.4));
  pill('組ごとに、専用の線',640,640,GOLD,{a:seg(u,5.6,6.2)*(1-seg(u,9,9.4)),size:22});pill('機能を足すたび、線と決まりが増える',640,640,RED,{a:seg(u,10.8,11.4),size:22})},'road');
cap(.5,3.2,'4Gは、ノードの組ごとに、専用の線があった。');cap(3.4,6.5,'MMEとHSSはS6a、MMEとS-GWはS11、P-GWとPCRFはGx。');cap(6.8,11.6,'新しい機能を足すたびに、新しい線とメッセージを、規格書に書き足す必要があった。');ev(1.4,'tick');ev(3.2,'tick');ev(5,'tick');ev(7,'whoosh');ev(9.2,'no');ev(9.8,'no');ev(10.4,'no');

// ===== 4 5G：共通の面 =====
scene(11,'5G ＝ 共通の面に、つながる',TAGS,(u,d,t)=>{bgPlant(t);const RY=390;
  const ba=seg(u,.3,1.1);rr(60,RY-22,1160,44,22,{fill:BLUE,a:ba*.18});rr(60,RY-22,1160,44,22,{stroke:BLUE,lw:3,a:ba,glow:BLUE,blur:12});txt('共通の面（SBI）',1190,RY+1,22,BLUE,{al:'right',w:900,a:ba});
  const T=[['AMF',160,GOLD],['SMF',400,TEAL],['UDM',640,GREEN],['AUSF',880,GOLD2],['PCF',1120,GOLD]];
  T.forEach((n,i)=>{const k=out(seg(u,1.2+i*.4,1.8+i*.4)),py=sbLerp(150,255,k);if(k<=0)return;line(n[1],py+33,n[1],RY-22,BLUE,3,{a:seg(u,1.8+i*.4,2.1+i*.4)});sbNF(n[1],py,n[0],'',n[2],k,{w:150,on:i===1&&u>6.2&&u<9});
    const rk=seg(u,1.8+i*.4,2.5+i*.4);if(rk>0&&rk<1)ring(n[1],RY-22,12+rk*30,BLUE,1-rk);
    const nw=i===1?seg(u,7.6,8.4):0,ws=i===1?[-20-20*nw,20-20*nw,40*nw]:[-20,20];
    ws.forEach((wx,j)=>{const isNew=i===1&&j===2;if(isNew&&nw<=0)return;sbWin(n[1]+wx,py-56,isNew?GREEN:BLUE,k*(isNew?nw:1),isNew?nw:(i===1&&u>6.2&&u<6.9&&j===0?1:0),1.4)})});
  [[400,'NRF',BLUE],[640,'NSSF',TEAL]].forEach((n,i)=>{const k=out(seg(u,3.2+i*.4,3.8+i*.4)),py=sbLerp(600,520,k);if(k<=0)return;line(n[0],RY+22,n[0],py-33,BLUE,3,{a:k});sbNF(n[0],py,n[1],'',n[2],k,{w:140})});
  if(u>4.4&&u<6.5)sbMail([[160,290],[160,RY],[400,RY],[400,290]],seg(u,4.4,6.5),'',GOLD,{});
  if(u>4.6&&u<6.4)pill('呼ぶ',280,RY+50,GOLD,{size:22,a:1});
  const ck=seg(u,6.3,6.9);if(ck>0&&u<9)check(400,168,26,GREEN,ck);
  txt('窓 ＝ 公開しているサービス',400,168,22,BLUE,{w:900,a:win(u,3,4.8,.3)});
  pill('認可された部品なら、誰でも呼べる',640,625,GOLD,{a:seg(u,6.6,7.2)*(1-seg(u,8.8,9.2)),size:22});pill('足すのは、窓ひとつ。線は引かない',640,625,GREEN,{a:seg(u,9.2,9.8),size:22})},'cool');
cap(.4,4.2,'制御の機能を、NF（機能の部品）に分けた。どの部品も、共通の面（SBI）につながる。');cap(4.4,8,'認可された部品なら、ほかの部品の窓口を呼べる。');cap(8.2,10.6,'機能を足すときは、窓をひとつ足すだけだ。');for(let i=0;i<5;i++)ev(1.8+i*.4,'tick');ev(4.4,'whoosh');ev(6.4,'ok');ev(7.8,'up');

// ===== 5 呼ぶ側と提供する側 =====
scene(9,'呼ぶ側と提供する側は、入れ替わる',TAGS,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),Y=420,fl=seg(u,5.4,6.2),sw=fl>.5;
  sbNF(240,Y,'AMF','窓口',GOLD,a0,{w:260,h:150,size:40,ss:22,up:20,dn:32});sbNF(1040,Y,'SMF','セッションの司令塔',TEAL,a0,{w:260,h:150,size:40,ss:22,up:20,dn:32});
  const ak=u>4.2&&u<5?1:0,bk=u>8&&u<8.8?1:0;
  sbWin(396,Y,GOLD,a0,bk,2);sbWin(884,Y,TEAL,a0,ak,2);txt('端末への連絡の窓',240,Y+110,22,GOLD,{w:700,a:a0});txt('セッションづくりの窓',1040,Y+110,22,TEAL,{w:700,a:a0});
  line(430,Y,850,Y,'rgba(147,160,181,.4)',2,{a:a0,dash:[3,10]});
  const flag=(px,s1,s2,c1,c2)=>{const sc=Math.abs(Math.cos(Math.PI*fl));x.save();x.translate(px,Y-120);x.scale(sc<.05?.05:sc,1);x.translate(-px,-(Y-120));const s=sw?s2:s1,c=sw?c2:c1;pill(s,px,Y-120,c,{size:24,a:seg(u,1,1.6),glow:c});x.restore()};
  flag(240,'呼ぶ側（コンシューマ）','提供する側（プロデューサ）',GOLD,TEAL);flag(1040,'提供する側（プロデューサ）','呼ぶ側（コンシューマ）',TEAL,GOLD);
  sbMail([[430,Y],[850,Y]],seg(u,2,4.2),'セッションを作って',GOLD,{dy:-48,size:22});
  sbMail([[850,Y],[430,Y]],seg(u,6.4,8.2),'端末へ伝えて',GOLD,{dy:-48,size:22});
  pill('同じNFでも、サービスによって、立場が入れ替わる',640,640,BLUE,{a:seg(u,7,7.6),size:24})},'warm');
cap(.5,4.4,'AMFは、SMFの窓口を呼ぶ。このとき、AMFが呼ぶ側だ。');cap(4.8,8.6,'逆に、SMFがAMFの窓口を呼ぶこともある。立場は入れ替わる。');ev(2,'whoosh');ev(4.2,'ok');ev(5.6,'tick');ev(6.4,'whoosh');ev(8.2,'ok');

// ===== 6 SBAの範囲 =====
scene(10,'SBAの対象は、制御のNFどうしだけ',TAGS,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),RY=230,G=GOLD;
  const D=(pts,a)=>{for(let i=0;i<pts.length-1;i++)line(pts[i][0],pts[i][1],pts[i+1][0],pts[i+1][1],G,3.5,{a,dash:[9,7],off:-u*30})};
  const l1=seg(u,.8,1.4),l2=seg(u,1.6,2.2),l3=seg(u,2.4,3);
  const p1=[[120,525],[120,300],[345,300]],p2=[[430,525],[430,336]],p3=[[880,336],[880,525]];
  D(p1,l1);D(p2,l2);D(p3,l3);
  [[l1,p1],[l2,p2],[l3,p3]].forEach(([k,p],i)=>{if(k>.9){const q=along(p,((t*.4)+i*.3)%1);circ(q[0],q[1],6,'#fff',{glow:G})}});
  txt('端末との連絡',230,274,22,G,{w:900,a:l1});txt('基地局との連絡',445,430,22,G,{al:'left',w:900,a:l2});txt('データの道の制御',895,430,22,G,{al:'left',w:900,a:l3});
  const hl=seg(u,4.4,5.4);rr(300,RY-22,740,44,22,{fill:mix('#1b2433',BLUE,.25*hl),stroke:mix('#5a6a86',BLUE,hl),lw:3,a:a0,glow:hl>.5?BLUE:null,blur:14});
  txt('HTTP/2',330,RY+1,24,mix('#8793a8',BLUE,hl),{al:'left',w:900,a:a0});
  line(430,RY+22,430,264,BLUE,3,{a:a0});line(880,RY+22,880,264,BLUE,3,{a:a0});
  if(hl>.5)for(let i=0;i<5;i++){const q=along([[480,RY],[1030,RY]],((t*.35)+i/5)%1);circ(q[0],q[1],5,'#fff',{a:hl,glow:BLUE})}
  sbNF(430,300,'AMF','窓口',GOLD,a0,{w:170,h:72});sbNF(880,300,'SMF','司令塔',TEAL,a0,{w:170,h:72});
  const rd=seg(u,2.8,3.6);rr(520,548,640,26,13,{fill:GREEN,a:rd*.14});rr(520,548,640,26,13,{stroke:GREEN,lw:2.5,a:rd});
  for(let i=0;i<7;i++){const p=((t*.18)+i/7)%1;rr(540+p*600-12,553,24,16,4,{fill:GREEN,a:rd*Math.min(1,p*6,(1-p)*6)})}
  sbNF(120,560,'端末','',DIM,a0,{w:120,h:70,size:24});sbNF(430,560,'基地局','',TEAL,a0,{w:150,h:70,size:24});sbNF(880,560,'UPF','',GREEN,a0,{w:130,h:70,size:24});sbNF(1170,560,'UPF','',GREEN,a0,{w:110,h:70,size:24});
  txt('ユーザーのデータの道',660,610,22,GREEN,{w:900,a:rd});
  pill('HTTP/2になったのは、ここだけ',1000,172,BLUE,{a:seg(u,5.8,6.4),size:20});
  pill('ほかは、従来どおりの専用の線',640,662,G,{a:seg(u,7.6,8.2),size:22})},'road');
cap(.5,5.8,'ウェブと同じ約束ごと、HTTP/2になったのは、コアの中の制御のNFどうしだけだ。');cap(6,9.6,'端末や基地局との連絡、ユーザーデータの道は、従来どおり専用の線だ。');ev(.8,'tick');ev(1.6,'tick');ev(2.4,'tick');ev(4.4,'up');ev(7.6,'ok');

// ===== 7 NRF 登録 =====
scene(10,'登録 ＝ 自己紹介カードを、NRFに置く',TAGS,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),bx=650,bw=560;
  rr(bx-10,196,bw+20,376,16,{fill:'rgba(8,16,30,.7)',stroke:BLUE,lw:3,a:a0,glow:BLUE,blur:12});txt('NRF ＝ NFの登録簿',bx+bw/2,226,26,BLUE,{w:900,a:a0});
  [['AMF',[GOLD,TEAL,BLUE]],['UDM',[GREEN,TEAL,BLUE]],['PCF',[GOLD2,TEAL,BLUE]]].forEach((r,i)=>sbRow(bx,262+i*70,bw,56,r[0],r[1],[0,0,0],a0*.6,0,0,0,0,28));
  sbNF(130,380,'SMF','提供する側',TEAL,a0,{w:150,h:84,size:30,ss:17});
  const cx0=250,cy0=225,cw0=310,ch0=315,k=ease(seg(u,5.6,7)),tx=bx,ty=262+3*70,tw_=bw,th=56;
  const cx=sbLerp(cx0,tx,k),cy=sbLerp(cy0,ty,k),cw=sbLerp(cw0,tw_,k),ch=sbLerp(ch0,th,k),ca=seg(u,1,1.6);
  if(k<1){rr(cx,cy,cw,ch,14,{fill:'rgba(8,16,30,.96)',stroke:TEAL,lw:3,a:ca,glow:TEAL,blur:14});
    const sa=1-seg(k,0,.5);txt('SMFの自己紹介カード',cx+cw/2,cy+28,20,TEAL,{w:900,a:ca*sa});
    const S=[['どんな機能か',1.6],['どこにいるか',2.6],['何を提供するか',3.6],['選ぶ手がかり',4.5]];
    x.save();x.beginPath();x.roundRect(cx,cy,cw,ch,14);x.clip();
    S.forEach((s,i)=>{const sk=out(seg(u,s[1],s[1]+.6)),sy=cy+58+i*60;if(sk<=0||sa<=0)return;x.save();x.translate((1-sk)*-40,0);rr(cx+20,sy,cw-40,48,10,{fill:'rgba(147,160,181,.12)',stroke:DIM,lw:2,a:sk*sa});txt(s[0],cx+34,sy+25,21,INK,{al:'left',w:700,a:sk*sa});
      if(i===0)SBK.forEach((c,j)=>circ(cx+cw-90+j*26,sy+24,9,c,{a:sk*sa,glow:c,blur:8}));x.restore()});x.restore();
    const ra=seg(k,.55,1);if(ra>0){txt('SMF',cx+24,cy+ch/2+1,30,INK,{al:'left',w:900,a:ra});SBK.forEach((c,j)=>sbSlot(cx+cw-250+j*80,cy+ch/2,c,ra,{}))}}
  else{sbRow(tx,ty,tw_,th,'SMF',[GOLD,TEAL,BLUE],[0,0,0],1,seg(u,7,7.6),0,0,0,30)}
  if(k>=1){const rk=seg(u,7,7.8);if(rk<1)ring(tx+tw_/2,ty+th/2,40+rk*80,GREEN,1-rk)}
  const ar=seg(u,4.9,5.3)*(1-seg(u,5.5,5.8));if(ar>0){arrow(575,ty+28,640,ty+28,TEAL,{a:ar,lw:4,glow:1});txt('置く',606,ty-2,22,TEAL,{w:900,a:ar})}
  pill('NRFは、5Gコアの電話帳。止まると、新しく探す操作が困る',640,628,BLUE,{a:seg(u,8.2,8.8),size:21});sbSteps(0,seg(u,.4,1))},'deep');
cap(.5,3.8,'SMFが、自己紹介カード（NFプロファイル）を書く。');cap(4,6.6,'どんな機能か、どこにいるか、何を提供するか、選ぶ手がかり。');cap(6.8,9.6,'それを、登録簿のNRFに置く。');ev(1.6,'tick');ev(2.6,'tick');ev(3.6,'tick');ev(4.5,'tick');ev(5.7,'whoosh');ev(7,'ok');

// ===== 8 NRF 発見（見せ場）=====
scene(16,'発見 ＝ 条件に合う札だけが、一覧で返る',TAGS,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),bx=380,bw=580,RT=i=>218+i*80,TI=i=>2.8+i*1.9;
  const R=[['UDM',[GREEN,TEAL,BLUE],[1,0,0]],['SMF ①',[GOLD,TEAL,BLUE],[0,0,0]],['SMF ②',[GOLD,TEAL,BLUE],[0,0,0]],['SMF ③',[GOLD,TEAL,null],[0,0,1]]];
  const hdr=['種類','スライス','DNN'];hdr.forEach((h,i)=>txt(h,bx+bw-250+i*80,190,19,SBK[i],{w:900,a:a0}));txt('NRF',bx+24,190,22,BLUE,{al:'left',w:900,a:a0});
  txt('探す条件',160,190,22,INK,{w:900,a:seg(u,.6,1.2)});
  hdr.forEach((h,i)=>{pill(h,160,238+i*56,SBK[i],{size:26,a:seg(u,.8+i*.3,1.4+i*.3)});const fk=seg(u,1.6+i*.15,2.6+i*.15);if(fk>0&&fk<1){const q=along([[225,238+i*56],[bx-24,RT(0)+32]],ease(fk));circ(q[0],q[1],10,SBK[i],{glow:SBK[i]})}});
  sbNF(160,440,'AMF','呼ぶ側',GOLD,a0,{w:150,h:84,size:30,ss:17});
  R.forEach((r,i)=>{const ri=seg(u,.3+i*.15,.9+i*.15),e_=seg(u,TI(i)-.15,TI(i)+.35),pass=i===1||i===2,okk=pass?e_:0,ngk=pass?0:e_;
    const fly=pass?ease(seg(u,9.3+(i-1)*.5,10.4+(i-1)*.5)):0;
    sbRow(bx,RT(i),bw,64,r[0],r[1],r[2],ri,okk,ngk,i===3,u*6,30);
    if(fly>0&&fly<1){const lx=50,ly=568+(i-1)*52,fx=sbLerp(bx,lx,fly),fy=sbLerp(RT(i),ly,fly),fw=sbLerp(bw,230,fly),fh=sbLerp(64,44,fly);rr(fx,fy,fw,fh,10,{fill:'rgba(8,16,30,.96)',stroke:GREEN,lw:2.5,glow:GREEN,blur:12});txt(r[0],fx+14,fy+fh/2+1,sbLerp(30,22,fly),INK,{al:'left',w:900})}});
  const bm=seg(u,2.4,2.8)*(1-seg(u,8.9,9.3));if(bm>0){const yb=RT(0)+32+seg(u,TI(0),TI(3))*3*80;sbBeam(yb,76,bx-16,bx+bw+16,bm)}
  txt('合う札の一覧',165,530,22,GREEN,{w:900,a:seg(u,10,10.6)});
  [0,1].forEach(j=>{if(u>10.4+j*.5){rr(50,568+j*52,230,44,10,{fill:'rgba(8,16,30,.96)',stroke:GREEN,lw:2.5,glow:GREEN,blur:10});txt(j?'SMF ②':'SMF ①',64,568+j*52+23,22,INK,{al:'left',w:900});check(252,568+j*52+22,16,GREEN)}});
  const co=seg(u,11,11.8);if(co>0){arrow(1020,RT(3)+32,972,RT(3)+32,RED,{a:co,lw:4,glow:1});txt('いるのに、',1135,RT(3)+10,34,RED,{w:900,a:co});txt('見つからない',1135,RT(3)+52,34,RED,{w:900,a:co});txt('書き漏れ ・ 綴り違い',1135,RT(3)+100,19,INK,{w:700,a:seg(u,12.2,12.8)})}
  pill('探す条件に合わない札は、いても見つからない',640,640,RED,{a:seg(u,13,13.6),size:22});
  sbNote(seg(u,1,1.6),'図は説明用のイメージ');sbSteps(1,seg(u,.4,1))},'tense');
cap(.5,3.8,'AMFが、探す条件を渡す。種類、スライス、DNNなど。');cap(4,10,'DNNは、つなぎ先の名前。合う札だけが通り、一覧で返る。');cap(10.4,15.6,'書き漏れや綴り違いがあると、いるのに見つからない。');ev(1.6,'whoosh');ev(2.8,'whoosh');ev(3.1,'no');ev(4.8,'ok');ev(6.7,'ok');ev(8.6,'no');ev(9.4,'whoosh');ev(10,'whoosh');ev(11,'alarm');

// ===== 9 呼び出し：URI・201・受付票 =====
scene(12,'呼び出し ＝ 住所に頼む。受付票を持つ',TAGS,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),Y=470;
  const U=[['https://smf.example',GOLD,'相手の場所'],['/nsmf-pdusession',TEAL,'サービス名'],['/v1',GREEN,'版'],['/sm-contexts',BLUE,'操作の対象']];let tot=0;U.forEach(p=>tot+=tw(p[0],32,900));let cx=640-tot/2;
  U.forEach((p,i)=>{const a=out(seg(u,.5+i*.7,1.1+i*.7)),ww=tw(p[0],32,900),off=(1-a)*30;txt(p[0],cx,190+off,32,p[1],{al:'left',w:900,a});line(cx,212+off,cx+ww,212+off,p[1],3,{a});txt(p[2],cx+ww/2,248+off,26,p[1],{w:900,a});cx+=ww});
  txt('宛先は、住所のように書く（URI）',640,306,24,INK,{w:900,a:seg(u,3.2,3.8)});
  sbNF(170,Y,'AMF','呼ぶ側',GOLD,a0,{w:170,h:80,size:28,ss:17});sbNF(1110,Y,'SMF','提供する側',TEAL,a0,{w:170,h:80,size:28,ss:17});
  line(255,Y,1025,Y,'rgba(147,160,181,.35)',2,{a:a0,dash:[3,10]});line(270,594,1025,594,'rgba(147,160,181,.25)',2,{a:a0,dash:[3,10]});
  const nb=seg(u,5.4,6.2);rr(1030,570,160,66,10,{fill:nb>.9?'rgba(16,48,58,.95)':'rgba(8,16,30,.6)',stroke:GREEN,lw:2.5,a:nb,glow:GREEN,blur:12,dash:nb<1?[6,6]:null});txt('できたもの',1110,603,22,GREEN,{w:900,a:nb});
  rr(95,562,170,64,10,{stroke:DIM,lw:2,a:a0,dash:[6,6]});txt('AMFの手元',180,650,17,DIM,{w:700,a:a0});
  sbMail([[255,Y],[1025,Y]],seg(u,3.8,5.4),'POST（作って）',GOLD,{dy:-46,size:20});
  const rp=seg(u,6.2,8.2);if(rp>0&&rp<1){const q=along([[960,Y],[255,Y]],ease(rp));sbEnv(q[0],q[1],GREEN,1);pill('201 Created（作りました）',q[0]-110,q[1]-44,GREEN,{size:20});rr(q[0]-50,q[1]+24,100,38,6,{fill:'#10303a',stroke:GREEN,lw:2.5,glow:GREEN,blur:10});txt('新しい住所',q[0],q[1]+44,19,GREEN,{w:900})}
  const tg=seg(u,8.2,8.8);if(tg>0){const qx=sbLerp(255,180,tg),qy=sbLerp(Y+43,594,tg);rr(qx-50,qy-19,100,38,6,{fill:'#10303a',stroke:GREEN,lw:2.5,glow:GREEN,blur:12});txt('新しい住所',qx,qy+1,19,GREEN,{w:900})}
  sbMail([[270,594],[1025,594]],seg(u,9.2,10.8),'更新',BLUE,{dy:-40,size:20});
  const up=seg(u,10.8,11.3);if(up>0)ring(1110,603,30+up*40,BLUE,1-up);
  pill('票をなくすと、更新や解放が別へ飛ぶ',640,360,RED,{a:seg(u,10.6,11.2),size:20});sbSteps(2,seg(u,.4,1))},'road');
cap(.5,3.6,'宛先は、住所のようなURI。場所、サービス名、版、対象の順に書く。');cap(3.8,8.6,'POSTで頼むと、201 Created（作りました）と、新しい住所が返る。');cap(8.8,11.6,'その住所を票として持ち、あとの更新に使う。');ev(.5,'tick');ev(1.2,'tick');ev(1.9,'tick');ev(2.6,'tick');ev(3.8,'whoosh');ev(5.4,'ding');ev(6.2,'ok');ev(8.4,'dn');ev(9.2,'whoosh');ev(10.8,'ok');

// ===== 10 直接か、SCP経由か =====
scene(11,'直接か、SCP経由か',TAGS,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),a1=seg(u,4.4,5);
  rr(40,175,1200,190,16,{stroke:TEAL,lw:2,a:a0,dash:[8,8]});txt('直接通信：やり直しも、自分で',70,200,22,TEAL,{al:'left',w:900,a:a0});
  rr(40,385,1200,205,16,{stroke:GOLD,lw:2,a:a1,dash:[8,8]});txt('SCP（中継役）が間に入る',70,410,22,GOLD,{al:'left',w:900,a:a1});
  [[245,290,995,245],[245,290,995,330]].forEach(l=>line(l[0],l[1],l[2],l[3],'rgba(147,160,181,.28)',2,{a:a0,dash:[3,10]}));
  sbNF(170,290,'AMF','',GOLD,a0,{w:150,h:60,size:26});sbNF(1070,245,'SMF ①','',TEAL,a0,{w:150,h:52,size:22});sbNF(1070,330,'SMF ②','',TEAL,a0,{w:150,h:52,size:22});
  if(u>3)txt('503',1180,245,24,RED,{w:900,a:seg(u,3,3.4)});txt('2回頼む',170,345,20,GOLD,{w:900,a:seg(u,4.2,4.8)});
  sbMail([[245,290],[995,245]],seg(u,.8,1.9),'',GOLD,{});
  sbMail([[995,245],[245,290]],seg(u,2.1,3),'',RED,{});
  if(u>2.1&&u<3.2)pill('混んでいます（503）',620,236,RED,{size:19});
  sbMail([[245,290],[995,330]],seg(u,3.2,4.2),'',GOLD,{});if(u>4.1)check(1180,330,24,GREEN,seg(u,4.1,4.5));
  [[245,500,535,500],[685,500,995,455],[685,500,995,540]].forEach(l=>line(l[0],l[1],l[2],l[3],'rgba(147,160,181,.28)',2,{a:a1,dash:[3,10]}));
  if(u>7.5)txt('503',1180,455,24,RED,{w:900,a:seg(u,7.5,7.9)});txt('頼むのは1回',170,555,20,GREEN,{w:900,a:seg(u,8.6,9.2)});
  sbNF(170,500,'AMF','',GOLD,a1,{w:150,h:60,size:26});sbNF(610,500,'SCP','中継役',BLUE,a1,{w:150,h:68,size:26,ss:16,on:u>5.6&&u<8.4});sbNF(1070,455,'SMF ①','',TEAL,a1,{w:150,h:52,size:22});sbNF(1070,540,'SMF ②','',TEAL,a1,{w:150,h:52,size:22});
  sbMail([[245,500],[535,500]],seg(u,5.2,6),'',GOLD,{});
  sbMail([[685,500],[995,455]],seg(u,6.1,6.8),'',GOLD,{});
  sbMail([[995,455],[685,500]],seg(u,6.9,7.5),'',RED,{});if(u>6.9&&u<7.6)pill('混んでいます（503）',840,425,RED,{size:19});
  sbMail([[685,500],[995,540]],seg(u,7.6,8.3),'',GOLD,{});if(u>8.2)check(1180,540,24,GREEN,seg(u,8.2,8.6));
  sbMail([[535,500],[245,500]],seg(u,8.3,9.1),'',GREEN,{});
  pill('相手選びと、やり直しを、SCPに任せられる',640,624,BLUE,{a:seg(u,8.6,9.2),size:21});pill('その代わり、経路にSCPが加わる',640,672,RED,{a:seg(u,9.8,10.4),size:21});sbNote(seg(u,1,1.6))},'cool');
cap(.5,4.2,'直接通信では、呼ぶ側が、相手選びもやり直しも、自分でやる。');cap(4.5,8.8,'SCPが間に入ると、選ぶのも、やり直すのも任せられる。');cap(9,10.8,'その代わり、経路にSCPが加わる。');ev(.8,'whoosh');ev(2.1,'no');ev(3.2,'whoosh');ev(4.1,'ok');ev(5.2,'whoosh');ev(6.9,'no');ev(7.6,'whoosh');ev(8.4,'ok');ev(9.8,'alarm');

// ===== 11 終 =====
scene(14,'',TAGS,(u,d,t)=>{endcard(u,t,'決まった線から、呼び合う部品へ。','5Gコアの考え方：機能を部品にして、たがいに呼び合う');
  [[240,'窓を公開',2.6],[640,'NRFで見つけ合う',3.8],[1040,'HTTP/2で呼び合う',5]].forEach((s,i)=>{const a=out(seg(u,s[2],s[2]+.7)),py=470,px=s[0];
    if(i===0){sbWin(px,py-34,BLUE,a,.6);sbWin(px+34,py-34,BLUE,a,.2);sbWin(px-34,py-34,GREEN,a,.8)}
    else if(i===1){rr(px-48,py-58,96,50,8,{fill:'#0b1730',stroke:BLUE,lw:2.8,a,glow:BLUE,blur:10});for(let j=0;j<3;j++)circ(px-24+j*24,py-33,7,SBK[j],{a})}
    else{sbEnv(px,py-33,GOLD,a)}
    txt(s[1],px,py+22,28,INK,{w:900,a});if(i<2)arrow(px+150,py-30,px+250,py-30,DIM,{a:a*.7,lw:3})})},'bright');
cap(.8,6.5,'NFが、サービスを公開し、NRFで見つけ合い、HTTP/2で呼び合う。それが5Gのコアだ。');ev(2,'big');ev(2.6,'tick');ev(3.8,'tick');ev(5,'tick');
