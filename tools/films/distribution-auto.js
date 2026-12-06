const TAGA=['DISTRIBUTION AUTOMATION',GOLD];
// ---- custom drawing ----
function daFlow(pts,t,col,a=1,n=5,sp=.3,r=4.5){if(a<=0)return;for(let i=0;i<n;i++){const q=along(pts,(t*sp+i/n)%1);circ(q[0],q[1],r,col,{glow:col,blur:10,a})}}
function daHouse(px,py,lit,a=1,s=1){x.save();x.globalAlpha*=a;x.translate(px,py);x.scale(s,s);x.beginPath();x.moveTo(-34,0);x.lineTo(-34,-34);x.lineTo(0,-62);x.lineTo(34,-34);x.lineTo(34,0);x.closePath();x.fillStyle='rgba(13,28,51,.95)';x.fill();x.strokeStyle='#4d6a99';x.lineWidth=2.5;x.stroke();if(lit>0){x.shadowColor='#FFD77A';x.shadowBlur=22*lit}x.fillStyle=lit>0?mix('#2a3447','#FFE9B0',lit):'#2a3447';x.fillRect(-12,-28,24,20);x.restore()}
function daPole(px,gy,top,a=1){line(px,top,px,gy,'#6b7689',5,{a});line(px-24,top+10,px+24,top+10,'#6b7689',4,{a})}
function daSw(px,py,closed,a=1,s=26,col=GREEN){const c=closed>.5;rr(px-s/2,py-s/2,s,s,5,{fill:c?col:'rgba(8,16,30,.95)',stroke:c?col:INK,lw:3,a,glow:c?col:null,blur:8});if(!c){line(px-s*.28,py+s*.28,px+s*.28,py-s*.28,INK,3,{a})}}
function daTree(th,a=1){const bx=550,by=440,L=210;x.save();x.globalAlpha*=a;x.translate(bx,by);x.rotate(-th);line(0,0,0,-L,'#8a6a45',13);[[0,-L-4,40],[-28,-L+18,30],[28,-L+18,30],[0,-L+32,28]].forEach(c=>{x.beginPath();x.arc(c[0],c[1],c[2],0,7);x.fillStyle='#2f6b43';x.fill()});x.restore()}
function daSpark(px,py,t,k){if(k<=0)return;for(let i=0;i<10;i++){const ph=(t*2.2+rnd(i))%1,an=rnd(i*3+1)*6.28,r=ph*46;circ(px+Math.cos(an)*r,py+Math.sin(an)*r*.8,2.4,'#FFD27A',{a:(1-ph)*k,glow:'#FFB347'})}circ(px,py,13*k,'#FFF1C2',{glow:'#FF8A3D',blur:30,a:.9*k})}
const DA={xs:[130,270,410,550,690,830,960,1090],y:240,hy:450};
// st: live[7] (0 dead,1 from A,2 from B,3 fault), sw[8] (0/1), lit[7] optional
function daNet(t,st,o={}){const X=DA.xs,y=DA.y,a=o.a??1;
  rr(15,y-38,90,76,10,{fill:'rgba(8,16,30,.92)',stroke:BLUE,lw:2.5,a});txt('変電所',60,y-8,17,INK,{w:900,a});txt('A',60,y+16,16,BLUE,{w:900,a});
  rr(1120,y-38,100,76,10,{fill:'rgba(8,16,30,.92)',stroke:TEAL,lw:2.5,a});txt('となりの',1170,y-12,15,INK,{w:900,a});txt('変電所',1170,y+10,17,INK,{w:900,a});
  line(105,y,X[0],y,st.sw[0]?GOLD:'#566177',4,{a});line(X[7],y,1120,y,st.sw[7]?GOLD:'#566177',4,{a});
  for(let i=0;i<7;i++){const x1=X[i],x2=X[i+1],mx=(x1+x2)/2,s=st.live[i],live=s===1||s===2,fl=s===3;
    const col=fl?RED:(live?GOLD:'#3b4558');line(x1,y,x2,y,col,live||fl?5:4,{a,glow:live||fl?col:null,dash:live||fl?null:[6,8]});
    if(live)daFlow(s===1?[[x1,y],[x2,y]]:[[x2,y],[x1,y]],t,GOLD,a,4);
    const lit=st.lit?st.lit[i]:(live?1:0);line(mx,y,mx,DA.hy-62,live?'rgba(239,221,154,.7)':'#3b4558',2.5,{a});if(live)daFlow([[mx,y],[mx,DA.hy-64]],t,GOLD,a*.8,2,.5,3);daHouse(mx,DA.hy,lit,a,.95)}
  X.forEach((px,i)=>{if(i===0||i===7){daSw(px,y,st.sw[i],a,36,BLUE)}else daSw(px,y,st.sw[i],a,26,i===4?TEAL:GREEN)})}
