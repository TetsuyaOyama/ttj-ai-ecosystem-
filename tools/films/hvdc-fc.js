const TAGD=['HVDC & FREQUENCY CONVERTER',BLUE];
// ---- custom drawing ----
function hvRotor(px,py,r,ang,col,a=1){circ(px,py,r,'rgba(8,16,30,.95)',{a});circ(px,py,r,col,{stroke:1,lw:4,a,glow:col,blur:10});line(px,py,px+Math.cos(ang)*(r-6),py+Math.sin(ang)*(r-6),INK,5,{a});circ(px+Math.cos(ang)*(r-6),py+Math.sin(ang)*(r-6),7,RED,{a,glow:RED});circ(px,py,7,INK,{a})}
function hvPylon(px,gy,top,a=1){x.save();x.globalAlpha*=a;x.strokeStyle='rgba(200,214,235,.75)';x.lineWidth=2;x.beginPath();x.moveTo(px-18,gy);x.lineTo(px,top);x.lineTo(px+18,gy);x.moveTo(px-26,top+10);x.lineTo(px+26,top+10);x.stroke();x.restore()}
function hvSine(cx0,cx1,cy,A,per,ph,col,a=1,lw=4){curve(px=>cy-A*Math.sin((px-cx0)/per*6.2832-ph),cx0,cx1,col,a,lw,Math.max(30,Math.round((cx1-cx0)/4)))}
function hvFlow(pts,t,col,a=1,n=9,sp=.3,r=5){if(a<=0)return;for(let i=0;i<n;i++){const q=along(pts,(t*sp+i/n)%1);circ(q[0],q[1],r,col,{glow:col,blur:12,a})}}
function hvDiode(px,py,col,on,a=1,s=18){rr(px-s*1.4,py-s*1.2,s*2.8,s*2.4,6,{fill:on?'rgba(217,184,74,.28)':'rgba(8,16,30,.95)',stroke:col,lw:on?3.5:2.5,a,glow:on?col:null});x.save();x.globalAlpha*=a;x.strokeStyle=on?INK:col;x.fillStyle=on?INK:col;x.lineWidth=2.5;x.beginPath();x.moveTo(px-s*.6,py-s*.7);x.lineTo(px-s*.6,py+s*.7);x.lineTo(px+s*.5,py);x.closePath();x.stroke();x.beginPath();x.moveTo(px+s*.6,py-s*.7);x.lineTo(px+s*.6,py+s*.7);x.stroke();x.restore()}
function hvStation(px,py,w,h,l1,l2,col,a=1){rr(px,py,w,h,12,{fill:'rgba(8,16,30,.92)',stroke:col,lw:3,a,glow:col,blur:14});txt(l1,px+w/2,py+h/2-(l2?14:0),20,INK,{w:900,a});if(l2)txt(l2,px+w/2,py+h/2+16,17,col,{w:900,a})}
function hvNote(a=1){txt('数字は説明用のイメージ',1244,622,14,DIM,{al:'right',w:700,a})}
function hvSea(t,y0,x0,x1,a=1){x.save();x.globalAlpha*=a;const g=x.createLinearGradient(0,y0,0,y0+280);g.addColorStop(0,'rgba(47,110,166,.55)');g.addColorStop(1,'rgba(10,30,60,.9)');x.fillStyle=g;x.beginPath();x.moveTo(x0,y0+300);x.lineTo(x0,y0);for(let px=x0;px<=x1;px+=8)x.lineTo(px,y0+5*Math.sin(px/40+t*1.6));x.lineTo(x1,y0+300);x.closePath();x.fill();x.restore();curve(px=>y0+5*Math.sin(px/40+t*1.6),x0,x1,BLUE,a*.8,3,100)}

// ---- 1 title ----
scene(6,'',TAGD,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5),y=480;hvSine(60,400,y,50,110,t*3,GOLD,a);line(470,y,810,y,TEAL,5,{a,glow:TEAL});hvFlow([[470,y],[810,y]],t,TEAL,a,7,.4);hvSine(880,1220,y,50,85,t*3.6,GOLD,a);
  title('直流送電と周波数変換','交流を直流に変えて、遠くへ、別の周波数へ',a,{y:200,size:70,k:'HVDC AND FREQUENCY CONVERSION'})},'cool');
cap(.8,5.8,'交流を、いったん直流に変える。そうすると、交流にはできないことができる。');ev(.6,'ding');ev(3,'whoosh');

