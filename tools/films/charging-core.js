const TAGC2=['CHARGING CORE',GOLD];
// ---------- 台本内の小さな部品（cc 接頭辞）----------
const lerp=(a,b,k)=>a+(b-a)*k;
function ccKey(u,K){if(u<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++){if(u<K[i+1][0]){const f=(u-K[i][0])/(K[i+1][0]-K[i][0]);return K[i][1]+(K[i+1][1]-K[i][1])*f}}return K[K.length-1][1]}
function ccNote(a=1){txt('図は説明用のイメージ',1244,702,14,DIM,{al:'right',w:700,a})}
function ccBox(px,py,w,h,label,col,a=1,o={}){rr(px,py,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:o.lw||3,a,glow:o.glow?col:null,blur:14,dash:o.dash});if(label)txt(label,px+w/2,py+h/2-(o.sub?14:0),o.size||24,o.tc||INK,{w:900,a});if(o.sub)txt(o.sub,px+w/2,py+h/2+20,o.ss||18,o.sc||DIM,{w:700,a})}
// 伝票（記録 1 件）
function ccSlip(px,py,col,a=1,s=1,o={}){const w=60*s,h=44*s;x.save();x.translate(px,py);if(o.rot)x.rotate(o.rot);
  rr(-w/2,-h/2,w,h,5*s,{fill:o.fill||'#1c2431',stroke:col,lw:2.4,a,glow:o.glow?col:null,blur:12});
  if(o.n!==undefined)txt(String(o.n),0,1,Math.round(26*s),o.nc||INK,{w:900,a});else for(let i=0;i<3;i++)line(-w/2+9*s,-h/2+12*s+i*11*s,w/2-9*s,-h/2+12*s+i*11*s,col,2,{a:a*.7});x.restore()}
function ccDot(px,py,col,a=1,r=13){circ(px,py,r,col,{a,glow:col,blur:14});circ(px,py,r*.4,'#fff',{a:a*.9})}
function ccPhone(px,py,a=1,col=BLUE,on=0){rr(px-34,py-62,68,124,13,{fill:'#0b1730',stroke:col,lw:3,a,glow:on?col:null});rr(px-26,py-48,52,84,5,{fill:'#111c30',a});circ(px,py+50,4,DIM,{a})}
function ccHatch(px,py,w,h,col,a=1){x.save();x.globalAlpha*=a;x.beginPath();x.rect(px,py,w,h);x.clip();x.strokeStyle=col;x.lineWidth=2;for(let i=-h;i<w;i+=8){x.beginPath();x.moveTo(px+i,py+h);x.lineTo(px+i+h,py);x.stroke()}x.restore();rr(px,py,w,h,2,{stroke:col,lw:2,a})}
function ccClock(px,py,r,ang,col,a=1){circ(px,py,r,'rgba(8,16,30,.95)',{a});circ(px,py,r,col,{stroke:1,lw:4,a,glow:col,blur:10});for(let i=0;i<12;i++){const q=i/12*Math.PI*2;line(px+Math.sin(q)*r*.82,py-Math.cos(q)*r*.82,px+Math.sin(q)*r*.94,py-Math.cos(q)*r*.94,col,2,{a:a*.8})}line(px,py,px+Math.sin(ang)*r*.5,py-Math.cos(ang)*r*.5,INK,5,{a});line(px,py,px+Math.sin(ang*12)*r*.75,py-Math.cos(ang*12)*r*.75,INK,3,{a});circ(px,py,5,INK,{a})}
function ccSci(px,py,open,a=1){const L=64;for(const s of[-1,1]){line(px,py,px+s*Math.sin(open)*L,py+Math.cos(open)*L,INK,5,{a,glow:INK,blur:8});circ(px+s*16,py-30,12,INK,{stroke:1,lw:4,a});line(px,py,px+s*16,py-20,INK,4,{a})}circ(px,py,5,GOLD,{a})}
function ccBill(px,py,label,col,a,f){rr(px-130,py-85,260,170,12,{fill:'#1c2431',stroke:col,lw:3,a,glow:f>.5?col:null,blur:14});txt(label,px,py-52,28,col,{w:900,a});for(let i=0;i<3;i++)line(px-100,py-8+i*30,px+100,py-8+i*30,col,3,{a:a*(.25+.6*f)})}
function ccTrail(x0,rx,y,col,sp,a){for(let k=1;k<=7;k++){const bx=rx-k*sp;if(bx<x0)break;circ(bx,y,7-k*.7,col,{a:a*(1-k/8)})}}

// ===== 1 題 =====
scene(6,'',TAGC2,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  rr(430,430,420,30,15,{fill:'#10192b',stroke:GOLD,lw:3,a,glow:GOLD,blur:12});
  for(let i=0;i<7;i++){const s=seg(u,1.2+i*.45,2.2+i*.45),k=ease(s);if(s<=0)continue;ccSlip(470+i*56+(rnd(i)-.5)*10,lerp(446,612-(i%2)*14,k),i%2?TEAL:GOLD,a,1,{rot:(rnd(i+3)-.5)*.5*k})}
  rr(380,642,520,10,5,{fill:DIM,a:a*.8});
  title('課金の骨格','記録を作る場所と、先に枠を取るしくみ',a,{y:270,size:84})},'deep');
cap(1,5.6,'記録はどこで生まれ、どこで失われるのか。先に枠を取るか、あとで集めるか。');ev(.6,'ding');for(let i=0;i<7;i++)ev(1.5+i*.45,'tick');

