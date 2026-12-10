// 勤務のサイクルと体（講座 hire ch03）：隔日勤務、国の基準、ハイヤーの扱い、仮眠と休息期間
// 作り直し版：箱と文字を順に出すのをやめ、時計・空・まぶた・メーター・水位で見せる
const TF=['THE SHIFT CYCLE',GOLD],TXP=['体験記（筆者の体験）',GOLD2],TLAW=['事実 ・ 国の基準',TEAL],TNAP=['仮眠と休息期間',GOLD];
const SC_REST='#6fd0a0',SC_NAP=BLUE,SC_DK='#10151f';
// ---------- 台本内の小さな部品（sc 接頭辞）----------
const scLerp=(a,b,k)=>a+(b-a)*k;
const SC_X0=150,SC_W=980,scHx=h=>SC_X0+SC_W*h/24;          // 24 時間の定規（長さの目盛り）
function scNote(a=1,s='図は説明用のイメージ'){txt(s,1244,702,18,DIM,{al:'right',w:700,a})}
function scSrc(a=1){txt('令和6年4月1日施行 ・ 出典：厚生労働省',40,702,18,DIM,{al:'left',w:700,a})}
// 帯。p は 0〜1 の伸び具合。lab は伸びきったときに中へ書く字
function scBar(x1,x2,y,h,col,p,o={}){const w=(x2-x1)*p;if(w<=1)return;rr(x1,y,w,h,10,{fill:col,a:o.a??.92,glow:o.glow?col:null,blur:12});if(o.lab&&p>.97)txt(o.lab,o.al==='left'?x1+16:(x1+x2)/2,y+h/2+1,o.size||30,o.tc||SC_DK,{al:o.al,w:900})}
function scRule(y0,y1,a=1){for(let h=0;h<=24;h+=6){const px=scHx(h);line(px,y0+6,px,y1,'rgba(147,160,181,.22)',1.5,{a,dash:[3,8]});line(px,y0-2,px,y0+8,DIM,2,{a});txt(h+'',px,y0-22,26,DIM,{w:700,a})}line(SC_X0,y0+3,SC_X0+SC_W,y0+3,DIM,2,{a});txt('時間',SC_X0+SC_W+66,y0-22,24,DIM,{w:700,a})}
// 壁。sh は壁にぶつかった直後の 0〜1（ぶるっと揺れる）
function scWall(px,y0,y1,col,a=1,sh=0){const o=(sh>0&&sh<1)?Math.sin(sh*38)*(1-sh)*6:0;rr(px-6+o,y0,12,y1-y0,4,{fill:col,a,glow:col,blur:14})}
function scFlag(px,y0,y1,col,a=1){line(px,y0,px,y1,col,5,{a,glow:col});x.save();x.globalAlpha*=a;x.fillStyle=col;x.beginPath();x.moveTo(px+2,y0);x.lineTo(px+40,y0+14);x.lineTo(px+2,y0+28);x.closePath();x.fill();x.restore()}
// 太陽・月・空の帯
function scSky(x0,x1,y0,y1,days,a=1){const g=x.createLinearGradient(x0,0,x1,0),K=[[0,'#0a1124'],[.23,'#1c2a50'],[.3,'#2c4a74'],[.5,'#2f5a86'],[.7,'#3a4a78'],[.8,'#1a2146'],[1,'#0a1124']];
  for(let d=0;d<days;d++)K.forEach((k,i)=>{if(d>0&&i===0)return;g.addColorStop((d+k[0])/days,k[1])});
  x.save();x.globalAlpha*=a;x.fillStyle=g;x.beginPath();x.roundRect(x0,y0,x1-x0,y1-y0,14);x.fill();x.restore()}
function scSun(px,py,r,a=1){circ(px,py,r,'#FFE9B0',{a,glow:'#FFD77A',blur:24})}
function scMoon(px,py,r,a=1){x.save();x.globalAlpha*=a;x.shadowColor=GOLD2;x.shadowBlur=16;x.beginPath();x.arc(px,py,r,0,7);x.clip();x.fillStyle='#EFE3B8';x.beginPath();x.rect(px-r-2,py-r-2,2*r+4,2*r+4);x.arc(px+r*.5,py-r*.25,r*.85,0,7);x.fill('evenodd');x.restore()}
// ストップウォッチ。frac は 0〜1 の針の進み、on は計っているか
function scWatch(cx,cy,r,col,frac,on,a=1){rr(cx-12,cy-r-22,24,14,3,{fill:col,a:a*(on?1:.5)});circ(cx,cy,r,'rgba(8,16,30,.95)',{a});circ(cx,cy,r,col,{stroke:1,lw:4,a:a*(on?.95:.45),glow:on?col:null,blur:14});
  if(frac>0){x.save();x.globalAlpha*=a*(on?1:.55);x.strokeStyle=col;x.lineWidth=14;x.lineCap='butt';x.beginPath();x.arc(cx,cy,r-14,-Math.PI/2,-Math.PI/2+Math.min(frac,.9999)*Math.PI*2);x.stroke();x.restore()}
  const an=-Math.PI/2+frac*Math.PI*2;line(cx,cy,cx+Math.cos(an)*(r-26),cy+Math.sin(an)*(r-26),on?INK:DIM,5,{a});circ(cx,cy,7,on?INK:DIM,{a})}
// 目。lid は 0（ぱっちり）〜1（閉じる）
function scEye(cx,cy,rx,ry,lid,a=1,look=0){x.save();x.globalAlpha*=a;x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.save();x.clip();x.fillStyle='#ece6d2';x.fillRect(cx-rx,cy-ry,rx*2,ry*2);circ(cx+look,cy+6,ry*.64,'#3a6aa0');circ(cx+look,cy+6,ry*.3,'#05080e');
  const h=lid*ry*2;x.fillStyle='#2a3652';x.fillRect(cx-rx-2,cy-ry-2,rx*2+4,h+2);x.restore();
  x.strokeStyle=GOLD2;x.lineWidth=4;x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.stroke();
  if(lid>.04){const ly=cy-ry+h;x.strokeStyle=INK;x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(cx-rx,ly);x.quadraticCurveTo(cx,ly+ry*.45,cx+rx,ly);x.stroke()}
  x.strokeStyle='rgba(245,241,227,.7)';x.lineWidth=4;x.lineCap='round';x.beginPath();x.moveTo(cx-rx,cy-ry-20);x.quadraticCurveTo(cx,cy-ry-44,cx+rx,cy-ry-20);x.stroke();x.restore()}