function daAll(live,sw,lit){return{live,sw,lit}}
function daNote(a=1){txt('数字は説明用のイメージ',1244,622,14,DIM,{al:'right',w:700,a})}
function daTruck(px,py,a=1){x.save();x.globalAlpha*=a;rr(px-60,py-44,80,44,6,{fill:'#0d1c33',stroke:GOLD,lw:3});rr(px+20,py-32,36,32,6,{fill:'#0d1c33',stroke:GOLD,lw:3});circ(px-36,py+2,11,'#05080e');circ(px-36,py+2,11,DIM,{stroke:1,lw:3});circ(px+34,py+2,11,'#05080e');circ(px+34,py+2,11,DIM,{stroke:1,lw:3});x.restore()}

// ---- 1 title ----
scene(6,'',TAGA,(u,d,t)=>{bgRoad(t);const a=seg(u,.5,1.5);
  for(let i=0;i<5;i++){const px=140+i*250;daPole(px,540,300,a);}line(0,310,1280,310,GOLD,3,{a:a*.8,glow:GOLD});daFlow([[0,310],[1280,310]],t,GOLD,a,10,.15);
  [210,520,780,1080].forEach((hx,i)=>daHouse(hx+(i%2?40:0),540,a*(.6+.4*Math.abs(Math.sin(t*.5+i))),a,1.2));
  title('配電の自動切替','止まった区間を、数分でよけて送り直す',a,{y:170,size:78,k:'DISTRIBUTION AUTOMATION'})},'warm');
cap(.8,5.8,'夜の町を照らす電気。その道が、故障で止まったとき、自動でよける仕組みがある。');ev(.6,'ding');ev(3,'tick');

// ---- 2 supply ----
scene(11,'変電所から、家まで',TAGA,(u,d,t)=>{bgPlant(t);const y=240,a=seg(u,.3,1);
  rr(30,150,160,180,12,{fill:'rgba(8,16,30,.92)',stroke:BLUE,lw:3,a,glow:BLUE,blur:12});txt('配電用の',110,215,19,INK,{w:900,a});txt('変電所',110,245,22,INK,{w:900,a});
  const p=ease(seg(u,1.6,4.6));path([[190,y],[1240,y]],p,RED,5,{glow:RED});if(p>0)daFlow([[190,y],[190+(1240-190)*p,y]],t,RED,1,Math.round(2+9*p),.5,4);
  const lab=seg(u,2.4,3);pill('6.6 kV の線',420,y-54,RED,{a:lab,size:20});
  [330,560,790,1020].forEach((px,i)=>{const pa=seg(u,3.6+i*.35,4.2+i*.35);daPole(px,520,y,pa);rr(px+10,y+30,30,44,6,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,a:pa,glow:BLUE,blur:8});
    const ba=seg(u,5.4+i*.5,6.1+i*.5);const pts=[[px+40,y+66],[px+110,y+66],[px+110,y+210]];path(pts,ba,GREEN,4,{glow:GREEN});if(ba>.9)daFlow(pts,t,GREEN,1,3,.6,4);daHouse(px+110,y+270,seg(u,6.3+i*.5,7+i*.5),pa,1.0)});
  const ta=seg(u,4.8,5.5);pill('電柱の上の変圧器',470,y+215,BLUE,{a:ta*(1-seg(u,8.6,9)),size:19});
  if(u>6.4)pill('100 V・200 V に下げて、家へ',420,y+340-30,GREEN,{a:seg(u,6.4,7),size:21});
  if(u>9.2)txt('6.6 kV → 100 V・200 V',640,610,22,INK,{w:900,a:seg(u,9.2,9.8)})},'warm');
cap(.5,5.6,'配電用の変電所から、6.6 キロボルトの線が、町へのびる。');cap(6,10.4,'電柱の上の変圧器で、100 ボルトと 200 ボルトに下げて、家へ届ける。');ev(1.8,'whoosh');ev(4.2,'tick');ev(5.6,'click');ev(7.2,'ok');

