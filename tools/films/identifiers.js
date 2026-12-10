const TAGI=['IDENTIFIERS',GOLD];
// ---------- 台本内の小さな部品（id 接頭辞）----------
const idL=(a,b,k)=>a+(b-a)*k;
function idNote(a=1,s='図は説明用のイメージ'){txt(s,1244,700,14,DIM,{al:'right',w:700,a})}
// 区間ごとに イーズして動く値。K=[[秒,値],…]
function idK(u,K){if(u<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++){if(u<K[i+1][0])return K[i][1]+(K[i+1][1]-K[i][1])*ease(seg(u,K[i][0],K[i+1][0]))}return K[K.length-1][1]}
function idPhone(px,py,s,a=1,o={}){const c=o.col||INK;rr(px-45*s,py-80*s,90*s,160*s,14*s,{fill:'rgba(8,16,30,.96)',stroke:c,lw:3,a,glow:o.glow});rr(px-37*s,py-62*s,74*s,118*s,6*s,{fill:o.on?'rgba(92,195,199,.28)':'rgba(92,195,199,.07)',a});circ(px,py+68*s,5*s,DIM,{a})}
// 札（1 行）。幅を返す
function idTag(px,py,label,col,a=1,o={}){const sz=o.size||20,w=tw(label,sz,900)+(o.pad??44),h=sz+18;rr(px-w/2,py-h/2,w,h,10,{fill:'#0b1730',stroke:col,lw:o.lw||2.5,a,glow:col,blur:10});circ(px-w/2+13,py,4,col,{a});txt(label,px+7,py+1,sz,o.tc||col,{w:900,a});return w}
// 札（上に日本語、下に略語）
function idTag2(px,py,main,sub,col,a=1,o={}){const ms=o.size||22,w=Math.max(tw(main,ms,900),sub?tw(sub,15,700):0)+(o.pad??46),h=sub?58:ms+20;rr(px-w/2,py-h/2,w,h,10,{fill:'#0b1730',stroke:col,lw:2.5,a,glow:col,blur:10});circ(px-w/2+14,py,4.5,col,{a});txt(main,px+8,py+(sub?-9:1),ms,INK,{w:900,a});if(sub)txt(sub,px+8,py+15,15,col,{w:700,a});return w}
function idSim(px,py,s,a=1,col=GOLD){x.save();x.globalAlpha*=a;x.translate(px,py);x.scale(s,s);x.beginPath();x.moveTo(-22,-30);x.lineTo(8,-30);x.lineTo(22,-16);x.lineTo(22,30);x.lineTo(-22,30);x.closePath();x.fillStyle='rgba(8,16,30,.97)';x.fill();x.strokeStyle=col;x.lineWidth=3;x.shadowColor=col;x.shadowBlur=10;x.stroke();x.shadowBlur=0;x.lineWidth=2;x.strokeRect(-12,-8,24,24);x.beginPath();x.moveTo(-12,4);x.lineTo(12,4);x.moveTo(0,-8);x.lineTo(0,16);x.stroke();x.restore()}
function idEye(px,py,s,col,a=1,o={}){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=3*s;x.shadowColor=col;x.shadowBlur=10;x.beginPath();x.moveTo(px-28*s,py);x.quadraticCurveTo(px,py-26*s,px+28*s,py);x.quadraticCurveTo(px,py+26*s,px-28*s,py);x.stroke();x.restore();circ(px+(o.dx||0)*s,py+(o.dy||0)*s,8*s,col,{a,glow:col})}
function idNode(px,py,w,main,sub,col,a=1,on=0){rr(px-w/2,py-35,w,70,12,{fill:'#0b1730',stroke:col,lw:on?3.6:2.5,a,glow:on?col:null});txt(main,px,py-(sub?8:0),sub?24:26,INK,{w:900,a});if(sub)txt(sub,px,py+19,15,DIM,{w:700,a})}
function idEnv(px,py,col,a=1,stick){rr(px-30,py-21,60,42,6,{fill:'#1c2431',stroke:col,lw:2.5,a,glow:col,blur:10});x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=2;x.beginPath();x.moveTo(px-30,py-21);x.lineTo(px,py+3);x.lineTo(px+30,py-21);x.stroke();x.restore();if(stick)idTag(px+4,py+36,'S-TMSI',BLUE,a,{size:16,pad:34})}
// 電波（from から to の向きにひろがる）
function idWave(px,py,qx,qy,t,col,a=1,n=3){const ang=Math.atan2(qy-py,qx-px),D=Math.hypot(qx-px,qy-py);for(let i=0;i<n;i++){const p=((t*.7)+i/n)%1,r=18+p*(D-30);x.save();x.globalAlpha*=a*(1-p)*.9;x.strokeStyle=col;x.lineWidth=2.5;x.shadowColor=col;x.shadowBlur=10;x.beginPath();x.arc(px,py,r,ang-.42,ang+.42);x.stroke();x.restore()}}
// 盗み見る人と、そのメモ帳（足どりの図で使う）
const IDX=[230,640,1050],IDP=[120,530,940],IDY=470,IDR=540;
function idStage(t,a,o={}){IDX.forEach(px=>tower(px,400,120,'',{a,col:TEAL}));line(40,IDR,1240,IDR,'rgba(147,160,181,.45)',4,{a,dash:[14,12]});
  person(96,626,'',RED,a);txt('盗み見る人',96,682,17,RED,{w:900,a});
  rr(180,584,1060,112,14,{fill:'rgba(8,16,30,.9)',stroke:RED,lw:2,a:a*.8});txt('盗み見る人のメモ',204,602,15,DIM,{al:'left',w:700,a})}
function idPin(px,col,a=1){if(a<=0)return;circ(px,IDR,11,col,{a,glow:col});circ(px,IDR,5,'#fff',{a})}

