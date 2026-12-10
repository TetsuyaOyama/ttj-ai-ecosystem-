const TAGR=['REDUNDANCY AND CAPACITY',BLUE];
// ---------- 台本内の小さな部品（cr 接頭辞）----------
const CRC=[BLUE,GREEN,GOLD];
function crNote(a=1){txt('図は説明用のイメージ',1244,702,20,DIM,{al:'right',w:700,a})}
function crX(px,py,s,a=1,lw=7){line(px-s,py-s,px+s,py+s,RED,lw,{a,glow:RED,blur:10});line(px+s,py-s,px-s,py+s,RED,lw,{a,glow:RED,blur:10})}
// 装置の箱（中心指定）。dead=1 で灰色＋赤い×
function crSrv(px,py,w,h,label,col,a=1,dead=0,o={}){const c=dead?DIM:col;rr(px-w/2,py-h/2,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:c,lw:3.4,a,glow:(!dead&&o.glow)?col:null,blur:o.blur||18});
  if(label)txt(label,px+(o.lx||0),py+(o.ly||0),o.size||32,dead?DIM:INK,{w:900,a,al:o.al});if(dead)crX(px+(o.xx||0),py+(o.xy||0),o.xs||18,a)}
// 端末。bars=電波の棒（0〜4）
function crPh(px,py,s,a=1,o={}){const col=o.col||TEAL,bars=o.bars??4;
  rr(px-17*s,py-30*s,34*s,60*s,7*s,{fill:'rgba(8,16,30,.95)',stroke:col,lw:Math.max(1.8,2.8*s),a,glow:o.glow?col:null,blur:12});
  rr(px-12*s,py-23*s,24*s,38*s,3*s,{fill:o.screen||'#10303a',a});
  for(let i=0;i<4;i++){const h=(4+i*4.5)*s;rr(px-10*s+i*6*s,py+11*s-h,3.8*s,h,1,{fill:i<bars?(o.bc||GREEN):'#2a3447',a})}
  circ(px,py+22*s,2.4*s,col,{a})}
// 状態の札（コンテキスト）
function crTok(px,py,a=1,col=GOLD,o={}){const w=o.w||24,h=o.h||18;if(o.hollow){rr(px-w/2,py-h/2,w,h,4,{stroke:col,lw:2,a,dash:[4,3]});return}
  rr(px-w/2,py-h/2,w,h,4,{fill:o.dead?'#555b68':col,a:a*(o.dead?.85:1),glow:o.dead?null:col,blur:8});line(px-w*.25,py,px+w*.25,py,'rgba(27,32,41,.8)',2.4,{a})}
// 札が割れて落ちる。k:0→1
function crBreak(px,py,k,a=1,col=GOLD,o={}){const w=o.w||24,h=o.h||18;if(k<=0){crTok(px,py,a,col,o);return}
  for(const s of[-1,1]){x.save();x.globalAlpha*=a*(1-seg(k,.55,1));x.translate(px+s*w*.25*(1+k*1.4),py+k*k*60);x.rotate(s*k*1.2);x.fillStyle=mix(col,'#555b68',seg(k,0,.35));
    x.beginPath();const xo=s*w*.25,xi=-s*w*.25;x.moveTo(xo,-h/2);x.lineTo(xi,-h/2);x.lineTo(xi*.2,0);x.lineTo(xi,h/2);x.lineTo(xo,h/2);x.closePath();x.fill();x.restore()}}
// 点が線に沿って流れる
function crFlow(pts,t,n,col,a=1,sp=.3,r=6,ph=0){for(let i=0;i<n;i++){const p=((t*sp)+i/n+ph)%1,q=along(pts,p);circ(q[0],q[1],r,col,{glow:col,blur:10,a:a*Math.min(1,p*8,(1-p)*8)})}}
function crArc(px,py,r,frac,col,a=1,lw=5){if(frac<=0)return;x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=lw;x.lineCap='round';x.shadowColor=col;x.shadowBlur=8;x.beginPath();x.arc(px,py,r,-Math.PI/2,-Math.PI/2+Math.PI*2*Math.min(frac,.9999));x.stroke();x.restore()}
function crTag(px,py,col,a=1,s='GUTI'){rr(px-24,py-11,48,22,5,{fill:col,a:a*.95});txt(s,px,py+1,15,'#1B2029',{w:900,a})}

// ---------- MME プール（場面 3・4 で共通）----------
const CRM=[[900,335],[900,462],[900,589]],CRW=[1,.66,.33],CRN=['MME 1','MME 2','MME 3'];
const CRPH=i=>[70,225+i*68],CRTW=[270,540],CRANT=[272,336],CRSEQ=[0,0,1,0,1,2];
function crPool(a,dead,hl){rr(715,228,370,436,16,{stroke:TEAL,lw:2.5,fill:'rgba(8,16,30,.4)',a});txt('MME プール',900,254,28,TEAL,{w:900,a});
  txt('MMEGI は共通、MMEC は台ごと',900,653,20,DIM,{w:700,a});
  CRM.forEach((p,k)=>{const dd=dead===k;line(CRANT[0]+10,CRANT[1]+4,p[0]-172,p[1],dd?'rgba(147,160,181,.2)':DIM,2,{dash:[4,8],a:a*.8});
    rr(p[0]-170,p[1]-50,340,100,12,{fill:'rgba(8,16,30,.95)',stroke:dd?DIM:CRC[k],lw:3.4,a,glow:(!dd&&hl&&hl[k])?CRC[k]:null,blur:20});
    txt(CRN[k],p[0]-154,p[1]-20,30,dd?DIM:INK,{al:'left',w:900,a});txt('重み',p[0]-22,p[1]-20,20,DIM,{al:'left',w:700,a});
    rr(p[0]+22,p[1]-30,136,20,5,{stroke:DIM,lw:1.6,a});if(!dd)rr(p[0]+24,p[1]-28,132*CRW[k],16,3,{fill:CRC[k],a:a*.85});
    if(dd)crX(p[0]+112,p[1]+16,18,a)})}
const crSlot=(k,i)=>[CRM[k][0]-140+i*30,CRM[k][1]+24];

