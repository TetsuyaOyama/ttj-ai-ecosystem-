// パケットから請求書まで — 使った量が、請求になるまで（路線6 データ通信とIP／通信の講義室 第49章）
// 筋：クルマ 1 台の、ある 1 か月。使った量が、記録になり、集められ、料金になり、請求書になる。
//     途中で数字がずれる所と、使う側（自動車メーカー）が請求書を見て確かめる所を、順に追う。
// 通信事業者の側のしくみ（charging-core / rating-billing / charging-policy）とは別の切り口：「請求書を受け取る側」。
const piC='#6FC8F0';
const TAG=['PACKET TO INVOICE',piC];

// ---- 台本内の小さな部品（pi_ 接頭辞）----
function pi_note(s,a=1){txt(s||'架空の例',1244,702,14,DIM,{al:'right',w:700,a})}
function pi_head(s,sub,a=1){txt(s,640,52,30,INK,{w:900,a});if(sub)txt(sub,640,88,18,DIM,{w:700,a})}
// 記録の小さな札（番号つき）
function pi_rec(px,py,w,h,col,a,label,o){o=o||{};rr(px-w/2,py-h/2,w,h,9,{fill:'rgba(8,16,30,.94)',stroke:col,lw:2.5,a,glow:col,blur:8});
  line(px-w/2+10,py+h/2-12,px+w/2-10,py+h/2-12,col,2,{a:a*.6});
  txt(label,px,py-5,o.size||20,INK,{w:800,a})}
// 点線の空の枠
function pi_slot(px,py,w,h,col,a){rr(px-w/2,py-h/2,w,h,9,{stroke:col,lw:2.5,a});}

// 1. 題 ----------------------------------------------------------------
scene(7,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const a=seg(u,.4,1.4);
  title('パケットから請求書まで','使った量が、請求になるまで',a,{y:230,size:68,k:'クルマ 1 台の、ある 1 か月',kc:piC});
  K.tcu(330,510,{s:1.3,a:seg(u,1,1.8),col:BLUE});
  K.invoice(950,510,{s:1.3,a:seg(u,1.6,2.4),col:GOLD});
  const P=[[410,510],[860,510]];
  K.link(P,piC,{k:seg(u,2,3.4),arrow:1,a:seg(u,2,2.5)});
  K.flowDots(P,t,GOLD2,{n:6,a:seg(u,3.4,4)});
},'cool');
cap(.5,6.5,'クルマが使った通信の量は、どうやって請求書になるのだろう。');ev(.6,'ding');ev(3.4,'whoosh');

// 2. つかみ ------------------------------------------------------------
scene(11,'アプリの数字と、請求書の数字',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.qa(u,['アプリに出た数字と、請求書の数字。','同じとは、かぎらない。'],{col:piC,sub:'表示される・止まる・金額が決まる。それぞれ別の処理'});
},'warm');
cap(.5,5.6,'アプリに出た数字と、請求書の数字。同じとは、かぎらない。');
cap(6,10.5,'表示も、上限の制御も、金額の確定も、別の処理だからだ。');ev(.8,'blip');ev(2.6,'tick');ev(5.5,'ding');

// 3. 月の流れ ----------------------------------------------------------
scene(13,'1 台の 1 か月は、4 つの段を通る',TAG,(u,d,t)=>{
  K.bg('paper',t);
  pi_head('使った量は、4 つの段を通って請求書になる','');
  const cur=seg(u,1.5,9.5)*4;
  K.steps(640,230,1180,[{label:['使った量を','計る'],sub:'計測'},{label:['記録を','集める'],sub:'集約'},{label:['金額に','変える'],sub:'rating'},{label:['請求書に','する'],sub:'請求'}],cur,{t});
  // 1 か月の道（クルマが進む）
  const p=seg(u,1.5,9.5);
  line(120,440,1160,440,DIM,3,{a:seg(u,.8,1.4)});
  txt('月の初め',120,480,18,DIM,{al:'left',w:700,a:seg(u,.8,1.4)});
  txt('月の終わり',1160,480,18,DIM,{al:'right',w:700,a:seg(u,.8,1.4)});
  line(120,440,120+900*p,440,piC,4,{a:seg(u,1.5,2),glow:piC});
  K.tcu(120+900*p,380,{s:.6,a:seg(u,1.2,1.8),col:BLUE});
  K.invoice(1120,400,{s:.7,a:seg(u,9.6,10.4),col:GOLD});
  // 別の流れ
  pill('これとは別に、必要に応じて、使い続けてよいかを決める制御（online）もある',640,580,GOLD,{size:19,a:seg(u,10.2,11)});
  pi_note('図は説明用のイメージ');
},'cool');
cap(.5,6.2,'1 台のクルマの、ある 1 か月。使った量は、4 つの段を通る。');
cap(6.6,12.6,'計って、集めて、金額にして、請求書にする。制御は別だ。');
ev(1.6,'tick');ev(3.8,'tick');ev(6,'tick');ev(8.4,'ok');ev(10.3,'ding');

