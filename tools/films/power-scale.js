const TAGS=['THE SCALE OF POWER',GOLD];
function ico(k,px,py,c){x.save();x.translate(px,py);x.strokeStyle=c;x.fillStyle=c;x.lineWidth=2.5;x.lineJoin='round';x.shadowColor=c;x.shadowBlur=8;x.beginPath();
  if(k==='bulb'){x.arc(0,-4,11,0,7);x.stroke();x.fillRect(-5,9,10,6)}
  else if(k==='phone'){x.roundRect(-8,-15,16,30,3);x.stroke();x.fillRect(-3,10,6,2)}
  else if(k==='pc'){x.roundRect(-14,-12,28,18,2);x.stroke();x.fillRect(-18,9,36,3)}
  else if(k==='tv'){x.roundRect(-17,-12,34,22,2);x.stroke();x.fillRect(-8,13,16,2)}
  else if(k==='house'){x.moveTo(-16,-2);x.lineTo(0,-16);x.lineTo(16,-2);x.stroke();x.strokeRect(-11,-2,22,16)}
  else if(k==='dryer'){x.roundRect(-16,-12,26,14,6);x.stroke();x.strokeRect(-4,2,8,13)}
  else if(k==='ac'){x.roundRect(-18,-10,36,14,3);x.stroke();for(let i=-1;i<2;i++){x.beginPath();x.moveTo(i*10,8);x.lineTo(i*10-3,15);x.stroke()}}
  else if(k==='ev'){x.roundRect(-18,-6,36,12,4);x.stroke();x.beginPath();x.arc(-10,8,4,0,7);x.arc(10,8,4,0,7);x.fill()}
  else if(k==='sun'){x.arc(0,0,8,0,7);x.stroke();for(let i=0;i<8;i++){const a=i*.785;x.beginPath();x.moveTo(Math.cos(a)*12,Math.sin(a)*12);x.lineTo(Math.cos(a)*17,Math.sin(a)*17);x.stroke()}}
  else if(k==='wind'){x.moveTo(0,16);x.lineTo(0,-2);x.stroke();for(let i=0;i<3;i++){const a=i*2.094-1.57;x.beginPath();x.moveTo(0,-2);x.lineTo(Math.cos(a)*16,-2+Math.sin(a)*16);x.stroke()}}
  else if(k==='train'){x.moveTo(-20,8);x.lineTo(-20,-6);x.lineTo(8,-6);x.quadraticCurveTo(20,-4,22,8);x.closePath();x.stroke()}
  else if(k==='gt'){x.moveTo(-20,-6);x.lineTo(-4,-12);x.lineTo(-4,12);x.lineTo(-20,6);x.closePath();x.stroke();x.strokeRect(-4,-5,8,10);x.beginPath();x.moveTo(4,-6);x.lineTo(20,-13);x.lineTo(20,13);x.lineTo(4,6);x.closePath();x.stroke()}
  else if(k==='atom'){x.arc(0,0,4,0,7);x.fill();for(let i=0;i<3;i++){x.beginPath();x.ellipse(0,0,17,7,i*1.047,0,7);x.stroke()}}
  else if(k==='plant'){x.strokeRect(-18,-2,24,16);x.strokeRect(8,-14,5,28);x.strokeRect(15,-10,5,24)}
  else if(k==='japan'){for(let i=0;i<9;i++)x.fillRect(-16+(i%3)*12,-14+Math.floor(i/3)*11,8,7)}
  x.restore()}
function rung(t,u,unit,sub,max,items,prev,ticks){bgPlant(t);const X0=380,WD=800;txt(unit,60,128,84,GOLD2,{al:'left',w:900,glow:GOLD,blur:24,a:seg(u,.2,.8)});txt(sub,64,186,19,DIM,{al:'left',w:700,a:seg(u,.4,1)});
  if(prev){const k=ease(seg(u,.6,2.6)),w=WD*Math.pow(prev[1],k),a=1-seg(u,3.6,4.2);rr(X0,150,Math.max(w,2),18,6,{fill:TEAL,a,glow:TEAL});txt(prev[0],X0,134,16,TEAL,{al:'left',w:700,a});if(k>=1)txt('← さっきの世界は、もうこの細さ',X0+14,160,16,TEAL,{al:'left',w:700,a})}
  line(X0,560,X0+WD,560,DIM,2);ticks.forEach(tk=>{const px=X0+WD*tk[0]/max;line(px,554,px,566,DIM,2);txt(tk[1],px,584,15,DIM,{w:700})});
  items.forEach((it,i)=>{const s=(prev?3:1)+i*1.5,a=seg(u,s,s+.5),g=ease(seg(u,s+.2,s+1.4)),y=240+i*78;ico(it[3],96,y,it[4]);x.save();x.globalAlpha=a;x.restore();txt(it[0],130,y-10,20,INK,{al:'left',w:900,a});txt(it[2],130,y+16,17,it[4],{al:'left',w:700,a});rr(X0,y-16,Math.max(WD*it[1]/max*g,2),32,8,{fill:it[4],a:a*.9,glow:it[4],blur:12})})}

