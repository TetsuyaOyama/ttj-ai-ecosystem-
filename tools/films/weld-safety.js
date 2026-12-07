const TAGS=['SAFETY AT THE WELDING SITE',RED],OR='#ff9a3c';
// 6 つの危険の記号
function ws_icon(kind,px,py,r,col,a=1){circ(px,py,r,'rgba(8,16,30,.92)',{a});circ(px,py,r,col,{stroke:1,lw:3,a,glow:col});const k=r/40;x.save();x.globalAlpha*=a;x.fillStyle=col;x.strokeStyle=col;x.lineWidth=3*k;x.lineCap='round';x.lineJoin='round';
  if(kind==='bolt'){x.beginPath();x.moveTo(px+6*k,py-26*k);x.lineTo(px-12*k,py+4*k);x.lineTo(px-1*k,py+4*k);x.lineTo(px-6*k,py+26*k);x.lineTo(px+12*k,py-6*k);x.lineTo(px+1*k,py-6*k);x.closePath();x.fill()}
  if(kind==='fume'){x.globalAlpha*=.7;for(const c of[[-12,8,12],[6,2,15],[16,14,10],[-2,-12,10]]){x.beginPath();x.arc(px+c[0]*k,py+c[1]*k,c[2]*k,0,7);x.fill()}}
  if(kind==='light'){x.beginPath();x.arc(px,py,9*k,0,7);x.fill();for(let i=0;i<8;i++){const an=i*Math.PI/4;x.beginPath();x.moveTo(px+Math.cos(an)*15*k,py+Math.sin(an)*15*k);x.lineTo(px+Math.cos(an)*26*k,py+Math.sin(an)*26*k);x.stroke()}}
  if(kind==='fire'){x.beginPath();x.moveTo(px,py-28*k);x.quadraticCurveTo(px+24*k,py-2*k,px+14*k,py+16*k);x.quadraticCurveTo(px,py+30*k,px-14*k,py+16*k);x.quadraticCurveTo(px-22*k,py+2*k,px-6*k,py-8*k);x.quadraticCurveTo(px-4*k,py-16*k,px,py-28*k);x.fill()}
  if(kind==='heat'){x.beginPath();x.roundRect(px-5*k,py-28*k,10*k,40*k,5*k);x.stroke();x.beginPath();x.arc(px,py+18*k,11*k,0,7);x.fill();x.beginPath();x.moveTo(px,py-8*k);x.lineTo(px,py+14*k);x.stroke()}
  x.restore();if(kind==='o2')txt('O₂',px,py+1,30*k,col,{w:900,a})}
function ws_flame(px,py,s,t,a=1){const f=1+.08*Math.sin(t*14);x.save();x.globalAlpha*=a;x.translate(px,py);x.scale(s*f,s*f);x.fillStyle=RED;x.shadowColor=RED;x.shadowBlur=18;x.beginPath();x.moveTo(0,-30);x.quadraticCurveTo(26,-2,15,17);x.quadraticCurveTo(0,32,-15,17);x.quadraticCurveTo(-24,2,-6,-9);x.quadraticCurveTo(-4,-18,0,-30);x.fill();x.fillStyle='#ffd27a';x.shadowBlur=0;x.beginPath();x.moveTo(0,-8);x.quadraticCurveTo(10,6,6,16);x.quadraticCurveTo(0,24,-6,16);x.quadraticCurveTo(-9,6,0,-8);x.fill();x.restore()}
function ws_cross(px,py,s,a=1){x.save();x.globalAlpha*=a;x.strokeStyle=RED;x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(px-s,py-s);x.lineTo(px+s,py+s);x.moveTo(px+s,py-s);x.lineTo(px-s,py+s);x.stroke();x.restore()}
function ws_kind(s,col,a=1){pill(s,1130,84,col,{a,size:16})}
function ws_plate(px,py,w,a=1){rr(px,py,w,34,5,{fill:'#39445c',stroke:'#8793a8',lw:2.5,a})}
function ws_arc(px,py,t,a=1){const fl=.7+.3*Math.sin(t*40);x.save();x.globalAlpha*=a;const g=x.createRadialGradient(px,py,2,px,py,56*fl);g.addColorStop(0,'rgba(255,255,255,.98)');g.addColorStop(.3,'rgba(160,200,255,.6)');g.addColorStop(1,'rgba(160,200,255,0)');x.fillStyle=g;x.fillRect(px-70,py-70,140,140);x.restore()}
function ws_cyl(px,py,col,label,a=1){rr(px-26,py-96,52,150,18,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a});rr(px-10,py-112,20,18,4,{fill:col,a});line(px-26,py-40,px+26,py-40,col,2,{a});txt(label,px,py+82,16,col,{w:900,a})}

