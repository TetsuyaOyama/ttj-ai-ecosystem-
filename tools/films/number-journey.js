// 番号情報の旅 — 対応表が、在庫からサービスサーバーへ届くまで（通信の講義室 第11章）
// 筋：1 台の機器と 1 枚の SIM の対応表（ICCID・IMSI・MSISDN＋機器シリアル）を、6 手で追う。
const TAG=['NUMBER JOURNEY','#5CC3C7'];
const NJ_C='#5CC3C7';
const NJ_IC=GOLD,NJ_IM=NJ_C,NJ_MS=BLUE,NJ_SN=GREEN;
// 架空の例（画面にも「架空の例」と出す）
const NJ_R=[['…4721','…8801','…5512','SN-A01'],['…4722','…8802','…5513','SN-A02'],['…4723','…8803','…5514','SN-A03']];

// 旅の道：在庫 → 開通システム → サービスサーバー → 機器。hi は光らせる番号。
function nj_road(u,t,hi,a,y){a=a??1;y=y||100;
  const N=[[165,250,'SIM在庫','db'],[455,250,'開通システム','gear'],[770,270,'サービスサーバー','server'],[1090,220,'IoT機器','tcu']];
  N.forEach((n,i)=>{const on=hi.indexOf(i)>=0;K.node(n[0],y,n[1],58,n[2],{icon:n[3],col:on?NJ_C:DIM,dim:on?0:.55,a})});
  for(let i=0;i<3;i++){const x0=N[i][0]+N[i][1]/2,x1=N[i+1][0]-N[i+1][1]/2,on=hi.indexOf(i)>=0&&hi.indexOf(i+1)>=0;K.link([[x0,y],[x1,y]],on?NJ_C:DIM,{k:1,arrow:1,a:a*(on?1:.5)})}}
// 手の見出し
function nj_head(n,s,a){a=a??1;K.badge(String(n),52,168,NJ_C,{r:20,a});txt(s,86,168,30,NJ_C,{w:900,al:'left',a})}
// 右下の注記
function nj_note(s,a){txt(s,1240,700,15,DIM,{al:'right',a:a??1})}
// 対応表の列の定義
function nj_cols(w4){return [{label:'ICCID',w:w4[0],mono:true,col:NJ_IC},{label:'IMSI',w:w4[1],mono:true},{label:'MSISDN',w:w4[2],mono:true},{label:'機器シリアル',w:w4[3],mono:true}]}
function nj_cardLabel(s,px,py,col,a){rr(px-92,py-18,184,36,10,{fill:'rgba(8,16,30,.94)',stroke:col,lw:2,a});K.fit(s,px,py+1,160,17,col,{w:800,a})}

// ===== 1 題 =====
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);const a=seg(u,.4,1.2);
  title('番号情報の旅','対応表が、在庫からサーバーへ届くまで',a,{y:190,size:84});
  nj_road(u,t,[0,1,2,3],seg(u,.8,1.6),520);
  const q=along([[165,430],[1090,430]],ease(seg(u,1.8,5.4)));
  if(u>1.6){K.doc(q[0],q[1],{s:.8,a:seg(u,1.6,2.2),lines:3,col:NJ_C})}
},'bright');
cap(1,5.6,'SIMと番号の対応表は、旅をする。その道のりを追う。');ev(.8,'ding');ev(2.2,'whoosh');