// ===== 1 題 =====
scene(6,'',TAGR,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5),dead=u>2.8;
  const S=[[470,540],[640,540],[810,540]];
  const PH=[[190,470],[190,540],[190,610]];
  PH.forEach((p,i)=>{S.forEach((s,j)=>{const dd=dead&&j===1;line(p[0]+24,p[1],s[0]-62,s[1],dd?'rgba(147,160,181,.15)':'rgba(147,160,181,.4)',2,{a,dash:[3,9]})})});
  S.forEach((s,j)=>{const dd=dead&&j===1;crSrv(s[0],s[1],120,70,'',BLUE,a,dd,{xs:16,xy:0,xx:0});
    if(!dd)for(let i=0;i<3;i++)crFlow([[PH[i][0]+24,PH[i][1]],[s[0]-62,s[1]]],t+i*.3+j*.2,2,TEAL,a*.8,.35,5)});
  PH.forEach((p,i)=>crPh(p[0],p[1],.9,a,{bars:4}));
  const rg=seg(u,2.8,3.6);if(rg>0&&rg<1)ring(640,540,50+rg*50,RED,1-rg);
  title('冗長化と容量','1台が倒れても、止めない',a,{y:262,size:84,k:'REDUNDANCY AND CAPACITY'})},'deep');
cap(1,5.6,'コアが止まれば、全員の通信が止まる。だから、1台が倒れても続くように、組で持つ。');ev(.6,'ding');ev(2.8,'dn');

// ===== 2 入口：コア 1 台が止まると、全員の棒が消える =====
scene(10,'コアが 1 台だと、止まれば全員に響く',TAGR,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1));
  const LP=[],RP=[];for(let r=0;r<4;r++)for(let c=0;c<3;c++){LP.push([80+c*80,230+r*95]);RP.push([1040+c*80,230+r*95])}
  const ALL=LP.concat(RP),AY=290,BY=470,CX=640;
  const p2=u>=5.2;                    // 後半：組で持つ
  const aDead=(!p2&&u>=3.0)||(p2&&u>=7.2);
  const bIn=p2?out(seg(u,5.2,6)):0;
  const bars=i=>{if(!aDead)return 4;if(p2)return 4;const k=seg(u,3.0+i*.04,3.5+i*.04);return k>.5?0:4};
  // 線
  ALL.forEach((p,i)=>{const L=i<12,ex=L?CX-132:CX+132;
    line(p[0]+(L?24:-24),p[1],ex,AY,aDead?'rgba(147,160,181,.12)':'rgba(147,160,181,.42)',2,{a:a0});
    if(bIn>0)line(p[0]+(L?24:-24),p[1],ex,BY,'rgba(147,160,181,.42)',2,{a:a0*bIn,dash:[4,8]})});
  ALL.forEach((p,i)=>{const L=i<12,ex=L?CX-132:CX+132;
    if(!aDead&&u>1.2)crFlow([[p[0]+(L?24:-24),p[1]],[ex,AY]],t+i*.13,1,TEAL,a0*(p2?.5:.9),.28,5,rnd(i));
    if(p2&&bIn>.8&&u>6.2)crFlow([[p[0]+(L?24:-24),p[1]],[ex,BY]],t+i*.17,1,GREEN,a0*bIn,.28,5,rnd(i+30))});
  ALL.forEach((p,i)=>crPh(p[0],p[1],.95,a0,{bars:bars(i),col:bars(i)?TEAL:RED,screen:bars(i)?null:'#3a1519'}));
  // コア
  crSrv(CX,AY,250,110,'コア',BLUE,a0,aDead,{size:44,xs:24,xx:90,glow:1});
  if(bIn>0)crSrv(CX,BY+(1-bIn)*60,250,110,'コア（もう 1 台）',GREEN,a0*bIn,0,{size:30,glow:1});
  const bz=seg(u,3.0,3.5)*(1-seg(u,3.5,4.2));if(!p2&&bz>0){frBoltCR(CX,AY-100,1.3,bz)}
  const bz2=seg(u,7.2,7.6)*(1-seg(u,7.6,8.2));if(p2&&bz2>0){frBoltCR(CX,AY-100,1.3,bz2)}
  if(!p2&&u>=3.4)txt('全員の通信が止まる',CX,620,50,RED,{w:900,a:seg(u,3.4,4)*(1-seg(u,4.8,5.2)),glow:RED});
  if(p2&&u>=7.6)txt('続く',CX,596,56,GREEN,{w:900,a:seg(u,7.6,8.2),glow:GREEN});
  if(u>=8.4)pill('止まれば全員に響く 1 か所を、なくす',CX,672,GOLD,{a:seg(u,8.4,9),size:30});
  if(u>=1&&u<3.0)txt('ふだん',CX,620,40,DIM,{w:900,a:seg(u,1,1.5)});
  if(p2&&u<7.2)txt('1 台は予備ではなく、組で動く',CX,620,34,TEAL,{w:900,a:seg(u,5.8,6.4)*(1-seg(u,6.9,7.2))});
  crNote(a0)},'cool');
function frBoltCR(px,py,k,a=1){x.save();x.globalAlpha*=a;x.translate(px,py);x.scale(k,k);x.fillStyle=RED;x.shadowColor=RED;x.shadowBlur=22;x.beginPath();x.moveTo(8,-40);x.lineTo(-18,6);x.lineTo(-3,6);x.lineTo(-12,40);x.lineTo(18,-8);x.lineTo(3,-8);x.lineTo(14,-40);x.closePath();x.fill();x.restore()}
cap(.4,5,'コアが 1 台だと、止まれば全員の通信が止まる。');cap(5.4,10,'だから組で持つ。止まれば全員に響く 1 か所、単一障害点をなくす。');ev(3,'alarm');ev(5.4,'whoosh');ev(7.2,'dn');ev(7.8,'ok');

