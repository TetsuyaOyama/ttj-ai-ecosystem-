const TAGG=['INSIDE ONE GAS TURBINE',RED],CY=350;
const PROF=[[230,120],[300,112],[560,58],[700,70],[900,122],[1030,140]];
function rad(px){for(let i=0;i<PROF.length-1;i++)if(px<=PROF[i+1][0]){const f=(px-PROF[i][0])/(PROF[i+1][0]-PROF[i][0]);return PROF[i][1]+(PROF[i+1][1]-PROF[i][1])*f}return 140}
function heat(px,fire){if(px<300)return'#5fb0ff';if(px<560)return mix('#5fb0ff','#ffb347',(px-300)/260);if(px<700)return fire?mix('#ffb347','#fff3c4',(px-560)/140):'#ffb347';return fire?mix('#fff3c4','#ff7a3c',(px-700)/330):'#ffb347'}
function gt(t,o={}){const hl=o.hl||'',A=k=>!hl||hl===k||hl==='all'?1:.38,spin=o.spin??1,fire=o.fire??1;
  // casing
  for(const s of[-1,1]){x.save();x.strokeStyle='rgba(200,214,235,.85)';x.lineWidth=3;x.beginPath();PROF.forEach((p,i)=>{const yy=CY+s*p[1];i?x.lineTo(p[0],yy):x.moveTo(p[0],yy)});x.stroke();x.restore()}
  // particles
  const n=o.n||90;for(let i=0;i<n;i++){const p=((t*.22*(o.flow??1))+rnd(i))%1,px=230+p*800,r=rad(px),yy=CY+(rnd(i+7)*2-1)*r*.86;if(Math.abs(yy-CY)<12)continue;const sec=px<560?'comp':px<700?'comb':'turb';circ(px,yy,px>560&&fire?4:3,heat(px,fire),{a:.85*A(sec),glow:px>560&&fire?'#ff9a3c':null,blur:8})}
  // blades
  const rows=(a,b,k)=>{for(let i=0;i<k;i++){const px=a+(b-a)*(i+.5)/k,r=rad(px)-4,rot=i%2===0;for(const s of[-1,1])line(px,CY+s*12,px,CY+s*r,rot?GOLD:'#6c7a92',rot?4:3,{a:(rot?.55+.45*Math.abs(Math.sin(t*14*spin+i)):.7)*A(a<560?'comp':'turb')})}};rows(310,555,12);rows(710,895,6);
  // combustor cans
  for(const s of[-1,1]){x.save();x.globalAlpha=A('comb');x.translate(630,CY+s*92);x.rotate(s*-.22);rr(-62,-24,124,48,22,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:3,glow:hl==='comb'?RED:null});if(fire){const fl=.7+.3*Math.sin(t*20+s);const g=x.createLinearGradient(-40,0,50,0);g.addColorStop(0,'rgba(255,243,196,.95)');g.addColorStop(1,'rgba(255,122,60,0)');x.fillStyle=g;x.beginPath();x.ellipse(0,0,46*fl,13,0,0,7);x.fill()}x.restore()}
  // shaft + generator
  line(210,CY,900,CY,'#8793a8',14);for(let i=0;i<24;i++){const px=214+((i*30+t*120*spin)%690);line(px,CY-6,px+8,CY+6,'#3c4658',3)}
  rr(70,CY-64,140,128,12,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:3,a:A('gen'),glow:hl==='gen'?GREEN:null});for(let i=0;i<5;i++)line(90+i*25,CY-44,90+i*25,CY+44,'rgba(143,211,166,.45)',3,{a:A('gen')});
  const L=[['発電機',140,'gen',GREEN],['圧縮機',430,'comp',BLUE],['燃焼器',630,'comb',RED],['タービン',800,'turb',GOLD]];L.forEach(l=>txt(l[0],l[1],CY+178,22,hl===l[2]||hl==='all'?l[3]:DIM,{w:900,a:o.labels===false?0:1}));
  if(o.arrows!==false){arrow(150,CY-150,250,CY-110,'#5fb0ff',{a:.9});txt('空気',140,CY-168,18,'#5fb0ff',{w:700});arrow(1040,CY,1120,CY,'#ff9a3c',{a:.9});txt('排気',1160,CY,18,'#ff9a3c',{w:700})}}
function gauge(px,py,label,val,col,a=1){rr(px,py,230,76,12,{fill:'rgba(6,12,24,.94)',stroke:col,lw:2.5,a,glow:col,blur:10});txt(label,px+18,py+24,16,DIM,{al:'left',w:700,a});txt(val,px+212,py+50,28,col,{al:'right',w:900,a})}
function ebar(parts,a,y=610){let px=240;rr(240,y-18,800,36,10,{fill:'#141d2c',a});parts.forEach(p=>{const w=800*p[1]/100;rr(px,y-18,w,36,6,{fill:p[2],a:a*.92,glow:p[2],blur:10});if(w>120)txt(p[0]+' '+Math.round(p[1])+'%',px+w/2,y+1,17,'#10151f',{w:900,a});px+=w});txt('燃料の熱',228,y+1,17,DIM,{al:'right',w:700,a})}