// ---- 2 weakness 1: sync ----
scene(11,'交流の弱点 ＝ 足並みがそろいにくい',TAGD,(u,d,t)=>{bgPlant(t);const y=310,k=ease(seg(u,1.5,7));const xl=160,xr=560+540*k;
  line(xl+70,y,xr-70,y,GOLD,4,{glow:GOLD});const np=Math.round(2+k*8);for(let i=1;i<=np;i++){const px=xl+70+(xr-xl-140)*i/(np+1);hvPylon(px,y+90,y-10,.8)}
  const lag=2.4*k+.6*k*Math.sin(t*3);hvRotor(xl,y,56,t*4,GREEN);hvRotor(xr,y,56,t*4-lag,k>.5?RED:GREEN);
  txt('発電機',xl,y+84,18,INK,{w:900});txt('発電機',xr,y+84,18,INK,{w:900,a:1});
  if(u<1.5)pill('短い線：足並みはそろう',640,160,GREEN,{a:seg(u,.4,1),size:21});
  else if(u>=5.5){pill('長い線：回る速さがそろいにくい',640,160,RED,{a:seg(u,5.5,6.2),size:21})}
  // sync bar
  const by=500,a=seg(u,2,2.6);rr(300,by,680,22,11,{stroke:DIM,lw:2,a});const g=x.createLinearGradient(300,0,980,0);g.addColorStop(0,GREEN);g.addColorStop(.5,GOLD);g.addColorStop(1,RED);x.save();x.globalAlpha*=a*.55;x.fillStyle=g;x.beginPath();x.roundRect(302,by+2,676,18,9);x.fill();x.restore();circ(300+680*k,by+11,13,INK,{a,glow:INK});txt('足並み',250,by+11,18,INK,{al:'right',w:900,a});txt('そろう',300,by+48,16,GREEN,{w:700,a});txt('ずれる',980,by+48,16,RED,{w:700,a});
  if(u>8.4)txt('遠く大量に送るほど、むずかしくなる',640,590,21,GOLD,{w:900,a:seg(u,8.4,9)})},'tense');
cap(.5,5.4,'両端に発電機があるとき、交流は、お互いの回る速さをそろえて動く。');cap(5.8,10.4,'線が長くなるほど、足並みがそろいにくい。交流の弱点のひとつだ。');ev(1.6,'tick');ev(5.6,'no');ev(8.5,'dn');

// ---- 3 weakness 2: submarine cable ----
scene(12,'交流の弱点 ＝ 海底ケーブルは、長いコンデンサ',TAGD,(u,d,t)=>{bgPlant(t);const sy=330,cy=470,xl=190,xr0=1090;
  rr(0,sy-30,xl,300,0,{fill:'rgba(60,50,40,.55)'});rr(xr0,sy-30,W-xr0,300,0,{fill:'rgba(60,50,40,.55)'});hvSea(t,sy,xl,xr0,seg(u,.2,.8));line(xl,sy,xl,sy+270,'rgba(147,160,181,.2)',1);
  const sa=seg(u,.8,1.4);line(xl-90,cy,xr0+90,cy,TEAL,6,{a:sa,glow:TEAL});txt('海底ケーブル',640,cy+66,19,TEAL,{w:900,a:sa});
  for(let i=0;i<14;i++){const px=xl+30+i*(xr0-xl-60)/13,pu=.5+.5*Math.sin(t*3+i*.5),ca=seg(u,2.4,3.2);line(px,cy+8,px,cy+22,GOLD,3,{a:ca*(.4+.6*pu)});line(px-9,cy+22,px+9,cy+22,GOLD,3,{a:ca});line(px-9,cy+30,px+9,cy+30,GOLD,3,{a:ca});line(px,cy+30,px,cy+44,GOLD,2,{a:ca*.6})}
  if(u>2.4){const a=seg(u,2.4,3.2);for(let i=0;i<10;i++){const p=.5+.5*Math.sin(t*3.2+i*.7);circ(xl+10+(xr0-xl-20)*(i+.5)/10*0+ (xr0-xl-20)*p*0.0+ (xl+30+i*(xr0-xl-60)/10),cy,5,RED,{glow:RED,a:a*.9})}}
  rr(60,330-200,130,70,12,{fill:'rgba(8,16,30,.9)',stroke:BLUE,lw:2.5});txt('変電所',125,165,19,INK,{w:700});rr(1090,130,130,70,12,{fill:'rgba(8,16,30,.9)',stroke:BLUE,lw:2.5});txt('変電所',1155,165,19,INK,{w:700});
  line(125,200,125,cy,'#566177',3);line(1155,200,1155,cy,'#566177',3);
  if(u>2.4&&u<5.4)txt('使っていなくても、電流が出入りする',640,255,21,RED,{w:900,a:seg(u,3,3.6)*(1-seg(u,5,5.4))});
  if(u>=5.6){const a=seg(u,5.6,6.2),k=ease(seg(u,6.4,10));txt('運べる量',420,90,19,INK,{al:'right',w:900,a});rr(440,70,440,40,8,{stroke:DIM,lw:2,a});rr(442,72,436*(1-k*.6),36,6,{fill:TEAL,a:a*.8});rr(442+436*(1-k*.6),72,436*k*.6,36,6,{fill:RED,a:a*.8});txt('充電に食われる',662+300,90,17,RED,{al:'left',w:900,a:seg(u,7,7.6)});
    txt('長いほど、食われる',660,138,19,GOLD,{w:900,a:seg(u,8.4,9)})}},'deep');
