const TAGL=['LINE LIFECYCLE',GOLD];
// ---------- 台本内の小さな部品（ll 接頭辞）----------
function llNote(s,a=1){txt(s,1244,700,14,DIM,{al:'right',w:700,a})}
function llBox(px,py,w,h,label,col,a=1,o={}){rr(px,py,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:o.lw||3,a,glow:o.glow?col:null,dash:o.dash});if(label)txt(label,px+w/2,o.ty??py+h/2,o.size||20,o.tc||INK,{w:900,a})}
// ランプ（請求＝金、網＝青緑）
function llLamp(px,py,label,on,col,a=1,sz=17){const k=clamp(on);circ(px,py,12,mix('#2a3447',col,k),{a,glow:k>.5?col:null,blur:16});circ(px,py,12,'rgba(255,255,255,.3)',{stroke:1,lw:1.5,a});txt(label,px+22,py+1,sz,k>.5?col:DIM,{al:'left',w:900,a})}
// 料金メーター。ang は針の角度、run=1 で回っている色
function llMeter(px,py,r,ang,run,a=1){const c=run>.5?GOLD:DIM;circ(px,py,r,'rgba(8,16,30,.95)',{a});circ(px,py,r,c,{stroke:1,lw:3,a,glow:run>.5?GOLD:null,blur:14});
  for(let i=0;i<12;i++){const q=i/12*Math.PI*2;line(px+Math.cos(q)*r*.78,py+Math.sin(q)*r*.78,px+Math.cos(q)*r*.92,py+Math.sin(q)*r*.92,c,2,{a:a*.8})}
  line(px,py,px+Math.cos(ang)*r*.7,py+Math.sin(ang)*r*.7,run>.5?GOLD2:DIM,4,{a});circ(px,py,5,run>.5?GOLD2:DIM,{a});txt('請求',px,py+r*.5,Math.round(r*.26),c,{w:900,a:a*.9})}
function llCoins(px,py,u,a=1){for(let i=0;i<3;i++){const p=((u*.7)+i/3)%1;circ(px+(i-1)*20,py-p*50,7,GOLD,{a:a*(1-p),glow:GOLD,blur:10})}}
function llPipe(x1,x2,y,a=1,col){rr(x1,y-15,x2-x1,30,15,{fill:'rgba(147,160,181,.08)',stroke:col||'rgba(147,160,181,.55)',lw:2,a})}
// 弁。c=0 開、1 閉
function llGate(gx,y,c,a=1){const h=18+c*62;rr(gx-22,y-56,44,10,3,{fill:DIM,a});rr(gx-8,y-46,16,h,4,{fill:mix(DIM,RED,c),a,glow:c>.5?RED:null,blur:12})}
// 粒の流れ。弁(gx)が閉じると、手前で列が詰まり、先は空になる
function llFlow(x1,x2,y,u,gx,c,col,a=1,o={}){const n=o.n||14,sp=o.sp||.2,nat=[];for(let i=0;i<n;i++)nat.push(x1+10+(((u*sp)+i/n)%1)*(x2-x1-20));
  const pre=nat.map((v,i)=>[v,i]).filter(q=>q[0]<gx-10).sort((p,q)=>q[0]-p[0]),pos={};pre.forEach((q,k)=>{const st=Math.max(x1+10,gx-20-k*15);pos[q[1]]=q[0]+(Math.min(q[0],st)-q[0])*c});
  nat.forEach((v,i)=>{const px=pos[i]!==undefined?pos[i]:v;let al=a;if(v>=gx-10)al*=1-c;if(al>.02)circ(px,o.yf?o.yf(px):y,6,col,{a:al,glow:col,blur:10})})}
function llPhone(px,py,a=1,on=0,col=TEAL){rr(px-28,py-50,56,100,12,{fill:'rgba(8,16,30,.95)',stroke:on>.5?col:DIM,lw:3,a,glow:on>.5?col:null});rr(px-20,py-38,40,68,4,{fill:on>.5?'#10303a':'#111c30',a});circ(px,py+42,3.5,on>.5?col:DIM,{a})}
function llSig(px,py,t,col,a=1){for(let i=0;i<3;i++){const p=((t*.7)+i/3)%1;x.save();x.globalAlpha*=a*(1-p);x.strokeStyle=col;x.lineWidth=3;x.shadowColor=col;x.shadowBlur=8;x.beginPath();x.arc(px,py-58,12+p*36,-Math.PI*.85,-Math.PI*.15);x.stroke();x.restore()}}
function llEnv(px,py,col,a=1){rr(px-20,py-14,40,28,5,{fill:'#1c2431',stroke:col,lw:2.5,a,glow:col});x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=2;x.beginPath();x.moveTo(px-20,py-14);x.lineTo(px,py+2);x.lineTo(px+20,py-14);x.stroke();x.restore()}
function llKey(u,K){if(u<=K[0][0])return[K[0][1],K[0][2]];for(let i=0;i<K.length-1;i++){if(u<K[i+1][0]){const f=ease(seg(u,K[i][0],K[i+1][0]));return[K[i][1]+(K[i+1][1]-K[i][1])*f,K[i][2]+(K[i+1][2]-K[i][2])*f]}}const L=K[K.length-1];return[L[1],L[2]]}
function llTicket(px,py,a=1){rr(px-28,py-18,56,36,6,{fill:'#1c2431',stroke:GOLD,lw:2.5,a,glow:GOLD,blur:12});txt('中断',px,py+1,18,GOLD,{w:900,a})}
// 遷移の門にある留め具。st: 0 未 / 1 決まった / 2 空欄 / 3 強調
function llDial(px,py,n,label,st,a=1){const c=st===1?GREEN:st===2?RED:st===3?GOLD:DIM;circ(px,py,34,'rgba(8,16,30,.95)',{a});if(st===2)circ(px,py,34,c,{stroke:1,lw:3,a,glow:RED});else circ(px,py,34,c,{stroke:1,lw:3,a,glow:st?c:null});
  if(st===1||st===3)check(px,py,26,c,a);else txt(['①','②','③'][n],px,py+1,30,c,{w:900,a});
  txt(label,px,py-58,21,st===2?RED:INK,{w:900,a});if(st===2)txt('空欄',px+48,py,22,RED,{al:'left',w:900,a})}

