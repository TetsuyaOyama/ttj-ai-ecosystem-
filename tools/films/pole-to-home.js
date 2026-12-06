const TAGPH=['POLE TO HOME',GOLD];
const PH_GREY='#C9D1DE';
// ---- custom drawing ----
function phFlow(pts,t,col,a=1,n=5,sp=.3,r=4.5,rev=false){if(a<=0)return;for(let i=0;i<n;i++){let p=(t*sp+i/n)%1;if(rev)p=1-p;const q=along(pts,p);circ(q[0],q[1],r,col,{glow:col,blur:10,a})}}
function phWire(x0,y0,x1,y1,sag,n=24){const p=[];for(let i=0;i<=n;i++){const k=i/n;p.push([x0+(x1-x0)*k,y0+(y1-y0)*k+sag*Math.sin(Math.PI*k)])}return p}
function phPole(px,gy,top,a=1){line(px,top,px,gy,'#6b7689',7,{a});line(px-34,top+14,px+34,top+14,'#6b7689',5,{a})}
function phTrans(px,top,a=1){rr(px+6,top+24,54,60,6,{fill:'rgba(8,16,30,.96)',stroke:BLUE,lw:3,a,glow:BLUE,blur:8});txt('変圧器',px+33,top+54,13,INK,{w:900,a})}
function phGround(a=1){rr(0,600,W,120,0,{fill:'#05080f',a});line(0,600,W,600,'rgba(92,195,199,.45)',2,{a})}
function phHouse(px,gy,w,h,lit,a=1){x.save();x.globalAlpha*=a;x.beginPath();x.moveTo(px,gy);x.lineTo(px,gy-h);x.lineTo(px+w/2,gy-h-70);x.lineTo(px+w,gy-h);x.lineTo(px+w,gy);x.closePath();x.fillStyle='rgba(13,28,51,.95)';x.fill();x.strokeStyle='#4d6a99';x.lineWidth=3;x.stroke();
  [[px+w*.2,gy-h*.55],[px+w*.62,gy-h*.55]].forEach(c=>{if(lit>0){x.shadowColor='#FFD77A';x.shadowBlur=24*lit}x.fillStyle=lit>0?mix('#2a3447','#FFE9B0',lit):'#2a3447';x.fillRect(c[0],c[1],w*.18,h*.28)});x.restore()}
function phTri(x0,x1,y,t,a=1,fl=1,gap=16){const ys=[y-gap,y,y+gap],cs=[RED,PH_GREY,RED];ys.forEach((yy,i)=>{line(x0,yy,x1,yy,cs[i],3.5,{a});if(fl>0)phFlow([[x0,yy],[x1,yy]],t+i*.13,GOLD,a*fl,Math.max(2,Math.round((x1-x0)/(i===1?170:90))),.25,3.5)})}
function phCoil(cx,y0,y1,loops,col,a=1){const h=(y1-y0)/loops,r=h/2;x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=4;x.shadowColor=col;x.shadowBlur=8;x.lineCap='round';x.beginPath();for(let i=0;i<loops;i++){x.arc(cx,y0+h*(i+.5),r,-Math.PI/2,Math.PI/2,true)}x.stroke();x.restore()}
function phDbl(px,y1,y2,col,a=1,lw=4){const m=(y1+y2)/2;arrow(px,m,px,y1+3,col,{a,lw,glow:1});arrow(px,m,px,y2-3,col,{a,lw,glow:1})}
function phGnd(px,py,col=DIM,a=1){line(px,py,px,py+20,col,3,{a});line(px-22,py+20,px+22,py+20,col,3,{a});line(px-14,py+29,px+14,py+29,col,3,{a});line(px-7,py+38,px+7,py+38,col,3,{a})}
function phLoad(px,y1,y2,w,h,label,col,a=1,glow=0){const cy=(y1+y2)/2;line(px,y1,px,cy-h/2,'#6b7689',3,{a});line(px,cy+h/2,px,y2,'#6b7689',3,{a});rr(px-w/2,cy-h/2,w,h,8,{fill:glow>0?mix('#0b1626','#5a1d1d',glow):'#0b1626',stroke:glow>0?mix(col,RED,glow):col,lw:3,a,glow:glow>0?RED:null,blur:18*glow});if(label)txt(label,px,cy,16,INK,{w:900,a})}
function phGauge(px,py,r,v,col,a=1){x.save();x.globalAlpha*=a;circ(px,py,r,'rgba(8,16,30,.95)');circ(px,py,r,col,{stroke:1,lw:3,glow:col,blur:10});x.strokeStyle='rgba(147,160,181,.6)';x.lineWidth=2;x.beginPath();x.arc(px,py,r-10,Math.PI*.8,Math.PI*2.2);x.stroke();const an=Math.PI*.8+Math.PI*1.4*clamp(v);line(px,py,px+Math.cos(an)*(r-14),py+Math.sin(an)*(r-14),col,4);circ(px,py,5,INK);x.restore()}
function phNote(a=1){txt('数字は説明用のイメージ',1244,622,14,DIM,{al:'right',w:700,a})}