function scZ(px,py,u,a=1,sz=1){for(let i=0;i<3;i++){const p=((u*.35)+i/3)%1;txt('Z',px+p*60*sz,py-p*90*sz,(34+p*34)*sz,'#9db9f7',{w:900,a:a*(1-p)*Math.min(1,p*6)})}}
// 街（窓の灯りが lit の割合だけつく）
function scTown(lit,a=1){const B=[[560,90,175],[660,110,120],[780,100,200],[890,120,140],[1020,100,185],[1130,110,130]];let n=0;
  B.forEach(b=>{rr(b[0],440-b[2],b[1],b[2],4,{fill:'#0c1630',stroke:'rgba(127,168,245,.35)',lw:2,a});const cols=Math.floor((b[1]-14)/26),rows=Math.floor((b[2]-14)/34);
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){n++;const on=rnd(n*1.7+3)<lit;rr(b[0]+14+i*26,440-b[2]+14+j*34,16,22,2,{fill:on?GOLD2:'#121c36',a:a*(on?.95:1),glow:on?GOLD2:null,blur:6})}})}
// 小さな車
function scCar(px,gy,s,lights,a=1){x.save();x.translate(px,gy);x.scale(s,s);car(0,0,{chip:false,lights,a});x.restore()}
function scHouse(px,py,s,a=1){x.save();x.globalAlpha*=a;x.strokeStyle=GOLD2;x.lineWidth=5;x.fillStyle='rgba(8,16,30,.92)';x.beginPath();x.moveTo(px-s*1.15,py-s*.5);x.lineTo(px,py-s*1.55);x.lineTo(px+s*1.15,py-s*.5);x.closePath();x.fill();x.stroke();x.beginPath();x.rect(px-s*.9,py-s*.5,s*1.8,s*1.2);x.fill();x.stroke();x.restore();
  rr(px+s*.15,py-s*.2,s*.5,s*.42,3,{fill:GOLD2,a,glow:GOLD2,blur:12});rr(px-s*.65,py+s*.05,s*.4,s*.65,3,{stroke:GOLD2,lw:3,a})}
// 海辺の景色（k：0 夜 → 1 朝）
function scSea(x0,y0,w,h,k,a=1){const hz=y0+h*.6;x.save();x.globalAlpha*=a;x.beginPath();x.roundRect(x0,y0,w,h,16);x.clip();
  const g=x.createLinearGradient(0,y0,0,hz);g.addColorStop(0,mix('#050a1a','#2f6ea6',k));g.addColorStop(1,k<.5?mix('#0c1a33','#d98b5f',k*2):mix('#d98b5f','#9cc4e8',(k-.5)*2));x.fillStyle=g;x.fillRect(x0,y0,w,hz-y0);
  for(let i=0;i<30;i++)circ(x0+rnd(i)*w,y0+rnd(i+50)*(hz-y0)*.8,rnd(i+7)*1.4+.5,'#dfe8ff',{a:(1-clamp(k*2))*.8});
  const sy=scLerp(hz+40,hz-78,ease(seg(k,.15,1)));circ(x0+w*.72,sy,28,'#FFE9B0',{glow:'#FFD77A',blur:30});
  const sg=x.createLinearGradient(0,hz,0,y0+h*.8);sg.addColorStop(0,mix('#0d2a4a','#2a6a9a',k));sg.addColorStop(1,'#0a1d36');x.fillStyle=sg;x.fillRect(x0,hz,w,y0+h*.8-hz);
  for(let i=0;i<7;i++){const yy=hz+10+i*11;line(x0+w*.72-(40-i*4)*(0.4+k),yy,x0+w*.72+(40-i*4)*(0.4+k),yy,'#FFE9B0',2.5,{a:seg(k,.2,.6)*(.8-i*.08)})}
  x.fillStyle='#161b24';x.fillRect(x0,y0+h*.8,w,h*.2);line(x0,y0+h*.8,x0+w,y0+h*.8,'rgba(147,160,181,.5)',2);x.restore();
  rr(x0,y0,w,h,16,{stroke:'rgba(147,160,181,.5)',lw:2,a})}
