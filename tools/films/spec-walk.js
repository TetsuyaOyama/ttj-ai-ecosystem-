// 規格の歩き方 — 知りたいことから、文書へ（コアネットワーク講義 第33章）
// 筋：「Attach Request に何が入っているか」という 1 つの疑問を持って、段階・番号・版・読む順番・目次・IE の表と、文書をたどる。
const SWC='#9FB3D9';
const TAG=['SPEC WALK',SWC];

// ---- 台本内の小さな部品（sw 接頭辞）----
// 小さな札を、中心 cx・高さ y に横一列で並べる
function sw_row(items,cx,y,col,a,size){size=size||18;const ws=items.map(s=>tw(s,size,700)+26),gap=16,tot=ws.reduce((p,q)=>p+q,0)+gap*(items.length-1);let px=cx-tot/2;
  items.forEach((s,i)=>{const c=Array.isArray(col)?col[i]:col;pill(s,px+ws[i]/2,y,c,{size,a:Array.isArray(a)?a[i]:a});px+=ws[i]+gap})}
// 右下の小さな注記
function sw_note(s,a){txt(s,1240,702,14,DIM,{al:'right',w:700,a:a??1})}
// 札つきの箱（左に説明、枠の色つき）。2 行
function sw_box(px,py,w,h,l1,l2,col,a,hot){rr(px,py,w,h,14,{fill:'rgba(8,16,30,.94)',stroke:col,lw:hot?3.5:2.5,a,glow:hot?col:null,blur:14});
  K.fit(l1,px+24,py+h*.32,w-48,22,col,{w:900,al:'left',a});K.fit(l2,px+24,py+h*.7,w-48,18,INK,{w:600,al:'left',a})}
// 紙面（目次や本文のページ）
function sw_page(px,py,w,h,a){rr(px,py,w,h,14,{fill:'rgba(14,26,48,.96)',stroke:SWC,lw:2.5,a,glow:SWC,blur:10})}

// ===== 1 題 =====
scene(7,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const a=seg(u,.4,1.4);
  title('規格の歩き方','知りたいことから、文書へ',a,{y:230,size:72,k:'3GPP の規格を、たどる',kc:SWC});
  [[430,520,.8,-.12],[640,540,1,0],[850,520,.8,.12]].forEach((p,i)=>K.doc(p[0],p[1],{s:p[2]*1.2,lines:4,a:seg(u,1+i*.3,1.8+i*.3),col:[BLUE,GOLD,TEAL][i]}));
  K.loupe(790,470,{s:1.1,a:seg(u,2.4,3.2)});
},'bright');
cap(.5,6.5,'知りたいことから、どの文書の、どの節へ行くか。歩き方を見よう。');ev(.6,'ding');ev(2.6,'blip');

// ===== 2 つかみ：どの文書を開く？ =====
scene(13,'どの文書を開く？',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.2});
  K.operator(150,380,{s:1.4,label:'調べる人',a:seg(u,.2,.8)});
  const b=seg(u,.8,1.5);pill('Attach Request に何が入っているか',600,110,GOLD,{size:26,a:b,glow:GOLD});
  const N=['22 番台','23 番台','24 番台','29 番台','32 番台','33 番台','36 番台','38 番台'];
  N.forEach((n,i)=>{const px=430+(i%4)*200,py=i<4?250:440;K.doc(px,py,{s:1,lines:4,label:n,col:[BLUE,TEAL,GOLD,GREEN][i%4],a:seg(u,1.4+i*.25,2+i*.25)})});
  const e=seg(u,3.8,4.4);
  K.loupe(780+300*Math.sin(u*.9),345+95*Math.sin(u*1.7),{s:1,a:e});
  txt('？',640,345,64,GOLD,{w:900,a:seg(u,5,5.6)*(.5+.4*Math.sin(t*4))*(1-seg(u,9,9.6))});
  pill('全部を、頭から読むわけにはいかない',640,640,SWC,{size:22,a:seg(u,7,7.8)});
},'warm');
cap(.5,7,'「Attach Request に何が入っているか」。さて、どの文書を開こう。');
cap(7.2,12.8,'全部を頭から読むわけにはいかない。まず、歩き方を知ろう。');
ev(1,'blip');ev(2.4,'tick');ev(7.2,'tick');