// 1 題
scene(6,'',TAGL,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  const X=i=>150+i*196,Y=480,N=['在庫','準備','開通待ち','利用中','解約','寝かせ'];const p=ease(seg(u,1,5)),cx=X(0)+p*(X(5)-X(0));
  line(X(0),Y,X(5),Y,'rgba(147,160,181,.35)',3,{a,dash:[3,10]});if(p>0)line(X(0),Y,cx,Y,GOLD,4,{a:a*.8,glow:GOLD});
  N.forEach((s,i)=>{const lit=p>0&&cx>=X(i)-2;circ(X(i),Y,13,lit?GOLD:'#2a3447',{a,glow:lit?GOLD:null});txt(s,X(i),Y+44,20,lit?INK:DIM,{w:900,a})});
  chip(cx,Y-50-Math.abs(Math.sin(p*5*Math.PI))*16,54,{a,on:cx>X(3)-10&&cx<X(4)-10?1:0});
  title('回線のライフサイクル','状態と遷移を、言葉でそろえる',a,{y:190,size:80})},'deep');
cap(1,5.6,'回線が生まれてから消えるまで。状態と移り変わりの言葉を、部門でそろえる話だ。');ev(.6,'ding');

// 2 「中断」の一言が 2 つに読まれる
scene(10,'「中断」は、部門で別の意味になる',TAGL,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1));
  rr(500,176,280,78,14,{fill:'#1c2431',stroke:INK,lw:3,a:a0,glow:GOLD,blur:16});txt('「中断」',640,216,44,GOLD,{w:900,a:a0});
  card(60,322,540,320,GOLD,a0,0);card(680,322,540,320,TEAL,a0,0);txt('営業と請求',86,352,26,GOLD,{al:'left',w:900,a:a0});txt('網の運用',706,352,26,TEAL,{al:'left',w:900,a:a0});
  const PL=[[640,256],[640,296],[330,296],[330,372]],PR=[[640,256],[640,296],[950,296],[950,372]];
  const pl=seg(u,1.4,3),pr=seg(u,4.2,5.8);if(pl>0&&pl<1){const q=along(PL,ease(pl));llTicket(q[0],q[1])}if(pr>0&&pr<1){const q=along(PR,ease(pr));llTicket(q[0],q[1])}
  // 左：料金メーターが止まる
  const FZ=3.2,run=u<FZ?1:0;llMeter(330,478,60,Math.min(u,FZ)*4,run,a0);if(run)llCoins(330,412,u,a0);
  const ta=seg(u,3.4,4);txt('請求の停止',330,584,34,INK,{w:900,a:ta});txt('（お金の話）',330,620,18,GOLD2,{w:700,a:ta});
  // 右：管の弁が閉じて、粒が詰まる
  const cR=out(seg(u,5.9,6.6));llPipe(720,1110,478,a0);llFlow(725,1105,478,u,900,cR,TEAL,a0);llGate(900,478,cR,a0);llPhone(1160,478,a0,cR<.5?1:0);
  const tb=seg(u,6.8,7.4);txt('禁止設定',950,584,34,INK,{w:900,a:tb});txt('加入者データベースで（つながるかの話）',950,620,17,TEAL,{w:700,a:tb});
  txt('≠',640,478,70,RED,{w:900,a:seg(u,7.8,8.4),glow:RED});
  pill('同じ言葉が、別の動作になる',640,676,RED,{a:seg(u,8.4,9),size:20})},'tense');
cap(.5,4.4,'「中断」という 1 語。営業と請求は、請求の停止と読む。');
cap(4.6,8.2,'網の運用は、加入者データベースでの禁止設定と読む。');
cap(8.4,9.8,'同じ言葉が、別の動作になる。');
ev(.5,'tick');ev(3.2,'press');ev(6.2,'thud');ev(7.8,'no');

// 3 片方だけ動くと、軸がずれる
scene(10,'片方だけ動くと、請求とつながりがずれる',TAGL,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1));
  card(60,180,560,430,GOLD,a0,0);card(660,180,560,430,TEAL,a0,0);
  txt('請求だけ止めた回線',340,215,26,GOLD,{w:900,a:a0});txt('禁止だけ入れた回線',940,215,26,TEAL,{w:900,a:a0});
  // 左：メーターは止まるが、つながる
  const FL=1.6,runL=u<FL?1:0;llMeter(190,395,56,Math.min(u,FL)*4,runL,a0);if(runL)llCoins(190,335,u,a0);
  llPhone(450,395,a0,1);llSig(450,395,t,TEAL,a0);
  llLamp(120,525,'請求が走る',1-seg(u,1.6,2),GOLD,a0);llLamp(360,525,'つながる',1,TEAL,a0);
  const tl=seg(u,2.4,3);txt('請求は止まる。つながったまま',340,580,22,RED,{w:900,a:tl});
  // 右：つながらないが、メーターは回る
  llMeter(790,395,56,u*4,1,a0);llCoins(790,335,u,a0);
  const blk=seg(u,4.6,5.2);llPhone(1050,395,a0,blk<.5?1:0);llSig(1050,395,t,TEAL,a0*(1-blk));
  if(blk>0){line(1018,350,1082,440,RED,6,{a:blk,glow:RED});line(1082,350,1018,440,RED,6,{a:blk,glow:RED})}
  llLamp(720,525,'請求が走る',1,GOLD,a0);llLamp(960,525,'つながる',1-seg(u,4.8,5.2),TEAL,a0);
  const tr=seg(u,5.6,6.2);txt('つながらない。請求は走ったまま',940,580,22,RED,{w:900,a:tr});
  pill('請求とつながりの 2 つの軸が、ずれた',640,656,RED,{a:seg(u,7.4,8),size:20})},'tense');
