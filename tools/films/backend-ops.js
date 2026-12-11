// 鍵・監視・障害対応 — サーバーの守りを回す（路線11 守る）
// 筋：設計のあとの毎日の仕事を、3 つの輪（鍵・監視・障害対応）で描く。1 枚の証明書の「期限」が背骨。
const bC='#F28FB3';
const TAG=['BACKEND OPS',bC];
// ---- 台本内の小さな部品（bo 接頭辞）----
function bo_note(s,a=1){txt(s||'架空の例',1244,702,14,DIM,{al:'right',w:700,a})}
function bo_head(s,col,a=1){txt(s,640,52,30,col||INK,{w:900,a})}
// 楕円の輪：items=[{l,sub}]、k=進み（0〜n）。上から時計回りに置く。
function bo_ring(cx,cy,rx,ry,items,k,o={}){
  const n=items.length,col=o.col||bC,a=o.a==null?1:o.a,w=o.w||200,h=o.h||66;
  x.save();x.globalAlpha*=a*.4;x.strokeStyle=col;x.lineWidth=3;x.setLineDash([10,9]);x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.stroke();x.restore();
  const kk=Math.max(0,Math.min(k,n));
  if(kk>0){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=5;x.lineCap='round';x.shadowColor=col;x.shadowBlur=12;x.beginPath();x.ellipse(cx,cy,rx,ry,0,-Math.PI/2,-Math.PI/2+kk/n*Math.PI*2);x.stroke();x.restore()}
  items.forEach((it,i)=>{
    const an=-Math.PI/2+i/n*Math.PI*2,px=cx+Math.cos(an)*rx,py=cy+Math.sin(an)*ry,on=k>0&&k>=i-.05,q=k-i;
    K.node(px,py,w,h,it.l,{col:it.col||col,sub:it.sub,a:a*(on?1:.5),hit:(on&&q<.8)?Math.max(.01,q/.8):0});
  });
  if(kk>0&&kk<n){const an=-Math.PI/2+kk/n*Math.PI*2,px=cx+Math.cos(an)*rx,py=cy+Math.sin(an)*ry;return [px,py]}
  return null;
}
// 横の輪（概観）：1 本の列と、最後から最初へ戻る線
function bo_row(y,items,col,k,t,o={}){
  const n=items.length,x0=440,x1=1130,w=170,h=58,a=o.a==null?1:o.a,X=items.map((s,i)=>x0+i*(x1-x0)/(n-1)),dip=y+h/2+34;
  const loop=[...X.map(v=>[v,y]),[X[n-1],dip],[X[0],dip],[X[0],y+h/2+3]];
  K.link(loop,col,{dim:1,a:a*.7,arrow:1});
  K.flowDots(loop,t,col,{n:3,speed:.13,a:a*(o.fa==null?1:o.fa)});
  for(let i=0;i<n-1;i++)arrow(X[i]+w/2+4,y,X[i+1]-w/2-4,y,col,{lw:2.5,h:9,a:a*.85});
  items.forEach((s,i)=>{const on=k>=i+.01;K.node(X[i],y,w,h,s,{col,a:a*(on?1:.5),hit:(on&&k-i<.8)?Math.max(.01,(k-i)/.8):0})});
}
// 車の点（フリート）
function bo_car(px,py,col,a=1,r=9){circ(px,py,r,col,{a,glow:col,blur:10})}

// 1. 題 ----------------------------------------------------------------
scene(7,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const a=seg(u,.4,1.4);
  title('鍵・監視・障害対応','サーバーの守りを、回す',a,{y:230,size:64,k:'設計のあとの、毎日の仕事',kc:bC});
  const C=[[470,GOLD],[640,TEAL],[810,RED]];
  C.forEach((c,i)=>{const b=seg(u,1.2+i*.3,2+i*.3),an=t*1.2+i*2.1;
    circ(c[0],520,58,c[1],{stroke:1,lw:3,a:b*.6});
    circ(c[0]+Math.cos(an)*58,520+Math.sin(an)*58,8,c[1],{a:b,glow:c[1]})});
  keyIcon(470,520,44,GOLD,seg(u,1.6,2.2));
  K.eye(640,520,{s:.55,a:seg(u,1.9,2.5),t,look:Math.sin(t*1.5)});
  K.wrench(810,520,{s:.55,a:seg(u,2.2,2.8)});
},'cool');
cap(.5,6.5,'サーバーの守りは、設計して終わりではない。毎日、回していく。');ev(.6,'ding');ev(1.6,'tick');ev(2.2,'tick');

