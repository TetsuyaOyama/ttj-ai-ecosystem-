const TAGC=['CHARGING AND POLICY',GOLD];
// ---------- 台本内の小さな部品（cp 接頭辞）----------
const lerp=(a,b,k)=>a+(b-a)*k;
function cpKey(u,K){if(u<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++){if(u<K[i+1][0]){const f=(u-K[i][0])/(K[i+1][0]-K[i][0]);return K[i][1]+(K[i+1][1]-K[i][1])*f}}return K[K.length-1][1]}
function cpNote(a=1,s='図は説明用のイメージ'){txt(s,1244,702,14,DIM,{al:'right',w:700,a})}
function cpPipe(x1,x2,y,a=1,col,h=40){if(x2-x1<4)return;rr(x1,y-h/2,x2-x1,h,h/2,{fill:'rgba(147,160,181,.08)',stroke:col||'rgba(147,160,181,.55)',lw:2,a})}
// 関所。c=0 開、1 閉
function cpGate(gx,y,c,a=1){const h=18+c*62;rr(gx-22,y-56,44,10,3,{fill:DIM,a});rr(gx-8,y-46,16,h,4,{fill:mix(DIM,RED,c),a,glow:c>.5?RED:null,blur:12})}
// 粒の流れ。関所(gx)が閉じると手前で詰まり、先は空になる。amp：縦のばらつき
function cpFlow(x1,x2,y,u,gx,c,col,a=1,o={}){const n=o.n||14,sp=o.sp||.2,amp=o.amp??0,nat=[];for(let i=0;i<n;i++)nat.push(x1+10+(((u*sp)+i/n)%1)*(x2-x1-20));
  const pre=nat.map((v,i)=>[v,i]).filter(q=>q[0]<gx-10).sort((p,q)=>q[0]-p[0]),pos={};pre.forEach((q,k)=>{const st=Math.max(x1+10,gx-20-k*15);pos[q[1]]=q[0]+(Math.min(q[0],st)-q[0])*c});
  nat.forEach((v,i)=>{const px=pos[i]!==undefined?pos[i]:v;let al=a;if(v>=gx-10)al*=1-c;const am=typeof amp==='function'?amp(px):amp,py=y+(rnd(i*3.7+1)*2-1)*am;if(o.fa)al*=o.fa(px,i);if(al>.02)circ(px,py,o.r||6,col,{a:al,glow:col,blur:10})})}
function cpPhone(px,py,a=1,o={}){const col=o.col||BLUE;rr(px-36,py-66,72,132,13,{fill:'#0b1730',stroke:o.dead?RED:col,lw:3,a,glow:o.on&&!o.dead?col:null});rr(px-28,py-52,56,92,5,{fill:'#111c30',a});
  if(o.play){x.save();x.globalAlpha*=a*o.play;x.fillStyle=BLUE;x.beginPath();x.moveTo(px-10,py-38);x.lineTo(px+12,py-22);x.lineTo(px-10,py-6);x.closePath();x.fill();x.restore()}
  if(o.dead){line(px-24,py-48,px+24,py+36,RED,6,{a:a*o.dead,glow:RED});line(px+24,py-48,px-24,py+36,RED,6,{a:a*o.dead,glow:RED})}
  circ(px,py+53,4,DIM,{a})}
// 残高のタンク
function cpTank(px,py,w,h,lv,a=1,col=GOLD){rr(px,py,w,h,14,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a,glow:col,blur:12});const fh=Math.max(0,(h-10)*clamp(lv));
  if(fh>1){x.save();x.beginPath();x.roundRect(px+5,py+5,w-10,h-10,10);x.clip();x.globalAlpha*=a;x.fillStyle='rgba(217,184,74,.55)';x.fillRect(px+5,py+h-5-fh,w-10,fh);x.fillStyle=GOLD2;x.fillRect(px+5,py+h-5-fh,w-10,3);for(let i=1;i<6;i++){const yy=py+h-5-i*(h-10)/6;if(yy>py+h-5-fh)line(px+8,yy,px+w-8,yy,'rgba(8,16,30,.35)',1.5)}x.restore()}}
// 許可量のカップ（手元にある分）。mk：追加を求める目盛りの高さ
function cpCup(px,py,w,h,lv,a=1,warn=0,mk=.4){const wb=w*.72;x.save();x.globalAlpha*=a;x.beginPath();x.moveTo(px-w/2,py);x.lineTo(px+w/2,py);x.lineTo(px+wb/2,py+h);x.lineTo(px-wb/2,py+h);x.closePath();x.fillStyle='rgba(8,16,30,.9)';x.fill();
  x.save();x.clip();const fh=h*clamp(lv);if(fh>.5){x.fillStyle='rgba(217,184,74,.62)';x.fillRect(px-w/2,py+h-fh,w,fh);x.fillStyle=GOLD2;x.fillRect(px-w/2,py+h-fh,w,3)}x.restore();
  x.strokeStyle=warn?RED:TEAL;x.lineWidth=3.2;x.shadowColor=warn?RED:TEAL;x.shadowBlur=12;x.stroke();x.restore();
  if(mk){const my=py+h-h*mk,mw=wb+(w-wb)*(1-mk);line(px-mw/2-8,my,px+mw/2+8,my,GOLD2,2,{a:a*.9,dash:[5,5]})}}
