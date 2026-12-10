const TAGG=['STARTING A GAS TURBINE',GOLD],CY=350;
const PROF=[[230,120],[300,112],[560,58],[700,70],[900,122],[1030,140]];
function rad(px){for(let i=0;i<PROF.length-1;i++)if(px<=PROF[i+1][0]){const f=(px-PROF[i][0])/(PROF[i+1][0]-PROF[i][0]);return PROF[i][1]+(PROF[i+1][1]-PROF[i][1])*f}return 140}
// 火がないあいだは、空気は冷たい青のまま通り抜ける
function heat(px,fire){if(!fire)return'#7fb8e8';if(px<300)return'#5fb0ff';if(px<560)return mix('#5fb0ff','#ffb347',(px-300)/260);if(px<700)return mix('#ffb347','#fff3c4',(px-560)/140);return mix('#fff3c4','#ff7a3c',(px-700)/330)}
// 断面図。fireS(s)：上(-1)・下(1)の燃焼器ごとの炎の強さ。genY：「発電機」の字の高さ
function gt(t,o={}){const hl=o.hl||'',A=k=>!hl||hl===k||hl==='all'?1:.38,spin=o.spin??1,fire=o.fire??1,fs=o.fireS||(()=>fire);
  for(const s of[-1,1]){x.save();x.strokeStyle='rgba(200,214,235,.85)';x.lineWidth=3;x.beginPath();PROF.forEach((p,i)=>{const yy=CY+s*p[1];i?x.lineTo(p[0],yy):x.moveTo(p[0],yy)});x.stroke();x.restore()}
  const n=o.n||90;for(let i=0;i<n;i++){const p=((t*.22*(o.flow??1))+rnd(i))%1,px=230+p*800,r=rad(px),yy=CY+(rnd(i+7)*2-1)*r*.86;if(Math.abs(yy-CY)<12)continue;const sec=px<560?'comp':px<700?'comb':'turb';circ(px,yy,px>560&&fire?4:3,heat(px,fire),{a:.85*A(sec),glow:px>560&&fire?'#ff9a3c':null,blur:8})}
  const rows=(a,b,k)=>{for(let i=0;i<k;i++){const px=a+(b-a)*(i+.5)/k,r=rad(px)-4,rot=i%2===0;for(const s of[-1,1])line(px,CY+s*12,px,CY+s*r,rot?GOLD:'#6c7a92',rot?4:3,{a:(rot?.55+.45*Math.abs(Math.sin(t*14*spin+i)):.7)*A(a<560?'comp':'turb')})}};rows(310,555,12);rows(710,895,6);
  for(const s of[-1,1]){const fv=fs(s);x.save();x.globalAlpha=A('comb');x.translate(630,CY+s*92);x.rotate(s*-.22);rr(-62,-24,124,48,22,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:3,glow:hl==='comb'?RED:null});if(fv>0){const fl=(.7+.3*Math.sin(t*20+s))*fv;const g=x.createLinearGradient(-40,0,50,0);g.addColorStop(0,'rgba(255,243,196,.95)');g.addColorStop(1,'rgba(255,122,60,0)');x.fillStyle=g;x.beginPath();x.ellipse(0,0,46*fl,13*Math.min(1,fv+.2),0,0,7);x.fill()}x.restore()}
  line(210,CY,900,CY,'#8793a8',14);for(let i=0;i<24;i++){const px=214+((i*30+t*120*spin)%690);line(px,CY-6,px+8,CY+6,'#3c4658',3)}
  rr(70,CY-64,140,128,12,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:3,a:A('gen'),glow:hl==='gen'?GREEN:null});for(let i=0;i<5;i++)line(90+i*25,CY-44,90+i*25,CY+44,'rgba(143,211,166,.45)',3,{a:A('gen')});
  if(o.labels!==false){const L=[['発電機',140,'gen',GREEN,o.genY??CY+178],['圧縮機',430,'comp',BLUE,CY+178],['燃焼器',630,'comb',RED,CY+178],['タービン',800,'turb',GOLD,CY+178]];L.filter(l=>!(o.noGen&&l[2]==='gen')).forEach(l=>txt(l[0],l[1],l[4],22,hl===l[2]||hl==='all'?l[3]:DIM,{w:900}))}
  if(o.arrows!==false){arrow(150,CY-150,250,CY-110,'#5fb0ff',{a:.9});txt('空気',140,CY-168,18,'#5fb0ff',{w:700});arrow(1040,CY,1120,CY,'#9fb2cc',{a:.9});txt('排気',1160,CY,18,'#9fb2cc',{w:700})}}

// 下の道すじ（いま何段目か）。full のときは、7 つの名前をぜんぶ出す
const GS_ST=['ゆっくり回す','電気で回す','ガスを追い出す','点火','自分の力で回る','系統につなぐ','出力を上げる'];
function gs_track(k,a=1,full=false,rv=7){const n=GS_ST.length,x0=full?130:400,sp=full?170:80,y=full?640:676;
  for(let i=0;i<n;i++){const px=x0+i*sp,on=full||i<k,cur=i===k,v=full?seg(rv,i,i+.8):1;if(v<=0)continue;
    if(i<n-1)line(px,y,px+sp,y,on?GOLD:'#2c3850',3,{a:a*.8*v});
    circ(px,y,cur?9:6,cur?GOLD2:on?GOLD:'#2c3850',{a:a*v,glow:cur?GOLD:null});
    if(full||cur)txt(GS_ST[i],px,y+27,full?17:19,full||cur?(cur?GOLD2:INK):DIM,{w:cur?900:700,a:a*v})}}
