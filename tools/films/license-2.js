const TAGL=['事実 ・ 法令と公的資料',TEAL],TAGE=['試験 ・ 広島県警察の案内ほか',BLUE];
// ---- 部品（lc = license-2）----
function lcCard(px,py,w,h,label,col,a=1,glow=0){rr(px,py,w,h,14,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a,glow:glow?col:null,blur:16});rr(px,py,w,h*.22,14,{fill:col,a:a*.3});
  rr(px+w*.07,py+h*.34,w*.24,h*.46,6,{stroke:col,lw:2.5,a});circ(px+w*.19,py+h*.5,h*.07,col,{a:a*.8});rr(px+w*.1,py+h*.62,w*.18,h*.12,5,{fill:col,a:a*.5});
  for(let i=0;i<3;i++)line(px+w*.38,py+h*.42+i*h*.14,px+w*(.9-i*.12),py+h*.42+i*h*.14,'rgba(200,214,235,.4)',5,{a});txt(label,px+w*.5,py+h*.11,Math.min(22,h*.13),INK,{w:900,a})}
function lcPassenger(px,py,s,col,a=1){circ(px,py-s*.2,s*.2,col,{stroke:1,lw:3,a});x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=3;x.beginPath();x.arc(px,py+s*.3,s*.34,Math.PI*1.15,Math.PI*1.85);x.stroke();x.restore()}
function lcCarP(px,gy,s,a=1,lights=0){x.save();x.translate(px,gy);x.scale(s,s);car(0,0,{a,chip:false,lights});x.restore();lcPassenger(px+s*30,gy-s*92,s*60,TEAL,a)}
function lcDots(px,py,cols,rows,gap,n,a=1){for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const i=r*cols+c,ill=i>=cols*rows-5;circ(px+c*gap,py+r*gap,4.2,ill?GOLD:'#7e8aa3',{a:a*seg(n,i/(cols*rows)*.7,i/(cols*rows)*.7+.1)*(ill?1:.8),glow:ill?GOLD:null,blur:8})}}

// 1 題
scene(6,'',TAGL,(u,d,t)=>{bgRoad(t);const a=seg(u,.4,1.2);lcCard(160,300,300,190,'第二種',GOLD,a,1);
  lcCarP(880,600,.9,a,1);
  title('第二種免許','人を乗せて運ぶための免許',seg(u,.6,1.6),{y:190,size:80,k:'THE CLASS 2 LICENSE'})},'warm');
cap(1,5.6,'お客さんを乗せて運ぶ仕事に要る、第二種免許。受験の資格と試験のしくみを見ていこう。');ev(.6,'ding');

// 2 第二種免許とは
scene(11,'第二種免許とは',TAGL,(u,d,t)=>{bgPlant(t);
  const a=out(seg(u,.5,1.3)),b=out(seg(u,2.4,3.2));
  lcCard(110,150,360,230,'第一種（普通免許）',BLUE,a);txt('普通免許は、こちらの区分',290,425,19,INK,{w:700,a});
  lcCard(810,150,360,230,'第二種免許',GOLD,b,1);txt('お客さんを乗せて運ぶ仕事のための免許',990,425,19,GOLD,{w:900,a:b});
  arrow(480,265,800,265,DIM,{a:b,lw:4});txt('別の区分',640,235,20,DIM,{w:700,a:b});
  lcCarP(640,500,.55,seg(u,4.4,5.2),1);
  const c=seg(u,6,6.8);card(150,540,980,96,GOLD,c,0);txt('ハイヤーやタクシーの運転手になるには、この免許を持っている必要がある',640,573,22,INK,{w:900,a:c});txt('（道路交通法 第 86 条第 1 項）',640,608,16,DIM,{w:700,a:c})},'cool');
cap(.5,5.6,'第二種免許は、お客さんを乗せて運ぶ仕事のための運転免許。普通免許は第一種で、別の区分だ。');cap(6,10.4,'ハイヤーやタクシーの運転手になるには、この免許を持っている必要がある。');ev(.6,'tick');ev(2.4,'ok');ev(6,'tick');

