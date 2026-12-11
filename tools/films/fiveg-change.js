// 5G化で変わるもの — 変わるもの、引き継ぐもの（通信の講義室 第40章）
// 筋：5G対応モデムに交換する 1 台のクルマ。通信機を真ん中に置き、確かめる項目を左右に振り分ける。
const TAG=['5G CHANGE','#8FD3A6'];
const FC='#8FD3A6',FC_L=FC,FC_R=BLUE;

// 説明の札（左上 px,py、幅 w、高さ h）。k：0→1 で、説明→確かめる組合せ の順に出る
function fc_card(px,py,w,h,col,a,title,desc,chk,k,o){o=o||{};if(a<=0)return;
  rr(px,py,w,h,14,{fill:'rgba(8,16,30,.94)',stroke:col,lw:2.5,a,glow:col,blur:12});
  K.fit(title,px+20,py+30,w-40,26,col,{al:'left',w:900,a});
  const ka=a*seg(k,0,.45);
  desc.forEach((s,i)=>K.fit(s,px+20,py+72+i*32,w-40,20,INK,{al:'left',w:600,a:ka}));
  const y2=py+72+desc.length*32+14,kb=a*seg(k,.5,1);
  line(px+16,y2-8,px+w-16,y2-8,'rgba(147,160,181,.3)',1.5,{a:kb});
  txt(o.label||'確かめる組合せ',px+20,y2+12,16,DIM,{al:'left',w:700,a:kb});
  chk.forEach((s,i)=>K.fit(s,px+20,y2+44+i*30,w-40,19,GOLD2,{al:'left',w:700,a:kb}))}
function fc_cardH(nd,nc){return 52+nd*32+14+24+nc*30+34}

// 通信機から、札のある所へ飛ぶ粒。u の p 区間で 0→1
function fc_fly(u,a,b,x0,y0,x1,y1,label,col){const p=seg(u,a,b);if(p<=0||p>=1)return;
  const e=ease(p),mx=(x0+x1)/2,my=Math.min(y0,y1)-60,qx=(1-e)*(1-e)*x0+2*(1-e)*e*mx+e*e*x1,qy=(1-e)*(1-e)*y0+2*(1-e)*e*my+e*e*y1;
  circ(qx,qy,11,col,{glow:col,blur:24});circ(qx,qy,4.5,'#fff');pill(label,qx,qy-38,col,{size:18,a:Math.min(1,p*6)})}

// 中央に置く通信機（線の上に、背景の丸を敷く）
function fc_car(t,y,a,label){circ(640,y,64,'rgba(8,16,30,.96)',{a});circ(640,y,64,FC,{stroke:1,lw:2.5,a:a*.8,glow:FC,blur:14});
  K.tcu(640,y-4,{s:.85,a,t});if(label)txt(label,640,y+88,17,INK,{w:700,a})}

// 左右の枠（見出し付き）。返り値 [L,R]
function fc_split(u,lt,rt){return K.split(seg(u,.2,.8),{lt,rt,lc:FC_L,rc:FC_R,y0:92,y1:668})}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('night',t);
  K.rings(640,480,t,FC,{a:seg(u,.5,1.2),max:130,clip:[570,420,140,120]});
  K.tcu(640,480,{s:1.5,a:seg(u,.2,.8),t});
  title('5G化で変わるもの','変わるもの、引き継ぐもの',seg(u,.4,1.4),{y:210,size:72,k:'通信の講義室 第40章',kc:FC})},'cool');
cap(.6,5.8,'クルマと機器の側から見た、5G化のお話です。');ev(.5,'ping');ev(2.6,'whoosh');

