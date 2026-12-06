const TAGEC=['THE LAST METER',GOLD];
// ---------- 部品（この作品の中だけで使う） ----------
function ecFlow(pts,t,col,a=1,n=5,sp=.3,r=4.5){if(a<=0)return;for(let i=0;i<n;i++){const q=along(pts,(t*sp+i/n)%1);circ(q[0],q[1],r,col,{glow:col,blur:10,a})}}
function ecNote(a=1){txt('数字は説明用のイメージ',1250,628,13,DIM,{al:'right',a})}
function ecHeat(x0,x1,y,k,t,a=1,n=5){for(let i=0;i<n;i++){x.save();x.globalAlpha=k*.55*a;x.strokeStyle=RED;x.lineWidth=3;x.lineCap='round';x.beginPath();for(let j=0;j<=14;j++){const yy=y-j*3.4,xx=x0+(x1-x0)*(i+.5)/n+Math.sin(j*.7+t*5+i)*6;j?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.stroke();x.restore()}}
// 壁のコンセント（小さな絵）
function ecWall(px,py,s,a=1,col='#cdd6e6'){x.save();x.translate(px,py);x.scale(s,s);rr(-60,-85,120,170,14,{fill:'#1a2740',stroke:col,lw:3/s,a});rr(-30,-42,12,44,3,{fill:'#0a1020',stroke:'#6b7689',lw:2/s,a});rr(18,-36,12,32,3,{fill:'#0a1020',stroke:'#6b7689',lw:2/s,a});circ(0,40,8,'#0a1020',{a});x.restore()}
// テーブルタップ。used: 差してある口
function ecTap(px,py,w,a=1,o={}){const n=o.n||3,col=o.col||'#cdd6e6',u=o.used||[];rr(px-w/2,py-24,w,48,12,{fill:'#1a2740',stroke:col,lw:3,a,glow:o.glow?col:null,blur:14});
  const sp=(w-40)/n;for(let i=0;i<n;i++){const sx=px-(w-40)/2+sp*(i+.5),on=u[i];rr(sx-15,py-14,30,28,5,{fill:on?'#4a3d12':'#0a1020',stroke:on?GOLD:'#6b7689',lw:2,a,glow:on?GOLD:null,blur:8});line(sx-6,py-5,sx-6,py+5,on?GOLD2:'#6b7689',3,{a});line(sx+6,py-5,sx+6,py+5,on?GOLD2:'#6b7689',3,{a})}}
function ecBreaker(px,py,on,a=1,col=BLUE){rr(px-55,py-75,110,150,10,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a});rr(px-16,py-52,32,84,6,{fill:'#0a1020',stroke:'#6b7689',lw:2,a});
  const ly=py-52+(1-on)*44;rr(px-14,ly+2,28,38,5,{fill:on>.5?GREEN:RED,a,glow:on>.5?GREEN:RED,blur:8});txt('20 A',px,py+54,22,INK,{w:900,a})}
function ecBox(px,py,w,h,l1,l2,col,a=1){rr(px-w/2,py-h/2,w,h,10,{fill:'rgba(8,16,30,.95)',stroke:col,lw:2.5,a});txt(l1,px,py-(l2?11:0),18,INK,{w:900,a});if(l2)txt(l2,px,py+14,16,col,{w:700,a})}

// ---------- 1 題 ----------
scene(6,'',TAGEC,(u,d,t)=>{bgPlant(t);const a=seg(u,.3,1.2);
  ecWall(140,470,.7,a);const pts=[[182,470],[300,470],[300,440],[420,440]];path(pts,1,'#8793a8',6,{a});ecFlow(pts,t,GOLD2,a,6,.25,4);
  ecTap(620,440,400,a,{used:[1,1,0,0],n:4});
  [[520],[600]].forEach((q,i)=>{const pp=[[q[0],416],[q[0],350]];path(pp,1,'#8793a8',5,{a});ecFlow(pp,t,GOLD2,a,2,.3,3.5);ecBox(q[0],322,84,56,'機器','',TEAL,a)});
  title('延長コードとたこ足','ブレーカーが守ってくれない、最後の 1 メートル',seg(u,.6,1.6),{y:165,size:74})},'warm');
