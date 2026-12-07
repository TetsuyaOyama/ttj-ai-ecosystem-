// pipe-fitup：切る・合わせる・仮付けする（配管溶接 第4章）
const PF_TAG=['切る・合わせる・仮付けする',GOLD];
const PF_HOT='#ff9a3c',PF_BLK='#39445c',PF_EDGE='#8793a8',PF_DK='#0a1526';
function pfBadge(s,a){pill(s,1090,84,GOLD,{a,size:16})}
function pfHead(s,col,a){txt(s,640,84,30,col,{w:900,a,glow:col})}
function pfNote(s,a){txt(s,1240,630,14,DIM,{al:'right',w:700,a})}
// ---- 管の壁の断面：開先（V 字）とルート間隔 ----
// bev：削りの進み 0..1、th：開先の半角（ラジアン）、g：ルート間隔の幅、fill：溶接金属で埋めた高さ 0..1
function pfGroove(ox,oy,k,o={}){const g=o.g??24,th=(o.th??.5)*(o.bev??1),t=100,r=16,top=-50,bot=50,dx=Math.tan(th)*(t-r),a=o.a??1;
  x.save();x.translate(ox,oy);x.scale(k,k);x.globalAlpha*=a;
  if((o.fill??0)>0){x.save();x.beginPath();x.rect(-400,bot-o.fill*(t+2),800,o.fill*(t+2)+2);x.clip();x.beginPath();x.moveTo(-g/2-dx,top);x.lineTo(g/2+dx,top);x.lineTo(g/2,top+t-r);x.lineTo(g/2,bot);x.lineTo(-g/2,bot);x.lineTo(-g/2,top+t-r);x.closePath();x.fillStyle=o.fc||PF_HOT;x.fill();x.restore()}
  for(const s of[-1,1]){x.beginPath();x.moveTo(s*(g/2+240),top);x.lineTo(s*(g/2+dx),top);x.lineTo(s*g/2,top+t-r);x.lineTo(s*g/2,bot);x.lineTo(s*(g/2+240),bot);x.closePath();x.fillStyle=PF_BLK;x.fill();x.strokeStyle=PF_EDGE;x.lineWidth=3/k*Math.min(1,k+.4);x.lineJoin='round';x.stroke()}
  x.restore()}
// ---- 管（横から見た図）----
function pfPipe(x0,x1,cy,h,a=1,col=PF_BLK){rr(x0,cy-h/2,x1-x0,h,6,{fill:col,stroke:PF_EDGE,lw:3,a});rr(x0+3,cy-h/2+16,x1-x0-6,h-32,4,{fill:PF_DK,a});}

// 1 題
scene(6,'',PF_TAG,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);title('溶接は、準備で決まる','切る・合わせる・仮付けする',a,{y:140,size:76});pfGroove(640,430,.9,{bev:seg(u,1.5,3.5),a:a})},'warm');
cap(.8,5.6,'溶接の出来は、火を当てる前の準備で、大きく決まる。');ev(.6,'ding');ev(2,'tick');

// 2 開先とルート間隔
scene(13,'開先とルート間隔',['開先・ルート間隔',GOLD],(u,d,t)=>{bgPlant(t);pfHead('開先とルート間隔',GOLD,seg(u,.3,.9));
  const bev=ease(seg(u,3,5.4)),a=seg(u,.6,1.2);pfGroove(640,340,1.5,{bev,a});
  txt('管の外側',1040,268,17,DIM,{al:'left',w:700,a:seg(u,1,1.6)});txt('管の内側',1040,412,17,DIM,{al:'left',w:700,a:seg(u,1,1.6)});
  if(u<3)txt('管の端（母材）',250,340,22,INK,{w:700,a:seg(u,1,1.6)});
  const b=seg(u,5.4,6.2);arrow(640,208,640,282,GOLD,{a:b,lw:4});pill('開先',640,184,GOLD,{a:b,size:22});
  txt('斜めに削るなどして、溶接しやすくした部分',640,150,19,INK,{w:700,a:b});
  const c=seg(u,8,8.8);line(627,437,627,477,TEAL,3,{a:c});line(653,437,653,477,TEAL,3,{a:c});arrow(582,462,627,462,TEAL,{a:c,lw:3});arrow(698,462,653,462,TEAL,{a:c,lw:3});
  pill('ルート間隔 ＝ 根元の側のすき間',640,520,TEAL,{a:c,size:21});
  pill('突合せ溶接で、つなぐ部分を加工する',640,590,GOLD,{a:seg(u,10,10.6),size:18})},'cool');