// 2. つかみ：設計が正しくても、止まる -------------------------------------
scene(13,'設計が正しくても、止まる',TAG,(u,d,t)=>{
  K.bg('grid',t);
  const stop=seg(u,7.2,8.2);
  K.doc(170,215,{s:1.2,lines:5,label:'設計書',a:seg(u,.4,1)});
  check(236,160,26,GREEN,seg(u,1.2,1.8));
  pill('設計は、正しい',365,215,GREEN,{size:19,a:seg(u,1.6,2.2)});
  K.server(640,215,{s:1.2,label:'サービスサーバー',t,on:1-.75*stop,a:seg(u,.6,1.2)});
  const C=[[300,'clock','期限切れ'],[640,'shield','権限の放置'],[980,'db','復旧の失敗']];
  C.forEach((c,i)=>{const b=seg(u,3+i*1.2,3.8+i*1.2);
    K.link([[c[0],420],[640,320]],RED,{dim:1,a:b,k:b});
    if(c[1]==='clock')K.clock(c[0],490,{s:1,label:c[2],h:10.5,a:b});
    if(c[1]==='shield')K.shield(c[0],490,{s:1,label:c[2],mark:'none',a:b,col:GOLD});
    if(c[1]==='db')K.db(c[0],490,{s:1,label:c[2],a:b,col:RED});
    K.burst(c[0],490,seg(u,3.3+i*1.2,4.1+i*1.2),RED)});
  K.warn(760,170,{s:.7,a:stop});
  K.stamp('止まる',900,215,RED,seg(u,8,8.7),{size:36});
  pill('だから、毎日の運用に落としこむ',640,650,bC,{size:22,a:seg(u,10.2,11)});
},'tense');
cap(.5,6,'設計書が正しくても、サービスは止まることがある。');
cap(6.2,10.2,'理由は、期限切れ、権限の放置、復旧の失敗。');
cap(10.4,12.9,'だから、毎日の運用にする。');
ev(1.4,'ok');ev(3.4,'blip');ev(4.6,'blip');ev(5.8,'blip');ev(8,'big');

// 3. 3 つの輪 ----------------------------------------------------------
scene(14,'運用の背骨は、3 つの輪',TAG,(u,d,t)=>{
  K.bg('paper',t);
  bo_head('運用の背骨は、3 つの輪',INK,seg(u,0,.7));
  const R=[
    [170,['作る','使う','取りかえる','失効させる'],GOLD,'鍵の輪'],
    [360,['見る','気づく','知らせる'],TEAL,'監視の輪'],
    [550,['止める','調べる','戻す','学ぶ'],RED,'障害対応の輪']];
  R.forEach((r,i)=>{
    const a=seg(u,.6+i*.3,1.4+i*.3),n=r[1].length,k=seg(u,2+i*3,5+i*3)*n;
    txt(r[3],130,r[0],26,r[2],{al:'left',w:900,a});
    if(i===0)keyIcon(80,r[0],44,GOLD,a);
    if(i===1)K.eye(80,r[0],{s:.5,a,t,look:Math.sin(t*1.5)});
    if(i===2)K.wrench(80,r[0],{s:.5,a});
    bo_row(r[0],r[1],r[2],k,t,{a,fa:seg(u,5+i*3,6+i*3)});
  });
  pill('輪は、1 回で終わらず、くり返し回る',640,665,bC,{size:21,a:seg(u,11.4,12.2)});
  bo_note('輪の区分と順は説明用の整理');
},'cool');
cap(.5,5.5,'運用の背骨は、3 つの輪。鍵の輪、監視の輪、障害対応の輪。');
cap(6,10,'どの輪も、最後まで行ったら、また最初に戻る。');
cap(10.4,13.6,'この輪を、毎日回す。');
for(let i=0;i<4;i++)ev(2.2+i*.7,'tick');for(let i=0;i<3;i++)ev(5.4+i*.9,'tick');for(let i=0;i<4;i++)ev(8.4+i*.7,'tick');

