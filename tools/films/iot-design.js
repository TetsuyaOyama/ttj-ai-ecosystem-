const TAGI=['IOT LINE DESIGN',GREEN];
// ---------- 台本内の小さな部品（ds 接頭辞）----------
const dsL=(a,b,k)=>a+(b-a)*k;
function dsNote(a=1,s='図は説明用のイメージ'){txt(s,1244,702,16,DIM,{al:'right',w:700,a})}
function dsBox(px,py,w,h,col,label,a=1,hl=0,size=30,sub){rr(px-w/2,py-h/2,w,h,14,{fill:'rgba(8,16,30,.96)',stroke:col,lw:hl?4:2.8,a,glow:hl?col:null,blur:16});txt(label,px,py-(sub?12:0),size,INK,{w:900,a});if(sub)txt(sub,px,py+24,26,col,{w:700,a})}
function dsMeter(px,py,s,col,a=1,o={}){rr(px-s/2,py-s*.36,s,s*.72,s*.1,{fill:'rgba(8,16,30,.96)',stroke:col,lw:3,a,glow:o.glow?col:null,blur:14});line(px,py-s*.36,px,py-s*.58,col,3,{a});circ(px,py-s*.61,s*.05,o.on===0?DIM:col,{a,glow:o.on===0?null:col});rr(px-s*.3,py-s*.1,s*.6,s*.22,4,{stroke:col,lw:2.2,a});rr(px-s*.27,py-s*.07,s*.54*(o.lv??.8),s*.16,2,{fill:col,a:a*.9});rr(px+s*.3,py-s*.03,s*.05,s*.1,1,{fill:col,a})}
function dsHome(px,py,s,col,a=1,lit=0){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=3.2;x.lineJoin='round';if(lit>0){x.shadowColor='#FFE2A0';x.shadowBlur=22*lit}
  x.fillStyle='rgba(8,16,30,.96)';x.beginPath();x.roundRect(px-s*.5,py-s*.3,s,s*.7,6);x.fill();x.stroke();x.shadowBlur=0;
  x.beginPath();x.moveTo(px-s*.62,py-s*.3);x.lineTo(px,py-s*.8);x.lineTo(px+s*.62,py-s*.3);x.stroke();
  x.fillStyle=lit>0?`rgba(255,226,150,${.25+.7*lit})`:'#0b1220';x.fillRect(px-s*.38,py-s*.12,s*.3,s*.28);x.strokeRect(px-s*.38,py-s*.12,s*.3,s*.28);
  x.strokeRect(px+s*.12,py+s*.02,s*.26,s*.38);circ(px+s*.17,py+s*.22,s*.02,col);x.restore()}
function dsCall(px,y,col,a=1){for(let k=0;k<3;k++){x.save();x.globalAlpha*=a*(1-k*.3);x.strokeStyle=col;x.lineWidth=4.5;x.lineCap='round';x.shadowColor=col;x.shadowBlur=10;x.beginPath();x.arc(px-k*20,y,24,-.85,.85);x.stroke();x.restore()}}
function dsDial(px,py,r,p,col,a=1,over=0){const c=over?RED:col;circ(px,py,r,DIM,{stroke:1,lw:12,a:a*.35});x.save();x.globalAlpha*=a;x.strokeStyle=c;x.lineWidth=12;x.lineCap='round';x.shadowColor=c;x.shadowBlur=14;x.beginPath();x.arc(px,py,r,-Math.PI/2,-Math.PI/2+p*Math.PI*2);x.stroke();x.restore();
  const an=-Math.PI/2+p*Math.PI*2;if(p<1){line(px,py,px+Math.cos(an)*(r-16),py+Math.sin(an)*(r-16),INK,4,{a});circ(px,py,7,INK,{a})}line(px,py-r-12,px,py-r+12,INK,3,{a:a*.6})}
function dsBall(pts,p,col,a=1){if(p<=0||p>=1)return;const q=along(pts,p);circ(q[0],q[1],13,col,{glow:col,blur:18,a});circ(q[0]-3,q[1]-3,4,'#fff',{a:a*.8})}
function dsTube(x1,x2,y,col,a=1,h=22){if(x2-x1<3)return;rr(x1,y-h/2,x2-x1,h,h/2,{fill:col,a:a*.18});rr(x1,y-h/2,x2-x1,h,h/2,{stroke:col,lw:2.8,a,glow:col,blur:10})}
function dsSteps(u,names,cur,y,t0){names.forEach((n,i)=>{const px=250+i*260,a=seg(u,t0,t0+.5),on=i===cur,done=i<cur;if(i<3)line(px+18,y,px+242,y,done?TEAL:DIM,3,{a:a*.6});circ(px,y,16,on?GOLD:(done?TEAL:'#2a3447'),{a,glow:on?GOLD:null});txt(String(i+1),px,y+1,18,on||done?'#0b1220':DIM,{w:900,a});txt(n,px,y+34,26,on?INK:DIM,{w:700,a})})}