scene(6,'',TAGG,(u,d,t)=>{bgPlant(t);x.save();x.globalAlpha=.5;gt(t,{labels:false,arrows:false});x.restore();rr(0,0,W,H,0,{fill:'rgba(6,13,28,.55)'});title('ガスタービン1基','吸う・圧縮する・燃やす・回す',seg(u,.6,1.6),{y:330,size:84})},'deep');
cap(1,5.6,'発電所の心臓、ガスタービン。1基の中で、何が起きているのか。');ev(.6,'start');

scene(12,'全体 ＝ 1本の軸に並ぶ',TAGG,(u,d,t)=>{bgPlant(t);const k=Math.floor(clamp((u-1.5)/1.8,0,3.99));gt(t,{hl:u<1.5?'all':u>8.8?'all':['gen','comp','comb','turb'][k]});pill('ジェットエンジンと同じ原理',640,120,GOLD,{a:seg(u,9,9.6),size:19})},'deep');
cap(.5,6.4,'1本の軸に、発電機、圧縮機、燃焼器、タービンが並んでいる。');cap(6.7,11.5,'原理はジェットエンジンと同じ。それを発電のために据えつけた。');ev(1.5,'tick');ev(3.3,'tick');ev(5.1,'tick');ev(6.9,'tick');

scene(13,'吸う・圧縮する',TAGG,(u,d,t)=>{bgPlant(t);gt(t,{hl:'comp',fire:0});const k=ease(seg(u,2,7));gauge(300,90,'圧力（大気の何倍か）',(1+20*k).toFixed(0)+' 倍',BLUE);gauge(560,90,'空気の温度',Math.round(15+435*k)+' ℃',GOLD)},'cool');
cap(.5,6,'大量の空気を吸いこみ、何段もの羽根で、20倍以上に押し縮める。');cap(6.3,12.5,'縮めるだけで、空気は400度を超えるまで熱くなる。');ev(.6,'whoosh');ev(7,'ok');

scene(14,'燃やす',TAGG,(u,d,t)=>{bgPlant(t);gt(t,{hl:'comb',fire:seg(u,1.4,1.5)});const k=ease(seg(u,1.5,5));gauge(300,70,'ガスの温度',Math.round(450+1150*k)+' ℃',RED);arrow(630,CY-190,630,CY-128,GREEN,{a:seg(u,.6,1.2)});txt('天然ガス',630,CY-204,18,GREEN,{w:700,a:seg(u,.6,1.2)});
  pill('鉄が溶ける温度より高い',900,150,RED,{a:seg(u,6,6.6),size:18});pill('翼は内側から空気で冷やす',900,560,BLUE,{a:seg(u,8.6,9.2),size:17});pill('表面は熱をさえぎる膜で守る',900,604,GOLD,{a:seg(u,10,10.6),size:17})},'tense');
cap(.5,6,'燃焼器で天然ガスを混ぜて燃やす。ガスは、最新鋭機で1600度に達する。');cap(6.3,13.5,'鉄が溶ける温度より高い。だから翼は内側から冷やし、表面を膜で守っている。');ev(1.4,'thud');ev(1.5,'whoosh');ev(6,'no');ev(8.6,'click');ev(10,'click');

scene(15,'回す',TAGG,(u,d,t)=>{bgPlant(t);gt(t,{hl:u<5?'turb':u<10?'all':'gen',spin:1.6});
  const a=seg(u,5,5.6);arrow(800,CY-150,460,CY-150,GOLD,{a,lw:4,glow:1});pill('タービンの力の半分以上は、圧縮機を回すため',630,CY-190,GOLD,{a,size:17});arrow(300,CY+222,140,CY+222,GREEN,{a:seg(u,7,7.6),lw:4,glow:1});pill('残りが発電機へ',220,CY+262,GREEN,{a:seg(u,7,7.6),size:17});
  const b=seg(u,10,10.6);gauge(770,560,'50ヘルツの地域',  '毎分 3000 回転',TEAL,b);gauge(1020,560,'60ヘルツの地域','毎分 3600 回転',GOLD,b)},'road');
cap(.5,5,'高温のガスが、膨らみながらタービンを回す。');cap(5.3,9.8,'その力の半分以上は、圧縮機を回すのに使われる。残りが発電機へ届く。');cap(10.1,14.5,'回転は毎分3000回か3600回。電気の周波数と、ぴったりそろえている。');ev(.6,'whoosh');ev(5,'up');ev(7,'dn');ev(10,'ok');

scene(12,'排熱 ＝ 捨てるには熱すぎる',TAGG,(u,d,t)=>{bgPlant(t);gt(t,{hl:'all'});gauge(940,180,'排気の温度','600 ℃ 以上','#ff9a3c',seg(u,1,1.6));const a=seg(u,4,4.6);ebar([['電気',40*ease(seg(u,4.2,5.6)),GOLD],['排熱',60*ease(seg(u,5.6,7)),RED]],a)},'tense');
cap(.5,5.6,'仕事を終えた排気は、まだ600度以上ある。');cap(5.9,11.5,'ガスタービンだけでは、燃料の熱の4割ほどしか電気にならない。残りは排熱だ。');ev(1,'drop');ev(4.2,'up');ev(5.6,'no');