// ===== 1 題 =====
scene(6,'',TAGI,(u,d,t)=>{bgPlant(t);const a=seg(u,.4,1.2);
  const N=[['回線の名前',GOLD],['電話番号',TEAL],['本体の名前',GREEN],['一時の名札',BLUE],['居場所の名前',RED]];
  const items=N.map((n,i)=>{const th=u*.5+i*Math.PI*2/5;return[n,Math.cos(th)*400,Math.sin(th),i]}).sort((p,q)=>p[2]-q[2]);
  items.forEach(it=>{const k=(it[2]+1)/2;if(it[2]<0)idTag(640+it[1],500+it[2]*95,it[0][0],it[0][1],a*(.35+.25*k),{size:19})});
  idPhone(640,500,.78,a,{col:INK,glow:BLUE,on:1});
  items.forEach(it=>{const k=(it[2]+1)/2;if(it[2]>=0)idTag(640+it[1],500+it[2]*95,it[0][0],it[0][1],a*(.7+.3*k),{size:22})});
  title('識別子','スマホ 1 台が、網の中で持つ名前たち',a,{y:262,size:84,k:'NAMES IN THE NETWORK'})},'warm');
cap(.6,5.4,'1 台のスマホは、網の中で、いくつもの名前で呼ばれている。');ev(.6,'ding');

// ===== 2 入口：機種変更 =====
scene(11,'機種変更で、動く名前と、残る名前',TAGI,(u,d,t)=>{bgPlant(t);
  const A=[250,440],B=[1030,440],S=1.25,aA=seg(u,.3,1),aB=seg(u,1,1.8);
  const o0=ease(seg(u,1.8,3.2)),mv=ease(seg(u,4.6,7)),ins=seg(u,7,7.8);
  const sx=u<4.6?idL(A[0]+10,400,o0):idL(400,880,mv),sy=360-Math.sin(Math.PI*mv)*60;
  const ta=o0*(1-0);
  if(o0>0)idSim(sx,sy,1.15,1,GOLD);
  idPhone(A[0],A[1],S,aA,{col:INK,glow:u<5?BLUE:null,on:u<5});idPhone(B[0],B[1],S,aB,{col:INK,glow:ins>.5?BLUE:null,on:ins>.5});
  txt('いまのスマホ',A[0],316,24,INK,{w:900,a:aA});txt('新しいスマホ',B[0],316,24,INK,{w:900,a:aB});
  // 本体の名前（IMEI）は、それぞれの本体にぶら下がる
  [[A,aA],[B,aB]].forEach((q,i)=>{const e=seg(u,.9+i*.5,1.6+i*.5)*q[1];if(e>0){line(q[0][0],q[0][1]+102,q[0][0],q[0][1]+130,GREEN,2,{a:e});idTag2(q[0][0],q[0][1]+160,'本体の名前','IMEI',GREEN,e)}});
  // SIM についてくる札
  if(o0>0){const g=o0;line(sx,sy+34,sx,sy+60,GOLD,2,{a:g});idTag2(sx,sy+90,'回線の名前','IMSI',GOLD,g);line(sx,sy+119,sx,sy+140,TEAL,2,{a:g});idTag2(sx,sy+170,'電話番号','MSISDN',TEAL,g)}
  if(ins>0){ring(B[0]+0,B[1],86+((t*.6)%1)*60,TEAL,(1-((t*.6)%1))*.5*ins,3)}
  pill('SIM について行く',640,250,GOLD,{a:seg(u,5.4,6.1)*(1-seg(u,8.4,9)),size:22});
  pill('回線の名前と電話番号は、SIM とともに動く',640,250,GOLD,{a:seg(u,8.6,9.2),size:21});
  pill('本体の名前は、元のスマホに残る',A[0]+0,660,GREEN,{a:seg(u,7.6,8.2),size:20})},'warm');
cap(.5,4.4,'スマホを替えて、SIM を差し替える。動く名前と、残る名前がある。');
cap(4.6,8.2,'回線の名前 IMSI と、結びついた電話番号は、SIM とともに動く。');
cap(8.4,10.6,'本体の名前 IMEI は、元のスマホに残る。');ev(.8,'tick');ev(2,'whoosh');ev(7,'ok');ev(7.8,'wake');

