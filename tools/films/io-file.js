// 受け渡しの実務 — Input File と Output File（通信の講義室 第10章）
// 筋：1 回の SIM の発注。注文の情報が工場へ行き、結果と鍵が暗号で守られて戻り、台帳と在庫に入るまで。
const TAG=['IO FILE','#B79CF2'];
const IO='#B79CF2';

// 小さな札を、左から順に横に並べる（中心 cx、高さ y）
function io_note(s,a){txt(s,1240,700,14,DIM,{al:'right',a})}
// 経路 pts の上の、進みぐあい p（0〜1）の位置にファイルの絵を置く
function io_fileAlong(pts,p,o){o=o||{};if(p<=0)return null;const q=along(pts,ease(Math.min(1,p)));K.file(q[0],q[1],{s:o.s||.8,ext:o.ext||'.dat',lock:!!o.lock,a:o.a??1});return q}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('factory',t);
  K.office(240,480,{s:1.3,a:seg(u,.2,.8)});K.factory(1040,480,{s:1.3,t,a:seg(u,.4,1)});
  const P=[[330,470],[950,470]];
  K.link(P,IO,{k:seg(u,1.2,3),arrow:1});
  K.flowDots(P,t,GOLD2,{n:6,a:seg(u,3,3.6)});
  title('受け渡しの実務','Input File と Output File',seg(u,.4,1.4),{y:210,size:72,k:'通信の講義室 第10章',kc:IO})},'cool');
cap(.6,5.8,'注文の情報と、鍵が行き来する、1回の往復を追います。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ
scene(14,'SIMの発注は、秘密の共同製造',TAG,(u,d,t)=>{K.bg('world',t,{dim:.35});
  const a1=seg(u,.2,.8);
  K.office(200,400,{s:1.2,label:'通信事業者',a:a1});
  K.factory(1080,400,{s:1.2,label:'SIM工場',sub:'SIMベンダー',t,a:a1});
  const P=[[300,370],[980,370]];
  K.link(P,IO,{dim:1,a:a1});
  txt('物の売買？',640,140,34,INK,{w:800,a:seg(u,.8,1.4)});
  K.cross(640,140,46,RED,seg(u,3.4,4));
  // Input File が行く
  const p1=seg(u,4.8,6.8);
  if(p1>0&&p1<1){const q=io_fileAlong(P,p1,{ext:'.dat'});pill('Input File（発注データ）',q[0],q[1]-52,GOLD,{size:17,a:Math.min(1,p1*5)})}
  // 工場で鍵ができる
  const kk=seg(u,7,7.8);
  if(kk>0){K.burst(1080,290,seg(u,7,7.8),GOLD,{r:50});keyIcon(1080,270,52,GOLD,kk);}
  // Output File が戻る
  const p2=seg(u,8.2,10.2);
  if(p2>0&&p2<1){const q=io_fileAlong([P[1],P[0]],p2,{lock:true,ext:'.dat'});pill('Output File（納品データ）',q[0],q[1]-52,GOLD,{size:17,a:Math.min(1,p2*5)});keyIcon(q[0]+4,q[1]+52,30,GOLD,1)}
  if(p2>=1){K.burst(200,300,seg(u,10.2,11),GOLD,{r:56})}
  const sk=seg(u,10.4,11.2);
  txt('秘密の共同製造',640,215,44,IO,{w:900,glow:IO,a:sk});
  pill('この1回の往復を、一手ずつ追います',640,590,GOLD,{size:19,a:seg(u,12,12.7)});
  },'cool');
cap(.5,4.6,'SIMの発注は、ただの物の売買ではありません。');
cap(4.8,9.8,'注文の情報が行き、結果と鍵が戻ります。');
cap(10,13.8,'二つの会社で、秘密を一緒に作る仕事です。');
ev(1,'tick');ev(3.5,'no');ev(5,'whoosh');ev(7,'ping');ev(8.4,'whoosh');ev(10.4,'ok');

// ============================================================ 3. ① 発注と Input File
scene(15,'① 発注とInput File',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.3});
  const a1=seg(u,.2,.8);
  K.office(150,250,{s:1,label:'通信事業者',a:a1});K.factory(1130,250,{s:1,label:'SIM工場',t,a:a1});
  const P=[[300,250],[980,250]];K.link(P,IO,{dim:1,a:a1});
  pill('① 発注 ＋ Input File',640,120,IO,{size:20,a:seg(u,.4,1)});
  const items=['品種・数量','ICCID の帯','IMSI の帯','認証アルゴリズムのパラメータ','電気的プロファイルの指定','暗号用の輸送鍵の指定'];
  K.checklist(330,350,620,items,seg(u,1.2,8)*6,{rowH:46,col:IO});
  // Input File
  const fa=seg(u,7.6,8.2),pm=seg(u,9.2,11.6);
  if(fa>0&&pm<1){const q=pm>0?along(P,ease(pm)):P[0];K.file(q[0],q[1],{s:.8,ext:'.dat',a:fa});pill('Input File',q[0],q[1]-48,GOLD,{size:17,a:fa})}
  if(pm>=1){K.burst(1130,250,seg(u,11.6,12.4),GOLD,{r:62})}
  },'cool');
