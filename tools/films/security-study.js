// 資格学習とSOC — 基礎から、監視の実務へ（路線11 守る）
// 筋：前半は「学ぶ道」（七つの段の階段）。後半は「SOC の一日」：1 件の知らせ（訓練問題の例）が鳴ってから、
//     調べ、本物か空振りかを見きわめ、封じ込めの影響を承認し、復旧と改善へつなぐまで。
const skC='#F28FB3';
const TAG=['SECURITY STUDY',skC];
// ---- 台本内の小さな部品（sk 接頭辞）----
function skNote(s,a=1){txt(s||'架空の 1 件の例',1244,702,14,DIM,{al:'right',w:700,a})}
function skHead(s,sub,a=1){txt(s,60,46,28,INK,{al:'left',w:900,a});if(sub)txt(sub,60,80,16,DIM,{al:'left',w:700,a})}
function skMix(a,b,f){return a+(b-a)*f}

// 1. 題 ----------------------------------------------------------------
scene(7,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const a=seg(u,.4,1.4);
  title('資格学習と SOC','基礎から、監視の実務へ',a,{y:230,size:68,k:'守るための、学びと実務',kc:skC});
  K.shield(500,500,{s:1.5,mark:'check',col:skC,a:seg(u,1.2,2)});
  K.rings(780,500,t,skC,{max:70,a:seg(u,2.4,3)*.8,clip:[730,450,100,100]});
  K.bell(780,500,{s:1.4,ring:seg(u,2.4,3),t,a:seg(u,2,2.6)});
},'cool');
cap(.5,6.5,'守る力は、基礎から。そして、監視の実務へ。');ev(.6,'ding');ev(2.6,'ping');

// 2. つかみ：覚えるだけでなく、練習する -------------------------------
scene(13,'用語を覚えるだけでなく',TAG,(u,d,t)=>{
  K.bg('grid',t);
  txt('用語を覚えるだけでなく、練習する',640,70,32,INK,{w:900,a:seg(u,0,.7)});
  K.doc(170,350,{s:1.8,lines:5,label:'用語',a:seg(u,.8,1.4)});
  check(270,250,34,GREEN,seg(u,1.6,2.2));
  pill('ここまでは、覚える',170,520,DIM,{size:18,a:seg(u,1.8,2.4)});
  txt('＋',350,350,56,skC,{w:900,a:seg(u,3,3.6)});
  const I=[['loupe','証拠を集める','どの証拠を',560,TEAL],['operator','だれが判断する','だれが',830,GOLD],['wrench','どう復旧する','どう',1100,GREEN]];
  I.forEach((c,i)=>{const a=seg(u,3.6+i*1.2,4.4+i*1.2);K[c[0]](c[3],350,{s:1.8,label:c[1],col:c[4],a});K.burst(c[3],350,seg(u,4+i*1.2,4.8+i*1.2),c[4],{r:40})});
  arrow(640,330,700,330,DIM,{lw:2,h:9,dash:[5,5],a:seg(u,5,5.6)*.0});
  pill('この 3 つを、練習する',830,570,skC,{size:24,a:seg(u,8,8.8)});
  skNote('図は説明用のイメージ');
},'cool');
cap(.5,6.4,'用語を覚えるだけでなく、練習する。何を練習するのか。');
cap(6.8,12.6,'証拠を集める。だれが判断する。どう復旧する。');
ev(1.8,'ok');ev(3.8,'blip');ev(5,'blip');ev(6.2,'blip');ev(8,'ding');

