const TAGT=['A THERMAL POWER STATION',GOLD];
function dots(pts,t,col,n,a=1,sp=.35,r=4){if(a<=0)return;for(let i=0;i<n;i++){const p=((t*sp)+i/n)%1,q=along(pts,p);circ(q[0],q[1],r,col,{glow:col,blur:8,a})}}
function poly(pts,col,o={}){x.save();x.globalAlpha*=(o.a??1);x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();if(o.fill){x.fillStyle=o.fill;x.fill()}if(o.glow){x.shadowColor=col;x.shadowBlur=12}x.strokeStyle=col;x.lineWidth=o.lw||3;x.lineJoin='round';x.stroke();x.restore()}
function gtI(px,py,s,c,a=1){poly([[px-s,py-s*.55],[px-s*.15,py-s*.2],[px-s*.15,py+s*.2],[px-s,py+s*.55]],c,{a,fill:'rgba(8,16,30,.9)'});poly([[px+s*.15,py-s*.2],[px+s,py-s*.6],[px+s,py+s*.6],[px+s*.15,py+s*.2]],c,{a,fill:'rgba(8,16,30,.9)'});rr(px-s*.15,py-s*.28,s*.3,s*.56,4,{fill:RED,a:a*.8})}
function stI(px,py,s,c,a=1){poly([[px-s*.7,py-s*.25],[px+s*.7,py-s*.6],[px+s*.7,py+s*.6],[px-s*.7,py+s*.25]],c,{a,fill:'rgba(8,16,30,.9)'})}
function genI(px,py,s,c,a=1){rr(px-s*.7,py-s*.45,s*1.4,s*.9,8,{fill:'rgba(8,16,30,.95)',stroke:c,lw:3,a});for(let i=0;i<4;i++)line(px-s*.42+i*s*.28,py-s*.28,px-s*.42+i*s*.28,py+s*.28,c,2,{a:a*.5})}
function hrsgI(px,py,w,h,a=1){rr(px-w/2,py-h/2,w,h,8,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:3,a});x.save();x.globalAlpha=a;x.strokeStyle='#5fb0ff';x.lineWidth=2.5;x.beginPath();for(let i=0;i<6;i++)x.lineTo(px+(i%2?1:-1)*(w/2-12),py-h/2+14+i*(h-28)/5);x.stroke();x.restore();rr(px-w*.15,py-h/2-h*.22,w*.3,h*.22,3,{stroke:DIM,lw:2.5,a})}
function axis(px,py,s,on,a=1){rr(px-s*2.3,py-s,s*4.6,s*2,10,{fill:'rgba(8,16,30,.9)',stroke:on?GOLD:'rgba(127,168,245,.45)',lw:on?3:2,a,glow:on?GOLD:null,blur:14});line(px-s*1.7,py,px+s*.9,py,'#8793a8',4,{a});gtI(px-s*1.3,py,s*.55,on?GOLD:DIM,a);genI(px-s*.2,py,s*.42,on?GREEN:DIM,a);stI(px+s*.7,py,s*.45,on?GOLD:DIM,a);hrsgI(px+s*1.7,py+s*.1,s*.7,s*1.1,a*(on?1:.6))}
function pylon(px,gy,h,a=1){x.save();x.globalAlpha=a;x.strokeStyle='rgba(200,214,235,.9)';x.lineWidth=2.5;x.beginPath();x.moveTo(px-22,gy);x.lineTo(px-5,gy-h);x.moveTo(px+22,gy);x.lineTo(px+5,gy-h);for(let i=1;i<5;i++){const yy=gy-h*i/5,w=22-17*i/5;x.moveTo(px-w,yy);x.lineTo(px+w,yy)}for(const k of[.62,.8,.97]){x.moveTo(px-36,gy-h*k);x.lineTo(px+36,gy-h*k)}x.stroke();x.restore()}
function plantSil(px,gy,a=1){x.save();x.globalAlpha=a;x.fillStyle='#0b1526';x.strokeStyle='rgba(127,168,245,.8)';x.lineWidth=2.5;for(const b of[[0,0,180,90],[190,0,120,60],[40,90,26,120],[84,90,26,150],[128,90,26,120]]){x.beginPath();x.rect(px+b[0],gy-b[1]-b[3],b[2],b[3]);x.fill();x.stroke()}x.restore()}

