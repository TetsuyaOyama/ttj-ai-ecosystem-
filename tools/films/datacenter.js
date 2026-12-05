const TAGD=['INSIDE A DATA CENTER',BLUE];
function rack(px,py,w,h,col,a=1,hot=0){rr(px,py,w,h,3,{fill:'rgba(8,16,30,.95)',stroke:col,lw:2,a,glow:hot?RED:null});for(let i=0;i<Math.floor(h/9);i++)rr(px+3,py+3+i*9,w-6,5,1,{fill:hot?'#5a2a26':'#1b2740',a})}
function hall(t,o={}){for(let r=0;r<4;r++)for(let c=0;c<16;c++){const a=o.n==null?1:clamp(o.n-(r*16+c));rack(160+c*62,170+r*100,44,70,o.col||TEAL,a)}}
function node(px,py,w,h,label,sub,col,a=1,on=0){rr(px-w/2,py-h/2,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a,glow:on?col:null,blur:20});txt(label,px,py-(sub?10:0),20,INK,{w:900,a});if(sub)txt(sub,px,py+16,14,col,{w:700,a})}

scene(6,'',TAGD,(u,d,t)=>{bgPlant(t);x.save();x.globalAlpha=.45;hall(t);x.restore();rr(0,0,W,H,0,{fill:'rgba(6,13,28,.55)'});title('データセンターのしくみ','電気を引き、冷やし、つなぐ',seg(u,.6,1.6),{y:330,size:76})},'cool');
cap(1,5.6,'サーバーを何万台も収めた建物、データセンター。その中は、どうなっているのか。');ev(.6,'ding');

scene(14,'建物の中 ＝ ラックの列',TAGD,(u,d,t)=>{bgPlant(t);const n=64*ease(seg(u,1,8));hall(t,{n});for(let r=0;r<4;r++){const p=((t*.2)+r*.25)%1;circ(170+p*960,254+r*100,3,GREEN,{glow:GREEN,a:n>r*16?1:0})}
  card(380,580,520,90,GOLD,1);txt('ラックの数',420,626,19,DIM,{al:'left',w:700});txt('約 '+Math.round(n/64*300)+' 本',860,626,36,GOLD2,{al:'right',w:900});txt('1つの区画',640,110,24,INK,{w:900})},'cool');
cap(.5,7,'窓のない広い部屋に、ラックがずらりと並ぶ。1つの区画に、およそ300本。');cap(7.3,13.5,'大きな施設では、こうした区画がいくつも連なる。中にいるのは、ほとんど機械だけだ。');ev(1,'whoosh');ev(8,'ok');

scene(17,'電気の道',TAGD,(u,d,t)=>{bgPlant(t);const N=[['送電線','高い電圧で届く',GOLD2],['受電・変圧','電圧を下げる',GOLD],['配電盤','各所へ分ける',TEAL],['UPS','電池で途切れを防ぐ',GREEN],['PDU','ラックの中で分ける',BLUE],['サーバーの電源','部品に合う電圧へ',RED]],p=seg(u,1,12);
  line(120,360,1160,360,'rgba(239,221,154,.25)',8);for(let i=0;i<10;i++){const q=((t*.25)+i/10)%1;if(q<p)circ(120+q*1040,360,5,GOLD2,{glow:GOLD2})};N.forEach((n,i)=>{const px=120+i*208,on=p*6>i,a=seg(u,.3+i*.2,.8+i*.2);node(px,360,176,96,n[0],'',n[2],a,on);txt(n[1],px,432+(i%2)*0,15,on?n[2]:DIM,{w:700,a})});
  const V=['数万V','数千V','数百V','数百V','200V前後','12V など'];N.forEach((n,i)=>{if(p*6>i)txt(V[i],120+i*208,290,18,INK,{w:900})});pill('電圧を何段にも下げながら、すみずみまで届ける',640,560,GOLD,{a:seg(u,12.2,12.8),size:20})},'road');