// 眠気の山（説明用の形。午前3〜4時が頂点）
const scBase=h=>.12+.1*clamp((h-15)/19);
const scS=h=>clamp(scBase(h)+.78*Math.exp(-Math.pow((h-27.5)/1.7,2)));
const scS2=h=>h<=27.7?scS(h):Math.max(scBase(h),scS(27.7)*Math.exp(-(h-27.7)/.12));
const scPX=h=>110+(h-15)*(1060/19),scPY=s=>640-s*125;
function scPlot(fn,h0,h1,col,lw,a,dash){if(h1<=h0)return;x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=lw;x.lineJoin='round';x.lineCap='round';if(dash)x.setLineDash(dash);else{x.shadowColor=col;x.shadowBlur=10}x.beginPath();const n=Math.max(2,Math.ceil((h1-h0)*12));for(let i=0;i<=n;i++){const h=h0+(h1-h0)*i/n,px=scPX(h),py=scPY(fn(h));i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();x.restore()}

// ===== 1 題 =====
scene(6,'',TF,(u,d,t)=>{bgPlant(t);
  const cx=640,cy=420,R=100;ring(cx,cy+60,R,'rgba(147,160,181,.55)',seg(u,.2,.8),3);
  for(let h=0;h<12;h++){const an=h*Math.PI/6-Math.PI/2;line(cx+Math.cos(an)*(R-12),cy+60+Math.sin(an)*(R-12),cx+Math.cos(an)*R,cy+60+Math.sin(an)*R,DIM,3,{a:seg(u,.2,.8)})}
  const an1=-Math.PI/2+u*1.4,an2=an1*.08-Math.PI/2;line(cx,cy+60,cx+Math.cos(an1)*(R-24),cy+60+Math.sin(an1)*(R-24),GOLD,5,{a:seg(u,.3,.9)});line(cx,cy+60,cx+Math.cos(an2)*(R-52),cy+60+Math.sin(an2)*(R-52),INK,6,{a:seg(u,.3,.9)});circ(cx,cy+60,7,GOLD,{a:seg(u,.3,.9)});
  title('勤務のサイクルと体','隔日勤務と、休息の決まり',seg(u,.6,1.6),{y:210,size:76})},'warm');
cap(.8,5.6,'長い勤務のあとに、長い休みが入る。隔日勤務の、体と決まりを見ていこう。');ev(.7,'ding');

// ===== 2 日勤は 1 日の中。隔日勤務は夜をまたぐ（入口＋体験記の勤務）=====
scene(14,'日勤と、夜をまたぐ勤務',TF,(u,d,t)=>{bgPlant(t);
  const X0=140,SW=1000,hx=h=>X0+SW*h/72,Y0=180,Y1=540,a0=out(seg(u,.2,.9));
  scSky(X0,X0+SW,Y0,Y1,3,a0*.92);[12,36,60].forEach(h=>scSun(hx(h),Y0+32,15,a0));[24,48].forEach(h=>scMoon(hx(h),Y0+32,19,a0));
  [24,48].forEach(h=>line(hx(h),Y0,hx(h),Y1,'rgba(245,241,227,.32)',2,{a:a0,dash:[4,8]}));
  ['1日目','2日目','3日目'].forEach((s,i)=>txt(s,hx(12+24*i),Y1+30,30,INK,{w:900,a:a0}));
  // 日勤：1 日の中に収まる
  const dimD=1-.62*seg(u,3.6,4.4);
  txt('日勤',X0+16,250,32,TEAL,{al:'left',w:900,a:seg(u,1,1.6)});
  [0,1,2].forEach(i=>scBar(hx(8.5+24*i),hx(17.5+24*i),276,50,TEAL,seg(u,1.4+i*.55,1.95+i*.55),{a:.92*dimD}));
  // 隔日勤務：夜をまたぐ
  const ra=seg(u,4.2,4.8);txt('隔日勤務',X0+16,376,32,GOLD,{al:'left',w:900,a:ra});pill('体験記（筆者の体験）',X0+16+128+24+123,376,GOLD2,{a:ra,size:22});
  const p1=seg(u,4.6,8.2),hd1=scLerp(hx(15),hx(34),p1);
  scBar(hx(15),hx(34),398,60,GOLD,p1);
  if(p1>0){const mid=(hx(15)+hd1)/2;txt(p1>=1?'約19時間':Math.round(19*p1)+'時間',mid,429,38,SC_DK,{w:900})}
  txt('出社 15時',hx(15),494,28,GOLD2,{w:900,a:seg(u,4.6,5.2)});txt('戻り 翌朝10時',hx(34),494,28,GOLD2,{w:900,a:seg(u,8.2,8.8)});
  txt('（この講座の計算）',hx(24.5),526,22,DIM,{w:700,a:seg(u,8.6,9.2)});
  const fl=seg(u,6.3,6.5)*(1-seg(u,7.4,7.9));if(fl>0){line(hx(24),Y0,hx(24),Y1,GOLD2,4,{a:fl,glow:GOLD2});txt('日付が変わる',hx(24),242,28,GOLD2,{w:900,a:fl});ring(hx(24),428,30+(1-fl)*40,GOLD2,fl*.8,3)}
  // 長めの休み、また出勤
  const ra2=seg(u,8.8,9.6);if(ra2>0){rr(hx(34)+6,398,hx(63)-hx(34)-12,60,10,{fill:'rgba(111,208,160,.16)',stroke:SC_REST,lw:3,dash:[9,8],a:ra2});txt('長めの休み',(hx(34)+hx(63))/2,428,36,SC_REST,{w:900,a:ra2})}
  const p2=seg(u,9.8,11.2);scBar(hx(63),hx(72),398,60,GOLD,p2);if(p2>0)arrow(hx(72)+6,428,hx(72)+54,428,GOLD,{a:p2*.9,lw:4});
  txt('15時 また出勤',hx(63),494,28,GOLD2,{w:900,a:seg(u,9.8,10.4)});
  pill('1回の勤務が、2日にまたがる',640,626,GOLD,{a:win(u,6.2,8.6,.4),size:30});
  pill('そのあとに、長めの休みが入る',640,626,SC_REST,{a:win(u,8.8,11.6,.4),size:30});
  pill('たまに休みがありました',640,626,GOLD2,{a:seg(u,11.8,12.4),size:30})},'road');
cap(.4,4.4,'1日の中で終わる働き方を、日勤と呼ぶ。');cap(4.6,8.8,'15時に出社して、翌朝10時に戻る。およそ19時間、2日にまたがる。');cap(9,13.8,'長めの休みのあと、また15時に出勤。この働き方を、隔日勤務と呼ぶ。');
ev(1.9,'tick');ev(2.5,'tick');ev(3.1,'tick');ev(4.6,'whoosh');ev(6.3,'ding');ev(8.3,'ok');ev(9.8,'tick');

// ===== 3 体が眠くなる：午前3〜4時（体験記のディープ情報）=====
scene(12,'午前3時から4時、まぶたが重くなる',TXP,(u,d,t)=>{bgPlant(t);
  let h;if(u<.8)h=21.5;else if(u<5.6)h=scLerp(21.5,27.5,(u-.8)/4.8);else if(u<7.4)h=scLerp(27.5,27.7,(u-5.6)/1.8);else if(u<10)h=scLerp(27.7,28,(u-7.4)/2.6);else h=scLerp(28,34,out(seg(u,10,11.8)));
  const nap=u>=7.4,sNow=nap?scS2(h):scS(h),a0=out(seg(u,.2,.9));
  // 目：夜が更けるほど、まぶたが落ちる
  const closed=seg(u,6.8,7.5)*(1-seg(u,9.8,10.4)),lid=Math.max(clamp(.08+sNow*.95+Math.sin(u*4)*.05*sNow,0,.95),closed),bob=Math.sin(u*2.2)*8*sNow*(1-closed);
  scEye(190,320+bob,66,48,lid,a0,6);scEye(350,320+bob,66,48,lid,a0,6);
  if(closed>.5)scZ(420,280,u,closed);
  const hh=Math.floor(h)%24,mm=Math.floor((h%1)*60);txt(String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0'),270,440,70,INK,{w:900,a:a0,glow:BLUE,blur:24});
  // 街：窓の明かりが消えていく
  const lit=clamp(1-(h-21.5)/6.5)*.92+.04;scTown(lit,a0);
  rr(540,440,700,36,4,{fill:'#06090f',a:a0});const off=(u<6?t*140:0)%80;for(let i=0;i<9;i++){const lx=560+i*80-off;if(lx>548&&lx+40<1236)line(lx,458,lx+40,458,'rgba(245,241,227,.3)',4,{a:a0*(u<6?1:0)})}
  const cx=u<6?760:u<7.4?scLerp(760,1050,ease(seg(u,6,7.4))):u<11?1050:scLerp(1050,1500,ease(seg(u,11,12)));
  scCar(cx,472,.5,u<7.2||u>=10.4?.8:0,a0);
  if(u>=7.4&&u<10){const q=seg(u,7.4,10);circ(870,362,48,'rgba(8,16,30,.95)');circ(870,362,48,GOLD,{stroke:1,lw:6,a:.25});x.save();x.strokeStyle=GOLD;x.lineWidth=8;x.lineCap='round';x.beginPath();x.arc(870,362,48,-Math.PI/2,-Math.PI/2+q*Math.PI*2);x.stroke();x.restore();
    txt('15〜20分',870,362,26,INK,{w:900})}
  // 眠気の山
  {line(110,640,1170,640,DIM,2,{a:a0});[[15,'15'],[18,'18'],[21,'21'],[24,'0'],[27,'3'],[30,'6'],[33,'9']].forEach(k=>{line(scPX(k[0]),640,scPX(k[0]),648,DIM,2,{a:a0});txt(k[1],scPX(k[0]),674,26,DIM,{w:700,a:a0})});txt('時',scPX(34.7),674,24,DIM,{w:700,a:a0});txt('眠気',140,530,32,TEAL,{al:'left',w:900,a:a0})}
  const bd=seg(u,2.8,3.6);if(bd>0){rr(scPX(27),508,scPX(28)-scPX(27),132,6,{fill:'rgba(240,117,106,.18)',a:bd});txt('午前3〜4時',(scPX(27)+scPX(28))/2,490,32,RED,{w:900,a:bd,glow:RED,blur:12})}
  const hc=nap?27.7:h;scPlot(scS,15,Math.min(hc,34),GOLD,5,a0);
  if(nap){scPlot(scS,27.7,34,DIM,3,.8,[6,8]);scPlot(scS2,27.7,Math.min(h,34),SC_REST,5,1)}
  circ(scPX(h),scPY(sNow),11,mix(TEAL,RED,sNow),{glow:mix(TEAL,RED,sNow),blur:18});
  pill('街の明かりが消え始める',880,222,GOLD2,{a:seg(u,3.4,4)*(1-seg(u,6,6.6)),size:26});
  pill('安全な場所に停めて、シートを倒す',880,222,SC_REST,{a:win(u,6.6,10.2,.4),size:26});
  if(u>=8){const a=seg(u,8,8.6);line(1010,546,1060,546,DIM,3,{a,dash:[6,8]});txt('走り続ける',1074,546,28,DIM,{al:'left',w:700,a});line(1010,584,1060,584,SC_REST,5,{a});txt('短く眠る',1074,584,28,SC_REST,{al:'left',w:900,a})}
  scNote(seg(u,.8,1.4),'図は説明用のイメージ・筆者の感覚')},'deep');
cap(.4,5.8,'夜が更けるほど、まぶたが重い。いちばん眠いのは、街の明かりが消え始める午前3時から4時。');cap(6,9.6,'無理に走り続けるより、安全な場所に停めて、15分から20分だけ深く眠る。');cap(9.8,11.8,'その方が朝まで安全に走れると、筆者は感じていた。');
ev(3.6,'tick');ev(5.6,'alarm');ev(7.2,'down');ev(9.8,'wake');ev(10.6,'ok');

// ===== 4 拘束時間と休息期間：2 つのストップウォッチ =====
scene(11,'拘束時間と休息期間は、別々に数える',TLAW,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.2,.8)),BX0=100,BX1=1180,E1=620,E2=940,BY=500,BH=70;
  const px=u<1?BX0:u<4.6?scLerp(BX0,E1,seg(u,1,4.6)):u<5.4?E1:u<8.4?scLerp(E1,E2,seg(u,5.4,8.4)):u<8.7?E2:scLerp(E2,BX1,seg(u,8.7,10.4));
  const gRun=(u>=1&&u<4.6)||(u>=8.7),rRun=u>=5.4&&u<8.4;
  const gF=u<1?0:u<4.6?seg(u,1,4.6):u<8.7?1:seg(u,8.7,10.4),rF=u<5.4?0:u<8.4?seg(u,5.4,8.4):1;
  pill('国の基準（改善基準告示）',640,200,TEAL,{a:a0,size:28});
  scWatch(330,284,64,GOLD,gF,gRun,a0);scWatch(950,284,64,SC_REST,rF,rRun,a0);
  txt('拘束時間',330,382,40,GOLD,{w:900,a:a0});txt('始業から終業まで（休憩も含む）',330,418,24,INK,{w:700,a:a0});
  txt('休息期間',950,382,40,SC_REST,{w:900,a:a0});txt('勤務と勤務の間の、自由に使える時間',950,418,24,INK,{w:700,a:a0});
  txt(gRun?'計測中':'停止',330+84,284,26,gRun?INK:DIM,{al:'left',w:900,a:a0*(u>1?1:0)});txt(rRun?'計測中':'停止',950+84,284,26,rRun?INK:DIM,{al:'left',w:900,a:a0*(u>1?1:0)});
  // 時間の帯：勤務 → 休息 → 勤務
  const lit=(x1,x2)=>clamp((px-x1)/(x2-x1));
  rr(BX0,BY,E1-BX0,BH,10,{fill:GOLD,a:.3*a0});rr(BX0,BY,(E1-BX0)*lit(BX0,E1),BH,10,{fill:GOLD,a:.95*a0,glow:GOLD,blur:10});
  rr(E1+4,BY,E2-E1-8,BH,10,{fill:'rgba(111,208,160,.10)',stroke:SC_REST,lw:3,dash:[9,8],a:a0});rr(E1+4,BY,(E2-E1-8)*lit(E1,E2),BH,10,{fill:SC_REST,a:.85*a0,glow:SC_REST,blur:10});
  rr(E2,BY,BX1-E2,BH,10,{fill:GOLD,a:.3*a0});rr(E2,BY,(BX1-E2)*lit(E2,BX1),BH,10,{fill:GOLD,a:.95*a0,glow:GOLD,blur:10});
  const kq=seg(px,330,400);rr(330,BY+10,70,BH-20,8,{fill:'#0a1426',stroke:GOLD2,lw:2.5,a:a0,glow:kq>0&&kq<1?GOLD2:null,blur:12});txt('休憩',365,BY+BH/2+1,26,GOLD2,{w:900,a:a0});
  txt('勤務',210,BY+BH/2+1,32,SC_DK,{w:900,a:a0});txt('休息期間',780,BY+BH/2+1,32,lit(E1,E2)>.5?SC_DK:SC_REST,{w:900,a:a0});txt('勤務',1060,BY+BH/2+1,32,lit(E2,BX1)>.3?SC_DK:GOLD,{w:900,a:a0});
  [[BX0,'始業'],[E1,'終業'],[E2,'始業']].forEach(k=>{line(k[0],BY+BH,k[0],BY+BH+16,DIM,2,{a:a0});txt(k[1],k[0],BY+BH+36,26,DIM,{w:700,a:a0})});
  pill('休憩も、拘束時間のうち',365,464,GOLD2,{a:win(u,2.6,4.4,.3),size:24});
  line(px,BY-24,px,BY+BH+4,INK,3,{a:a0*.9});arrow(px,BY-44,px,BY-14,INK,{lw:4,h:11,a:a0});
  const fz=seg(u,4.6,5.0)*(1-seg(u,5.8,6.2));if(fz>0)ring(E1,BY+BH/2,30+(1-fz)*50,GOLD2,fz*.9,4)},'cool');