// ---- 1 title ----
scene(6,'',TAGPH,(u,d,t)=>{bgPlant(t);phGround();for(let i=0;i<40;i++)circ(rnd(i)*W,rnd(i+50)*300,rnd(i+7)*1.4+.4,'#dfe8ff',{a:(.2+.5*Math.abs(Math.sin(t*1.2+i)))*.6});
  const a=seg(u,.4,1.2);phPole(210,600,330,a);phTrans(210,330,a);
  const ws=[[272,364+0],[272,383],[272,402]],ends=[[900,458],[900,470],[900,482]];
  ws.forEach((s,i)=>{const pts=phWire(s[0],s[1],ends[i][0],ends[i][1],22);path(pts,a,i===1?PH_GREY:RED,4);phFlow(pts,t+i*.1,GOLD,a,6,.2)});
  phHouse(900,600,300,200,.55+.4*Math.abs(Math.sin(t*.6)),a);
  title('電柱から家へ','3本の線が、100 V と 200 V を運ぶ',a,{y:170,size:80,k:'FROM THE POLE TO YOUR HOME'})},'warm');
cap(.8,5.8,'夜の町の電柱から、家の中まで。電気は、3本の線でやってくる。');ev(.6,'ding');ev(3,'tick');

// ---- 2 service drop ----
scene(12,'電柱から、家の軒先へ',TAGPH,(u,d,t)=>{bgPlant(t);phGround();const a=seg(u,.3,1);
  phPole(200,600,170,a);phTrans(200,170,a);
  const S=[[262,205],[262,224],[262,243]],E=[[900,388],[900,400],[900,412]],cs=[RED,PH_GREY,RED];
  const p=ease(seg(u,1.6,4.6));
  S.forEach((s,i)=>{const pts=phWire(s[0],s[1],E[i][0],E[i][1],26);path(pts,p,cs[i],4,{glow:cs[i],blur:8});
    if(p>0){const k=Math.max(2,Math.round(24*p)),sub=pts.slice(0,k+1);phFlow(sub,t+i*.1,GOLD,1,i===1?3:6,.35,4.5)}});
  phHouse(900,600,300,200,seg(u,4.6,5.6),a);
  circ(900,400,24,TEAL,{stroke:1,lw:3,a:seg(u,4.4,5)*(.6+.4*Math.sin(t*4)),glow:TEAL});
  pill('電柱の上の変圧器',380,125,BLUE,{a:seg(u,.8,1.4),size:19});arrow(330,142,266,196,BLUE,{a:seg(u,.8,1.4),lw:3});
  pill('引込線（3本）',560,245,GOLD,{a:seg(u,3,3.7),size:20});
  pill('軒先',820,330,TEAL,{a:seg(u,5,5.6),size:19});
  if(u>8)pill('3本の線で、家へ',640,650,GOLD,{a:seg(u,8,8.7),size:22})},'warm');
cap(.5,5.8,'電柱の上の変圧器から、家の軒先へ。この3本の線を、引込線という。');cap(6.2,11.4,'線の中を、電気の粒が流れて、家に届く。家の明かりが、つく。');ev(1.6,'whoosh');ev(4.6,'click');ev(5.2,'up');ev(8.2,'ok');