// ===== 3 三つの段階 =====
scene(14,'三つの段階（ステージ）',TAG,(u,d,t)=>{
  K.bg('paper',t);
  txt('規格は、三つの段階（ステージ）でできている',640,56,30,INK,{w:900,a:seg(u,0,.7)});
  const L=[{label:'ステージ 1',sub:'要件',col:BLUE},{label:'ステージ 2',sub:'全体と手順',col:GOLD},{label:'ステージ 3',sub:'プロトコル',col:GREEN}];
  const o={k:seg(u,.6,3)*3,h:96,gap:14};if(u>=6.2)o.hl=u<9.9?1:2;
  const ys=K.stack(230,370,330,L,o);
  const D=[['ステージ 1：サービスの要件（何を実現するか）','22 番台。通常は読まない。なぜ必要かを知りたいとき。',BLUE,2.4],
           ['ステージ 2：機能の分担、アーキテクチャ、手順の流れ','23 番台。最初に読む。全体像と、誰が何をするか。',GOLD,3.4],
           ['ステージ 3：プロトコルの詳細（メッセージ・原因値・タイマー）','24（NAS）、29、36／38 番台。調べる。IE や Cause を確認する。',GREEN,4.4]];
  D.forEach((r,i)=>{const e=seg(u,r[3],r[3]+.7),hot=(i===1&&u>=6.2&&u<9.9)||(i===2&&u>=9.9);
    sw_box(450,ys[i]-46,790,92,r[0],r[1],r[2],e*(u>=6.2&&!hot?.5:1),hot);
    line(396,ys[i],450,ys[i],r[2],2.5,{a:e*.8})});
  const p1=seg(u,6.6,7.3)*(1-seg(u,9.4,9.9)),p2=seg(u,10.2,10.9);
  pill('Attach の手順を知りたい → ステージ 2 を読む',640,640,GOLD,{size:22,a:p1,glow:GOLD});
  pill('メッセージの中身を知りたい → ステージ 3 を調べる',640,640,GREEN,{size:22,a:p2,glow:GREEN});
},'cool');
cap(.5,5.5,'規格は、三つの段階でできている。どれを引くかで、近道が変わる。');
cap(6,9.8,'手順は、ステージ 2。最初に読む。');
cap(10.2,13.6,'中身は、ステージ 3。メッセージを調べる。');
ev(1,'tick');ev(2,'tick');ev(3,'tick');ev(6.6,'blip');ev(10.4,'blip');

// ===== 4 番号の読み方 =====
scene(14,'番号の読み方',TAG,(u,d,t)=>{
  K.bg('grid',t);
  txt('番号は、前半が分野、後半が個別の規格',640,52,28,INK,{w:900,a:seg(u,0,.7)});
  const G1=[{n:2,label:'分野',sub:'23 番台',col:GOLD},{n:1,label:'',col:DIM},{n:3,label:'個別の規格',col:SWC}];
  const G2=[{n:2,label:'分野',sub:'24 番台（NAS）',col:GREEN},{n:1,label:'',col:DIM},{n:3,label:'個別の規格',col:SWC}];
  const a1=seg(u,.5,1.1),a2=seg(u,6.4,7);
  pill('手順を知りたい',170,210,GOLD,{size:22,a:a1});
  K.digits(640,210,'23.401',G1,{cell:62,gap:10,k:seg(u,1.2,4.6)*3,a:a1});
  pill('SA WG2：全体のアーキテクチャ',1040,170,GOLD,{size:19,a:seg(u,4.8,5.4)});
  pill('メッセージの中身',170,450,GREEN,{size:22,a:a2});
  K.digits(640,450,'24.301',G2,{cell:62,gap:10,k:seg(u,7,10.4)*3,a:a2});
  pill('CT WG1：NAS',1040,410,GREEN,{size:19,a:seg(u,10.6,11.2)});
  pill('TS 23.401 → TS 24.301',640,640,SWC,{size:22,a:seg(u,11.6,12.4)});
},'cool');
cap(.5,6,'番号の前半は分野。23 番台は、全体のアーキテクチャの分野だ。');
cap(6.4,10.6,'24 番台は、NAS の分野。後半が、個別の規格を指す。');
cap(11,13.8,'手順と中身は、別の規格だ。');
ev(1.4,'tick');ev(2.6,'tick');ev(3.8,'tick');ev(7.2,'tick');ev(8.4,'tick');ev(9.6,'tick');