// ---- 3 sections ----
scene(12,'区間に分かれた配電線',TAGA,(u,d,t)=>{bgPlant(t);const st=daAll([1,1,1,1,2,2,2],[1,1,1,1,0,1,1,1]);const a=seg(u,.3,1);daNet(t,st,{a});
  pill('配電線 A',330,120,GOLD,{a:seg(u,.8,1.4),size:20});pill('配電線 B',960,120,TEAL,{a:seg(u,.8,1.4),size:20});
  if(u>2){const k=seg(u,2,2.6);[270,410,550].forEach((px,i)=>{circ(px,DA.y,26,GREEN,{stroke:1,lw:3,a:k*(.4+.6*Math.abs(Math.sin(t*3+i)))})});pill('開閉器：線を区間に区切る',410,DA.y-60,GREEN,{a:k,size:19})}
  if(u>4.6){const k=seg(u,4.6,5.2);const bk=(x1,x2,yy,col)=>{line(x1,yy,x2,yy,col,3,{a:k});line(x1,yy-8,x1,yy+8,col,3,{a:k});line(x2,yy-8,x2,yy+8,col,3,{a:k})};bk(DA.xs[1]+4,DA.xs[2]-4,350,GOLD);txt('ひとつの区間',340,380,18,GOLD,{w:900,a:k})}
  if(u>6.6){const k=seg(u,6.6,7.2);circ(DA.xs[4],DA.y,28,TEAL,{stroke:1,lw:3,a:k*(.5+.5*Math.sin(t*4))});pill('ふだんは開いている',DA.xs[4],DA.y-62,TEAL,{a:k,size:19})}
  if(u>8.8)banner('となりの線と、開いた開閉器でつながっている',TEAL,seg(u,8.8,9.5),580,24)},'warm');
cap(.5,6.2,'配電線は、開閉器、つまり電気の道を区切るスイッチで、いくつもの区間に分かれている。');cap(6.6,11.4,'となりの配電線とは、ふだんは開いた開閉器で、つながっている。');ev(2.2,'tick');ev(4.8,'tick');ev(6.8,'ping');ev(9,'ok');

// ---- 4 fault ----
scene(13,'木が倒れて、線に触れた',TAGA,(u,d,t)=>{bgPlant(t);const fall=ease(seg(u,1.4,3.2)),th=.02+.42*fall,hit=u>=3.2,brk=u>=4,swo=u>=5.6;
  daTree(th);
  const live=hit&&!brk?[1,1,3,1,2,2,2]:(brk?[0,0,0,0,2,2,2]:[1,1,1,1,2,2,2]);const sw=[brk?0:1,swo?0:1,swo?0:1,swo?0:1,0,1,1,1];const lit=live.map((v,i)=>v===1||v===2?1:(hit&&brk&&i<4?Math.max(0,1-seg(u,4,4.8)):0));
  daNet(t,{live,sw,lit});
  if(hit&&!brk)daSpark(420,DA.y,t,1);else if(hit)daSpark(420,DA.y,t,Math.max(0,1-seg(u,4,4.5)));
  if(u>0.6&&u<3.4)pill('木が倒れてくる',330,330,GOLD,{a:seg(u,.6,1.2)*(1-seg(u,3,3.4)),size:20});
  if(hit&&u<4.6)banner('線に触れた：故障',RED,seg(u,3.2,3.7)*(1-seg(u,4.2,4.6)),130,26);
  if(brk&&u<9)pill('変電所の遮断器が、切れる',200,150,RED,{a:seg(u,4,4.6),size:20});
  if(u>6.4){txt('線の全部が、停電',300,335,24,RED,{w:900,a:seg(u,6.4,7)});}
  if(u>9)txt('となりの配電線は、そのまま',960,360,21,GREEN,{w:900,a:seg(u,9,9.6)});
  if(u>10.6)pill('故障した区間は、まだ分からない',640,570,GOLD,{a:seg(u,10.6,11.3),size:21})},'tense');
cap(.5,6.4,'強い風で、木が倒れた。木が線に触れると、大きな電流が流れる。');cap(6.8,12.4,'変電所の遮断器が切れて、この線の全部が、停電する。となりの線は、そのままだ。');ev(3.2,'alarm');ev(4.1,'click');ev(5.7,'click');ev(7,'down');

// ---- 5 re-energize ----
scene(11,'区間を、ひとつずつ入れ直す',TAGA,(u,d,t)=>{bgPlant(t);daTree(.44);
  const b=u>=1.4,s1=u>=4.4;const live=[b?1:0,s1?1:0,0,0,2,2,2];const sw=[b?1:0,s1?1:0,0,0,0,1,1,1];
  const lit=[b?seg(u,1.5,2.1):0,s1?seg(u,4.5,5.1):0,0,0,1,1,1];daNet(t,{live,sw,lit});
  pill('変電所の側から、順に',200,150,GOLD,{a:seg(u,.4,1),size:20});
  if(u>=1.4&&u<4)pill('① 遮断器を入れる',200,330,GREEN,{a:seg(u,1.4,2),size:19});
  if(u>=4.4&&u<7)pill('② 次の区間へ',340,330,GREEN,{a:seg(u,4.4,5),size:19});
  if(u>=7)banner('明かりが、順に、もどっていく',GOLD,seg(u,7,7.7),570,28)},'road');
