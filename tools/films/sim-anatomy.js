// SIMの解剖学 — 三つの番号と、本体である鍵（sdv-dojo 第3章）
const TAG=['SIM ANATOMY','#5CC3C7'];
const SA_C='#5CC3C7';
// 例の番号（本文の架空例）
const SA_ICC='8999011234567890121',SA_IMSI='001019876543210',SA_MSISDN='+819012345678';
// 番号ごとの色
const SA_NC={icc:GOLD,imsi:SA_C,msisdn:BLUE};
// 各けたのまとまりを、指定の秒から順に出すための k（K.digits 用）
function sa_k(u,ts,d=1.3){let k=0;ts.forEach(t0=>{k+=seg(u,t0,t0+d)});return k}
// 最後に過ぎた時刻の番号（-1 なら、まだ）
function sa_idx(u,ts){let n=-1;ts.forEach((t0,i)=>{if(u>=t0)n=i});return n}
// 「例」の小さな札
function sa_ex(px,py,a=1,s='例（架空の値）'){pill(s,px,py,DIM,{size:15,a,w:700})}
// 説明の帯（色つき。幅に収める）
function sa_note(s,px,py,w,col,a=1){rr(px-w/2,py-26,w,52,12,{fill:'rgba(8,16,30,.94)',stroke:col,lw:2.5,a,glow:col,blur:10});K.fit(s,px,py+1,w-36,21,INK,{w:700,a})}
// 番号の名札（SIM から出る）
function sa_chip(px,py,name,col,a=1,o={}){const w=o.w||150;rr(px-w/2,py-24,w,48,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:2.5,a,glow:col,blur:10});K.fit(name,px,py+1,w-24,22,col,{w:900,a})}

// ===== 1 題 =====
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);const a=seg(u,.4,1.2);
  title('SIMの解剖学','三つの番号と、本体である鍵',a,{y:200,size:84});
  K.sim(640,470,{s:1.7,a:seg(u,.8,1.6),on:1});
  [['ICCID',SA_NC.icc,380],['IMSI',SA_NC.imsi,640],['MSISDN',SA_NC.msisdn,900]].forEach((n,i)=>{const e=seg(u,1.6+i*.5,2.4+i*.5);sa_chip(n[2],600,n[0],n[1],e,{w:170});K.link([[640,540],[n[2],576]],n[1],{k:e,a:e*.7})});
},'bright');
cap(1,5.6,'SIMの表の番号から、中の鍵まで。順に開けていく。');ev(.8,'ding');ev(2,'tick');ev(3,'tick');

// ===== 2 つかみ：番号を聞かれて、どれを答える？ =====
scene(13,'「番号を教えて」',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.15});
  K.operator(170,330,{s:1.35,label:'担当者',a:seg(u,.2,.8)});
  const b=seg(u,.8,1.4);rr(290,150,340,64,16,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:2.5,a:b,glow:GOLD,blur:10});txt('「SIMの番号を教えて」',460,183,22,INK,{w:800,a:b});
  K.sim(640,380,{s:2.1,a:seg(u,1.4,2.2),on:1});
  [['ICCID',SA_NC.icc,210],['IMSI',SA_NC.imsi,380],['MSISDN',SA_NC.msisdn,550]].forEach((n,i)=>{const e=seg(u,2.8+i*.7,3.6+i*.7);const px=1020,py=n[2];
    K.link([[740,380],[880,380],[880,py],[px-100,py]],n[1],{k:e,arrow:1,a:e});sa_chip(px,py,n[0],n[1],e,{w:180});
    const q=seg(u,5.2+i*.3,5.8+i*.3);txt('？',px+130,py+2,40,n[1],{w:900,a:q*(.6+.4*Math.sin(t*5+i))})});
  const s=seg(u,7.2,8);if(s>0){rr(250,600,780,64,32,{fill:'rgba(6,12,24,.94)',stroke:SA_C,lw:3,a:s,glow:SA_C,blur:22});txt('実務の9割は「どの番号の話か」の整理',640,633,26,SA_C,{w:900,a:s})}
  K.burst(640,633,seg(u,7.4,8.2),SA_C,{r:70,n:14});
},'warm');
cap(.5,6.5,'「SIMの番号を教えて」と言われたら、どの番号を答えればいいのか。');cap(7,12.8,'SIMの実務の9割は、どの番号の話かの整理だ。');ev(1,'blip');ev(2.8,'tick');ev(7.2,'big');

