// 5つの状態をそろえる — そこで初めて「開通」と呼ぶ（通信の講義室 第26章）
// 筋：注文が完了した 1 台のクルマ。通信できると言えるか。五つの状態を、五つのランプで見る。全部そろって、はんこ。
const TAG=['FIVE STATES','#B79CF2'];
const SA_PUR='#B79CF2';
const SA_N=['プロファイル','契約・CMP','網登録','セッション','車両サービス'];
const SA_IC=['sim','cloud','cell','router','tcu'];
const SA_C=[BLUE,GOLD,TEAL,'#F2A65A','#F28FB3'];
const SA_X=i=>120+i*215;      // 大きいボードの列の中心
const SA_SX=1150;              // はんこの枠の中心

// ---------- 小さな部品（sa_ 接頭辞）----------
function sa_note(s,a=1){txt(s,1244,700,14,DIM,{al:'right',a})}
// ランプ。lit 0〜1（緑）、bad 0〜1（赤い×）、unk 0〜1（灰色の？）
function sa_lamp(px,py,r,lit,bad,t,a=1,unk=0){
  const c=bad>0?RED:GREEN,k=Math.max(lit,bad);
  circ(px,py,r+6,'rgba(8,16,30,.95)',{a});
  circ(px,py,r+6,k>.5?c:'#3a465c',{stroke:1,lw:3,a});
  circ(px,py,r,mix('#243049',c,k),{a,glow:k>.5?c:null,blur:22});
  if(lit>.5&&bad<=0)check(px,py,r*.95,'#0b1a12',a*lit);
  if(bad>.5){const d=r*.42;line(px-d,py-d,px+d,py+d,'#2a0d0b',5,{a:a*bad});line(px+d,py-d,px-d,py+d,'#2a0d0b',5,{a:a*bad})}
  if(unk>0&&k<.5)txt('？',px,py+1,r*1.1,DIM,{w:900,a:a*unk})}
function sa_dashRing(px,py,r,col,a=1,lw=3){x.save();x.globalAlpha*=a;x.setLineDash([9,8]);x.strokeStyle=col;x.lineWidth=lw;x.beginPath();x.arc(px,py,r,0,7);x.stroke();x.restore()}
// 横一列のつなぎ線。となりどうしが点いたとき、その間が点く（全部通らないと、はんこに届かない）
function sa_chain(y,st,t,a,r,slot){
  const n=slot?5:4;
  for(let i=0;i<n;i++){const x1=SA_X(i)+r+10,x2=(i<4?SA_X(i+1):SA_SX-64)-r-10,k=i<4?Math.min(st[i],st[i+1]):st[4];
    line(x1,y,x2,y,'#3a465c',4,{a:a*.8});
    if(k>0){const xe=x1+(x2-x1)*clamp(k);line(x1,y,xe,y,GREEN,4,{a,glow:GREEN,blur:10})}}
  const all=Math.min.apply(null,st);
  if(all>.99&&slot)K.flowDots([[SA_X(0),y],[SA_SX-64,y]],t,GOLD2,{n:9,speed:.28,r:5,a:a*seg(all,.99,1)})}
// 大きいボード。o.y：ランプの高さ。o.n：出す列の数（小数可）。o.icons：上に絵を置く。o.slot：はんこの枠
function sa_board(u,t,o){
  const y=o.y,a0=o.a??1,st=o.st||[0,0,0,0,0],bad=o.bad||[0,0,0,0,0],unk=o.unk||[0,0,0,0,0],n=o.n??5,r=o.r||26;
  const slot=o.slot!==false;
  sa_chain(y,st,t,a0*clamp(n),r,slot);
  for(let i=0;i<5;i++){const ai=a0*clamp(n-i);if(ai<=0)continue;
    if(o.icons){const op={s:o.is||.75,label:SA_N[i],col:SA_C[i],a:ai};if(i===0)op.kind='esim';K[SA_IC[i]](SA_X(i),y-(o.iy||100),op)}
    else txt(SA_N[i],SA_X(i),y+r+28,o.ns||20,INK,{w:800,a:ai});
    sa_lamp(SA_X(i),y,r,st[i],bad[i],t,ai,unk[i])}
  if(slot){const sa=a0*clamp(n-4),sk=o.stamp||0;
    circ(SA_SX,y,62,'rgba(8,16,30,.8)',{a:sa});sa_dashRing(SA_SX,y,62,sk>0?SA_PUR:'#566178',sa);
    if(sk<=0)txt('開通',SA_SX,y+1,32,'#566178',{w:900,a:sa});
    else K.stamp('開通',SA_SX,y,SA_PUR,sk,{size:40})}}