// ===== 2 つかみ：届かない SMS／知らない番号 =====
scene(13,'届かないSMS、知らない番号',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  const a0=seg(u,.2,.8);
  K.server(190,330,{s:1.3,label:'サービスサーバー',a:a0,t});
  const wake=1-seg(u,6,6.6);
  K.tcu(1050,330,{s:1.3,label:'休眠中の機器',a:a0,on:.35});
  // 起こす SMS
  const L=[[290,330],[960,330]];
  const e=seg(u,1.2,3.2);K.link([[290,330],[290+(960-290)*.7*e,330]],GOLD,{k:1,arrow:0,a:e});
  if(e>0&&e<1){const q=along(L,e*.7);circ(q[0],q[1],8,GOLD2,{glow:GOLD2,blur:18});}
  pill('起きて（SMS）',620,285,GOLD,{size:19,a:seg(u,1.4,2)});
  K.cross(790,330,44,RED,seg(u,3.2,3.8));K.burst(790,330,seg(u,3.2,3.9),RED,{r:44});
  txt('Zzz',1050,240,34,DIM,{w:900,a:seg(u,3.4,4)*(.6+.4*Math.sin(t*3))});
  pill('届かない',790,385,RED,{size:20,a:seg(u,3.6,4.2)});
  // 知らない番号から
  const b0=seg(u,7,7.8);
  K.tcu(640,570,{s:1.1,label:'見知らぬ機器',a:b0,on:1});
  K.link([[560,540],[330,380]],RED,{k:seg(u,7.6,8.8),arrow:1,a:b0});
  pill('知らない番号から通信',410,490,RED,{size:19,a:seg(u,8.4,9)});
  K.badge('?',280,420,RED,{r:20,fill:1,a:seg(u,8.6,9.2)});
  const f=seg(u,10,10.8);if(f>0){rr(250,170,780,60,30,{fill:'rgba(6,12,24,.95)',stroke:NJ_C,lw:3,a:f,glow:NJ_C,blur:16});txt('通信障害ではなく、台帳障害のことが多い',640,201,26,NJ_C,{w:900,a:f})}
},'tense');
cap(.4,6,'寝ている機器を起こすSMSが、届かない。');cap(6.6,9.8,'知らない番号から、通信が来る。');cap(10,12.8,'原因は、台帳のずれのことが多い。');ev(1.4,'whoosh');ev(3.3,'no');ev(8,'alarm');ev(10.2,'ding');

// ===== 3 三点対応表 =====
scene(14,'三点対応表',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.2});
  txt('この 1 枚の表が、旅をする',640,100,32,NJ_C,{w:900,a:seg(u,.2,.8)});
  const roles=[['SIM／profile',NJ_IC],['加入者',NJ_IM],['電話番号',NJ_MS],['どの機器か',NJ_SN]];
  const w4=[210,210,210,250],x0=150;
  const hi=Math.min(3,Math.floor(Math.max(0,(u-1.2)/1.6)));const hl=u>1.2&&u<7.6?[[-1,hi,roles[hi][1]]]:[];
  const T=K.table(x0,250,{cols:nj_cols(w4),rows:NJ_R,k:seg(u,.4,1.4)*0+Math.min(3,Math.max(0,(u-8)*1.5)),hl:[],rowH:62,size:24,hsize:22,col:NJ_C});
  let xx=x0;
  roles.forEach((r,i)=>{const cx=T.colX(i)+T.colW(i)/2,e=seg(u,1.2+i*1.6,1.8+i*1.6),act=hi===i&&u<7.6;
    K.link([[cx,232],[cx,200]],r[1],{k:e,a:e});pill(r[0],cx,175,r[1],{size:20,a:e*(act?1:.6)});
    if(act){rr(T.colX(i)-4,250,T.colW(i)+8,T.h+2,12,{stroke:r[1],lw:3,glow:r[1],blur:14,a:seg(u,1.2+i*1.6,1.6+i*1.6)})}});
  if(u>7.6){NJ_R.forEach((_,i)=>{});}
  const r1=seg(u,8.6,9.4);if(r1>0){const y=T.rowY(0);rr(x0-10,y-30,w4[0]+w4[1]+w4[2]+w4[3]+20,60,14,{stroke:GOLD,lw:3,glow:GOLD,blur:14,a:r1*(.5+.5*Math.sin(t*4))})}
  const p=seg(u,10.2,11);if(p>0){rr(250,570,780,66,33,{fill:'rgba(6,12,24,.95)',stroke:NJ_C,lw:3,a:p,glow:NJ_C,blur:18});txt('1 行が、1 台の機器の身元になる',640,604,26,NJ_C,{w:900,a:p})}
  nj_note('値は架空の例',seg(u,.6,1.2));
},'cool');
cap(.4,7.6,'ICCIDはSIM、IMSIは加入者、MSISDNは電話番号。それに、機器のシリアルを足す。');cap(8.2,13.6,'この表が、在庫からサーバーまで旅をする。');ev(1.3,'tick');ev(2.9,'tick');ev(4.5,'tick');ev(6.1,'tick');ev(8.8,'blip');