cap(.5,6.2,'開先は、突合せ溶接で、つなぐ部分を溶接しやすいように、斜めに削るなどして加工した部分だ。');cap(6.6,12.5,'ルート間隔は、突き合わせる材料の、根元の側のすき間のことだ。');ev(3.4,'whoosh');ev(5.6,'ok');ev(8,'tick');

// 3 開先の角度と、溶接の量
scene(13,'角度が大きいと、量も時間も増える',['開先の角度',GOLD],(u,d,t)=>{bgPlant(t);pfHead('開先の角度と、溶接の量',GOLD,seg(u,.3,.9));
  const C=[[330,.32,3,'角度が小さい',TEAL,170],[950,.72,5.4,'角度が大きい',RED,270]];
  C.forEach((c,i)=>{const a=out(seg(u,.5+i*.5,1.2+i*.5)),f=seg(u,1.8,1.8+c[2]);
    txt(c[3],c[0],170,26,c[4],{w:900,a});pfGroove(c[0],310,.8,{th:c[1],g:24,fill:f,a});
    txt('溶接で埋める量',c[0],432,17,DIM,{w:700,a});rr(c[0]-140,452,280,16,8,{stroke:DIM,lw:2,a});rr(c[0]-140,452,c[5]*Math.min(1,f*1.0)*280/270,16,8,{fill:c[4],a:a*.9});
    txt('時間',c[0]-140,488,16,DIM,{al:'left',w:700,a:a*seg(u,1.8,2.4)})});
  pill('角度が大きいと、溶接の量と時間が増える',640,548,RED,{a:seg(u,7.4,8),size:20});
  pill('角度とルート間隔は、組み合わせて決める。数値は、規格と施工要領書で決まる',640,598,GOLD,{a:seg(u,9.2,9.8),size:17});
  txt('鉄骨工事の資料にもとづく。配管でも、突合せ溶接の考え方は同じ',640,636,15,DIM,{w:700,a:seg(u,10.6,11.2)});
  pfNote('角度は説明用のイメージ',seg(u,.8,1.4))},'tense');
cap(.5,6.4,'開先の角度は、溶接の量と時間に影響する。角度が大きいと、埋める量が増え、時間もかかる。');cap(6.8,12.6,'角度とルート間隔は、組み合わせて決める。数値は、規格と溶接施工要領書で決まる。この講座では示さない。');ev(1.8,'tick');ev(7.4,'no');ev(9.2,'ok');

// 4 芯出し
scene(11,'芯出し',['芯出し',TEAL],(u,d,t)=>{bgPlant(t);pfHead('芯出し',TEAL,seg(u,.3,.9));pfBadge('この講座の整理',seg(u,.6,1.2));
  const al=out(seg(u,3.6,6.6)),dy=70*(1-al),dx=-36*al,a=seg(u,.5,1.2);
  pfPipe(110,560,340,160,a);pfPipe(620+dx,1070+dx,340+dy,160,a);
  line(90,340,1090,340,TEAL,2.5,{a:a*.9,dash:[14,8]});line(600+dx,340+dy,1090+dx,340+dy,GOLD,2.5,{a:a*.9,dash:[14,8]});
  txt('中心線',110,244,17,TEAL,{al:'left',w:900,a:seg(u,1.2,1.8)});
  if(u<6.6&&u>1.6){const s=seg(u,1.6,2.2)*(1-seg(u,5.8,6.6));arrow(600,340,600,340+dy,RED,{a:s,lw:4});pill('ずれ',600,340+dy/2+(dy>40?0:0)-30,RED,{a:s,size:17})}
  if(u>6.6){const s=seg(u,6.6,7.4);check(640,180,36,GREEN,s);txt('中心がそろった',640,222,22,GREEN,{w:900,a:s})}
  pill('つなぐ 2 本の管の、中心をそろえる ＝ 芯出し',640,520,TEAL,{a:seg(u,2,2.6),size:20});
  pill('ずれを、小さくする',640,570,GOLD,{a:seg(u,7.8,8.4),size:19})},'road');
