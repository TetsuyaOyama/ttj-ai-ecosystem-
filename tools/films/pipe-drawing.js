// pipe-drawing：図面を読む・現場を測る（配管溶接 第3章）
const PD_TAG=['図面を読む・現場を測る',GOLD];
const PD_PIPE='#c9d3e6',PD_DARK='#0f1b2e',PD_BG='rgba(8,16,30,.95)';
// ---- 同じ配管の「立体の経路」（アイソメ図とスプール図で使う）----
const PD_IP=(()=>{const s=84,f=(a,b,c)=>[(a+b)*.866*s,(a-b)*.5*s-c*s+230];return[f(0,0,0),f(2,0,0),f(2,0,2),f(2,3,2),f(2,3,0),f(4,3,0)]})();
function pdPoly(pts,col,lw,a){x.save();x.globalAlpha*=a;x.beginPath();pts.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();x.fillStyle=PD_BG;x.fill();x.strokeStyle=col;x.lineWidth=lw;x.lineJoin='round';x.stroke();x.restore()}
// 配管計装線図：機器・弁・計器・制御装置の「つながり」だけを描く（長さは描かない）
function pdPID(ox,oy,k,p,a,la){x.save();x.translate(ox,oy);x.scale(k,k);const m=k<1?2.3:1,c=BLUE,dd=[8*m,6*m];
  path([[120,200],[700,200]],seg(p,0,.35),PD_PIPE,5*m,{a});
  path([[600,124],[600,200]],seg(p,.6,.7),PD_PIPE,3*m,{a});
  path([[600,76],[600,26],[520,26]],seg(p,.75,.88),TEAL,3*m,{a,dash:dd});
  path([[300,26],[230,26],[230,172]],seg(p,.85,1),TEAL,3*m,{a,dash:dd});
  rr(0,110,120,180,12,{fill:PD_BG,stroke:c,lw:3*m,a:a*seg(p,0,.1)});
  const av=a*seg(p,.3,.42);pdPoly([[200,178],[230,200],[200,222]],c,3*m,av);pdPoly([[260,178],[230,200],[260,222]],c,3*m,av);
  const ap=a*seg(p,.42,.55);circ(400,200,34,PD_BG,{a:ap});circ(400,200,34,c,{stroke:1,lw:3*m,a:ap});pdPoly([[386,182],[386,218],[420,200]],c,2.5*m,ap);
  rr(700,120,160,160,12,{fill:PD_BG,stroke:c,lw:3*m,a:a*seg(p,.3,.4)});
  const ai=a*seg(p,.55,.7);circ(600,100,24,PD_BG,{a:ai});circ(600,100,24,TEAL,{stroke:1,lw:3*m,a:ai});
  rr(300,0,220,52,10,{fill:PD_BG,stroke:TEAL,lw:3*m,a:a*seg(p,.7,.8)});
  if(la>0){const b=a*la;txt('タンク',60,200,22,INK,{w:700,a:b});txt('弁',230,250,22,INK,{w:700,a:b});txt('ポンプ',400,262,22,INK,{w:700,a:b});txt('機器',780,200,22,INK,{w:700,a:b});txt('計器',638,100,22,TEAL,{al:'left',w:700,a:b});txt('制御装置',410,27,22,TEAL,{w:700,a:b})}
  x.restore()}
// アイソメ図：1 本の配管を斜めから立体的に描く。長さを A〜E の寸法線で示す
function pdDim(P,i,col,a,m){const A=P[i],B=P[i+1],dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,sg=[1,-1,1,1,1][i],nx=-uy*sg,ny=ux*sg,o=34,
  a1=[A[0]+nx*o,A[1]+ny*o],b1=[B[0]+nx*o,B[1]+ny*o];
  line(A[0]+nx*10,A[1]+ny*10,a1[0]+nx*6,a1[1]+ny*6,col,1.6*m,{a:a*.8});line(B[0]+nx*10,B[1]+ny*10,b1[0]+nx*6,b1[1]+ny*6,col,1.6*m,{a:a*.8});
  line(a1[0],a1[1],b1[0],b1[1],col,2.2*m,{a});const mx=(a1[0]+b1[0])/2,my=(a1[1]+b1[1])/2;circ(mx,my,14,PD_BG,{a});txt('ABCDE'[i],mx,my+1,19,col,{w:900,a})}