// 4. 鍵の輪 ------------------------------------------------------------
scene(15,'鍵の輪：作る・使う・取りかえる・失効させる',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.45});
  bo_head('鍵の輪',GOLD,seg(u,0,.7));
  const k=seg(u,1.5,12.5)*4;
  const p=bo_ring(640,370,330,155,[{l:'作る',sub:'用途別に分ける'},{l:'使う',sub:'最小権限で'},{l:'取りかえる',sub:'rotation'},{l:'失効させる',sub:'証明書の失効'}],k,{col:GOLD,w:210,a:seg(u,.4,1)});
  K.safe(640,370,{s:1.1,label:'HSM / KMS',dial:t*.8,a:seg(u,.8,1.4)});
  if(p){circ(p[0],p[1],26,'#0b1526',{a:.9});keyIcon(p[0],p[1],38,GOLD,1)}
  pill('操作は、記録に残す（操作監査）',640,640,GOLD,{size:20,a:seg(u,11,11.8)});
},'deep');
cap(.5,5.6,'鍵は、作って終わりではない。輪になって、回る。');
cap(5.8,10.6,'用途別に作り、最小権限で使い、取りかえ、失効させる。');
cap(11,14.6,'どの操作も、記録に残す。');
ev(2.2,'tick');ev(5,'tick');ev(8,'tick');ev(11,'tick');ev(11.2,'ok');

// 5. 落とし穴 前編：期限と重なり ------------------------------------------
scene(14,'期限の前に、重なりをつくる',TAG,(u,d,t)=>{
  K.bg('grid',t);
  bo_head('証明書には、期限がある',INK,seg(u,0,.7));
  const cx=160+ease(seg(u,2.4,11))*840,oa=1-.65*seg(cx,720,745);
  // 旧い証明書
  rr(140,150,580*seg(u,.6,1.8),52,10,{fill:'rgba(217,184,74,.28)',stroke:GOLD,lw:2.5,a:oa});
  txt('旧い証明書',170,176,19,INK,{al:'left',w:800,a:seg(u,1.4,2)*oa});
  // 新しい証明書
  rr(520,235,580*seg(u,2,3.4),52,10,{fill:'rgba(143,211,166,.28)',stroke:GREEN,lw:2.5,a:seg(u,2,2.6)});
  txt('新しい証明書',550,261,19,INK,{al:'left',w:800,a:seg(u,3,3.6)});
  // 重なり
  rr(520,128,200,178,12,{stroke:TEAL,lw:2.5,dash:[8,6],fill:'rgba(92,195,199,.1)',a:seg(u,3.4,4.2)});
  pill('重複期間',620,112,TEAL,{size:19,a:seg(u,3.6,4.2)});
  // 軸と目もり
  arrow(100,350,1180,350,DIM,{lw:2.5,h:10,a:seg(u,.4,1)});
  line(520,342,520,358,GREEN,3,{a:seg(u,3.6,4.2)});txt('更新を始める',520,388,18,GREEN,{w:700,a:seg(u,3.8,4.4)});
  line(720,342,720,358,RED,3,{a:seg(u,3.6,4.2)});txt('旧い期限',720,388,18,RED,{w:700,a:seg(u,3.8,4.4)});
  if(oa<1)K.cross(720,176,22,RED,seg(cx,720,745));
  // いま
  if(u>2.2){const ca=seg(u,2.2,2.8);line(cx,130,cx,405,INK,2,{dash:[6,6],a:ca});pill('いま',cx,428,INK,{size:17,a:ca})}
  const s1=cx<520,s2=cx>=520&&cx<720;
  txt(s1?'旧い証明書で、つながっている':s2?'両方が有効。切りかえる余裕がある':'新しい証明書で、つながっている',640,520,26,s1?GOLD:s2?TEAL:GREEN,{w:800,a:seg(u,2.6,3.2)});
  pill('期限を、見張っておく',640,610,bC,{size:21,a:seg(u,11.4,12.2)});
  bo_note('期間の長さは説明用のイメージ');
},'cool');
cap(.5,4.6,'証明書には、期限がある。');
cap(5,10,'期限の前に更新し、新旧が重なる期間を十分にとる。');
cap(10.6,13.8,'期限は、見張っておく。');
ev(1.4,'tick');ev(3.4,'ok');ev(7.4,'tick');ev(9.4,'tick');ev(11.5,'ok');