cap(.8,5.6,'壁のコンセントから先の、最後の 1 メートル。そこには、落とし穴がある。');ev(.6,'ding');ev(3,'tick');

// ---------- 2 合計のゲージ ----------
scene(12,'差すほど、合計がふえる',TAGEC,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.3,1),A=[[270,'機器 A',600,2.4],[380,'機器 B',500,5],[490,'機器 C',700,7.6]];
  ecWall(70,330,.45,a);const used=A.map(q=>u>q[3]?1:0);
  const tot=A.reduce((s,q)=>s+q[2]*ease(seg(u,q[3],q[3]+.9)),0),over=tot>1500;
  line(97,330,180,330,'#8793a8',6,{a});ecFlow([[97,330],[180,330]],t,GOLD2,a*seg(u,2.4,3),3,.4,3.5);
  ecTap(380,330,400,a,{used,glow:over,col:over?RED:'#cdd6e6'});
  A.forEach((q,i)=>{const aa=out(seg(u,q[3]-.2,q[3]+.6));ecBox(q[0],170,104,76,q[1],q[2]+' W',TEAL,aa);const pp=[[q[0],208],[q[0],316]];path(pp,aa,GOLD,4,{a:aa});ecFlow(pp,t,GOLD2,aa,2,.4,3.5)});
  const gx=700,gw=500,gy=330,fa=seg(u,1,1.8);txt('合計',gx,262,24,INK,{al:'left',w:900,a:fa});
  rr(gx,gy-30,gw,60,12,{fill:'rgba(8,16,30,.9)',stroke:DIM,lw:2,a:fa});const fw=gw*tot/2100;if(fw>2)rr(gx+2,gy-28,Math.min(fw,gw-4),56,10,{fill:over?RED:(tot>1200?GOLD:GREEN),a:fa,glow:over?RED:null,blur:12});
  const lx=gx+gw*1500/2100;line(lx,gy-48,lx,gy+48,RED,4,{a:fa,glow:RED,blur:8});txt('1,500 W',lx,gy-66,20,RED,{w:900,a:fa});
  big((Math.round(tot/10)*10).toLocaleString('en-US')+' W',gx+gw/2,gy+88,38,over?RED:INK,fa);
  pill('例（説明用の数字）。実際の値は機器の表示を見る',950,200,TEAL,{a:seg(u,2,2.8),size:16});
  pill('超えた。口が空いていても、合計がすべて',880,530,RED,{a:seg(u,8.8,9.6),size:21,glow:RED});ecNote()},'tense');
cap(.5,6.5,'テーブルタップに、機器を 1 つ、2 つ、3 つと差していく。合計が、少しずつふえる。');cap(6.8,11.5,'1,500 W の線を超えた。差込口の数ではなく、合計が問題だ。');ev(2.4,'click');ev(5,'click');ev(7.6,'click');ev(8.8,'alarm');

// ---------- 3 元は 1 か所 ----------
scene(11,'タップにタップをつないでも、元は 1 か所',TAGEC,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.3,1),X=[330,600,870];
  ecWall(80,360,.6,a);ring(80,360,62+4*Math.sin(t*4),RED,seg(u,5,5.8),3);
  txt('壁のコンセント',80,440,18,INK,{w:900,a:seg(u,5,5.8)});txt('元は 1 か所だけ',80,466,16,RED,{w:900,a:seg(u,5,5.8)});
  const segs=[[[112,360],[240,360],14],[[420,360],[510,360],9],[[690,360],[780,360],5]];
  segs.forEach((s,i)=>{const sa=out(seg(u,.8+i*1.6,1.6+i*1.6));path([s[0],s[1]],sa,'#8793a8',s[2]*.7,{a:sa});ecFlow([s[0],s[1]],t,GOLD2,sa*seg(u,3.4,4),Math.max(3,5-i),.4,3.8)});
  X.forEach((px,i)=>{const sa=out(seg(u,.8+i*1.6,1.6+i*1.6));ecTap(px,360,180,sa,{used:[1,1,i<2?1:0]});
    [-45,45].forEach((dx,j)=>{const ba=out(seg(u,2.4+i*.7+j*.3,3+i*.7+j*.3));ecBox(px+dx,240,76,52,'機器','',TEAL,ba);path([[px+dx,266],[px+dx,336]],ba,GOLD,3,{a:ba})})});
  pill('ふやすのは、口の数ではない。合計の電流だ',640,100,GOLD,{a:seg(u,3,3.8),size:21});
  pill('タップにタップをつないでも、壁の 1 か所の 1,500 W は、超えられない',640,560,RED,{a:seg(u,6.5,7.3),size:20})},'cool');
