const TAGP=['IDLE AND PAGING',BLUE];
// ---------- 台本内の小さな部品（ip 接頭辞）----------
const ipL=(a,b,k)=>a+(b-a)*k;
function ipNote(a=1,s='図は説明用のイメージ'){txt(s,1244,700,14,DIM,{al:'right',w:700,a})}
function ipBox(px,py,w,h,col,name,sub,a=1,hl=0){rr(px-w/2,py-h/2,w,h,14,{fill:'rgba(8,16,30,.96)',stroke:col,lw:hl?4:2.5,a,glow:hl?col:null});txt(name,px,py-(sub?12:0),24,INK,{w:900,a});if(sub)txt(sub,px,py+19,17,col===DIM?DIM:col,{w:700,a})}
function ipPh(px,py,s,a=1,o={}){rr(px-22*s,py-38*s,44*s,76*s,8*s,{fill:'rgba(8,16,30,.96)',stroke:o.col||INK,lw:2.5,a,glow:o.glow});rr(px-17*s,py-29*s,34*s,50*s,3*s,{fill:o.on?'rgba(143,211,166,.35)':'rgba(92,195,199,.1)',a});circ(px,py+30*s,3*s,DIM,{a})}
function ipRing(px,py,p,col,a=1,R=72){if(p>0&&p<1)circ(px,py,10+p*R,col,{stroke:1,lw:2.5,a:(1-p)*.8*a})}
function ipPin(px,py,col,a=1,s=1){x.save();x.globalAlpha*=a;x.fillStyle=col;x.shadowColor=col;x.shadowBlur=14;x.beginPath();x.arc(px,py-30*s,13*s,Math.PI*.78,Math.PI*2.22);x.lineTo(px,py);x.closePath();x.fill();x.restore();circ(px,py-30*s,5*s,'#0b1220',{a})}
// 蜂の巣の地図（基地局のセル）。m={x0,y0,r,w,cols,rows}
function ipMap(x0,y0,r,cols,rows){return{x0,y0,r,w:r*Math.sqrt(3),cols,rows}}
function ipXY(m,i,j){return[m.x0+(i+(j&1)*.5)*m.w,m.y0+j*m.r*1.5]}
function ipNb(i,j,k){const o=j&1;return[[i+1,j],[i+o,j+1],[i+o-1,j+1],[i-1,j],[i+o-1,j-1],[i+o,j-1]][k]}
function ipHexP(cx,cy,r){x.beginPath();for(let k=0;k<6;k++){const q=(60*k-30)*Math.PI/180;k?x.lineTo(cx+r*Math.cos(q),cy+r*Math.sin(q)):x.moveTo(cx+r*Math.cos(q),cy+r*Math.sin(q))}x.closePath()}
function ipBase(m,a=1){x.save();x.globalAlpha*=a;x.strokeStyle='rgba(147,160,181,.32)';x.lineWidth=1.5;for(let j=0;j<m.rows;j++)for(let i=0;i<m.cols;i++){const c=ipXY(m,i,j);ipHexP(c[0],c[1],m.r);x.stroke()}x.restore();for(let j=0;j<m.rows;j++)for(let i=0;i<m.cols;i++){const c=ipXY(m,i,j);circ(c[0],c[1],3.5,GOLD,{a:a*.7})}}
function ipCellFill(m,i,j,col,a){const c=ipXY(m,i,j);x.save();x.globalAlpha*=a;x.fillStyle=col;ipHexP(c[0],c[1],m.r-1);x.fill();x.restore()}
// 一覧（TAI list）の範囲。inf(i,j) が真のセルを塗り、外周に線を引く
function ipReg(m,inf,col,a,o={}){if(a<=.01)return;const A0=x.globalAlpha;
  x.save();x.globalAlpha=A0*a*(o.fa??.17);x.fillStyle=col;for(let j=0;j<m.rows;j++)for(let i=0;i<m.cols;i++)if(inf(i,j)){const c=ipXY(m,i,j);ipHexP(c[0],c[1],m.r-1);x.fill()}x.restore();
  x.save();x.globalAlpha=A0*a;x.strokeStyle=col;x.lineWidth=o.lw||4;x.lineCap='round';if(o.glow){x.shadowColor=col;x.shadowBlur=12}x.beginPath();
  for(let j=0;j<m.rows;j++)for(let i=0;i<m.cols;i++)if(inf(i,j)){const c=ipXY(m,i,j);for(let k=0;k<6;k++){const n=ipNb(i,j,k),ins=n[0]>=0&&n[0]<m.cols&&n[1]>=0&&n[1]<m.rows&&inf(n[0],n[1]);if(!ins){const a1=(60*k-30)*Math.PI/180,a2=(60*k+30)*Math.PI/180;x.moveTo(c[0]+m.r*Math.cos(a1),c[1]+m.r*Math.sin(a1));x.lineTo(c[0]+m.r*Math.cos(a2),c[1]+m.r*Math.sin(a2))}}}
  x.stroke();x.restore()}