// ===== 5 リリースとバージョン =====
scene(15,'リリースとバージョン',TAG,(u,d,t)=>{
  K.bg('paper',t,{dim:.1});
  K.timeline(640,170,1120,[{pos:.04,label:'Rel-8',sub:'EPS（4G の EPC）',col:BLUE},{pos:.4,label:'Rel-15',sub:'5G の最初',col:GREEN},{pos:.6,label:'Rel-16',col:SWC},{pos:.78,label:'Rel-17',col:SWC},{pos:.96,label:'Rel-18',sub:'5G-Advanced',col:GOLD}],seg(u,.6,5),{});
  const a=seg(u,6,6.8);
  txt('同じ TS にも、リリースごとに版がある',640,350,26,INK,{w:900,a});
  K.digits(640,450,'x.y.z',[{n:1,label:'リリース',sub:'15 なら Rel-15',col:GOLD},{n:1,label:'',col:DIM},{n:1,label:'技術的な改版',col:BLUE},{n:1,label:'',col:DIM},{n:1,label:'編集上の改版',col:GREEN}],{cell:80,gap:70,k:seg(u,7,11)*5,a});
  pill('機器が対応しているリリースを確認して、その版を読む',640,630,GOLD,{size:22,a:seg(u,11.6,12.4),glow:GOLD});
},'cool');
cap(.5,6.3,'リリースは世代の区切り。4G は Rel-8、5G は Rel-15 から。');
cap(6.8,11.6,'版は x.y.z。x がリリースで、15 なら Rel-15。');
cap(11.9,14.7,'機器が対応する版を読む。');
ev(1,'tick');ev(2.4,'tick');ev(3.6,'tick');ev(7.2,'blip');ev(11.8,'ok');

// ===== 6 入手先と、規格でないもの =====
scene(14,'手に入れる',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.3});
  K.zone(40,100,560,440,'入手先',TEAL,{a:seg(u,.2,.8),fill:'rgba(95,195,199,.05)'});
  K.cloud(180,290,{s:1.2,label:'3GPP の公式サイト',a:seg(u,.8,1.4)});
  K.laptop(480,290,{s:1.2,label:'自分の PC',a:seg(u,1.6,2.2)});
  K.link([[270,290],[390,290]],TEAL,{k:seg(u,2.2,3.2),arrow:1,dots:3,t});
  pill('無償でダウンロード',325,200,GREEN,{size:20,a:seg(u,3.2,3.9)});
  pill('規格のページ',320,410,TEAL,{size:20,a:seg(u,3.8,4.4)});
  pill('規格のアーカイブ（ftp 形式の一覧）',320,470,TEAL,{size:20,a:seg(u,4.4,5)});
  K.zone(640,100,600,440,'規格ではないもの',GOLD,{a:seg(u,5.6,6.2),fill:'rgba(240,200,80,.04)'});
  [['TR（技術報告）','検討結果の資料','従うべきものではない',BLUE],['GSMA の文書','運用の取り決め','事業者間で使う',GREEN],['ブログや解説','規格の簡略化','値は規格に戻る',RED]].forEach((r,i)=>{
    const px=745+i*195,e=seg(u,6.4+i*1.3,7+i*1.3);
    K.doc(px,270,{s:.85,lines:4,label:r[0],col:r[3],a:e});
    txt(r[1],px,400,17,INK,{w:700,a:e});txt(r[2],px,430,17,DIM,{w:600,a:e})});
  K.warn(1180,160,{s:.5,a:seg(u,6,6.6)});
  pill('IE の名前や値を確かめるときは、必ず規格に戻る',640,620,GOLD,{size:21,a:seg(u,11,11.8)});
},'warm');
cap(.5,5.8,'規格は、公式サイトから、無償で手に入る。');
cap(6.1,10.6,'技術報告も、GSMA の文書も、規格ではない。');
cap(10.9,13.6,'値を確かめるなら、規格に戻る。');
ev(1,'blip');ev(3,'whoosh');ev(7,'tick');ev(8.3,'tick');ev(9.6,'tick');