// ===== 3 三つの顔ぶれ =====
scene(14,'三つの番号',TAG,(u,d,t)=>{K.bg('grid',t);
  K.sim(230,360,{s:2.4,on:1,a:seg(u,.2,.8)});
  const R=[['ICCID','SIM／eSIMプロファイルの識別番号',SA_ICC,SA_NC.icc,200,1.2],['IMSI','加入者の国際的な背番号',SA_IMSI,SA_NC.imsi,360,5.1],['MSISDN','いわゆる「電話番号」',SA_MSISDN,SA_NC.msisdn,520,8.2]];
  R.forEach((r,i)=>{const e=seg(u,r[5],r[5]+.8),act=sa_idx(u,[1.2,5.1,8.2])===i;const py=r[4];
    K.link([[350,360],[440,360],[440,py],[500,py]],r[3],{k:e,arrow:1,a:e*(act?1:.5)});
    if(e>0){rr(510,py-62,720,124,16,{fill:'rgba(8,16,30,.94)',stroke:r[3],lw:act?3.5:2.5,a:e*(act?1:.7),glow:act?r[3]:null,blur:16});
      txt(r[0],540,py-28,32,r[3],{w:900,al:'left',a:e});txt(r[1],540,py+6,21,INK,{w:700,al:'left',a:e});
      K.mtxt(r[2],540,py+40,22,r[3],{al:'left',a:e*.9});sa_ex(1130,py+40,e)}
    if(act)K.flowDots([[350,360],[440,360],[440,py],[500,py]],t,r[3],{n:4,a:e})});
},'cool');
cap(.5,5,'ICCIDは、SIMやeSIMプロファイルの識別番号。');cap(5.1,8.1,'IMSIは、加入者の国際的な背番号。');cap(8.2,11,'MSISDNは、いわゆる電話番号。');cap(11.2,13.8,'この三つを、混ぜてはいけない。');ev(1.3,'tick');ev(5.2,'tick');ev(8.3,'tick');

// ===== 4 ICCID を開ける =====
scene(16,'ICCIDの中身',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.2});
  K.sim(130,150,{s:.9,on:1,a:seg(u,0,.6)});txt('ICCID を開ける',250,138,30,SA_NC.icc,{w:900,al:'left',a:seg(u,0,.6)});sa_ex(250,176,seg(u,.2,.8));
  const T=[.8,4.6,6.8,9,11.8];
  const D=K.digits(640,330,SA_ICC,[{n:2,label:'MII',sub:'電気通信',col:GOLD},{n:2,label:'国番号部',sub:'国ごとの値',col:BLUE},{n:2,label:'発行者',sub:'事業者の番号',col:TEAL},{n:12,label:'個別口座番号',sub:'発行者内の通し番号',col:GREEN},{n:1,label:'検査',sub:'次の場面',col:RED}],{cell:46,gap:14,k:sa_k(u,T)});
  const i=sa_idx(u,T),C=[GOLD,BLUE,TEAL,GREEN,RED];
  const N=['MII：電気通信を表す固定値。世界中のSIMが89で始まる','国番号部：実在のカードでは81（日本）など。この例は架空の99','発行者：どの通信事業者が出したカードかを示す（架空の値）','個別口座番号：発行者の中での通し番号','検査のけた：入力ミスを見つけるための1けた'];
  if(i>=0)sa_note(N[i],640,590,1000,C[i],seg(u,T[i],T[i]+.6));
  K.burst(D.cx(0)+23,330,seg(u,1.4,2.1),GOLD,{r:56});
  if(i>=1)K.callout(D.cx(2)+10,285,D.cx(2)+10,215,'架空の値',BLUE,{a:seg(u,T[1]+.8,T[1]+1.4)*(i===1?1:0)});
},'cool');
cap(.3,4.5,'ICCIDは89で始まる。電気通信を表す固定値だ。');cap(4.6,8.9,'次は国。実在のカードでは81が日本。例は架空の99。');cap(9,13.8,'続いて、出した事業者。そして、発行者内の通し番号。');cap(13.9,15.9,'最後の1けたは次で。');ev(.9,'tick');ev(4.7,'tick');ev(6.9,'tick');ev(9.1,'tick');