// ===== 3 IMSI：桁と持ち主 =====
function idCab(px,py,a,open){rr(px-70,py-62,140,132,10,{fill:'#0b1730',stroke:BLUE,lw:3,a,glow:open>.5?BLUE:null});for(let i=0;i<3;i++){const o=i===1?open*22:0;if(i===1&&open>0)rr(px-48+o*.4,py-72+i*40-open*14,96,26,5,{fill:'#EFDD9A',a:a*open});rr(px-58+o,py-52+i*40+o*.3,116,32,5,{fill:'#142238',stroke:BLUE,lw:2,a});rr(px-16+o,py-40+i*40+o*.3,32,7,3,{fill:BLUE,a:a*.8})}}
scene(12,'IMSI ＝ 回線の、変わらない名前',TAGI,(u,d,t)=>{bgPlant(t);
  const N=15,CW=64,CH=84,X0=160,Y0=232,dig=['0','0','1','0','1'];const rk=seg(u,3.2,3.9);
  for(let i=0;i<N;i++){const a=out(seg(u,.3+i*.07,.8+i*.07));const role=i<3?GOLD:i<5?TEAL:BLUE;let col=mix('#93A0B5',role,rk);
    if(i===5){const f=u>5.2&&u<8?(Math.sin((u-5.2)*5.5)+1)/2:0;col=rk<1?mix('#93A0B5',BLUE,rk):mix(BLUE,TEAL,f)}
    rr(X0+i*CW,Y0,CW-6,CH,10,{fill:'rgba(8,16,30,.96)',stroke:col,lw:3,a,glow:rk>.5?col:null,blur:10});
    if(i<5)txt(dig[i],X0+i*CW+29,Y0+CH/2+2,42,INK,{w:900,a});else txt('●',X0+i*CW+29,Y0+CH/2+2,22,mix('#3d4a63',BLUE,rk),{w:900,a})}
  txt('最大 15 桁',X0,Y0-32,22,GOLD2,{al:'left',w:900,a:seg(u,1,1.6)});
  const b1=seg(u,3.4,4.2),b2=seg(u,3.7,4.5),b3=seg(u,4,4.8),BY=Y0+CH+14;
  path([[X0,BY],[X0,BY+10],[X0+3*CW-6,BY+10],[X0+3*CW-6,BY]],b1,GOLD,3);path([[X0+3*CW,BY],[X0+3*CW,BY+10],[X0+5*CW-6,BY+10],[X0+5*CW-6,BY]],b2,TEAL,3);path([[X0+6*CW,BY],[X0+6*CW,BY+10],[X0+15*CW-6,BY+10],[X0+15*CW-6,BY]],b3,BLUE,3);
  txt('国の番号',X0+3*CW/2-3,BY+42,24,GOLD,{w:900,a:b1});txt('MCC・3 桁',X0+3*CW/2-3,BY+68,15,DIM,{w:700,a:b1});
  txt('事業者の番号',X0+4*CW-3,BY+42,22,TEAL,{w:900,a:b2});txt('MNC',X0+4*CW-3,BY+68,15,DIM,{w:700,a:b2});
  txt('加入者の番号',X0+10.5*CW-3,BY+42,24,BLUE,{w:900,a:b3});txt('MSIN',X0+10.5*CW-3,BY+68,15,DIM,{w:700,a:b3});
  const n5=seg(u,5.2,5.8)*(1-seg(u,8.2,8.8));if(n5>0){txt('2 桁か 3 桁',X0+5*CW+27,Y0-30,20,TEAL,{w:900,a:n5});arrow(X0+5*CW+27,Y0-16,X0+5*CW+27,Y0-3,TEAL,{a:n5,lw:3})}
  const pl=seg(u,4.8,5.6),PY=BY+104;path([[X0,PY],[X0,PY+10],[X0+5*CW-6,PY+10],[X0+5*CW-6,PY]],pl,GOLD2,3);txt('PLMN ID ＝ 国＋事業者',X0+160,PY+36,21,GOLD2,{w:900,a:pl});txt('この章の例は 001-01',X0+160,PY+62,15,DIM,{w:700,a:pl});
  // 持ち主
  const h=seg(u,2.2,3),SY=585;
  idSim(250,SY,1.2,h,GOLD);txt('SIM（USIM）',250,SY+62,20,INK,{w:900,a:h});idCab(1030,SY,h,seg(u,9.9,10.4));txt('HSS（加入者の台帳）',1030,SY+92,20,INK,{w:900,a:h});
  line(290,SY,990,SY,GOLD,3,{a:h*.8,dash:[3,9]});lockIcon(640,SY-4,34,GOLD,h);
  if(u>8.6&&u<10.2){const p=seg(u,8.6,10.2),q=along([[290,SY],[990,SY]],ease(p));if(p<.5||p>.5)idTag(q[0],q[1]-40,'IMSI',GOLD,1,{size:19})}
  const ey=seg(u,10.2,11.6),bounce=Math.sin(ey*Math.PI);if(u>10.2){idEye(640,SY-86+bounce*40,1,RED,seg(u,10.2,10.5)*(1-seg(u,11.4,11.9)));txt('×',640,SY-4,30,RED,{w:900,a:bounce})}
  },'deep');
cap(.4,4.8,'IMSI は最大 15 桁。国、事業者、加入者の番号が並ぶ。');
cap(5,8.2,'前の 2 つが PLMN ID。事業者の桁は 2 桁か 3 桁で、別の網になりうる。');
cap(8.4,11.8,'持つのは SIM と、加入者の台帳 HSS だけ。');ev(.4,'tick');ev(3.4,'ok');ev(5.6,'tick');ev(9,'whoosh');ev(10.2,'ok');ev(10.9,'no');

// ===== 4 変わらない名前は足どりになる =====
scene(9,'変わらない名前は、足どりになる',TAGI,(u,d,t)=>{bgPlant(t);const a=seg(u,.2,.9);idStage(t,a);
  const px=idK(u,[[0,-60],[1,IDP[0]],[3.2,IDP[0]],[4.4,IDP[1]],[5.6,IDP[1]],[6.8,IDP[2]],[9,IDP[2]]]);
  const stop=[[1.2,3.2],[4.6,5.6],[6.9,8.6]];
  stop.forEach((s,k)=>{const sp=seg(u,s[0],s[0]+.4)*(1-seg(u,s[1]-.3,s[1]));if(sp>0)idWave(px+10,IDY-58,IDX[k],330,t,GOLD,sp)});
  // 足どりの線（盗み見る人が、同じ名前をつなぐ）
  const L1=seg(u,4.8,5.4),L2=seg(u,7.1,7.7);if(L1>0)line(IDP[0],IDR,idL(IDP[0],IDP[1],L1),IDR,RED,6,{glow:RED});if(L2>0)line(IDP[1],IDR,idL(IDP[1],IDP[2],L2),IDR,RED,6,{glow:RED});
  stop.forEach((s,k)=>{const pa=seg(u,s[0]+.6,s[0]+1);idPin(IDP[k],GOLD,pa);const sa=seg(u,s[0]+.7,s[0]+1.2);idTag(IDX[k],652,'IMSI',GOLD,sa,{size:19})});
  [0,1].forEach(k=>{const l=seg(u,[4.8,7.1][k],[5.4,7.7][k]);if(l>0)line(IDX[k]+58,652,idL(IDX[k]+58,IDX[k+1]-58,l),652,RED,5,{glow:RED})});
  idPhone(px,IDY,.62,a,{col:INK,glow:BLUE,on:1});
  const tg=seg(u,1.2,1.5)*(1-seg(u,3,3.3))+seg(u,4.6,4.9)*(1-seg(u,5.4,5.7))+seg(u,6.9,7.2)*(1-seg(u,8.3,8.6));if(tg>0)idTag(px,IDY-80,'IMSI',GOLD,Math.min(1,tg),{size:19});
  pill('同じ名前が並ぶと、通った道がつながる',640,330,RED,{a:seg(u,7.6,8.2),size:21});
  idNote(seg(u,1,1.6))},'tense');
cap(.4,4,'空中の声は、だれにでも聞こえる。');
cap(4.2,8.6,'変わらない名前を名のり続けると、通った道が追跡される。');ev(1.3,'tick');ev(4.7,'tick');ev(7,'tick');ev(7.6,'alarm');