cap(.5,6,'たこ足配線の問題は、口の数ではなく、合計の電流。そこが、いちばんの要点だ。');cap(6.3,10.5,'タップにタップをつないでも、元の壁のコンセントは 1 か所。上限も 1 か所分だ。');ev(1.5,'tick');ev(3,'tick');ev(5,'ping');ev(7,'ok');

// ---------- 4 守りのすき間 ----------
scene(13,'守りのすき間',TAGEC,(u,d,t)=>{bgPlant(t);
  const x0=140,pa=40,X=v=>x0+v*pa,y=300,a=seg(u,.3,1);
  const v=u<4.5?10*ease(seg(u,1,3)):(10+7.5*ease(seg(u,4.5,7))),inB=v>15;
  rr(X(0),y-8,X(15)-X(0),16,6,{fill:'rgba(143,211,166,.3)',stroke:GREEN,lw:2,a});
  rr(X(15),y-20,X(20)-X(15),40,6,{fill:'rgba(240,117,106,.35)',stroke:RED,lw:2,a:a*seg(u,3,3.8),glow:RED,blur:10});
  line(X(20),y-8,X(25),y-8,'#566177',4,{a});line(X(20),y+8,X(25),y+8,'#566177',4,{a});
  [[0,'0',INK],[15,'15 A',GOLD],[20,'20 A',RED]].forEach(q=>{line(X(q[0]),y-30,X(q[0]),y+30,q[2],3,{a});txt(q[1],X(q[0]),y+52,22,q[2],{w:900,a})});
  txt('コードの限界',X(15),y-62,20,GOLD,{w:900,a:seg(u,2,2.8)});txt('遮断器が切る',X(20)+30,y-62,20,RED,{w:900,a:seg(u,2.4,3.2)});
  txt('守りのすき間',X(17.5),y+92,24,RED,{w:900,a:seg(u,3.4,4.2),glow:RED});
  const nx=X(v);x.save();x.globalAlpha*=a;x.fillStyle=inB?RED:GOLD2;x.shadowColor=inB?RED:GOLD;x.shadowBlur=14;x.beginPath();x.moveTo(nx,y-12);x.lineTo(nx-14,y-44);x.lineTo(nx+14,y-44);x.closePath();x.fill();x.restore();
  // コードと遮断器
  const k=ease(seg(u,5,8)),ca=seg(u,1.2,2);txt('延長コード',250,556,20,INK,{w:900,a:ca});
  const cp=[];for(let i=0;i<=40;i++)cp.push([180+i*9,500+Math.sin(i*.5)*10]);path(cp,1,mix('#8793a8',RED,k),9,{a:ca,glow:k>.3?RED:null,blur:12});ecFlow(cp,t,GOLD2,ca,7,.2,3.5);ecHeat(220,500,486,k,t,ca,6);
  ecBreaker(930,500,1,ca);rr(870,415,120,24,12,{fill:'rgba(8,16,30,.9)',stroke:GREEN,lw:2,a:ca});txt('遮断器',930,427,17,INK,{w:900,a:ca});
  txt('動かない',1060,500,26,GREEN,{w:900,a:seg(u,8,8.8)});check(1180,500,30,GREEN,seg(u,8,8.8));
  txt('熱くなる',440,556,24,RED,{w:900,a:seg(u,7.4,8.2)});
  pill('細いコードなら、すき間はもっと広い',640,610,TEAL,{a:seg(u,10.8,11.6),size:19});ecNote()},'tense');