cap(.5,6.4,'電気は、高い電圧のまま建物に届く。まず電圧を下げ、配電盤で各所へ分ける。');cap(6.7,11.6,'途中にUPSという装置がある。大きな電池を持ち、電気が途切れないように見張っている。');cap(11.9,16.5,'ラックの中でさらに分け、最後はサーバーの電源が、部品に合う電圧に変える。');for(let i=0;i<6;i++)ev(1+i*1.83,'tick');ev(12.2,'ok');

scene(14,'止めない電気',TAGD,(u,d,t)=>{bgPlant(t);const out=u>3,gen=u>8.6;node(200,250,200,96,'送電線','',GOLD2,out?.3:1,!out);node(200,470,200,96,'非常用発電機',gen?'運転中':'待機',RED,1,gen);node(560,360,200,110,'UPS',out&&!gen?'電池でつなぐ':'見張り中',GREEN,1,out&&!gen);node(950,360,240,110,'サーバー','動きつづける',TEAL,1,1);
  line(300,250,460,340,out?'#3a4760':GOLD2,5);line(300,470,460,380,gen?RED:'#3a4760',5,{glow:gen?RED:null});line(660,360,830,360,GREEN,5,{glow:GREEN});for(let i=0;i<4;i++){const q=((t*.6)+i/4)%1;circ(660+q*170,360,5,GREEN,{glow:GREEN})}
  if(out)txt('✕ 停電',200,170,26,RED,{w:900});if(out&&!gen){rr(460,460,200,22,11,{fill:'#141d2c'});rr(460,460,200*(1-seg(u,3,8.6)*.6),22,11,{fill:GREEN,glow:GREEN});txt('電池の残り',560,500,15,DIM,{w:700})}
  pill(gen?'発電機が動きだし、あとを引き継ぐ':out?'UPSが、数分のあいだ電気をつなぐ':'ふだんは送電線の電気で動く',640,620,gen?RED:out?GREEN:GOLD,{size:20})},'tense','pulse');
cap(.5,7.4,'もし停電しても、サーバーは止まらない。UPSの電池が、すぐに電気を引き継ぐ。');cap(7.7,13.5,'その数分のあいだに、非常用の発電機が動きだす。二段構えで、電気を切らさない。');ev(3,'no');ev(3.2,'ok');ev(8.6,'start');

scene(17,'冷やす ＝ 空気と、液体',TAGD,(u,d,t)=>{bgPlant(t);for(const s of[0,1]){const ox=80+s*600,a=seg(u,.4+s*7.6,1+s*7.6),c=s?TEAL:BLUE;card(ox,130,520,440,c,a,0);txt(s?'液冷':'空冷',ox+260,172,30,INK,{w:900,a});
  if(!s){for(let r=0;r<2;r++)rack(ox+190+r*100,250,50,200,BLUE,a);for(let i=0;i<5;i++){const q=((t*.5)+i/5)%1;circ(ox+60+q*120,280+i*36,5,'#5fb0ff',{a:a*(1-q*.3),glow:'#5fb0ff'});circ(ox+345+q*120,280+i*36,5,'#ff7a3c',{a:a*(1-q*.3),glow:'#ff7a3c'})}txt('冷たい通路',ox+110,490,17,'#5fb0ff',{w:700,a});txt('熱い通路',ox+410,490,17,'#ff9a3c',{w:700,a});txt('冷たい風を前から当てる',ox+260,534,18,INK,{w:700,a})}
  else{rr(ox+160,260,200,170,10,{fill:'rgba(8,16,30,.95)',stroke:'#c9a0ff',lw:3,a});txt('GPU',ox+260,345,26,'#c9a0ff',{w:900,a});rr(ox+180,240,160,22,4,{fill:'#1b3a6a',stroke:TEAL,lw:2,a});const P=[[ox+60,251],[ox+180,251],[ox+340,251],[ox+460,251]];path(P,1,TEAL,6,{a:a*.5});for(let i=0;i<6;i++){const q=((t*.5)+i/6)%1;circ(ox+60+q*400,251,5,mix('#5fb0ff','#ff7a3c',q),{a,glow:TEAL})}txt('冷却板に、液を通す',ox+260,490,17,TEAL,{w:700,a});txt('熱い部品から、直接うばう',ox+260,534,18,INK,{w:700,a})}}
  pill('液体は、空気よりはるかに多くの熱を運べる',640,630,TEAL,{a:seg(u,12,12.6),size:20})},'cool');