// 上の細い帯（詳細の場面で、どこまで点いたかを出す）
function sa_mini(u,t,st,cur,a=1){
  const y=84;
  for(let i=0;i<5;i++){const px=60+i*205;sa_lamp(px,y,10,st[i],0,t,a);
    txt(SA_N[i],px+24,y+1,17,st[i]>.5?INK:(cur===i?GOLD2:DIM),{al:'left',w:cur===i?900:700,a})}
  circ(1150,y,26,'rgba(8,16,30,.8)',{a});sa_dashRing(1150,y,26,'#566178',a,2);txt('開通',1150,y+1,16,'#7d8aa3',{w:900,a})}
function sa_head(i,sub,a=1){
  txt('①②③④⑤'[i]+' '+SA_N[i],60,140,34,SA_C[i],{al:'left',w:900,a});
  txt(sub,60,184,20,INK,{al:'left',w:600,a:a*.9})}
// ランプ 1 つと、その横の一言
function sa_lampline(px,py,lit,s,t,a=1){
  sa_lamp(px,py,28,lit,0,t,a);txt(s,px+54,py+1,24,lit>.5?GREEN:DIM,{al:'left',w:800,a})}
// 心電図のような線（ハートビート）。amp=0 で平らな線
function sa_ecg(x0,x1,y,amp,t,col,a=1){
  const f=px=>{let p=(((px-x0)/260-t*.9)%1+1)%1;const g=(c,w)=>Math.exp(-Math.pow((p-c)/w,2));
    const v=.12*g(.25,.05)-.22*g(.42,.014)+1*g(.46,.014)-.32*g(.50,.016)+.2*g(.72,.06);return y-amp*v};
  curve(f,x0,x1,col,a,3,Math.round((x1-x0)/3))}
// 横並びの札（中心 cx、高さ y）
function sa_row(items,cx,y,col,a,size){size=size||18;const ws=items.map(s=>tw(s,size,700)+26),gap=16,tot=ws.reduce((p,q)=>p+q,0)+gap*(items.length-1);let px=cx-tot/2;
  items.forEach((s,i)=>{pill(s,px+ws[i]/2,y,Array.isArray(col)?col[i]:col,{size,a:a[i]});px+=ws[i]+gap})}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('night',t);
  const st=[0,1,2,3,4].map(i=>seg(u,.8+i*.45,1.2+i*.45));
  sa_board(u,t,{y:470,st,n:5,slot:true,stamp:seg(u,3.7,4.3)});
  title('5つの状態をそろえる','そこで初めて「開通」と呼ぶ',seg(u,.3,1.2),{y:210,size:68,k:'通信の講義室 CHAPTER 26',kc:SA_PUR})},'cool');
cap(.5,5.8,'五つの状態がそろったとき。そこで初めて、開通と呼びます。');ev(.9,'tick');ev(2.4,'tick');ev(3.8,'big');