// 6. 落とし穴 後編：期限が切れたあと ------------------------------------------
const bo_S=K.seq({x0:50,x1:640,y0:100,y1:500,rowH:130,num:true,actors:[
  {id:'c',label:'車',sub:'長く圏外だった',col:TEAL,icon:'tcu'},
  {id:'s',label:'サーバー',sub:'期限切れの扱い',col:GOLD,icon:'server'}],
 msgs:[{t:1.6,from:'c',to:'s',label:'更新を要求',note:'同じ接続では届かない',fail:true}]});
scene(15,'期限が切れたあとでは、届かない',TAG,(u,d,t)=>{
  K.bg('grid',t);
  bo_head('落とし穴：期限が切れたあと',RED,seg(u,0,.7));
  bo_S.draw(u,1,{});
  const sp=seg(u,3.4,4)-seg(u,5.4,6);
  if(sp>0){rr(100,bo_S.my(0)-50,480,100,14,{stroke:GOLD,lw:3,glow:GOLD,a:sp});pill('ここで、止まる',340,bo_S.my(0)+72,GOLD,{size:18,a:sp})}
  K.clock(190,400,{s:1.1,label:'数か月がたった',h:(1.5+u*.5)%12,a:seg(u,2.2,2.8)});
  K.cert(470,400,{s:1.1,label:'期限切れの証明書',on:.45,a:seg(u,2.6,3.2)});
  pill('期限が切れた',345,525,RED,{size:20,a:seg(u,3,3.6)});
  txt('長期オフライン車向けの、再登録の経路',965,128,21,INK,{w:800,a:seg(u,7,7.6)});
  K.checklist(710,160,510,['端末の真正性を確認する','所有関係を確認する'],seg(u,7.6,10)*2,{rowH:54,col:GREEN});
  K.cross(735,335,22,RED,seg(u,10.2,10.8));
  pill('検証を全車で無効にする抜け道は、作らない',975,335,RED,{size:18,a:seg(u,10.2,10.8)});
  pill('まず、期限の前に更新する',640,640,bC,{size:23,a:seg(u,12,12.8)});
  bo_note('架空の 1 台の例');
},'tense');
cap(.5,6,'期限が切れた車は、同じ接続で更新を頼んでも届かない。');
cap(6.4,11.4,'長く圏外だった車には、再登録の経路を用意し、本物かを確かめる。');
cap(11.8,14.8,'だから、期限の前に更新する。');
ev(1.8,'no');ev(3.4,'blip');ev(7.8,'ok');ev(8.9,'ok');ev(10.3,'no');ev(12,'ok');