function cpPour(pts,u,a0,b0,n,col,a=1){const D=(b0-a0)*.55;for(let i=0;i<n;i++){const s=a0+i*(b0-a0-D)/Math.max(1,n-1),p=seg(u,s,s+D);if(p>0&&p<1){const q=along(pts,ease(p));circ(q[0],q[1],7,col,{glow:col,blur:14,a})}}}
function cpEye(px,py,a=1,k=0){x.save();x.globalAlpha*=a;x.strokeStyle=TEAL;x.lineWidth=3.5;x.lineCap='round';x.shadowColor=TEAL;x.shadowBlur=10;x.beginPath();x.moveTo(px-32,py);x.quadraticCurveTo(px,py-26,px+32,py);x.quadraticCurveTo(px,py+26,px-32,py);x.stroke();x.restore();circ(px+Math.sin(k)*10,py,10,TEAL,{a,glow:TEAL})}
function cpRep(px,py,n,col,a=1){rr(px-24,py-16,48,32,6,{fill:'#1c2431',stroke:col,lw:2.5,a,glow:col,blur:10});txt(String(n),px,py+1,19,col,{w:900,a})}
function cpSheet(px,py,w,h,col,a=1){rr(px-w/2,py-h/2,w,h,5,{fill:'#1c2431',stroke:col,lw:2.2,a});for(let i=0;i<3;i++)line(px-w/2+8,py-h/2+10+i*(h-16)/3,px+w/2-8,py-h/2+10+i*(h-16)/3,col,2,{a:a*.6})}
function cpTick(px,py,n,tot,a=1,col=GOLD){for(let i=0;i<tot;i++)circ(px+i*14,py,4.5,i<n?col:'#2a3447',{a,glow:i<n?col:null,blur:8})}
// 関所のある舞台（許可量のカップ・残高のタンクつき）
const QY=540,QG=470,QL=[[530,360],[940,360]];
function cpQ(u,t,o){const a=o.a??1,c=o.c||0;
  cpPipe(175,1235,QY,a*.9,null,40);cpPhone(110,QY,a,{play:o.play??1,on:1,dead:o.dead});
  cpFlow(180,1230,QY,t,QG,c,BLUE,a*(o.flow??1),{n:16,sp:.16});cpGate(QG,QY,c,a);
  txt('実行する係',QG,QY+76,26,INK,{w:900,a});txt('ネットへ →',1190,QY+40,16,DIM,{w:700,a});
  if(o.cup!=null){line(QG,432,QG,QY-56,TEAL,6,{a:a*.45});cpCup(QG,262,112,170,o.cup,a,o.warn);
    if(c<.5&&o.cup>.02)for(let i=0;i<3;i++){const p=((t*.9)+i/3)%1;circ(QG,436+p*46,4.5,GOLD,{a:a*(1-p*.4),glow:GOLD,blur:8})}
    txt('許可量（クォータ）',QG,234,24,TEAL,{w:900,a});if(!o.nomk)txt('追加を求める目盛り',QG-80,262+170*.6,16,GOLD2,{al:'right',w:700,a})}
  line(QL[0][0],QL[0][1],QL[1][0],QL[1][1],DIM,2,{a:a*.6,dash:[3,8]});
  cpTank(940,252,190,200,o.tank??1,a);txt('残高の係',1035,224,26,GOLD,{w:900,a});if(o.sub)txt(o.sub,1035,478,16,DIM,{w:700,a})}

// ===== 1 題 =====
scene(6,'',TAGC,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5),Y=565,GX=640;
  cpPipe(60,1220,Y,a*.9,null,40);cpFlow(65,1215,Y,t,GX,0,BLUE,a,{n:22,sp:.2});cpGate(GX,Y,0,a);
  cpTick(GX-78,Y+48,Math.floor(t*3)%13,12,a);
  rr(540,400,200,64,14,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a,glow:GOLD,blur:12});txt('ルール',640,432,24,GOLD,{w:900,a});line(640,464,640,Y-56,GOLD,2.5,{a:a*.7,dash:[4,7]});
  coins(1120,Y-60,4,GOLD,a);
  title('課金とポリシー','数える係と、決める係',a,{y:240,size:84,k:'CHARGING AND POLICY'})},'deep');
cap(1,5.6,'使った量を数える係と、速さを決める係。この2つは別の係だ。');ev(.6,'ding');

// ===== 2 入口：動画を見ているスマホ =====
scene(10,'入口 ＝ 動画を見ているスマホ',TAGC,(u,d,t)=>{bgPlant(t);
  const Y=520,GX=560,a0=out(seg(u,.3,1)),LK=[[GX+30,Y-70],[GX+30,360],[940,360]];
  cpPipe(175,1235,Y,a0*.9,null,40);cpPhone(110,Y,a0,{play:1,on:1});cpFlow(180,1230,Y,t,GX,0,BLUE,a0,{n:16,sp:.16});cpGate(GX,Y,0,a0);
  // 決める係
  const r=out(seg(u,1.4,2.2));rr(440,215,240,110,16,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a:r,glow:GOLD,blur:14});txt('決める係',560,248,26,GOLD,{w:900,a:r});txt('速さと品質のルール',560,290,17,INK,{w:700,a:r});
  line(560,325,560,Y-56,GOLD,2.5,{a:r*.5,dash:[4,7]});packet([[560,325],[560,Y-58]],seg(u,2.4,3.8),'ルール',GOLD,{size:16});
  if(u>3.8&&u<4.6)ring(GX,Y-30,20+(u-3.8)*60,GOLD,1-(u-3.8)/.8);
  // 実行する係
  const g=seg(u,3.6,4.2);txt('実行する係',GX,Y+74,26,INK,{w:900,a:g});txt('ルールどおりに通して、数える',GX,Y+102,17,DIM,{w:700,a:g});
  cpTick(GX-78,Y+124,Math.floor(clamp((u-4.6)*2.2,0,12)),12,g);
  // 残高の係
  const k=out(seg(u,5.6,6.4));cpTank(940,250,190,170,.8,k);txt('残高の係',1035,226,24,GOLD,{w:900,a:k});txt('残りを持つ',1035,446,17,INK,{w:700,a:k});
  path(LK,seg(u,6.4,7.2),GOLD,3,{a:.85,dash:[8,7]});packet(LK,seg(u,7.4,8.8),'残りは？',GOLD,{size:16});
  pill('PCC ＝ 通信ごとに、品質と数え方を決めるしくみ',640,680,GOLD,{a:seg(u,7.8,8.4),size:19})},'warm');
