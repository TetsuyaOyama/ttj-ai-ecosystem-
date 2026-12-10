const TAGR=['HEAT RECOVERY STEAM GENERATOR',TEAL],HOT='#ff8a5c',STM='#e6ecf7',WAT='#5fb0ff';
// ---------- 台本内の小さな部品（hr 接頭辞）----------
// 温度の色：0 冷たい青 → .5 黄 → 1 熱い橙赤
function hrCol(k){k=clamp(k);return k<.5?mix('#5fb0ff','#ffd27a',k/.5):mix('#ffd27a','#ff6a3c',(k-.5)/.5)}
function hrNote(a=.8,s='図は説明用のイメージ'){txt(s,1244,700,14,DIM,{al:'right',w:700,a})}
function hrTubes(px,py,cols,rows,sp,col,a=1,glow=0){for(let i=0;i<cols;i++)for(let j=0;j<rows;j++)circ(px+i*sp,py+j*sp,sp*.3,col,{stroke:1,lw:2.5,a,glow:glow?col:null,blur:8})}
function hrFlame(px,py,k,t,w=90){if(k<=0)return;for(let i=-2;i<=2;i++){const fl=.75+.25*Math.sin(t*17+i*2.1),h=(34+10*(2-Math.abs(i)))*fl*k;x.save();x.globalAlpha*=clamp(k*1.4);const g=x.createLinearGradient(0,py,0,py-h);g.addColorStop(0,'rgba(120,170,255,.95)');g.addColorStop(.35,'rgba(255,210,120,.9)');g.addColorStop(1,'rgba(255,106,60,0)');x.fillStyle=g;x.beginPath();x.ellipse(px+i*w/5,py-h*.45,9*k+3,h*.55,0,0,7);x.fill();x.restore()}}
// 排気の粒（位置の温度関数 tf で色が決まる）
function hrGas(t,x0,x1,y0,y1,tf,n,a,sp=.18,r=4){for(let i=0;i<n;i++){const p=((t*sp)+rnd(i+3))%1,px=x0+p*(x1-x0),py=y0+(y1-y0)*rnd(i+11);circ(px,py,r,hrCol(tf(px)),{a:a*.8})}}
// 管の束をいくつか通ったあとの排気の温度。B=[[中心x,幅,出ている度合い],…]
function hrCool(px,B,k0=.95,dk=.3){let k=k0;B.forEach(b=>{k-=dk*b[2]*ease(seg(px,b[0]-b[1]/2,b[0]+b[1]/2))});return k}
// 熱量-温度図の座標（x：受けとった熱、y：温度）
const HRY=T=>600-380*T,HRG=px=>.92-(860-px)*.000861;
const HRV1=[[300,.15],[324,.208],[348,.266],[372,.324],[396,.382],[420,.44],[650,.44],[860,.80]];
const HRV3=[[140,.15],[175,.22],[250,.22],[290,.32],[400,.32],[450,.44],[650,.44],[860,.80]];
function hrV(m){return HRV1.map((p,i)=>[p[0]+(HRV3[i][0]-p[0])*m,p[1]+(HRV3[i][1]-p[1])*m])}
function hrTw(V,px){for(let i=0;i<V.length-1;i++){if(px<=V[i+1][0]){const f=clamp((px-V[i][0])/(V[i+1][0]-V[i][0]));return V[i][1]+(V[i+1][1]-V[i][1])*f}}return V[V.length-1][1]}
// 図の本体。m：0=1 段 … 1=3 段、gp：排気の線をどこまで描くか、w1：平らな段の終わりまでの水の線、w2：その先、gap：すき間の塗り、dots：熱の粒
function hrPlot(t,o){const m=o.m||0,V=hrV(m),xs=V[0][0],gp=o.gp??1,w1=o.w1??1,w2=o.w2??1,a=o.a??1,col=mix(WAT,GREEN,clamp(m*1.4));
  line(100,600,880,600,DIM,2,{a});line(100,600,100,200,DIM,2,{a});txt('温度',112,208,22,DIM,{al:'left',w:700,a});txt('受けとった熱 →',880,626,22,DIM,{al:'right',w:700,a});
  if(o.gap>0&&gp>=1){x.save();x.globalAlpha=o.gap*.28;x.fillStyle=RED;x.beginPath();for(let px=xs;px<=860;px+=10)(px===xs?x.moveTo:x.lineTo).call(x,px,HRY(HRG(px)));for(let px=860;px>=xs;px-=10)x.lineTo(px,HRY(hrTw(V,px)));x.closePath();x.fill();x.restore()}
  const ex=860+(xs-860)*gp;if(gp>0){line(860,HRY(HRG(860)),ex,HRY(HRG(ex)),HOT,5,{a,glow:HOT});circ(860,HRY(HRG(860)),6,HOT,{a})}
  const VP=V.map(q=>[q[0],HRY(q[1])]);if(w1>0)path(VP.slice(0,7),w1,col,5,{a,glow:col});if(w2>0)path([VP[6],VP[7]],w2,col,5,{a,glow:col});
  if(o.dots>0&&gp>=1){for(let i=0;i<22;i++){const px=xs+14+(846-xs)*(i+.5)/22,p=((t*.45)+rnd(i+30))%1,y1=HRY(HRG(px)),y2=HRY(hrTw(V,px));circ(px,y1+(y2-y1)*p,3.6,'#ffd27a',{a:o.dots*Math.sin(p*3.14),glow:GOLD,blur:8})}}
  return{xs,Te:HRG(xs),V}}