// ===== 2 入口：1 人の通信から、記録がいくつもできる =====
scene(11,'1人の通信から、記録がいくつもできる',TAGC2,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,1)),PX=120,PY=400;
  const R=[['出口の装置','4G：P-GW／5G：SMF・UPF',BLUE,235,1.6,3],['在圏側の装置','',TEAL,345,1.6,3],['IMS の各装置','',GREEN,455,4.6,2],['メッセージの装置','',GOLD,565,7.2,2]];
  ccPhone(PX,PY,a0,GOLD,1);
  R.forEach((r,i)=>{const ry=r[3],act=seg(u,r[4]-.5,r[4]);
    line(172,PY,556,ry,r[2],2.5,{a:a0*(.2+.4*act),dash:[3,9]});
    ccBox(560,ry-42,340,84,r[0],r[2],a0*out(seg(u,.4+i*.2,1+i*.2)),{size:28,sub:r[1]||null,ss:18,sc:r[2],glow:act>.5});
    for(let k=0;k<r[5];k++){const tk=r[4]+k*.8;packet([[172,PY],[556,ry]],seg(u,tk-.9,tk),'',r[2]);const s=seg(u,tk,tk+.6);if(s>0)ccSlip(lerp(900,985+k*72,ease(s)),ry,r[2],1,.9,{glow:s<1})}});
  [['地図を見る',1.2,4.2,BLUE],['電話する',4.4,7,GREEN],['SMS を送る',7,9.4,GOLD]].forEach(q=>{const a=win(u,q[1],q[2],.3);if(a>0)pill(q[0],PX+16,PY-104,q[3],{size:28,a})});
  pill('同じ人の通信でも、記録の出どころは別々',640,664,GOLD,{a:seg(u,8.6,9.2),size:28})},'warm');
cap(.4,4.4,'地図を見ると、データの記録ができる。出口の装置と、在圏側の装置が作る。');
cap(4.6,7.2,'電話をすると、音声の記録は IMS の各装置が作る。');
cap(7.4,10.6,'SMS はメッセージの装置。同じ人でも、記録の出どころは分かれる。');
ev(1.6,'tick');ev(2.4,'tick');ev(3.2,'tick');ev(4.6,'tick');ev(5.4,'tick');ev(7.2,'tick');ev(8,'tick');ev(8.8,'ok');

// ===== 3 あとで束ねる鍵は、2つ =====
scene(11,'あとで束ねる鍵は、2つ',TAGC2,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,1)),COLS=[BLUE,TEAL,GREEN],NM=['動画','地図','更新'],BX=[230,520,810],N=12;
  const m1=ease(seg(u,6.8,7.8)),m2=ease(seg(u,9,10)),s0=out(seg(u,1.8,2.4));
  const pos=i=>{const b=i%3,k=Math.floor(i/3);
    const M=[250+(i%6)*130+Math.sin(t*1.1+i)*6,222+Math.floor(i/6)*84+Math.cos(t*.9+i*2)*6],A=[BX[b]-40+(k%2)*80,392+Math.floor(k/2)*72],B=[260+(i%6)*100,392+Math.floor(i/6)*72],C=[134+i*68,440];
    const s=ease(seg(u,2.2+i*.12,3.6+i*.12));let px=lerp(M[0],A[0],s),py=lerp(M[1],A[1],s);px=lerp(px,B[0],m1);py=lerp(py,B[1],m1);px=lerp(px,C[0],m2);py=lerp(py,C[1],m2);return[px,py]};
  // 区分の箱
  for(let b=0;b<3;b++){const a=a0*s0*(1-m1);rr(BX[b]-125,342,250,184,14,{stroke:COLS[b],lw:3,a});txt(NM[b],BX[b],322,30,COLS[b],{w:900,a})}
  {const a=a0*m1*(1-m2);rr(170,342,700,184,14,{stroke:DIM,lw:3,a});txt('ひとまとめ',520,322,30,DIM,{w:900,a})}
  for(let i=0;i<N;i++)rr(134+i*68-31,396,62,88,10,{stroke:COLS[i%3],lw:2.5,a:a0*m2});
  // 料金表
  {const n=Math.round(lerp(3,12,m2)),a=a0*out(seg(u,1,1.6));rr(1000,240,200,300,10,{fill:'#1c2431',stroke:GOLD,lw:3,a});txt('料金表',1100,274,28,GOLD,{w:900,a});for(let j=0;j<n;j++)line(1020,310+j*19,1180,310+j*19,COLS[j%3],3,{a:a*.8})}
  // 糸（課金の識別子）
  {const p=seg(u,5,6.2),q=seg(u,5.8,6.4),al=1-m1;const xs=[190,480,770];
    if(al>0){path([[xs[0],488],[xs[0],580],[xs[2],580],[xs[2],488]],p,TEAL,5,{a:al,glow:TEAL});path([[xs[1],488],[xs[1],580]],q,TEAL,5,{a:al,glow:TEAL})}}
  for(let i=0;i<N;i++){const p=pos(i);ccSlip(p[0],p[1],COLS[i%3],a0*seg(u,.3+i*.06,.8+i*.06),lerp(.9,.74,m2),{glow:i>=6&&i<9&&u>4.8&&u<6.8&&m1<.5})}
  pill('鍵1：レーティンググループ ＝ 課金の区分',620,640,GOLD,{a:win(u,2.2,5,.4),size:26});
  pill('鍵2：課金の識別子 ＝ 記録どうしを結ぶ',620,640,TEAL,{a:win(u,5,6.8,.4),size:26});
  pill('粗い → 明細で用途を説明できない',620,640,RED,{a:win(u,7.4,8.9,.4),size:26});
  pill('細かすぎ → 記録も料金表も重い',620,640,RED,{a:seg(u,9.7,10.3),size:26});ccNote(1)},'road');
cap(.4,4.8,'記録をあとで束ねる鍵は2つ。1つは、通信を課金の区分に分けるレーティンググループ。');
cap(5,6.8,'もう1つは、記録どうしを結ぶ課金の識別子。');
cap(7,10.6,'区分が粗いと用途を説明できず、細かすぎると記録も料金表も重くなる。');
ev(2.2,'whoosh');ev(4,'ok');ev(5.2,'tick');ev(6,'ok');ev(7.2,'no');ev(9.3,'no');