cap(.5,5.5,'芯出しは、つなぐ2本の管の中心をそろえ、ずれを小さくすることだ。');cap(5.8,10.5,'まず中心をそろえる。これが、仮付けの前の準備になる。');ev(1.8,'tick');ev(4,'whoosh');ev(7,'ok');

// 5 仮付け
const PF_TK=[[0,-1],[1,0],[0,1],[-1,0]];
scene(12,'仮付け（タック溶接）',['仮付け',GOLD],(u,d,t)=>{bgPlant(t);pfHead('仮付け（タック溶接）',GOLD,seg(u,.3,.9));pfBadge('この講座の整理',seg(u,.6,1.2));
  const cx=370,cy=340,R=150,a=seg(u,.5,1.2);
  circ(cx,cy,R+34,'#39445c',{a});circ(cx,cy,R+34,PF_EDGE,{stroke:1,lw:3,a});circ(cx,cy,R-34,PF_DK,{a});circ(cx,cy,R-34,PF_EDGE,{stroke:1,lw:3,a});
  txt('管の断面',cx,cy,22,DIM,{w:700,a:seg(u,.8,1.4)});
  PF_TK.forEach((q,i)=>{const s=seg(u,1.8+i*.5,2.4+i*.5);if(s>0){const px=cx+q[0]*R,py=cy+q[1]*R;rr(px-16,py-16,32,32,5,{fill:PF_HOT,a:s,glow:PF_HOT})}});
  const w=seg(u,7,10);if(w>0){x.save();x.globalAlpha=1;x.strokeStyle=GOLD;x.lineWidth=18;x.lineCap='round';x.shadowColor=GOLD;x.shadowBlur=10;x.globalAlpha=.85;x.beginPath();x.arc(cx,cy,R,-Math.PI/2,-Math.PI/2+Math.PI*2*w);x.stroke();x.restore();
    PF_TK.forEach(q=>{rr(cx+q[0]*R-12,cy+q[1]*R-12,24,24,4,{stroke:PF_HOT,lw:3,a:.9*seg(u,7.4,8)})})}
  txt('数か所を、短く溶接',cx+0,cy-R-52,22,PF_HOT,{w:900,a:seg(u,3.6,4.2)});
  txt('本溶接',cx+R+80,cy+R*.7,20,GOLD,{w:900,a:seg(u,7,7.6)});
  const L=[['管を所定の位置に保つため、固定する',PF_HOT,3.4],['仮付けも溶接。本溶接の中に残ることがある',GOLD,7.4],['品質は、施工要領書と作業手順に従う',TEAL,9.4]];
  L.forEach((l,i)=>{const s=out(seg(u,l[2],l[2]+.6));card(700,190+i*110,520,84,l[1],s,0);txt(l[0],724,232+i*110,19,INK,{al:'left',w:700,a:s})})},'road');
cap(.5,5.8,'仮付け、タック溶接は、本溶接の前に、数か所を短く溶接して、管を所定の位置に保つこと。');cap(6.3,11.5,'仮付けも溶接だ。本溶接の中に残ることがある。品質は、施工要領書と作業手順に従う。');ev(1.8,'thud');ev(2.3,'thud');ev(2.8,'thud');ev(3.3,'thud');ev(7,'whoosh');