// 1 題
scene(6,'',TAGS,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);title('溶接の現場の安全','感電・ヒューム・光・火・熱・酸欠',a,{y:170,size:78,k:'配管溶接 第8章'});
  const I=[['bolt','感電',GOLD],['fume','ヒューム',DIM],['light','有害な光',BLUE],['fire','火災',RED],['heat','熱中症',OR],['o2','酸欠',TEAL]];
  I.forEach((c,i)=>{const b=out(seg(u,1.4+i*.4,2+i*.4));ws_icon(c[0],190+i*180,380,44,c[2],b);txt(c[1],190+i*180,450,20,INK,{w:900,a:b})});
  pill('この解説を見ただけで、作業しないでください',640,540,RED,{a:seg(u,4,4.8),size:22})},'tense');
cap(1,5.8,'溶接と配管の現場にある危険と、その備えの考え方。作業の手順書ではない。');ev(.6,'ding');ev(4,'no');

// 2 入る前に
scene(11,'入る前に、作業の前に',TAGS,(u,d,t)=>{bgPlant(t);
  pill('入る前：入構教育・安全の確認',340,130,TEAL,{a:seg(u,.4,1),size:20});pill('作業の前：危険予知訓練（KYT）',900,130,GOLD,{a:seg(u,.4,1),size:20});
  const C=[['どんな危険が','ひそんでいるか'],['これが','危険のポイント'],['あなたなら','どうする'],['私達は','こうする']];
  C.forEach((c,i)=>{const a=out(seg(u,1.2+i*1.8,1.9+i*1.8)),px=70+i*295;card(px,200,265,200,GOLD,a);txt(String(i+1),px+34,236,26,GOLD,{w:900,a});txt(c[0],px+132,300,25,INK,{w:900,a});txt(c[1],px+132,344,25,INK,{w:900,a});if(i<3)arrow(px+268,300,px+292,300,DIM,{a,lw:4})});
  line(100,470,1180,470,DIM,2,{a:seg(u,1,1.6),dash:[6,8]});packet([[100,470],[1180,470]],seg(u,2,8.4),'',GOLD);
  txt('4 ラウンド法が、標準とされる',640,520,24,INK,{w:900,a:seg(u,8.6,9.4),glow:GOLD});
  txt('作業や職場にひそむ危険要因を発見し、解決する能力を高める手法',640,566,18,GOLD2,{w:700,a:seg(u,9,9.8)})},'warm');
cap(.5,5.6,'現場に入る前に、安全の教育を受ける。作業の前には、その日の危険を話し合う。');cap(5.9,10.5,'危険予知訓練は、4つの問いで進める。ひそむ危険を見つけ、どう備えるかを決める。');ev(1.2,'tick');ev(3,'tick');ev(4.8,'tick');ev(6.6,'tick');

