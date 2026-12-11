// TACと機器台帳 — 型式を読む、交換で変わるもの（sdv-dojo 第54章）
const TAG=['TAC LEDGER','#5CC3C7'];
const TL_C='#5CC3C7';
// 本文の架空例（教材用の架空値）
const TL_IMEI='001234561234562';
// 各けたのまとまりを、指定の秒から順に出すための k（K.digits 用）
function tl_k(u,ts,d=1.3){let k=0;ts.forEach(t0=>{k+=seg(u,t0,t0+d)});return k}
// 最後に過ぎた時刻の番号（-1 なら、まだ）
function tl_idx(u,ts){let n=-1;ts.forEach((t0,i)=>{if(u>=t0)n=i});return n}
// 説明の帯
function tl_note(s,px,py,w,col,a=1,size=21){rr(px-w/2,py-26,w,52,12,{fill:'rgba(8,16,30,.94)',stroke:col,lw:2.5,a,glow:col,blur:10});K.fit(s,px,py+1,w-36,size,INK,{w:700,a})}
// 番号の名札（等幅）
function tl_chip(px,py,s,col,a=1,w=190){rr(px-w/2,py-20,w,40,10,{fill:'rgba(8,16,30,.95)',stroke:col,lw:2.5,a,glow:col,blur:8});K.mtxt(s,px,py+1,19,col,{a})}
// 右下の小さな注記
function tl_ex(s,a=1){txt(s,1240,692,15,DIM,{w:600,al:'right',a})}

// ===== 1 題 =====
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);const a=seg(u,.4,1.2);
  title('TACと機器台帳','型式を読む、交換で変わるもの',a,{y:200,size:84});
  const p=[[480,500],[800,500]];
  K.tcu(340,490,{s:1.3,a:seg(u,.8,1.6),label:'通信モジュール'});K.db(940,490,{s:1.3,a:seg(u,1,1.8),label:'機器台帳'});
  const e=seg(u,1.6,2.6);K.link(p,TL_C,{k:e,arrow:1,a:e});if(u>2.6)K.flowDots(p,t,TL_C,{n:3,a:seg(u,2.6,3)});
  tl_chip(640,440,'00123456',TL_C,seg(u,2,2.8),180);
},'bright');
cap(1,5.6,'車の通信機の番号を、台帳でどう結ぶか。');ev(.8,'ding');ev(2.2,'tick');

// ===== 2 つかみ：修理のあとの警告 =====
scene(13,'修理のあとで',TAG,(u,d,t)=>{K.bg('night',t,{dim:.2});
  const a=seg(u,.2,.9);
  car(250,430,{a});
  pill('VIN：車両A（例）',250,262,TL_C,{size:20,a});
  const oldA=seg(u,.6,1.2)*(1-seg(u,3.4,4.2)),newA=seg(u,4.2,5);
  K.link([[420,390],[590,390]],DIM,{dim:1,a:a});
  K.tcu(690,390,{s:1.3,a:oldA,label:'旧モジュール'});K.tcu(690,390,{s:1.3,a:newA,label:'新モジュール'});
  K.burst(690,390,seg(u,4.4,5.2),GREEN,{r:70});
  const w=seg(u,1.6,2.2)*(1-seg(u,5.4,6));
  if(w>0)K.wrench(690,230+Math.sin(t*5)*6,{s:1.1,a:w});
  if(w>0)pill('修理：モジュールを交換',690,160,GOLD,{size:19,a:w});
  const b=seg(u,6.4,7);
  K.bell(1060,380,{s:1.4,col:RED,a:b,ring:seg(u,6.6,7.4),t});
  pill('他機器で使用された',1060,490,RED,{size:19,a:seg(u,7,7.6)});
  const f=seg(u,9.6,10.4);if(f>0){rr(310,580,660,70,35,{fill:'rgba(6,12,24,.95)',stroke:GOLD,lw:3,a:f,glow:GOLD,blur:20});txt('車は同じ。なのに、警告。',640,616,30,GOLD,{w:900,a:f})}
  tl_ex('架空の1件の例',seg(u,7,7.6));
},'warm');
cap(.5,6,'車を修理して、通信モジュールを交換した。');cap(6.2,12.6,'すると、「他機器で使用された」と警告が出た。');ev(4.4,'ok');ev(6.6,'alarm');ev(9.8,'tick');