cap(.5,4.6,'請求の停止だけが行われた回線は、つながったままだ。');
cap(4.8,9.2,'禁止設定だけが入った回線は、つながらないのに、請求が走る。');
ev(1.6,'press');ev(4.8,'thud');ev(7.4,'no');

// 4 状態は 2 つの軸
scene(14,'状態は、2 つの軸で持つ',TAGL,(u,d,t)=>{bgPlant(t);
  const PX=360,PY=200,PW=560,PH=360,QW=PW/2,QH=PH/2,a0=out(seg(u,.3,1.1)),fl=seg(u,6.6,7.4);
  [['TL',0,0],['TR',1,0],['BL',0,1],['BR',1,1]].forEach(q=>{const qx=PX+q[1]*QW,qy=PY+q[2]*QH,lit=q[0]==='TR'||q[0]==='BL';
    rr(qx+4,qy+4,QW-8,QH-8,14,{fill:lit?'rgba(143,211,166,.09)':'rgba(240,117,106,'+(.12*fl)+')',stroke:lit?GREEN:mix('#6b7688',RED,fl),lw:lit?2.5:2,dash:lit?null:[8,7],a:a0});
    if(lit)txt('対応表にある',qx+18,qy+26,15,GREEN,{al:'left',w:900,a:a0*seg(u,.9,1.5)})});
  // 軸
  txt('商用の状態',640,590,22,GOLD,{w:900,a:a0});txt('（請求が走るか）',640,616,16,GOLD2,{w:700,a:a0});txt('走らない',PX,590,17,DIM,{al:'left',w:700,a:a0});txt('走る',PX+PW,590,17,DIM,{al:'right',w:700,a:a0});
  txt('網の状態',170,372,22,TEAL,{w:900,a:a0});txt('（つながるか）',170,398,16,TEAL,{w:700,a:a0});txt('つながる',PX-14,PY+18,17,DIM,{al:'right',w:700,a:a0});txt('つながらない',PX-14,PY+PH-16,17,DIM,{al:'right',w:700,a:a0});
  // 左下：請求なし・つながらない の状態たち
  // 駒（回線）
  const K=[[1.5,435,434],[2.2,435,460],[2.9,435,486],[3.6,435,486],[4.3,640,382],[5.0,860,285]],cp=llKey(u,K),arr=u>=5.0;
  const ca=a0*(u>1.2?1:0)*(1-.55*seg(u,5.8,6.2));chip(cp[0],cp[1],46,{a:ca,on:arr?1:0});
  if(u>=5&&u<5.6)ring(860,285,28+(u-5)*60,GOLD,1-(u-5)/.6);
  const NM=['在庫','準備','開通待ち','解約','寝かせ期間'];NM.forEach((s,i)=>{const on=i<3&&u>=1.5+i*.7&&u<2.2+i*.7;txt(s,525,PY+QH+54+i*26,18,on?GOLD:DIM,{w:900,a:a0})});
  txt('利用中',760,PY+QH-62,34,INK,{w:900,a:a0});txt('請求が走る・つながる',760,PY+QH-26,17,INK,{w:700,a:a0});
  // 2 つの部門が、片方ずつ引っぱる
  const g=ease(seg(u,6,7));if(g>0){const gx=860-360*g,gy=285,hx=860,hy=285+208*g;
    arrow(836,285,gx+30,285,GOLD,{a:.9,lw:3,h:11});arrow(860,309,860,hy-30,TEAL,{a:.9,lw:3,h:11});
    chip(gx,gy,46,{a:.9,on:0});circ(gx,gy,36,GOLD,{stroke:1,lw:3,a:.9,glow:GOLD});chip(hx,hy,46,{a:.9,on:0});circ(hx,hy,36,TEAL,{stroke:1,lw:3,a:.9,glow:TEAL})}
  if(g>=1){txt('請求だけ止まる',500,345,17,GOLD,{w:900,a:seg(u,7,7.6)});txt('禁止だけ入る',764,493,17,TEAL,{w:900,a:seg(u,7,7.6)})}
  // 突合：左から右へ走査して、表にない角を見つける
  const sw=seg(u,8.6,11);if(sw>0&&sw<1){const sx=PX+sw*PW;line(sx,PY-4,sx,PY+PH+4,TEAL,3,{glow:TEAL,a:.9});pill('突合',sx,PY-22,TEAL,{size:16})}
  txt('表になければ、食い違い',PX+18,PY+26,15,RED,{al:'left',w:900,a:seg(u,8.8,9.2)});
  txt('表になければ、食い違い',PX+QW+18,PY+QH+26,15,RED,{al:'left',w:900,a:seg(u,9.8,10.2)});
  txt('？',PX+QW-40,PY+QH-50,40,RED,{w:900,a:fl});txt('？',PX+QW+50,PY+PH-60,40,RED,{w:900,a:fl});
  pill('表にない組み合わせ ＝ 台帳の食い違い（突合の対象）',640,660,RED,{a:seg(u,11.4,12),size:19});
  llNote('この講座の整理。一時中断の行は、商品の規定による',seg(u,.8,1.4))},'cool');