cap(.4,5.2,'発注と一緒に、Input Fileを渡します。');
cap(5.6,10.6,'番号の帯、認証のパラメータ、輸送鍵の指定まで入ります。');
cap(11,14.6,'受け取った工場が、作りはじめます。');
ev(1.6,'tick');ev(3.2,'tick');ev(5,'tick');ev(9.4,'whoosh');ev(11.6,'ok');

// ============================================================ 4. 帯の重複チェック
scene(14,'番号の帯は、重ならないように',TAG,(u,d,t)=>{K.bg('paper',t);
  pill('① 帯の重複チェック',640,110,IO,{size:20,a:seg(u,.2,.8)});
  const Y=[250,390];
  ['ICCID の帯','IMSI の帯'].forEach((s,i)=>{txt(s,70,Y[i],20,INK,{al:'left',w:800,a:seg(u,.3,.9)});
    rr(290,Y[i]-28,420,56,10,{fill:'rgba(127,168,245,.22)',stroke:BLUE,lw:2.5,a:seg(u,.4,1)});
    txt('いままでの帯',500,Y[i]+1,17,BLUE,{w:700,a:seg(u,.5,1.1)})});
  // 新しい帯：ICCID は重なって、直す。IMSI は最初から重ならない
  const sl=seg(u,1.4,2.8),fx=seg(u,4.4,5.8);
  const nx0=900-260*ease(sl)+(740-640)*ease(fx);   // 900→640、のち 640→740
  const ov=nx0<710;
  rr(nx0,Y[0]-28,340,56,10,{fill:ov?'rgba(240,117,106,.28)':'rgba(143,211,166,.22)',stroke:ov?RED:GREEN,lw:3,a:seg(u,1.2,1.8)});
  txt('新しい帯',nx0+170,Y[0]+1,17,ov?RED:GREEN,{w:700,a:seg(u,1.3,1.9)});
  if(sl>=1&&fx<1){rr(640,Y[0]-28,70,56,6,{fill:'rgba(240,117,106,.55)',a:1-fx});pill('重なり！',675,Y[0]-62,RED,{size:18,a:1-fx});K.burst(675,Y[0],seg(u,2.8,3.5),RED,{r:50})}
  if(fx>=1)check(1130,Y[0],30,GREEN,seg(u,5.8,6.4));
  const s2=seg(u,5.6,6.6);
  rr(740,Y[1]-28,340,56,10,{fill:'rgba(143,211,166,.22)',stroke:GREEN,lw:3,a:s2});txt('新しい帯',910,Y[1]+1,17,GREEN,{w:700,a:s2});check(1130,Y[1],30,GREEN,seg(u,6.4,7));
  // 二重三重
  ['確認 1','確認 2','確認 3'].forEach((s,i)=>{const a=seg(u,7.4+i*.8,8+i*.8);pill(s,440+i*200,520,GREEN,{size:19,a});check(440+i*200,572,28,GREEN,a)});
  pill('ここの一桁ミスが、使えないカードの山になる',640,640,GOLD,{size:19,a:seg(u,10.6,11.3)});
  io_note('図は説明用のイメージ',seg(u,.6,1.2));
  },'cool');
