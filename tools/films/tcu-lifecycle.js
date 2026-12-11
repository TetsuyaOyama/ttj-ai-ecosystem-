// 一生を通して守る — 作る・起動する・更新する・手放す（通信の講義室 43 章。路線11 守る）
// 筋：1 台のクルマの通信機（TCU）が、一生の時間の帯の上を進む。その時々で、守り方がどう変わるかを追う。
const PK='#F28FB3';
const TAG=['SECURE FOR LIFE',PK];
const lcStage=['設計','製造','起動','運用','更新','移転・廃棄'];

// ---- 台本内の小さな部品（lc 接頭辞）----
// 右下の注記
function lcNote(s,a=1){txt(s,1244,702,14,DIM,{al:'right',w:600,a})}
// 上の帯（一生の 6 つの時期）。cur は 0〜5.99。通信機の小さな印が、その上を進む。
function lcBand(cur,y,a=1,t=0){
  const cx=i=>130+i*204,c=Math.max(0,Math.min(5,cur)),now=Math.min(5,Math.floor(cur+.0001));
  for(let i=0;i<5;i++)line(cx(i)+88,y,cx(i+1)-88,y,i<now?PK:'rgba(147,160,181,.5)',3,{a});
  lcStage.forEach((s,i)=>{
    const cur_=i===now,past=i<now,col=cur_?PK:past?GREEN:DIM;
    rr(cx(i)-88,y-22,176,44,12,{fill:cur_?'rgba(242,143,179,.22)':'rgba(8,16,30,.9)',stroke:col,lw:cur_?3:2,glow:cur_?PK:null,blur:16,a:a*(cur_||past?1:.65)});
    txt(s,cx(i),y+1,19,cur_?INK:past?INK:DIM,{w:800,a:a*(cur_||past?1:.8)});
    if(past)check(cx(i)-72,y-14,9,GREEN,a)});
  const px=cx(0)+c*204;
  K.tcu(px-71,y,{s:.4,a:a*.95,col:PK})}
// 札を横に並べる（中心 cx、高さ y）。a は札ごとの濃さの配列
function lcRow(items,cx,y,col,a,size){size=size||18;
  const ws=items.map(s=>tw(s,size,700)+26),gap=16,tot=ws.reduce((p,q)=>p+q,0)+gap*(items.length-1);let px=cx-tot/2;
  items.forEach((s,i)=>{const c=Array.isArray(col)?col[i]:col;pill(s,px+ws[i]/2,y,c,{size,a:a[i]});px+=ws[i]+gap})}
// 2 点のあいだを動く（0〜1）
function lcLerp(p,q,k){return[p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k]}

// ============================================================ 1. 題
scene(7,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  title('一生を通して守る','作る・起動する・更新する・手放す',seg(u,.4,1.4),{y:230,size:68,k:'クルマの通信機の、一生',kc:PK});
  lcBand(seg(u,1.6,5.2)*5.4,500,seg(u,1.2,2),t);
},'cool');
cap(.5,6.5,'クルマの通信機を、一生を通して守る。');ev(.6,'ding');ev(2,'tick');ev(4,'tick');

// ============================================================ 2. つかみ
scene(10,'守りは、出荷の日で終わり？',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.qa(u,['守りは、出荷の日で','終わりだろうか'],{sub:'通信機の守りは、時とともに変わる',col:PK});
},'tense');
cap(.5,9.5,'出荷の日で、守りは終わり？ いいえ、時とともに変わる。');ev(.6,'blip');ev(3,'ping');