// ===== 3 MME プール：重みで選び、札で同じ台へ =====
scene(10,'MME プール：初回は重み、2 回目からは札',TAGR,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.2,.8));
  const arr=i=>1+i*.55+1.5;
  const hl=[0,0,0].map((_,k)=>{let h=0;CRSEQ.forEach((q,i)=>{if(q===k){h=Math.max(h,win(u,arr(i)-.1,arr(i)+.5,.15))}const b=6.2+i*.4+1.3;if(q===k)h=Math.max(h,win(u,b-.1,b+.5,.15))});return h>.3});
  crPool(a0,-1,hl);tower(CRTW[0],CRTW[1],230,'基地局',{a:a0});
  // トークン
  CRSEQ.forEach((k,i)=>{const n=CRSEQ.slice(0,i).filter(q=>q===k).length;if(u>=arr(i)){const s=crSlot(k,n);crTok(s[0],s[1],a0*seg(u,arr(i),arr(i)+.3),CRC[k])}});
  // 端末と札
  CRSEQ.forEach((k,i)=>{const p=CRPH(i),on=u>=arr(i);crPh(p[0],p[1],.9,a0,{col:on?CRC[k]:TEAL,glow:on});if(on)crTag(p[0]+50,p[1],CRC[k],a0*seg(u,arr(i),arr(i)+.4))});
  CRSEQ.forEach((k,i)=>{const p=CRPH(i),pts=[[p[0]+24,p[1]],CRANT,[CRM[k][0]-172,CRM[k][1]]];
    const q=seg(u,1+i*.55,1+i*.55+1.5);if(q>0&&q<1)packet(pts,q,null,CRC[k],{});
    const r=seg(u,6.2+i*.4,6.2+i*.4+1.3);if(r>0&&r<1){packet(pts,r,null,GOLD,{});}});
  pill('初回は、重みの比で選ぶ',330,640,GREEN,{a:win(u,.8,5.6,.4),size:28});
  pill('札の印で、同じ台に戻る',330,640,GOLD,{a:seg(u,6,6.5)*(1-seg(u,9.6,10)),size:28});
  txt('GUTI＝端末の札。MME の印（GUMMEI）が入る',330,598,22,DIM,{w:700,a:seg(u,6.4,7)});
  crNote(a0)},'cool');
cap(.4,5.6,'基地局は、プールの全部の MME につながる。初回は、重みに比例して選ぶ。');cap(5.9,9.8,'2 回目からは、GUTI に入った印で、同じ MME に戻る。');
ev(1.5,'whoosh');ev(2.6,'whoosh');ev(4.2,'whoosh');ev(6.3,'tick');ev(7.1,'tick');ev(8,'tick');

// ===== 4 MME プール：1 台が落ちると、別の台は元の情報を持たない =====
scene(11,'1 台が落ちた：別の台は、元の情報を持たない',TAGR,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.2,.8)),DD=2.0,dk=seg(u,DD,DD+1);
  const F=[0,1,3],T=[1,1,2],T0=[3.2,4.3,5.4];
  const reT=k=>T0[k]+4.0;
  crPool(a0,u>=DD?0:-1,[0,0,0].map(()=>false));tower(CRTW[0],CRTW[1],230,'基地局',{a:a0});
  if(u>=DD&&u<DD+.9)ring(CRM[0][0],CRM[0][1],60+(u-DD)*120,RED,1-(u-DD)/.9,4);
  // MME 1 の札（割れる）
  [0,1,3].forEach((ph,n)=>{const s=crSlot(0,n);crBreak(s[0],s[1],dk,a0,CRC[0])});
  // MME 2 / 3 の元からの札
  const own=[[2,1,0],[4,1,1],[5,2,0]];own.forEach(o=>{const s=crSlot(o[1],o[2]);crTok(s[0],s[1],a0,CRC[o[1]])});
  // 再接続で増える札
  F.forEach((ph,k)=>{const tk=T[k],slot=k===2?1:(k===0?2:3);const s=crSlot(tk,slot);if(u>=reT(k))crTok(s[0],s[1],a0*seg(u,reT(k),reT(k)+.3),CRC[tk]);if(u>=T0[k]+1.3&&u<T0[k]+1.9){const p=crSlot(tk,slot);crTok(p[0],p[1],a0*.9,CRC[tk],{hollow:1})}});
  // 端末
  for(let i=0;i<6;i++){const p=CRPH(i),k=F.indexOf(i),own_=CRSEQ[i];let col=CRC[own_],bad=0,spin=0;
    if(k>=0){if(u>=DD+.6&&u<reT(k))bad=1;if(u>=T0[k]+2.8&&u<reT(k)+.3)spin=1;if(u>=reT(k))col=CRC[T[k]]}
    crPh(p[0],p[1],.9,a0,{col:bad?RED:col,glow:k>=0&&u>=T0[k]&&u<reT(k)+.4});
    crTag(p[0]+50,p[1],(k>=0&&u>=DD+.6&&u<reT(k))?'#6b7280':col,a0);
    if(spin){x.save();x.strokeStyle=GOLD;x.lineWidth=4;x.lineCap='round';x.beginPath();x.arc(p[0],p[1],38,u*8,u*8+4.2);x.stroke();x.restore()}}
  // 要求・返事・つなぎ直し
  F.forEach((ph,k)=>{const p=CRPH(ph),tk=T[k],pts=[[p[0]+24,p[1]],CRANT,[CRM[tk][0]-172,CRM[tk][1]]],rev=pts.slice().reverse();
    const r1=seg(u,T0[k],T0[k]+1.3);if(r1>0&&r1<1)packet(pts,r1,null,GOLD,{});
    const q=seg(u,T0[k]+1.3,T0[k]+1.9);if(q>0&&q<1||(u>=T0[k]+1.3&&u<T0[k]+1.9))txt('？',1130,CRM[tk][1]+(k===1?-18:18),56,RED,{w:900,a:Math.min(1,seg(u,T0[k]+1.3,T0[k]+1.5),1-seg(u,T0[k]+1.7,T0[k]+1.9))});
    const r2=seg(u,T0[k]+1.9,T0[k]+2.9);if(r2>0&&r2<1)packet(rev,r2,k===0?'再接続を促す':null,RED,{size:22});
    const r3=seg(u,T0[k]+3.0,T0[k]+4.0);if(r3>0&&r3<1)packet(pts,r3,null,GREEN,{})});
  pill('1 台が落ちた',330,640,RED,{a:win(u,DD,4.6,.4),size:28});
  pill('別の台は、元の情報を持たない',330,640,RED,{a:win(u,4.6,9.2,.4),size:28});
  pill('プールは負荷分散。状態の同期ではない',330,640,TEAL,{a:seg(u,9.4,10),size:28});
  crNote(a0)},'tense');