// 3. 学ぶ道：七つの段 ---------------------------------------------------
scene(15,'学ぶ順は、七つの段',TAG,(u,d,t)=>{
  K.bg('grid',t);
  txt('どの順に学ぶと、通信の実務につながるか',60,70,28,INK,{al:'left',w:900,a:seg(u,0,.7)});
  txt('学習順：下から上へ',60,108,18,DIM,{al:'left',w:700,a:seg(u,.4,1)});
  const N=['ネットワーク','暗号とID','OSとクラウド','アプリ','リスクと制度','検知と対応','通信固有'];
  const CL=[TEAL,GOLD,BLUE,GREEN,TEAL,skC,GOLD];
  const cx=i=>130+i*170,tp=i=>590-i*65;
  const prog=seg(u,3,11.5)*6;
  N.forEach((n,i)=>{
    const a=seg(u,.6+i*.35,1.2+i*.35),e=ease(a);if(a<=0)return;
    const h=(650-tp(i))*e,passed=prog>=i-.001?1:0;
    rr(cx(i)-80,650-h,160,h,10,{fill:'rgba(8,16,30,.94)',stroke:CL[i],lw:passed?4:2.5,glow:passed?CL[i]:null,blur:14,a:Math.min(1,a*1.5)});
    if(a>.7)K.fit((i+1)+' '+n,cx(i),tp(i)+32,146,19,INK,{w:700,a:seg(u,1+i*.35,1.5+i*.35)});
  });
  // のぼる人
  const p=Math.min(6,prog),i0=Math.min(5,Math.floor(p)),f=p-i0;
  if(u>2.6){const ex=ease(f);const px=skMix(cx(i0),cx(i0+1),ex),py=skMix(tp(i0),tp(i0+1),ex)-26-40*Math.sin(Math.PI*f);
    circ(px,py,13,skC,{glow:skC,blur:20});circ(px,py,5,'#fff')}
  pill('ここから先が、監視の実務',880,165,skC,{size:20,a:seg(u,12,12.8)});
  skNote('図は説明用のイメージ');
},'cool');
cap(.5,7,'学ぶ順は、七つの段。ネットワークから始まる。');
cap(7.4,14.4,'一段ずつ上がると、通信の実務へつながる。');
for(let i=0;i<7;i++)ev(.9+i*.35,'tick');ev(3.4,'whoosh');ev(12,'ding');

// 4. 土台：1〜3 段 -------------------------------------------------------
scene(14,'土台：1〜3 段',TAG,(u,d,t)=>{
  K.bg('paper',t);
  skHead('土台：1〜3 段','押さえる内容と、手を動かす課題');
  txt('押さえる内容',300,140,20,DIM,{w:700,a:seg(u,.4,1)});
  txt('手を動かす課題',950,140,20,DIM,{w:700,a:seg(u,.4,1)});
  const L=[{label:'1 ネットワーク',sub:'IP・DNS・TLS',col:TEAL},{label:'2 暗号とID',sub:'署名・PKI・MFA',col:GOLD},{label:'3 OSとクラウド',sub:'権限・ログ・更新',col:BLUE}];
  const ys=K.stack(300,380,400,L,{k:seg(u,.6,3.6)*3,h:90,gap:14});
  const T=[['失敗箇所を説明する','IP Pool と経路ラボで'],['3 つの違いを図にする','SIM 認証・mTLS・VIN 認可'],['役割表と復元試験計画','最小権限の役割表を作る']];
  T.forEach((c,i)=>{const a=seg(u,2.6+i*1.1,3.4+i*1.1);if(a<=0)return;
    line(500,ys[i],690,ys[i],L[i].col,3,{dash:[8,6],a});
    rr(690,ys[i]-40,530,80,14,{fill:'rgba(8,16,30,.94)',stroke:L[i].col,lw:2.5,a});
    K.fit(c[0],955,ys[i]-12,490,22,INK,{w:800,a});txt(c[1],955,ys[i]+20,16,DIM,{w:600,a})});
  pill('知るだけでなく、手を動かす',640,600,skC,{size:22,a:seg(u,9,9.8)});
  skNote('図は説明用のイメージ');
},'cool');
cap(.5,6.4,'まず土台。ネットワーク、暗号とID、OSとクラウド。');
cap(6.8,13.4,'それぞれに、手を動かす課題がある。説明する、図にする、計画する。');
ev(1,'tick');ev(2.2,'tick');ev(3.4,'tick');ev(3,'blip');ev(4.1,'blip');ev(5.2,'blip');ev(9,'ding');

