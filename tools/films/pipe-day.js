const TAGE=['体験記（筆者 1 人の体験）',GREEN],TAGR=['この講座の読み方',TEAL],TAGW=['この講座の約束',GOLD],TAGO=['この講座の整理',GOLD],TAGN=['読むときの注意',RED];
function pdBox(px,py,w,h,s,col,a=1,size=21){rr(px,py,w,h,12,{fill:'rgba(8,16,30,.94)',stroke:col,lw:2.5,a});txt(s,px+w/2,py+h/2+1,size,INK,{w:700,a})}
function pdClock(cx,cy,r,h,a=1,col=GOLD2){circ(cx,cy,r,'rgba(8,16,30,.95)',{a});circ(cx,cy,r,col,{stroke:1,lw:4,a,glow:col});
  for(let i=0;i<12;i++){const an=i/12*Math.PI*2;line(cx+Math.cos(an)*(r-12),cy+Math.sin(an)*(r-12),cx+Math.cos(an)*(r-4),cy+Math.sin(an)*(r-4),DIM,2,{a})}
  const ah=((h%12)/12)*Math.PI*2-Math.PI/2,am=(h%1)*Math.PI*2-Math.PI/2;
  line(cx,cy,cx+Math.cos(ah)*r*.5,cy+Math.sin(ah)*r*.5,INK,Math.max(4,r*.06),{a});line(cx,cy,cx+Math.cos(am)*r*.78,cy+Math.sin(am)*r*.78,GOLD,Math.max(3,r*.04),{a});circ(cx,cy,Math.max(4,r*.06),GOLD,{a})}
function pdHX(h,x0,x1){return x0+(h-6)/11*(x1-x0)}
function pdVan(px,gy,t,a=1,n=0){rr(px,gy-112,170,90,10,{fill:'rgba(8,16,30,.96)',stroke:BLUE,lw:3,a});rr(px+170,gy-88,62,66,10,{fill:'rgba(8,16,30,.96)',stroke:BLUE,lw:3,a});rr(px+182,gy-78,38,26,4,{fill:'rgba(127,168,245,.25)',a});
  for(const wx of[px+46,px+186]){circ(wx,gy-22,23,'#05080e',{a});circ(wx,gy-22,23,DIM,{stroke:1,lw:3,a});for(let k=0;k<3;k++){const an=t*7+k*2.09;line(wx,gy-22,wx+Math.cos(an)*18,gy-22+Math.sin(an)*18,DIM,2,{a})}}}
function pdCrate(px,py,a=1,s=38){rr(px,py,s,s,5,{fill:'rgba(217,184,74,.2)',stroke:GOLD,lw:2.5,a});line(px+5,py+s/2,px+s-5,py+s/2,GOLD,2,{a})}

// 1 title
scene(6,'',TAGE,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);title('配管現場の一日','筆者の体験記から、仕事の流れを見る',a,{y:190,size:80,k:'配管溶接の講座 序章'});pdClock(640,500,120,6+ease(seg(u,1,5.4))*11,a)},'warm');
cap(.8,5.6,'配管溶接の現場の一日を、時計の針にそって見ていく。');ev(.6,'ding');ev(1.2,'tick');

// 2 how to read
scene(11,'この講座の 3 種類の文',TAGR,(u,d,t)=>{bgPlant(t);
  const R=[['体験記',GREEN,'筆者が配管溶接の職人として働いた、個人の体験','「筆者の体験では」と書く。緑の線の囲みに入れる'],['事実',BLUE,'公開されている資料にもとづく','出典と時点を付ける'],['筆者の見立て',GOLD,'体験からの考え。事実でも予測でもない','第 10 章で、はっきり分けて書く']];
  R.forEach((r,i)=>{const y=120+i*140,a=out(seg(u,.5+i*1.8,1.2+i*1.8));rr(120,y,1040,120,14,{fill:'rgba(8,16,30,.94)',stroke:'#3b4558',lw:2,a});rr(120,y,12,120,6,{fill:r[1],a});pill(r[0],270,y+60,r[1],{a,size:22});txt(r[2],400,y+44,22,INK,{al:'left',w:700,a});txt(r[3],400,y+86,18,r[1],{al:'left',w:700,a})});
  pill('筆者の信念：現場の経験から、ロボットの職人はありうる',640,610,GOLD,{a:seg(u,7,7.7),size:19})},'cool');