// ===== 4 6 手の全体 =====
scene(14,'旅の 6 手',TAG,(u,d,t)=>{K.bg('grid',t);
  const cur=Math.min(6,seg(u,1.2,11.6)*6);
  nj_road(u,t,[0,1,2,3],seg(u,.2,.8));
  const IT=[{label:['製造時','ペアリング'],sub:'紐づけ'},{label:'開通',sub:'確定'},{label:['対応表','の配信'],sub:'配る'},{label:['初回接続','と突合'],sub:'弾く'},{label:['遠隔','起動'],sub:'引く'},{label:['変更','の同期'],sub:'直す'}];
  K.steps(640,340,1160,IT,cur,{t});
  const pos=[[165,100],[455,100],[770,100],[1090,100],[770,100],[1090,100]];
  const k=Math.min(5,cur),i=Math.floor(k),f=k-i,p0=[[165,185],[455,185],[770,185],[1090,185],[770,185],[1090,185]];
  const A=p0[Math.min(5,Math.max(0,Math.floor(cur-.001)))],Bp=p0[Math.min(5,Math.max(0,Math.floor(cur-.001))+1)];
  const e=cur>0?ease(cur-Math.floor(cur-.001)):0;
  if(u>1.2&&cur<6)K.doc(A[0]+(Bp[0]-A[0])*e,A[1]+(Bp[1]-A[1])*e,{s:.6,lines:3,col:NJ_C});
  const t5=seg(u,12,12.8);if(t5>0){pill('①〜⑥を、1 手ずつ追う',640,520,GOLD,{size:26,a:t5})}
},'bright');
cap(.4,6,'道のりは、在庫、開通、サーバー、機器の順。手は全部で6つ。');cap(6.4,13.4,'作って、配って、突き合わせて、使って、変わったら直す。');ev(1.4,'tick');for(let i=1;i<6;i++)ev(1.4+i*1.7,'tick');

// ===== 5 ① 製造時ペアリング =====
scene(14,'① 製造時ペアリング',TAG,(u,d,t)=>{K.bg('factory',t,{dim:.35});
  nj_road(u,t,[0,3],seg(u,.1,.6));nj_head(1,'製造時ペアリング',seg(u,.2,.8));
  const a0=seg(u,.6,1.2);
  K.sim(190,360,{s:1.2,label:'SIM',a:a0,on:1});K.tcu(190,560,{s:1.2,label:'機器',a:a0,on:1});
  const T=K.table(520,290,{cols:[{label:'ICCID',w:200,mono:true,col:NJ_IC},{label:'機器シリアル',w:260,mono:true}],rows:[[NJ_R[0][0],NJ_R[0][3]],[NJ_R[1][0],{s:'（取り損ね）',col:RED}]],k:Math.min(1,seg(u,2,2.8))+seg(u,8,8.8),rowH:60,size:24,hsize:20,col:NJ_C});
  const s1=seg(u,1.4,2.4),s2=seg(u,2.4,3.4);
  K.link([[260,360],[500,330]],NJ_IC,{k:s1,arrow:1,a:s1});K.link([[260,560],[420,560],[420,340],[500,340]],NJ_SN,{k:s2,arrow:1,a:s2});
  pill('スキャン',380,328,NJ_IC,{size:18,a:s1});pill('スキャン',350,590,NJ_SN,{size:18,a:s2});
  K.burst(520,334,seg(u,3.2,4),GREEN,{r:46});
  const h=seg(u,5,5.8);pill('profile変更・TCU交換でも、履歴を更新',760,520,GOLD,{size:20,a:h});
  const m=seg(u,8.4,9.2);if(m>0){K.stamp('取り損ね',1080,400,RED,seg(u,9,9.8),{size:34});pill('後の工程の、全員が苦しむ',860,640,RED,{size:22,a:seg(u,9.8,10.5)})}
  nj_note('架空の 1 件の例',seg(u,1,1.6));
},'warm');
cap(.4,5.2,'組込ラインで、SIMと機器のシリアルを、スキャンして紐づける。');cap(5.6,8.6,'あとの交換でも、履歴は更新する。');cap(9,13.6,'ここで取り損ねると、あとの工程の全員が苦しむ。');ev(1.8,'blip');ev(2.8,'blip');ev(3.3,'ok');ev(9,'no');