// 起動装置と、発電機へのつなぎ線。str：助けの強さ 0..1、cut：切り離したか
function gs_starter(t,str,cut,a=1){const bx=50,by=560,bw=190,bh=60,y0=by,y1=CY+66;
  rr(bx,by,bw,bh,10,{fill:'rgba(8,16,30,.95)',stroke:cut?DIM:GREEN,lw:2.5,a,glow:!cut&&str>.05?GREEN:null});txt('起動装置',bx+bw/2,by+bh/2+1,22,cut?DIM:INK,{w:900,a});
  if(!cut){line(140,y0,140,y1,GREEN,3,{a:a*(.25+.75*Math.min(1,str*2))});if(str>.04)for(let i=0;i<6;i++){const p=((t*(.35+.9*str)+i/6)%1);circ(140,y0-(y0-y1)*p,5+2*str,GOLD,{a:a*Math.min(1,str*1.6),glow:GOLD})}}
  else{line(140,y0,140,y0-30,DIM,3,{a:a*.6});line(140,y1+30,140,y1,DIM,3,{a:a*.6})}}
function gs_eye(px,py,st,a=1){const col=st>0?GREEN:st<0?RED:DIM;x.save();x.globalAlpha*=a;x.translate(px,py);x.scale(1.35,1.35);x.translate(-px,-py);x.strokeStyle=col;x.lineWidth=3;x.lineCap='round';x.beginPath();
  if(st===0){x.moveTo(px-24,py);x.quadraticCurveTo(px,py+9,px+24,py);x.stroke()}
  else{x.moveTo(px-26,py);x.quadraticCurveTo(px,py-20,px+26,py);x.quadraticCurveTo(px,py+20,px-26,py);x.stroke();if(st>0)circ(px,py,8,col,{glow:col});else{line(px-9,py-9,px+9,py+9,RED,4);line(px+9,py-9,px-9,py+9,RED,4)}}x.restore()}
function gs_spark(px,py,a,sz=26){if(a<=0)return;for(let i=0;i<8;i++){const an=i*.785+.3;line(px+Math.cos(an)*sz*.35,py+Math.sin(an)*sz*.35,px+Math.cos(an)*sz,py+Math.sin(an)*sz,'#fff3c4',3,{a,glow:GOLD})}circ(px,py,sz*.28,'#fff',{a,glow:GOLD})}

// 1 題
scene(6,'',TAGG,(u,d,t)=>{bgPlant(t);x.save();x.globalAlpha=.5;gt(t,{labels:false,arrows:false,spin:.05,fire:0,flow:.05});x.restore();rr(0,0,W,H,0,{fill:'rgba(6,13,28,.55)'});title('ガスタービンの起動','止まった軸が、定格で回るまで',seg(u,.6,1.6),{y:330,size:84})},'deep');
cap(1,5.6,'止まっている大きな機械を、電気を送り出せる状態へ。その道のりを見ていく。');ev(.6,'ding');

// 2 入口：クルマのエンジン
scene(12,'入口 ＝ クルマのエンジンのかけ方',TAGG,(u,d,t)=>{bgPlant(t);
  const wcx=760,wcy=380,wr=125,ang=u<4?.625*u*u:u<9?10+5*(u-4)+.6*(u-4)*(u-4):50+11*(u-9),a0=seg(u,.3,1);
  const off=ease(seg(u,6,7))*70;
  // 電池 → セルモーター → はずみ車
  rr(300,355,66,50,8,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:2.5,a:a0});rr(366,372,10,16,2,{fill:GOLD,a:a0});txt('電池',333,380,18,GOLD,{w:900,a:a0});
  const eng=u<6.2;if(eng&&u>.8)for(let i=0;i<4;i++){const p=((t*.8+i/4)%1);circ(380+p*(549-off-380),380,5,GOLD,{a:a0*seg(u,.8,1.2),glow:GOLD})}
  line(380,380,549-off,380,eng?GOLD:DIM,3,{a:a0*(eng?.6:.2)});
  circ(585-off,380,36,'rgba(8,16,30,.95)',{a:a0});circ(585-off,380,36,eng?GREEN:DIM,{stroke:1,lw:4,a:a0,glow:eng&&u>.8?GREEN:null});
  // はずみ車とのかみ合い（歯）
  for(let i=0;i<5;i++){const gy=362+i*9;line(621-off,gy,633-off+(eng?11:0),gy,eng?GREEN:DIM,4,{a:a0*(eng?1:.5)})}
  txt('セルモーター',620-off,445,20,eng?GREEN:DIM,{al:'right',w:900,a:a0});
  // はずみ車
  circ(wcx,wcy,wr,'rgba(8,16,30,.9)',{a:a0});circ(wcx,wcy,wr,'#8793a8',{stroke:1,lw:7,a:a0});
  for(let i=0;i<6;i++){const q=ang+i*Math.PI/3;line(wcx+Math.cos(q)*wr*.2,wcy+Math.sin(q)*wr*.2,wcx+Math.cos(q)*wr*.9,wcy+Math.sin(q)*wr*.9,i===0?GOLD:'#6c7a92',i===0?7:4,{a:a0})}
  circ(wcx,wcy,wr*.13,'#8793a8',{a:a0});txt('エンジン',wcx,wcy+wr+50,22,DIM,{w:700,a:a0});
  // 火花
  const sp=win(u,4,4.7,.12);if(sp>0){gs_spark(wcx+wr+50,wcy,sp,34)}
  const own=seg(u,4.2,5);if(own>0){x.save();x.globalAlpha=own*(.6+.4*Math.sin(t*6));x.strokeStyle=GOLD;x.lineWidth=5;x.shadowColor=GOLD;x.shadowBlur=14;x.setLineDash([22,16]);x.lineDashOffset=-ang*20;x.beginPath();x.arc(wcx,wcy,wr+20,0,6.28);x.stroke();x.restore()}
  // いま何が回しているか
  const P=[[.8,4,'① モーターが回す',GREEN],[4,6.2,'② 火がつく',RED],[6.2,8.2,'③ 自分で回る',GOLD]];
  P.forEach(p=>{const a=win(u,p[0],p[1],.3);if(a>0)txt(p[2],640,590,38,p[3],{w:900,a,glow:p[3],blur:16})});
  // 道すじ（これから見る 7 つ）
  if(u>8)gs_track(-1,seg(u,8,8.6),true,(u-8)*3);
},'warm');
cap(.5,5.9,'クルマのエンジンは、まずセルモーターが回し、火がつくと自分で回りはじめる。');cap(6.2,11.6,'ガスタービンの起動も、これによく似ている。ただし大きいので、段階を一つずつ確かめて進める。');ev(.8,'start');ev(4,'big');ev(6.2,'ok');ev(8.4,'tick');

