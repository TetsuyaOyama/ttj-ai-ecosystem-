const TAGG=['STARTING A GAS TURBINE',GOLD],CY=350;
const PROF=[[230,120],[300,112],[560,58],[700,70],[900,122],[1030,140]];
function rad(px){for(let i=0;i<PROF.length-1;i++)if(px<=PROF[i+1][0]){const f=(px-PROF[i][0])/(PROF[i+1][0]-PROF[i][0]);return PROF[i][1]+(PROF[i+1][1]-PROF[i][1])*f}return 140}
function heat(px,fire){if(px<300)return'#5fb0ff';if(px<560)return mix('#5fb0ff','#ffb347',(px-300)/260);if(px<700)return fire?mix('#ffb347','#fff3c4',(px-560)/140):'#ffb347';return fire?mix('#fff3c4','#ff7a3c',(px-700)/330):'#ffb347'}
function gt(t,o={}){const hl=o.hl||'',A=k=>!hl||hl===k||hl==='all'?1:.38,spin=o.spin??1,fire=o.fire??1;
  // casing
  for(const s of[-1,1]){x.save();x.strokeStyle='rgba(200,214,235,.85)';x.lineWidth=3;x.beginPath();PROF.forEach((p,i)=>{const yy=CY+s*p[1];i?x.lineTo(p[0],yy):x.moveTo(p[0],yy)});x.stroke();x.restore()}
  // particles
  const n=o.n||90;for(let i=0;i<n;i++){const p=((t*.22*(o.flow??1))+rnd(i))%1,px=230+p*800,r=rad(px),yy=CY+(rnd(i+7)*2-1)*r*.86;if(Math.abs(yy-CY)<12)continue;const sec=px<560?'comp':px<700?'comb':'turb';circ(px,yy,px>560&&fire?4:3,heat(px,fire),{a:.85*A(sec),glow:px>560&&fire?'#ff9a3c':null,blur:8})}
  // blades
  const rows=(a,b,k)=>{for(let i=0;i<k;i++){const px=a+(b-a)*(i+.5)/k,r=rad(px)-4,rot=i%2===0;for(const s of[-1,1])line(px,CY+s*12,px,CY+s*r,rot?GOLD:'#6c7a92',rot?4:3,{a:(rot?.55+.45*Math.abs(Math.sin(t*14*spin+i)):.7)*A(a<560?'comp':'turb')})}};rows(310,555,12);rows(710,895,6);
  // combustor cans
  for(const s of[-1,1]){x.save();x.globalAlpha=A('comb');x.translate(630,CY+s*92);x.rotate(s*-.22);rr(-62,-24,124,48,22,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:3,glow:hl==='comb'?RED:null});if(fire){const fl=.7+.3*Math.sin(t*20+s);const g=x.createLinearGradient(-40,0,50,0);g.addColorStop(0,'rgba(255,243,196,.95)');g.addColorStop(1,'rgba(255,122,60,0)');x.fillStyle=g;x.beginPath();x.ellipse(0,0,46*fl,13,0,0,7);x.fill()}x.restore()}
  // shaft + generator
  line(210,CY,900,CY,'#8793a8',14);for(let i=0;i<24;i++){const px=214+((i*30+t*120*spin)%690);line(px,CY-6,px+8,CY+6,'#3c4658',3)}
  rr(70,CY-64,140,128,12,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:3,a:A('gen'),glow:hl==='gen'?GREEN:null});for(let i=0;i<5;i++)line(90+i*25,CY-44,90+i*25,CY+44,'rgba(143,211,166,.45)',3,{a:A('gen')});
  const L=[['発電機',140,'gen',GREEN],['圧縮機',430,'comp',BLUE],['燃焼器',630,'comb',RED],['タービン',800,'turb',GOLD]];L.forEach(l=>txt(l[0],l[1],CY+178,22,hl===l[2]||hl==='all'?l[3]:DIM,{w:900,a:o.labels===false?0:1}));
  if(o.arrows!==false){arrow(150,CY-150,250,CY-110,'#5fb0ff',{a:.9});txt('空気',140,CY-168,18,'#5fb0ff',{w:700});arrow(1040,CY,1120,CY,'#ff9a3c',{a:.9});txt('排気',1160,CY,18,'#ff9a3c',{w:700})}}