// 右下の煙突。Te は排気の出口の温度（図の温度）
function hrChimney(t,Te,a=1){const cx=1090;rr(cx-32,490,64,170,6,{fill:'rgba(8,16,30,.9)',stroke:'rgba(200,214,235,.75)',lw:3,a});
  for(let i=0;i<10;i++){const p=((t*.22)+i/10)%1;circ(cx+(rnd(i)-.5)*30,650-p*195,5+p*3,hrCol((Te-.15)/.62),{a:a*(1-p*.7)*.9})}
  txt('煙突を出る排気',cx,466,21,INK,{w:700,a});
  const th=hrCol((Te-.15)/.62),hh=170*clamp((Te-.1)/.85);rr(1190,490,18,170,9,{stroke:DIM,lw:2,a});rr(1192,660-hh,14,hh,6,{fill:th,a:a*.95,glow:th});txt('温度',1199,672,18,DIM,{w:700,a})}

// 1 題
scene(6,'',TAGR,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  const B=[[430,1],[610,1],[790,1]],BB=B.map(b=>[b[0],80,1]);
  rr(150,230,880,200,10,{fill:'rgba(8,16,30,.85)',stroke:'rgba(200,214,235,.7)',lw:3,a:a*.8});rr(1030,180,80,250,6,{fill:'rgba(8,16,30,.85)',stroke:'rgba(200,214,235,.7)',lw:3,a:a*.8});
  B.forEach((b,i)=>hrTubes(b[0]-36,258,4,7,24,[RED,GOLD,BLUE][i],a*.7));
  hrGas(t,160,1030,245,415,px=>hrCool(px,BB),36,a,.2);
  for(let i=0;i<8;i++){const p=((t*.25)+i/8)%1;circ(1070+(rnd(i)-.5)*30,420-p*230,5,hrCol(.2),{a:a*(1-p)*.8})}
  title('排熱回収ボイラ','捨てる熱で、もう一度回す',a,{y:590,size:76})},'cool');
cap(1,5.6,'ガスタービンの排気は、まだ熱い。それを捨てずに、もう一度使う。');ev(.6,'ding');

// 2 入口：火を消したあとの余熱
scene(10,'入口 ＝ 火を消したあとの余熱',TAGR,(u,d,t)=>{bgKitchen(.5);
  const a0=seg(u,.3,1),fire=u<3.2?seg(u,.6,1.2):1-seg(u,3.2,3.7),Tw=1-.16*seg(u,3.4,9.4),sg=clamp((Tw-.82)/.18),p=seg(u,1,3.2)*.25+seg(u,3.4,9.2)*.75;
  rr(300,512,240,14,6,{fill:'#3a3f4b',stroke:DIM,lw:2,a:a0});hrFlame(420,508,fire,t,120);
  rr(310,300,220,156,18,{fill:'rgba(8,16,30,.95)',stroke:INK,lw:3,a:a0});rr(314,330,212,122,14,{fill:'rgba(95,176,255,.32)',a:a0});
  const bub=Math.max(fire,sg*.6);for(let i=0;i<9;i++){const q=((t*.5)+rnd(i))%1;circ(330+rnd(i+4)*180,446-q*110,3+rnd(i+8)*4,'#e6ecf7',{stroke:1,lw:1.5,a:bub*(1-q)*.8*a0})}
  [[385,424],[432,434],[480,422]].forEach((e,i)=>circ(e[0],e[1]+Math.sin(t*2+i)*3,18,'#efe6d0',{a:a0}));
  x.save();x.globalAlpha=a0*sg*.9;steam(420,296,u,12,.9);x.restore();
  // 温度計
  rr(610,330,20,170,10,{stroke:DIM,lw:2.5,a:a0});const th=hrCol(.4+.6*Tw);rr(613,500-170*(.2+.8*Tw)+3,14,170*(.2+.8*Tw)-6,6,{fill:th,a:a0,glow:th});circ(620,508,13,th,{a:a0,glow:th});txt('湯の温度',620,306,22,DIM,{w:700,a:a0});
  // 熱が卵へ
  if(u>.8)for(let i=0;i<7;i++){const q=((t*.4)+i/7)%1;circ(545+q*270,430-Math.sin(q*3.14)*16,4,'#ffd27a',{a:sg*Math.sin(q*3.14)*.9,glow:GOLD,blur:8})}
  // 卵の断面
  const R=100,ex=950,ey=420,rawR=R*(1-p);circ(ex,ey,R,'rgba(170,210,250,.5)',{a:a0});if(p>.01)circ(ex,ey,(R+rawR)/2,'#f3ecd8',{stroke:1,lw:R-rawR,a:a0});
  circ(ex,ey,38,mix('#ff9f2e','#f4d77a',seg(p,.55,1)),{a:a0});circ(ex,ey,R,INK,{stroke:1,lw:3,a:a0});txt('卵の中',ex,292,22,DIM,{w:700,a:a0});
  txt('火を消す',420,590,30,RED,{w:900,a:seg(u,3.2,3.8)});
  txt('余熱',640,610,56,GOLD,{w:900,a:seg(u,5.2,6),glow:GOLD,blur:20});
  pill('お湯の熱で、卵に火が通っていく',640,664,GOLD,{a:seg(u,7.6,8.2),size:26})},'warm');