cap(.4,4.8,'番号の帯は、ほかの帯と重なってはいけません。');
cap(5.2,9.6,'確認は、二重三重に行います。');
cap(10,13.6,'一桁の間違いが、使えないカードの山になります。');
ev(2.8,'no');ev(5.8,'ok');ev(7.6,'tick');ev(8.4,'tick');ev(9.2,'tick');

// ============================================================ 5. ② 鍵の生成と個別化
scene(15,'② 鍵を作り、1枚ずつ個別にする',TAG,(u,d,t)=>{K.bg('factory',t,{dim:.25});
  const a1=seg(u,.2,.8);
  pill('② 鍵の生成と個別化',640,100,IO,{size:20,a:a1});
  K.file(105,330,{s:.8,ext:'.dat',label:'Input File',a:a1});
  K.link([[165,330],[250,330]],IO,{k:seg(u,.6,1.4),arrow:1,a:a1});
  K.zone(240,150,680,380,'承認した保護環境',IO,{a:a1,fill:'rgba(183,156,242,.06)'});
  K.factory(350,350,{s:1.1,t,label:'SIM工場',a:a1});
  const sx=[560,690,820],kc=[GOLD,TEAL,'#F28FB3'];
  sx.forEach((x0,i)=>{const arr=seg(u,2.6+i*2,4+i*2),on=.3+.7*seg(u,3.9+i*2,4.4+i*2);
    K.sim(x0,380,{s:.8,label:(i+1)+'枚目',on,a:seg(u,1.4+i*.2,2+i*.2)});
    const pm=arr;if(pm>0&&pm<1){const q=along([[430,300],[x0,300],[x0,332]],ease(pm));keyIcon(q[0],q[1],34,kc[i],1)}
    if(arr>=1){keyIcon(x0,306,30,kc[i],.9);K.burst(x0,380,seg(u,3.9+i*2,4.6+i*2),kc[i],{r:44,n:8})}});
  const r=[['ベンダーが作る例（Milenage）',210,GOLD,8.6],['MNO側で作る方式もある',290,TEAL,10.6],['GSMA SAS-UP などの',370,GREEN,12],['評価の範囲を確かめる',420,GREEN,12.4]];
  r.forEach(q=>pill(q[0],1090,q[1],q[2],{size:16,a:seg(u,q[3],q[3]+.6)}));
  pill('SIMごとに、別々の鍵',580,590,GOLD,{size:19,a:seg(u,8,8.7)});
  },'warm');
cap(.4,5.4,'工場の中、守られた場所で、鍵を作ります。');
cap(5.8,10,'SIMごとに、1枚ずつ個別の値を書きこみます。');
cap(10.4,14.6,'作るのは工場とは限りません。契約で確かめます。');
ev(1.4,'tick');ev(3.9,'ok');ev(5.9,'ok');ev(7.9,'ok');ev(8.6,'tick');

// ============================================================ 6. ③ Output File を分けて返す
scene(16,'③ Output Fileは、2つに分けて返る',TAG,(u,d,t)=>{K.bg('grid',t);
  const a1=seg(u,.2,.8);
  pill('③ Output File の返送',640,100,IO,{size:20,a:a1});
  K.factory(130,370,{s:1,t,label:'SIM工場',a:a1});
  K.office(1140,230,{s:.9,label:'通信事業者',a:a1});
  K.node(1140,500,230,76,'認証基盤',{icon:'shield',col:GREEN,sub:'承認済みの受け手',led:GREEN,a:a1});
  const PA=[[330,340],[450,240],[960,240]],PB=[[330,400],[450,500],[960,500]];
  K.link(PA,TEAL,{dim:1,a:seg(u,1,1.6)});K.link(PB,GOLD,{dim:1,a:seg(u,1,1.6)});
  // 1 つの Output File → 2 つに割れる
  const o1=seg(u,1.6,2.4),sp=seg(u,3.6,4.4);
  if(sp<=0&&o1>0){K.file(300,370,{s:.9,ext:'.dat',a:o1});pill('Output File',300,310,GOLD,{size:17,a:o1})}
  const pa=seg(u,4.6,8.2),pb=seg(u,4.6,9);
  if(sp>0){
    const qa=io_fileAlong(PA,Math.max(pa,.001),{ext:'.csv',a:sp});const qb=io_fileAlong(PB,Math.max(pb,.001),{lock:true,a:sp});
    if(pa<1){pill('一般の一覧',qa[0],qa[1]-48,TEAL,{size:17,a:sp});}
    if(pb<1){pill('秘密のまとまり',qb[0],qb[1]+50,GOLD,{size:17,a:sp});keyIcon(qb[0]+50,qb[1]-4,26,GOLD,sp)}}
  const i1=seg(u,5.6,6.2);
  pill('ICCID・IMSI の一覧',700,185,TEAL,{size:17,a:i1});
  pill('認証鍵は、暗号の中',700,555,GOLD,{size:17,a:seg(u,6.4,7)});
  if(pa>=1)K.burst(1060,240,seg(u,8.2,8.9),TEAL,{r:52});
  if(pb>=1)K.burst(1060,500,seg(u,9,9.7),GOLD,{r:52});
  pill('ふつうの一覧に、秘密の値は入れない',640,650,GREEN,{size:19,a:seg(u,10.6,11.3)});
  },'warm');
