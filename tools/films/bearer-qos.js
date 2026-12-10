const TAGB=['BEARER ・ QoS',GOLD];
// ---------- 部品（この作品だけで使う） ----------
function bqNode(px,py,label,col,a=1,w=130,on=0,sub){rr(px-w/2,py-33,w,66,12,{fill:'#0b1730',stroke:col,lw:on?3.6:2.4,a,glow:on?col:null});txt(label,px,sub?py-8:py,sub?20:21,INK,{w:900,a});if(sub)txt(sub,px,py+17,14,DIM,{w:700,a})}
function bqPipe(x1,x2,y,col,a=1,h=24,o={}){if(x2-x1<4)return;rr(x1,y-h/2,x2-x1,h,h/2,{fill:col,a:a*.2});rr(x1,y-h/2,x2-x1,h,h/2,{stroke:col,lw:2.5,a,glow:o.noglow?null:col,blur:10,dash:o.dash})}
function bqBlk(px,py,col,big,a=1){const w=big?52:26,h=big?24:18;rr(px-w/2,py-h/2,w,h,5,{fill:col,a:a*.9,glow:col,blur:8});rr(px-w/2,py-h/2,w,h,5,{stroke:'#fff',lw:1.2,a:a*.5})}
function bqFlow(x1,x2,y,col,t,o={}){const n=o.n||5,big=o.big??1,a=o.a??1,sp=o.sp??.12,dir=o.dir||-1;for(let i=0;i<n;i++){const p=((t*sp)+i/n+(o.ph||0))%1,px=dir>0?x1+p*(x2-x1):x2-p*(x2-x1);bqBlk(px,y,col,big,a*Math.min(1,p*8,(1-p)*8))}}
function bqPhone(px,py,a=1,o={}){rr(px-36,py-66,72,132,13,{fill:'#0b1730',stroke:o.col||GOLD,lw:3,a,glow:o.on?(o.col||GOLD):null});rr(px-28,py-52,56,92,5,{fill:'#111c30',a});
  if(o.play){x.save();x.globalAlpha*=a*o.play;x.fillStyle=BLUE;x.beginPath();x.moveTo(px-10,py-42);x.lineTo(px+12,py-26);x.lineTo(px-10,py-10);x.closePath();x.fill();x.restore()}
  if(o.call)txt('通話中',px,py+14,16,GOLD,{w:900,a:a*o.call});circ(px,py+53,4,DIM,{a})}
function bqTag(px,py,label,col,a=1){rr(px-34,py-17,68,34,8,{fill:'#0b1730',stroke:col,lw:2.5,a,glow:col,blur:12});txt(label,px,py+1,17,col,{w:900,a})}
const lerp=(a,b,k)=>a+(b-a)*k;
function bqNote(a=1,s='図は説明用のイメージ'){txt(s,1240,700,14,DIM,{al:'right',w:700,a})}

// ===== 1 題 =====
scene(6,'',TAGB,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  bqNode(240,520,'端末',GOLD,a);bqNode(1040,520,'P-GW',GREEN,a);
  bqPipe(305,975,490,BLUE,a*.8,14);bqPipe(305,975,550,GOLD,a*.8,14);bqFlow(305,975,490,BLUE,t,{a,n:5,sp:.35,dir:1,big:0});bqFlow(305,975,550,GOLD,t*1.3,{a,n:3,sp:.35,dir:1,big:0});
  title('ベアラとQoS','同じ回線の中の、ちがう扱い',a,{y:240,size:80,k:'BEARERS AND QOS'})},'cool');
cap(1,5.6,'スマホの通信は1本に見える。けれど網の中には、品質のちがう通り道が、何本も走っている。');ev(.6,'ding');