cap(.5,6,'海底ケーブルは、長いコンデンサのようなもの。使っていなくても、電流が出入りする。');cap(6.4,11.4,'その分が、運べる量を食う。長いほど、食われる量は大きくなる。');ev(1,'tick');ev(2.6,'tick');ev(6.6,'dn');ev(8.6,'no');

// ---- 4 DC idea ----
scene(12,'そこで直流',TAGD,(u,d,t)=>{bgPlant(t);const ty=180,a=seg(u,.3,1);
  hvSine(70,390,ty,52,110,t*3,GOLD,a);line(420,ty,860,ty,TEAL,5,{a,glow:TEAL});hvFlow([[420,ty],[860,ty]],t,TEAL,a,8,.35);hvSine(890,1210,ty,52,110,t*3,GOLD,a);
  txt('交流',230,ty-76,20,GOLD,{w:900,a});txt('直流（平らな線）',640,ty-50,20,TEAL,{w:900,a});txt('交流',1050,ty-76,20,GOLD,{w:900,a});
  const y=430,b=seg(u,2,2.8);box(40,y-60,110,120,'発電所',BLUE,{a:b,size:19});hvStation(250,y-60,200,120,'交流→直流','送る側',GOLD,b);hvStation(830,y-60,200,120,'直流→交流','受ける側',GOLD,b);box(1130,y-60,110,120,'町',BLUE,{a:b,size:19});
  line(150,y,250,y,GOLD,4,{a:b});line(450,y,830,y,TEAL,6,{a:b,glow:TEAL});line(1030,y,1130,y,GOLD,4,{a:b});
  if(b>0){hvFlow([[150,y],[250,y]],t,GOLD,b,3,.5);hvFlow([[450,y],[830,y]],t,TEAL,b,9,.3);hvFlow([[1030,y],[1130,y]],t,GOLD,b,3,.5)}
  if(u>5)banner('波 → 平らな線 → 波',GOLD,seg(u,5,5.7),590,28);
  if(u>8.4)txt('送る側で変え、受ける側でもどす',640,300,22,INK,{w:900,a:seg(u,8.4,9)})},'road');
cap(.5,5.6,'そこで直流を使う。送る側で交流を直流に変え、長い道を運ぶ。');cap(6,11,'受ける側で、また交流にもどす。波から平らな線へ、そして、また波へ。');ev(2.2,'tick');ev(5.2,'whoosh');ev(8.6,'ok');