// ===== 3 TAC を読む =====
scene(15,'TACは型式の番号',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.2});
  const T=[.8,2.8,4.8,6.2];
  const D=K.digits(640,215,TL_IMEI,[{n:2,label:'RBI',sub:'割当の団体',col:GOLD},{n:6,label:'TACの続き',sub:'型式を表す',col:TL_C},{n:6,label:'SNR',sub:'個体の番号',col:BLUE},{n:1,label:'CD',sub:'SNRの情報を含む',col:RED}],{cell:50,gap:14,k:tl_k(u,T)});
  pill('例（教材用の架空値）',170,120,DIM,{size:17,a:seg(u,.3,.9)});
  const b=seg(u,8,8.8);
  if(b>0){const x0=D.cx(0)-26,x1=D.cx(7)+26;rr(x0,215-34,x1-x0,68,12,{stroke:TL_C,lw:3.5,a:b,glow:TL_C,blur:14});pill('先頭8けた＝TAC',(x0+x1)/2,120,TL_C,{size:22,a:b,w:900})}
  // 割り当ての鎖
  const e=[seg(u,9.6,10.4),seg(u,10.8,11.6),seg(u,12,12.8)];
  K.node(230,500,300,78,'GSMA',{icon:'globe',col:GOLD,sub:'TAC全体を管理',a:e[0]});
  K.node(640,500,300,78,'認証機関・団体',{icon:'office',col:TL_C,sub:'Reporting Body',a:e[1]});
  K.node(1050,500,300,78,'機種ごと',{icon:'tcu',col:BLUE,sub:'型式・派生の単位',a:e[2]});
  K.link([[380,500],[490,500]],GOLD,{k:e[1],arrow:1,a:e[1]});K.link([[790,500],[900,500]],TL_C,{k:e[2],arrow:1,a:e[2]});
  pill('を通じて',435,462,GOLD,{size:16,a:e[1]});pill('割り当てる',845,462,TL_C,{size:16,a:e[2]});
},'cool');
cap(.4,5.2,'IMEIの先頭8けたが、TAC。型式の番号だ。');cap(5.4,9.4,'先頭2桁のRBIは、割り当てた団体を示す。');cap(9.6,14.8,'GSMAが全体を管理し、団体を通じて機種ごとに割り当てる。');ev(.9,'tick');ev(2.9,'tick');ev(4.9,'tick');ev(8.1,'ding');

// ===== 4 同じTAC＝同じ型式 =====
scene(13,'同じTACは同じ型式',TAG,(u,d,t)=>{K.bg('grid',t);
  const z=seg(u,8.4,9);
  K.zone(50,110,660,400,'同じTACの機器',z>0?RED:TL_C,{a:seg(u,.2,.8)});
  [['個体A',190],['個体B',380],['個体C',570]].forEach((n,i)=>{const e=seg(u,.6+i*.4,1.4+i*.4);
    tl_chip(n[1],215,'00123456',TL_C,e,170);
    K.tcu(n[1],330,{s:1.15,a:e,label:n[0],sub:'SNRは別'});
    if(z>0)K.warn(n[1]+52,276,{s:.55,a:z});
  });
  const e1=seg(u,3.4,4.2);
  K.link([[710,300],[830,300]],TL_C,{dim:1,a:e1});pill('TACで引く',770,264,TL_C,{size:16,a:e1});
  K.db(930,300,{s:1.2,a:e1,label:'IMEIのDB',sub:'GSMAが管理'});
  const e2=seg(u,5,5.8);
  if(e2>0){rr(800,420,260,130,14,{fill:'rgba(8,16,30,.94)',stroke:TL_C,lw:2.5,a:e2,glow:TL_C,blur:10});['機種名','製造者','対応するバンド'].forEach((s,i)=>txt(s,930,452+i*38,20,INK,{w:700,a:e2}))}
  txt('利用条件は、提供元の規約による',930,590,16,DIM,{w:600,a:e2});
  const f=seg(u,9.4,10.2);if(f>0){rr(80,560,600,70,35,{fill:'rgba(6,12,24,.95)',stroke:RED,lw:3,a:f,glow:RED,blur:20});txt('TAC単位でまとめると、機種の不具合が見える',380,596,24,INK,{w:800,a:f})}
  tl_ex('架空の1件の例',seg(u,8.4,9));
},'tense');
cap(.4,4.8,'同じTACの機器は、同じ型式。個体はSNRで見分ける。');cap(5,8.6,'TACから、機種名や製造者などが引ける。');cap(8.8,12.8,'障害は、TAC単位でまとめると見つけやすい。');ev(1.5,'tick');ev(5,'ping');ev(8.5,'alarm');