scene(6,'',TAGT,(u,d,t)=>{bgSky(t,.04,0);plantSil(120,540);pylon(560,540,200);pylon(820,540,200);for(const k of[.62,.8,.97]){x.save();x.strokeStyle='rgba(200,214,235,.6)';x.lineWidth=1.5;x.beginPath();x.moveTo(596,540-200*k);x.quadraticCurveTo(690,540-200*k+30,784,540-200*k);x.moveTo(856,540-200*k);x.quadraticCurveTo(1060,540-200*k+50,W,540-200*k+20);x.stroke();x.restore()}steam(210,330,t,8,.8);title('火力発電所の全体','燃料が、コンセントの電気になるまで',seg(u,.6,1.6),{y:200,size:76})},'warm');
cap(1,5.6,'スイッチを入れると、電気がつく。その向こう側にある、発電所の全体を見てみよう。');ev(.6,'ping');

scene(14,'燃料が届く ＝ 液化天然ガス',TAGT,(u,d,t)=>{bgPlant(t);line(0,470,W,470,'rgba(77,163,255,.5)',2);for(let i=0;i<14;i++)line(i*100+((t*30)%100)-60,490+(i%2)*14,i*100+((t*30)%100)-20,490+(i%2)*14,'rgba(77,163,255,.35)',2);
  const sx=-260+420*out(seg(u,.4,3));poly([[sx,440],[sx+250,440],[sx+290,400],[sx+230,400],[sx+230,470-10],[sx+20,460]],INK,{fill:'#0d1a2e'});poly([[sx,440],[sx+270,440],[sx+240,470],[sx+24,470]],INK,{fill:'#0d1a2e'});for(let i=0;i<3;i++)circ(sx+58+i*62,418,26,'#5CC3C7',{stroke:1,lw:3});txt('運搬船',sx+130,510,18,DIM,{w:700});
  const a1=seg(u,2.6,3.2),a2=seg(u,6.4,7),a3=seg(u,8.4,9);
  rr(520,300,180,170,10,{fill:'rgba(8,16,30,.95)',stroke:TEAL,lw:3,a:a1,glow:TEAL});x.save();x.globalAlpha=a1;x.strokeStyle=TEAL;x.lineWidth=3;x.beginPath();x.ellipse(610,300,90,34,0,Math.PI,0);x.stroke();x.restore();txt('タンク',610,370,22,INK,{w:900,a:a1});txt('−162℃ の液体',610,402,17,TEAL,{w:700,a:a1});txt('体積は 600分の1',610,428,15,DIM,{w:700,a:a1});
  const P1=[[sx+250,400],[sx+250,340],[520,340]];if(u>3.2){path(P1,1,TEAL,5,{a:.5});dots(P1,t,'#9be7ea',5,1)}
  rr(800,360,150,110,10,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,a:a2});txt('気化器',875,396,21,INK,{w:900,a:a2});txt('海水で温める',875,426,15,BLUE,{w:700,a:a2});const P2=[[700,415],[800,415]];path(P2,a2,TEAL,5,{a:.5});dots(P2,t,'#9be7ea',3,a2);
  const P3=[[950,415],[1060,415],[1060,300],[1180,300]];path(P3,a3,GREEN,5,{a:.5});dots(P3,t,GREEN,6,a3);txt('ガスに戻して、発電設備へ',1090,266,17,GREEN,{w:700,a:a3})},'cool');
cap(.5,6.6,'燃料は液化天然ガス。マイナス162度に冷やし、体積を600分の1にして船で運ぶ。');cap(6.9,13.5,'タンクにため、海水で温めてガスに戻し、配管で発電設備へ送る。');ev(.5,'down');ev(3.2,'whoosh');ev(6.4,'click');ev(8.4,'whoosh');