function pdISO(ox,oy,k,p,a,o={}){x.save();x.translate(ox,oy);x.scale(k,k);const m=k<1?1.8:1,P=PD_IP;
  path(P,p,PD_PIPE,15*m,{a});path(P,p,PD_DARK,9*m,{a});
  for(const i of[0,5])if(p>(i?.97:.01))ring(P[i][0],P[i][1],11,PD_PIPE,a,3*m);
  if(o.turn)for(let i=1;i<=4;i++)ring(P[i][0],P[i][1],17,GOLD,a*o.turn,3.5*m);
  if(o.dim)for(let i=0;i<5;i++)pdDim(P,i,i===o.hl?GOLD:TEAL,a*o.dim*(o.hl==null||i===o.hl?1:.7),m);
  x.restore()}
// スプール図：1 つのかたまり（スプール）に、管の番号と溶接点の番号を付ける
function pdSPOOL(ox,oy,k,p,a,o={}){x.save();x.translate(ox,oy);x.scale(k,k);const m=k<1?1.8:1,P=PD_IP;
  path(P,p,PD_PIPE,15*m,{a});path(P,p,PD_DARK,9*m,{a});
  for(const i of[0,5])if(p>(i?.97:.01))ring(P[i][0],P[i][1],11,PD_PIPE,a,3*m);
  if(o.box){rr(-34,-2,584,338,18,{stroke:GOLD,lw:3*m,dash:[12*m,8*m],a:a*o.box});if(o.name)txt('スプール',-22,-22,22,GOLD,{al:'left',w:900,a:a*o.box})}
  if(o.num)for(let i=0;i<5;i++){const A=P[i],B=P[i+1],mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2,sg=[1,-1,1,1,1][i],dx=B[0]-A[0],dy=B[1]-A[1],L=Math.hypot(dx,dy),nx=-dy/L*sg,ny=dx/L*sg,qx=mx+nx*36,qy=my+ny*36,q=a*o.num*seg(o.num,.2+i*.12,.4+i*.12);
    line(mx,my,qx,qy,TEAL,2*m,{a:q*.7});circ(qx,qy,17,PD_BG,{a:q});circ(qx,qy,17,TEAL,{stroke:1,lw:2.5*m,a:q});txt(String(i+1),qx,qy+1,20,TEAL,{w:900,a:q})}
  if(o.weld)for(let i=1;i<=4;i++){const q=a*o.weld*seg(o.weld,(i-1)*.2,(i-1)*.2+.3),sx=P[i][0],sy=P[i][1];pdPoly([[sx,sy-16],[sx+16,sy],[sx,sy+16],[sx-16,sy]],GOLD,3*m,q);
    const wo=[[34,8],[-34,-2],[36,6],[-34,6]][i-1];txt('W'+i,sx+wo[0],sy+wo[1],19,GOLD,{w:900,a:q})}
  x.restore()}
function pdBadge(s,a){pill(s,1090,84,GOLD,{a,size:16})}
function pdNote(s,a){txt(s,1240,630,14,DIM,{al:'right',w:700,a})}
function pdList(px,py,w,h,gap,items,u,t0,st,col){items.forEach((s,i)=>{const a=out(seg(u,t0+i*st,t0+i*st+.6));card(px,py+i*(h+gap),w,h,col,a,0);txt(s,px+24,py+i*(h+gap)+h/2,19,INK,{al:'left',w:700,a})})}

// 1 題
scene(6,'',PD_TAG,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);title('図面を読む・現場を測る','同じ配管を、3 通りに描く',a,{y:130,size:72});pdISO(380,290,1,seg(u,1.2,4.5),a*.9)},'warm');
cap(.8,5.6,'配管の図面は、目的ごとに違う。同じ配管を、3通りに描いて見比べよう。');ev(.6,'ding');

// 2 P&ID
scene(13,'配管計装線図（P&ID）',['P&ID',BLUE],(u,d,t)=>{bgPlant(t);txt('配管計装線図（P&ID）',640,84,30,BLUE,{w:900,a:seg(u,.3,.9),glow:BLUE});
  pdPID(200,140,1,seg(u,.8,6),1,seg(u,5.6,6.4));txt('例の配管の、模式図',200,462,14,DIM,{al:'left',a:seg(u,6,6.6)});
  pill('機器・配管の系統・バルブ・計器と制御装置の、つながりを表す',640,508,BLUE,{a:seg(u,6.6,7.2),size:18});
  pill('継手の仕様、勾配、断熱材なども表す',640,556,TEAL,{a:seg(u,8.6,9.2),size:18});
  pill('設計の段階で、全体を決め、運転や保守の手順を考える',640,604,GOLD,{a:seg(u,10.4,11),size:18})},'cool');