// ============================================================ 2. つかみ（注文は完了。でも通信は？）
scene(16,'注文は完了。でも、通信は未確認',TAG,(u,d,t)=>{K.bg('grid',t);
  const a1=seg(u,.3,1);
  K.doc(300,200,{s:1.1,label:'注文',lines:4,col:GOLD,a:a1});
  const ck=seg(u,1.4,2.1);check(352,148,36,GREEN,ck);pill('完了',300,292,GREEN,{size:19,a:ck});K.burst(352,148,seg(u,1.4,2.2),GREEN,{r:40});
  K.tcu(980,200,{s:1.1,label:'クルマ',sub:'通信機',a:a1});
  K.link([[390,200],[880,200]],DIM,{dim:1,a:seg(u,2.6,3.2)});
  K.badge('?',635,200,GOLD,{r:26,fill:1,a:seg(u,3,3.6)*(.75+.25*Math.sin(t*5))});
  pill('通信できるかは、未確認かもしれない',635,262,GOLD,{size:20,a:seg(u,4.2,5)});
  sa_board(u,t,{y:520,icons:true,iy:96,is:.7,n:seg(u,7,10.5)*5,unk:[1,1,1,1,1].map((v,i)=>v*seg(u,7.4+i*.7,8+i*.7))});
  sa_note('分けて記録する五つ',seg(u,12,12.6))},'cool');
cap(.5,6.2,'注文が完了した。けれど、通信できるとは、まだ言えない。');
cap(7,13.2,'プロファイル、契約、網登録、セッション、アプリ接続。分けて記録する。');
cap(13.4,15.9,'そろって、はじめて開通。');
ev(1.5,'ok');ev(3.2,'blip');ev(7.4,'tick');ev(9,'tick');

// ============================================================ 3. ① プロファイル
scene(12,'① プロファイル',TAG,(u,d,t)=>{K.bg('grid',t);
  const lit=seg(u,8,8.8);
  sa_mini(u,t,[lit,0,0,0,0],0);
  sa_head(0,'eUICC の中に、使うプロファイルがあり、有効になっているか',seg(u,.2,.8));
  K.sim(200,380,{s:1.7,kind:'esim',label:'eUICC',col:BLUE,on:.35+.65*seg(u,6.6,7.8)});
  K.steps(770,360,760,[{label:'生成済み'},{label:['ダウンロード','済み']},{label:'installed'},{label:'enabled'}],seg(u,1.2,7)*4,{t});
  sa_lampline(430,570,lit,'install・enable が済んだ',t,seg(u,.8,1.4));
  K.burst(430,570,seg(u,8,8.9),GREEN,{r:50});
  pill('disabled なら、まだ点かない',960,570,DIM,{size:20,a:seg(u,9.6,10.4)})},'cool');
cap(.4,7.2,'一つ目はプロファイル。生成、ダウンロード、install、enable。');
cap(7.6,11.8,'installとenableが済んで、一つ目が点く。');
ev(2.6,'tick');ev(4.2,'tick');ev(5.8,'tick');ev(8,'ok');

// ============================================================ 4. ② 契約・CMP
const SA_CMP=['在庫','試験','利用可能','課金開始','休止','解約'];
scene(12,'② 契約・CMP',TAG,(u,d,t)=>{K.bg('paper',t);
  const lit=seg(u,9,9.8);
  sa_mini(u,t,[1,lit,0,0,0],1);
  sa_head(1,'管理の側で、商用で使ってよい状態になっているか',seg(u,.2,.8));
  K.cloud(190,330,{s:1.5,label:'CMP',col:GOLD});
  const p=ease(seg(u,1.6,5.4))*3;
  SA_CMP.forEach((s,i)=>{const px=400+i*137,a=seg(u,.6+i*.15,1.2+i*.15),on=Math.abs(p-i)<.5;
    rr(px,290,125,64,12,{fill:'rgba(8,16,30,.95)',stroke:on?GOLD:'#566178',lw:on?3.5:2,a,glow:on?GOLD:null});
    txt(s,px+62,322,20,on?INK:DIM,{w:on?900:700,a})});
  const hx=400+p*137;rr(hx-6,284,137,76,16,{stroke:GOLD,lw:3,glow:GOLD,a:seg(u,1.4,2)});
  pill('いまの状態',hx+62,258,GOLD,{size:16,a:seg(u,1.6,2.2)});
  const b1=seg(u,6,6.8),b2=seg(u,7.4,8.2);
  rr(400,440,310,76,14,{fill:'rgba(8,16,30,.9)',stroke:DIM,lw:2.5,a:b1});txt('操作を受け付けた',555,478,22,DIM,{w:800,a:b1});
  txt('だけでは、足りない',555,552,18,RED,{w:700,a:b1});
  rr(780,440,310,76,14,{fill:'rgba(8,16,30,.9)',stroke:GREEN,lw:3.5,a:b2,glow:GREEN});txt('状態を確認した',935,478,22,INK,{w:900,a:b2});check(1060,478,22,GREEN,b2);
  line(1100,478,1140,478,'#3a465c',4,{a:b2});line(1100,478,1100+40*lit,478,GREEN,4,{a:b2,glow:GREEN});
  sa_lamp(1180,478,28,lit,0,t,b2);K.burst(1180,478,seg(u,9,9.9),GREEN,{r:50});
  sa_note('架空の 1 件の例',seg(u,2,2.6))},'warm');