cap(.5,6.2,'この講座には、3 種類の文がある。体験記と、事実と、筆者の見立てだ。');cap(6.5,10.5,'筆者は、ロボットの職人はありうると考えている。それは信念として書く。');ev(.6,'tick');ev(2.4,'tick');ev(4.2,'tick');ev(7,'ding');

// 3 morning and two kinds of day
scene(13,'朝のミーティングと、二つの日',TAGE,(u,d,t)=>{bgPlant(t);
  const a1=out(seg(u,.5,1.1)),a2=out(seg(u,2.4,3)),tr=seg(u,4.4,5.2);
  path([[280,208],[338,208]],seg(u,1.6,2.3),DIM,3);
  path([[530,246],[530,290],[300,290],[300,520]],tr,DIM,3);path([[300,390],[326,390]],seg(u,5.2,5.6),DIM,3);path([[300,520],[326,520]],seg(u,5.2,5.6),DIM,3);
  pdBox(60,170,220,76,'6 時　起きる',GREEN,a1,24);pdBox(340,170,380,76,'8 時　自社でミーティング',GREEN,a2,24);
  txt('現場に直行する日',330,328,21,GOLD,{al:'left',w:900,a:seg(u,5,5.6)});
  [['現場で安全を確認',330,310,5.6],['工場に入構',690,230,6.6],['荷物を搬入',950,230,7.6]].forEach((b,i)=>{const a=out(seg(u,b[3],b[3]+.6));if(i)arrow(b[1]-30,390,b[1]-4,390,DIM,{a,lw:3});pdBox(b[1],350,b[2],80,b[0],TEAL,a,24)});
  txt('午前は自社で内作の日',330,452,21,GOLD,{al:'left',w:900,a:seg(u,5.4,6)});
  [['自社で内作・材料拾い',330,400,8.2],['午後から現場へ',790,300,9.4]].forEach((b,i)=>{const a=out(seg(u,b[3],b[3]+.6));if(i)arrow(b[1]-56,520,b[1]-4,520,DIM,{a,lw:3});pdBox(b[1],480,b[2],80,b[0],BLUE,a,24)});
  txt('時刻は筆者の記憶にもとづく目安',1244,622,14,DIM,{al:'right',w:700,a:seg(u,9,9.6)})},'warm');
cap(.5,4.1,'筆者の体験では、朝は 6 時に起きた。');cap(4.3,8.2,'8 時は自社でミーティング。そのあと、日によって行き先が分かれた。');cap(8.4,12.6,'直行の日は安全を確認して入構し、搬入。内作の日は、午後から現場へ。');ev(.5,'tick');ev(2.4,'tick');ev(5.6,'tick');ev(8.2,'tick');

// 4 breaks and the evening
scene(14,'休憩と、17 時のあと',TAGE,(u,d,t)=>{bgPlant(t);
  const X0=100,X1=1180,Y=300,hp=6+11*seg(u,.8,8.8),hx=h=>pdHX(h,X0,X1),a0=seg(u,.3,.9);
  rr(X0,Y-9,X1-X0,18,9,{fill:'rgba(147,160,181,.2)',a:a0});rr(X0,Y-9,Math.max(0,hx(hp)-X0),18,9,{fill:TEAL,a:a0*.8});
  for(let h=6;h<=17;h++)line(hx(h),Y+12,hx(h),Y+20,DIM,2,{a:a0});
  for(const h of[6,8,10,12,15,17])txt(h+'時',hx(h),Y+40,17,DIM,{w:700,a:a0});
  for(const h of[10,12,15]){const on=seg(hp,h-.05,h+.05);circ(hx(h),Y,12,GOLD,{a:on,glow:GOLD});txt('休憩',hx(h),Y-30,18,GOLD,{w:900,a:on});if(h<15)zz(hx(h),Y-56,u+h*.3,on)}
  const on17=seg(hp,16.95,17.05);circ(hx(17),Y,12,TEAL,{a:on17,glow:TEAL});txt('終わり',hx(17),Y-30,18,TEAL,{w:900,a:on17});
  pill('10 時と 12 時の休憩は、ぐっすり眠った',hx(11),120,GREEN,{a:seg(u,4.3,5),size:19});
  txt('17 時のあと',70,430,20,GOLD,{al:'left',w:900,a:seg(u,9.6,10.2)});
  [['会社に戻る'],['廃材を捨てる'],['材料拾いをする'],['帰宅']].forEach((b,i)=>{const a=out(seg(u,9.8+i*.8,10.4+i*.8)),px=70+i*295;if(i)arrow(px-28,500,px-4,500,DIM,{a,lw:3});pdBox(px,465,240,70,b[0],TEAL,a)});
  txt('時刻は筆者の記憶にもとづく目安。休憩の長さは分かっていない',1244,622,14,DIM,{al:'right',w:700,a:seg(u,2,2.6)})},'cool');