const ipIn=S=>(i,j)=>!!S[j]&&S[j].includes(i);
function ipCells(m,inf){const r=[];for(let j=0;j<m.rows;j++)for(let i=0;i<m.cols;i++)if(inf(i,j))r.push([i,j]);return r}
function ipWave(cx,cy,p,col,a=1,R=64){if(p>0&&p<1)circ(cx,cy,10+p*R,col,{stroke:1,lw:2.5,a:(1-p)*.85*a})}
// 縄（つながり）。g：伸びた割合、c：真ん中で切れて縮んだ割合
function ipTube(xa,xb,y,col,a=1,t=0,fl=0,h=18){if(xb-xa<3)return;rr(xa,y-h/2,xb-xa,h,h/2,{fill:col,a:a*.18});rr(xa,y-h/2,xb-xa,h,h/2,{stroke:col,lw:2.5,a,glow:col,blur:10});if(fl){const n=Math.max(1,Math.round((xb-xa)/70));for(let i=0;i<n;i++){const p=((t*fl)+i/n)%1;circ(xa+8+p*(xb-xa-16),y,fl>.5?6:4,INK,{a:a*.9,glow:col})}}}
function ipRope(x1,x2,y,col,g,c,a,t,fl){if(g<=0)return;const L=x2-x1,xe=x1+L*g;if(c<=0)ipTube(x1,xe,y,col,a,t,fl);else{const h=L/2*(1-c),b=a*(1-seg(c,.6,1));if(h>3&&b>0){ipTube(x1,x1+h,y,col,b,t,0);ipTube(x2-h,x2,y,col,b,t,0)}}}
// 台帳（MME の居場所の台帳）。wr：書き込み、st：判子
function ipLedger(px,py,a,wr,st,idle){rr(px-150,py-135,300,270,16,{fill:'rgba(8,16,30,.96)',stroke:BLUE,lw:3,a,glow:BLUE,blur:12});
  txt('居場所の台帳',px,py-102,28,INK,{w:900,a});txt('管理役（MME）',px,py-70,19,BLUE,{w:900,a});
  rr(px-130,py-40,260,76,10,{stroke:DIM,lw:2,a,dash:[6,6]});ipPh(px-100,py-2,.5,a,{});
  if(wr>0){line(px-66,py-2,px-66+80*wr,py-2,GOLD,5,{a,glow:GOLD});if(wr<1)circ(px-66+80*wr,py-2,6,'#fff',{a,glow:GOLD})}
  if(st>0){x.save();x.translate(px+78,py-2);x.rotate(-.2);const s=ipL(1.9,1,out(st));x.scale(s,s);x.globalAlpha*=a*Math.min(1,st*3);circ(0,0,32,GREEN,{stroke:1,lw:4,glow:GREEN});txt('登録',0,1,24,GREEN,{w:900});x.restore();txt('EMM',px+78,py+54,15,DIM,{w:700,a:a*st})}
  if(idle>0){ipPin(px-126,py+100,GOLD,a*idle,.7);txt('だいたいの場所も覚えている',px-106,py+94,18,INK,{al:'left',w:700,a:a*idle})}}
const IPA={0:[1,2,3],1:[0,1,2,3],2:[1,2,3]},IPB={0:[3,4,5,6],1:[3,4,5,6,7],2:[4,5,6]};
const IPM4=ipMap(130,268,50,9,4),IPLED=[1025,380];

// ===== 1 題 =====
scene(6,'',TAGP,(u,d,t)=>{bgPlant(t);const a=seg(u,.4,1.2);ipPh(640,520,1.6,a*.8);for(let i=0;i<3;i++)ipRing(640,500,((t*.4)+i/3)%1,BLUE,a);txt('zzz',690,470,34,DIM,{w:900,a:a*(.5+.5*Math.sin(t*3))});title('待ち受けと呼び出し','眠っている端末を、どう見つけるか',a,{y:250,size:76})},'deep');
cap(.5,4.6,'使っていない端末は、眠っている。着信があったとき、網はどうやって、端末を見つけるのだろう。');ev(.6,'ding');

// ===== 2 入口：眠るスマホに着信 =====
scene(9,'入口 ＝ 眠るスマホに、着信',TAGP,(u,d,t)=>{bgPlant(t);
  const m=ipMap(470,262,46,8,4),a=out(seg(u,.3,1)),P=ipXY(m,5,2);
  ipBase(m,a);
  // 網はどこにいるか知らない：セルがあちこちで点滅する
  for(let n=0;n<14;n++){const ts=2.3+n*.2,f=seg(u,ts,ts+.1)*(1-seg(u,ts+.1,ts+.42));if(f>0)ipCellFill(m,(n*5+3)%8,(n*3+1)%4,GOLD,.5*f)}
  // 覚えている範囲
  const R2=[[5,2]];for(let k=0;k<6;k++)R2.push(ipNb(5,2,k));const inR=(i,j)=>R2.some(c=>c[0]===i&&c[1]===j);
  ipReg(m,inR,BLUE,seg(u,5.6,6.4),{glow:1});
  ipBox(200,390,220,96,BLUE,'網','居場所の台帳',a,u>1.5&&u<5.4);
  ipPh(P[0],P[1],.9,a,{});txt('zzz',P[0]+36,P[1]-44,28,DIM,{w:900,a:a*(.5+.5*Math.sin(t*3))});
  if(u>1.4&&u<3){for(let i=0;i<2;i++)ipRing(200,390,((u-1.4)*.8+i*.5)%1,GOLD,1,90)}
  pill('着信！',200,318,GOLD,{a:win(u,1.4,4.8,.3),size:24});
  pill('どの基地局の近くか、分からない',790,192,GOLD,{a:win(u,2.4,5.4,.3),size:22});
  pill('覚えているのは、このあたり',790,566,BLUE,{a:seg(u,6.4,7),size:22})},'warm');