cap(.4,6.2,'その 1 台が落ちると、次の要求は、基地局が選んだ別の MME へ行く。');cap(6.4,10.8,'別の MME は元の情報を持たないので、再接続を促す。端末は自動でつなぎ直す。');
ev(2,'alarm');ev(3.2,'whoosh');ev(5.1,'no');ev(7.2,'whoosh');ev(8.4,'ok');ev(9.4,'ping');

// ===== 5 AMF セット：状態を棚に置けば、別の AMF が続きを持てる =====
scene(10,'5G の AMF セット：状態を共有の棚に置く',TAGR,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.2,.8)),DD=3.0,AX=[480,740,1000],AY=325;
  const dead=u>=DD,sw=seg(u,6.2,6.8),rd=seg(u,6.4,8.2);
  rr(340,214,800,176,16,{stroke:TEAL,lw:2.5,fill:'rgba(8,16,30,.4)',a:a0});txt('AMF セット',440,238,26,TEAL,{w:900,a:a0});
  tower(230,590,250,'gNB',{a:a0});
  crPh(90,330,1.5,a0,{bars:4,glow:1});txt('端末',90,396,22,DIM,{w:700,a:a0});
  // 棚
  rr(380,490,680,110,14,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3.2,a:a0,glow:GOLD,blur:12});txt('共有の棚（UDSF など）',720,512,28,GOLD,{w:900,a:a0});
  AX.forEach((ax,k)=>{line(ax,AY+43,ax,490,GOLD,2,{dash:[3,8],a:a0*(k===0&&dead?.35:.75)});crTok(ax,562,a0,CRC[k],{w:46,h:34})});
  // AMF 3 台
  AX.forEach((ax,k)=>{crSrv(ax,AY,220,86,'AMF '+(k+1),TEAL,a0,k===0&&dead,{size:32,xs:18,xx:76,glow:k===0?!dead:(k===1&&sw>0)});
    if(k===1&&rd>0)crTok(ax,AY+24,a0*seg(rd,.6,1),CRC[0],{w:46,h:30})});
  if(u>=DD&&u<DD+.9)ring(AX[0],AY,60+(u-DD)*120,RED,1-(u-DD)/.9,4);
  // 端末と AMF1 の通信
  const link=dead?(sw>=1?1:0):1,tgt=sw>=1?AX[1]:AX[0];
  line(125,330,230,340,DIM,2,{dash:[4,8],a:a0});
  if(!dead)crFlow([[125,332],[240,332],[AX[0]-112,AY]],t,3,TEAL,a0,.3,6);
  else if(sw>=1&&rd>=1)crFlow([[125,332],[240,332],[AX[1]-112,AY]],t,3,GREEN,a0,.3,6);
  else line(240,332,AX[0]-112,AY,'rgba(147,160,181,.25)',2,{dash:[4,8],a:a0});
  // 通知と選び直し
  const n1=seg(u,3.6,5.2);if(n1>0&&n1<1)packet([[AX[0]-112,AY-30],[AX[0]-112,AY-70],[240,AY-70],[240,332]],n1,'AMF STATUS INDICATION',RED,{size:20});
  const n2=seg(u,5.4,6.8);if(n2>0&&n2<1)packet([[240,332],[AX[1]-112,AY]],n2,'別の AMF を選ぶ',GREEN,{size:22});
  // 棚から読む
  if(rd>0&&rd<1){const p=along([[AX[1],AY+43],[AX[0]+30,562-20]],ease(rd));circ(p[0],p[1],10,GOLD,{glow:GOLD});}
  if(rd>=.9&&u<8.6)ring(AX[1],AY,50+(u-7.9)*40,GOLD,.7,3);
  pill('AMF 1 が使えなくなった',330,650,RED,{a:win(u,DD,5.6,.4),size:28});
  pill('別の AMF が、棚から続きを受け持つ',420,650,GREEN,{a:seg(u,6.6,7.2),size:28});
  pill('配備は、事業者の判断',1080,650,DIM,{a:seg(u,8.6,9.2),size:22,tc:INK});
  crNote(a0)},'cool');
cap(.4,5.4,'5G の AMF セットは、4G のプールに当たる。違いは、状態を共有の棚に置けることだ。');cap(5.7,9.8,'AMF が使えなくなれば、gNB が別の AMF を選び、棚から続きを引き継ぐ。');
ev(3,'alarm');ev(3.6,'no');ev(5.4,'whoosh');ev(7.2,'ok');