// 4. 計測 ---------------------------------------------------------------
scene(14,'計測：何を、どこまで数えるか',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.3});
  pi_head('① 計測：網の機能が、使った量を記録にする','');
  K.tcu(150,240,{s:1.1,label:'クルマ',a:seg(u,.4,1)});
  K.node(500,240,250,80,'網の機能',{icon:'cell',col:TEAL,sub:'利用を数える',a:seg(u,.6,1.2),hit:seg(u,3.2,4)});
  const P1=[[220,240],[375,240]];
  K.link(P1,BLUE,{k:seg(u,1.2,2.2),arrow:1,a:seg(u,1.2,1.6)});
  K.flowDots(P1,t,BLUE,{n:3,a:seg(u,2.2,2.8)});
  K.doc(840,230,{s:1.05,lines:4,label:'利用の記録',a:seg(u,3.4,4)});
  K.link([[625,240],[775,240]],GOLD,{k:seg(u,3.2,4),arrow:1,a:seg(u,3.2,3.6)});
  ['セッション','通信量','時間','SMS'].forEach((s,i)=>pill(s,1120,170+i*50,GOLD,{size:19,a:seg(u,4.4+i*.4,5+i*.4)}));
  // 数える範囲
  txt('アプリが数えた量のほかに、何が数えられる？',640,380,22,INK,{w:800,a:seg(u,6,6.8)});
  const segs=[['アプリの量',340,BLUE],['再送',130,GOLD],['制御',130,GOLD],['OTA',130,GOLD],['VPN',170,GOLD]];
  let bx=150;
  segs.forEach((s,i)=>{const a=seg(u,6.8+i*.7,7.4+i*.7);rr(bx,430,s[1]-6,70,12,{fill:'rgba(8,16,30,.92)',stroke:s[2],lw:3,a,glow:s[2],blur:10});txt(s[0],bx+(s[1]-6)/2,466,20,INK,{w:800,a});bx+=s[1]});
  const a5=seg(u,10.4,11.2);
  line(150+340,530,150+340+560,530,GOLD,3,{a:a5});
  pill('どこまでを数えるかは、契約で確かめる',770,572,GOLD,{size:20,a:a5});
  pi_note('図は説明用のイメージ');
},'cool');
cap(.5,6.5,'まず、網の機能が、使った量を記録にする。セッション、量、時間、SMS。');
cap(7,13.3,'アプリが数えた量だけでは、見積もれない。何を数えるかは契約だ。');
ev(1.4,'blip');ev(3.4,'ok');for(let i=0;i<4;i++)ev(4.6+i*.4,'tick');for(let i=0;i<5;i++)ev(7+i*.7,'blip');