// 7. 監視の輪：見る -----------------------------------------------------
scene(14,'監視の輪：見る',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.5});
  bo_head('監視の輪：まず、見る。入口からアプリの ACK まで、追える？',TEAL,seg(u,0,.7));
  K.eye(90,200,{s:.8,a:seg(u,.4,1),t,look:Math.sin(t*1.2)});
  const N=['入口','認可','キュー','車','アプリ'],NI=['firewall','shield','db','tcu','phone'],X=N.map((s,i)=>280+i*205);
  N.forEach((s,i)=>{
    K.node(X[i],200,160,60,s,{icon:NI[i],col:[GOLD,GREEN,BLUE,TEAL,bC][i],a:seg(u,.8+i*.2,1.4+i*.2),hit:(()=>{const q=(seg(u,2.2,8.6)*4-i)/.8;return q>0&&q<1?q:0})()});
    if(i<4)arrow(X[i]+84,200,X[i+1]-84,200,DIM,{lw:2.5,h:9,a:seg(u,1.4+i*.2,2+i*.2)});
  });
  const pk=seg(u,2.2,8.6)*4;
  if(pk>0&&pk<4.2){const px=X[0]+Math.min(pk,4)*205;circ(px,264,18,TEAL,{glow:TEAL,a:.95});txt('c9',px,264,16,'#04101c',{w:900})}
  const L=['09:00:01Z  入口    request=r17','09:00:01Z  認可    request=r17  command=c9','09:00:02Z  キュー  command=c9  device=d3','09:00:04Z  車      command=c9  device=d3','09:00:05Z  ACK     command=c9  → アプリへ'];
  K.console(50,320,730,300,L,seg(u,2.6,8.8)*5,{title:'つなげた記録（架空の例）',col:TEAL,t,size:17,hl:u>9.4?4:null,hlc:GREEN});
  K.checklist(820,330,410,['ID で、1 本につなぐ','時刻は、UTC にそろえる','改ざんを防ぎ、保持する','秘密情報は、記録に出さない'],seg(u,8.6,12)*4,{rowH:56,col:TEAL});
  bo_note('ID や時刻は架空の例');
},'cool');
cap(.5,6,'監視の輪の最初は、見ること。入口からアプリの ACK まで追えるか。');
cap(6.4,10.6,'ID を手がかりに、時刻をそろえて、1 本につなぐ。');
cap(11,13.8,'秘密情報は、記録に出さない。');
ev(1.2,'blip');for(let i=0;i<5;i++)ev(2.6+i*1.25,'tick');ev(9.4,'ok');ev(12,'ok');

// 8. 見る：測る対象と、母数 ---------------------------------------------
scene(14,'見る：車の結果まで測る',TAG,(u,d,t)=>{
  K.bg('grid',t);
  bo_head('見る：ユーザーの結果へつなぐ',TEAL,seg(u,0,.7));
  txt('測るもの',285,100,20,GOLD,{w:800,a:seg(u,.4,1)});
  K.checklist(50,120,470,['API の成功率','車両到達率','コマンド期限切れ率','アプリ ACK の遅延','証明書の更新残数','FW 版別の失敗率'],seg(u,.8,5)*6,{rowH:46,col:TEAL});
  // 成功を返しても、車に届いたとは限らない
  const b=seg(u,3,3.8);
  K.server(120,520,{s:.8,label:'サーバー',t,a:b});K.tcu(420,520,{s:.8,label:'車',a:b});
  K.link([[185,520],[355,520]],GREEN,{k:seg(u,4,5),arrow:1,a:b});
  pill('API は成功',150,455,GREEN,{size:16,a:seg(u,4.6,5.2)});
  K.cross(335,520,22,RED,seg(u,5.4,6));pill('車に届いた？',420,455,RED,{size:16,a:seg(u,5.4,6)});
  // 車の点
  const ones=[3,13,19,26,31,37],twos=[6,10,16,21,29,39],thr=[2,9,22,35];
  const CL=[GREEN,'#8a97b5',BLUE,GOLD];
  for(let i=0;i<40;i++){const c=ones.includes(i)?1:twos.includes(i)?2:thr.includes(i)?3:0;
    bo_car(620+(i%8)*48,168+Math.floor(i/8)*44,CL[c],seg(u,2+i*.06,2.4+i*.06),9)}
  [['届いた（24 台）',0],['止まっている（6 台）',1],['まだ売っていない（6 台）',2],['圏外（4 台）',3]].forEach((l,i)=>{
    const a=seg(u,5.6+i*.3,6.2+i*.3);bo_car(1020,168+i*40,CL[l[1]],a,8);txt(l[0],1040,168+i*40,16,INK,{al:'left',w:700,a})});
  const c1=seg(u,7,7.8),c2=seg(u,8.8,9.6);
  rr(620,410,290,110,14,{fill:'rgba(8,16,30,.92)',stroke:GOLD,lw:2.5,a:c1});
  txt('全部を母数にすると',765,436,18,INK,{w:700,a:c1});txt('24 / 40',765,486,36,GOLD,{w:900,a:c1});
  rr(940,410,290,110,14,{fill:'rgba(8,16,30,.92)',stroke:GREEN,lw:2.5,a:c2});
  txt('未販売と停止中を除くと',1085,436,18,INK,{w:700,a:c2});txt('24 / 28',1085,486,36,GREEN,{w:900,a:c2});
  pill('母数に何を入れるか、先に決めて書いておく',925,600,bC,{size:20,a:seg(u,10.4,11.2)});
  bo_note('車の数は説明用のイメージ（架空）');
},'cool');
cap(.5,5.6,'API の成功率だけでは足りない。車に届いたかまで測る。');
cap(5.9,10.6,'車の数え方で、割合は変わる。母数を決めて、書いておく。');
cap(10.8,13.9,'停止中や圏外の車を、どう数えるか。');
for(let i=0;i<6;i++)ev(1+i*.7,'tick');ev(5.5,'no');ev(7.2,'blip');ev(9,'blip');ev(10.6,'ok');