cap(.5,6.5,'遮断器は 20 A で切れる。でも延長コードの限界は 15 A。その間に、すき間がある。');cap(6.8,12.5,'15 A を超え、20 A に届かない電流では、遮断器は動かず、コードだけが熱くなる。');ev(1.5,'tick');ev(3.4,'buzz');ev(5.5,'up');ev(7.5,'alarm');ev(9,'ok');

// ---------- 5 壁の中と、コード ----------
scene(12,'壁の中の線と、延長コード',TAGEC,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.3,1),k=ease(seg(u,5,9));
  rr(30,150,560,300,10,{fill:'rgba(16,28,48,.55)',stroke:'rgba(147,160,181,.45)',lw:2,a});txt('壁の中',60,175,18,DIM,{al:'left',w:700,a});
  rr(55,250,130,170,12,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,a});txt('20 A',120,335,24,GOLD,{w:900,a});txt('遮断器',120,275,18,INK,{w:900,a});
  const wp=[[185,335],[500,335]];path(wp,1,'rgba(200,214,235,.5)',22,{a});path(wp,1,'#2b3850',16,{a});ecFlow(wp,t,GOLD2,a,7,.25,5);
  ecWall(540,335,.55,a);
  const cp=[[575,335],[640,335],[700,400],[820,400],[880,335],[1010,335]];path(cp,1,mix('#8793a8',RED,k),7,{a,glow:k>.3?RED:null,blur:12});ecFlow(cp,t,GOLD2,a,7,.22,3.5);ecHeat(700,880,380,k,t,a,5);
  ecBox(1100,335,130,100,'機器','',TEAL,a);
  txt('壁の中の線',340,230,24,GREEN,{w:900,a:seg(u,1.4,2.2)});txt('遮断器の大きさに合わせて決めた線',340,262,16,INK,{w:700,a:seg(u,1.8,2.6)});
  txt('延長コード',860,260,24,RED,{w:900,a:seg(u,4.4,5.2)});txt('15 A（かそれ以下）までの線',860,292,16,INK,{w:700,a:seg(u,4.8,5.6)});
  check(340,390,34,GREEN,seg(u,3,3.8));txt('平気',390,390,22,GREEN,{al:'left',w:900,a:seg(u,3,3.8)});
  txt('熱くなる',860,455,22,RED,{w:900,a:seg(u,7.6,8.4)});
  pill('遮断器は、壁の中の線を守る',320,545,GREEN,{a:seg(u,6,6.8),size:22});pill('延長コードは、使う人が守る',910,545,RED,{a:seg(u,9,9.8),size:22})},'warm');
cap(.5,6.5,'遮断器は、壁の中の線を守るように選ばれている。延長コードを守るようには、選ばれていない。');cap(6.8,11.5,'だから、延長コードは、使う人が守る。合計は、自分で数える。');ev(2.5,'tick');ev(6,'ok');ev(8,'buzz');ev(9.4,'ping');