// ===== 5 IMEIは、モジュールの番号 =====
scene(14,'IMEIはモジュールの番号',TAG,(u,d,t)=>{K.bg('night',t,{dim:.25,ground:false});
  const a=seg(u,.2,.9);
  car(250,350,{a});
  const vs=seg(u,7,7.8);
  pill(vs>0.5?'VIN：同じ':'VIN：車両そのもの',250,170,vs>0.5?GREEN:GOLD,{size:20,a});if(vs>0.5)check(385,170,24,GREEN,vs);
  const oldA=seg(u,.6,1.2)*(1-seg(u,5.4,6.2)),newA=seg(u,6.2,7);
  K.link([[420,310],[570,260]],DIM,{dim:1,a});
  K.tcu(700,250,{s:1.2,a:oldA,label:'モジュール①'});K.tcu(700,250,{s:1.2,a:newA,label:'モジュール②'});
  K.burst(700,250,seg(u,6.4,7.2),GREEN,{r:70});
  const ic=seg(u,2.2,3);
  tl_chip(940,230,'IMEI',TL_C,ic,150);txt('モジュールの番号',940,274,18,INK,{w:700,a:ic});
  K.link([[780,250],[860,230]],TL_C,{dim:1,a:ic});
  const v=seg(u,7,7.8);
  if(v>0){pill('IMEI：変わる',940,330,GOLD,{size:19,a:v});}
  const c1=seg(u,9.4,10.2),c2=seg(u,11,11.8);
  if(c1>0){rr(60,440,570,150,16,{fill:'rgba(8,16,30,.94)',stroke:GREEN,lw:3,a:c1,glow:GREEN,blur:14});check(110,500,28,GREEN,c1);txt('VINを軸にする',365,480,26,GREEN,{w:900,a:c1});txt('旧モジュールの履歴を引き継げる',365,530,20,INK,{w:700,a:c1})}
  if(c2>0){rr(650,440,570,150,16,{fill:'rgba(8,16,30,.94)',stroke:RED,lw:3,a:c2,glow:RED,blur:14});K.cross(700,500,28,RED,c2);txt('IMEIをVINの代わりにする',945,480,26,RED,{w:900,a:c2});txt('修理や部品交換で、履歴が途切れる',945,530,20,INK,{w:700,a:c2})}
},'cool');
cap(.4,5,'車のIMEIは、機器本体ではなく、載せたモジュールの番号。');cap(5.2,9.4,'モジュールを替えれば、車が同じでもIMEIは変わる。');cap(9.6,13.6,'IMEIをVINの代わりにすると、履歴が途切れる。');ev(2.3,'tick');ev(6.4,'ok');ev(9.5,'ok');ev(11.1,'no');

