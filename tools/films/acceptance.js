// 量産・変更・復旧の点検 — チェックリストで確かめる（路線9 クルマとIoT。通信の講義室 CHAPTER 50）
// 筋：1 つの設定（APN の設定）を、量産で固定し、変え、戻す。点検の行が、どの事故に気づく手がかりになるかを 1 行ずつ結ぶ。
const saC='#C5DD6A';
const TAG=['ACCEPTANCE',saC];
function saNote(s,a=1){txt(s||'架空の 1 件の例',1244,702,14,DIM,{al:'right',w:700,a})}
function saHead(n,s,sub,gate,a=1){K.badge(String(n),66,48,saC,{r:22,fill:1,a});txt(s,102,46,28,INK,{al:'left',w:900,a});if(sub)txt(sub,102,78,16,DIM,{al:'left',w:700,a});if(gate)pill(gate,1010,52,saC,{size:20,a})}
// 事故の札（左）と点検の行（右）を、1 行ずつ結ぶ
function saRows(u,rows,t0,step,o={}){
  const PX=330,CX=660,CY=290,CW=570,RH=rows.length>2?110:130,n=rows.length;
  txt('起こりうる事故（例）',PX,262,18,RED,{w:800,a:seg(u,t0-.4,t0+.2)});
  txt('点検の行',CX+8,262,18,saC,{w:800,al:'left',a:seg(u,t0-.4,t0+.2)});
  let k=0;rows.forEach((r,i)=>{k+=seg(u,t0+i*step+1.4,t0+i*step+2)});
  K.checklist(CX,CY,CW,rows.map(r=>r.row),k,{rowH:RH,col:saC});
  rows.forEach((r,i)=>{
    const s=t0+i*step,y=CY+i*RH+RH/2,pa=seg(u,s,s+.6),done=seg(u,s+2,s+2.5);
    const w=tw(r.acc,19,700)+26,rx=PX+w/2+6,sh=pa*(1-done)*Math.sin(u*40)*2;
    if(done>0){const lk=seg(u,s+2,s+2.7);K.link([[rx,y],[CX-6,y]],saC,{k:lk,flow:u,a:.9});
      K.shield((rx+CX)/2,y-4,{s:.5,mark:'check',a:seg(u,s+2.5,s+3)});K.burst((rx+CX)/2,y-4,seg(u,s+2.5,s+3.2),saC)}
    pill(r.acc,PX+sh,y,done>.5?GREEN:RED,{size:19,a:pa,glow:done>.5?null:RED});
    if(pa>0&&done<.5)K.warn(PX-w/2-24,y,{s:.35,a:pa});
    if(done>.5)txt('気づける',PX,y+30,15,GREEN,{w:700,a:done});
  });
}
function saCard(px,py,w,h,col,a=1){rr(px-w/2,py-h/2,w,h,16,{fill:'rgba(10,20,40,.86)',stroke:col,lw:2.5,a})}

// 1. 題 ----------------------------------------------------------------
scene(7,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const a=seg(u,.4,1.4);
  title('量産・変更・復旧の点検','チェックリストで確かめる',a,{y:230,size:64,k:'設定を 1 つ追って、表の行を結ぶ',kc:saC});
  K.checklist(470,430,340,['量産を始める','設定を変える','こわれたら戻す'],seg(u,2,5)*3,{rowH:50,col:saC,a:seg(u,1.6,2.2)});
},'bright');
cap(.5,6.5,'量産、変更、復旧。点検の表で、確かめる。');ev(.6,'ding');ev(2.6,'tick');ev(3.6,'tick');ev(4.6,'tick');

// 2. つかみ ------------------------------------------------------------
scene(13,'だれの、どの証拠で？',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.3});
  K.tcu(200,420,{s:1.3,label:'クルマの通信ユニット',a:seg(u,.3,.9)});
  K.gear(200,300,{s:.7,rot:t*.8,a:seg(u,.5,1)});
  const B=[['確認したはず',200],['たぶん大丈夫',340],['前にやった',480]];
  B.forEach((b,i)=>{const a=seg(u,1+i*.7,1.6+i*.7)*(1-seg(u,6.4,7.2));
    K.operator(430,b[1],{s:.8,a});pill(b[0],650,b[1],GOLD2,{size:22,a,tc:INK})});
  pill('だれの？',950,230,GOLD,{size:26,a:seg(u,6.8,7.4)});
  pill('どの証拠で？',950,320,GOLD,{size:26,a:seg(u,7.6,8.2)});
  K.doc(950,470,{s:1.2,lines:5,label:'引き継げる判定',col:saC,a:seg(u,8.6,9.4)});
  K.burst(950,470,seg(u,9.2,9.9),saC);
  txt('個人の記憶から、引き継げる判定へ',640,650,24,saC,{w:800,a:seg(u,10,10.8)});
  saNote();
},'tense');
cap(.5,6.4,'設定を確かめた。でも、だれの、どの証拠で？');
cap(6.8,12.6,'個人の記憶ではなく、引き継げる判定にする。');
ev(1.6,'blip');ev(2.3,'blip');ev(3,'blip');ev(7,'tick');ev(8,'tick');ev(9.4,'ok');