// ---------- 6 コードリール ----------
scene(12,'巻いたままにしない',TAGEC,(u,d,t)=>{bgPlant(t);
  const P=[[60,'巻いたまま',RED],[660,'のばして使う',GREEN]];
  P.forEach((q,i)=>{const a=seg(u,.4+i*3,1.2+i*3);card(q[0],110,560,440,q[2],a,0);txt(q[1],q[0]+280,150,28,q[2],{w:900,a})});
  const a0=seg(u,.4,1.2),k=ease(seg(u,1.5,5.5));
  circ(340,340,112,'#1a2740',{a:a0});circ(340,340,112,'#cdd6e6',{stroke:1,lw:3,a:a0});
  for(let r=40;r<=100;r+=8){circ(340,340,r,mix('#8793a8',RED,k*(r<96?.9:.5)),{stroke:1,lw:6,a:a0})}circ(340,340,34,'#0a1020',{a:a0});
  for(let i=0;i<10;i++){const an=t*2+i*2.1,rr0=18+rnd(i+3)*70;circ(340+Math.cos(an+i)*rr0*.9,340+Math.sin(an*1.3+i)*rr0*.9,3.5,RED,{a:a0*k*.8,glow:RED,blur:8})}
  if(k>.3)circ(340,340,118,'rgba(240,117,106,.25)',{stroke:1,lw:8,a:a0*k});
  txt('熱がこもる',340,490,26,RED,{w:900,a:seg(u,5.5,6.3)});
  const a1=seg(u,3.4,4.2),L=[];for(let i=0;i<=46;i++)L.push([830+i*8.2,340+Math.sin(i*.45)*16]);
  circ(760,340,50,'#1a2740',{a:a1});circ(760,340,50,'#cdd6e6',{stroke:1,lw:3,a:a1});circ(760,340,18,'#0a1020',{a:a1});
  path([[795,340],...L],ease(seg(u,4,6)),'#8793a8',7,{a:a1});
  const ra=seg(u,6,7);for(let i=0;i<12;i++){const ph=(t*.5+rnd(i)*1)%1,px=830+rnd(i+9)*360,py=330-ph*90;circ(px,py,3.5,'#f0a070',{a:(1-ph)*ra*.8})}
  txt('熱が逃げる',960,490,26,GREEN,{w:900,a:seg(u,7.4,8.2)});
  pill('表示は、巻いたときと、のばしたときで別々',640,578,TEAL,{a:seg(u,8.6,9.4),size:19});pill('大きな電力を使うときは、全部のばす',640,620,GOLD,{a:seg(u,9.8,10.6),size:19})},'tense');
cap(.5,6,'コードリールを巻いたまま使うと、巻いた輪の中に熱がこもる。');cap(6.3,11.5,'全部のばすと、熱が逃げる。大きな電力を使うときは、全部のばす。表示も別々だ。');ev(2,'tick');ev(4,'buzz');ev(6,'whoosh');ev(8.5,'ok');

// ---------- 7 踏まれたコード ----------
scene(12,'踏まれたコード',TAGEC,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.3,1),press=ease(seg(u,.8,2.4))*14;
  line(30,430,540,430,'#8793a8',22,{a});line(30,430,540,430,'#2b3850',16,{a});ecFlow([[30,430],[540,430]],t,GOLD2,a,6,.2,4);
  rr(200,150+press,100,250,8,{fill:'#3a4254',stroke:'#cdd6e6',lw:3,a});txt('家具',250,275+press,22,INK,{w:900,a});
  pill('踏む・はさむ・強く曲げる',280,520,RED,{a:seg(u,1.5,2.3),size:19});
  const za=seg(u,2.6,3.4);line(300,418,600,135,'rgba(147,160,181,.55)',2,{a:za,dash:[6,6]});line(300,442,600,545,'rgba(147,160,181,.55)',2,{a:za,dash:[6,6]});
  card(600,120,620,430,TEAL,za,0);txt('中の細い銅線（拡大）',910,152,22,TEAL,{w:900,a:za});
  const br=[1,2,4],bt=[3.6,4.4,5.2],sy=i=>215+i*52;
  for(let i=0;i<6;i++){const b=br.indexOf(i),cut=b>=0&&u>bt[b],hot=!cut?ease(seg(u,6,9)):0,col=mix('#d08a4a',RED,hot);
    const x1=cut?890:1180;line(640,sy(i),x1,sy(i),col,cut?9:9+hot*5,{a:za,glow:hot>.3?RED:null,blur:12});
    if(cut){line(940,sy(i),1180,sy(i),'#d08a4a',9,{a:za*.45});txt('×',915,sy(i),20,RED,{w:900,a:za})}
    const n=cut?0:(u>5.4?7:3);if(n)for(let j=0;j<n;j++){const p=((t*.2)+j/n)%1;circ(640+p*540,sy(i),4,GOLD2,{glow:GOLD,blur:8,a:za})}}
  txt('半断線：何本かが切れる',910,517,22,RED,{w:900,a:seg(u,5.4,6.2)});
  pill('残った線に電流が集まり、そこだけ赤くなる',910,590,RED,{a:seg(u,7.8,8.6),size:19});
  pill('家具の下・ドア・カーペットの下に通さない',300,590,TEAL,{a:seg(u,9.6,10.4),size:18})},'tense');
