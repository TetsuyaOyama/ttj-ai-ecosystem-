// 企業間のデータ往復 — 受け渡しを、設計する（通信の講義室 第24章）
// 筋：架空の「3 行の注文」が、会社と会社のあいだを往復する。だれが何をいつどの形で渡し、受け手は何を確かめ、合わなければどう戻すか。
const fr_c='#B79CF2';
const TAG=['FILE ROUNDTRIP',fr_c];

// 小さな札を横に並べる（中心 cx、高さ y）。a は札ごとの濃さの配列
function fr_row(items,cx,y,col,a,size){size=size||18;const ws=items.map(s=>tw(s,size,700)+26),gap=16,tot=ws.reduce((p,q)=>p+q,0)+gap*(items.length-1);let px=cx-tot/2;
  items.forEach((s,i)=>{const c=Array.isArray(col)?col[i]:col;pill(s,px+ws[i]/2,y,c,{size,a:a[i]});px+=ws[i]+gap})}
// 注文の 1 行ぶんの札（動く粒）
function fr_tok(px,py,label,col,a){if(a<=0)return;rr(px-34,py-20,68,40,10,{fill:'rgba(8,16,30,.94)',stroke:col,lw:2.5,a,glow:col,blur:10});txt(label,px,py+1,18,col,{w:700,a})}
// 場面の右下の注記
function fr_note(s,a){txt(s,1240,700,14,DIM,{al:'right',a:a??1})}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('paper',t);
  K.office(240,500,{s:1.3,a:seg(u,.2,.8)});K.factory(1040,500,{s:1.3,a:seg(u,.4,1),t});
  K.link([[330,470],[950,470]],fr_c,{k:seg(u,1.4,3),arrow:1});
  K.link([[950,540],[330,540]],GOLD,{k:seg(u,2.2,3.8),arrow:1});
  K.flowDots([[330,470],[950,470]],t,fr_c,{n:6,a:seg(u,3,3.8)});
  K.flowDots([[950,540],[330,540]],t,GOLD2,{n:6,a:seg(u,3.8,4.4)});
  title('企業間のデータ往復','受け渡しを、設計する',seg(u,.4,1.4),{y:210,size:72,k:'通信の講義室 第24章',kc:fr_c})},'cool');