// ---- 3 meter and panel ----
scene(12,'メーターと分電盤',TAGPH,(u,d,t)=>{bgPlant(t);phGround();
  const a0=seg(u,.3,1);phPole(90,600,300,a0);phTrans(90,300,a0);
  const w1=seg(u,.6,1.6);phTri(110,400,360,t,a0,w1);
  const ak=seg(u,2,2.6);circ(250,360,30,TEAL,{stroke:1,lw:3,a:ak*(.6+.4*Math.sin(t*4)),glow:TEAL});pill('軒先',250,425,TEAL,{a:ak,size:18});
  const am=seg(u,3.2,3.9);if(am>0){phTri(520,600,360,t,am);rr(400,300,120,120,12,{fill:'rgba(8,16,30,.96)',stroke:TEAL,lw:3,a:am,glow:TEAL,blur:10});circ(460,345,26,'rgba(8,16,30,.9)',{a:am});circ(460,345,26,TEAL,{stroke:1,lw:2.5,a:am});const an=-1.2+t*1.5;line(460,345,460+Math.cos(an)*18,345+Math.sin(an)*18,GOLD,3,{a:am});txt('メーター',460,396,18,INK,{w:900,a:am})}
  const ap=seg(u,4.8,5.5);if(ap>0){rr(600,250,140,220,12,{fill:'rgba(8,16,30,.96)',stroke:BLUE,lw:3,a:ap,glow:BLUE,blur:10});txt('分電盤',670,280,20,INK,{w:900,a:ap});for(let i=0;i<4;i++)rr(626,306+i*38,88,26,5,{fill:'#12213a',stroke:'#4d6a99',lw:2,a:ap});}
  const ab=seg(u,6,6.8);[300,360,420].forEach((yy,i)=>{const pts=[[740,yy],[1010,yy]];line(740,yy,1010,yy,'#4d6a99',3,{a:ab});phFlow(pts,t+i*.2,GOLD,ab,3,.25,3.5);const lit=seg(u,6.8+i*.3,7.4+i*.3);circ(1060,yy,22,lit>0?mix('#3a4150','#FFE9B0',lit):'#3a4150',{a:ab,glow:lit>0?'#FFD77A':null,blur:22});circ(1060,yy,22,'rgba(147,160,181,.8)',{stroke:1,lw:2.5,a:ab})});
  txt('家の中へ',1150,360,18,DIM,{w:700,a:ab});
  const bl=seg(u,7.6,8.4);line(560,190,560,620,TEAL,3,{a:bl,dash:[8,10]});
  const br=seg(u,8.6,9.4);line(70,175,540,175,GOLD,3,{a:br});line(70,165,70,185,GOLD,3,{a:br});line(540,165,540,185,GOLD,3,{a:br});pill('送配電の事業者の設備',305,135,GOLD,{a:br,size:20});
  line(580,175,1220,175,GREEN,3,{a:br});line(580,165,580,185,GREEN,3,{a:br});line(1220,165,1220,185,GREEN,3,{a:br});pill('家の設備',900,135,GREEN,{a:br,size:20});
  pill('設備の境目',560,640,TEAL,{a:bl,size:19});
  if(u>9.6){pill('引込線・メーター',305,560,GOLD,{a:seg(u,9.6,10.2),size:18});pill('分電盤から先',900,560,GREEN,{a:seg(u,9.6,10.2),size:18})}},'warm');
cap(.5,6.6,'軒先から、メーター、そして分電盤へ。メーターは、使った電気を測る箱だ。');cap(7,11.6,'引込線とメーターは、送配電の事業者の設備。その先は、家の設備だ。');ev(1.2,'tick');ev(3.4,'click');ev(5,'click');ev(7.8,'ping');ev(8.8,'ok');