// ============================================================ 3. 一生の帯
scene(15,'一生の時間の帯',TAG,(u,d,t)=>{
  K.bg('paper',t);
  txt('1 台の通信機が、一生を進む',640,64,32,INK,{w:900,a:seg(u,0,.7)});
  const p=seg(u,1.5,2.2)+seg(u,3.5,4.2)+seg(u,5.5,6.2)+seg(u,7.5,8.2)+seg(u,9.5,10.2)+seg(u,11.5,12.2)*.0;
  const items=[{label:'設計',sub:'決める'},{label:'製造',sub:'鍵を入れる'},{label:'起動',sub:'確かめる'},{label:'運用',sub:'管理する'},{label:'更新',sub:'入れ替える'},{label:['移転・','廃棄'],sub:'手放す'}];
  K.steps(640,380,1180,items,Math.min(p,5.01)+(u>11?1:0),{t});
  const C=i=>50+85.8+i*201.67;
  const pp=Math.min(p,5);
  K.tcu(C(0)+pp*201.67,240,{s:1.3,a:seg(u,.8,1.4),col:PK});
  K.rings(C(0)+pp*201.67,240,t,PK,{max:60,a:.5*seg(u,1,1.6),clip:[C(0)+pp*201.67-70,190,140,100]});
  const W=['信頼の起点','端末別の鍵','次を確かめる','権限を絞る','中身を確かめる','別々に整理'];
  const ST=[1.8,3.8,5.8,7.8,9.8,11.8];
  W.forEach((s,i)=>pill(s,C(i),500,[GOLD,TEAL,BLUE,GREEN,RED,PK][i],{size:18,a:seg(u,ST[i],ST[i]+.6)}));
  txt('その時々で、守り方が変わる',640,610,26,PK,{w:800,a:seg(u,12.6,13.4)});
},'cool');
cap(.5,7,'作る、起動する、更新する、手放す。その時々で、守り方が変わる。');
cap(7.5,14.5,'量産の鍵の注入から、中古車の所有者の変更まで。');
ev(1.6,'tick');ev(3.6,'tick');ev(5.6,'tick');ev(7.6,'tick');ev(9.6,'tick');ev(12,'ok');

// ============================================================ 4. 設計
scene(12,'設計：何を、どこに置くか',TAG,(u,d,t)=>{
  K.bg('paper',t);
  lcBand(0,70,seg(u,0,.6),t);
  const a=seg(u,.4,1.2);
  K.tcu(640,380,{s:2.6,col:BLUE,a});
  const C=[[470,330,150,225,'信頼の起点',GOLD],[470,420,120,330,'boot chain',TEAL],[470,490,200,435,'実行権限',GREEN],
           [810,320,1130,225,'鍵の置き場',GOLD],[810,400,1150,330,'診断口',RED],[810,480,1110,435,'データ保持',BLUE]];
  C.forEach((c,i)=>{const q=seg(u,1.6+i*.9,2.3+i*.9);if(q>0){K.callout(c[0],c[1],c[2],c[3],c[4],c[5],{size:20,a:q})}});
  pill('安全の仕組みとの関係も、TARA と併せて考える',640,600,PK,{size:20,a:seg(u,8,8.8)});
  lcNote('図は説明用のイメージ',seg(u,.6,1.2));
},'cool');
cap(.5,6,'まず設計。信頼の起点、鍵の置き場、診断口などを決める。');
cap(6.5,11.5,'安全の仕組みとの関係も、あわせて考える。');
for(let i=0;i<6;i++)ev(1.8+i*.9,'tick');