// ===== 6 ② 開通 =====
scene(15,'② 開通：三点が確定する',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  nj_road(u,t,[0,1],seg(u,.1,.6));nj_head(2,'開通：三点が確定する',seg(u,.2,.8));
  const a0=seg(u,.4,1);
  const on=seg(u,3,4.2);
  K.sim(180,400,{s:1.3,label:'SIM',sub:'在庫の状態',a:a0,on:.15+.85*on});
  K.node(450,400,210,70,'HSS',{icon:'db',col:NJ_C,sub:'ここで有効化',a:a0,hit:seg(u,2.2,3)});
  K.rings(450,400,t,NJ_C,{n:2,max:70,a:seg(u,2.2,3)*(1-seg(u,5.2,5.8)),clip:[345,365,210,70]});
  K.db(450,590,{s:1,label:'MSISDNのプール',a:seg(u,5.4,6)});
  const T=K.table(690,330,{cols:[{label:'ICCID',w:150,mono:true,col:NJ_IC},{label:'IMSI',w:150,mono:true},{label:'MSISDN',w:170,mono:true}],rows:[[NJ_R[0][0],NJ_R[0][1],seg(u,8,8.4)>.5?NJ_R[0][2]:{s:'？',col:RED}]],k:seg(u,3.6,4.4),rowH:62,size:24,hsize:20,col:NJ_C});
  const q=seg(u,6.4,8);if(q>0&&q<1){const P=along([[520,590],[860,590],[860,420]],ease(q));pill(NJ_R[0][2],P[0],P[1],NJ_MS,{size:22,a:1})}
  if(u>=8&&seg(u,8,8.4)>0){rr(T.colX(2)-4,330,T.colW(2)+8,T.h+2,12,{stroke:NJ_MS,lw:3,glow:NJ_MS,blur:14,a:seg(u,8,8.6)})}
  K.burst(T.colX(2)+T.colW(2)/2,392,seg(u,8,8.9),NJ_MS,{r:48});
  const s=seg(u,9.2,10);if(s>0)K.stamp('三点が確定',1010,520,GREEN,s,{size:32,a:1});
  pill('製造時に固定する事業者もある',860,640,DIM,{size:19,a:seg(u,11.2,12)});
  nj_note('架空の 1 件の例',seg(u,3.6,4.2));
},'cool');
cap(.4,4.6,'サービスが始まると、在庫のSIMを、HSSで有効にする。');cap(5,9.4,'MSISDNは、プールから払い出すのが典型だ。');cap(9.8,14.4,'ここで、ICCID・IMSI・MSISDNの三つがそろう。');ev(2.6,'up');ev(4,'blip');ev(8,'ding');ev(9.4,'big');

