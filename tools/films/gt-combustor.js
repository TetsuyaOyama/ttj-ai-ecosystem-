const TAGC2=['INSIDE THE COMBUSTOR',RED],HOT='#ff8a5c';
function can(t,o={}){const a=o.a??1;rr(200,250,760,220,60,{fill:'rgba(8,16,30,.9)',stroke:'rgba(200,214,235,.8)',lw:3,a});rr(140,300,90,120,10,{fill:'#141d2c',stroke:GOLD,lw:3,a});txt('燃料ノズル',185,440,15,GOLD,{w:700,a});txt('→ タービンへ',1050,360,17,HOT,{w:700,a});
  for(let i=0;i<10;i++){const p=((t*.5)+i/10)%1;circ(40+p*120,300+rnd(i)*120,4,'#5fb0ff',{a:a*(1-p*.3)})}txt('圧縮した空気',70,270,15,'#5fb0ff',{w:700,a})}
function flameD(t,k=1,a=1,len=420,py=360,col0='rgba(255,243,196,.95)',col1='rgba(255,122,60,0)'){const fl=.85+.15*Math.sin(t*18);const g=x.createLinearGradient(260,0,260+len*fl,0);g.addColorStop(0,col0);g.addColorStop(1,col1);x.save();x.globalAlpha*=a;x.fillStyle=g;x.beginPath();x.ellipse(260+len*fl/2,py,len*fl/2,70*k,0,0,7);x.fill();x.restore()}

scene(6,'',TAGC2,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);can(t,{a:a*.6});flameD(t,1,a*.7);rr(0,0,W,H,0,{fill:'rgba(6,13,28,.45)'});title('燃焼器の中','高温の炎と、少ない窒素酸化物を両立させる',a,{y:150,size:84})},'tense');
cap(1,5.6,'ガスタービンの心臓は、燃焼器だ。ここで、熱く燃やすことと、きれいに燃やすことが、ぶつかりあう。');ev(.6,'ding');

scene(14,'炎が熱いほど、NOxが出る',TAGC2,(u,d,t)=>{bgPlant(t);axes(160,540,620,380,'炎の温度','窒素酸化物（NOx）',1);const k=seg(u,1,8);curve(px=>540-Math.pow((px-160)/620,4)*350-6,160,160+620*k,RED,1,4);const px=160+620*k,py=540-Math.pow(k,4)*350-6;circ(px,py,9,RED,{glow:RED});
  const C=[['空気の8割は窒素','ふだんは、燃えずに通りすぎる',BLUE,1],['炎が高温になると','窒素と酸素が結びつきはじめる',RED,4.4],['ある温度から、急にふえる','少し下げるだけで、大きく減る',GOLD,8.4]];C.forEach((c,i)=>{const a=seg(u,c[3],c[3]+.6);card(840,150+i*134,380,114,c[2],a,0);txt(c[0],860,188+i*134,20,c[2],{al:'left',w:900,a});txt(c[1],860,226+i*134,15,INK,{al:'left',w:700,a})})},'cool');
cap(.5,7.6,'空気の8割は窒素だ。ふだんは燃えずに通りすぎるが、炎があまりに高温になると、酸素と結びついて窒素酸化物、NOxになる。');cap(7.9,13.5,'やっかいなのは、ある温度を超えると急にふえること。逆に言えば、炎の温度を少し下げるだけで、大きく減らせる。');ev(1,'tick');ev(4.4,'up');ev(8.4,'alarm');

