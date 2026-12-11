// eCallというサービス — 緊急通報を、独立して成り立たせる（通信の講義室 第38章）
// 筋：事故の記号から、車両 → 網（MNO・IMS）→ PSAP → 折り返し までを 1 本の系として追い、各段で「確かめること」と「欠けると成り立たない所」を見せる。
const ES='#F0756A';
const TAG=['ECALL SERVICE',ES];

// ---- 台本内の部品（es 接頭辞）----
// 上の地図：系の 4 段。idx＝いまの段。br＝欠けた絵（0→1）
function es_map(u,idx,br,a){a=a??1;const L=['車両','網','PSAP','折り返し'],X=[430,570,710,880];
  L.forEach((s,i)=>{const on=i===idx,bad=on&&br>0;const c=bad?RED:(on?ES:DIM);
    pill(s,X[i],34,c,{size:16,a:a*(i<=idx?1:.45),fill:on?(bad?'rgba(240,80,80,.28)':'rgba(240,117,106,.28)'):null});
    if(i<3)arrow(X[i]+tw(s,16,700)/2+18,34,X[i+1]-tw(L[i+1],16,700)/2-18,34,DIM,{lw:2,h:7,a:a*.7})});
  if(br>0){K.cross(X[idx],34,16,RED,br*a);txt('ここが欠けると、一つの系は成り立たない',640,76,17,RED,{w:900,a:br*a})}}
function es_note(s,a){txt(s,1244,702,14,DIM,{al:'right',w:700,a:a??1})}
// 事故の記号（クルマの通信機＋警告＋火花）。人は描かない
function es_crash(px,py,u,t0,s){s=s||1;K.tcu(px,py,{s:1.2*s,label:'車両',sub:'事故の記号で表す'});const k=seg(u,t0,t0+.8);if(k>0){K.warn(px+90*s,py-60*s,{s:.9*s,a:k});K.burst(px,py-10,k,RED,{r:62,n:14})}}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('night',t);
  K.tcu(250,480,{s:1.3,a:seg(u,.2,.8)});K.cloud(640,480,{s:1.3,a:seg(u,.4,1)});K.operator(1030,480,{s:1.3,a:seg(u,.6,1.2)});
  K.link([[330,480],[550,480]],ES,{k:seg(u,1.6,3),arrow:1});K.link([[730,480],[940,480]],ES,{k:seg(u,2.4,3.8),arrow:1});
  K.flowDots([[330,480],[550,480],[730,480],[940,480]],t,GOLD2,{n:7,a:seg(u,3.8,4.4)});
  title('eCallというサービス','緊急通報を、独立して成り立たせる',seg(u,.4,1.4),{y:210,size:72,k:'通信の講義室 第38章',kc:ES})},'tense');