cap(.5,3.4,'プリペイドのスマホで、動画を見ている。');cap(3.6,7.4,'その裏で、速さを決める係が、ルールを渡す。実行する係が、通して数える。');cap(7.6,9.7,'残高を持つ係は、別にいる。');ev(2.4,'whoosh');ev(3.8,'tick');ev(5.8,'ok');ev(7.4,'whoosh');

// ===== 3 ルールが、3つを結びつける =====
scene(12,'ルールが、3つを結びつける',TAGC,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,1)),PY=590,ref=seg(u,8.4,9);
  const thr=ease(seg(u,3.8,4.6)),jar=seg(u,5.6,11)*.85;
  cpPipe(60,1220,PY,a0*.9,null,50);
  cpFlow(65,1215,PY,t,9999,0,BLUE,a0,{n:22,sp:.14,amp:px=>px>300?(px<340?lerp(14,3,thr):lerp(14,4,thr)):14,fa:(px,i)=>px>330&&i%2?1-thr*.85:1});
  // PCCルールの札
  rr(430,185,420,118,16,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3.5,a:a0,glow:GOLD,blur:16});txt('PCCルール',640,214,26,GOLD,{w:900,a:a0});
  [['名前',530],['対象の通信',640],['優先順位',755]].forEach((f,i)=>pill(f[0],f[1],264,DIM,{a:a0*seg(u,.6+i*.3,1.2+i*.3),size:15,tc:INK}));
  // 3 つの糸と、つながれた先
  const D=[[300,BLUE,'品質（QoS）','通り道の太さ',550],[640,GOLD,'課金の単位','数えて、瓶にためる',640],[980,TEAL,'使用量の監視','どれだけ使ったか見張る',730]];
  const T=[3.0,4.8,6.6];
  D.forEach((s,i)=>{const p=seg(u,T[i],T[i]+.8),ta=out(seg(u,T[i]+.5,T[i]+1.1));
    const pts=[[s[4],303],[s[4],336],[s[0],336],[s[0],370]];
    if(ref>0){path(pts,1,s[1],3,{a:.9,dash:[8,7]});}else path(pts,p,s[1],3.5,{a:.9,glow:s[1]});
    rr(s[0]-95,370,190,62,12,{fill:'rgba(8,16,30,.95)',stroke:s[1],lw:3,a:ta,glow:s[1],blur:10});txt(s[2],s[0],392,20,s[1],{w:900,a:ta});txt(s[3],s[0],416,14,INK,{w:700,a:ta});
    if(ref>0){const k=out(seg(u,8.4+i*.25,9+i*.25));cpSheet(s[0]+88,364,24,30,s[1],k)}});
  // A：せばまる管
  const ja=out(seg(u,3.6,4.2)),jh=45+thr*13;line(300,432,300,520,BLUE,2,{a:ja*.5,dash:[4,6]});
  [[1,PY-25],[-1,PY+25]].forEach(q=>{x.save();x.globalAlpha*=ja;x.beginPath();x.moveTo(268,q[1]-q[0]*45);x.lineTo(332,q[1]-q[0]*45);x.lineTo(320,q[1]+q[0]*thr*13);x.lineTo(280,q[1]+q[0]*thr*13);x.closePath();x.fillStyle='rgba(127,168,245,.35)';x.fill();x.strokeStyle=BLUE;x.lineWidth=2.5;x.stroke();x.restore()});
  // B：瓶に数がたまる
  const jb=out(seg(u,5,5.6));line(640,520,640,PY-25,GOLD,2,{a:jb*.5,dash:[4,6]});cpTank(600,440,80,80,jar,jb,GOLD);
  if(u>5.6)for(let i=0;i<3;i++){const p=((t*.9)+i/3)%1;circ(640,PY-25-p*(PY-25-522),5,GOLD,{a:1-p*.3,glow:GOLD,blur:8})}
  // C：見張りの目
  const ec=out(seg(u,7,7.6));line(980,432,980,456,TEAL,2,{a:ec*.5});cpEye(980,486,ec,t*2);line(950,510,935,PY-25,TEAL,1.8,{a:ec*.5,dash:[3,6]});line(1010,510,1025,PY-25,TEAL,1.8,{a:ec*.5,dash:[3,6]});
  pill('5Gでは、3つは別々のデータ。ルールは「参照」するだけ',720,672,GREEN,{a:seg(u,9.2,9.8),size:18})},'cool');