// 5. 記録・集約 --------------------------------------------------------
const piSX=i=>110+i*118;
scene(14,'集約：重複、欠落、遅延、途中',TAG,(u,d,t)=>{
  K.bg('factory',t,{dim:.3});
  pi_head('② 記録を集めて、整える','');
  const Y=330;
  txt('網が出した記録',360,235,22,INK,{w:800,a:seg(u,.6,1.2)});
  // 0,1 ふつうの記録
  const arr=(t0,i)=>{const e=ease(seg(u,t0,t0+.8));return [piSX(i),seg(u,t0,t0+.4),-90*(1-e)]};
  [[1.2,0],[1.9,1]].forEach(([t0,i])=>{const [px,a,dy]=arr(t0,i);pi_rec(px,Y+dy,106,76,TEAL,a,String(i+1))});
  // 欠落
  pi_slot(piSX(2),Y,106,76,RED,seg(u,3.2,3.8));
  txt('?',piSX(2),Y-2,30,RED,{w:900,a:seg(u,3.4,4)});
  // 3：重複
  {const [px,a,dy]=arr(2.6,3);pi_rec(px,Y+dy,106,76,TEAL,a,'4');
   const m=1-ease(seg(u,6,7)),a2=seg(u,3.6,4.2)*(1-seg(u,6.6,7));pi_rec(piSX(3)+14*m+8,Y-14*m-8,106,76,GOLD,a2,'4');}
  // 4：途中の記録
  {const [px,a,dy]=arr(4.4,4);pi_rec(px,Y+dy,106,76,TEAL,a,'5');pill('終了前',px,Y-62,GOLD,{size:17,a:seg(u,5.4,6)})}
  // 5：遅れて届く
  {const e=ease(seg(u,8.2,9.2)),px=piSX(5);pi_rec(px,Y-90*(1-e),106,76,TEAL,seg(u,8.2,8.6),'6');K.clock(piSX(5)+60,Y-62,{s:.5,a:seg(u,8.2,8.8),h:10.5})}
  // 札
  pill('欠落',piSX(2),Y+68,RED,{size:20,a:seg(u,4,4.6)});
  pill('重複',piSX(3),Y+68,GOLD,{size:20,a:seg(u,6.4,7)});
  pill('中間',piSX(4),Y+68,GOLD,{size:20,a:seg(u,5.6,6.2)});
  pill('遅延',piSX(5),Y+68,BLUE,{size:20,a:seg(u,8.8,9.4)});
  // 集約
  const a9=seg(u,9.4,10.2);
  K.node(1040,Y,250,90,'集約',{icon:'db',col:piC,sub:'CDR など',a:seg(u,.6,1.2),hit:seg(u,10.4,11.2)});
  const P=[[piSX(5)+66,Y],[910,Y]];
  K.link(P,piC,{k:a9,arrow:1,a:a9});K.flowDots(P,t,GOLD2,{n:3,a:seg(u,10,10.6)});
  const ad=seg(u,10.8,11.6);
  K.link([[1040,Y+46],[1040,455]],piC,{k:ad,arrow:1,a:ad});
  K.db(1040,510,{s:.8,label:'整えた記録',a:ad});
  pill('ローミングは、精算の経路もからむ',420,520,GOLD,{size:20,a:seg(u,11.6,12.4)});
  pi_note('図は説明用のイメージ');
},'cool');
cap(.5,6.5,'網が出した記録を集めて、整える。欠けた記録や、二重の記録もある。');
cap(7,13.3,'途中の記録も、遅れて届く記録もある。それも処理する。');
for(let i=0;i<6;i++)ev(1.3+i*.7,'tick');ev(4,'no');ev(6.8,'blip');ev(10.6,'ok');

// 6. rating ------------------------------------------------------------
scene(13,'rating：量が、金額に変わる',TAG,(u,d,t)=>{
  K.bg('paper',t);
  pi_head('③ 料金の計算（rating）','いくつもの条件を、量に当てはめる');
  K.node(640,270,270,90,'料金の計算',{icon:'gear',col:piC,sub:'rating',a:seg(u,.5,1.1),hit:seg(u,7.4,8.2)});
  const L=['商品','国・zone','適用日時','単位'],R=['丸め','無料枠','共有 pool','超過単価'];
  L.forEach((s,i)=>{const y=170+i*78,a=seg(u,1.2+i*.5,1.8+i*.5);line(275,y,505,270,piC,2.2,{a:a*.7,dash:[7,6]});pill(s,200,y,[GOLD,BLUE,GREEN,TEAL][i],{size:20,a})});
  R.forEach((s,i)=>{const y=170+i*78,a=seg(u,3.2+i*.5,3.8+i*.5);line(1005,y,775,270,piC,2.2,{a:a*.7,dash:[7,6]});pill(s,1080,y,[GREEN,GOLD,BLUE,TEAL][i],{size:20,a})});
  const aq=seg(u,5.6,6.4);
  arrow(640,430,640,330,GOLD,{lw:3,h:12,a:aq*0+seg(u,6,6.8)});
  pill('使った量',640,455,GOLD,{size:20,a:aq});
  const ao=seg(u,7.6,8.6);
  card(250,510,780,130,piC,ao);
  txt('基本料 ¥200 ＋ 超過 300 MB × ¥2 ＝ ¥800',640,552,26,INK,{w:800,a:ao});
  txt('400 MB 使い、無料枠 100 MB の場合',640,598,18,DIM,{w:700,a:seg(u,8.4,9.2)});
  K.burst(640,270,seg(u,7.4,8.2),GOLD);
  pi_note('架空の単価と量');
},'cool');
cap(.5,6,'次は、料金の計算。商品、国、日時、単位。丸めや無料枠もある。');
cap(6.4,12.4,'これらを使った量に当てはめると、金額が出る。');
for(let i=0;i<8;i++)ev(1.4+i*.5+(i>3?.0:0),'tick');ev(7.8,'big');