cap(.5,6,'コードを踏む、はさむ、強く曲げる。すると、中の細い銅線が、何本か切れることがある。');cap(6.3,11.5,'残った線に電流が集まり、そこだけ熱を持つ。火花が出ることもある。');ev(1.5,'thud');ev(3.6,'tick');ev(4.4,'tick');ev(5.2,'tick');ev(7,'buzz');ev(9,'alarm');

// ---------- 8 トラッキング ----------
scene(14,'トラッキング現象',TAGEC,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.3,1),S=[1,3.4,5.8,8,10.5,13],st=S.findIndex((s,i)=>u>=s&&u<S[i+1]);
  x.save();x.translate(640,105);x.scale(1.35,1.35);x.translate(-640,-130);
  rr(400,130,480,100,14,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,a});txt('差したままのプラグ',640,180,22,INK,{w:900,a});
  rr(560,230,36,170,4,{fill:'#aab4c6',stroke:'#e9edf5',lw:2,a});rr(684,230,36,170,4,{fill:'#aab4c6',stroke:'#e9edf5',lw:2,a});
  rr(400,400,480,70,10,{fill:'#2a3550',stroke:'#8793a8',lw:3,a});txt('コンセント',470,435,18,INK,{w:700,a});
  ring(640,392,78,TEAL,.7*seg(u,.6,1.2),2);
  // 1 ほこり
  const d1=seg(u,1,3.4),nd=Math.round(26*d1);for(let i=0;i<nd;i++){const lx=604+rnd(i)*72,ly=396-rnd(i+40)*14*(1-Math.abs(lx-640)/60+.4),fall=seg(u,1+i*.09,1.9+i*.09);circ(lx,ly-(1-fall)*(120-rnd(i)*40),3.6+rnd(i+7)*1.5,'#9aa3b4',{a:a*(fall>0?1:0)})}
  // 2 湿気
  const nw=Math.round(9*seg(u,3.4,5.8));for(let i=0;i<nw;i++){const lx=606+rnd(i+80)*68,ly=394-rnd(i+90)*8;circ(lx,ly,4.2,BLUE,{a:.9*a*out(seg(u,3.4+i*.2,3.9+i*.2)),glow:BLUE,blur:8})}
  // 3 火花
  if(u>=5.8&&u<11&&Math.floor(t*9)%3<2){const sy=380;x.save();x.strokeStyle='#fff6c8';x.lineWidth=2.5;x.shadowColor=GOLD2;x.shadowBlur=14;x.beginPath();x.moveTo(596,sy);let px=596;for(let i=1;i<=6;i++){px=596+88*i/6;x.lineTo(px,sy+(rnd(Math.floor(t*9)*7+i)-.5)*22)}x.stroke();x.restore()}
  // 4 炭の道
  const cp=seg(u,8,10.5);if(cp>0){line(596,398,596+88*cp,398,'#cdd6e6',12,{a:.6});line(596,398,596+88*cp,398,'#050505',8)}
  // 5 炎
  if(u>=10.5){const f=seg(u,10.5,11.3),fl=1+.12*Math.sin(t*14);x.save();x.translate(640,395);x.scale(f*fl,f*fl);x.shadowColor='#ff9a3c';x.shadowBlur=24;x.fillStyle='#ff8a2c';x.beginPath();x.moveTo(0,-62);x.quadraticCurveTo(26,-26,16,-6);x.quadraticCurveTo(0,6,-16,-6);x.quadraticCurveTo(-26,-28,0,-62);x.fill();x.fillStyle='#ffd27a';x.beginPath();x.moveTo(0,-34);x.quadraticCurveTo(10,-18,6,-6);x.quadraticCurveTo(0,0,-6,-6);x.quadraticCurveTo(-10,-18,0,-34);x.fill();x.restore()}
  x.restore();
  const T=[['1 ほこり',GOLD],['2 湿気',BLUE],['3 火花',GOLD2],['4 炭の道',INK],['5 炎',RED]];
  T.forEach((q,i)=>{const cur=st===i;pill(q[0],160+i*240,622,cur?q[1]:DIM,{a:a*(cur?1:.5),size:cur?21:18,glow:cur?q[1]:null})});
  const cs=[[1,3.4,'差したままのすき間に、ほこりがたまる'],[3.4,5.8,'ほこりが湿気を吸う'],[5.8,8,'刃と刃の間を、ごく小さな電流が通り、小さな火花が出る'],[8,10.5,'火花が表面をこがして、黒い炭の道ができる'],[10.5,14,'その道を通る電流がふえ、火が出る']];
  cs.forEach(c=>{const ca=Math.min(seg(u,c[0],c[0]+.5),1-seg(u,c[1]-.4,c[1]));txt(c[2],640,64,22,GOLD,{w:900,a:ca})});
  txt('最初の電流はごく小さい。遮断器は動かない',640,578,19,TEAL,{w:700,a:seg(u,8.4,9.2)*(1-seg(u,11.4,12))});
  txt('使っていなくても、差してあるだけで進む',640,578,22,RED,{w:900,a:seg(u,11.8,12.6)})},'tense');