// ============================================================ 5. 製造
scene(18,'製造：端末ごとの鍵を入れる',TAG,(u,d,t)=>{
  K.bg('factory',t,{dim:.15});
  lcBand(1,70,seg(u,0,.6),t);
  K.zone(50,130,610,330,'保護された工程',GREEN,{a:seg(u,.5,1.1),fill:'rgba(143,211,166,.05)'});
  K.safe(160,300,{s:1.1,label:'鍵',a:seg(u,.8,1.4),dial:u*.8});
  const X=[360,480,600],KC=[TEAL,GOLD,BLUE];
  X.forEach((xx,i)=>{K.tcu(xx,320,{s:.75,a:seg(u,1.2+i*.2,1.8+i*.2),col:PK});
    const q=ease(seg(u,2.4+i*1.3,3.6+i*1.3));
    if(q>0){const pos=lcLerp([235,300],[xx,248],q);keyIcon(pos[0],pos[1]-4*Math.sin(q*3.14)*6,34,KC[i],1);
      if(q>=1)K.burst(xx,248,seg(u,3.6+i*1.3,4.3+i*1.3),KC[i],{r:30})}});
  pill('端末ごとに別の鍵',480,395,GREEN,{size:19,a:seg(u,6.4,7)});
  txt('次に、取り除いて、合わせる',960,150,22,INK,{w:800,a:seg(u,7.4,8)});
  K.checklist(700,180,520,['試験用の資格情報を取り除く','EID を照合する','シリアルを照合する','証明書を照合する','出荷先を照合する'],seg(u,8,12.5)*5,{rowH:54,col:PK});
  pill('鍵が漏れると、なりすましの恐れ',340,520,RED,{size:19,a:seg(u,13.4,14.2)});
  lcNote('鍵の色は、別の鍵を表す説明用のイメージ',seg(u,.6,1.2));
},'warm');
cap(.5,7,'製造では、端末ごとの鍵を、保護された工程で生成または注入する。');
cap(7.5,13,'試験用の資格情報は取り除き、EID などを照合する。');
cap(13.5,17.5,'鍵が漏れると、なりすましの恐れがある。');
ev(2.6,'press');ev(3.9,'press');ev(5.2,'press');for(let i=0;i<5;i++)ev(8.4+i*.9,'tick');ev(13.5,'no');

// ============================================================ 6. 起動
scene(15,'起動：次の段階を確かめる',TAG,(u,d,t)=>{
  K.bg('grid',t);
  lcBand(2,70,seg(u,0,.6),t);
  K.zone(40,150,770,300,'起動の連鎖（段の数は例）',BLUE,{a:seg(u,.4,1),fill:'rgba(127,168,245,.05)'});
  const N=[[150,'段階 1'],[420,'段階 2'],[690,'段階 3']];
  N.forEach((n,i)=>K.node(n[0],320,200,76,n[1],{icon:'gear',col:BLUE,sub:i<2?'次を検証':'起動の完了',a:seg(u,.8+i*.3,1.4+i*.3),hit:seg(u,2.8+i*3,3.6+i*3)}));
  [[0,1],[1,2]].forEach((e,i)=>{
    const P=[[N[e[0]][0]+102,320],[N[e[1]][0]-102,320]];
    const k0=2+i*2.6;
    K.link(P,GREEN,{k:seg(u,k0,k0+.8),arrow:1});
    pill('署名と許容版を検証',(P[0][0]+P[1][0])/2,248,GREEN,{size:17,a:seg(u,k0+.4,k0+1)});
    if(seg(u,k0,k0+1)>=1)check((P[0][0]+P[1][0])/2,395,22,GREEN,seg(u,k0+.9,k0+1.4))});
  K.zone(850,150,380,300,'起動のあと',GOLD,{a:seg(u,8,8.6),fill:'rgba(217,184,74,.05)'});
  pill('アプリの認可',1040,260,GOLD,{size:20,a:seg(u,8.8,9.4)});
  pill('脆弱性の管理',1040,330,GOLD,{size:20,a:seg(u,9.2,9.8)});
  K.stamp('別に必要',1040,405,GOLD,seg(u,10,10.6),{size:30});
  pill('Secure Boot が有効でも、ここから先は別の守り',640,540,PK,{size:22,a:seg(u,11,11.8)});
  lcNote('段の数は説明用のイメージ',seg(u,.6,1.2));
},'cool');
cap(.5,8,'起動では、各段階が次の署名と許容版を確かめる。');
cap(8.5,14.5,'ただし起動後のアプリの認可は、別に必要だ。');
ev(2.4,'tick');ev(3.2,'ok');ev(5,'tick');ev(5.8,'ok');ev(10,'big');