// 5. アプリとリスク：4・5 段 ---------------------------------------------
scene(13,'アプリと、リスクと制度',TAG,(u,d,t)=>{
  K.bg('paper',t);
  skHead('アプリ（4 段）と、リスクと制度（5 段）');
  txt('4 段：アプリで押さえること',60,140,20,GREEN,{al:'left',w:800,a:seg(u,.4,1)});
  K.checklist(60,170,500,['入力検証','object の認可','secret（秘密情報）','API の濫用','供給網'],seg(u,1,5)*5,{rowH:54,col:skC});
  pill('課題：認可条件と否定試験を書く',310,490,GOLD,{size:19,a:seg(u,5.4,6.2)});
  txt('否定試験の例：隣へ届かないことを確かめる',310,540,16,DIM,{w:600,a:seg(u,6.4,7)});
  txt('5 段：資産と境界を一覧にする',930,140,20,TEAL,{w:800,a:seg(u,.4,1)});
  K.zone(640,170,580,360,'境界の内がわ（例）',TEAL,{a:seg(u,1.6,2.4),fill:'rgba(92,195,199,.06)'});
  K.tcu(760,350,{s:1,label:'通信ユニット',a:seg(u,3,3.6)});
  K.server(1010,290,{s:1,label:'サーバー',t,a:seg(u,4,4.6)});
  K.db(1010,445,{s:.9,label:'台帳',a:seg(u,5,5.6)});
  [[760,285,3.4],[1010,225,4.4],[1010,385,5.4]].forEach(p=>pill('資産',p[0],p[1],GOLD,{size:16,a:seg(u,p[2],p[2]+.6)}));
  pill('課題：資産・境界の一覧',930,590,skC,{size:19,a:seg(u,8.4,9.2)});
  skNote('図は説明用のイメージ（例）');
},'cool');
cap(.5,6.2,'アプリでは、認可条件と、できないことの試験を書く。');
cap(6.6,12.4,'リスクと制度では、資産と境界の一覧を作る。');
for(let i=0;i<5;i++)ev(1.3+i*.8,'tick');ev(3.2,'blip');ev(4.2,'blip');ev(5.2,'blip');ev(8.5,'ding');

// 6. 通信固有：7 段 ------------------------------------------------------
scene(14,'7 段：通信ならではの話',TAG,(u,d,t)=>{
  K.bg('grid',t);
  skHead('7 段：通信固有','通信ならではの話を、担当へ分ける');
  ['AKA','コア','ローミング','RSP','課金','信号網'].forEach((s,i)=>pill(s,640+(i-2.5)*165,150,[TEAL,BLUE,GOLD,GREEN,GOLD,skC][i],{size:21,a:seg(u,.6+i*.35,1.1+i*.35)}));
  K.warn(330,430,{s:1.5,label:'1 つの障害',a:seg(u,3,3.8)});
  K.burst(330,430,seg(u,3.2,4),RED,{r:50});
  const N=[['MNO','通信事業者','cell',TEAL,300],['TCU','車の通信ユニット','tcu',BLUE,430],['OEM','自動車メーカー','office',GOLD,560]];
  const kk=seg(u,5,8);
  N.forEach((n,i)=>{const a=seg(u,5+i*.8,5.8+i*.8);
    K.link([[420,430],[560,430],[560,n[4]],[730,n[4]]],n[3],{k:seg(u,5+i*.8,6.4+i*.8),a});
    K.node(900,n[4],340,76,n[0],{icon:n[2],col:n[3],sub:n[1],a,hit:seg(u,8.2+i*.5,9+i*.5)})});
  pill('分ける',500,380,GOLD,{size:20,a:seg(u,5.4,6.2)});
  pill('課題：1 つの障害を、3 つの担当へ分けて書く',640,650,skC,{size:20,a:seg(u,10.4,11.2)});
  skNote('図は説明用のイメージ');
},'cool');
cap(.5,6.4,'最後の段は、通信そのもの。AKA、コア、課金、信号網。');
cap(6.8,13.4,'課題は、一つの障害を、三つの担当に分けること。');
ev(.8,'tick');ev(1.5,'tick');ev(2.2,'tick');ev(3.2,'alarm');ev(5.4,'whoosh');ev(8.4,'blip');ev(9,'blip');ev(9.6,'blip');