cap(.5,3.2,'PCCルールは、1枚の指示書だ。名前、対象の通信、優先順位が書いてある。');cap(3.4,8.2,'指示書が結びつけるのは3つ。品質、課金の単位、使用量の監視だ。');cap(8.5,11.6,'5Gでは、この3つを別のデータに分け、ルールが参照する。');ev(3.4,'tick');ev(4.2,'press');ev(5.2,'tick');ev(7,'tick');ev(9.2,'ok');

// ===== 4 課金の単位：複数のルールが 1 つを指す =====
scene(11,'課金の単位 ＝ 1対1とはかぎらない',TAGC,(u,d,t)=>{bgPlant(t);
  const R=[['ルールA','動画の通信',BLUE,300],['ルールB','地図の通信',TEAL,400],['ルールC','更新の通信',GREEN,500]];
  const rv=seg(u,7,7.8),RR=[[700,500],[700,628],[1040,628],[1040,540],[1090,540]];
  const lv1=u<2.8?0:u<7.4?.1*(u-2.8):.46+.067*(u-7.4),lv2=u<8.4?0:.1*(u-8.4);
  R.forEach((r,i)=>{const a=out(seg(u,.4+i*.7,1.1+i*.7)),y=r[3];rr(60,y-38,240,76,14,{fill:'rgba(8,16,30,.95)',stroke:r[2],lw:3,a});txt(r[0],180,y-10,22,r[2],{w:900,a});txt(r[1],180,y+20,17,INK,{w:700,a});
    const L=seg(u,2+i*.2,2.6+i*.2),end=i===2?800-100*rv:800;cpPipe(300,300+(end-300)*L,y,L*.9,r[2],24);
    if(i===2&&rv>0)cpPipe(700,800,y,(1-rv)*.9,r[2],24);
    if(u>2.8)cpFlow(305,i===2&&rv>.3?698:795,y,t+i*.37,9999,0,r[2],1,{n:8,sp:.2})});
  // 付け替えた先
  if(rv>0){path(RR,rv,GREEN,24,{a:.18});path(RR,rv,GREEN,3.5,{a:.9,glow:GREEN});if(u>7.8)for(let i=0;i<5;i++){const q=along(RR,((t*.18)+i/5)%1);circ(q[0],q[1],6,GREEN,{glow:GREEN,blur:10})}}
  const sc=seg(u,6.8,7.2)*(1-seg(u,7.6,8));if(sc>0)txt('付け替え',700,456,22,GREEN,{w:900,a:sc});
  // 瓶
  const j1=out(seg(u,1.8,2.6));cpTank(800,230,200,350,lv1,j1,GOLD);txt('課金の単位',900,186,26,GOLD,{w:900,a:j1});txt('（Rating Group）',900,212,16,GOLD2,{w:700,a:j1});txt('合計して数える',900,290,22,INK,{w:900,a:seg(u,4,4.6)});
  const j2=out(seg(u,7.4,8.2));cpTank(1090,430,110,150,lv2,j2,GREEN);txt('別の単位',1145,405,19,GREEN,{w:900,a:j2});
  pill('3枚のルールが、同じ課金の単位を指している',640,678,GOLD,{a:win(u,4.4,7,.5),size:18});
  pill('細かさを決めるのは、ルールではなく、課金の単位',640,678,TEAL,{a:seg(u,8.8,9.4),size:18});cpNote(seg(u,1,1.6))},'warm');
cap(.5,6.6,'ルールは何枚あってもよい。3枚が同じ課金の単位を指せば、ひとまとめに数える。');cap(6.9,10.6,'ルールと課金の単位は、1対1とはかぎらない。細かさは、単位のほうで決まる。');for(let i=0;i<3;i++)ev(.6+i*.7,'tick');ev(2.8,'ok');ev(7,'whoosh');

// ===== 5 オンライン課金：許可量のカップ =====
scene(14,'オンライン課金 ＝ 使う前に、許可量をもらう',TAGC,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.2,.8));
  const c=cpKey(u,[[0,1],[4.2,1],[4.8,0]]),cup=cpKey(u,[[0,0],[3.4,0],[4.6,1],[7.6,.4],[9,.12],[10.2,1],[11.3,.78],[14,.78]]),tank=cpKey(u,[[0,1],[3,1],[4.4,.78],[9,.78],[10,.56],[14,.56]]);
  const stop=seg(u,11.1,11.5);
  cpQ(u,t,{a:a0,c,cup,tank,play:1-stop,flow:1-stop,sub:'4G：OCS',warn:0});
  packet(QL,seg(u,1,3),'はじめ：許可量をください',GOLD,{size:16});cpPour([QL[1],QL[0]],u,3,4.4,7,GOLD);
  packet(QL,seg(u,7.6,9),'途中：もっとください',GOLD,{size:16});cpPour([QL[1],QL[0]],u,9,10.1,7,GOLD);
  packet(QL,seg(u,11.5,13),'おわり：使った量です',GREEN,{size:16});
  pill('まだ許可量がない。通れずに待つ',640,678,GOLD2,{a:win(u,.6,3.6,.4),size:18});
  pill('許可量は、残高から小分けにもらう',640,678,GREEN,{a:win(u,5.2,8.8,.4),size:18});
  pill('プリペイドや、上限つきの契約に向く',640,678,TEAL,{a:seg(u,10.6,11.2),size:18});cpNote(seg(u,1,1.6))},'warm');