// ============================================================ 7. 運用
scene(13,'運用：期限つきの例外',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.3});
  lcBand(3,70,seg(u,0,.6),t);
  const open=seg(u,3,3.4)*(1-seg(u,9,9.4));
  K.tcu(180,330,{s:1.4,label:'通信機',a:seg(u,.5,1.1),col:PK,t});
  K.link([[260,330],[350,330]],DIM,{dim:1,a:seg(u,1,1.6)});
  K.node(470,330,230,84,'診断口',{icon:'wrench',col:open>.5?GOLD:RED,sub:open>.5?'例外で開いている':'ふだんは閉じている',led:open>.5?GOLD:RED,a:seg(u,1,1.6),hit:seg(u,3,3.8)});
  pill('デバッグの例外解除',470,240,GOLD,{size:18,a:seg(u,3,3.6)});
  const ck=seg(u,3.8,9);
  K.clock(780,330,{s:1.1,h:3*ck,label:'期限',a:seg(u,3.6,4.2)});
  K.doc(1020,330,{s:1.2,lines:4,label:'作業記録',a:seg(u,4.4,5)});
  pill('期限つき',780,245,GOLD,{size:18,a:seg(u,4.2,4.8)});
  pill('記録つき',1020,245,GOLD,{size:18,a:seg(u,5,5.6)});
  K.stamp('閉じる',470,445,GREEN,seg(u,9.4,10),{size:28});
  txt('運用で、管理しつづけること',640,525,22,INK,{w:800,a:seg(u,6,6.6)});
  lcRow(['最小権限','分離','ログ','異常検知','証明書更新','時刻'],640,590,[GOLD,TEAL,BLUE,GREEN,RED,PK],[6.4,6.8,7.2,7.6,8,8.4].map(s=>seg(u,s,s+.5)),19);
  lcNote('図は説明用のイメージ',seg(u,.6,1.2));
},'cool');
cap(.5,6.5,'運用では、権限を絞り、記録を残し、時刻も管理する。');
cap(7,12.5,'デバッグの例外は、期限と作業記録をつけて開ける。');
ev(3,'click');ev(5,'tick');ev(9.4,'ok');

// ============================================================ 8. 落とし穴：証明書の期限
scene(15,'落とし穴：期限が切れてから',TAG,(u,d,t)=>{
  K.bg('paper',t);
  lcBand(3,70,seg(u,0,.6),t);
  txt('① 期限の前に、重ねて更新する',60,135,22,INK,{w:800,al:'left',a:seg(u,.5,1.1)});
  const g1=ease(seg(u,1.2,2.6)),g2=ease(seg(u,2.6,4));
  rr(120,170,520*g1,36,10,{fill:'rgba(92,195,199,.25)',stroke:TEAL,lw:2.5});
  if(g1>.6)txt('今の証明書',380,188,18,INK,{w:700,a:seg(u,1.8,2.4)});
  rr(420,216,520*g2,36,10,{fill:'rgba(217,184,74,.25)',stroke:GOLD,lw:2.5});
  if(g2>.6)txt('新しい証明書',680,234,18,INK,{w:700,a:seg(u,3.4,4)});
  line(640,160,640,262,RED,2.5,{dash:[6,5],a:seg(u,2.2,2.8)});
  txt('期限',640,148,17,RED,{w:800,a:seg(u,2.2,2.8)});
  rr(420,160,220,98,10,{stroke:GOLD,lw:2.5,dash:[8,6],a:seg(u,4.2,4.8)});
  pill('重なる期間',530,292,GOLD,{size:18,a:seg(u,4.4,5)});
  check(1010,210,30,GREEN,seg(u,4.8,5.4));
  line(60,330,1220,330,'rgba(147,160,181,.35)',1.5,{a:seg(u,5.4,6)});
  txt('② 期限が切れたあと',60,362,22,INK,{w:800,al:'left',a:seg(u,6,6.6)});
  K.tcu(230,490,{s:1.1,label:'通信機',a:seg(u,6.2,6.8),col:PK});
  K.cloud(870,490,{s:1.1,label:'サーバー',a:seg(u,6.4,7)});
  K.link([[310,490],[790,490]],RED,{k:seg(u,7,8),dim:1,a:seg(u,7,7.6)});
  K.cross(580,490,30,RED,seg(u,8,8.6));
  pill('mTLS が使えない',550,440,RED,{size:18,a:seg(u,7.6,8.2)});
  pill('同じ接続での更新要求は、届かない',550,545,RED,{size:18,a:seg(u,8.6,9.2)});
  pill('救済の道でも、端末の真正性と所有関係を確認する',640,620,GOLD,{size:19,a:seg(u,10.6,11.4)});
  pill('証明書の検証を、全車で止める抜け道にはしない',640,668,GOLD,{size:19,a:seg(u,12,12.8)});
  lcNote('図は説明用のイメージ',seg(u,.6,1.2));
},'tense');
cap(.5,6.5,'証明書は、期限の前に、重ねて更新する。');
cap(7,14.5,'切れてからでは、同じ接続で更新を頼んでも、届かない。');
ev(1.4,'tick');ev(2.8,'tick');ev(8,'no');ev(10.8,'ok');

