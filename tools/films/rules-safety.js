const TAGR=['RULES AND SAFETY',GOLD];
// ---------- 台本内の小さな部品（rs 接頭辞）----------
const rsL=(a,b,k)=>a+(b-a)*k;
function rsNote(s,a=1){txt(s,1244,700,14,DIM,{al:'right',w:700,a})}
function rsBox(px,py,w,h,label,col,a=1,o={}){rr(px,py,w,h,o.r??12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:o.lw||3,a,glow:o.glow?col:null,dash:o.dash});if(label)txt(label,px+w/2,py+h/2+1,o.size||20,o.tc||INK,{w:900,a})}
// 記録の帯（cx,cy は中心）。左の 3 本の目盛りが「記録の行」のしるし
function rsRec(cx,cy,w,label,col,a=1,o={}){const h=o.h||44;rr(cx-w/2,cy-h/2,w,h,10,{fill:'rgba(8,16,30,.95)',stroke:col,lw:o.lw||2.5,a,glow:o.glow?col:null,blur:12,dash:o.dash});for(let i=0;i<3;i++)rr(cx-w/2+12+i*11,cy-h*.2,7,h*.4,2,{fill:col,a:a*(.3+.22*i)});if(label)txt(label,cx+16,cy+1,o.size||21,o.tc||INK,{w:900,a})}
function rsEnv(cx,cy,w,h,col,a=1){rr(cx-w/2,cy-h/2,w,h,8,{fill:'#1c2431',stroke:col,lw:3,a,glow:col,blur:14});x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=2.5;x.lineJoin='round';x.beginPath();x.moveTo(cx-w/2+3,cy-h/2+5);x.lineTo(cx,cy+h*.1);x.lineTo(cx+w/2-3,cy-h/2+5);x.stroke();x.restore()}
function rsShield(px,py,s,col,a=1){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=3;x.shadowColor=col;x.shadowBlur=12;x.lineJoin='round';x.beginPath();x.moveTo(px,py-s);x.lineTo(px+s*.8,py-s*.55);x.lineTo(px+s*.7,py+s*.25);x.lineTo(px,py+s);x.lineTo(px-s*.7,py+s*.25);x.lineTo(px-s*.8,py-s*.55);x.closePath();x.stroke();x.restore()}
function rsBadge(px,py,col,a=1){rr(px-17,py-22,34,44,6,{fill:'#1c2431',stroke:col,lw:2.5,a,glow:col,blur:10});circ(px,py-6,6,col,{a});rr(px-10,py+6,20,5,2,{fill:col,a})}
function rsBuild(px,py,col,a=1){rr(px-22,py-62,44,62,4,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a});for(let i=0;i<3;i++)for(let j=0;j<2;j++)rr(px-14+j*16,py-52+i*17,10,10,2,{fill:col,a:a*.7})}
function rsDev(px,py,col,a=1){rr(px-28,py-18,56,36,8,{fill:'#1c2431',stroke:col,lw:3,a,glow:col,blur:10});line(px+18,py-18,px+18,py-34,col,3,{a});circ(px+18,py-37,4,col,{a});circ(px-12,py,5,col,{a:a*.7})}
function rsKey(u,K){if(u<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++){if(u<K[i+1][0])return K[i][1]+(K[i+1][1]-K[i][1])*ease(seg(u,K[i][0],K[i+1][0]))}return K[K.length-1][1]}
// 懐中電灯の光（担当者→棚）
function rsBeam(top,bot,a,col){x.save();x.globalAlpha*=a;const g=x.createLinearGradient(180,0,585,0);g.addColorStop(0,'rgba(239,221,154,.5)');g.addColorStop(1,'rgba(239,221,154,.08)');x.fillStyle=g;x.beginPath();x.moveTo(180,392);x.lineTo(585,top);x.lineTo(585,bot);x.closePath();x.fill();x.strokeStyle=col;x.lineWidth=2;x.globalAlpha*=.6;x.beginPath();x.moveTo(180,392);x.lineTo(585,top);x.moveTo(180,392);x.lineTo(585,bot);x.stroke();x.restore()}
function rsHatch(px,py,w,h,col,a,r=18){x.save();x.globalAlpha*=a;x.beginPath();x.roundRect(px,py,w,h,r);x.clip();x.strokeStyle=col;x.lineWidth=2;for(let k=-h;k<w;k+=22){x.beginPath();x.moveTo(px+k,py+h);x.lineTo(px+k+h,py);x.stroke()}x.restore()}
// 国ごとに形のちがう関門（点線）。k=0 角丸の四角、1 六角形、2 三角形
function rsGate(px,py,k,col,a){if(a<=0)return;x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=4;x.setLineDash([9,7]);x.shadowColor=col;x.shadowBlur=12;x.fillStyle='rgba(8,16,30,.9)';x.beginPath();
  if(k===0)x.roundRect(px-34,py-34,68,68,10);
  else if(k===1){for(let i=0;i<6;i++){const an=Math.PI/3*i-Math.PI/2,qx=px+Math.cos(an)*40,qy=py+Math.sin(an)*40;i?x.lineTo(qx,qy):x.moveTo(qx,qy)}x.closePath()}
  else{x.moveTo(px,py-42);x.lineTo(px+40,py+30);x.lineTo(px-40,py+30);x.closePath()}
  x.fill();x.stroke();x.restore()}
function rsApp(kind,px,a,col,gl){if(kind===0)person(px,492,'',col,a);else if(kind===1){rsBuild(px,506,col,a);txt('法人',px,536,18,INK,{w:900,a})}else{rsDev(px,488,col,a);txt('IoT',px,536,18,INK,{w:900,a})}}