scene(15,'コンバインドサイクル ＝ 排熱でもう一度回す',TAGG,(u,d,t)=>{bgPlant(t);x.save();x.translate(-20,60);x.scale(.5,.5);gt(t,{labels:false,arrows:false,n:60});x.restore();txt('ガスタービン',270,340,19,GOLD,{w:900});
  const a1=seg(u,1,1.6),a2=seg(u,4.4,5),a3=seg(u,7,7.6);path([[500,235],[600,235]],1,'#ff9a3c',10,{a:a1*.5});drops2([[500,235],[640,235]],t,'#ff9a3c',5,a1);
  rr(600,120,170,270,10,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:3,a:a1,glow:RED});x.save();x.globalAlpha=a1;x.strokeStyle='#5fb0ff';x.lineWidth=3;x.beginPath();for(let i=0;i<7;i++){x.lineTo(i%2?745:625,150+i*34)}x.stroke();x.restore();rr(660,70,50,50,4,{stroke:DIM,lw:2.5,a:a1});txt('排熱回収ボイラ',685,418,19,RED,{w:900,a:a1});txt('排気の熱で、水を蒸気に',685,444,15,DIM,{w:700,a:a1});
  const SP=[[770,160],[900,160],[900,220]];path(SP,a2,'#e8eef8',6,{a:.8});drops2(SP,t,'#ffffff',4,a2);x.save();x.globalAlpha=a2;x.strokeStyle=GOLD;x.lineWidth=3;x.shadowColor=GOLD;x.shadowBlur=10;x.beginPath();x.moveTo(860,240);x.lineTo(960,215);x.lineTo(960,315);x.lineTo(860,290);x.closePath();x.stroke();x.restore();txt('蒸気タービン',1010,196,19,GOLD,{w:900,a:a2,al:'left'});
  line(960,265,1050,265,'#8793a8',10,{a:a2});rr(1050,225,120,80,10,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:3,a:a2,glow:GREEN});txt('発電機',1110,265,18,GREEN,{w:900,a:a2});
  rr(850,370,130,70,10,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,a:a3});txt('復水器',915,405,18,BLUE,{w:900,a:a3});line(910,315,910,370,'#e8eef8',5,{a:a3*.7});const WP=[[850,405],[810,405],[810,470],[560,470],[560,330],[600,330]];path(WP,a3,'#5fb0ff',5,{a:.8});drops2(WP,t,'#5fb0ff',5,a3);txt('蒸気を水に戻して、また使う',700,496,15,DIM,{w:700,a:a3});
  const e=seg(u,9.4,10);ebar([['ガスタービン',40,GOLD],['蒸気タービン',24*ease(seg(u,9.6,11.2)),GREEN],['残り',60-24*ease(seg(u,9.6,11.2)),'#56617a']],e);pill('最新鋭機で 約64%',1150,560,GREEN,{a:seg(u,11.2,11.8),size:18})},'bright');
function drops2(pts,t,col,n,a){if(a<=0)return;for(let i=0;i<n;i++){const p=((t*.4)+i/n)%1,q=along(pts,p);circ(q[0],q[1],4,col,{glow:col,blur:8,a})}}
cap(.5,5,'そこで、排気の熱でお湯をわかす。排熱回収ボイラだ。');cap(5.3,9.4,'できた蒸気で、もうひとつのタービンを回す。蒸気は水に戻して、また使う。');cap(9.7,14.5,'これがコンバインドサイクル。最新鋭機では、熱の約64パーセントが電気になる。');ev(1,'whoosh');ev(4.4,'whoosh');ev(7,'click');ev(9.6,'up');ev(11.2,'big');

scene(9,'1基の大きさ',TAGG,(u,d,t)=>{bgPlant(t);x.save();x.translate(170,90);x.scale(.72,.72);gt(t,{labels:false,arrows:false,hl:'all'});x.restore();rr(190,470,900,130,18,{fill:'rgba(6,12,24,.95)',stroke:GOLD,lw:3,glow:GOLD,a:seg(u,.6,1.2)});txt('大型ガスタービン 1基',640,506,22,INK,{w:900,a:seg(u,.6,1.2)});txt('約 43万 キロワット',470,558,38,GOLD2,{w:900,a:seg(u,1.4,2),glow:GOLD});txt('＝ 家 およそ90万軒ぶん',860,560,24,GREEN,{w:900,a:seg(u,3,3.6)})},'bright');
cap(.5,8.5,'大型のガスタービン1基で、およそ43万キロワット。家にして90万軒ぶんの電気を生む。');ev(1.4,'big');

scene(7,'',TAGG,(u,d,t)=>{endcard(u,t,'空気を縮め、燃やし、回す。','ガスタービン1基：そして排熱も、もう一度')},'bright');
cap(.8,6.5,'次は、この機械を何基も束ねた発電所の全体を見てみよう。');ev(2,'big');