// ===== 5 GUTI：付け替える（見せ場）=====
scene(15,'GUTI ＝ 一時の名札を、付け替える',TAGI,(u,d,t)=>{bgPlant(t);const a=seg(u,.2,.9);idStage(t,a);
  const MY=216;IDX.forEach(px=>line(640,MY+34,px,282,DIM,2,{a:a*.7,dash:[4,8]}));
  const mOn=(u>1.6&&u<4)||(u>7&&u<8.8);idNode(640,MY,230,'MME','一時の名前を決める係',BLUE,a,mOn);
  const px=idK(u,[[0,-60],[1,IDP[0]],[5,IDP[0]],[6.2,IDP[1]],[8.6,IDP[1]],[9.8,IDP[2]],[15,IDP[2]]]);
  // 名のる／渡す
  if(u>1.2&&u<2.8)packet([[IDP[0]+10,IDY-60],[IDX[0],300],[640,MY+34]],seg(u,1.2,2.8),'IMSI',GOLD);
  if(u>3&&u<4.8)packet([[640,MY+34],[IDX[0],300],[IDP[0]+10,IDY-60]],seg(u,3,4.8),'GUTI ①',BLUE);
  if(u>6.6&&u<8.4)packet([[640,MY+34],[IDX[1],300],[IDP[1]+10,IDY-60]],seg(u,6.6,8.4),'GUTI ②',GREEN);
  // 足どり
  const sA=seg(u,2.6,3.1),sB=seg(u,6.2,6.7),sC=seg(u,9.8,10.3);
  idPin(IDP[0],GOLD,sA);idPin(IDP[1],BLUE,sB);idPin(IDP[2],GREEN,sC);
  idTag(IDX[0],652,'IMSI',GOLD,sA,{size:19});idTag(IDX[1],652,'GUTI ①',BLUE,sB,{size:19});
  // 付け替えなかったら
  const alt=seg(u,12.2,12.9),alt2=seg(u,12.9,13.6);
  idTag(IDX[2],652,'GUTI ②',GREEN,sC*(1-alt),{size:19});if(alt>0)idTag(IDX[2],652,'GUTI ①',BLUE,alt,{size:19});
  // 「？」でつなげない
  const q1=seg(u,6.4,7)*(1-0),q2=seg(u,10,10.6)*(1-alt);
  [[0,q1],[1,q2]].forEach(([k,q])=>{if(q>0){line(IDX[k]+58,652,IDX[k+1]-58,652,DIM,3,{a:q,dash:[3,9]});txt('？',(IDX[k]+IDX[k+1])/2,652,34,DIM,{w:900,a:q})}});
  if(alt2>0){line(IDX[1]+58,652,idL(IDX[1]+58,IDX[2]-58,alt2),652,RED,6,{glow:RED});line(IDP[1],IDR,idL(IDP[1],IDP[2],alt2),IDR,RED,6,{glow:RED})}
  if(alt>0)circ(IDP[2],IDR,11,BLUE,{a:alt,glow:BLUE});
  idPhone(px,IDY,.62,a,{col:INK,glow:BLUE,on:1});
  [[4.8,BLUE],[8.4,GREEN]].forEach(([k,c])=>{const q=seg(u,k,k+.7);if(q>0&&q<1)ring(px,IDY-30,40+q*70,c,(1-q)*.9,4)});
  // 名札
  const iT=seg(u,1.2,1.5)*(1-seg(u,3.2,3.8)),g1=seg(u,4.8,5.2)*(1-seg(u,8.4,8.8)),g2=seg(u,8.4,8.9)*(1-alt),g1b=alt;
  if(iT>0)idTag(px,IDY-80,'IMSI',GOLD,iT,{size:19});
  if(g1>0)idTag(px,IDY-80,'GUTI ①',BLUE,g1,{size:19});
  if(g2>0)idTag(px,IDY-80,'GUTI ②',GREEN,g2,{size:19});
  if(g1b>0)idTag(px,IDY-80,'GUTI ①',BLUE,g1b,{size:19});
  // 古い札が落ちる
  const fl=seg(u,8.4,9.3);if(fl>0&&fl<1){x.save();x.translate(IDP[1],IDY-80+fl*fl*160);x.rotate(fl*.9);idTag(0,0,'GUTI ①',BLUE,1-fl,{size:19});x.restore()}
  // 字
  pill('初めてだけ、IMSI を名のる',262,198,GOLD,{a:seg(u,1.4,2)*(1-seg(u,3.6,4.2)),size:20});
  pill('以後は GUTI。MME が、ときどき付け替える',262,198,BLUE,{a:seg(u,5,5.6)*(1-seg(u,10.4,11)),size:20});
  pill('付け替えるたびに、足どりが切れる',262,198,GREEN,{a:seg(u,10.4,11)*(1-seg(u,11.9,12.4)),size:21});
  pill('付け替えないと、同じ端末だと追跡されうる',262,198,RED,{a:seg(u,12.9,13.5),size:21});
  idNote(seg(u,1,1.6))},'cool');
cap(.5,5,'初めてだけ IMSI を名のる。MME は、一時の名札 GUTI を渡す。');
cap(6.2,11.6,'MME は、ときどき GUTI を付け替える。名前が変わると、足どりが切れる。');
cap(12.2,14.6,'古い名札を使い続けると、追跡されうる。');ev(1.2,'whoosh');ev(3,'whoosh');ev(4.8,'ok');ev(6.6,'whoosh');ev(8.4,'drop');ev(9.8,'tick');ev(10.4,'ok');ev(12.4,'alarm');