cap(.5,4.6,'オンライン課金は、使う前に許可量を受け取る。はじめの1回だ。');cap(4.9,10.3,'許可量が減ったら、使い切る前に、また求める。残高は、そのたびに減る。');cap(10.6,13.4,'終わりには、使った量を報告する。');ev(1,'whoosh');ev(3,'tick');ev(4.6,'ok');ev(7.6,'whoosh');ev(9,'tick');ev(10.2,'ok');ev(11.5,'whoosh');ev(13,'ding');

// ===== 6 オフライン課金：記録がたまる =====
scene(9,'オフライン課金 ＝ 使った後に、記録を集める',TAGC,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.2,.8)),Y=QY,BASE=486,SX=700,SH=13;
  const mv=ease(seg(u,5,6.4)),sx=lerp(SX,1070,mv),sy=lerp(0,-64,mv),eat=seg(u,6.1,6.7);
  cpPipe(175,1235,Y,a0*.9,null,40);cpPhone(110,Y,a0,{play:1,on:1});cpFlow(180,1230,Y,t,QG,0,BLUE,a0,{n:16,sp:.16});cpGate(QG,Y,0,a0);txt('実行する係',QG,Y+76,26,INK,{w:900,a:a0});txt('ネットへ →',1190,Y+40,16,DIM,{w:700,a:a0});
  rr(SX-62,BASE,124,6,2,{fill:DIM,a:a0*(1-mv)});
  const slip=(px,py,al)=>{rr(px-42,py-5,84,11,3,{fill:'#1c2431',stroke:GOLD,lw:2,a:al,glow:GOLD,blur:6})};
  const bx=out(seg(u,.4,1.2));rr(940,240,260,110,16,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a:bx,glow:GOLD,blur:12});txt('課金の係',1070,274,26,GOLD,{w:900,a:bx});txt('あとから計算する',1070,314,18,INK,{w:700,a:bx});txt('4G：OFCS',1070,224,17,DIM,{w:700,a:bx});
  const wave=(t0,N,lim)=>{for(let k=0;k<N;k++){const ts=t0+.5*k,p=seg(u,ts,ts+.45);if(p<=0)continue;const ty=BASE-8-k*SH;if(p<1){const px=lerp(QG+(lim?0:36),SX,ease(p)),py=lerp(BASE-30,ty,ease(p))-Math.sin(Math.PI*p)*(lim?70:26);slip(px,py,1)}else{if(lim){slip(sx,ty+sy,1-eat)}else slip(SX,ty,1)}
    if(p>0&&p<.35)ring(QG,Y-30,12+p*80,GOLD,1-p/.35)}};
  wave(.8,9,1);
  txt('記録（CDR）',SX,300,24,GOLD,{w:900,a:seg(u,1.4,2)*(1-mv)});txt('通るたびに、1枚',SX,328,17,INK,{w:700,a:seg(u,1.8,2.4)*(1-mv)});
  const bl=out(seg(u,6.6,7.4));if(bl>0){const by=lerp(360,425,bl);cpSheet(1070,by+10,130,86,GOLD2,bl);txt('請求',1070,by+10,30,GOLD2,{w:900,a:bl});coins(1150,by+54,3,GOLD,bl)}
  const cu=out(seg(u,7,7.6));if(cu>0){line(QG,432,QG,Y-56,TEAL,6,{a:cu*.45});cpCup(QG,262,112,170,1-.2*(u-7),cu,0,0);txt('前払いの許可量',QG,234,22,TEAL,{w:900,a:cu})}
  rr(SX-62,BASE,124,6,2,{fill:DIM,a:a0*seg(u,6.6,7)});wave(7.2,5,0);
  pill('同じ通信に、前払いと後払いを、両方使うこともよくある',640,678,GREEN,{a:seg(u,7.6,8.2),size:20})},'warm');
cap(.4,4.8,'オフライン課金は、使った後に記録を集める。通るたびに、記録が1枚ふえる。');cap(5,7.2,'まとめて計算して、請求する。後払い（ポストペイ）に向く。');cap(7.4,8.8,'両方を使うことも、よくある。');for(let i=0;i<5;i++)ev(.8+i*1,'tick');ev(5.2,'whoosh');ev(6.8,'ok');ev(7.6,'ding');

