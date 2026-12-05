const TAGE=['ELECTRICITY BASICS',GOLD],WAT='#4DA3FF';
function drops(pts,t,speed,n,r=5,a=1){for(let i=0;i<n;i++){const p=((t*speed)+i/n)%1,q=along(pts,p);circ(q[0],q[1],r,WAT,{glow:WAT,blur:8,a})}}
function wheel(px,py,r,ang,pw){circ(px,py,r,'rgba(8,16,30,.9)');circ(px,py,r,GOLD,{stroke:1,lw:4,glow:pw>0?GOLD:null,blur:10+pw*20});for(let i=0;i<8;i++){const a=ang+i*Math.PI/4;line(px,py,px+Math.cos(a)*r,py+Math.sin(a)*r,GOLD,3);rr(px+Math.cos(a)*r-8,py+Math.sin(a)*r-8,16,16,3,{fill:GOLD2})}circ(px,py,8,GOLD2)}
let _wa=0,_wt=0;
function works(t,o={}){bgPlant(t);const V=o.V??.6,R=o.R??10,vn=Math.round(V/.6*100),I=vn/R,hl=o.hl||'',tb=430-230*V,nar=clamp((R-10)/20);
  // return pipe + pump
  path([[980,470],[980,610],[70,610],[70,tb-70],[150,tb-70]],1,'#1b2740',16);path([[980,470],[980,610],[70,610],[70,tb-70],[150,tb-70]],1,'rgba(77,163,255,.25)',6,{dash:[10,10],off:t*40});
  rr(30,520,80,60,10,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:2.5});txt('電源',70,542,16,GREEN,{w:900});txt('ポンプ',70,562,13,DIM,{w:700});
  // tank
  rr(120,tb-150,180,150,10,{fill:'rgba(8,16,30,.9)',stroke:hl==='V'?GOLD:'rgba(200,214,235,.7)',lw:3,glow:hl==='V'?GOLD:null});x.save();x.beginPath();x.rect(123,tb-110,174,107);x.clip();x.fillStyle='rgba(77,163,255,.55)';x.beginPath();x.moveTo(123,tb);for(let k=0;k<=174;k+=6)x.lineTo(123+k,tb-104+Math.sin(k*.08+t*3)*3);x.lineTo(297,tb);x.fill();x.restore();
  // height ruler
  line(340,470,340,tb,hl==='V'?GOLD:DIM,2.5);line(332,470,348,470,hl==='V'?GOLD:DIM,2.5);line(332,tb,348,tb,hl==='V'?GOLD:DIM,2.5);txt('高さ＝電圧',356,(470+tb)/2,17,hl==='V'?GOLD2:DIM,{al:'left',w:700});
  // pipe
  const P1=[[210,tb],[210,470],[480,470]],P2=[[480,470],[620,470]],P3=[[620,470],[840,470]];path(P1,1,'#1b2740',34);path(P3,1,'#1b2740',34);path(P2,1,'#1b2740',34);if(nar>0){rr(484,452,132,11*nar,3,{fill:'#0a1526'});rr(484,488-11*nar,132,11*nar,3,{fill:'#0a1526'})}
  if(o.R!=null||hl==='R'){rr(476,430,148,80,10,{stroke:hl==='R'?RED:'rgba(240,117,106,.5)',lw:2.5,dash:[6,6],glow:hl==='R'?RED:null});txt('抵抗＝通りにくさ',550,414,16,hl==='R'?RED:DIM,{w:700})}
  const all=[[210,tb],[210,470],[840,470]];drops(all,t,.05+.011*I,Math.round(6+I*1.2),hl==='I'?7:5);
  if(hl==='I'&&o.R==null){rr(396,440,8,60,2,{fill:TEAL,glow:TEAL});txt('ここを1秒に通る量＝電流',400,414,16,TEAL,{w:700})}
  // wheel
  const P=vn*I;_wa+=(t-_wt>0&&t-_wt<.2?(t-_wt):0)*(.4+P/260);_wt=t;wheel(900,470,62,_wa,hl==='P'?P/2000:0);if(hl==='P')txt('回る勢い＝電力',900,372,17,GOLD2,{w:700});
  // readout
  const rows=[['V','電圧',vn+' V',GOLD],['I','電流',(Math.round(I*10)/10)+' A',TEAL],['R','抵抗',R+' Ω',RED],['P','電力',Math.round(P)+' W',GOLD2]];rr(1030,110,220,220,14,{fill:'rgba(6,12,24,.94)',stroke:'rgba(127,168,245,.6)',lw:2});
  rows.forEach((r,i)=>{const on=hl===r[0];txt(r[1],1050,146+i*50,18,on?r[3]:DIM,{al:'left',w:700});txt(r[2],1232,146+i*50,on?26:21,on?r[3]:INK,{al:'right',w:900,glow:on?r[3]:null})});return I}