cap(.4,6.4,'二つ目は契約・CMP。在庫、試験、利用可能、課金開始、休止、解約など。');
cap(6.8,11.6,'受付だけで済ませず、状態を確認して、二つ目が点く。');
ev(1.8,'tick');ev(3.4,'tick');ev(5,'tick');ev(8.2,'ok');ev(9,'ok');

// ============================================================ 5. ③ 網登録
scene(12,'③ 網登録',TAG,(u,d,t)=>{K.bg('grid',t);
  const lit=seg(u,9,9.8);
  sa_mini(u,t,[1,1,lit,0,0],2);
  sa_head(2,'網に加入が反映され、登録に成功しているか',seg(u,.2,.8));
  K.rings(190,300,t,TEAL,{max:80,a:seg(u,.6,1.4),clip:[140,310,100,100]});
  K.cell(190,370,{s:1.5,label:'網',col:TEAL});
  K.table(380,236,{cols:[{label:'記録の項目',w:240},{label:'値（例）',w:520}],rows:[['登録の方式','EPS登録 または 5GS登録'],['PLMN','001 01'],['登録時刻','12/11 09:30']],k:seg(u,1.8,6.2)*3,rowH:58,size:22,col:TEAL});
  sa_lampline(430,570,lit,'登録に成功した',t,seg(u,.8,1.4));
  K.burst(430,570,seg(u,9,9.9),GREEN,{r:50});
  sa_note('値は説明用の例',seg(u,2,2.6))},'cool');
cap(.4,6.2,'三つ目は網登録。どの網に、いつ登録されたか。その記録だ。');
cap(6.6,11.6,'EPS登録か5GS登録。PLMNと登録時刻が、証跡になる。');
ev(2.6,'tick');ev(4,'tick');ev(5.4,'tick');ev(9,'ok');

// ============================================================ 6. ④ セッション
scene(12,'④ セッション',TAG,(u,d,t)=>{K.bg('paper',t);
  const lit=seg(u,9,9.8),C4=SA_C[3];
  sa_mini(u,t,[1,1,1,lit,0],3);
  sa_head(3,'データセッションと、IP の経路ができているか',seg(u,.2,.8));
  K.tcu(200,350,{s:1.3,label:'クルマ',a:seg(u,.4,1)});K.server(1080,350,{s:1.3,label:'APN/DNN',a:seg(u,.4,1)});
  K.link([[290,350],[990,350]],C4,{k:seg(u,1.4,4.2),arrow:0,dots:6,t});
  pill('PDN／PDU Session',640,300,C4,{size:20,a:seg(u,2.6,3.4)});
  sa_row(['割当IP','DNS'],640,430,[GOLD,TEAL],[seg(u,4.6,5.2),seg(u,5.4,6)],20);
  sa_lampline(430,570,lit,'データの道が成立',t,seg(u,.8,1.4));
  K.burst(430,570,seg(u,9,9.9),GREEN,{r:50})},'cool');
cap(.4,6,'四つ目はセッション。PDNかPDUセッションで、データの道ができる。');
cap(6.4,11.6,'割り当てられたIPアドレスとDNSが、証跡になる。');
ev(1.6,'whoosh');ev(4.6,'tick');ev(5.4,'tick');ev(9,'ok');