// 3. 3 つの場面（ゲート表） ----------------------------------------------
scene(14,'六つの節目のうち、三つに注目',TAG,(u,d,t)=>{
  K.bg('paper',t);
  txt('節目ごとに、判定に必要なものがある',640,56,30,INK,{w:900,a:seg(u,0,.7)});
  const T=K.table(80,100,{cols:[{label:'ゲート',w:170},{label:'判定に必要なもの',w:700}],
    rows:[['設計完了','ICD、責任表、適用規格版、TARA、未決一覧、サービス成功定義'],['試作接続','鍵/番号/台帳の照合、登録、データ、SMS、音声/eCallの証拠'],['量産承認','量産工程、版固定、国別結果、障害・復旧、セキュリティ残課題承認'],['運用開始','監視、連絡網、課金照合、鍵/証明書更新、利用者支援'],['変更承認','変更影響、互換性、試験結果、段階展開、rollback/復旧条件'],['終了・交換','権限/資格情報失効、データ、SIM契約、profile、台帳、最終請求']],
    k:seg(u,.8,4.5)*6,rowH:62,size:17,col:saC,hl:u>5?[[2,-1,saC],[4,-1,GOLD]]:[]});
  pill('① 量産を始める',1085,T.rowY(2),saC,{size:19,a:seg(u,6,6.6)});
  pill('② 設定を変える',1085,T.rowY(4)-18,GOLD,{size:19,a:seg(u,8,8.6)});
  pill('③ 戻す',1085,T.rowY(4)+22,GOLD,{size:19,a:seg(u,10,10.6)});
  txt('戻すときは、変更承認の「rollback/復旧条件」',640,640,21,GOLD,{w:700,a:seg(u,10.6,11.4)});
  saNote('表は本文の六つの節目');
},'cool');
cap(.5,6.4,'本文の表には、六つの節目がある。');
cap(6.8,13.4,'始めるとき、変えるとき、戻すときに注目する。');
for(let i=0;i<6;i++)ev(1+i*.6,'tick');ev(6.2,'ok');ev(8.2,'ok');ev(10.2,'ok');

// 4. 試験の軸 -----------------------------------------------------------
scene(15,'組合せは、膨大になる',TAG,(u,d,t)=>{
  K.bg('grid',t);
  txt('試験の軸',290,100,26,saC,{w:900,a:seg(u,0,.6)});
  const AX=['市場／MNO','home／roaming','RAT','TCU／FW','profile','電源状態','正常／異常','サービス'];
  AX.forEach((s,i)=>pill(s,170+(i%2)*240,170+Math.floor(i/2)*84,[TEAL,GOLD,BLUE,GREEN][Math.floor(i/2)],{size:19,a:seg(u,.4+i*.3,.9+i*.3)}));
  const C=9,R=6,X0=700,Y0=190,G=50;
  const sel=new Set(['0,0','0,8','5,0','5,8','2,4','0,4','5,4','3,0','3,8']),miss=new Set(['1,2','2,6','4,3','4,7']);
  const kk=seg(u,3.5,8)*C*R;
  for(let r=0;r<R;r++)for(let c=0;c<C;c++){const i=r*C+c,a=clamp(kk-i),key=r+','+c,px=X0+c*G,py=Y0+r*G;
    const lit=sel.has(key)?seg(u,9.5,10.2):0;
    circ(px,py,13,lit>0?GOLD:DIM,{stroke:lit<=0,lw:2,a:a*(lit>0?1:(u>9.5?.45:1))});
    if(lit>0)circ(px,py,9,GOLD,{a:lit,glow:GOLD,blur:14});
    if(miss.has(key)){const m=seg(u,12,12.8);if(m>0){circ(px,py,19,RED,{stroke:true,lw:2.5,a:m});txt('未',px,py+1,15,RED,{w:800,a:m})}}}
  pill('すべての組合せ：膨大',X0+C*G/2-25,140,GOLD,{size:20,a:seg(u,3.2,3.9)*(1-seg(u,9,9.6))});
  pill('代表と境界を選ぶ',X0+C*G/2-25,140,GOLD,{size:20,a:seg(u,9.6,10.2)});
  pill('未試験は、未試験と書く',X0+C*G/2-25,540,RED,{size:20,a:seg(u,12.4,13.2)});
  txt('規格適合・MNO承認・実車統合・事業受入は、別の判定',640,640,19,DIM,{w:600,a:seg(u,13.2,14)});
  saNote('図は説明用のイメージ');
},'cool');
cap(.5,6.6,'試験の軸は多く、全部の組合せは膨大になる。');
cap(7,14.4,'代表と境界を選び、未試験の組合せは書き残す。');
for(let i=0;i<8;i++)ev(.6+i*.3,'blip');ev(9.8,'ok');ev(12.2,'no');

