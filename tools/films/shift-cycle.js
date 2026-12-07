// 勤務のサイクルと体（講座 hire ch03）：隔日勤務、国の基準、ハイヤーの扱い、仮眠と休息期間
const TF=['THE SHIFT CYCLE',GOLD],TXP=['体験記（筆者の体験）',GOLD2],TLAW=['事実 ・ 国の基準',TEAL];
const SC_REST='#6fd0a0',SC_NAP=BLUE;
function scHead(s,a){txt(s,640,88,30,INK,{w:900,a})}
function scBadge(s,col,a){const w=tw(s,17,900)+30;rr(1244-w,66,w,40,20,{fill:'rgba(6,12,24,.92)',stroke:col,lw:2.5,a});txt(s,1244-w/2,87,17,col,{w:900,a})}
function scBar(x1,x2,y,h,col,p,o={}){const w=(x2-x1)*p;if(w<=1)return;rr(x1,y,w,h,10,{fill:col,a:o.a??.9,glow:o.glow?col:null,blur:12});if(o.lab&&p>.97)txt(o.lab,o.al==='left'?x1+16:(x1+x2)/2,y+h/2+1,o.size||20,o.tc||'#10151f',{al:o.al,w:900,a:o.a2??1})}
function scRuler(x0,y,w,a=1){for(let h=0;h<=24;h+=6){const px=x0+w*h/24;line(px,y,px,y+8,DIM,2,{a});txt(h+'',px,y-14,16,DIM,{w:700,a})}line(x0,y+4,x0+w,y+4,DIM,2,{a});txt('時間',x0+w+30,y-14,16,DIM,{w:700,a})}
function scGrid(x0,y0,y1,w,a=1){for(let h=0;h<=24;h+=6){const px=x0+w*h/24;line(px,y0,px,y1,'rgba(147,160,181,.25)',1.5,{a,dash:[3,8]})}}

scene(6,'',TF,(u,d,t)=>{bgPlant(t);
  const cx=640,cy=420,R=100;ring(cx,cy+60,R,'rgba(147,160,181,.55)',seg(u,.2,.8),3);
  for(let h=0;h<12;h++){const an=h*Math.PI/6-Math.PI/2;line(cx+Math.cos(an)*(R-12),cy+60+Math.sin(an)*(R-12),cx+Math.cos(an)*R,cy+60+Math.sin(an)*R,DIM,3,{a:seg(u,.2,.8)})}
  const an1=-Math.PI/2+u*1.4,an2=an1*.08-Math.PI/2;line(cx,cy+60,cx+Math.cos(an1)*(R-24),cy+60+Math.sin(an1)*(R-24),GOLD,5,{a:seg(u,.3,.9)});line(cx,cy+60,cx+Math.cos(an2)*(R-52),cy+60+Math.sin(an2)*(R-52),INK,6,{a:seg(u,.3,.9)});circ(cx,cy+60,7,GOLD,{a:seg(u,.3,.9)});
  title('勤務のサイクルと体','隔日勤務と、休息の決まり',seg(u,.6,1.6),{y:210,size:76})},'warm');
cap(.8,5.6,'長い勤務のあとに、長い休みが入る。隔日勤務の、体と決まりを見ていこう。');ev(.7,'ding');

scene(11,'隔日勤務とは',TF,(u,d,t)=>{bgPlant(t);scHead('隔日勤務とは：1回の勤務が、2日にまたがる',seg(u,.2,.8));
  const x0=200,dw=220,a0=seg(u,.4,1);
  for(let i=0;i<4;i++){txt((i+1)+'日目',x0+i*dw+dw/2,150,19,DIM,{w:700,a:a0});line(x0+i*dw,170,x0+i*dw,480,'rgba(147,160,181,.45)',2,{a:a0})}line(x0+4*dw,170,x0+4*dw,480,'rgba(147,160,181,.45)',2,{a:a0});
  txt('日勤：1日の中で終わる',x0,208,21,TEAL,{al:'left',w:900,a:seg(u,1,1.6)});
  for(let i=0;i<4;i++)scBar(x0+i*dw+dw*.3,x0+i*dw+dw*.72,232,48,TEAL,seg(u,1.6+i*.5,2.2+i*.5),{a:.85});
  txt('隔日勤務：2日にまたがり、そのあとに長めの休み',x0,338,21,GOLD,{al:'left',w:900,a:seg(u,4.6,5.2)});
  scBar(x0+dw*.6,x0+dw*1.4,362,48,GOLD,seg(u,5.2,6.6));
  const r=seg(u,7,8);if(r>0){rr(x0+dw*1.4+8,362,dw*1.2-16,48,10,{stroke:SC_REST,lw:2.5,dash:[8,8],a:r});txt('長めの休み',x0+dw*2,387,19,SC_REST,{w:900,a:r})}
  scBar(x0+dw*2.6,x0+dw*3.4,362,48,GOLD,seg(u,8.2,9.2));
  const p=seg(u,6.6,7.2);if(p>0){pill('暦の上で、2日にまたがる',x0+dw,448,GOLD,{a:p,size:18})}
  pill('1回の勤務が2日にまたがり、そのあとに長めの休みが入る',640,560,GOLD,{a:seg(u,9.2,9.8),size:20})},'road');