// 7. 数え方の落とし穴：丸め・SMS ---------------------------------------
scene(13,'落とし穴：一つのものが、何個にも数えられる',TAG,(u,d,t)=>{
  K.bg('grid',t);
  pi_head('落とし穴：数え方で、数字がふくらむ','');
  line(640,130,640,640,DIM,2,{dash:[6,8],a:seg(u,.2,.8)*.6});
  // 左：短い接続を丸める
  txt('短い接続が、大量に',330,150,24,GOLD,{w:800,a:seg(u,.4,1)});
  const hs=[16,28,12,22,18,26],bxw=62;
  hs.forEach((h,i)=>{const x0=95+i*80,a=seg(u,1+i*.35,1.6+i*.35),r=ease(seg(u,4.2+i*.3,4.8+i*.3));
    rr(x0,470-84,bxw,84,8,{stroke:RED,lw:2,a:a*r,dash:[5,4]});
    rr(x0,470-h-(84-h)*r,bxw,h+(84-h)*r,8,{fill:r>.5?'rgba(240,117,106,.35)':'rgba(111,200,240,.5)',stroke:r>.5?RED:piC,lw:2,a});
  });
  line(80,472,590,472,DIM,2,{a:seg(u,.8,1.4)});
  rr(110,497,16,16,3,{fill:'rgba(111,200,240,.5)',stroke:piC,lw:2,a:seg(u,4.2,4.8)});txt('実際の量',134,505,16,INK,{al:'left',w:700,a:seg(u,4.2,4.8)});
  rr(260,497,16,16,3,{fill:'rgba(240,117,106,.35)',stroke:RED,lw:2,a:seg(u,5,5.6)});txt('丸めたあと',284,505,16,INK,{al:'left',w:700,a:seg(u,5,5.6)});
  pill('短いほど、丸めの影響が大きい',330,525,RED,{size:19,a:seg(u,7,7.8)});
  txt('丸めの単位・最小課金は、契約で決まる',330,578,18,INK,{w:700,a:seg(u,7.8,8.6)});
  // 右：長い SMS が複数通
  txt('長い SMS が、1 つ',950,150,24,GOLD,{w:800,a:seg(u,.4,1)});
  const a0=seg(u,1,1.8)*(1-seg(u,6,6.6)*0);
  const sp=ease(seg(u,6,8));
  [0,1,2].forEach(i=>{const cx=950,cy=330+(i-1)*(70+sp*30);
    rr(cx-170,cy-34,340,68,10,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:2.5,a:a0,glow:GOLD,blur:8});
    [-14,0,14].forEach(dy=>line(cx-150,cy+dy,cx+(i===2?60:150),cy+dy,DIM,3,{a:a0*.8}));
    if(sp>.1)K.badge(String(i+1),cx+196,cy,GOLD,{r:18,fill:1,a:sp})});
  pill('数えると、3 通分（例）',950,525,RED,{size:19,a:seg(u,8.6,9.4)});
  txt('文字の数と、segment の数は、別',950,578,18,INK,{w:700,a:seg(u,9.4,10.2)});
  pi_note('図は説明用のイメージ');
},'tense');
cap(.5,6.5,'短い接続が大量に出ると、丸めで、思ったより高くなることがある。');
cap(7,12.6,'長い SMS は、segment に分かれて、複数通として数えられる。');
ev(1.2,'tick');for(let i=0;i<6;i++)ev(4.3+i*.3,'tick');ev(7.2,'no');ev(6.2,'whoosh');ev(8.8,'no');