// ===== 6 生死の見張りと、IP は守られない =====
scene(12,'互いに生死を見張る。ただし IP は守られない',TAGR,(u,d,t)=>{bgPlant(t);
  const act1=1-seg(u,5.6,6.2),act2=seg(u,6.2,6.8),a0=out(seg(u,.2,.8));
  if(act1>0){x.save();x.globalAlpha*=act1;
    const LN=[['GTP','Echo と Recovery',260],['PFCP','Heartbeat と Recovery Time Stamp',365],['Diameter','DWR／DWA',470]],XL=360,XR=1000;
    LN.forEach((l,i)=>{const y=l[2],aa=out(seg(u,.4+i*.4,1+i*.4)),hit=i===1,dd=hit&&u>=3.0&&u<4.6;
      txt(l[0],60,y,34,TEAL,{al:'left',w:900,a:aa});txt(l[1],XL+310,y-34,22,DIM,{w:700,a:aa});
      line(XL+55,y,XR-55,y,'rgba(147,160,181,.35)',2,{a:aa,dash:[4,8]});
      crSrv(XL,y,110,58,'装置',BLUE,aa,0,{size:26});crSrv(XR,y,110,58,'相手',BLUE,aa,dd,{size:26,xs:13,xx:82});
      if(!dd&&u>1){const p=(u*.5+i*.3)%1,go=p<.5,q=go?p*2:(1-p)*2;circ(XL+55+q*(XR-XL-110),y,7,go?GOLD:GREEN,{glow:go?GOLD:GREEN,a:aa})}
      if(dd){const p=(u*.5)%1;circ(XL+55+Math.min(p*1.2,1)*(XR-XL-110)*.5,y,7,GOLD,{glow:GOLD,a:aa*(p<.85?1:0)});txt('？',XR-90,y-34,36,RED,{w:900,a:aa})}
      if(hit){const c=u>=4.6?2:1;txt('再起動カウンタ',XR+120,y-18,20,DIM,{al:'left',w:700,a:aa});for(let n=0;n<c;n++)circ(XR+130+n*26,y+16,9,(n===1)?GOLD:TEAL,{glow:n===1?GOLD:null,a:aa})}});
    if(u>=4.6)pill('カウンタが変わった ＝ 再起動を検出',640,575,GOLD,{a:seg(u,4.6,5.1),size:30});
    if(u>=5.1)pill('古いセッションを掃除して、作り直す',640,633,GREEN,{a:seg(u,5.1,5.6),size:28});
    x.restore()}
  if(act2>0){x.save();x.globalAlpha*=act2;const aD=u>=8.6,bOn=u>=9.8;
    crPh(110,400,1.6,1,{bars:aD&&!bOn?0:4,col:aD&&!bOn?RED:TEAL,glow:1});txt('端末',110,480,24,DIM,{w:700});
    crSrv(520,300,250,100,'GW A',BLUE,1,aD,{size:36,glow:1,xs:22,xx:80});crSrv(520,490,250,100,'GW B',GREEN,1,0,{size:36,glow:bOn});
    crSrv(1000,395,170,120,'外の網',DIM,1,0,{size:30});
    line(150,400,395,300,'rgba(147,160,181,.4)',2,{dash:[4,8]});line(645,300,915,395,'rgba(147,160,181,.4)',2,{dash:[4,8]});
    line(150,400,395,490,'rgba(147,160,181,.25)',2,{dash:[4,8]});line(645,490,915,395,'rgba(147,160,181,.25)',2,{dash:[4,8]});
    if(!aD&&u>7.0){crFlow([[150,400],[395,300],[645,300],[915,395]],t,4,TEAL,1,.25,6)}
    if(bOn){crFlow([[150,400],[395,490],[645,490],[915,395]],t,4,GREEN,1,.25,6)}
    // IP の札
    const hang=(px,py,col,lab,a)=>{line(px,py-8,px,py+20,DIM,2,{a});rr(px-60,py+20,120,44,8,{fill:col,a:a*.95});txt(lab,px,py+43,22,'#1B2029',{w:900,a})};
    const tk=1-seg(u,8.6,9.4);hang(560,358,TEAL,'IP アドレス',seg(u,6.9,7.4));
    if(bOn)hang(560,548,GOLD,'別の IP',seg(u,9.8,10.4));
    if(aD&&!bOn){txt('つながらない',110,540,28,RED,{w:900,a:seg(u,8.8,9.3)*(1-seg(u,9.7,10))})}
    if(bOn)txt('IP が変わった',840,490,34,GOLD,{w:900,a:seg(u,10,10.6)});
    pill('そのセッションは、作り直し',640,666,RED,{a:seg(u,10.6,11.2),size:30});
    txt('端末の IP を払い出す装置',520,205,26,DIM,{w:700,a:seg(u,6.9,7.4)});
    x.restore()}
  crNote(a0)},'tense');
cap(.4,5.5,'互いに呼びかけて、生きているかを見る。カウンタが変われば、再起動と分かる。');cap(6.4,11.6,'ただし IP アドレスを持つ装置が落ちると、IP が変わる。そのセッションは作り直しだ。');
ev(1,'tick');ev(3,'dn');ev(4.6,'ding');ev(5.1,'ok');ev(8.6,'dn');ev(9.8,'whoosh');ev(10.6,'no');