cap(.4,5.2,'運転者の働き方には、国の基準がある。拘束時間は、始業から終業まで。休憩も含む。');cap(5.4,10.6,'休息期間は、勤務と勤務の間の、自由に使える時間。疲れがたまるのを防ぐ目安だ。');
ev(1,'tick');ev(2.6,'tick');ev(4.6,'ok');ev(5.4,'whoosh');ev(8.4,'ok');ev(8.7,'tick');

// ===== 5 タクシーの拘束時間：壁にぶつかる帯、満ちるタンク =====
scene(17,'タクシーの数字：拘束時間',TLAW,(u,d,t)=>{bgPlant(t);
  const aA=out(seg(u,.2,.8))*(1-seg(u,10,10.6));
  if(aA>0){scRule(215,610,aA);
    // 日勤：13 の壁、15 まで延ばせる
    txt('日勤',156,262,32,TEAL,{al:'left',w:900,a:aA*seg(u,.8,1.4)});rr(scHx(0),282,scHx(24)-scHx(0),52,10,{stroke:'rgba(147,160,181,.35)',lw:2,dash:[6,8],a:aA});rr(scHx(0),444,scHx(24)-scHx(0),50,10,{stroke:'rgba(147,160,181,.35)',lw:2,dash:[6,8],a:aA});rr(scHx(0),504,scHx(24)-scHx(0),42,10,{stroke:'rgba(147,160,181,.25)',lw:2,dash:[6,8],a:aA});txt('隔日勤務',156,424,32,GOLD,{al:'left',w:900,a:aA*seg(u,1.2,1.8)});
    const pA=seg(u,1.2,3.2);scBar(scHx(0),scHx(13),282,52,TEAL,pA,{a:.92*aA});if(pA>=1)txt('13時間以内',scHx(6.5),309,30,SC_DK,{w:900,a:aA});
    const wm=ease(seg(u,3.7,4.7)),wx=scLerp(scHx(13),scHx(15),wm);scWall(wx,266,350,TEAL,aA*seg(u,2.9,3.2),seg(u,3.2,3.9));
    if(wm>0){rr(scHx(13)+4,282,(scHx(15)-scHx(13))*wm-4,52,8,{stroke:TEAL,lw:3,dash:[7,7],fill:'rgba(92,195,199,.14)',a:aA})}
    txt('延長するときは、15時間まで',scHx(14)+8,372,28,TEAL,{al:'left',w:900,a:aA*seg(u,4.8,5.4)});
    // 隔日：22 の壁、2 回の平均 21
    const pB=seg(u,5.6,7.4);scBar(scHx(0),scHx(22),444,50,GOLD,pB,{a:.92*aA});if(pB>=1)txt('22時間以内',scHx(11),469,30,SC_DK,{w:900,a:aA});txt('1回目',166,469,22,SC_DK,{al:'left',w:900,a:aA*(pB>.15?1:0)});
    scWall(scHx(22),430,556,GOLD,aA*seg(u,6.9,7.4),seg(u,7.4,8.1));
    const pC=seg(u,7.8,9);scBar(scHx(0),scHx(20),504,42,'rgba(217,184,74,.75)',pC,{a:aA});txt('2回目',166,525,22,SC_DK,{al:'left',w:900,a:aA*(pC>.15?1:0)});
    const av=seg(u,9,9.6);if(av>0){line(scHx(21),420,scHx(21),566,RED,4,{a:aA*av,dash:[8,6],glow:RED});txt('2回の平均で 21時間以内',scHx(21)-12,592,30,RED,{al:'right',w:900,a:aA*av})}
    scNote(aA*seg(u,9.2,9.8),'2回目の長さは説明用のイメージ')}
  // 1 か月：タンクの水位
  const aB=seg(u,10.6,11.2);
  if(aB>0){const TB=585,TT=195,yy=h=>TB-(h-190)*3.5,tank=(cx,col,label)=>{rr(cx-110,TT,220,TB-TT,12,{stroke:DIM,lw:3,a:aB});txt(label,cx,TB+44,38,col,{w:900,a:aB});
      x.save();x.globalAlpha*=aB;x.strokeStyle=DIM;x.lineWidth=3;x.beginPath();x.moveTo(cx-110,560);x.lineTo(cx-50,552);x.lineTo(cx-10,568);x.lineTo(cx+40,552);x.lineTo(cx+110,562);x.stroke();x.restore()};
    const C1=250,C2=830;tank(C1,TEAL,'日勤');tank(C2,GOLD,'隔日勤務');
    // 日勤：蓋が 299 から 288 へ下がる
    const dr=ease(seg(u,11.7,12.7)),lid1=scLerp(yy(299),yy(288),dr);
    line(C1-120,yy(299),C1+120,yy(299),DIM,2.5,{a:aB*dr,dash:[6,6]});txt('改正前は 299時間以内',C1+130,yy(299)-4,26,DIM,{al:'left',w:700,a:aB*seg(u,12.4,13)});
    // 水位
    const f1=ease(seg(u,12.9,14.9)),f2=f1;[[C1,TEAL,lid1],[C2,GOLD,yy(262)]].forEach(q=>{const top=TB-(TB-q[2])*f1;rr(q[0]-104,top,208,TB-top-6,6,{fill:q[1],a:.62*aB});for(let k=1;k*26<TB-top-8;k++)line(q[0]-104,TB-6-k*26,q[0]+104,TB-6-k*26,'rgba(8,16,30,.55)',3,{a:aB})});
    rr(C1-124,lid1-7,248,14,5,{fill:TEAL,a:aB,glow:TEAL,blur:14});rr(C2-124,yy(262)-7,248,14,5,{fill:GOLD,a:aB,glow:GOLD,blur:14});
    txt('288時間以内',C1+130,yy(288)+34,40,INK,{al:'left',w:900,a:aB*seg(u,12.4,13)});pill('令和6年4月1日から',C1+250,yy(288)+90,TEAL,{a:aB*seg(u,13.2,13.8),size:24});
    txt('262時間以内',C2+130,yy(262)+4,38,INK,{al:'left',w:900,a:aB*seg(u,13.4,14)});txt('改正前も同じ',C2+130,yy(262)+46,28,DIM,{al:'left',w:700,a:aB*seg(u,14.2,14.8)});
    scNote(aB*seg(u,11,11.6),'目盛りの下の方は省略した図')}
  scSrc()},'tense');