// 3 受験資格
scene(12,'受験資格 ＝ 年齢と経歴',TAGL,(u,d,t)=>{bgPlant(t);
  const a=out(seg(u,.4,1.2));card(80,130,520,430,GOLD,a,0);card(680,130,520,430,TEAL,a,0);
  txt('年齢',340,176,28,GOLD,{w:900,a});const n=Math.round(21*ease(seg(u,1.2,3.4)));txt(String(n),300,300,120,INK,{w:900,a,glow:GOLD});txt('歳以上',470,330,34,GOLD,{w:900,a});
  txt('普通免許などの経歴',940,176,28,TEAL,{w:900,a});
  const Y=[['1 年',1],['2 年',2.2],['停止期間',3.4],['3 年',4.6]];
  Y.forEach((y,i)=>{const stop=i===2,px=720+i*115,s=seg(u,2+i*.9,2.6+i*.9);rr(px,260,100,110,10,{fill:stop?'rgba(147,160,181,.18)':'rgba(92,195,199,.28)',stroke:stop?DIM:TEAL,lw:2.5,dash:stop?[6,6]:null,a:s});txt(y[0],px+50,315,stop?17:24,stop?DIM:INK,{w:900,a:s});if(!stop)check(px+50,350-10,24,GREEN,s*seg(u,2.4+i*.9,3+i*.9))});
  txt('通算 3 年以上',940,430,40,INK,{w:900,a:seg(u,6,6.8),glow:TEAL});
  pill('免許の効力が停止されていた期間は、経歴に含まない',940,500,RED,{a:seg(u,8,8.8),size:17});
  txt('警視庁の案内による。第二種免許（大型・中型・普通・大特）の場合',640,640,17,DIM,{w:700,a:seg(u,9.6,10.4)})},'road');
cap(.5,5.6,'第二種免許を受けるには、21歳以上であること。そして、普通免許などの経歴が通算3年以上必要だ。');cap(6,11.5,'免許の効力が停止されていた期間は、この経歴に含まない。');ev(1.2,'tick');ev(2.6,'tick');ev(3.5,'no');ev(4.9,'ok');ev(6,'ok');

// 4 特例
scene(12,'受験資格特例教習 ＝ 令和 4 年（2022 年）5 月 13 日から',TAGL,(u,d,t)=>{bgPlant(t);
  const e=ease(seg(u,2.6,4.2));
  card(100,120,420,140,DIM,seg(u,.4,1),0);txt('これまで',310,152,20,DIM,{w:900,a:seg(u,.4,1)});txt('21 歳以上 ・ 経歴 通算 3 年以上',310,205,24,INK,{w:900,a:seg(u,.4,1)});
  arrow(540,190,740,190,GOLD,{a:seg(u,1.6,2.4),lw:5});txt('一定の教習を修了',640,160,18,GOLD,{w:900,a:seg(u,1.6,2.4)});
  card(760,120,420,140,GOLD,seg(u,2.4,3.2));txt('特例',970,152,20,GOLD,{w:900,a:seg(u,2.4,3.2)});txt('19 歳以上 ・ 経歴 通算 1 年以上',970,205,24,INK,{w:900,a:seg(u,2.4,3.2)});
  const C=[['年齢の特例',['旅客自動車の運転に必要な適性','（自己制御能力）についての教習'],'座学と実車を含め 7 時限以上',TEAL,5],['経験年数の特例',['必要な技能','（危険予測・回避能力）についての教習'],'座学と実車を含め 29 時限以上',BLUE,7]];
  C.forEach((c,i)=>{const a=out(seg(u,c[4],c[4]+.7)),px=100+i*560;card(px,290,520,180,c[3],a,0);txt(c[0],px+30,326,26,c[3],{al:'left',w:900,a});txt(c[1][0],px+30,370,18,INK,{al:'left',w:700,a});txt(c[1][1],px+30,398,18,INK,{al:'left',w:700,a});txt(c[2],px+30,442,22,c[3],{al:'left',w:900,a})});
  txt('教習は 2 種類。背景は、運転者の不足と高齢化（国土交通省の発表）',640,540,20,INK,{w:700,a:seg(u,9,9.8)});
  txt('若い人の雇用を広げるために作られた',640,576,22,INK,{w:900,a:seg(u,9.6,10.4),glow:GOLD})},'bright');