cap(.5,6.2,'配管計装線図、P&ID。機器、配管の系統、バルブ、計器と制御装置のつながりを表す図だ。');cap(6.6,12.5,'継手の仕様や勾配、断熱材も表す。設計の段階で全体を決め、運転や保守の手順を考えるのに使う。');ev(.8,'tick');ev(6.6,'ok');

// 3 アイソメ図
scene(12,'アイソメ図',['アイソメ図',TEAL],(u,d,t)=>{bgPlant(t);txt('アイソメ図',640,84,30,TEAL,{w:900,a:seg(u,.3,.9),glow:TEAL});pdBadge('この講座の整理',seg(u,.6,1.2));
  pdISO(110,180,1,seg(u,.8,4.5),1,{turn:seg(u,5.4,6),dim:seg(u,6.4,7.4),hl:u>9.2&&u<11?Math.floor((u-9.2)/.36)%5:null});
  txt('向きの変わり目',290,550,20,GOLD,{w:900,a:seg(u,5.6,6.2)});
  pdList(700,200,520,84,22,['1 本の配管の系統を、斜めから立体的に描く','長さと向きの変わり目が、分かりやすい','拾い出しや、切る長さの確認に使う'],u,2.4,2.4,TEAL)},'cool');
cap(.5,5.6,'アイソメ図は、1本の配管の系統を、立体的に斜めから描いた図だ。');cap(6,11.5,'長さと向きの変わり目が分かりやすい。拾い出しや、切る長さの確認に使う。');ev(.8,'tick');ev(5.6,'ok');ev(7,'blip');

// 4 スプール図
scene(13,'スプール図',['スプール図',GOLD],(u,d,t)=>{bgPlant(t);txt('スプール図',640,84,30,GOLD,{w:900,a:seg(u,.3,.9),glow:GOLD});pdBadge('この講座の整理',seg(u,.6,1.2));
  pdSPOOL(110,150,1,seg(u,.8,3.2),1,{box:seg(u,3.2,4),name:1,num:seg(u,4.4,6.4),weld:seg(u,6.6,8.4)});
  pill('スプール ＝ 工場で組む 1 つのかたまり',360,512,GOLD,{a:seg(u,3.6,4.2),size:18});
  pill('管の番号と、溶接点の番号を扱う',360,560,TEAL,{a:seg(u,5.2,5.8),size:18});
  const a1=seg(u,8.8,9.4),a2=seg(u,10.6,11.2);
  person(830,260,'',TEAL,a1);txt('工場で、管を切り、',830,350,19,INK,{w:700,a:a1});txt('組み、溶接する人',830,378,19,INK,{w:700,a:a1});
  person(1080,260,'',GOLD,a2);txt('検査をする人',1080,350,19,INK,{w:700,a:a2});
  txt('この図を使う人',955,185,20,DIM,{w:700,a:a1});
  pdNote('番号は説明用のイメージ',seg(u,4.4,5))},'road');
cap(.5,6.5,'スプール図は、工場で組む1つのかたまり、スプールごとに配管を描いた図。管の番号と溶接点の番号を扱う。');cap(8.4,12.5,'工場で管を切り、組み、溶接する人と、検査をする人が使う。');ev(.8,'tick');ev(3.4,'ok');ev(6.8,'blip');ev(8.8,'tick');