// ===== 7 読む順番 =====
scene(16,'読む順番',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const cur=seg(u,1.2,9.6)*4,row=Math.min(2,Math.floor(cur));
  K.steps(640,140,1160,[{label:'全体像',sub:'誰が何を'},{label:'手順',sub:'順番と処理'},{label:'メッセージ',sub:'IE'},{label:'原因値',sub:'Cause'}],cur,{t});
  K.table(150,250,{cols:[{label:'段',w:230},{label:'4G',w:380},{label:'5G',w:380}],rows:[['全体像','TS 23.401 の概要','TS 23.501'],['手順','TS 23.401 の手順','TS 23.502'],['メッセージ（NAS）','TS 24.301','TS 24.501']],k:Math.min(3,cur+.4),hl:[[row,-1,GOLD]],rowH:56,size:20,col:SWC});
  const p=seg(u,10.6,11.4);
  arrow(640,500,640,548,GOLD,{lw:3,h:12,a:p});
  pill('ステージ 2 と 3 が食い違って見えたら、ステージ 3 の記述が形を決める',640,590,GOLD,{size:20,a:p,glow:GOLD});
  pill('両方の版を確認する',640,640,SWC,{size:19,a:seg(u,12.4,13.1)});
},'cool');
cap(.5,5.8,'読む順番は、全体像、手順、メッセージ、原因値。');
cap(6.2,11,'4G は 23.401 の一冊。5G は全体像と手順が別。');
cap(11.2,15.4,'食い違ったら、ステージ 3。両方の版も確かめる。');
ev(1.6,'tick');ev(4,'tick');ev(6.6,'tick');ev(9,'tick');ev(11,'blip');

// ===== 8 知りたいこと → 引く規格 =====
scene(15,'知りたいことから引く',TAG,(u,d,t)=>{
  K.bg('paper',t,{dim:.1});
  txt('知りたいこと → 引く規格',640,50,30,INK,{w:900,a:seg(u,0,.7)});
  const R=[['Attach Request に何が入っているか','TS 24.301','手順は TS 23.401',GOLD],
           ['Create Session Request の IE、Cause','TS 29.274','',BLUE],
           ['S1 Setup Failure の Cause の値','TS 36.413','NGAP は TS 38.413',TEAL],
           ['5G の登録で呼ばれる NF とサービス','TS 23.502','サービスは TS 29.5xx',GREEN],
           ['SUCI の構造、5G-GUTI のビット配置','TS 23.003','',SWC],
           ['PFCP の PDR／FAR／URR の項目','TS 29.244','',BLUE]];
  R.forEach((r,i)=>{const y=130+i*85,e=seg(u,1+i*1.5,1.6+i*1.5);
    rr(60,y-30,560,60,14,{fill:'rgba(8,16,30,.94)',stroke:r[3],lw:i?2.5:3.5,a:e,glow:i?null:r[3],blur:12});
    K.fit(r[0],340,y+1,520,20,INK,{w:700,a:e});
    K.link([[622,y],[858,y]],r[3],{k:seg(u,1.5+i*1.5,2.3+i*1.5),arrow:1,a:e});
    K.node(1030,y,330,66,r[1],{icon:'doc',col:r[3],sub:r[2]||undefined,a:seg(u,2+i*1.5,2.6+i*1.5),hit:i===0?seg(u,2.4,3.2):0})});
  pill('サービス名から規格を引く索引を、自分で作っておくと楽',640,650,GOLD,{size:20,a:seg(u,11.6,12.4)});
  sw_note('章の表から、6 行',1);
},'cool');
cap(.5,6.4,'疑問から、規格を引く。Attach Request の中身は、24.301。');
cap(6.8,11.6,'手順は 23.401。ほかの疑問も、引き先は決まっている。');
cap(12,14.8,'5G は、索引を自分で作ろう。');
ev(2,'tick');ev(3.5,'tick');ev(6.5,'tick');ev(9.5,'tick');ev(12,'blip');