function gauge(px,py,label,val,col,a=1){rr(px,py,230,76,12,{fill:'rgba(6,12,24,.94)',stroke:col,lw:2.5,a,glow:col,blur:10});txt(label,px+18,py+24,16,DIM,{al:'left',w:700,a});txt(val,px+212,py+50,28,col,{al:'right',w:900,a})}
function ebar(parts,a,y=610){let px=240;rr(240,y-18,800,36,10,{fill:'#141d2c',a});parts.forEach(p=>{const w=800*p[1]/100;rr(px,y-18,w,36,6,{fill:p[2],a:a*.92,glow:p[2],blur:10});if(w>120)txt(p[0]+' '+Math.round(p[1])+'%',px+w/2,y+1,17,'#10151f',{w:900,a});px+=w});txt('燃料の熱',228,y+1,17,DIM,{al:'right',w:700,a})}
function rpmG(v,a=1){gauge(1010,90,'回転数',v,GOLD,a)}

scene(6,'',TAGG,(u,d,t)=>{bgPlant(t);x.save();x.globalAlpha=.5;gt(t,{labels:false,arrows:false,spin:.05,fire:0,flow:.05});x.restore();rr(0,0,W,H,0,{fill:'rgba(6,13,28,.55)'});title('ガスタービンの起動','止まった軸が、定格で回るまで',seg(u,.6,1.6),{y:330,size:84})},'deep');
cap(1,5.6,'数百トンの機械を、止まった状態から、毎分3,000回転まで持っていく。起動は、いちばん気を使う時間だ。');ev(.6,'ding');

scene(13,'ターニング ＝ まず、ゆっくり回しておく',TAGG,(u,d,t)=>{bgPlant(t);gt(t,{spin:.04,fire:0,flow:.03,arrows:false});rpmG('数 rpm');const a=seg(u,5,5.8);x.save();x.globalAlpha=a;x.strokeStyle=RED;x.lineWidth=4;x.setLineDash([10,8]);x.beginPath();x.moveTo(230,CY);x.quadraticCurveTo(565,CY+46,900,CY);x.stroke();x.restore();txt('止めたままだと、軸が自分の重さと熱でたわむ',640,600,20,RED,{w:900,a});
  pill('起動の前から、小さなモーターで軸をゆっくり回しつづける',640,110,GOLD,{a:seg(u,.6,1.2),size:19});pill('たわんだ軸で回すと、翼が車室をこする',640,650,GOLD,{a:seg(u,8.6,9.2),size:18})},'cool');
cap(.5,6.4,'起動の前から、軸は小さなモーターでゆっくり回されている。ターニングという。');cap(6.7,12.5,'長い軸は、止めたままにすると、自分の重さと熱の偏りでたわむ。たわんだまま回せば、翼が外側の壁をこすってしまう。');ev(.6,'tick');ev(5,'alarm');

scene(14,'回して、換気する',TAGG,(u,d,t)=>{bgPlant(t);const k=seg(u,1,9);gt(t,{spin:.1+k*.3,fire:0,flow:.2+k*.5,hl:'gen'});rpmG(Math.round(k*750)+' rpm');
  if(u>4)for(let i=0;i<8;i++){const p=((t*.4)+i/8)%1;circ(560+p*520,CY+(rnd(i)*2-1)*80,6,'#9aa7bd',{a:(1-p)*.7})}
  pill('発電機を、モーターとして使って軸を回す',380,110,GREEN,{a:seg(u,.6,1.2),size:18});pill('空気を通して、中に残った燃料ガスを追い出す',640,610,TEAL,{a:seg(u,4,4.6),size:19});pill('残ったガスに火がつけば、爆発になる',640,660,RED,{a:seg(u,8.4,9),size:18})},'road');