cap(.5,5.4,'状態は 2 本の軸で持つ。請求が走るかの商用の状態と、つながるかの網の状態だ。');
cap(5.6,9.4,'中断のような言葉で片方だけ動くと、対応表にない組み合わせができる。');
cap(9.6,13.6,'台帳の食い違いとして、突き合わせ（突合）の対象になる。');
ev(1.5,'tick');ev(5,'ok');ev(7,'no');ev(8.6,'whoosh');

// 5 状態の並びとつなぎ目
scene(17,'状態の並びと、つなぎ目で見るところ',TAGL,(u,d,t)=>{bgPlant(t);
  const X=[140,365,590,815,1040],SY=370,NM=['在庫','準備','開通待ち','利用中','解約'];
  const JT=[[1.6,3.2,'SIM の台帳と、回線管理の台帳の件数が合うか'],[3.8,5.2,'番号の割り当てが、台帳に残っているか'],[5.8,7.2,'設定の順序が食い違っていないか'],[8,9.6,'開始の時点が、網と課金でそろっているか'],[10.2,11.6,'緊急通報の扱いと、再開の条件'],[12.8,14,'網の設定とプロファイルの、削除漏れ'],[14.3,15.5,'番号が早く戻りすぎていないか']];
  const ph=u<3.2?0:u<5.2?1:u<7.2?2:u<9.6?3:u<11.6?'S':u<12.8?3:u<14.3?4:u<15.5?'R':'U';
  NM.forEach((s,i)=>{const a=out(seg(u,.3+i*.15,.9+i*.15)),on=ph===i;llBox(X[i]-75,338,150,64,s,on?GOLD:BLUE,a,{size:21,glow:on,lw:on?4:3});if(i<4)arrow(X[i]+78,SY,X[i+1]-78,SY,DIM,{a,lw:3,h:10})});
  const as=out(seg(u,1,1.6));llBox(740,180,150,60,'一時中断',ph==='S'?GOLD:BLUE,as,{size:20,glow:ph==='S',lw:ph==='S'?4:3});arrow(787,332,787,248,DIM,{a:as,lw:3,h:9});arrow(843,248,843,332,DIM,{a:as,lw:3,h:9});
  // 解約 → 寝かせ期間 → 番号の再利用
  const ar=out(seg(u,1.2,1.8));arrow(1040,404,1040,494,DIM,{a:ar,lw:3,h:10});
  rr(965,498,150,84,12,{fill:'rgba(8,16,30,.95)',stroke:ph==='R'?GOLD:BLUE,lw:ph==='R'?4:3,a:ar,glow:ph==='R'?GOLD:null});txt('寝かせ期間',1040,522,20,INK,{w:900,a:ar});
  rr(980,566,120,8,4,{fill:'#253044',a:ar});rr(980,566,120*seg(u,14.3,15.5),8,4,{fill:GOLD,a:ar});
  arrow(962,540,778,540,DIM,{a:ar,lw:3,h:10});
  rr(625,498,150,84,12,{fill:'rgba(8,16,30,.95)',stroke:ph==='U'?GOLD:BLUE,lw:3,a:ar});txt('番号の再利用',700,522,20,INK,{w:900,a:ar});
  // 駒
  const K=[[1.2,140,298],[3.2,140,298],[3.8,365,298],[5.2,365,298],[5.8,590,298],[7.2,590,298],[7.8,815,298],[9.6,815,298],[10.2,815,276],[11.6,815,276],[12.2,815,298],[12.8,1040,298],[13,1040,298]];
  const cp=llKey(u,K),on=(u>7.9&&u<9.9)||(u>12&&u<12.9)?1:0,ca=seg(u,1,1.4)*(1-seg(u,13,13.6));chip(cp[0],cp[1],46,{a:ca*(ph==='S'?.6:1),on});
  if(ph==='S')zz(850,262,u,.9);
  // ランプ（請求と網）
  const base=seg(u,7.7,8)*(1-seg(u,12.7,13)),susp=u>=9.6&&u<11.6,fk=susp?(Math.sin(u*10)>0?.8:.25):1;
  const bill=base*fk,net=(u>5.8&&u<7.7)?.12+.14*Math.sin(u*6):base*fk;
  rr(50,470,330,130,14,{fill:'rgba(8,16,30,.8)',stroke:'rgba(147,160,181,.4)',lw:2,a:ar});txt('2 つの軸のランプ',66,492,15,DIM,{al:'left',w:700,a:ar});
  llLamp(88,532,'請求が走る',bill,GOLD,ar,19);llLamp(88,574,'つながる',net,TEAL,ar,19);if(susp)txt('？',300,552,40,GOLD,{w:900,a:.5+.5*Math.sin(u*10)});
  // 番号の札
  const tk=[[13.4,1040,402],[14.3,1040,556],[16.1,1040,556],[16.8,700,556]];if(u>13.3){const q=llKey(u,tk);pill('番号',q[0],q[1],BLUE,{size:16,a:seg(u,13.3,13.7)})}
  // 解約のあとの道（新しい回線へ）
  const pa=seg(u,16.1,16.8);if(pa>0){path([[700,496],[700,452],[365,452],[365,408]],pa,GOLD,3,{dash:[10,8],a:.9});txt('新しい回線へ',532,434,16,GOLD2,{w:700,a:seg(u,16.4,16.9)})}
  // IoT
  const io=seg(u,15.8,16.5);llBox(182,195,140,52,'試験中（IoT）',TEAL,io,{size:16,dash:[6,6],lw:2.5});arrow(160,334,205,254,TEAL,{a:io*.8,lw:2.5,h:9,dash:[5,6]});arrow(300,254,345,334,TEAL,{a:io*.8,lw:2.5,h:9,dash:[5,6]});
  // つなぎ目で見るところ
  if(JT.some(j=>win(u,j[0],j[1],.3)>0))txt('つなぎ目で見るところ',640,614,15,DIM,{w:700,a:ar});JT.forEach(j=>{const a=win(u,j[0],j[1],.3);if(a>0)pill(j[2],640,648,GOLD,{a,size:20})});
  llNote('状態の名前は規格になく、事業者ごとの設計',seg(u,16,16.6))},'road');