cap(.4,5.2,'Output Fileは、一覧と秘密のまとまりに分けます。');
cap(5.6,10.4,'ふつうの一覧に、秘密の値は入れません。');
cap(10.8,15.6,'秘密は暗号で守り、承認された受け手へ渡します。');
ev(2,'tick');ev(4,'whoosh');ev(8.2,'ok');ev(9,'ok');ev(10.6,'tick');

// ============================================================ 7. 輸送鍵と KCV
scene(16,'輸送鍵とKCV',TAG,(u,d,t)=>{K.bg('room',t,{dim:.35});
  const a1=seg(u,.2,.8);
  K.safe(200,330,{s:1.1,label:'工場の金庫',a:a1,dial:t*.4});K.safe(1080,330,{s:1.1,label:'事業者の金庫',a:a1,dial:-t*.4});
  const L=[[300,330],[980,330]];
  // A. 事前に共有する
  const A=seg(u,1,2);
  K.link(L,GOLD,{k:A,dim:1});
  keyIcon(190,235,46,GOLD,seg(u,1.6,2.2));keyIcon(1070,235,46,GOLD,seg(u,2.6,3.2));
  if(A>0&&A<1){K.flowDots(L,t,GOLD2,{n:5,a:1})}
  K.flowDots(L,t,GOLD2,{n:5,a:seg(u,2,2.6)*(1-seg(u,4.2,4.8))});
  pill('輸送鍵：鍵式典で、事前に共有',640,290,GOLD,{size:18,a:seg(u,2,2.7)*(1-seg(u,4.6,5.2))});
  // B. KCV
  const bk=seg(u,5.2,5.9),ok=seg(u,7,7.6),mis=u>=9;
  const KY=470;
  pill('KCV：●●●●',200,KY,TEAL,{size:20,a:bk});
  pill(mis?'KCV：▲▲▲▲':'KCV：●●●●',1080,KY,mis?RED:TEAL,{size:20,a:seg(u,6,6.6)});
  if(!mis){K.link([[330,KY],[950,KY]],TEAL,{k:seg(u,6.4,7),dim:1})}
  else{K.link([[330,KY],[950,KY]],RED,{dim:1,a:.7})}
  if(!mis){check(640,KY,40,GREEN,ok);pill('指紋が同じ',640,KY-46,GREEN,{size:18,a:ok})}
  if(mis){const x1=seg(u,9,9.6);K.cross(640,KY,44,RED,x1);K.stamp('ストップ',640,200,RED,seg(u,9.6,10.4),{size:40,fade:seg(u,12.4,13)})}
  pill('KCVは鍵の指紋。ファイルが無傷だという保証ではない',640,620,GOLD,{size:18,a:seg(u,12.6,13.4)});
  pill('食い違い',640,KY-46,RED,{size:18,a:mis?seg(u,9.4,10):0});
  io_note('KCVの値は伏せ字。食い違いは架空の例',seg(u,5.4,6));
  },'tense');