// 3 感電
scene(12,'危険 1：感電',['HAZARD 1 ・ ELECTRIC SHOCK',GOLD],(u,d,t)=>{bgPlant(t);
  const A=seg(u,.4,1);
  rr(60,240,200,170,14,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a:A});txt('溶接機',160,275,20,GOLD,{w:900,a:A});txt('（交流アーク）',160,305,15,DIM,{w:700,a:A});circ(160,360,22,'rgba(8,16,30,.95)',{a:A});circ(160,360,22,GOLD,{stroke:1,lw:3,a:A});
  const P=[[260,330],[400,330],[400,470],[520,470]];path(P,1,'#c9d3e6',8,{a:A});
  rr(480,452,90,36,8,{fill:'#5a3a2a',stroke:'#c98a5a',lw:2.5,a:A});txt('ホルダ',525,470,15,INK,{w:900,a:A});
  txt('溶接はしていない（アークなし）',320,520,17,DIM,{w:700,a:seg(u,1.6,2.2)});
  const v=seg(u,2.2,3);if(v>0){const k=.6+.4*Math.sin(t*5);path(P,1,GOLD,4,{a:v*k,glow:GOLD});ws_icon('bolt',400,400,28,GOLD,v);ring(525,470,40,RED,v*k)}
  pill('出力側に、電圧（無負荷電圧）が残る',300,190,GOLD,{a:seg(u,2.8,3.6),size:19});
  const C=[['乾いた場所に置く。湿気の多い所では、漏電しゃ断装置を使う','接続部は、確実に締めて絶縁する',TEAL,4.6],['溶接棒ホルダは、絶縁性と耐熱性が必要（安衛則第 331 条）','',BLUE,6.4],['自動電撃防止装置','導電体に囲まれた狭い場所や、高さ 2 m 以上で鉄骨などに触れるおそれのある所では、交流アーク溶接機に使わなければならない（第 332 条）',GREEN,8.2]];
  txt('備え',900,120,22,GREEN,{w:900,a:seg(u,4,4.6)});
  C.forEach((c,i)=>{const a=out(seg(u,c[3],c[3]+.7)),h=i===2?150:110,y=[150,284,418][i];card(620,y,610,h,c[2],a,0);if(i<2){txt(c[0],644,y+36,17,INK,{al:'left',w:700,a});if(c[1])txt(c[1],644,y+76,17,INK,{al:'left',w:700,a})}else{txt(c[0],644,y+34,21,c[2],{al:'left',w:900,a});txt('導電体に囲まれた狭い場所や、高さ 2 m 以上で',644,y+72,17,INK,{al:'left',w:700,a});txt('鉄骨などに触れるおそれのある所では、使わなければならない',644,y+100,17,INK,{al:'left',w:700,a});txt('（第 332 条）',644,y+128,17,INK,{al:'left',w:700,a})}});
  txt('規則の要旨。条文は、法令検索で確かめる',930,596,15,DIM,{w:700,a:seg(u,9.8,10.4)})},'tense');
cap(.5,6,'交流の溶接機は、溶接していない間も、出力側に電圧が残る。これが感電の一因とされる。');cap(6.3,11.6,'備えは、乾いた場所、確実な絶縁、絶縁性のあるホルダ、そして自動電撃防止装置。');ev(2.6,'buzz');ev(4.6,'tick');ev(6.4,'tick');ev(8.2,'ok');