// 9. 気づく・知らせる ---------------------------------------------------
scene(14,'気づく・知らせる',TAG,(u,d,t)=>{
  K.bg('grid',t);
  bo_head('気づく：平均では、見えないものがある',TEAL,seg(u,0,.7));
  K.gauge(210,360,110,.88*ease(seg(u,.8,2.6)),'全体の成功率',{rev:true,val:u>2.6?'よさそう':'',a:seg(u,.4,1)});
  const M=['A','B','C','D','E'],V=[.9,.85,.18,.88,.92],cx=m=>470+m*180;
  M.forEach((m,i)=>{const a=seg(u,3+i*.3,3.7+i*.3),bad=i===2,pulse=bad?seg(u,6.6,7.2):0;
    rr(cx(i)-70,230,140,150,14,{fill:'rgba(8,16,30,.92)',stroke:bad&&pulse>0?RED:DIM,lw:bad&&pulse>0?4:2,glow:bad&&pulse>0?RED:null,a});
    txt('市場 '+m,cx(i),262,20,INK,{w:800,a});
    rr(cx(i)-52,320,104,20,10,{fill:'#16253f',a});
    rr(cx(i)-52,320,104*V[i]*seg(u,3.4+i*.3,4.4+i*.3),20,10,{fill:bad&&pulse>0?RED:GREEN,a});
  });
  const lp=seg(u,4.6,6.6);K.loupe(cx(0)+(cx(2)-cx(0))*lp,300,{s:.8,a:seg(u,4.4,5)});
  K.burst(cx(2),305,seg(u,6.8,7.6),RED);
  pill('1 つの市場だけ、悪い',cx(2),420,RED,{size:19,a:seg(u,7,7.6)});
  K.bell(cx(2),520,{s:1,label:'知らせる',ring:seg(u,8,8.6),t,a:seg(u,7.8,8.4)});
  pill('分位点と、市場別の偏りを見る',640,640,bC,{size:20,a:seg(u,10.4,11.2)});
  bo_note('図は説明用のイメージ（架空）');
},'tense');
cap(.5,5.6,'次は、気づくこと。全体の平均は、よく見える。');
cap(6,10.4,'でも、市場別に分けると、1 つだけ悪い所がある。');
cap(10.8,13.8,'気づいたら、知らせる。');
ev(2.4,'ok');for(let i=0;i<5;i++)ev(3.2+i*.3,'tick');ev(6.8,'no');ev(8.1,'alarm');