// ===== 6 機器台帳：履歴で持つ =====
const TL_COLS=[{label:'VIN',w:120,mono:true},{label:'IMEI',w:200,mono:true},{label:'ICCID',w:120,mono:true},{label:'IMSI',w:120,mono:true},{label:'MSISDN',w:140,mono:true},{label:'開始',w:140,al:'c'},{label:'終了',w:140,al:'c'}];
scene(15,'機器台帳',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.3});
  const T=K.table(165,230,{cols:TL_COLS,rows:[['車両A','モジュール①','SIM①','加入者①','電話番号①','導入の日','—']],k:seg(u,1.2,2.2),rowH:60,size:19,col:TL_C});
  const e1=seg(u,2.6,3.4),e2=seg(u,4.6,5.4);
  const xa=T.colX(0)-6,xb=T.colX(4)+T.colW(4)+6,xc=T.colX(5)-6,xd=T.colX(6)+T.colW(6)+6;
  if(e1>0){line(xa,205,xb,205,TL_C,3,{a:e1});line(xa,205,xa,215,TL_C,3,{a:e1});line(xb,205,xb,215,TL_C,3,{a:e1});pill('五つの番号を結ぶ',(xa+xb)/2,172,TL_C,{size:21,a:e1})}
  if(e2>0){line(xc,205,xd,205,GOLD,3,{a:e2});line(xc,205,xc,215,GOLD,3,{a:e2});line(xd,205,xd,215,GOLD,3,{a:e2});pill('有効期間',(xc+xd)/2,172,GOLD,{size:21,a:e2})}
  const g=seg(u,6.6,7.4);
  if(g>0){txt('1行は、上書きする「いまの対応」ではなく、',640,390,22,INK,{w:700,a:g});txt('開始と終了のある、履歴の1行。',640,426,26,GOLD,{w:900,a:g})}
  const q=seg(u,9.4,10.2);
  if(q>0){K.clock(250,570,{s:1.2,a:q,h:10.5});rr(380,525,640,90,16,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:3,a:q,glow:GREEN,blur:14});txt('その日、その車両は',700,555,22,INK,{w:700,a:q});txt('どのIMEIと、どのSIMだったか？',700,591,24,GREEN,{w:900,a:q})}
  tl_ex('表の値は説明用の記号',seg(u,1.2,2));
},'warm');
cap(.4,5.8,'台帳は、VIN、IMEI、ICCID、IMSI、MSISDNを結ぶ。');cap(6,10.4,'現在の対応を上書きせず、有効期間つきの履歴にする。');cap(10.6,14.6,'後から、その日の対応を再現できるからだ。');ev(1.3,'tick');ev(2.7,'tick');ev(4.7,'tick');ev(9.6,'ding');

// ===== 7 交換の日：台帳が書きかわる =====
scene(16,'交換の日の台帳',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.3});
  const cl=u>=3.4,two=seg(u,3.4,4.4);
  const hl=u>=6?[[1,0,GREEN],[1,1,GOLD],[1,2,GREEN],[1,3,GREEN],[1,4,GREEN]]:[];
  const rows=[['車両A','モジュール①','SIM①','加入者①','電話番号①','導入の日',cl?{s:'交換の日',col:GOLD}:'—'],['車両A','モジュール②','SIM①','加入者①','電話番号①','交換の日','—']];
  const T=K.table(165,170,{cols:TL_COLS,rows,k:1+two,rowH:64,size:19,col:TL_C,hl});
  tl_ex('表の値は説明用の記号',1);
  const n1=seg(u,1.6,2.4)*(1-seg(u,3.4,4));if(n1>0)tl_note('いまの対応（1行目）',640,430,420,TL_C,n1);
  const n2=seg(u,3.4,4.2)*(1-seg(u,5.4,6));if(n2>0)tl_note('旧い行を閉じて、新しい行を開く',640,430,520,GOLD,n2);
  const rp=seg(u,10.6,11.2);
  if(rp>0){pill('退役',T.colX(1)+T.colW(1)-30,T.rowY(0),DIM,{size:14,a:rp})}
  const sp=seg(u,6.2,6.8)*(1-seg(u,10.2,10.8));
  if(sp>0){K.spot(T.colX(1)+T.colW(1)/2,T.rowY(1),150,.7*sp);pill('ここだけ変わる',T.colX(1)+T.colW(1)/2,T.rowY(1)+58,GOLD,{size:20,a:sp,w:900})}
  const lg=seg(u,10.8,11.6);
  if(lg>0){circ(300,470,10,GOLD,{a:lg});txt('変わる',335,470,20,INK,{w:700,al:'left',a:lg});circ(470,470,10,GREEN,{a:lg});txt('同じ',505,470,20,INK,{w:700,al:'left',a:lg});
    tl_note('ICCID・IMSI・MSISDNの対応は、新しいIMEIへ付け替える',640,570,900,GREEN,seg(u,11.6,12.4),21);txt('値そのものは同じ',640,624,19,DIM,{w:600,a:seg(u,12.4,13)})}
},'cool');
cap(.4,4.6,'交換の日に、旧い行を閉じて、新しい行を開く。');cap(4.8,10.4,'変わるのはIMEI。VINと、SIMの番号は同じまま。');cap(10.6,15.6,'旧いIMEIは「退役」として、履歴に残る。');ev(3.5,'tick');ev(4.5,'whoosh');ev(6.4,'ping');