cap(.5,4.2,'筆者の体験では、休憩は 10 時、12 時、15 時にあった。');cap(4.4,7.4,'10 時と 12 時の休憩では、ぐっすり眠った。');cap(7.6,10,'17 時に仕事が終わる。');cap(10.2,13.6,'会社に戻り、廃材を捨て、材料拾いをして帰宅した。');ev(3.5,'tick');ev(5,'tick');ev(7.3,'tick');ev(8.8,'ok');for(let i=0;i<4;i++)ev(9.8+i*.8,'tick');

// 5 the van
scene(12,'車で、材料を現場へ',TAGE,(u,d,t)=>{bgPlant(t);
  const gy=520,a0=seg(u,.3,.9),vx=290+ease(seg(u,4.8,8.6))*440;line(0,gy,W,gy,'rgba(92,195,199,.45)',2);
  rr(60,350,200,170,8,{fill:'rgba(8,16,30,.94)',stroke:DIM,lw:2.5,a:a0});line(60,435,260,435,DIM,2,{a:a0});txt('会社の置き場',160,330,18,DIM,{w:700,a:a0});
  rr(1000,300,220,220,8,{fill:'rgba(8,16,30,.94)',stroke:DIM,lw:2.5,a:a0});for(let i=0;i<3;i++)rr(1024+i*64,330,40,40,4,{stroke:DIM,lw:2,a:a0});rr(1090,440,40,80,4,{stroke:DIM,lw:2,a:a0});txt('現場',1110,278,18,DIM,{w:700,a:a0});
  pdVan(vx,gy,t,a0);
  const C=[[78,395],[130,395],[182,395],[100,458],[160,458]];C.forEach((c,i)=>{const k=ease(seg(u,1.6+i*.5,2.6+i*.5)),tx=vx+14+i*30,sz=i<3?38:30,ty=gy-104+(38-sz);pdCrate(c[0]+(tx-c[0])*k,c[1]+(ty-c[1])*k,a0,sz)});
  pill('前の日：置き場で材料を積む',160,200,GOLD,{a:win(u,1.2,4.6,.4),size:18});
  const ar=seg(u,8.7,9.3);pdClock(870,230,56,6+ar*2,ar);pill('時間どおりに着く',870,320,GREEN,{a:ar,size:18});
  pill('筆者の見立て：運転も、仕事の中心にある技術かもしれない',640,640,GOLD,{a:seg(u,9.6,10.3),size:18})},'road');
cap(.5,4.6,'前の日に、会社の置き場で、材料を車に積む。');cap(4.8,8.8,'作業用のワンボックス車で、材料と道具を現場へ運ぶ。');cap(9,11.6,'時間どおりに着く運転も、仕事の中心にある技術かもしれない。');ev(1.8,'thud');ev(2.8,'thud');ev(3.8,'thud');ev(4.8,'whoosh');ev(8.8,'ok');