// ===== 1 題 =====
scene(6,'',TAGI,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  const I=[[330,'電池',GREEN],[640,'届きやすさ',GOLD],[950,'運び方',TEAL]];
  I.forEach((m,i)=>{const b=seg(u,1.2+i*.35,1.8+i*.35),px=m[0],py=490,col=m[2];
    if(i===0){rr(px-48,py-24,90,48,8,{stroke:col,lw:4,a:b});rr(px+42,py-10,10,20,3,{fill:col,a:b});for(let k=0;k<4;k++)rr(px-40+k*20,py-16,15,32,3,{fill:col,a:b*(.5+.4*Math.sin(t*2+k))})}
    if(i===1){x.save();x.globalAlpha*=b;x.strokeStyle=col;x.lineWidth=4;x.shadowColor=col;x.shadowBlur=12;x.beginPath();x.arc(px,py-6,32,Math.PI,0);x.lineTo(px+32,py+18);x.lineTo(px-32,py+18);x.closePath();x.stroke();x.restore();circ(px,py+28,7,col,{a:b});const sw=Math.sin(t*5)*.5;for(const s of[-1,1])line(px+s*46,py-16+sw*4,px+s*58,py-24+sw*4,col,3.5,{a:b*.9})}
    if(i===2){rr(px-34,py-26,68,52,6,{stroke:col,lw:4,a:b});line(px,py-26,px,py+26,col,3.5,{a:b});line(px-34,py,px+34,py,col,3.5,{a:b})}
    txt(m[1],px,py+78,34,INK,{w:900,a:b})});
  title('IoT の回線設計','何を取り、何をあきらめるかを、用途から選ぶ',a,{y:250,size:84,k:'DESIGNING LINES FOR IOT'})},'deep');
cap(1,5.6,'電池、届きやすさ、データの運び方。何を取り、何をあきらめるかの選び方だ。');ev(.6,'ding');

// ===== 2 入口：呼んだのに出ない（PSM と eDRX）=====
const DS2={L1:330,L2:565,XS:290,XD:985};
scene(14,'呼んだのに、出ない ＝ 眠る家の呼び鈴',TAGI,(u,d,t)=>{bgPlant(t);
  const {L1,L2,XS,XD}=DS2,a=out(seg(u,.3,.9));
  dsBox(150,447,200,92,GOLD,'サーバー',a,0,30);
  [L1,L2].forEach(y=>{line(XS,y,XD,y,DIM,2,{a:a*.45,dash:[3,9]});line(250,447,XS,y,DIM,2,{a:a*.35,dash:[3,9]})});
  txt('PSM',300,L1-84,44,TEAL,{al:'left',w:900,a});txt('眠る間は、着信できない',440,L1-80,28,INK,{al:'left',w:700,a});
  txt('eDRX',300,L2-104,44,BLUE,{al:'left',w:900,a});txt('待ち受けの間隔を延ばす',460,L2-100,28,INK,{al:'left',w:700,a});
  const litP=win(u,9.0,10.8,.3),pk=[2.0,6.4,10.8],litE=Math.max(...pk.map(p=>win(u,p,p+.7,.2)));
  dsHome(1090,L1,120,TEAL,a,litP);dsHome(1090,L2,120,BLUE,a,litE);
  if(litP<.05)zz(1150,L1-70,u,a);
  // PSM：呼んでも出ない。未応答が積み上がる
  const PC=[[1.0,2.6],[3.6,5.2],[6.2,7.8]];let n=0;
  PC.forEach(c=>{const p=seg(u,c[0],c[1]);if(p>0&&p<1)dsCall(dsL(XS,XD-14,p),L1,GOLD,a);if(u>=c[1]){n++;const f=1-seg(u,c[1]+.4,c[1]+1);if(f>0)txt('×',XD+10,L1-6,50,RED,{w:900,a:f})}});
  for(let k=0;k<n;k++){const s=out(seg(u,PC[k][1],PC[k][1]+.3));rr(1208,372-k*34-13,26,26,5,{fill:RED,a:.9*s,glow:RED,blur:8})}
  if(n)txt('未応答',1221,404,26,RED,{w:900,a:Math.min(1,n)});
  // eDRX：窓が時々開く。呼び出しは戸口で待つ
  const p2=seg(u,3.4,5.0);if(p2>0&&p2<1)dsCall(dsL(XS,XD-14,p2),L2,GOLD,a);
  if(u>=5.0&&u<6.4)dsCall(XD-14,L2,GOLD,a*(.55+.45*Math.sin(u*9)));
  const wv=seg(u,5.0,6.4),wf=1-seg(u,10.8,11.3);
  rr(560,L2+60,380,20,6,{stroke:DIM,lw:2,a:a*seg(u,4.8,5.2)*wf});if(wv>0)rr(560,L2+60,380*wv,20,6,{fill:GOLD,a:.9*wf});
  txt('間隔の分だけ遅れる',750,L2+104,30,GOLD,{w:900,a:seg(u,5.4,6)*wf});
  if(u>=6.4){const k=out(seg(u,6.4,6.8));check(XD-4,L2-62,36,GREEN,k)}
  if(u>6.4&&u<7.9)packet([[XD-20,L2+24],[250,447]],seg(u,6.4,7.9),'応えた',GREEN,{size:26});
  txt('遅れて届く',640,L2-30,30,GREEN,{w:900,a:seg(u,7.4,8)*(1-seg(u,11,11.5))});
  // PSM が起きて「生きてます」を知らせる
  if(u>9.2&&u<10.8)packet([[XD-20,L1+30],[250,447]],seg(u,9.2,10.8),'生きてます',TEAL,{size:26});
  pill('着信の遅れを許せるか。そもそも着信が要るか',640,668,GOLD,{a:seg(u,11.6,12.2),size:28});dsNote(seg(u,1,1.6))},'warm');