cap(.4,5.2,'火を消しても、お湯はまだ熱い。その熱で、卵に火が通っていく。');cap(5.6,9.6,'発電所の排気も同じだ。火を使ったあとにも、熱が残っている。');ev(.8,'start');ev(3.2,'down');ev(7.6,'ok');

// 3 排気の熱を、煙突から捨てるか、水に渡すか
scene(10,'排気には、まだ熱が残っている',TAGR,(u,d,t)=>{bgPlant(t);
  const ins=ease(seg(u,4,5.4)),a0=seg(u,.2,.8),P=[[250,370],[1010,370],[1010,215]];
  path(P,1,'rgba(200,214,235,.5)',66,{a:a0});path(P,1,'#0a1526',58,{a:a0});
  rr(70,300,170,140,12,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a:a0});circ(155,370,48,GOLD,{stroke:1,lw:3,a:a0});for(let i=0;i<6;i++){const q=t*3.5+i*Math.PI/3;line(155+Math.cos(q)*8,370+Math.sin(q)*8,155+Math.cos(q)*44,370+Math.sin(q)*44,GOLD,3,{a:a0*.8})}
  txt('ガスタービン',155,472,24,GOLD,{w:900,a:a0});txt('排気 →',400,334,22,HOT,{w:900,a:a0});
  if(ins>0){rr(470,305,300,130,12,{fill:'rgba(8,16,30,.95)',stroke:TEAL,lw:3,a:ins,glow:TEAL});hrTubes(516,344,9,3,26,WAT,ins*.9);txt('排熱回収ボイラ',620,470,26,INK,{w:900,a:ins});
    line(620,305,620,235,STM,5,{a:ins*.6});for(let i=0;i<4;i++){const q=((t*.5)+i/4)%1;circ(620,300-q*65,5,STM,{a:ins*seg(u,5,5.6)*(1-q*.5),glow:STM})}txt('蒸気',668,260,24,STM,{w:900,a:ins*seg(u,5,5.6)})}
  for(let i=0;i<34;i++){const p=((t*.14)+i/34)%1,q=along(P,p),j=(rnd(i+5)-.5)*34,k=.95-.12*p-.68*ins*seg(q[0],470,770);circ(q[0]<1010?q[0]:q[0]+j*.9,q[0]<1010?q[1]+j:q[1],5,hrCol(k),{a:a0*(1-seg(p,.92,1))*.9})}
  circ(1010,215,34,HOT,{a:.22*(1-ins)*a0,glow:HOT,blur:30});
  txt('熱いまま、空へ',968,262,32,HOT,{al:'right',w:900,a:seg(u,2,2.6)*(1-seg(u,4,4.6))});txt('冷えて出る',968,262,32,BLUE,{al:'right',w:900,a:seg(u,6.6,7.2)});
  // 熱の行き先
  txt('排気の熱の行き先',630,546,22,DIM,{w:700,a:a0});const tl=760*.72*ins;x.save();x.beginPath();x.roundRect(250,572,760,46,10);x.clip();x.globalAlpha=a0;x.fillStyle=HOT;x.globalAlpha=a0*.75;x.fillRect(250+tl,572,760-tl,46);x.fillStyle=TEAL;x.globalAlpha=a0*.85;x.fillRect(250,572,tl,46);x.restore();rr(250,572,760,46,10,{stroke:DIM,lw:2,a:a0});
  txt('ボイラが受けとる',250+tl/2,596,24,'#06101c',{w:900,a:seg(tl,120,200)});txt('そのまま空へ',250+tl+(760-tl)/2,596,24,'#2a1208',{w:900,a:a0*seg(760-tl,160,240)});hrNote(.8)},'tense');
cap(.4,3.9,'ガスタービンの排気は、まだ熱い。このまま煙突から出ると、熱の多くが使われずに終わる。');cap(4.2,9.4,'その通り道に、熱を水にわたす装置を置く。これが排熱回収ボイラだ。');ev(.8,'up');ev(4,'whoosh');ev(5.4,'ok');