// ============================================================ 2. つかみ：モデムを交換しただけでは
scene(15,'交換しただけでは、一斉には使えない',TAG,(u,d,t)=>{K.bg('factory',t,{dim:.15});
  const a1=seg(u,.2,.8),cx=330,cy=380;
  K.tcu(cx,cy,{s:1.5,label:'クルマの通信機',a:a1,t});
  // モデムが入る
  const fp=seg(u,1.6,3.2);if(fp>0&&fp<1){const e=ease(fp),qx=60+(cx-60)*e,qy=250+(cy-250)*e;circ(qx,qy,12,GOLD2,{glow:GOLD2,blur:24});circ(qx,qy,5,'#fff');pill('5G対応モデム',qx+30,qy-42,GOLD,{size:19,a:Math.min(1,fp*5)})}
  if(fp>=1){K.burst(cx,cy,seg(u,3.2,4),GOLD,{r:70,n:14});pill('5G対応モデム',cx,cy-110,GOLD,{size:19,a:seg(u,3.2,3.6)})}
  // 4 つのサービス
  const N=[['SA','5GCへ登録'],['VoNR','音声'],['SMS','メッセージ'],['eCall','緊急通報']],ys=[190,310,430,550];
  N.forEach((n,i)=>{const a=seg(u,4.4+i*.45,5+i*.45),qa=seg(u,8+i*.35,8.6+i*.35);
    K.node(980,ys[i],250,70,n[0],{icon:'gear',col:BLUE,sub:n[1],dim:.55,a});
    K.link([[cx+110,cy],[760,ys[i]]],DIM,{dim:1,a:a*.9});
    K.badge('?',1140,ys[i],GOLD,{r:19,fill:1,a:qa})});
  K.stamp('一斉には使えない',640,640,RED,seg(u,10.2,11),{size:34,fade:seg(u,13.4,14.4)})},'cool');
cap(.5,6,'5G対応のモデムに交換した。これで、全部使える？');
cap(6.5,11.2,'SA、VoNR、SMS、eCall。一斉には使えません。');
cap(11.4,14.8,'そこで、一つずつ振り分けて見ます。');ev(2.2,'whoosh');ev(3.4,'big');ev(4.6,'tick');ev(5.5,'tick');ev(10.4,'no');

// ============================================================ 3. 三つの判定
scene(15,'三つの判定は、それぞれ別',TAG,(u,d,t)=>{K.bg('grid',t);
  const Y=330,X=[130,470,810,1130],a0=seg(u,.2,.8);
  K.tcu(X[0],Y,{s:1,label:'通信機',a:a0,t});
  K.cell(X[1],Y,{s:1,label:'5G無線',a:seg(u,.5,1.1)});
  K.node(X[2],Y,210,76,'5GC',{icon:'gear',col:FC,sub:'AMF/SMF/UPF',a:seg(u,.8,1.4)});
  K.cloud(X[3],Y,{s:1,label:'サービス',a:seg(u,1.1,1.7)});
  [[X[0]+70,X[1]-70],[X[1]+70,X[2]-110],[X[2]+110,X[3]-85]].forEach((p,i)=>K.link([[p[0],Y],[p[1],Y]],DIM,{dim:1,a:seg(u,1.4+i*.2,2+i*.2)}));
  // 判定 3 つ：順に灯る
  const T=[['5G無線に対応する',X[1],FC],['5GCへ登録する',X[2],GOLD],['所望のサービスを提供する',X[3]-20,BLUE]],st=[3.2,6.4,9.6];
  T.forEach((q,i)=>{const a=seg(u,st[i],st[i]+.7);
    K.badge(String(i+1),q[1],Y-110,q[2],{r:20,fill:1,a});
    line(q[1],Y-88,q[1],Y-58,q[2],2.5,{a,dash:[6,6]});
    rr(q[1]-118,Y+110,236,56,12,{fill:'rgba(8,16,30,.94)',stroke:q[2],lw:2.5,a,glow:q[2],blur:10});K.fit(q[0],q[1],Y+138,212,19,INK,{w:700,a});
    K.burst(q[1],Y-110,seg(u,st[i],st[i]+.8),q[2],{r:40,n:10});
    const pa=seg(u,st[i]+.9,st[i]+1.5);if(pa>0)K.badge('?',q[1]+70,Y-110,GOLD,{r:15,a:pa})});
  const fl=seg(u,2.6,11);if(fl>0&&fl<1){const q=along([[X[0],Y-24],[X[3],Y-24]],ease(fl));circ(q[0],q[1],8,GOLD2,{glow:GOLD2,blur:20});circ(q[0],q[1],3.5,'#fff')}
  const bk=seg(u,11.6,12.4);if(bk>0){rr(300,520,680,64,14,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:2.5,a:bk,glow:GOLD,blur:12});txt('それぞれ別の判定。どれかが通っても、ほかは別',640,553,20,GOLD2,{w:800,a:bk})}},'cool');
cap(.5,5.6,'三つの判定は、それぞれ別です。');
cap(6,11.2,'5G無線に対応する。5GCへ登録する。サービスを提供する。');
cap(11.6,14.8,'どれかが通っても、ほかは別です。');ev(3.4,'ping');ev(6.6,'ping');ev(9.8,'ping');ev(12,'tick');