// ===== 5 検査のけた =====
scene(13,'ICCIDの検査のけた',TAG,(u,d,t)=>{K.bg('grid',t);
  const D=K.digits(640,170,SA_ICC,[{n:18,label:'先頭の18けた',sub:'ここから計算する',col:GOLD},{n:1,label:'検査',col:RED}],{cell:36,gap:14,k:sa_k(u,[.3,1.1],1)});
  const e1=seg(u,1.8,2.8);K.link([[640,300],[640,350]],GOLD,{k:e1,arrow:1,a:e1});if(u>2.6)K.flowDots([[640,300],[640,350]],t,GOLD,{n:2,a:seg(u,2.6,3)*(1-seg(u,5,5.4))});
  K.node(640,392,280,70,'Luhn の計算',{icon:'gear',col:GOLD,a:seg(u,1.5,2.3),hit:seg(u,3,3.8)});
  const e2=seg(u,4,5);const xe=D.cx(18);K.link([[780,392],[xe,392],[xe,300]],RED,{k:e2,arrow:1,a:e2});
  const ok=seg(u,5,5.6);check(xe+70,392,30,GREEN,ok);K.burst(xe+70,392,seg(u,5,5.8),GREEN,{r:46});
  txt('合えば、入力ミスなし',xe+70,432,18,GREEN,{w:800,a:ok});
  // まちがえた入力
  const e3=seg(u,7.2,8);txt('入力をまちがえると',640,480,22,INK,{w:800,a:e3});
  const B=K.digits(640,560,'8999011237567890121',[{n:19,label:'例：1けた打ちまちがえた',col:GOLD}],{cell:36,gap:12,k:seg(u,7.4,8.4),a:1});
  const bx=B.cx(9),w=seg(u,8.6,9);rr(bx-20,560-24,40,56,8,{stroke:RED,lw:3.5,a:w,glow:RED,blur:14});
  K.stamp('合わない',1120,560,RED,seg(u,9.4,10.2),{size:34});
},'cool');
cap(.3,4.8,'最後の1けたは、先頭18けたから計算する検査用の数字。');cap(4.9,8.4,'例の1も、実際にLuhnで計算した値だ。');cap(8.5,12.9,'入力をまちがえると、合わなくて気づける。');ev(3,'tick');ev(5,'ok');ev(9.6,'no');