// ===== 2 入口：動画を見ながら通話 =====
scene(11,'動画を見ながら通話 ＝ 1本に見える回線',TAGB,(u,d,t)=>{bgPlant(t);
  const call=seg(u,3.2,4),peel=ease(seg(u,5.6,8)),xs=1010,xe=270;
  bqPhone(150,410,1,{play:1,call:call,on:call>0&&u<5,col:call>0?GOLD:BLUE});
  if(u>3.2&&u<5){for(let k=0;k<3;k++){const q=((u-3.2)*.7+k/3)%1;ring(150,410,50+q*60,GOLD,(1-q)*.7,3)}}
  bqNode(1130,410,'ネットの出口',GREEN,1,170);
  const shell=seg(u,.6,1.4)*(1-peel);
  rr(xe-10,305,xs-xe+40,210,100,{stroke:DIM,lw:3,a:shell,fill:'rgba(147,160,181,.08)'});
  txt('回線',640,270,24,DIM,{w:900,a:shell});
  // 仕切りと2本の道
  const dv=seg(u,5.4,7);bqPipe(xe,xe+(xs-xe)*dv,350,BLUE,peel*.9,64);bqPipe(xe,xe+(xs-xe)*dv,470,GOLD,peel*.9,64);
  const n=7;for(let i=0;i<n;i++){const p=((t*.1)+i/n)%1,px=xs-p*(xs-xe);const my=[360,410,455,385,440,420,370][i];bqBlk(px,lerp(my,350,peel),BLUE,1,seg(u,.8,1.4)*Math.min(1,p*8,(1-p)*8))}
  for(let i=0;i<4;i++){const p=((t*.1)+i/4+.12)%1,px=xs-p*(xs-xe);const my=[400,455,375,435][i];bqBlk(px,lerp(my,470,peel),GOLD,0,call*Math.min(1,p*8,(1-p)*8))}
  const lb=seg(u,8.2,8.8);txt('動画・ネット',640,296,22,BLUE,{w:900,a:lb});txt('音声',640,530,22,GOLD,{w:900,a:lb});
  pill('この通り道を「ベアラ」と呼ぶ',640,610,GOLD,{a:seg(u,9,9.6),size:21})},'warm');
cap(.5,4.6,'動画を見ているところへ、電話がかかってきた。回線は1本に見える。');cap(5,10.6,'のぞくと、動画と音声は別々の通り道を走っている。この通り道が、ベアラだ。');ev(3.2,'ding');ev(6,'whoosh');ev(8.2,'ok');

// ===== 3 なぜ分ける：順番待ちの列 =====
const BQ3=[[.2,'b'],[.7,'b'],[1.2,'b'],[1.6,'g'],[1.9,'b'],[2.4,'b'],[2.9,'b'],[3.3,'g'],[3.5,'b'],[4,'b'],[4.5,'b'],[4.9,'g'],[5.1,'b'],[5.5,'b']];
function bqSim(prio){const n=BQ3.length,st=Array(n).fill(0),done=Array(n).fill(false);let cur=0,left=n;while(left){const c=[];for(let i=0;i<n;i++)if(!done[i]&&BQ3[i][0]<=cur+1e-9)c.push(i);if(!c.length){cur=Math.min(...BQ3.filter((_,i)=>!done[i]).map(r=>r[0]));continue}
  let k=c[0];if(prio){const g=c.find(i=>BQ3[i][1]==='g');if(g!==undefined)k=g}st[k]=cur;cur+=BQ3[k][1]==='g'?.45:.8;done[k]=true;left--}return st}
const BQS=[bqSim(0),bqSim(1)];
function bqQueue(v,mode,a){const st=BQS[mode];let mw=0;
  BQ3.forEach((p,i)=>{const ar=p[0];if(v<ar)return;const g=p[1]==='g';if(g)mw=Math.max(mw,Math.min(st[i],v)-ar);
    const yy=mode?(g?468:384):424;let px;
    if(v>=st[i])px=500+(v-st[i])*300;
    else{let k=0;BQ3.forEach((q,j)=>{if(j!==i&&q[0]<=v&&st[j]<st[i]&&v<st[j]+.3&&(!mode||(q[1]==='g')===g))k+=1-seg(v,st[j],st[j]+.3)});px=Math.min(80+(v-ar)*380,500-k*62)}
    if(px>1100)return;bqBlk(px,yy,g?GOLD:BLUE,!g,a*(1-seg(px,1040,1100)));
    if(g&&v<st[i]){const w=Math.min(64,(v-ar)*34);rr(px-32,yy-30,64,8,3,{stroke:DIM,lw:1,a});rr(px-32,yy-30,w,8,3,{fill:(v-ar)>1?RED:GREEN,a})}});return mw}