// ===== 7 ③ 対応表の配信 =====
scene(16,'③ 対応表の配信',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.1});
  nj_road(u,t,[2],seg(u,.1,.6));nj_head(3,'対応表を、サーバーへ',seg(u,.2,.8));
  const a0=seg(u,.4,1);
  K.doc(180,420,{s:1.1,lines:4,col:NJ_C,label:'三点＋シリアル',a:a0});
  K.server(1090,420,{s:1.3,label:'サービスサーバー',a:a0,t});
  const top=[[250,410],[340,330],[1000,330]],bot=[[250,430],[340,520],[1000,520]];
  K.link(top,GREEN,{k:seg(u,1,2),arrow:1,a:seg(u,1,1.4)});K.link(bot,GOLD,{k:seg(u,1,2),arrow:1,a:seg(u,1,1.4)});
  pill('API／Webhook（即時）',650,284,GREEN,{size:20,a:seg(u,1.6,2.2)});pill('SFTPバッチ（日次）',650,568,GOLD,{size:20,a:seg(u,1.6,2.2)});
  // 即時：粒がすぐ届く。
  if(u>2.4)K.flowDots(top,t,GREEN,{n:5,speed:.45,a:seg(u,2.4,2.8)*(1-seg(u,9,9.6))});
  const r1=seg(u,3.6,4.4);if(r1>0){K.burst(1000,330,seg(u,3.6,4.4),GREEN,{r:44});pill('届いた',1000,285,GREEN,{size:19,a:r1})}
  // バッチ：待つ
  const p=seg(u,3,14);if(p>0&&p<1){const q=along([[340,520],[1000,520]],p);K.doc(q[0],q[1],{s:.5,a:1,lines:3,col:GOLD})}
  K.clock(650,455,{s:.7,h:(t*3)%12,a:seg(u,3,3.6)});
  const bad=seg(u,9.6,10.4);
  if(bad>0){K.stamp('即時性が要るのにバッチ：事故',640,640,RED,seg(u,10,10.8),{size:30})}
},'warm');
cap(.4,5,'確定した三点と機器のシリアルを、サーバーへ配る。');cap(5.4,9.4,'API・Webhookは即時。SFTPバッチは日次。');cap(9.8,15.6,'鮮度がそのまま品質だ。即時性が要るのにバッチは、事故になる。');ev(1.6,'whoosh');ev(3.7,'ok');ev(10.2,'no');

// ===== 8 ④ 初回接続と突合 =====
scene(15,'④ 初回接続と突合',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  nj_road(u,t,[2,3],seg(u,.1,.6));nj_head(4,'初回接続と突合',seg(u,.2,.8));
  const a0=seg(u,.4,1);
  K.server(420,420,{s:1.2,label:'サービスサーバー',a:a0,t});
  const T=K.table(660,260,{cols:[{label:'ICCID',w:150,mono:true,col:NJ_IC},{label:'機器シリアル',w:210,mono:true,col:NJ_SN}],rows:[[NJ_R[0][0],NJ_R[0][3]],[NJ_R[1][0],NJ_R[1][3]],[NJ_R[2][0],NJ_R[2][3]]],k:seg(u,.6,1.6)*3,hl:u>3.2&&u<7?[[0,-1,GREEN]]:[],rowH:56,size:22,hsize:20,col:NJ_C});
  K.tcu(130,320,{s:1.1,label:'機器',sub:'SN-A01',a:seg(u,1.4,2),on:1});
  const e1=seg(u,2,3.2);K.link([[200,320],[330,400]],GREEN,{k:e1,arrow:1,a:e1});pill('網に上がる・申告',250,355,GREEN,{size:18,a:seg(u,2.4,3)});
  const okk=seg(u,4.2,5);if(okk>0){check(1170,T.rowY(0),26,GREEN,okk);K.burst(1170,T.rowY(0),seg(u,4.2,5),GREEN,{r:40})}
  // 知らない SIM
  const b0=seg(u,7.4,8.2);
  K.tcu(130,560,{s:1.1,label:'知らないSIM',sub:'SN-X99',a:b0,on:1});
  const e2=seg(u,8.2,9.4);K.link([[200,560],[330,470]],RED,{k:e2*.8,arrow:0,a:e2});K.cross(300,486,34,RED,seg(u,9.2,9.8));
  const rr2=seg(u,9.2,10);if(rr2>0)K.stamp('弾く',470,600,RED,seg(u,9.4,10.2),{size:36});
  pill('盗難SIM・入れ違い出荷も、ここで見つかる',830,560,GOLD,{size:19,a:seg(u,10.8,11.6)});
  nj_note('架空の 1 件の例',seg(u,1.4,2));
},'tense');
cap(.4,3.6,'機器が網に上がると、シリアルを申告する。');cap(4,7.6,'サーバーは、申告と対応表を突き合わせる。');cap(8,14.4,'表にないものは、弾く。盗難SIMや入れ違いの検知点でもある。');ev(2.2,'whoosh');ev(4.3,'ok');ev(7.6,'alarm');ev(9.5,'no');

