const TAGH=['HOW A CHIP THINKS',TEAL],EL='#7fd4ff';
function tube(px,py,w,label,sub,col,flow,t,a=1){rr(px,py,w,70,35,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a,glow:col});for(let i=0;i<10;i++){const p=flow>0?((t*flow)+i/10)%1:(i+.5)/10+Math.sin(t*6+i)*.006;circ(px+30+p*(w-60),py+35+Math.sin(i*2.1)*14,5,EL,{glow:EL,a:a*(flow>0?1:.45)})}txt(label,px-20,py+24,24,INK,{al:'right',w:900,a});txt(sub,px-20,py+52,16,col,{al:'right',w:700,a})}
function mos(t,on,o={}){const cx=640,cy=400,g=clamp(on);rr(240,cy,800,200,10,{fill:'#1a1430',stroke:'#8a7bd8',lw:3});txt('p型のシリコン',640,cy+150,20,'#b9aef5',{w:700});
  for(const s of[-1,1]){rr(cx+s*250-110,cy,220,90,10,{fill:'#0d2a3a',stroke:EL,lw:3});txt(s<0?'ソース':'ドレイン',cx+s*250,cy-26,22,EL,{w:900});txt('n型',cx+s*250,cy+46,18,EL,{w:700})}
  rr(cx-150,cy-22,300,22,2,{fill:'#d9d3c0'});txt('絶縁膜',cx+210,cy-12,14,DIM,{al:'left'});rr(cx-150,cy-92,300,70,8,{fill:g>.5?'#3a2d08':'rgba(8,16,30,.95)',stroke:GOLD,lw:3,glow:g>.5?GOLD:null,blur:24});txt('ゲート',cx,cy-58,26,GOLD2,{w:900});
  if(g>0){rr(cx-140,cy+2,280,16,6,{fill:EL,a:g*.6,glow:EL});txt('通り道（チャネル）',cx,cy+34,16,EL,{w:700,a:g})}
  for(let i=0;i<8;i++){if(g>.6){const p=((t*.5)+i/8)%1;circ(cx-330+p*660,cy+10+(p<.25||p>.75?26*Math.sin(Math.min(p,1-p)/.25*1.57+1.57)*1:0),5,EL,{glow:EL})}else circ(cx-330+ (i%4)*40+Math.sin(t*5+i)*3,cy+30+Math.floor(i/4)*26,5,EL,{glow:EL,a:.8})}
  line(cx,cy-92,cx,cy-150,GOLD,3);pill(g>.5?'ゲートに電圧：あり':'ゲートに電圧：なし',cx,cy-170,g>.5?GOLD:DIM,{size:18});if(o.lamp!==false){circ(1130,cy-60,28,g>.6?'#FFE9A8':'#2a3344',{glow:g>.6?GOLD2:null,blur:40});txt(g>.6?'流れる':'流れない',1130,cy-10,18,g>.6?GREEN:RED,{w:900})}}
function sw(px,py,on,label){circ(px-34,py,6,INK);circ(px+34,py,6,INK);line(px-34,py,px+ (on?34:24),py-(on?0:26),on?GREEN:DIM,5,{glow:on?GREEN:null});txt(label,px,py+30,17,on?GREEN:DIM,{w:900})}

scene(6,'',TAGH,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);chip(640,470,110,{a,blur:40});title('半導体のしくみ','砂のかけらが、なぜ計算できるのか',a,{y:220,size:84})},'cool');
cap(1,5.6,'スマホもクルマも、半導体で動いている。この小さな板の中で、何が起きているのか。');ev(.6,'ding');

scene(15,'導体・絶縁体・そのあいだ',TAGH,(u,d,t)=>{bgPlant(t);tube(420,150,640,'銅','電気をよく通す',GOLD,.5,t,seg(u,.5,1.1));tube(420,300,640,'ガラス','電気を通さない',DIM,0,t,seg(u,3.4,4));tube(420,450,640,'シリコン','通したり、止めたり',TEAL,u>9?.5*Math.max(0,Math.sin(u*1.6)):0,t,seg(u,6.4,7));
  pill('条件しだいで切り替えられる ＝ 半導体',740,600,TEAL,{a:seg(u,9.4,10),size:20})},'cool');