scene(12,'なぜ分ける ＝ 順番待ちで、音声が遅れる',TAGB,(u,d,t)=>{bgPlant(t);
  const B=u>=6.5,v=B?u-6.7:u-.3,a=seg(u,0,.5);
  const ys=B?[384,468]:[424],cols=B?[BLUE,GOLD]:[DIM];
  ys.forEach((y,i)=>bqPipe(90,1110,y,cols[i],B?seg(u,6.5,7.2)*.8:.8,B?52:80,{noglow:1}));
  rr(520,330,150,B?190:190,16,{stroke:TEAL,lw:3,a:1,glow:TEAL,blur:12});txt('基地局',595,308,22,TEAL,{w:900});
  txt('ネットから',150,540,17,DIM,{w:700});bqPhone(1180,424,1,{col:GOLD});
  if(v>0){const mw=bqQueue(Math.max(0,v),B?1:0,1);
    txt('音声の待ち時間',330,625,20,INK,{w:900,al:'right'});rr(350,613,420,24,6,{stroke:DIM,lw:2});rr(350,613,Math.min(1,mw/3)*420,24,6,{fill:mw>1?RED:GREEN,a:.9})}
  if(!B)pill('全部1列。小さな音声も、動画の後ろで待たされる',640,200,RED,{a:seg(u,2.4,3),size:19});
  else{pill('札を見て、音声を先に通す',640,200,GREEN,{a:seg(u,7.4,8),size:20})}
  bqNote(seg(u,1,1.6))},'tense');
cap(.5,6.2,'動画の大きなデータと、音声の小さなデータが1列に並ぶと、音声が待たされて、とぎれる。');cap(6.8,11.6,'基地局が、札を見て順番をさばけば、音声を先に通せる。そのために、通り道を分ける。');ev(3,'alarm');ev(6.6,'whoosh');ev(8.2,'ok');

// ===== 4 三区間 =====
scene(10,'ベアラ ＝ 三つの区間をつないだ、1本の通り道',TAGB,(u,d,t)=>{bgPlant(t);
  const X=[140,440,740,1040],Y=400,N=[['端末',GOLD],['基地局',TEAL],['中継',GOLD2],['出口',GREEN]],sub=['','eNodeB','S-GW','P-GW'];
  N.forEach((n,i)=>bqNode(X[i],Y,n[0],n[1],seg(u,.2+i*.15,.7+i*.15),130,0,sub[i]||null));
  const S=[['無線','端末〜基地局',BLUE],['S1','基地局〜中継',TEAL],['S5/S8','中継〜出口',GREEN]];
  // 番号札が手渡しで進む
  const hop=seg(u,1.5,5.4)*3;
  S.forEach((s,i)=>{const x1=X[i]+65,x2=X[i+1]-65,g=clamp(hop-i),lit=g>0;bqPipe(x1,x1+(x2-x1)*seg(u,1+i*.4,1.6+i*.4),Y,s[2],1,30);
    if(g>=1)bqFlow(x1,x2,Y,GOLD,t,{n:3,big:0,sp:.35,dir:1});
    txt(s[0],(x1+x2)/2,Y+52,20,s[2],{w:900,a:seg(u,1.4+i*.4,2+i*.4)});txt(s[1],(x1+x2)/2,Y+80,15,INK,{w:700,a:seg(u,1.4+i*.4,2+i*.4)})});
  if(hop<3){const q=along([[X[0],Y-70],[X[3],Y-70]],hop/3);bqTag(q[0],q[1],'EBI',GOLD,seg(u,1.4,1.8));line(q[0],q[1]+17,q[0],Y-40,GOLD,2,{a:.5,dash:[3,5]})}
  const e=seg(u,6,7);S.forEach((s,i)=>{const mx=(X[i]+X[i+1])/2;bqTag(mx,Y-86,'EBI',GOLD,e);const r=seg(u,6+i*.3,7+i*.3);if(r>0&&r<1)ring(mx,Y-86,20+r*30,GOLD,1-r)});
  txt('三つの区間で、同じ番号',640,250,26,GOLD,{w:900,a:seg(u,6.4,7)});
  const b=seg(u,7.6,8.4);if(b>0){line(X[0],Y+112,X[3],Y+112,GOLD,3,{a:b});line(X[0],Y+100,X[0],Y+112,GOLD,3,{a:b});line(X[3],Y+100,X[3],Y+112,GOLD,3,{a:b});pill('三つをつなげて、1本のベアラ（番号は5〜15）',640,Y+152,GOLD,{a:b,size:20})}},'warm');
cap(.5,5.6,'ベアラは、三つの区間をつないだ1本の道だ。番号札を、区間ごとに手渡ししていく。');cap(5.9,9.6,'三つの区間は、同じ番号（EBI）で呼ばれる。この番号が、ベアラの名前だ。');for(let i=0;i<3;i++)ev(1.5+i*1.3,'tick');ev(6,'ok');