// ============================================================ 4. 振り分け①：SA と NSA
scene(16,'振り分け：SAとNSA',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.3});
  const [L,R]=fc_split(u,'5GCへ接続する','LTE/EPCを軸にする');
  const ch=fc_cardH(2,2);
  fc_car(t,566,seg(u,.6,1.2),'クルマの通信機');
  fc_fly(u,2,3.4,640,520,330,250,'SA',FC);
  fc_card(L[0],196,L[2],ch,FC,seg(u,3.4,4),'SA',['5GCへ接続し、AMF/SMF/UPF等で','登録・セッションを扱う'],['DNN、PDU type、SUPI/SUCI、','NSSAI、加入・網・UE能力'],seg(u,4,7.6));
  fc_fly(u,7.4,8.8,640,520,950,250,'NSA',FC_R);
  fc_card(R[0],196,R[2],ch,FC_R,seg(u,8.8,9.4),'NSA（代表構成）',['LTE/EPCを軸にNRを追加する','構成がある'],['band組合せ、EPC APN、VoLTE、','消費電力、roaming'],seg(u,9.4,13))},'cool');
cap(.5,6.4,'通信機を真ん中に置いて、左右に振り分けます。');
cap(6.6,11.2,'SAは5GCへ接続。NSAはLTE/EPCを軸にNRを足す。');
cap(11.6,15.6,'確かめる組合せは、方式ごとに違います。');ev(2.2,'whoosh');ev(3.6,'ok');ev(7.6,'whoosh');ev(8.9,'ok');ev(5,'tick');ev(10,'tick');

// ============================================================ 5. 振り分け②：VoNR と EPS fallback
scene(16,'振り分け：VoNRとEPS fallback',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.3});
  const [L,R]=fc_split(u,'NR/5GS上の音声','EPSへ移して音声');
  const ch=fc_cardH(2,2);
  fc_car(t,566,1,'クルマの通信機');
  fc_fly(u,.8,2.2,640,520,330,250,'VoNR',FC);
  fc_card(L[0],196,L[2],ch,FC,seg(u,2.2,2.8),'VoNR',['NR/5GS上でIMS音声を','提供する構成'],['端末IMS実装、網サービス、codec、','緊急対応、訪問網'],seg(u,2.8,6));
  fc_fly(u,6.4,7.8,640,520,950,250,'EPS fallback',FC_R);
  fc_card(R[0],196,R[2],ch,FC_R,seg(u,7.8,8.4),'EPS fallback',['5GSからEPSへ移して','音声を成立させる方式'],['LTE側のカバレッジと加入・IMS。','CSFBとは別'],seg(u,8.4,11.2));
  // 5GS から EPS へ移る
  const mv=seg(u,11.4,13);if(mv>0){K.link([[330,ch+196+4],[330,ch+196+54],[950,ch+196+54],[950,ch+196+6]],GOLD,{k:mv,arrow:1,lw:3.5});
    pill('5GSからEPSへ移す',640,ch+196+22,GOLD,{size:17,a:seg(u,12.2,12.8)})}},'cool');
cap(.5,5.8,'音声は、まずVoNR。NRの上でIMS音声を出します。');
cap(6.2,11,'EPS fallbackは、5GSからEPSへ移して音声に。');
cap(11.4,15.6,'LTE側が要ります。CSFBとは別です。');ev(1,'whoosh');ev(2.4,'ok');ev(6.6,'whoosh');ev(8,'ok');ev(12,'whoosh');

// ============================================================ 6. SMS
scene(14,'SMS：SMSF経路とIMS経路',TAG,(u,d,t)=>{K.bg('grid',t);
  const a0=seg(u,.2,.8);
  K.tcu(150,380,{s:1.2,label:'クルマの通信機',a:a0,t});
  K.zone(290,150,380,460,'SMSの経路',FC,{a:seg(u,.6,1.2),fill:'rgba(143,211,166,.04)'});
  K.node(480,300,250,76,'SMSF経路',{icon:'mail',col:FC,sub:'5GSのSMS経路',a:seg(u,1.4,2),hit:seg(u,2,2.8)});
  K.node(480,470,250,76,'IMS経路',{icon:'cloud',col:BLUE,sub:'IMSを使う経路',a:seg(u,2.6,3.2),hit:seg(u,3.2,4)});
  const l1=[[225,370],[355,300]],l2=[[225,395],[355,470]];
  K.link(l1,FC,{k:seg(u,1.8,2.6),arrow:1});K.link(l2,BLUE,{k:seg(u,3,3.8),arrow:1});
  K.flowDots(l1,t,FC,{n:3,a:seg(u,2.6,3)});K.flowDots(l2,t,BLUE,{n:3,a:seg(u,3.8,4.2)});
  txt('確かめること',960,150,22,GOLD2,{w:800,a:seg(u,5.6,6.2)});
  K.checklist(720,176,500,['端末（UE）の能力','加入','SMSCへの接続','MO/MT（送る／受ける）','roaming（訪問網）'],seg(u,6.4,12)*5,{rowH:70,a:seg(u,5.6,6.2)})},'cool');