cap(.5,7,'在庫、準備、開通待ち、利用中。回線の駒は、状態を 1 つずつ進む。');
cap(7.3,12.6,'利用中から、一時中断を経て戻ることも、解約へ進むこともある。');
cap(12.9,16.8,'解約のあとは、番号を寝かせてから再利用する。IoT では試験中が加わる。');
ev(1.4,'tick');ev(3.4,'blip');ev(5.4,'blip');ev(7.9,'ok');ev(9.8,'dn');ev(11.8,'up');ev(12.5,'no');ev(13.6,'drop');ev(15.8,'ping');

// 6 遷移ごとに 3 点
scene(14,'遷移ごとに、3 点を決める',TAGL,(u,d,t)=>{bgPlant(t);
  const BY=490,GX=640,a0=out(seg(u,.3,1)),C=u>=9.2,B=u>=4.9&&u<9.2;
  llBox(60,BY-32,190,64,C?'利用中':'ある状態',BLUE,a0,{size:22});llBox(1030,BY-32,190,64,C?'解約':'次の状態',C?RED:BLUE,a0,{size:22,glow:C});
  arrow(256,BY,1024,BY,'rgba(147,160,181,.5)',{a:a0,lw:3,h:12,dash:[3,9]});txt('遷移',640,BY+52,18,GOLD,{w:900,a:a0});
  const L=['網で何を変えるか','課金の始めと止め','戻せるか'],DX=[400,640,880];
  let st=[0,0,0],lift=0,chipX=null,cA=1;
  if(!B&&!C){st=[u>1?1:0,u>1.7?1:0,u>2.4?1:0];lift=ease(seg(u,2.9,3.4));chipX=u<3.2?290:290+ease(seg(u,3.2,4.2))*670;cA=1-seg(u,4.6,5)}
  else if(B){const v=u-4.9;st=[v>.7?1:0,v>.9?2:0,v>1.3?1:0];lift=ease(seg(v,1.7,2.1));chipX=v<2?290:290+ease(seg(v,2,2.9))*670;cA=seg(v,.2,.5)*(1-seg(v,3.9,4.2))}
  else{const v=u-9.2;st=[1,1,3];lift=ease(seg(v,2.1,2.5));chipX=v<2.2?290:290+ease(seg(v,2.2,3))*670;cA=seg(v,.1,.4)}
  DX.forEach((dx,i)=>{llDial(dx,262,i,L[i],st[i],a0);if(st[i]===1||st[i]===3)line(dx,296,GX,418,st[i]===3?GOLD:GREEN,2.5,{a:.8,glow:st[i]===3?GOLD:GREEN})});
  // 門
  rr(GX-8,418-lift*104,16,112,4,{fill:'rgba(217,184,74,.28)',stroke:GOLD,lw:3,a:a0,glow:lift<1?GOLD:null});
  if(chipX!==null)chip(chipX,BY,44,{a:cA,on:chipX>950&&!C?1:0});
  // A・B：2 つのランプ
  if(!C){const t0=B?7.6:4.3,bl=B?seg(u,t0+.9,t0+1.2):seg(u,t0,t0+.3),nl=B?seg(u,t0,t0+.3):seg(u,t0,t0+.3);
    llLamp(1048,382,'請求',bl,GOLD,a0*(u>t0-.4||B&&u>t0-.4?1:.55),18);llLamp(1048,420,'網',nl,TEAL,a0*(u>t0-.4?1:.55),18);
    if(B&&u>8.6){line(1146,382,1156,382,RED,3,{a:seg(u,8.6,9)});line(1156,382,1156,420,RED,3,{a:seg(u,8.6,9)});line(1156,420,1146,420,RED,3,{a:seg(u,8.6,9)});txt('ずれ',1188,401,20,RED,{w:900,a:seg(u,8.7,9.2)})}}
  // B：空欄のまま実装に入ると
  if(B)pill('1 つでも空欄のまま実装に入ると、開通と課金の時点がずれる',640,640,RED,{a:seg(u,6.8,7.4)*(1-seg(u,9,9.2)),size:19});
  // C：解約は、戻せない遷移として扱う
  if(C){const v=u-9.2,lk=1-seg(v,1.9,2.3);lockIcon(640,420,40,RED,lk*seg(v,.3,.8));check(580,446,22,GREEN,seg(v,.9,1.2));check(700,446,22,GREEN,seg(v,1.4,1.7));
    const T=[['網の設定の削除',830,372],['番号の返却',1010,330],['記録の移管',1140,386]];
    T.forEach((q,i)=>{const p=ease(seg(v,3.1+i*.3,3.9+i*.3));if(p>0)pill(q[0],960+(q[1]-960)*p,BY-30+(q[2]-BY+30)*p,TEAL,{size:17,a:p})});
    pill('戻せない遷移なら、実行前の確認を厚くする',640,620,GOLD,{a:seg(v,1.2,1.8),size:20})}},'cool');