// 5. 設定の一生 ---------------------------------------------------------
scene(13,'1 つの設定の一生',TAG,(u,d,t)=>{
  K.bg('grid',t);
  txt('追うのは、通信ユニットの「APN の設定」1 つ',640,70,28,INK,{w:900,a:seg(u,0,.7)});
  const cur=seg(u,1.2,10)*3;
  K.steps(640,330,1000,[{label:['量産を','始める'],sub:'量産承認'},{label:['設定を','変える'],sub:'変更承認'},{label:['こわれたら','戻す'],sub:'復旧条件'}],cur,{t});
  const tx=300+Math.min(2,cur)*340+(cur>2?340*(cur-2):0);
  K.doc(Math.min(1000,300+Math.min(cur,2.99)*340*.98),180,{s:.7,lines:3,label:'APN の設定',col:saC,a:seg(u,.8,1.4)});
  pill('版固定・国別結果',300,500,saC,{size:20,a:seg(u,3,3.6)});
  pill('変更影響・互換性・試験結果',640,500,GOLD,{size:20,a:seg(u,6,6.6)});
  pill('rollback/復旧条件',980,500,GOLD,{size:20,a:seg(u,8.8,9.4)});
  txt('節目ごとに、見る行がちがう',640,610,24,saC,{w:800,a:seg(u,10.2,11)});
  saNote('設定の例は説明用');
},'cool');
cap(.5,6.4,'ここでは、設定を一つ追う。量産、変更、戻す。');
cap(6.8,12.6,'節目ごとに、点検の行がちがう。');
ev(2.8,'tick');ev(5.8,'tick');ev(8.6,'tick');

// 6. 量産 ---------------------------------------------------------------
scene(14,'① 量産を始める',TAG,(u,d,t)=>{
  K.bg('factory',t,{dim:.35});
  saHead(1,'量産を始める','設定を固定して、工場から出す','量産承認');
  [200,340,480].forEach((px,i)=>K.tcu(px,170,{s:.7,a:seg(u,.4+i*.3,1+i*.3),label:i==0?'量産の通信ユニット':undefined}));
  K.gear(700,170,{s:.7,rot:t*.9,a:seg(u,1,1.6)});
  saRows(u,[{row:'band・antenna・量産FWを固定',acc:'試した物と出す物がずれる'},{row:'量産試験鍵・debug口を整理',acc:'試験用の鍵や口が残る'},{row:'国別受入と未試験の組合せを記録',acc:'未試験の組合せが、見えなくなる'}],1.8,3.2);
  saNote();
},'cool');
cap(.5,6.6,'量産を始める。まず、版を固定する。');
cap(7,13.4,'試験用の鍵や、未試験の組合せも点検する。');
ev(2.4,'blip');ev(3.4,'ok');ev(6,'blip');ev(7,'ok');ev(9.6,'blip');ev(10.6,'ok');