cap(.5,5.4,'呼んでも出ない。省電力モード（PSM）の機器は、眠る間、着信できない。');
cap(5.7,9.6,'待ち受けの間隔を延ばす方式（eDRX）なら、間隔の分だけ遅れて届く。');
cap(9.9,13.6,'PSM が起きて送る位置更新は、「生きている」の合図でもある。');
ev(.6,'ding');ev(1,'whoosh');ev(2.6,'no');ev(3.4,'whoosh');ev(3.6,'whoosh');ev(5.2,'no');ev(6.2,'whoosh');ev(6.4,'ok');ev(7.8,'no');ev(9,'wake');ev(9.4,'ping');ev(11.6,'ding');

// ===== 3 希望値と付与値：2 つの文字盤 =====
scene(13,'希望値と付与値は、同じとはかぎらない',TAGI,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,.9)),BX=300,LR=700,LG=440;
  const r=out(seg(u,.8,2));rr(BX,190,LR*r+1,50,10,{fill:GOLD,a:.92});txt('機器が頼んだ値',BX+16,216,28,'#0b1220',{al:'left',w:900,a:seg(u,1.4,1.9)});
  const g=ease(seg(u,2.6,3.7)),gl=dsL(LR,LG,g);if(u>2.4){rr(BX,262,gl,50,10,{fill:TEAL,a:.92});if(g>.2)rr(BX+LG,262,LR-LG,50,10,{stroke:RED,lw:2.5,dash:[8,6],a:.7*seg(u,3.4,3.9)});txt('網が返した値',BX+16,288,28,'#0b1220',{al:'left',w:900,a:seg(u,3.2,3.7)})}
  txt('≠',1140,250,72,RED,{w:900,a:seg(u,3.5,4),glow:RED});
  txt('機器',150,215,30,GOLD,{w:900,a:a0});txt('網',150,287,30,TEAL,{w:900,a:a0});
  const DLc=[380,525],DRc=[900,525],pL=seg(u,4.4,8.0),pR=seg(u,4.4,6.67),aD=out(seg(u,3.8,4.4));
  txt('機器が思う周期',380,382,30,GOLD,{w:900,a:aD});txt('網が持つ周期',900,382,30,TEAL,{w:900,a:aD});
  dsDial(DLc[0],DLc[1],100,pL,GOLD,aD);dsDial(DRc[0],DRc[1],100,pR,TEAL,aD,pR>=1?1:0);
  if(u>6.7){const f=seg(u,6.7,7.1);txt('過ぎた',900,525,40,RED,{w:900,a:f,glow:RED});if(u<8.0)txt('まだ',380,525,40,GREEN,{w:900,a:f,glow:GREEN});pill('この間が、ずれ',640,525,RED,{a:f*(1-seg(u,8.1,8.5)),size:30})}
  pill('原因は、網が返した値を、機器が読んでいないこと',640,656,RED,{a:win(u,8.6,10.4,.3),size:28});
  pill('受け入れ試験：頼んだ値と返った値を、両方記録する',640,656,GREEN,{a:seg(u,10.5,11.1),size:28});dsNote(seg(u,4,4.6))},'tense');
cap(.5,5,'端末は眠る時間を頼む。網が返す値は、同じとはかぎらない。');
cap(5.3,9.4,'決め打ちの機器は、網がもう過ぎたと見ても、まだのつもりで動く。');
cap(9.7,12.6,'受け入れ試験では、頼んだ値と返った値の両方を記録して比べる。');
ev(.8,'tick');ev(2.6,'whoosh');ev(3.5,'no');ev(4.4,'tick');ev(6.7,'alarm');ev(8.6,'no');ev(10.5,'ok');

// ===== 4 到達性：玉が分岐を転がる =====
const DS4={L:[[640,240],[640,300],[330,380],[330,462]],R1:[[640,240],[640,300],[960,380],[810,462]],R2:[[640,240],[640,300],[960,380],[1110,462]]};
scene(13,'到達性 ＝ 「呼べること」は、商品の約束か',TAGI,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,.9)),k=out(seg(u,.5,1.4));
  pill('「呼べること」は、商品の約束か',640,190,GOLD,{a:a0,size:28});
  pipe(DS4.L,k,GREEN,{a:.9});pipe(DS4.R1,k,GOLD,{a:.9});pipe(DS4.R2,k,GOLD,{a:.9});
  txt('約束でない',420,300,30,GREEN,{w:900,a:seg(u,1,1.6)});txt('約束である',880,306,30,GOLD,{w:900,a:seg(u,1,1.6)});
  const SL=[1.6,2.3,3.0],SR=[4.2,4.9,5.6,6.3,7.0,7.7],RP=[DS4.R1,DS4.R2];
  SL.forEach(s=>dsBall(DS4.L,seg(u,s,s+1.2),GREEN,a0));
  SR.forEach((s,i)=>dsBall(RP[i%2],seg(u,s,s+1.3),i%2?TEAL:GOLD,a0));
  const nL=SL.filter(s=>u>=s+1.2).length,n1=SR.filter((s,i)=>i%2===0&&u>=s+1.3).length,n2=SR.filter((s,i)=>i%2===1&&u>=s+1.3).length;
  const bo=seg(u,1.2,1.8);
  dsBox(330,514,330,104,GREEN,'起きたときに送る',bo,nL>0,28,'単純で運用しやすい');
  dsBox(810,514,270,104,GOLD,'起きたとき送る',seg(u,3.8,4.4),n1>0,28,'ためる／知らせる');
  dsBox(1110,514,240,104,TEAL,'SMS',seg(u,3.8,4.4),n2>0,34,'期限内なら届く');
  for(let q=0;q<nL;q++)circ(205+q*28,588,9,GREEN,{glow:GREEN,a:.9});for(let q=0;q<n1;q++)circ(720+q*28,588,9,GOLD,{glow:GOLD,a:.9});for(let q=0;q<n2;q++)circ(1040+q*28,588,9,TEAL,{glow:TEAL,a:.9});
  const w1=seg(u,8.4,9),w2=seg(u,10.8,11.4);
  txt('「呼んだのに届かない」ときの扱いを、先に決める',640,628,28,GOLD,{w:900,a:w1*(1-w2)});
  pill('決めずに出すと、再試行が同期を呼ぶ（第12章）',640,628,RED,{a:w2,size:28});
  ['再試行の間隔','あきらめる条件','利用者への見せ方'].forEach((s,i)=>pill(s,330+i*310,672,GOLD,{a:seg(u,9.2+i*.4,9.8+i*.4),size:28}))},'warm');