cap(.4,5.4,'1日の中で終わる働き方を、日勤と呼ぶ。これに対して、1回の勤務が2日にまたがる働き方がある。');cap(5.6,10.6,'そのあとに長めの休みが入る。タクシーやハイヤーの業界では、これを隔日勤務と呼ぶ。');ev(1.6,'tick');ev(5.2,'whoosh');ev(7,'ok');

scene(12,'体験記：15時に出社、翌朝10時に戻る',TXP,(u,d,t)=>{bgPlant(t);scHead('筆者の勤務のサイクル',seg(u,.2,.8));scBadge('体験記（筆者の体験）',GOLD2,seg(u,.2,.8));
  const x0=190,dw=300,H_=h=>h/24*dw,a0=seg(u,.4,1);
  for(let i=0;i<3;i++){txt((i+1)+'日目',x0+i*dw+dw/2,160,19,DIM,{w:700,a:a0})}for(let i=0;i<=3;i++)line(x0+i*dw,180,x0+i*dw,480,'rgba(147,160,181,.45)',2,{a:a0});
  const s1=x0+H_(15),e1=x0+dw+H_(10),s2=x0+2*dw+H_(15);
  const p1=seg(u,1.6,4.4);scBar(s1,e1,290,70,GOLD,p1,{lab:'約19時間',size:23});
  txt('出社 15時',s1,258,19,GOLD2,{w:900,a:seg(u,1.6,2.2)});txt('戻り 10時',e1,258,19,GOLD2,{w:900,a:seg(u,4.4,5)});
  txt('この講座の計算',(s1+e1)/2,392,16,DIM,{w:700,a:seg(u,5,5.6)});
  const r=seg(u,5.8,6.8);if(r>0){rr(e1+6,290,s2-e1-12,70,10,{stroke:SC_REST,lw:2.5,dash:[8,8],a:r});txt('休み',(e1+s2)/2,326,22,SC_REST,{w:900,a:r})}
  const p2=seg(u,8,9.4);scBar(s2,x0+3*dw,290,70,GOLD,p2);if(p2>0)arrow(x0+3*dw+4,325,x0+3*dw+54,325,GOLD,{a:p2*.8});
  txt('また出勤 15時',s2,258,19,GOLD2,{w:900,a:seg(u,8,8.6)});
  pill('戻った日の翌日の15時に、また出勤する',640,470,GOLD,{a:seg(u,9.2,9.8),size:19});
  txt('たまに休みがありました',640,536,19,DIM,{w:700,a:seg(u,10,10.6)})},'warm');
cap(.5,5.8,'筆者の勤務は、15時に出社して、翌朝10時に戻る。出社から戻りまで、およそ19時間。');cap(6,11.5,'戻った日の翌日の15時に、また出勤する。そのくり返しで、たまに休みがあった。');ev(1.6,'tick');ev(4.4,'tick');ev(8,'tick');