// 3 ターニング
function gs_rotor(t,u,bow,hotK,spin,ang){const x0=130,x1=960,cy=400,N=28,hw=86;
  line(x0,cy-hw,x1,cy-hw,'rgba(200,214,235,.85)',3);line(x0,cy+hw,x1,cy+hw,'rgba(200,214,235,.85)',3);txt('外側の壁',x1,cy-hw-18,17,DIM,{al:'right',w:700});
  const Y=s=>cy-bow*4*s*(1-s);
  // 上へのぼる熱い空気（回しているあいだは、かきまぜられて目立たない）
  for(let i=0;i<14;i++){const p=((t*.22+rnd(i+3))%1),px=x0+60+rnd(i)*(x1-x0-120);circ(px,cy-26-(hw-44)*out(p),5,'#ff9a5c',{a:.55*(1-spin*.85)*seg(u,.8,1.8)*(.5+.5*Math.sin(p*3.14))})}
  for(const[off,col]of[[-6,mix('#c9a27a','#ff6a4a',hotK)],[6,mix('#c9a27a','#5fb0ff',hotK)]]){x.save();x.strokeStyle=col;x.lineWidth=12;x.beginPath();for(let i=0;i<=N;i++){const s=i/N,px=x0+(x1-x0)*s;i?x.lineTo(px,Y(s)+off):x.moveTo(px,Y(s)+off)}x.stroke();x.restore()}
  if(spin>0)for(let i=0;i<14;i++){const s=((i/14)+ang*.05)%1;line(x0+(x1-x0)*s,Y(s)-7,x0+(x1-x0)*s+8,Y(s)+7,'#fff',2.5,{a:.55*spin})}
  let touch=0;[.2,.4,.6,.8].forEach(s=>{const px=x0+(x1-x0)*s,yy=Y(s);line(px,yy-34,px,yy+34,GOLD,5,{a:.9});const g=(cy-hw)-(yy-34);if(g>-4&&hotK>.5){touch=Math.max(touch,clamp((g+4)/10));if(touch>0){const fl=Math.sin(t*40+s*9);for(let k=0;k<5;k++){const an=-1.57+(k-2)*.5+fl*.2;line(px,cy-hw,px+Math.cos(an)*26,cy-hw+Math.sin(an)*26,'#fff3c4',3,{a:touch*.9,glow:RED})}ring(px,cy-hw,16+4*Math.sin(t*14),RED,touch)}}});
  return touch}