cap(.6,5.8,'クルマの緊急通報は、それだけで一つのサービスだ。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ：データも電話も、eCall ではない
scene(15,'つながる、のとは別もの',TAG,(u,d,t)=>{K.bg('grid',t);
  const a1=seg(u,.2,.8);
  K.tcu(160,360,{s:1.2,label:'車両',a:a1});
  K.cloud(900,170,{s:1,label:'サーバー',a:a1});K.phone(900,370,{s:.9,label:'電話の相手',a:a1});K.operator(900,570,{s:1,label:'PSAP',sub:'緊急通報の受け手',a:a1});
  const R1=[[240,330],[470,330],[470,170],[820,170]],R2=[[240,360],[820,370]],R3=[[240,395],[400,395],[400,570],[810,570]];
  K.link(R1,GREEN,{k:seg(u,1,2.4),a:a1});K.link(R2,GREEN,{k:seg(u,2.8,4),a:a1});
  K.flowDots(R1,t,GREEN,{n:5,a:seg(u,2.4,3)});K.flowDots(R2,t,GREEN,{n:4,a:seg(u,4,4.6)});
  check(1050,170,34,GREEN,seg(u,2.6,3.2));pill('携帯データが、つながる',640,120,GREEN,{size:19,a:seg(u,2.6,3.2)});
  check(1050,370,34,GREEN,seg(u,4.2,4.8));pill('通常の電話が、できる',640,318,GREEN,{size:19,a:seg(u,4.2,4.8)});
  K.link(R3,DIM,{dim:1,a:seg(u,6,6.8)});K.badge('?',620,570,RED,{r:22,fill:1,a:seg(u,6.4,7)});
  pill('それとは、異なる',640,520,GOLD,{size:19,a:seg(u,7,7.6)});
  if(u>9.2){K.link(R3,ES,{k:seg(u,9.2,10.6),arrow:1,a:seg(u,9.2,9.6)});K.flowDots(R3,t,GOLD2,{n:5,a:seg(u,10.6,11.2)});
    rr(120,455,1010,230,18,{stroke:ES,lw:3,dash:[10,7],glow:ES,a:seg(u,10.6,11.4)});pill('車両から PSAP まで、一つの系',640,640,ES,{size:20,a:seg(u,11,11.8)})}
},'tense');
cap(.5,6.4,'携帯データがつながる。通常の電話もできる。');
cap(6.6,10.6,'でも eCall は、そのどちらとも異なる。');
cap(10.8,14.8,'車両から PSAP までの、一つの系を確かめる。');ev(2.6,'ok');ev(4.2,'ok');ev(6.4,'no');ev(10.8,'ding');

// ============================================================ 3. 系の登場人物と、それぞれの役割
scene(16,'一つの系の登場人物',TAG,(u,d,t)=>{K.bg('room',t,{dim:.15});
  const X=[210,640,1070],Y=220;
  K.tcu(X[0],Y,{s:1.2,label:'車両ECU・TCU',a:seg(u,.3,.9),hit:0});K.cloud(X[1],Y,{s:1.2,label:'MNO・IMS',sub:'通信事業者の網',a:seg(u,.3,.9)});K.operator(X[2],Y,{s:1.2,label:'PSAP',sub:'緊急通報の受け手',a:seg(u,.3,.9)});
  const L1=[[X[0]+80,Y],[X[1]-90,Y]],L2=[[X[1]+90,Y],[X[2]-80,Y]];
  K.link(L1,ES,{k:seg(u,1,2),arrow:1});K.link(L2,ES,{k:seg(u,1.6,2.6),arrow:1});
  K.flowDots(L1.concat([L2[1]]),t,GOLD2,{n:6,a:seg(u,2.8,3.4)});
  const R=[['車両が受け持つ',['事故／手動のトリガ','位置、MSD生成','音声、電源保持'],4],['網が受け持つ',['緊急登録／呼制御','位置関連','適切な緊急接続先へのルート'],8],['PSAPが受け持つ',['緊急通報の受理','MSDの利用、音声応答','再呼出し'],12]];
  R.forEach((r,i)=>{const a=seg(u,r[2],r[2]+.7);rr(X[i]-175,360,350,200,14,{fill:'rgba(8,16,30,.94)',stroke:ES,lw:2.5,a});txt(r[0],X[i],392,20,ES,{w:900,a});
    r[1].forEach((s,j)=>txt(s,X[i],446+j*46,18,INK,{w:700,a:seg(u,r[2]+.5+j*.35,r[2]+1+j*.35)}))});
  pill('MSD ＝ 車両が作る、事故情報の最小データセット',640,640,GOLD,{size:18,a:seg(u,13,13.8)});
},'cool');
cap(.5,7.8,'登場するのは、車両の通信機、通信事業者の網、そして PSAP。それぞれに受け持ちがある。');
cap(8,15.4,'どこかが欠けると、通報は届かない。全部がそろって、はじめて一つのサービスになる。');ev(1.2,'whoosh');ev(4,'tick');ev(8,'tick');ev(12,'tick');

// ============================================================ 4. 車両側：トリガから電源保持まで、と確認
scene(16,'車両：きっかけから、MSDと音声まで',TAG,(u,d,t)=>{K.bg('night',t,{dim:.1});
  es_map(u,0,seg(u,12.4,13.2),seg(u,.2,.8));
  es_crash(240,470,u,1.2,1);
  const items=[{label:['事故／手動','トリガ']},{label:'位置'},{label:'MSD生成'},{label:'音声'},{label:'電源保持'}];
  K.steps(640,150,1120,items,seg(u,2,8)*5,{t});
  txt('車両側で確かめること',860,282,20,ES,{w:900,a:seg(u,6,6.6)});
  K.checklist(560,310,600,['信号の妥当性','GNSS','マイク／スピーカー','車両故障時の動作'],seg(u,6.6,11)*4,{rowH:56,col:ES});
  if(u>12.4){const k=seg(u,12.4,13.2);rr(552,302,616,240,14,{stroke:RED,lw:3,glow:RED,dash:[9,6],a:k*(1-seg(u,15,15.6))})}
},'tense');
cap(.5,6.6,'事故か手動のきっかけで、位置をつかみ、MSDを作り、音声を用意する。');
cap(6.8,12.2,'信号の妥当性、GNSS、マイクとスピーカー、故障時の動作を確かめる。');
cap(12.4,15.8,'どれかが抜けたまま、次の段へは進めない。');ev(1.2,'alarm');ev(2.6,'tick');ev(4,'tick');ev(5.4,'tick');ev(7,'tick');ev(12.6,'no');

// ============================================================ 5. 二つの道：従来 CS と NG
scene(16,'送り方は二つ',TAG,(u,d,t)=>{K.bg('paper',t);es_map(u,1,0,seg(u,.2,.8));
  const [L,R]=K.split(seg(u,.4,1),{lt:'従来CS eCall',rt:'NG eCall',lc:BLUE,rc:GREEN,y0:84});
  const side=(B,col,title,ln,items,t0)=>{const x0=B[0],w=B[2],y=B[1]+90;
    K.tcu(x0+80,y+30,{s:.8,a:seg(u,t0,t0+.6)});K.operator(x0+w-80,y+30,{s:.8,a:seg(u,t0,t0+.6)});
    const P=[[x0+135,y+30],[x0+w-135,y+30]];K.link(P,col,{k:seg(u,t0+.4,t0+1.6),arrow:1});K.flowDots(P,t,GOLD2,{n:5,a:seg(u,t0+1.6,t0+2.2)});
    pill(ln,x0+w/2,y-14,col,{size:17,a:seg(u,t0+1,t0+1.6)});
    txt(title,x0+w/2,y+112,18,INK,{w:700,a:seg(u,t0+1.6,t0+2.2)});
    txt('確認する接続条件',x0+w/2,y+160,17,col,{w:900,a:seg(u,t0+2.6,t0+3.2)});
    K.checklist(x0+40,y+186,w-80,items,seg(u,t0+3.2,t0+3.2+items.length*.9)*items.length,{rowH:48,col});};
  side(L,BLUE,'CS音声路の上の in-band modem で、MSDを送る','CS音声路',['2G／3Gの利用可能性','CS緊急呼','音声路と modem の相互動作'],1);
  side(R,GREEN,'IMSの緊急通信とパケット方式で、関連情報を扱う','IMSの緊急通信',['対応TCU／IMS／網／PSAP','HLAP、MSD','相互接続'],6);
},'cool');
cap(.5,6.4,'従来のCS eCallは、音声の道の上の modem で、MSDを送る。');
cap(6.6,12.4,'NG eCallは、IMSの緊急通信とパケット方式で、関連情報を扱う。');
cap(12.6,15.8,'方式ごとに、確かめる条件が違う。');ev(1.6,'whoosh');ev(3.8,'tick');ev(6.6,'whoosh');ev(9,'tick');

// ============================================================ 6. 網：緊急登録・呼制御・位置・ルート
scene(15,'網：適切な緊急接続先へ',TAG,(u,d,t)=>{K.bg('grid',t);es_map(u,1,seg(u,12,12.8),seg(u,.2,.8));
  const k=seg(u,5.2,6.8)-seg(u,10.8,12);
  K.camTo(k,[640,360,1],[760,360,1.35],()=>{
    K.tcu(150,360,{s:1,label:'車両',a:seg(u,.3,.9)});K.cloud(500,360,{s:1.2,label:'MNO・IMS',a:seg(u,.3,.9)});
    const Y=[200,360,520];Y.forEach((y,i)=>K.operator(1000,y,{s:.8,label:'緊急接続先',on:i===1?1:.3,a:seg(u,.5+i*.2,1.1+i*.2)}));
    K.link([[230,360],[400,360]],ES,{k:seg(u,1.2,2.2),arrow:1});
    Y.forEach((y,i)=>K.link([[600,360],[700,360],[700,y],[920,y]],i===1?ES:DIM,{dim:i!==1,k:seg(u,3.2,4.4),arrow:i===1,a:i===1?1:.7}));
    K.flowDots([[600,360],[700,360],[700,360],[920,360]],t,GOLD2,{n:4,a:seg(u,5,5.6)});
    pill('緊急登録／呼制御',330,300,ES,{size:16,a:seg(u,2.2,2.8)});
    pill('位置関連',500,282,GOLD,{size:16,a:seg(u,2.8,3.4)});
    pill('適切な接続先へ',800,330,GREEN,{size:16,a:seg(u,4.6,5.2)})});
  pill('確かめる：通常加入、限定サービス時、roaming などの実装・市場条件',640,660,GOLD,{size:18,a:seg(u,8.6,9.4)});
  es_note('接続先の数は、説明用',seg(u,.5,1.1));
},'cool');
cap(.5,6.6,'網は、緊急の登録と呼の制御をして、位置に関わることも受け持つ。');
cap(6.8,11.4,'そして、適切な緊急の接続先へつなぐ。');
cap(11.6,14.8,'ルートが欠けると、PSAPに届かない。');ev(1.2,'tick');ev(3.2,'whoosh');ev(5.2,'ok');ev(12,'no');

// ============================================================ 7. SIMなし・未有効・限定サービス
scene(14,'SIMがない時、有効でない時',TAG,(u,d,t)=>{K.bg('desk',t,{ground:false});es_map(u,1,0,seg(u,.2,.8));
  const X=[250,640,1030];
  K.sim(X[0],220,{s:1.2,label:'SIMなし',on:0,a:seg(u,.5,1.1)});K.cross(X[0],220,50,RED,seg(u,1.6,2.2));
  K.sim(X[1],220,{s:1.2,kind:'esim',label:'未有効',on:.35,a:seg(u,1.2,1.8)});
  K.sim(X[2],220,{s:1.2,label:'限定サービス時',on:.7,a:seg(u,1.9,2.5)});
  X.forEach((x,i)=>{const t0=3.2+i*2.2;K.link([[x,320],[x,400]],GOLD,{k:seg(u,t0,t0+.7),arrow:1,a:seg(u,t0,t0+.4)});
    ['国','網','端末'].forEach((s,j)=>pill(s,x-100+j*100,440,[BLUE,TEAL,GREEN][j],{size:20,a:seg(u,t0+.5+j*.3,t0+1+j*.3)}))});
  const lp=seg(u,3,10);K.loupe(X[Math.min(2,Math.floor(lp*3))]+0,540,{s:.7,a:seg(u,3,3.6)*(1-seg(u,10.2,10.8))});
  pill('挙動は、国と網と端末の条件を分けて確かめる',640,630,GOLD,{size:20,a:seg(u,10.4,11.2)});
  es_note('SIMの絵は、説明用',seg(u,.5,1.1));
},'cool');
cap(.5,6.4,'SIMなし、未有効、限定サービス時。このとき車両がどう動くか。');
cap(6.6,13.2,'国と網と端末の条件を分けて、一つずつ確かめる。');ev(1.6,'no');ev(3.4,'tick');ev(5.6,'tick');ev(7.8,'tick');ev(10.6,'ok');

// ============================================================ 8. PSAP：受理・MSD・音声・再呼出し（筋のゴール）
const es_seq=K.seq({x0:60,x1:1220,y0:92,y1:690,num:true,rowH:96,actors:[
  {id:'t',label:'車両',sub:'TCU',col:BLUE,icon:'tcu'},
  {id:'m',label:'MNO・IMS',sub:'網',col:TEAL,icon:'cloud'},
  {id:'p',label:'PSAP',sub:'緊急通報の受け手',col:ES,icon:'operator'}],
 msgs:[
  {t:1,from:'t',to:'m',label:'緊急呼',note:'緊急通報として出す'},
  {t:3,from:'m',to:'p',label:'緊急接続先へ',note:'適切な接続先へのルート'},
  {t:5,from:'t',to:'p',label:'MSD',note:'事故情報の最小データセット'},
  {t:7,from:'p',to:'p',label:'MSDを使う'},
  {t:9,from:'p',to:'t',label:'音声応答',dash:true},
  {t:11,from:'p',to:'t',label:'再呼出し',note:'折り返しの電話',col:GOLD}]});
scene(16,'PSAP：受けて、答えて、折り返す',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});es_seq.draw(u,1,{});es_map(u,3,seg(u,13.6,14.4),seg(u,.2,.8));
  if(u>11.8)K.burst(es_seq.ax('t'),es_seq.my(5),seg(u,11.8,12.6),GOLD,{r:60});
  if(u>12.2&&u<13.4)K.stamp('折り返しが通る',960,340,GREEN,seg(u,12.2,13),{size:30});
},'cool');
cap(.5,6.6,'車両の緊急呼が、網を通って PSAP に届き、MSDも届く。');
cap(6.8,11.2,'PSAP はMSDを使い、音声で応答する。');
cap(11.4,15.8,'さらに、必要なら再呼出しで折り返せる。');ev(1,'up');ev(3,'whoosh');ev(5,'up');ev(7,'tick');ev(9,'dn');ev(11,'ping');ev(12.2,'ok');