// 4 ヒューム
scene(13,'危険 2：溶接ヒューム',['HAZARD 2 ・ WELDING FUME',DIM],(u,d,t)=>{bgPlant(t);
  ws_plate(80,470,420);ws_arc(290,466,t,seg(u,.4,1));
  for(let i=0;i<26;i++){const p=((t*.22)+i/26)%1,px=290+Math.sin(p*7+i)*(18+p*50)+(rnd(i)-.5)*30,py=460-p*300;circ(px,py,5+p*14,'#b9b2a4',{a:(1-p)*.38*seg(u,.8,1.6)})}
  ring(290,300,92,RED,seg(u,1.6,2.2)*(.6+.4*Math.sin(t*5)),3);txt('金属の細かい煙のような粒子',290,176,19,INK,{w:900,a:seg(u,1.6,2.2)});
  const A=seg(u,2.4,3);card(560,110,670,150,GOLD,A,0);txt('いつから、どう扱われるか',590,142,21,GOLD,{al:'left',w:900,a:A});
  line(620,208,1170,208,DIM,3,{a:A});circ(640,208,9,GOLD,{a:A});circ(1150,208,9,TEAL,{a:A});
  txt('2020 年 4 月 22 日',640,182,17,INK,{w:900,a:A,al:'left'});txt('改正を公布',640,236,16,DIM,{w:700,a:A,al:'left'});txt('2021 年 4 月 1 日',1150,182,17,INK,{w:900,a:A,al:'right'});txt('施行（規定は順に始まった）',1150,236,16,DIM,{w:700,a:A,al:'right'});
    pill('特定化学物質障害予防規則の対象物質（第 2 類物質）に加わった',895,286,GOLD,{a:seg(u,3.8,4.4),size:17});
  const C=[['備えの考え方','立入りの制限、換気装置、定期的な清掃、有害性と防止対策の教育、適切な呼吸用保護具の選定と着用',TEAL,5.6],['屋外でも','有効な呼吸用保護具、特殊健康診断、作業主任者の選任が必要',RED,8.2]];
  C.forEach((c,i)=>{const a=out(seg(u,c[3],c[3]+.7)),y=330+i*130;card(560,y,670,112,c[2],a,0);txt(c[0],590,y+28,20,c[2],{al:'left',w:900,a});if(i===0){txt('立入りの制限、換気装置、定期的な清掃、有害性と',590,y+60,17,INK,{al:'left',w:700,a});txt('防止対策の教育、適切な呼吸用保護具の選定と着用',590,y+88,17,INK,{al:'left',w:700,a})}else{txt('有効な呼吸用保護具、特殊健康診断、',590,y+60,17,INK,{al:'left',w:700,a});txt('作業主任者の選任が必要',590,y+88,17,INK,{al:'left',w:700,a})}});
  pill('古い話ではなく、現在も有効な規制',320,570,GOLD,{a:seg(u,10.4,11.2),size:17})},'deep');
cap(.5,6,'溶接ヒュームは、金属の細かい煙のような粒子。2021 年 4 月から、特化則の対象になった。');cap(6.3,12.5,'備えは、換気、清掃、教育、呼吸用保護具。屋外の作業でも、保護具や健康診断などが要る。');ev(2.4,'tick');ev(3.8,'tick');ev(5.6,'tick');ev(8.2,'no');

// 5 有害な光
scene(11,'危険 3：有害な光',['HAZARD 3 ・ ARC LIGHT',BLUE],(u,d,t)=>{bgPlant(t);
  const ax=200,ay=400,A=seg(u,.4,1);ws_plate(70,418,260,A);ws_arc(ax,ay,t,A);
  const R=[['可視光',INK,-.08],['紫外線','#b48cff',0],['赤外線',RED,.08]],sh=seg(u,5.6,6.4),Lx=sh>0?300:520;
  R.forEach((r,i)=>{const a=seg(u,1+i*.8,1.6+i*.8);for(let k=-1;k<=1;k++){const an=r[2]+k*.06;line(ax+30,ay,ax+30+Lx*a,ay+Math.tan(an+.12*(i-1))*Lx*a-20*(i-1),r[1],2.5,{a:a*.8,dash:[8,6],off:-t*50})}line(70,170+i*34,100,170+i*34,r[1],3,{a});txt(r[0],110,170+i*34,17,r[1],{w:900,a,al:'left'})});
  rr(540,230,18,300,4,{fill:'rgba(92,195,199,.35)',stroke:TEAL,lw:2.5,a:sh});txt('遮光カーテン・衝立',549,208,16,TEAL,{w:900,a:sh});
  const ex=640,ey=350;x.save();x.globalAlpha=sh;x.strokeStyle=GREEN;x.lineWidth=3;x.beginPath();x.ellipse(ex+20,ey+60,26,14,0,0,7);x.stroke();x.beginPath();x.arc(ex+20,ey+60,6,0,7);x.fillStyle=GREEN;x.fill();x.restore();txt('周囲の作業者',ex+20,ey+100,16,GREEN,{w:700,a:sh});
  const C=[['紫外線','角膜の表面を傷つける（電気性眼炎）','#b48cff',2.8],['青色光','網膜を傷つけることがある',BLUE,4],['備え','保護面と保護めがね。遮光度の番号は、JIS T 8141 の使用基準に従って選ぶ',GREEN,7.4]];
  C.forEach((c,i)=>{const a=out(seg(u,c[3],c[3]+.7)),y=[130,230,330][i],h=i===2?150:86;card(790,y,440,h,c[2],a,0);txt(c[0],812,y+28,20,c[2],{al:'left',w:900,a});if(i<2)txt(c[1],812,y+60,16,INK,{al:'left',w:700,a});else{txt('保護面と保護めがね。',812,y+68,17,INK,{al:'left',w:700,a});txt('遮光度の番号は、JIS T 8141 の',812,y+98,17,INK,{al:'left',w:700,a});txt('使用基準に従って選ぶ',812,y+126,17,INK,{al:'left',w:700,a})}})},'cool');