// 7. 資格は入口 -----------------------------------------------------------
scene(13,'資格は、学びの入口',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.35});
  txt('資格は、学びの入口として使う',640,64,32,INK,{w:900,a:seg(u,0,.7)});
  [['Security+',260],['情報処理安全確保支援士',640],['CISSP',1020]].forEach((c,i)=>{
    K.cert(c[1],220,{s:1.2,label:c[0],a:seg(u,.8+i*.5,1.5+i*.5)});K.burst(c[1],220,seg(u,1+i*.5,1.8+i*.5),GOLD,{r:42})});
  pill('合格を保証しない',640,370,RED,{size:22,a:seg(u,3.6,4.4)});
  K.doc(360,510,{s:1.1,lines:5,label:'公式シラバス',a:seg(u,5,5.6)});
  K.doc(920,510,{s:1.1,lines:5,label:'本教材',a:seg(u,5.4,6)});
  const sw=Math.sin(t*1.6)*70*seg(u,6.4,7);
  K.loupe(640+sw,500,{s:1.3,a:seg(u,6.2,6.8)});
  pill('照合する',640,590,skC,{size:20,a:seg(u,6.6,7.2)});
  pill('足りない領域を見つける',640,640,GOLD,{size:22,a:seg(u,9.4,10.2)});
  skNote('最新の出題範囲は、公式で確かめる');
},'cool');
cap(.5,6.4,'資格は、学びの入口になる。ただし、合格は保証しない。');
cap(6.8,12.6,'選んだ資格の公式シラバスと、足りない所を照合する。');
ev(1,'ok');ev(1.5,'ok');ev(2,'ok');ev(3.8,'no');ev(5.2,'tick');ev(9.6,'ding');

// 8. SOC：知らせが鳴る ---------------------------------------------------
scene(13,'SOC の一日：知らせが鳴る',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.25});
  K.badge('1',66,48,skC,{r:22,fill:1});txt('検知・受付',102,46,28,INK,{al:'left',w:900});txt('SOC の一日：1 件の知らせ',102,78,16,DIM,{al:'left',w:700});
  K.rings(190,200,t,RED,{max:70,a:seg(u,.3,.8)*(1-seg(u,5,6)),clip:[140,150,100,100]});
  K.bell(190,200,{s:1.3,ring:seg(u,.3,.7)*(1-seg(u,5,6)*.8),t,label:'通知'});
  K.operator(190,420,{s:1.4,label:'SOC の担当',a:seg(u,1,1.8)});
  K.console(360,120,860,270,['$ 通知を受け付ける','通知 1 件：API キーの漏えいの疑い','（訓練問題の例。架空）','$ 確認する','影響の大きさ：まだ分からない'],seg(u,1.4,6.5)*5,{title:'受付の窓 — 知らせ（架空の例）',col:skC,t,size:19,hl:u>5.6?1:null,hlc:GOLD});
  ['いつ','どのサービスで','どれほどの影響か'].forEach((s,i)=>pill(s,[470,730,1030][i],470,[TEAL,BLUE,GOLD][i],{size:23,a:seg(u,6.8+i*.9,7.5+i*.9)}));
  pill('誤検知の可能性も残す',790,570,GOLD,{size:24,a:seg(u,10,10.8)});
  skNote('訓練問題の例（架空）');
},'tense');
cap(.5,6.2,'ここから、監視の部屋。1 件の知らせが鳴った。');
cap(6.6,12.6,'いつ、どのサービスで、どれほどの影響か。誤検知も残す。');
ev(.4,'alarm');ev(1.6,'tick');ev(3.5,'tick');ev(7,'blip');ev(7.9,'blip');ev(8.8,'blip');ev(10.2,'ok');