// ===== 9 目次から入る → 番号つきの説明 =====
scene(17,'目次から入る',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.25});
  const A=1-seg(u,7,7.6),B=seg(u,7.6,8.4);
  if(A>0){
    const z=ease(seg(u,2.6,4))*(1-ease(seg(u,5.8,6.8)));
    K.camTo(z,[640,360,1],[640,300,1.4],()=>{
      sw_page(430,80,420,540,A);
      txt('目次',640,120,26,INK,{w:900,a:A});
      for(let i=0;i<6;i++){const y=190+i*66,hot=i===1||i===3,col=i===1?TEAL:i===3?GOLD:DIM;
        const e=seg(u,.5+i*.25,1+i*.25)*A;
        rr(470,y-20,300,40,10,{fill:hot?'rgba(8,16,30,.9)':'rgba(120,140,170,.2)',stroke:hot?col:null,lw:2.5,a:e,glow:hot?col:null,blur:10});
        if(hot)txt(i===1?'手順の名前':'メッセージの名前',620,y+1,18,col,{w:800,a:e});
        rr(790,y-8,30,16,6,{fill:'rgba(120,140,170,.35)',a:e})}
    });
    pill('必要な節を探して、そこだけ読む',640,660,GOLD,{size:22,a:seg(u,4.4,5.2)*A,glow:GOLD});
    pill('全部を頭から読まない',640,42,SWC,{size:20,a:seg(u,1.4,2.2)*(1-seg(u,2.4,2.9))*A});
  }
  if(B>0){
    txt('手順は、図の下の「番号つきの説明」まで',640,50,28,INK,{w:900,a:B});
    sw_page(50,100,520,500,B);
    txt('図',90,134,22,SWC,{w:900,a:B,al:'left'});
    [[170,'ノード'],[450,'ノード']].forEach(p=>{line(p[0],220,p[0],560,DIM,2,{dash:[8,6],a:B});pill(p[1],p[0],190,SWC,{size:18,a:B})});
    [[280,0],[370,1],[460,2]].forEach((r,i)=>{const e=seg(u,8.8+i*1.2,9.6+i*1.2),fl=i===1;
      K.link(fl?[[450,r[0]],[170,r[0]]]:[[170,r[0]],[450,r[0]]],i===2?GOLD:SWC,{k:e,arrow:1,a:B,dash:fl});
      K.badge(String(i+1),110,r[0],i===2?GOLD:SWC,{a:e*B,r:16})});
    txt('番号つきの説明',900,134,22,SWC,{w:900,a:B});
    [0,1].forEach(i=>{const e=seg(u,11.4+i*.8,12+i*.8)*B,y=210+i*100;K.badge(String(i+1),640,y,SWC,{a:e,r:16});rr(680,y-16,520,32,8,{fill:'rgba(120,140,170,.3)',a:e})});
    const c=seg(u,13.2,14)*B;
    K.badge('3',640,410,GOLD,{a:c,r:16,fill:1});rr(670,380,540,60,12,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:3,a:c,glow:GOLD,blur:12});txt('「〜の場合は、…」',940,411,22,GOLD,{w:800,a:c});
    pill('図だけでは、条件が抜ける',940,500,RED,{size:22,a:seg(u,14.4,15.2)*B,glow:RED});
    sw_note('図は説明用のイメージ',B);
  }
},'cool');
cap(.5,6.8,'まず、目次から入る。手順の名前、メッセージの名前を探す。');
cap(7.8,12.2,'手順は、図の下の、番号つきの説明まで読む。');
cap(12.6,16.2,'図だけでは、「〜の場合」という条件が抜けるからだ。');
ev(1,'tick');ev(3,'whoosh');ev(9,'tick');ev(10.2,'tick');ev(11.4,'tick');ev(13.4,'blip');