scene(13.5,'ターニング ＝ まず、ゆっくり回しておく',TAGG,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,1),kA=seg(u,1.2,5.4),m=seg(u,7.2,7.8),hotK=kA*(1-m)+.1*seg(u,8,11)*m,bow=58*Math.pow(hotK,1.1),ang=Math.max(0,u-7.4)*1.6;
  x.save();x.globalAlpha=a0;const touch=gs_rotor(t,u,bow,hotK,m,ang);
  // 軸の断面（右）：上と下の温度
  const cx=1115,cyd=420,r=70,g=x.createLinearGradient(0,cyd-r,0,cyd+r);g.addColorStop(0,mix('#c9a27a','#ff6a4a',hotK));g.addColorStop(1,mix('#c9a27a','#5fb0ff',hotK));
  x.fillStyle=g;x.beginPath();x.arc(cx,cyd,r,0,7);x.fill();circ(cx,cyd,r,INK,{stroke:1,lw:3,a:.8});const ma=ang+.6;circ(cx+Math.cos(ma)*r*.62,cyd+Math.sin(ma)*r*.62,6,'#fff',{a:.9});
  txt('軸の輪切り',cx,cyd-r-40,16,DIM,{w:700});
  txt('上は熱い',cx,cyd-r-12,22,RED,{w:900,a:seg(hotK,.25,.5)*(1-m)});txt('下は冷たい',cx,cyd+r+24,22,BLUE,{w:900,a:seg(hotK,.25,.5)*(1-m)});txt('回ると、ならされる',cx,cyd+r+24,20,GREEN,{w:900,a:seg(u,8.2,9)});x.restore();
  // 小さなモーター
  if(m>0){circ(80,400,26,'rgba(8,16,30,.95)',{a:m});circ(80,400,26,GREEN,{stroke:1,lw:3,a:m,glow:GREEN});line(106,400,130,400,GREEN,5,{a:m});txt('小さなモーター',88,448,15,GREEN,{w:700,a:m})}
  txt('止めたままだと',470,232,30,RED,{w:900,a:seg(u,1.2,1.8)*(1-m)});txt('回しつづけると',470,232,30,GREEN,{w:900,a:seg(u,7.8,8.4)});
  txt('ターニング',470,604,50,GOLD,{w:900,a:seg(u,8.8,9.6),glow:GOLD,blur:20});txt('ゆっくり回しつづける',470,650,22,INK,{w:700,a:seg(u,9.2,10)});
  txt('曲がりは、わかりやすく大きく描いた絵',1244,700,14,DIM,{al:'right',w:700,a:seg(u,1.5,2)});
  gs_track(0,seg(u,.5,1))},'cool');
cap(.4,5.2,'止まったままの軸は、熱い空気が上にたまり、上と下で温度がずれて曲がる。');cap(5.3,8.4,'曲がった軸を回せば、翼が外側の壁をこすってしまう。');cap(8.7,13.2,'だから軸は、小さなモーターでゆっくり回しておく。これをターニングという。');ev(.6,'tick');ev(4.8,'alarm');ev(7.4,'start');ev(8.8,'ok');

// 4 発電機がモーターになる（この作品の「へえ」）
scene(12,'電気をつくる機械が、電気で回される',TAGG,(u,d,t)=>{bgPlant(t);const k=seg(u,1,10),str=seg(u,.8,2.2);
  gt(t,{spin:.12+k*.38,fire:0,flow:.1+k*.6,hl:'gen',arrows:false,noGen:true});
  gs_starter(t,str,false);
  const sw=seg(u,3.2,3.9);txt('発電機',140,262,22,GREEN,{w:900,a:1-sw});txt('いまは、モーター',140,262,21,GREEN,{w:900,a:sw,glow:GREEN,blur:12});
  txt('電気が入る',120,490,20,GOLD,{al:'right',w:900,a:seg(u,1.6,2.2)});
  const g=seg(u,8.2,9);line(192,430,192,540,DIM,2.5,{a:g*.9,dash:[6,8]});arrow(192,500,192,548,DIM,{a:g*.9,lw:3});txt('あとで、向きが逆になる',145,650,17,DIM,{w:700,a:g});txt('いまは、回される側',640,612,36,GOLD,{w:900,a:seg(u,5.6,6.4),glow:GOLD,blur:16});
  gs_track(1,seg(u,.5,1))},'road');
cap(.5,5.2,'起動の最初の力は、電気だ。起動装置が、発電機に電気を送る。');cap(5.5,9,'発電機はモーターに変わり、軸を回しはじめる。');cap(9.1,11.8,'電気をつくる機械が、いまは回される側だ。');ev(1,'start');ev(3.3,'ok');ev(9.3,'tick');

// 5 空気でガスを追い出す（パージ）
scene(11,'空気を通して、残ったガスを追い出す',TAGG,(u,d,t)=>{bgPlant(t);
  const W_=[];for(let i=0;i<14;i++){const xs=560+rnd(i+20)*370,sp=100+rnd(i+40)*50,px=xs+Math.max(0,u-2)*sp,yy=CY+(rnd(i+60)*2-1)*Math.min(rad(Math.min(px,1030))*.7,70),al=seg(u,.6,1.2)*(1-seg(px,1010,1090));W_.push([px,yy,al,i])}
  gt(t,{spin:.55+.2*seg(u,0,3),fire:0,flow:1.1,arrows:true});
  let left=0;W_.forEach(w=>{if(w[2]<=.02)return;if(w[0]<1010)left++;circ(w[0],w[1],19,'#E8C547',{a:w[2]*.55,glow:'#E8C547',blur:14});circ(w[0],w[1],19,'#E8C547',{stroke:1,lw:2,a:w[2]*.9})});
  const an=seg(u,.8,1.4),wl=W_.find(w=>w[2]>.5&&w[0]<1000);txt('のこった燃料ガス',760,222,20,'#E8C547',{w:900,a:an*(wl?1:0)});if(wl)arrow(800,236,Math.min(wl[0],900)-8,wl[1]-22,'#E8C547',{a:an*.9});
  // 火花の絵に、×（ガスがあるあいだ）→ ✓
  const ok=left===0&&u>3;gs_spark(630,200,.9,22);if(!ok){line(606,176,654,224,RED,6,{a:.95});circ(630,200,34,RED,{stroke:1,lw:5,a:.95})}else check(676,204,24,GREEN,seg(u,7,7.5));
  if(ok)txt('きれいに入れかわった',640,610,28,GREEN,{w:900,a:seg(u,7.2,7.9),glow:GREEN});
  gs_track(2,seg(u,.5,1))},'road');