// ===== 4 後で集めるか、先に枠を取るか =====
scene(12,'後で集めるか、先に枠を取るか',TAGC2,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,1)),X0=330,CAPX=700,XE=1010,L1=285,L2=485,dx=1145;
  const rx1=X0+(XE-X0)*seg(u,1.2,7.6),rx2=X0+(CAPX-X0)*seg(u,1.2,4.7);
  txt('オフライン',40,L1-20,34,GOLD,{al:'left',w:900,a:a0});txt('使った後に集める',40,L1+24,22,INK,{al:'left',w:700,a:a0});
  txt('オンライン',40,L2-20,34,TEAL,{al:'left',w:900,a:a0});txt('使う前に枠を取る',40,L2+24,22,INK,{al:'left',w:700,a:a0});
  [L1,L2].forEach(y=>line(X0-24,y,1050,y,DIM,3,{a:a0*.5,dash:[3,9]}));
  line(CAPX,222,CAPX,560,RED,3,{a:a0*.9,dash:[8,8]});txt('上限',CAPX,200,28,RED,{w:900,a:a0});
  // オフライン：集計の箱と、落ちていく伝票
  ccBox(1060,L1-42,170,84,'まとめて計算',GOLD,a0,{size:24});
  const sw=seg(u,8.1,9.4);rr(1076,L1+24,138*sw,8,4,{fill:GOLD,a:a0*seg(u,8.1,8.3)});
  for(let i=0;i<12;i++){const sx=X0+30+i*56,s=seg(rx1,sx-8,sx+8);if(s<=0)continue;const over=sx>CAPX&&u>9.4;ccSlip(sx,L1+46-(1-s)*18,over?RED:GOLD,a0*s,.75,{glow:over})}
  if(sw>0&&sw<1){const bx=X0+(XE-X0)*sw;line(bx,L1-30,bx,L1+84,GOLD2,3,{glow:GOLD2,a:.9})}
  ccTrail(X0,rx1,L1,GOLD,28,a0);ccDot(rx1,L1,GOLD,a0);
  txt('上限を越えても、止められない',725,L1-44,24,RED,{al:'left',w:900,a:win(u,5.2,8,.4)});
  txt('超過は、あとで分かる',880,L1+112,26,RED,{w:900,a:seg(u,9.5,10)});
  // オンライン：枠の煉瓦と、問い合わせの往復
  ccBox(1060,L2-42,170,84,'課金の装置',TEAL,a0,{size:24});
  const bn=Math.round(ccKey(u,[[0,0],[1.1,0],[1.9,4],[2.3,4],[3.2,1],[3.5,1],[4.1,3],[4.7,0]]));
  if(u<6.4)for(let j=0;j<4;j++){const on=j<bn;rr(rx2-33+j*18,L2-60,14,20,3,{fill:on?GOLD:null,stroke:on?GOLD:'#3a4660',lw:2,a:a0*(1-seg(u,5.6,6.4))})}
  [[1,1.9,TEAL],[3,4.1,TEAL],[5.4,6.6,GREEN]].forEach(q=>{const p=seg(u,q[0],q[1]);if(p>0&&p<1){const a=p<.5?along([[rx2,L2],[dx-110,L2]],ease(p*2)):along([[dx-110,L2],[rx2,L2]],ease(p*2-1));ccDot(a[0],a[1]-0,q[2],1,10)}});
  ccTrail(X0,rx2,L2,TEAL,28,a0);ccDot(rx2,L2,TEAL,a0);
  txt('✕',CAPX+36,L2,46,RED,{w:900,a:seg(u,4.7,5.1),glow:RED});
  txt('尽きたら、動作を切りかえる',715,L2+58,24,TEAL,{al:'left',w:900,a:seg(u,5,5.6)});
  // 4 段の道すじ
  const ACT=[[[1,2.4]],[[2.4,3],[4.1,5.2]],[[3,4.1]],[[5.4,7.4]]],NMs=['割り当て','消費','追加の要求','終了の報告'],XS=[390,570,790,1030];
  txt('オンラインの流れ',40,598,20,DIM,{al:'left',w:700,a:a0});
  NMs.forEach((n,i)=>{const on=ACT[i].some(r=>u>=r[0]&&u<r[1]);pill(n,XS[i],598,on?TEAL:DIM,{size:24,a:a0*(on?1:.45)});if(i<3)txt('→',(XS[i]+XS[i+1])/2,598,24,DIM,{a:a0*.6})});
  pill('「止める」と約束するなら、オンラインが要る',640,666,GOLD,{a:seg(u,10.2,10.9),size:28})},'warm');
cap(.4,4.8,'オフラインは、通るたびに記録を残し、あとで集める。オンラインは、先に枠を予約する。');
cap(5,8.2,'オフラインは、上限を越えても止められない。オンラインは、枠が尽きたら動作を切りかえる。');
cap(8.4,11.6,'超過は、あとで分かる。「止める」と約束するなら、オンラインが要る。');
ev(1,'whoosh');ev(1.9,'ok');ev(3,'whoosh');ev(4.1,'ok');ev(4.8,'no');ev(5.4,'whoosh');ev(8.1,'tick');ev(9.5,'no');ev(10.2,'ok');