// ===== 5 デフォルトベアラ =====
scene(9,'デフォルトベアラ ＝ つながると最初にできる、1本',TAGB,(u,d,t)=>{bgPlant(t);
  const Y=400,g=seg(u,1.2,3),dead=u>=6.4,cut=seg(u,6.4,6.9);
  const col=dead?RED:TEAL,tagK=seg(u,3.4,4.8),fall=seg(u,6.4,7.6);
  bqPhone(140,Y,1,{col:GOLD,on:u<1.2||(u>.3&&u<2),play:seg(u,3.8,4.6)*(1-cut)});bqNode(1040,Y,'出口',GREEN,1,130,0,'P-GW');
  if(u>.3&&u<2.4){const q=((u-.3)*.7)%1;ring(140,Y,50+q*60,GOLD,(1-q)*.7,3)}
  pill('スマホが、ネットにつながる',640,200,GOLD,{a:seg(u,.4,1)*(1-seg(u,3,3.6)),size:20});
  bqPipe(205,205+770*g,Y,col,dead?.55:1,30,{dash:dead?[8,8]:null});
  if(g>.99&&!dead)bqFlow(205,975,Y,TEAL,t,{n:6,big:1,sp:.14,a:1});
  if(g>.2&&g<1){const hd=205+770*g;circ(hd,Y,10,'#fff',{glow:TEAL,blur:24})}
  txt('デフォルトベアラ',640,Y-48,26,col,{w:900,a:seg(u,2.6,3.2)*(dead?.6:1)});
  // IPアドレスの札が、出口から道を伝って端末に付く
  if(tagK>0){const px=lerp(975,200,ease(tagK)),py=lerp(Y,Y-96,0),fy=fall>0?Y-96+fall*fall*170:Y-96;
    if(tagK<1)bqTag(px,Y-1,'IP',GREEN,1);else{bqTag(140,fy,'IP',GREEN,1-fall*.8);if(fall<.2)txt('IPアドレス',140,Y-130,17,GREEN,{w:900,a:1})}}
  pill('IPアドレスは、この道に付く',640,560,GREEN,{a:seg(u,5,5.6)*(dead?0:1),size:19});
  if(dead){txt('×',640,Y,72,RED,{w:900,a:cut});pill('消すと、ネットへのつながり（PDN接続）ごと切れる',640,560,RED,{a:seg(u,7.2,7.8),size:19})}},'road');
cap(.5,3.6,'スマホがつながると、最初に1本できる。これがデフォルトベアラだ。');cap(3.9,6.1,'IPアドレスは、この道に付く。');cap(6.4,8.8,'これを消すと、ネットへのつながりごと切れる。');ev(1.4,'whoosh');ev(4.6,'ok');ev(6.4,'no');

// ===== 6 専用ベアラ =====
scene(12,'専用ベアラ ＝ 必要なときに、網が足す、もう1本',TAGB,(u,d,t)=>{bgPlant(t);
  const Y1=350,Y2=490,YM=420,g2=seg(u,2.2,4)*(1-ease(seg(u,9,10.2))),call=seg(u,2,2.6),aIP=seg(u,.2,.8);
  bqPhone(140,YM,1,{col:GOLD,play:1,call:call*(u<9.4?1:0)});bqNode(1130,YM,'出口',GREEN,1,130,0,'P-GW');
  bqPipe(205,900,Y1,TEAL,1,30);
  path([[985,YM],[935,YM],[900,Y1]],1,TEAL,3,{a:.9});bqPipe(935,985,YM,TEAL,.6,16,{noglow:1});
  if(g2>0){const x2=900-695*g2;bqPipe(x2,900,Y2,GOLD,1,30);path([[935,YM],[900,Y2]],g2>.1?1:0,GOLD,3,{a:.9});if(g2<1&&g2>0)circ(x2,Y2,10,'#fff',{glow:GOLD,blur:24})}
  txt('デフォルトベアラ',480,Y1-40,22,TEAL,{w:900});txt('専用ベアラ（通話の音声）',480,Y2+44,22,GOLD,{w:900,a:seg(u,3.4,4)*(1-seg(u,9,9.6))});
  pill('通話が始まる。網が、もう1本足す',640,200,GOLD,{a:seg(u,2,2.6)*(1-seg(u,5.2,5.8)),size:20});
  // 振り分けの表
  const f=seg(u,4.2,5);rr(780,225,230,64,12,{fill:'#0b1730',stroke:BLUE,lw:2.5,a:f,glow:BLUE});txt('振り分けの表',895,247,19,INK,{w:900,a:f});txt('TFT',895,272,15,BLUE,{w:900,a:f});line(935,289,935,YM-14,BLUE,2,{a:f,dash:[4,5]});
  // 流れ
  const n=9;for(let i=0;i<n;i++){const gold=i%3===1,p=((t*.1)+i/n)%1,px=1010-p*805;if(gold&&g2<.99)continue;
    const ly=gold?Y2:Y1,k=clamp((935-px)/35);let py=px>935?YM:lerp(YM,ly,ease(k));if(gold&&u>9)continue;
    bqBlk(px,py,gold?GOLD:BLUE,!gold,Math.min(1,p*8,(1-p)*8))}
  const ip=seg(u,5.6,6.2)*(1-seg(u,9.2,9.8));if(u>5.6){bqTag(140,YM-100,'IP',GREEN,seg(u,5.6,6.2));}if(ip>0){pill('IPアドレスは、1つのまま',640,616,GREEN,{a:ip,size:19})}
  pill('不要になれば、専用だけ外せる',640,616,TEAL,{a:seg(u,10,10.6),size:19})},'cool');