scene(14,'1軸 ＝ 発電のひとまとまり',TAGT,(u,d,t)=>{bgPlant(t);const a=k=>seg(u,k,k+.6);
  line(230,400,760,400,'#8793a8',12);gtI(300,400,90,GOLD,a(.4));txt('ガスタービン',300,480,20,GOLD,{w:900,a:a(.4)});genI(500,400,80,GREEN,a(1.6));txt('発電機',500,480,20,GREEN,{w:900,a:a(1.6)});stI(690,400,90,GOLD,a(5));txt('蒸気タービン',690,480,20,GOLD,{w:900,a:a(5)});
  hrsgI(980,340,170,240,a(3));txt('排熱回収ボイラ',980,490,20,RED,{w:900,a:a(3)});
  const E=[[390,346],[390,200],[980,200],[980,220]];path(E,a(3),'#ff9a3c',6,{a:.5});dots(E,t,'#ff9a3c',7,a(3));txt('排気の熱',680,178,17,'#ff9a3c',{w:700,a:a(3)});
  const S=[[895,300],[760,300],[760,346]];path(S,a(5),'#e8eef8',5,{a:.6});dots(S,t,'#ffffff',4,a(5));txt('蒸気',830,280,17,INK,{w:700,a:a(5)});
  const b=seg(u,8.4,9);rr(200,150,900,380,24,{stroke:GOLD,lw:3,dash:[12,8],a:b});banner('これで 1軸。数十万キロワットを生む',GOLD,b*(1-seg(u,13.2,13.7)),590,26)},'road');
cap(.5,5,'ガスタービンが発電機を回す。その排気の熱で、蒸気をつくる。');cap(5.3,8.6,'蒸気はもうひとつのタービンを回し、同じ発電機にさらに力を足す。');cap(8.9,13.5,'このひとまとまりを「軸」と呼ぶ。1軸で、数十万キロワット。');ev(.4,'start');ev(3,'whoosh');ev(5,'whoosh');ev(8.4,'big');

scene(13,'軸を並べる ＝ 発電所になる',TAGT,(u,d,t)=>{bgPlant(t);let n=0;const off=u>8.6&&u<11.6;for(let i=0;i<12;i++){const a=out(seg(u,.4+i*.35,.9+i*.35)),on=a>0&&!(off&&(i===5||i===10));if(a>0&&on)n++;axis(190+(i%4)*290,170+Math.floor(i/4)*130,50,on,a)}
  rr(380,520,520,96,16,{fill:'rgba(6,12,24,.95)',stroke:GOLD,lw:3,glow:GOLD});txt('動いている軸',410,552,17,DIM,{al:'left',w:700});txt(n+' 軸',410,590,30,INK,{al:'left',w:900});txt('出力',640,552,17,DIM,{al:'left',w:700});txt('約 '+(n*40)+' 万 kW',640,590,32,GOLD2,{al:'left',w:900,glow:GOLD});
  pill('需要が少ない時間は、軸を減らす',1075,568,TEAL,{a:off?1:0,size:17})},'road');
cap(.5,5.6,'この軸を、何本も並べる。それが発電所だ。');cap(5.9,12.5,'1本が止まっても、ほかが支える。需要に合わせて、動かす数も変えられる。');for(let i=0;i<12;i++)ev(.4+i*.35,'tick');ev(8.6,'dn');ev(11.6,'up');

scene(14,'冷やす ＝ 復水器と海水',TAGT,(u,d,t)=>{bgPlant(t);stI(330,220,90,GOLD);txt('蒸気タービン',330,130,20,GOLD,{w:900});const SD=[[393,260],[393,330],[640,330],[640,360]];path(SD,1,'#e8eef8',6,{a:.5});dots(SD,t,'#ffffff',5,1);txt('仕事を終えた蒸気',520,308,16,INK,{w:700});
  rr(420,360,440,180,16,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,glow:BLUE});txt('復水器',640,384,20,INK,{w:900});for(let i=0;i<4;i++){const y=412+i*26;line(380,y,900,y,'#1b3a6a',10);dots([[380,y],[900,y]],t+i*.2,'#4DA3FF',6,1,.3,3.5)}
  for(let i=0;i<8;i++){const k=((t*.5)+rnd(i))%1;circ(450+rnd(i+3)*380,400+k*120,3,'#ffffff',{a:(1-k)*.8})}txt('蒸気 → 水',640,522,17,TEAL,{w:900});
  arrow(250,450,372,450,'#4DA3FF',{lw:4});txt('海水を取り入れる',250,416,17,'#4DA3FF',{w:700});arrow(908,450,1030,450,'#4DA3FF',{lw:4});txt('数度だけ温まって海へ',1060,416,17,'#4DA3FF',{w:700});
  const W2=[[640,540],[640,600],[150,600],[150,220],[240,220]];path(W2,seg(u,6,7),'#5fb0ff',5,{a:.6});dots(W2,t,'#5fb0ff',7,seg(u,6,7));txt('水はボイラへ戻る',300,624,16,DIM,{w:700,a:seg(u,6,7)});
  pill('水に戻ると体積が激減 → 真空ができ、タービンがよく回る',760,180,GOLD,{a:seg(u,8.6,9.2),size:17})},'cool');