scene(6,'',TAGS,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);title('電力のサイズ感','数ワットから、百万キロワットまで',a,{y:250,size:84});['W','kW','MW','GW'].forEach((s,i)=>{const b=seg(u,1.4+i*.5,1.9+i*.5);txt(s,310+i*220,480,40+i*16,[TEAL,GREEN,GOLD,RED][i],{w:900,a:b,glow:[TEAL,GREEN,GOLD,RED][i]});if(i<3)txt('×1000',420+i*220,484,17,DIM,{w:700,a:b})})},'warm');
cap(1,5.6,'ワット、キロワット、メガワット。数字の大きさを、体でつかもう。');ev(1.4,'tick');ev(1.9,'tick');ev(2.4,'tick');ev(2.9,'ding');

scene(12,'ワット ＝ 手のひらの世界',TAGS,(u,d,t)=>{rung(t,u,'W','ワット',100,[['LED電球','8','約 8 W','bulb',GOLD2],['スマホの充電',15,'約 15 W','phone',TEAL],['ノートパソコン',50,'約 50 W','pc',BLUE],['テレビ',100,'約 100 W','tv',GREEN]],null,[[0,'0'],[50,'50 W'],[100,'100 W']])},'cool');
cap(.5,5.6,'LED電球が8ワット。スマホの充電が15ワットほど。');cap(5.9,11.5,'身のまわりの小さな機器は、数ワットから100ワットの世界にいる。');ev(1,'tick');ev(2.5,'tick');ev(4,'tick');ev(5.5,'tick');

scene(14,'キロワット ＝ 家の世界（1000倍）',TAGS,(u,d,t)=>{rung(t,u,'kW','キロワット ＝ 1000ワット',6,[['家1軒の平均',.46,'約 0.46 kW','house',GOLD2],['ドライヤー',1.2,'約 1.2 kW','dryer',TEAL],['エアコンの立ち上がり',2,'約 2 kW','ac',BLUE],['電気自動車の普通充電',6,'約 6 kW','ev',GREEN]],['100 W',100/6000],[[0,'0'],[2,'2 kW'],[4,'4 kW'],[6,'6 kW']]);pill('急速充電なら 50 kW 以上',980,150,GREEN,{a:seg(u,10.4,11),size:17})},'cool');
cap(.5,5,'1000倍すると、キロワット。さっきの100ワットは、もう細い線だ。');cap(5.3,9.4,'家1軒がならして使っているのは、0.5キロワット弱。');cap(9.7,13.5,'ドライヤーで1キロワット強。電気自動車の充電は6キロワットほど。');ev(.6,'down');ev(3,'tick');ev(4.5,'tick');ev(6,'tick');ev(7.5,'tick');

scene(13,'メガワット ＝ 街の世界（さらに1000倍）',TAGS,(u,d,t)=>{rung(t,u,'MW','メガワット ＝ 1000キロワット',20,[['メガソーラー（晴れた昼）',1,'1 MW','sun',GOLD2],['大型の洋上風車 1基',15,'約 15 MW','wind',TEAL],['新幹線 1編成（16両）',17,'約 17 MW','train',BLUE]],['6 kW',6/20000],[[0,'0'],[10,'10 MW'],[20,'20 MW']]);pill('1 MW ＝ 家 およそ2000軒ぶん',900,490,GOLD,{a:seg(u,9,9.6),size:18})},'road');
cap(.5,5,'さらに1000倍で、メガワット。家の6キロワットは、もう見えない。');cap(5.3,9,'新幹線1編成が、およそ17メガワット。');cap(9.3,12.5,'1メガワットは、家にしておよそ2000軒ぶんにあたる。');ev(.6,'down');ev(3,'tick');ev(4.5,'tick');ev(6,'tick');ev(9,'ok');