cap(.5,5.8,'軸が回りはじめたら、まず空気だけを通す。中に残った燃料ガスを、外へ追い出すためだ。');cap(6.1,10.4,'ガスが残ったまま火をつけると危ない。この追い出しを、パージという。');ev(.6,'whoosh');ev(6.2,'ok');

// 6 点火：炎を確かめる（現場の勘所）
scene(14,'点火 ＝ 火をつけて、全部で炎を確かめる',TAGG,(u,d,t)=>{bgPlant(t);
  const A_=u<7.5,topF=A_?seg(u,2.7,3.2)*(1-seg(u,6.6,7.1)):seg(u,8.7,9.1),botF=A_?0:seg(u,9.2,9.6),lit=topF>.3||botF>.3;
  gt(t,{spin:.6,fire:lit?1:0,fireS:s=>s<0?topF:botF,flow:u>7.4&&u<8.3?1.5:.8,arrows:false,hl:'comb'});
  // 燃料を少しだけ
  for(const[a,b]of[[1.3,2.6],[7.8,8.9]]){const w=win(u,a,b,.2);if(w>0)for(const s of[-1,1])for(let i=0;i<5;i++){const p=((t*1.1+i/5)%1);circ(548+p*50,CY+s*(92+14*(1-p)),3.5,'#ffd27a',{a:w})}}
  // 火花
  gs_spark(588,CY-100,win(u,2.4,3.0,.1),24);gs_spark(588,CY-100,win(u,8.4,9.0,.1),24);
  // 炎の見張り（目）
  const eT=topF>.5?1:0,eB=A_?(u>6.4&&u<7.5?-1:0):(botF>.5?1:0);
  gs_eye(630,205,eT,seg(u,1.6,2.2));gs_eye(630,495,eB,seg(u,1.6,2.2));txt('炎の見張り',690,205,18,GREEN,{al:'left',w:900,a:seg(u,1.8,2.4)});
  // 決まった時間
  const tp=A_?(u<7.4?seg(u,2.4,6.4):0):(u<9.7?seg(u,8.4,9.8):seg(9.7,8.4,9.8)),tc=A_?(u>=6.4?RED:GOLD):(u>=9.7?GREEN:GOLD),ta=seg(u,2,2.6);
  circ(1130,430,46,'#253044',{stroke:1,lw:8,a:ta});if(tp>0){x.save();x.globalAlpha=ta;x.strokeStyle=tc;x.lineWidth=8;x.lineCap='round';x.shadowColor=tc;x.shadowBlur=12;x.beginPath();x.arc(1130,430,46,-1.5708,-1.5708+tp*6.2832);x.stroke();x.restore()}
  txt('決まった時間',1130,500,17,DIM,{w:700,a:ta});
  // いま何をしているか
  const Q=[[2.9,6.3,'全部の燃焼器で、炎を確かめる',GOLD],[6.5,7.5,'1 つでも確認できなければ、すぐ止める',RED],[7.6,8.5,'追い出しからやり直し',TEAL],[9.9,13.6,'すべてで炎を確認。次へ進める',GREEN]];
  Q.forEach(q=>{const a=win(u,q[0],q[1],.25);if(a>0)pill(q[2],640,610,q[3],{a,size:22})});
  gs_track(3,seg(u,.5,1))},'tense');
cap(.5,6.6,'燃料を少しだけ入れ、火花で火をつける。炎の見張りが、全部の燃焼器で炎を確かめる。');cap(6.9,13.2,'決まった時間のうちに確認できなければ、すぐ止めて、追い出しからやり直す。');ev(1.4,'tick');ev(2.4,'big');ev(6.4,'alarm');ev(7.6,'whoosh');ev(8.4,'big');ev(9.7,'ok');