// ===== 5 5G は、課金の窓口が 1つ =====
scene(10,'5G は、課金の窓口が1つ',TAGC2,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,1)),m=ease(seg(u,4.8,6.4)),EY=430,SX=480;
  const c1=lerp(EY-125,EY,m),c2=lerp(EY+125,EY,m),old=1-clamp(m*2),nw=clamp((m-.5)*2);
  ccBox(50,EY-50,220,100,'出口の装置',BLUE,a0,{size:28});
  line(274,EY,SX,EY,DIM,2.5,{a:a0*.4,dash:[3,9]});
  // 4G：2 つの計数器
  [[c1,GOLD,'オフラインの系'],[c2,TEAL,'オンラインの系']].forEach(c=>{const al=a0*old;if(al<=0)return;line(SX,EY,700,c[0],c[1],2.5,{a:al*.45,dash:[3,9]});ccBox(700,c[0]-48,250,96,c[2],c[1],al,{size:26,sub:null});rr(716,c[0]+16,218,12,6,{fill:'#253044',a:al});rr(716,c[0]+16,218*((t*.22)%1),12,6,{fill:c[1],a:al})});
  if(old>0){const k=seg(u,3,3.6)*old;line(1040,c1+14,1040,c2-14,RED,3,{a:k});line(950,c1,1040,c1,RED,2.5,{a:k*.6,dash:[3,6]});line(950,c2,1040,c2,RED,2.5,{a:k*.6,dash:[3,6]});txt('突き合わせ',1062,EY-12,26,RED,{al:'left',w:900,a:k});txt('第9章',1062,EY+22,22,DIM,{al:'left',w:700,a:k})}
  // 5G：1 つの機能
  ccBox(680,EY-72,290,144,'課金の機能（CHF）',GREEN,a0*nw,{size:26,sub:'オフラインも、オンラインも',ss:19,sc:GREEN,glow:1});
  if(nw>.5){const k=seg(u,6.6,7.4);line(970,EY,1050,EY-48,GOLD,3,{a:k});line(970,EY,1050,EY+48,TEAL,3,{a:k});ccSlip(1085,EY-48,GOLD,k,.8);txt('記録',1170,EY-48,28,GOLD,{w:900,a:k});for(let j=0;j<3;j++)rr(1066+j*16,EY+38,12,20,3,{fill:TEAL,a:k});txt('枠',1170,EY+48,28,TEAL,{w:900,a:k})}
  // 使用量の粒
  for(let k=0;k<8;k++){const p=((t*.3)+k/8)%1;if(p<.4){circ(274+(p/.4)*(SX-274),EY,8,BLUE,{a:a0,glow:BLUE,blur:10})}else{const q=(p-.4)/.6,e=ease(clamp(q*2.2)),px=SX+q*(690-SX);circ(px,lerp(EY,c1,e),8,mix(GOLD,GREEN,m),{a:a0,glow:GOLD,blur:10});circ(px,lerp(EY,c2,e),8,TEAL,{a:a0*old,glow:TEAL,blur:10})}}
  txt('同じ使用量を、二つの系で別々に数える',640,205,28,RED,{w:900,a:win(u,1.6,4.8,.4)});
  txt('課金の窓口が、1つ',640,205,30,GREEN,{w:900,a:seg(u,6.6,7.2)});
  txt('突き合わせの対象が減る（第9章）',640,572,26,GREEN,{w:900,a:seg(u,7.4,8)});
  txt('枠を取る使い方と、記録だけを残す使い方を、',640,615,28,GOLD,{w:900,a:seg(u,8.4,9),glow:GOLD});txt('商品ごとにどう割り振るか。',640,655,28,GOLD,{w:900,a:seg(u,8.8,9.4),glow:GOLD});ccNote(a0)},'warm');
cap(.4,4.6,'4Gまでは、オフラインとオンラインで装置も記録も別。同じ使用量を二つの系で数えた。');
cap(5,8.2,'5Gは、課金の機能（CHF）が両方を受け持つ。突き合わせの対象が減る。');
cap(8.4,9.8,'問いは、商品ごとの割り振りに変わる。');
ev(1.6,'whoosh');ev(3.2,'no');ev(5.2,'whoosh');ev(6.6,'ok');ev(8.4,'tick');

// ===== 6 枠の大きさは、つまみで決まる =====
function ccGrants(q,tm){const R=[[0,q]];let g=q;for(let n=0;n<40;n++){const tq=(g-q*.25)/.9;if(tq>=tm)break;g+=q;R.push([tq,g])}return R}
scene(12,'枠の大きさは、つまみで決まる',TAGC2,(u,d,t)=>{bgPlant(t);
  const X0=150,Y0=600,GW=740,GH=330,TM=.8,a0=out(seg(u,.3,1)),tug=seg(u,9.2,9.8),ga=a0*(1-tug);
  const gx=tau=>X0+tau*GW,gy=l=>Y0-l*GH;
  line(X0,Y0,X0,Y0-GH-24,DIM,2.5,{a:ga});line(X0,Y0,X0+GW,Y0,DIM,2.5,{a:ga});txt('時間 →',X0+GW,Y0+26,24,DIM,{al:'right',w:700,a:ga});
  txt('もらった枠',X0+22,Y0-GH-4,26,GOLD,{al:'left',w:900,a:ga});txt('使った量',X0+22,Y0-GH+28,26,TEAL,{al:'left',w:900,a:ga});
  let res={n:0,lo:0,busy:0};
  const run=(q,ua,ub,al,main)=>{if(al<=0)return;const P=seg(u,ua,ub),tau=P*TM,G=ccGrants(q,TM);let n=0,busy=0;
    G.forEach((g,i)=>{const t0=g[0],t1=i<G.length-1?G[i+1][0]:TM;const tu=ua+(t0/TM)*(ub-ua);if(u>=tu)n++;
      const p=seg(u,tu,tu+.8);if(p>0&&p<1&&al>.5)packet([[gx(t0),gy(g[1])],[1115,250]],p,'',GOLD);if(u>tu+.5&&u<tu+1.1)busy=1;
      if(tau<=t0)return;const te=Math.min(tau,t1);if(i>0)line(gx(t0),gy(G[i-1][1]),gx(t0),gy(g[1]),GOLD,3.5,{a:al});line(gx(t0),gy(g[1]),gx(te),gy(g[1]),GOLD,3.5,{a:al,glow:GOLD})});
    line(gx(0),gy(0),gx(tau),gy(.9*tau),TEAL,4,{a:al,glow:TEAL});ccDot(gx(tau),gy(.9*tau),TEAL,al,9);
    const gl=G[G.length-1][1],lo=gl-.9*TM;
    if(P>=1){const k=seg(u,ub,ub+.4);txt('✕',gx(TM)+24,gy(.9*TM)-4,40,RED,{w:900,a:al*k,glow:RED});ccHatch(gx(TM)+8,gy(gl),40,Math.max(10,lo*GH),RED,al*k*.9);txt('使い残し・取りこぼし',gx(TM)+14,gy(.9*TM)+44,22,RED,{al:'left',w:900,a:al*k})}
    if(main){res.n=n;res.lo=P>=1?lo:0;res.busy=busy}};
  const aA=1-seg(u,4.4,4.9),aB=seg(u,5.4,5.9);
  run(.08,.8,3.8,aA*ga,u<5.2);run(.3,5.8,8.4,aB*ga,u>=5.2);
  // 右の計器
  const bz=res.busy>.4;ccBox(1000,200,230,80,'課金の装置',GOLD,ga,{size:26,glow:bz});
  txt('要求の信号',1115,326,26,INK,{w:900,a:ga});for(let j=0;j<12;j++)circ(1010+j*19.5,368,7.5,j<res.n?GOLD:'#2a3447',{a:ga,glow:j<res.n?GOLD:null,blur:8});
  txt('使い残し',1115,438,26,INK,{w:900,a:ga});rr(1000,466,230,34,8,{fill:'#253044',a:ga});const lv=clamp(res.lo/.3);if(lv>0)rr(1000,466,230*lv,34,8,{fill:RED,a:ga*.9});rr(1000,466,230,34,8,{stroke:DIM,lw:2,a:ga});
  // つまみ
  {const sa=a0*(1-tug),h=ease(seg(u,4.7,5.6)),hx=lerp(300,740,h);line(280,662,760,662,DIM,6,{a:sa});line(280,662,hx,662,GOLD,6,{a:sa});circ(hx,662,18,GOLD,{a:sa,glow:GOLD});txt('小さい枠',150,662,26,u<5.2?GOLD:DIM,{w:900,a:sa});txt('大きい枠',890,662,26,u<5.2?DIM:TEAL,{w:900,a:sa})}
  // 両側から引く
  if(tug>0){const hx=640+Math.sin(t*3)*14;line(250,430,hx-22,430,GOLD,5,{a:tug,dash:[10,7],off:-t*30});line(hx+22,430,1030,430,TEAL,5,{a:tug,dash:[10,7],off:t*30});circ(hx,430,24,GOLD,{a:tug,glow:GOLD});txt('枠',hx,431,28,'#0b1730',{w:900,a:tug});
    person(205,420,'',GOLD,tug);person(1075,420,'',TEAL,tug);
    txt('請求の担当',205,500,30,GOLD,{w:900,a:tug});txt('取りこぼしを減らす',205,536,22,INK,{w:700,a:tug});txt('網の担当',1075,500,30,TEAL,{w:900,a:tug});txt('信号を減らす',1075,536,22,INK,{w:700,a:tug});
    txt('小さい枠へ',380,382,24,GOLD,{w:900,a:tug});txt('大きい枠へ',900,382,24,TEAL,{w:900,a:tug});
    txt('別々に決めると、前提が食い違う',640,590,28,RED,{w:900,a:seg(u,10,10.6)});pill('商品の企画の段階で、同じ場で決める',640,656,GREEN,{a:seg(u,10.9,11.5),size:28})}
  ccNote(1)},'cool');