// ===== 6 GUTI の中身 =====
scene(13,'GUTI の中身 ＝ 割り当てた MME が分かる',TAGI,(u,d,t)=>{bgPlant(t);
  const SG=[['MCC＋MNC','国＋事業者',130,GOLD],['MMEGI','16 ビット',160,TEAL],['MMEC','8 ビット',80,BLUE],['M-TMSI','32 ビット',320,GREEN]];
  const X0=290,BY=272,BH=78,sh=ease(seg(u,9.4,10.8));let cx=X0;
  SG.forEach((s,i)=>{const ap=out(seg(u,.4+i*.5,1+i*.5));const fa=i<2?1-sh:1;const dx=i>=2?-140*sh:0,dy=i<2?-sh*50:0;
    rr(cx+dx,BY+dy,s[2]-6,BH,10,{fill:'rgba(8,16,30,.96)',stroke:s[3],lw:3,a:ap*fa,glow:s[3]});
    txt(s[0],cx+dx+(s[2]-6)/2,BY+dy+30,s[2]<100?17:s[2]<120?19:22,INK,{w:900,a:ap*fa});txt(s[1],cx+dx+(s[2]-6)/2,BY+dy+58,14,s[3],{w:700,a:ap*fa});cx+=s[2]});
  txt('GUTI',X0-60,BY+BH/2,26,GOLD,{w:900,a:seg(u,.3,.9)*(1-sh)});
  const g=seg(u,3.2,4)*(1-sh);if(g>0){path([[X0,BY-14],[X0,BY-24],[X0+364,BY-24],[X0+364,BY-14]],g,GOLD2,3,{a:g});txt('GUMMEI ＝ 割り当てた MME の印',X0+182,BY-52,23,GOLD2,{w:900,a:g})}
  const m=seg(u,3.6,4.4)*(1-sh);if(m>0){path([[X0+370,BY+BH+14],[X0+370,BY+BH+24],[X0+684,BY+BH+24],[X0+684,BY+BH+14]],m,GREEN,3,{a:m});txt('その MME の中で、端末を指す番号',X0+527,BY+BH+54,19,GREEN,{w:700,a:m})}
  // 下：新しい MME が、前の MME を探す
  const ln=seg(u,1.4,2.2)*(1-seg(u,9,9.4));const NY=585;
  idNode(250,NY,200,'前の MME','',TEAL,ln,u>7.6&&u<9);idNode(700,NY,200,'いまの MME','',BLUE,ln,u>5.8&&u<8);idPhone(1120,NY-6,.6,ln,{col:INK,on:1});txt('古い GUTI を持つ',1120,NY+64,17,DIM,{w:700,a:ln});
  if(u>4.8&&u<6)packet([[1085,NY],[800,NY]],seg(u,4.8,6),'古い GUTI',BLUE);
  const rd=seg(u,6,6.6)*(1-seg(u,8,8.4));if(rd>0)rr(X0-8,BY-8,386,BH+16,14,{stroke:GOLD,lw:4,a:rd*(1-sh)*(.6+.4*Math.sin(t*9)),glow:GOLD})
  if(u>6.4&&u<8)packet([[600,NY],[350,NY]],seg(u,6.4,8),'',GOLD);pill('前半を読むと、ここだと分かる',475,NY-62,GOLD,{a:seg(u,6.6,7.2)*(1-seg(u,8.6,9)),size:17});
  if(u>8&&u<9.2)packet([[350,NY],[600,NY]],seg(u,8,9.2),'端末の情報',GREEN);
  // 無線では短い形
  const ss=seg(u,10.6,11.4);if(ss>0){path([[440,BY+BH+14],[440,BY+BH+24],[834,BY+BH+24],[834,BY+BH+14]],ss,BLUE,3);txt('S-TMSI ＝ MMEC ＋ M-TMSI（40 ビット）',640,BY+BH+56,23,BLUE,{w:900,a:ss});
    const TY=585,tr=seg(u,11.4,12.6);tower(900,640,110,'',{a:ss,col:TEAL});idPhone(1120,TY-6,.6,ss,{col:INK,on:1});
    if(tr>0&&tr<1)packet([[1085,TY-10],[930,545]],tr,'S-TMSI',BLUE);txt('呼び出しと接続の要求に使う',620,TY+10,22,BLUE,{w:900,a:ss});txt('無線の資源を節約するため、短くする',620,TY+42,18,DIM,{w:700,a:ss})}},'deep');
cap(.4,4.6,'GUTI は、MME を表す前半と、端末の番号でできている。');
cap(4.8,9.2,'古い GUTI を受けた MME は、前半から、割り当てた MME を割り出せる。');
cap(9.6,12.6,'無線では前半を省いた、40 ビットの短い形 S-TMSI を使う。');ev(.4,'tick');ev(.9,'tick');ev(1.4,'tick');ev(1.9,'tick');ev(6.4,'whoosh');ev(8,'ok');ev(10.6,'whoosh');