cap(.5,4.6,'遷移を決めるときは、網で何を変えるか、課金の始めと止め、戻せるか。この 3 点だ。');
cap(5,9,'どれか空欄のまま実装に入ると、開通と課金の時点がずれる。');
cap(9.4,13.6,'解約は、設定の削除も番号の返却も伴う。戻せないなら、実行前の確認を厚くする。');
ev(1,'tick');ev(1.7,'tick');ev(2.4,'tick');ev(4.3,'ok');ev(5.8,'no');ev(8.5,'no');ev(10.2,'tick');ev(10.7,'tick');ev(11.7,'whoosh');ev(12.4,'thud');

// 7 一時中断は 3 つの実装から選ぶ
scene(13,'一時中断は、3 つの実装から選ぶ',TAGL,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1)),Y=[250,410,568];
  Y.forEach(y=>{circ(110,y,24,TEAL,{stroke:1,lw:3,a:a0,glow:TEAL});txt('網',110,y+1,22,TEAL,{w:900,a:a0})});
  txt('① 加入者データベースでの利用禁止',165,Y[0]-50,22,BLUE,{al:'left',w:900,a:a0});txt('② 検疫用の出口（APN）への差し替え',165,Y[1]-50,22,GOLD,{al:'left',w:900,a:a0});txt('③ ポリシーでの遮断',165,Y[2]-50,22,TEAL,{al:'left',w:900,a:a0});
  // ① 弁を閉じる。利用者には理由が見えない
  const c1=out(seg(u,1.4,2.1));llPipe(140,1115,Y[0],a0);llFlow(145,1110,Y[0],u,640,c1,BLUE,a0);llGate(640,Y[0],c1,a0);llPhone(1170,Y[0],a0,c1<.5?1:0,BLUE);
  const q1=seg(u,2.6,3.2);txt('？',1170,Y[0]+2,40,RED,{w:900,a:q1});txt('理由が伝わりにくい',1170,Y[0]+78,16,RED,{w:700,a:q1});
  // ② 出口を差し替える。案内ページへ誘導
  const sw=ease(seg(u,5,5.7)),yf=px=>Y[1]+36*sw*clamp((px-590)/60);
  llPipe(140,1115,Y[1],a0,'rgba(147,160,181,'+(.55-.35*sw)+')');rr(600,Y[1]+22,515,30,15,{fill:'rgba(217,184,74,.08)',stroke:GOLD,lw:2,a:a0*sw});
  llFlow(145,1110,Y[1],u,9999,0,GOLD,a0,{yf});
  const ang=sw*.75;circ(590,Y[1],9,GOLD,{a:a0});line(590,Y[1],590+34*Math.cos(ang),Y[1]+34*Math.sin(ang),GOLD,5,{a:a0,glow:GOLD});
  const pg=seg(u,6,6.6);llPhone(1170,Y[1]+18,a0,pg>.5?1:0,GOLD);if(pg>0){for(let i=0;i<3;i++)rr(1152,Y[1]+2+i*14,36-i*6,6,3,{fill:GOLD,a:pg});txt('案内ページへ誘導',1170,Y[1]+88,16,GREEN,{w:900,a:pg})}
  // ③ ポリシーで遮断
  const c3=out(seg(u,8.6,9.3));llPipe(140,1115,Y[2],a0);llFlow(145,1110,Y[2],u,800,c3,TEAL,a0);llGate(800,Y[2],c3,a0);llPhone(1170,Y[2],a0,0,TEAL);
  // 選ぶ基準
  txt('選ぶ基準',90,664,18,DIM,{al:'left',w:900,a:seg(u,9.8,10.4)});
  ['緊急通報を残すか','再開のしやすさ','利用者への案内のしやすさ'].forEach((s,i)=>pill(s,[360,640,960][i],664,GREEN,{a:seg(u,10+i*.5,10.6+i*.5),size:17}))},'warm');
cap(.5,4.2,'1 つめは、加入者データベースでの禁止。利用者に、理由が伝わりにくい。');
cap(4.4,8.4,'2 つめは、検疫用の出口（APN）への差し替え。案内ページへ誘導できる。');
cap(8.6,12.6,'3 つめは、ポリシーでの遮断。選ぶ基準は、緊急通報、再開、案内のしやすさ。');
ev(1.4,'thud');ev(2.6,'no');ev(5,'click');ev(6,'ok');ev(8.6,'thud');ev(10,'tick');