cap(.5,7.4,'昔からの方法は、空冷。冷たい通路から風を当て、熱い通路へ吐き出す。');cap(7.7,11.8,'だが、AI用のサーバーは熱が多すぎて、風では追いつかない。');cap(12.1,16.5,'そこで液冷。熱い部品に冷却板を当て、液体で直接熱を運び出す。');ev(.6,'whoosh');ev(8,'whoosh');ev(12,'ok');

scene(14,'PUE ＝ ムダの少なさの物差し',TAGD,(u,d,t)=>{bgPlant(t);card(290,110,700,110,GOLD,seg(u,.4,1));txt('PUE ＝ 施設全体の電力 ÷ 計算に使う電力',640,166,26,GOLD2,{w:900,a:seg(u,.4,1)});
  [['PUE 1.36',1.36,RED,3],['PUE 1.09',1.09,GREEN,7.4]].forEach((b,i)=>{const a=seg(u,b[3],b[3]+.6),g=ease(seg(u,b[3]+.2,b[3]+1.6)),y=300+i*140;txt(b[0],250,y+30,30,b[2],{al:'right',w:900,a});rr(290,y,500,60,8,{fill:TEAL,a:a*.9});txt('計算に使う電力',540,y+31,19,'#06202a',{w:900,a});rr(790,y,500*(b[1]-1)*g,60,8,{fill:b[2],a:a*.9,glow:b[2]});txt('冷却など '+Math.round((b[1]-1)*100)+'%',800+500*(b[1]-1)+10,y+31,18,b[2],{al:'left',w:900,a:a*g})});
  pill('1.0 に近いほど、電気を計算だけに使えている',640,620,GOLD,{a:seg(u,10.4,11),size:20});txt('数字は例',1230,696,14,DIM,{al:'right'})},'road');
cap(.5,7,'施設全体の電力を、計算に使う電力で割った数字。これをPUEという。');cap(7.3,13.5,'1.36なら、冷却などに36パーセント余分にかかっている。最新の施設は1.09。1に近いほど、ムダが少ない。');ev(.4,'tick');ev(3,'tick');ev(7.4,'ok');

scene(16,'つなぐ ＝ リーフとスパイン',TAGD,(u,d,t)=>{bgPlant(t);const SP=[330,640,950],LF=[180,410,640,870,1100];SP.forEach((s,i)=>LF.forEach((l,j)=>line(s,214,l,356,'rgba(127,168,245,.35)',2,{a:seg(u,2.6,3.4)})));
  SP.forEach((s,i)=>node(s,180,180,66,'スパイン','',BLUE,seg(u,2,2.6),0));LF.forEach((l,j)=>{node(l,390,150,66,'リーフ','',TEAL,seg(u,.8,1.4),0);for(let k=0;k<3;k++)rack(l-60+k*42,470,34,110,TEAL,seg(u,.4,1));line(l,423,l,470,TEAL,2,{a:seg(u,.8,1.4)})});
  if(u>5){const k=Math.floor((u-5)/2.6)%3,A=LF[0],B=LF[4-k],S=SP[k],P=[[A-60,470],[A,423],[A,356],[S,214],[B,356],[B,423],[B+24,470]],q=((u-5)%2.6)/2.6;path(P,1,GOLD,3,{a:.6});const z=along(P,ease(q));circ(z[0],z[1],9,GOLD2,{glow:GOLD2,blur:22})}
  txt('ラックの上の交換機',24,340,15,TEAL,{al:'left',w:700});txt('それを束ねる交換機',24,130,15,BLUE,{al:'left',w:700});pill('どのサーバーどうしも、同じ手数でつながる',640,640,GOLD,{a:seg(u,9,9.6),size:20})},'road');