// ============================================================ 9. EU の移行日程と、車両側だけでは足りない
scene(16,'移行日程と、PSAP側',TAG,(u,d,t)=>{K.bg('paper',t);
  txt('EUの移行日程は、新しい規則まで確認する',640,52,26,INK,{w:900,a:seg(u,.2,.8)});
  txt('参照：改正規則(EU)2025/1871（2026年9月6日時点）',640,88,17,DIM,{w:700,a:seg(u,.6,1.2)});
  K.timeline(640,200,1100,[{pos:.1,label:'2026年1月1日',sub:'CEN/TS または EN の条件',col:BLUE},{pos:.5,label:'2027年1月1日',sub:'新たな型式認証で EN 適合',col:TEAL},{pos:.9,label:'2028年1月1日',sub:'2018年3月31日後に型式認証された新車',col:GREEN}],seg(u,1,7),{col:ES});
  const a=seg(u,8,8.8);
  K.tcu(250,500,{s:1.1,label:'車両側',sub:'更新した',a});check(330,440,30,GREEN,seg(u,8.8,9.4));
  K.operator(1030,500,{s:1.1,label:'PSAP側',sub:'別の制度・設備整備で進む',a});
  const P=[[330,500],[930,500]];K.link(P,ES,{dim:1,a});K.link(P,ES,{k:seg(u,9.6,11)*.6,a:seg(u,9.6,10)});
  K.cross(660,500,44,RED,seg(u,11,11.6));K.badge('?',1030,420,GOLD,{r:20,fill:1,a:seg(u,10,10.6)});
  pill('車両側だけの更新では、全地域の相互接続は保証できない',640,630,GOLD,{size:19,a:seg(u,12,12.8)});
  es_note('適用範囲を絞った概要。条文は型式認証担当と確かめる',seg(u,1,1.6));
},'deep');
cap(.5,7.8,'EUの日程は2026、2027、2028年。新しい規則まで見て、条件を確かめる。');
cap(8,12,'PSAP側の移行は、別の制度や設備整備で進む。');
cap(12.2,15.8,'車両だけでは、全地域の相互接続を保証できない。');ev(1.6,'tick');ev(3.6,'tick');ev(5.6,'tick');ev(9.4,'ok');ev(11,'no');