// ===== 6 IMSI を開ける =====
scene(16,'IMSIの中身',TAG,(u,d,t)=>{K.bg('world',t,{dim:.25});
  const z=ease(seg(u,6.8,8.2))*(1-ease(seg(u,11.2,12.2)));
  K.sim(130,150,{s:.9,on:1,a:seg(u,0,.6)});txt('IMSI を開ける',250,138,30,SA_NC.imsi,{w:900,al:'left',a:seg(u,0,.6)});sa_ex(250,176,seg(u,.2,.8));
  K.camTo(z,[640,360,1],[470,370,1.75],()=>{
    K.digits(640,360,SA_IMSI,[{n:3,label:'MCC',sub:'国',col:GOLD},{n:2,label:'MNC',sub:'事業者',col:SA_C},{n:10,label:'MSIN',sub:'事業者内の番号',col:BLUE}],{k:sa_k(u,[.9,3.6,5.6]),cell:44})});
  const p=seg(u,8.4,9.2)*(1-seg(u,11,11.6));
  if(p>0){rr(190,590,900,88,16,{fill:'rgba(8,16,30,.95)',stroke:SA_C,lw:3,a:p,glow:SA_C,blur:18});txt('MCC ＋ MNC',640,616,26,SA_C,{w:900,a:p});txt('どの国の、どの通信事業者の加入者か',640,653,22,INK,{w:700,a:p})}
  const q=seg(u,12.5,13.1);
  if(q>0){sa_note('001 は3GPPが試験用に確保したMCC。実在の国には割り当てられていない',640,540,1000,GOLD,q);sa_note('001-01 は3GPPの試験用PLMN。この作品のIMSIの例は、すべてこれ',640,610,1000,SA_C,seg(u,13.8,14.4))}
},'cool');
cap(.4,4.6,'IMSIは、加入者の国際的な背番号。まず国の3けた。');cap(4.8,8.2,'次に、その国のどの事業者かを示すMNC。');cap(8.4,12.1,'国と事業者の組で、どこの加入者かが決まる。');cap(12.3,15.8,'この例は、すべて試験用の001-01だ。');ev(1,'tick');ev(3.7,'tick');ev(5.7,'tick');ev(8.5,'up');

// ===== 7 MSISDN を開ける =====
scene(14,'MSISDNの中身',TAG,(u,d,t)=>{K.bg('grid',t);
  K.sim(130,150,{s:.9,on:1,a:seg(u,0,.6)});txt('MSISDN を開ける',250,138,30,SA_NC.msisdn,{w:900,al:'left',a:seg(u,0,.6)});sa_ex(250,176,seg(u,.2,.8));
  txt('国内の書き方（例）',640,246,20,DIM,{w:700,a:seg(u,.6,1.2)});
  const A=K.digits(640,310,'09012345678',[{n:1,label:'先頭の0',col:RED},{n:2,label:'携帯向け',col:SA_C},{n:8,label:'加入者番号',col:BLUE}],{cell:44,k:seg(u,.8,2.4)*3,a:seg(u,.6,1.2)});
  const dr=seg(u,5,6);if(dr>0){K.cross(A.cx(0),310,40,RED,dr);K.link([[640,420],[640,470]],GOLD,{k:seg(u,5.4,6.2),arrow:1,a:dr});pill('国際形式にすると',820,445,GOLD,{size:18,a:seg(u,5.8,6.4)})}
  txt('国際形式（例）',640,520,20,DIM,{w:700,a:seg(u,6,6.6)});
  K.digits(640,585,SA_MSISDN,[{n:3,label:'国番号',sub:'81は日本',col:GOLD},{n:2,label:'宛先コード',sub:'携帯向け',col:SA_C},{n:8,label:'加入者番号',col:BLUE}],{cell:40,k:sa_k(u,[6.2,8.4,10.2],1.2),a:seg(u,6,6.6)});
},'cool');
cap(.4,5,'MSISDNは、いわゆる電話番号。まず国内の書き方から。');cap(5.1,9.7,'国際形式では、先頭の0が落ちて、国番号の+81がつく。');cap(9.8,13.4,'81は日本。90は携帯向けの番号帯だ。');ev(1,'tick');ev(5.2,'dn');ev(6.5,'tick');