// ============================================================ 7. ⑤ 車両サービス
scene(13,'⑤ 車両サービス',TAG,(u,d,t)=>{K.bg('grid',t);
  const lit=seg(u,9.6,10.4);
  sa_mini(u,t,[1,1,1,1,lit],4);
  sa_head(4,'TLS・アプリ認可と、アプリの応答が成功しているか',seg(u,.2,.8));
  K.tcu(190,330,{s:1.3,label:'クルマ',a:seg(u,.4,1)});
  const pa=seg(u,.8,1.6);
  rr(340,230,850,150,16,{fill:'rgba(8,16,30,.92)',stroke:SA_C[4],lw:3,a:pa,glow:SA_C[4],blur:10});
  for(let i=1;i<6;i++)line(340+i*142,238,340+i*142,372,'rgba(147,160,181,.12)',1,{a:pa});
  txt('車両サービスの記録（例）',360,252,16,DIM,{al:'left',w:700,a:pa});
  sa_ecg(350,1180,320,50,t,SA_C[4],pa*seg(u,1.2,2));
  sa_row(['ハートビート'],440,450,GOLD,[seg(u,2.4,3)],20);
  sa_row(['端末証明書での認証'],760,450,TEAL,[seg(u,4.4,5)],20);
  sa_row(['要求へのアプリ応答'],1020,450,BLUE,[seg(u,6.4,7)],20);
  [[440,2.8],[760,4.8],[1020,6.8]].forEach(q=>{const c=seg(u,q[1],q[1]+.5);if(c>0){check(q[0]+(q[0]===440?84:118),450,22,GREEN,c)}});
  sa_lampline(430,570,lit,'アプリまで、成功した',t,seg(u,.8,1.4));
  K.burst(430,570,seg(u,9.6,10.5),GREEN,{r:50})},'cool');
cap(.4,6.2,'五つ目は車両サービス。ハートビート、証明書での認証、アプリの応答。');
cap(6.6,12.4,'要求に、アプリが応えて、最後のランプが点く。');
ev(2.6,'tick');ev(4.6,'tick');ev(6.6,'tick');ev(9.8,'ok');

// ============================================================ 8. そろって、はんこ
scene(14,'五つがそろって、はんこ',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  const st=[0,1,2,3,4].map(i=>seg(u,.8+i*.7,1.4+i*.7));
  txt('五つ全部がそろって、はじめて「開通」のはんこ',640,118,30,SA_PUR,{w:900,a:seg(u,.2,.9),glow:SA_PUR,blur:14});
  sa_board(u,t,{y:300,icons:true,iy:100,is:.8,st,stamp:seg(u,5.2,5.8)});
  K.burst(SA_SX,300,seg(u,5.4,6.2),SA_PUR,{r:70,n:14});K.rings(SA_SX,300,t,SA_PUR,{a:seg(u,5.6,6)*(1-seg(u,7,8)),max:110,clip:[SA_SX-64,236,128,128]});
  // 別の経路
  const ca=seg(u,8.4,9.2);
  rr(300,470,680,150,16,{fill:'rgba(8,16,30,.7)',stroke:DIM,lw:2,a:ca});
  txt('音声・SMS・eCall は、別の経路',640,500,22,INK,{w:800,a:ca});
  [['音声',460],['SMS',640],['eCall',820]].forEach((s,i)=>{const a=seg(u,9.2+i*.4,9.8+i*.4);sa_lamp(s[1],568,16,0,0,t,a,1);txt(s[0],s[1]+34,568,20,DIM,{al:'left',w:800,a})});
  pill('別の受入試験で判定する',640,640,GOLD,{size:19,a:seg(u,11,11.8)});
  sa_note('正常な契約型データ接続を単純化したモデル',seg(u,9,9.8))},'bright');
cap(.4,4.6,'五つの状態が、順にそろっていく。');
cap(5,8.6,'そろった瞬間に、開通のはんこが押される。');
cap(9,13.6,'音声、SMS、eCallは別の経路で、別に判定する。');
ev(1.2,'tick');ev(1.9,'tick');ev(2.6,'tick');ev(3.3,'tick');ev(4,'tick');ev(5.4,'big');