cap(.5,6.2,'SMSは、5GSのSMSF経路か、IMS経路を使います。');
cap(6.6,13.6,'確かめるのは、端末の能力、加入、SMSC接続など。');ev(2,'ping');ev(3.2,'ping');ev(7,'tick');ev(9,'tick');ev(11,'tick');

// ============================================================ 7. RedCap
scene(13,'振り分け：RedCapと既存のLTE-M/NB-IoT',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.3});
  const [L,R]=fc_split(u,'NRの能力','既存のもの');
  const ch=fc_cardH(2,1);
  fc_car(t,566,1,'クルマの通信機');
  fc_fly(u,.6,2,640,520,330,250,'RedCap',FC);
  fc_card(L[0],196,L[2],ch,FC,seg(u,2,2.6),'RedCap',['NRの、低複雑度・低コスト','用途向けの能力'],['網・端末・地域提供を確認'],seg(u,2.6,5.4));
  fc_fly(u,5.8,7.2,640,520,950,250,'LTE-M/NB-IoT',FC_R);
  fc_card(R[0],196,R[2],ch,FC_R,seg(u,7.2,7.8),'既存のLTE-M/NB-IoT',['既存のもの。RedCapを、','これとの互換と同一視しない'],['互換と同一視しない'],seg(u,7.8,10),{label:'見分けること'});
  const ky=196+ch/2+8,kk=seg(u,9.6,10.6);
  line(L[0]+L[2]+2,ky,R[0]-2,ky,GOLD,3,{dash:[6,6],a:kk});
  K.cross(640,ky,40,RED,seg(u,10.4,11));
  pill('同一視しない',640,196+ch+30,RED,{size:18,a:seg(u,10.8,11.4)});
  pill('RedCap',L[0]+L[2]/2,196+ch+80,FC,{size:19,a:seg(u,3.6,4.2)});pill('既存のLTE-M/NB-IoT',R[0]+R[2]/2,196+ch+80,FC_R,{size:19,a:seg(u,8.4,9)})},'cool');
cap(.5,6,'RedCapは、NRの低複雑度・低コスト用途向けの能力。');
cap(6.4,12.4,'既存のLTE-M/NB-IoTとの互換と、同一視しません。');ev(1,'whoosh');ev(2.2,'ok');ev(6,'whoosh');ev(7.4,'ok');ev(10.4,'no');

// ============================================================ 8. スライスと QoS
scene(15,'network slice / QoS：名前だけでは、保証しない',TAG,(u,d,t)=>{K.bg('paper',t);
  const a0=seg(u,.2,.8);
  K.tcu(140,330,{s:1.2,label:'クルマの通信機',a:a0,t});
  const pts=[[220,330],[640,330]];
  pipe(pts,seg(u,.8,1.8),FC,{flow:t});
  K.flowDots(pts,t,GOLD2,{n:5,a:seg(u,1.8,2.4)});
  pill('network slice',430,262,FC,{size:19,a:seg(u,2.2,2.8)});
  pill('S-NSSAI',430,398,BLUE,{size:17,a:seg(u,2.6,3.2)});
  txt('加入・ポリシーと網能力に応じた制御',680,140,22,GOLD2,{w:800,al:'center',a:seg(u,.8,1.4)});
  const q=seg(u,5.2,6);if(q>0){pill('帯域は？',200,520,GOLD,{size:20,a:q});K.badge('?',290,520,GOLD,{r:18,fill:1,a:q})}
  const kk=seg(u,8.6,9.4);if(kk>0){pill('名前だけで、帯域を保証したことにしない',420,610,RED,{size:19,a:kk});K.cross(420,560,28,RED,seg(u,8.8,9.4))}
  K.checklist(740,196,480,['S-NSSAI','DNN','5QI','GBR／非GBR','E2Eの契約条件'],seg(u,3.6,8)*5,{rowH:66,a:seg(u,3.2,3.8)});
  txt('見る項目',980,174,19,DIM,{w:700,a:seg(u,3.2,3.8)})},'cool');