// 6 words
scene(11,'現場の言葉 4 つ',TAGW,(u,d,t)=>{bgPlant(t);
  const Wd=[['内作','ないさく',['現場に持ち込む前に、','工場などで先に','組み立てておくこと'],TEAL],['材料拾い','',['会社の置き場で、翌日','使う材料を集めて','積み込む作業（筆者の言葉）'],GOLD],['入構','にゅうこう',['工場や現場の敷地に','入ること。入る前に、','安全の教育や確認'],BLUE],['搬入','',['材料や道具を、','作業する場所へ','運び入れること'],GREEN]];
  Wd.forEach((w,i)=>{const px=60+i*300,a=out(seg(u,.5+i*1.9,1.2+i*1.9));card(px,130,280,400,w[3],a,0);txt(w[0],px+140,180,32,w[3],{w:900,a});if(w[1])txt('（'+w[1]+'）',px+140,216,16,DIM,{w:700,a});
    w[2].forEach((s,k)=>txt(s,px+140,420+k*30,16,INK,{w:700,a}));
    const cx=px+140,cy=320;
    if(i===0){for(let k=0;k<3;k++)rr(cx-90+k*62,cy-12,56,26,4,{fill:'rgba(92,195,199,.25)',stroke:TEAL,lw:2,a:a});line(cx-96,cy+30,cx+96,cy+30,DIM,2,{a})}
    if(i===1){for(let k=0;k<3;k++)pdCrate(cx-80+k*52,cy-40,a);line(cx-96,cy-2,cx+96,cy-2,DIM,2,{a});arrow(cx-60,cy+36,cx+60,cy+36,GOLD,{a,lw:3})}
    if(i===2){const lift=ease(seg(u,5.4,6.4)),g=cx;rr(g-80,cy-30,10,80,2,{fill:DIM,a});rr(g+70,cy-30,10,80,2,{fill:DIM,a});line(g-70,cy-20,g-70+140*Math.cos(lift*.7),cy-20-100*Math.sin(lift*.7),BLUE,6,{a});}
    if(i===3){const k=ease(seg(u,7.3,9.3));rr(cx+20,cy-50,70,100,3,{stroke:DIM,lw:2.5,a});pdCrate(cx-90+k*100,cy-8,a);arrow(cx-90,cy+46,cx+10,cy+46,GREEN,{a,lw:3})}});
  txt('会社や現場によって、言葉の使い方は少しちがうことがある',640,610,22,INK,{w:900,a:seg(u,9.2,9.9),glow:GOLD})},'bright');
cap(.5,5.4,'筆者の言葉には、現場の言葉が出てくる。内作は、先に工場で組み立てておくこと。');cap(5.6,10.6,'材料拾い、入構、搬入も、この講座の約束の意味で使う。');ev(.6,'tick');ev(2.5,'tick');ev(4.4,'tick');ev(6.3,'tick');

// 7 variety of sites
scene(11,'いろいろな現場',TAGE,(u,d,t)=>{bgPlant(t);
  const P=[['昼の現場','太陽を浴びて、汗をかく',GOLD],['夜勤','緊急のボイラーの修復',BLUE],['夜にしか入れない屋根裏','食品工場の屋根裏など。カビやほこりとたたかう',RED]];
  P.forEach((p,i)=>{const px=70+i*390,a=out(seg(u,.5+i*2,1.2+i*2));card(px,130,350,380,p[2],a,0);txt(p[0],px+175,176,i===2?22:28,p[2],{w:900,a});
    const cx=px+175,cy=320;
    if(i===0){circ(cx,cy,42,GOLD2,{a,glow:GOLD,blur:30});for(let k=0;k<10;k++){const an=k/10*Math.PI*2+t*.3;line(cx+Math.cos(an)*58,cy+Math.sin(an)*58,cx+Math.cos(an)*82,cy+Math.sin(an)*82,GOLD,4,{a})}}
    if(i===1){circ(cx,cy,48,'#EFE3B8',{a,glow:GOLD2,blur:26});circ(cx-20,cy-14,44,'#0a1526',{a});for(let k=0;k<5;k++)circ(cx+60+rnd(k)*40,cy-60+rnd(k+5)*100,2,'#fff',{a:a*(.4+.6*Math.abs(Math.sin(t*2+k)))})}
    if(i===2){x.save();x.globalAlpha*=a;x.strokeStyle=RED;x.lineWidth=4;x.beginPath();x.moveTo(cx-110,cy+50);x.lineTo(cx,cy-60);x.lineTo(cx+110,cy+50);x.stroke();x.restore();line(cx-110,cy+50,cx+110,cy+50,DIM,3,{a});for(let k=0;k<16;k++){const p2=((t*.12)+rnd(k))%1;circ(cx-90+rnd(k+9)*180,cy+40-p2*80,2.5,'#dfe8ff',{a:a*(1-p2)*.8})}}
    const s=p[1],ln=s.length>12?[s.slice(0,12),s.slice(12)]:[s];
    if(i===2){txt('食品工場の屋根裏など。',cx,430,19,INK,{w:700,a});txt('カビやほこりとたたかう',cx,462,19,INK,{w:700,a})}else txt(s,cx,450,20,INK,{w:700,a})});
  pill('筆者の感じ方：新築の現場が、いちばんよかった',640,600,GREEN,{a:seg(u,7.8,8.5),size:19})},'warm');