// ============================================================ 9. それだけでは証明しない
const SA_NO=[['料金契約が有効','網への登録成功'],['今この瞬間に','電源ONで通信','していること'],['APN/DNNで','セッションを','確立できること'],['OEMサービスへ','TLSで認証し、','業務処理できること'],['音声・SMS・','eCallも','正常であること']];
scene(15,'点いても、証明しないこと',TAG,(u,d,t)=>{K.bg('paper',t);
  const cur=Math.min(4,Math.floor((u-2)/2.4));
  sa_board(u,t,{y:250,icons:true,iy:96,is:.7,st:[1,1,1,1,1],slot:false});
  SA_NO.forEach((L,i)=>{const a=seg(u,2+i*2.4,2.6+i*2.4),px=SA_X(i),on=cur===i;
    rr(px-100,340,200,170,14,{fill:'rgba(8,16,30,.94)',stroke:on?RED:'#7a4a4a',lw:on?3.5:2,dash:[9,7],a,glow:on?RED:null,blur:10});
    txt('これは言えない',px,366,17,RED,{w:900,a});
    L.forEach((s,j)=>K.fit(s,px,404+j*30,184,18,INK,{w:700,a}));
    if(on){sa_dashRing(px,250,40,RED,seg(u,2+i*2.4,2.6+i*2.4),3);K.badge('?',px+88,332,RED,{r:15,fill:1,a})}});
  txt('一つ点いても、その先までは言えない',640,580,28,SA_PUR,{w:900,a:seg(u,13,13.8),glow:SA_PUR,blur:12})},'tense');
cap(.4,5.2,'ランプが一つ点いても、それだけでは言えないことがある。');
cap(5.6,10.4,'有効なプロファイルは、契約や網登録を証明しない。');
cap(10.8,14.8,'網登録も、セッションも、アプリ応答も、同じ。');
ev(2.2,'tick');ev(4.6,'tick');ev(7,'tick');ev(9.4,'tick');ev(11.8,'tick');

// ============================================================ 10. 1 つずれると（外から見えるもの／どこを見るか）
scene(15,'1 つずれると、外からはこう見える',TAG,(u,d,t)=>{K.bg('room',t,{dim:.15});
  const a1=seg(u,.3,1),Y=470;
  K.tcu(170,215,{s:1.1,label:'クルマ',a:a1});
  rr(330,150,560,130,16,{fill:'rgba(8,16,30,.92)',stroke:SA_C[4],lw:3,a:a1,glow:SA_C[4],blur:10});
  txt('車両サービスの記録',350,168,16,DIM,{al:'left',w:700,a:a1});
  sa_ecg(340,880,238,0,t,DIM,a1);
  pill('通常の業務データ通信の成功を確認できません',610,318,RED,{size:20,a:seg(u,1.6,2.4)});
  // 左から順に見ていく
  const sc=seg(u,3.2,7.2),e=ease(sc)*3;
  const st=[seg(e,.0,.45),seg(e,1,1.45),seg(e,2,2.45),0,0],bad=[0,0,0,seg(e,3,3.45)*(e>=3?1:0),0];
  const bd=seg(u,7.2,7.8);bad[3]=bd;
  sa_board(u,t,{y:Y,st,bad,unk:[0,0,0,0,seg(u,7.4,8)],n:5,r:26});
  txt('不成立',SA_X(3),Y+78,17,RED,{w:900,a:bd});txt('未確認',SA_X(4),Y+78,17,DIM,{w:800,a:seg(u,7.6,8.2)});
  if(sc>0&&sc<1){const sx=SA_X(0)+(SA_X(3)-SA_X(0))*ease(sc);line(sx,Y-62,sx,Y+62,GOLD,3,{glow:GOLD,a:.9});pill('見る',sx,Y-82,GOLD,{size:16})}
  // そこだけ明るく
  const sp=seg(u,8.6,9.4);
  if(sp>0){K.spot(SA_X(3),Y,95,.72*sp);sa_lamp(SA_X(3),Y,26,0,bd,t,1);txt('セッション',SA_X(3),Y+54,20,INK,{w:800});
    pill('ここを見る',SA_X(3),Y-92,GOLD,{size:20,a:sp});pill('PDN／PDU Session・割当IP・DNS',SA_X(3),Y+120,GOLD,{size:19,a:seg(u,10,10.8)})}
  sa_note('架空の 1 件の例',seg(u,.8,1.4))},'tense');