cap(.5,5.2,'通話が始まると、網が専用ベアラをもう1本足す。VoLTEの音声が、その例だ。');cap(5.5,11.6,'どちらを通るかは、出口にある振り分けの表で決まる。IPアドレスは、新しく付かない。');ev(2.2,'whoosh');ev(4.4,'tick');ev(6,'ok');ev(9.2,'down');

// ===== 7 QCIとGBR：混んでも、保証の幅は変わらない =====
scene(12,'QCIとGBR ＝ 混んでも変わらない幅',TAGB,(u,d,t)=>{bgPlant(t);
  const CX=330,CW=800,CT=235,CB=600,ap=seg(u,.4,1.2);
  const lid=ease(seg(u,5,7.6)),sq=lid*175,gh=58,gy=CB-gh,top=CT+sq+14,bot=gy-12,tot=bot-top,h5=(tot-8)*.22,h9=(tot-8)*.78,tot0=gy-12-(CT+14),h90=(tot0-8)*.78,h50=(tot0-8)*.22;
  rr(CX,CT,CW,CB-CT,14,{stroke:DIM,lw:2.5,a:ap});
  const B=[['QCI 5','通話の合図',GOLD2,top,h5,h5/h50,'保証なし'],['QCI 9','ネット',BLUE,top+h5+8,h9,h9/h90,'保証なし'],['QCI 1','音声',GOLD,gy,gh,1,'保証あり（GBR）']];
  B.forEach((b,i)=>{const a=seg(u,.6+i*.3,1.4+i*.3);rr(CX+10,b[3],CW-20,b[4],b[4]/2>16?16:b[4]/2,{fill:b[2],a:a*.2});rr(CX+10,b[3],CW-20,b[4],b[4]/2>16?16:b[4]/2,{stroke:b[2],lw:2.5,a,glow:i==2?b[2]:null,blur:12});
    bqFlow(CX+30,CX+CW-30,b[3]+b[4]/2,b[2],t,{n:6,big:i==1||i==2?1:0,sp:.14*(i==2?1:Math.max(.25,b[5])),a:a*Math.min(1,b[4]/20),dir:-1});
    const ly=b[3]+b[4]/2;rr(40,ly-26,262,52,10,{fill:'#0b1730',stroke:b[2],lw:2.2,a});txt(b[0]+'　'+b[1],60,ly-8,19,b[2],{al:'left',w:900,a});txt(b[6],60,ly+14,14,INK,{al:'left',w:700,a})});
  if(sq>2){rr(CX+4,CT+3,CW-8,sq+8,10,{fill:'rgba(147,160,181,.35)',stroke:DIM,lw:2});for(let i=0;i<18;i++)circ(CX+40+i*43,CT+8+(rnd(i)*Math.max(0,sq-4)),5,'#c9d3e6',{a:.5});if(sq>60)txt('ほかの利用者で、混んできた',CX+CW/2,CT+sq/2+6,22,INK,{w:900,a:seg(u,6.2,7)})}
  pill('札（QCI）＝ パケットの扱いを決める番号',640,196,BLUE,{a:seg(u,2,2.6),size:19});
  if(u>7.8){const k=seg(u,7.8,8.4);lockIcon(CX+CW-36,gy+8,26,GREEN,k);pill('保証した幅と速さは、混んでも変わらない',640,650,GREEN,{a:k*(1-seg(u,10,10.5)),size:19})}
  pill('合図（QCI 5）は保証なし。GBRは音声の道だけ',640,650,GOLD2,{a:seg(u,10.4,11),size:19});bqNote(seg(u,1.4,2))},'deep');