cap(.5,6.2,'銅は電気をよく通す。ガラスは通さない。');cap(6.5,14.5,'シリコンは、そのあいだ。通したり止めたりを、切り替えられる。だから「半」導体と呼ぶ。');ev(.5,'whoosh');ev(3.4,'no');ev(6.4,'tick');ev(9.4,'ok');

scene(17,'混ぜものをする ＝ n型とp型',TAGH,(u,d,t)=>{bgPlant(t);for(const s of[0,1]){const ox=110+s*600,a=seg(u,.4+s*6.4,1+s*6.4),sp=seg(u,2.4+s*6.4,3+s*6.4);
  for(let i=0;i<5;i++)for(let j=0;j<4;j++){const px=ox+i*90,py=180+j*90,sp_=i===2&&j===1&&sp>0;if(i<4)line(px+18,py,px+72,py,'rgba(127,168,245,.4)',3,{a});if(j<3)line(px,py+18,px,py+72,'rgba(127,168,245,.4)',3,{a});circ(px,py,18,sp_?(s?'#3a1d4d':'#0d3a2a'):'rgba(8,16,30,.95)',{a});circ(px,py,18,sp_?(s?'#d99af5':GREEN):BLUE,{stroke:1,lw:3,a,glow:sp_?(s?'#d99af5':GREEN):null});txt(sp_?(s?'B':'P'):'Si',px,py+1,15,sp_?INK:DIM,{w:900,a})}
  if(sp>0){if(!s){const an=t*2;circ(ox+180+Math.cos(an)*60+Math.sin(t*.7)*40,270+Math.sin(an*1.3)*60,7,EL,{glow:EL,a:sp});txt('余った電子が動ける',ox+180,560,19,EL,{w:900,a:sp})}else{const k=Math.floor(t*1.2)%3;circ(ox+180+[45,135,45][k],270+[0,0,90][k]*0+ (k===2?45:0),9,'#d99af5',{stroke:1,lw:3,a:sp,glow:'#d99af5'});txt('電子の空席（正孔）が動く',ox+180,560,19,'#d99af5',{w:900,a:sp})}}
  txt(s?'ホウ素を混ぜる → p型':'リンを混ぜる → n型',ox+180,120,24,s?'#d99af5':GREEN,{w:900,a:sp})}},'deep');
cap(.5,6.6,'純粋なシリコンに、ほんの少しリンを混ぜる。電子が1個余って、動けるようになる。これがn型。');cap(6.9,16.5,'ホウ素を混ぜると、逆に電子の空席ができる。この空席も電気を運ぶ。これがp型だ。');ev(2.4,'ding');ev(8.8,'ding');

scene(14,'pn接合 ＝ 一方通行',TAGH,(u,d,t)=>{bgPlant(t);const fw=u<7;rr(340,260,300,160,10,{fill:'#1a1430',stroke:'#d99af5',lw:3});big('p型',490,340,40,'#d99af5');rr(640,260,300,160,10,{fill:'#0d2a3a',stroke:EL,lw:3});big('n型',790,340,40,EL);
  line(200,340,340,340,INK,4);line(940,340,1080,340,INK,4);txt(fw?'＋':'−',180,340,40,fw?RED:BLUE,{w:900});txt(fw?'−':'＋',1100,340,40,fw?BLUE:RED,{w:900});
  if(fw&&u>1.6)for(let i=0;i<8;i++){const p=((t*.45)+i/8)%1;circ(1080-p*880,340+Math.sin(i*2)*20,5,EL,{glow:EL})}else if(!fw){rr(600,260,80,160,0,{fill:'rgba(240,117,106,.25)',stroke:RED,lw:2,dash:[6,6]});txt('壁',640,240,18,RED,{w:900})}
  banner(fw?'この向きなら、流れる':'逆向きは、流れない',fw?GREEN:RED,fw?win(u,2,6.8,.3):seg(u,8,8.6),540,28)},'cool');
cap(.5,6.8,'p型とn型をくっつけると、片方向にだけ電気が流れる。');cap(7.1,13.5,'逆向きには流れない。電気の一方通行。これが半導体のいちばん基本の性質だ。');ev(1.6,'whoosh');ev(7,'dn');ev(8,'no');