// 7 自分の力で回りはじめる
scene(15,'昇速 ＝ 自分の力で回りはじめる',TAGG,(u,d,t)=>{bgPlant(t);
  const k=seg(u,.8,13),str=1-seg(k,.28,.62),cut=k>=.62,rz=seg(k,.28,.34)*(1-seg(k,.55,.62));
  gt(t,{spin:.3+k*1.1,fire:1,flow:.6+k*.9,arrows:false,genY:262});gs_starter(t,str,cut);
  if(cut){const c=seg(k,.62,.7);ring(140,490,12+60*c,GOLD,(1-c)*.9);txt('切り離し',166,490,20,GOLD,{al:'left',w:900,a:seg(k,.64,.7)})}
  // 圧縮機の乱れ：空気を逃がし、入口の羽根を絞る
  if(rz>0){rr(296,238,266,226,14,{stroke:RED,lw:3,a:rz*(.5+.5*Math.sin(t*9)),dash:[8,8]});
    for(const bx of[430,490])for(let i=0;i<4;i++){const p=((t*.9+i/4+bx*.01)%1),yy=CY-rad(bx)-4-p*46;circ(bx+Math.sin(p*7+bx)*6,yy,6+p*9,'#bfe3ff',{a:rz*(1-p)*.8})}
    txt('空気を逃がす',460,200,18,'#bfe3ff',{w:900,a:rz});
    const cl=seg(k,.28,.36)*(1-seg(k,.55,.62));for(let j=-3;j<=3;j++){const vy=CY+j*34,th=cl*1.15;line(262-Math.sin(th)*20,vy-Math.cos(th)*17,262+Math.sin(th)*20,vy+Math.cos(th)*17,TEAL,5,{a:rz})}
    txt('入口の羽根を絞る',262,216,17,TEAL,{w:900,a:rz})}
  // 回転の道すじ
  const tx=240,tw=720,ty=612;rr(tx,ty-11,tw,22,8,{fill:'#141d2c'});rr(tx,ty+17,tw*.62,8,3,{fill:GREEN,a:.7});rr(tx+tw*.62,ty+17,tw*.38,8,3,{fill:GOLD,a:.85});
  rr(tx+tw*.3,ty-14,tw*.25,28,7,{stroke:RED,lw:2,a:.7,dash:[5,5]});rr(tx,ty-11,Math.max(3,tw*k),22,8,{fill:GOLD,a:.9});
  const mx=tx+tw*k;x.save();x.fillStyle=INK;x.shadowColor=GOLD;x.shadowBlur=10;x.beginPath();x.moveTo(mx,ty-14);x.lineTo(mx-9,ty-30);x.lineTo(mx+9,ty-30);x.closePath();x.fill();x.restore();
  txt('止まっている',tx,ty-36,16,DIM,{al:'left',w:700});txt('空気の流れが乱れやすい',tx+tw*.425,ty-58,17,RED,{w:900,a:seg(u,3.6,4.4)});
  txt('起動装置の助けがいる',tx+tw*.31,ty+50,17,GREEN,{w:900});txt('自分の力で回る',tx+tw*.81,ty+50,17,GOLD,{w:900});
  txt('定格',985,598,26,GOLD,{al:'left',w:900});txt('3,000 rpm（例）',985,628,20,INK,{al:'left',w:700,a:seg(u,2,2.8)});txt('50 Hz の系統につなぐ',985,654,14,DIM,{al:'left',w:700,a:seg(u,2,2.8)});txt('2 極の機械の例',985,672,14,DIM,{al:'left',w:700,a:seg(u,2,2.8)});
  txt('位置は説明用のイメージ',1244,700,14,DIM,{al:'right',w:700,a:.8})},'road');
cap(.5,5.2,'炎がつくと、タービンが力を出しはじめる。回転が上がるほど、起動装置の助けは減る。');cap(5.3,10.2,'途中で、圧縮機の空気が乱れやすい。空気を逃がし、入口の羽根を絞って通り抜ける。');cap(10.4,14.8,'自分の力で回れるようになったら、起動装置を切り離す。そして定格の回転へ。');ev(.8,'up');ev(4.6,'alarm');ev(5,'whoosh');ev(8.6,'ok');ev(12.5,'ding');

// 8 同期：波をそろえて、つなぐ
scene(15,'同期 ＝ 系統と、足並みをそろえる',TAGG,(u,d,t)=>{bgPlant(t);
  const kF=ease(seg(u,1.2,4.4)),kV=ease(seg(u,3.8,6.4)),kP=ease(seg(u,5.4,8.6)),cl=ease(seg(u,9.2,9.7));
  const x0=100,x1=840,cw=395,ph=(1-kF)*t*2.6+(1-kP)*1.7,A=80*(1-.4*(1-kV)),lam=38*(1+.22*(1-kF));
  line(x0,cw,x1,cw,'rgba(147,160,181,.4)',2,{dash:[4,8]});
  curve(px=>cw-80*Math.sin((px-x0)/38-t*3),x0,x1,BLUE,1,4);
  curve(px=>cw-A*Math.sin((px-x0)/lam-t*3+ph),x0,x1,mix(GOLD,GREEN,cl),1,4+2*cl);
  txt('系統の波',x0+8,222,22,BLUE,{al:'left',w:900});txt('発電機の波',x0+150,222,22,mix(GOLD,GREEN,cl),{al:'left',w:900});
  // 3 つのランプ
  const L=[['波の速さ',kF>.97],['波の高さ',kV>.97],['波のタイミング',kP>.97]];
  L.forEach((l,i)=>{const yy=256+i*56;circ(905,yy,13,l[1]?GREEN:'#253044',{glow:l[1]?GREEN:null});circ(905,yy,13,l[1]?GREEN:DIM,{stroke:1,lw:2.5});txt(l[0],932,yy+1,22,l[1]?INK:DIM,{al:'left',w:900});if(l[1])check(905,yy+1,12,'#0b1220')});
  // 遮断器
  const th=-.62*(1-cl);line(950,490,950,548,GREEN,4);line(1170,490,1170,548,BLUE,4);
  line(950,490,950+220*Math.cos(th),490+220*Math.sin(th),cl>.5?GREEN:INK,6,{glow:cl>.5?GREEN:null});circ(950,490,9,INK);circ(1170,490,9,INK);
  txt('遮断器',1060,526,20,DIM,{w:900});
  rr(880,548,140,58,10,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:2.5,glow:cl>.5?GREEN:null});txt('発電機',950,577,22,GREEN,{w:900});
  rr(1100,548,140,58,10,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:2.5});txt('電力系統',1170,577,22,BLUE,{w:900});
  if(cl>=1){const P=[[950,548],[950,490],[1170,490],[1170,548]];for(let i=0;i<5;i++){const p=((t*.6+i/5)%1),q=along(P,p);circ(q[0],q[1],6,GOLD,{glow:GOLD,a:seg(u,9.8,10.6)})}txt('電気が出ていく',1060,456,20,GOLD,{w:900,a:seg(u,10.4,11.2)})}
  if(u>9.2&&u<10)ring(950+110,490,20+(u-9.2)*120,GREEN,1-(u-9.2)/.8);
  gs_track(5,seg(u,.5,1))},'cool');