// 4 管の並びと、逆向き
scene(14,'管の群れを、熱い順に並べる',TAGR,(u,d,t)=>{bgPlant(t);
  const C=[[330,RED,'蒸気を熱くする','過熱器'],[640,GOLD,'水を沸かす','蒸発器'],[950,BLUE,'水を温める','節炭器']],al=C.map((c,i)=>seg(u,1+i*1.2,1.8+i*1.2)),BB=C.map((c,i)=>[c[0],120,al[i]]),a0=seg(u,.2,.8);
  rr(140,250,1000,210,10,{fill:'rgba(8,16,30,.85)',stroke:'rgba(200,214,235,.7)',lw:3,a:a0});
  C.forEach((c,i)=>{hrTubes(c[0]-39,277,4,7,26,c[1],al[i]*.85,1);const hl=win(u,5.4+i*1.6,7.2+i*1.6,.3);if(hl>0)rr(c[0]-62,254,124,202,12,{stroke:c[1],lw:3,a:hl,glow:c[1]});
    const la=seg(u,5.4+i*1.6,6+i*1.6);txt(c[2],c[0],194,28,c[1],{w:900,a:la});txt(c[3],c[0],226,20,INK,{w:700,a:la})});
  hrGas(t,150,1130,262,448,px=>hrCool(px,BB),44,a0,.16);txt('排気 →',190,230,22,HOT,{w:900,a:a0});
  // 水と蒸気の通り道（逆向き）
  const wl=seg(u,3.2,4);rr(150,533,1000,24,12,{stroke:'rgba(147,160,181,.6)',lw:2,a:wl});C.forEach((c,i)=>line(c[0],460,c[0],533,c[1],3,{a:wl*.8}));
  const wk=px=>px>1010?.08:px>890?.08+.3*(1010-px)/120:px>700?.38:px>580?.38+.07*(700-px)/120:px>390?.45:px>270?.45+.5*(390-px)/120:.95;
  for(let i=0;i<22;i++){const px=1150-(((t*.1)+i/22)%1)*1000;circ(px,545,6,hrCol(wk(px)),{a:wl*seg(u,4,4.6)*.95,glow:hrCol(wk(px)),blur:10})}
  const ar=seg(u,9.2,9.9);arrow(1120,590,230,590,WAT,{a:ar,lw:4});txt('水と蒸気は、排気と逆向きに進む',640,624,26,WAT,{w:900,a:ar});
  pill('いちばん熱い排気 × いちばん熱い蒸気',330,672,RED,{a:seg(u,11,11.6),size:22});pill('ぬるい排気 × 冷たい水',950,672,BLUE,{a:seg(u,11.8,12.4),size:22})},'road');
cap(.4,4.8,'排気の通り道に、管の束がいくつも並ぶ。管の中を、水や蒸気が流れる。');cap(5.2,10.4,'入口から順に、蒸気を熱くする管（過熱器）、水を沸かす管（蒸発器）、水を温める管（節炭器）。');cap(10.8,13.6,'水は排気と逆向きに進む。熱い排気には、熱い蒸気が出会う。');ev(1,'tick');ev(2.2,'tick');ev(3.4,'tick');ev(9.4,'whoosh');ev(11,'ok');

// 5 ドラム：水と蒸気が分かれる
function hrLev(u){const K=[[0,.5],[7.6,.5],[8.4,.93],[9,.93],[9.6,.5],[9.9,.5],[10.6,.07],[11.2,.07],[11.8,.5],[13,.5]];for(let i=0;i<K.length-1;i++)if(u<=K[i+1][0])return K[i][1]+(K[i+1][1]-K[i][1])*ease(seg(u,K[i][0],K[i+1][0]));return .5}
scene(13,'ドラム ＝ 水と蒸気を分ける',TAGR,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),lev=hrLev(u),DX=380,DW=520,DY=190,DH=120,ys=DY+DH-10-(DH-20)*lev,RX=[520,600,680,760,840];
  // 熱の当たる所
  const gz=x.createLinearGradient(0,380,0,500);gz.addColorStop(0,'rgba(255,138,92,0)');gz.addColorStop(.5,'rgba(255,138,92,.2)');gz.addColorStop(1,'rgba(255,138,92,0)');x.fillStyle=gz;x.globalAlpha=a0;x.fillRect(470,380,430,120);x.globalAlpha=1;
  for(let i=0;i<16;i++){const q=((t*.18)+rnd(i))%1;circ(150+q*800,390+rnd(i+7)*100,3.5,HOT,{a:a0*.5*Math.sin(q*3.14)})}txt('排気',120,436,24,HOT,{w:900,a:a0});arrow(160,436,300,436,HOT,{a:a0*.8,lw:3});
  // 管
  const pp=j=>[[440,310],[440,540],[RX[j],540],[RX[j],310]];path([[440,310],[440,540],[840,540]],1,'rgba(147,160,181,.5)',20,{a:a0});RX.forEach(rx=>line(rx,540,rx,310,'rgba(147,160,181,.5)',14,{a:a0}));
  path([[440,310],[440,540],[840,540]],1,'#0a1526',14,{a:a0});RX.forEach(rx=>line(rx,540,rx,310,'#0a1526',8,{a:a0}));
  for(let i=0;i<20;i++){const j=i%5,p=((t*.1)+i*.071)%1,q=along(pp(j),p);if(p>.985)continue;if(q[0]===RX[j]&&q[1]<470&&p>.5){const g=clamp((470-q[1])/150);circ(q[0],q[1],3+g*6,STM,{stroke:1,lw:1.8,a:a0*.9});circ(q[0],q[1],2+g*3,'rgba(230,236,247,.3)',{a:a0})}else circ(q[0],q[1],4.5,p>.5?'#ffd27a':WAT,{a:a0*.95})}
  // ドラム
  x.save();x.beginPath();x.roundRect(DX,DY,DW,DH,60);x.fillStyle='rgba(8,16,30,.96)';x.fill();x.clip();x.fillStyle='rgba(95,176,255,.4)';x.beginPath();x.moveTo(DX,DY+DH);x.lineTo(DX,ys);for(let px=DX;px<=DX+DW;px+=10)x.lineTo(px,ys+Math.sin(px*.05+t*2)*2.5);x.lineTo(DX+DW,DY+DH);x.closePath();x.fill();
  for(let i=0;i<8;i++){const q=((t*.3)+rnd(i+40))%1,sx=DX+90+rnd(i+41)*(DW-180);circ(sx+(900-sx)*q*.5,ys-6-(ys-40-DY)*q,3,STM,{a:(1-q)*.6*seg(u,3,4)})}x.restore();
  rr(DX,DY,DW,DH,60,{stroke:'#c9d3e6',lw:4,a:a0});txt('ドラム',DX+DW/2,DY-22,28,INK,{w:900,a:a0});txt('蒸気',DX+DW/2,DY+34,22,STM,{w:900,a:seg(u,3,3.6)*(lev<.85?1:0)});txt('水',DX+DW/2,DY+DH-24,22,WAT,{w:900,a:a0*(lev>.2?1:0)});
  // 蒸気の出口
  const so=seg(u,3.4,4.2);line(900,225,1070,225,'rgba(147,160,181,.6)',12,{a:so});for(let i=0;i<5;i++){const q=((t*.5)+i/5)%1;circ(900+q*170,225,6,STM,{a:so*(1-q*.4),glow:STM})}txt('蒸気だけ、次の管（過熱器）へ',915,266,20,STM,{al:'left',w:900,a:so});
  // 水位計
  const gx=1130;rr(gx-18,350,36,210,6,{stroke:DIM,lw:2.5,a:a0});rr(gx-16,352,32,42,3,{fill:RED,a:.4});rr(gx-16,516,32,42,3,{fill:RED,a:.4});rr(gx-16,394,32,122,0,{fill:GREEN,a:.2});
  const my=560-210*lev*.96-6,bad=lev>.85||lev<.15,mc=bad?RED:GREEN;x.save();x.fillStyle=mc;x.shadowColor=mc;x.shadowBlur=10;x.beginPath();x.moveTo(gx-20,my);x.lineTo(gx-40,my-11);x.lineTo(gx-40,my+11);x.closePath();x.fill();x.restore();
  txt('水位',gx,326,26,INK,{w:900,a:a0});txt('高すぎ',gx+34,372,20,RED,{al:'left',w:900,a:seg(u,7.6,8.2)});txt('低すぎ',gx+34,538,20,RED,{al:'left',w:900,a:seg(u,7.6,8.2)});
  if(bad)pill('範囲をはずれたら、止める',640,640,RED,{a:1,size:28});
  txt('蒸発器の管',680,576,22,GOLD,{w:900,a:a0});txt('水が下る管',420,420,20,WAT,{al:'right',w:700,a:a0})},'cool');