cap(.4,5.8,'外から見えるのは「通信の成功が確認できない」だけ。');
cap(6.2,10.8,'左から順に見ていくと、止まっているのは、四つ目だった。');
cap(11.2,14.8,'どこを見るかは、そのランプの証跡で分かる。');
ev(1.8,'no');ev(4.2,'tick');ev(5.4,'tick');ev(6.4,'tick');ev(7.3,'buzz');ev(8.8,'ping');

// ============================================================ 11. 食い違ったら、同じ ICCID・時刻で再照合
const SA_REC=[['…0001','09:30'],['…0001','——'],['…0001','09:12'],['…0002','09:30'],['…0001','09:30']];
const SA_WHY=[null,'反映遅延？','古い記録？','別回線の参照？',null];
scene(14,'記録が食い違ったら、再照合',TAG,(u,d,t)=>{K.bg('paper',t);
  const X=i=>150+i*225,a0=seg(u,.2,.9);
  txt('五つの状態は、別々のシステムの記録',640,112,28,INK,{w:900,a:a0});
  const scan=ease(seg(u,5.4,9.4))*4,fixed=seg(u,10.2,11);
  SA_REC.forEach((r,i)=>{const a=seg(u,.6+i*.25,1.2+i*.25),bad=SA_WHY[i]!==null,flag=bad?seg(scan,i-.35,i+.1)*(1-fixed):0;
    rr(X(i)-100,160,200,170,14,{fill:'rgba(8,16,30,.94)',stroke:flag>0?RED:SA_C[i],lw:3,a,glow:flag>0?RED:null,blur:10});
    txt(SA_N[i],X(i),186,18,SA_C[i],{w:900,a});
    txt('ICCID',X(i)-70,226,14,DIM,{al:'left',w:700,a});
    const iccid=bad&&fixed>.5?'…0001':r[0],tm=bad&&fixed>.5?'09:30':r[1];
    K.mtxt(iccid,X(i)+8,250,22,(i===3&&fixed<.5&&flag>0)?RED:INK,{a});
    txt('時刻',X(i)-70,288,14,DIM,{al:'left',w:700,a});
    K.mtxt(tm,X(i)+8,310,22,((i===1||i===2)&&fixed<.5&&flag>0)?RED:INK,{a});
    if(bad&&flag>0)pill(SA_WHY[i],X(i),362,RED,{size:17,a:flag});
    if(bad&&fixed>0)check(X(i)+78,186,22,GREEN,fixed)});
  // 照合の帯
  if(scan>0){const bx=X(0)+Math.min(scan,4)*225;rr(bx-108,214,216,118,16,{stroke:GOLD,lw:3.5,glow:GOLD,a:seg(u,5.2,5.8)*(1-seg(u,9.6,10)),fill:'rgba(217,184,74,.08)'})}
  const pa=seg(u,3.2,4);
  pill('疑うもの：反映遅延・古い記録・別回線の参照',640,460,GOLD,{size:20,a:pa});
  pill('同じ ICCID・同じ時刻で、再照合する',640,540,SA_PUR,{size:24,a:seg(u,4.8,5.6),glow:SA_PUR});
  pill('そろった記録だけを、見くらべる',640,610,GREEN,{size:19,a:fixed});
  sa_note('ICCID と時刻は説明用の例',seg(u,.8,1.4))},'warm');
cap(.4,5.2,'五つの状態は、別々のシステムの記録だ。食い違うこともある。');
cap(5.6,10,'反映の遅れ、古い記録、別の回線の参照。まず疑う。');
cap(10.4,13.8,'同じICCID・時刻で、再照合する。');
ev(3.4,'ping');ev(6.8,'no');ev(7.8,'no');ev(8.8,'no');ev(10.4,'ok');