cap(.4,5,'電力系統につなぐ前に、波をそろえる。車が本線に合流するのに似ている。');cap(5.2,9.4,'波の速さ（周波数）、高さ（電圧）、タイミングを、順に合わせる。');cap(9.6,14.8,'重なった一瞬に、つなぐスイッチ（遮断器）を入れる。ずれたままだと、軸に大きな衝撃が走る。');ev(4.4,'tick');ev(6.4,'tick');ev(8.6,'tick');ev(9.2,'big');ev(10.4,'up');

// 9 負荷を上げる：急がない
function gs_run(tau,hi,lo,rate=.4,r=.2,N=10){const dt=.02,S=Math.floor(tau/dt);let P=0,T=new Array(N).fill(0),hold=0;const ps=[0];
  for(let s=0;s<S;s++){T[0]=P;const n=T.slice();for(let i=1;i<N;i++){const R=i===N-1?T[i]:T[i+1];n[i]=T[i]+r*(T[i-1]+R-2*T[i])}T=n;T[0]=P;const dd=T[0]-T[N-1];if(dd>hi)hold=1;if(dd<lo)hold=0;if(!hold)P=Math.min(1,P+rate*dt);ps.push(P)}
  T[0]=P;return{P,T,d:T[0]-T[N-1],hold,ps,dt}}