// 5 並べて比べる
scene(13,'同じ配管を、3 通りに',PD_TAG,(u,d,t)=>{bgPlant(t);
  const C=[[30,BLUE,'P&ID','何が、どうつながるか','系統の図'],[450,TEAL,'アイソメ図','どの向きに、どれだけ','長さと向きの図'],[870,GOLD,'スプール図','どの管を、どこで溶接するか','管の番号と、溶接点の番号']];
  C.forEach((c,i)=>{const a=out(seg(u,.4+i*1.6,1+i*1.6));card(c[0],110,380,420,c[1],a,0);txt(c[2],c[0]+190,150,28,c[1],{w:900,a});txt(c[3],c[0]+190,448,22,INK,{w:900,a:a*seg(u,3.6+i*1.2,4.2+i*1.2)});txt(c[4],c[0]+190,490,17,c[1],{w:700,a:a*seg(u,4.2+i*1.2,4.8+i*1.2)})});
  pdPID(44,235,.4,seg(u,.8,3.5),seg(u,.4,1),0);pdISO(482,205,.62,seg(u,2.4,5),seg(u,2,2.6));pdSPOOL(902,205,.62,seg(u,4,6.4),seg(u,3.6,4.2),{box:seg(u,6.4,7.2),num:seg(u,6.6,7.6),weld:seg(u,7,8)});
  pill('P&ID だけでは、管は切れない。切る長さは、アイソメ図やスプール図で決める',640,594,RED,{a:seg(u,9.2,9.8),size:19});pdNote('番号は説明用のイメージ',seg(u,6.6,7.2))},'road');
cap(.5,6.5,'同じ配管でも、図で見せたいことが違う。系統、長さと向き、管と溶接点の番号。');cap(6.9,12.5,'P&IDだけでは、管は切れない。切る長さは、アイソメ図やスプール図で決める。');ev(.4,'tick');ev(2,'tick');ev(3.6,'tick');ev(9.2,'ok');

// 6 体験記：測る・考える・描く
scene(10,'体験記：測る・考える・描く',['体験記',TEAL],(u,d,t)=>{bgPlant(t);
  rr(110,170,640,290,10,{fill:PD_BG,stroke:DIM,lw:3,a:seg(u,.4,1)});
  rr(130,190,130,64,6,{stroke:INK,lw:2.5,a:seg(u,.6,1.2)});txt('設備',195,222,18,INK,{w:700,a:seg(u,.8,1.4)});
  rr(590,370,130,64,6,{stroke:INK,lw:2.5,a:seg(u,.8,1.4)});txt('設備',655,402,18,INK,{w:700,a:seg(u,.8,1.4)});
  rr(360,290,40,40,4,{fill:'#39445c',stroke:'#8793a8',lw:2.5,a:seg(u,1,1.6)});txt('柱',380,310,18,INK,{w:700,a:seg(u,1.2,1.8)});
  const m1=seg(u,1.8,3.6),m2=seg(u,2.6,4.4),bl=.55+.45*Math.sin(t*6);
  arrow(110,484,110+m1*620,484,TEAL,{a:seg(u,1.8,2.2),lw:3});arrow(780,170,780,170+m2*270,TEAL,{a:seg(u,2.6,3),lw:3});
  if(u>3.6)for(const q of[110,430,750])line(q,474,q,494,TEAL,3,{a:bl});
  const R=[[260,222],[330,222],[330,350],[460,350],[460,402],[590,402]];path(R,seg(u,4.8,6.8),GOLD,6,{glow:GOLD,dash:[14,8]});
  rr(80,130,740,420,10,{stroke:PAPER,lw:4,a:seg(u,7.4,8.2)});rr(610,500,190,40,4,{fill:PD_BG,stroke:PAPER,lw:2.5,a:seg(u,7.6,8.4)});txt('図面',705,520,20,PAPER,{w:900,a:seg(u,7.8,8.4)});
  const S=[['測る','事前に、現場の寸法を',TEAL,1.8],['考える','配管の通り道を、プランにする',GOLD,4.8],['描く','図面にして、残す',PAPER,7.4]];
  S.forEach((s,i)=>{const a=out(seg(u,s[3],s[3]+.6));card(880,150+i*130,330,106,s[2],a,0);txt(String(i+1)+'　'+s[0],900,186+i*130,26,s[2],{al:'left',w:900,a});txt(s[1],900,224+i*130,17,INK,{al:'left',w:700,a})});
  pill('筆者の体験より',640,600,TEAL,{a:seg(u,.8,1.4),size:18})},'warm');
cap(.5,5.6,'筆者の体験では、仕事によっては、事前に現場を測り、プランを考え、図面を作ることもあった。');cap(5.8,9.6,'測る。考える。描く。これは、筆者の体験としての話だ。');ev(1.8,'tick');ev(4.8,'tick');ev(7.4,'ok');