cap(.5,6.6,'いよいよ起動。まず、発電機をモーターとして使い、軸を回していく。電気を作る機械に、電気を入れて回すのだ。');cap(6.9,13.5,'そして、しばらく空気だけを通す。中や排気の通り道に燃料ガスが残っていると、点火のときに爆発するからだ。');ev(1,'start');ev(4,'whoosh');ev(8.4,'alarm');

scene(13,'点火',TAGG,(u,d,t)=>{bgPlant(t);const on=u>4;gt(t,{spin:.45,fire:on?1:0,flow:.7,hl:'comb'});rpmG('点火の回転数');if(u>3.4&&u<4.4)for(const s of[-1,1])for(let i=0;i<6;i++){const an=i*1.05;line(630,CY+s*92,630+Math.cos(an)*40,CY+s*92+Math.sin(an)*40,'#fff3c4',3,{a:1-(u-3.4)})}
  const C=[['燃料を、少しだけ入れる',1.4],['点火栓の火花で、火をつける',3.4],['炎の見張りが、全部の燃焼器で炎を確かめる',6]];C.forEach((c,i)=>{const a=seg(u,c[1],c[1]+.5);check(330,585+i*36,17,GREEN,a);txt(c[0],360,586+i*36,18,INK,{al:'left',w:700,a})});
  pill('決まった時間のうちに炎が確認できなければ、すぐ止めて換気からやり直す',640,110,RED,{a:seg(u,8.6,9.2),size:17})},'tense');
cap(.5,6,'決まった回転数まで上がったら、燃料を少しだけ入れ、点火栓の火花で火をつける。');cap(6.3,12.5,'炎の見張りが、すべての燃焼器に火が回ったことを確かめる。確認できなければ、すぐに止め、換気からやり直す。');ev(1.4,'tick');ev(3.4,'big');ev(6,'ok');

scene(15,'昇速 ＝ 自分の力で回りはじめる',TAGG,(u,d,t)=>{bgPlant(t);const k=seg(u,.5,13);gt(t,{spin:.45+k*.75,fire:1,flow:.7+k*.5});rpmG(Math.round(900+k*2100).toLocaleString()+' rpm');
  rr(240,590,800,30,8,{stroke:DIM,lw:2});const st=clamp(1-k*1.6,0,1);rr(240,590,800*st,30,8,{fill:GREEN,a:.7});txt('起動装置の助け',228,605,16,DIM,{al:'right',w:700});rr(240,634,800,30,8,{stroke:DIM,lw:2});rr(240,634,800*k,30,8,{fill:GOLD,a:.8});txt('タービン自身の力',228,649,16,DIM,{al:'right',w:700});
  if(k>.62)txt('ここからは自立',240+800*.64,572,16,GOLD,{w:900});pill('途中の回転数では、圧縮機が不安定になりやすい',640,100,RED,{a:seg(u,5,5.6)*(1-seg(u,10,10.6)),size:18});pill('空気の一部を逃がし、入口の羽根を絞って、通り抜ける',640,100,TEAL,{a:seg(u,10.6,11.2),size:18})},'road');
cap(.5,7,'炎がつくと、タービンが力を出しはじめる。回転が上がるにつれ、起動装置の助けは減り、ある回転数から先は自分の力だけで回る。');cap(7.3,14.5,'ただし、途中の回転数では圧縮機が不安定になりやすい。空気の一部を逃がし、入口の羽根を絞って、その領域を通り抜ける。');ev(.5,'up');ev(5,'alarm');ev(8.4,'ok');ev(10.6,'tick');