cap(.5,5.2,'ポケットで眠るスマホに、着信。網は、どの基地局の近くかまでは、知らない。');
cap(5.5,8.6,'覚えているのは、だいたいの範囲だけ。まず、そこを探す。');ev(1.4,'ding');ev(2.3,'tick');ev(5.6,'ok');

// ===== 3 登録とつながり =====
scene(13,'登録とつながり ＝ 別のこと',TAGP,(u,d,t)=>{bgPlant(t);
  const S=[0,3.4,7,10.2],st=u<S[1]?0:u<S[2]?1:u<S[3]?2:3;
  const NM=['電源を入れた直後','登録の手続きの最中','通信中','待ち受け中'],SB=['網は、端末を知らない','つながってはいる。登録は、まだ','登録も、つながりも、そろっている','つながりは切れた。登録は残る'];
  const sa=st?seg(u,S[st],S[st]+.45):seg(u,.3,.8);
  txt(NM[st],640,200,36,GOLD,{w:900,a:sa,glow:GOLD});txt(SB[st],640,246,24,INK,{w:700,a:sa});
  const g1=seg(u,3.6,4.4),g2=seg(u,4.4,5.2),cut=seg(u,10.2,11.2),flow=u>7?.6:.35;
  const on=st===1||st===2,wr=seg(u,5.2,7),stp=seg(u,7,7.4);
  ipPh(190,430,1.9,1,{on,glow:on?GREEN:null,col:on?GREEN:INK});if(st===3)txt('zzz',262,350,34,INK,{w:900,a:.4+.4*Math.sin(t*3)});
  ipBox(620,430,150,76,TEAL,'基地局','',1,on&&u<5.2);
  ipRope(240,545,430,TEAL,g1,cut,1,t,flow);ipRope(695,870,430,TEAL,g2,cut,1,t,flow);
  if(cut>0&&cut<.8){ipRing(392,430,cut/.8,RED,1,50);ipRing(782,430,cut/.8,RED,1,50)}
  const la=seg(u,4.6,5.2)*(1-seg(u,10.4,11));txt('つながり',392,380,30,TEAL,{w:900,a:la});txt('ECM',392,350,15,DIM,{w:700,a:la});
  // 通信中：大きな粒が行き来する
  if(st===2)for(let i=0;i<6;i++){const p=((t*.5)+i/6)%1;circ(ipL(250,860,p),430-16,5,GOLD,{a:.9,glow:GOLD})}
  ipLedger(1020,430,1,wr,stp,seg(u,11.4,12));
  if(wr>0&&wr<1)pill('書き込み中…',1020,596,GOLD,{a:1,size:19});
  // いま何段目か
  const TX=[250,510,770,1030];for(let i=0;i<3;i++)line(TX[i]+16,640,TX[i+1]-16,640,i<st?TEAL:DIM,2.5,{a:.6});
  TX.forEach((tx,i)=>{const cur=i===st,done=i<st;circ(tx,640,14,cur?GOLD:(done?TEAL:'#2a3447'),{glow:cur?GOLD:null});txt(String(i+1),tx,641,15,cur||done?'#0b1220':DIM,{w:900});txt(NM[i],tx,678,19,cur?INK:DIM,{w:700})});
  pill('登録されていても、つながっているとは限らない',640,594,GOLD,{a:seg(u,11.6,12.2),size:21,fill:'rgba(6,12,24,.97)'})},'warm');
cap(.5,6.8,'電源直後は、どちらもない。登録の手続き（Attach）中は、つながりだけがある。');
cap(7.1,10,'通信中は、登録も、つながりも、そろっている。');
cap(10.3,12.8,'待ち受けでは、つながりだけ切れる。登録は、管理役（MME）の台帳に残る。');ev(3.6,'tick');ev(4.4,'tick');ev(7,'press');ev(10.2,'no');ev(11.7,'ok');