scene(11,'国の基準：拘束時間と休息期間',TLAW,(u,d,t)=>{bgPlant(t);scHead('国の基準「改善基準告示」が決めている2つの時間',seg(u,.2,.8));
  const y=290,h=70;
  const pA=seg(u,1,2.6);scBar(200,560,y,h,GOLD,pA);scBar(760,1080,y,h,GOLD,seg(u,6.2,7.4));
  const nap=seg(u,3.4,4);if(nap>0){rr(340,y+14,70,h-28,8,{fill:'#10151f',a:nap*.9});txt('休憩',375,y+h/2+1,17,GOLD2,{w:700,a:nap})}
  const b1=seg(u,2.6,3.4);if(b1>0){const xe=200+360*b1;line(200,y-20,xe,y-20,GOLD2,3,{a:1});line(200,y-28,200,y-12,GOLD2,3);line(xe,y-28,xe,y-12,GOLD2,3)}
  txt('拘束時間：始業から終業まで（休憩も含む）',380,y-52,20,GOLD2,{w:900,a:seg(u,3,3.8)});
  const r=seg(u,4.6,5.6);if(r>0){rr(566,y,188,h,10,{fill:'rgba(111,208,160,.22)',stroke:SC_REST,lw:2.5,dash:[8,8],a:r});txt('休息期間',660,y+h/2+1,21,SC_REST,{w:900,a:r});line(566,y+h+22,566+188*r,y+h+22,SC_REST,3);txt('勤務と勤務の間の、自由に使える時間',660,y+h+54,19,SC_REST,{w:900,a:seg(u,5,5.8)})}
  pill('長い拘束と、短い休みで、疲れがたまるのを防ぐための目安',640,520,TEAL,{a:seg(u,8.4,9.2),size:20})},'cool');
cap(.5,5.4,'運転者の働き方には、国の基準がある。拘束時間とは、始業から終業までの、休憩も含む時間だ。');cap(5.6,10.6,'休息期間とは、勤務と勤務の間の、自由に使える時間。疲れがたまるのを防ぐ目安を決めている。');ev(2.6,'tick');ev(4.6,'ok');

scene(13,'タクシーの数字：拘束時間',TLAW,(u,d,t)=>{bgPlant(t);scHead('タクシーの拘束時間の基準',seg(u,.2,.8));
  const X0=200,Wd=880,hx=h=>X0+Wd*h/24;scRuler(X0,196,Wd,seg(u,.3,.9));scGrid(X0,204,420,Wd,seg(u,.3,.9));
  txt('日勤：1日の拘束時間',X0,236,20,TEAL,{al:'left',w:900,a:seg(u,.9,1.5)});
  scBar(hx(0),hx(13),252,44,TEAL,seg(u,1.2,2.6),{lab:'13時間以内',size:20});
  const e=seg(u,2.8,3.6);if(e>0){rr(hx(13),252,hx(15)-hx(13),44,8,{stroke:TEAL,lw:2.5,dash:[6,6],a:e});txt('延長するときは、15時間まで',hx(15)+10,320,17,TEAL,{al:'left',w:700,a:e});line(hx(14),300,hx(14),312,TEAL,2,{a:e})}
  txt('隔日勤務：1日（2暦日）の拘束時間',X0,360,20,GOLD,{al:'left',w:900,a:seg(u,4.2,4.8)});
  scBar(hx(0),hx(22),376,44,GOLD,seg(u,4.6,6.4),{lab:'22時間以内',size:20});
  const m=seg(u,6.6,7.4);if(m>0){line(hx(21),372,hx(21),426,RED,3,{a:m});txt('2回の隔日勤務を平均して、1回あたり21時間以内',hx(21),448,17,RED,{al:'right',w:700,a:m})}
  const c=seg(u,8,8.8);if(c>0){card(160,478,470,100,TEAL,c,0);card(650,478,470,100,GOLD,c,0);txt('1か月の拘束時間（日勤）',185,508,18,TEAL,{al:'left',w:900,a:c});txt('288時間以内',185,547,26,INK,{al:'left',w:900,a:c});txt('改正前は299時間以内',420,550,16,DIM,{al:'left',w:700,a:c});
    txt('1か月の拘束時間（隔日勤務）',675,508,18,GOLD,{al:'left',w:900,a:c});txt('262時間以内',675,547,26,INK,{al:'left',w:900,a:c});txt('改正前も同じ',910,550,16,DIM,{al:'left',w:700,a:c})}
  txt('令和6年4月1日施行 ・ 出典：厚生労働省',1244,606,14,DIM,{al:'right',w:700,a:seg(u,9,9.6)})},'tense');
cap(.5,6,'日勤は、1日の拘束時間が13時間以内。延長するときは、15時間までだ。');cap(6.2,9.8,'隔日勤務は22時間以内。2回を平均して1回あたり21時間以内。');cap(10,12.6,'1か月は、日勤が288時間、隔日勤務が262時間以内。');ev(1.2,'tick');ev(4.6,'tick');ev(8,'ok');

