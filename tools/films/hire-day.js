const TAGX=['体験記 ・ 筆者の一例',GOLD],TAGR=['この講座の読み方',TEAL],TAGK=['体験記の感想 ・ 個人のもの',GOLD];
// ---- 部品（hd = hire-day）----
const hdAng=h=>-Math.PI/2+h/24*Math.PI*2;
function hdDial(cx,cy,r,a=1){circ(cx,cy,r,'rgba(8,16,30,.92)',{a});circ(cx,cy,r,'#8793a8',{stroke:1,lw:3,a});
  for(let h=0;h<24;h++){const an=hdAng(h),r1=r-(h%6?10:20);line(cx+Math.cos(an)*r,cy+Math.sin(an)*r,cx+Math.cos(an)*r1,cy+Math.sin(an)*r1,h%6?DIM:INK,h%6?2:3,{a})}
  for(const h of[0,6,12,18]){const an=hdAng(h);txt(String(h),cx+Math.cos(an)*(r-42),cy+Math.sin(an)*(r-42),22,INK,{w:900,a})}}
function hdArc(cx,cy,r,h0,h1,col,a=1,lw=16){if(h1<=h0)return;x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=lw;x.lineCap='butt';x.shadowColor=col;x.shadowBlur=10;x.beginPath();x.arc(cx,cy,r,hdAng(h0),hdAng(h1));x.stroke();x.restore()}
function hdHand(cx,cy,r,h,col,a=1){const an=hdAng(h);line(cx,cy,cx+Math.cos(an)*(r-26),cy+Math.sin(an)*(r-26),col,5,{a,glow:col});circ(cx,cy,8,col,{a})}
function hdTime(h){const hh=Math.floor(h)%24,mm=Math.floor((h%1)*60);return String(hh).padStart(2,'0')+':'+String(mm).padStart(2,'0')}
// 帯：15時を 0、翌朝10時を 19 とした横の目盛り
const HD_X0=100,HD_W=1080,hdX=hr=>HD_X0+hr/19*HD_W;
// 区切りのある枠の絵（ページの見本）
function hdLines(px,py,n,a,wd=320){for(let i=0;i<n;i++)line(px,py+i*26,px+(i%3===2?wd*.6:wd),py+i*26,'rgba(200,214,235,.38)',6,{a})}
// 勤務の帯 1 本（sx..ex は 0〜19）
function hdBand(py,segs,a=1,h=34){for(const s of segs){const w=hdX(s[1])-hdX(s[0]);rr(hdX(s[0]),py,Math.max(w-2,2),h,6,{fill:s[2],a:a*(s[3]??.9)})}}

// 1 題
scene(6,'',TAGX,(u,d,t)=>{bgPlant(t);const a=seg(u,.4,1.2),e=ease(seg(u,1.2,5));hdDial(1000,360,190,a*.85);hdArc(1000,360,174,15,16,GOLD,a);hdArc(1000,360,174,16,16+18*e,TEAL,a);hdHand(1000,360,190,15+19*e,GOLD2,a);
  txt('旅客ドライバーの一勤務',400,250,26,GOLD,{w:700,a:seg(u,.6,1.4),glow:GOLD});txt('15時から翌朝10時まで',400,330,56,INK,{w:900,a:seg(u,.8,1.8),glow:BLUE,blur:30});txt('時計と、夜の街で追う',400,410,26,GOLD2,{w:700,a:seg(u,1.2,2.2)})},'warm');
cap(.8,5.6,'夜の街を走る旅客ドライバー。15時から翌朝10時までの一勤務を、時計で追ってみよう。');ev(.6,'ding');

// 2 3 種類の文
scene(12,'この講座の読み方 ＝ 文は 3 種類',TAGR,(u,d,t)=>{bgPlant(t);
  const pa=seg(u,.4,1);card(90,130,420,470,DIM,pa,0);
  hdLines(120,160,3,pa,360);
  const fr=seg(u,2,2.8);rr(112,250,376,150,10,{stroke:GOLD,lw:3,fill:'rgba(217,184,74,.12)',glow:GOLD,blur:10,a:pa*fr});
  txt('体験記',130,268,17,GOLD,{al:'left',w:900,a:pa*fr});hdLines(130,296,3,pa,330);hdLines(130,430,4,pa,330);
  const C=[['体験記（筆者の体験）',['「体験記」と書かれた枠の中の文。','筆者個人の体験の一例で、一般的な事実や統計ではない。'],GOLD,2.4],
    ['出典つきの事実',['枠の外の文。法令・省庁の資料・統計などの公開情報。','章末の参照資料に、出典と確認日がある。'],TEAL,5.4],
    ['架空の例',['実験台の数字。学習用に作った数字で、','実際の賃金や運賃ではない。'],BLUE,8.4]];
  C.forEach((c,i)=>{const a=out(seg(u,c[3],c[3]+.7)),py=130+i*160;card(570,py,640,140,c[2],a,0);txt(c[0],600,py+36,26,c[2],{al:'left',w:900,a});txt(c[1][0],600,py+80,18,INK,{al:'left',w:700,a});txt(c[1][1],600,py+110,18,INK,{al:'left',w:700,a})});
  if(u>5.4&&u<8.4)rr(112,430,376,130,10,{stroke:TEAL,lw:3,dash:[8,8],a:pa*seg(u,5.4,6)});
  },'cool');