cap(.5,5.6,'変電所の側から、区間を、ひとつずつ入れ直していく。');cap(6,10.4,'区間が入るたびに、明かりが、順にもどってくる。');ev(1.5,'click');ev(1.7,'up');ev(4.5,'click');ev(4.7,'up');

// ---- 6 find the faulty section ----
scene(11,'故障の区間が、分かる',TAGA,(u,d,t)=>{bgPlant(t);daTree(.44);
  const s2=u>=1.8,trip=u>=2.6;let live=[1,1,0,0,2,2,2];if(s2&&!trip)live=[1,1,3,0,2,2,2];if(trip)live=[0,0,0,0,2,2,2];
  const sw=[trip?0:1,1,s2?(trip?0:1):0,0,0,1,1,1];const lit=live.map((v,i)=>v===1||v===2?1:(i<2&&trip?Math.max(0,1-seg(u,2.6,3.2)):0));
  daNet(t,{live,sw,lit});
  if(s2&&!trip)daSpark(480,DA.y,t,1);else if(trip)daSpark(480,DA.y,t,Math.max(0,1-seg(u,2.6,3)));
  if(u>=.6&&u<1.8)pill('次の区間へ入れる',410,330,GREEN,{a:seg(u,.6,1.2),size:19});
  if(u>=1.8&&u<5)banner('入れたとたん、また切れた',RED,seg(u,2,2.6)*(1-seg(u,4.6,5)),130,26);
  if(u>=5){const k=seg(u,5,5.7);const x1=DA.xs[2],x2=DA.xs[3];rr(x1,DA.y+30,x2-x1,16,6,{fill:'rgba(240,117,106,.28)',stroke:RED,lw:2.5,a:k});txt('ここが、故障の区間',(x1+x2)/2,DA.y-60,21,RED,{w:900,a:k})}
  if(u>=7.2)pill('切れた区間が、故障の場所を教える',640,570,GOLD,{a:seg(u,7.2,7.9),size:21})},'tense');
cap(.5,5.4,'故障のある区間に入れたとたん、また切れてしまう。');cap(5.8,10.4,'つまり、この区間が故障している。入れてみることで、場所が分かる。');ev(.8,'click');ev(2,'click');ev(2.1,'alarm');ev(2.7,'click');ev(4.4,'ping');

// ---- 7 isolate ----
scene(11,'故障の区間を、切りはなす',TAGA,(u,d,t)=>{bgPlant(t);daTree(.44);
  const o1=u>=1.6,o2=u>=3.4;const live=[0,0,0,0,2,2,2];const sw=[0,1,o1?0:1,o2?0:1,0,1,1,1];
  daNet(t,{live,sw,lit:[0,0,0,0,1,1,1]});const x1=DA.xs[2],x2=DA.xs[3];
  rr(x1,DA.y+30,x2-x1,16,6,{fill:'rgba(240,117,106,.28)',stroke:RED,lw:2.5});
  if(u>=1){const k=seg(u,1,1.6);arrow(x1,DA.y-70,x1,DA.y-34,GREEN,{lw:4,a:k,glow:1});arrow(x2,DA.y-70,x2,DA.y-34,GREEN,{lw:4,a:seg(u,2.8,3.4),glow:1});pill('開く',x1,DA.y-92,GREEN,{a:k,size:18});pill('開く',x2,DA.y-92,GREEN,{a:seg(u,2.8,3.4),size:18})}
  if(u>=4.6){const k=seg(u,4.6,5.4);for(const px of[x1,x2])circ(px,DA.y,28,GREEN,{stroke:1,lw:3,a:k});pill('両側で、切りはなす',(x1+x2)/2,DA.y+110,GREEN,{a:k,size:21})}
  if(u>=7)pill('故障した区間だけが、孤立する',640,570,GOLD,{a:seg(u,7,7.7),size:21});
  if(o2)txt('×',(x1+x2)/2,DA.y-16,34,RED,{w:900,a:seg(u,3.4,3.9)})},'road');