scene(15,'負荷を上げる ＝ 急がない',TAGG,(u,d,t)=>{bgPlant(t);
  const HI=.4,fast=u>=11.3,tau=Math.max(0,Math.min(12,(u-1.2)*1.25)),R=gs_run(tau,HI,.2),F=fast?gs_run(Math.min(4,(u-11.3)*1.25),1e9,0):null,B=fast?F:R;
  // 出力の曲線
  const ax=90,ay=570,aw=540,ah=300;axes(ax,ay,aw,ah,'時間','出力',seg(u,.4,1));
  const pts=(RR,col,dash)=>{x.save();x.strokeStyle=col;x.lineWidth=4;x.shadowColor=col;x.shadowBlur=10;x.lineJoin='round';if(dash)x.setLineDash(dash);x.beginPath();for(let i=0;i<RR.ps.length;i+=4){const px=ax+aw*(i*RR.dt/13),py=ay-ah*RR.ps[i];i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();x.restore()};
  if(R.ps.length>1)pts(R,GOLD);if(fast&&F.ps.length>1)pts(F,RED,[10,8]);
  const dx=ax+aw*(R.ps.length*.02/13),dy=ay-ah*R.P;if(!fast){circ(dx,dy,8,'#fff',{glow:GOLD});if(R.hold&&u>2)txt('待つ',dx+6,dy-30,26,TEAL,{w:900,glow:TEAL,blur:12})}
  if(fast){txt('急ぐと',250,300,26,RED,{al:'left',w:900,a:seg(u,11.3,11.9)})}
  // 厚い金属
  const bx=700,by=290,bw=400,bh=190,N=10;txt(fast?'急いだ場合':'蒸気の側の、厚い金属',bx+bw/2,252,fast?24:21,fast?RED:INK,{w:900,a:seg(u,.6,1.2)});
  for(let i=0;i<N;i++){const T=B.T[i];rr(bx+i*(bw/N),by,bw/N+1,bh,0,{fill:mix('#2f5f9e','#ff7a3c',clamp(T)),a:seg(u,.4,1)})}
  rr(bx,by,bw,bh,6,{stroke:INK,lw:2.5,a:seg(u,.4,1)});
  arrow(640,by+bh/2,694,by+bh/2,GOLD,{lw:5,h:14,a:seg(u,.6,1.2)});txt('熱',652,by+bh/2-28,22,GOLD,{w:900,a:seg(u,.6,1.2)});
  txt('外',bx+20,by+bh+22,18,DIM,{w:900,a:seg(u,.8,1.4)});txt('内',bx+bw-20,by+bh+22,18,DIM,{w:900,a:seg(u,.8,1.4)});
  // 内と外の差（メーター）
  const mxx=1150,mh=190;rr(mxx,by,28,mh,6,{stroke:DIM,lw:2.5,a:seg(u,.6,1.2)});const dd=clamp(B.d),over=B.d>HI*1.02,mc=over?RED:B.d>HI*.8?GOLD:GREEN;rr(mxx+2,by+mh-mh*dd,24,mh*dd,4,{fill:mc,a:.95,glow:over?RED:null});
  const ly=by+mh-mh*HI;line(mxx-10,ly,mxx+38,ly,RED,3,{a:seg(u,.8,1.4)});txt('ここまで',mxx+38,ly,15,RED,{al:'left',w:900,a:seg(u,.8,1.4)});txt('内と外の差',mxx+14,by+mh+22,17,INK,{w:900,a:seg(u,.8,1.4)});
  if(over&&fast){for(let k2=0;k2<4;k2++){const yy=by+30+k2*44;line(bx+4,yy,bx+22,yy+14,RED,4,{a:seg(u,12,12.6)});line(bx+22,yy+14,bx+10,yy+26,RED,4,{a:seg(u,12,12.6)})}txt('ひずみ',bx+bw/2,by+bh/2,30,'#fff',{w:900,a:seg(u,12.4,13),glow:RED,blur:16})}
  txt('数字は説明用のイメージ',1244,700,14,DIM,{al:'right',w:700,a:.8});
  gs_track(6,seg(u,.5,1))},'road');
cap(.5,5.2,'つながった発電機が、電気を送り出しはじめる。出力を上げていく。ただし、急がない。');cap(5.5,10.8,'厚い金属は、外から先に温まる。内と外の差が開いたら、出力を待たせて、内側が温まるのを待つ。');cap(10.9,14.9,'急げば電気は早く売れるが、寿命を削る。速さと寿命の取り引きだ。');ev(1.2,'up');ev(4.2,'tick');ev(7,'tick');ev(11.3,'alarm');ev(12.4,'no');

// 10 起動の回数が寿命を数える
function gs_bump(px,py,a,col){if(a<=0)return;x.save();x.globalAlpha=a;x.strokeStyle=col;x.lineWidth=3;x.lineJoin='round';x.beginPath();x.moveTo(px-14,py+8);x.lineTo(px-6,py-10);x.lineTo(px+6,py-10);x.lineTo(px+14,py+8);x.stroke();x.restore()}
scene(12,'起動の回数も、寿命を数える',TAGG,(u,d,t)=>{bgPlant(t);
  const c=seg(u,1.4,10.4),bx=330,bw=760,gold=.7*bw*c,a0=seg(u,.3,1),blk=38,per=.7*bw/9,bh=46;
  rr(330,224,16,16,3,{fill:GOLD,a:a0});txt('運転した時間',354,232,19,GOLD,{al:'left',w:900,a:a0});rr(500,224,16,16,3,{fill:RED,a:a0});txt('起動 1 回ぶんの目盛り（運転の時間に換算）',524,232,19,RED,{al:'left',w:900,a:a0});
  line(bx+bw,266,bx+bw,570,RED,3,{a:a0,dash:[6,6]});txt('点検の目安',bx+bw,256,19,RED,{w:900,a:a0});
  // 1 本の帯：起動のたびに赤い目盛りが 1 つはさまり、そのあいだを運転した時間（金）が埋める
  const row=(y,label,starts,gper)=>{txt(label[0],305,y+bh/2-12,24,INK,{al:'right',w:900,a:a0});txt(label[1],305,y+bh/2+16,16,DIM,{al:'right',w:700,a:a0});rr(bx,y,bw,bh,8,{fill:'#141d2c',a:a0});
    x.save();x.beginPath();x.roundRect(bx,y,bw,bh,8);x.clip();let cur=0,gl=gold;
    for(let i=0;i<starts;i++){rr(bx+cur,y,blk,bh,0,{fill:RED,a:.95});cur+=blk;const g1=Math.min(gl,gper);rr(bx+cur,y,g1+1,bh,0,{fill:GOLD,a:.88});cur+=g1;gl-=g1}
    x.restore();rr(bx,y,bw,bh,8,{stroke:INK,lw:2,a:a0});return cur};
  const rowA=300,rowB=450,nB=c>0?Math.min(9,Math.ceil(c*9)):0;
  row(rowA,['ずっと運転','（起動は 1 回）'],c>0?1:0,.7*bw);const wB=row(rowB,['毎日、起動と停止','（起動がたくさん）'],nB,per);
  for(let i=0;i<9;i++){const px=bx+i*(per+blk)+blk/2;if(px<bx+bw-10)gs_bump(px,rowB-24,win(u,1.4+i,2.4+i,.25),RED)}
  gs_bump(bx+blk/2,rowA-24,win(u,1.4,2.4,.25),RED);
  if(wB>=bw-1){const h=seg(u,9,9.6);ring(bx+bw,rowB+bh/2,20+h*34,RED,(1-h)*.9);pill('点検が、先に来る',bx+bw-130,rowB+bh+48,RED,{a:seg(u,9.2,9.8),size:22})}
  txt('数字は説明用のイメージ',1244,700,14,DIM,{al:'right',w:700,a:.8});
  gs_track(7,seg(u,.5,1))},'bright');
cap(.5,6.2,'高温の部品は、温めて冷やすたびに疲れる。起動の回数も、運転の時間に換算して足す。');cap(6.5,11.6,'太陽光や風力がふえ、毎日起動する運転がふえた。同じ運転時間でも、点検は先に来る。');for(let i=0;i<9;i++)ev(1.4+i,'tick');ev(9.2,'alarm');

// 11 しめ
scene(7,'',TAGG,(u,d,t)=>{endcard(u,t,'回して、追い出して、点火して、合わせる。','起動：止まった軸が、電気を送り出すまで')},'bright');
cap(.8,6.5,'ボタンひとつで始まる起動の裏で、機械は、ひとつずつ関門をくぐっている。');ev(2,'big');