cap(.5,5.6,'スライスとQoSは、加入・ポリシーと網能力に応じた制御。');
cap(6,10.4,'見る項目は、S-NSSAI、DNN、5QI、GBRなど。');
cap(10.8,14.8,'名前だけで、帯域を保証したことにしません。');ev(1.2,'whoosh');ev(3.8,'tick');ev(5.4,'ping');ev(8.8,'no');

// ============================================================ 9. profile
scene(16,'profileを、一律に交換しない',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.25});
  const a0=seg(u,.2,.8);
  K.sim(200,360,{kind:'esim',s:1.6,label:'いまのprofile',a:a0});
  pill('新しいeSIMへ交換？',200,200,GOLD,{size:20,a:seg(u,1.2,1.8)});
  K.stamp('一律には決めない',210,560,RED,seg(u,2.4,3.2),{size:30});
  txt('調べること',800,130,24,GOLD2,{w:800,a:seg(u,3.6,4.2)});
  K.checklist(450,160,720,['USIMのアプリ・サービス','加入者識別／認証方式','SUCI計算の所在と鍵情報','MNOの要件','端末対応','既存profileの更新可能性'],seg(u,4.2,11)*6,{rowH:62,a:seg(u,3.6,4.2)});
  const hl=seg(u,11.6,12.4);if(hl>0){rr(446,160+5*62+2,728,58,12,{stroke:GOLD,lw:3,glow:GOLD,a:hl});pill('更新できれば、交換とは限らない',800,616,GOLD,{size:19,a:seg(u,12.4,13)})}},'cool');
cap(.5,5.8,'新しいeSIMへ交換する、と一律には決めません。');
cap(6.4,11.8,'調べるのは、USIM、識別と認証、SUCI、事業者の要件など。');
cap(12,15.8,'既存profileを更新できるかも、見ます。');ev(1.4,'tick');ev(2.6,'no');ev(4.8,'tick');ev(7,'tick');ev(9,'tick');ev(12,'ping');

// ============================================================ 10. 受入試験
scene(16,'5G導入の受入試験：一巡する',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  const a0=seg(u,.2,.8);
  K.rings(640,380,t,FC,{a:a0,max:110,clip:[580,320,120,120]});
  K.tcu(640,380,{s:1.1,label:'クルマの通信機',a:a0,t});
  const A=['SA／NSA','4Gとの移動','再登録','データセッション継続','IPv4v6','音声／緊急／SMS'],B=['圏外復帰','profile切替','訪問網','長時間アイドル','バックエンド認可'];
  K.checklist(40,170,520,A,seg(u,1.4,8)*6,{rowH:70,a:seg(u,1,1.6)});
  K.checklist(720,170,520,B,clamp(seg(u,8,12.6)*5)*(u>8?1:0),{rowH:70,a:seg(u,1,1.6)});
  txt('一巡する',640,134,26,FC,{w:900,a:seg(u,.8,1.4),glow:FC});
  const e=seg(u,12.6,13.4);if(e>0)K.burst(640,380,e,FC,{r:90,n:16})},'cool');
cap(.5,6.4,'受入試験は、SAとNSA、4Gとの移動などを一巡します。');
cap(6.8,12.4,'再登録、音声、緊急、SMS、圏外復帰、訪問網も。');
cap(12.6,15.8,'バックエンドの認可まで、一巡です。');ev(2,'tick');ev(5,'tick');ev(8.4,'tick');ev(11,'tick');ev(13,'ok');