// 8. pool ---------------------------------------------------------------
scene(14,'個別の枠と、共有の枠',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.4});
  pi_head('同じ使い方でも、枠の持ち方で金額が変わる','低利用 800 台・高利用 200 台の、架空の例');
  const [Lr,Rr]=K.split(seg(u,.3,1),{lt:'個別の枠',rt:'共有の枠',lc:BLUE,rc:GREEN,y0:120,y1:560});
  const k=seg(u,1.5,6);
  K.bars(Lr[0]+40,Lr[1]+60,Lr[2]-80,Lr[3]-120,[{label:'基本料',v:.60,col:BLUE,val:'20万'},{label:'SMS',v:.045,col:BLUE,val:'1.5万'},{label:'超過',v:.358,col:RED,val:'12万'},{label:'合計',v:1,col:GOLD,val:'33.5万'}],k,{});
  K.bars(Rr[0]+40,Rr[1]+60,Rr[2]-80,Rr[3]-120,[{label:'基本料',v:.60,col:BLUE,val:'20万'},{label:'SMS',v:.045,col:BLUE,val:'1.5万'},{label:'超過',v:.119,col:RED,val:'4万'},{label:'合計',v:.76,col:GOLD,val:'25.5万'}],k,{});
  pill('この例で超過が出るのは、高利用の車だけ',Lr[0]+Lr[2]/2,590,RED,{size:18,a:seg(u,6.6,7.4)});
  pill('全体で枠を分け合う',Rr[0]+Rr[2]/2,590,GREEN,{size:18,a:seg(u,7.4,8.2)});
  txt('どの SIM で枠を分け合えるかは、契約で確かめる',640,655,20,GOLD,{w:800,a:seg(u,9.5,10.3)});
  pi_note('架空の単価（基本料 ¥200・無料枠 100 MB・超過 ¥2/MB・SMS ¥5）');
},'cool');
cap(.5,6.5,'同じ使い方でも、枠が個別か共有かで、請求の金額は変わる。');
cap(7,13.3,'ただし、未使用の枠を、よその回線に移せるとはかぎらない。');
ev(1.6,'tick');ev(3,'tick');ev(4.4,'tick');ev(5.8,'ok');ev(8,'blip');

// 9. online 制御と表示 --------------------------------------------------
const piAct=x=>560-360*Math.pow(Math.max(0,x-110)/720,1.15);
const piDsp=x=>x<190?560:piAct(x-80);
scene(14,'表示・制御・金額は、別の処理',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.35});
  pi_head('画面の数字は、実際の使用より遅れることがある','');
  axes(110,560,720,380,'時間（月末へ）','量',seg(u,.3,1));
  const xc=110+720*seg(u,1.5,9);
  line(110,300,830,300,RED,2,{dash:[8,6],a:seg(u,1,1.6)});
  txt('通知の基準',125,278,16,RED,{al:'left',w:700,a:seg(u,1.2,1.8)});
  if(xc>110){curve(piAct,110,xc,GOLD,1,4);curve(piDsp,110,xc,BLUE,1,4)}
  circ(xc,piAct(xc),8,GOLD,{glow:GOLD});circ(xc,piDsp(xc),8,BLUE,{glow:BLUE});
  pill('実際の使用',300,150,GOLD,{size:18,a:seg(u,.8,1.4)});
  pill('画面の数字',500,150,BLUE,{size:18,a:seg(u,.8,1.4)});
  const ab=seg(u,9.2,10);
  if(ab>0){arrow(653,300,733,300,GOLD,{lw:3,h:10,a:ab});pill('この間も使われる',540,255,GOLD,{size:17,a:ab})}
  const rg=seg(u,7.2,7.8);
  K.bell(733,362,{s:.6,ring:rg>0&&seg(u,9,12)<1?1:0,t,a:seg(u,7.2,7.8)});
  // 右の 3 つ
  const R=[['表示の更新','記録の遅れを含む',BLUE],['上限の制御','枠を与えて、続けるか決める',GOLD],['金額の確定','請求で決まる',GREEN]];
  R.forEach((r,i)=>{const a=seg(u,2.5+i*1.2,3.2+i*1.2),y=205+i*125;rr(900,y-48,330,100,14,{fill:'rgba(8,16,30,.92)',stroke:r[2],lw:2.5,a,glow:r[2],blur:8});txt(r[0],1065,y-14,24,r[2],{w:800,a});txt(r[1],1065,y+22,16,INK,{w:700,a})});
  pill('アラームと同時に、止まるとはかぎらない',640,640,RED,{size:20,a:seg(u,10.6,11.4)});
  pi_note('図は説明用のイメージ');
},'tense');
cap(.5,6.5,'画面に出る数字は、記録が届いてから変わる。実際より、遅れることがある。');
cap(7,13.3,'通知が鳴っても、そのとき止まるとはかぎらない。余裕を見る。');
ev(1.6,'tick');ev(3,'tick');ev(4.2,'tick');ev(5.4,'tick');ev(7.5,'alarm');ev(9.4,'blip');