cap(.5,5.2,'この講座は、体験記を軸にしている。体験と事実が混ざらないよう、文を 3 種類に分けた。');cap(5.5,12,'枠の中が体験記。枠の外は出典つきの事実。数字の例は、学習用に作った架空のもの。');ev(2.4,'tick');ev(5.4,'tick');ev(8.4,'tick');

// 3 時計
scene(12,'15 時に出社、16 時に出動、翌朝 10 時に戻る',TAGX,(u,d,t)=>{bgPlant(t);const cx=330,cy=390,r=210,p=ease(seg(u,1,9)),h=15+19*p;hdDial(cx,cy,r);
  hdArc(cx,cy,r-16,15,Math.min(h,16),GOLD);hdArc(cx,cy,r-16,16,Math.min(Math.max(h,16),34),TEAL);hdHand(cx,cy,r,h,GOLD2);
  txt(hdTime(h),cx-30,cy+r+44,36,INK,{w:900});txt(h>=24?'翌日':'出勤日',cx+50,cy+r+46,18,h>=24?TEAL:GOLD,{w:700});
  const R=[['15 時  出社',['打合せ（ミーティング）をして、','準備をして、その日の配車を確かめる'],GOLD,1],['16 時  出動',['夜通し走る'],TEAL,3.2],['翌朝 10 時  戻る',['戻った日の翌日の 15 時に、また出勤'],BLUE,8]];
  R.forEach((c,i)=>{const a=out(seg(u,c[3],c[3]+.7)),py=150+i*130;card(640,py,570,112,c[2],a,0);txt(c[0],670,py+34,26,c[2],{al:'left',w:900,a});c[1].forEach((s,j)=>txt(s,670,py+68+j*26,18,INK,{al:'left',w:700,a}))});
  pill('出社から戻るまで 19 時間 ＝ 体験記の時刻から計算した値',900,606,GOLD,{a:seg(u,9.6,10.2),size:19})},'road');
cap(.5,6.2,'15時に出社。打合せと準備をして、その日の配車を確かめる。16時に出動し、夜通し走る。');cap(6.5,11.6,'翌朝10時に戻る。戻った日の翌日の15時に、また出勤するサイクルだ。');ev(1,'start');ev(3.2,'tick');ev(8,'ok');

// 4 時間割（帯）
scene(12,'時間割にすると',TAGX,(u,d,t)=>{bgPlant(t);const y=300,g1=seg(u,1,2.4),g2=seg(u,2.6,9);
  line(HD_X0,y+80,HD_X0+HD_W,y+80,DIM,2);[[0,'15'],[3,'18'],[6,'21'],[9,'0'],[12,'3'],[15,'6'],[18,'9'],[19,'10']].forEach(k=>{const px=hdX(k[0]);line(px,y+80,px,y+90,DIM,2);txt(k[1],px,y+108,18,INK,{w:700})});txt('時',HD_X0+HD_W+36,y+108,16,DIM,{w:700});txt('翌日',hdX(9),y+136,16,TEAL,{w:700,a:seg(u,5,5.6)});
  rr(hdX(0),y,Math.max((hdX(1)-hdX(0))*g1-2,0),70,6,{fill:GOLD,a:.95});rr(hdX(1),y,Math.max((hdX(19)-hdX(1))*g2,0),70,6,{fill:'rgba(92,195,199,.75)'});
  const a1=seg(u,2,2.8);line(hdX(.5),y,hdX(.5),y-60,GOLD,3,{a:a1});pill('出社 15 時〜出動 16 時（1 時間）',hdX(.5)+190,y-72,GOLD,{a:a1,size:18});txt('打合せ・準備・配車の確認',hdX(.5)+190,y-116,17,INK,{w:700,a:a1});
  txt('16 時に出動 → 夜通し走る → 翌朝 10 時に戻る',hdX(10),y+36,22,'#04101e',{w:900,a:seg(u,5,6)});pill('走るのは 18 時間',hdX(10),y-60,TEAL,{a:seg(u,6.4,7),size:20});
  pill('合わせて 19 時間',640,540,GOLD,{a:seg(u,8.4,9),size:24});txt('時間の長さは、体験記の時刻からこの講座が引き算で出した値',640,590,18,DIM,{w:700,a:seg(u,9.2,9.8)});},'cool');