scene(14,'同期 ＝ 系統と、足並みをそろえる',TAGG,(u,d,t)=>{bgPlant(t);const k=ease(seg(u,2,8)),dph=(1-k)*t*3;axes(140,420,640,260,'時間','電圧',1);curve(px=>290+90*Math.sin((px-140)/40+t*4),140,780,BLUE,1,3);curve(px=>290+(70+20*k)*Math.sin((px-140)/(40-(1-k)*6)+t*4+dph),140,780,GOLD,1,3);txt('系統',800,230,18,BLUE,{al:'left',w:900});txt('発電機',800,350,18,GOLD,{al:'left',w:900});
  const C=[['周波数',k>.4],['電圧',k>.7],['波のタイミング',k>.97]];C.forEach((c,i)=>{rr(920,160+i*76,280,60,10,{fill:'rgba(8,16,30,.95)',stroke:c[1]?GREEN:DIM,lw:2.5,glow:c[1]?GREEN:null});txt(c[0],945,190+i*76,19,INK,{al:'left',w:900});if(c[1])check(1165,190+i*76,20,GREEN,1)});
  if(u>9){banner('遮断器を入れる（並列）',GREEN,seg(u,9,9.4),520,28)}pill('3つがそろった一瞬に、つなぐ',640,620,GOLD,{a:seg(u,10.4,11),size:19})},'cool');
cap(.5,8.6,'定格の回転数に達したら、電力系統につなぐ。その前に、周波数、電圧、波のタイミングを、系統にぴたりと合わせる。');cap(8.9,13.5,'3つがそろった一瞬に、遮断器を入れる。ずれたままつなぐと、軸に大きな衝撃が走る。');ev(4.4,'tick');ev(6.2,'tick');ev(8,'tick');ev(9,'big');

scene(14,'負荷を上げる ＝ 急がない',TAGG,(u,d,t)=>{bgPlant(t);axes(140,540,700,360,'時間','出力',1);const k=seg(u,1,11);curve(px=>{const f=(px-140)/700;return 540-(f<.25?f*1.2:(f<.55?.3:(.3+(f-.55)*1.5)))*340},140,140+700*k,GOLD,1,4);if(k>.3)txt('ここで待つ',140+700*.4,400,17,TEAL,{w:900});
  const C=[['金属は、急には温まらない',['外側と内側の温度差が','ひずみを生む'],RED,2],['後ろの設備を待つ',['ボイラと蒸気タービンが','温まるまで'],TEAL,5.6],['急ぐほど、寿命を削る',['速さと寿命の','取り引き'],GOLD,9]];C.forEach((c,i)=>{const a=seg(u,c[3],c[3]+.6);card(880,150+i*136,360,116,c[2],a,0);txt(c[0],900,186+i*136,18,c[2],{al:'left',w:900,a});txt(c[1][0],900,218+i*136,15,INK,{al:'left',w:700,a});txt(c[1][1],900,240+i*136,15,INK,{al:'left',w:700,a})})},'road');
cap(.5,7,'つながったら、燃料を増やして出力を上げていく。ただし、急がない。分厚い金属は急には温まらず、温度の差がひずみを生む。');cap(7.3,13.5,'後ろにあるボイラと蒸気タービンが温まるのも待つ。速く立ち上げるほど電気は早く売れるが、機械の寿命を削ることになる。');ev(1,'up');ev(5.6,'tick');ev(9,'alarm');

scene(13,'起動は、寿命を数える単位でもある',TAGG,(u,d,t)=>{bgPlant(t);R3(u,[['1回の起動は、何時間もの運転に相当する','温めて、冷やす。そのくり返しが、金属を疲れさせる',RED],['毎日止めて、毎日起こす運転がふえた','天気しだいの電源の、穴を埋める役目',GOLD],['だから、起動の回数を数える','運転時間と起動回数の両方で、点検の時期を決める',TEAL]],'速く、何度でも起動できることが、いまの価値',GREEN)},'bright');
cap(.5,6.6,'高温の部品は、温めて冷やすたびに疲れていく。1回の起動は、何時間もの連続運転と同じだけ、寿命を使う。');cap(6.9,12.5,'太陽光や風力がふえ、毎日止めて毎日起こす運転がふえた。速く、何度でも起動できることが、いまのガスタービンの価値になっている。');for(let i=0;i<3;i++)ev(.6+i*2.6,'tick');ev(8.4,'ok');

scene(7,'',TAGG,(u,d,t)=>{endcard(u,t,'回して、換気して、点火して、合わせる。','起動：止まった軸が、電気を送り出すまで')},'bright');
cap(.8,6.5,'ボタンひとつで始まる起動の裏で、機械は、ひとつずつ関門をくぐっている。');ev(2,'big');