cap(.4,5.4,'日勤は、1日の拘束時間が13時間以内。延長するときは、15時間まで。');cap(5.6,10.2,'隔日勤務は22時間以内。2回の隔日勤務を平均して、1回あたり21時間以内。');cap(10.8,16.8,'1か月は、日勤が288時間以内（改正前は299時間）。隔日勤務は262時間以内。');
ev(1.4,'tick');ev(3.2,'thud');ev(4.2,'whoosh');ev(5.8,'tick');ev(7.4,'thud');ev(9,'ok');ev(11.7,'down');ev(12.7,'thud');ev(13.8,'up');

// ===== 6 タクシーの休息期間：下回らない柵、努める旗 =====
scene(9,'タクシーの数字：休息期間',TLAW,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.2,.8));scRule(215,610,a0);
  // 日勤：9 の柵と 11 の旗
  txt('日勤',156,262,32,TEAL,{al:'left',w:900,a:a0*seg(u,.8,1.4)});txt('隔日勤務',156,470,32,GOLD,{al:'left',w:900,a:a0*seg(u,1.2,1.8)});rr(scHx(0),282,scHx(24)-scHx(0),52,10,{stroke:'rgba(147,160,181,.35)',lw:2,dash:[6,8],a:a0});rr(scHx(0),490,scHx(24)-scHx(0),52,10,{stroke:'rgba(147,160,181,.35)',lw:2,dash:[6,8],a:a0});
  const pA=seg(u,1.2,3.6),hA=11*pA;scBar(scHx(0),scHx(11),282,52,SC_REST,pA);if(pA>0)txt(Math.floor(hA)+'時間',scHx(Math.max(hA,2)/2),309,30,SC_DK,{w:900,a:hA>1.2?1:0});
  const f1=seg(u,3.1,3.5)*(1-seg(u,3.9,4.4)*.45);scWall(scHx(9),266,350,RED,a0*seg(u,.8,1.4),0);if(f1>0)ring(scHx(9),308,24+(1-f1)*34,RED,f1*.8,4);
  scFlag(scHx(11),270,334,GREEN,a0*seg(u,3.6,4.1));
  txt('9時間を下回らない',scHx(9)+22,376,28,RED,{al:'right',w:900,a:a0*seg(u,3.2,3.8)});txt('継続11時間を与えるよう努める',scHx(9)+60,416,28,GREEN,{al:'left',w:900,a:a0*seg(u,3.8,4.4)});
  // 隔日勤務：22 の柵と 24 の旗
  const pB=seg(u,5.4,8.2),hB=24*pB;scBar(scHx(0),scHx(24),490,52,SC_REST,pB);if(pB>0)txt(Math.floor(hB)+'時間',scHx(Math.max(hB,3)/2),517,30,SC_DK,{w:900,a:hB>1.5?1:0});
  scWall(scHx(22),474,558,RED,a0*seg(u,4.8,5.4),0);const f2=seg(u,7.9,8.3)*(1-seg(u,8.6,9)*.45);if(f2>0)ring(scHx(22),516,24+(1-f2)*34,RED,f2*.8,4);
  scFlag(scHx(24)-2,480,544,GREEN,a0*seg(u,8.2,8.7));
  txt('22時間を下回らない',scHx(22)+20,586,28,RED,{al:'right',w:900,a:a0*seg(u,8,8.6)});txt('継続24時間を与えるよう努める',1244,626,28,GREEN,{al:'right',w:900,a:a0*seg(u,8.4,9)});scSrc()},'tense');