cap(.4,4.4,'水は管を下り、排気で温められ、泡になって上がってくる。');cap(4.6,8,'太い筒（ドラム）で、水と蒸気が分かれる。蒸気だけが次へ進む。');cap(8.2,12.4,'水位は、高すぎても低すぎても危ない。運転中、いちばん見張られる数字だ。');ev(2,'tick');ev(3.4,'whoosh');ev(8.7,'alarm');ev(10.7,'alarm');

// 6 沸いている間は、温度が上がらない
scene(13,'沸いているあいだは、温度が上がらない',TAGR,(u,d,t)=>{bgPlant(t);
  const ax=seg(u,.2,.8),w1=ease(seg(u,1,5)),V=hrV(0),gp=ease(seg(u,5.6,7.2)),w2=seg(u,7.4,8.2),gap=seg(u,8.4,9.2),dots=seg(u,9,9.8);
  const r=hrPlot(t,{m:0,gp,w1,w2,gap,dots,a:ax});
  // やかん（右上）
  const pa=1-seg(u,5.2,5.8),boil=seg(u,2.6,3);
  if(pa>0){rr(1000,250,160,100,16,{fill:'rgba(8,16,30,.95)',stroke:INK,lw:3,a:pa});rr(1004,276,152,70,12,{fill:'rgba(95,176,255,.35)',a:pa});x.save();x.globalAlpha=pa;hrFlame(1080,394,1,t,100);x.restore();
    for(let i=0;i<6;i++){const q=((t*.6)+rnd(i))%1;circ(1014+rnd(i+3)*130,340-q*58,3+rnd(i+6)*3,STM,{stroke:1,lw:1.5,a:pa*boil*(1-q)})}
    txt('ずっと同じ強さの火',1080,440,20,DIM,{w:700,a:pa})}
  // ペン
  const pen=u<5?along(V.slice(0,7).map(p=>[p[0],HRY(p[1])]),w1):null;if(pen&&u>1)circ(pen[0],pen[1],8,'#fff',{glow:WAT,a:ax});
  txt('沸いているあいだは、平ら',535,402,26,GOLD,{w:900,a:seg(u,3.2,4)*(1-seg(u,5.4,6))});
  if(gp>0)txt('排気',800,HRY(HRG(800))-24,26,HOT,{w:900,a:seg(u,6.6,7.2)});
  if(gap>0)hrChimney(t,r.Te,gap);
  pill('排気は、まだ熱いまま出ていく',390,246,RED,{a:seg(u,10,10.6),size:26});hrNote(.8)},'deep');
cap(.4,3.4,'同じ強さの火で、水を温めつづける。');cap(3.6,6.8,'沸いているあいだは、熱を入れても、温度が上がらない。');cap(7.2,12.4,'蒸発の温度が1つだと、排気は、その近くまでしか冷やせない。すき間が残る。');ev(1,'start');ev(2.6,'tick');ev(5.6,'whoosh');ev(8.6,'no');