cap(.5,4.8,'道には札が付く。QCIは、パケットの扱いを決める番号だ。音声の道だけが、帯域を保証される。');cap(5.2,11.4,'混んでくると、保証のない道は細く、遅くなる。保証された音声の道は、幅も速さも変わらない。');ev(.8,'tick');ev(5.2,'whoosh');ev(7.8,'ok');

// ===== 8 ARP：満員のときの受付 =====
scene(10,'ARP ＝ 満員のときの、受け付けと追い出し',TAGB,(u,d,t)=>{bgPlant(t);
  const XS=i=>360+i*124,Y=400,C=[BLUE,TEAL,BLUE,TEAL,BLUE];
  pill('ARP ＝ 満員のときの、受け付けと追い出しの札',640,196,RED,{a:seg(u,.3,.9),size:19});
  txt('基地局の受付',XS(0),290,22,TEAL,{w:900,al:'left',a:seg(u,.3,.9)});
  const full=seg(u,2.4,3)*(1-seg(u,5.2,5.6))+seg(u,6.4,7);
  for(let i=0;i<5;i++){const a=seg(u,.4+i*.3,1+i*.3);rr(XS(i)-4,Y-56,118,112,12,{stroke:DIM,lw:2,a});
    let off=0,fa=1,rot=0,bx=XS(i),by=Y;if(i===2){const f=seg(u,4.4,5.4);bx+=f*f*560;by+=f*f*320;fa=1-seg(u,4.9,5.4);rot=f*2}
    if(fa>0){x.save();x.translate(bx+55,by);x.rotate(rot);rr(-47,-40,94,80,10,{fill:C[i],a:a*fa*.75,glow:C[i],blur:8});txt('ふつう',0,0,18,INK,{w:900,a:a*fa});x.restore()}}
  if(full>0)rr(XS(0)-14,Y-68,5*124+10,136,16,{stroke:RED,lw:4,a:Math.min(1,full)*.9,glow:RED});
  txt('満員',665,Y+96,26,RED,{w:900,a:Math.min(1,full)});
  pill('追い出されうる',XS(2)+55,Y+90,RED,{a:seg(u,3.4,4)*(1-seg(u,4.6,5)),size:15});
  // 要求1：追い出せる
  const r1=seg(u,3,4.4),r1x=lerp(120,XS(2)+55,ease(r1)),show1=u>=3&&u<10;
  if(u>=3&&u<6.2){bqBlkBig(r1x,Y,GOLD,1);pill('追い出せる',r1x,Y-72,GOLD,{a:seg(u,3,3.5),size:17});if(u>5.4)txt('入った',XS(2)+55,Y-72,22,GOLD,{w:900,a:seg(u,5.4,5.9)})}
  if(u>=6.2){bqBlkBig(XS(2)+55,Y,GOLD,seg(u,6.2,6.3)||1);}
  // 要求2：追い出せない
  if(u>=6.4){const k=seg(u,6.4,7.8),bk=seg(u,7.8,9.2),px=u<7.8?lerp(120,XS(4)-50,ease(k)):lerp(XS(4)-50,120,ease(bk)),py=Y+(u>=7.8&&u<8.4?Math.sin((u-7.8)*40)*6:0);
    bqBlkBig(px,py+(u>=7.8?-130*Math.sin(Math.PI*bk)*0:0),GOLD2,1);pill('追い出せない',px,Y-72,GOLD2,{a:seg(u,6.4,6.9),size:17});
    if(u>7.8)txt('×',XS(4)+40,Y-90,60,RED,{w:900,a:seg(u,7.8,8.2)*(1-seg(u,9.2,9.6))});if(u>8)pill('断られる',640,540,RED,{a:seg(u,8,8.6),size:20})}
  pill('追い出す力と、追い出される弱さも、札に入っている',640,610,GOLD,{a:seg(u,9,9.6),size:18})},'tense');
cap(.5,5.6,'基地局の受付が満員のとき、新しい要求を入れるか、断るか。それを決める札がARPだ。');cap(5.8,9.8,'追い出せる札なら、弱い道を追い出して入る。追い出せない札なら、断られる。');ev(2.6,'alarm');ev(4.4,'thud');ev(5,'ok');ev(7.8,'no');
function bqBlkBig(px,py,col,a=1){rr(px-47,py-40,94,80,10,{fill:col,a:a*.85,glow:col,blur:12});txt('音声',px,py,19,'#0b1730',{w:900,a})}