cap(.5,6,'アークは、可視光、紫外線、赤外線を出す。紫外線は角膜を、青色光は網膜を傷つけることがある。');cap(6.3,10.5,'備えは、保護面と保護めがね。周囲の作業者のために、遮光カーテンや衝立も用意する。');ev(1,'buzz');ev(5.6,'ok');

// 6 火災・ボンベ・火傷
scene(13,'危険 4：火災・爆発、火傷',['HAZARD 4 ・ FIRE AND BURNS',RED],(u,d,t)=>{bgPlant(t);
  const A=seg(u,.4,1);ws_plate(50,470,200,A);ws_arc(150,466,t,A);
  for(let i=0;i<10;i++){const p=((t*.7)+i/10)%1,L=170+rnd(i)*210,px=160+p*L,py=462-Math.sin(p*Math.PI)*(70+rnd(i+3)*70)+p*30;circ(px,py,3,'#ffb347',{a:seg(u,.8,1.4)*(1-p*.6),glow:'#ffb347',blur:8})}
  rr(420,420,140,50,6,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:2.5,a:A});txt('可燃物',490,445,18,GOLD,{w:900,a:A});
  const fl=seg(u,3,3.8);if(fl>0){ws_flame(490,398,.8,t,fl);ring(490,430,60,RED,fl*(.6+.4*Math.sin(t*5)))}
  ws_cyl(610,470,TEAL,'酸素用',seg(u,5,5.6));ws_cyl(710,470,GOLD,'可燃性ガス用',seg(u,5,5.6));
  const dv=seg(u,5.6,6.2);line(660,300,660,540,DIM,2,{a:dv,dash:[6,6]});
  for(const cx of[610,710]){line(cx-34,420,cx+34,420,GREEN,5,{a:dv});}
  txt('固定する',660,262,16,GREEN,{w:900,a:dv});
  const C=[['火花の飛ぶ範囲の可燃物を確かめる','事業者が決めた手順（許可や確認）に従う',GOLD,1.8],['ボンベは、転倒を防ぐよう固定する','溶接の近く、直射日光、高温の所では使わない。酸素用と可燃性ガス用は分けて保管',TEAL,5],['火傷：スパッタやスラグから','保護面、皮手袋、前掛けで、顔・手・足を守る',OR,9]];
  C.forEach((c,i)=>{const a=out(seg(u,c[3],c[3]+.7)),y=[110,236,430][i],h=i===1?172:110;card(770,y,470,h,c[2],a,0);});
  C.forEach((c,i)=>{const a=out(seg(u,c[3],c[3]+.7)),y=[110,236,430][i];txt(c[0],794,y+32,19,c[2],{al:'left',w:900,a});
    const L=i===0?['事業者が決めた手順','（許可や確認）に従う']:i===1?['溶接の近く、直射日光、','高温の所では使わない','酸素用と可燃性ガス用は','分けて保管']:['保護面、皮手袋、前掛けで','顔・手・足を守る'];L.forEach((l,k)=>txt(l,794,y+66+k*27,17,INK,{al:'left',w:700,a}))})},'tense');