// ===== 8 三つの番号の規格 =====
scene(13,'規格の窓',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.15});
  K.sim(130,330,{s:1.7,on:1,a:seg(u,0,.6)});
  const k=seg(u,.8,4.5)*3,Tb=K.table(300,160,{cols:[{label:'番号',w:150,mono:true},{label:'何の番号か',w:380},{label:'決めている規格',w:300}],rows:[['ICCID','SIM／eSIMプロファイルの識別番号','ITU-T E.118'],['IMSI','加入者の国際的な背番号（国・事業者コード）','ITU-T E.212'],['MSISDN','いわゆる電話番号（国際番号計画）','ITU-T E.164']],k,rowH:64,size:20,col:SA_C,hl:[[sa_idx(u,[1,2.4,3.8]),0,[GOLD,SA_C,BLUE][Math.max(0,sa_idx(u,[1,2.4,3.8]))]]]});
  [GOLD,SA_C,BLUE].forEach((c,i)=>{const e=seg(u,1+i*1.4,1.8+i*1.4);K.link([[200,330],[250,330],[250,Tb.rowY(i)],[292,Tb.rowY(i)]],c,{k:e,arrow:1,a:e*.8})});
  const f=seg(u,6,6.8);if(f>0){rr(250,510,780,88,16,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a:f,glow:GOLD,blur:16});txt('3GPP側の識別子の定義は TS 23.003 に集約',640,540,24,INK,{w:800,a:f});txt('困ったら、まず 23.003（Numbering, addressing and identification）',640,574,17,GOLD,{w:700,a:f})}
  K.burst(640,554,seg(u,6.2,7),GOLD,{r:60});
},'cool');
cap(.4,4.4,'三つの番号は、それぞれ別の規格が決めている。');cap(4.6,9.2,'3GPP側の定義は、TS 23.003に集約されている。');cap(9.4,12.8,'困ったら、まず23.003を開こう。');ev(1,'tick');ev(6.2,'ding');

// ===== 9 番号は名札、本体は鍵 =====
scene(14,'SIMの本体',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.1});
  const z=ease(seg(u,3.6,5.6));
  K.camTo(z,[640,360,1],[400,360,1.5],()=>{
    const fo=1-seg(u,3.8,4.8),sw=seg(u,5.4,6.8);
    K.sim(400,360,{s:1.6,a:1-sw*.85,on:1});
    [['ICCID',SA_NC.icc,230],['IMSI',SA_NC.imsi,360],['MSISDN',SA_NC.msisdn,490]].forEach((n,i)=>{const e=seg(u,.6+i*.5,1.4+i*.5);K.link([[480,360],[600,360],[600,n[2]],[760,n[2]]],n[1],{k:e,a:e*.8*fo});sa_chip(840,n[2],n[0],n[1],e*fo,{w:150})});
    if(sw>0){K.safe(400,350,{s:1.2,a:sw,dial:t*.8,col:GREEN});K.rings(400,350,t,GREEN,{n:3,max:110,a:sw*.7})}
  });
  const nt=seg(u,2,2.8)*(1-seg(u,3.6,4.4));if(nt>0)pill('ここまでは、いわば名札',640,640,GOLD,{size:24,a:nt});
  const kk=seg(u,7.4,8.2);if(kk>0){rr(300,560,680,84,42,{fill:'rgba(6,12,24,.95)',stroke:GREEN,lw:3,a:kk,glow:GREEN,blur:22});txt('SIMの本体は、秘密鍵（Ki）',640,603,30,GREEN,{w:900,a:kk})}
  K.burst(640,358,seg(u,6.8,7.6),GREEN,{r:120,n:16});
},'deep');
cap(.4,4.6,'ここまでの三つは、いわば名札。SIMの本体は別にある。');cap(5,8.4,'カードの奥にあるのは、秘密鍵のKi。');cap(8.6,13.2,'SIMの本体は、番号ではなく鍵なのだ。');ev(5.6,'whoosh');ev(7.6,'big');