// 6 熱収縮（ディープ情報）
scene(11,'冷えるときに、縮む',['ディープ情報',TEAL],(u,d,t)=>{bgPlant(t);pfHead('溶接した金属は、冷えるときに縮む',TEAL,seg(u,.3,.9));
  const heat=seg(u,2,3.4)*(1-seg(u,4,7)),phi=.1*ease(seg(u,4.4,7.4)),jx=640,jy=380,a=seg(u,.5,1.2);
  for(const s of[-1,1]){x.save();x.translate(jx,jy);x.rotate(s*phi);pfPipe(s<0?-500:0,s<0?0:500,0,80,a);x.restore()}
  const hy=jy-40-phi*0;
  if(heat>0){const g=x.createRadialGradient(jx,hy,2,jx,hy,90);g.addColorStop(0,'rgba(255,200,120,.95)');g.addColorStop(.4,'rgba(255,122,60,.6)');g.addColorStop(1,'rgba(255,122,60,0)');x.save();x.globalAlpha=heat;x.fillStyle=g;x.fillRect(jx-100,hy-100,200,200);x.restore()}
  pill('片側から、熱を入れる',640,230,PF_HOT,{a:win(u,2,4.4,.4),size:20});
  if(u>4.4){const s=seg(u,4.6,5.4)*(1-seg(u,7.6,8));for(const q of[-1,1])arrow(jx+q*200,jy-60,jx+q*120,jy-60,TEAL,{a:s,lw:4});pill('冷えて、縮む',640,230,TEAL,{a:s,size:20})}
  pill('配管が「くの字」に曲がる',640,520,RED,{a:seg(u,7.6,8.2),size:21});
  pill('だから、縮む分を、あらかじめ見こむ',640,570,GOLD,{a:seg(u,8.8,9.4),size:19});
  pfNote('曲がりは、大きく誇張したイメージ',seg(u,4.4,5))},'tense');
cap(.5,5.8,'溶接した金属は、冷えるときに縮む。片側から熱を入れると、配管が「くの字」に曲がることがある。');cap(6.2,10.5,'だからベテランは、最初から縮む分を見こんで、仮付けをする。');ev(2,'whoosh');ev(4.6,'dn');ev(7.8,'no');ev(9,'ok');

// 7 つくる流れ
const PF_ST=[['切る','開先をつくる',BLUE],['合わせる','芯出し・ルート間隔',TEAL],['仮付けする','タック溶接',GOLD],['本溶接する','全周を溶接',PF_HOT],['確かめる','外観検査から',GREEN]];
const PF_PK=(()=>{const C=i=>[85+i*230+95,352];return[C(0),C(1),C(2),C(3),C(4),[1050,350],[940,438],[850,438],[850,350],C(3),C(4),[1100,350],[1100,432]]})();
scene(12,'つくる流れ',['つくる流れ',GOLD],(u,d,t)=>{bgPlant(t);pfHead('切る → 合わせる → 仮付け → 溶接 → 確かめる',GOLD,seg(u,.3,.9));pfBadge('この講座の整理',seg(u,.6,1.2));
  PF_ST.forEach((s,i)=>{const a=out(seg(u,.6+i*.6,1.2+i*.6)),px=85+i*230;card(px,230,190,120,s[2],a,0);txt(String(i+1),px+24,258,20,s[2],{w:900,a});txt(s[0],px+95,288,26,INK,{w:900,a});txt(s[1],px+95,324,16,s[2],{w:700,a});if(i<4)arrow(px+192,290,px+228,290,DIM,{a,lw:4})});
  const b=seg(u,5.4,6.2);card(775,430,190,84,RED,b,0);txt('手直しする',870,472,22,RED,{w:900,a:b});card(1005,430,190,84,GREEN,b,0);txt('次の工程へ',1100,472,22,GREEN,{w:900,a:b});
  arrow(1100,352,1100,428,GREEN,{a:b,lw:4});txt('合格',1126,392,17,GREEN,{al:'left',w:900,a:b});arrow(1040,352,950,428,RED,{a:b,lw:4});txt('不良',1010,404,17,RED,{al:'right',w:900,a:b});arrow(850,428,850,352,RED,{a:b,lw:4,dash:[8,6]});txt('やり直し',836,392,17,RED,{al:'right',w:900,a:b});
  const p=seg(u,2.6,11);if(p>0&&p<1){const q=along(PF_PK,ease(p));circ(q[0],q[1],10,'#fff',{glow:GOLD,blur:22})}
  pill('不良が見つかれば、手直しをして、もう一度',640,590,RED,{a:seg(u,7.6,8.2),size:19})},'road');