cap(.5,5.2,'まず、呼べることが商品の約束かを決める。約束でなければ、起きたときに送るのが単純だ。');
cap(5.5,9.4,'呼ぶなら、網がデータをためておくか、SMS。SMS は、保持の期限のうちなら届く。');
cap(9.7,12.9,'届かないときの再試行・あきらめ・見せ方を先に決める。決めないと、同期を呼ぶ。');
ev(.5,'tick');ev(1.6,'tick');ev(4.2,'tick');ev(4.9,'tick');ev(8.4,'ding');ev(10.8,'no');

// ===== 5 運び方：仕分け機 =====
scene(12,'運び方は、用途から入って選ぶ',TAGI,(u,d,t)=>{bgPlant(t);
  ['大きさと頻度','呼ぶ必要','サーバーの受け口'].forEach((s,i)=>pill(s,330+i*310,196,GOLD,{a:seg(u,.4+i*.4,.9+i*.4),size:28}));
  const BY=300,off=(u*60)%40;rr(60,BY-8,1140,16,8,{fill:'rgba(147,160,181,.18)',stroke:DIM,lw:2,a:seg(u,.8,1.4)});for(let i=0;i<29;i++)line(70+i*40+off-40,BY,86+i*40+off-40,BY,'rgba(245,241,227,.25)',3,{a:seg(u,.8,1.4)*(70+i*40+off-40>60&&86+i*40+off-40<1200?1:0)});
  const B=[[190,'IP',BLUE,'通常のデータ交換',['保持時間と','生存確認が絡む'],'通常のデータ交換',2.2],[480,'SMS',TEAL,'機器を起こす',['期限内なら届く','期限後は設計で決める'],'起こすきっかけ',4.0],[770,'NIDD',GREEN,'IP の層を持たない',['網と機器の対応を','先に確かめる'],'小さなデータ',5.8],[1060,'制御面',GOLD,'小さく、回数が少ない',['数が増えたときの','負荷を見積もる'],'小さく、少ない回数',7.6]];
  B.forEach((b,i)=>{const cx=b[0],col=b[2],s=b[6],ba=seg(u,.8+i*.2,1.4+i*.2),arr=u>=s+1.9;
    line(cx-30,BY+8,cx-30,420,col,3,{a:ba*.7});line(cx+30,BY+8,cx+30,420,col,3,{a:ba*.7});
    rr(cx-137,430,274,184,14,{fill:'rgba(8,16,30,.96)',stroke:col,lw:arr?4:2.6,a:ba,glow:arr?col:null,blur:16});
    txt(b[1],cx,462,36,col,{w:900,a:ba});txt(b[3],cx,500,25,INK,{w:700,a:ba});
    b[4].forEach((l,k)=>txt(l,cx,544+k*32,24,col,{w:700,a:seg(u,s+1.9+k*.2,s+2.4+k*.2)}));
    // 荷
    const p1=ease(seg(u,s,s+1.4)),p2=seg(u,s+1.4,s+1.9),px=dsL(60,cx,p1),py=p2>0?dsL(BY-26,520+(i%2)*0,p2*p2):BY-26;
    if(u>s&&u<s+1.95){const al=1-seg(u,s+1.75,s+1.95);
      if(i===0){rr(px-44,py-32,88,64,8,{stroke:col,lw:4,a:al,fill:'rgba(127,168,245,.15)'});circ(px,py,13,GOLD,{a:al,glow:GOLD})}
      else if(i===1){rr(px-36,py-24,72,48,5,{stroke:col,lw:4,a:al,fill:'rgba(92,195,199,.2)'});line(px-36,py-24,px,py+2,col,3,{a:al});line(px+36,py-24,px,py+2,col,3,{a:al});}
      else if(i===2)circ(px,py,15,GOLD,{a:al,glow:GOLD,blur:14});
      else{circ(px,py,15,GOLD,{a:al,glow:GOLD,blur:14});circ(px,py,26,col,{stroke:1,lw:3,a:al*.6})}
      if(p2<.2)pill(b[5],Math.max(135,px),py-66,col,{a:al*(1-p2*5),size:26})}});
  pill('使えるかは、網と機器の対応しだい。初めに両方確かめる',640,660,GREEN,{a:seg(u,10,10.6),size:28})},'cool');