// 1 題
scene(6,'',TAGR,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  const X=i=>140+i*200,Y=450,N=['通信の秘密','本人確認','個人情報・位置情報','設備・事故・緊急通報','端末の認証','セキュリティの運用'];
  const p=ease(seg(u,1.4,4.4)),cx=X(0)+p*(X(5)-X(0));
  line(X(0),Y,X(5),Y,'rgba(147,160,181,.35)',3,{a,dash:[3,10]});if(p>0)line(X(0),Y,cx,Y,GOLD,4,{a:a*.8,glow:GOLD});
  N.forEach((s,i)=>{const lit=p>0&&cx>=X(i)-2;circ(X(i),Y,13,lit?GOLD:'#2a3447',{a,glow:lit?GOLD:null});txt(s,X(i),Y+42,17,lit?INK:DIM,{w:900,a})});
  chip(cx,Y-50-Math.abs(Math.sin(p*6*Math.PI))*14,50,{a,on:1});
  title('制度と安全（概説）','通信の秘密から、端末の認証まで',a,{y:240,size:80,k:'RULES AND SAFETY'});
  pill('概説です。法的な助言ではありません',640,580,GOLD,{a:seg(u,3.4,4.2),size:24});
  txt('条文の番号、罰則、数値の基準は書きません',640,630,20,DIM,{w:700,a:seg(u,4,4.8)})},'warm');
cap(.8,5.6,'制度を場面ごとに見渡す。概説であり、法的な助言ではない。');ev(.6,'ding');ev(1.6,'tick');ev(2.6,'tick');ev(3.6,'tick');

// 2 通信の秘密：守る輪が内容から構成要素へ、運用の画面の記録まで広がる
scene(10,'通信の秘密は、内容だけでなく構成要素も',TAGR,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.3,1)),k=ease(seg(u,2.6,4));
  const rx=rsL(215,40,k),ry=rsL(220,185,k),rw=rsL(250,600,k),rh=rsL(185,415,k);
  rr(rx,ry,rw,rh,rsL(40,56,k),{fill:'rgba(217,184,74,.05)',stroke:GOLD,lw:3,dash:[10,8],a:a0,glow:GOLD});
  txt('守る対象',rx+22,ry+26,20,GOLD2,{al:'left',w:900,a:a0});
  rsEnv(340,315,140,92,GOLD,a0);lockIcon(400,350,34,GOLD,a0);txt('通信の内容',340,388,22,GOLD,{w:900,a:a0});
  // 運用の画面（右）
  card(700,200,530,400,DIM,a0,0);txt('いつもの運用の画面',965,232,20,DIM,{w:900,a:a0});
  const TG=[['だれが',150,270],['いつ',530,270],['どこで',150,345],['だれと',530,345]];
  TG.forEach((g,i)=>{const p=ease(seg(u,3.2+i*.2,4.2+i*.2));if(p<=0)return;const px=rsL(340,g[1],p),py=rsL(315,g[2],p);pill(g[0],px,py,TEAL,{size:22,a:p});lockIcon(px+(g[1]<340?-66:66),py-4,22,TEAL,seg(u,4.2+i*.2,4.6+i*.2))});
  const R=[['基地局の接続記録',TEAL],['位置の履歴',BLUE],['通話の相手の情報',GREEN]];
  R.forEach((r,i)=>{const p=ease(seg(u,5+i*.45,6.3+i*.45)),sx=rsL(965,340,p),sy=rsL(310+i*80,455+i*55,p);
    rr(750,310+i*80-22,430,44,10,{stroke:DIM,lw:1.5,dash:[6,6],a:a0*.7*p});
    rsRec(sx,sy,430,r[0],r[1],a0*seg(u,0,.6),{h:44,size:22,glow:p>=1});
    lockIcon(sx+188,sy-6,26,r[1],seg(u,6.3+i*.45,6.7+i*.45))});
  pill('運用で扱うデータの多くが、ここに触れる',640,650,GOLD,{a:seg(u,7.6,8.2),size:22});
  rsNote('封筒は、通信の内容をたとえた絵',seg(u,1,1.6))},'warm');
cap(.4,3.3,'通信の秘密が守るのは、通信の内容だけではない。');cap(3.5,7,'だれが、いつ、どこで、だれと通信したか。構成要素も、守る対象だ。');cap(7.2,9.8,'基地局の接続記録も、位置の履歴も、ここに触れる。');
ev(.6,'tick');ev(2.6,'whoosh');ev(3.4,'tick');ev(3.8,'tick');ev(5.2,'tick');ev(5.7,'tick');ev(6.1,'tick');ev(7.8,'ok');

