const TAGS=['材料と規格',TEAL],TAGF=['事実：公開資料にもとづく',BLUE],TAGD=['体験記と一般の話を分ける',GOLD],TAGN=['つまずきやすい点',RED];
function psRing(cx,cy,R,wall,a=1,fill='#c9d3e6'){circ(cx,cy,R,fill,{a});circ(cx,cy,R-wall,'#0a1526',{a});circ(cx,cy,R,'#8793a8',{stroke:1,lw:3,a})}
function psTok(T,px,py,size,a=1){let cx=px;T.forEach(k=>{const w=tw(k[0],size,900);txt(k[0],cx,py,size,k[1],{al:'left',w:900,a});cx+=w})}
function psCrate(px,py,a=1,s=38){rr(px,py,s,s,5,{fill:'rgba(217,184,74,.2)',stroke:GOLD,lw:2.5,a});line(px+5,py+s/2,px+s-5,py+s/2,GOLD,2,{a})}
function psCyl(px,py,w,h,col,a=1,shine=0){rr(px,py,w,h,h/2,{fill:'#0f1b2e',stroke:col,lw:3,a});rr(px+h/2,py+8,w-h,10,5,{fill:col,a:a*(.25+shine*.5)});circ(px+h/2,py+h/2,h/2-6,col,{stroke:1,lw:2,a:a*.7})}

// 1 title
scene(6,'',TAGS,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);title('管のサイズと拾い出し','呼び径とスケジュールを読む',a,{y:190,size:80,k:'配管溶接の講座 第 2 章'});
  [[3.2,'Sch 20'],[3.9,'Sch 40'],[5.5,'Sch 80']].forEach((r,i)=>{const k=ease(seg(u,1.4+i*.5,2.6+i*.5));psRing(400+i*240,490,90,r[0]*2.975*k,a);txt(r[1],400+i*240,610,20,GOLD2,{w:900,a:a*k})})},'warm');
cap(.8,5.6,'管の太さを表す呼び径と、厚さを表すスケジュール。そして、材料の拾い出し。');ev(.6,'ding');

// 2 carbon vs stainless
scene(11,'炭素鋼とステンレス鋼',TAGF,(u,d,t)=>{bgPlant(t);
  txt('配管の材料で多いのは、炭素鋼とステンレス鋼',640,80,26,INK,{w:900,a:seg(u,.4,1)});
  const a1=out(seg(u,.8,1.6)),a2=out(seg(u,1.8,2.6));psCyl(120,140,360,100,'#8793a8',a1);txt('炭素鋼',300,270,24,INK,{w:900,a:a1});
  psCyl(800,140,360,100,TEAL,a2,.5+.5*Math.sin(t*2));txt('ステンレス鋼',980,270,24,TEAL,{w:900,a:a2});
  const a3=seg(u,3.6,4.2);txt('ステンレス鋼の成分（重量比）',640,322,22,INK,{w:900,a:a3});
  const BX=340,BW=600,k=seg(u,4,5.2);rr(BX,376,BW,40,6,{fill:'rgba(147,160,181,.35)',a:a3});rr(BX,376,BW*.105*k,40,6,{fill:TEAL,glow:TEAL,a:a3});
  const a4=seg(u,5.4,6);txt('クロム 10.5％以上',BX+BW*.0525,446,21,TEAL,{al:'left',w:900,a:a4});line(BX+BW*.0525,416,BX+BW*.0525,432,TEAL,2,{a:a4});txt('残りは鉄が中心（ニッケルやモリブデンを加えた鋼種もある）',640,350,16,DIM,{w:700,a:a4});
  const a5=seg(u,6.6,7.2);rr(BX,490,BW*.012*seg(u,6.6,7.4),20,3,{fill:GOLD,a:a5});txt('炭素 1.2％以下',BX+BW*.012+14,500,21,GOLD,{al:'left',w:900,a:a5});
  pill('めっきではなく、鋼材そのものの性質で、きわめて錆びにくい',640,590,GREEN,{a:seg(u,8.4,9.1),size:19});
  txt('出典：メーカーの製品解説（2026 年 11 月 21 日確認）',1244,640,14,DIM,{al:'right',w:700,a:seg(u,1,1.6)})},'cool');
cap(.5,4.2,'配管の材料で多いのは、炭素鋼とステンレス鋼。');cap(4.4,8.6,'ステンレス鋼は、鉄にクロムを重量比で 10.5％以上加えた合金。炭素は 1.2％以下。');cap(8.8,10.6,'鋼材そのものの性質で、きわめて錆びにくい。');ev(.8,'tick');ev(1.8,'tick');ev(4.4,'up');ev(8.4,'ok');