// ===== 10 IE の表と、shall・should・may =====
scene(16,'IE の表を読む',TAG,(u,d,t)=>{
  K.bg('grid',t);
  txt('IE の表（Presence）と、言葉の強さ',640,50,28,INK,{w:900,a:seg(u,0,.7)});
  K.table(60,120,{cols:[{label:'Presence',w:170,mono:true,al:'c'},{label:'意味',w:300}],rows:[['M','必須'],['O','任意'],['C','条件つき']],k:seg(u,.6,2.4)*3,hl:u>6?[[2,-1,GOLD]]:[],rowH:62,size:24,col:SWC});
  K.loupe(550,220+Math.min(2,Math.floor(seg(u,2.6,6)*3))*62+14*Math.sin(t*3),{s:.8,a:seg(u,2.6,3.2)*(1-seg(u,9.6,10.2))});
  pill('条件の文を見落とすと',320,420,RED,{size:21,a:seg(u,6.6,7.2)});
  pill('「IE が足りない」の原因が分からない',320,468,RED,{size:21,a:seg(u,7.2,7.8)});
  [['shall','必須',RED,9.4],['should','推奨',GOLD,11],['may','任意',GREEN,12.6]].forEach((r,i)=>{const y=190+i*130,e=seg(u,r[3],r[3]+.7);
    rr(700,y-50,530,100,16,{fill:'rgba(8,16,30,.94)',stroke:r[2],lw:3,a:e,glow:r[2],blur:12});
    K.mtxt(r[0],760,y,38,r[2],{al:'left',w:900,a:e});txt(r[1],1130,y+2,34,INK,{w:900,a:e});
    arrow(940,y,1010,y,r[2],{lw:3,h:12,a:e})});
},'cool');
cap(.5,6,'Presence の M は必須、O は任意、C は条件つき。');
cap(6.2,9.6,'C の条件を見落とすと、理由が分からない。');
cap(9.8,15.6,'shall は必須、should は推奨、may は任意。');
ev(1.2,'tick');ev(1.8,'tick');ev(2.4,'tick');ev(6.6,'no');ev(9.6,'tick');ev(11.2,'tick');ev(12.8,'tick');

// ===== 11 落とし穴：23 番台だけでは分からない／版 =====
scene(15,'落とし穴：23 番台だけでは分からない',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.4});
  txt('落とし穴：23 番台だけでは、メッセージの中身は分からない',640,48,26,RED,{w:900,a:seg(u,0,.7)});
  K.doc(190,240,{s:1.5,lines:5,label:'23 番台',sub:'手順の流れ',col:GOLD,a:seg(u,.5,1.1)});
  K.loupe(190+60*Math.sin(u*1.3),250+40*Math.sin(u*2.1),{s:.9,a:seg(u,1.4,2)*(1-seg(u,4.2,4.8))});
  K.cross(190,240,50,RED,seg(u,4.4,5)*.9);
  pill('IE と Cause は、ここにない',190,420,RED,{size:19,a:seg(u,4.8,5.4)});
  K.zone(430,110,800,290,'IE と Cause は、こちら',GREEN,{a:seg(u,5.6,6.2),fill:'rgba(120,210,150,.04)'});
  [['24 番台',GOLD],['29 番台',BLUE],['36／38 番台',TEAL]].forEach((r,i)=>{const px=560+i*230,e=seg(u,6.2+i*.5,6.8+i*.5);
    K.doc(px,260,{s:1.1,lines:4,label:r[0],col:r[1],a:e});check(px,175,34,GREEN,seg(u,7+i*.5,7.6+i*.5))});
  K.doc(150,560,{s:.75,lines:4,label:'ある版',col:DIM,a:seg(u,9,9.6)});
  arrow(230,560,360,560,SWC,{lw:3,h:12,a:seg(u,9.6,10.2)});
  K.doc(440,560,{s:.75,lines:4,label:'ちがう版',col:GOLD,a:seg(u,10,10.6)});
  K.badge('+',490,520,RED,{a:seg(u,10.6,11.2),r:16,fill:1});
  pill('版が違うと、IE や Cause が追加されている',900,545,RED,{size:20,a:seg(u,10.8,11.6)});
  pill('機器の対応リリースの版で確かめる',900,605,GOLD,{size:20,a:seg(u,12.6,13.4)});
  sw_note('「ある版」「ちがう版」は説明用の例',seg(u,9,9.6));
},'tense');
cap(.5,6,'23 番台は、手順の流れ。IE と Cause は、ここにはない。');
cap(6.4,9.8,'中身は 24、29、36、38 番台。');
cap(10,14.6,'版が違うと、IE や Cause が足されることもある。');
ev(1.6,'blip');ev(4.4,'no');ev(6.4,'tick');ev(7.2,'ok');ev(8.2,'ok');ev(10.8,'no');