// ===== 10 AKA =====
scene(17,'AKA：同じKiを持つか',TAG,(u,d,t)=>{K.bg('room',t,{dim:.2});
  const a0=seg(u,.2,1);
  K.safe(200,330,{s:1.3,a:a0,col:GREEN,label:'端末（SIM）'});K.safe(1080,330,{s:1.3,a:a0,col:GREEN,label:'網の側'});
  pill('Ki',200,240,GREEN,{size:22,a:a0});pill('Ki',1080,240,GREEN,{size:22,a:a0});
  const c1=[[1010,270],[290,270]],c2=[[290,390],[1010,390]];
  K.link(c1,GOLD,{k:seg(u,1.2,2.6),arrow:1,a:seg(u,1.2,1.6)});if(u>2.4)K.flowDots(c1,t,GOLD,{n:4,a:seg(u,2.4,2.8)*(1-seg(u,6,6.6))});
  pill('乱数チャレンジ',650,236,GOLD,{size:19,a:seg(u,1.6,2.2)});
  K.link(c2,TEAL,{k:seg(u,3.4,4.8),arrow:1,a:seg(u,3.4,3.8)});if(u>4.6)K.flowDots(c2,t,TEAL,{n:4,a:seg(u,4.6,5)*(1-seg(u,7,7.6))});
  pill('AKAで照合',650,426,TEAL,{size:19,a:seg(u,3.8,4.4)});
  K.stamp('同じ Ki',640,330,GREEN,seg(u,5.6,6.4),{size:34,a:1-seg(u,7.4,8)});
  // Ki 自体は送らない
  const kp=seg(u,8,9.6);if(kp>0&&kp<1){const q=along([[290,330],[520,330]],ease(kp));keyIcon(q[0],q[1],42,GOLD,1)}
  if(u>=9.6){keyIcon(520,330,42,GOLD,.5);K.cross(600,330,46,RED,seg(u,9.6,10.1));pill('Ki そのものは、送らない',640,470,RED,{size:21,a:seg(u,9.8,10.4)})}
  // 暗号鍵
  const dv=seg(u,12,13);if(dv>0){[200,1080].forEach(px=>{K.link([[px,400],[px,520]],GREEN,{k:dv,arrow:1,a:dv});lockIcon(px-70,560,40,GOLD,dv);pill('暗号鍵',px+22,560,GOLD,{size:20,a:dv})});pill('盗聴を防ぐ',640,560,GOLD,{size:20,a:seg(u,13.2,13.8)})}
},'tense');
cap(.4,6.6,'網と端末は、乱数のチャレンジを使って、同じKiを持つか照合する。');cap(6.8,11.6,'照合のあいだも、Ki自体を読み出して送ることはしない。');cap(11.8,16.4,'盗聴を防ぐ暗号鍵も、この照合から導き出す。');ev(2,'whoosh');ev(4,'whoosh');ev(5.8,'ok');ev(9.8,'no');ev(12.2,'up');

// ===== 11 落とし穴 =====
const SA_TR=K.tree({nodes:[{id:'q',kind:'q',label:'この番号が違う？',x:640,y:150,w:320,col:GOLD},
  {id:'a1',kind:'a',label:'ICCID',sub:'SIM／プロファイル',x:240,y:370,col:SA_NC.icc,w:260},{id:'a2',kind:'a',label:'IMSI',sub:'加入者の背番号',x:640,y:370,col:SA_NC.imsi,w:260},{id:'a3',kind:'a',label:'MSISDN',sub:'電話番号',x:1040,y:370,col:SA_NC.msisdn,w:260}],
  edges:[{from:'q',to:'a1',label:'SIM・プロファイルの話'},{from:'q',to:'a2',label:'加入者の話'},{from:'q',to:'a3',label:'電話番号の話'}]});