// ---- 4 what the 3 wires are ----
scene(11,'3本の線の正体',TAGPH,(u,d,t)=>{bgPlant(t);const cx=300,Y=[170,360,550],a=seg(u,.3,1);
  phCoil(cx,Y[0],Y[2],6,BLUE,a);pill('変圧器の中の巻線',250,110,BLUE,{a:seg(u,.5,1.1),size:19});
  const cs=[RED,PH_GREY,RED];Y.forEach((yy,i)=>{const w=seg(u,1.2+i*.3,2.2+i*.3);line(cx,yy,cx+(840-cx)*w,yy,cs[i],5,{glow:cs[i],blur:8});if(w>.99)phFlow([[cx,yy],[840,yy]],t+i*.17,GOLD,1,i===1?2:5,.22,4);circ(cx,yy,8,cs[i],{glow:cs[i]})});
  const tag=[['端',170],['真ん中',360],['端',550]];tag.forEach((g,i)=>pill(g[0],g[0]==='真ん中'?190:210,g[1],cs[i]===PH_GREY?PH_GREY:GOLD,{a:seg(u,1.4+i*.3,2+i*.3),size:18}));
  [0,1,2].forEach(i=>{const k=seg(u,3.6+i*.9,4.2+i*.9)*(1-seg(u,6.4,6.8));if(k>0)ring(cx,Y[i],24,GOLD,k*(.6+.4*Math.sin(t*6)),3)});
  const nm=[['電圧側の線',RED],['中性線',PH_GREY],['電圧側の線',RED]];nm.forEach((n,i)=>txt(n[0],900,Y[i],i===1?30:24,n[1],{al:'left',w:900,a:seg(u,6.4+i*.3,7+i*.3)}));
  if(u>7.8){const k=seg(u,7.8,8.5);pill('真ん中の線が、中性線',900,425,PH_GREY,{a:k,size:21});line(870,380,870,420,PH_GREY,2,{a:k,dash:[4,6]})}},'warm');
cap(.5,5.6,'変圧器の中には、線を巻いたコイルがある。その両端と真ん中から、線を出す。');cap(6,10.4,'出てくるのが3本の線。真ん中の線が、中性線だ。両端の2本は、電圧側の線。');ev(1.4,'tick');ev(3.8,'ping');ev(5.6,'ping');ev(7,'ok');

// ---- 5 voltages ----
scene(12,'電圧の取り方',TAGPH,(u,d,t)=>{bgPlant(t);const cx=250,Y=[170,360,550],cs=[RED,PH_GREY,RED];
  phCoil(cx,Y[0],Y[2],6,BLUE);
  const k1=seg(u,1.5,2.2),k2=seg(u,4.2,4.9),k3=seg(u,7,7.7);
  Y.forEach((yy,i)=>{let hi=false;if(u<4.2)hi=(i<2);else if(u<7)hi=(i>0);else hi=(i!==1);const aa=u<1.5?1:(hi?1:.4);line(cx,yy,900,yy,cs[i],5,{a:aa,glow:hi&&u>=1.5?cs[i]:null,blur:10});phFlow([[cx,yy],[900,yy]],t+i*.17,GOLD,aa,i===1?2:6,.22,4);circ(cx,yy,8,cs[i],{glow:cs[i]})});
  txt('中性線',930,Y[1],22,PH_GREY,{al:'left',w:900});
  if(k1>0){const a=u<4.2?k1:.35;phDbl(520,Y[0],Y[1],GOLD,a);pill('100 V',520,265,GOLD,{a:k1,size:26,fill:'rgba(6,12,24,.96)'})}
  if(k2>0){const a=u<7?k2:.35;phDbl(520,Y[1],Y[2],GOLD,a);pill('100 V',520,455,GOLD,{a:k2,size:26,fill:'rgba(6,12,24,.96)'})}
  if(k3>0){phDbl(740,Y[0],Y[2],TEAL,k3,5);pill('200 V',740,Y[1],TEAL,{a:k3,size:30,fill:'rgba(6,12,24,.96)'});txt('端と端',740,Y[1]+46,18,TEAL,{w:900,a:k3})}
  if(u>9.4)pill('3本の線で、100 V と 200 V の両方',640,640,GOLD,{a:seg(u,9.4,10.1),size:21})},'bright');