// ============================================================ 12. 落とし穴：試験のまま／工場の試験で課金開始
scene(14,'落とし穴：契約・CMP の状態を、見すごす',TAG,(u,d,t)=>{K.bg('factory',t,{dim:.25});
  const [L,R]=K.split(seg(u,.2,.8),{lt:'試験の状態のまま、販売',rt:'工場試験で課金が始まる設定',lc:RED,rc:GOLD});
  const lx=L[0],lw=L[2],cx=lx+lw/2,rx=R[0],rw=R[2];
  // 左：枠の上限
  const fl=ease(seg(u,1.2,5)),stop=seg(u,5,5.8);
  K.tcu(cx,250,{s:1.2,label:'顧客のクルマ',a:seg(u,.6,1.2)*(1-.6*stop)});
  pill('試験の状態',cx-120,360,GOLD,{size:18,a:seg(u,.8,1.4)});
  rr(cx-200,400,400,40,12,{fill:'rgba(8,16,30,.9)',stroke:DIM,lw:2.5,a:seg(u,.8,1.4)});
  rr(cx-198,402,396*fl,36,10,{fill:mix(GOLD,RED,fl),a:seg(u,.8,1.4)});
  line(cx+200,386,cx+200,454,RED,4,{a:seg(u,.8,1.4),glow:RED});txt('上限',cx+200,474,18,RED,{w:900,a:seg(u,.8,1.4)});
  K.cross(cx,250,60,RED,stop);pill('通信が止まることがある',cx,540,RED,{size:22,a:stop,glow:RED});
  // 右：物流中の数か月が費用に
  const ra=seg(u,6.6,7.2),tx0=rx+40,tx1=rx+rw-40,ty=420;
  line(tx0,ty,tx1,ty,DIM,4,{a:ra});
  [[tx0+10,'工場試験'],[(tx0+tx1)/2,'物流中'],[tx1-10,'販売']].forEach((m,i)=>{const a=seg(u,6.8+i*.5,7.4+i*.5);circ(m[0],ty,12,i===1?GOLD:DIM,{a,glow:i===1?GOLD:null});txt(m[1],m[0],ty+36,19,INK,{w:800,a})});
  const g=ease(seg(u,8,11.5)),mid=(tx0+tx1)/2;
  if(g>0){line(tx0+10,ty,tx0+10+((tx1-10)-(tx0+10))*g,ty,GOLD,6,{glow:GOLD,a:.9})}
  pill('課金開始',tx0+10,ty-50,GOLD,{size:17,a:seg(u,7.6,8.2)});
  coins(mid,ty-80,Math.max(1,Math.floor(g*8)),GOLD,seg(u,8,8.6));
  pill('数か月が、そのまま費用',mid,500,RED,{size:20,a:seg(u,11.4,12.2)});
  sa_note('図は説明用のイメージ',seg(u,.8,1.4))},'tense');
cap(.4,6.4,'試験の状態のまま売ると、上限に届いて、通信が止まることがある。');
cap(6.8,13.4,'工場の試験で課金が始まる設定なら、物流中の数か月が、費用になる。');
ev(1.4,'tick');ev(5.2,'buzz');ev(7.4,'tick');ev(8.6,'tick');ev(11.4,'no');

// ============================================================ 13. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['五つの状態は、別々の観測','五つそろって、はじめて「開通」','一つの成功は、その先を証明しない','ずれたら、同じICCID・時刻で再照合'],{col:SA_PUR})},'bright');
cap(.4,5.8,'五つの状態は、別々の観測。そろって、はじめて開通だ。');
cap(6.2,11.6,'一つの成功は、その先を証明しない。ずれたら、再照合。');
ev(.8,'tick');ev(2.4,'tick');ev(4,'tick');ev(5.6,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'五つそろって、開通。','状態を分けて、確かめる'),'bright');
cap(.8,7,'五つを別々に確かめる。そろったら、はじめて開通。');ev(2,'big');