// 3 記録に触れる：光が細まり、権限の門を通り、記録が残る
scene(14,'記録に触れるときの基本姿勢',TAGR,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1));
  const n=ease(seg(u,5.6,6.8)),gate=seg(u,7.4,7.8)*(1-seg(u,9.1,9.5)),bdg=ease(seg(u,7.8,8.6));
  const cur=u<4.6?-1:u<5.6?0:u<7.4?1:u<9.6?2:3;
  // 棚
  txt('利用者の通信の記録',735,262,20,DIM,{w:900,a:a0});
  for(let i=0;i<7;i++){const inr=i===2||i===3,lit=inr&&n>.5;rsRec(735,292+i*42,300,'',lit?GOLD:BLUE,a0*(1-.78*n*(inr?0:1)),{h:34,glow:lit})}
  // 光
  rsBeam(rsL(268,358,n),rsL(568,436,n),a0*seg(u,.5,1.2)*(1-gate*.9),GOLD);
  // 担当者
  person(110,400,u<8.6?'運用の担当':'権限のある人',u<8.6?DIM:GOLD,a0);
  if(bdg>.02)rsBadge(rsL(300,192,bdg),rsL(560,372,bdg),GOLD,bdg);
  // 問い
  const bq=seg(u,.9,1.5);rr(190,180,500,66,18,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:3,a:bq,glow:RED,blur:12});line(215,246,142,345,RED,3,{a:bq});
  txt('「障害の対応のためなら、見てよいか」',405,213,25,INK,{w:900,a:bq});txt('？',655,213,42,RED,{w:900,a:bq*(.8+.2*Math.sin(t*5))});
  // ① 目的の札
  pill('目的：障害の切り分け',350,300,GOLD,{a:seg(u,4.6,5.2),size:21});
  // ② 範囲
  pill('必要な範囲だけ',350,500,TEAL,{a:seg(u,5.8,6.4),size:21});
  // ③ 門
  const ga=seg(u,7.4,7.7)*(1-seg(u,9.3,9.6)),gy=330-(1-seg(u,7.4,7.8))*120-seg(u,9.1,9.5)*130;
  if(ga>0)rr(412,gy,16,140,4,{fill:'rgba(240,117,106,.35)',stroke:RED,lw:3,a:ga,glow:RED});
  // 作業の記録
  card(960,260,270,320,TEAL,a0,0);txt('作業の記録',1095,292,22,TEAL,{w:900,a:a0});
  [['目的',GOLD],['範囲',TEAL],['見たこと',BLUE]].forEach((r,i)=>{const py=350+i*68;txt(r[0],985,py,19,INK,{al:'left',w:900,a:a0});rr(1065,py-8,150,16,6,{stroke:'rgba(147,160,181,.45)',lw:1.5,a:a0});rr(1065,py-8,150*seg(u,9.8+i*.5,10.4+i*.5),16,6,{fill:r[1],a:a0,glow:r[1],blur:8})});
  // 道すじ（いま何段目か）
  const P=[['① 目的を言葉にする',170,GOLD],['② 必要な範囲に絞る',470,TEAL],['③ 権限のある人が見る',785,BLUE],['④ 記録を残す',1095,GREEN]];
  P.forEach((p,i)=>pill(p[0],p[1],640,cur>=i?p[2]:DIM,{size:21,a:a0*(cur>=i?1:.55),glow:cur===i?p[2]:null}));
  [[294,356],[594,648],[918,1004]].forEach((q,i)=>arrow(q[0],640,q[1],640,DIM,{a:a0*.7,lw:3,h:9}));
  // 結論は出さない → 専門の部署へ
  const cs=seg(u,11.6,12.3);if(cs>0){arrow(700,213,700+215*cs,213,GREEN,{lw:3,h:11,dash:[8,6],a:cs});pill('専門の部署に相談',1040,213,GREEN,{size:23,a:seg(u,12,12.6)})}},'warm');
cap(.4,4.4,'障害の切り分けで、利用者の記録を見る場面がある。「見てよいか」。');cap(4.6,8.6,'この章は結論を出さない。迷ったときの順は、目的、範囲、権限、記録の四つ。');cap(8.8,13.4,'必要な最小限にし、目的の外には使わない。判断が分かれたら、専門の部署へ。');
ev(1,'tick');ev(4.7,'tick');ev(5.8,'whoosh');ev(7.4,'thud');ev(8.5,'ok');ev(9.2,'up');ev(9.9,'tick');ev(10.4,'tick');ev(10.9,'tick');ev(11.8,'ok');

// 4 本人確認：契約の入口の関門
scene(11,'契約の入口で、契約者がだれかを確かめる',TAGR,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1));
  const GX=551,T0=[1.3,3,4.7],COL=[GOLD,TEAL,BLUE];
  txt('目的：不正な利用の防止',GX,200,25,GOLD2,{w:900,a:seg(u,.4,1)});txt('回線を使った犯罪を防ぐため',GX,236,18,GREEN,{w:700,a:seg(u,.8,1.4)});
  pill('契約の入口',GX,282,GOLD,{size:20,a:a0});
  line(60,506,1220,506,'rgba(147,160,181,.4)',2,{a:a0});
  rr(490,306,122,24,8,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a:a0,glow:GOLD,blur:10});rr(500,330,22,176,6,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a:a0});rr(580,330,22,176,6,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a:a0});
  rsShield(GX,400,28,GOLD,a0*(.6+.4*Math.sin(t*3)));
  // 回線の道と、出口の基地局
  line(640,470,1110,470,'rgba(147,160,181,.45)',3,{a:a0,dash:[3,10]});tower(1170,506,150,'回線',{a:a0});
  let scan=-1;
  for(let k=0;k<3;k++){const q=T0[k];let sh=0;for(let j=0;j<k;j++)sh+=ease(seg(u,T0[j]+1.2,T0[j]+1.6));
    const xq=410-(k-sh)*110,g1=ease(seg(u,q,q+.8)),ex=ease(seg(u,q+1.2,q+1.9));let px=xq*(1-g1)+GX*g1;px+=ex*130;
    const al=a0*(1-seg(u,q+1.7,q+2.2));
    rsApp(k,px,al,k===0?INK:INK);
    const ok=u>q+1.2;
    if(!ok)txt('？',px,415,38,DIM,{w:900,a:al});else pill('契約者',px,415,GREEN,{size:17,a:al*seg(u,q+1.2,q+1.5)});
    if(u>q+.8&&u<q+1.2)scan=Math.max(scan,(u-q-.8)/.4);
    // 回線の駒
    const cp=seg(u,q+1.3,q+3);if(cp>0&&cp<1){chip(rsL(660,1100-k*44,ease(cp)),470,34,{a:1,on:1})}
    if(cp>=1){chip(1100-k*44,470,34,{a:1,on:1});ring(1150,430,18+(u-q-3)*30,GOLD,clamp(1-(u-q-3)/.6))}}
  if(scan>=0)line(524,340+scan*150,578,340+scan*150,TEAL,3,{glow:TEAL});
  // 商品の設計の段階 → 対象と方法のつまみ
  const dz=seg(u,6.2,6.8);rsBox(60,585,250,56,'商品の設計の段階',BLUE,dz,{size:20});
  arrow(312,610,484,566,BLUE,{a:dz,lw:3,h:10});
  [['対象',521],['方法',581]].forEach((c,i)=>{const sa=ease(seg(u,6.8+i*.3,7.6+i*.3));circ(c[1],556,20,'rgba(8,16,30,.95)',{a:dz});circ(c[1],556,20,BLUE,{stroke:1,lw:3,a:dz,glow:BLUE});const an=-2.4+sa*(1.6+i*.5);line(c[1],556,c[1]+Math.cos(an)*15,556+Math.sin(an)*15,GOLD2,3,{a:dz});txt(c[0],c[1],592,16,INK,{w:900,a:dz})});
  const pa=seg(u,8,8.6);pill('細部は、法令と指針で確かめる',860,613,GREEN,{size:19,a:pa});arrow(1006,613,1050,613,DIM,{a:pa,lw:3,h:9});pill('営業',1085,613,GOLD,{size:19,a:seg(u,8.4,9)});pill('法務',1165,613,TEAL,{size:19,a:seg(u,8.7,9.3)});
  txt('携帯音声通信事業者による契約者等の本人確認等及び携帯音声通信役務の不正な利用の防止に関する法律',640,682,15,DIM,{w:700,a:seg(u,.8,1.4)})},'warm');