// ============================================================ 9. 更新：中身を確かめる
scene(14,'更新：中身を確かめる',TAG,(u,d,t)=>{
  K.bg('grid',t);
  lcBand(4,70,seg(u,0,.6),t);
  pill('配信の通信は TLS。それに加えて、中身も確かめる',640,150,PK,{size:21,a:seg(u,.6,1.4)});
  K.doc(140,300,{s:1.2,lines:4,label:'metadata',a:seg(u,1.2,1.8)});
  K.file(140,480,{s:1.2,ext:'.bin',label:'成果物',a:seg(u,1.6,2.2)});
  K.link([[220,300],[320,360]],GOLD,{k:seg(u,2.2,2.8),arrow:1,a:seg(u,2.2,2.6)});
  K.link([[220,480],[320,420]],GOLD,{k:seg(u,2.4,3),arrow:1,a:seg(u,2.4,2.8)});
  K.matrix(340,235,{rows:['署名','対象','版','依存'],cols:['metadata','成果物'],cells:[[1,1],[1,1],[1,1],[1,1]],k:seg(u,3,8)*4,colW:140,labW:120,rowH:54,legend:false});
  K.tcu(990,380,{s:1.7,label:'通信機',a:seg(u,.8,1.4),col:PK,t});
  K.link([[740,380],[900,380]],GREEN,{k:seg(u,8.2,9),arrow:1,a:seg(u,8.2,8.6)});
  K.burst(990,380,seg(u,9,9.7),GREEN);
  check(1130,300,34,GREEN,seg(u,9,9.6));
  pill('確かめてから、入れる',640,620,GOLD,{size:24,a:seg(u,10,10.8)});
},'cool');
cap(.5,6.5,'更新は、運ぶ通信を守るだけでは足りない。');
cap(7,13.5,'中身の署名、対象、版、依存を、確かめてから入れる。');
ev(2.4,'blip');for(let i=0;i<4;i++)ev(3.6+i*1.2,'tick');ev(9,'ok');