// 7 なぜ測るのか：図面と現場のずれ（技報の事例）
scene(13,'図面と、現場の実際',['事例：ある企業の技報（2016 年）',BLUE],(u,d,t)=>{bgPlant(t);
  txt('プラント設備の据え付けの例',640,80,24,BLUE,{w:900,a:seg(u,.2,.8)});
  const a1=seg(u,.5,1.2),a2=seg(u,1.4,2.1);
  card(60,110,540,450,DIM,a1,0);txt('建物の図面',330,142,24,INK,{w:900,a:a1});
  card(680,110,540,450,BLUE,a2,0);txt('現場の実際',950,142,24,BLUE,{w:900,a:a2});
  for(const [ox,a] of[[90,a1],[710,a2]]){rr(ox,180,150,80,6,{stroke:INK,lw:2.5,a});rr(ox+330,380,150,80,6,{stroke:INK,lw:2.5,a});txt('設備',ox+75,220,18,INK,{w:700,a});txt('設備',ox+405,420,18,INK,{w:700,a})}
  const e=seg(u,3,3.8);rr(920,190,170,100,6,{fill:'rgba(240,117,106,.16)',stroke:RED,lw:3,a:e,glow:RED,dash:[10,6]});txt('設備',1005,240,18,RED,{w:900,a:e});
  pill('図面に、描かれていない',1005,324,RED,{a:e,size:16});
  pill('高い所は、測量も難しい',840,380,DIM,{a:seg(u,5.4,6.2),size:16});
  const sl=out(seg(u,7.4,9)),cx=1130,py=520,L0=700+(sl-1)*420;
  const cut=seg(u,9.4,10),q=seg(u,10.4,11.6);
  if(q<=0)rr(L0,py-11,520,22,5,{fill:PD_DARK,stroke:PD_PIPE,lw:3,a:seg(u,7.2,7.8)});
  else{rr(L0,py-11,cx-L0,22,5,{fill:PD_DARK,stroke:PD_PIPE,lw:3});rr(cx+q*14,py-11+q*30,L0+520-cx,22,5,{fill:PD_DARK,stroke:PD_PIPE,lw:3,a:1-q*.85})}
  if(cut>0){line(cx,py-34,cx,py+34,GOLD,4,{a:cut,dash:[7,5]});if(q<.5)txt('現場で切る',cx-6,py-50,17,GOLD,{w:900,a:cut})}
  pill('長めの配管を運び込み、現場で切って溶接していた（現合）',640,600,GOLD,{a:seg(u,9.6,10.2),size:18})},'tense');
cap(.5,6.6,'建物の図面と現場の実際が、合わないことがある。ある技報の例では、図面に一部の設備が描かれていなかった。');cap(6.8,12.6,'高い所は測量も難しい。そこで長めの配管を運び込み、現場で切って溶接していた。');ev(3,'no');ev(7.4,'whoosh');ev(9.4,'thud');

// 8 3D スキャナで測る
const PD_SC=[460,320],PD_PTS=(()=>{const P=[];const add=(px,py)=>{const dx=px-PD_SC[0],dy=py-PD_SC[1];P.push([px,py,Math.atan2(dy,dx)])};
  for(let px=366;px<=1174;px+=11){add(px,140);add(px,500)}for(let py=146;py<=494;py+=11){add(360,py);if(py<276||py>370)add(1180,py)}
  for(let i=0;i<14;i++){add(778+i*3.4,298);add(778+i*3.4,342)}for(let i=0;i<8;i++){add(778,298+i*5.5);add(822,298+i*5.5)}
  return P.sort((a,b)=>a[2]-b[2])})();
function pdScan(p,a){const n=Math.floor(PD_PTS.length*p);for(let i=0;i<n;i++)circ(PD_PTS[i][0],PD_PTS[i][1],3.4,'#9be7ea',{a:a*.9});
  if(p>0&&p<1){const q=PD_PTS[Math.min(n,PD_PTS.length-1)];line(PD_SC[0],PD_SC[1],q[0],q[1],'#9be7ea',2,{a:a*.6,glow:'#9be7ea'})}}