cap(.6,5.8,'会社と会社のあいだで、データは行って、戻ってくる。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ（3 行出して、2 行戻る）
scene(14,'3行出して、2行しか戻らない',TAG,(u,d,t)=>{K.bg('grid',t);
  const o=seg(u,.2,.8);
  K.office(150,340,{s:1.5,label:'発注元',a:o});K.factory(1130,340,{s:1.5,label:'ベンダー',a:o,t});
  K.link([[250,300],[1040,300]],fr_c,{dim:1,a:o});K.link([[1040,390],[250,390]],GOLD,{dim:1,a:o});
  const X0=290;
  for(let i=0;i<3;i++){const XE=1000-i*80;
    const go=seg(u,1+i*.6,3.6+i*.6),back=seg(u,6.6+i*.5,9.2+i*.5);
    if(i<2){
      if(back<=0){fr_tok(X0+(XE-X0)*ease(go),300,'行'+(i+1),fr_c,go>0?1:0)}
      else fr_tok(XE-(XE-X0-i*80)*ease(back),390,'行'+(i+1),GOLD,1)}
    else{
      const dim=1-seg(u,6,7)*.6;fr_tok(X0+(XE-X0)*ease(go),300+seg(u,5.2,6)*70,'行3',RED,go>0?dim:0)}}
  const x3=seg(u,6,6.8);if(x3>0){K.cross(1130,490,40,RED,x3);K.burst(1130,490,x3,RED,{r:50})}
  const q=seg(u,9.6,10.2);if(q>0){pill('どこで、なぜ？',640,460,RED,{size:24,a:q})}
  txt('決めておくこと',640,520,22,DIM,{w:700,a:seg(u,10.4,10.9)});
  fr_row(['だれが','何を','いつ','どの形で'],640,575,[fr_c,GOLD,TEAL,GREEN],[seg(u,10.6,11.1),seg(u,11.2,11.7),seg(u,11.8,12.3),seg(u,12.4,12.9)],24);
  fr_note('架空の 3 行の注文の例',seg(u,1,1.6))},'warm');
cap(.5,6.2,'3行の注文を送ったのに、戻ったのは2行。');
cap(6.6,10,'足りない1行は、どこで、なぜ消えた？');
cap(10.2,13.8,'だれが、何を、いつ、どの形で。先に決めます。');
ev(1.4,'tick');ev(2.6,'tick');ev(6.2,'no');ev(10.6,'ping');

// ============================================================ 3. 4 つの経路を分ける
scene(15,'データの経路は、4つに分ける',TAG,(u,d,t)=>{K.bg('paper',t);
  const FX=160,FY=370;
  const sp=seg(u,4.4,6);   // 分かれる
  const lanes=[
    {y:170,ic:'doc',col:BLUE,ti:'① 発注・仕様',su:'なにを作らせるか'},
    {y:300,ic:'db',col:TEAL,ti:'② 非秘密の台帳',su:'番号や納品の記録'},
    {y:430,ic:'safe',col:GOLD,ti:'③ 秘密のデータ',su:'認証・管理に関するもの'},
    {y:560,ic:'sim',col:GREEN,ti:'④ プロファイル配信',su:'RSP（遠隔の書きこみ）で端末へ'}];
  K.file(FX,FY,{s:1.5,ext:'.dat',label:'1つのファイル',a:seg(u,.3,1)});
  if(sp<1){const m=seg(u,1.6,3)*(1-sp);
    lanes.forEach((l,i)=>rr(FX-30,FY-62+i*17,60,11,4,{fill:l.col,a:m*.9,glow:l.col,blur:8}));
    const st=seg(u,3.2,3.9)*(1-sp);if(st>0){K.stamp('担当もアクセス権も混ざる',FX+20,FY+150,RED,st,{size:24,fade:seg(u,5,5.8)})}}
  lanes.forEach((l,i)=>{const a=seg(u,5+i*.7,5.8+i*.7);
    K.link([[FX+80,FY],[300,FY],[300,l.y],[540,l.y]],l.col,{k:seg(u,4.6+i*.7,5.8+i*.7),arrow:1});
    if(a>0){K[l.ic](620,l.y,Object.assign({s:.8,a,col:l.col},l.ic==='sim'?{kind:'esim'}:{}));
      txt(l.ti,720,l.y-14,24,l.col,{w:900,al:'left',a});txt(l.su,720,l.y+20,18,INK,{al:'left',a})}});
  lanes.forEach((l,i)=>K.flowDots([[FX+80,FY],[300,FY],[300,l.y],[540,l.y]],t,l.col,{n:3,speed:.18,a:seg(u,6.8+i*.4,7.6+i*.4)}));
  pill('経路ごとに、担当者とアクセス権が別',640,650,fr_c,{size:19,a:seg(u,11.4,12.2)});
  },'cool');
cap(.5,5.8,'ぜんぶ一つのファイルにすると、担当者もアクセス権も混ざります。');
cap(6.2,13.4,'発注、非秘密の台帳、秘密のデータ、配信。4つの経路に分けます。');
ev(2.4,'tick');ev(3.4,'no');ev(5.2,'up');ev(7,'tick');ev(8.4,'tick');ev(9.8,'ok');

// ============================================================ 4. だれが出し、どの ID で突き合わせるか
scene(14,'だれが何を出し、何で突き合わせるか',TAG,(u,d,t)=>{K.bg('grid',t);
  txt('こういう分担になることもある（例）',350,100,20,fr_c,{w:700,a:seg(u,.3,.9)});
  K.matrix(50,135,{rows:['部品を調達する','加入者の情報を用意する','複数の注文を関連づける'],cols:[['自動車','メーカー'],['接続','事業者'],'ベンダー'],
    cells:[[1,0,0],[0,1,0],[0,0,1]],k:seg(u,1,6)*3,colW:110,labW:260,rowH:70,legend:false});
  const a=seg(u,6.4,7);
  [[800,210],[980,210],[1160,210]].forEach((p,i)=>{K.doc(p[0],p[1],{s:1,lines:3,a:seg(u,6.4+i*.4,7+i*.4),col:[BLUE,TEAL,GREEN][i]});
    pill('order_id',p[0],p[1]+75,GOLD,{size:19,a:seg(u,7+i*.4,7.6+i*.4)})});
  const lk=seg(u,8.6,10);
  K.link([[800,350],[1160,350]],GOLD,{k:lk,dim:1});
  [800,980,1160].forEach(px=>line(px,320,px,350,GOLD,2,{a:lk*.8}));
  pill('同じ ID で突き合わせる',980,405,GOLD,{size:21,a:seg(u,9.6,10.2)});
  pill('だれが、どのデータを出すか',980,480,fr_c,{size:20,a:seg(u,10.6,11.2)});
  pill('どの ID で突き合わせるか',980,535,fr_c,{size:20,a:seg(u,11.2,11.8)});
  txt('先に、固定する',980,590,22,DIM,{w:700,a:seg(u,11.8,12.4)})},'cool');
cap(.5,6.4,'発注するのは、通信事業者とは限りません。');
cap(6.8,10.8,'注文を、同じIDでつなげて突き合わせます。');
cap(11,13.8,'だれが何を出すかと、IDを先に固定。');
ev(1.4,'tick');ev(3.4,'tick');ev(5.4,'tick');ev(8.8,'up');ev(10,'ok');

// ============================================================ 5. 往復 ①：Input と ACK
const fr_s5=K.seq({x0:50,x1:640,y0:96,y1:680,num:true,rowH:130,actors:[
  {id:'a',label:'発注元',sub:'発注の基盤',col:fr_c,icon:'office'},
  {id:'b',label:'ベンダー',sub:'受付の基盤',col:GOLD,icon:'factory'}],
 msgs:[
  {t:1.2,from:'a',to:'b',label:'Input を送る',note:'注文の中身'},
  {t:5,from:'b',to:'b',label:'中身を検証する'},
  {t:8,from:'b',to:'a',label:'ACK／検証結果',dash:true,note:'受理か却下か、行ごとの理由'}]});
scene(16,'往復①：Input を送り、ACK が戻る',TAG,(u,d,t)=>{K.bg('grid',t);fr_s5.draw(u,1,{});
  txt('Input の中身（代表項目）',960,118,20,fr_c,{w:900,a:seg(u,1.6,2.2)});
  K.checklist(700,150,520,['order_id（注文の ID）','lot_id（ロットの ID）','schema_version（書式の版）','プロファイルの種類と版','数量','採番の方式','対象の製品','鍵方針への参照（実値は入れない）'],seg(u,2,5)*8,{rowH:46,col:fr_c});
  const b=seg(u,8.8,9.6);if(b>0)K.burst(fr_s5.ax('a'),fr_s5.my(2),b,GREEN,{r:50});
  pill('受領と、製造の完了は別',960,590,GOLD,{size:19,a:seg(u,11.4,12.2)});
  fr_note('架空の 1 件の例',seg(u,1,1.6))},'cool');
cap(.5,6,'発注元が、Inputを送ります。中身は、決めた項目だけ。');
cap(6.4,11,'ベンダーは、書式と中身を検証し、ACKを返します。');
cap(11.4,15.6,'受け取ったことと、作り終えたことは、別の話です。');
ev(1.2,'whoosh');ev(3,'tick');ev(5,'tick');ev(8.2,'dn');ev(8.8,'ok');

// ============================================================ 6. 往復 ②：Output と、別の経路
const fr_s6=K.seq({x0:60,x1:1220,y0:90,y1:350,num:true,rowH:100,actors:[
  {id:'v',label:'ベンダー',sub:'作った側',col:GOLD,icon:'factory'},
  {id:'i',label:'在庫',sub:'通信事業者',col:TEAL,icon:'db'},
  {id:'k',label:'生成主体',sub:'権限をもつ',col:GREEN,icon:'safe'},
  {id:'n',label:'認証基盤',sub:'通信事業者',col:BLUE,icon:'server'}],
 msgs:[
  {t:1.2,from:'v',to:'i',label:'非秘密の Output',note:'Manifest（突き合わせ用）'},
  {t:6.6,from:'k',to:'n',label:'保護された投入データ',note:'物流ファイルとは別の経路'}]});
scene(16,'往復②：Output と、別の経路',TAG,(u,d,t)=>{K.bg('room',t,{dim:.35});fr_s6.draw(u,1,{});
  txt('Manifest の代表項目',300,390,20,GOLD,{w:900,a:seg(u,3,3.6)});
  K.checklist(60,420,520,['ロット・製品の版','件数','検査の結果','ICCID・IMSI（必要な範囲だけ）','成功・失敗の行と理由'],seg(u,3.2,6.2)*5,{rowH:44,col:GOLD});
  const s=seg(u,8.4,9.2);if(s>0){K.safe(930,500,{s:1,label:'鍵は、ここだけ',a:s,col:GREEN});rr(690,420,480,170,16,{stroke:GREEN,lw:2.5,dash:[10,8],a:s*.8})}
  pill('普通のファイルに、混ぜない',930,630,GREEN,{size:19,a:seg(u,10.4,11.2)});
  fr_note('架空の 1 件の例',seg(u,1,1.6))},'cool');
cap(.5,6,'作った結果は、非秘密のOutputで、在庫へ。');
cap(6.4,11.6,'秘密のデータは、配る先を分けた別の経路で運びます。');
cap(12,15.6,'名前が同じ「ファイル」でも、扱いは別です。');
ev(1.2,'whoosh');ev(4,'tick');ev(6.6,'whoosh');ev(8.6,'big');ev(10.6,'ok');

// ============================================================ 7. 状態を分けて確かめる
scene(14,'「できた」は、段ごとに別',TAG,(u,d,t)=>{K.bg('grid',t);
  const cur=seg(u,1,8)*4;
  K.steps(640,190,1160,[{label:'受領',sub:'ACK'},{label:'生成',sub:'Output'},{label:'投入',sub:'網側の結果'},{label:'有効',sub:'別の確認'}],cur,{t});
  const C=[
    {h:'ベンダー → 発注元',b:'まだ、製造の完了ではない'},
    {h:'ベンダー → 在庫',b:'生成の成功と、搭載・有効化は別'},
    {h:'加入者管理 → オーダー管理',b:'投入済みと、サービス有効は別'},
    {h:'さらに、別の状態',b:'商用で有効にする操作は、その先'}];
  C.forEach((c,i)=>{const a=seg(u,1.8+i*1.7,2.6+i*1.7),px=640+(i-1.5)*290;rr(px-136,300,272,190,14,{fill:'rgba(8,16,30,.92)',stroke:[GOLD,TEAL,BLUE,GREEN][i],lw:2.2,a});
    txt(c.h,px,345,19,[GOLD,TEAL,BLUE,GREEN][i],{w:700,a});txt(c.b,px,420,18,INK,{a})});
  const m=seg(u,9.6,10.4);if(m>0){K.mail(480,590,{s:.9,dot:true,a:m});pill('これとは別の通知',800,590,fr_c,{size:22,a:seg(u,10.4,11.1)})}
  },'cool');
cap(.5,6.4,'受領、生成、投入、有効。それぞれ、別の知らせで確かめます。');
cap(6.8,10.6,'ひとつ前の「できた」で、次を決めつけない。');
cap(10.8,13.8,'番号が決まったら、通知が届きます。');
ev(1.6,'tick');ev(3.3,'tick');ev(5,'tick');ev(6.7,'tick');ev(9.8,'ping');

// ============================================================ 8. 数を、種類ごとに数える
scene(16,'数は、種類ごとに数える',TAG,(u,d,t)=>{K.bg('grid',t);
  const o=seg(u,.2,.8);
  K.office(110,250,{s:1.1,label:'発注元',a:o});K.factory(330,250,{s:1.1,label:'ベンダー',a:o,t});K.doc(570,250,{s:.95,lines:3,label:'Output',a:o});
  K.link([[175,250],[265,250]],fr_c,{dim:1,a:o});K.link([[395,250],[515,250]],GOLD,{dim:1,a:o});
  for(let i=0;i<3;i++){const g=seg(u,.8+i*.5,2.6+i*.5),h=seg(u,4.2+i*.4,6+i*.4);
    if(i<2){const px=g<1?110+(330-110)*ease(g):330+(570-330)*ease(h);if(g>0&&h<1)fr_tok(px,340,'行'+(i+1),h>0?GOLD:fr_c,1)}
    else if(g>0){fr_tok(110+(330-110)*ease(g),340+seg(u,4.4,5.4)*110,'行3',RED,1-seg(u,5.6,6.4)*.6)}}
  const x3=seg(u,5.4,6.2);if(x3>0)K.cross(330,520,34,RED,x3);
  pill('失敗の行と理由を確かめる',330,590,RED,{size:21,a:seg(u,6.6,7.2)});
  const rows=[['注文の件数','3'],['生成に成功','2'],['生成に失敗','1'],['網側へ投入','2'],['物理の良品','別に数える']];
  const kk=[seg(u,.8,1.2),seg(u,4.6,5),seg(u,5.4,5.8),seg(u,7.6,8),seg(u,8.4,8.8)].reduce((p,q)=>p+q,0);
  K.table(680,110,{cols:[{label:'数えるもの',w:300},{label:'件',w:250,al:'r'}],rows,k:kk,rowH:52,size:20,col:fr_c,hdrH:44,hl:u>11?[[2,-1,RED]]:[]});
  pill('ほかの行も、重複・範囲外・組合せを検査',920,455,TEAL,{size:18,a:seg(u,9.4,10)});
  pill('失敗分の扱いは、双方で合意して再送',920,510,GOLD,{size:18,a:seg(u,10.6,11.2)});
  pill('旧と新の Output は、版でつなぐ',920,565,GREEN,{size:18,a:seg(u,11.8,12.4)});
  pill('欠けた行を、手で補わない',920,620,RED,{size:18,a:seg(u,12.6,13.2)});
  fr_note('架空の 3 行の例',seg(u,1,1.6))},'warm');
cap(.5,6.4,'注文、生成の成功、失敗、投入。数は種類ごとに数えます。');
cap(6.8,11.8,'足りない行は、理由を確かめ、合意した形で再送します。');
cap(12,15.8,'そろって見えるよう、手で補ってはいけません。');
ev(1.8,'tick');ev(4.8,'tick');ev(5.6,'no');ev(8,'tick');ev(10.8,'ok');

// ============================================================ 9. 契約に書く項目
scene(16,'通信方式のほかに、決めること',TAG,(u,d,t)=>{K.bg('paper',t);
  txt('経路',70,120,20,fr_c,{w:900,al:'left',a:seg(u,.3,.9)});
  fr_row(['SFTP','管理されたファイル転送','ポータル','HTTPS API'],660,120,[BLUE,TEAL,GOLD,GREEN],[seg(u,.6,1.1),seg(u,1.2,1.7),seg(u,1.8,2.3),seg(u,2.4,2.9)],18);
  const fl=seg(u,2.8,3.4);K.flowDots([[60,180],[1220,180]],t,fr_c,{n:7,speed:.2,a:fl,r:4});
  txt('その中身の約束',70,235,20,fr_c,{w:900,al:'left',a:seg(u,3,3.6)});
  K.checklist(70,262,520,['文字コード','改行','区切り文字','列の順序','桁','空値','先頭のゼロ'],seg(u,3.4,8)*7,{rowH:46,col:fr_c});
  K.checklist(680,262,520,['圧縮','暗号化・署名','鍵の識別と更新','ファイルの大きさ','時刻帯','保管の期間'],seg(u,5.4,9.5)*6,{rowH:46,col:fr_c});
  const s=seg(u,11.2,12);if(s>0){K.shield(1130,540,{s:1.1,mark:'none',a:s,col:RED,label:'配布後の保護'});K.cross(1130,535,44,RED,s);}
  pill('SFTP でも、配ったあとの保護は自動では決まらない',640,640,GOLD,{size:19,a:seg(u,11.4,12.2)});
  },'cool');
cap(.5,5,'運ぶ経路は、いくつもあります。');
cap(5.4,10.6,'でも、中身の約束が要ります。文字、列、桁、先頭のゼロ。');
cap(11,15.6,'暗号化や鍵の更新、保管の期間まで、取り決めます。');
ev(.8,'tick');ev(2,'tick');ev(4,'tick');ev(6.4,'tick');ev(9,'tick');ev(11.4,'no');

// ============================================================ 10. 二重送信と、やり直し
const fr_s10=K.seq({x0:50,x1:660,y0:92,y1:684,num:true,rowH:100,actors:[
  {id:'a',label:'発注元',sub:'送る側',col:fr_c,icon:'office'},
  {id:'b',label:'ベンダー',sub:'受ける側',col:GOLD,icon:'factory'}],
 msgs:[
  {t:1.2,from:'a',to:'b',label:'Input（版 1）',note:'order_id と revision'},
  {t:3.4,from:'b',to:'a',label:'受付',dash:true},
  {t:5.6,from:'a',to:'b',label:'同じ Input を再送',note:'二重送信'},
  {t:7.8,from:'b',to:'a',label:'同じ結果',dash:true},
  {t:10,from:'a',to:'b',label:'同じ ID、内容が違う',fail:true,note:'拒否'}]});
scene(16,'二重送信と、やり直しの規則',TAG,(u,d,t)=>{K.bg('grid',t);fr_s10.draw(u,1,{});
  const R=['同じ内容の再送は、同じ結果を返す','同じ ID で内容が変われば、拒否する','全件を取り消すか、行ごとに受けるか','失敗分だけを再送するか'];
  const hl=u>9.6?[[1,-1,RED]]:(u>5.4?[[0,-1,GREEN]]:[]);
  K.table(700,130,{cols:[{label:'あらかじめ決める規則',w:520}],rows:R.map(s=>[s]),k:seg(u,1,2.4)*2+seg(u,11.6,13.4)*2,rowH:58,size:18,col:fr_c,hdrH:44,hl});
  pill('ID と revision（または冪等キー）で見分ける',960,470,GOLD,{size:17,a:seg(u,3,3.8)});
  pill('ハッシュは、内容が同じかを確かめる助け',960,525,TEAL,{size:17,a:seg(u,13.8,14.6)});
  fr_note('架空の 1 件の例',seg(u,1,1.6))},'cool');
cap(.5,5.2,'同じ注文が、二度届くことがあります。');
cap(5.6,9.6,'同じ内容なら、同じ結果を返します。');
cap(10,12.8,'同じIDで中身が違えば、断ります。');
cap(13,15.8,'失敗分の戻し方も、先に決めます。');
ev(1.2,'whoosh');ev(3.4,'dn');ev(5.6,'whoosh');ev(7.8,'dn');ev(10.6,'no');

// ============================================================ 11. 落とし穴①：同じ名前、ちがう中身
scene(13,'同じ「Output」でも、中身が違う',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.15});
  const r=K.split(seg(u,.2,.8),{lt:'自動車メーカー向け',rt:'認証基盤向け',lc:GOLD,rc:GREEN,vs:'≠',y1:600});
  const m=ease(seg(u,1,3));
  const L=r[0],R=r[1];
  K.doc(640+(L[0]+L[2]/2-640)*m,250,{s:1.5,lines:4,label:'Output',a:seg(u,.6,1.2),col:GOLD});
  K.doc(640+(R[0]+R[2]/2-640)*m,250,{s:1.5,lines:4,label:'Output',a:seg(u,.6,1.2),col:GREEN});
  const ls=['件数・ロット・製品の版','検査の結果','許可された担当だけが見る'],rs=['保護された認証・管理の材料','普通のファイルとは別の配り先','権限のある人だけが扱う'];
  ls.forEach((s,i)=>pill(s,L[0]+L[2]/2,415+i*58,GOLD,{size:20,a:seg(u,3.6+i*.7,4.2+i*.7)}));
  rs.forEach((s,i)=>pill(s,R[0]+R[2]/2,415+i*58,GREEN,{size:20,a:seg(u,4+i*.7,4.6+i*.7)}));
  pill('名前が同じでも、中身と受け手は決めて確かめる',640,645,fr_c,{size:21,a:seg(u,8.6,9.4)})},'tense');