// ===== 7 拠点ごと止まっても続く：2 つの水槽 =====
scene(10,'拠点ごと止まっても続く：平常時の余裕',TAGR,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.2,.8));
  const TA=[300,250],TB=[980,250],TW=280,TH=330,Y0=TA[1];
  function tank(cx,lv,col,dead,lab,over){const px=cx-TW/2,a=a0;const h=TH*Math.min(lv,1),top=Y0+TH-h;
    if(h>2){x.save();x.beginPath();x.rect(px+3,Y0+3,TW-6,TH-6);x.clip();const wv=dead?0:5;x.fillStyle=dead?'rgba(147,160,181,.28)':(over?'rgba(240,117,106,.45)':col);x.globalAlpha*=a*(dead?1:.5);
      x.beginPath();x.moveTo(px,Y0+TH);for(let i=0;i<=24;i++)x.lineTo(px+i*TW/24,top+Math.sin(u*3+i*.7+cx)*wv);x.lineTo(px+TW,Y0+TH);x.closePath();x.fill();x.restore()}
    rr(px,Y0,TW,TH,10,{stroke:dead?DIM:(over?RED:col),lw:4,a,glow:(!dead&&over)?RED:null});
    txt(lab,cx,Y0+TH+34,34,dead?DIM:INK,{w:900,a});if(dead)crX(cx,Y0+TH/2-30,34,a,9)}
  const r2=u>=4.9;const L0=r2?.8:.45,fail=r2?6.0:2.2,k=ease(seg(u,fail+.2,fail+1.8)),dead=u>=fail;
  const lA=L0*(1-k),lB=L0*(1+k),over=lB>1.001;
  txt(r2?'平常時から、使いすぎていると':'平常時は、おおむね半分以下',640,205,38,r2?RED:GREEN,{w:900,a:a0*(1-win(u,4.5,5.2,.3)*0)});
  tank(TA[0],lA,r2?RED:GREEN,dead,'拠点 A',false);tank(TB[0],lB,r2?RED:GREEN,false,'拠点 B',over);
  // 半分の目盛り
  [[TA[0],dead],[TB[0],0]].forEach(([cx,dd])=>{if(dd)return;line(cx-TW/2-14,Y0+TH/2,cx+TW/2+14,Y0+TH/2,GOLD,2.4,{dash:[7,6],a:a0*.9})});txt('半分',TB[0]+TW/2+16,Y0+TH/2,28,GOLD,{al:'left',w:900,a:a0});
  // 管と水の流れ
  rr(TA[0]+TW/2,Y0+TH-52,TB[0]-TA[0]-TW,26,13,{stroke:DIM,lw:2.4,a:a0});
  if(k>0&&k<1)for(let i=0;i<7;i++){const p=((u*.8)+i/7)%1;circ(TA[0]+TW/2+14+p*(TB[0]-TA[0]-TW-28),Y0+TH-39,7,r2?RED:TEAL,{glow:TEAL,a:Math.min(1,p*8,(1-p)*8)})}
  // あふれ
  if(over){const sp=seg(lB,1,1.6);for(let i=0;i<8;i++){const p=((u*1.3)+i/8)%1;circ(TB[0]+TW/2+4+Math.sin(i*5)*8+p*34,Y0+p*p*(TH+30)-6,8,RED,{glow:RED,a:(1-p)*.9*seg(u,fail+1.2,fail+1.7)})}
    txt('あふれる',640,380,60,RED,{w:900,a:seg(u,fail+1.2,fail+1.8),glow:RED})}
  if(!r2&&k>=1)txt('残りで、全体を受けられる',640,610,36,GREEN,{w:900,a:seg(u,fail+1.8,fail+2.4)});
  if(r2&&u>=8.2)pill('予備を 1 台持つ N+1 も、同じ考え方',640,665,GOLD,{a:seg(u,8.2,8.8),size:30});
  txt('水面の高さは、使用率のイメージ',1244,702,20,DIM,{al:'right',w:700,a:a0})},'warm');
cap(.4,4.8,'2 拠点とも使う構成では、1 拠点を失うと、残りが全体を受ける。だから平常時は半分以下。');cap(5.2,10,'使いすぎていると、切り替えた瞬間にあふれる。予備を 1 台持つ N+1 も同じだ。');
ev(2.2,'dn');ev(3.8,'ok');ev(6,'dn');ev(7.6,'alarm');ev(8.2,'tick');

// ===== 8 過負荷制御：層ごとに、受け付けを絞る =====
scene(12,'過負荷制御：層ごとに、受け付けを絞る',TAGR,(u,d,t)=>{bgPlant(t);
  const R=[['無線の入口','ACB／EAB、UAC'],['基地局と制御ノード','OVERLOAD START／STOP'],['端末の待ち時間','NAS バックオフ（T3346 など）'],['ゲートウェイどうし','GTP-C の Load／Overload Control'],['台帳への問い合わせ','Diameter の DOIC'],['5G の内部の呼びかけ','SBI の 503 と Retry-After']];
  const KC=[RED,GOLD2,GOLD,TEAL,BLUE],KN=['緊急通報','高優先度','着信','新規の発信'];
  const KC4=[GOLD2,GOLD,TEAL,BLUE],SEQ=[3,0,3,2,3,1,3,2,3];
  const L=seg(u,3.6,8.6),VX=800,X0=480,X1=1010;
  // 過負荷の水位
  rr(1100,215,60,390,10,{stroke:RED,lw:3,a:out(seg(u,.3,1))});if(L>0)rr(1103,602-L*384,54,L*384,7,{fill:RED,a:.85,glow:RED,blur:14});
  txt('過負荷',1130,192,30,RED,{w:900,a:out(seg(u,.3,1))});
  R.forEach((r,i)=>{const y=245+i*68,a=out(seg(u,.4+i*.3,1+i*.3)),sq=clamp((L-i/7.2)*3.2);const gap=60-46*sq;
    txt(r[0],50,y-11,34,INK,{al:'left',w:900,a});txt(r[1],50,y+20,22,DIM,{al:'left',w:700,a});
    line(X0,y,X1,y,'rgba(147,160,181,.2)',2,{a,dash:[3,9]});
    const vc=sq>.05?mix(GOLD,RED,sq):'#6b7686';rr(VX-8,y-32,16,32-gap/2,3,{fill:vc,a,glow:sq>.05?vc:null,blur:10});rr(VX-8,y+gap/2,16,32-gap/2,3,{fill:vc,a,glow:sq>.05?vc:null,blur:10});
    if(u>1.8){for(let j=0;j<9;j++){const sp=.12,pr=(t*sp+j/9+i*.07),cyc=Math.floor(pr),p=pr-cyc,kind=SEQ[(j+cyc*4+i)%9];
      const xx=X0+p*(X1-X0),pv=(VX-X0)/(X1-X0);let yy=y,al=a*Math.min(1,p*10,(1-p)*10);
      if(kind===3&&p>pv&&rnd(j+cyc*13+i*7)<sq*1.05){const f=(p-pv)/.15;yy=y+Math.min(f,1.6)*f*26;al*=1-seg(f,.2,1)}
      const col=KC4[kind],big=kind===0?9:6;circ(xx,yy,big,col,{glow:col,blur:10,a:al});if(kind===0)circ(xx,yy,big+5,GOLD2,{stroke:1,lw:1.6,a:al*.7})}}});
  // 守る順
  const lg=out(seg(u,9,9.8));if(lg>0){txt('守る順番',70,655,28,GREEN,{al:'left',w:900,a:lg});
    [[290,0],[510,1],[715,2]].forEach(q=>{circ(q[0],655,q[1]===0?10:8,KC4[q[1]],{glow:KC4[q[1]],a:lg});txt(KN[q[1]],q[0]+22,655,28,INK,{al:'left',w:900,a:lg})});
    txt('→',470,655,28,DIM,{w:900,a:lg});txt('→',675,655,28,DIM,{w:900,a:lg});
    circ(870,655,8,BLUE,{glow:BLUE,a:lg});txt('新規の発信は、先に絞る',892,655,28,BLUE,{al:'left',w:900,a:lg})}
  crNote(out(seg(u,.3,1)))},'road');