cap(.4,4.2,'契約の入口で、契約者がだれかを確かめる。目的は、不正な利用の防止だ。');cap(4.4,6.9,'法人やIoTの契約でも、考え方は変わらない。');cap(7,10.8,'対象と方法は設計で決める。細部は法令と指針で確かめ、営業と法務へつなぐ。');
ev(.8,'tick');ev(2.1,'ok');ev(3.8,'ok');ev(5.5,'ok');ev(6.8,'tick');ev(7.4,'click');ev(8.2,'tick');

// 5 個人情報と位置情報：2 つの円の重なり、そして保持・最小化・委託先
scene(11,'個人情報と位置情報',TAGR,(u,d,t)=>{bgPlant(t);
  const fa=out(seg(u,.3,1))*(1-seg(u,4,4.6)),m=ease(seg(u,.8,2.2)),dd=rsL(380,200,m),cL=640-dd/2,cR=640+dd/2;
  if(fa>0){circ(cL,360,150,GOLD,{a:fa*.07});circ(cR,360,150,TEAL,{a:fa*.07});
    x.save();x.beginPath();x.arc(cL,360,150,0,7);x.clip();circ(cR,360,150,RED,{a:fa*.2});x.restore();
    circ(cL,360,150,GOLD,{stroke:1,lw:3.5,a:fa,glow:GOLD});circ(cR,360,150,TEAL,{stroke:1,lw:3.5,a:fa,glow:TEAL});
    txt('通信の秘密',cL-40,190,24,GOLD,{w:900,a:fa});txt('個人情報',cR+40,190,24,TEAL,{w:900,a:fa});
    const p=ease(seg(u,2.3,3));pill('位置情報',640,rsL(250,360,p),INK,{size:24,a:fa*p});
    pill('扱いを慎重に決める',640,528,RED,{size:21,a:fa*seg(u,3.1,3.7)});
    const la=fa*seg(u,.8,1.4);txt('個人情報の扱いの軸',640,566,16,DIM,{w:700,a:la});txt('個人情報の保護に関する法律',640,594,20,TEAL,{w:900,a:la});txt('電気通信事業における個人情報等の保護に関するガイドライン',640,622,18,TEAL,{w:700,a:la})}
  // 3 つの装置
  const PX=[60,455,850],PY=190,PW=370,PH=410,CL=[GOLD,TEAL,GREEN];
  const pa=i=>out(seg(u,4.6+i*.15,5.3+i*.15)),ac=i=>seg(u,5+i*2,5.6+i*2);
  const HD=[['保持の期間',['目的に必要な期間にとどめる']],['最小化',['集める項目を、目的に合わせて絞る']],['委託先の管理',['渡した先の扱いまで、','契約と運用で管理する']]];
  HD.forEach((h,i)=>{const a=pa(i);if(a<=0)return;const e=.45+.55*ac(i);card(PX[i],PY,PW,PH,CL[i],a*e,0);txt(h[0],PX[i]+PW/2,PY+38,27,CL[i],{w:900,a:a*e});h[1].forEach((s,k)=>txt(s,PX[i]+PW/2,PY+76+k*26,18,INK,{w:700,a:a*e}))});
  // 保持：期間を過ぎた記録が帯から落ちる
  {const a=ac(0);if(a>0){const v=Math.max(0,u-5.2);line(90,450,400,450,'rgba(147,160,181,.45)',3,{a,dash:[3,9]});
    line(100,405,300,405,GOLD,3,{a});line(100,398,100,412,GOLD,3,{a});line(300,398,300,412,GOLD,3,{a});txt('目的に必要な期間',200,382,17,GOLD2,{w:900,a});
    for(let i=0;i<5;i++){const px=90+(((v*.13)+i/5)%1)*310,out_=seg(px,300,350),al=a*seg(px,90,125)*(1-out_);if(al>0){const py=450+seg(px,300,370)*28,col=px<300?GOLD:RED;rr(px-27,py-17,54,34,6,{fill:'rgba(8,16,30,.95)',stroke:col,lw:2.5,a:al});for(let q=0;q<3;q++)line(px-16,py-7+q*7,px+16,py-7+q*7,col,2,{a:al*.8})}}}}
  // 最小化：必要でない項目の列が落ちる
  {const a=ac(1);if(a>0){rr(485,330,320,150,12,{fill:'rgba(8,16,30,.95)',stroke:TEAL,lw:2.5,a});
    for(let i=0;i<6;i++){const keep=i===1||i===4,dt=6.9+i*.14,dy=keep?0:ease(seg(u,dt,dt+.7))*110,al=a*(keep?1:1-seg(u,dt+.3,dt+.8));rr(498+i*50,348+dy,38,114,6,{fill:keep?TEAL:'rgba(147,160,181,.45)',a:al,glow:keep&&u>7.6?TEAL:null,blur:12})}}}
  // 委託先：渡した先へ綱が張られたまま
  {const a=ac(2);if(a>0){const mv=ease(seg(u,9,9.9)),cx2=rsL(925,1100,mv);rsBox(1090,360,120,80,'委託先',GREEN,a,{size:22,ty:undefined});
    if(mv<1)rsRec(cx2,400,100,'',GOLD,a*(1-seg(mv,.85,1)),{h:34});
    circ(910,510,9,GOLD,{a,glow:GOLD});txt('こちら',910,538,16,INK,{w:900,a});
    const rp=seg(u,9.8,10.6);path([[910,510],[970,550],[1050,550],[1120,500],[1150,442]],rp,GOLD,3,{glow:GOLD,a});txt('契約と運用で管理',1010,578,17,GOLD2,{w:900,a:seg(u,10.4,10.9)})}}
  rsNote('図は説明用のイメージ',seg(u,4.6,5.2))},'cool');