function formula(s,a,y=180){if(a<=0)return;const w=tw(s,30,900)+70;rr(520-w/2,y-36,w,72,16,{fill:'rgba(6,12,24,.95)',stroke:GOLD,lw:3,a,glow:GOLD});txt(s,520,y+1,30,GOLD2,{w:900,a})}

scene(6,'',TAGE,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5),g=.5+.5*Math.sin(t*2);circ(640,470,46,'#FFE9A8',{glow:GOLD2,blur:40+g*40,a});rr(622,512,36,26,4,{fill:'#5a6477',a});title('電気の基礎','電圧・電流・抵抗・電力を、水の流れでつかむ',a,{y:230,size:84})},'warm');
cap(1,5.6,'電気は目に見えない。だから、水の流れに置きかえて考えてみよう。');ev(.6,'ding');

scene(13,'電圧 ＝ 水を押す高さ',TAGE,(u,d,t)=>{works(t,{V:.35+.5*ease(seg(u,4,9)),hl:'V'});formula('電圧（ボルト）＝ 押す力',win(u,1,12.4,.3))},'cool');
cap(.5,5.6,'タンクが高いほど、水は強く押し出される。この押す力が、電圧だ。');cap(5.9,12.5,'電圧が上がると、流れは勢いを増す。単位はボルト。');ev(4,'whoosh');ev(9,'ok');

scene(12,'電流 ＝ 1秒に流れる量',TAGE,(u,d,t)=>{works(t,{V:.6,hl:'I'});formula('電流（アンペア）＝ 流れる量',win(u,1,11.4,.3))},'cool');
cap(.5,5.6,'管のある場所を、1秒にどれだけの水が通るか。これが電流だ。');cap(5.9,11.5,'単位はアンペア。たくさん流れるほど、数字が大きい。');ev(1,'blip');ev(6,'blip');

scene(14,'抵抗 ＝ 通りにくさ',TAGE,(u,d,t)=>{const R=10+10*ease(seg(u,4,8));works(t,{V:.6,R:Math.round(R),hl:u>8.6?'I':'R'});formula('電流 ＝ 電圧 ÷ 抵抗',win(u,5,13.4,.3))},'cool');
cap(.5,5,'管が細くなると、水は通りにくい。この通りにくさが、抵抗だ。');cap(5.3,9.4,'同じ高さでも、抵抗が増えると流れは減る。');cap(9.7,13.5,'100ボルトで抵抗が2倍なら、電流は半分になる。');ev(4,'drop');ev(8.6,'ok');

scene(14,'電力 ＝ 仕事の速さ',TAGE,(u,d,t)=>{works(t,{V:.3+.3*ease(seg(u,4,9)),hl:'P'});formula('電力（ワット）＝ 電圧 × 電流',win(u,2,13.4,.3))},'road');
cap(.5,5.6,'水車を回す勢いは、押す力と流れる量のかけ算で決まる。これが電力。');cap(5.9,13.5,'100ボルトで10アンペアなら、1000ワット。ドライヤー1台ぶんだ。');ev(4,'whoosh');ev(9,'big');