// 7 圧力を 3 段に分ける（見せ場）
scene(16,'圧力を3段に分ける',TAGR,(u,d,t)=>{bgPlant(t);
  const m=ease(seg(u,4.6,9.4)),r=hrPlot(t,{m,gap:1,dots:1}),V=r.V;
  // 圧力なべ（高・中・低）
  const PO=[[980,'高圧',36,26,.44],[1085,'中圧',26,18,.32],[1190,'低圧',16,10,.22]];
  txt('圧力なべのようなもの（沸く温度の高さ）',1085,204,18,DIM,{w:700,a:seg(u,.5,1.1)});
  PO.forEach((p,i)=>{const a=seg(u,.6+i*.3,1.2+i*.3),bo=seg(u,1.4,1.8);rr(p[0]-38,252,76,56,12,{fill:'rgba(8,16,30,.95)',stroke:INK,lw:3,a});rr(p[0]-42,244,84,9,4,{fill:'#3a4254',stroke:INK,lw:2,a});rr(p[0]-p[2]/2,244-p[3],p[2],p[3],4,{fill:GOLD2,a:a*.95,glow:GOLD});
    rr(p[0]-35,278,70,28,8,{fill:'rgba(95,176,255,.35)',a});for(let k=0;k<4;k++){const q=((t*.7)+rnd(k+i*5))%1;circ(p[0]-24+rnd(k+9+i)*48,304-q*24,2.5+rnd(k+i)*2,STM,{stroke:1,lw:1.5,a:a*bo*(1-q)})}
    const h=70*(p[4]/.44)*seg(u,1.8,3.2);rr(p[0]-8,402-h,16,h,6,{fill:hrCol(p[4]/.9),a:a*.95,glow:hrCol(p[4]/.9)});rr(p[0]-9,330,18,72,8,{stroke:DIM,lw:1.5,a:a*.6});txt(p[1],p[0],424,24,INK,{w:900,a});});
  // 段の名前
  [['低圧',212,HRY(.22)-24],['中圧',345,HRY(.32)-24],['高圧',550,HRY(.44)-24]].forEach((s,i)=>txt(s[0],s[1],s[2],26,GREEN,{w:900,a:seg(u,8.6+i*.5,9.2+i*.5)}));
  hrChimney(t,r.Te,1);
  // 回収できる熱
  const xs=r.xs;line(xs,652,860,652,GREEN,3,{a:.9});line(xs,644,xs,660,GREEN,3);line(860,644,860,660,GREEN,3);txt('回収できる熱',(xs+860)/2,678,24,GREEN,{w:900});
  pill('水の線が、排気の線に寄りそう',400,246,GREEN,{a:seg(u,10.8,11.4),size:26});txt('ここでは3段の例（段の数は製品で違う）',100,700,16,DIM,{al:'left',w:700,a:seg(u,10,10.6)});hrNote(.8)},'deep');
cap(.4,4.4,'圧力なべのように、圧力が高いほど、水の沸く温度は高い。');cap(4.8,9.8,'そこで、高・中・低の3つの圧力で、別々に水を沸かす。');cap(10.2,15.4,'水の線が、排気の線に寄りそう。煙突から出る排気は冷え、熱を多く回収できる。');ev(.8,'tick');ev(1.4,'drop');ev(5,'whoosh');ev(6.4,'tick');ev(7.8,'tick');ev(9,'ok');ev(11,'big');