cap(.5,5,'運び方は、用途から入る。大きさと頻度、呼ぶ必要、サーバーの受け口を先に並べる。');
cap(5.3,10.2,'そのうえで、IP、SMS、IP を使わない配送（NIDD）、制御面の最適化に当てはめる。');
cap(10.4,11.8,'使えるかは、網と機器しだいだ。');
ev(.4,'tick');ev(3.9,'thud');ev(5.7,'thud');ev(7.5,'thud');ev(9.5,'thud');ev(10,'ok');

// ===== 6 無線方式：移動する荷物の無線 =====
const DS6={T:[250,560,870],GY:660,TG:560,TH:200};
scene(10,'無線方式 ＝ 移動するか、音声が要るか',TAGI,(u,d,t)=>{bgPlant(t);
  const {T,GY,TG,TH}=DS6,a=out(seg(u,.3,.9));
  rr(0,GY+4,W,44,0,{fill:'rgba(8,16,30,.7)'});line(0,GY+4,W,GY+4,DIM,2,{a:.5});
  T.forEach((px,i)=>tower(px,TG,TH,null,{a,col:TEAL}));
  // 止まって使う機器（NB-IoT）
  const ma=seg(u,.5,1.2);dsMeter(1120,610,96,GOLD,ma);line(1090,562,886,384,GOLD,2,{a:ma*.8,dash:[3,6]});
  txt('止まって使う',1120,534,28,GOLD,{w:900,a:ma});pill('NB-IoT',1010,470,GOLD,{a:ma,size:26});check(1200,560,30,GREEN,seg(u,1,1.5));
  // 車
  const A1=seg(u,1.3,4.4),B1=seg(u,5.8,9.1);
  let cx=null,mode=0;if(u<5.2){cx=dsL(90,640,A1);mode=1}else if(u>=5.6){cx=dsL(90,940,ease(B1));mode=2}
  const fa=mode===1?1-seg(u,4.8,5.2):seg(u,5.6,6);
  if(cx!==null){const ax=cx+6,ay=GY-78;let k=0,bd=1e9;T.forEach((px,i)=>{const dd=Math.abs(cx-px);if(dd<bd){bd=dd;k=i}});
    x.save();x.globalAlpha=fa;x.translate(cx,GY);x.scale(.5,.5);car(0,0,{chip:false});x.restore();
    if(mode===1){const dist=Math.abs(cx-T[0]),bk=seg(dist,150,200);
      if(bk<1){const fl=bk>0?(.45+.55*Math.sin(u*40)):1;line(ax,ay,T[0],TG-TH+6,TEAL,2.2,{a:fa*fl*(1-bk*.4),glow:TEAL})}
      else{line(ax,ay,dsL(T[0],ax,.5),dsL(TG-TH+6,ay,.5),RED,3,{dash:[5,7],a:fa});txt('×',dsL(T[0],ax,.5),dsL(TG-TH+6,ay,.5)-4,54,RED,{w:900,a:fa});}
      pill('NB-IoT',cx,GY-122,GOLD,{a:fa,size:28})}
    else{line(ax,ay,T[k],TG-TH+6,TEAL,3.5,{a:fa,glow:TEAL});const q=(t*.9)%1;circ(dsL(ax,T[k],q),dsL(ay,TG-TH+6,q),6,INK,{a:fa,glow:TEAL});
      pill('LTE-M',cx,GY-122,TEAL,{a:fa,size:28});
      T.forEach((px,i)=>{if(i>0&&Math.abs(cx-(T[i]+T[i-1])/2)<28)dsHO(cx,GY-100,fa)})}}
  if(u>3.4&&u<5.3)pill('移動中に、つながらない',360,230,RED,{a:win(u,3.4,5.3,.3),size:30});
  if(u>6.6)pill('基地局を渡り歩ける',860,262,GREEN,{a:seg(u,6.6,7.2),size:30});
  pill('クルマは移動する。LTE-M か、通常の LTE／5G が前提',640,195,GOLD,{a:seg(u,8,8.6),size:28})},'road');
function dsHO(px,py,a){circ(px,py,36,GREEN,{stroke:1,lw:3,a:a*.8,glow:GREEN})}
cap(.5,5.2,'NB-IoT は帯域が狭く、止まって使う機器に向く。移動中に使うと、つながらなくなる。');
cap(5.5,9.6,'LTE-M は移動と音声に対応。クルマは、これか通常の LTE／5G が前提だ。');
ev(1.3,'tick');ev(3.5,'no');ev(5.8,'tick');ev(7.2,'ok');ev(8,'ding');

// ===== 7 IP で運ぶなら：庭の柵 =====
function dsFence(p,col){const R=26,pp=new Path2D();pp.moveTo(720,368);pp.lineTo(720,230+R);pp.arcTo(720,230,720-R,230,R);pp.lineTo(100+R,230);pp.arcTo(100,230,100,230+R,R);pp.lineTo(100,572-R);pp.arcTo(100,572,100+R,572,R);pp.lineTo(720-R,572);pp.arcTo(720,572,720,572-R,R);pp.lineTo(720,468);
  x.save();x.strokeStyle=col;x.lineWidth=6;x.lineCap='round';x.shadowColor=col;x.shadowBlur=14;x.setLineDash([1800*p,4000]);x.stroke(pp);x.restore()}