scene(12,'電力量 ＝ 使った合計',TAGE,(u,d,t)=>{bgPlant(t);const k=ease(seg(u,2,8.5));wheel(260,360,90,t*3,.5);txt('1 キロワット',260,490,24,GOLD2,{w:900});txt('で回しつづける',260,522,17,DIM,{w:700});
  circ(640,360,96,'rgba(8,16,30,.95)');circ(640,360,96,INK,{stroke:1,lw:4});for(let i=0;i<12;i++){const a=i*Math.PI/6;line(640+Math.cos(a)*82,360+Math.sin(a)*82,640+Math.cos(a)*94,360+Math.sin(a)*94,DIM,3)}const ha=-Math.PI/2+k*Math.PI*2;line(640,360,640+Math.cos(ha)*76,360+Math.sin(ha)*76,TEAL,5,{glow:TEAL});circ(640,360,7,TEAL);txt('1 時間',640,490,24,TEAL,{w:900});
  rr(880,270,300,180,16,{fill:'rgba(6,12,24,.95)',stroke:GREEN,lw:3,glow:GREEN});txt('使った電気',1030,304,18,DIM,{w:700});txt((k).toFixed(2),1000,372,64,GREEN,{w:900,glow:GREEN});txt('kWh',1130,384,24,GREEN,{w:900});txt('キロワットアワー',1030,424,15,DIM,{w:700});
  txt('×',450,360,50,DIM,{w:900});txt('＝',790,360,50,DIM,{w:900});pill('電気料金は、この合計で決まる',640,600,GOLD,{a:seg(u,8.6,9.2),size:19})},'warm');
cap(.5,5.6,'電力は「いまの勢い」。それを使いつづけた合計が、電力量だ。');cap(5.9,11.5,'1キロワットを1時間で、1キロワットアワー。電気料金はこの数字で決まる。');ev(2,'tick');ev(8.5,'ding');

scene(14,'直流と交流',TAGE,(u,d,t)=>{bgPlant(t);const a1=seg(u,.4,1),a2=seg(u,3.6,4.2);
  txt('直流',90,200,30,GOLD2,{al:'left',w:900,a:a1});txt('いつも同じ向き',90,236,17,DIM,{al:'left',w:700,a:a1});line(300,214,720,214,'#1b2740',30,{a:a1});for(let i=0;i<9;i++){const p=((t*.35)+i/9)%1;circ(300+p*420,214,6,WAT,{glow:WAT,a:a1})}rr(240,190,50,48,6,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:2.5,a:a1});txt('電池',265,214,14,GREEN,{w:900,a:a1});
  txt('交流',90,400,30,TEAL,{al:'left',w:900,a:a2});txt('行ったり来たり',90,436,17,DIM,{al:'left',w:700,a:a2});line(300,414,720,414,'#1b2740',30,{a:a2});const sw=Math.sin(t*5);for(let i=0;i<9;i++)circ(330+i*45+sw*18,414,6,WAT,{glow:WAT,a:a2});
  for(const yy of[214,414]){const al=yy<300?a1:a2;rr(790,yy-70,420,140,12,{fill:'rgba(6,12,24,.9)',stroke:'rgba(127,168,245,.5)',lw:2,a:al});line(800,yy,1200,yy,DIM,1.5,{a:al*.6});x.save();x.globalAlpha=al;x.strokeStyle=yy<300?GOLD:TEAL;x.lineWidth=3;x.shadowColor=x.strokeStyle;x.shadowBlur=10;x.beginPath();for(let k=0;k<=400;k+=4){const v=yy<300?-40:-50*Math.sin(k*.047-t*5);k?x.lineTo(800+k,yy+v):x.moveTo(800+k,yy+v)}x.stroke();x.restore()}
  pill('50ヘルツ ＝ 1秒に50往復',1000,520,TEAL,{a:seg(u,6.6,7.2),size:18});pill('東日本 50ヘルツ ／ 西日本 60ヘルツ',1000,566,GOLD,{a:seg(u,9.6,10.2),size:17})},'cool');
cap(.5,4.6,'電池の電気は、いつも同じ向きに流れる。直流だ。');cap(4.9,9.4,'コンセントの電気は、行ったり来たりをくり返す。交流だ。');cap(9.7,13.5,'1秒に往復する回数が周波数。日本は東が50ヘルツ、西が60ヘルツ。');ev(.5,'blip');ev(3.6,'blip');ev(6.6,'ok');