// 8 排煙脱硝：触媒は、合う温度の場所へ
scene(12,'途中に、排気をきれいにする層がある',TAGR,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),X0=90,X1=1190,Y0=290,Y1=510,GB=[580,740];
  const cx=u<5?660:u<5.8?660-440*ease(seg(u,5,5.8)):u<7?220:u<8?220+790*ease(seg(u,7,8)):u<9.2?1010:u<10.2?1010-350*ease(seg(u,9.2,10.2)):660;
  const inb=cx>=GB[0]&&cx<=GB[1]+0,vis=seg(u,1.6,2.2);
  const g=x.createLinearGradient(X0,0,X1,0);g.addColorStop(0,'rgba(255,106,60,.3)');g.addColorStop(1,'rgba(95,176,255,.22)');rr(X0,Y0,X1-X0,Y1-Y0,10,{fill:g,a:a0});rr(X0,Y0,X1-X0,Y1-Y0,10,{stroke:'rgba(200,214,235,.7)',lw:3,a:a0});
  rr(GB[0],Y0-8,GB[1]-GB[0],Y1-Y0+16,10,{stroke:GREEN,lw:2.5,dash:[8,8],a:a0*seg(u,1.6,2.2),fill:'rgba(143,211,166,.08)'});txt('よく働く温度',(GB[0]+GB[1])/2,Y1+30,26,GREEN,{w:900,a:seg(u,1.6,2.2)});
  txt('熱い側',X0+40,Y1+28,24,HOT,{w:900,a:a0});txt('冷たい側',X1-40,Y1+28,24,BLUE,{w:900,a:a0});
  // アンモニアの吹きこみ
  const nz=cx-110,am=seg(u,2,2.6);if(am>0){rr(nz-14,Y0-40,28,32,5,{fill:'rgba(8,16,30,.95)',stroke:'#c9a0ff',lw:2.5,a:am});txt('アンモニア',nz,Y0-58,22,'#c9a0ff',{w:900,a:am});for(let i=0;i<5;i++){const q=((t*.7)+i/5)%1;circ(nz+(rnd(i)-.5)*14+q*60,Y0-8+q*(60+rnd(i+3)*90),3.5,'#c9a0ff',{a:am*(1-q)})}}
  // 排気の粒
  for(let i=0;i<30;i++){const p=((t*.07)+rnd(i+3))%1,px=X0+20+p*(X1-X0-40),py=Y0+16+rnd(i+11)*(Y1-Y0-32),done=vis>.5&&inb&&px>cx+24,nox=rnd(i+20)<.55;
    if(nox)circ(px,py,done?5:6,done?GREEN:'#c98a5c',{a:a0*.95,glow:done?GREEN:null,blur:8});else circ(px,py,3.5,hrCol(.9-.75*p),{a:a0*.6})}
  // 触媒
  if(vis>0){const col=inb?GREEN:cx<GB[0]?RED:BLUE;rr(cx-22,Y0+4,44,Y1-Y0-8,8,{fill:'rgba(8,16,30,.9)',stroke:col,lw:3.5,a:vis,glow:col});for(let j=0;j<9;j++)line(cx-22,Y0+22+j*24,cx+22,Y0+22+j*24,col,1.5,{a:vis*.7});txt('触媒',cx,Y1+72,28,col,{w:900,a:vis});
    if(inb)check(cx,Y0-14,20,GREEN,vis*seg(u,2.6,3));else{line(cx-12,Y0-26,cx+12,Y0-2,col,5,{a:vis});line(cx+12,Y0-26,cx-12,Y0-2,col,5,{a:vis})}}
  // 状態
  const ST=[[2.8,4.9,'合う温度：NOx が、窒素と水に変わる',GREEN],[5.9,7.4,'熱すぎる：NOx が、そのまま残る',RED],[8.2,9.6,'冷たすぎる：NOx が、そのまま残る',BLUE],[10.4,11.7,'合う場所に置く',GREEN]];
  ST.forEach(s=>{const a=win(u,s[0],s[1],.3);if(a>0)pill(s[2],640,672,s[3],{a,size:28})});
  const lg=seg(u,.8,1.4);circ(330,618,7,'#c98a5c',{a:lg});txt('NOx（窒素酸化物）',348,618,22,INK,{al:'left',w:700,a:lg});circ(700,618,7,GREEN,{a:lg,glow:GREEN});txt('窒素と水（きれいな排気）',718,618,22,INK,{al:'left',w:700,a:lg})},'road');
cap(.4,4.8,'アンモニアを吹きこみ、触媒の上で、窒素酸化物（NOx）を窒素と水に変える。');cap(5,9.6,'触媒には、よく働く温度がある。ずれると、NOx が残ってしまう。');cap(9.8,11.8,'排気は上流ほど熱い。だから、合う場所に置く。');ev(2,'tick');ev(2.8,'ok');ev(5.9,'no');ev(8.2,'no');ev(10.4,'ok');

// 9 蒸気の輪：同じ水が回る
scene(11,'蒸気は回り、水に戻り、また帰ってくる',TAGR,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),L=[[300,500],[300,250],[900,250],[900,500],[300,500]],lc=p=>p<.12?WAT:p<.147?mix(WAT,STM,(p-.12)/.027):p<.5?STM:p<.647?mix(STM,WAT,(p-.5)/.147):WAT;
  path(L,1,'rgba(147,160,181,.4)',16,{a:a0});path(L,1,'#0a1526',10,{a:a0});
  for(let i=0;i<24;i++){const p=((u-1)*.26+i/24+10)%1,q=along(L,p);circ(q[0],q[1],5,lc(p),{a:a0*seg(u,.8,1.4)*.75})}
  // 同じ一粒
  const k=(u-1.2)*.26,lap=Math.max(1,Math.floor(k)+1),p0=((k%1)+1)%1;if(u>1.2){for(let j=8;j>=0;j--){const pj=((p0-j*.006)%1+1)%1,q=along(L,pj);circ(q[0],q[1],8-j*.7,GOLD,{a:(1-j/9)*.7,glow:GOLD,blur:14})}const q=along(L,p0);circ(q[0],q[1],9,lc(p0),{glow:GOLD,blur:20});circ(q[0],q[1],9,GOLD2,{stroke:1,lw:3})}
  // 機器
  rr(190,185,220,130,14,{fill:'rgba(8,16,30,.97)',stroke:HOT,lw:3,a:a0,glow:HOT});hrTubes(242,205,5,3,26,HOT,a0*.8);txt('排熱回収ボイラ',300,292,22,INK,{w:900,a:a0});
  rr(790,185,220,130,14,{fill:'rgba(8,16,30,.97)',stroke:GOLD,lw:3,a:a0});circ(900,236,36,GOLD,{stroke:1,lw:3,a:a0});for(let i=0;i<6;i++){const q=t*4+i*Math.PI/3;line(900+Math.cos(q)*6,236+Math.sin(q)*6,900+Math.cos(q)*33,236+Math.sin(q)*33,GOLD,3,{a:a0*.85})}txt('蒸気タービン',900,292,22,INK,{w:900,a:a0});
  line(1010,250,1070,250,'#8793a8',8,{a:a0});rr(1070,205,110,90,12,{fill:'rgba(8,16,30,.97)',stroke:GREEN,lw:3,a:a0});txt('発電機',1125,250,24,GREEN,{w:900,a:a0});
  for(let i=0;i<4;i++){const q=((t*.6)+i/4)%1;circ(1180+q*70,250,5,GOLD,{a:a0*(1-q)*seg(u,1.5,2.2),glow:GOLD})}txt('電気',1215,286,24,GOLD,{w:900,a:seg(u,1.5,2.2)});
  rr(790,435,220,130,14,{fill:'rgba(8,16,30,.97)',stroke:BLUE,lw:3,a:a0});for(let j=0;j<3;j++){x.save();x.globalAlpha=a0*.7;x.strokeStyle=BLUE;x.lineWidth=2.5;x.beginPath();for(let px=812;px<=988;px+=6){const py=470+j*22+Math.sin(px*.09-t*3)*4;px===812?x.moveTo(px,py):x.lineTo(px,py)}x.stroke();x.restore()}txt('復水器',900,548,24,INK,{w:900,a:a0});
  circ(300,500,44,'rgba(8,16,30,.97)',{a:a0});circ(300,500,44,TEAL,{stroke:1,lw:3,a:a0});for(let i=0;i<3;i++){const q=t*5+i*2.09;line(300,500,300+Math.cos(q)*34,500+Math.sin(q)*34,TEAL,4,{a:a0})}txt('ポンプ',300,568,24,INK,{w:900,a:a0});
  // 周回
  if(u>1.2){txt(lap+' 周目',600,382,64,GOLD,{w:900,glow:GOLD,blur:18});txt('同じ一粒の水',600,322,28,GOLD2,{w:700})}txt('水 → 蒸気 → 水',600,444,28,INK,{w:700,a:seg(u,5,5.8)})},'cool');