// ---- 5 converter ----
scene(13,'変換所 ＝ 半導体のスイッチが切りかえる',TAGD,(u,d,t)=>{bgPlant(t);const cy=300,A=100,x0=60,x1=700,per=210;const cols=[GOLD,TEAL,GREEN];const a=seg(u,.3,1);
  const th=px=>(px-x0)/per*6.2832-t*2.2;const f=(k)=>px=>cy-A*Math.sin(th(px)-k*2.0944);
  line(x0,cy,x1,cy,DIM,1.5,{a:a*.5,dash:[4,8]});cols.forEach((c,k)=>curve(f(k),x0,x1,c,a*.55,3,140));
  const env=px=>cy-A*Math.max(Math.sin(th(px)),Math.sin(th(px)-2.0944),Math.sin(th(px)-4.1888));
  const ea=seg(u,3,3.8);curve(env,x0,x1,INK,ea,6,200);
  const cx=380;line(cx,cy-140,cx,cy+120,TEAL,2,{a:ea,dash:[4,8]});
  const vals=[0,1,2].map(k=>Math.sin(th(cx)-k*2.0944));const top=vals.indexOf(Math.max(...vals));
  txt('三相の交流',x0,cy-165,19,INK,{al:'left',w:900,a});
  // converter box
  const ba=seg(u,1.4,2.2);rr(760,130,200,330,14,{fill:'rgba(8,16,30,.92)',stroke:BLUE,lw:3,a:ba,glow:BLUE,blur:12});txt('変換所',860,160,20,BLUE,{w:900,a:ba});
  [0,1,2].forEach(k=>{const yy=235+k*80;line(700,cy,760,yy,cols[k],2,{a:ba*.6});hvDiode(860,yy,cols[k],ea>.5&&top===k,ba);line(918,yy,940,yy,cols[k],2,{a:ba*.7})});
  // output
  const oa=seg(u,3.4,4.2);line(960,235,1000,235,INK,3,{a:oa});line(1000,235,1000,355,INK,3,{a:oa});line(1000,355,960,355,INK,3,{a:oa});
  line(1000,300,1230,300,TEAL,6,{a:oa,glow:TEAL});hvFlow([[1000,300],[1230,300]],t,TEAL,oa,6,.4);txt('直流',1115,262,22,TEAL,{w:900,a:oa});
  if(u>5)pill('いちばん高い波を、次々につなぐ',380,520,GOLD,{a:seg(u,5,5.7),size:21});
  if(u>7.4)pill('波が、ほぼ平らな線になる',1115,365,TEAL,{a:seg(u,7.4,8.1),size:19});
  if(u>9.6)pill('切りかえるのは、半導体のスイッチ',860,520,BLUE,{a:seg(u,9.6,10.3),size:19});hvNote()},'cool');
cap(.5,6.6,'変換所の中では、半導体のスイッチが、次々に切りかわる。');cap(7,12.2,'三つの波のうち、高いところを順につなぐ。すると、ほぼ平らな直流になる。');ev(1.6,'tick');ev(3.4,'whoosh');ev(7.6,'ok');ev(9.8,'click');

// ---- 6 DC strengths ----
scene(13,'直流の得意なこと',TAGD,(u,d,t)=>{bgPlant(t);
  const C=[['海をわたる','長い海底ケーブルでも、運べる量が食われにくい',BLUE,60,130],['とても遠くへ、大量に','足並みの心配が、ない',GOLD,660,130],['流す量を、自由に決める','変換所の操作で、思いどおりに',GREEN,60,340],['事故の広がりを止める壁','となりの系統へ、波及させない',TEAL,660,340]];
  C.forEach((c,i)=>{const a=seg(u,.5+i*2.6,1.2+i*2.6),px=c[3],py=c[4];card(px,py,560,190,c[2],a,0);txt(c[0],px+24,py+48,24,c[2],{al:'left',w:900,a});txt(c[1],px+24,py+96,16,INK,{al:'left',w:700,a});
    const ax=px+420,ay=py+95;x.save();x.globalAlpha*=a;
    if(i===0){curve(q=>ay-20+5*Math.sin(q/18+t*2),px+330,px+540,BLUE,a,3,50);line(px+330,ay+20,px+540,ay+20,TEAL,5);hvFlow([[px+330,ay+20],[px+540,ay+20]],t,TEAL,a,5,.4,4)}
    if(i===1){line(px+330,ay,px+540,ay,TEAL,5);hvFlow([[px+330,ay],[px+540,ay]],t,TEAL,a,8,.4,4);arrow(px+360,ay-36,px+510,ay-36,GOLD,{lw:3,a})}
    if(i===2){const kn=.5+.45*Math.sin(t*1.2);line(px+350,ay-36,px+530,ay-36,DIM,4);circ(px+350+180*kn,ay-36,10,GREEN,{glow:GREEN});line(px+330,ay+20,px+540,ay+20,TEAL,3+kn*5);hvFlow([[px+330,ay+20],[px+540,ay+20]],t,TEAL,a,Math.round(3+kn*7),.4,4)}
    if(i===3){rr(px+330,ay-34,60,70,6,{stroke:GREEN,lw:2.5,a});rr(px+480,ay-34,60,70,6,{stroke:GREEN,lw:2.5,a});rr(px+425,ay-44,16,90,3,{fill:'rgba(92,195,199,.35)',stroke:TEAL,lw:2.5});const fl=Math.abs(Math.sin(t*3))>.5;if(fl)rlSparkHv(px+360,ay,t);line(px+390,ay,px+425,ay,RED,3,{dash:[4,5]});txt('×',px+433,ay-60,24,RED,{w:900})}
    x.restore()})},'bright');