// ===== 9 ⑤ 遠隔起動と、1 行のずれ =====
scene(18,'⑤ 遠隔起動：1 行のずれ',TAG,(u,d,t)=>{K.bg('room',t,{dim:.35});
  nj_road(u,t,[2,3],seg(u,.1,.6));nj_head(5,'遠隔起動：番号を引く',seg(u,.2,.8));
  const a0=seg(u,.4,1);
  const sh=u>8.4;
  K.server(160,500,{s:1.1,label:'サーバー',a:a0,t});
  const T=K.table(330,215,{cols:[{label:'機器',w:140,mono:true,col:NJ_SN},{label:'MSISDN',w:190,mono:true,col:NJ_MS}],rows:[['SN-A01',sh?{s:NJ_R[1][2],col:RED}:NJ_R[0][2]],['SN-A02',NJ_R[1][2]]],k:seg(u,.6,1.4)*2,hl:u>1.8&&u<5.5?[[0,-1,GOLD]]:(sh?[[0,1,RED]]:[]),rowH:56,size:23,hsize:20,col:NJ_C});
  K.tcu(820,490,{s:1.1,label:'機器 A',sub:'SN-A01',a:a0,on:u>3.4&&u<7?1:.3});
  K.tcu(1100,490,{s:1.1,label:'機器 B',sub:'SN-A02',a:a0,on:(u>12&&u<16.4)?1:.3});
  // 正しい起動
  const e1=seg(u,2.2,3.6)*(u<7?1:0);
  if(e1>0){K.link([[240,470],[240,430],[820,430],[820,440]],GOLD,{k:e1,arrow:1,a:e1});pill('SMSで起こす',520,402,GOLD,{size:19,a:e1})}
  K.burst(820,490,seg(u,3.4,4.2),GREEN,{r:50});
  const ok=seg(u,4.2,5);if(ok>0&&u<7.6)pill('起きた',820,590,GREEN,{size:20,a:ok*(1-seg(u,7,7.6))});
  // ずれた
  const z=seg(u,8.4,9.2);if(z>0){pill('1 行ずれると',640,168,RED,{size:24,a:z*(1-seg(u,16,17))});rr(T.colX(1)-4,T.rowY(0)-28,T.colW(1)+8,56,10,{stroke:RED,lw:3,glow:RED,blur:12,a:z})}
  const e2=seg(u,10,11.6);
  if(e2>0){K.link([[240,540],[240,610],[1100,610],[1100,560]],RED,{k:e2,arrow:1,a:e2});pill('同じ番号へ',640,638,RED,{size:19,a:e2})}
  K.burst(1100,490,seg(u,11.6,12.4),RED,{r:50});
  const s1=seg(u,12.4,13.2);if(s1>0){pill('他人の機器が起きる',1100,402,RED,{size:19,a:s1});pill('機器 A は起きない',820,402,RED,{size:19,a:s1});K.cross(820,490,34,RED,s1)}
  pill('他人の機器を起こすか、だれも起きない',640,678,GOLD,{size:22,a:seg(u,14,14.8)});
  nj_note('架空の 1 件の例',seg(u,.8,1.4));
},'tense');
cap(.4,5,'休眠の機器を起こすとき、サーバーは表から番号を引く。');cap(5.4,8.2,'引いた番号へ、SMSを送る。');cap(8.8,13,'ところが、1行ずれていたら。');cap(13.4,17.6,'他人の機器が起きる。または、だれも起きない。');ev(2.4,'whoosh');ev(3.5,'ok');ev(8.6,'alarm');ev(11.7,'whoosh');ev(12.6,'no');