cap(.5,5.8,'「Output」という名前は、同じでも。');
cap(6.2,12.6,'中身と受け手は、取り決めごとに違うことがあります。');
ev(1.2,'whoosh');ev(4,'tick');ev(5.4,'tick');ev(8.8,'ping');

// ============================================================ 12. 落とし穴②：ハッシュは、送り手の証明ではない
scene(13,'同じハッシュでも、送り手は別の話',TAG,(u,d,t)=>{K.bg('paper',t);
  K.operator(170,230,{s:1,label:'取り決めた相手',a:seg(u,.2,.8),col:GREEN});
  K.operator(170,500,{s:1,label:'知らない送り手',a:seg(u,.4,1),col:RED,on:.6});
  txt('?',250,455,40,RED,{w:900,a:seg(u,.6,1.2)});
  const cx=640,cy=365;
  K.node(cx,cy,260,84,'ハッシュ照合',{icon:'gear',col:TEAL,sub:'SHA-256 など',a:seg(u,.6,1.2)});
  const p1=[[260,230],[cx-135,cy-10]],p2=[[260,500],[cx-135,cy+10]];
  K.link(p1,GREEN,{k:seg(u,1.4,2.6),arrow:1});K.link(p2,RED,{k:seg(u,1.8,3),arrow:1});
  K.flowDots(p1,t,GREEN,{n:3,a:seg(u,2.6,3.2)});K.flowDots(p2,t,RED,{n:3,a:seg(u,3,3.6)});
  K.doc(960,250,{s:.8,lines:3,label:'内容は同じ',a:seg(u,4,4.6),col:TEAL});
  const ok=seg(u,4.2,4.9);if(ok>0){check(1060,250,34,GREEN,ok);K.link([[cx+135,cy],[900,270]],TEAL,{k:seg(u,3.8,4.6),arrow:1})}
  pill('内容が同じ ＝ 本人が送った、ではない',960,420,GOLD,{size:19,a:seg(u,5.4,6.2)});
  const sp=seg(u,7,7.8);if(sp>0){K.spot(170,500,110,sp*.7);K.operator(170,500,{s:1,label:'知らない送り手',col:RED,on:.6});txt('?',250,455,40,RED,{w:900});
    pill('送り手の確認は、取り決めた署名などで',640,640,RED,{size:19,a:seg(u,8,8.8)})}
  },'tense');
cap(.5,6.2,'ハッシュは、中身が同じかを確かめる助けになります。');
cap(6.6,12.6,'でも、だれが送ったかは、別に確かめます。');
ev(1.4,'tick');ev(4.4,'ok');ev(5.6,'no');ev(8,'buzz');

// ============================================================ 13. まとめ
scene(10,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['経路を分け、出す人と突き合わせの ID を決める','受領・生成・投入・有効は、別々に確かめる','再送は、ID と版で同じ結果になるようにする','数は種類ごとに数え、欠けは手で補わない'],{col:fr_c,t0:.6,step:1.4})},'bright');
cap(.5,5.2,'取り決めは、先に。だれが、何を、どの形で。');
cap(5.6,9.8,'合わなければ、戻す道まで決めておきます。');ev(.8,'tick');ev(2.2,'tick');ev(3.6,'tick');ev(5,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'往復は、先に設計する。','企業間のデータ受け渡し：取り決めと突き合わせ'),'bright');
cap(.8,7,'渡して、確かめて、合わなければ戻す。そこまでが設計です。');ev(2,'big');