// ===== 4 一覧の中は黙って、外に出たら知らせる =====
scene(12,'一覧の中は黙って、外に出たら知らせる',TAGP,(u,d,t)=>{bgPlant(t);
  const m=IPM4,a=out(seg(u,.3,1)),sw=seg(u,6.9,7.6),aA=a*(1-sw),aB=a*sw;
  ipBase(m,a);ipReg(m,ipIn(IPB),TEAL,aB,{glow:1});ipReg(m,ipIn(IPA),BLUE,aA,{glow:1});
  txt('居場所の一覧（TAI list）',303,192,25,BLUE,{w:900,a:aA});txt('新しい一覧',563,192,25,TEAL,{w:900,a:aB});
  ipBox(IPLED[0]+85,IPLED[1],180,96,BLUE,'管理役','MME',a,u>5.9&&u<6.6);
  const py=343,px=u<8.2?ipL(173,500,seg(u,1.4,4.6)):ipL(500,780,seg(u,8.2,11.4));
  line(173,py,px,py,'rgba(245,241,227,.28)',3,{dash:[2,9],a});
  ipPh(px,py,.75,a,{col:GREEN,glow:GREEN,on:1});
  const q1=win(u,1.8,4.2,.3)+win(u,8.6,11.2,.3);if(q1>0)pill('何も送らない',px,py-68,GREEN,{a:Math.min(1,q1),size:20});
  if(u>4.4&&u<5.3)ipRing(px,py,(u-4.4)/.9,RED,1,70);pill('一覧の外！',px,py+74,RED,{a:win(u,4.4,5.8,.2),size:20});
  if(u>4.6&&u<6.1)packet([[500,343],[IPLED[0]-10,IPLED[1]]],seg(u,4.6,6.1),'TAU',RED);
  if(u>6.1&&u<7.6)packet([[IPLED[0]-10,IPLED[1]],[500,343]],seg(u,6.1,7.6),'新しい一覧',GREEN);
  pill('一覧の外に出たときだけ、位置を知らせる',640,610,GOLD,{a:seg(u,9,9.6),size:22})},'road');
cap(.5,4.6,'網は、端末に「このあたりなら大丈夫」という一覧（TAI list）を渡す。');
cap(4.8,11.5,'一覧の外へ出たときだけ、位置の更新（TAU）を送って、新しい一覧をもらう。');ev(1.5,'tick');ev(4.4,'no');ev(4.6,'whoosh');ev(6.1,'ping');ev(7.2,'ok');

// ===== 5 一覧の大きさ：同じ道を歩いても =====
const IPL5=ipMap(75,262,38,8,4),IPR5=ipMap(690,262,38,8,4);
scene(13,'一覧の大きさ ＝ 同じ道を歩いても、ちがう',TAGP,(u,d,t)=>{bgPlant(t);
  const a=out(seg(u,.3,1)),f=seg(u,1.5,7);
  const M=[[IPL5,i=>(i/2)|0,4,'小さな一覧',[2,4,6],3],[IPR5,i=>(i/4)|0,2,'大きな一覧',[4],1]];
  M.forEach(q=>{const m=q[0],idf=q[1],n=q[2],bd=q[4],last=q[5];
    ipBase(m,a);for(let id=0;id<n;id++)ipReg(m,(i,j)=>idf(i)===id,id%2?TEAL:BLUE,a,{lw:3.5});
    txt(q[3],m.x0+3.75*m.w,192,28,INK,{w:900,a});
    const sx=m.x0+.5*m.w,py=m.y0+m.r*1.5,px=sx+f*7*m.w;
    line(sx,py,px,py,'rgba(245,241,227,.3)',3,{dash:[2,9],a});
    // 境目をまたぐたびに、位置の更新
    let cnt=0;bd.forEach(b=>{const tt=1.5+5.5*((b-.5)/7),bx=m.x0+b*m.w;if(u>=tt){cnt++;const k=seg(u,tt,tt+.9);ipRing(bx,py,k,RED,1,60);if(k<.6)pill('TAU',bx,py-60,RED,{a:1-k,size:17});const s=out(seg(u,tt,tt+.35));rr(m.x0+140+(cnt-1)*38,508,28,28,6,{fill:RED,a:s,glow:RED,blur:10})}});
    ipPh(px,py,.62,a,{col:GREEN,glow:GREEN,on:1});
    txt('位置の更新',m.x0,522,22,RED,{al:'left',w:900,a});txt('呼ぶ基地局',m.x0,582,22,BLUE,{al:'left',w:900,a});
    // 着信：いまの一覧の基地局が、すべて呼ぶ
    const cells=ipCells(m,(i,j)=>idf(i)===last);
    pill('着信',px,py-58,GOLD,{a:win(u,7.4,9,.25),size:20});
    if(u>7.8&&u<11.8){cells.forEach((c,k)=>{const xy=ipXY(m,c[0],c[1]);ipWave(xy[0],xy[1],((u-7.8)*.75+(k%4)*.25)%1,BLUE,1-seg(u,11.4,11.8),m.r*1.7)})}
    const nb=Math.floor(seg(u,7.8,9.6)*cells.length);for(let k=0;k<nb;k++)rr(m.x0+140+k*17,570,13,26,3,{fill:BLUE,a:.9})});
  pill('どこまでを一覧にするか。ここが設計の勝負どころ',640,650,GOLD,{a:seg(u,10.4,11),size:22});ipNote(seg(u,1.4,2))},'road');