cap(.4,7,'想定を超える要求は、層ごとの別の手段で絞る。組み合わせて使う。');cap(7.4,11.6,'守る順番は、緊急通報、高優先度、着信。新規の発信側を、先に絞る。');
for(let i=0;i<6;i++)ev(.7+i*.3,'tick');ev(4.8,'tick');ev(6.2,'tick');ev(7.6,'tick');ev(9,'ok');

// ===== 9 待ち時間は、ばらつかせる（見せ場）=====
const CR9PH=(()=>{const a=[];for(let r=0;r<4;r++)for(let c=0;c<6;c++)a.push([84+c*84,272+r*88]);return a})();
const CR9HOLD=1.0,CR9CORE=[1010,400],CR9ENT=i=>[865,330+(i%6)*28];
function cr9Build(finish,travel=.8){const arr=finish.map(f=>f+travel),acc=[];const okT=[];for(let i=0;i<arr.length;i++){const c=okT.filter(q=>q>arr[i]-CR9HOLD&&q<=arr[i]).length;if(c<5){acc.push(1);okT.push(arr[i])}else acc.push(0)}return{fin:finish,arr,acc}}
const CR9A=cr9Build(CR9PH.map((_,i)=>6.0+rnd(i+3)*.14));
const CR9B=(()=>{const idx=CR9PH.map((_,i)=>i).sort((a,b)=>rnd(a+77)-rnd(b+77)),fin=[];idx.forEach((ph,k)=>{fin[ph]=10.0+k*.27});return cr9Build(fin)})();
scene(18,'待ち時間は、ばらつかせる',TAGR,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.2,.8)),B=u>=8.8,PH=B?CR9B:CR9A;
  // コアと席
  const occ=PH.arr.reduce((n,q,i)=>n+((PH.acc[i]&&u>=q&&u<q+CR9HOLD)?1:0),0);
  const lastRej=PH.arr.reduce((m,q,i)=>(!PH.acc[i]&&u>=q&&u<q+.5)?Math.max(m,1-(u-q)/.5):m,0);
  const shk=lastRej>.3?Math.sin(u*60)*4*lastRej:0;
  rr(CR9CORE[0]-150+shk,235,300,330,16,{fill:'rgba(8,16,30,.95)',stroke:lastRej>0?mix(TEAL,RED,lastRej):TEAL,lw:4,a:a0,glow:lastRej>.2?RED:TEAL,blur:lastRej>.2?26:12});
  txt('コアの受付',CR9CORE[0]+shk,272,34,lastRej>.2?RED:INK,{w:900,a:a0});
  for(let s=0;s<5;s++){const on=s<occ;rr(CR9CORE[0]-100+shk,308+s*50,200,38,8,{fill:on?TEAL:'rgba(147,160,181,.1)',stroke:on?TEAL:'rgba(147,160,181,.45)',lw:2,a:a0,glow:on?TEAL:null,blur:10});if(!on)txt('空席',CR9CORE[0]+shk,327+s*50,22,DIM,{w:700,a:a0})}
  txt('同時に 5 件まで',CR9CORE[0],590,26,DIM,{w:700,a:a0});
  // 端末と輪
  CR9PH.forEach((p,i)=>{const fin=PH.fin[i],start=B?9.2:2.0,frac=B?(1-seg(u,start,fin)):(1-seg(u,start,fin));
    const refill=B?seg(u,8.8,9.2):1,sent=u>=fin,arrv=PH.arr[i],acc=PH.acc[i];
    let col=TEAL;if(u>=arrv&&u>=fin){col=acc?GREEN:RED}
    if(!B&&u<2)col=TEAL;
    crPh(p[0],p[1],.78,a0,{col,bars:(u>=arrv)?(acc?4:0):4,screen:(u>=arrv&&!acc)?'#3a1519':null});
    if(!sent){crArc(p[0],p[1],36,B?(frac*refill):frac,GOLD,a0,5)}
    const fl=seg(u,fin,fin+.25)*(1-seg(u,fin+.25,fin+.6));if(fl>0)ring(p[0],p[1],38+fl*14,GOLD,fl,3);
    // 飛ぶ粒
    const pf=seg(u,fin,arrv);if(pf>0&&pf<1){const q=along([[p[0]+30,p[1]],[640,p[1]*.5+CR9ENT(i)[1]*.5-40],CR9ENT(i)],ease(pf));circ(q[0],q[1],8,GOLD,{glow:GOLD,blur:16})}
    // はね返り
    if(!acc&&u>=arrv&&u<arrv+.9){const f=(u-arrv)/.9,q=[CR9ENT(i)[0]-f*80,CR9ENT(i)[1]+f*f*160];circ(q[0],q[1],8,RED,{glow:RED,a:1-seg(f,.5,1)})}});
  // 見出し
  txt(B?'ばらつかせる':'全員、同じ待ち時間',300,205,38,B?GREEN:RED,{w:900,a:a0});
  txt('輪＝待ち時間の残り',300,610,28,DIM,{w:700,a:a0});
  if(!B&&u>=6.9)txt('受けきれず、また過負荷',640,690,36,RED,{w:900,a:seg(u,6.9,7.6)*(1-seg(u,8.3,8.7)),glow:RED});
  if(!B)pill('混雑の拒否は、故障ではない',300,655,TEAL,{a:win(u,.6,4.6,.4),size:28});
  if(B&&u>=16)pill('制限は、段階的に。解除も、段階的に',640,665,GOLD,{a:seg(u,16,16.6),size:30});
  if(B&&u>=12.6&&u<16)txt('散らばるので、受けきれる',640,690,34,GREEN,{w:900,a:seg(u,12.6,13.2)*(1-seg(u,15.6,16)),glow:GREEN});
  crNote(a0)},'tense');