// 7. 変更① -------------------------------------------------------------
scene(14,'② 設定を 1 つ変える',TAG,(u,d,t)=>{
  K.bg('grid',t);
  saHead(2,'設定を 1 つ変える','APN の設定を、旧から新へ','変更承認');
  K.doc(190,165,{s:.7,lines:3,label:'設定（旧）',a:seg(u,.4,1)});
  arrow(260,160,380,160,GOLD,{lw:3,a:seg(u,1,1.6)});
  K.doc(450,165,{s:.7,lines:3,label:'設定（新）',col:saC,a:seg(u,1.4,2)});
  K.tcu(720,165,{s:.7,label:'通信ユニット',a:seg(u,.6,1.2)});
  K.gear(870,165,{s:.6,rot:t*.9,a:seg(u,1.4,2)});
  saRows(u,[{row:'APN/DNNとIP型を合意',acc:'設定が、網側とずれる'},{row:'APN設定元と復元を試験',acc:'元に戻せない'},{row:'causeとUTCを含むログを取得',acc:'あとで原因をたどりにくい'}],2,3.1);
  saNote();
},'cool');
cap(.5,6.6,'次は、設定を一つ変える。APN の設定だ。');
cap(7,13.4,'網側との合意、元に戻せること、ログを確かめる。');
ev(1.2,'whoosh');ev(3.6,'ok');ev(7,'ok');ev(10.5,'ok');

// 8. 変更② -------------------------------------------------------------
scene(13,'② 変えたあとの動き',TAG,(u,d,t)=>{
  K.bg('grid',t);
  saHead(2,'変えたあとの動き','受信と、眠りからの復帰','変更承認');
  K.mail(190,165,{s:.8,label:'SMS',dot:u>1.6,a:seg(u,.4,1)});
  K.tcu(450,165,{s:.8,label:'通信ユニット',a:seg(u,.6,1.2)});
  K.battery(710,165,{s:.8,label:'電源',v:1-seg(u,1.5,5)*.7,a:seg(u,.8,1.4)});
  saRows(u,[{row:'SMS受信通知・保存・符号化を試験',acc:'受信したが、記録に残らない'},{row:'電源断・PSM/eDRX・wakeを試験',acc:'眠っている間は、届かないことがある'}],2,3.8);
  saNote();
},'cool');
cap(.5,6.4,'変えたあとの動きも、行で確かめる。');
cap(6.8,12.6,'SMS の保存、電源断と眠りからの復帰。');
ev(2,'blip');ev(4,'ok');ev(7.6,'ok');

// 9. 戻す① --------------------------------------------------------------
scene(14,'③ こわれたら戻す',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.4});
  saHead(3,'こわれたら戻す','更新の中断と、戻す条件','復旧条件');
  K.tcu(130,170,{s:.7,label:'クルマ',a:seg(u,.4,1)});
  txt('更新（イメージ）',560,128,17,DIM,{w:700,a:seg(u,.8,1.4)});
  const p=seg(u,1,3.5)*.62*(1-seg(u,6,8));
  rr(260,150,600,40,10,{stroke:DIM,lw:2.5,a:seg(u,.8,1.4)});
  if(p>0)rr(264,154,592*p,32,7,{fill:'rgba(197,221,106,.8)',glow:saC});
  K.cross(260+600*.62+30,170,22,RED,seg(u,3.6,4.2));
  pill('rollback',560,215,GOLD,{size:17,a:seg(u,5.8,6.4)});
  saRows(u,[{row:'署名OTAと中断復旧を試験',acc:'更新が途中で止まる'},{row:'profile切替と復旧条件を試験',acc:'切り替えて、戻れない'}],2.4,3.8);
  saNote('図は説明用のイメージ');
},'tense');
cap(.5,6.6,'こわれたら、戻す。更新の中断も試験する。');
cap(7,13.4,'戻す条件は、変える前に決めておく。');
ev(3.6,'no');ev(6,'whoosh');ev(4.6,'ok');ev(8.6,'ok');

// 10. 戻す② -------------------------------------------------------------
const saST=K.states({nodes:[{id:'a',label:'変更前',x:300,y:165,w:150,col:BLUE},{id:'b',label:'変更後',x:700,y:165,w:150,col:saC}],edges:[{from:'a',to:'b',label:'段階展開'},{from:'b',to:'a',label:'rollback'}]});
scene(13,'③ 戻す道を持つ',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.4});
  saHead(3,'戻す道を持つ','展開と、元へ戻す道は対','復旧条件');
  saST.draw(u,1,{cur:u<5?'a':'b',from:u<5?'a':'b',to:u<5?'b':'a',k:ease(seg(u,u<5?1.4:5.4,u<5?3:7)),show:seg(u,.4,1.6)*2,t});
  saRows(u,[{row:'監視・backup・復元を試験',acc:'戻す元が、残っていない'},{row:'SOC連絡・封じ込め・復旧を演習',acc:'連絡の手順が、ためされていない'}],2,3.8);
  saNote('状態の図は説明用');
},'tense');
cap(.5,6.4,'展開と、元へ戻す道は、対にして考える。');
cap(6.8,12.6,'バックアップと、連絡の演習も行に入っている。');
ev(2.4,'whoosh');ev(4,'ok');ev(6.6,'whoosh');ev(7.8,'ok');