// 10. 請求と後着 ---------------------------------------------------------
scene(13,'請求：締めのあとに届く記録',TAG,(u,d,t)=>{
  K.bg('paper',t);
  pi_head('④ 請求：締めて、調整して、確定する','');
  K.steps(640,190,1100,['締め','調整',['税・','通貨'],'請求先','確定'].map(s=>({label:s})),seg(u,.8,4.5)*5,{t});
  const Y=380;
  line(100,Y,700,Y,piC,4,{a:seg(u,1,1.6)});line(700,Y,1180,Y,DIM,4,{a:seg(u,1,1.6)});
  txt('この月',110,Y-30,20,piC,{al:'left',w:800,a:seg(u,1,1.6)});
  txt('次の月',1170,Y-30,20,DIM,{al:'right',w:800,a:seg(u,1,1.6)});
  line(700,Y-45,700,Y+45,RED,3,{dash:[7,6],a:seg(u,1.6,2.2)});
  pill('締め',700,Y-64,RED,{size:17,a:seg(u,1.6,2.2)});
  K.invoice(400,560,{s:.95,label:'この月の請求書',a:seg(u,2.6,3.2),col:GOLD});
  K.invoice(960,560,{s:.95,label:'次の月の請求書',a:seg(u,2.6,3.2),col:GOLD,on:.6});
  [200,320,440,560].forEach((x,i)=>{const t0=3.4+i*.7,e=ease(seg(u,t0,t0+1));
    const px=x+(400-x)*e,py=Y+(520-Y)*e;circ(px,py,9,GOLD,{glow:GOLD,a:seg(u,t0,t0+.3)*(1-seg(u,t0+.9,t0+1.1))})});
  // 後着
  const t1=7.6,e1=ease(seg(u,t1,t1+1.4));
  circ(780+(960-780)*e1,Y+(520-Y)*e1,10,RED,{glow:RED,a:seg(u,t1,t1+.3)*(1-seg(u,t1+1.3,t1+1.5))});
  K.burst(960,560,seg(u,9,9.8),RED);
  pill('後着',780,Y+44,RED,{size:17,a:seg(u,7.2,7.8)});
  pill('後着の利用は、翌月へ調整されることがある',640,665,GOLD,{size:19,a:seg(u,9.6,10.4)});
  pi_note('図は説明用のイメージ');
},'cool');
cap(.5,6.3,'最後は請求。締めて、調整して、税や通貨を決め、確定する。');
cap(6.8,12.4,'締めのあとに届いた記録は、翌月に回されることがある。');
ev(1.8,'tick');for(let i=0;i<4;i++)ev(3.8+i*.7,'tick');ev(8.8,'blip');ev(9.4,'ding');

// 11. 突き合わせ：台帳 ---------------------------------------------------
scene(14,'突き合わせ：まず、対象の SIM を合わせる',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.3});
  pi_head('請求書を受け取ったら：4 つの台帳を、同じ期間で見る','');
  const Y0=120;
  const OK={s:'あり',col:GREEN};
  const T=K.table(70,Y0,{cols:[{label:'SIM（架空）',w:200,mono:true},{label:['車両台帳','OEM'],w:190,al:'c'},{label:['有効 SIM','CMP'],w:190,al:'c'},{label:['契約','BSS'],w:190,al:'c'},{label:['請求明細',''],w:190,al:'c'}],
    rows:[['…0001',OK,OK,OK,OK],['…0002',OK,OK,OK,OK],['…0003',OK,{s:'解約',col:GOLD},{s:'解約月',col:GOLD},OK],['…0004',OK,OK,OK,{s:'なし',col:RED}]],
    k:seg(u,1,6)*4,rowH:58,size:19,col:piC,hl:u>7?[[2,-1,GOLD],[3,-1,RED]]:[]});
  K.zone(50,Y0-8,1000,T.h+24,'同じ期間で突き合わせる',piC,{a:seg(u,.4,1)});
  pill('解約月は、例外として処理',1130,Y0+170,GOLD,{size:17,a:seg(u,7.6,8.4)});
  pill('まず、ここを一致させる',1130,Y0+230,RED,{size:17,a:seg(u,8.4,9.2)});
  pill('回線の終了と、契約の終了の日は、一致しないことがある',640,560,GOLD,{size:19,a:seg(u,10,10.8)});
  pill('停止の操作をしても、基本料が残ることがある',640,615,GOLD,{size:19,a:seg(u,11,11.8)});
  pi_note('架空の例');
},'cool');
cap(.5,6.5,'請求書が届いたら、車両台帳、有効な SIM、契約、請求明細を並べる。');
cap(7,13.3,'まず、対象の SIM を一致させる。解約月は、例外として扱う。');
for(let i=0;i<4;i++)ev(1.4+i*1.2,'tick');ev(8,'blip');ev(8.8,'no');