scene(13,'なぜ交流か ＝ 電圧を変えられる',TAGE,(u,d,t)=>{bgPlant(t);const S=[[110,'発電所',60,GOLD],[380,'変圧器 ↑',0,GREEN],[640,'送電線',260,RED],[900,'変圧器 ↓',0,GREEN],[1140,'家',30,TEAL]];
  S.forEach((s,i)=>{const a=seg(u,.3+i*.5,.8+i*.5);if(s[2]){const h=s[2]*ease(a);rr(s[0]-36,520-h,72,h,8,{fill:s[3],a:a*.85,glow:s[3]});txt(i===0?'約2万V':i===2?'最大50万V':'100V',s[0],500-h,18,INK,{w:900,a})}else{rr(s[0]-50,440,100,80,12,{fill:'rgba(8,16,30,.95)',stroke:s[3],lw:3,a,glow:s[3]});circ(s[0]-14,480,18,s[3],{stroke:1,lw:3,a});circ(s[0]+14,480,18,s[3],{stroke:1,lw:3,a})}txt(s[1],s[0],556,20,INK,{w:900,a});if(i<4)arrow(s[0]+60,590,S[i+1][0]-60,590,DIM,{a})});
  pill('電圧を上げると、同じ電力でも電流は小さい',640,150,GOLD,{a:seg(u,5.4,6),size:19});pill('電流が小さいと、電線で失う熱が少ない',640,198,GREEN,{a:seg(u,7.6,8.2),size:19})},'road');
cap(.5,5.2,'交流の強みは、変圧器で電圧を自在に上げ下げできること。');cap(5.5,12.5,'高い電圧で送れば、同じ電力でも電流は小さくてすむ。途中で失う熱が減る。');ev(.8,'tick');ev(1.3,'click');ev(1.8,'whoosh');ev(2.3,'click');ev(5.4,'ok');

scene(13,'三相交流 ＝ 発電所が作る形',TAGE,(u,d,t)=>{bgPlant(t);const C3=[RED,GOLD,BLUE],ph=t*3;
  rr(60,200,640,320,14,{fill:'rgba(6,12,24,.9)',stroke:'rgba(127,168,245,.5)',lw:2});line(80,360,680,360,DIM,1.5,{a:.6});
  C3.forEach((c,i)=>{const a=seg(u,.6+i*1.2,1.2+i*1.2);x.save();x.globalAlpha=a;x.strokeStyle=c;x.lineWidth=3.5;x.shadowColor=c;x.shadowBlur=10;x.beginPath();for(let k=0;k<=600;k+=4){const v=-110*Math.sin(k*.03-ph-i*2.094);k?x.lineTo(80+k,360+v):x.moveTo(80+k,360+v)}x.stroke();x.restore()});
  txt('3本の波が、3分の1ずつずれる',380,560,19,INK,{w:700,a:seg(u,4,4.6)});
  const cx=960,cy=360;circ(cx,cy,130,'rgba(8,16,30,.95)');circ(cx,cy,130,DIM,{stroke:1,lw:3});C3.forEach((c,i)=>{const a=-Math.PI/2+i*2.094,v=Math.sin(ph+i*2.094);rr(cx+Math.cos(a)*130-22,cy+Math.sin(a)*130-22,44,44,8,{fill:c,a:.35+.65*Math.max(0,v),glow:c})});
  const ra=-ph-Math.PI/2;line(cx-Math.cos(ra)*90,cy-Math.sin(ra)*90,cx+Math.cos(ra)*90,cy+Math.sin(ra)*90,INK,10);circ(cx+Math.cos(ra)*90,cy+Math.sin(ra)*90,10,RED);circ(cx,cy,10,INK);txt('順に押されて、なめらかに回る',960,560,19,INK,{w:700,a:seg(u,7,7.6)})},'bright');
cap(.5,6,'発電所が作るのは三相交流。3本の波が、3分の1ずつずれている。');cap(6.3,12.5,'3つの波が順に押すから、モーターはなめらかに回る。大きな電力を運ぶ標準の形だ。');ev(.6,'up');ev(1.8,'up');ev(3,'up');ev(7,'big');

scene(7,'',TAGE,(u,d,t)=>{endcard(u,t,'押す力、流れる量、通りにくさ、仕事。','電気の基礎：ボルト・アンペア・オーム・ワット')},'bright');
cap(.8,6.5,'この4つがわかれば、発電所の話もぐっと近くなる。');ev(2,'big');