cap(.4,5.2,'秘密は、事前に分け合った輸送鍵で包みます。');
cap(5.6,9.4,'指紋のKCVを見比べて、同じ鍵だと確かめます。');
cap(9.8,12.6,'食い違えば、作業を止めます。');
cap(12.8,15.8,'KCVは、無傷の保証ではありません。');
ev(2,'tick');ev(5.4,'tick');ev(7,'ok');ev(9.3,'buzz');ev(10,'big');

// ============================================================ 8. ④ HSS/AuC へ
function io_rows(n,a){return[['00101●●●●●●●●●●','●●●●●●●●','登録済み'],['00101●●●●●●●●●●','●●●●●●●●','登録済み'],['00101●●●●●●●●●●','●●●●●●●●','登録済み']].slice(0,n)}
scene(15,'④ HSS・AuCに登録する',TAG,(u,d,t)=>{K.bg('room',t,{dim:.2});
  const a1=seg(u,.2,.8);
  pill('④ 台帳への投入',640,100,IO,{size:20,a:a1});
  K.node(400,260,220,76,'認証基盤',{icon:'shield',col:GREEN,sub:'ここで復号する',led:GREEN,a:a1});
  K.node(860,260,250,80,'HSS/AuC',{icon:'db',col:BLUE,sub:'加入者の台帳',led:GREEN,a:a1,hit:seg(u,6.8,7.6)});
  // 秘密のまとまり → 認証基盤
  const pm=seg(u,1,2.8);
  if(pm<1){const q=along([[120,260],[290,260]],ease(pm));K.file(q[0],q[1],{s:.7,lock:true,a:seg(u,.6,1)});}
  K.link([[120,260],[290,260]],GOLD,{dim:1,a:a1});
  const open=seg(u,3,3.8);
  if(open>0){K.burst(400,260,seg(u,3,3.8),GOLD,{r:56,n:10});pill('復号',400,330,GOLD,{size:18,a:open})}
  // 認証基盤 → HSS/AuC
  const L=[[515,260],[730,260]];K.link(L,GOLD,{k:seg(u,4.2,5.2),arrow:1});
  K.flowDots(L,t,GOLD2,{n:4,a:seg(u,5.2,5.6)});
  // 登録されたレコード
  K.table(280,400,{cols:[{label:'IMSI',w:300,mono:true},{label:'認証鍵',w:200,mono:true},{label:'状態',w:160,al:'c'}],rows:io_rows(3),k:seg(u,5.6,8)*3,rowH:48,size:18,col:BLUE,a:seg(u,5.4,6)});
  if(u>9.8){const s=seg(u,9.8,10.6);K.spot(860,260,150,.72*s);K.node(860,260,250,80,'HSS/AuC',{icon:'db',col:BLUE,sub:'加入者の台帳',led:GREEN});K.stamp('網が、そのSIMを知った',1010,170,GREEN,seg(u,10.4,11.2),{size:26})}
  io_note('架空の例',seg(u,5.6,6.2));
  },'cool');
cap(.4,5.2,'受け取った側で秘密を復号し、台帳に登録します。');
cap(5.6,9.8,'これが、HSSとAuCへの投入です。');
cap(10.2,14.4,'ここで初めて、網がそのSIMを知ります。');
ev(1.6,'whoosh');ev(3,'ok');ev(4.4,'up');ev(6.2,'tick');ev(7,'tick');ev(10.6,'big');

// ============================================================ 9. ⑤ 在庫登録と突き合わせ
scene(14,'⑤ 在庫に登録して、突き合わせる',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.3});
  const a1=seg(u,.2,.8);
  pill('⑤ 在庫登録と突合',640,100,IO,{size:20,a:a1});
  const T=K.table(70,150,{cols:[{label:'ICCID',w:290,mono:true},{label:'IMSI',w:290,mono:true}],rows:[['…1001','…2001'],['…1002','…2002'],['…1003','…2003'],['…1004','…2004']],k:seg(u,.8,4)*4,rowH:48,size:19,col:IO,a:seg(u,.6,1.2)});
  txt('対応表',215,126,18,IO,{w:800,a:seg(u,.8,1.4)});
  const dn=seg(u,4.2,5);
  K.link([[360,T.h+158],[360,470]],IO,{k:dn,arrow:1});
  K.node(360,540,300,80,'在庫・開通',{icon:'db',col:BLUE,sub:'以後、この台帳が正',led:GREEN,a:seg(u,4,4.6),hit:seg(u,5,5.8)});
  pill('納品物と、突き合わせる',950,150,GOLD,{size:19,a:seg(u,5.6,6.2)});
  K.checklist(720,200,470,['件数が合う','帯が合う','検収を終える'],seg(u,6.4,9.4)*3,{rowH:56,col:GREEN});
  io_note('架空の例',seg(u,1,1.6));
  },'cool');