scene(11,'タクシーの数字：休息期間',TLAW,(u,d,t)=>{bgPlant(t);scHead('タクシーの休息期間の基準',seg(u,.2,.8));
  const X0=200,Wd=880,hx=h=>X0+Wd*h/24;scRuler(X0,196,Wd,seg(u,.3,.9));scGrid(X0,204,470,Wd,seg(u,.3,.9));
  txt('日勤',X0,246,21,TEAL,{al:'left',w:900,a:seg(u,.9,1.5)});
  scBar(hx(0),hx(11),262,48,SC_REST,seg(u,1.2,2.8),{lab:'継続11時間を与えるよう努める',size:19,al:'left'});
  const k=seg(u,3,3.8);if(k>0){line(hx(9),256,hx(9),320,RED,3.5,{a:k});txt('9時間を下回らない',hx(9),344,18,RED,{w:900,a:k})}
  txt('隔日勤務',X0,396,21,GOLD,{al:'left',w:900,a:seg(u,5,5.6)});
  scBar(hx(0),hx(24),412,48,SC_REST,seg(u,5.4,7.2),{lab:'継続24時間を与えるよう努める',size:19});
  const k2=seg(u,7.4,8.2);if(k2>0){line(hx(22),406,hx(22),470,RED,3.5,{a:k2});txt('22時間を下回らない',hx(22),494,18,RED,{al:'right',w:900,a:k2})}
  pill('「努める」が基本。そのうえで、ここを下回らない',640,566,TEAL,{a:seg(u,8.8,9.4),size:19})},'tense');
cap(.5,5.2,'休息期間は、日勤で継続11時間を与えるよう努めるのが基本。9時間を下回らない。');cap(5.4,10.6,'隔日勤務は、継続24時間を与えるよう努めるのが基本。22時間を下回らない。');ev(3,'tick');ev(7.4,'tick');

scene(14,'ハイヤーには、拘束時間の基準が適用されない',TLAW,(u,d,t)=>{bgPlant(t);scHead('ハイヤーの運転者は、どうなるか',seg(u,.2,.8));
  txt('ここでのハイヤー ＝ 運送の引受けが営業所のみで行われる車',640,126,18,DIM,{w:700,a:seg(u,.5,1.1)});
  const X0=200,Wd=880,hx=h=>X0+Wd*h/24;scRuler(X0,196,Wd,seg(u,.8,1.4));scGrid(X0,204,420,Wd,seg(u,.8,1.4));
  txt('タクシーの隔日勤務の基準',X0,238,19,GOLD,{al:'left',w:900,a:seg(u,1.4,2)});
  scBar(hx(0),hx(22),254,40,'rgba(217,184,74,.55)',seg(u,1.6,2.8),{lab:'22時間以内',size:19,tc:INK});
  txt('ハイヤー：体験記の勤務',X0,338,19,GOLD2,{al:'left',w:900,a:seg(u,3.6,4.2)});
  scBar(hx(0),hx(19),354,40,GOLD2,seg(u,3.8,5),{lab:'約19時間（この講座の計算）',size:18});
  const x2=seg(u,5.4,6.2);if(x2>0){line(hx(22),300,hx(22),410,RED,3,{a:x2,dash:[6,6]});pill('この基準は、ハイヤーには適用されない',hx(22)-20,432,RED,{a:x2,size:18})}
  const g=x.createLinearGradient(hx(19),0,1180,0);g.addColorStop(0,'rgba(111,208,160,.9)');g.addColorStop(1,'rgba(111,208,160,.35)');const r=seg(u,7,8);if(r>0){x.save();x.globalAlpha=r;rr(hx(19)+6,354,1180-hx(19)-6,40,10,{fill:g});x.restore();txt('休息期間は必要',hx(19)+16,374,19,'#10151f',{al:'left',w:900,a:r})}
  txt('勤務終了後に、必要な睡眠時間を確保できる休息期間を与えなければならない',640,476,18,SC_REST,{w:700,a:seg(u,7.6,8.4)});
  card(200,508,880,84,RED,seg(u,9.4,10.2),0);txt('時間外労働の限度：月45時間・年360時間',640,538,22,INK,{w:900,a:seg(u,9.6,10.4)});txt('臨時の特別な事情があっても、年960時間を超えられない',640,568,18,GOLD2,{w:700,a:seg(u,10.4,11.2)})},'cool');
cap(.5,5.6,'ここが大切だ。拘束時間などの基準は、ハイヤーの運転者には適用されない。');cap(5.8,9.6,'ただし、ハイヤーでも、勤務が終わったあとの休息期間は必要になる。');cap(9.8,13.6,'時間外労働は、月45時間・年360時間が限度。臨時でも年960時間まで。');ev(1.6,'tick');ev(5.4,'no');ev(7,'ok');