// ===== 10 ⑥ 変更イベントの同期 =====
scene(15,'⑥ 変更イベントの同期',TAG,(u,d,t)=>{K.bg('grid',t);
  nj_road(u,t,[2],seg(u,.1,.6));nj_head(6,'変更は、イベントで同期',seg(u,.2,.8));
  const a0=seg(u,.4,1);
  const w4=[150,150,160,160];
  const swap=u>3.4,chg=u>6,can=u>8.6;
  const rows=[[swap?{s:'…4799',col:GOLD}:NJ_R[0][0],NJ_R[0][1],NJ_R[0][2],NJ_R[0][3]],[NJ_R[1][0],NJ_R[1][1],chg?{s:'…6001',col:BLUE}:NJ_R[1][2],NJ_R[1][3]],[NJ_R[2][0],NJ_R[2][1],NJ_R[2][2],NJ_R[2][3]]];
  const T=K.table(520,250,{cols:nj_cols(w4),rows,k:seg(u,.6,1.6)*3,strike:[2],sk:seg(u,8.8,9.6),rowH:56,size:21,hsize:19,col:NJ_C});
  const EV=[['SIM差替',GOLD,2.4,0],['番号変更',BLUE,5,1],['解約',RED,7.6,2]];
  EV.forEach(v=>{const e=seg(u,v[2],v[2]+1.2),y=T.rowY(v[3]);if(e>0){pill(v[0],230,y,v[1],{size:22,a:e});K.link([[310,y],[500,y]],v[1],{k:e,arrow:1,a:e});rr(510,y-28,w4[0]+w4[1]+w4[2]+w4[3]+20,56,10,{stroke:v[1],lw:2.5,a:e*(1-seg(u,v[2]+2.4,v[2]+3.2)),glow:v[1],blur:10})}});
  txt('更新イベント',230,215,20,DIM,{w:700,a:seg(u,2.4,3)});
  // 監査
  const lp=seg(u,10.6,11.4);if(lp>0){K.loupe(1090,560,{s:1.1,a:lp});}
  const x=seg(u,11.6,12.4);if(x>0){pill('監査で不一致が出たら',560,590,GOLD,{size:22,a:x});pill('③〜⑥のどこかが欠けている',560,640,RED,{size:22,a:seg(u,12.2,13)})}
  nj_note('架空の例',seg(u,.8,1.4));
},'cool');
cap(.4,5.4,'SIM差替、番号変更、解約。変わるたびに、更新イベントを配る。');cap(5.8,10,'台帳の鮮度を、守るためだ。');cap(10.6,14.8,'監査で不一致なら、③〜⑥のどこかが欠けている。');ev(3,'blip');ev(5.6,'blip');ev(8.2,'blip');ev(9.2,'down');ev(12.4,'alarm');

// ===== 11 事業者ごとの違い（払い出し・配信） =====
scene(15,'事業者ごとの違い ①②',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.2});
  K.zone(50,100,590,540,'① MSISDNの払い出しの時期',GOLD,{a:seg(u,.2,.8),fill:'rgba(20,30,50,.5)',tabW:560});
  K.zone(660,100,570,540,'② 対応表の配信の手段',NJ_C,{a:seg(u,.2,.8),fill:'rgba(20,30,50,.5)',tabW:540});
  // 左：2 本の時間の道
  const A=seg(u,.6,1.2);
  ['製造','開通'].forEach((s,i)=>{const x=i?540:150;circ(x,320,12,GOLD,{a:A});txt(s,x,268,22,INK,{w:800,a:A});circ(x,500,12,GOLD,{a:A});txt(s,x,448,22,INK,{w:800,a:A})});
  K.link([[170,320],[520,320]],DIM,{k:A,a:A,arrow:1});K.link([[170,500],[520,500]],DIM,{k:A,a:A,arrow:1});
  txt('製造時に固定',345,365,24,GOLD,{w:900,a:seg(u,1.4,2)});txt('開通時にプールから割り当て',345,545,24,NJ_C,{w:900,a:seg(u,5,5.6)});
  const m1=seg(u,2,3);if(m1>0)pill('番号',150+0*m1,360-0*m1+0,NJ_MS,{size:19,a:0});
  const q1=seg(u,2.2,3.2);pill('MSISDN',150,320-0,NJ_MS,{size:18,a:q1,w:700});
  const q2=seg(u,5.6,6.6);if(q2>0)K.burst(540,500,q2,NJ_MS,{r:40});
  pill('MSISDN',150+(540-150)*ease(seg(u,6.4,7.6)),500,NJ_MS,{size:18,a:seg(u,5.6,6.2)*1});
  // 右：2 本の配る道
  const B=seg(u,.8,1.4);
  K.doc(730,330,{s:.6,a:B,lines:3,col:NJ_C});K.server(1150,330,{s:.7,a:B,t});K.doc(730,520,{s:.6,a:B,lines:3,col:NJ_C});K.server(1150,520,{s:.7,a:B,t});
  K.link([[780,330],[1090,330]],GREEN,{k:B,a:B,arrow:1});K.link([[780,520],[1090,520]],GOLD,{k:B,a:B,arrow:1});
  pill('リアルタイムAPI・Webhook',930,280,GREEN,{size:18,a:seg(u,8,8.6)});pill('日次のSFTPバッチ',930,470,GOLD,{size:18,a:seg(u,10.4,11)});
  if(u>8.6)K.flowDots([[780,330],[1090,330]],t,GREEN,{n:4,speed:.5,a:seg(u,8.6,9)});
  const p=seg(u,10.6,14.4);if(p>0&&p<1)K.doc(780+(1090-780)*p,520,{s:.4,lines:3,col:GOLD,a:1});
  const f=seg(u,12.4,13.2);if(f>0)pill('事業者ごとに、ちがう',640,665,GOLD,{size:24,a:f});
},'cool');
cap(.4,6.4,'違いの一つ目は、番号の払い出しの時期。製造時に固定か、開通時にプールから割り当て。');cap(7.4,13.2,'二つ目は、配る手段。リアルタイムのAPIやWebhookか、日次のSFTPバッチか。');ev(2.4,'tick');ev(6,'blip');ev(8.8,'tick');ev(12.6,'ding');