cap(.5,5.6,'令和4年5月13日から、受験資格特例教習という制度が加わった。一定の教習を終えれば、19歳以上、経歴1年以上で受けられる。');cap(5.9,11.6,'教習は2種類。適性の教習は7時限以上、技能の教習は29時限以上。運転者の不足と高齢化が背景だ。');ev(1.6,'whoosh');ev(2.4,'ok');ev(5,'tick');ev(7,'tick');

// 5 試験の 3 つ
scene(12,'試験の 3 つ ＝ 受ける順番',TAGE,(u,d,t)=>{bgPlant(t);
  const S=[['適性試験','視力などの検査がある',GOLD],['学科試験','95 問・50 分',TEAL],['技能試験','減点式',BLUE]];
  S.forEach((s,i)=>{const a=out(seg(u,.6+i*2.2,1.3+i*2.2)),px=100+i*380;card(px,170,320,230,s[2],a);txt(String(i+1),px+34,210,28,s[2],{w:900,a});txt(s[0],px+160,290,30,INK,{w:900,a});txt(s[1],px+160,345,18,s[2],{w:700,a});if(i<2)arrow(px+330,285,px+372,285,DIM,{a,lw:4})});
  if(u>7){const q=along([[170,150],[1030,150]],ease(seg(u,7,11)));lcCarP(q[0],q[1]+10,.28,seg(u,7,7.6),0)}
  line(100,128,1180,128,'rgba(147,160,181,.3)',3,{dash:[4,9],a:seg(u,6.6,7.2)});
  pill('東京の運転免許試験場では、適性試験に合格してから、技能試験を予約する',640,480,GOLD,{a:seg(u,8.8,9.6),size:20});
  txt('受ける順番は、適性 → 学科 → 技能',640,560,24,INK,{w:900,a:seg(u,10,10.8),glow:GOLD})},'road');
cap(.5,5.6,'免許は、適性試験、学科試験、技能試験の順に受ける。最初の適性試験には、視力などの検査がある。');cap(6,11.6,'東京の運転免許試験場では、適性試験に合格してから、技能試験を予約する。');ev(.6,'tick');ev(2.8,'tick');ev(5,'tick');ev(8.8,'ok');

// 6 深視力
scene(12,'深視力 ＝ 奥行き（距離感）を確かめる検査',TAGE,(u,d,t)=>{bgPlant(t);
  const ey=330,ex=110,rx=640;circ(ex,ey,22,TEAL,{stroke:1,lw:4,glow:TEAL});circ(ex+4,ey,8,TEAL);txt('受ける人',ex,ey+52,18,INK,{w:700});
  const trial=Math.min(2,Math.floor((u-2.4)/2.6)),dxs=[34,-22,9],dx=u<2.4?60:dxs[Math.max(0,trial)]*(.5+.5*Math.cos((u-2.4)%2.6*2.2));
  const A=[[rx,250],[rx,410]];
  rr(rx-60,200,120,260,10,{stroke:'#8793a8',lw:2.5,a:seg(u,.4,1)});txt('奥行知覚検査器',rx,176,17,DIM,{w:700,a:seg(u,.4,1)});
  A.forEach(p=>circ(p[0],p[1],14,GOLD,{glow:GOLD,a:seg(u,1,1.6)}));circ(rx+dx,330,14,TEAL,{glow:TEAL,a:seg(u,1,1.6)});
  line(ex+30,ey,rx-70,ey,DIM,2,{dash:[3,8],a:seg(u,1.4,2)});
  arrow(ex+4,560,rx-0,560,GOLD,{a:seg(u,1.6,2.4),lw:3});arrow(rx,560,ex+4,560,GOLD,{a:seg(u,1.6,2.4),lw:3});pill('2.5 メートル',(ex+rx)/2,560,GOLD,{a:seg(u,1.6,2.4),size:20});
  pill('3 回検査する',380,150,TEAL,{a:seg(u,3,3.6),size:20});[0,1,2].forEach(i=>{const k=seg(u,4.4+i*1.3,5+i*1.3);circ(300+i*80,230,17,TEAL,{stroke:1,lw:3,a:seg(u,3,3.6)});if(k>0)check(300+i*80,232,22,GREEN,k)});
  const R=[['奥行きの感覚を確かめる検査',TEAL,3],['三棹法の奥行知覚検査器を使う',GOLD,5],['平均誤差が 2 センチメートル以下',GREEN,7.4]];
  R.forEach((r,i)=>{const a=out(seg(u,r[2],r[2]+.7));card(790,140+i*120,400,92,r[1],a,0);txt(r[0],990,186+i*120,19,INK,{w:900,a})});
  txt('第二種免許などの基準（警視庁「適性試験の合格基準」2025 年 10 月 30 日更新）',640,625,16,DIM,{w:700,a:seg(u,9.6,10.4)});
  txt('絵は説明用のイメージ',1240,690,15,DIM,{al:'right',w:700})},'cool');