scene(14,'発電所の世界 ＝ 万キロワットで数える',TAGS,(u,d,t)=>{rung(t,u,'GW','ギガワット ＝ 1000メガワット ＝ 100万キロワット',5.2,[['大型ガスタービン 1基',.43,'約 43万 kW（430 MW）','gt',GOLD2],['原子力 1基（代表例）',1,'約 100万 kW（1 GW）','atom',TEAL],['国内最大級の火力発電所',5.16,'約 516万 kW（5.16 GW）','plant',RED]],['新幹線 17 MW',17/5200],[[0,'0'],[1,'100万 kW'],[3,'300万 kW'],[5,'500万 kW']]);pill('ガスタービン1基 ＝ 家 およそ90万軒ぶん',900,490,GOLD,{a:seg(u,9.4,10),size:18})},'deep');
cap(.5,5,'もう1000倍で、ギガワット。発電所の単位だ。日本では、万キロワットで数える。');cap(5.3,9.4,'大型のガスタービン1基で、およそ43万キロワット。');cap(9.7,13.5,'1基で、家およそ90万軒ぶん。大きな発電所は、それを何基も並べている。');ev(.6,'down');ev(3,'tick');ev(4.5,'tick');ev(6,'thud');ev(9.4,'ok');

scene(12,'国の世界 ＝ 億キロワット',TAGS,(u,d,t)=>{rung(t,u,'国','日本全体',160,[['国内最大級の火力発電所',5.16,'約 516万 kW','plant',RED],['日本の夏のピーク',160,'およそ 1.6億 kW（160 GW）','japan',GOLD2]],['ガスタービン 43万 kW',.43/160],[[0,'0'],[50,'5000万 kW'],[100,'1億 kW'],[150,'1.5億 kW']]);pill('大きな発電所が、およそ30か所ぶん',900,450,GOLD,{a:seg(u,7.4,8),size:18})},'deep');
cap(.5,5.6,'国全体では、夏のいちばん暑い時間に、およそ1億6千万キロワット。');cap(5.9,11.5,'国内最大級の発電所でも、およそ30か所ぶんが要る計算になる。');ev(.6,'down');ev(3,'tick');ev(4.5,'big');

scene(12,'階段でおさらい',TAGS,(u,d,t)=>{bgPlant(t);const S=[['W','スマホ・電球','phone',TEAL],['kW','家・クルマ','house',GREEN],['MW','新幹線・風車','train',GOLD],['GW','発電所','plant',RED]];
  S.forEach((s,i)=>{const a=out(seg(u,.4+i*.9,1.1+i*.9)),px=110+i*280,py=500-i*100;rr(px,py,240,560-py,10,{fill:'rgba(8,16,30,.9)',stroke:s[3],lw:3,a,glow:s[3],blur:12});txt(s[0],px+120,py-34,50,s[3],{w:900,a,glow:s[3]});ico(s[2],px+50,py+34,s[3]);txt(s[1],px+84,py+34,19,INK,{al:'left',w:900,a});});S.forEach((s,i)=>{if(i<3)txt('×1000',110+i*280+262,500-i*100-128,18,GOLD2,{w:900,a:seg(u,1+i*.9,1.6+i*.9)})});
  txt('1段のぼるごとに、1000倍',640,130,34,INK,{w:900,a:seg(u,4.4,5.2),glow:BLUE})},'bright');
cap(.5,6,'ワットからギガワットまで、階段は3段。1段のぼるごとに1000倍だ。');cap(6.3,11.5,'この物差しを持っておくと、ニュースの数字が急に身近になる。');ev(.4,'tick');ev(1.3,'tick');ev(2.2,'tick');ev(3.1,'tick');ev(4.4,'big');

scene(7,'',TAGS,(u,d,t)=>{endcard(u,t,'数字に、大きさの実感を。','電力のサイズ感：W・kW・MW・GW')},'bright');
cap(.8,6.5,'次は、その巨大な電力を生み出す機械の中をのぞいてみよう。');ev(2,'big');