cap(.5,5.6,'ラックの上には、リーフという交換機。それらを、スパインという交換機が束ねる。');cap(5.9,10.4,'すべてのリーフが、すべてのスパインにつながっている。');cap(10.7,15.5,'だから、どのサーバーどうしも同じ手数で話せる。道が1本切れても、別の道がある。');ev(.8,'tick');ev(2,'tick');ev(5,'blip');ev(7.6,'blip');ev(10.2,'blip');

scene(16,'AIで変わる規模',TAGD,(u,d,t)=>{bgPlant(t);const a1=seg(u,.5,1.1),a2=seg(u,3.6,4.2);rack(260,330,80,200,TEAL,a1);txt('従来のラック',300,570,20,INK,{w:900,a:a1});big('数 kW',300,280,34,TEAL,a1);rack(540,330,80,200,RED,a2,1);txt('AI用のラック',580,570,20,INK,{w:900,a:a2});big('100 kW 超',580,280,34,RED,a2);txt('→',430,430,50,DIM,{w:900,a:a2});
  const a3=seg(u,7.4,8);card(760,170,440,330,GOLD,a3);txt('AI向けの大型施設（例）',980,212,19,DIM,{w:700,a:a3});txt('計算に使う電力',800,268,18,INK,{al:'left',w:700,a:a3});txt('約 100 MW',1160,268,28,TEAL,{al:'right',w:900,a:a3});txt('冷却などを含めて',800,330,18,INK,{al:'left',w:700,a:a3});txt('約 140 MW',1160,330,28,GOLD2,{al:'right',w:900,a:a3});line(800,372,1160,372,DIM,1.5,{a:a3});txt('＝ 家 およそ30万軒ぶん',980,420,26,GREEN,{w:900,a:seg(u,10,10.6)});txt('さらに10倍の計画も動いている',980,466,17,RED,{w:700,a:seg(u,12.4,13)})},'deep');
cap(.5,7,'AIの登場で、1本のラックが使う電力は、数キロワットから100キロワット超へ跳ね上がった。');cap(7.3,11.8,'大きな施設は、1か所で100メガワット級。冷却まで含めると、家およそ30万軒ぶんの電気を使う。');cap(12.1,15.5,'そのさらに10倍、ギガワット級の計画も動きはじめている。');ev(.5,'tick');ev(3.6,'no');ev(7.4,'thud');ev(10,'big');

scene(13,'どこに建てるか',TAGD,(u,d,t)=>{bgPlant(t);const C=[['電気','大量に、安定して引ける',GOLD],['冷却','水や涼しい気候',TEAL],['通信','太い回線に近い',BLUE],['地盤','災害に強い',GREEN]];C.forEach((c,i)=>{const a=out(seg(u,.6+i*1.8,1.4+i*1.8)),px=70+i*295;card(px,200,265,260,c[2],a);big(c[0],px+132,300,50,c[2],a);txt(c[1],px+132,390,19,INK,{w:700,a})});
  txt('いちばんの決め手は、電気',640,560,30,INK,{w:900,a:seg(u,8.4,9.2),glow:GOLD})},'bright');
cap(.5,7,'建てる場所を決めるのは、電気、冷却、通信、そして地盤。');cap(7.3,12.5,'なかでも決め手は電気だ。発電所や送電線の近くに、データセンターが集まりはじめている。');for(let i=0;i<4;i++)ev(.6+i*1.8,'tick');ev(8.4,'big');

scene(7,'',TAGD,(u,d,t)=>{endcard(u,t,'計算は、電気と冷却でできている。','データセンター：引く・守る・冷やす・つなぐ')},'bright');
cap(.8,6.5,'AIの進歩を支えているのは、目に見えないところで働く、巨大な建物だ。');ev(2,'big');