// ============================================================ 10. 更新：旧版へ戻れる？ 壊れたら？
scene(16,'更新：戻れる、でも戻れない',TAG,(u,d,t)=>{
  K.bg('grid',t);
  lcBand(4,70,seg(u,0,.6),t);
  const [L,R]=K.split(seg(u,.4,1.1),{lt:'古い版へ自由に戻せたら',rt:'壊れた更新から戻れなければ',lc:RED,rc:GREEN,y0:110,y1:600});
  // 左：版のはしご
  const lx=L[0]+L[2]/2-40,ys=[500,430,360,290];
  const nm=['版 1','版 2','版 3','版 4'];
  ys.forEach((y,i)=>{const low=i<2;const aa=seg(u,1.2+i*.3,1.8+i*.3);
    rr(lx-70,y-24,140,48,10,{fill:low?'rgba(240,117,106,.16)':'rgba(143,211,166,.14)',stroke:low?RED:GREEN,lw:2.5,a:aa});
    txt(nm[i],lx,y,20,INK,{w:800,a:aa})});
  const ml=seg(u,3.2,3.8);
  line(lx-85,395,lx+230,395,GOLD,3.5,{dash:[10,7],a:ml,glow:GOLD});
  pill('許容する最低版',L[0]+95,395,GOLD,{size:17,a:ml});
  K.tcu(lx+170,290,{s:.7,a:seg(u,1.4,2),col:PK});
  const dn=ease(seg(u,4.6,6));
  const py=290+dn*(395-290-10);
  if(dn>0){arrow(lx+170,330,lx+170,330+(py-290),RED,{lw:3,h:11,a:seg(u,4.6,5)})}
  K.cross(lx+170,400,26,RED,seg(u,6,6.5));
  pill('既知の脆弱な旧版',lx,555,RED,{size:17,a:seg(u,6.4,7)});
  // 右：復旧
  const rx=R[0]+R[2]/2;
  K.node(rx,200,250,70,'壊れた更新',{icon:'warn',col:RED,sub:'途中で失敗',led:RED,a:seg(u,7.6,8.2)});
  K.link([[rx,238],[rx,300]],GREEN,{k:seg(u,8.4,9.2),arrow:1,a:seg(u,8.4,8.8)});
  K.node(rx,340,250,70,'復旧イメージ',{icon:'doc',col:GREEN,sub:'認可されたもの',led:GREEN,a:seg(u,8.8,9.4),hit:seg(u,9.4,10.2)});
  K.link([[rx,378],[rx,440]],GREEN,{k:seg(u,10.2,11),arrow:1,a:seg(u,10.2,10.6)});
  K.tcu(rx,500,{s:.9,a:seg(u,10.6,11.2),col:PK});
  check(rx+90,490,26,GREEN,seg(u,11.2,11.8));
  pill('鍵の世代',R[0]+90,300,BLUE,{size:17,a:seg(u,11.8,12.4)});
  pill('緊急解除の承認',R[0]+R[2]-100,430,BLUE,{size:17,a:seg(u,12.2,12.8)});
  pill('A/B 構成は選択肢の一つ。あるだけでは、安全な更新とは言えない',640,650,PK,{size:19,a:seg(u,13,13.8)});
  lcNote('版の名前は説明用の例',seg(u,.6,1.2));
},'tense');
cap(.5,7.5,'古い版へ自由に戻れると、更新の意味が失われる。');
cap(8,15.5,'かといって、壊れた更新から復旧できないと、可用性を損なう。');
ev(3.4,'click');ev(6,'no');ev(9.4,'tick');ev(11.2,'ok');