cap(.5,6.2,'流れは、切る、合わせる、仮付けする、溶接する、確かめる。');cap(6.6,11.5,'不良が見つかれば、手直しをして、もう一度、溶接から。');for(let i=0;i<5;i++)ev(.8+i*.6,'tick');ev(5.6,'ok');ev(7.6,'no');

// 8 内作と現場溶接
function pfSpool(px,py,k,a=1){x.save();x.translate(px,py);x.scale(k,k);const P=[[0,0],[90,0],[90,-70],[200,-70]];path(P,1,PD_PIPE_,16,{a});path(P,1,PF_DK,10,{a});for(const q of[P[0],P[3]])rr(q[0]-5,q[1]-22,10,44,3,{fill:PD_PIPE_,a});x.restore()}
const PD_PIPE_='#c9d3e6';
scene(14,'内作と、現場溶接',['内作と現場',GOLD],(u,d,t)=>{bgPlant(t);pfHead('工場で組む部分と、現場でつなぐ部分',GOLD,seg(u,.3,.9));pfBadge('この講座の整理',seg(u,.6,1.2));
  const f=seg(u,.6,1.3),s=seg(u,2,2.7);
  card(60,120,520,400,TEAL,f,0);txt('工場（内作・プレファブ）',320,152,24,TEAL,{w:900,a:f});
  card(700,120,520,400,GOLD,s,0);txt('現場',960,152,24,GOLD,{w:900,a:s});
  const L=[['姿勢の自由が大きい',3.4],['設備と明るさがそろう',4.8],['検査もしやすい',6.2]];L.forEach((l,i)=>{const a=out(seg(u,l[1],l[1]+.6));check(100,230+i*60,22,GREEN,a);txt(l[0],128,231+i*60,21,INK,{al:'left',w:700,a})});
  rr(1050,300,110,140,6,{stroke:INK,lw:2.5,a:s});txt('既設の',1105,356,17,INK,{w:700,a:s});txt('設備',1105,384,17,INK,{w:700,a:s});line(1180,170,1180,500,PF_EDGE,10,{a:s});
  txt('壁',1180,150,18,DIM,{w:700,a:s});
  pill('できるだけ、工場で組む',320,440,TEAL,{a:seg(u,8,8.6),size:19});const mv=seg(u,7.6,10.6),px=lerp_(100,820,ease(mv)),py=lerp_(450,440,ease(mv));pfSpool(px,py,1,seg(u,6.8,7.4));
  arrow(590,300,690,300,DIM,{a:seg(u,7.4,8),lw:5});
  const j=seg(u,10.6,11.4);ring(1035,370,26,GOLD,j,4);txt('現場でつなぐ部分は、残る',900,490,20,GOLD,{w:900,a:j})},'warm');
cap(.5,6.4,'管のつなぎは、工場で先に組む内作と、現場で溶接する部分に分かれる。');cap(6.6,10.4,'工場は、姿勢の自由が大きく、設備と明るさがそろい、検査もしやすい。');cap(10.5,13.9,'現場では、既設の設備や壁との位置合わせが要る部分をつなぐ。');ev(3.4,'tick');ev(4.8,'tick');ev(6.2,'tick');ev(7.6,'whoosh');ev(11,'ok');
function lerp_(a,b,k){return a+(b-a)*k}