// ===== 8 どの欄が変わるか =====
const TL_IDS=['VIN','IMEI','IMEISV','EID','ICCID','IMSI','MSISDN'];
const TL_OPS=['モジュール交換（SIM／eUICCを移す）','モジュール交換（一体型eUICC）','SIM交換（モジュールは同じ）','eSIMプロファイル切替','FW更新'];
// c=変わる s=同じ q=要確認
const TL_M=['sccssss','scccccq','sssqccq','ssssccq','ssqssss'];
const TL_SYM={c:['▲','変わる',GOLD],s:['●','同じ',GREEN],q:['？','要確認',BLUE]};
const TL_R=[1,5.6,10.4,12.2,14.8];
scene(19,'どの欄が変わるか',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.1});
  const X0=70,LW=300,CW=110,YH=165,Y0=205,RH=76;
  txt('操作のあとで、どの欄が変わるか',70,100,28,TL_C,{w:900,al:'left',a:seg(u,.2,.8)});
  rr(X0-10,YH-26,LW+CW*7+20,RH*5+66,16,{fill:'rgba(8,16,30,.78)',stroke:TL_C,lw:2,a:seg(u,.2,.8)});
  TL_IDS.forEach((s,i)=>txt(s,X0+LW+CW*i+CW/2,YH,18,TL_C,{w:900,a:seg(u,.4,1)}));
  const cur=tl_idx(u,TL_R);
  TL_OPS.forEach((o,r)=>{const e=seg(u,TL_R[r],TL_R[r]+.6);if(e<=0)return;const py=Y0+r*RH+RH/2,act=cur===r,al=act?1:.5;
    if(act)rr(X0,py-RH/2+4,LW+CW*7,RH-8,12,{fill:'rgba(92,195,199,.10)',stroke:TL_C,lw:2.5,a:e,glow:TL_C,blur:10});
    K.fit(o,X0+16,py,LW-30,19,INK,{w:700,al:'left',a:e*al,min:15});
    TL_M[r].split('').forEach((c,i)=>{const sy=TL_SYM[c],px=X0+LW+CW*i+CW/2,pop=seg(u,TL_R[r]+.3+i*.07,TL_R[r]+.7+i*.07);
      txt(sy[0],px,py-9,26+6*(1-pop),sy[2],{w:900,a:pop*al});txt(sy[1],px,py+19,15,sy[2],{w:700,a:pop*al})});
  });
  const L=seg(u,1.2,1.8);
  txt('？ 要確認：契約・事業者・製造者の運用で分かれる',640,640,19,INK,{w:700,a:L});
  const fw=seg(u,16,16.8);
  if(fw>0){const px=X0+LW+CW*1,y0=Y0+2*RH+8,y1=Y0+5*RH-8;rr(px+6,y0,CW-12,y1-y0,12,{stroke:GREEN,lw:3.5,a:fw,glow:GREEN,blur:14});
    pill('IMEIは、変わってはならない',930,100,GREEN,{size:21,a:fw,w:900})}
  tl_ex('「変わる」のIMSIは、通常は新しい加入情報になるという一般則',seg(u,5,5.8));
},'cool');
cap(.4,5.4,'まず、SIMを移す交換。変わるのはIMEIとIMEISV。');cap(5.6,10.2,'一体型なら、EID・ICCID・IMSIも変わる。');cap(10.4,14.8,'SIM交換やプロファイル切替では、IMEIは同じ。');cap(15,19,'FW更新でも、IMEIは変わってはならない。');ev(1.3,'tick');ev(5.7,'tick');ev(10.5,'tick');ev(12.3,'tick');ev(14.9,'tick');ev(16.2,'ok');