cap(.4,4.8,'休息期間は、日勤で継続11時間を与えるよう努めるのが基本。9時間は下回らない。');cap(5,8.8,'隔日勤務は、継続24時間を与えるよう努めるのが基本。22時間は下回らない。');
ev(1.4,'tick');ev(3.2,'no');ev(3.8,'ok');ev(5.6,'tick');ev(7.9,'no');ev(8.4,'ok');

// ===== 7 ハイヤー：タクシーの物差しは当てられない =====
scene(14,'ハイヤーには、拘束時間の基準が適用されない',TLAW,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.2,.8));txt('ここでのハイヤー ＝ 運送の引受けが営業所のみで行われる車',640,200,26,DIM,{w:700,a:seg(u,.4,1)});
  scRule(272,520,a0);
  txt('ハイヤー：体験記の勤務',156,318,28,GOLD2,{al:'left',w:900,a:seg(u,.8,1.4)});
  const p=seg(u,1.2,2.9);scBar(scHx(0),scHx(19),342,76,GOLD2,p);if(p>=1)txt('約19時間（この講座の計算）',scHx(9.5),381,32,SC_DK,{w:900});
  // タクシーの物差しが、下からハイヤーの帯にあてられる
  const ra=seg(u,3,3.6),rise=ease(seg(u,4,5)),ry=scLerp(560,432,rise),fade=seg(u,5.4,6.2),gone=1-seg(u,6.8,7.4);
  if(ra>0&&gone>0){const al=ra*gone*(1-fade*.45);rr(scHx(0),ry,scHx(22)-scHx(0),66,8,{fill:'rgba(92,195,199,.18)',stroke:TEAL,lw:3,dash:fade>0?[8,8]:null,a:al});
    for(let h=0;h<=22;h++)line(scHx(h),ry,scHx(h),ry+(h%6?10:20),TEAL,2,{a:al*.9});
    txt('タクシーの隔日勤務の基準　22時間以内',scHx(11),ry+44,28,TEAL,{w:900,a:al*(1-fade*.6)});
    if(fade>0){const s=28,cy=ry+33;line(scHx(11)-s,cy-s,scHx(11)+s,cy+s,RED,8,{a:fade*gone});line(scHx(11)-s,cy+s,scHx(11)+s,cy-s,RED,8,{a:fade*gone})}}
  pill('この基準は、ハイヤーには適用されない',640,562,RED,{a:seg(u,5.6,6.2)*gone,size:32});
  // 休息期間は必要
  const r=seg(u,6.6,7.8);if(r>0){const g=x.createLinearGradient(scHx(19),0,scHx(24),0);g.addColorStop(0,'rgba(111,208,160,.95)');g.addColorStop(1,'rgba(111,208,160,.4)');x.save();x.globalAlpha=r;rr(scHx(19)+4,342,(scHx(24)-scHx(19)-4)*r,76,10,{fill:g});x.restore();txt('休息期間は必要',scHx(21.5),381,26,SC_DK,{w:900,a:r>.9?1:0})}
  txt('勤務終了後に、必要な睡眠時間を確保できる休息期間を与えなければならない',640,468,27,SC_REST,{w:900,a:seg(u,7.6,8.4)});
  // 時間外労働の限度：3 段の柱
  const hd=seg(u,8.8,9.4);txt('時間外労働の',60,614,28,INK,{al:'left',w:900,a:hd});txt('限度',60,650,28,INK,{al:'left',w:900,a:hd});
  const P=[[360,60,'月45時間',BLUE,9.2],[640,95,'年360時間',TEAL,10.2],[920,130,'年960時間まで',GOLD,11.2]];
  P.forEach((q,i)=>{const k=ease(seg(u,q[4],q[4]+.8));if(k>0){const hh=q[1]*k;rr(q[0],690-hh,240,hh,10,{fill:q[3],a:.9,glow:q[3],blur:10});if(k>.95){if(i<2)txt(q[2],q[0]+120,690-q[1]/2,30,SC_DK,{w:900});else{txt('臨時でも',q[0]+120,690-q[1]/2-20,28,SC_DK,{w:900});txt(q[2],q[0]+120,690-q[1]/2+16,28,SC_DK,{w:900})}}}});
  const rf=seg(u,12.2,12.9);if(rf>0){line(900,546,1180,546,RED,5,{a:rf,glow:RED});txt('これ以上は超えられない',1040,520,26,RED,{w:900,a:rf})}
  scNote(seg(u,9,9.6),'柱の高さは説明用のイメージ')},'cool');
cap(.4,5.6,'ここが大切だ。拘束時間などの基準は、ハイヤーの運転者には適用されない。');cap(5.8,9.4,'ただし、ハイヤーでも、勤務が終わったあとの休息期間は必要になる。');cap(9.6,13.8,'時間外労働は、月45時間・年360時間が限度。臨時でも年960時間まで。');
ev(1.2,'tick');ev(3.6,'whoosh');ev(5,'thud');ev(5.6,'no');ev(7.2,'ok');ev(9.2,'tick');ev(10.2,'tick');ev(11.2,'tick');ev(12.2,'thud');