cap(.4,4.6,'小さい枠は残高に忠実。だが要求の信号が増えて、課金の装置が忙しくなる。');
cap(4.9,8.8,'大きい枠は信号が減る。だが使い残しが出て、切れると取りこぼしにもなる。');
cap(9.2,11.7,'網は信号を減らす側、請求は取りこぼしを減らす側。別々に決めると食い違う。');
ev(1,'tick');ev(2,'tick');ev(3,'tick');ev(4.2,'no');ev(5,'whoosh');ev(6.6,'tick');ev(8,'tick');ev(9.2,'no');ev(10.9,'ok');

// ===== 7 枠が尽きたときの 3 つの動作 =====
scene(10,'枠が尽きたときの3つの動作',TAGC2,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,1)),X0=330,XC=640,Y=[270,390,510];
  const NMs=[['遮断',RED],['案内ページへ誘導',GOLD],['低速化',TEAL]];
  line(XC,222,XC,570,GOLD,3,{a:a0*.9,dash:[8,8]});txt('枠が尽きた',XC,200,28,GOLD,{w:900,a:a0});
  const p=seg(u,1.2,3.4),after=u-3.4;
  NMs.forEach((n,i)=>{const y=Y[i];txt(n[0],40,y,n[0].length>5?28:32,n[1],{al:'left',w:900,a:a0});line(X0-24,y,1230,y,DIM,3,{a:a0*.4,dash:[3,9]})});
  // 遮断
  {const y=Y[0],rx=X0+(XC-30-X0)*p;ccTrail(X0,rx,y,RED,28,a0);ccDot(rx,y,RED,a0);rr(XC+6,y-36,14,72,3,{fill:RED,a:a0*seg(u,3,3.4),glow:RED});txt('✕',XC-62,y,40,RED,{w:900,a:seg(u,3.3,3.7)});txt('それ以上は、通さない',720,y,24,RED,{al:'left',w:900,a:seg(u,3.8,4.4)})}
  // 案内ページ
  {const y=Y[1],rx=u<3.4?X0+(XC-X0)*p:XC+(790-XC)*seg(u,3.4,4.8),inn=seg(u,4.6,5);ccTrail(X0,rx,y,GOLD,28,a0*(1-inn));ccDot(rx,y,GOLD,a0*(1-inn));
    ccBox(790,y-44,170,88,'案内ページ',GOLD,a0*seg(u,3,3.6),{size:24,glow:inn>.5});txt('理由を、画面で伝えられる',985,y,22,GOLD,{al:'left',w:900,a:seg(u,5,5.6)})}
  // 低速化
  {const y=Y[2],sp=u<3.4?1:Math.max(0,after),rx=u<3.4?X0+(XC-X0)*p:XC+Math.min(after,6.6)*46,gap=lerp(28,11,seg(u,3.4,4.4));ccTrail(X0,rx,y,TEAL,gap,a0);ccDot(rx,y,TEAL,a0);txt('つながりは、残る',700,y+50,24,TEAL,{al:'left',w:900,a:seg(u,4.4,5)})}
  pill('商品の約束と、利用者への説明のしやすさで選ぶ',640,640,GOLD,{a:seg(u,7.4,8.1),size:28})},'tense');
cap(.4,3.6,'枠が尽きたときの動作は3つ。同じ通信が、尽きた所で別々に動く。');
cap(3.8,7.2,'遮断は通さない。案内ページへ誘導すれば、理由を画面で伝えられる。低速化は、つながりを残す。');
cap(7.4,9.6,'商品の約束と、説明のしやすさで選ぶ。');
ev(3.2,'no');ev(4.8,'ok');ev(7.4,'tick');