scene(18,'トランジスタ ＝ 電気で動くスイッチ',TAGH,(u,d,t)=>{bgPlant(t);const on=u<5?0:u<9.6?ease(seg(u,5,6)):u<12.6?1-ease(seg(u,9.6,10.2)):ease(seg(u,12.6,13.2));mos(t,on);pill('ゲート ＝ 蛇口のハンドル',300,150,GOLD,{a:seg(u,13.6,14.2),size:18})},'road');
cap(.5,5,'n型、p型、n型と並べ、上に「ゲート」を置く。ふだんは流れない。');cap(5.3,11.6,'ゲートに電圧をかけると、すぐ下に電子の通り道ができて、電気が流れる。');cap(11.9,17.5,'電圧でオンとオフを切り替えるスイッチ。これがトランジスタ。動く部品は、ひとつもない。');ev(5,'click');ev(5.4,'whoosh');ev(9.6,'click');ev(12.6,'click');

scene(14,'オンとオフ ＝ 1と0',TAGH,(u,d,t)=>{bgPlant(t);const B=[1,0,1,1,0,0,1,0],n=Math.min(8,Math.floor((u-1)/1.1)+1);txt('スイッチの並びが、そのまま数字になる',640,130,28,INK,{w:900,a:seg(u,.3,.9)});
  B.forEach((b,i)=>{if(i>=n)return;const px=150+i*140;card(px-56,230,112,200,b?GREEN:DIM,1,b);sw(px,300,b,b?'オン':'オフ');big(String(b),px,390,56,b?GREEN:DIM)});
  card(400,500,480,90,GOLD,seg(u,10.2,10.8));txt('10110010',540,546,34,GOLD2,{w:900,a:seg(u,10.2,10.8)});txt('＝ 178',760,546,30,INK,{w:900,a:seg(u,11,11.6)})},'cool');
cap(.5,7,'オンを1、オフを0と読む。スイッチを並べれば、数字が書ける。');cap(7.3,13.5,'文字も、写真も、音も、すべてはこの0と1の並びで表されている。');for(let i=0;i<8;i++)ev(1+i*1.1,'tick');ev(11,'ok');

scene(17,'組み合わせると、計算になる',TAGH,(u,d,t)=>{bgPlant(t);const ph=Math.floor(clamp((u-1)/2.6,0,3.99)),A=[0,1,0,1][ph],B=[0,0,1,1][ph];
  for(const s of[0,1]){const ox=110+s*600,q=s?(A||B):(A&&B);card(ox,150,480,300,s?TEAL:GOLD,1,0);txt(s?'どちらかがオンなら流れる（OR）':'両方オンのときだけ流れる（AND）',ox+240,186,19,s?TEAL:GOLD2,{w:900});
    if(!s){line(ox+40,320,ox+110,320,INK,3);sw(ox+150,320,A,'A');line(ox+190,320,ox+250,320,INK,3);sw(ox+290,320,B,'B');line(ox+330,320,ox+390,320,INK,3)}else{line(ox+40,320,ox+90,320,INK,3);line(ox+90,270,ox+90,370,INK,3);line(ox+90,270,ox+150,270,INK,3);sw(ox+190,270,A,'A');line(ox+230,270,ox+290,270,INK,3);line(ox+90,370,ox+150,370,INK,3);sw(ox+190,370,B,'B');line(ox+230,370,ox+290,370,INK,3);line(ox+290,270,ox+290,370,INK,3);line(ox+290,320,ox+390,320,INK,3)}
    circ(ox+420,320,22,q?'#FFE9A8':'#2a3344',{glow:q?GOLD2:null,blur:30});txt(q?'1':'0',ox+420,376,24,q?GREEN:DIM,{w:900})}
  const a=seg(u,11.4,12);['AND','OR','…'].forEach((s,i)=>{rr(330+i*120,520,100,56,10,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:2.5,a});txt(s,380+i*120,548,20,GOLD2,{w:900,a})});arrow(700,548,780,548,INK,{a,lw:4});card(800,506,240,84,GREEN,a);txt('足し算の回路',920,548,24,INK,{w:900,a})},'road');
cap(.5,6,'スイッチを直列につなぐと、両方オンのときだけ流れる。並列なら、どちらかがオンで流れる。');cap(6.3,11.2,'この「もし〜なら」の組み合わせが、論理回路だ。');cap(11.5,16.5,'論理回路を積み重ねると、足し算ができる。足し算ができれば、あらゆる計算ができる。');for(let i=0;i<4;i++)ev(1+i*2.6,'click');ev(11.4,'big');