cap(.5,7.2,'同じ道を歩いても、一覧が小さいと位置の更新が多く、大きいと少ない。');
cap(7.5,12.5,'そのかわり、着信のときに呼ぶ基地局は、大きい一覧ほど多くなる。');ev(2.5,'tick');ev(4.1,'tick');ev(5.7,'tick');ev(7.5,'whoosh');ev(10.4,'ok');

// ===== 6 周期タイマー =====
scene(7,'周期タイマー ＝ 動かなくても、時間が来たら',TAGP,(u,d,t)=>{bgPlant(t);
  const a=out(seg(u,.3,.9)),cx=330,cy=450,R=132,PH=[[.7,2.2],[2.4,3.9],[4.1,5.6]];
  ipPh(cx,cy,2.0,a,{});txt('zzz',cx+50,cy-104,28,DIM,{w:900,a:a*(.5+.5*Math.sin(t*3))});
  circ(cx,cy,R,DIM,{stroke:1,lw:8,a:a*.4});
  const k=PH.findIndex(p=>u<p[1]);const kk=k<0?2:k,pr=seg(u,PH[kk][0],PH[kk][1]);
  x.save();x.globalAlpha=a;x.strokeStyle=TEAL;x.lineWidth=9;x.lineCap='round';x.shadowColor=TEAL;x.shadowBlur=14;x.beginPath();x.arc(cx,cy,R,-Math.PI/2,-Math.PI/2+pr*Math.PI*2);x.stroke();x.restore();
  txt('周期タイマー',cx,cy-R-38,30,TEAL,{w:900,a});txt('T3412',cx,cy+R+34,20,DIM,{w:700,a});
  rr(840,290,300,300,16,{fill:'rgba(8,16,30,.96)',stroke:BLUE,lw:3,a,glow:BLUE,blur:12});txt('管理役（MME）の台帳',990,322,22,INK,{w:900,a});
  PH.forEach((p,i)=>{const ry=392+i*68;rr(860,ry-26,260,52,10,{stroke:DIM,lw:2,a});txt('生きています',880,ry,22,INK,{al:'left',w:700,a:a*seg(u,p[1]+.5,p[1]+.9)});check(1088,ry,22,GREEN,seg(u,p[1]+.5,p[1]+.9));
    if(u>p[1]&&u<p[1]+.7)packet([[cx+66,cy],[850,ry]],seg(u,p[1],p[1]+.7),'生きてる',TEAL);if(u>p[1]&&u<p[1]+.7)ipRing(cx,cy,seg(u,p[1],p[1]+.7),TEAL,1,90)});
  pill('動かなくても、時間が来たら知らせる',640,650,GOLD,{a:seg(u,5.4,6),size:22});ipNote(seg(u,1,1.6),'時間の長さは説明用のイメージ')},'cool');
cap(.5,4.2,'もう1つの更新のきっかけ。動かなくても、時間が来れば「生きています」と知らせる。');
cap(4.4,6.6,'この時間の値は、網が決める。');ev(2.2,'ping');ev(3.9,'ping');ev(5.6,'ping');

// ===== 7 呼び出し =====
const IPL7={0:[4,5,6],1:[3,4,5,6],2:[4,5,6]},IPM7=ipMap(330,335,36,9,4);
scene(14,'呼び出し ＝ 眠っている端末を、起こす',TAGP,(u,d,t)=>{bgPlant(t);
  const m=IPM7,a=out(seg(u,.3,1)),MM=[640,225],SG=[230,225],PH=ipXY(m,5,2),awake=u>9.8;
  ipBase(m,a);const inL=ipIn(IPL7);ipReg(m,inL,BLUE,a*seg(u,.6,1.4),{glow:1});
  ipBox(SG[0],SG[1],160,76,GOLD,'S-GW','中継の装置',a,u>2.6&&u<5);ipBox(MM[0],MM[1],150,76,BLUE,'MME','管理役',a,u>5.8&&u<8.2);
  // S-GW に荷物が溜まる
  for(let i=0;i<4;i++){const k=out(seg(u,2.6+i*.5,3.1+i*.5));rr(SG[0]-22,296+i*28,44,22,4,{fill:GOLD2,stroke:GOLD,lw:2,a:k*a,glow:GOLD,blur:6})}
  txt('溜めておく',SG[0],424,22,GOLD,{w:900,a:seg(u,3.6,4.2)});
  if(u>1&&u<2.6)packet([[40,225],[SG[0]-80,225]],seg(u,1,2.6),'着信',GOLD);
  if(u>4.4&&u<6)packet([[SG[0]+80,225],[MM[0]-75,225]],seg(u,4.4,6),'届いたよ',BLUE);
  const cells=ipCells(m,inL),fan=seg(u,6.6,8.2);
  cells.forEach(c=>{const xy=ipXY(m,c[0],c[1]);line(MM[0],MM[1]+38,xy[0],xy[1],BLUE,1.5,{a:.3*seg(u,6.6,7),dash:[3,6]});if(fan>0&&fan<1){const q=[ipL(MM[0],xy[0],ease(fan)),ipL(MM[1]+38,xy[1],ease(fan))];circ(q[0],q[1],5,BLUE,{glow:BLUE,blur:12})}});
  pill('端末の名前で、一斉に呼ぶ',960,225,BLUE,{a:seg(u,7,7.6),size:20});
  if(u>8.2&&u<11.8)cells.forEach((c,k)=>{const xy=ipXY(m,c[0],c[1]);ipWave(xy[0],xy[1],((u-8.2)*.75+(k%3)/3)%1,BLUE,1-seg(u,11.4,11.8),70)});
  ipPh(PH[0],PH[1],.8,1,{on:awake,col:awake?GREEN:INK,glow:awake?GREEN:null});if(!awake)txt('zzz',PH[0]+32,PH[1]-42,26,INK,{w:900,a:.4+.4*Math.sin(t*3)});else ipRing(PH[0],PH[1],((u-9.8)*1.2)%1,GREEN,1,50);
  if(u>10.8&&u<12.3)packet([[PH[0],PH[1]],[MM[0],MM[1]+40]],seg(u,10.8,12.3),'応えた',GREEN);
  const out_=seg(u,8.4,9);arrow(1030,443,905,443,DIM,{a:out_});txt('一覧の外は',1110,425,24,DIM,{w:700,a:out_});txt('呼ばれない',1110,458,24,DIM,{w:700,a:out_});
  pill('一覧の中の基地局が、一斉に呼ぶ',640,590,BLUE,{a:seg(u,8.6,9.2)*(1-seg(u,12.4,12.8)),size:21});
  pill('目を覚まして、つながる状態へ',640,590,GREEN,{a:seg(u,12.6,13.2),size:21})},'tense');