// 9. 調べる：時刻と識別子で相関 -----------------------------------------
scene(15,'調べる：記録をつなぐ',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.5});
  K.badge('2',66,48,skC,{r:22,fill:1});txt('調査',102,46,28,INK,{al:'left',w:900});txt('UTC と識別子で、記録をつなぐ',102,78,16,DIM,{al:'left',w:700});
  const Y=[200,305,410],NM=['API の使用','SIM の変更','SMS の操作'],CO=[TEAL,GOLD,BLUE];
  const D=[0,120,-80],al=ease(seg(u,5,7)),rel=.58,nz=[.2,.8,.35];
  Y.forEach((y,i)=>{
    const a=seg(u,.5+i*.4,1.1+i*.4);
    rr(250,y-35,700,70,12,{fill:'rgba(8,16,30,.9)',stroke:CO[i],lw:2.5,a});
    txt(NM[i],60,y,21,INK,{al:'left',w:800,a});
    const dx=D[i]*(1-al);
    const a2=seg(u,2+i*.5,2.6+i*.5);
    circ(250+nz[i]*700+dx,y,10,DIM,{a:a2});
    const kx=250+rel*700+dx;circ(kx,y,12,GOLD,{a:a2,glow:GOLD,blur:16});
  });
  if(u<5)pill('時刻が、ばらばら',1090,305,RED,{size:20,a:seg(u,3.6,4.2)});
  else pill('UTC にそろえた',1090,305,GREEN,{size:20,a:seg(u,6.6,7.2)});
  const band=seg(u,7.4,8.2);
  if(band>0){line(250+rel*700,150,250+rel*700,450,GOLD,3,{a:band,glow:GOLD});pill('同じ識別子で、つなぐ',250+rel*700,140,GOLD,{size:18,a:band})}
  txt('調べること',60,520,18,DIM,{al:'left',w:700,a:seg(u,8.4,9)});
  ['対象テナント','権限','使用時刻','送信元 IP'].forEach((s,i)=>pill(s,[290,470,620,800][i]+60,520,[TEAL,GOLD,BLUE,GREEN][i],{size:18,a:seg(u,8.8+i*.4,9.4+i*.4)}));
  K.safe(1120,500,{s:1,label:'証拠の保管',dial:u*1.2,a:seg(u,10.6,11.4)});
  pill('改変しない形で保存',700,625,GOLD,{size:20,a:seg(u,11.4,12.2)});
  pill('来歴も残す',1000,625,GREEN,{size:20,a:seg(u,12.2,13)});
  skNote('訓練問題の例（架空）');
},'cool');
cap(.5,6.4,'調べる。時刻をUTCにそろえ、識別子で記録をつなぐ。');
cap(6.8,14.4,'証拠は、改変しない形で、来歴といっしょに保存する。');
ev(.8,'tick');ev(1.2,'tick');ev(1.6,'tick');ev(5.4,'whoosh');ev(7.6,'ding');ev(10.8,'ok');