// 8 理由ごとに方式を変えるなら、理由を台帳に
scene(9,'理由は、回線の台帳に持たせる',TAGL,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1)),CX=[260,510,760,1010];
  txt('一時中断の回線',640,200,24,INK,{w:900,a:a0});
  card(130,396,1020,120,DIM,a0,0);txt('回線の台帳',150,418,16,DIM,{al:'left',w:700,a:a0});
  const R=[['利用者の都合',GOLD],['未払い',BLUE],['紛失',TEAL],null];
  CX.forEach((cx,i)=>{chip(cx,300,56,{a:a0,on:0});zz(cx+26,282,u,a0*.7);rr(cx-100,432,200,56,10,{fill:'rgba(8,16,30,.95)',stroke:R[i]?'rgba(147,160,181,.5)':RED,lw:R[i]?1.5:2.5,dash:R[i]?null:[7,6],a:a0});
    if(R[i]){const p=ease(seg(u,1+i*.4,2.2+i*.4));pill(R[i][0],cx,372+(460-372)*p,R[i][1],{size:17,a:seg(u,.8+i*.4,1.2+i*.4)})}else txt('理由なし',cx,460,18,RED,{w:900,a:seg(u,2.6,3.2)});
    // 再開の窓口が、台帳を読む
    const rd=seg(u,3.6+i*.7,4.1+i*.7);if(rd>0){if(R[i]){check(cx-100,552,24,GREEN,rd);txt('再開の条件を判断できる',cx+16,552,16,GREEN,{w:900,a:rd})}else{line(cx-96,540,cx-72,564,RED,5,{a:rd});line(cx-72,540,cx-96,564,RED,5,{a:rd});txt('判断できない',cx+4,552,17,RED,{w:900,a:rd})}}});
  const sx=130+1020*seg(u,3.4,6.6);if(u>3.4&&u<6.7){line(sx,392,sx,520,TEAL,3,{glow:TEAL,a:.9});pill('再開',sx,376,TEAL,{size:15})}
  pill('理由ごとに方式を変えるなら、理由を回線の台帳に持たせる',640,634,GOLD,{a:seg(u,6.9,7.5),size:20})},'warm');
cap(.5,4.4,'理由ごと、つまり都合、未払い、紛失で、方式を変える設計もある。');
cap(4.6,8.6,'理由を台帳に持たせないと、再開の条件を判断できない。');
ev(1,'tick');ev(1.4,'tick');ev(1.8,'tick');ev(3.6,'ok');ev(5.7,'no');

// 9 解約したら終わり、ではない
scene(13,'解約したら終わり、ではない',TAGL,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1)),R1=252,R2=430,SX=560,PHX=1010;
  txt('番号を寝かせない場合',60,R1-62,22,RED,{al:'left',w:900,a:a0});txt('番号を寝かせる場合',60,R2-62,22,GREEN,{al:'left',w:900,a:a0});
  // 1 行め：すぐ次の人へ渡すと、前の人あての SMS が届く
  const m1=ease(seg(u,.9,1.8)),e1=seg(u,2.4,4),hit=seg(u,4,4.4);
  rr(SX-75,R1-35,150,70,12,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,a:a0,dash:m1>.1?[7,6]:null});
  llPhone(PHX,R1,a0,hit>0?1:0,RED);txt('次の利用者',PHX,R1+70,16,INK,{w:700,a:a0});
  pill('番号',SX+(PHX-SX)*m1,R1,BLUE,{size:19,a:a0});
  if(e1>0){const q=along([[160,R1],[PHX-56,R1]],ease(e1));llEnv(q[0],q[1],hit>0?RED:GOLD);if(e1<1)pill('前の人あて',q[0],q[1]+36,GOLD,{size:15})}
  if(hit>0)txt('次の人に届く事故',PHX+52,R1,18,RED,{al:'left',w:900,a:hit});
  const o1=a0*(1-seg(u,2.4,2.5));llEnv(160,R1,GOLD,o1);txt('前の利用者あての SMS',160,R1+40,15,DIM,{w:700,a:o1});
  // 2 行め：寝かせ期間のあいだ、番号は誰にも渡さない
  const e2=seg(u,5.4,6.4),back=seg(u,6.4,7.4),m2=ease(seg(u,8.6,9.4)),fill=seg(u,5.2,8.5);
  rr(SX-75,R2-35,150,70,12,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a:a0});txt('寝かせ期間',SX,R2-56,17,GOLD,{w:900,a:a0});
  rr(SX-60,R2+22,120,7,3,{fill:'#253044',a:a0});rr(SX-60,R2+22,120*fill,7,3,{fill:GOLD,a:a0});
  llPhone(PHX,R2,a0,m2>=1?1:0,GREEN);txt('次の利用者',PHX,R2+70,16,INK,{w:700,a:a0});
  pill('番号',SX+(PHX-SX)*m2,R2-4,BLUE,{size:19,a:a0});
  if(e2>0&&back<1){const px=e2<1?160+(SX-104-160)*ease(e2):(SX-104)-(SX-104-160)*ease(back)*.3;llEnv(px,R2,GOLD,a0*(1-seg(back,.6,1)));if(e2>=1)txt('✕',SX-104,R2-42,34,RED,{w:900,a:win(u,6.4,7.4,.2)})}
  const o2=a0*(e2<=0?1:0);llEnv(160,R2,GOLD,o2);txt('前の利用者あての SMS',160,R2+40,15,DIM,{w:700,a:o2});
  // ほかに残るもの
  const L=seg(u,9.6,10.2);
  rr(212,534,36,46,5,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:2.5,a:L});[0,1,2].forEach(i=>line(220,546+i*11,240,546+i*11,GOLD,2,{a:L}));txt('記録は残す',230,612,20,INK,{w:900,a:L});
  const L2=seg(u,10.6,11.2);pill('IMSI',600,556,DIM,{size:16,a:L2});line(574,544,626,568,RED,4,{a:L2});pill('IMSI',690,556,TEAL,{size:16,a:L2});txt('IMSI は、再利用しない',645,612,20,INK,{w:900,a:L2});
  const L3=seg(u,11.6,12.2);chip(1040,552,40,{a:L3*.8,on:0});circ(1040,552,32,RED,{stroke:1,lw:3,a:L3});txt('eSIM のプロファイルも消す',1040,612,20,INK,{w:900,a:L3})},'road');