// ===== 7 ログの読み方 =====
scene(11,'ログの読み方 ＝ 最初の一通に S-TMSI があるか',TAGI,(u,d,t)=>{bgPlant(t);const a=seg(u,.2,.8);
  const LA=250,LB=360,GX=520;
  [[LA,BLUE],[LB,GOLD]].forEach(([y,c])=>line(100,y,1160,y,c,3,{a:a*.5,dash:[3,9]}));
  rr(GX-18,LA-52,36,LB-LA+104,10,{fill:'rgba(11,23,48,.95)',stroke:BLUE,lw:2.5,a,glow:BLUE});txt('MME',GX,LA-72,22,INK,{w:900,a});
  txt('S-TMSI あり',60,LA-42,24,BLUE,{al:'left',w:900,a});txt('S-TMSI なし',60,LB+44,24,GOLD,{al:'left',w:900,a});
  const SA=[800,1000],SB=[680,780,880,980,1080];
  const kA=[[1,140],[2.4,GX],[2.8,GX],[3.6,SA[0]],[4,SA[0]],[4.8,SA[1]],[5.2,SA[1]],[5.8,1150]];
  const kB=[[1,140],[2.4,GX],[2.8,GX],[3.4,SB[0]],[3.8,SB[0]],[4.2,SB[1]],[4.6,SB[1]],[5,SB[2]],[5.4,SB[2]],[5.8,SB[3]],[6.2,SB[3]],[6.6,SB[4]],[7,SB[4]],[7.6,1150]];
  const lit=(s,ts)=>seg(u,ts,ts+.3);
  SA.forEach((s,i)=>circ(s,LA,13,(u>[3.6,4.8][i]+.1?GREEN:DIM),{a,glow:u>[3.6,4.8][i]?GREEN:null}));
  SB.forEach((s,i)=>circ(s,LB,13,(u>[3.4,4.2,5,5.8,6.6][i]+.1?GREEN:DIM),{a,glow:u>[3.4,4.2,5,5.8,6.6][i]?GREEN:null}));
  const ea=u>1&&u<6.4?seg(u,1,1.4):0,eb=u>1&&u<8?seg(u,1,1.4):0;
  if(u>1)idEnv(idK(u,kA),LA,BLUE,Math.min(1,seg(u,1,1.4))*(1-seg(u,5.9,6.3)),true);
  if(u>1)idEnv(idK(u,kB),LB,GOLD,Math.min(1,seg(u,1,1.4))*(1-seg(u,7.7,8.1)),false);
  txt('再接続',1190,LA,24,BLUE,{w:900,a:seg(u,5.6,6.2)});txt('初回',1190,LB,24,GOLD,{w:900,a:seg(u,7.4,8)});
  txt('IMSI を送っている可能性が高い',880,LB+46,18,GOLD,{w:700,a:seg(u,2.8,3.6)});
  pill('このあとの手順が変わる',800,308,INK,{a:seg(u,4.4,5),size:17,tc:INK});
  // 下：ログの名前が 2 つ
  const L=seg(u,6.4,7);txt('ログに並んだ名前',250,478,20,DIM,{w:900,a:L});
  idTag(250,535,'GUTI ①',BLUE,L,{size:22});idTag(250,610,'GUTI ②',GREEN,L,{size:22});
  const cu=1-ease(seg(u,8.4,9.4));rr(660,488,360,180,14,{fill:'#141c2a',stroke:DIM,lw:2.5,a:L});
  idPhone(840,578,.66,L,{col:INK,glow:BLUE,on:1});
  const open=ease(seg(u,8.4,9.4));rr(662,490,356,176*(1-open),12,{fill:'#1c2431',a:L});txt('？',840,545,60,DIM,{w:900,a:L*(1-open)});txt('2 台？',840,615,26,RED,{w:900,a:L*(1-open)*seg(u,7.2,7.8)});
  if(open>.5){const k=seg(u,9.2,9.8);line(310,535,806,566,BLUE,3,{a:k,glow:BLUE});line(310,610,806,590,GREEN,3,{a:k,glow:GREEN});txt('同じ 1 台',840,692,26,GREEN,{w:900,a:k})}
  pill('別の GUTI でも、別の端末とは限らない',560,446,GOLD,{a:seg(u,9.6,10.2),size:20});idNote(seg(u,1,1.6))},'bright');
cap(.4,6,'最初の一通に S-TMSI が付いていれば、再接続。なければ、初回。');
cap(6.4,10.6,'ログに別の GUTI が出ても、同じ端末のことがある。');ev(1,'whoosh');ev(3,'tick');ev(5.8,'ok');ev(7.6,'ok');ev(9,'wake');

// ===== 8 居場所の名前 =====
scene(12,'居場所の名前 ＝ セルと、まとめた単位',TAGI,(u,d,t)=>{bgPlant(t);
  const X0=60,Y0=215,CW=112,CH=82,R=4,C=6,cc=(r,c)=>[X0+c*CW+52,Y0+r*CH+37],HR=1,HC=1;
  const grp=seg(u,3.8,4.6),lst=seg(u,5.6,6.4),pg=seg(u,6.8,7);
  const pos=idK(u,[[8.6,0],[9.6,1],[11.8,1]]);
    for(let r=0;r<R;r++)for(let c=0;c<C;c++){const a=out(seg(u,.3+(r*C+c)*.04,.9+(r*C+c)*.04));const grpc=c<3?GOLD:TEAL;
    const hi=r===HR&&c===HC;let fill='rgba(8,16,30,.9)',st=mix('#93A0B5',grpc,grp);
    // 呼び出し
    if(u>6.8&&u<8.6&&c<3){const wv=seg(u,6.8+(c+r)*.12,7.2+(c+r)*.12)*(1-seg(u,7.6+(c+r)*.08,8.6));if(wv>0)fill=mix('#0b1730',BLUE,wv*.6)}
    const hl=hi&&u>2&&u<4.2;if(hl){fill='rgba(143,211,166,.35)';st=GREEN}
    rr(X0+c*CW,Y0+r*CH,CW-8,CH-8,10,{fill,stroke:st,lw:hl?4:2.2,a,glow:hl?GREEN:null})}
  const hc=cc(HR,HC);if(u>2&&u<4.2){txt('このセル',hc[0],hc[1]-26,20,GREEN,{w:900,a:seg(u,2,2.6)*(1-seg(u,3.8,4.2))})}
  txt('エリア A',X0+150,Y0-24,22,GOLD,{w:900,a:grp});txt('エリア B',X0+490,Y0-24,22,TEAL,{w:900,a:grp});
  if(lst>0){rr(X0-8,Y0-6,3*CW+0,R*CH+0,16,{stroke:BLUE,lw:4,a:lst*(1-seg(u,11.4,11.9)*0),glow:BLUE})}
  // 呼び出しの波
  if(u>6.8&&u<8.6){const q=seg(u,6.8,8.6);for(let i=0;i<2;i++){const p=((u-6.8)*.7+i/2)%1;ring(cc(HR,HC)[0],cc(HR,HC)[1],20+p*220,BLUE,(1-p)*.5*(1-seg(u,8,8.6)),3)}}
  // 端末（点）
  const pc=cc(HR,0);const px=idK(u,[[0,cc(HR,1)[0]],[8.6,cc(HR,1)[0]],[9.8,cc(HR,3)[0]]]),py=cc(HR,1)[1]+10;
  const pa=seg(u,2.4,3);idPhone(px,py,.26,pa,{col:GOLD2,glow:GOLD,on:1});
  // 範囲外
  const out2=seg(u,9.9,10.4);if(out2>0){const oc=cc(HR,3);ring(oc[0],oc[1],30+((t*1.3)%1)*34,RED,out2*(1-((t*1.3)%1)),4);txt('！',oc[0]+36,oc[1]-14,44,RED,{w:900,a:out2})}
  // 右の説明（札の作り）
  const RX=800,e1=seg(u,2.2,3),e2=seg(u,4.2,5),e3=seg(u,6,6.8);
  txt('セルの名前（ECGI）',RX,236,24,GREEN,{al:'left',w:900,a:e1});
  [['PLMN ID',90,GOLD],['基地局',200,TEAL],['セル',80,BLUE]].forEach((s,i)=>{const sx=RX+[0,90,290][i];rr(sx,262,s[1]-6,52,8,{fill:'rgba(8,16,30,.96)',stroke:s[2],lw:2.5,a:e1});txt(s[0],sx+(s[1]-6)/2,289,i?19:15,INK,{w:900,a:e1})});
  txt('20 ビット',RX+190,334,15,DIM,{w:700,a:e1});txt('8 ビット',RX+330,334,15,DIM,{w:700,a:e1});txt('（一般的な読み方）',RX,356,14,DIM,{al:'left',w:700,a:e1});
  txt('まとめた単位（TAI）',RX,420,24,GOLD,{al:'left',w:900,a:e2});
  [['PLMN ID',90,GOLD],['TAC',160,TEAL]].forEach((s,i)=>{const sx=RX+[0,90][i];rr(sx,446,s[1]-6,52,8,{fill:'rgba(8,16,30,.96)',stroke:s[2],lw:2.5,a:e2});txt(s[0],sx+(s[1]-6)/2,473,i?20:15,INK,{w:900,a:e2})});
  txt('16 ビット。セルが放送している',RX,520,16,DIM,{al:'left',w:700,a:e2});
  txt('登録範囲（TAI list）',RX,572,24,BLUE,{al:'left',w:900,a:e3});txt('TAI を最大 16 個並べて、端末に渡す',RX,602,16,DIM,{al:'left',w:700,a:e3});
  pill('リストにない TAC に入った',400,606,RED,{a:seg(u,10.2,10.8),size:20})},'road');