cap(.4,4.3,'位置情報は、通信の秘密にも個人情報にも関わるため、扱いを慎重に決める。');cap(4.5,7.6,'設計で見るのは三点。保持の期間、最小化、委託先の管理。');cap(7.8,10.8,'保持は必要な期間。最小化は項目を絞る。委託先は、渡した先まで。');
ev(1,'whoosh');ev(2.5,'drop');ev(3.2,'tick');ev(4.8,'tick');ev(6.8,'tick');ev(7.2,'down');ev(9,'tick');ev(10,'ok');

// 6 設備・緊急通報、そして事故の前に決めておく
scene(13,'設備と緊急通報、事故の前の準備',TAGR,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1));
  pill('事業用電気通信設備規則：設備の基準',360,205,GOLD,{size:19,a:a0});
  txt('網の変更・新しい商品の設計',890,205,19,DIM,{w:900,a:a0});
  const BX=[150,330,790,970],bx=rsKey(u,[[1,80],[2.4,450],[3.9,450],[5.2,1030]]),sweep=seg(u,.9,1.2)*(1-seg(u,5.2,5.6));
  BX.forEach(c=>{const ck=seg(bx,c-20,c+20);rsBox(c-65,258,130,64,'機能',DIM,a0,{size:20,tc:DIM});if(ck>0)check(c,350,22,GREEN,ck)});
  const hold=seg(u,2.4,2.6)*(1-seg(u,3.9,4.1));
  rsBox(450,252,220,76,'緊急通報',RED,a0,{size:26,lw:3.5,glow:hold>0||u>3.9,tc:INK});
  if(hold>0){x.save();x.globalAlpha*=hold;x.strokeStyle=RED;x.lineWidth=3;x.setLineDash([8,8]);x.lineDashOffset=-u*40;x.beginPath();x.roundRect(436,238,248,104,18);x.stroke();x.restore()}
  check(560,360,26,GREEN,seg(u,3.9,4.3));
  if(sweep>0)line(bx,222,bx,372,TEAL,3,{glow:TEAL,a:sweep});
  txt('緊急通報が通るかを、機能の一つとして確かめる',560,400,20,INK,{w:900,a:seg(u,3.3,3.9)});
  // 事故：2 本の走路
  const tb=seg(u,4.8,5.4);
  txt('事故が起きたとき',60,440,20,DIM,{al:'left',w:900,a:tb});
  txt('事前に決めていない',60,492,19,RED,{al:'left',w:900,a:tb});txt('事前に決めてある',60,577,19,GREEN,{al:'left',w:900,a:tb});
  line(60,520,1200,520,DIM,2,{a:tb,dash:[3,9]});line(60,620,1200,620,DIM,2,{a:tb,dash:[3,9]});
  pill('報告の担当',300,577,GREEN,{size:17,a:seg(u,5.2,5.8)});pill('基準の確認先',430,577,GREEN,{size:17,a:seg(u,5.5,6.1)});
  const inc=seg(u,6.2,6.6);if(inc>0){line(560,455,560,650,RED,3,{a:inc,glow:RED});txt('事故',560,440,22,RED,{w:900,a:inc});ring(560,520,18+(u-6.2)*60,RED,clamp(1-(u-6.2)/.7));ring(560,620,18+(u-6.2)*60,RED,clamp(1-(u-6.2)/.7))}
  // 事前に決めていない：探して遅れる
  const e1=ease(seg(u,6.8,11.8)),x1=560+540*e1+Math.sin(u*4)*8*(seg(u,7,7.6))*(1-seg(u,11.4,11.8));
  if(u>6.8){line(560,520,x1,520,RED,6,{glow:RED,a:.9});circ(x1,520,10,RED,{glow:RED});circ(x1+14,508,10,INK,{stroke:1,lw:2.5});line(x1+21,515,x1+29,523,INK,3)}
  pill('担当は？',660,488,RED,{size:17,a:seg(u,7.3,7.9)*(1-seg(u,10.6,11))});pill('確認先は？',830,488,RED,{size:17,a:seg(u,9,9.6)*(1-seg(u,10.6,11))});
  pill('基準に当たるか判断',1070,488,RED,{size:17,a:seg(u,11.8,12.4)});
  // 事前に決めてある：すぐ判断に着く
  const e2=ease(seg(u,6.8,8.6)),x2=560+240*e2;
  if(u>6.8){line(560,620,x2,620,GREEN,6,{glow:GREEN,a:.9});circ(x2,620,10,GREEN,{glow:GREEN})}
  pill('基準に当たるか判断',800,577,GREEN,{size:17,a:seg(u,8.6,9.2),glow:GREEN});
  rsNote('図は説明用のイメージ',seg(u,4.8,5.4))},'tense');
cap(.4,4.4,'設備には技術基準がある。網を変えるときは、緊急通報が通るかを確かめる。');cap(4.6,8,'制度は、事故が起きてから調べるのでは間に合わない。');cap(8.2,12.4,'報告の担当と基準の確認先を、事前に決めておく。');
ev(1,'whoosh');ev(2.5,'tick');ev(4,'ok');ev(6.4,'alarm');ev(8.7,'ok');ev(11.8,'no');