// ===== 12 落とし穴：規格どおりでも、つながらない =====
scene(15,'落とし穴：規格どおりでも、つながらない',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.4});
  txt('落とし穴：規格どおりなのに、相互接続しない',640,48,26,RED,{w:900,a:seg(u,0,.7)});
  K.doc(640,150,{s:.85,lines:4,label:'規格',col:SWC,a:seg(u,.4,1)});
  K.tcu(200,260,{s:1.2,label:'機器 A',a:seg(u,1,1.6)});K.router(1080,260,{s:1.2,label:'機器 B',a:seg(u,1.2,1.8)});
  [200,1080].forEach((px,i)=>{check(px,170,30,GREEN,seg(u,1.8+i*.4,2.4+i*.4));txt('規格どおり',px,138,19,GREEN,{w:800,a:seg(u,1.8+i*.4,2.4+i*.4)})});
  K.link([[290,260],[990,260]],RED,{k:seg(u,3,4.6)*.7,a:seg(u,3,3.4)});
  K.cross(780,260,40,RED,seg(u,4.6,5.2));K.burst(780,260,seg(u,4.6,5.4),RED);
  K.zone(90,380,1100,150,'規格の外で決まること',GOLD,{a:seg(u,5.6,6.2),fill:'rgba(240,200,80,.04)'});
  sw_row(['任意の機能（O／C）の対応','タイマー値','運用上の設定'],640,470,[BLUE,TEAL,GREEN],[seg(u,6.4,7),seg(u,7.2,7.8),seg(u,8,8.6)],21);
  pill('「実装による」「事業者の設定による」は、機器のマニュアルと事業者の運用で決まる',640,600,GOLD,{size:19,a:seg(u,10,10.8),glow:GOLD});
  sw_note('「機器 A」「機器 B」は説明用の例',seg(u,1,1.6));
},'tense');
cap(.5,5.5,'どちらも規格どおりなのに、つながらないことがある。');
cap(6,10,'任意の機能、タイマー値、運用上の設定は、規格の外。');
cap(10.4,14.6,'「実装による」とあれば、マニュアルと運用を確かめる。');
ev(2,'ok');ev(2.5,'ok');ev(4.8,'no');ev(6.6,'tick');ev(7.4,'tick');ev(8.2,'tick');

// ===== 13 まとめ =====
scene(9,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.recap(u,['知りたいことから、段階と番号で文書を選ぶ','全体像、手順、メッセージ、原因値の順に読む','目次から入り、番号つきの説明と IE の表まで','版と、規格の外にあることを、必ず確かめる'],{col:SWC});
},'bright');
cap(.5,8.5,'疑問から文書を選び、順に読み、版と規格の外を確かめる。');

// ===== 14 しめ =====
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'知りたいことから、文書へ','規格の歩き方'),'bright');
cap(.5,7.5,'疑問を一つ持って、段階と番号をたどる。それが、規格の歩き方だ。');
cap(8,13.5,'次に規格を開くときも、この順番で。');ev(.6,'ding');