// ===== 8 課金の装置に届かないとき =====
scene(11,'課金の装置に届かないとき',TAGC2,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,1)),lanes=1-seg(u,6.8,7.4),dead=seg(u,3,3.4);
  ccBox(50,300,230,90,'出口の装置',BLUE,a0,{size:28});ccBox(1000,300,230,90,'課金の装置',dead>.5?RED:GOLD,a0,{size:28,dash:dead>.5?[8,6]:null});
  line(284,345,994,345,DIM,2.5,{a:a0*.5,dash:[3,9]});
  packet([[284,345],[640,345]],seg(u,1.2,3),'問い合わせ',TEAL,{size:24});
  txt('✕',668,345,64,RED,{w:900,a:dead,glow:RED});txt('届かない',800,296,28,RED,{w:900,a:dead});
  const Y1=480,Y2=590,la=a0*seg(u,3.4,3.9)*lanes;
  txt('通す',50,Y1,34,GREEN,{al:'left',w:900,a:la});txt('止める',50,Y2,34,RED,{al:'left',w:900,a:la});
  line(300,Y1,1230,Y1,DIM,3,{a:la*.5,dash:[3,9]});line(300,Y2,1230,Y2,DIM,3,{a:la*.5,dash:[3,9]});
  const rx1=330+(1150-330)*seg(u,3.8,6.8),rx2=330+(640-330)*seg(u,3.8,5.2);
  for(let i=0;i<10;i++){const sx=380+i*86,s=seg(rx1,sx-8,sx+8);if(s>0){rr(sx-27,Y1+14,54,40,5,{stroke:RED,lw:2.2,dash:[5,4],a:s*la});txt('?',sx,Y1+35,24,RED,{w:900,a:s*la})}}
  ccTrail(330,rx1,Y1,GREEN,28,la);ccDot(rx1,Y1,GREEN,la);txt('記録が残らない → 収益の漏れ',640,Y1-46,26,RED,{w:900,a:seg(u,5.2,5.8)*lanes});
  ccTrail(330,rx2,Y2,RED,28,la);ccDot(rx2,Y2,RED,la);rr(652,Y2-36,14,72,3,{fill:RED,a:la*seg(u,5,5.4),glow:RED});txt('利用者は、使えなくなる',710,Y2,26,RED,{al:'left',w:900,a:seg(u,5.4,6)*lanes});
  // 障害のあと／前
  const da=seg(u,7.2,7.8);
  ccClock(300,480,64,t*.25,DIM,da);txt('✕',300,480,96,RED,{w:900,a:da*seg(u,7.8,8.2),glow:RED});txt('障害が起きてから議論しても',300,590,26,RED,{w:900,a:da});txt('間に合わない',300,626,26,RED,{w:900,a:da});
  rr(735,395,330,200,12,{fill:'#1c2431',stroke:GREEN,lw:3,a:da,glow:GREEN,blur:12});txt('商品の種類ごとに',900,424,26,GREEN,{w:900,a:da});
  for(let j=0;j<3;j++){const ry=470+j*40;line(800,ry,1030,ry,GREEN,3,{a:da*.5});check(772,ry,24,GREEN,seg(u,8.2+j*.5,8.6+j*.5))}
  txt('先に決めて、文書にする',900,640,28,GREEN,{w:900,a:seg(u,9.4,10)});ccNote(seg(u,3.6,4))},'tense');
cap(.4,3.4,'課金の装置に届かないとき。問い合わせが、途中で消える。');
cap(3.6,7,'通せば、記録が残らず、収益の漏れが残る。止めれば、利用者は使えなくなる。');
cap(7.2,10.4,'障害が起きてから議論しても、間に合わない。商品の種類ごとに、先に決めて文書にする。');
ev(3,'no');ev(5.4,'no');ev(8.2,'tick');ev(8.7,'tick');ev(9.2,'tick');ev(9.6,'ok');

// ===== 9 記録は、条件が変わるところで閉じる =====
function ccTapeA(u,t,al){const X0=120,X1=1160,BD=[X0,420,720,960,X1],COL=[BLUE,GOLD,GREEN,TEAL],Y=400,H=80;
  const g=ease(seg(u,.5,2.4)),gxp=X0+(X1-X0)*g,cut=[seg(u,4.2,4.8),seg(u,4.8,5.4),seg(u,5.4,6)],sh=[0,cut[0]*14,(cut[0]+cut[1])*14,(cut[0]+cut[1]+cut[2])*14],L=['時間帯の切替','在圏の網の変更','品質の変更'];
  for(let i=0;i<3;i++){const a=al*seg(u,.8+i*.4,1.4+i*.4);line(BD[i+1],326,BD[i+1],Y-H/2-6,GOLD,2,{a:a*.8,dash:[4,6]});txt(L[i],BD[i+1],304,26,GOLD,{w:900,a})}
  for(let k=0;k<4;k++){const xs=BD[k],xe=Math.min(BD[k+1],gxp);if(xe<=xs)continue;rr(xs+sh[k],Y-H/2,xe-xs-(cut[Math.min(k,2)]>.5&&k<3?4:0),H,8,{fill:mix('#0b1730',COL[k],.5),stroke:COL[k],lw:3,a:al})}
  rr(X0-6,Y-H/2-6,X1-X0+12,H+12,12,{stroke:RED,lw:3,a:al*seg(u,2.4,2.9)*(1-cut[0])});
  // 判を押す
  {const dn=ease(seg(u,2.9,3.4)),up=ease(seg(u,3.7,4.2)),ys=lerp(Y-190,Y-H/2-26,dn)-110*up;const a=al*seg(u,2.8,3)*(1-seg(u,4.1,4.3));rr(543,ys-52,40,36,6,{fill:'#3a4254',stroke:INK,lw:2,a});rr(521,ys-18,84,18,4,{fill:INK,a});txt('？',563,Y,60,RED,{w:900,a:al*seg(u,3.4,3.8)*(1-cut[0]),glow:RED})}
  txt('別の料金が混ざる → 後段で、料金を当てられない',640,510,26,RED,{w:900,a:al*seg(u,3.7,4.2)*(1-seg(u,4.3,4.7))});
  txt('変わり目で区切ると、1枚ごとに料金を当てられる',640,510,26,GREEN,{w:900,a:al*seg(u,5.5,6)});
  for(let k=0;k<4;k++){const cx=(BD[k]+BD[k+1])/2+sh[k],a=al*seg(u,5.4+k*.12,5.8+k*.12);circ(cx,Y,26,'#0b1730',{a});circ(cx,Y,26,COL[k],{stroke:1,lw:3,a,glow:COL[k]});txt('¥',cx,Y+1,30,INK,{w:900,a})}
  for(let i=0;i<3;i++){const s=seg(u,4.2+i*.6,4.8+i*.6);if(s>0&&s<1)ccSci(BD[i+1]+sh[i+1],lerp(Y-H/2-90,Y+H/2-14,ease(s)),.22+.16*Math.sin(s*40),al)}
  pill('量・時間・料金の条件が変わったら、記録を閉じる',640,620,GOLD,{a:al*seg(u,5.6,6.1),size:26})}