function rlSparkHv(px,py,t){for(let i=0;i<8;i++){const ph=(t*2.2+rnd(i))%1,an=rnd(i*3+1)*6.28,r=ph*30;circ(px+Math.cos(an)*r,py+Math.sin(an)*r*.8,2.4,'#FFD27A',{a:1-ph,glow:'#FFB347'})}circ(px,py,8,'#FFF1C2',{glow:'#FF8A3D',blur:20})}
cap(.5,6.4,'直流は、海をわたるのが得意だ。とても遠くへ、大量に運ぶのにも向いている。');cap(6.8,12.4,'流す量を自由に決められ、事故の広がりを止める壁にもなる。');ev(.8,'tick');ev(3.4,'tick');ev(6,'tick');ev(8.6,'ok');

// ---- 7 50 / 60 ----
scene(12,'東は 50 ヘルツ、西は 60 ヘルツ',TAGD,(u,d,t)=>{bgPlant(t);const a=seg(u,.3,1);
  rr(60,130,520,330,16,{fill:'rgba(8,16,30,.9)',stroke:BLUE,lw:3,a,glow:BLUE,blur:12});rr(700,130,520,330,16,{fill:'rgba(8,16,30,.9)',stroke:GOLD,lw:3,a,glow:GOLD,blur:12});
  txt('東日本',320,168,26,BLUE,{w:900,a});txt('西日本',960,168,26,GOLD,{w:900,a});
  const wa=seg(u,1,1.8),cy=300;line(90,cy,550,cy,DIM,1.5,{a:wa*.5,dash:[4,8]});line(730,cy,1190,cy,DIM,1.5,{a:wa*.5,dash:[4,8]});
  curve(px=>cy-70*Math.sin(px*.052-t*3),90,550,BLUE,wa,5,120);curve(px=>cy-70*Math.sin(px*.0624-t*3.6),730,1190,GOLD,wa,5,120);
  big('50 ヘルツ',320,400,38,BLUE,seg(u,2,2.6));big('60 ヘルツ',960,400,38,GOLD,seg(u,2,2.6));
  txt('速さの違う、2 つの波',640,520,22,INK,{w:900,a:seg(u,3,3.6)});
  if(u>6){const k=seg(u,6,6.6),fl=.5+.5*Math.sin(t*14);line(580,cy,700,cy,RED,6,{a:k,glow:RED});rlSparkHv(640,cy,t);txt('×',640,cy-44,44,RED,{w:900,a:k});banner('そのままでは、つなげない',RED,seg(u,7.4,8)*1,590,28)}},'road');
cap(.5,5.6,'東日本の電気は 50 ヘルツ。西日本の電気は 60 ヘルツ。波の速さが、違う。');cap(6,11,'速さの違う波を、そのままつなぐことはできない。');ev(2.2,'ding');ev(6.2,'buzz');ev(7.6,'no');

// ---- 8 frequency conversion ----
scene(13,'周波数変換 ＝ 交流→直流→別の周波数の交流',TAGD,(u,d,t)=>{bgPlant(t);const y=300,a=seg(u,.3,1),k=ease(seg(u,7.4,10.4));
  curve(px=>y-48*Math.sin(px*.052-t*3),50,250,BLUE,a,5,60);txt('50 ヘルツ',150,y+90,22,BLUE,{w:900,a});curve(px=>y-48*Math.sin(px*.0624-t*3.6),1030,1230,GOLD,a,5,60);txt('60 ヘルツ',1130,y+90,22,GOLD,{w:900,a});
  const bh=120+k*60,ba=seg(u,1.4,2.2);rr(300,y-bh/2,150,bh,12,{fill:'rgba(8,16,30,.92)',stroke:BLUE,lw:3,a:ba,glow:BLUE});txt('交流→直流',375,y-8,18,INK,{w:900,a:ba});rr(830,y-bh/2,150,bh,12,{fill:'rgba(8,16,30,.92)',stroke:GOLD,lw:3,a:ba,glow:GOLD});txt('直流→交流',905,y-8,18,INK,{w:900,a:ba});
  line(250,y,300,y,BLUE,4,{a});line(980,y,1030,y,GOLD,4,{a});const lw=6+k*14;line(450,y,830,y,TEAL,lw,{a:ba,glow:TEAL});hvFlow([[450,y],[830,y]],t,INK,ba,Math.round(8+k*10),.3,4+k*3);hvFlow([[250,y],[300,y]],t,BLUE,a,3,.5);hvFlow([[980,y],[1030,y]],t,GOLD,a,3,.5);
  txt('直流：周波数がない',640,y-bh/2-30,19,TEAL,{w:900,a:seg(u,3,3.6)});
  if(u>4.4)banner('東の 50 → 平らな線 → 西の 60',GOLD,seg(u,4.4,5.1)*(1-seg(u,7,7.4)),480,26);
  if(u>7.6){pill('融通できる量は、設備の大きさで決まる',640,520,GOLD,{a:seg(u,7.6,8.3),size:22});txt('大きい設備ほど、たくさん通せる',640,575,19,INK,{w:700,a:seg(u,8.8,9.4)})}},'cool');