// 3 sensitization
scene(12,'ステンレスは、熱に注意',TAGF,(u,d,t)=>{bgPlant(t);
  const TY=y=>540-420*y/1000,a0=seg(u,.3,.9);rr(150,TY(1000),50,420,12,{fill:'rgba(8,16,30,.95)',stroke:INK,lw:3,a:a0});
  rr(150,TY(800),50,TY(550)-TY(800),0,{fill:'rgba(240,117,106,.35)',a:a0});line(140,TY(800),230,TY(800),RED,2,{a:a0});line(140,TY(550),230,TY(550),RED,2,{a:a0});
  txt('800℃',250,TY(800),19,RED,{al:'left',w:900,a:a0});txt('550℃',250,TY(550),19,RED,{al:'left',w:900,a:a0});txt('溶接の熱',175,570,18,INK,{w:900,a:a0});
  const h=seg(u,1.4,5),lvl=420*(.15+.65*h)/1;rr(156,540-lvl,38,lvl,10,{fill:h>.5?RED:GOLD,a:a0});
  const hot=seg(u,3.6,5.2),cx=830,cy=320;
  const cells=[[-.5,-1],[.5,-1],[-1,0],[0,0],[1,0],[-.5,1],[.5,1]];
  const R=70;const hexP=(ox,oy)=>{const p=[];for(let i=0;i<6;i++){const an=Math.PI/6+i*Math.PI/3;p.push([ox+Math.cos(an)*R,oy+Math.sin(an)*R])}return p};
  cells.forEach(c=>{const ox=cx+c[0]*R*1.732,oy=cy+c[1]*R*1.5;const p=hexP(ox,oy);x.save();x.globalAlpha*=a0;x.strokeStyle=mix('#8793a8','#F0756A',hot);x.lineWidth=3+hot*2;x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();x.stroke();x.restore();
    p.forEach((q,i)=>{if(hot>0)circ(q[0],q[1],5*hot,RED,{a:a0,glow:RED})})});
  txt('結晶の境目に、クロムの炭化物が出る',cx,520,20,RED,{w:900,a:seg(u,4.6,5.2)});
  const cr=seg(u,6,8);if(cr>0){for(let i=0;i<5;i++){const q=along([[cx-120,cy-60],[cx-40,cy+10],[cx+60,cy-10],[cx+150,cy+70]],i/4);circ(q[0],q[1],8+10*cr,'#5a1d16',{a:cr*.8})}txt('そこから腐食が進む',cx,590,22,RED,{w:900,a:seg(u,6.4,7)})}
  pill('対策：炭素量を抑えた鋼種を使う',640,640,GREEN,{a:seg(u,8.8,9.5),size:19});pill('この「熱の入れすぎに注意」は、第 5 章の溶接入熱につながる',640,100,GOLD,{a:seg(u,10,10.7),size:18});
  txt('出典：業界資料（発行者・年の記載なし）。起きることがある、という話',1244,690,13,DIM,{al:'right',w:700,a:seg(u,1,1.6)})},'tense');
cap(.5,4.2,'ステンレス鋼は、溶接で熱を加えるときに注意が要る。');cap(4.4,8.6,'550〜800℃に熱すると、結晶の境目から腐食が進む、鋭敏化が起きることがある。');cap(8.8,11.6,'対策は、炭素量を抑えた鋼種。熱の入れすぎにも注意する。');ev(3.6,'alarm');ev(6.4,'no');ev(8.8,'ok');

// 4 nominal size
scene(11,'呼び径 ＝ 管の太さの呼び名',TAGF,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,.9),cx=330,cy=320,R=170;psRing(cx,cy,R,6*2.97,a0);txt('100A',cx,cy,44,GOLD,{w:900,a:a0,glow:GOLD});
  const a1=seg(u,7.4,8);line(cx-R,cy+R+36,cx+R,cy+R+36,TEAL,3,{a:a1});line(cx-R,cy+R+26,cx-R,cy+R+46,TEAL,3,{a:a1});line(cx+R,cy+R+26,cx+R,cy+R+46,TEAL,3,{a:a1});txt('外径 114.3 mm',cx,cy+R+68,22,TEAL,{w:900,a:a1});
  const C=[['管の太さは、呼び径で呼ぶ','「25A」「50A」のように、A を付ける',GOLD,1],['インチで呼ぶ B の表記もある','10A は 3/8B、100A は 4B にあたる',BLUE,3.6],['呼び径の数字は、実際の外径とは一致しない','たとえば 100A の外径は 114.3 mm',RED,6.4]];
  C.forEach((c,i)=>{const a=out(seg(u,c[3],c[3]+.7)),y=130+i*140;card(640,y,580,114,c[2],a,0);txt(c[0],670,y+40,i===2?21:24,c[2],{al:'left',w:900,a});txt(c[1],670,y+82,21,INK,{al:'left',w:700,a})});
  txt('出典：メーカーの建設用資材ハンドブック 2025 年 9 月改訂版（STPG の寸法表）',1244,640,14,DIM,{al:'right',w:700,a:seg(u,1,1.6)})},'road');