// ===== 8 仮眠は、長い勤務を支える手当て（特例）=====
scene(10,'仮眠は、長い勤務を支える手当て',TLAW,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.2,.8));pill('基準の特例',640,196,TEAL,{a:seg(u,.3,.9),size:28});scRule(262,470,a0);
  txt('隔日勤務で、車庫待ちなどの一定の場合',640,520,28,TEAL,{w:900,a:seg(u,2.6,3.2)});
  const p=seg(u,1,2.4);scBar(scHx(0),scHx(22),340,64,GOLD,p);if(p>=1)txt('22時間以内',scHx(5),372,30,SC_DK,{w:900,a:1-seg(u,3.4,3.8)*.0});
  const ext=ease(seg(u,5,6.1)),wx=scLerp(scHx(22),scHx(24),ext);scWall(wx,320,424,GOLD,seg(u,1.9,2.3),seg(u,2.4,3.1));
  // 夜間 4 時間以上の仮眠ブロック（4 時間ぶんの幅）が落ちてくる
  const nk=ease(seg(u,3.4,4.3)),ny=scLerp(250,332,nk);
  if(nk>0){rr(scHx(9),ny,scHx(4)-scHx(0)+0,80,12,{fill:SC_NAP,a:.95,glow:SC_NAP,blur:14});txt('仮眠',scHx(11),ny+40,32,SC_DK,{w:900});scZ(scHx(13)+10,ny+8,u,nk*.9,.8)}
  txt('夜間に4時間以上の仮眠時間',scHx(11),452,26,SC_NAP,{w:900,a:seg(u,4.3,4.9)});
  if(ext>0){rr(scHx(22)+4,340,(scHx(24)-scHx(22))*ext-4,64,8,{stroke:GOLD,lw:3,dash:[7,7],fill:'rgba(217,184,74,.2)'})}
  txt('2暦日の拘束時間を24時間まで',640,584,34,INK,{w:900,a:seg(u,6,6.8)});
  pill('仮眠は、長い勤務を支える大事な手当て',640,650,SC_NAP,{a:seg(u,7.4,8),size:30})},'warm');
cap(.4,4.6,'隔日勤務の拘束時間は22時間以内。車庫待ちなどの一定の場合には、特例がある。');cap(4.8,7.2,'夜間に4時間以上の仮眠時間を与えるなどの要件を満たすと、');cap(7.4,9.6,'2暦日の拘束時間を24時間まで延ばせる。');
ev(1.9,'thud');ev(3.6,'drop');ev(5,'whoosh');ev(6.1,'ok');ev(7.4,'tick');

// ===== 9 仮眠と休息期間：眠っても、進むのは拘束時間のメーターだけ（見せ場）=====
scene(15,'仮眠は、休息期間の代わりにならない',TNAP,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.2,.8)),RX=100,RE=760,RF=1180,PY=456,PH=52,PHY=178,PHH=236;
  const px=u<1?RX:u<2.2?scLerp(RX,330,seg(u,1,2.2)):u<6.2?scLerp(330,520,seg(u,2.2,6.2)):u<7.4?scLerp(520,RE,seg(u,6.2,7.4)):u<8?RE:u<10.2?scLerp(RE,RF,seg(u,8,10.2)):RF;
  // ---- 景色（海辺 → 家）----
  const sea=1-seg(u,7.6,8.4),k=clamp(.05+.85*seg(u,2.2,6.2)+(u>6.2?.1:0));
  if(sea>0){scSea(RX,PHY,RF-RX,PHH,k,a0*sea);const cxp=u<2.3?scLerp(-60,420,ease(seg(u,1,2.3))):u<6.3?420:scLerp(420,1400,ease(seg(u,6.3,7.6)));scCar(cxp,PHY+PHH-22,.62,u<2.4?.8:0,a0*sea);
    if(u>=2.4&&u<6.2)scZ(450,PHY+PHH-150,u,1,1.2);
    pill('体験記（筆者の体験）',270,PHY+30,GOLD2,{a:a0*sea*seg(u,.6,1.2),size:24});pill('観光地や海辺で、朝日が出るまで',700,PHY+PHH-62,GOLD2,{a:a0*sea*win(u,3,6.4,.5),size:26})}
  if(sea<1){const hk=1-sea;rr(RX,PHY,RF-RX,PHH,16,{fill:'#0d1a32',a:a0*hk});rr(RX,PHY,RF-RX,PHH,16,{stroke:'rgba(147,160,181,.5)',lw:2,a:a0*hk});scHouse(640,PHY+PHH-60,60,a0*hk);scZ(700,PHY+90,u,hk*a0,1.1);pill('勤務が終わったあと',270,PHY+30,SC_REST,{a:a0*hk,size:24})}
  // ---- 時間の帯 ----
  rr(RX,PY,RE-RX,PH,10,{fill:GOLD,a:.3*a0});rr(RX,PY,(Math.min(px,RE)-RX),PH,10,{fill:GOLD,a:.95*a0,glow:GOLD,blur:10});
  rr(RE+4,PY,RF-RE-4,PH,10,{fill:'rgba(111,208,160,.10)',stroke:SC_REST,lw:3,dash:[9,8],a:a0});if(px>RE)rr(RE+4,PY,px-RE-4,PH,10,{fill:SC_REST,a:.85*a0,glow:SC_REST,blur:10});
  txt('勤務',210,PY+PH/2+1,32,SC_DK,{w:900,a:a0});txt('休息期間',970,PY+PH/2+1,32,px>970?SC_DK:SC_REST,{w:900,a:a0*(u>10.4&&u<12.6?0:1)});
  // 仮眠ブロック（勤務の途中）。あとで休息期間の枠へ入れようとする
  const t1=ease(seg(u,10.6,11.8)),t2=ease(seg(u,12.5,13.6)),mv=t1*(1-t2),bx=scLerp(330,RE+60,mv),by=-(t1<1?Math.sin(Math.PI*t1)*60:t2>0?Math.sin(Math.PI*t2)*40:0);
  if(u>=10.4){const k2=seg(u,10.4,10.8);rr(330,PY,190,PH,10,{stroke:SC_NAP,lw:2.5,dash:[6,6],a:a0*k2*.8})}
  const nb=seg(u,.4,1.2),shake=(u>=11.9&&u<12.5)?Math.sin((u-11.9)*60)*7:0,rej=seg(u,11.8,12.1)*(1-seg(u,12.4,12.8));
  rr(bx+shake,by+PY,190,PH,10,{fill:SC_NAP,a:.95*a0*nb,glow:rej>0?RED:SC_NAP,blur:12});txt('仮眠',bx+95+shake,by+PY+PH/2+1,30,SC_DK,{w:900,a:a0*nb});
  if(rej>0){rr(RE+60-4,PY-2,198,PH+4,12,{stroke:RED,lw:5,a:rej,glow:RED});const s=22;line(RE+155-s,PY+PH/2-s,RE+155+s,PY+PH/2+s,RED,7,{a:rej});line(RE+155-s,PY+PH/2+s,RE+155+s,PY+PH/2-s,RED,7,{a:rej})}
  if(u<10.4){txt('終業',RE,PY-24,24,DIM,{w:700,a:a0});line(px,PY-18,px,PY+PH+10,INK,3,{a:a0*.9});arrow(px,PY-48,px,PY-18,INK,{lw:4,h:11,a:a0*(u>.8?1:0)})}
  // ---- 2 つのメーター ----
  const gx=Math.min(px,RE),gRun=u>=1&&u<7.6,rRun=u>=8&&u<10.2;
  txt('拘束時間',RX,548,30,GOLD,{al:'left',w:900,a:a0});txt(gRun?'進んでいる':(u<1?'':'止まった'),RX+150,548,26,gRun?GOLD2:DIM,{al:'left',w:900,a:a0});
  rr(RX,566,RF-RX,30,8,{fill:'rgba(147,160,181,.14)',a:a0});rr(RX,566,Math.max(0,gx-RX),30,8,{fill:GOLD,a:.95*a0,glow:gRun?GOLD:null,blur:10});
  txt('休息期間',RX,624,30,SC_REST,{al:'left',w:900,a:a0});txt(u>=2.2&&u<7.6?'進まない（0のまま）':rRun?'進んでいる':u>=10.2?'止まった':'',RX+150,624,26,rRun?SC_REST:u>=10.2?DIM:RED,{al:'left',w:900,a:a0});
  rr(RX,642,RF-RX,30,8,{fill:'rgba(147,160,181,.14)',a:a0});if(px>RE)rr(RE,642,px-RE,30,8,{fill:SC_REST,a:.9*a0,glow:rRun?SC_REST:null,blur:10});
  pill('仮眠は、休息期間の代わりにならない',640,PHY+PHH/2+10,RED,{a:seg(u,12.1,12.7),size:34,fill:'rgba(6,12,24,.94)'})},'deep');