// 7 端末の認証：国境の関門
scene(10,'端末は、認証で基準への適合を確かめる',TAGR,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1));
  txt('電波法：電波に関わる側の根拠',640,198,24,GOLD,{w:900,a:a0});txt('認証の要否と手続きは、法令で確かめる',640,232,18,DIM,{w:700,a:seg(u,.6,1.2)});
  rr(60,262,560,340,18,{fill:'rgba(127,168,245,.05)',stroke:'rgba(127,168,245,.45)',lw:2,a:a0});rr(660,262,560,340,18,{fill:'rgba(217,184,74,.05)',stroke:'rgba(217,184,74,.45)',lw:2,a:a0});
  txt('海外',90,294,26,BLUE,{al:'left',w:900,a:a0});txt('日本',690,294,26,GOLD,{al:'left',w:900,a:a0});line(640,262,640,602,DIM,2,{dash:[6,8],a:a0});
  // 行 1：持ちこむ
  const Y1=385,Y2=520,r1=seg(u,2.8,3.4),ok1=seg(u,3,3.5);
  txt('海外から持ちこむ機器',230,335,19,GOLD2,{w:900,a:seg(u,1,1.6)});
  circ(640,Y1,34,ok1>0?GREEN:DIM,{stroke:1,lw:4,a:a0,glow:ok1>0?GREEN:null});if(ok1>0)check(640,Y1,24,GREEN,ok1);
  txt('日本の基準に適合しているか',640,440,18,INK,{w:900,a:seg(u,1.4,2)});
  const d1=rsKey(u,[[1.2,150],[2.8,590],[3.7,590],[4.7,900]]);rsDev(d1,Y1,GOLD,a0*seg(u,.8,1.3));
  if(u>3.6)check(d1-34,Y1-24,18,GREEN,seg(u,3.6,4));
  // 行 2：持ち出す
  txt('日本から持ち出す機器',1020,470,19,GOLD2,{w:900,a:seg(u,4.6,5.2)});
  const q2=.6+.4*Math.sin(t*4),sa=seg(u,5.4,6);
  {const ph=Math.max(0,(u-5.9)/1.1),ix=Math.floor(ph),f=ease(seg(ph-ix,.55,1)),GC=[BLUE,TEAL,GOLD2];rsGate(640,Y2,ix%3,GC[ix%3],a0*sa*(1-f));rsGate(640,Y2,(ix+1)%3,GC[(ix+1)%3],a0*sa*f);txt('？',640,Y2+4,34,INK,{w:900,a:sa*q2})}
  txt('行き先の国の基準',640,575,18,BLUE,{w:900,a:seg(u,5.2,5.8)});
  const d2=rsKey(u,[[4.8,1050],[6.2,700],[9.6,700]]);rsDev(d2,Y2,GOLD,a0*seg(u,4.6,5.1));
  pill('行き先の国',240,575,BLUE,{size:19,a:seg(u,6.4,7)});
  pill('国ごとに違う義務は、ローミングと海外展開で効いてくる（第15章）',640,650,GOLD,{size:19,a:seg(u,7.4,8)})},'cool');
cap(.4,4.3,'端末は、電波と接続の技術基準に適合しているかを、認証で確かめる。');cap(4.5,9.5,'持ちこむ機器は日本の基準、持ち出す機器は行き先の国の基準が問われる。国ごとに義務が違う。');
ev(1.2,'whoosh');ev(3.1,'ok');ev(4.8,'whoosh');ev(6.2,'tick');ev(7.4,'tick');

// 8 セキュリティの運用：権限の分離、作業の記録、SIM の鍵
scene(10,'安全は、運用で保つ',TAGR,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1));
  txt('権限の分離',60,192,24,GOLD,{al:'left',w:900,a:a0});
  const XS=[300,600,880],SC3=[GOLD,TEAL,BLUE],SN=['最初','途中','最後'];
  line(110,318,1070,318,'rgba(147,160,181,.35)',3,{a:a0,dash:[3,10]});
  XS.forEach((c,i)=>{rsBox(c-65,230,130,56,SN[i],SC3[i],a0,{size:22});person(c,420,'',SC3[i],a0)});
  const l2=seg(u,2.9,3.2)*(1-seg(u,3.5,3.8)),l3=seg(u,3.75,4)*(1-seg(u,4.3,4.6));
  [[450,TEAL,l2],[740,BLUE,l3]].forEach(dr=>rr(dr[0]-6,268,12,100,3,{fill:'rgba(8,16,30,.9)',stroke:dr[1],lw:3,a:a0*(1-dr[2]*.85),glow:dr[1]}));
  const tk=u<2.1?rsKey(u,[[.4,130],[.8,300],[1.1,300],[1.4,430],[1.6,430],[2,130]]):rsKey(u,[[2.2,130],[2.6,300],[2.8,300],[3,430],[3.15,470],[3.5,600],[3.6,600],[3.8,720],[3.95,750],[4.3,880],[4.6,1010]]);
  const tc=u<3?GOLD:u<3.9?TEAL:BLUE;
  if(u>.4&&u<4.9){circ(tk,318,14,tc,{glow:tc,a:a0*seg(u,.4,.7)*(1-seg(u,4.6,4.9))})}
  const xa=seg(u,1.4,1.7)*(1-seg(u,2,2.4));if(xa>0){line(436,302,464,334,RED,5,{a:xa,glow:RED});line(464,302,436,334,RED,5,{a:xa,glow:RED})}
  check(1040,318,30,GREEN,seg(u,4.5,4.9));
  pill('一人や一つの部門では、最初から最後まで完結できない',640,192,GOLD,{size:19,a:seg(u,2.2,2.8)});
  // 作業の記録
  const pb=seg(u,4.8,5.4);
  card(60,480,330,180,TEAL,pb,0);txt('作業の記録',225,508,22,TEAL,{w:900,a:pb});
  [GOLD,TEAL,BLUE].forEach((c,i)=>{const py=550+i*38;rr(92,py-8,226*seg(u,5+i*.3,5.5+i*.3),16,6,{fill:c,a:pb,glow:c,blur:8})});
  arrow(394,570,446,540,DIM,{a:seg(u,5.9,6.3),lw:3,h:9});arrow(394,590,446,610,DIM,{a:seg(u,6.2,6.6),lw:3,h:9});
  pill('事故の調査',530,540,BLUE,{size:20,a:seg(u,5.9,6.4)});circ(642,536,10,BLUE,{stroke:1,lw:3,a:seg(u,6,6.5)});line(650,544,660,554,BLUE,3,{a:seg(u,6,6.5)});
  pill('不正の抑止',530,610,GOLD,{size:20,a:seg(u,6.2,6.7)});rsShield(650,610,15,GOLD,seg(u,6.3,6.8));
  // SIM の鍵
  const pc=seg(u,7.4,8);txt('SIM の鍵',690,500,22,GREEN,{al:'left',w:900,a:pc});
  line(740,600,1140,600,DIM,3,{a:pc,dash:[3,9]});[740,940,1140].forEach(c=>circ(c,600,8,DIM,{a:pc}));
  txt('受け渡し',840,634,18,INK,{w:900,a:pc});txt('保管',1040,634,18,INK,{w:900,a:pc});
  const kx=rsKey(u,[[7.8,740],[9.4,1140]]);
  person(840,572,'',u>8.4?GREEN:DIM,pc);person(1040,572,'',u>9?GREEN:DIM,pc);
  keyIcon(kx,598,40,GREEN,seg(u,7.6,8)*1);
  pill('経路ごとに、持つ人を決める',940,670,GREEN,{size:18,a:seg(u,8.8,9.4)})},'cool');