scene(15,'2つの燃やし方',TAGC2,(u,d,t)=>{bgPlant(t);for(const s of[0,1]){const ox=70+s*600,c=s?GREEN:RED,a=seg(u,.6+s*5.4,1.2+s*5.4);card(ox,130,540,420,c,a,0);txt(s?'予混合燃焼':'拡散燃焼',ox+270,170,26,c,{w:900,a});rr(ox+60,230,420,140,40,{fill:'rgba(8,16,30,.9)',stroke:'rgba(200,214,235,.7)',lw:2.5,a});
    if(a>0){x.save();x.globalAlpha=a;if(!s){const g=x.createRadialGradient(ox+220,300,6,ox+220,300,120);g.addColorStop(0,'#fff');g.addColorStop(.3,'#fff3c4');g.addColorStop(1,'rgba(255,122,60,0)');x.fillStyle=g;x.beginPath();x.ellipse(ox+240,300,150,50,0,0,7);x.fill()}else{const g=x.createLinearGradient(ox+120,0,ox+440,0);g.addColorStop(0,'rgba(138,180,255,.9)');g.addColorStop(1,'rgba(138,180,255,0)');x.fillStyle=g;x.beginPath();x.ellipse(ox+280,300,160,46,0,0,7);x.fill()}x.restore()}
    const L=s?['先に、燃料と空気をよく混ぜる','薄く、むらなく燃える','炎の温度が低く、NOxが少ない']:['燃料と空気が、出会った所で燃える','炎の芯が、とても熱くなる','安定するが、NOxが多い'];L.forEach((l,i)=>{txt(l,ox+270,410+i*40,18,i===2?c:INK,{w:i===2?900:700,a})})}
  pill('いまの主流は、空気を多めにして薄く燃やす「希薄予混合」',640,620,GOLD,{a:seg(u,11.6,12.2),size:19})},'road');
cap(.5,5.8,'燃やし方は2つある。燃料と空気を別々に入れ、出会った所で燃やすのが拡散燃焼。安定するが、炎の芯がとても熱くなる。');cap(6.1,14.5,'先によく混ぜてから燃やすのが、予混合燃焼。空気を多めにして薄く燃やせば、炎の温度がそろって低くなり、NOxが大きく減る。');ev(.6,'tick');ev(6,'ok');ev(11.6,'ok');

scene(14,'狭い窓 ＝ 薄すぎれば消え、濃ければNOx',TAGC2,(u,d,t)=>{bgPlant(t);rr(140,260,1000,80,12,{stroke:DIM,lw:2});rr(140,260,330,80,12,{fill:BLUE,a:.3});rr(470,260,240,80,0,{fill:GREEN,a:.45});rr(710,260,430,80,12,{fill:RED,a:.3});txt('薄い（空気が多い）',160,236,16,BLUE,{al:'left',w:700});txt('濃い（燃料が多い）',1120,236,16,RED,{al:'right',w:700});txt('炎が消える',305,300,20,INK,{w:900});txt('ちょうどよい',590,300,20,INK,{w:900});txt('NOxがふえる',925,300,20,INK,{w:900});
  const px=590+Math.sin(u*.9)*190;line(px,240,px,360,GOLD,4,{glow:GOLD});circ(px,380,9,GOLD,{glow:GOLD});
  const C=[['負荷が変わると、燃料の量が変わる',3],['気温が変わると、空気の量が変わる',5.4],['だから、ノズルを何系統にも分けて、配分を切りかえる',7.8]];C.forEach((c,i)=>{const a=seg(u,c[1],c[1]+.5);check(300,470+i*44,18,GREEN,a);txt(c[0],332,471+i*44,19,INK,{al:'left',w:700,a})});
  pill('種火の役をする、小さな安定した炎も残す',640,640,TEAL,{a:seg(u,10.6,11.2),size:18})},'tense');
cap(.5,7.4,'ただし、薄く燃やせる範囲は狭い。薄すぎれば炎が消え、濃くなればNOxがふえる。負荷や気温が変わるたびに、針は動く。');cap(7.7,13.5,'そこで、燃料のノズルを何系統にも分け、負荷に合わせて配分を切りかえる。種火の役をする小さな炎も、残しておく。');ev(3,'tick');ev(5.4,'tick');ev(7.8,'ok');

scene(14,'燃焼振動 ＝ 炎が、うなる',TAGC2,(u,d,t)=>{bgPlant(t);const amp=ease(seg(u,2,8))*(1-ease(seg(u,10,12))*.85),sh=Math.sin(t*26)*amp*14;x.save();x.translate(sh,0);can(t);flameD(t,1+amp*.4*Math.sin(t*26),1);x.restore();for(let i=0;i<4;i++){const r=((t*160+i*90)%360);ring(580,360,40+r,HOT,amp*(1-r/360)*.7)}
  const C=[['炎がゆらぐ','→ 圧力の波が出る',RED,1.6],['波が、燃料と空気の流れをゆらす','→ 炎がさらにゆらぐ',GOLD,4.4],['音がふくらみ、部品を割ることもある','',RED,7]];C.forEach((c,i)=>{const a=seg(u,c[3],c[3]+.5);txt(c[0]+'　'+c[1],640,560+i*36,18,i===2?RED:INK,{w:i===2?900:700,a})});
  pill('共鳴を打ち消す小部屋をつけ、燃料の配分を細かく調整して抑える',640,130,GREEN,{a:seg(u,10,10.6),size:18})},'tense');