// ============================================================ 11. 更新：段階配信と、途中の失敗
scene(13,'更新：段階を分けて、備える',TAG,(u,d,t)=>{
  K.bg('night',t,{dim:.2,ground:false});
  lcBand(4,70,seg(u,0,.6),t);
  txt('段階配信：まとめて全部ではなく、段階を分ける',640,140,22,INK,{w:800,a:seg(u,.5,1.2)});
  const G=[[0,1],[2,3,4],[5,6,7,8]];
  const st=[1.5,3.2,4.9];
  for(let i=0;i<9;i++){const xx=170+i*117,col=i<9?PK:PK;
    const gi=i<2?0:i<5?1:2,q=seg(u,st[gi],st[gi]+.7);
    K.tcu(xx,240,{s:.62,a:seg(u,.6+i*.05,1.1+i*.05),col:q>.5?GREEN:DIM});
    if(q>0&&q<1)K.burst(xx,240,q,GREEN,{r:30});
    if(q>=1)check(xx+30,202,14,GREEN,1)}
  txt('途中で起こりうること',640,370,22,INK,{w:800,a:seg(u,6,6.6)});
  K.battery(300,480,{s:1,v:.12,label:'電源断',a:seg(u,6.4,7)});
  K.link([[540,480],[600,480]],RED,{dim:1,a:seg(u,7,7.6),k:seg(u,7,7.6)});
  K.cross(620,480,22,RED,seg(u,7.4,8));
  K.link([[640,480],[700,480]],RED,{dim:1,a:seg(u,7,7.6),k:seg(u,7,7.6)});
  txt('通信断',620,540,17,INK,{w:700,a:seg(u,7,7.6)});
  K.db(980,480,{s:1,label:'容量不足',a:seg(u,7.6,8.2),col:GOLD});
  pill('どれにも、復旧の道を用意する',640,630,GREEN,{size:22,a:seg(u,9.6,10.4)});
  lcNote('台数・順番は説明用のイメージ',seg(u,.6,1.2));
},'cool');
cap(.5,6.5,'配信は段階を分け、途中の失敗にも備える。');
cap(7,12.5,'電源断、通信断、容量不足でも、復旧できるように。');
ev(1.5,'ok');ev(3.2,'ok');ev(4.9,'ok');ev(6.6,'no');ev(7.6,'no');ev(9.8,'ok');

// ============================================================ 12. 手放す
scene(17,'手放す：別々に整理する',TAG,(u,d,t)=>{
  K.bg('desk',t,{dim:.3});
  lcBand(5,70,seg(u,0,.6),t);
  K.tcu(220,330,{s:1.6,label:'通信機',a:seg(u,.5,1.1),col:PK,t});
  const items=[{label:'所有者 token'},{label:'pairing'},{label:'個人データ'},{label:'デバイス証明書'},{label:'SIM 契約'}];
  txt('別々に整理する',950,140,24,INK,{w:800,a:seg(u,1.2,1.8)});
  K.checklist(690,170,520,items,seg(u,2,8.5)*5,{rowH:58,col:PK});
  K.sim(230,560,{s:.9,label:'SIM 契約',a:seg(u,9,9.6)});
  K.cross(230,560,34,RED,seg(u,9.8,10.4));
  pill('停止した',230,640,GOLD,{size:17,a:seg(u,9.8,10.4)});
  K.cloud(620,560,{s:.9,label:'サーバー',sub:'車両の権限',a:seg(u,10.6,11.2),col:BLUE});
  K.stamp('権限は残る',960,560,RED,seg(u,11.6,12.2),{size:32});
  pill('SIM 停止だけでは、サーバーの車両権限は消えない',900,662,RED,{size:19,a:seg(u,12.8,13.6)});
},'warm');
cap(.5,8,'手放すときは、所有者の権限や証明書などを、別々に整理する。');
cap(8.5,16.5,'SIM を止めただけでは、サーバー側の車両の権限は消えない。');
for(let i=0;i<5;i++)ev(2.2+i*1.3,'tick');ev(11,'big');

// ============================================================ 13. まとめ
scene(9,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.recap(u,['作る：端末ごとの鍵を、保護された工程で生成・注入','起動：各段階が、次の署名と許容版を確かめる','更新：中身を確かめ、最低版と復旧の道を決める','手放す：所有者・証明書・SIM を別々に整理する'],{col:PK});
},'bright');
cap(.5,8.5,'作る、起動する、更新する、手放す。その時々で、守りを変える。');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'守りは、一生ぶん','一生を通して守る'),'bright');
cap(.5,7.5,'出荷の日で終わらない。時とともに、守りを続ける。');
cap(8,13.5,'次のクルマでも、この帯で考えよう。');ev(.6,'ding');