cap(.4,4.8,'安全は、運用で保つ。権限の分離は、重要な操作を一人や一つの部門で完結させないこと。');cap(5,7.3,'作業の記録は、事故の調査と不正の抑止に使う。');cap(7.5,9.8,'SIM の鍵は、経路ごとに、持つ人を決める。');
ev(1.4,'no');ev(3.1,'up');ev(3.8,'up');ev(4.6,'ok');ev(5.1,'tick');ev(5.4,'tick');ev(5.7,'tick');ev(8.4,'tick');ev(9,'tick');

// 9 ベテランの役目：論点を挙げ、荷にして、つなぎ先へ
scene(11,'ベテランの役目：触れる制度を挙げて、つなぐ',TAGR,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1));
  person(60,400,'ベテラン',GOLD,a0);
  const mv=ease(seg(u,.8,1.6));if(mv<1)pill('新しい商品や機能の相談',rsL(130,60,mv),rsL(225,350,mv),BLUE,{size:17,a:a0*(1-seg(mv,.8,1))});
  const RW=[['通信の秘密','記録の解析、障害の切り分け、委託先へのデータの提供','法務、個人情報の担当',GOLD],['本人確認','契約の受付、法人・IoT の商品設計','営業、法務',TEAL],['個人情報・位置情報','記録の保持、委託先の管理','個人情報の担当、法務',BLUE],['設備・事故・緊急通報','網の変更、障害の報告','網の運用、制度の担当',GREEN],['端末の認証','機器の受け入れ、海外との持ち込み・持ち出し','端末の担当、制度の担当',GOLD2]];
  const RY=i=>230+i*80,P=[[150,478],[150,176],[800,176],[800,590]],pp=ease(seg(u,6.4,9.6)),pq=pp>0?along(P,pp):null;
  line(800,176,800,590,'rgba(147,160,181,.3)',3,{a:a0*seg(u,1.2,1.8),dash:[3,9]});
  RW.forEach((r,i)=>{const a=out(seg(u,1.2+i*.35,1.8+i*.35)),y0=RY(i);
    const lit=a>0&&u<3.6?seg(u,1.4+i*.35,1.9+i*.35)*(1-seg(u,2+i*.35,2.5+i*.35)):0;
    rr(250,y0-30,520,60,12,{fill:'rgba(8,16,30,.95)',stroke:r[3],lw:3,a,glow:lit>0?r[3]:null,blur:18});
    txt(r[0],268,y0-10,22,r[3],{al:'left',w:900,a});txt(r[1],268,y0+16,16,INK,{al:'left',w:700,a});
    const wl=pq&&pq[1]>=y0-4&&pq[0]>=799?1:0;
    line(770,y0,1030-(tw(r[2],20,700)+26)/2,y0,wl?r[3]:DIM,wl?3:2,{a:a*(wl?1:.5),dash:wl?null:[4,8],glow:wl?r[3]:null});
    pill(r[2],1030,y0,wl?r[3]:DIM,{size:20,a:a*seg(u,1.8+i*.35,2.4+i*.35)*(wl?1:.7),glow:wl?r[3]:null})});
  // 結論は出さない
  pill('結論を出すことではない',135,650,RED,{size:17,a:seg(u,3.4,4)});
  // 荷づくり
  const bp=seg(u,5,5.4)*(1-seg(u,6.3,6.6));rr(40,480,190,130,12,{stroke:GOLD,lw:2.5,dash:[8,6],a:bp});
  [['場面',515],['扱うデータ',550],['相手の国や事業者',585]].forEach((q,i)=>{const p=ease(seg(u,5+i*.4,5.6+i*.4));if(p>0)pill(q[0],rsL(110,135,p),q[1],GOLD,{size:15,a:p*(1-seg(u,6.3,6.6))})});
  if(pq&&pp<1){const px=pq[0],py=pq[1];rr(px-21,py-16,42,32,6,{fill:'#1c2431',stroke:GOLD,lw:3,glow:GOLD});line(px-21,py,px+21,py,GOLD,2);line(px,py-16,px,py+16,GOLD,2)}
  txt('論点',268,176,16,DIM,{al:'left',w:900,a:seg(u,1.2,1.8)});txt('つなぎ先',905,176,16,DIM,{al:'left',w:900,a:seg(u,1.8,2.4)})},'cool');