cap(.5,7.6,'薄く燃やす炎は、ゆらぎやすい。炎がゆらぐと圧力の波が出る。その波が燃料と空気の流れをゆらし、炎がさらにゆらぐ。');cap(7.9,13.5,'これが燃焼振動だ。うなりがふくらめば、部品を割ることもある。共鳴を打ち消す小部屋と、燃料の配分の細かな調整で抑えこむ。');ev(2,'buzz');ev(4.4,'buzz');ev(7,'alarm');ev(10,'ok');

scene(13,'逆火 ＝ 炎が、さかのぼる',TAGC2,(u,d,t)=>{bgPlant(t);can(t);const k=ease(seg(u,3,7));flameD(t,1,1,420-k*120);if(k>0){x.save();x.globalAlpha=k;const g=x.createLinearGradient(140,0,300,0);g.addColorStop(0,'rgba(255,122,60,.9)');g.addColorStop(1,'rgba(255,243,196,.3)');x.fillStyle=g;x.beginPath();x.ellipse(220,360,90,40,0,0,7);x.fill();x.restore();arrow(330,200,200,280,RED,{a:k,lw:4})}
  pill('混ぜる場所は、燃える場所の手前にある',640,130,GOLD,{a:seg(u,.6,1.2),size:19});pill('炎がそこまで戻ると、ノズルが焼ける',640,560,RED,{a:seg(u,6,6.6),size:19});pill('燃えるのが速い水素を混ぜると、起きやすくなる',640,612,TEAL,{a:seg(u,9,9.6),size:18})},'tense');
cap(.5,6.4,'予混合には、もうひとつ弱点がある。燃料と空気を混ぜる場所は、燃える場所の手前にある。炎がそこまでさかのぼると、ノズルが焼けてしまう。');cap(6.7,12.5,'逆火という。燃えるのが速い水素を混ぜると、起きやすくなる。水素を燃やすガスタービンの、大きな課題のひとつだ。');ev(3,'alarm');ev(6,'no');ev(9,'tick');

scene(13,'壁を守り、形を整えて、タービンへ渡す',TAGC2,(u,d,t)=>{bgPlant(t);can(t);flameD(t,.8,1);for(let i=0;i<14;i++){const p=((t*.6)+i/14)%1;for(const s of[-1,1])circ(240+p*680,360+s*98,4,'#5fb0ff',{a:seg(u,1,2)*(1-Math.abs(p-.5))})}
  const C=[['壁を、空気で守る',['壁のすぐ内側に','冷たい空気を流す'],BLUE,1],['温度のむらを、ならす',['むらがあると、後ろの','翼の一部だけが焼ける'],GOLD,5],['タービンへ、つなぐ',['丸い筒から','輪の形の通路へ'],RED,8.4]];C.forEach((c,i)=>{const a=seg(u,c[3],c[3]+.6);card(160+i*330,520,310,130,c[2],a,0);txt(c[0],180+i*330,556,20,c[2],{al:'left',w:900,a});txt(c[1][0],180+i*330,594,15,INK,{al:'left',w:700,a});txt(c[1][1],180+i*330,618,15,INK,{al:'left',w:700,a})})},'road');
cap(.5,7,'炎は、金属が耐えられる温度よりずっと熱い。だから、壁のすぐ内側に冷たい空気を流して、壁を守る。');cap(7.3,12.5,'出口では、温度のむらをならす。むらがあると、後ろのタービンの翼の一部だけが焼けてしまうからだ。');ev(1,'whoosh');ev(5,'tick');ev(8.4,'tick');

scene(7,'',TAGC2,(u,d,t)=>{endcard(u,t,'薄く、むらなく、消さずに燃やす。','燃焼器：熱さと、きれいさの、綱渡り')},'bright');
cap(.8,6.5,'効率を上げたければ熱く、空をよごしたくなければ涼しく。その綱の上で、炎は燃えている。');ev(2,'big');