cap(.5,6,'火花は、近くの可燃物に届く。事業者が決めた手順に従い、燃えるものを確かめてから始める。');cap(6.3,12.4,'ボンベは固定し、酸素用と可燃性ガス用は分ける。火傷は、保護面や皮手袋で防ぐ。');ev(3,'alarm');ev(5,'tick');ev(9,'tick');

// 7 熱中症
scene(13,'危険 5：熱中症',['HAZARD 5 ・ HEAT ILLNESS',OR],(u,d,t)=>{bgPlant(t);
  const A=seg(u,.4,1),T=.25+.7*ease(seg(u,1.5,6));
  rr(130,150,70,380,35,{fill:'rgba(8,16,30,.95)',stroke:INK,lw:3,a:A});rr(142,162+356*(1-T),46,356*T,23,{fill:T>.7?RED:T>.45?OR:GOLD,glow:T>.7?RED:OR,a:A});circ(165,510,34,T>.7?RED:OR,{a:A,glow:OR});
  for(let i=0;i<3;i++){const p=((t*.6)+i/3)%1;circ(220+i*16,230+p*40,4,'#5fb0ff',{a:(1-p)*A*seg(u,3,4)})}
  txt('温度計の高さは、説明用のイメージ',1230,610,14,DIM,{al:'right',w:700,a:seg(u,1.5,2.2)});
  const C=[['2025 年 6 月 1 日から',['暑熱な場所（WBGT 28 度以上、または気温 31 度以上）で、','継続して 1 時間以上、または 1 日 4 時間を超える作業は、','報告体制と、悪化を防ぐ措置の手順を定め、作業者に周知'],RED,1.8,148],
   ['対策の考え方',['休憩をとる、水分と塩分をとる、暑さに慣れる（暑熱順化）','体調を管理し、連続作業を避ける'],TEAL,6,118]];
  C.forEach((c,i)=>{const a=out(seg(u,c[3],c[3]+.7)),y=[110,276][i];card(310,y,920,c[4],c[2],a,0);txt(c[0],336,y+30,21,c[2],{al:'left',w:900,a});c[1].forEach((l,k)=>txt(l,336,y+64+k*28,17,INK,{al:'left',w:700,a}))});
  const E=out(seg(u,8.6,9.3));card(310,420,920,150,GOLD2,E,0);
  pill('体験記',372,452,GOLD2,{a:E,size:16});txt('筆者の体験では、休憩がとても多いと感じた。',336,498,18,INK,{al:'left',w:700,a:E});txt('これは筆者の体験で、休憩の回数や長さは、現場で違う。',336,534,18,INK,{al:'left',w:700,a:E});
  txt('制度の対策は、休憩・水分と塩分・暑熱順化',770,586,16,GOLD2,{w:900,a:seg(u,10.6,11.4)})},'tense');
cap(.5,6.3,'熱中症は、2025 年 6 月から、報告体制や措置の手順を定めることが事業者に義務づけられた。');cap(6.6,12.5,'対策は、休憩、水分と塩分、暑さに慣れること。筆者の体験は、体験として分けて読む。');ev(1.8,'alarm');ev(6,'tick');ev(8.6,'tick');