cap(.5,6.2,'着信データは、中継の装置（S-GW）に溜められ、管理役（MME）に知らされる。');
cap(6.5,11.3,'店内の呼び出し放送のように、一覧の中の基地局が一斉に呼ぶ（ページング）。');
cap(11.5,13.8,'端末は目を覚まして、応える。');ev(1,'whoosh');ev(2.6,'thud');ev(4.4,'whoosh');ev(6.6,'whoosh');ev(8.2,'alarm');ev(9.8,'wake');ev(12.6,'ok');

// ===== 8 眠る時間 =====
const IP8={X0:250,W:960,Y:[222,372,522],CALL:430};
function ipBat(px,py,lv,a=1){const c=lv>.5?GREEN:lv>.3?GOLD:RED;rr(px,py,104,26,6,{stroke:DIM,lw:2.5,a});rr(px+104,py+8,6,10,2,{fill:DIM,a});rr(px+4,py+4,96*Math.max(.03,lv),18,3,{fill:c,a,glow:c,blur:8})}
scene(14,'眠る時間 ＝ 電池と、届くことの交換',TAGP,(u,d,t)=>{bgPlant(t);
  const X0=IP8.X0,W=IP8.W,Y=IP8.Y,CX=X0+IP8.CALL,k=seg(u,1.2,11),PX=X0+k*W,rel=PX-X0;
  const LN=[['時々起きる','DRX',GREEN,'呼び出しの機会だけ起きて聞く'],['まとめて起きる','eDRX',TEAL,'間隔を長くする。呼べるのは窓の間だけ'],['ぐっすり眠る','PSM',GOLD,'一定時間のあと、受信を止める']];
  const tD=[];for(let n=0;n<24;n++)tD.push([20+n*40,10]);
  const tE=[];[30,540].forEach(b=>{for(let q=0;q<4;q++)tE.push([b+14+q*34,12])});
  const tP=[];for(let q=0;q<4;q++)tP.push([16+q*34,12]);tP.push([820,40]);
  const TT=[tD,tE,tP];
  LN.forEach((l,i)=>{const y=Y[i],a=out(seg(u,.3+i*.35,.9+i*.35)),col=l[2];
    txt(l[0],30,y+14,26,col,{al:'left',w:900,a});txt(l[1],30,y+44,18,DIM,{al:'left',w:700,a});
    rr(X0,y,W,44,8,{fill:'rgba(8,16,30,.94)',stroke:DIM,lw:2,a});txt(l[3],X0,y-16,19,INK,{al:'left',w:700,a:a*seg(u,1.4+i*.2,2+i*.2)});
    if(i===1)[30,540].forEach(b=>rr(X0+b,y+2,150,40,6,{stroke:col,lw:2,a:a*.7,dash:[5,4]}));
    if(i===2)for(let q=0;q<10;q++)line(X0+150+q*68,y+42,X0+180+q*68,y+2,'rgba(240,117,106,.5)',2,{a:a*.45});
    let used=0;TT[i].forEach(b=>{const lit=rel>=b[0]&&rel<=b[0]+b[1];if(rel>b[0]+b[1])used+=(i===2&&b[1]===40)?2:1;rr(X0+b[0],y+4,b[1],36,4,{fill:col,a:lit?.95:.45*a,glow:lit?col:null})});
    ipBat(30,y+66,1-used*.03-.05*k,a);
    if(i===2)txt('次の TAU',X0+840,y-16,18,GOLD,{w:900,a:a*seg(u,1.6,2.2)})});
  line(PX,Y[0]-6,PX,Y[2]+50,INK,2.5,{a:seg(u,1.1,1.4)*.9,glow:INK});
  // 着信
  const call=rel>=IP8.CALL;if(call){const ck=seg(u,5.4,5.9);line(CX,196,CX,Y[2]+56,GOLD,2.5,{dash:[8,6],a:.8});pill('着信',CX,176,GOLD,{a:ck,size:22,fill:'rgba(6,12,24,.97)'});ipRing(CX,Y[0]+22,seg(u,5.5,6.4),GOLD,1,50)}
  // DRX：すぐ応える
  if(call){const y=Y[0],e=X0+460,r=rel>=460;line(CX,y+56,Math.min(PX,e),y+56,GOLD,3,{a:1});if(r){check(e+4,y-6,18,GREEN,1);txt('すぐ応える',e+30,y+78,22,GREEN,{al:'left',w:900})}}
  // eDRX：窓まで待つ
  if(call){const y=Y[1],e=X0+540,r=rel>=540;line(CX,y+56,Math.min(PX,e),y+56,GOLD,3,{a:1});txt('窓が開くまで待つ',(CX+e)/2,y+84,21,GOLD,{w:900,a:1-seg(rel,540,560)});if(r){check(e+4,y-6,18,GREEN,1);txt('応えた',e+30,y+84,22,GREEN,{al:'left',w:900,a:seg(rel,540,560)})}}
  // PSM：呼べない
  if(call){const y=Y[2],e=X0+820;line(CX,y+56,Math.min(PX,e),y+56,RED,3,{a:1,dash:[8,6]});txt('×',CX,y+22,40,RED,{w:900,a:seg(u,5.5,5.9)});txt('届かない',CX+34,y-16,22,RED,{al:'left',w:900,a:seg(u,5.7,6.3)});txt('次に起きるまで、呼べない',(CX+e)/2+20,y+84,21,RED,{w:900,a:seg(rel,500,560)})}
  pill('電池を長くもたせるほど、呼べない時間も長くなる',640,660,GOLD,{a:seg(u,11.4,12),size:21});ipNote(seg(u,1.2,1.8))},'deep');