cap(.5,5.4,'故障の区間が分かれば、そこを、両側の開閉器で切りはなす。');cap(5.8,10.4,'これで、故障した区間だけが、ほかから孤立する。');ev(1.6,'click');ev(3.4,'click');ev(5,'ok');

// ---- 8 restore ----
scene(13,'向こう側は、となりの線から',TAGA,(u,d,t)=>{bgPlant(t);daTree(.44);
  const a1=u>=1.6,a2=u>=5.6;const live=[a1?1:0,a1?1:0,0,a2?2:0,2,2,2];const sw=[a1?1:0,1,0,0,a2?1:0,1,1,1];
  const lit=[a1?seg(u,1.7,2.3):0,a1?seg(u,2,2.6):0,0,a2?seg(u,5.7,6.3):0,1,1,1];daNet(t,{live,sw,lit});const x1=DA.xs[2],x2=DA.xs[3];
  rr(x1,DA.y+30,x2-x1,16,6,{fill:'rgba(240,117,106,.28)',stroke:RED,lw:2.5});
  if(u>=1&&u<5)pill('手前：もとの変電所から',200,340,GOLD,{a:seg(u,1,1.6)*(1-seg(u,4.6,5)),size:20});
  if(u>=1.6)pill('もとの変電所から送り直す',270,150,GOLD,{a:seg(u,1.6,2.3),size:20});
  if(u>=5)pill('開いていた開閉器を、閉じる',760,120,TEAL,{a:seg(u,5,5.7),size:20});
  if(u>=5.6){const k=seg(u,5.6,6.2);circ(DA.xs[4],DA.y,28,TEAL,{stroke:1,lw:3,a:k*(.5+.5*Math.sin(t*5))});arrow(1000,DA.y-50,DA.xs[3]+80,DA.y-50,TEAL,{lw:4,a:seg(u,6,6.8),glow:1});txt('向こう側は、となりの線から',830,335,19,TEAL,{w:900,a:seg(u,6,6.8)})}
  if(u>=8.6)banner('停電は、故障の区間だけ',GOLD,seg(u,8.6,9.3),570,28)},'bright');
cap(.5,6.4,'手前は、もとの変電所から送り直す。向こう側は、となりの配電線から送る。');cap(6.8,12.4,'ふだん開いていた開閉器を閉じるのだ。停電は、故障の区間だけに小さくなる。');ev(1.7,'up');ev(5.7,'click');ev(5.9,'up');ev(8.8,'ok');

// ---- 9 automatic ----
scene(11,'ここまで、自動で終わる',TAGA,(u,d,t)=>{bgPlant(t);
  const y=300,x0=120,x1=1160;line(x0,y,x1,y,DIM,3,{a:seg(u,.3,.9)});const pr=ease(seg(u,1.2,6.4));line(x0,y,x0+(x1-x0)*pr,y,GOLD,6,{glow:GOLD,a:seg(u,.3,.9)});
  const S=[['故障',RED],['全部が停電',RED],['区間を入れ直す',GOLD],['故障の区間を特定',GOLD],['切りはなす',GREEN],['送り直す',GREEN]];
  S.forEach((s,i)=>{const px=x0+(x1-x0)*i/5,on=pr>=i/5-.001,a=seg(u,.4+i*.15,1+i*.15);circ(px,y,13,on?s[1]:'#39424f',{a,glow:on?s[1]:null});txt(s[0],px,y+(i%2?-46:46),i===3?18:19,on?INK:DIM,{w:900,a})});
  const tx=80+(1160-80)*ease(seg(u,1.2,9.2));daTruck(tx,520,seg(u,1.2,1.8));txt('作業の人が、向かっている',tx,570,18,GOLD,{w:700,a:seg(u,1.4,2)});
  if(pr>=1)banner('人が着く前に、ここまで自動',GREEN,seg(u,6.4,7.1),150,28);
  if(u>=8.6)pill('あとは、直すだけ',640,610,GOLD,{a:seg(u,8.6,9.2),size:22})},'cool');
cap(.5,6.6,'故障、停電、入れ直し、切りはなし、送り直し。ここまでが、自動で進む。');cap(7,10.4,'人が現場に着く前に、停電は故障の区間だけになる。あとは、直すだけだ。');ev(1.2,'tick');ev(6.4,'ok');ev(8.8,'ding');

// ---- 10 end ----
scene(7,'',TAGA,(u,d,t)=>{endcard(u,t,'故障の区間をよけて、送り直す。','配電の自動切替：停電を、小さく、短く')},'bright');
cap(.8,6.5,'見つけて、切りはなして、となりから送る。毎日の明かりは、この仕組みに守られている。');ev(2,'big');