// ===== 7 4G から 5G へ：3本の線が 2本になる =====
const P7={top:[215,295],mid:[420,520],R:[800,1010]};
function cpBox(x1,y1,x2,y2,col,a=1,hl=0){rr(x1,y1,x2-x1,y2-y1,14,{fill:'rgba(8,16,30,.95)',stroke:col,lw:hl?4:3,a,glow:hl?col:null,blur:16})}
scene(11,'4Gから5Gへ ＝ 線が3本から2本になる',TAGC,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,1)),m=ease(seg(u,3.8,6.4)),m5=clamp((m-.4)*3.3),m4=1-clamp((m-.25)*3.3),m4c=1-clamp((m-.05)*4),m5c=clamp((m-.88)*8);
  const cx=lerp(365,535,m);
  txt('4G',190,256,72,DIM,{w:900,a:a0*.35*(1-seg(u,4.8,5.4))});txt('5G',190,256,72,GREEN,{w:900,a:a0*.35*seg(u,4.8,5.4)});
  x.save();x.translate(0,30);
  // 決める係
  cpBox(cx-110,215,cx+110,295,GOLD,a0,u>7.2);txt('決める係',cx,243,28,GOLD,{w:900,a:a0});txt('4G：PCRF',cx,274,20,INK,{w:700,a:a0*m4});txt('5G：PCF',cx,274,20,INK,{w:700,a:a0*m5});
  // 実行する係：1つが、2つに割れる
  const lR=lerp(365,290,m),rL=lerp(365,440,m);
  if(m<.04){cpBox(100,420,630,520,BLUE,a0)}else{cpBox(100,420,lR,520,BLUE,a0);cpBox(rL,420,630,520,BLUE,a0)}
  txt('実行する係',365,452,28,BLUE,{w:900,a:a0*m4});txt('4G：P-GW',365,487,20,INK,{w:700,a:a0*m4});
  txt('数える',(100+lR)/2,452,28,BLUE,{w:900,a:a0*m5});txt('UPF',(100+lR)/2,487,20,INK,{w:700,a:a0*m5});txt('起点',(rL+630)/2,452,28,BLUE,{w:900,a:a0*m5});txt('SMF',(rL+630)/2,487,20,INK,{w:700,a:a0*m5});
  // 残高の係：2つが、1つに合わさる
  const o1=lerp(370,400,m),o2=lerp(430,468,m),f1=lerp(470,472,m),f2=lerp(530,540,m);
  if(m<.97){cpBox(800,o1,1010,o2,TEAL,a0);cpBox(800,f1,1010,f2,TEAL,a0)}else cpBox(800,400,1010,540,TEAL,a0,u>7.2);
  txt('前払い',905,lerp(392,430,m),22,TEAL,{w:900,a:a0*m4c});txt('OCS',905,lerp(418,452,m),19,INK,{w:700,a:a0*m4c});txt('後払い',905,lerp(494,490,m),22,TEAL,{w:900,a:a0*m4c});txt('OFCS',905,lerp(520,515,m),19,INK,{w:700,a:a0*m4c});
  txt('判断と残高',905,445,28,TEAL,{w:900,a:a0*m5c});txt('5G：CHF',905,478,20,INK,{w:700,a:a0*m5c});txt('前払いも後払いも',905,508,18,DIM,{w:700,a:a0*m5c});
  txt('残高の係',905,338,26,TEAL,{w:900,a:a0});
  // 線
  const gx=cx,lx=a0;line(gx,295,gx,420,GOLD,3.5,{a:a0,glow:GOLD});txt(m<.5?'Gx':'N7',gx+14,360,20,GOLD,{al:'left',w:900,a:a0});
  line(630,420+0,800,408,TEAL,3,{a:a0*m4*.95});txt('Gy',715,386,19,TEAL,{w:900,a:a0*m4});
  line(630,520,800,500,BLUE,3,{a:a0*m4*.95});txt('Rf',715,528,19,BLUE,{w:900,a:a0*m4});
  line(630,470,800,470,TEAL,3.5,{a:a0*m5,glow:TEAL});txt('N40',715,446,20,TEAL,{w:900,a:a0*m5});
  line(290,470,440,470,DIM,2.5,{a:a0*m5,dash:[4,6]});txt('N4',365,446,18,DIM,{w:700,a:a0*m5});
  // 4G の線を数える
  if(u>1&&u<3.6){['Gx','Gy','Rf'].forEach((s,i)=>{const k=seg(u,1+i*.7,1.5+i*.7);ring(i?715:365,i?(i==1?408:508):360,10+k*30,i?(i==1?TEAL:BLUE):GOLD,(1-k)*.9)})}
  // ルールと残高は別
  if(u>7)packet([[gx,295],[gx,420]],seg(u,7.2,8.6),'ルール',GOLD,{size:16});
  if(u>8)packet([[630,470],[800,470]],seg(u,8.4,9.6),'残高',TEAL,{size:16});
  const zk=out(seg(u,8.6,9.2));if(zk>0){coins(cx+150,262,1,GOLD,zk);line(cx+128,250,cx+172,276,RED,5,{a:zk,glow:RED});line(cx+172,250,cx+128,276,RED,5,{a:zk,glow:RED});txt('残高は持たない',cx+200,262,20,RED,{al:'left',w:900,a:zk})}
  x.restore();
  pill('ルールの線と、残高の線は、別もの',640,670,GREEN,{a:seg(u,9.2,9.8),size:24})},'cool');
cap(.5,4.8,'4Gは、線が3本。ルール、前払いの残高、後払いの記録で、別々だ。');cap(5.1,10.4,'5Gは、ルールの線と、課金の線の2本。決める係は、残高を持たない。');ev(1,'tick');ev(1.7,'tick');ev(2.4,'tick');ev(4.4,'whoosh');ev(7.2,'whoosh');ev(8.6,'no');ev(9.2,'ok');