// 9 体験記：内作と搬入経路
scene(12,'体験記：内作と搬入経路',['体験記',TEAL],(u,d,t)=>{bgPlant(t);
  const a=seg(u,.3,1);
  // 廊下（上から見た図）
  rr(40,300,640,130,6,{fill:'rgba(147,160,181,.12)',stroke:PF_EDGE,lw:3,a});rr(550,110,130,320,6,{fill:'rgba(147,160,181,.12)',stroke:PF_EDGE,lw:3,a});rr(554,304,122,122,0,{fill:'#0a1526',a});
  txt('狭い廊下',200,276,20,DIM,{w:700,a});txt('機械室へ',615,92,20,DIM,{w:700,a});
  // 運ぶ配管
  const go=ease(seg(u,1.2,4.4)),tr=seg(u,4.4,6.2),sh=Math.sin(u*38)*3*seg(u,4.6,7)*(1-seg(u,7,7.4)),front=130+go*535;
  const ang=-.19*ease(tr);x.save();x.translate(front+sh,365);x.rotate(ang);
  const cutA=seg(u,7.4,8),sp=ease(seg(u,8,9.2))*24;
  const draw=(x0,x1,dxx)=>{rr(x0+dxx,-9,x1-x0,18,4,{fill:PF_DK,stroke:PD_PIPE_,lw:3,a})};
  if(cutA<=0)draw(-300,0,0);else{draw(-300,-120,-sp);draw(-120,0,sp)}
  rr(-8,-26,10,52,3,{fill:PD_PIPE_,a});rr(-310-(cutA>0?sp:0),-26,10,52,3,{fill:PD_PIPE_,a});
  rr(-244-(cutA>0?sp:0),-62,18,56,3,{fill:PF_DK,stroke:PD_PIPE_,lw:3,a});rr(-252-(cutA>0?sp:0),-70,34,8,2,{fill:PD_PIPE_,a});
  if(cutA>0){line(-120,-36,-120,36,GOLD,4,{a:cutA,dash:[7,5]})}
  x.restore();
  const hit=seg(u,5.2,5.8)*(1-seg(u,7.4,7.8));ring(front-300*Math.cos(ang),365-300*Math.sin(ang),26,RED,hit,4);
  if(hit>0)txt('×',front+16,365,46,RED,{w:900,a:hit});
  pill('引っかかった',560,478,RED,{a:hit,size:20});
  // 右側：説明
  const L=[['工場で組み上げた配管を、現場へ運ぶ',1.2,TEAL],['狭い廊下の曲がり角で、引っかかる',5,RED],['その場で切断して、現場溶接に切り替えた',8.2,GOLD]];
  L.forEach((l,i)=>{const s=out(seg(u,l[1],l[1]+.6));card(740,150+i*120,480,92,l[2],s,0);txt(l[0],764,196+i*120,19,INK,{al:'left',w:700,a:s})});
  pill('「内作は、搬入経路までがセット」',640,580,GOLD,{a:seg(u,9.8,10.4),size:21})},'tense');
cap(.5,5.6,'筆者の体験。工場で組み上げた配管を現場へ運ぶと、機械室へ続く狭い廊下の曲がり角で引っかかった。');cap(5.9,10,'角度を変えても抜けず、その場で切断して、現場溶接に切り替えることになった。');cap(10.1,11.9,'内作は、搬入経路までがセット。');ev(1.2,'whoosh');ev(5.2,'no');ev(7.4,'thud');ev(9.8,'ok');

scene(7,'',PF_TAG,(u,d,t)=>{endcard(u,t,'溶接の出来は、準備で決まる。','切る → 合わせる → 仮付けする → 溶接する → 確かめる')},'bright');
cap(.8,6.5,'開先、すき間、芯出し、仮付け。火を当てる前の準備が、溶接の出来を大きく決める。');ev(2,'big');