cap(.5,3.8,'管の太さは、呼び径で呼ぶ。25A、50A のように A を付ける。');cap(4,6.9,'インチの B の表記もある。10A は 3/8B、100A は 4B。');cap(7.1,10.6,'でも、呼び径の数字は外径ではない。100A の外径は 114.3 mm。');ev(1,'tick');ev(3.6,'tick');ev(6.4,'no');ev(7.4,'ok');

// 5 schedule
scene(13,'スケジュール ＝ 肉厚の選び方',TAGF,(u,d,t)=>{bgPlant(t);
  txt('呼び径 50A：外径は、どれも 60.5 mm',640,100,26,INK,{w:900,a:seg(u,.4,1)});
  [[3.2,'Sch 20',TEAL],[3.9,'Sch 40',GOLD],[5.5,'Sch 80',RED]].forEach((r,i)=>{const cx=220+i*420,cy=290,t0=1+i*3,k=ease(seg(u,t0+.4,t0+1.8)),a=seg(u,t0,t0+.5);
    psRing(cx,cy,121,r[0]*4*k,a);circ(cx,cy,121,r[2],{stroke:1,lw:3,a,glow:r[2]});txt(r[1],cx,cy+185,30,r[2],{w:900,a});txt('肉厚 '+r[0].toFixed(1)+' mm',cx,cy+225,22,INK,{w:700,a:a*seg(u,t0+1.2,t0+1.8)})});
  txt('同じ外径のまま、肉厚が増え、内径が小さくなる',640,572,21,GOLD2,{w:900,a:seg(u,10,10.7)});
  pill('番号が大きいほど肉厚が厚い。圧力が高いほど、厚い管を選ぶ',640,625,GOLD,{a:seg(u,10.8,11.5),size:18});
  txt('出典：STPG の寸法表（メーカーの建設用資材ハンドブック 2025 年 9 月改訂版）',1244,692,13,DIM,{al:'right',w:700,a:seg(u,1,1.6)})},'cool');
cap(.5,4.2,'同じ呼び径でも、肉厚はスケジュール番号で選べる。');cap(4.4,9.8,'50A の外径は同じ。Sch 20 は 3.2 mm、Sch 40 は 3.9 mm、Sch 80 は 5.5 mm。');cap(10,12.6,'番号が大きいほど肉厚が厚く、内径は小さくなる。');ev(1.4,'tick');ev(4.4,'tick');ev(7.4,'tick');ev(10.8,'ok');

// 6 weight formula
scene(11,'1 m あたりの重さの式',TAGF,(u,d,t)=>{bgPlant(t);
  const cx=250,cy=300,R=150,a0=seg(u,.3,.9),sc=R/30.25,wl=3.9*sc;psRing(cx,cy,R,wl,a0,'rgba(217,184,74,.75)');circ(cx,cy,R,GOLD,{stroke:1,lw:3,a:a0});
  line(cx-R,cy+R+34,cx+R,cy+R+34,TEAL,3,{a:a0});line(cx-R,cy+R+24,cx-R,cy+R+44,TEAL,3,{a:a0});line(cx+R,cy+R+24,cx+R,cy+R+44,TEAL,3,{a:a0});txt('外径 60.5 mm',cx,cy+R+68,22,TEAL,{w:900,a:a0});txt('肉厚 3.9 mm（金色の壁）',cx,cy+R+104,20,GOLD,{w:900,a:a0});txt('50A・Sch 40',cx,cy,26,INK,{w:900,a:a0});
  const a1=out(seg(u,1,1.8));card(520,110,700,200,GOLD,a1,0);txt('1 m あたりの重さ（kg/m）',550,148,22,INK,{al:'left',w:900,a:a1});
  psTok([['＝ 0.02466 × ',INK],['肉厚',GOLD],[' × （',INK],['外径',TEAL],[' − ',INK],['肉厚',GOLD],['）',INK]],550,215,34,seg(u,2,2.8));txt('長さは mm で入れる',550,276,18,DIM,{al:'left',w:700,a:seg(u,3.2,3.8)});
  const a2=out(seg(u,4.6,5.4));card(520,340,700,180,GREEN,a2,0);txt('たとえば 50A・Sch 40',550,376,21,GREEN,{al:'left',w:900,a:a2});psTok([['0.02466 × ',INK],['3.9',GOLD],[' × （',INK],['60.5',TEAL],[' − ',INK],['3.9',GOLD],['）＝ 5.44 kg/m',INK]],550,430,30,seg(u,5.6,6.4));
  txt('表の値 5.44 kg/m と、一致する',550,486,21,GREEN,{al:'left',w:900,a:seg(u,7.4,8)});check(1180,486,28,GREEN,seg(u,7.8,8.4));
  pill('内径は、外径から肉厚の 2 倍を引いた値',870,580,BLUE,{a:seg(u,8.8,9.5),size:19});
  txt('式は、メーカーのカタログの寸法表の備考にある式。学習用の目安で、設計や発注には使えない',1244,640,14,DIM,{al:'right',w:700,a:seg(u,1,1.6)})},'road');