cap(.4,5.8,'観光地や海辺で、朝までの仮眠。筆者にとっては、休める時間の1つだった。');cap(6,9.8,'仮眠は、勤務の途中。休息期間は、勤務が終わったあと、次の勤務までの時間。');cap(10,14.8,'仮眠をとれても、休息期間の代わりにはならない。');
ev(1,'whoosh');ev(2.3,'down');ev(7.6,'ok');ev(8,'up');ev(11.2,'whoosh');ev(11.9,'no');ev(13.4,'thud');

// ===== 10 つまずきやすい 3 点（動く小さな絵 3 つ）=====
scene(9,'つまずきやすい点',['まとめ',GOLD],(u,d,t)=>{bgPlant(t);
  const CX=[240,640,1040],Y0=200,W=360,H=330,col=[RED,SC_NAP,GOLD],N=['1','2','3'];
  CX.forEach((cx,i)=>{const a=out(seg(u,.3+i*1.8,.9+i*1.8));card(cx-W/2,Y0,W,H,col[i],a,0);txt(N[i],cx-W/2+34,Y0+38,40,col[i],{w:900,a})});
  // 1：タクシーの物差しを、ハイヤーの帯にあてる
  {const a=out(seg(u,.3,.9)),cx=CX[0],r=seg(u,1,1.9),fx=seg(u,2.2,2.6);rr(cx-150,Y0+160,300,44,8,{fill:GOLD2,a:a*.95});txt('ハイヤー',cx-100,Y0+183,24,SC_DK,{w:900,a});
    const ry=scLerp(Y0+80,Y0+150,ease(r));rr(cx-170,ry,340,50,8,{fill:'rgba(92,195,199,.2)',stroke:TEAL,lw:3,a:a*(1-fx*.6),dash:fx>0?[7,7]:null});for(let i=0;i<=12;i++)line(cx-170+i*340/12,ry,cx-170+i*340/12,ry+(i%3?9:18),TEAL,2,{a:a*(1-fx*.6)});
    if(fx>0){line(cx+90,ry+25-26,cx+142,ry+25+26,RED,8,{a:fx});line(cx+90,ry+25+26,cx+142,ry+25-26,RED,8,{a:fx})}
    txt('タクシーの数字は',cx,Y0+250,30,INK,{w:900,a});txt('ハイヤーに当てない',cx,Y0+290,30,INK,{w:900,a})}
  // 2：仮眠は、休息期間の枠にはまらない
  {const a=out(seg(u,2.1,2.7)),cx=CX[1],k=seg(u,2.8,3.7),k2=seg(u,4.1,4.7),mvx=scLerp(-110,28,ease(k))-ease(k2)*80,fx=seg(u,3.7,4.1)*(1-seg(u,4.5,4.9));
    rr(cx+10,Y0+110,140,72,12,{fill:'rgba(111,208,160,.12)',stroke:fx>0?RED:SC_REST,lw:4,dash:[9,8],a,glow:fx>0?RED:null});txt('休息',cx+80,Y0+146,28,SC_REST,{w:900,a});
    rr(cx+mvx-70,Y0+110,140,72,12,{fill:SC_NAP,a:a*.95});txt('仮眠',cx+mvx,Y0+147,28,SC_DK,{w:900,a});
    if(fx>0){line(cx+80-24,Y0+80-24,cx+80+24,Y0+80+24,RED,7,{a:fx});line(cx+80-24,Y0+80+24,cx+80+24,Y0+80-24,RED,7,{a:fx})}
    txt('仮眠は、休息期間の',cx,Y0+250,30,INK,{w:900,a});txt('代わりにならない',cx,Y0+290,30,INK,{w:900,a})}
  // 3：数字がめくれる（改正）
  {const a=out(seg(u,3.9,4.5)),cx=CX[2],f=ease(seg(u,5,5.8));txt('299',cx,Y0+150-f*30,84,DIM,{w:900,a:a*(1-f)});txt('288',cx,Y0+180-(1-f)*30,84,INK,{w:900,a:a*f});line(cx-90,Y0+150,cx+90,Y0+150,RED,6,{a:a*seg(u,4.8,5.2)*(1-f)});
    const st=seg(u,5.8,6.3);if(st>0){x.save();x.translate(cx+90,Y0+100);x.rotate(-.2);rr(-62,-26,124,52,8,{stroke:RED,lw:4,a:st});txt('改正',0,2,34,RED,{w:900,a:st});x.restore()}
    txt('法令の数字は',cx,Y0+250,30,INK,{w:900,a});txt('改正されることがある',cx,Y0+290,30,INK,{w:900,a})}
  pill('迷ったら、勤務先の労働条件の書面や窓口で確かめる',640,596,GOLD,{a:seg(u,6.4,7),size:30});txt('労働基準監督署などの窓口',640,646,26,GOLD2,{w:700,a:seg(u,6.8,7.4)})},'bright');
cap(.4,8.6,'タクシーの数字はハイヤーに当てない。仮眠は休息期間の代わりにならない。数字は改正される。');ev(1.6,'tick');ev(3.4,'thud');ev(5.4,'tick');ev(6.4,'ok');

// ===== 11 しめ =====
scene(7,'',TF,(u,d,t)=>{endcard(u,t,'勤務のサイクルと体','長い勤務と、休みの決まりを、時間の帯で見る')},'bright');
cap(.8,6.4,'迷ったときは、勤務先の書面と、窓口で確かめよう。');ev(2,'big');