scene(11,'IP で運ぶなら、四つを商品として決める',TAGI,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,.9)),A=[220,335],Bd=[220,480],SV=[1050,418],NT=[585,335];
  const fp=seg(u,2.4,3.8);dsFence(fp,TEAL);
  if(fp>=1){line(710,368,730,368,TEAL,8);line(710,468,730,468,TEAL,8)}
  txt('閉じた網',400,262,34,TEAL,{w:900,a:seg(u,3.2,3.8)});
  dsMeter(A[0],A[1],84,BLUE,a0);dsMeter(Bd[0],Bd[1],84,BLUE,a0);dsBox(SV[0],SV[1],220,100,GOLD,'サーバー',a0,0,30);
  // ① 固定のアドレス
  [A,Bd].forEach((q,i)=>{const s=out(seg(u,.8+i*.3,1.4+i*.3));rr(284,q[1]-20-(1-s)*30,108,40,8,{fill:'rgba(8,16,30,.96)',stroke:BLUE,lw:2.5,a:s});txt('固定',338,q[1]-20-(1-s)*30+21,26,BLUE,{w:900,a:s})});
  // ③ 機器どうしの遮断
  const wy=(A[1]+Bd[1])/2+8,wa=seg(u,4.2,4.8);rr(140,wy-7,160,14,3,{fill:RED,a:wa,glow:RED,blur:12});
  if(u>4.8&&u<6.2){const p=seg(u,4.8,5.6),y=dsL(A[1]+46,wy-18,ease(p));circ(A[0],y,10,GOLD,{a:1-seg(u,5.6,6.1),glow:GOLD});if(p>=1)txt('×',A[0],y+34,50,RED,{w:900,a:1-seg(u,5.8,6.2)})}
  txt('遮断',380,wy,34,RED,{w:900,a:seg(u,5.2,5.8)});
  // 外のサーバーへは届く
  if(u>6.0&&u<7.2){packet([[262,A[1]],[720,404],[940,418]],seg(u,6.0,7.2),null,GOLD);packet([[262,Bd[1]],[720,432],[940,418]],seg(u,6.1,7.3),null,GOLD)}
  // ④ 名前解決
  dsBox(NT[0],NT[1],190,58,GREEN,'名前の表',seg(u,7.2,7.8),0,28);
  if(u>7.4&&u<8.2)packet([[262,A[1]-8],[NT[0]-96,NT[1]]],seg(u,7.4,8.2),'名前',GOLD,{size:26});
  if(u>8.2&&u<9)packet([[NT[0]-96,NT[1]+12],[262,A[1]+6]],seg(u,8.2,9),'行き先',GREEN,{size:26});
  if(u>9&&u<10)packet([[262,A[1]],[720,404],[940,418]],seg(u,9,10),null,GOLD);
  pill('遮断は、安全の設計であり、障害の切り分けにも効く',640,614,RED,{a:seg(u,9.2,9.8),size:26});
  const cur=u<2.4?0:u<4.2?1:u<7.2?2:3;dsSteps(u,['固定のアドレス','閉じた網','機器どうしの遮断','名前解決'],cur,656,.6)},'warm');
cap(.5,5.2,'IP で運ぶなら、固定のアドレス、閉じた網、機器どうしの遮断、名前解決を決める。');
cap(5.5,10.4,'機器どうしを遮断するかは、セキュリティの設計。障害の切り分けにも効く。');
ev(.8,'tick');ev(1.1,'tick');ev(2.4,'whoosh');ev(4.4,'thud');ev(5.6,'no');ev(6.2,'ok');ev(7.4,'tick');ev(8.2,'ping');ev(9.2,'ok');