// 11. 落とし穴：別の判定 -------------------------------------------------
scene(13,'四つは、別々の判定',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.35});
  txt('一つ通っても、ほかは別の判定',640,76,30,INK,{w:900,a:seg(u,0,.7)});
  const D=[['規格適合','shield',GREEN],['MNO承認','cell',TEAL],['実車統合','tcu',BLUE],['事業受入','office',GOLD]];
  D.forEach((c,i)=>{const px=170+i*313,a=seg(u,.6+i*.4,1.2+i*.4),ck=seg(u,3.5+i*2,4.2+i*2);
    saCard(px,330,270,260,ck>0?c[2]:DIM,a);
    K[c[1]](px,300,{s:1.1,a,col:c[2]});
    txt(c[0],px,400,24,INK,{w:800,a});txt('の判定',px,432,17,DIM,{w:600,a});
    if(ck>0){check(px,470,34,c[2],ck);K.burst(px,470,ck,c[2])}
    else pill('別に判定',px,470,DIM,{size:17,a});
  });
  pill('いま通ったのは、1 つだけ',640,600,GOLD,{size:20,a:seg(u,3.6,4.2)*(1-seg(u,5.4,5.8))});
  pill('どれも、別の証拠で閉じる',640,600,GOLD,{size:22,a:seg(u,10.4,11.2)});
  saNote('四つの名前は本文のとおり');
},'tense');
cap(.5,6.4,'規格適合、事業者の承認、実車、事業受入。');
cap(6.8,12.6,'どれも別の判定。一つ通っても、ほかは別だ。');
ev(3.8,'ok');ev(5.8,'ok');ev(7.8,'ok');ev(9.8,'ok');

// 12. 落とし穴：表示率 ---------------------------------------------------
scene(13,'表示率は、承認ではない',TAG,(u,d,t)=>{
  K.bg('paper',t);
  txt('チェックが全部入っても',640,70,30,INK,{w:900,a:seg(u,0,.7)});
  K.gauge(300,380,130,seg(u,1,4.5),'表示率',{val:Math.round(seg(u,1,4.5)*100)+'%',col:saC,a:seg(u,.6,1.2)});
  K.stamp('自己確認の進捗',300,560,saC,seg(u,5,5.6),{size:26,fade:seg(u,12,13)});
  K.checklist(680,190,540,[{label:'品質',sub:'保証する値ではない',ng:1},{label:'法令適合',sub:'保証する値ではない',ng:1},{label:'本番承認',sub:'保証する値ではない',ng:1}],seg(u,6.4,9.4)*3,{rowH:62});
  K.db(790,470,{s:.8,label:'承認済みの台帳',a:seg(u,9.8,10.4)});
  pill('証拠は、自社の承認済み台帳で管理する',930,580,GOLD,{size:20,a:seg(u,10.4,11.2)});
  saNote('数字は説明用のイメージ');
},'tense');
cap(.5,6.4,'表示率は、自己確認の進捗にすぎない。');
cap(6.8,12.6,'品質や承認を保証しない。証拠は台帳で。');
ev(4.6,'ok');ev(5.2,'big');ev(7,'no');ev(8,'no');ev(9,'no');ev(10.2,'ok');

// 13. まとめ ------------------------------------------------------------
scene(9,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.recap(u,['量産・変更・復旧で、点検の表を使う','1 つの設定でも、行ごとに気づく手がかり','代表と境界を選び、未試験は書き残す','表示率は自己確認。承認とは別'],{col:saC});
},'bright');
cap(.5,8.5,'始める、変える、戻す。行ごとに、証拠で確かめる。');

// 14. しめ --------------------------------------------------------------
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'1 行ずつ、証拠で確かめる','量産・変更・復旧の点検'),'bright');
cap(.5,7.5,'設定を一つ変える前に、表の行を見る。');
cap(8,13.5,'引き継げる判定が、あとで効いてくる。');ev(.6,'ding');