cap(.5,4.6,'筆者の体験では、昼間に行く現場だけではなかった。');cap(4.8,8.6,'緊急のボイラーの修復で、夜勤のこともあった。夜にしか入れない屋根裏も多かった。');cap(8.8,10.6,'新築の現場が、いちばんよかったという。');ev(.6,'tick');ev(2.6,'tick');ev(4.6,'tick');

// 8 whole picture
scene(12,'一日に、仕事の全体がある',TAGO,(u,d,t)=>{bgPlant(t);
  const S=[['材料と図面を読む力','第 1〜3 章',40,120,TEAL],['切る・合わせる・溶接・確かめる','第 4〜6 章',900,120,GOLD],['資格と安全の決まり','第 7・8 章',40,470,RED],['元請と下請の中で、チームで働く','第 9 章',900,470,BLUE],['ロボットと AI で、変わりつつある','第 10 章',470,560,GREEN]];
  const cx=640,cy=360;
  S.forEach((s,i)=>{const a=seg(u,1.4+i*1.6,2.2+i*1.6),bx=s[2]+170,by=s[3]+42;const tx=i===4?cx:(i%2?cx+60:cx-60),ty=i===4?cy+84:cy+(s[3]<300?-50:50);path([[tx,ty],[i===4?cx:bx,i===4?s[3]:by]],a,s[4],3,{a:.7})});
  circ(cx,cy,84,'rgba(8,16,30,.96)');circ(cx,cy,84,GOLD,{stroke:1,lw:3,glow:GOLD});txt('現場の',cx,cy-16,26,INK,{w:900});txt('一日',cx,cy+20,32,GOLD,{w:900,glow:GOLD});
  S.forEach((s,i)=>{const a=out(seg(u,1.4+i*1.6,2.2+i*1.6)),w=i===4?340:340;rr(s[2],s[3],w,84,14,{fill:'rgba(8,16,30,.96)',stroke:s[4],lw:2.5,a});txt(s[0],s[2]+w/2,s[3]+30,i===3||i===1?17:19,INK,{w:700,a});txt(s[1],s[2]+w/2,s[3]+60,17,s[4],{w:900,a})});
  },'deep');
cap(.5,5.6,'一日の流れには、この仕事の要素が、すべて入っている。');cap(5.8,11.6,'材料と図面、溶接と確認、資格と安全、チームでの働き方、そしてロボットと AI。');for(let i=0;i<5;i++)ev(1.4+i*1.6,'tick');

// 9 cautions
scene(10,'読むときの 3 つの注意',TAGN,(u,d,t)=>{bgPlant(t);
  R3(u,[['体験記を、どの現場でも同じと読まない','筆者 1 人の体験。会社や現場、時期によってちがう',RED],['図の時刻を、決まりごとと読まない','休憩や始業の時刻は、事業者と現場の取り決めで変わる',RED],['この講座を、作業の手引きにしない','作業は、教育を受け、指示と手順に従って行う',RED]],'読んだだけで、溶接や配管の作業はできるようになりません',GOLD,{step:2.2});
  for(let i=0;i<3;i++){const a=out(seg(u,.8+i*2.2,1.5+i*2.2));ring(1070,188+i*140,26,RED,a);line(1058,176+i*140,1082,200+i*140,RED,4,{a});line(1082,176+i*140,1058,200+i*140,RED,4,{a})}},'tense');
cap(.5,5,'体験記も、図の時刻も、どの現場でも同じではない。');cap(5.2,9.6,'この講座は、作業の手引きではない。作業は、教育と指示と手順に従う。');ev(.8,'no');ev(3,'no');ev(5.2,'no');

// 10 end
scene(7,'',TAGE,(u,d,t)=>{endcard(u,t,'一日の流れに、仕事の全体がある。','配管の現場の一日：筆者の体験記より')},'bright');
cap(.8,6.5,'時刻も、現場も、人によってちがう。まずは一日の流れから、仕事をのぞいてみよう。');ev(2,'big');