// ===== 8 見せ場：のこぎりの歯（保持時間と生存確認）=====
const DS8={X0:310,PX:62,H:3,HS:30,TMAX:9.6,rows:[{y:300,iv:1.0,name:'こまめに',sub:'電池が減る',col:GOLD},{y:455,iv:4.2,name:'ゆったり',sub:'対応が切れる',col:RED},{y:610,iv:2.2,name:'折り合い',sub:'電池も守る',col:GREEN}]};
function ds8X(tm){return DS8.X0+DS8.PX*tm}
function ds8Saw(iv,tc){const al=[],de=[];let dead=false,deathT=null;for(let tm=0;tm<=tc+1e-9;tm+=.05){const lp=Math.floor(tm/iv+1e-9)*iv;let rem=DS8.H-(tm-lp);if(!dead&&rem<=0){dead=true;deathT=tm}if(dead){rem=0;de.push([tm,0])}else al.push([tm,rem])}return{al,de,deathT}}
function ds8Poly(pts,fy,col,lw){if(pts.length<2)return;x.save();x.strokeStyle=col;x.lineWidth=lw;x.lineJoin='round';x.lineCap='round';x.shadowColor=col;x.shadowBlur=10;x.beginPath();pts.forEach((p,i)=>{const px=ds8X(p[0]),py=fy-p[1]*DS8.HS;i?x.lineTo(px,py):x.moveTo(px,py)});x.stroke();x.restore()}
scene(15,'保持時間と生存確認の間隔：いたちごっこ',TAGI,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,.9)),tc=DS8.TMAX*seg(u,1.8,11.2),CALL=7.4;
  txt('電池',1170,200,28,DIM,{w:700,a:a0});
  DS8.rows.forEach((r,ri)=>{const fy=r.y,top=fy-DS8.H*DS8.HS;
    txt(r.name,30,fy-62,32,r.col,{al:'left',w:900,a:a0});txt(r.sub,30,fy-26,26,INK,{al:'left',w:700,a:a0});
    line(ds8X(0),fy,ds8X(DS8.TMAX),fy,DIM,2,{a:a0*.7});line(ds8X(0),top,ds8X(DS8.TMAX),top,DIM,1.5,{a:a0*.5,dash:[5,6]});
    if(ri===0)txt('保持時間',ds8X(0)+8,top-16,26,DIM,{al:'left',w:700,a:a0});
    const sw=ds8Saw(r.iv,tc);ds8Poly(sw.al,fy,TEAL,4);ds8Poly(sw.de,fy,RED,5);
    // 生存確認のしるし
    let used=0;for(let k=1;k*r.iv<=DS8.TMAX+1e-9;k++){const pt=k*r.iv;if(pt<=tc){used++;const px=ds8X(pt);x.save();x.fillStyle=GOLD;x.shadowColor=GOLD;x.shadowBlur=8;x.beginPath();x.moveTo(px,fy+7);x.lineTo(px-8,fy+22);x.lineTo(px+8,fy+22);x.closePath();x.fill();x.restore()}}
    for(let k=1;k*r.iv<=DS8.TMAX+1e-9;k++){const pt=k*r.iv,dt=tc-pt;if(dt>=0&&dt<.5){const alive=!(sw.deathT!==null&&pt>sw.deathT);if(alive)circ(ds8X(pt),fy-DS8.H*DS8.HS,8+dt*70,GOLD,{stroke:1,lw:3,a:1-dt/.5,glow:GOLD})}}
    if(ri===0)txt('生存確認',ds8X(1)+4,fy+44,26,GOLD,{al:'left',w:700,a:seg(u,2.2,2.8)});
    if(sw.deathT!==null){const px=ds8X(sw.deathT);circ(px,fy,9,RED,{glow:RED});txt('対応が消えた',px+18,fy-36,26,RED,{al:'left',w:900,a:seg(tc,sw.deathT,sw.deathT+.3)})}
    // 電池の目盛り（使った分が積み上がる）
    for(let k=0;k<10;k++){const cx=1112+k*14,usedc=k<used,rem=10-used;rr(cx,fy-36,10,32,2,{fill:usedc?'#303a4b':(rem<=2?RED:GREEN),stroke:usedc?'#4a5568':null,lw:1,a:a0*(usedc?1:.9)})}
    // 呼び出しの結果
    const ok=!(sw.deathT!==null&&sw.deathT<CALL),rs=seg(tc,CALL,CALL+.5);
    if(rs>0){if(ok){check(1010,fy-30,32,GREEN,rs)}else{txt('×',1010,fy-30,48,RED,{w:900,a:rs})}}});
  // 呼び出しの線
  if(tc>0){line(ds8X(tc),205,ds8X(tc),646,GOLD,2,{a:.65,glow:GOLD})}
  if(tc>=CALL){const cxp=ds8X(CALL);line(cxp,205,cxp,646,GOLD,2.5,{dash:[7,6],a:.9});pill('サーバーから呼ぶ',cxp,184,GOLD,{a:seg(tc,CALL,CALL+.3),size:26});txt('届く？',1010,205,28,INK,{w:700,a:seg(tc,CALL,CALL+.3)})}
  pill('間隔が保持時間を超えると、床に落ちる',640,672,RED,{a:win(u,11.4,13,.3),size:30});
  pill('どこで折り合うかは、商品と機器の設計者で決める',640,672,GOLD,{a:seg(u,13.1,13.7),size:30});dsNote(seg(u,1,1.6))},'tense');
cap(.5,4.6,'通信がない間、網が対応を覚えておく時間（保持時間）は減り続ける。');
cap(4.8,10.4,'間隔が保持時間より長いと、対応が消え、呼び出しが届かない。');
cap(10.6,14.6,'間隔を短くすれば保てるが、電池を食う。折り合いは設計者が決める。');
ev(1.8,'tick');ev(4.7,'no');ev(9.05,'ding');ev(9.6,'ok');ev(9.7,'no');ev(11.4,'alarm');ev(13.1,'ok');