// ===== 8 5G の流れ：計測から課金まで =====
scene(12,'5Gの流れ ＝ 数える、上がる、残高を見る',TAGC,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,1)),Y=470,TY=588;
  // 係
  cpBox(425,215,645,295,GOLD,a0);txt('決める',535,243,28,GOLD,{w:900,a:a0});txt('PCF',535,274,20,INK,{w:700,a:a0});line(535,295,535,420,GOLD,3,{a:a0*.8});txt('N7',549,360,18,GOLD,{al:'left',w:900,a:a0});
  cpBox(100,420,290,520,BLUE,a0,u>1&&u<6.4);txt('数える',195,452,28,BLUE,{w:900,a:a0});txt('UPF',195,487,20,INK,{w:700,a:a0});
  cpBox(440,420,630,520,BLUE,a0,u>2&&u<8);txt('起点・窓口',535,452,26,BLUE,{w:900,a:a0});txt('SMF',535,487,20,INK,{w:700,a:a0});
  cpBox(800,400,1010,540,TEAL,a0,u>4&&u<9);txt('判断と残高',905,445,28,TEAL,{w:900,a:a0});txt('CHF',905,480,20,INK,{w:700,a:a0});
  line(290,Y,440,Y,DIM,2.5,{a:a0*.7,dash:[4,6]});line(630,Y,800,Y,TEAL,3,{a:a0*.7});txt('N40',715,Y-22,18,TEAL,{w:900,a:a0});
  txt('使用量の報告（URR）',365,Y-62,18,DIM,{w:700,a:a0});
  // 使われる通信と、数える
  cpPipe(40,420,TY,a0*.9,null,34);cpFlow(45,415,TY,t,9999,0,BLUE,a0,{n:10,sp:.2});line(195,TY-17,195,520,BLUE,2,{a:a0*.5,dash:[3,6]});
  if(u>1&&u<7){const k=(t*1.6)%1;circ(195,545,10+k*18,BLUE,{stroke:1,lw:2,a:1-k})}
  // 番号つきの報告
  const lost=3;for(let i=0;i<6;i++){const s=1.8+.85*i,p1=seg(u,s,s+1.1),p2=seg(u,s+1.1,s+2.2);
    if(i===lost){if(u>s&&u<s+1.6){const f=seg(u,s+.6,s+1.4),px=lerp(300,365,ease(clamp(p1/.55)));cpRep(px,Y+f*f*110,i+1,f>0?RED:GOLD,1-f*.9);if(f>.15)txt('✕',px,Y+72,30,RED,{w:900,a:Math.min(1,f*3)*(1-seg(u,s+1.4,s+1.6))})}continue}
    if(p1>0&&p1<1)cpRep(lerp(300,430,ease(p1)),Y,i+1,GOLD);
    if(p2>0&&p2<1)cpRep(lerp(640,790,ease(p2)),Y,i+1,TEAL)}
  // 受け皿：CHF が受け取った番号
  for(let i=0;i<6;i++){const s=1.8+.85*i,got=i!==lost&&u>=s+2.2,gap=i===lost&&u>9.4,sxx=806+i*34;
    rr(sxx,556,28,34,5,{fill:got?'rgba(92,195,199,.35)':'rgba(8,16,30,.9)',stroke:gap?RED:got?TEAL:'#3a465c',lw:gap?3:2,a:a0,glow:gap?RED:null,dash:gap?[4,3]:null});txt(String(i+1),sxx+14,574,14,got?TEAL:gap?RED:DIM,{w:900,a:a0});
    if(got&&u<s+2.8)ring(sxx+14,573,10+(u-s-2.2)*40,TEAL,1-(u-s-2.2)/.6)}
  txt('受け取った報告の番号',905,612,18,DIM,{w:700,a:a0});
  // 記録（CDR）は CHF から出る
  const cd=out(seg(u,4.6,5.4));if(cd>0){cpSheet(905,lerp(380,330,cd),64,46,GOLD2,cd);txt('記録（CDR）',905,288,19,GOLD,{w:900,a:cd})}
  // 欠けを探す
  const sw=seg(u,9.2,10.6);if(sw>0&&sw<1){const sxx=806+sw*204;line(sxx,544,sxx,602,GOLD,3,{glow:GOLD,a:.9})}
  if(u>10.6){txt('番号が飛んでいる ＝ 報告が欠けた',940,640,20,RED,{w:900,a:seg(u,10.6,11.2)})}
  // 見る順番
  const cur=u<8.8?0:u<9.4?1:2;
  [['① 計測の対応（PDR・URR）',200,0],['② 課金の単位の設定',470,1],['③ 報告の欠落',700,2]].forEach((c,i)=>{const a=seg(u,8.0+i*.5,8.5+i*.5);pill(c[0],c[1],672,cur===i?GOLD:DIM,{a,size:cur===i?21:19,glow:cur===i?GOLD:null})});
  txt('金額が合わないときは、この順に見る',200,636,20,DIM,{w:700,a:seg(u,8,8.6)});cpNote(seg(u,1.4,2))},'cool');
cap(.4,4.6,'5Gでは、数えるのはUPF。報告はSMFに上がり、CHFへ渡る。');cap(4.8,8.2,'判断と残高はCHF。課金の記録（CDR）も、CHFから出る。');cap(8.4,11.6,'金額が合わないときは、報告の番号の飛びを探す。');ev(1.8,'whoosh');ev(2.9,'whoosh');ev(4.6,'ok');ev(5.4,'ping');ev(7.2,'tick');ev(9.4,'no');ev(10.6,'ding');