// ============================================================ 10. 第三者サービス
scene(13,'112ベースではない、別の運用',TAG,(u,d,t)=>{K.bg('grid',t);
  const a=seg(u,.2,.8);
  K.tcu(150,210,{s:.9,label:'車両',a});K.cloud(560,210,{s:.9,label:'MNO・IMS',a});K.operator(960,210,{s:.9,label:'PSAP',a});
  K.link([[220,210],[470,210]],ES,{k:seg(u,.8,1.6),arrow:1});K.link([[650,210],[880,210]],ES,{k:seg(u,1.4,2.2),arrow:1});
  pill('112ベースの eCall',560,120,ES,{size:18,a:seg(u,2,2.6)});
  K.tcu(150,430,{s:.9,label:'車両',a:seg(u,3.4,4)});K.office(960,430,{s:.9,label:'事故支援',sub:'第三者サービス',a:seg(u,3.4,4)});
  const P=[[220,430],[870,430]];K.link(P,GOLD,{k:seg(u,4.2,5.6),arrow:1,a:seg(u,4.2,4.6)});K.flowDots(P,t,GOLD2,{n:5,a:seg(u,5.6,6.2)});
  pill('契約型の事故支援など',560,380,GOLD,{size:18,a:seg(u,5,5.6)});
  txt('別に整理する',640,520,20,GOLD,{w:900,a:seg(u,7,7.6)});
  ['対象法域での要件','連携','利用者説明'].forEach((s,i)=>pill(s,330+i*310,580,[BLUE,TEAL,GREEN][i],{size:19,a:seg(u,7.6+i*.5,8.2+i*.5)}));
},'cool');
cap(.5,6.4,'eCallは112ベース。契約型の事故支援は、運用が異なる。');
cap(6.8,12.4,'要件、連携、利用者への説明を、別に整理する。');ev(2,'tick');ev(5,'tick');ev(7.8,'ping');