// 10. 見きわめ：本物か、空振りか -----------------------------------------
scene(14,'見きわめ：本物か、空振りか',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.badge('3',66,48,skC,{r:22,fill:1});txt('見きわめ',102,46,28,INK,{al:'left',w:900});txt('原因の候補と、反証の条件を並べる',102,78,16,DIM,{al:'left',w:700});
  const res=ease(seg(u,6.6,7.6));
  const C=[[60,'空振り（誤検知）','ふだんの動きかもしれない',BLUE],[820,'本物の異常','キーの漏えいかもしれない',RED]];
  C.forEach((c,i)=>{
    const a=seg(u,.6+i*.5,1.2+i*.5)*(i===0?1-.6*res:1);
    rr(c[0],140,400,300,16,{fill:'rgba(8,16,30,.94)',stroke:c[3],lw:3,glow:(i===1&&res>0)?c[3]:null,blur:20,a});
    txt(c[1],c[0]+200,185,26,INK,{w:900,a});
    txt(c[2],c[0]+200,222,17,DIM,{w:600,a});
    rr(c[0]+30,260,340,100,12,{stroke:c[3],lw:2,dash:[7,5],a});
    txt('こう出たら、成り立たない',c[0]+200,293,19,INK,{w:700,a});
    txt('＝ 反証の条件',c[0]+200,328,17,DIM,{w:600,a});
  });
  [[230,'記録①'],[360,'記録②'],[490,'記録③']].forEach((e,i)=>{
    const a=seg(u,2+i*.4,2.6+i*.4);
    K.doc(640,e[0],{s:.8,lines:3,label:e[1],a});
    const b=seg(u,3.6+i*.9,4.4+i*.9);
    line(690,e[0],820,e[0]<300?290:(e[0]<400?330:370),RED,2,{dash:[6,6],a:b*.7});
    line(590,e[0],460,e[0]<300?290:(e[0]<400?330:370),BLUE,2,{dash:[6,6],a:b*.7});
  });
  K.cross(260,400,34,RED,seg(u,6.4,7));
  K.stamp('反証された',260,470,BLUE,seg(u,6.6,7.2),{size:26});
  check(1020,400,34,GREEN,seg(u,6.8,7.4));
  pill('残った候補',1020,470,RED,{size:22,a:seg(u,7.4,8.2)});
  pill('決めつけず、反証できるか確かめる',640,600,GOLD,{size:22,a:seg(u,9.6,10.4)});
  skNote('架空の 1 件の例');
},'tense');
cap(.5,6.4,'本物か、空振りか。原因の候補と、反証の条件を並べる。');
cap(6.8,13.4,'決めつけない。反証されなかった候補が、残る。');
ev(1,'tick');ev(2.2,'blip');ev(2.6,'blip');ev(3,'blip');ev(6.6,'big');ev(7.6,'ok');ev(9.8,'ding');

// 11. 封じ込め：止める前に、影響を見る ------------------------------------
scene(15,'封じ込め：止める前に',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.5});
  K.badge('4',66,48,skC,{r:22,fill:1});txt('封じ込め',102,46,28,INK,{al:'left',w:900});txt('サービスと車両の安全への影響を、承認してから',102,78,16,DIM,{al:'left',w:700});
  const allStop=seg(u,3,3.8)*(1-seg(u,6.2,7));
  const TG=[4,11,19];
  const tOn=seg(u,8,8.6);
  for(let r=0;r<3;r++)for(let c=0;c<8;c++){const i=r*8+c,isT=TG.includes(i);
    const on=1-Math.max(allStop,isT?tOn:0);
    K.tcu(90+c*80,200+r*95,{s:.55,on,col:isT&&tOn>0?RED:GREEN,a:seg(u,.4+c*.05,1+c*.05)});
    if(isT&&tOn>0)ring(90+c*80,200+r*95,34,RED,tOn);
  }
  pill('全車一斉停止の前に',370,520,RED,{size:22,a:seg(u,3.2,3.9)*(1-seg(u,6.2,6.8))});
  pill('緊急系への影響を評価する',370,570,GOLD,{size:20,a:seg(u,4.4,5.2)*(1-seg(u,6.2,6.8))});
  pill('対象だけを、限定して止める',370,520,GREEN,{size:22,a:seg(u,8.4,9)});
  txt('限定した封じ込め',990,150,22,INK,{w:800,a:seg(u,8.8,9.4)});
  pill('token の失効',990,215,GOLD,{size:21,a:seg(u,9.2,9.8)});
  pill('対象回線や経路の隔離',990,280,TEAL,{size:21,a:seg(u,9.8,10.4)});
  pill('影響を承認する',990,360,skC,{size:21,a:seg(u,10.6,11.2)});
  K.stamp('承認',990,445,GREEN,seg(u,11.4,12),{size:34});
  pill('失効だけで終えず、回線の状態と送信済みコマンドも確認',640,650,GOLD,{size:19,a:seg(u,12.6,13.4)});
  skNote('架空の例');
},'tense');
cap(.5,6.4,'止める前に、影響を見る。全車一斉停止の前に、評価する。');
cap(6.8,14.4,'限定した封じ込めを、承認してから。失効だけで終えない。');
ev(3.2,'no');ev(4.6,'alarm');ev(6.4,'whoosh');ev(8.4,'blip');ev(9.4,'tick');ev(10,'tick');ev(11.4,'big');ev(12.7,'ding');