cap(.4,4.8,'新しい商品や機能の相談を受けたら、触れる制度を最初に挙げる。結論は出さず、つなぐ。');cap(5,8,'場面、扱うデータ、相手の国や事業者を整理して渡す。');cap(8.2,10.6,'論点ごとに、つなぎ先が決まっている。');
ev(.9,'whoosh');ev(1.5,'tick');ev(1.9,'tick');ev(2.3,'tick');ev(2.7,'tick');ev(3.1,'tick');ev(5.2,'tick');ev(5.6,'tick');ev(6,'tick');ev(6.5,'whoosh');ev(7.4,'tick');ev(8,'tick');ev(8.6,'tick');ev(9.2,'ok');

// 10 つまずき：同じ床を、技術の目と制度の目で見る
scene(14,'「できる」と「してよい」は別',TAGR,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1));
  const SW=ease(seg(u,4.8,6.4)),scanX=60+1160*SW,tech=SW<.5;
  // 切りかえ
  pill('技術的にできる',480,205,tech?TEAL:DIM,{size:26,a:a0*(tech?1:.55),glow:tech?TEAL:null});pill('制度上してよい',800,205,tech?DIM:GOLD,{size:26,a:a0*(tech?.55:1),glow:tech?null:GOLD});
  // 床
  rr(60,270,1160,320,24,{fill:'rgba(8,16,30,.9)',stroke:'rgba(147,160,181,.4)',lw:2,a:a0});
  // 技術の目：全部届く
  [90,720].forEach(px=>rr(px,300,470,260,18,{fill:'rgba(92,195,199,.1)',stroke:TEAL,lw:2.5,dash:[10,8],a:a0}));
  line(560,440,720,440,TEAL,4,{a:a0*.8,glow:TEAL});
  // 制度の目：元の目的の範囲だけ
  if(SW>0){x.save();x.beginPath();x.rect(0,0,scanX,H);x.clip();
    rr(61,271,1158,318,24,{fill:'rgb(10,19,34)',a:a0});
    rr(90,300,470,260,18,{fill:'rgba(143,211,166,.12)',stroke:GREEN,lw:3,a:a0,glow:GREEN,blur:16});
    rr(720,300,470,260,18,{fill:'rgba(240,117,106,.10)',stroke:RED,lw:2.5,dash:[10,8],a:a0});rsHatch(720,300,470,260,'rgba(240,117,106,.35)',a0);
    x.restore();
    if(SW<1){line(scanX,262,scanX,598,TEAL,3,{glow:TEAL,a:.9})}}
  txt('元の目的の範囲',325,332,26,scanX>325?GREEN:TEAL,{w:900,a:a0});txt('別の目的',955,332,26,scanX>955?RED:TEAL,{w:900,a:a0});
  // 記録の帯
  const mv=ease(seg(u,1.4,4.2)),rt=ease(seg(u,8.6,10)),sx=u<8.6?rsL(325,955,mv):rsL(955,325,rt);
  const col=u<5.6?TEAL:(sx>640?RED:GREEN);
  if(mv>0&&mv<1||u<4.6)arrow(430,505,430+420*mv,505,TEAL,{a:a0*(1-seg(u,5,5.8)),lw:3,h:11,dash:[8,6]});
  rsRec(sx,440,250,'手元にある記録',col,a0*seg(u,.8,1.4),{glow:1,size:24});
  pill('善意で',sx,386,GOLD,{size:22,a:seg(u,1.3,1.7)*(1-seg(u,4.4,4.8))*(u<8?1:0)});
  if(u>4.2&&u<5)ring(955,440,40+(u-4.2)*60,TEAL,1-(u-4.2)/.8);
  txt('目的の外',955,510,26,RED,{w:900,a:seg(u,6.4,7)*(1-seg(u,8.4,8.8))});
  pill('通信の秘密や個人情報の観点で、問題になりえる',640,628,RED,{size:24,a:seg(u,6.8,7.4)*(1-seg(u,9.2,9.8))});
  // 使う前の確認
  const ck=seg(u,10.2,10.8),good=seg(u,12,12.4);
  if(ck>0){rr(185,408,280,64,14,{stroke:good>0?GREEN:GOLD,lw:3.5,dash:good>0?null:[10,8],a:ck*(good>0?1:.6+.4*Math.sin(t*6)),glow:good>0?GREEN:GOLD});
    txt('目的は、元の範囲に入るか',325,512,23,good>0?GREEN:GOLD2,{w:900,a:ck});check(488,440,30,GREEN,good)}
  pill('使う前に、目的が元の範囲に入るかを確かめる',640,628,GREEN,{size:24,a:seg(u,12.2,12.8)})},'tense');
cap(.4,4.4,'「技術的にできる」ことと、「制度上してよい」ことは別だ。');cap(4.6,9.6,'手元の記録を、善意で別の目的に使うことがある。目的の外の利用は、問題になりえる。');cap(9.9,13.6,'使う前に、目的が元の範囲に入るかを確かめる。');
ev(1.4,'whoosh');ev(4.3,'tick');ev(4.9,'press');ev(6.4,'alarm');ev(8.6,'whoosh');ev(10.3,'tick');ev(12.1,'ok');

// 11 しめ
scene(14,'',TAGR,(u,d,t)=>{endcard(u,t,'「できる」と「してよい」は、別。','制度のあらまし：触れる制度を最初に挙げ、専門の部署へつなぐ');
  txt('概説であり、法的な助言ではありません。',640,470,22,DIM,{w:700,a:seg(u,5,6)});txt('実際の判断には、最新の法令と指針を確認し、法務や専門の部署の見解を得てください。',640,508,20,DIM,{w:700,a:seg(u,6.5,7.5)})},'bright');
cap(.8,7.5,'ベテランの役目は、結論を出すことではない。触れる制度を挙げて、専門の部署へつなぐことだ。');cap(8,13.5,'実際の判断には、最新の法令と指針を確認する。');ev(2,'big');