cap(.5,5.6,'仕事を終えた蒸気は、海水で冷やして水に戻す。これが復水器。');cap(5.9,9,'水は、またボイラへ送られて使い回される。');cap(9.3,13.5,'蒸気が水に戻ると真空ができて、タービンはいっそうよく回る。発電所が海辺にある理由だ。');ev(.6,'whoosh');ev(6,'click');ev(8.6,'ok');

scene(13,'送り出す ＝ 変圧器と送電線',TAGT,(u,d,t)=>{bgSky(t,.45,0);plantSil(40,540);const a1=seg(u,.6,1.2),a2=seg(u,2.6,3.2),a3=seg(u,5,5.6);
  pill('発電機：約2万ボルト',210,270,GREEN,{a:a1,size:17});rr(400,460,100,80,10,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:3,a:a2,glow:GREEN});circ(436,500,17,GREEN,{stroke:1,lw:3,a:a2});circ(464,500,17,GREEN,{stroke:1,lw:3,a:a2});txt('変圧器',450,562,17,INK,{w:900,a:a2});pill('数十万ボルトへ上げる',450,420,GOLD,{a:a2,size:17});
  line(350,500,400,500,GREEN,4,{a:a2});pylon(640,540,230,a3);pylon(900,540,230,a3);
  for(const k of[.62,.8,.97]){const y=540-230*k,W1=[[500,490],[604,y]];x.save();x.globalAlpha=a3;x.strokeStyle='rgba(239,221,154,.8)';x.lineWidth=2;x.beginPath();x.moveTo(500,490);x.lineTo(604,y);x.moveTo(676,y);x.quadraticCurveTo(770,y+34,864,y);x.moveTo(936,y);x.quadraticCurveTo(1090,y+60,W,y+30);x.stroke();x.restore();if(a3>=1){const p=((t*.5)+k)%1;circ(676+188*p,y+34*4*p*(1-p),4,GOLD2,{glow:GOLD2});circ(936+344*p,y+ (60*2*p*(1-p)+30*p*p)*1,4,GOLD2,{glow:GOLD2})}}
  for(let i=0;i<6;i++){const bx=1040+i*40,bh=40+rnd(i+31)*70;rr(bx,540-bh,32,bh,2,{fill:'#0b1526',stroke:'rgba(127,168,245,.5)',lw:1.5,a:a3});if(u>7)for(let k=0;k<3;k++)if(rnd(i*5+k)>.3)rr(bx+6+(k%2)*12,540-bh+10+k*14,6,6,1,{fill:GOLD2,a:seg(u,7+i*.2,7.4+i*.2)})}
  txt('街へ',1160,580,18,INK,{w:900,a:a3})},'road');
cap(.5,5,'発電機が生む電気は、およそ2万ボルト。変圧器で数十万ボルトまで上げる。');cap(5.3,12.5,'高い電圧のまま送電線で運び、街の近くで段階的に下げて、家庭に届ける。');ev(.6,'ok');ev(2.6,'click');ev(5,'whoosh');ev(7,'ding');