cap(.4,5,'ICCIDとIMSIの対応表を、在庫の台帳に登録します。');
cap(5.4,9.4,'納品物と、件数・帯を突き合わせて検収します。');
cap(9.8,13.6,'以後は、この台帳が正になります。');
ev(1,'tick');ev(4.4,'up');ev(6.6,'ok');ev(8,'ok');ev(9.2,'big');

// ============================================================ 10. ⑥ 物理出荷
scene(13,'⑥ データと現物は、別便',TAG,(u,d,t)=>{K.bg('factory',t,{dim:.3});
  const a1=seg(u,.2,.8);
  pill('⑥ 物理出荷',640,100,IO,{size:20,a:a1});
  K.factory(120,390,{s:1,t,label:'SIM工場',a:a1});
  K.db(1150,390,{s:1.1,label:'台帳',sub:'ここで再会',a:a1});
  const PD=[[200,370],[330,270],[1030,270],[1090,370]],PT=[[200,410],[330,510],[1030,510],[1090,410]];
  K.link(PD,IO,{dim:1,a:seg(u,.8,1.4)});K.link(PT,GOLD,{dim:1,a:seg(u,.8,1.4)});
  pill('データ（③〜⑤）',680,215,IO,{size:18,a:seg(u,1.4,2)});
  pill('現物（カード・チップ）',680,565,GOLD,{size:18,a:seg(u,1.4,2)});
  const pd=seg(u,2,6),pt=seg(u,2.4,8);
  if(pd>0&&pd<1){const q=along(PD,ease(pd));K.file(q[0],q[1],{s:.8,lock:true})}
  K.flowDots(PD,t,IO,{n:5,a:seg(u,2,2.6)*(1-seg(u,6,6.4)),speed:.3});
  if(pt>0&&pt<1){const q=along(PT,ease(pt));K.truck(q[0],q[1],{s:.7})}
  if(pd>=1)K.burst(1150,390,seg(u,6,6.8),IO,{r:50,n:10});
  if(pt>=1){K.burst(1150,390,seg(u,8,8.8),GOLD,{r:62});K.stamp('再会',1000,160,GREEN,seg(u,8.4,9.2),{size:36})}
  },'warm');
cap(.4,4.6,'最後に、カードやチップの現物が出荷されます。');
cap(5,8.8,'データと現物は、別の便で旅をします。');
cap(9.2,12.4,'台帳の上で、再会します。');
ev(1.6,'tick');ev(2.2,'whoosh');ev(6.2,'ok');ev(8.4,'big');