// 10. 障害対応の輪 ------------------------------------------------------
scene(15,'障害対応の輪：止める・調べる・戻す・学ぶ',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.5});
  bo_head('障害対応の輪（配信の問題を例に）',RED,seg(u,0,.7));
  const k=seg(u,5,13.5)*4;
  bo_ring(640,375,370,160,[{l:'止める',sub:'配信を止める'},{l:'調べる',sub:'成果物と車を特定'},{l:'戻す',sub:'対象車両を復旧'},{l:'学ぶ',sub:'演習で確かめる'}],k,{col:RED,w:210,a:seg(u,.4,1)});
  const GX=[500,640,780],GREY='#8a97b5';
  GX.forEach((gx,g)=>{
    txt('第 '+(g+1)+' 段',gx,300,16,DIM,{w:700,a:seg(u,.6,1.2)});
    for(let j=0;j<6;j++){
      const px=gx+(j%2?20:-20),py=335+Math.floor(j/2)*40;let col=GREY;
      if(g===0){if(u>2+j*.1)col=GOLD;if(u>3.2)col=RED;if(u>9.6+j*.2)col=GREEN}
      if(g===1&&j<2){if(u>3.8)col=GOLD;if(u>4.3)col=RED;if(u>10+j*.2)col=GREEN}
      bo_car(px,py,col,seg(u,.6,1.2),11);
    }
  });
  K.cross(800,375,20,RED,seg(u,5.2,5.8)*(1-seg(u,6.8,7.2)));
  txt('届く前に止めた',800,438,16,GREEN,{w:700,a:seg(u,6,6.6)});
  K.stamp('配信停止',560,458,RED,seg(u,5,5.6),{size:30,fade:seg(u,6.8,7.4)});
  const lp=seg(u,7.2,7.8)-seg(u,9.2,9.6);
  if(lp>0){K.loupe(585,360,{s:.9,a:lp});pill('対象の車両',575,445,RED,{size:17,a:lp})}
  pill('復元演習で、確かめる',640,468,GREEN,{size:18,a:seg(u,11.8,12.6)});
  bo_note('架空の 1 件の例。輪の順は説明用の整理');
},'deep');
cap(.5,4.8,'障害対応の輪。配信基盤で、問題が見つかったとする。');
cap(5.2,9.4,'止める。調べる。対象の車を特定する。');
cap(9.6,14.9,'対象の車両を戻す。戻せるかは、演習で確かめておく。');
ev(2.4,'tick');ev(3.3,'no');ev(5.1,'big');ev(7.4,'blip');ev(10,'ok');ev(12,'ok');

// 11. 戻す：バックアップはあるが、戻せない ---------------------------------
scene(15,'バックアップはある。でも、戻せる？',TAG,(u,d,t)=>{
  K.bg('room',t,{dim:.5});
  bo_head('戻す：バックアップはある。でも、戻せる？',GREEN,seg(u,0,.7));
  K.db(140,300,{s:1.1,label:'バックアップ',sub:'データ',a:seg(u,.4,1)});
  K.zone(330,110,560,470,'隔離環境で戻す',GREEN,{a:seg(u,.6,1.2)});
  const S=['データ','暗号鍵','サービス設定','車両対応表','証明書の発行状態'],T=[3.4,7.4,8.4,9.4,10.4];
  let n=0;
  S.forEach((s,i)=>{const f=seg(u,T[i],T[i]+.6),y=152+i*52;if(f>=1)n++;
    rr(352,y,290,42,10,{fill:f>0?'rgba(143,211,166,.18)':'rgba(8,16,30,.7)',stroke:f>0?GREEN:(i>0&&u>5.6?RED:DIM),lw:2,dash:f>0?null:[6,5],a:seg(u,1,1.6)});
    txt(s,370,y+21,17,f>0?INK:DIM,{al:'left',w:700,a:seg(u,1,1.6)});
    if(f>0)check(618,y+21,16,GREEN,f);
    if(i===0&&u>2&&u<3.4){const p=ease(seg(u,2,3.4));circ(140+(352-140)*p,300+(173-300)*p,10,GOLD,{glow:GOLD})}
  });
  K.server(770,300,{s:1.2,label:'サービス',t,on:.2+.8*(n/5),a:seg(u,1,1.6)});
  if(u>4.6&&u<7.4){K.warn(850,230,{s:.6,a:seg(u,4.6,5.2)});pill('動かない',770,200,RED,{size:17,a:seg(u,4.8,5.4)})}
  if(u>5.6&&u<7.4)txt('ほかの 4 つが、足りない',620,432,19,RED,{w:800,a:seg(u,5.6,6.2)});
  K.checklist(352,466,500,['試験車両の再認証','コマンドの重複防止'],seg(u,11.2,13.2)*2,{rowH:48,col:GREEN});
  K.tcu(1040,300,{s:.9,label:'試験車両',a:seg(u,11,11.6)});
  K.link([[1000,300],[860,300]],TEAL,{k:seg(u,11.4,12.2),arrow:1,a:seg(u,11.2,11.6)});
  pill('RPO：許容するデータ損失',330,640,GOLD,{size:17,a:seg(u,12.4,13)});
  pill('RTO：復旧時間の目標',650,640,GOLD,{size:17,a:seg(u,12.6,13.2)});
  pill('どちらも、実測が必要',955,640,bC,{size:17,a:seg(u,12.8,13.4)});
  bo_note('架空の 1 件の例');
},'cool');
cap(.5,5.6,'バックアップがあっても、戻せるとは限らない。');
cap(6,10.8,'データだけでは動かない。鍵や設定、対応表も要る。');
cap(11,14.8,'隔離環境で戻し、再認証まで確かめる。');
ev(2.2,'whoosh');ev(3.8,'ok');ev(5,'no');ev(7.6,'ok');ev(8.6,'ok');ev(9.6,'ok');ev(10.6,'ok');ev(12,'ok');