cap(.5,5,'1 m あたりの重さは、肉厚と外径から、式で出せる。長さは mm で入れる。');cap(5.2,10.6,'50A の Sch 40 なら 5.44 kg/m。寸法表の値と、一致する。');ev(2,'tick');ev(5.6,'tick');ev(7.8,'ok');

// 7 two meanings of hiroi
scene(11,'「ひろい」は、2 つある',TAGD,(u,d,t)=>{bgPlant(t);
  const P=[['体験記','材料拾い（筆者の言葉）','会社の置き場で、翌日使う材料を、','実際に集めて積み込む作業',GREEN,60],['一般の話','拾い出し','図面から、必要な材料の種類と','数を数えること',BLUE,700]];
  P.forEach((p,i)=>{const a=out(seg(u,.5+i*2.2,1.3+i*2.2)),px=p[5];card(px,120,520,430,p[4],a,0);pill(p[0],px+90,160,p[4],{a,size:20});txt(p[1],px+260,225,30,p[4],{w:900,a});txt(p[2],px+260,470,19,INK,{w:700,a});txt(p[3],px+260,502,19,INK,{w:700,a})});
  const ga=seg(u,.8,1.4);rr(90,332,200,34,4,{stroke:DIM,lw:2,a:ga});
  rr(380,300,150,64,6,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:2.5,a:ga});circ(410,370,10,DIM,{a:ga});circ(500,370,10,DIM,{a:ga});
  for(let k=0;k<3;k++){const m=ease(seg(u,2.4+k*.7,4+k*.7));psCrate(100+k*60+(392+k*40-100-k*60)*m,302+22*m,ga,30)}
  const ra=seg(u,2.6,3.2),RP=[[820,380],[950,380],[950,300],[1110,300]];rr(790,260,340,170,6,{fill:'rgba(8,16,30,.95)',stroke:DIM,lw:2.5,a:ra});path(RP,seg(u,3.4,5),INK,4,{a:ra});for(let k=0;k<4;k++){const q=along(RP,k/3);check(q[0],q[1]-24,16,GREEN,seg(u,4+k*.6,4.5+k*.6))}
  pill('別の作業',640,330,GOLD,{a:seg(u,6.6,7.2),size:22});txt('≠',640,380,50,GOLD,{w:900,a:seg(u,6.6,7.2),glow:GOLD})},'bright');
cap(.5,5.4,'筆者の体験では、材料拾いは、置き場で材料を集めて積み込む作業だ。');cap(5.6,10.6,'ここからは一般の話。拾い出しは、図面から、必要な材料の種類と数を数えること。');ev(1,'tick');ev(3,'thud');ev(6.6,'ding');