// ===== 12 MSISDNレス =====
scene(14,'番号のない回線',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  const a0=seg(u,.2,.8);
  K.server(190,330,{s:1.3,label:'サービスサーバー',a:a0,t});
  K.tcu(1050,330,{s:1.3,label:'データ専用の回線',a:a0,on:.5});
  const T=K.table(430,150,{cols:[{label:'ICCID',w:130,mono:true},{label:'IMSI',w:130,mono:true},{label:'MSISDN',w:130,mono:true,col:RED}],rows:[[NJ_R[0][0],NJ_R[0][1],{s:'なし',col:RED}]],k:seg(u,.6,1.4),rowH:56,size:21,hsize:19,col:NJ_C});
  const e=seg(u,2.4,4);K.link([[300,380],[300+(930-300)*.5*e,380]],GOLD,{k:1,a:e});pill('SMSで起こす',540,345,GOLD,{size:19,a:seg(u,2.4,3)});
  K.cross(620,380,44,RED,seg(u,4,4.6));K.burst(620,380,seg(u,4,4.8),RED,{r:44});pill('宛先の番号がない',620,432,RED,{size:19,a:seg(u,4.2,4.8)});
  const g=seg(u,6.6,7.4);
  if(g>0){K.gear(640,545,{s:.8,rot:t*1.2,a:g,col:GOLD});
    pill('網の側からのトリガ',310,570,NJ_C,{size:22,a:seg(u,7.4,8.2)});pill('UDPポーリング',970,570,NJ_C,{size:22,a:seg(u,8.4,9.2)});
    pill('SMSではなく、設計を変える',640,650,GOLD,{size:24,a:seg(u,9.8,10.6)})}
},'tense');
cap(.4,6,'番号のない、データ専用の回線もある。SMSの宛先がない。');cap(6.6,13.4,'遠隔起動は、網の側のトリガか、UDPポーリングに、設計を変える。');ev(2.6,'whoosh');ev(4.1,'no');ev(7.4,'tick');ev(8.4,'tick');

// ===== 13 まとめ =====
scene(9,'まとめ',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['製造時に、SIMと機器を紐づける','開通で三点が確定し、対応表が配られる','初回で突合、起動では番号を引く','変更は同期。ずれは台帳障害'],{col:NJ_C,t0:.8,step:1.6});
},'bright');
cap(.4,5,'作って、配って、突き合わせて、使って、直す。');cap(5.2,8.9,'届かないSMSは、台帳を疑う。');

// ===== 14 しめ =====
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'届かないSMSは、台帳を見る。','番号情報の旅'),'bright');
cap(.8,6.5,'対応表の旅は、台帳の鮮度で決まる。');ev(2,'big');