cap(.5,6.6,'端と真ん中の間が、100 V。もう一方の端と真ん中の間も、100 V。');cap(7,11.6,'端と端の間は、200 V。100 V の機器も、200 V の機器も使える。');ev(1.6,'ping');ev(4.3,'ping');ev(7.1,'big');ev(9.6,'ok');

// ---- 6 neutral is grounded ----
scene(11,'中性線は、大地につながっている',TAGPH,(u,d,t)=>{bgPlant(t);const cx=260,Y=[190,330,470],cs=[RED,PH_GREY,RED];
  line(0,610,W,610,'rgba(92,195,199,.55)',2,{a:seg(u,.3,.9)});for(let i=0;i<44;i++)line(10+i*30,610,-2+i*30,622,'rgba(92,195,199,.25)',2,{a:seg(u,.3,.9)});txt('大地',1200,640,17,TEAL,{w:700,a:seg(u,.3,.9)});
  phCoil(cx,Y[0]-20,Y[2]+20,6,BLUE);
  line(cx,Y[0],820,Y[0],RED,5);line(cx,Y[1],820,Y[1],PH_GREY,5);
  line(cx,Y[2],318,Y[2],RED,5);x.save();x.strokeStyle=RED;x.lineWidth=5;x.lineCap='round';x.beginPath();x.arc(330,Y[2],12,Math.PI,0);x.stroke();x.restore();line(342,Y[2],820,Y[2],RED,5);
  Y.forEach((yy,i)=>{circ(cx,yy,8,cs[i]);phFlow([[cx,yy],[820,yy]],t+i*.17,GOLD,1,i===1?2:5,.22,4)});
  const g=seg(u,1.8,3);line(330,Y[1],330,Y[1]+(600-Y[1])*g,GREEN,5,{glow:GREEN,blur:8});if(g>.99){rr(300,606,60,4,2,{fill:GREEN});circ(330,Y[1],7,GREEN,{glow:GREEN})}
  const pg=seg(u,3,3.7);pill('変圧器の側で、大地につなぐ',560,545,GREEN,{a:pg*(1-seg(u,8,8.4)),size:20});
  if(g>.99&&u<7.4)for(let i=0;i<2;i++){const q=along([[330,Y[1]],[330,600]],((t*.5)+i/2)%1);circ(q[0],q[1],3.5,GOLD,{glow:GOLD,a:pg*.7})}
  const nm=[['電圧側の線','大地に対して 100 V',RED,GOLD],['中性線','大地とほぼ同じ',PH_GREY,PH_GREY],['電圧側の線','大地に対して 100 V',RED,GOLD]];
  nm.forEach((n,i)=>{const a=seg(u,(i===1?3.8:5.6+(i?.6:0)),(i===1?4.5:6.3+(i?.6:0)));txt(n[0],860,Y[i]-16,22,n[2],{al:'left',w:900,a});txt(n[1],860,Y[i]+16,19,n[3],{al:'left',w:700,a})});
  if(u>8.4)banner('だから、2本の電圧側の線は、大地に対して 100 V',GOLD,seg(u,8.4,9.1),570,25)},'warm');
cap(.5,5.6,'真ん中の中性線は、変圧器の側で、大地につないである。');cap(6,10.4,'中性線は大地とほぼ同じ。だから、残りの2本が、大地に対して100 Vを持つ。');ev(2,'click');ev(3.2,'ok');ev(5.8,'ping');ev(8.6,'ding');