scene(16,'小さく、たくさん',TAGH,(u,d,t)=>{bgPlant(t);const k=ease(seg(u,1.4,8)),yr=Math.round(1971+54*k),n=2300*Math.pow(2,k*23.4);axes(180,540,880,380,'年','1個のチップに入るトランジスタの数');
  curve(px=>540-380*clamp(((px-180)/880))*1,180,180+880*k,GOLD);circ(180+880*k,540-380*k,9,GOLD2,{glow:GOLD});['1971','1990','2010','2025'].forEach((s,i)=>txt(s,180+[0,.35,.72,1][i]*880,566,16,DIM,{w:700}));['2300個','100万個','10億個','数百億個'].forEach((s,i)=>txt(s,168,540-[0,.36,.74,1][i]*380,15,DIM,{al:'right',w:700}));
  card(250,130,420,110,GOLD,1);txt(yr+'年',290,170,22,DIM,{al:'left',w:700});txt(n>=1e10?'数百億個':n>=1e8?Math.round(n/1e8)+'億個':n>=1e4?Math.round(n/1e4)+'万個':Math.round(n/100)*100+'個',640,194,36,GOLD2,{al:'right',w:900});
  pill('およそ2年ごとに2倍（ムーアの法則）',500,620,GOLD,{a:seg(u,8.4,9),size:19});pill('髪の毛の太さの、数千分の1の世界',920,620,TEAL,{a:seg(u,11,11.6),size:19})},'bright');
cap(.5,8,'最初のチップに入っていたトランジスタは、2300個。それが、およそ2年ごとに2倍になってきた。');cap(8.3,15.5,'いまは1個のチップに数百億個。ひとつひとつは、髪の毛の太さの数千分の1しかない。');ev(1.4,'whoosh');ev(8.4,'big');

scene(15,'形の進化 ＝ 漏れを止める',TAGH,(u,d,t)=>{bgPlant(t);const S=[['平らな形','ゲートは上から1面',DIM],['ひれ型（FinFET）','3面から押さえる',TEAL],['全周型（GAA）','4面すべてを囲む',GREEN]];
  S.forEach((s,i)=>{const a=out(seg(u,.6+i*3.4,1.4+i*3.4)),ox=80+i*390;card(ox,150,350,400,s[2],a);rr(ox+50,400,250,60,6,{fill:'#1a1430',stroke:'#8a7bd8',lw:2,a});
    if(i===0){rr(ox+120,388,110,14,3,{fill:EL,a});rr(ox+110,340,130,46,6,{fill:'#3a2d08',stroke:GOLD,lw:3,a})}
    if(i===1){rr(ox+158,300,34,100,3,{fill:EL,a});x.save();x.globalAlpha=a;x.strokeStyle=GOLD;x.lineWidth=12;x.lineJoin='round';x.beginPath();x.moveTo(ox+142,400);x.lineTo(ox+142,286);x.lineTo(ox+208,286);x.lineTo(ox+208,400);x.stroke();x.restore()}
    if(i===2){rr(ox+115,270,120,130,8,{fill:'#3a2d08',stroke:GOLD,lw:3,a});for(let k=0;k<3;k++)rr(ox+135,290+k*36,80,16,4,{fill:EL,a,glow:EL})}
    txt(s[0],ox+175,196,24,INK,{w:900,a});txt(s[1],ox+175,500,19,s[2],{w:700,a})});
  txt('小さくなるほど電気が漏れる。だから、ゲートで囲む面を増やしてきた',640,610,24,INK,{w:900,a:seg(u,10.6,11.4)})},'cool');
cap(.5,7,'小さくしすぎると、オフのはずなのに電気が漏れる。');cap(7.3,14.5,'そこで形を変えた。通り道を立てて3面から押さえ、いまは4面すべてをゲートで囲んでいる。');ev(.6,'tick');ev(4,'tick');ev(7.4,'tick');ev(10.6,'ok');

scene(7,'',TAGH,(u,d,t)=>{endcard(u,t,'流すか、止めるか。それだけ。','半導体のしくみ：スイッチを、数百億個')},'bright');
cap(.8,6.5,'流すか、止めるか。その単純なスイッチを数百億個ならべたものが、いまの文明を動かしている。');ev(2,'big');