cap(.5,5.4,'待ち受けの端末は、ずっと聞いてはいない。決まった機会にだけ起きて聞く（DRX）。');
cap(5.7,10.3,'そこへ着信。間隔を長くする（eDRX）ほど電池は持つが、待ち時間が延びる。');
cap(10.6,13.8,'ぐっすり眠る（PSM）と、届かない。登録されたままでも、呼べない。');ev(1.2,'tick');ev(5.6,'ding');ev(5.8,'no');ev(6.6,'ok');ev(7.4,'ok');ev(9.7,'tick');

// ===== 9 着信しない：台帳が古いとき =====
scene(12,'着信しない ＝ 台帳が、古いままのとき',TAGP,(u,d,t)=>{bgPlant(t);
  const m=IPM4,a=out(seg(u,.3,1)),sw=seg(u,9,9.9),aA=a*(1-sw),aB=a*sw,LED=[IPLED[0]+85,IPLED[1]];
  ipBase(m,a);ipReg(m,ipIn(IPB),TEAL,aB,{glow:1});ipReg(m,ipIn(IPA),BLUE,aA,{glow:1});
  ipBox(LED[0],LED[1],180,96,BLUE,'台帳','MME',a,(u>4&&u<4.8)||(u>8.9&&u<9.7)||(u>10&&u<10.8));
  // 本物の端末：一覧の外へ歩き、そこで眠る
  const sx=346.5,ex=693,pxr=ipL(sx,ex,ease(seg(u,1.2,3.4))),py=343,awake=u>10.8;
  // 台帳の「ピン」：更新が届くまで、古い場所に残る
  const pinx=ipL(sx,ex,ease(seg(u,9,9.9)));
  line(sx,py,pxr,py,'rgba(245,241,227,.28)',3,{dash:[2,9],a});
  ipPin(pinx,py-34,GOLD,a,1);pill('台帳では、ここ',pinx,py-100,GOLD,{a:a*seg(u,.8,1.4)*(1-seg(u,9.9,10.4)),size:19});
  ipPh(pxr,py+4,.75,a,{col:awake?GREEN:INK,glow:awake?GREEN:null,on:awake});
  if(u>3.4&&!awake)txt('zzz',pxr+36,py+34,26,INK,{w:900,a:.4+.4*Math.sin(t*3)});
  // 位置の更新が遅れる：途中で届かない
  const lp=seg(u,2.1,3.6);if(lp>0&&lp<1){const qx=ipL(476,820,ease(lp)),qy=ipL(343,372,ease(lp)),al=1-seg(lp,.7,1);circ(qx,qy,9,RED,{a:al,glow:RED,blur:20});pill('TAU',qx,qy-32,RED,{a:al,size:17})}
  if(u>3.5&&u<5.2){txt('×',820,372,54,RED,{w:900,a:win(u,3.5,5.2,.3)});pill('更新が遅れた',820,436,RED,{a:win(u,3.5,5.2,.3),size:19})}
  // 着信：台帳の範囲にだけ呼び出しが広がる
  pill('着信',LED[0],LED[1]-78,GOLD,{a:win(u,4.1,5.2,.25),size:22});
  const wA=ipCells(m,ipIn(IPA)),wB=ipCells(m,ipIn(IPB));
  if(u>4.6&&u<7.2)wA.forEach((c,k)=>{const xy=ipXY(m,c[0],c[1]);ipWave(xy[0],xy[1],((u-4.6)*.8+(k%3)/3)%1,BLUE,1-seg(u,6.8,7.2),75)});
  pill('呼ぶのは、台帳の範囲だけ',640,196,BLUE,{a:win(u,5,7.4,.3),size:20});
  pill('応答なし',pxr,py+76,RED,{a:win(u,6.2,8,.3),size:20});
  banner('着信しない',RED,win(u,6.8,8.2,.3),620,32);
  // 更新が届いて、台帳が直る
  if(u>8&&u<9.1)packet([[pxr,py],[LED[0],LED[1]]],seg(u,8,9.1),'位置の更新',GREEN);
  pill('台帳が直った',pinx,py-100,GREEN,{a:win(u,9.9,11,.3),size:19});
  // 2 度目の着信
  pill('着信',LED[0],LED[1]-78,GOLD,{a:win(u,10,10.9,.25),size:22});
  if(u>10.2&&u<12)wB.forEach((c,k)=>{const xy=ipXY(m,c[0],c[1]);ipWave(xy[0],xy[1],((u-10.2)*.8+(k%3)/3)%1,TEAL,1-seg(u,11.6,12),75)});
  if(awake){ipRing(pxr,py,((u-10.8)*1.2)%1,GREEN,1,50);check(pxr+40,py-52,24,GREEN,1)}
  banner('着信が届く',GREEN,seg(u,11,11.5),620,32);ipNote(seg(u,1,1.6))},'tense');