// 8 take-off calc
scene(13,'拾い出しの考え方',['一般の話：拾い出し',BLUE],(u,d,t)=>{bgPlant(t);
  txt('管：長さを合計して、1 本の長さで割る',340,110,23,GOLD,{w:900,a:seg(u,.4,1)});
  [[5,150],[4,120],[3,90]].forEach((s,i)=>{const a=seg(u,1+i*.6,1.6+i*.6);rr(100,160+i*36,s[1]*seg(u,1+i*.6,1.8+i*.6)*2,16,5,{fill:TEAL,a});txt(s[0]+' m',100+s[1]*2+14,168+i*36,19,TEAL,{al:'left',w:900,a})});
  txt('合計 12 m',100,290,24,INK,{al:'left',w:900,a:seg(u,3,3.6)});
  txt('12 m ÷ 1 本 4 m ＝ 3 本',100,345,28,GOLD2,{al:'left',w:900,a:seg(u,4.2,4.9)});
  for(let i=0;i<4;i++){const a=seg(u,5+i*.35,5.5+i*.35);if(i<3)rr(100+i*128,400,118,30,6,{fill:'rgba(92,195,199,.4)',stroke:TEAL,lw:2.5,a});else rr(100+i*128,400,118,30,6,{stroke:GOLD,lw:2.5,dash:[8,5],a:a*seg(u,6.4,6.9)})}
  txt('切り代や余りが出るので、少し多めに数える → 4 本',100,470,19,GOLD,{al:'left',w:900,a:seg(u,6.6,7.2)});
  txt('継手・バルブ：図面の記号を、1 つずつ数える',950,110,23,GOLD,{w:900,a:seg(u,7.6,8.2)});
  const S=[0,0,1,2,2];S.forEach((k,i)=>{const px=760+i*100,py=220,a=seg(u,8.2+i*.5,8.7+i*.5);
    if(k===0){x.save();x.globalAlpha*=a;x.strokeStyle=BLUE;x.lineWidth=5;x.beginPath();x.moveTo(px-30,py);x.lineTo(px,py);x.lineTo(px,py+30);x.stroke();x.restore()}
    if(k===1){line(px-30,py,px+30,py,BLUE,5,{a});line(px,py,px,py+30,BLUE,5,{a})}
    if(k===2){x.save();x.globalAlpha*=a;x.fillStyle='#0a1526';x.strokeStyle=RED;x.lineWidth=3;x.beginPath();x.moveTo(px-24,py-20);x.lineTo(px-24,py+20);x.lineTo(px,py);x.closePath();x.fill();x.stroke();x.beginPath();x.moveTo(px+24,py-20);x.lineTo(px+24,py+20);x.lineTo(px,py);x.closePath();x.fill();x.stroke();x.restore()}
    circ(px,py+90,18,GOLD,{stroke:1,lw:2.5,a});txt(String(i+1),px,py+91,20,GOLD,{w:900,a})});
  pill('数え間違えると、材料が足りなくて、作業が止まる',950,420,RED,{a:seg(u,11,11.7),size:19});
  txt('数字は説明用のイメージ（長さも、1 本の長さも仮定）',1244,622,14,DIM,{al:'right',w:700,a:seg(u,1,1.6)})},'warm');
cap(.5,5.8,'管は、図面の長さを合計して、1 本の長さで割り、本数を出す。');cap(6,8.4,'切り代や余りが出るので、少し多めに数える。');cap(8.6,11,'継手やバルブは、図面の記号を、1 つずつ数える。');cap(11.2,12.8,'数え間違えると、作業が止まる。');ev(4.4,'tick');ev(6.6,'tick');for(let i=0;i<5;i++)ev(8.2+i*.5,'blip');ev(11,'no');

// 9 pitfalls
scene(10,'つまずきやすい 3 つの点',TAGN,(u,d,t)=>{bgPlant(t);
  R3(u,[['呼び径の数字を、外径だと思わない','100A の外径は 114.3 mm',RED],['スケジュール番号が大きいと、外径も大きいと思わない','外径は同じ。肉厚が増え、内径が小さくなる',RED],['表にない組み合わせも作れる、と思わない','25A の Sch 20 のように、表にない組み合わせがある',RED]],'実際の設計や発注では、最新の規格票を見る',GOLD,{step:2.2});
  for(let i=0;i<3;i++){const a=out(seg(u,.8+i*2.2,1.5+i*2.2));ring(1070,188+i*140,26,RED,a);line(1058,176+i*140,1082,200+i*140,RED,4,{a});line(1082,176+i*140,1058,200+i*140,RED,4,{a})}},'tense');
cap(.5,5,'呼び径は外径ではない。番号が大きいと、外径でなく肉厚が増える。');cap(5.2,9.6,'表にない組み合わせもある。実際には、最新の規格票を見る。');ev(.8,'no');ev(3,'no');ev(5.2,'no');

// 10 end
scene(7,'',TAGS,(u,d,t)=>{endcard(u,t,'呼び径とスケジュールで、管の寸法を読む。','管のサイズと拾い出し')},'bright');
cap(.8,6.5,'寸法を読めれば、必要な材料を数えられる。数え間違いは、作業を止める。');ev(2,'big');