cap(.5,6,'適性試験のうち、深視力は、奥行き、つまり距離感を確かめる検査だ。');cap(6.3,11.6,'三棹法の検査器を使い、2.5メートルの距離で3回。平均誤差が2センチメートル以下が、基準だ。');ev(1,'tick');ev(7.4,'ok');

// 7 学科と技能
scene(12,'学科試験と技能試験',TAGE,(u,d,t)=>{bgPlant(t);
  card(80,120,560,420,TEAL,seg(u,.4,1),0);card(680,120,520,420,BLUE,seg(u,.4,1),0);
  txt('学科試験',360,160,28,TEAL,{w:900,a:seg(u,.5,1)});lcDots(130,210,19,5,26,seg(u,1,3.4));
  txt('95 問',200,380,44,INK,{w:900,a:seg(u,3.4,4)});txt('うち 5 問はイラスト問題',440,380,19,GOLD,{w:900,a:seg(u,4,4.6)});
  txt('50 分',200,440,34,INK,{w:900,a:seg(u,5,5.6)});txt('合格は 90 %以上',460,440,28,TEAL,{w:900,a:seg(u,5.6,6.2)});
  txt('技能試験',940,160,28,BLUE,{w:900,a:seg(u,.5,1)});
  const by=250,bw=380,bx=750,f=1-.14*ease(seg(u,6.2,9));rr(bx,by,bw,44,10,{stroke:DIM,lw:2.5,a:seg(u,6,6.6)});rr(bx+2,by+2,(bw-4)*f,40,8,{fill:BLUE,a:seg(u,6,6.6)*.9});line(bx+bw*.8,by-14,bx+bw*.8,by+58,GOLD,4,{a:seg(u,6,6.6)});txt('80 %',bx+bw*.8,by-30,20,GOLD,{w:900,a:seg(u,6,6.6)});
  txt('減点式',940,350,40,INK,{w:900,a:seg(u,6.6,7.2)});txt('合格は 80 %以上',940,420,28,BLUE,{w:900,a:seg(u,7.4,8)});
  pill('この案内が全国共通かは、確かめていない。受ける試験場の最新の案内で確かめる',640,596,GOLD,{a:seg(u,9.8,10.6),size:18});
  txt('広島県警察の案内による ・ 棒の目盛りは説明用のイメージ',1240,690,15,DIM,{al:'right',w:700,a:seg(u,6,6.6)})},'road');
cap(.5,6.2,'広島県警察の案内では、学科試験は95問で、うち5問はイラスト問題。50分で、合格は90%以上。');cap(6.5,11.8,'技能試験は減点式で、合格は80%以上。全国共通かは確かめていないので、最新の案内で確認しよう。');ev(1,'tick');ev(5.6,'ok');ev(7.4,'ok');