// ===== 9 IMEIロック =====
scene(17,'IMEIロック',TAG,(u,d,t)=>{K.bg('room',t,{dim:.35});
  const a=seg(u,.2,.9);
  const bad=seg(u,6.4,7)*(1-seg(u,10.2,10.8)),good=seg(u,10.6,11.4);
  const oldA=1-seg(u,5.6,6.2),newA=seg(u,6.2,7);
  K.node(640,150,380,78,'ロックの台帳',{icon:'db',col:GOLD,sub:'回線管理の機能',a:seg(u,1.4,2.2),led:good>0?GREEN:(bad>0?RED:GOLD)});
  const pr=seg(u,2.4,3.2);
  if(pr>0){const s=good>0?'SIM① ＝ モジュール②':'SIM① ＝ モジュール①';pill(s,640,250,good>0?GREEN:GOLD,{size:22,a:pr,w:900})}
  const nt=seg(u,3.4,4.2)*(1-seg(u,5.6,6.2));if(nt>0)tl_note('最初に使われたIMEIを記録、または事前に登録',640,340,640,GOLD,nt,20);
  K.sim(330,470,{s:1.1,a,on:1,label:'SIM①'});
  K.tcu(760,470,{s:1.2,a:oldA*a,label:'モジュール①'});K.tcu(760,470,{s:1.2,a:newA,label:'モジュール②'});
  const lc=bad>0?RED:(good>0?GREEN:GOLD);
  K.link([[400,470],[690,470]],lc,{dim:bad>0?1:0,lw:3,a:a});
  lockIcon(545,470,34,lc,a);
  if(bad>0)K.cross(545,430,22,RED,bad);
  if(good>0){check(545,420,26,GREEN,good);K.burst(545,470,seg(u,10.8,11.6),GREEN,{r:60})}
  K.burst(760,470,seg(u,6.4,7.2),GOLD,{r:70});
  K.bell(1060,450,{s:1.3,col:RED,a:bad,ring:bad,t});
  pill('不一致',1060,540,RED,{size:20,a:bad});
  const f=seg(u,7.6,8.4)*(1-seg(u,10.2,10.8));if(f>0)tl_note('正規の交換でも、不一致として出る',640,620,640,RED,f,21);
  const g=seg(u,11.6,12.4);if(g>0)tl_note('手順に「ロックの付け替え」を入れる',640,620,640,GREEN,g*(1-seg(u,13.8,14.4)),21);
  const h=seg(u,14,14.8);if(h>0)tl_note('IMEIは書き換えられる場合も。万能ではなく、手掛かり',640,620,820,GOLD,h,21);
},'tense');
cap(.4,5,'SIMとIMEIの組を固定する、IMEIロックがある。');cap(5.2,9.4,'IMEIが違うと、SIMの抜き取りを疑って検知する。');cap(9.6,13,'正規の交換でも出る。付け替えが要る。');cap(13.2,16.9,'ただし万能ではなく、気づくための手掛かり。');ev(2.5,'tick');ev(6.4,'alarm');ev(10.8,'ok');ev(14,'tick');

// ===== 10 ログ共有のマスキング =====
scene(13,'ログ共有のマスキング',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.25});
  const z=ease(seg(u,6.6,7.8))*(1-ease(seg(u,11,12)));
  K.camTo(z,[640,360,1],[640,440,1.4],()=>{
    K.digits(640,215,TL_IMEI,[{n:8,label:'TAC',sub:'型式',col:TL_C},{n:6,label:'SNR',sub:'個体',col:BLUE},{n:1,label:'CD',col:RED}],{cell:50,gap:16,k:tl_k(u,[.6,1.6,2.4],1),a:1-z});
    const m=seg(u,4,5);
    const D2=K.digits(640,470,TL_IMEI,[{n:8,label:'TAC',sub:'残す',col:GREEN},{n:6,label:'SNR',sub:'伏せる',col:RED},{n:1,label:'CD',sub:'伏せる',col:RED}],{cell:50,gap:16,k:3*seg(u,3.4,4.4),mask:u>=5?[8,9,10,11,12,13,14]:[]});
  });
  txt('元のIMEI（教材用の架空値）',640,120,22,INK,{w:700,a:seg(u,.3,.9)*(1-z)});
  const s=seg(u,3,3.8);
  K.shield(120,350,{s:.8,a:s*(1-z),mark:'lock',col:GREEN,label:'マスキング'});
  txt('社外へ共有するログ',640,360,22,GREEN,{w:900,a:s*(1-z)});
  const f=seg(u,8.2,9);if(f>0)K.mtxt('00123456-******-*',640,640,32,GOLD,{a:f*(1-seg(u,11,11.6)),glow:GOLD,blur:12});
  const g=seg(u,9.2,10)*(1-seg(u,11,11.6));if(g>0)txt('（TACのみ残す）',640,680,18,DIM,{w:600,a:g});
  const h=seg(u,11.6,12.4);if(h>0)tl_note('TACが残れば、機種の切り分けはできる',640,620,760,GREEN,h);
},'cool');
cap(.4,4.8,'ログを社外に共有するときは、IMEIをマスキングする。');cap(5,9,'TACは残して、SNRを伏せる。CDもいっしょに。');cap(9.2,12.8,'TACが残れば、機種の切り分けはできる。');ev(.7,'tick');ev(4.4,'whoosh');ev(8.4,'ding');