scene(13,'落とし穴：番号の取り違え',TAG,(u,d,t)=>{K.bg('grid',t);
  const w=sa_idx(u,[2.4,5.2,8]),P=[['q','a1'],['q','a2'],['q','a3']][Math.max(0,w)];
  SA_TR.draw(u,1,{path:P,k:1});
  [[SA_ICC,240,SA_NC.icc],[SA_IMSI,640,SA_NC.imsi],[SA_MSISDN,1040,SA_NC.msisdn]].forEach((n,i)=>{const e=seg(u,1+i*.3,1.6+i*.3);K.mtxt(n[0],n[1],450,20,n[2],{a:e*(w===i?1:.55)});sa_ex(n[1],486,e*.8,'例')});
  if(w>=0)K.burst([240,640,1040][w],370,seg(u,[2.4,5.2,8][w],[2.4,5.2,8][w]+.8),[SA_NC.icc,SA_NC.imsi,SA_NC.msisdn][w],{r:70});
  const f=seg(u,9.6,10.4);if(f>0){rr(250,560,780,72,36,{fill:'rgba(6,12,24,.95)',stroke:GOLD,lw:3,a:f,glow:GOLD,blur:18});txt('まず「どの番号の話か」を確かめる',640,596,28,GOLD,{w:900,a:f})}
},'tense');
cap(.4,3.2,'現場でつまずくのは、番号の取り違え。');cap(3.4,8,'「番号が違う」と言われたら、どの番号かを先に確かめる。');cap(9.6,12.8,'SIM実務の9割は、この整理だ。');ev(2.5,'tick');ev(5.3,'tick');ev(8.1,'tick');ev(9.8,'ding');

// ===== 12 eSIM と、鍵の遠隔搭載 =====
scene(12,'次の章へ：鍵の遠隔搭載',TAG,(u,d,t)=>{K.bg('world',t,{dim:.2});
  K.cloud(190,330,{s:1.5,label:'遠くのサーバー',a:seg(u,.2,.8)});K.sim(1090,330,{s:1.6,kind:'esim',label:'eSIM',a:seg(u,.2,.8),on:1});
  K.zone(330,200,640,260,'承認した保護境界',GREEN,{a:seg(u,1,1.6)});
  const p=[[300,330],[980,330]];K.link(p,GREEN,{k:seg(u,1.4,2.6),arrow:1,lw:4,a:seg(u,1.4,1.8)});
  const kp=((t*.3)%1);if(u>2.6){const q=along(p,kp);keyIcon(q[0],q[1],40,GOLD,1);lockIcon(q[0]+4,q[1]+36,26,GREEN,.9)}
  const f=seg(u,5.2,6);if(f>0){rr(250,540,780,72,36,{fill:'rgba(6,12,24,.95)',stroke:SA_C,lw:3,a:f,glow:SA_C,blur:18});txt('鍵をどう安全に遠隔搭載するか',640,576,28,SA_C,{w:900,a:f})}
  const n=seg(u,8.6,9.4);if(n>0)pill('次の章：RSP',640,490,GOLD,{size:24,a:n});
},'cool');
cap(.3,3.6,'eSIMでは、中身を遠くから書き換える。');cap(3.7,8.7,'鍵をどう安全に遠隔搭載するかが、産業の中心課題になった。');cap(8.8,11.8,'その答えが、次の章のRSPだ。');ev(1.6,'whoosh');ev(5.2,'ding');

// ===== 13 まとめ =====
scene(9,'まとめ',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['番号は三つ：ICCID・IMSI・MSISDN','番号は、けたごとに意味を持つ','でも、SIMの本体は秘密鍵のKi','AKAで同じKiを持つか照合する'],{col:SA_C,t0:.8,step:1.6});
},'bright');
cap(.4,5.2,'ICCID・IMSI・MSISDN。けたに意味がある。');cap(5.2,8.9,'でも本体は鍵のKi。AKAがその照合をする。');

// ===== 14 しめ =====
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'番号は名札。本体は、鍵。','SIMの解剖学'),'bright');
cap(.8,6.5,'SIMの本体は、番号ではなく鍵。続きは、次の章のRSPで。');ev(2,'big');