// 12. 3 つの困りごとと、3 つの輪 ----------------------------------------
scene(14,'困りごとを、輪で受け止める',TAG,(u,d,t)=>{
  K.bg('paper',t);
  bo_head('はじめの困りごとを、輪で受け止める',INK,seg(u,0,.7));
  const C=[[280,'期限切れ',GOLD,'取りかえる','鍵の輪'],[640,'権限の放置',TEAL,'権限変更の履歴','監視の輪'],[1000,'復旧の失敗',RED,'復元演習','障害対応の輪']];
  C.forEach((c,i)=>{
    const a=seg(u,.6+i*.2,1.3+i*.2),lk=seg(u,3+i*3,4.6+i*3),ok=seg(u,4.4+i*3,5+i*3);
    if(i===0)K.clock(c[0],200,{s:1,label:c[1],h:10.5,a});
    if(i===1)K.shield(c[0],200,{s:1,label:c[1],mark:'none',a,col:GOLD});
    if(i===2)K.db(c[0],200,{s:1,label:c[1],a,col:RED});
    if(ok<1)K.cross(c[0]+55,160,22,RED,a*(1-ok));
    check(c[0]+55,160,24,GREEN,ok);
    // 輪（小）
    const an=t*1.1+i*2;circ(c[0],500,52,c[2],{stroke:1,lw:3,a:a*.7});
    circ(c[0]+Math.cos(an)*52,500+Math.sin(an)*52,8,c[2],{a,glow:c[2]});
    if(i===0)keyIcon(c[0],500,40,GOLD,a);
    if(i===1)K.eye(c[0],500,{s:.5,a,t,look:Math.sin(t*1.5)});
    if(i===2)K.wrench(c[0],500,{s:.5,a});
    txt(c[4],c[0],580,22,c[2],{w:900,a});
    K.link([[c[0],440],[c[0],300]],c[2],{k:lk,arrow:1,a:lk>0?1:0,dots:3,t});
    pill(c[3],c[0]+(i===1?100:90),370,c[2],{size:17,a:seg(u,3.4+i*3,4.2+i*3),w:700});
  });
  pill('3 つの輪を、毎日回す',640,660,bC,{size:22,a:seg(u,11.6,12.4)});
  bo_note('対応づけは説明用の整理');
},'cool');
cap(.5,5.6,'はじめの 3 つの困りごとは、輪で受け止める。');
cap(6,10.6,'期限は取りかえで、権限は履歴で、復旧は演習で。');
cap(11,13.8,'3 つの輪を、毎日回す。');
ev(3.4,'tick');ev(5,'ok');ev(6.4,'tick');ev(8,'ok');ev(9.4,'tick');ev(11,'ok');

// 13. まとめ ------------------------------------------------------------
scene(9,'',TAG,(u,d,t)=>{
  K.bg('grid',t);
  K.recap(u,['鍵は、作る・使う・取りかえる・失効させる','期限の前に更新し、重なる期間をとる','監視は、車の結果まで。母数を決めて測る','障害時は、特定・停止・復旧。復元は演習で確かめる'],{col:bC});
},'bright');
cap(.5,8.5,'鍵、監視、障害対応。3 つの輪を、毎日回す。');

// 14. しめ --------------------------------------------------------------
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'回し続けることが、守り','鍵・監視・障害対応'),'bright');
cap(.5,7.5,'設計のあとも、3 つの輪を回し続ける。');
cap(8,13.5,'それが、サーバーの守りになる。');ev(.6,'ding');