// ===== 11 実務例：警告の判断 =====
const TL_TR=K.tree({nodes:[{id:'q',kind:'q',label:['警告の日に','IMEIが変わった？'],x:640,y:170,w:320,col:GOLD},
  {id:'a1',kind:'a',label:'付け替え漏れ',sub:'正規の交換だった',x:300,y:420,col:GREEN,w:320},{id:'a2',kind:'a',label:'SIMの移動を疑う',sub:'他の機器に入った？',x:980,y:420,col:RED,w:320}],
  edges:[{from:'q',to:'a1',label:'はい'},{from:'q',to:'a2',label:'いいえ'}]});
scene(14,'実務例：警告の判断',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.3});
  K.doc(120,150,{s:.8,a:seg(u,.2,.8),label:'台帳の履歴',lines:3});
  const w=u>=9.4?['q','a2']:(u>=5.4?['q','a1']:['q']);
  TL_TR.draw(u,1,{path:w,k:1});
  K.burst(300,420,seg(u,5.6,6.4),GREEN,{r:70});K.burst(980,420,seg(u,9.6,10.4),RED,{r:70});
  const f=seg(u,11.4,12.2);if(f>0){rr(240,580,800,64,32,{fill:'rgba(6,12,24,.95)',stroke:GREEN,lw:3,a:f,glow:GREEN,blur:18});txt('履歴つきの台帳なら、数分で判断できる',640,613,26,GREEN,{w:900,a:f})}
  tl_ex('架空の1件の例',seg(u,5.4,6));
},'tense');
cap(.4,5,'警告が出たら、台帳の履歴を開く。');cap(5.2,9.8,'警告の日にIMEIが新しくなっていれば、付け替え漏れ。');cap(10,13.8,'切り替わっていなければ、SIMの移動を疑う。');ev(1,'tick');ev(5.6,'ok');ev(9.6,'no');ev(11.5,'ding');

// ===== 12 認証と量産準備 =====
scene(13,'認証とTACの確認',TAG,(u,d,t)=>{K.bg('factory',t,{dim:.35});
  K.steps(640,200,1100,[{label:'型式の確定'},{label:'認証',sub:'GCF・PTCRBなど'},{label:'TACの取得'},{label:'量産'}],seg(u,.8,5)*4,{t});
  const p=seg(u,5.4,6.2);if(p>0)pill('必要な認証・順序・期間は、枠組み・地域・事業者で違う',640,320,DIM,{size:18,a:p});
  const e=seg(u,7.4,8.2);
  K.tcu(260,500,{s:1.2,a:e,label:'モジュール'});tl_chip(260,430,'TAC',TL_C,e,110);
  K.node(920,500,320,80,'許可対象',{icon:'shield',col:GREEN,sub:'事業者側の扱い',a:e});
  K.link([[360,500],[740,500]],TL_C,{dim:1,a:e});pill('入っている？',550,466,GOLD,{size:19,a:e});
  const c=seg(u,9.6,10.4);if(c>0){check(550,535,34,GREEN,c);K.burst(550,535,seg(u,9.8,10.6),GREEN,{r:60});pill('量産の前に確認',550,590,GREEN,{size:19,a:c})}
},'cool');
cap(.4,5,'型式の確定、認証、TACの取得、そして量産の順。');cap(5.2,9.2,'GCFやPTCRBなどの認証。期間は枠組みで違う。');cap(9.4,12.9,'量産の前に、TACが許可対象か確かめる。');ev(1.5,'tick');ev(3,'tick');ev(4.5,'tick');ev(9.8,'ok');

// ===== 13 まとめ =====
scene(9,'まとめ',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['同じTACは、同じ型式','IMEIは、モジュールの番号','台帳は、交換のたびに行を閉じて開く','ロックは付け替え。ログはSNRを伏せる'],{col:TL_C,t0:.8,step:1.6});
},'bright');
cap(.4,5.2,'同じTACは同じ型式。IMEIはモジュールの番号。');cap(5.4,8.9,'台帳は履歴で持つ。ロックは付け替える。');

// ===== 14 しめ =====
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'番号は台帳で結び、履歴で残す。','TACと機器台帳'),'bright');
cap(.8,6.5,'番号は台帳で結んで、履歴で残す。');ev(2,'big');