// ===== 9 AMBR：上限は、GBRを数えない =====
scene(10,'AMBR ＝ 上限には、GBRを数えない',TAGB,(u,d,t)=>{bgPlant(t);
  const BOT=570,CEIL=340,lv=Math.max(0,(u-.8)*82),fillH=Math.min(lv,BOT-CEIL),ghost=Math.min(lv,300);
  pill('AMBR ＝ ふつうの通信（保証なし）の合計の上限',640,196,RED,{a:seg(u,.3,.9),size:19});
  // 枠A
  const aA=seg(u,.3,.9);rr(220,215,180,BOT-215,8,{stroke:BLUE,lw:2.5,a:aA});
  rr(223,BOT-ghost,174,ghost,4,{fill:BLUE,a:.22*aA});rr(223,BOT-fillH,174,fillH,4,{fill:BLUE,a:.85*aA,glow:BLUE,blur:10});
  txt('ふつうの通信',310,BOT+30,22,BLUE,{w:900,a:aA});
  if(lv>BOT-CEIL){txt('もっと使いたい',310,BOT-ghost-18,18,DIM,{w:700,a:seg(u,3.2,3.8)});arrow(310,BOT-ghost-4,310,BOT-ghost+30,DIM,{a:seg(u,3.2,3.8)})}
  // 上限線
  line(150,CEIL,1130,CEIL,RED,3,{dash:[10,7],a:seg(u,.6,1.2)});txt('上限',185,CEIL-16,20,RED,{w:900,a:seg(u,.6,1.2)});
  const hit=seg(u,3.2,3.5)*(1-seg(u,3.5,4.2));if(hit>0)ring(310,CEIL,30+(1-hit)*50,RED,hit,4);
  // 枠G：別枠
  const gH=Math.min(120,Math.max(0,(u-2.4)*60)),mv=ease(seg(u,5.6,7.4)),aG=seg(u,2,2.6);
  rr(520,370,160,BOT-370,8,{stroke:GOLD,lw:2.5,a:aG*(1-mv*.6),dash:[8,6]});
  txt('音声（GBR）',600,BOT+30,22,GOLD,{w:900,a:aG});txt('別枠',600,350,20,GOLD,{w:900,a:seg(u,3.6,4.2)*(1-seg(u,5.4,5.8))});
  const gx=lerp(523,883,mv),gy=lerp(BOT-gH,CEIL-gH,mv);rr(gx,gy,154+(mv*20),gH,4,{fill:GOLD,a:.85*aG,glow:GOLD,blur:10});
  // 合計の柱
  const cA=seg(u,4.8,5.6);rr(880,215,180,BOT-215,8,{stroke:DIM,lw:2.5,a:cA});rr(883,BOT-(BOT-CEIL),174,BOT-CEIL,4,{fill:BLUE,a:.85*cA});
  txt('測ったときの合計',970,BOT+30,22,INK,{w:900,a:cA});
  const ov=seg(u,7.4,8);if(ov>0){txt('上限より',1170,260,20,RED,{w:900,a:ov});txt('多く見える',1170,288,20,RED,{w:900,a:ov});arrow(1100,CEIL-gH+6,1100,CEIL-2,RED,{a:ov,lw:3})}
  pill('上限を超えて見えたら、GBRを疑う',640,650,GREEN,{a:seg(u,8.4,9),size:21});bqNote(seg(u,1,1.6))},'tense');
cap(.5,4.6,'ふつうの通信は、上限（AMBR）までしか流れない。それ以上は、頭打ちになる。');cap(4.9,8.2,'音声のGBRは別枠だ。上限には数えない。');cap(8.3,9.8,'合計が上限を超えて見えたら、GBRを疑う。');ev(1,'tick');ev(3.3,'thud');ev(5.6,'whoosh');ev(7.6,'ok');