cap(.5,4,'端末が一覧の外へ出たのに、位置の更新が遅れた。台帳は、古いままだ。');
cap(4.2,8,'呼び出しは、台帳の範囲にしか届かない。端末のいない基地局だけが呼ぶ。');
cap(8.3,11.8,'更新が届けば、台帳が直って、呼び出しが届く。「着信しない」の典型的な原因だ。');ev(2.1,'whoosh');ev(3.5,'no');ev(4.1,'ding');ev(4.6,'alarm');ev(6.8,'no');ev(8,'whoosh');ev(9.4,'ok');ev(10.2,'alarm');ev(10.8,'wake');ev(11.1,'ok');

// ===== 10 取りちがえやすいところ（まとめ）=====
scene(8,'取りちがえやすいところ',TAGP,(u,d,t)=>{bgPlant(t);
  const R=[['「登録」と「つながり」は、別','待ち受け中も、登録は残る',BLUE],['位置の更新（TAU）は、登録しなおしではない','登録されたまま、位置と一覧が変わる',GOLD],['「着信しない」の典型は、位置が古いこと','更新が遅れると、呼び出しが空振りする',RED]];
  R.forEach((r,i)=>{const a=out(seg(u,.5+i*1.7,1.2+i*1.7)),y=190+i*128,cy=y+54;card(130,y,1020,108,r[2],a,0);
    if(i===0){circ(185,cy,24,GREEN,{stroke:1,lw:3.5,a});txt('登',185,cy+1,22,GREEN,{w:900,a});ipTube(216,244,cy,TEAL,a*.7,0,0,12);ipTube(258,286,cy,TEAL,a*.7,0,0,12)}
    if(i===1){ipPin(185,cy+24,DIM,a,.8);arrow(205,cy,244,cy,GOLD,{a,lw:3});ipPin(272,cy+24,GOLD,a,.8)}
    if(i===2){ipPin(185,cy+24,GOLD,a,.8);ipPh(262,cy,.55,a,{});txt('×',224,cy,30,RED,{w:900,a})}
    txt(r[0],310,y+38,28,r[2],{al:'left',w:900,a});txt(r[1],310,y+78,21,INK,{al:'left',w:700,a})});
  txt('登録と、つながりと、居場所は、別々に見る',640,620,27,INK,{w:900,a:seg(u,6,6.8),glow:GOLD})},'bright');
cap(.5,5,'登録とつながりは別。位置の更新は、登録しなおしではない。');
cap(5.3,7.6,'位置が古いと、呼び出しは空振りする。');for(let i=0;i<3;i++)ev(.6+i*1.7,'ok');

// ===== 11 終 =====
scene(14,'',TAGP,(u,d,t)=>{endcard(u,t,'つながる前に、まず呼ぶ。','待ち受けと呼び出し：眠る端末と、居場所の台帳')},'bright');
cap(.8,6.5,'5Gでも、名前は変わるが、居場所の登録と呼び出しの考え方は引き継がれる。');ev(2,'big');