cap(.4,5.4,'セルにも名前があり、まとめた大きな単位 TAI にも名前がある。');
cap(5.6,8.6,'網は端末に、TAI を並べた登録範囲を渡し、その範囲で呼び出す。');
cap(8.8,11.8,'リストにない TAC のセルに入ると、端末は気づく。');ev(2.2,'tick');ev(4,'ok');ev(6,'ok');ev(6.9,'ping');ev(10,'no');

// ===== 9 名前が住所になる =====
function idTile(px,py,label,col,a=1,sz=21,o={}){const w=tw(label,sz,900)+(o.pad??24),h=sz+22;rr(px-w/2,py-h/2,w,h,9,{fill:'#0b1730',stroke:col,lw:o.lw||2.5,a,glow:o.glow?col:null,blur:12});txt(label,px,py+1,sz,o.tc||INK,{w:900,a});return w}
scene(11,'名前が、探す相手の住所になる',TAGI,(u,d,t)=>{bgPlant(t);
  const PT=[['tac-lb34',GOLD],['tac-hb12',GOLD2],['tac',INK],['epc',INK],['mnc001',TEAL],['mcc001',BLUE],['3gppnetwork.org',INK]];
  const widths=PT.map(p=>tw(p[0],21,900)+24),tot=widths.reduce((q,r)=>q+r,0)+14*(PT.length-1),pc=[];{let c=640-tot/2;PT.forEach((p,i)=>{pc.push(c+widths[i]/2);c+=widths[i]+14})}
  const rowY=350,s1=seg(u,.6,1.4),sp=ease(seg(u,1.6,2.6)),sw=ease(seg(u,2.9,4.1)),fly=ease(seg(u,4.3,5.1)),arr=seg(u,5.0,5.3);
  // 1 TAC を 2 つに割って、入れかえる
  if(sp<.02)idTile(640,250,'TAC 0x1234（例）',GOLD,s1*(1-seg(u,1.6,1.9)),36,{glow:1});
  else{const x12=idL(idL(640,540,sp),740,sw),x34=idL(idL(640,740,sp),540,sw),sn=Math.sin(Math.PI*sw)*52,al=1-arr;
    const p12=[idL(x12,pc[1],fly),idL(250-sn,rowY,fly)],p34=[idL(x34,pc[0],fly),idL(250+sn,rowY,fly)],sz=idL(64,21,fly);
    if(al>0){idTile(p12[0],p12[1],'12',GOLD2,al,sz,{glow:1});idTile(p34[0],p34[1],'34',GOLD,al,sz,{glow:1});
      txt('上位バイト',x12,330,20,DIM,{w:700,a:al*sp*(1-sw)*(1-fly)});txt('下位バイト',x34,330,20,DIM,{w:700,a:al*sp*(1-sw)*(1-fly)});
      txt('下位が先',640,176,30,GOLD,{w:900,a:seg(u,3.7,4.2)*(1-fly)})}}
  // 2 名前の部品が連なる
  PT.forEach((p,i)=>{let ap=i<2?arr:out(seg(u,5.0+(i-2)*.38,5.5+(i-2)*.38));ap*=1-seg(u,8.4,8.9);if(ap>0){idTile(pc[i],rowY+(i<2?0:(1-ap)*14),p[0],p[1],ap,21,{tc:p[1]===INK?INK:p[1]});if(i<PT.length-1)txt('.',pc[i]+widths[i]/2+7,rowY+10,26,DIM,{w:900,a:ap})}});
  const mn=seg(u,5.6,6.2)*(1-seg(u,7,7.4));if(mn>0){pill('MNC は 3 桁にそろえる（01 → 001）',640,422,TEAL,{a:mn,size:18})}
  // 3 DNS で引く
  const dn=seg(u,.6,1.4);const DY=560;
  if(dn>0){rr(560,DY-48,160,96,12,{fill:'#0b1730',stroke:GOLD,lw:3,a:dn,glow:GOLD});for(let i=0;i<4;i++)line(584,DY-26+i*17,696,DY-26+i*17,'rgba(239,221,154,.5)',2,{a:dn});txt('DNS（名前を引く本）',640,DY+78,20,GOLD,{w:900,a:dn})}
  if(u>7&&u<8.2)packet([[640,rowY+30],[640,DY-52]],seg(u,7,8.2),'この名前の住所は？',GOLD);
  const r0=seg(u,1,1.6)*(1-seg(u,8.2,8.5)),r1=seg(u,8.2,8.9)*(1-seg(u,8.9,9.4));if(r0>0){rr(915,DY-35,230,70,12,{stroke:GREEN,lw:2.5,a:r0*.6,dash:[8,7]});txt('S-GW や MME',1030,DY,26,GREEN,{w:900,a:r0*.5});arrow(722,DY,912,DY,DIM,{a:r0*.6,lw:3,dash:[4,7]})}idNode(1030,DY,230,'S-GW や MME','',GREEN,r1,r1>0.5);if(r1>0)arrow(722,DY,912,DY,GREEN,{a:r1,lw:4});
  // 4 APN も同じ
  const ap2=seg(u,8.9,9.5);if(ap2>0){const A2=[['internet',BLUE],['.apn',INK],['.epc',INK],['.mnc001.mcc001',TEAL],['.3gppnetwork.org',INK]];let wsum=A2.map(p=>tw(p[0],21,900)+22),tt=wsum.reduce((a,b)=>a+b,0)+8*(A2.length-1),c3=640-tt/2;A2.forEach((p,i)=>{idTile(c3+wsum[i]/2,rowY,p[0],p[1],ap2,21,{tc:p[1]});c3+=wsum[i]+8});
    txt('接続先の名前（APN）から',640,290,26,BLUE,{w:900,a:ap2})}
  const r2=seg(u,10.2,10.8);if(r2>0){idNode(1030,DY,230,'P-GW','',GREEN,r2,1);arrow(722,DY,912,DY,GREEN,{a:r2,lw:4})}else if(u>9.3&&u<10.2){rr(915,DY-35,230,70,12,{stroke:GREEN,lw:2.5,a:.6,dash:[8,7]});txt('？',1030,DY,34,GREEN,{w:900,a:.6})}
  idNote(0)},'cool');