// ===== 10 PCC：要求が渡り、道ができる =====
const P10=[[110,'アプリ側','AF',DIM],[285,'ルール係','PCRF',GOLD],[460,'出口','P-GW',GREEN],[635,'中継','S-GW',GOLD2],[810,'管理役','MME',BLUE],[985,'基地局','eNodeB',TEAL],[1160,'端末','',GOLD]];
const Q10=[[110,282],[285,282],[460,282],[635,282],[810,282],[985,282],[1160,282]];
scene(17,'PCC ・ 要求が渡って、専用ベアラができる',TAGB,(u,d,t)=>{bgPlant(t);
  const NY=360,LY=480,fail=seg(u,14.2,15.2),ok=seg(u,13.4,13.8);
  const act={0:u>.2&&u<1.9,1:u>1.7&&u<3.6,2:(u>3.2&&u<5.2)||(u>13&&u<14),3:u>5.6&&u<6.4,4:u>6.6&&u<7.4||(u>11.5&&u<12.4),5:(u>7.8&&u<10)||(u>14.2&&u<15),6:u>10&&u<11};
  P10.forEach((n,i)=>bqNode(n[0],NY,n[1],n[3],seg(u,0,.4),134,act[i]?1:0,n[2]||null));
  pill('PCC ＝ 品質を、網が自動で当てはめる仕組み',640,192,GOLD,{a:seg(u,.3,.9),size:18});
  const T=(a,b,pts,label,col)=>{if(u>a&&u<b)packet(pts,seg(u,a,b),label,col)};
  T(.4,1.8,[Q10[0],Q10[1]],'通話の要求',BLUE);T(2,3.4,[Q10[1],Q10[2]],'ルール（QCI 1）',GOLD);
  T(5.2,8.2,[Q10[2],Q10[3],Q10[4],Q10[5]],'作ってほしい',GOLD);
  T(9.8,11.6,[Q10[6],Q10[5],Q10[4]],'端末の応答',GREEN);T(11.8,13.4,[Q10[4],Q10[3],Q10[2]],'完成の返事',GREEN);
  T(14.2,15.8,[Q10[5],Q10[4],Q10[3],Q10[2]],'断りの返事',RED);
  // P-GWで探す
  const sr=seg(u,3.6,4.2)*(1-seg(u,5.4,5.8));if(sr>0){pill('合う道は？',460,425,GOLD,{a:sr,size:18});txt('なし',548,425,24,RED,{w:900,al:'left',a:seg(u,4.6,5)*sr})}
  // 基地局の確認
  const ck=seg(u,8.4,8.9)*(1-seg(u,10,10.4));if(ck>0)pill(u<9.3?'保証できる？':'保証できる',985,425,TEAL,{a:ck,size:18});if(u>9.3&&u<10)check(1085,425,22,GREEN,seg(u,9.3,9.6));
  if(u>=5.2)[460,635,810,985,1160].forEach((nx,i)=>{line(nx,NY+34,nx,LY-14,DIM,1.5,{a:.5*(1-fail),dash:[3,5]})});
  // 道が伸びる
  const bld=seg(u,5.2,8.2),bld2=seg(u,9.8,10.8),la=1-fail;
  const lx=460+(985-460)*bld,lx2=985+(1160-985)*bld2;
  if(u>=5.2){if(ok<1){bqPipe(460,lx2>985?lx2:lx,LY,GOLD,.6*la,24,{dash:[6,8],noglow:1})}if(ok>0){bqPipe(460,1160,LY,GOLD,ok*la,30);if(ok>.9)bqFlow(460,1160,LY,GOLD,t,{n:5,big:0,sp:.3,dir:-1,a:la})}}
  txt('専用ベアラ',810,LY+50,22,GOLD,{w:900,a:seg(u,5.4,6)*la});
  if(ok>.9&&fail<.2)pill('QCI 1の専用ベアラができた',640,610,GOLD,{a:seg(u,13.6,14.2),size:19});
  if(fail>0){txt('×',985,430,60,RED,{w:900,a:fail});pill('基地局に断られると、音声はできない。原因の定番',640,610,RED,{a:seg(u,15,15.6),size:19})}
  },'tense');
cap(.5,5.4,'通話の要求を、ルール係が品質の札に直す。出口は、合う道を探して、なければ作る。');cap(5.7,11.6,'作る要求は、中継、管理役を通って基地局へ。基地局が確かめ、端末が応える。');cap(11.9,16.8,'返事が戻って、専用ベアラができる。ただし基地局が保証できないと、断られる。');ev(.4,'whoosh');ev(2,'whoosh');ev(5.2,'whoosh');ev(9.2,'ok');ev(9.8,'whoosh');ev(11.8,'whoosh');ev(13.6,'up');ev(14.2,'no');

// ===== 11 終 =====
scene(10,'',TAGB,(u,d,t)=>{endcard(u,t,'道は1本に見えて、扱いは道ごと。','ベアラとQoS：同じ回線の中の、ちがう扱い')},'bright');
cap(.8,6.5,'品質をそろえた通り道を、いくつも持つ。それが、4Gの通信の基本の形だ。');ev(2,'big');