// 12. つぎの担当へ渡す、復旧、改善 ---------------------------------------
scene(14,'つぎへ渡す',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.45});
  K.badge('5',66,48,skC,{r:22,fill:1});txt('渡す・復旧・改善',102,46,28,INK,{al:'left',w:900});txt('1 件の知らせの、あとさき',102,78,16,DIM,{al:'left',w:700});
  K.operator(200,220,{s:1.1,label:'SOC の担当',a:seg(u,.4,1)});
  K.node(1030,220,260,76,'つぎへ渡す',{icon:'laptop',col:GOLD,a:seg(u,.8,1.4),hit:seg(u,5.2,6)});
  K.link([[290,220],[890,220]],skC,{k:seg(u,1.4,2.6),arrow:1,a:seg(u,1.4,2)});
  const dp=ease(seg(u,2.8,5.2));
  if(u>2.6&&dp<1)K.doc(310+dp*540,195,{s:.6,lines:3,a:1});
  ['証拠','来歴','見きわめの結果'].forEach((s,i)=>pill(s,[470,620,820][i],300,[TEAL,GREEN,GOLD][i],{size:20,a:seg(u,5.4+i*.5,6+i*.5)}));
  const cur=3*seg(u,.8,4)+2*seg(u,8,12);
  K.steps(640,500,1160,[{label:'検知・受付',sub:'誤検知も残す'},{label:'調査',sub:'UTC と識別子'},{label:'封じ込め',sub:'影響を承認'},{label:['根絶・','復旧'],sub:'再認証・否定試験'},{label:'改善',sub:'手順と訓練'}],cur,{t});
  pill('原因を除き、信頼できる構成へ戻す',770,612,GREEN,{size:19,a:seg(u,8.6,9.4)*(1-seg(u,11.4,12))});
  pill('振り返って、手順と訓練を更新する',900,612,skC,{size:19,a:seg(u,12,12.8)});
  skNote('図は説明用のイメージ。渡す先は特定していない');
},'cool');
cap(.5,6.4,'見きわめたら、つぎへ渡す。証拠と来歴は、改変しない形で残す。');
cap(6.8,13.4,'原因を除いて復旧し、振り返って、手順と訓練を更新する。');
ev(2.6,'whoosh');ev(5.4,'ok');ev(8.6,'up');ev(12.2,'ding');

// 13. まとめ --------------------------------------------------------------
scene(9,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.recap(u,['基礎から、七つの段を順に学ぶ','資格は入口。足りない所を照合する','証拠で調べ、反証できるか確かめて見きわめる','影響を承認してから封じ込め、復旧と改善へ'],{col:skC});
},'bright');
cap(.5,8.5,'基礎を積み、証拠で見きわめ、承認して封じ込める。');

// 14. しめ ----------------------------------------------------------------
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'基礎から、監視の実務へ','資格学習と SOC'),'bright');
cap(.5,7.5,'学ぶ道と、監視の実務。どちらも、証拠から考える。');
cap(8,13.5,'まず、一段目から。');ev(.6,'ding');