// ---- 7 balance ----
scene(11,'つり合い',TAGPH,(u,d,t)=>{bgPlant(t);const Y=[190,350,510],cs=[RED,PH_GREY,RED];
  const a=seg(u,.3,1);
  Y.forEach((yy,i)=>line(150,yy,1100,yy,cs[i],5,{a}));
  [380,600].forEach((bx,i)=>{const ka=seg(u,1+i*.4,1.6+i*.4);phFlow([[bx,Y[0]],[bx,Y[1]]],t+i*.3,GOLD,ka,2,.6,3.5);phFlow([[bx,Y[1]],[bx,Y[2]]],t+i*.3,GOLD,ka,2,.6,3.5)});
  phFlow([[150,Y[0]],[600,Y[0]]],t,GOLD,seg(u,1,1.6),6,.25,4);phFlow([[600,Y[2]],[150,Y[2]]],t,GOLD,seg(u,1,1.6),6,.25,4);
  phFlow([[150,Y[1]],[400,Y[1]]],t,GOLD,seg(u,3,3.6),1,.15,3.5);
  [380,600].forEach((bx,i)=>{const ka=seg(u,1+i*.4,1.6+i*.4);[[Y[0],Y[1]],[Y[1],Y[2]]].forEach(p=>{const cy=(p[0]+p[1])/2;rr(bx-52,cy-36,104,72,8,{fill:'#0b1626',stroke:BLUE,lw:3,a:ka});txt('100 V',bx,cy-10,18,INK,{w:900,a:ka});txt('の機器',bx,cy+14,16,INK,{w:700,a:ka})})});
  txt('上の側',250,270,21,GOLD,{w:900,a:seg(u,2,2.6)});txt('下の側',250,430,21,GOLD,{w:900,a:seg(u,2,2.6)});
  txt('電圧側の線',1110,Y[0],20,RED,{al:'left',w:900,a:seg(u,2.4,3)});txt('中性線',1110,Y[1],20,PH_GREY,{al:'left',w:900,a:seg(u,2.4,3)});txt('電圧側の線',1110,Y[2],20,RED,{al:'left',w:900,a:seg(u,2.4,3)});
  if(u>4.4){const k=seg(u,4.4,5.1);pill('上の側と下の側が、同じくらい',860,270,GREEN,{a:k,size:20})}
  if(u>6){const k=seg(u,6,6.7);arrow(860,405,860,358,PH_GREY,{a:k,lw:3});pill('中性線：粒が少ない',860,430,PH_GREY,{a:k,size:19,fill:'rgba(6,12,24,.96)'})}
  if(u>8.2)banner('つり合っていれば、中性線の流れは小さい',GREEN,seg(u,8.2,8.9),620,25)},'bright');
cap(.5,5.8,'100 Vの機器を、上の側と下の側に振り分けて、つり合わせる。');cap(6.2,10.4,'つり合っていれば、中性線に流れる電流は、小さい。');ev(1.2,'tick');ev(1.8,'tick');ev(4.6,'ok');ev(6.2,'ping');

// ---- 8 neutral breaks ----
scene(12,'中性線が、切れたら',TAGPH,(u,d,t)=>{bgPlant(t);const Y=[190,350,510],cs=[RED,PH_GREY,RED];
  const br=seg(u,2.4,2.8),k=ease(seg(u,2.8,5));
  line(150,Y[0],640,Y[0],RED,5);line(150,Y[2],640,Y[2],RED,5);
  line(150,Y[1],230,Y[1],PH_GREY,5);line(300,Y[1],640,Y[1],PH_GREY,5);
  if(br<1){line(230,Y[1],300,Y[1],PH_GREY,5,{a:1-br})}
  phGnd(190,Y[1]);
  txt('電圧側の線',120,Y[0]-30,17,RED,{w:900,al:'left'});txt('中性線',120,Y[1]-30,17,PH_GREY,{w:900,al:'left'});
  const on=u<2.6?1:0.0;
  phFlow([[150,Y[0]],[330,Y[0]]],t,GOLD,1,3,.25,4);phFlow([[330,Y[0]],[470,Y[0]]],t+.2,GOLD,1,2,.25,4);
  phFlow([[330,Y[0]],[330,Y[1]]],t,GOLD,1,2,.6,3.5);phFlow([[470,Y[0]],[470,Y[1]]],t,GOLD,1,2,.6,3.5);
  phFlow([[400,Y[1]],[400,Y[2]]],t,GOLD,1,3,.5,3.5);phFlow([[400,Y[2]],[150,Y[2]]],t,GOLD,1,5,.25,4);
  if(u<2.8)phFlow([[300,Y[1]],[230,Y[1]],[150,Y[1]]],t,GOLD,1-br,1,.25,3.5);
  phLoad(330,Y[0],Y[1],104,76,'重い',BLUE);phLoad(470,Y[0],Y[1],104,76,'重い',BLUE);
  phLoad(400,Y[1],Y[2],104,76,'軽い',BLUE,1,k);
  if(br>0){const c=br;line(250,Y[1]-26,280,Y[1]+26,RED,5,{a:c,glow:RED});line(280,Y[1]-26,250,Y[1]+26,RED,5,{a:c,glow:RED});pill('中性線が切れた',225,Y[1]+70,RED,{a:c,size:19})}
  const vh=.5-.22*k,vl=.5+.38*k;phGauge(880,250,76,vh,GREEN);phGauge(1080,250,76,vl,mix('#8FD3A6','#F0756A',k));
  txt('重い側の電圧',880,356,19,INK,{w:900});txt('軽い側の電圧',1080,356,19,INK,{w:900});
  if(k>.3)arrow(1080,152,1080,128,RED,{a:seg(u,3.6,4.4),lw:4,glow:1});
  if(u>5.6){const a=seg(u,5.6,6.3);pill('2つの側が直列になり、200 V を分け合う',1000,450,GOLD,{a,size:19});}
  if(u>7.6){const a=seg(u,7.6,8.3);pill('軽い側に、高い電圧がかかる',1000,520,RED,{a,size:21})}
  if(u>9.6)txt('機器がこわれることがある',1000,580,22,RED,{w:900,a:seg(u,9.6,10.3)});
  phNote(seg(u,2.8,3.4))},'tense');