// 12. 突き合わせ：1 行の見方 ---------------------------------------------
scene(14,'突き合わせ：1 行を、5 つの目で見る',TAG,(u,d,t)=>{
  K.bg('grid',t);
  pi_head('SIM が合ったら、利用の記録を 1 行ずつ見る','');
  const W=[200,180,220,220,200],X0=130;
  const cur=Math.min(4,Math.floor(seg(u,1.5,8)*5));
  const hl=u>1.4?[[0,cur,GOLD]]:[];
  K.table(X0,150,{cols:[{label:'日時',w:W[0],al:'c'},{label:'zone',w:W[1],al:'c'},{label:'単位',w:W[2],al:'c'},{label:'rate plan',w:W[3],al:'c'},{label:'丸め',w:W[4],al:'c'}],
    rows:[['利用記録の日時','国・zone','MB か MiB','料金の区分','丸めの単位']],k:seg(u,.4,1.2),hl,rowH:64,size:20,col:piC,hsize:19});
  const cx=i=>X0+W.slice(0,i).reduce((p,q)=>p+q,0)+W[i]/2;
  const lx=cx(cur);
  if(u>1.4&&u<8.4)K.loupe(lx,292,{s:.8,a:seg(u,1.2,1.8)*(1-seg(u,8,8.6))});
  // MB と MiB
  const am=seg(u,4.2,5);
  txt('1 MB ＝ 10^6 bytes',380,420,22,BLUE,{w:800,a:am});
  rr(180,445,400,34,8,{fill:'rgba(111,200,240,.45)',stroke:BLUE,lw:2,a:am});
  const bl=ease(seg(u,5,6));
  txt('1 MiB ＝ 2^20 bytes',900,420,22,GOLD,{w:800,a:am});
  rr(700,445,400*(.9+.1*bl),34,8,{fill:'rgba(242,166,90,.4)',stroke:GOLD,lw:2,a:am});
  pill('同じ数値でも、原価がずれる',640,530,RED,{size:20,a:seg(u,6,6.8)});
  pill('アプリの byte 数と、請求が合わないだけでは、誤りとは言えない',640,590,GOLD,{size:20,a:seg(u,9.2,10)});
  pill('上の 5 つを照らして、確かめる',640,645,GREEN,{size:19,a:seg(u,10.6,11.4)});
  pi_note('図は説明用のイメージ');
},'cool');
cap(.5,6.5,'利用の記録は、日時、zone、単位、料金の区分、丸めを照合する。');
cap(7,13.3,'単位がちがうと、同じ数値でも原価がずれる。決めつけずに、確かめる。');
ev(1.6,'tick');ev(3.2,'tick');ev(4.8,'tick');ev(6.4,'tick');ev(8,'tick');ev(6.2,'no');ev(10.8,'ok');

// 13. まとめ ------------------------------------------------------------
scene(9,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.recap(u,['計る、集める、金額にする、請求書にする','表示・制御・金額は、別の処理','数え方と枠、遅れで、数字はずれる','台帳を合わせ、1 行ずつ照合する'],{col:piC});
},'bright');
cap(.5,8.5,'数字は段ごとにずれる。台帳を合わせて、1 行ずつ確かめる。');

// 14. しめ --------------------------------------------------------------
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'請求書は、確かめてから、受け取る','パケットから請求書まで'),'bright');
cap(.5,7.5,'使った量が金額になるまでには、いくつもの段がある。');
cap(8,13.5,'請求書は、受け取って終わりではない。');ev(.6,'ding');