scene(15,'3D スキャナで測る',['事例：ある企業の技報（2016 年）',BLUE],(u,d,t)=>{bgPlant(t);x.save();x.translate(-130,0);
  const sc=seg(u,.4,1);
  // スキャナ
  line(PD_SC[0],PD_SC[1]+18,PD_SC[0]-16,PD_SC[1]+50,DIM,3,{a:sc});line(PD_SC[0],PD_SC[1]+18,PD_SC[0]+16,PD_SC[1]+50,DIM,3,{a:sc});rr(PD_SC[0]-18,PD_SC[1]-18,36,36,8,{fill:PD_BG,stroke:'#9be7ea',lw:3,a:sc,glow:'#9be7ea'});txt('3D スキャナ',PD_SC[0],PD_SC[1]+76,17,'#9be7ea',{w:900,a:sc});
  pdScan(seg(u,1,5),1-.6*seg(u,8.8,9.6));rr(778,298,44,44,4,{fill:'#39445c',stroke:'#8793a8',lw:2.5,a:seg(u,.6,1.2)});
  txt('点の集まり ＝ 点群データ',770,118,19,'#9be7ea',{w:900,a:seg(u,3,3.6)});
  const sh=seg(u,5.4,6);rr(1160,276,40,94,4,{stroke:RED,lw:3,dash:[6,5],a:sh});txt('柱の影',1100,323,17,RED,{w:900,a:sh});
  const ds=seg(u,8.8,9.6);rr(360,140,820,360,6,{stroke:GOLD,lw:2.5,a:ds});rr(480,215,580,210,4,{stroke:GOLD,lw:2.5,a:ds});for(const[ax,ay,bx,by]of[[360,140,480,215],[1180,140,1060,215],[360,500,480,425],[1180,500,1060,425]])line(ax,ay,bx,by,GOLD,2.5,{a:ds});txt('3D の設計図',770,522,19,GOLD,{w:900,a:ds});
  for(let i=0;i<2;i++){const a=out(seg(u,10+i*.8,10.8+i*.8)),X0=[520,820][i],X1=[760,1040][i],yo=(1-a)*-50;
    rr(X0,455+yo,X1-X0,22,4,{fill:PD_DARK,stroke:PD_PIPE,lw:3,a});rr(X0-8,443+yo,10,46,3,{fill:PD_PIPE,a});rr(X1-2,443+yo,10,46,3,{fill:PD_PIPE,a})}
  pill('両側にフランジを付けた、正確な長さの部材',770,590,GOLD,{a:win(u,10,12.8,.5),size:18});
  pill('現合が不要になり、施工期間が短くなった（報告）',770,590,GREEN,{a:seg(u,12.8,13.4),size:18,fill:'rgba(6,24,14,.97)'});x.restore()},'cool');
cap(.5,5,'同じ資料では、3Dスキャナで建物全体を測った。得られた点の集まりが、点群データだ。');cap(5.2,8.1,'柱の影になる部分は、別の位置から測り直す必要もあった。');cap(8.3,12,'設計図をもとに、フランジ付きの正確な長さの部材を運び込めるようになった。');cap(12.2,14.9,'現合が不要になり、施工期間が短くなったと報告。');ev(1,'blip');ev(8.8,'up');ev(10,'drop');ev(10.8,'drop');ev(12.8,'ok');

// 9 つまずきやすい点
scene(12,'つまずきやすい 3 つの点',PD_TAG,(u,d,t)=>{bgPlant(t);
  R3(u,[['図面どおりに、現場ができていると思い込む','図面と現場の差を見つけるのが、計測の役目',GOLD],['P&ID だけで、管を切れると思う','P&ID は系統の図。切る長さは、アイソメ図やスプール図で決める',TEAL],['3D 計測をすれば、手直しがなくなると思う','柱の影の測り直しなど、課題が書かれている',RED]],'先に正確に測れば、工場で作れる部分が増え、現場で合わせる手間が減る',GREEN,{step:2.3})},'deep');
cap(.5,6,'つまずきやすい点は3つ。図面どおりだと思い込むこと。P&IDだけで管を切れると思うこと。');cap(6.3,11.5,'そして、3D計測をすれば手直しがなくなる、と思うこと。課題は残る。');for(let i=0;i<3;i++)ev(.6+i*2.3,'tick');ev(7.5,'ok');

scene(7,'',PD_TAG,(u,d,t)=>{endcard(u,t,'図面は目的ごと。測れば、手間が減る。','図面を読む・現場を測る：3 種類の図面と、事前の計測')},'bright');
cap(.8,6.5,'3種類の図面を使い分け、先に正確に測る。それが、現場で合わせる手間を減らす。');ev(2,'big');