cap(.5,6.4,'もし中性線が切れたら。100 Vの2つの側が、直列になって、200 Vを分け合う。');cap(6.8,11.6,'軽い側に高い電圧がかかり、機器がこわれることがある。中性線は、要だ。');ev(2.4,'click');ev(2.5,'buzz');ev(4.2,'alarm');ev(7.6,'no');

// ---- 9 smart meter ----
scene(10,'メーターは、30分ごとに送る',TAGPH,(u,d,t)=>{bgPlant(t);phGround();const a=seg(u,.3,1);
  phHouse(70,600,260,190,.9*a,a);rr(350,430,72,92,8,{fill:'rgba(8,16,30,.96)',stroke:TEAL,lw:3,a,glow:TEAL,blur:10});circ(386,462,16,'rgba(8,16,30,.9)',{a});circ(386,462,16,TEAL,{stroke:1,lw:2,a});txt('メーター',386,548,17,INK,{w:900,a});
  const b=seg(u,.8,1.4);rr(880,100,300,100,14,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:3,a:b,glow:GOLD,blur:10});txt('送配電の事業者',1030,150,24,INK,{w:900,a:b});
  axes(560,600,600,260,'時間 →','使用量',seg(u,.8,1.4));
  const P=[[425,455],[520,300],[880,150]];
  for(let i=0;i<6;i++){const t0=1.6+i*1.25,k=seg(u,t0,t0+.5);const h=60+rnd(i*3+2)*150;if(k>0)rr(590+i*90,600-h*k,56,h*k,6,{fill:'rgba(217,184,74,.55)',stroke:GOLD,lw:2});
    const r=seg(u,t0,t0+1.1);if(r>0&&r<1)ring(386,462,22+r*70,TEAL,(1-r)*.9,3);packet(P,seg(u,t0+.1,t0+1.1),'',GOLD)}
  if(u>2.2)pill('30分ごと',830,640,TEAL,{a:seg(u,2.2,2.8),size:19});
  if(u>8)pill('使用量が、事業者へ届く',640,60,GOLD,{a:seg(u,8,8.7),size:20})},'cool');
cap(.5,5.4,'今のメーターは、通信の機能を持つ。30分ごとの使用量を、記録して送る。');cap(5.8,9.6,'小さな電波にのせて、使用量を送配電の事業者へ届ける。');ev(1.6,'blip');ev(2.9,'blip');ev(4.2,'blip');ev(6.7,'blip');

// ---- 10 end ----
scene(7,'',TAGPH,(u,d,t)=>{endcard(u,t,'3本の線で、100 V と 200 V。','真ん中の線が、要。')},'bright');
cap(.8,6.5,'3本の線で、100と200。真ん中の線が、要。家の明かりは、この組み合わせで届いている。');ev(2,'big');