scene(16,'釣り合い ＝ 使う量と作る量、そして周波数',TAGT,(u,d,t)=>{bgPlant(t);const D=10+2*ease(seg(u,4,6)),S=10+2*ease(seg(u,8,10.6)),df=D-S,tilt=-df*.07,f=50-df*.075;
  x.save();x.translate(640,400);poly([[0,0],[-34,110],[34,110]],INK,{fill:'rgba(8,16,30,.95)'});x.rotate(tilt);line(-380,0,380,0,INK,8);
  for(const s of[-1,1]){const n=Math.round(s<0?D:S),c=s<0?TEAL:GOLD;rr(s*300-110,-8,220,16,4,{fill:c});for(let i=0;i<n;i++)rr(s*300-100+(i%5)*42,-50-Math.floor(i/5)*40,36,34,5,{fill:'rgba(8,16,30,.95)',stroke:c,lw:2.5,glow:i>=10?c:null})}x.restore();
  txt('使う量',340,560,24,TEAL,{w:900});txt('作る量',940,560,24,GOLD,{w:900});
  const gx=640,gy=220;x.save();x.strokeStyle=DIM;x.lineWidth=4;x.beginPath();x.arc(gx,gy,110,Math.PI*1.15,Math.PI*1.85);x.stroke();x.strokeStyle=GREEN;x.lineWidth=8;x.shadowColor=GREEN;x.shadowBlur=12;x.beginPath();x.arc(gx,gy,110,Math.PI*1.38,Math.PI*1.62);x.stroke();x.restore();const na=Math.PI*1.5+(f-50)/.3*Math.PI*.35;line(gx,gy,gx+Math.cos(na)*96,gy+Math.sin(na)*96,Math.abs(f-50)>.1?RED:INK,5,{glow:Math.abs(f-50)>.1?RED:null});circ(gx,gy,8,INK);
  txt(f.toFixed(2)+' Hz',gx,gy+44,32,Math.abs(f-50)>.1?RED:GREEN,{w:900});txt('周波数',gx,gy+76,16,DIM,{w:700});txt('49.8',gx-128,gy-40,14,DIM);txt('50.2',gx+128,gy-40,14,DIM);
  pill('夕方、使う量が増える',340,610,TEAL,{a:win(u,4,8,.3),size:17});pill('発電所が出力を上げる',940,610,GOLD,{a:win(u,8,12.6,.3),size:17});pill('基準から ±0.2ヘルツ以内に保つ',640,66,GREEN,{a:seg(u,11,11.6),size:18})},'tense','pulse');
cap(.5,5,'電気は、そのままではためておけない。使う量と作る量を、一瞬ごとに合わせる。');cap(5.3,10,'使う量が増えると、周波数が下がる。発電所は出力を上げて、元に戻す。');cap(10.3,15.5,'火力は、この調整役を担っている。天気で出力が変わる太陽光が増えた今は、なおさらだ。');ev(4,'dn');ev(6,'no');ev(8,'up');ev(10.6,'big');

scene(11,'ひと目で ＝ 燃料からコンセントまで',TAGT,(u,d,t)=>{bgPlant(t);const N=['運搬船','タンク','ガスタービン','排熱回収ボイラ','蒸気タービン','発電機','変圧器','送電線','街'],C=[TEAL,TEAL,GOLD,RED,GOLD,GREEN,GREEN,GOLD2,INK];
  line(90,340,1190,340,'rgba(127,168,245,.3)',10);dots([[90,340],[1190,340]],t,GOLD2,14,seg(u,3.6,4.2),.12,4);
  N.forEach((n,i)=>{const px=90+i*137.5,a=out(seg(u,.4+i*.35,.9+i*.35));circ(px,340,34,'rgba(8,16,30,.96)',{a});circ(px,340,34,C[i],{stroke:1,lw:3,a,glow:C[i]});txt(String(i+1),px,341,24,C[i],{w:900,a});txt(n,px,(i%2?280:404),17,INK,{w:900,a})});
  txt('熱を、回転に。回転を、電気に。',640,540,34,INK,{w:900,a:seg(u,4.6,5.4),glow:BLUE})},'bright');
cap(.5,5.6,'船で届いた燃料が、熱になり、回転になり、電気になって街へ届く。');cap(5.9,10.5,'その裏で、使う量と作る量は、一瞬も休まずに釣り合っている。');for(let i=0;i<9;i++)ev(.4+i*.35,'tick');ev(4.6,'big');

scene(7,'',TAGT,(u,d,t)=>{endcard(u,t,'熱を、回転に。回転を、電気に。','火力発電所の全体：運ぶ・燃やす・回す・送る・釣り合わせる')},'bright');
cap(.8,6.5,'コンセントの向こうでは、今日も巨大な機械が回りつづけている。');ev(2,'big');