function ccMonth(u,t,al,len,mode,cutP,leftP,lumpP,emptyA){const RY=556,Y=455,XE=1010;
  rr(100,RY-26,540,52,10,{fill:'rgba(127,168,245,.14)',stroke:BLUE,lw:2.5,a:al});rr(640,RY-26,540,52,10,{fill:'rgba(217,184,74,.12)',stroke:GOLD,lw:2.5,a:al});txt('今月',370,RY+1,30,BLUE,{w:900,a:al});txt('翌月',910,RY+1,30,GOLD,{w:900,a:al});
  line(640,225,640,RY-30,GOLD,3,{a:al*.9,dash:[8,8]});txt('月の境目',640,208,26,GOLD,{w:900,a:al});
  const lf=leftP>=1?1:0,rf=lumpP>=1?1:0;ccBill(370,305,'今月の請求',BLUE,al,lf);ccBill(910,305,'翌月の請求',GOLD,al,rf);
  txt(mode?'区切る':'区切らない',100,190,32,mode?GREEN:RED,{al:'left',w:900,a:al});txt('常時接続（IoT）',100,Y-48,26,TEAL,{al:'left',w:900,a:al});
  const xl=100+(XE-100)*len,cutDone=cutP>.5;
  if(len>0){const lend=cutDone?Math.min(xl,634):xl;if(!(leftP>0)&&lend>100)rr(100,Y-17,lend-100,34,10,{fill:'rgba(92,195,199,.45)',stroke:TEAL,lw:2.5,a:al});if(cutDone&&xl>646&&!(lumpP>0))rr(646,Y-17,xl-646,34,10,{fill:'rgba(92,195,199,.45)',stroke:TEAL,lw:2.5,a:al});if(!(lumpP>0)&&len<1)ccDot(xl,Y,TEAL,al,9)}
  if(mode&&cutP>0&&cutP<1)ccSci(640,lerp(380,500,cutP),.22+.16*Math.sin(cutP*40),al);
  if(leftP>0)ccSlip(370,lerp(Y,340,ease(leftP)),GOLD,al,1.5,{glow:leftP<1});
  if(lumpP>0)ccSlip(910,lerp(Y,340,ease(lumpP)),GOLD,al,mode?1.5:2.1,{glow:lumpP<1});
  if(emptyA>0){x.save();x.translate(370,305);x.rotate(-.16);txt('記録なし',0,10,36,RED,{w:900,a:al*emptyA,glow:RED});x.restore()}
  if(!mode)txt('翌月に、まとめて出る',910,412,26,RED,{w:900,a:al*seg(u,10,10.4)*(lumpP>0?1:0)})}
scene(14,'記録は、条件が変わるところで閉じる',TAGC2,(u,d,t)=>{bgPlant(t);
  const A=1-seg(u,6.2,6.7);if(A>0)ccTapeA(u,t,A);
  const P1=seg(u,6.5,7)*(1-seg(u,10.4,10.8)),P2=seg(u,10.6,11);
  if(P1>0)ccMonth(u,t,P1,seg(u,6.9,9.4),false,0,0,seg(u,9.6,10.4),seg(u,8.8,9.2));
  if(P2>0){ccMonth(u,t,P2,seg(u,10.8,12.6),true,seg(u,11.6,12.2),seg(u,12.2,12.8),seg(u,12.6,13.4),0);pill('区切る条件を、網の設定で明示する',640,640,GREEN,{a:P2*seg(u,12.9,13.5),size:28})}
  },'cool');
cap(.4,3.8,'記録は、量、時間、料金の条件が変わったときに閉じる。');
cap(4,6.2,'変わり目で区切らないと、別の料金が混ざって、後段で料金を当てられない。');
cap(6.6,9.2,'IoTの常時接続は、区切らないと、月をまたいでも記録が出ない。');
cap(9.4,10.8,'月の請求に載らず、翌月にまとめて出る。');
cap(11,13.6,'区切る条件を、網の設定で明示する。');
ev(.6,'whoosh');ev(3.4,'press');ev(4.4,'click');ev(5,'click');ev(5.6,'click');ev(8.8,'no');ev(10,'down');ev(11.8,'click');ev(12.5,'ok');ev(13,'ok');