cap(.5,7,'プラグとコンセントのすき間に、ほこりがたまり、湿気を吸うと、小さな火花が出る。');cap(7.3,13.5,'火花が炭の道を作り、電流がふえて、火が出る。使っていなくても、差してあるだけで進む。');ev(1.2,'tick');ev(3.6,'drop');ev(6,'buzz');ev(8.6,'tick');ev(10.6,'alarm');ev(12,'up');

// ---------- 9 防ぎ方 ----------
scene(12,'防ぎ方',TAGEC,(u,d,t)=>{bgPlant(t);
  R3(u,[['合計を数える','差込口の数ではなく、合計の電力。表示（定格）を読む。',GOLD],['のばして使う。踏まない','巻いたままにしない。家具の下・ドアにはさまない。',TEAL],['ときどき抜いて、ふく','乾いた布でほこりをぬぐう。使わないものは抜く。',GREEN]],'大きな電力の機器は、壁のコンセントに直接差す',GOLD,{step:2.4});
  const y=[188,328,468],a1=seg(u,1.4,2.2),a2=seg(u,3.8,4.6),a3=seg(u,6.2,7);
  rr(930,y[0]-14,160,28,10,{fill:'rgba(8,16,30,.9)',stroke:DIM,lw:2,a:a1});const g=.55+.4*Math.abs(Math.sin(t*1.2));rr(932,y[0]-12,156*g,24,9,{fill:g>.9?RED:GREEN,a:a1});line(932+156*.92,y[0]-22,932+156*.92,y[0]+22,RED,3,{a:a1});
  const wv=[];for(let i=0;i<=20;i++)wv.push([930+i*8,y[1]]);path(wv,1,GREEN,7,{a:a2});ecFlow(wv,t,GOLD2,a2,4,.3,3.5);check(1110,y[1],26,GREEN,a2);
  rr(930,y[2]-24,70,48,8,{fill:'#1a2740',stroke:'#cdd6e6',lw:2,a:a3});const cx=940+((Math.sin(t*3)+1)/2)*80;rr(cx,y[2]-20,50,40,8,{fill:'rgba(245,241,227,.85)',a:a3*.9});
  for(let i=0;i<4;i++)circ(960+rnd(i)*70,y[2]-28+rnd(i+5)*8,3,'#9aa3b4',{a:a3*(.5+.5*Math.sin(t*3+i))})},'bright');
cap(.5,6,'防ぎ方は 3 つ。合計を数える。のばして使い、踏まない。');cap(6.3,11.5,'ときどき抜いて、乾いた布でふく。大きな電力の機器は、壁に直接差す。');ev(1.5,'tick');ev(4,'tick');ev(6.4,'tick');ev(9,'ok');

// ---------- 10 しめ ----------
scene(7,'',TAGEC,(u,d,t)=>{endcard(u,t,'最後の 1 メートルは、使う人が守る。','熱と、絶縁と、守り。見ているものは、同じ 3 つ')},'bright');
cap(.8,3.8,'500 kV の送電線から、タップの先の 1 メートルまで、見ているものは同じ。');cap(4,6.8,'ただし、最後の 1 メートルの守りは、使う人にまかされている。');ev(2,'big');