cap(.5,6,'時間割にしてみよう。15時に出社して、準備をして、16時に出動する。');cap(6.3,11.6,'そこから夜通し走って、翌朝10時に戻る。出社から戻るまでは、19時間になる。');ev(1,'tick');ev(2.6,'whoosh');ev(8.4,'ok');

// 5 くり返し
scene(12,'くり返しのサイクル',TAGX,(u,d,t)=>{bgPlant(t);const cx=640,cy=370,rx=400,ry=175,P=[];for(let i=0;i<=72;i++){const an=(-150+360*i/72)*Math.PI/180;P.push([cx+rx*Math.cos(an),cy+ry*Math.sin(an)])}
  path(P,seg(u,.6,3),'rgba(147,160,181,.5)',4,{dash:[10,8]});
  const N=[[0,'15 時  出社',GOLD,.6],[120,'16 時  出動',TEAL,2.4],[240,'翌朝 10 時  戻る',BLUE,4.2]];
  const pos=(deg)=>{const an=(deg-150)*Math.PI/180;return[cx+rx*Math.cos(an),cy+ry*Math.sin(an)]};
  if(u>5.4){const q=((u-5.4)/6)%1;const e=along(P,q);circ(e[0],e[1],9,GOLD2,{glow:GOLD2,blur:20});circ(e[0],e[1],4,'#fff')}
  N.forEach(n=>{const q=pos(n[0]),a=out(seg(u,n[3],n[3]+.6));card(q[0]-150,q[1]-38,300,76,n[2],a,1);txt(n[1],q[0],q[1],26,n[2],{w:900,a})});
  const b=seg(u,6,6.8);pill('戻った日の翌日の 15 時に、また出勤',pos(300)[0]-10,pos(300)[1]+4,GOLD,{a:b,size:18});
  const c=seg(u,8.6,9.4);txt('たまに休みがあった',cx,cy-6,26,GREEN,{w:900,a:c,glow:GREEN});txt('（このくり返しの合間に）',cx,cy+30,18,DIM,{w:700,a:c});
  pill('勤務の形は、会社によって違う',640,640,GOLD,{a:seg(u,10,10.6),size:19})},'road');
cap(.5,6,'15時に出社、16時に出動、翌朝10時に戻る。そして翌日の15時に、また出勤する。');cap(6.3,11.6,'このくり返しのあいだに、たまに休みがあった。勤務の形は、会社によって違う。');ev(.6,'tick');ev(2.4,'tick');ev(4.2,'tick');ev(8.6,'ok');

// 6 面白さ
scene(12,'体験記：都内を走る面白さ',TAGK,(u,d,t)=>{bgRoad(t);
  car(560+14*Math.sin(t*1.7),610,{lights:1,chip:false});
  const P=[['都内を走ることの面白さ',GOLD,1.2],['人との出会い（くわしくは第 08 章）',TEAL,3.8],['待機中は、個室で過ごせる自由さ',GREEN,6.6]];
  P.forEach((p,i)=>pill(p[0],640,150+i*80,p[1],{a:seg(u,p[2],p[2]+.7),size:26}));
  pill('筆者の感想',640,380,DIM,{a:seg(u,8.6,9.2),size:18})},'warm');
cap(.5,6,'筆者は、都内を走ることに面白さを感じた。人との出会いも、面白いものだった。');cap(6.3,11.6,'待機中は、個室で過ごせる自由さもあった。これは、筆者個人の感想だ。');ev(1.2,'tick');ev(3.8,'tick');ev(6.6,'tick');

// 7 きつさ
scene(11,'体験記：体のきつさ',TAGK,(u,d,t)=>{bgSky(t,.2,120);
  car(760+14*Math.sin(t*1.7),610,{lights:0,chip:false});
  pill('一方で、体はハードかもしれない',800,150,RED,{a:seg(u,1,1.8),size:28});
  const a=seg(u,4.2,5);txt('感じ方は、人によって変わる',800,240,24,INK,{w:900,a,glow:GOLD});
  [['会社',4.8],['配車のされ方',5.6],['本人の体力',6.4]].forEach((c,i)=>pill(c[0],800+(i-1)*210,300,GOLD,{a:seg(u,c[1],c[1]+.6),size:22}))},'tense');