// ============================================================ 11. 落とし穴：入れ忘れ
scene(14,'落とし穴：台帳への入れ忘れ',TAG,(u,d,t)=>{K.bg('grid',t);
  const a1=seg(u,.2,.8);
  K.sim(120,420,{s:1.1,label:'完璧なSIM',a:a1});
  K.node(900,200,250,76,'HSS/AuC',{icon:'db',col:BLUE,sub:'加入者の台帳',led:RED,a:a1});
  const T=K.table(580,300,{cols:[{label:'IMSI',w:300,mono:true},{label:'状態',w:200,al:'c'}],rows:[['00101●●●●●●●●●●','登録済み'],['00101●●●●●●●●●●','登録済み'],['（このSIMの行がない）',{s:'なし',col:RED}]],k:seg(u,.8,2.4)*3,rowH:50,size:18,col:BLUE,a:seg(u,.6,1.2)});
  const PA=[[190,420],[330,420],[330,200],[770,200]];
  // 3 回ためして、3 回とも失敗する
  for(let i=0;i<3;i++){const s0=2.6+i*2,pm=seg(u,s0,s0+1.1),bk=seg(u,s0+1.2,s0+1.9);
    if(pm>0&&pm<1){const q=along(PA,ease(pm));circ(q[0],q[1],9,GOLD2,{glow:GOLD2,blur:20});circ(q[0],q[1],4,'#fff')}
    if(pm>=1&&bk<1){K.cross(900,270,34,RED,seg(u,s0+1.1,s0+1.4)*(1-bk));const q=along(PA,1-ease(bk));circ(q[0],q[1],9,RED,{glow:RED,blur:20,a:1})}}
  pill('認証に失敗',1150,200,RED,{size:18,a:seg(u,3.6,4.2)});
  // 入れ忘れの行を目立たせる
  if(u>8.4){const s=seg(u,8.4,9.2),ry=T.rowY(2);K.spot(790,ry,200,.72*s);rr(580,ry-24,520,48,8,{stroke:RED,lw:2.5,dash:[8,6],a:s});K.callout(1110,ry,1130,ry-80,'入れ忘れ',GOLD,{a:seg(u,9.4,10)})}
  },'tense');
cap(.4,4.8,'SIMは完璧でも、台帳に入れ忘れたら…');
cap(5.2,9,'網はそのSIMを知らず、認証に失敗します。');
cap(9.4,13.2,'何度やっても、永遠に失敗します。');
ev(2.6,'whoosh');ev(3.8,'buzz');ev(4.6,'whoosh');ev(5.8,'buzz');ev(8.6,'tick');

// ============================================================ 12. 鍵の取り扱いの鉄則
scene(14,'鉄則：平文の鍵を、配らない',TAG,(u,d,t)=>{K.bg('paper',t);
  const a1=seg(u,.2,.8);
  K.safe(160,360,{s:1.3,label:'保護された境界',a:a1,dial:t*.3});
  const D=[{y:190,l:'一般のメール',f:'mail'},{y:360,l:'物流の明細',f:'doc'},{y:530,l:'OEMのログ',f:'doc'}];
  D.forEach((q,i)=>{const a=seg(u,.8+i*.3,1.4+i*.3);K[q.f](470,q.y,{s:.8,label:q.l,a});
    const sd=2+i*1.2,pm=seg(u,sd,sd+1);
    const P=[[250,360],[330,q.y]];
    if(pm>0){const qq=along(P,ease(pm));keyIcon(qq[0],qq[1],28,GOLD,Math.min(1,pm*4)*(1-seg(u,sd+1.3,sd+1.7)))}
    K.cross(380,q.y,36,RED,seg(u,sd+1,sd+1.4))});
  pill('平文の鍵は、載せない',330,100,RED,{size:19,a:seg(u,4,4.6)});
  pill('仕様と契約に、先に定めること',950,130,IO,{size:19,a:seg(u,5.4,6)});
  K.checklist(700,175,500,['保護設備（HSM など）','鍵を作る人','受け取る人','暗号と完全性の確認','監査の条件'],seg(u,6,11)*5,{rowH:52,col:GREEN});
  },'tense');
cap(.4,5.6,'鉄則。平文の鍵を、メールやログに載せません。');
cap(6,10.4,'保護設備、作る人、受け取る人を、仕様と契約で決めます。');
cap(10.8,13.8,'確認と監査の条件も、先に決めます。');
ev(2.4,'no');ev(3.6,'no');ev(4.8,'no');ev(6.4,'tick');ev(8,'tick');ev(10,'ok');

// ============================================================ 13. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['Input Fileで発注。Output Fileで結果と鍵が戻る','鍵は暗号で守る。輸送鍵とKCVを先にそろえる','台帳に入れて、はじめて網がSIMを知る','平文の鍵は、メールにもログにも載せない'],{col:IO,t0:.6,step:1.3})},'bright');
cap(.5,5.4,'往復の中身は、注文の情報と、守られた鍵です。');
cap(5.8,11.6,'鍵は暗号で守り、台帳に入れて、はじめて網が知ります。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'データと現物は、別便で旅をする。','受け渡しの実務：1回の往復と、鍵の守り方'),'bright');
cap(.8,7,'最後は、台帳の上で再会します。');ev(2,'big');