cap(.5,6.8,'そこで周波数変換。東の 50 ヘルツを、いったん直流にして、西の 60 ヘルツに作りなおす。');cap(7.2,12.4,'東西で融通できる電気の量は、この設備の大きさで決まる。');ev(1.6,'tick');ev(4.6,'whoosh');ev(7.8,'up');ev(10,'ok');

// ---- 9 costs ----
scene(13,'代償もある',TAGD,(u,d,t)=>{bgPlant(t);
  const C=[['変換所は、高価','大きな建物と、たくさんの半導体が要る',RED,120],['途中で、分けにくい','交流の線は、途中から家や工場へ分けられる',GOLD,290],['直流の大電流は、切りにくい','交流のようなゼロの一瞬が、ない',TEAL,460]];
  C.forEach((c,i)=>{const a=seg(u,.5+i*3.4,1.2+i*3.4),py=c[3];card(90,py,1100,140,c[2],a,0);txt(c[0],130,py+48,25,c[2],{al:'left',w:900,a});txt(c[1],130,py+98,17,INK,{al:'left',w:700,a});
    x.save();x.globalAlpha*=a;
    if(i===0){rr(800,py+30,150,90,8,{fill:'#0d1c33',stroke:'#4d6a99',lw:2});for(let k=0;k<12;k++)rr(812+(k%6)*22,py+42+Math.floor(k/6)*26,12,14,2,{fill:'rgba(239,221,154,.45)'});const n=Math.round(2+4*seg(u,2,4.4));coins(1070,py+112,n,GOLD,a)}
    if(i===1){line(760,py+34,1160,py+34,GOLD,4);for(let k=0;k<3;k++){const bx=830+k*120;line(bx,py+34,bx,py+58,GOLD,3);circ(bx,py+34,5,INK);rr(bx-14,py+58,28,20,3,{fill:'#0d1c33',stroke:GREEN,lw:2})}txt('交流',730,py+34,17,GOLD,{w:900});
      line(760,py+112,1160,py+112,TEAL,4);txt('直流',730,py+112,17,TEAL,{w:900});line(960,py+112,960,py+94,TEAL,3,{dash:[3,4]});txt('×',960,py+86,24,RED,{w:900});}
    if(i===2){const ay=py+50;curve(px=>ay-18*Math.sin((px-760)/60*6.28+t*2),760,950,GOLD,a,3,60);for(let k=0;k<4;k++)circ(760+30+k*60+((-t*2/6.28*60)%60+60)%60-30+0,ay,0,GOLD);txt('ゼロの一瞬あり',855,py+96,16,GOLD,{w:900});line(1000,ay,1160,ay,TEAL,4);txt('ずっと流れる',1080,py+96,16,TEAL,{w:900})}
    x.restore()});
  if(u>11)txt('だから、目的に合うところで、使い分ける',640,610,22,GREEN,{w:900,a:seg(u,11,11.7)})},'tense');
cap(.5,6.4,'変換所は高価で、大きな設備が要る。途中で、家や工場へ分けるのも、むずかしい。');cap(6.8,12.4,'直流の大電流は、切りにくい。電流がゼロになる一瞬が、ないからだ。');ev(.8,'tick');ev(4.2,'tick');ev(7.6,'tick');ev(11.2,'ding');

// ---- 10 end ----
scene(7,'',TAGD,(u,d,t)=>{endcard(u,t,'交流の弱点を、直流がおぎなう。','遠くへ、海をこえて、東と西を結ぶ')},'bright');
cap(.8,6.5,'交流と直流。それぞれの得意を使い分けて、電気の道は、つくられている。');ev(2,'big');