cap(.4,3.8,'できた蒸気が、蒸気タービンを回して、電気をつくる。');cap(4,7.4,'仕事を終えた蒸気は、復水器で冷やされ、水に戻る。');cap(7.6,10.6,'その水をポンプでボイラへ戻す。同じ水が、何度も回る。');ev(1.2,'start');ev(4.4,'drop');ev(7.8,'tick');

// 10 起動の制約：厚い壁の内と外
scene(9,'起動 ＝ 厚い壁は、急に温められない',TAGR,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),RO=120,RI=70,cy=440;
  const S=[[330,'ゆっくり温める',GREEN,seg(u,1,8),seg(u,2,8.4)],[950,'急に温める',RED,seg(u,1,2.4),seg(u,3.4,8.4)]];
  txt('ドラムの壁の輪切り',640,222,24,DIM,{w:700,a:a0});
  S.forEach((s,i)=>{const cxx=s[0],Ti=ease(s[3]),To=ease(s[4]),df=Math.abs(Ti-To);txt(s[1],cxx,266,34,s[2],{w:900,a:a0});
    circ(cxx,cy,RI-4,hrCol(.3+.6*Ti),{a:a0*.5});for(let k=0;k<24;k++){const r=RI+(RO-RI)*(k+.5)/24,T=Ti+(To-Ti)*(k+.5)/24;circ(cxx,cy,r,hrCol(.3+.6*T),{stroke:1,lw:(RO-RI)/24+1,a:a0})}
    circ(cxx,cy,RO,INK,{stroke:1,lw:3,a:a0});circ(cxx,cy,RI,INK,{stroke:1,lw:2,a:a0*.7});
    const lim=.34,over=df>lim;if(over){for(let k=0;k<8;k++){const an=k*Math.PI/4+.4,r1=RO+6,r2=RO+34+4*Math.sin(t*10+k);arrow(cxx+Math.cos(an)*r1,cy+Math.sin(an)*r1,cx2(cxx,an,r2),cy2(cy,an,r2),RED,{a:a0*seg(df,lim,lim+.1),lw:4,h:10})}}
    const gx=cxx+(i?-180:180);rr(gx-14,cy-110,28,220,6,{stroke:DIM,lw:2.5,a:a0});rr(gx-12,cy+108-216*clamp(df),24,216*clamp(df),4,{fill:over?RED:GREEN,a:a0,glow:over?RED:null});line(gx-22,cy+110-220*lim,gx+22,cy+110-220*lim,RED,3,{a:a0});txt('内と外の差',gx,cy+136,22,INK,{w:900,a:a0});
    if(over)txt('熱応力',cxx,cy+RO+44,34,RED,{w:900,glow:RED,blur:14,a:seg(df,lim,lim+.1)})});
pill('だから、温度の上げ方に制約がある',640,664,GOLD,{a:seg(u,6.4,7),size:28});hrNote(.8)},'tense');
function cx2(c,an,r){return c+Math.cos(an)*r}function cy2(c,an,r){return c+Math.sin(an)*r}
cap(.4,4.4,'ドラムの壁は厚い。急に温めると、内と外に温度の差ができる。');cap(4.6,8.6,'その差が熱応力になる。蒸気の側が、待たされることもある。');ev(1,'tick');ev(3.4,'alarm');ev(6.4,'ok');

// 11 しめ
scene(7,'',TAGR,(u,d,t)=>{endcard(u,t,'熱い順に受けとり、3段で絞りきる。','排熱回収ボイラ：捨てる熱を、電気に変える')},'bright');
cap(.8,6.5,'煙突から出ていく排気が、ぬるい。それは、熱を使いきった証拠だ。');ev(2,'big');