// ============================================================ 11. 帯域が増えた分
scene(14,'帯域が増えた分、見直すもの',TAG,(u,d,t)=>{K.bg('room',t,{dim:.2});
  const k=clamp(seg(u,1.6,3.2)-seg(u,10.2,11.6));
  K.camTo(k,[640,360,1],[560,330,1.25],()=>{
    // 左：たくさんのクルマ
    const cars=[[120,250],[260,250],[120,360],[260,360],[120,470],[260,470]];
    cars.forEach((c,i)=>K.tcu(c[0],c[1],{s:.6,a:seg(u,.2+i*.12,.8+i*.12),t}));
    K.server(640,360,{s:1.3,label:'OEMサーバー',a:seg(u,.4,1),t});
    const lk=[[400,250],[540,330]],lk2=[[400,470],[540,390]],lk3=[[400,360],[530,360]];
    [lk,lk2,lk3].forEach((p,i)=>{K.link(p,TEAL,{dim:1,a:seg(u,.8,1.4)});K.flowDots([p[1],p[0]],t,GOLD2,{n:3+Math.round(seg(u,3,8)*5),speed:.35,a:seg(u,1.4,2)})});
    K.invoice(1010,360,{s:1.2,label:'課金',a:seg(u,.6,1.2)})});
  pill('OTAの同時配信',270,160,FC,{size:19,a:seg(u,3.6,4.2)});
  pill('サーバーの処理',640,160,BLUE,{size:19,a:seg(u,6.2,6.8)});
  pill('課金の上限',1030,160,GOLD,{size:19,a:seg(u,8.6,9.2)});
  [[270,FC,3.6],[640,BLUE,6.2],[1030,GOLD,8.6]].forEach(q=>{const a=seg(u,q[2]+.2,q[2]+1);if(a>0)K.burst(q[0],160,a,q[1],{r:38,n:10})});
  pill('見直す',640,620,GOLD,{size:20,a:seg(u,10,10.6)});
  txt('図は説明用のイメージ',1240,700,14,DIM,{al:'right',a:seg(u,.8,1.4)})},'cool');
cap(.5,5.6,'帯域が増えた分、見直すものがあります。');
cap(6,13.6,'OTAの同時配信、サーバーの処理、課金の上限です。');ev(3.8,'tick');ev(6.4,'tick');ev(8.8,'tick');ev(10.2,'ping');

// ============================================================ 12. 落とし穴：低遅延から推定しない
scene(12,'落とし穴：低遅延から、安全性を推定しない',TAG,(u,d,t)=>{K.bg('grid',t);
  const Y=330;
  rr(70,Y-70,360,140,16,{fill:'rgba(8,16,30,.94)',stroke:BLUE,lw:2.5,a:seg(u,.2,.8),glow:BLUE,blur:12});
  txt('モバイル網の',250,Y-22,22,DIM,{w:700,a:seg(u,.4,1)});txt('低遅延',250,Y+22,40,BLUE,{w:900,a:seg(u,.4,1),glow:BLUE});
  txt('という一般的な説明',250,Y+58,17,DIM,{w:600,a:seg(u,.4,1)});
  const R=[['車両制御の安全性能',210],['遅延保証',450]];
  R.forEach((r,i)=>{const a=seg(u,2.4+i*.5,3+i*.5);rr(820,r[1]-48,380,96,16,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:2.5,a,glow:GOLD,blur:12});K.fit(r[0],1010,r[1]+2,340,28,GOLD2,{w:800,a})});
  const a1=[[430,Y],[620,Y],[820,210]],a2=[[430,Y],[620,Y],[820,450]];
  K.link(a1,DIM,{k:seg(u,1.4,3),arrow:1,dim:1});K.link(a2,DIM,{k:seg(u,1.8,3.4),arrow:1,dim:1});
  const kk=seg(u,5,5.8);
  K.burst(620,Y,seg(u,5,5.8),RED,{r:60});
  if(kk>0){K.spot(620,Y,330,.4*kk);K.cross(620,Y,44,RED,kk);pill('推定しない',620,Y-86,RED,{size:22,a:seg(u,5.6,6.2)})}},'tense');
cap(.5,5.6,'「低遅延」という一般的な説明は、よく聞きます。');
cap(6,11.6,'そこから、車両制御の安全性能や遅延保証は、推定しません。');ev(2.6,'tick');ev(5.2,'buzz');ev(5.8,'no');

// ============================================================ 13. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['交換だけでは、一斉に使えない','5G無線・5GC登録・サービスは別の判定','SA/NSA・音声・SMSは、方式ごとに確かめる','profileは一律に決めず、受入試験で一巡'],{col:FC,t0:.6,step:1.3})},'bright');
cap(.5,5.8,'交換だけでは、一斉に使えない。方式ごとに確かめます。');
cap(6.2,11.6,'profileは一律に決めず、受入試験で一巡します。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'交換だけで、一斉には使えない。','5G化で変わるもの、引き継ぐもの'),'bright');
cap(.8,7,'準備する側の仕事は、一つずつ振り分けることです。');ev(2,'big');