// ============================================================ 11. 試験表
scene(16,'試験表にして、確かめる',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.1});
  txt('正常な音声／MSDだけでなく',640,60,26,INK,{w:900,a:seg(u,.2,.8)});
  const A=['正常な音声／MSD','手動／自動トリガ','誤発報防止','位置精度','圏外復帰'],B=['主電源断','緊急番号ルート','再呼出','roaming','CS／IMSの対応差'];
  K.checklist(60,110,560,A,seg(u,.8,6.4)*5,{rowH:76,col:ES,size:20});K.checklist(660,110,560,B,seg(u,6.4,12)*5,{rowH:76,col:ES,size:20});
  const sp=seg(u,12.4,13);
  if(sp>0){pill('実網試験は、合意した試験番号・試験先と、安全な車両条件で',640,610,GOLD,{size:20,a:sp});
    K.spot(640,610,330,.6*sp);pill('実網試験は、合意した試験番号・試験先と、安全な車両条件で',640,610,GOLD,{size:20,a:sp,fill:'rgba(30,24,8,.96)'})}
},'tense');
cap(.5,6.4,'確かめる範囲を、試験表にする。トリガ、誤発報、位置、圏外からの復帰。');
cap(6.6,12.2,'主電源断、緊急番号のルート、再呼出し、roaming、方式の差。');
cap(12.4,15.8,'実網での試験は、合意した試験先で行う。');for(let i=0;i<10;i++)ev(1+i*1.1,'tick');ev(12.6,'ding');

// ============================================================ 12. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['eCallは、データ接続とも通常の電話とも異なるサービス','車両から PSAP まで、一つの系で確かめる','車両・網・PSAP に、それぞれの確認条件がある','方式、移行日程、別運用は、条件を分けて整理する'],{col:ES,t0:.6,step:1.3})},'bright');
cap(.5,5.8,'車両から PSAP まで、一つの系として確かめる。');
cap(6,11.6,'方式も日程も、条件を分けて整理する。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 13. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'つながる、だけでは足りない。','eCall：車両から PSAP まで、一つの系'),'bright');
cap(.8,7,'事故から折り返しまで、欠けない一本の系にする。');ev(2,'big');