cap(.5,4.6,'解約したら終わり、ではない。番号をすぐ渡すと、前の人あての SMS が次の人に届く。');
cap(4.8,9.2,'寝かせ期間のあいだ、番号は誰にも渡さない。前の人あての通信は、止まる。');
cap(9.4,12.8,'記録は残す。IMSI は再利用しない。eSIM のプロファイルの削除も残る。');
ev(.9,'whoosh');ev(4,'no');ev(5.8,'tick');ev(6.4,'thud');ev(8.6,'whoosh');ev(9.4,'ok');ev(10,'tick');ev(10.8,'tick');ev(11.8,'tick');

// 10 許される遷移を一覧で
scene(12,'許される遷移を、一覧で決める',TAGL,(u,d,t)=>{bgPlant(t);
  const X=[150,350,590,830,1070],Y=340,NM=['在庫','準備','開通待ち','利用中','解約'],a0=out(seg(u,.3,1));
  NM.forEach((s,i)=>{llBox(X[i]-65,Y-26,130,52,'',BLUE,a0);if(i<4)arrow(X[i]+68,Y,X[i+1]-68,Y,GREEN,{a:a0,lw:4,h:11})});
  llBox(765,200,130,52,'',BLUE,a0);arrow(805,Y-28,805,258,GREEN,{a:a0,lw:3,h:9});arrow(855,258,855,Y-28,GREEN,{a:a0,lw:3,h:9});
  const W=[['受付の窓口',GOLD,150],['開通の自動処理',BLUE,590],['障害対応の手作業',TEAL,830]];
  W.forEach((w,i)=>{const a=out(seg(u,.5+i*.2,1.1+i*.2));llBox(w[2]-90,576,180,48,w[0],w[1],a,{size:17});line(w[2],574,w[2],Y+30,w[1],2,{a:a*.5,dash:[3,8]})});
  const dot=(px,py,col,a=1)=>circ(px,py,13,col,{a,glow:col,blur:16});
  // 受付：在庫 → 準備
  let p=seg(u,.7,1.4);if(p>0&&u<2.3){const y=576+(Y-576)*ease(p),q=seg(u,1.5,2.2);dot(q>0?150+200*ease(q):150,q>0?Y:y,GOLD,1-seg(u,2.2,2.5))}
  // 自動処理：開通待ち → 利用中
  p=seg(u,2.2,2.9);if(p>0&&u<4.1){const y=576+(Y-576)*ease(p),q=seg(u,3,3.8);dot(q>0?590+240*ease(q):590,q>0?Y:y,BLUE,1-seg(u,3.8,4.1))}
  // 手作業：利用中 ⇄ 一時中断
  p=seg(u,4,4.7);if(p>0&&u<6.2){const y=576+(Y-576)*ease(p);let px=830,py=y;if(u>4.9){const q=u<5.5?ease(seg(u,4.9,5.4)):1-ease(seg(u,5.5,6));px=830;py=Y-(Y-226)*q}dot(px,py,TEAL,1-seg(u,6,6.2))}
  // 受付が、一覧にない近道（在庫 → 利用中）を試す
  const AR=[];for(let k=0;k<=24;k++){const f=k/24;AR.push([(1-f)*(1-f)*150+2*f*(1-f)*490+f*f*830,(1-f)*(1-f)*372+2*f*(1-f)*560+f*f*372])}
  if(u>6.2){const rp=seg(u,6.2,6.8),go=seg(u,7,7.9),bk=seg(u,8.1,8.8);
    path(AR,seg(u,6.9,7.4),RED,3,{dash:[8,8],a:.7});
    let cx,cy;if(u<7){const y=576+(Y+30-576)*ease(rp);cx=150;cy=y}else{const pp=u<8.1?.5*ease(go):.5*(1-ease(bk));const q=along(AR,pp);cx=q[0];cy=q[1]}
    dot(cx,cy,GOLD,1-seg(u,8.8,9));
    const qq=along(AR,.5),xa=seg(u,7.9,8.2);if(xa>0)txt('✕',qq[0],qq[1],46,RED,{w:900,a:xa*(1-seg(u,9.6,10)),glow:RED});
    txt('一覧にない遷移は拒否',qq[0],qq[1]+50,19,RED,{w:900,a:seg(u,8.2,8.7)*(1-seg(u,9.8,10.2))})}
  NM.forEach((s,i)=>txt(s,X[i],Y,19,INK,{w:900,a:a0}));txt('一時中断',830,226,19,INK,{w:900,a:a0});
  // 状態を足しても、線路は増えない
  const nw=seg(u,9.2,9.9);llBox(1005,470,130,52,'新しい状態',DIM,nw,{size:18,dash:[6,6],lw:2.5});txt('線路がないので、行けない',1070,548,16,DIM,{w:700,a:nw});
  pill('列挙するのは「できること」。状態を足しても、意図しない道は開かない',640,656,GOLD,{a:seg(u,10,10.6),size:19});
  llNote('一覧の中身は説明用の例',seg(u,1.4,2))},'cool');
cap(.5,5.8,'受付の窓口も、開通の自動処理も、障害対応の手作業も、同じ一覧を見て動く。');
cap(6.1,11.6,'一覧にない遷移は拒否する。できることを列挙するので、足しても意図しない道は開かない。');
ev(.8,'up');ev(2.3,'up');ev(4.2,'up');ev(7.9,'no');ev(9.3,'tick');

// 11 しめ
scene(14,'',TAGL,(u,d,t)=>{endcard(u,t,'名前をそろえ、遷移を一覧にする。','回線のライフサイクル：状態と遷移')},'bright');
cap(.8,6.8,'請求とつながりを別の軸で持ち、遷移ごとに 3 点を決め、許される遷移を一覧にする。');ev(2,'big');