// ===== 10 記録の品質は、請求の前に決まる =====
scene(13,'記録の品質は、請求の前に決まる',TAGC2,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,1));
  // 下の道すじ
  [['時刻',.4,4.4,GOLD,420],['通し番号',4.4,8.3,TEAL,640],['再送',8.3,13,BLUE,860]].forEach((c,i)=>{const on=u>=c[1]&&u<c[2];pill(c[0],c[4],668,on?c[3]:DIM,{size:26,a:a0*(on?1:.45)});if(i<2)txt('→',c[4]+110,668,26,DIM,{a:a0*.6})});
  // 1 時刻
  {const al=a0*(1-seg(u,4.2,4.6));if(al>0){
    ccClock(300,350,80,.9,BLUE,al);ccClock(980,350,80,1.25,GOLD,al);txt('装置A',300,460,26,BLUE,{w:900,a:al});txt('装置B',980,460,26,GOLD,{w:900,a:al});
    rr(120,520,520,60,8,{fill:'rgba(127,168,245,.2)',stroke:BLUE,lw:2.5,a:al});rr(640,520,520,60,8,{fill:'rgba(217,184,74,.18)',stroke:GOLD,lw:2.5,a:al});txt('ある時間帯',250,556,26,BLUE,{w:900,a:al});txt('次の時間帯',1030,556,26,GOLD,{w:900,a:al});
    line(640,500,640,600,GOLD2,3,{a:al,dash:[6,6]});txt('時間帯の境目',640,490,24,GOLD2,{w:900,a:al});
    const s1=seg(u,2,3.2),s2=seg(u,2.4,3.6);ccSlip(640,280,INK,al*(1-seg(u,2,2.2)),1.1);
    if(s1>0){line(330,430,lerp(640,400,ease(s1)),lerp(280,520,ease(s1)),BLUE,2,{a:al*.5,dash:[3,7]});ccSlip(lerp(640,400,ease(s1)),lerp(280,515,ease(s1)),BLUE,al,1.1,{glow:s1<1})}
    if(s2>0){line(950,430,lerp(640,880,ease(s2)),lerp(280,520,ease(s2)),GOLD,2,{a:al*.5,dash:[3,7]});ccSlip(lerp(640,880,ease(s2)),lerp(280,515,ease(s2)),GOLD,al,1.1,{glow:s2<1})}
    txt('≠',640,350,70,RED,{w:900,a:al*seg(u,3.2,3.7),glow:RED});txt('同じ通信でも、時計しだいで料金がずれる',640,626,26,RED,{w:900,a:al*seg(u,3.6,4.1)})}}
  // 2 通し番号
  {const al=a0*seg(u,4.2,4.6)*(1-seg(u,8.1,8.5));if(al>0){
    rr(60,366,1120,70,8,{stroke:DIM,lw:2,a:al*.6,dash:[6,6]});line(440,300,440,470,TEAL,3,{a:al,glow:TEAL});txt('通し番号',440,278,28,TEAL,{w:900,a:al});
    rr(250,512,160,84,10,{stroke:RED,lw:2.5,a:al});
    const NS=[1,2,3,3,null,5],tau=Math.max(0,u-4.6);
    NS.forEach((n,j)=>{const xj=640+100*j-260*tau;if(xj<20||xj>1190)return;
      if(n===null){if(xj<440){if(xj>150){txt('？',xj,402,56,GOLD,{w:900,a:al,glow:GOLD});txt('欠落に気づく',Math.max(xj,230),336,26,GOLD,{w:900,a:al})}}else rr(xj-39,378,78,58,6,{stroke:DIM,lw:2,dash:[5,4],a:al*.5});return}
      const dup=j===3,q=dup?seg(440-xj,0,80):0;ccSlip(dup?Math.max(xj,330):xj,400+q*140,dup&&xj<440?RED:TEAL,al,1.3,{n,nc:dup&&xj<440?RED:INK})});
    txt('重複は、捨てる',330,616,26,RED,{w:900,a:al*seg(u,5.6,6.2)})}}
  // 3 再送
  {const al=a0*seg(u,8.1,8.5)*(1-seg(u,12,12.4)*.85);if(al>0){
    ccBox(60,330,210,80,'送る側',BLUE,al,{size:28});ccBox(1010,330,210,80,'受ける側',BLUE,al,{size:28});line(274,370,1006,370,DIM,2.5,{a:al*.5,dash:[3,9]});
    const s1=seg(u,8.6,9.5),s2=seg(u,10.9,11.7);
    if(s1>0&&s1<1)ccSlip(lerp(300,980,ease(s1)),370,BLUE,al,.9,{n:7});if(s1>=1)ccSlip(1115,455,BLUE,al,.9,{n:7});
    const ak=seg(u,9.6,10.3);if(ak>0&&ak<1)ccDot(lerp(1000,640,ease(ak)),370,GREEN,al,9);txt('✕',630,370,50,RED,{w:900,a:al*seg(u,10.2,10.5),glow:RED});txt('応答が届かない',640,310,26,RED,{w:900,a:al*seg(u,10,10.6)});
    const pr=seg(u,9.8,10.8);if(pr>0){x.save();x.globalAlpha*=al;x.strokeStyle=GOLD;x.lineWidth=5;x.beginPath();x.arc(165,470,24,-Math.PI/2,-Math.PI/2+Math.PI*2*pr);x.stroke();x.restore();txt('待つ',165,520,24,GOLD,{w:900,a:al*seg(u,9.8,10.2)})}
    if(s2>0&&s2<1)ccSlip(lerp(300,980,ease(s2)),370,BLUE,al,.9,{n:7});if(s2>=1)ccSlip(1115,515,RED,al,.9,{n:7,nc:RED});
    txt('同じ記録が、2つ届く',1040,580,26,RED,{w:900,a:al*seg(u,11.7,12.2)})}}
  // 結び
  {const k=seg(u,12,12.5);txt('止めた量と、記録に残った量は、一致しているか',640,215,30,GOLD,{w:900,a:k,glow:GOLD});txt('→ 第9章の突き合わせで確かめる',640,262,28,INK,{w:900,a:k})}
  },'road');
cap(.4,4.2,'時刻は、どの装置の時計を基準にするか決める。決めないと、時間帯の料金がずれる。');
cap(4.4,8,'通し番号があれば、重複は捨て、欠落には気づける。');
cap(8.2,11.8,'再送は取りこぼしを防ぐが、重複の原因にもなる。');
cap(12,12.9,'枠の設計を変えたら、記録の側も見直す。');
ev(2,'tick');ev(3.2,'no');ev(5.6,'tick');ev(6.4,'no');ev(7.2,'tick');ev(8.6,'whoosh');ev(10.2,'no');ev(11.7,'no');ev(12,'ok');

// ===== 11 しめ =====
scene(14,'',TAGC2,(u,d,t)=>{endcard(u,t,'記録の場所と、枠の約束を、先に決める。','課金の骨格：記録を作る場所と、先に枠を取るしくみ')},'bright');
cap(.8,6.8,'方式と、枠と、届かないときの動作を、商品の定義の時点で決める。記録は、そこから生まれる。');ev(2,'big');