// 8 酸欠
scene(13,'危険 6：酸素欠乏',['HAZARD 6 ・ OXYGEN DEFICIENCY',TEAL],(u,d,t)=>{bgPlant(t);
  const A=seg(u,.4,1),g=seg(u,2,8);
  rr(240,170,330,330,40,{fill:'rgba(8,16,30,.95)',stroke:'#8793a8',lw:4,a:A});rr(370,140,70,34,6,{stroke:'#8793a8',lw:3,a:A});txt('風通しの悪い場所',405,526,17,DIM,{w:700,a:A});
  for(let i=0;i<46;i++){const bx=270+rnd(i)*270,by=200+rnd(i+9)*270,px=bx+Math.sin(t*1.5+i)*8,py=by+Math.cos(t*1.2+i*1.7)*8,gas=rnd(i+30)<g*.6;circ(px,py,gas?7:4.5,gas?'#9aa4b6':'#7FA8F5',{a:A*(gas?.8:.9)})}
  const bx=100,by=180,bh=300;rr(bx,by,50,bh,10,{fill:'rgba(8,16,30,.95)',stroke:INK,lw:3,a:A});const ov=1-.5*g;rr(bx+6,by+6+(bh-12)*(1-ov),38,(bh-12)*ov,6,{fill:ov<.62?RED:BLUE,a:A});
  const ly=by+bh*.4;line(bx-14,ly,bx+64,ly,RED,3,{a:A});txt('18 %',bx+60,ly-14,17,RED,{al:'left',w:900,a:A});txt('酸素の濃度',bx+25,by+bh+30,16,INK,{w:700,a:A});txt('目盛りは説明用のイメージ',1230,618,14,DIM,{al:'right',w:700,a:seg(u,1.5,2.2)});
  const C=[['酸素濃度 18 パーセント未満 ＝ 酸素欠乏',['酸素欠乏症等防止規則の定め'],RED,3],['作業の前に、酸素濃度を測る',['18 パーセント以上に保つよう換気する。','換気に、純酸素を使ってはならない'],TEAL,5.4],['風通しの悪い所で、アルゴンなどを使って溶接するとき',['換気で 18 パーセント以上に保つか、空気呼吸器などを使わせる','（事業者の義務）。シールドガスそのものが、原因になりうる'],GOLD,8]];
  C.forEach((c,i)=>{const a=out(seg(u,c[3],c[3]+.7)),y=[130,236,388][i],h=[90,132,140][i];card(640,y,590,h,c[2],a,0);txt(c[0],660,y+28,i===2?17:19,c[2],{al:'left',w:900,a});c[1].forEach((l,k)=>txt(l,660,y+62+k*28,16,INK,{al:'left',w:700,a}))});
  pill('特別の教育や、技能講習を修了した作業主任者の選任も、定められている',640,590,GOLD,{a:seg(u,10.8,11.6),size:16})},'deep');
cap(.5,6,'空気中の酸素が 18 パーセント未満の状態が、酸素欠乏。測って、換気して、保つ。');cap(6.3,12.4,'タンクの中では、溶接のシールドガスそのものが、酸素欠乏の原因になりうる。');ev(3,'alarm');ev(5.4,'tick');ev(8,'tick');

// 9 つまずき
scene(10,'つまずきやすい点',['COMMON MISTAKES',RED],(u,d,t)=>{bgPlant(t);
  const C=[['慣れた人は、保護具や手順を省いてよい？','決まりは、経験にかかわらず適用される',1],['屋外なら、ヒュームの対策はいらない？','屋外でも、呼吸用保護具・特殊健康診断・作業主任者が必要',3.2],['体験記の「たくさん食べて寝ればなんとかなる」は、安全の方法？','筆者の感想。制度の対策は、休憩・水分と塩分・暑熱順化・手順',5.4]];
  C.forEach((c,i)=>{const a=out(seg(u,c[2],c[2]+.7)),y=120+i*150;card(100,y,1080,126,i===2?GOLD2:RED,a,0);txt(c[0],130,y+36,21,INK,{al:'left',w:900,a});ws_cross(1130,y+36,14,a*seg(u,c[2]+.4,c[2]+.9));txt(c[1],130,y+84,19,GREEN,{al:'left',w:700,a:seg(u,c[2]+1,c[2]+1.6)})});
  pill('この解説は、一般的な説明。作業の代わりにはなりません',640,600,RED,{a:seg(u,8,8.8),size:18})},'warm');
cap(.5,5,'慣れても、決まりは省けない。屋外でも、ヒュームの対策は要る。');cap(5.3,9.4,'体験記の「食べて寝ればなんとかなる」は感想で、安全の方法ではない。');ev(1,'no');ev(3.2,'no');ev(5.4,'no');

// 10 しめ
scene(7,'',TAGS,(u,d,t)=>{endcard(u,t,'作業は、教育と手順のうえで。','溶接の現場の安全：TTJ')},'bright');
cap(.8,6.5,'危険を知ることは、備えの入口。作業は、教育を受け、事業者の指示と手順に従って行う。');ev(2,'big');