// 8 旅客を運ぶ責任
scene(11,'旅客を運ぶ責任',TAGL,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.4,1.2);lcCarP(380,470,1.0,a,0);const pr=.5+.5*Math.sin(t*2.4);ring(390,360,150+pr*10,TEAL,seg(u,1.8,2.6)*(.5+.4*pr),4);
  txt('お客さんの安全',390,200,26,TEAL,{w:900,a:seg(u,1.8,2.6),glow:TEAL});
  txt('自分の安全だけでなく、お客さんの安全を守る',390,560,20,INK,{w:900,a:seg(u,3,3.8)});txt('事故防止の対応を、常に心がける（厚生労働省の運転者向け教材）',390,592,16,DIM,{w:700,a:seg(u,3.4,4.2)});
  const L=[['免許の要件','',GOLD,5],['勤務の決まり','第 03 章',BLUE,6.2],['点呼','第 04 章',GREEN,7.4]];
  L.forEach((l,i)=>{const s=out(seg(u,l[3],l[3]+.7)),py=150+i*120;line(560,360,800,py+45,'rgba(147,160,181,.45)',2,{a:s,dash:[3,8]});card(800,py,380,90,l[2],s,0);txt(l[0],990,py+(l[1]?34:45),26,l[2],{w:900,a:s});if(l[1])txt(l[1],990,py+66,16,INK,{w:700,a:s})});
  txt('どれも、安全のために作られている',990,540,22,INK,{w:900,a:seg(u,9,9.8),glow:GOLD})},'tense');
cap(.5,5.2,'旅客を運ぶ仕事は、自分の安全だけでなく、お客さんの安全も守る責任が重い。');cap(5.5,10.4,'免許の要件も、勤務の決まりも、点呼も、安全のために作られている。');ev(1.8,'ding');ev(5,'tick');ev(6.2,'tick');ev(7.4,'tick');

// 9 つまずきやすい点
scene(11,'つまずきやすい点 ＝ 免許を取れば終わり、ではない',TAGL,(u,d,t)=>{bgPlant(t);
  const S=[[['第二種免許を取る'],GOLD],[['事業者に採用される'],TEAL],[['研修を受ける'],BLUE],[['点呼などの','決まりのもとで働く'],GREEN]];
  S.forEach((s,i)=>{const a=out(seg(u,.6+i*1.6,1.3+i*1.6)),px=60+i*300;card(px,170,270,150,s[1],a);txt(String(i+1),px+30,204,24,s[1],{w:900,a});const L=s[0];L.forEach((l,j)=>txt(l,px+135,258+(L.length>1?j*30-14:0),21,INK,{w:900,a}));if(i<3)arrow(px+274,245,px+296,245,DIM,{a,lw:4})});
  if(u>7){const q=along([[110,380],[1170,380]],ease(seg(u,7,9.6)));lcCarP(q[0],q[1]+30,.3,seg(u,7,7.6),1)}
  txt('免許を取れば、すぐにハイヤーの運転手になれるわけではない',640,450,24,INK,{w:900,a:seg(u,5.4,6.2),glow:GOLD});
  pill('受験資格や試験の内容は、改正されることがある',640,530,RED,{a:seg(u,6.8,7.6),size:20});
  txt('受験の前に、警察や運転免許試験場の最新の案内で確かめる',640,590,22,INK,{w:900,a:seg(u,8.4,9.2)})},'bright');
cap(.5,5.6,'免許を取っても、すぐに運転手になれるわけではない。事業者に採用され、研修を受け、点呼などの決まりのもとで働く。');cap(5.9,10.4,'受験資格や試験の内容は改正されることがある。受験の前に、最新の案内で確かめよう。');ev(.6,'tick');ev(2.2,'tick');ev(3.8,'tick');ev(5.4,'tick');

scene(7,'',TAGL,(u,d,t)=>{endcard(u,t,'人を乗せる責任の、入口。','第二種免許：資格も試験も、最新の案内で確かめる')},'bright');
cap(.8,6.5,'お客さんの命を預かる仕事の入口が、第二種免許だ。資格と試験を知って、備えよう。');ev(2,'big');