// ===== 9 つながっているつもり：切れた綱 =====
scene(12,'「つながっているつもり」を、機器の設計で防ぐ',TAGI,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,.9)),DV=[210,420],NW=[1070,420],XL=330,XR=950,CUT=640,Y=420;
  dsMeter(DV[0],DV[1],120,GREEN,a0,{glow:u>3.8&&u<10});dsBox(NW[0],NW[1],220,110,TEAL,'網',a0,0,40);
  // 綱：切れる／つなぎ直す
  const snap=seg(u,3.8,4.1),re=ease(seg(u,8.8,9.8));
  if(snap<=0)dsTube(XL,XR,Y,TEAL,a0);
  else{const gl=60*snap*(1-re);dsTube(XL,CUT-gl,Y,TEAL,a0);dsTube(CUT+gl,XR,Y,TEAL,a0);
    if(u<4.8)circ(CUT,Y,10+(u-3.8)*60,RED,{stroke:1,lw:3,a:Math.max(0,1-(u-3.8))})}
  if(u<1.4)for(let i=0;i<4;i++){const p=((t*.5)+i/4)%1;circ(dsL(XL,XR,p),Y,6,GOLD,{a:a0*.9,glow:GOLD})}
  // 網のタイマ：無通信で進む。つなぎ直すと戻る
  const rs=u>=9.2,tg=rs?seg(u,9.2,9.6)*.0:seg(u,1.6,3.8),tm=tg>=1;txt('網のタイマ',1070,230,28,tm?RED:TEAL,{w:900,a:seg(u,1.2,1.8)});
  const gx=1070,gy=305;circ(gx,gy,40,DIM,{stroke:1,lw:9,a:seg(u,1.2,1.8)*.4});
  if(tg>0){x.save();x.strokeStyle=tm?RED:TEAL;x.lineWidth=9;x.lineCap='round';x.shadowColor=tm?RED:TEAL;x.shadowBlur=12;x.beginPath();x.arc(gx,gy,40,-Math.PI/2,-Math.PI/2+tg*Math.PI*2);x.stroke();x.restore()}
  txt('通信がない',640,372,28,DIM,{w:700,a:win(u,1.6,3.8,.3)});
  txt('接続は、すでに消えた',1070,500,26,RED,{w:900,a:seg(u,4,4.6)*(1-seg(u,9.2,9.8))});txt('接続あり',1070,500,26,GREEN,{w:900,a:seg(u,9.6,10.2)});
  const sure=u>=11.4;pill(sure?'確かめた：接続中':'つながっているつもり',210,300,GREEN,{a:seg(u,.8,1.4),size:26});
  // 気づかず送り続ける（穴で消える）
  if(u>4.4&&u<7.4)for(let i=0;i<4;i++){const s=4.4+i*.75,p=seg(u,s,s+1.2);if(p>0&&p<1){const px=dsL(XL,CUT-24,p);circ(px,Y,9,GOLD,{a:1-seg(p,.85,1),glow:GOLD});if(p>.9)txt('×',CUT-14,Y-36,36,RED,{w:900,a:1-seg(p,.95,1)})}}
  txt('気づかず送り続ける',640,356,28,GOLD,{w:900,a:win(u,4.6,7.4,.3)});
  // 自分で確かめる（失敗）
  if(u>7.4&&u<8.5){const p=seg(u,7.4,8.2);if(p<1)packet([[XL,Y],[CUT-30,Y]],p,'確認',GOLD,{size:26})}
  txt('自分で確かめる手段',640,356,30,GOLD,{w:900,a:win(u,7.2,8.8,.25)});
  if(u>7.9&&u<9){const w=seg(u,7.9,8.8);x.save();x.strokeStyle=RED;x.lineWidth=5;x.shadowColor=RED;x.shadowBlur=10;x.beginPath();x.arc(DV[0],DV[1],84,-Math.PI/2,-Math.PI/2+w*Math.PI*2);x.stroke();x.restore()}
  txt('返事なし',210,516,30,RED,{w:900,a:win(u,8.4,9.8,.25)});
  txt('再接続を始める条件',640,356,30,BLUE,{w:900,a:win(u,8.8,10.2,.3)});
  if(u>10.1&&u<11.6){const p=seg(u,10.1,11.1);if(p<1)packet([[XL,Y],[XR,Y]],p,'確認',GOLD,{size:26});else{const q=seg(u,11.1,11.6);if(q<1)packet([[XR,Y],[XL,Y]],q,'返事',GREEN,{size:26})}}
  if(u>11.2)check(210,516,34,GREEN,seg(u,11.2,11.7));
  // 同じ時間の、2 つの見方
  const BX0=330,BX1=1090,cur=dsL(BX0,BX1,seg(u,.9,11.4)),ba=seg(u,.6,1.2);
  txt('機器の見方',170,578,26,INK,{w:900,a:ba});txt('網の見方',170,624,26,INK,{w:900,a:ba});
  const band=(y,segs)=>segs.forEach(s=>{const a1=dsL(BX0,BX1,seg(s[0],.9,11.4)),b1=Math.min(cur,dsL(BX0,BX1,seg(s[1],.9,11.4)));if(b1>a1){rr(a1,y-16,b1-a1,32,6,{fill:s[2],a:.85*ba});if(s[3]&&b1-a1>150)txt(s[3],(a1+b1)/2,y+1,24,'#0b1220',{w:900,a:ba})}});
  band(578,[[.9,8.8,GREEN,'つながっているつもり'],[8.8,10.2,BLUE,'つなぎ直し'],[10.2,11.4,GREEN,'接続中']]);
  band(624,[[.9,3.9,GREEN,'接続あり'],[3.9,9.8,RED,'接続は、すでに消えた'],[9.8,11.4,GREEN,'接続あり']]);
  const gp=seg(u,4.6,5.2)*(1-seg(u,8.6,9));txt('食い違い',(dsL(BX0,BX1,seg(5.6,.9,11.4))+dsL(BX0,BX1,seg(8.2,.9,11.4)))/2,598,26,GOLD,{w:900,a:gp});
  pill('網が返した値を機器が読み、その値でタイマを動かす',640,676,GREEN,{a:seg(u,9.4,10),size:26})},'cool');
cap(.5,4.4,'通信がない間、網のタイマが進む。切れると、網の側では接続が消える。');
cap(4.6,8.6,'機器は気づかない。つながっているつもりで、送り続ける。');
cap(8.8,11.9,'自分で確かめ、再接続の条件を満たしたら、つなぎ直す。');
ev(1.6,'tick');ev(3.8,'no');ev(4.4,'tick');ev(7.4,'tick');ev(8.6,'no');ev(9.8,'ok');ev(11.1,'ok');

// ===== 10 終 =====
scene(14,'',TAGI,(u,d,t)=>{endcard(u,t,'用途から入り、約束から決める。','IoTの回線設計：省電力・到達性・運び方')},'bright');
cap(.8,6.5,'何を犠牲にして電力を稼ぐのか。呼べることは約束か。先に決める。');cap(7,12.8,'網が返した値を読み、運び方は用途から選び、接続は機器が自分で確かめる。');ev(2,'big');