cap(.4,8.6,'全員が同じ待ち時間だと、満了と同時にいっせいに再接続し、受けきれず、また過負荷になる。');cap(9,15.8,'待ち時間を、端末ごとにばらつかせる。到着が散らばるので、受けきれる。');cap(16.1,17.8,'制限も解除も、段階的に。');
ev(.8,'tick');ev(6.0,'whoosh');ev(6.9,'alarm');ev(8.8,'tick');ev(10,'tick');ev(11.5,'tick');ev(13,'tick');ev(14.5,'tick');ev(16,'ok');

// ===== 10 シグナリングの急増：何が起き、どう備えるか =====
function cr10Fn(i,s){switch(i){
  case 0:{if(s<.22)return .32;if(s<.42)return .03;if(s<.48)return .03+((s-.42)/.06)*1.3;return .32+Math.max(0,1.0*Math.exp(-(s-.48)*9))}
  case 1:{let v=.3;[.12,.37,.62,.87].forEach(c=>{v+=1.0*Math.exp(-Math.pow((s-c)/.022,2))});return v}
  case 2:return .28+1.0*Math.exp(-Math.pow((s-.5)/.17,2));
  default:{if(s<.4)return .3;const k=(s-.4)/.6;return .3+(.5+.7*k)*Math.pow(.5+.5*Math.sin(s*95),2)}}}
scene(11,'シグナリングの急増：何が起き、どう備えるか',TAGR,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.2,.8));
  const P=[['障害のあとの再接続',60,190,RED],['同じ時刻の目覚め',380,190,GOLD],['人の集中',60,400,TEAL],['端末・アプリの不具合',380,400,BLUE]],PW=300,PHh=160,LIM=.82;
  let curV=.3;
  P.forEach((p,i)=>{const t0=1+i*1.8,prog=seg(u,t0,t0+1.7),px=p[1],py=p[2];
    rr(px,py,PW,PHh+46,12,{fill:'rgba(8,16,30,.9)',stroke:p[3],lw:2.6,a:a0*(prog>0?1:.5)});txt(p[0],px+PW/2,py+22,28,p[3],{w:900,a:a0});
    const by=py+PHh+30,ty=py+PHh+30-(PHh-36);const Y=v=>by-v*(PHh-36)/1.3;
    line(px+14,Y(LIM),px+PW-14,Y(LIM),GREEN,1.6,{dash:[5,5],a:a0*.8});
    const N=90,n=Math.floor(N*prog);if(n>1){const pts=[];for(let k=0;k<=n;k++){const s=k/N;pts.push([px+14+s*(PW-28),Y(cr10Fn(i,s))])}
      const draw=(col,clipTop)=>{x.save();x.beginPath();if(clipTop){x.rect(px,py,PW,Y(LIM)-py)}else{x.rect(px,Y(LIM),PW,PHh+80)}x.clip();x.strokeStyle=col;x.lineWidth=3.6;x.lineJoin='round';x.shadowColor=col;x.shadowBlur=8;x.beginPath();pts.forEach((q,k)=>k?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.stroke();x.restore()};
      draw(TEAL,false);draw(RED,true);if(prog<1){const q=pts[pts.length-1];circ(q[0],q[1],6,GOLD,{glow:GOLD});curV=cr10Fn(i,n/N)}}
    if(prog>=1&&u<t0+1.7+.01&&false){}});
  const act=Math.min(3,Math.max(0,Math.floor((u-1)/1.8)));let sig=u<1?.3:(u>=8.3?1.02+.14*Math.sin(u*9):curV);
  // 右：2 つのメーター
  const MX=[905,1090],MT=205,MBm=560,MH=MBm-MT,gv=.34;
  rr(MX[0]-45,MT,90,MH,10,{stroke:DIM,lw:2.6,a:a0});rr(MX[1]-45,MT,90,MH,10,{stroke:DIM,lw:2.6,a:a0});
  const fh=v=>Math.min(v,1.3)/1.3*(MH-6);
  rr(MX[0]-42,MBm-3-fh(gv),84,fh(gv),7,{fill:GREEN,a:a0*.85,glow:GREEN,blur:10});
  rr(MX[1]-42,MBm-3-fh(sig),84,Math.max(2,fh(sig)),7,{fill:sig>LIM?RED:TEAL,a:a0*.85,glow:sig>LIM?RED:TEAL,blur:12});
  const ly=MBm-3-fh(LIM);[0,1].forEach(i=>line(MX[i]-60,ly,MX[i]+60,ly,GREEN,2.4,{dash:[6,5],a:a0}));txt('限界',MX[0]-62,ly-18,24,GREEN,{al:'left',w:900,a:a0});
  txt('通信量',MX[0],MBm+34,34,INK,{w:900,a:a0});txt('Gbps',MX[0],MBm+66,24,DIM,{w:700,a:a0});
  txt('シグナリング',MX[1],MBm+34,34,INK,{w:900,a:a0});txt('制御の処理',MX[1],MBm+66,24,DIM,{w:700,a:a0});
  txt('平常',MX[0],MT-20,26,GREEN,{w:900,a:seg(u,1,1.5)});txt('急増',MX[1],MT-20,26,RED,{w:900,a:seg(u,1,1.5)*(sig>LIM?1:.3)});
  if(u>=8.6)pill('Gbps とは別に、シグナリングの量を見積もる',640,670,GOLD,{a:seg(u,8.6,9.2),size:30});
  crNote(a0)},'tense');
cap(.4,6.2,'急増の元は、障害のあとの再接続、同じ時刻の目覚め、人の集中、そして不具合。');cap(6.5,10.6,'コアの限界は、通信量より制御の処理にあることが多い。Gbps とは別に、見積もる。');
ev(1,'tick');ev(2.8,'tick');ev(4.6,'tick');ev(6.4,'tick');ev(8.6,'ok');

// ===== 11 終 =====
scene(14,'',TAGR,(u,d,t)=>{endcard(u,t,'組で持ち、引きつぎ、余裕を残す。','冗長化と容量：1台が倒れても、止めない')},'bright');
cap(.8,6.5,'止めないための備えは、切り替えの速さだけではない。そのあとの余裕まで含めて、設計する。');ev(2,'big');