cap(.5,5,'一方で、体はハードかもしれない。夜通し走り、朝に戻る勤務だ。');cap(5.3,10.4,'ただし感じ方は、会社や配車のされ方、本人の体力で変わる。あくまで筆者個人の感想だ。');ev(1,'no');ev(4.8,'tick');ev(5.6,'tick');ev(6.4,'tick');

// 8 つまずきやすい点
scene(12,'つまずきやすい点 ＝ 一例を、全員のこととして読まない',TAGX,(u,d,t)=>{bgPlant(t);
  banner('「ハイヤーの仕事は誰でもこうなる」とは読まない',RED,seg(u,.5,1.2),150,26);
  const rows=[['筆者の勤務（一例）',[[0,1,GOLD,.95],[1,19,TEAL,.8]],GOLD,1.6],['別の会社の勤務の形',[[0,6,BLUE,.6],[9,15,BLUE,.6]],DIM,3.2],['また別の勤務の形',[[2,10,BLUE,.6],[13,19,BLUE,.6]],DIM,4.2]];
  rows.forEach((r,i)=>{const a=out(seg(u,r[3],r[3]+.7)),py=230+i*76;txt(r[0],60,py+17,18,r[2]===GOLD?GOLD:INK,{al:'left',w:900,a});const sx=a;x.save();x.translate(250-HD_X0,0);hdBand(py,r[1].map(s=>[s[0]*.82,s[1]*.82,s[2],s[3]]),a);x.restore()});
  txt('（形は説明用のイメージ。実在の会社のものではない）',700,470,15,DIM,{w:700,a:seg(u,4.6,5.2)});
  const C=[['勤務の形',6],['給与の決め方',7],['使う車',8]];C.forEach((c,i)=>{const a=out(seg(u,c[1],c[1]+.6));card(150+i*340,510,300,70,GOLD,a,0);txt(c[0]+'は、会社で違う',300+i*340,545,21,INK,{w:900,a})});
  pill('この講座は、転職や副業を勧めるものではない',640,640,TEAL,{a:seg(u,9.6,10.2),size:19})},'tense');
cap(.5,5.6,'体験記を、誰でもこうなる、と読まないでほしい。筆者の勤務は一例にすぎない。');cap(5.9,11.6,'勤務の形、給与の決め方、使う車は、会社によって違う。転職や副業を勧める講座でもない。');ev(.6,'no');ev(6,'tick');ev(7,'tick');ev(8,'tick');

// 9 まとめの札
scene(11,'まとめ',TAGX,(u,d,t)=>{bgPlant(t);
  const C=[['15 時から翌朝 10 時まで','15 時出社、16 時出動、夜通し走って、翌朝 10 時に戻る。また翌日の 15 時に出勤',GOLD],['文は 3 種類','体験記（枠の中）、出典つきの事実（枠の外）、架空の例を見分けて読む',TEAL],['面白さときつさ','どちらも筆者個人の感想。会社や配車のされ方、体力で変わる',BLUE]];
  C.forEach((c,i)=>{const a=out(seg(u,.6+i*2.4,1.4+i*2.4)),py=130+i*150;card(110,py,1060,126,c[2],a,0);txt(String(i+1),160,py+63,40,c[2],{w:900,a});txt(c[0],220,py+40,28,c[2],{al:'left',w:900,a});txt(c[1],220,py+86,19,INK,{al:'left',w:700,a})});
  txt('次の章から、体験記に出てきた言葉を公開情報で確かめる',640,630,22,INK,{w:900,a:seg(u,8.4,9.2),glow:GOLD})},'bright');
cap(.5,5.6,'15時から翌朝10時までの勤務。文は3種類。面白さときつさは、筆者個人の感想。');cap(5.9,10.4,'次の章からは、体験記に出てきた言葉を、公開情報で順に確かめていく。');ev(.6,'ok');ev(3,'ok');ev(5.4,'ok');

scene(7,'',TAGX,(u,d,t)=>{endcard(u,t,'夜に走り、朝に戻る。','旅客ドライバーの一勤務：体験記は一例、事実は出典で確かめる')},'bright');
cap(.8,6.5,'一例としての体験記と、出典のある事実。分けて読めば、この仕事の姿が見えてくる。');ev(2,'big');