scene(14,'仮眠と休息期間は、別のもの',['仮眠と休息期間',GOLD],(u,d,t)=>{bgPlant(t);scHead('仮眠は、休息期間の代わりにならない',seg(u,.2,.8));
  const y=250,h=70;scBar(200,760,y,h,GOLD,seg(u,.6,2));
  const n=seg(u,2.4,3.2);if(n>0){rr(430,y+10,140,h-20,10,{fill:'#10151f',stroke:SC_NAP,lw:2.5,a:n});txt('仮眠',500,y+h/2+1,22,SC_NAP,{w:900,a:n});zz(600,y+14,u,n)}
  txt('仮眠：勤務の途中で、車や休憩室で眠る',204,y-34,19,SC_NAP,{al:'left',w:900,a:seg(u,2.6,3.4)});
  txt('勤務',270,y+h/2+1,20,'#10151f',{w:900,a:seg(u,1.6,2.2)});
  const r=seg(u,4.6,5.6);if(r>0){rr(766,y,314,h,10,{fill:'rgba(111,208,160,.22)',stroke:SC_REST,lw:2.5,dash:[8,8],a:r});txt('休息期間',923,y+h/2+1,22,SC_REST,{w:900,a:r});txt('勤務が終わったあと、次の勤務までの時間',923,y-34,18,SC_REST,{w:900,a:r})}
  const k=seg(u,6,6.8);if(k>0){line(500,y+h+14,500,y+h+50,SC_NAP,3,{a:k});line(500,y+h+50,923,y+h+50,SC_NAP,3,{a:k});arrow(923,y+h+50,923,y+h+10,SC_NAP,{a:k});const s=18;line(711-s,y+h+50-s,711+s,y+h+50+s,RED,6,{a:k});line(711-s,y+h+50+s,711+s,y+h+50-s,RED,6,{a:k})}
  txt('仮眠は、長い勤務を支える大事な手当て。でも、休息期間の代わりではない',640,y+h+112,20,INK,{w:900,a:seg(u,6.8,7.6)});
  const c=seg(u,9,9.8);if(c>0){card(160,468,520,128,TEAL,c,0);txt('基準の特例',184,494,18,TEAL,{al:'left',w:900,a:c});txt('隔日勤務で車庫待ちなどの一定の場合、',184,527,16,INK,{al:'left',w:700,a:c});txt('夜間に4時間以上の仮眠時間を与えるなどの要件で、',184,553,16,INK,{al:'left',w:700,a:c});txt('2暦日の拘束時間を24時間まで延ばせる',184,579,16,INK,{al:'left',w:700,a:c})}
  const e=seg(u,10.8,11.6);if(e>0){card(710,468,410,128,GOLD2,e,0);txt('体験記（筆者の体験）',734,494,18,GOLD2,{al:'left',w:900,a:e});txt('観光地や海辺での、朝までの仮眠は、',734,534,16,INK,{al:'left',w:700,a:e});txt('休める時間の1つでした。',734,560,16,INK,{al:'left',w:700,a:e})}},'deep');
cap(.5,5.6,'仮眠は、勤務の途中で眠ること。休息期間は、勤務が終わったあとの、次の勤務までの時間だ。');cap(5.8,10.4,'仮眠は長い勤務を支える大事な手当てだが、休息期間の代わりにはならない。');cap(10.6,13.6,'筆者にとって、朝までの仮眠は、休める時間の1つだった。');ev(2.4,'tick');ev(4.6,'ok');ev(6,'no');

scene(9,'つまずきやすい点',['まとめ',GOLD],(u,d,t)=>{bgPlant(t);R3(u,[['1　タクシーの数字を、ハイヤーにそのまま当てはめない','ハイヤーには、拘束時間の基準が適用されない',RED],['2　仮眠できても、休息期間が要らなくなるわけではない','仮眠は、休息期間の代わりにはならない',SC_NAP],['3　法令の数字は、改正されることがある','迷ったら、勤務先の労働条件の書面や、労働基準監督署などの窓口で確かめる',GOLD]],null,null,{step:2})},'bright');
cap(.4,8.6,'タクシーの数字はハイヤーに当てない。仮眠は休息の代わりにならない。数字は、改正される。');ev(.8,'tick');ev(2.8,'tick');ev(4.8,'tick');

scene(7,'',TF,(u,d,t)=>{endcard(u,t,'勤務のサイクルと体','長い勤務と、休みの決まりを、時間の帯で見る')},'bright');
cap(.8,6.4,'迷ったときは、勤務先の書面と、窓口で確かめよう。');ev(2,'big');