cap(.4,4.4,'居場所の名前は、探す相手の住所にもなる。TAC は、下位バイトから先に並べる。');
cap(4.6,8.8,'部品をつなげた名前を、DNS で引くと、S-GW や MME が見つかる。');
cap(9,10.8,'接続先の名前 APN も同じで、P-GW を探す。');ev(.8,'tick');ev(2.9,'whoosh');ev(4.6,'tick');ev(7,'whoosh');ev(8.4,'ok');ev(10.4,'ok');

// ===== 10 通り道の番号と、トンネルの番号 =====
scene(12,'通り道の番号と、トンネルの番号',TAGI,(u,d,t)=>{bgPlant(t);const a=seg(u,.2,.8);
  const HX=i=>150+i*98,HY=370;idNode(640,216,260,'MME','番号を割り当てる係',BLUE,a,u>1&&u<4.6);
  for(let i=0;i<11;i++){const ha=a;circ(HX(i),HY,9,DIM,{a:ha});txt(String(5+i),HX(i),HY-38,26,i===0?GOLD:INK,{w:900,a:ha});
    const tk=1.2+i*.3,f=seg(u,tk,tk+.5);if(f>0){const tx=idL(640,HX(i),ease(f)),ty=idL(262,438,ease(f))-Math.sin(Math.PI*f)*40;
      if(f<1)tokenDraw(tx,ty,1);else{line(HX(i),HY+9,HX(i),414,DIM,2);tokenDraw(HX(i),438,1)}}}
  function tokenDraw(px,py,al){rr(px-30,py-22,60,44,10,{fill:'#3a2d08',stroke:GOLD,lw:2.5,a:al,glow:GOLD,blur:8});txt('道',px,py+1,24,GOLD2,{w:900,a:al})}
  pill('通り道の番号 EBI は、1 台につき最大 11 本',640,520,GOLD,{a:seg(u,4.2,4.8)*(1-seg(u,6.6,7)),size:20});
  const f12=seg(u,4.6,5.6);if(f12>0&&f12<1){const bx=idL(640,HX(10)+30,ease(Math.min(1,f12*1.4))),by=idL(262,438,ease(Math.min(1,f12*1.4)));const bk=seg(u,5.2,5.9);tokenDraw(idL(bx,bx-90,bk),by-bk*80,1-bk)}
  if(u>5.2&&u<6.2){txt('×',HX(10)+30,HY+120,56,RED,{w:900,a:seg(u,5.2,5.4)*(1-seg(u,5.8,6.2))})}
  // 下：トンネルの番号
  const b=seg(u,6.6,7.2),SY=620;idNode(240,SY,200,'送る側','',TEAL,b);idNode(1040,SY,200,'受け取る側','',GREEN,b,u>10.3?1:0);
  line(340,SY,940,SY,DIM,3,{a:b,dash:[3,10]});
  if(u>7.4&&u<9)packet([[940,SY-56],[640,SY-110],[340,SY-56]],seg(u,7.4,9),'トンネルの番号（TEID）',GREEN);
  const tk=seg(u,9,9.5);if(tk>0)idTag(240,SY-82,'TEID',GREEN,tk,{size:20});
  for(let i=0;i<3;i++){const q=seg(u,9.6+i*.35,10.9+i*.35);if(q>0&&q<1){const p=along([[340,SY],[940,SY]],q);rr(p[0]-24,p[1]-20,48,40,6,{fill:'#1c2431',stroke:TEAL,lw:2.5,glow:TEAL,blur:8});idTag(p[0],p[1]-44,'TEID',GREEN,1,{size:15,pad:28})}}
  pill('番号を決めるのは、受け取る側',640,SY+64,GREEN,{a:seg(u,9.8,10.4),size:19});
  idNote(seg(u,1,1.6))},'road');
cap(.4,5.8,'通り道の番号 EBI は 5 から 15 まで。1 台につき最大 11 本。');
cap(7.4,11.8,'トンネルの番号 TEID は、受け取る側が決めて、送る側に教える。');ev(1.2,'tick');ev(2.4,'tick');ev(3.6,'tick');ev(5.2,'no');ev(7.4,'whoosh');ev(9.6,'tick');ev(10.9,'ok');

// ===== 11 終 =====
scene(10,'',TAGI,(u,d,t)=>{endcard(u,t,'名札は、付け替わる。','識別子：何を指し、だれが決め、どこで見えるかで見分ける')},'bright');
cap(.8,6.5,'5G では呼び方が変わる。けれど、見分ける軸は同じだ。');ev(2,'big');