// ===== 9 見せ場：返事が来ない =====
function cpPanel(px,py,sel,a=1){rr(px,py,290,176,12,{fill:'rgba(8,16,30,.92)',stroke:DIM,lw:2,a});txt('返事が来ないときの設定',px+16,py+22,16,DIM,{al:'left',w:900,a});
  rr(px+10,py+38+sel*36,270,32,8,{fill:'rgba(217,184,74,.18)',stroke:GOLD,lw:2.5,a,glow:GOLD,blur:8});
  ['継続','切断','再試行のあと切断'].forEach((s,i)=>txt(s,px+26,py+54+i*36,19,Math.abs(i-sel)<.5?GOLD2:INK,{al:'left',w:900,a}));txt('4G：CC-Failure-Handling',px+16,py+158,14,DIM,{al:'left',w:700,a})}
function cpClock(px,py,k,a=1){circ(px,py,22,'rgba(8,16,30,.95)',{a});circ(px,py,22,RED,{stroke:1,lw:3,a,glow:RED});line(px,py,px+Math.sin(k)*14,py-Math.cos(k)*14,RED,3,{a});line(px,py,px+Math.sin(k*12)*9,py-Math.cos(k*12)*9,RED,2,{a})}
scene(14,'返事が来ない ＝ 続けるか、切るか',TAGC,(u,d,t)=>{bgPlant(t);
  const A=u<6.8,v=A?u:u-6.8,fd=A?Math.min(seg(u,0,.5),1-seg(u,6.1,6.7)):seg(u,6.8,7.4);
  const sel=A?1:lerp(1,0,ease(seg(v,.2,.9)));
  const cup=A?cpKey(v,[[0,.6],[3,0],[7,0]]):cpKey(v,[[0,.6],[3,0],[4.3,0],[5.2,1],[8,1]]);
  const c=A?cpKey(v,[[0,0],[3,0],[3.5,1],[7,1]]):0,tank=A?.6:cpKey(v,[[0,.6],[4,.6],[4.9,.38],[8,.38]]);
  const dead=A?seg(v,3.5,3.9):0;
  x.save();cpQ(u,t,{a:fd,c,cup,tank,warn:cup<.02,dead,play:dead>0?0:1,flow:1,sub:'4G：OCS',nomk:1});x.restore();
  cpPanel(40,196,sel,fd);
  // 返事の遅れ
  const w1=A?seg(v,1,4):seg(v,1,4);packet(QL,w1,'追加をください',GOLD,{size:16});
  if(v>1&&v<4.2){cpClock(1196,282,(v-1)*1.6,fd);txt('返事待ち',1196,322,19,RED,{w:900,a:fd})}
  if(!A)cpPour([QL[1],QL[0]],v,4,4.9,6,GOLD,fd);
  if(A){const b=seg(v,3.7,4.3)*(1-seg(v,6,6.6));txt('切断',110,438,34,RED,{w:900,a:b});pill('返事が来る前に、許可量が尽きて、切れる',640,678,RED,{a:win(u,3.9,6.5,.4),size:19})}
  else{pill('継続なら、空でも通り続ける。返事が来れば、許可量が戻る',640,678,GREEN,{a:win(v,3.2,5.4,.4),size:19});const e=cup<.02?seg(v,3,3.5):0;if(e>0&&v<5)txt('許可量は、空',QG,306,19,RED,{w:900,a:e})}
  pill('特定の契約だけ短時間で切れる → 課金側の返事の遅れを疑う',640,678,GOLD,{a:seg(v,5.6,6.2)*(A?0:1),size:19});
  cpNote(seg(u,1,1.6))},'tense');
cap(.4,3.3,'残高の係の返事が遅れる。そのあいだに、許可量が減っていく。');cap(3.5,9.4,'尽きたあと、続けるか切るかは、実行する係の設定で決まる。');cap(9.6,13.6,'特定の契約だけ短時間で切れるなら、課金側の返事の遅れを疑う。');ev(1,'whoosh');ev(3.1,'alarm');ev(3.7,'no');ev(7.6,'tick');ev(7.9,'whoosh');ev(9.8,'alarm');ev(11,'dn');ev(11.6,'ok');ev(12.8,'ding');

// ===== 10 終 =====
scene(10,'',TAGC,(u,d,t)=>{endcard(u,t,'決める係、実行する係、残高の係。','課金とポリシー：ルールで、品質と料金を結ぶ');
  const a=seg(u,2,3),X=[340,640,940],Y=500;line(X[0],Y,X[2],Y,GOLD,3,{a:a*.7,glow:GOLD});
  for(let k=0;k<3;k++){const p=((t*.4)+k/3)%1;circ(lerp(X[0],X[2],p),Y,6,GOLD2,{a:a,glow:GOLD})}
  rr(X[0]-36,Y-30,72,60,10,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a});for(let i=0;i<3;i++)line(X[0]-22,Y-14+i*14,X[0]+22,Y-14+i*14,GOLD,2.5,{a:a*.7});
  rr(X[1]-36,Y-30,72,60,10,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a});rr(X[1]-7,Y-22,14,30,3,{fill:DIM,a});line(X[1]-26,Y+18,X[1]+26,Y+18,BLUE,3,{a});
  cpTank(X[2]-30,Y-32,60,64,.6,a);
  txt('決める',X[0],Y+56,19,INK,{w:900,a});txt('実行する',X[1],Y+56,19,INK,{w:900,a});txt('残高',X[2],Y+56,19,INK,{w:900,a})},'bright');
cap(.8,4.6,'3つの係が、ルールという1本の糸でつながっている。');cap(4.9,9.2,'通信が1回つながるたびに、この連携が動いている。');ev(2,'big');
