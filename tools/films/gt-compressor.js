const TAGC=['THE COMPRESSOR AND SURGE',BLUE],GC_HOT='#ffb347',GC_COLD='#5fb0ff';
// ---------- 部品（この作品だけで使う） ----------
function gcHeat(k){k=clamp(k);return k<.5?mix(GC_COLD,'#ffe08a',k*2):mix('#ffe08a',GC_HOT,k*2-1)}
function gcNote(a=1,s='図は説明用のイメージ'){txt(s,1250,702,22,DIM,{al:'right',w:700,a})}
function gcAir(t,x0,x1,a=1,y0=190,y1=620){for(let i=0;i<34;i++){const p=((t*.4)+rnd(i))%1;circ(x0+p*(x1-x0),y0+rnd(i+4)*(y1-y0),3+p*2,gcHeat(p),{a:a*.8})}}
function gcEye(px,py,col,a=1){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=4;x.lineCap='round';x.beginPath();x.moveTo(px-30,py);x.quadraticCurveTo(px,py-24,px+30,py);x.quadraticCurveTo(px,py+24,px-30,py);x.stroke();x.restore();circ(px,py,9,col,{a,glow:col})}

// 翼の列を平らに開いた図（3 場面）：動翼 R・静翼 S の位置、粒の速さ、圧力
const GC_X0=110,GC_X1=1170,GC_R=[250,640],GC_S=[430,820];
function gcVel(px){let v=90;for(let k=0;k<2;k++)v+=140*(seg(px,GC_R[k]-30,GC_R[k]+60)-seg(px,GC_S[k]-20,GC_S[k]+70));return v}
function gcPr(px){let p=0;for(let k=0;k<2;k++)p+=.03*seg(px,GC_R[k]-30,GC_R[k]+60)+.2*seg(px,GC_S[k]-20,GC_S[k]+70);return p}
const GC_TAU=[0];for(let px=GC_X0+2;px<=GC_X1;px+=2)GC_TAU.push(GC_TAU[GC_TAU.length-1]+2/gcVel(px-1));
const GC_T=GC_TAU[GC_TAU.length-1];
function gcInv(ta){let lo=0,hi=GC_TAU.length-1;while(hi-lo>1){const m=(lo+hi)>>1;if(GC_TAU[m]<ta)lo=m;else hi=m}return GC_X0+hi*2}
function gcRow(px,rot,t,a,hl){for(let i=0;i<4;i++){const py=200+((i*65+(rot?t*55:0))%260),al=a*seg(py,200,226)*(1-seg(py,424,450)),col=rot?GOLD:'#8aa0c0';
  if(rot)line(px-16,py-32,px+16,py+32,col,10,{a:al,glow:hl>0?GOLD:null,blur:16});else line(px+16,py-32,px-16,py+32,col,10,{a:al,glow:hl>0?TEAL:null,blur:16})}}

// 7 場面：押し返しのしくみを、時間を進めて計算しておく（出口側の圧力と流れの、ゆれ）
const GC_SF=[],GC_SP=[],GC_SD=[],GC_SG=[];
(function(){const psic=f=>.3+.35*(1+1.5*(f-1)-.5*Math.pow(f-1,3)),sc=2.6,B=1.8,dt=.002,g0=3,g1=1.2,ra=2.6,rb=5.2;let F=2.6,P=.9,D=0;
  for(let s=0;s<20000;s++){F+=B*(psic(F)-P)*sc*dt;P+=(F-g0*Math.sqrt(Math.max(P,0)))/B*sc*dt}
  for(let s=0;s<=13/dt;s++){const tt=s*dt,k=Math.min(1,Math.max(0,(tt-ra)/(rb-ra))),g=g0+(g1-g0)*k;F+=B*(psic(F)-P)*sc*dt;P+=(F-g*Math.sqrt(Math.max(P,0)))/B*sc*dt;
    const Fd=F>=0?F/2.6:F*.9;D+=Fd*dt;if(s%25===0){GC_SF.push(Fd);GC_SP.push(P/1.45);GC_SD.push(D);GC_SG.push(g/3)}}})();
function gcS(arr,u){const i=clamp(u/.05,0,arr.length-1.001),k=Math.floor(i);return arr[k]+(arr[k+1]-arr[k])*(i-k)}
const GC_SURG=[];for(let i=1;i<GC_SF.length;i++)if(GC_SF[i-1]>=0&&GC_SF[i]<0)GC_SURG.push(i*.05);

// ===== 1 題 =====
scene(6,'',TAGC,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);gcAir(t,60,1220,a);title('圧縮機とサージ','空気を押しこむ、いちばん繊細な部分',a,{y:200,size:84})},'cool');
cap(1,5.6,'ガスタービンの前半分は、空気を押しこむ圧縮機だ。地味に見えて、じつはいちばん繊細な部分である。');ev(.6,'ding');

// ===== 2 入口：自転車の空気入れ =====
scene(11,'入口 ＝ 自転車の空気入れ',TAGC,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),P=seg(u,1,9.2),heat=seg(u,1,9.6),per=1.5,on=u>.8,ph=on?((u-.8)/per)%1:0;
  let pos=0;if(on)pos=ph<.62?ease(ph/.62):1-ease((ph-.62)/.38);
  const push=on&&ph<.62?1:0,depth=.5+.42*P,py=312+pos*depth*200,hy=py-92,hot=gcHeat(heat);
  x.save();x.globalAlpha=a0;
  const gy0=py+6,gy1=574;rr(293,gy0,74,gy1-gy0,6,{fill:hot,a:.18+.3*(1-(gy1-gy0)/270)});
  for(let i=0;i<26;i++){circ(298+rnd(i)*64+Math.sin(t*9+i)*2,gy0+8+rnd(i+30)*Math.max(4,gy1-gy0-16)+Math.cos(t*8+i*2)*2,3.6,hot,{a:.95})}
  rr(290,300,80,282,10,{stroke:hot,lw:5,glow:heat>.3?hot:null,blur:14});
  rr(293,py-8,74,14,4,{fill:'#c8d2e4'});line(330,hy,330,py-8,'#c8d2e4',8);line(264,hy,396,hy,GOLD,14);
  txt('空気入れ',180,470,34,INK,{w:900});
  // ホース → タイヤ
  const hp=[[330,582],[330,640],[860,640],[860,574]];path(hp,1,'#6c7a92',12,{a:.7});
  for(let i=0;i<8;i++){const q=along(hp,((t*.55+i/8)%1));circ(q[0],q[1],6,hot,{a:push?.95:.12})}
  const R=125+P*5;circ(860,430,R,'#3a4658',{stroke:1,lw:26});circ(860,430,R-14,mix('#162238',GC_HOT,P*.45),{a:.55});txt('タイヤ',860,430,44,INK,{w:900});
  // 押す力（棒）と、タイヤの圧力（棒）
  txt('押す力',500,290,32,GOLD,{w:900});rr(440,312,120,24,8,{stroke:DIM,lw:2.5});rr(442,314,116*(.25+.75*P)*(push?1:.3),20,6,{fill:GOLD});
  txt('圧力',1127,222,34,INK,{w:900});rr(1110,250,34,330,8,{stroke:DIM,lw:2.5});rr(1112,578-326*P,30,326*P,6,{fill:gcHeat(P)});
  x.restore();
  pill('縮めるほど、熱くなる',700,232,GC_HOT,{a:win(u,3.2,6.4,.4),size:36});pill('固くなるほど、押す力がいる',700,232,GOLD,{a:win(u,6.6,10.8,.4),size:36});
  gcNote(seg(u,1,1.6))},'warm');
cap(.4,5.4,'自転車の空気入れは、空気を縮めてタイヤへ送る道具だ。');cap(5.7,10.4,'縮めるほど押す力がいり、ポンプ自体も熱くなる。');for(let i=0;i<6;i++)ev(.9+i*1.5,'tick');ev(7,'up');

// ===== 3 動く翼と、止まった翼 =====
scene(13,'動く翼と、止まった翼',TAGC,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,1),hlR=win(u,4.8,7,.3),hlS=win(u,7,9.2,.3);
  rr(100,178,1080,300,10,{stroke:'rgba(200,214,235,.45)',lw:2,a:a0});
  gcRow(GC_R[0],1,t,a0,hlR);gcRow(GC_S[0],0,t,a0,hlS);gcRow(GC_R[1],1,t,a0,hlR);gcRow(GC_S[1],0,t,a0,hlS);
  for(let i=0;i<72;i++){const tau=(t+rnd(i)*GC_T)%GC_T,px=gcInv(tau),py=205+rnd(i+11)*230,v=gcVel(px),col=gcHeat(gcPr(px)/.46),al=a0*seg(px,GC_X0,GC_X0+40)*(1-seg(px,GC_X1-40,GC_X1));
    line(px-v*.24,py,px,py,col,4,{a:al*.65});circ(px,py,5,col,{a:al,glow:col,blur:8})}
  for(let k=0;k<2;k++){txt('動く翼',GC_R[k],506,34,hlR>0?GOLD:'#c9a94a',{w:900,a:a0,glow:hlR>0?GOLD:null});txt('止まった翼',GC_S[k]+20,506,34,hlS>0?TEAL:'#7fb0b4',{w:900,a:a0,glow:hlS>0?TEAL:null})}
  // 圧力の階段
  const ca=seg(u,1.2,2.2);line(GC_X0,650,GC_X1,650,DIM,2,{a:ca});txt('圧力',GC_X0+4,548,34,GOLD2,{al:'left',w:900,a:ca});
  curve(px=>650-gcPr(px)*250,GC_X0,GC_X1,GOLD2,ca*.9,4,120);
  {const tau=(t+rnd(0)*GC_T)%GC_T,px=gcInv(tau);circ(px,650-gcPr(px)*250,9,'#fff',{a:ca,glow:GOLD})}
  txt('速さがつく',GC_R[0]+70,586,30,GOLD,{w:900,a:hlR});txt('圧力に変わる',GC_S[0]+66,566,30,TEAL,{w:900,a:hlS})},'road');
cap(.4,4.5,'圧縮機は、これを翼の列でくり返す回転機械だ。');cap(4.8,9,'動く翼が空気に勢いをつけ、止まった翼が圧力に変える。');cap(9.3,12.7,'1段で上がる圧力はわずか。だから何段も重ねる。');ev(4.8,'tick');ev(7,'tick');ev(9.8,'ok');

// ===== 4 段を重ねる =====
scene(10,'小さな一歩を、15 回かける',TAGC,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),nf=clamp((u-.8)/.4,0,15),cur=Math.pow(1.2,nf),sn=Math.min(15,Math.floor(nf+.001));
  line(150,650,1130,650,DIM,2,{a:a0});
  for(let n=1;n<=15;n++){const g=out(seg(u,.8+(n-1)*.4,1.15+(n-1)*.4)),h=Math.pow(1.2,n)*20*g,bx=166+(n-1)*64,col=gcHeat((n-1)/14);
    if(g>0){rr(bx,650-h,52,h,5,{fill:col,a:.9,glow:n===sn?col:null,blur:14});if(n===2||n===4)txt('×1.2',bx+26,650-h-24,28,TEAL,{w:900,a:g})}
    if(n===1||n%5===0)txt(String(n),bx+26,676,24,DIM,{w:700,a:a0})}
  txt('段',1150,676,24,DIM,{w:700,al:'left',a:a0});
  txt('1段で 1.2倍（例）',170,208,36,TEAL,{al:'left',w:900,a:seg(u,.4,1)});
  txt(sn+' 段で',170,262,40,INK,{al:'left',w:900,a:a0});txt(cur.toFixed(1)+'倍',170,340,100,GOLD,{al:'left',w:900,a:a0,glow:GOLD,blur:24});
  txt('棒の高さ ＝ そこまでの全体の圧力比',1210,230,30,DIM,{al:'right',w:700,a:seg(u,1.5,2.2)});
  gcNote(seg(u,1,1.6),'数字は説明用の例')},'road');
cap(.4,4.6,'1段で上がる圧力は小さい。仮に1.2倍とする。');cap(4.9,9.4,'15段重ねると、かけ合わせて15倍ほどになる。');for(let n=0;n<15;n++)ev(.9+n*.4,'tick');ev(7,'ok');

// ===== 5 圧縮機は大食い =====
scene(9,'圧縮機は、大食い',TAGC,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),wr=ease(seg(u,4.8,6)),wc=68+18*wr,wg=120-wc,bad=wr,ty=500;
  // 箱
  rr(930,420,230,160,18,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3.5,a:a0});txt('タービン',1045,ty,40,GOLD,{w:900,a:a0});
  rr(60,440,210,120,16,{fill:'rgba(8,16,30,.95)',stroke:GREEN,lw:3.5,a:a0});txt('発電機',165,ty,40,GREEN,{w:900,a:a0});
  const sx=Math.sin(t*38)*3*bad;rr(440+sx,206,300,116,18,{fill:'rgba(8,16,30,.95)',stroke:mix(BLUE,RED,bad),lw:4,a:a0,glow:bad>.3?RED:null,blur:18});txt('圧縮機',590+sx,266,44,mix(INK,RED,bad*.7),{w:900,a:a0});
  // 力の帯（幅 ＝ 力の大きさ）
  rr(590,ty-60,340,120,6,{fill:GOLD,a:.2*a0});rr(590-wc/2,322,wc,ty-322,4,{fill:BLUE,a:.3*a0});rr(270,ty-wg/2,320,wg,4,{fill:GREEN,a:.3*a0});
  rr(590,ty-60,340,120,6,{stroke:GOLD,lw:2,a:.7*a0});
  const dots=(n,fn,col)=>{for(let i=0;i<n;i++){const p=((t*.3+i/n)%1),q=fn(p,i);circ(q[0],q[1],7,col,{a:a0*Math.min(1,p*8,(1-p)*8)*.95,glow:col,blur:10})}};
  dots(26,(p,i)=>[930-p*340,ty+(rnd(i+3)-.5)*92],GOLD);
  dots(Math.round(20*wc/120),(p,i)=>[590+(rnd(i+8)-.5)*(wc-16),ty-p*(ty-322)],BLUE);
  dots(Math.round(20*wg/120)+1,(p,i)=>[590-p*320,ty+(rnd(i+14)-.5)*Math.max(4,wg-16)],GREEN);
  txt('タービンが生む力',1045,392,36,GOLD,{w:900,a:a0});
  pill('半分以上が、圧縮機へ',950,320,BLUE,{a:win(u,2.4,4.8,.4)*a0,size:36});
  txt('発電に回る分',165,604,34,GREEN,{w:900,a:a0});
  pill('圧縮機が少し悪いと、発電側が細る',640,670,RED,{a:seg(u,6,6.7),size:36});
  gcNote(seg(u,1,1.6))},'tense');
cap(.4,4.8,'タービンが生む力の半分以上は、圧縮機を回すのに使われる。');cap(5,8.6,'圧縮機が少し悪いだけで、発電に回る分が大きく減る。');ev(2.4,'up');ev(5,'alarm');ev(6.2,'down');

// ===== 6 失速：空気が翼からはがれる =====
function gcEddy(px,py,r,a,t,col){if(a<=0)return;x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=5;x.lineCap='round';x.shadowColor=col;x.shadowBlur=10;x.setLineDash([14,10]);x.lineDashOffset=-t*60;x.beginPath();x.arc(px,py,r,0,7);x.stroke();x.restore()}
scene(11,'失速 ＝ 空気が、翼からはがれる',TAGC,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),k=seg(u,3,6.2),sep=seg(k,.5,.95),spd=1-.5*k;
  txt('横から見た、翼の1枚',350,206,32,DIM,{w:700,a:a0});txt('正面から見た、翼の輪',940,206,32,DIM,{w:700,a:a0});
  // 左：1 枚の翼と空気の流れ
  for(let L=0;L<13;L++){const ly=250+L*24,off=ly-382;for(let j=0;j<6;j++){const px=90+((t*140*spd+j*88+L*31)%530),near=Math.abs(off)<84?Math.exp(-Math.abs(off)/62):0,bump=Math.exp(-Math.pow((px-350)/115,2)),dir=off<0?-1:1;
      let py=ly+dir*34*near*bump;if(off<0&&off>-90&&px>340)py+=sep*(1-seg(px,560,620))*22*Math.sin(t*9+L*1.7+j*2.1)*seg(px,340,420);
      const turb=off<0&&off>-90&&px>340?sep*seg(px,340,430):0;circ(px,py,4.2,mix(GC_COLD,RED,turb),{a:a0*seg(px,90,130)*(1-seg(px,560,620))*.9})}}
  x.save();x.globalAlpha=a0;x.translate(350,382);x.rotate(-(.14+.38*k));rr(-125,-17,250,34,17,{fill:'#7f8ea8',stroke:INK,lw:2.5});x.restore();
  gcEddy(470,322,22,sep*.9,t,RED);gcEddy(530,300,16,sep*.8,t,RED);gcEddy(420,338,14,sep*.7,t,RED);
  txt('流れる空気の量',90,584,34,INK,{al:'left',w:900,a:a0});rr(90,604,420,26,8,{stroke:DIM,lw:2.5,a:a0});rr(92,606,416*(1-.6*k),22,6,{fill:mix(GREEN,RED,k),a:a0});
  pill('空気がはがれる',400,250,RED,{a:seg(sep,.4,1),size:36});
  // 右：翼の輪と、失速のかたまり
  const cx=940,cy=392,Ro=150,Ri=72,cell=seg(u,5.8,6.8),th=.5+t*.4,hw=.5;
  circ(cx,cy,Ro,DIM,{stroke:1,lw:3,a:a0});circ(cx,cy,Ri,DIM,{stroke:1,lw:3,a:a0});
  if(cell>0){x.save();x.globalAlpha=cell*.38;x.fillStyle=RED;x.shadowColor=RED;x.shadowBlur=20;x.beginPath();x.arc(cx,cy,Ro,th-hw,th+hw);x.arc(cx,cy,Ri,th+hw,th-hw,true);x.closePath();x.fill();x.restore()}
  for(let i=0;i<20;i++){const an=i*Math.PI/10+t*.9;let df=Math.abs(((an-th)%(2*Math.PI)+3*Math.PI)%(2*Math.PI)-Math.PI);const inn=cell>0&&df<hw?cell:0,v=inn*Math.sin(t*40+i)*5;
    line(cx+Math.cos(an)*(Ri+6)+v,cy+Math.sin(an)*(Ri+6),cx+Math.cos(an)*(Ro-6)+v,cy+Math.sin(an)*(Ro-6),mix(GOLD,RED,inn),8,{a:a0,glow:inn>0?RED:null,blur:10})}
  txt('はがれた所が、輪を回る',940,590,36,RED,{w:900,a:cell});txt('翼がふるえる',940,636,36,GOLD,{w:900,a:seg(u,8.4,9.2)});
  gcNote(seg(u,1,1.6))},'tense');
cap(.4,5.2,'流れる空気が減ると、空気は翼の表面からはがれる。失速だ。');cap(5.5,10.6,'はがれた所が輪を回りだし、翼を揺さぶる。旋回失速という。');ev(4.4,'tick');ev(5.4,'alarm');ev(6,'thud');ev(8.4,'thud');

// ===== 7 サージ：押し返される（見せ場） =====
scene(13,'サージ ＝ 押し返されて、逆流する',TAGC,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),Fd=gcS(GC_SF,u),Pd=gcS(GC_SP,u),Dd=gcS(GC_SD,u),op=gcS(GC_SG,u),rev=Fd<-.02;
  x.save();x.globalAlpha=a0;if(rev)x.translate(Math.sin(t*47)*3.5,Math.sin(t*53)*3.5);
  // 圧縮機
  x.save();x.beginPath();x.moveTo(110,296);x.lineTo(330,340);x.lineTo(330,420);x.lineTo(110,464);x.closePath();x.fillStyle='rgba(8,16,30,.95)';x.fill();x.strokeStyle=BLUE;x.lineWidth=3.5;x.stroke();x.restore();
  for(let i=1;i<7;i++){const lx=110+i*31;line(lx,296+(lx-110)*.2+8,lx,464-(lx-110)*.2-8,i%2?GOLD:'#8aa0c0',5,{a:.6})}
  txt('圧縮機',220,262,36,BLUE,{w:900});
  // 通り道と、出口側の溜まり
  rr(330,352,232,56,8,{fill:'rgba(8,16,30,.9)',stroke:'#8793a8',lw:2.5});
  rr(560,250,250,260,26,{fill:'rgba(8,16,30,.95)',stroke:TEAL,lw:3.5});
  {const fh=260*clamp(Pd);x.save();x.beginPath();x.roundRect(562,252,246,256,24);x.clip();x.fillStyle=gcHeat(Pd);x.globalAlpha*=.55;x.fillRect(562,510-fh,246,fh);x.restore()}
  txt('出口側',685,296,38,TEAL,{w:900});txt('圧力がたまる',685,350,32,INK,{w:900});
  rr(810,352,100,56,8,{fill:'rgba(8,16,30,.9)',stroke:'#8793a8',lw:2.5});rr(990,352,190,56,8,{fill:'rgba(8,16,30,.9)',stroke:'#8793a8',lw:2.5});
  const gh=3+24*op;rr(912,334,76,380-gh-334,3,{fill:'#8793a8'});rr(912,380+gh,76,424-380-gh,3,{fill:'#8793a8'});
  txt('しぼる',950,456,34,GOLD,{w:900,a:seg(u,1.8,2.8)});
  const outF=clamp(gcS(GC_SG,u)*3*Math.sqrt(Math.max(Pd*1.45,0))/2.6);for(let i=0;i<8;i++){const p=((t*.45+i/8)%1);circ(1000+p*170,380+(rnd(i)-.5)*30,5,GC_HOT,{a:Math.min(1,outF*1.2)*Math.min(1,p*8,(1-p)*8)*.9})}
  // 空気の粒（前へ：青→橙、逆流：赤）
  const L=232+220;for(let i=0;i<22;i++){const bx=(i/22)*L+Dd*150,q=((bx%L)+L)%L,px=110+q,ty=px<330?(296+(px-110)*.2)+8:352+4,by=px<330?(464-(px-110)*.2)-8:408-4,py=ty+(by-ty)*rnd(i+5);
    circ(px,py,5.2,rev?RED:gcHeat((px-110)/450),{a:.92,glow:rev?RED:null,blur:8})}
  if(rev){const ra=clamp(-Fd*4);arrow(540,300,350,300,RED,{lw:9,h:22,a:ra});txt('逆流',445,262,40,RED,{w:900,a:ra,glow:RED})}
  x.restore();
  for(const ts of GC_SURG){const dd=u-ts;if(dd>0&&dd<.8)txt('ドン',1040+Math.sin(t*60)*5,250,76,RED,{w:900,a:1-dd/.8,glow:RED,blur:26})}
  // 流れの時間変化
  const cx0=150,cw=1020,yz=628,amp=66,ca=seg(u,.6,1.4);
  txt('空気の流れの変化',cx0,544,32,DIM,{al:'left',w:700,a:ca});txt('前へ',cx0-8,578,30,GC_COLD,{al:'right',w:900,a:ca});txt('逆流',cx0-8,650,30,RED,{al:'right',w:900,a:ca});
  rr(cx0,yz,cw,42,0,{fill:RED,a:.1*ca});line(cx0,yz,cx0+cw,yz,DIM,2,{a:ca,dash:[8,8]});
  const N=Math.floor(u/.05);for(let i=1;i<=N&&i<GC_SF.length;i++){const f0=GC_SF[i-1],f1=GC_SF[i];line(cx0+cw*(i-1)*.05/13,yz-f0*amp,cx0+cw*i*.05/13,yz-f1*amp,f1<0?RED:GC_COLD,4,{a:ca})}
  circ(cx0+cw*u/13,yz-Fd*amp,8,rev?RED:'#fff',{a:ca,glow:rev?RED:GC_COLD});
  pill('ふだんは、前へ流れている',760,186,GC_COLD,{a:win(u,.8,3.8,.4),size:36});pill('出口がしぼられる',760,186,GOLD,{a:win(u,3.8,5.4,.3),size:36});pill('逆流 → 圧力が抜ける → また押す',760,186,RED,{a:seg(u,6.8,7.6),size:36});
  gcNote(seg(u,1,1.6))},'tense');
cap(.4,4.6,'空気入れで、タイヤが固いほど押し返される。あれと似た現象だ。');cap(4.9,9.4,'流れがしぼられて圧縮機が支えきれなくなると、空気が逆流する。');cap(9.6,12.95,'圧力が抜けるとまた押しはじめ、くり返す。これがサージ。');
for(const ts of GC_SURG)ev(ts,'thud');ev(3.8,'tick');ev(GC_SURG[0]||5.5,'alarm');

// ===== 8 運転の余裕 =====
const GC8={ox:250,oy:640,w:600,h:400};
scene(13,'運転の余裕',TAGC,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),X=f=>GC8.ox+GC8.w*f,Y=pr=>GC8.oy-GC8.h*pr,shift=.07*ease(seg(u,7.4,9)),ps=f=>.30+.62*f-shift,po=f=>.25+.42*f;
  line(GC8.ox,GC8.oy,GC8.ox,GC8.oy-GC8.h-10,DIM,2.5,{a:a0});line(GC8.ox,GC8.oy,GC8.ox+GC8.w+20,GC8.oy,DIM,2.5,{a:a0});
  txt('空気の量 →',GC8.ox+GC8.w/2,GC8.oy+40,32,DIM,{w:700,a:a0});txt('圧力比 ↑',GC8.ox-8,224,32,DIM,{al:'left',w:700,a:a0});
  // 不安定な側（サージ線の上）
  const la=seg(u,1,2.4);if(la>0){x.save();x.globalAlpha=la*.14;x.fillStyle=RED;x.beginPath();x.moveTo(X(.08),Y(ps(.08)));for(let i=0;i<=30;i++){const f=.08+.92*i/30;x.lineTo(X(f),Y(ps(f)))}x.lineTo(X(1),Y(1.02));x.lineTo(X(.08),Y(1.02));x.closePath();x.fill();x.restore()}
  curve(px=>Y(ps((px-GC8.ox)/GC8.w)),X(.08),X(1),RED,la,5,60);txt('サージ線',X(1)+14,Y(ps(1))+4,34,RED,{al:'left',w:900,a:la});
  txt('越えると不安定',X(.42),Y(.88),36,RED,{w:900,a:la*.95});
  const oa=seg(u,2.4,3.4);curve(px=>Y(po((px-GC8.ox)/GC8.w)),X(.2),X(1),GREEN,oa,5,60);txt('ふだんの運転',X(.8),Y(po(.8))+54,34,GREEN,{w:900,a:oa});
  // 運転点：起動（余裕が小さい）→ 登る → 汚れ → 急な負荷の変化
  const fd=.2+.65*ease(seg(u,4.6,7.2)),jolt=Math.sin(Math.PI*seg(u,9.6,11.2))*(u<11.2?1:0),pd=po(fd)+.09*jolt,gap=ps(fd)-pd,da=seg(u,3.4,4);
  if(da>0){line(X(fd),Y(pd),X(fd),Y(ps(fd)),GOLD,4,{a:da,dash:[6,6]});txt('余裕',X(fd)+16,(Y(pd)+Y(ps(fd)))/2,34,GOLD,{al:'left',w:900,a:da});circ(X(fd),Y(pd),13,gap<.07?RED:GOLD2,{a:da,glow:gap<.07?RED:GOLD,blur:22})}
  // 余裕メーター
  const mx=1090,mh=380,ma=seg(u,3.4,4);rr(mx,250,50,mh,10,{stroke:DIM,lw:2.5,a:ma});const mv=clamp(gap/.3);rr(mx+3,250+mh-mh*mv,44,mh*mv,7,{fill:mv<.35?RED:mv<.55?GOLD:GREEN,a:.95*ma,glow:mv<.35?RED:null});txt('余裕',mx+25,224,36,INK,{w:900,a:ma});
  pill('起動のときは、小さい',650,200,GOLD,{a:win(u,3.6,6.2,.35),size:36});pill('翼が汚れると、線が寄る',650,200,RED,{a:win(u,7.4,9.4,.35),size:36});pill('急な負荷の変化でも、近づく',650,200,RED,{a:win(u,9.6,12.4,.35),size:36});
  gcNote(seg(u,1,1.6))},'cool');
cap(.4,4.4,'横が空気の量、縦が圧力。赤い線を越えると、流れが不安定になる。');cap(4.7,8.6,'運転は、線から離れて行う。この距離が余裕だ。');cap(8.9,12.8,'汚れや急な負荷の変化で、余裕は減る。');ev(1.2,'tick');ev(2.4,'tick');ev(4.6,'tick');ev(7.8,'alarm');ev(10,'alarm');

// ===== 9 守りのしくみ =====
const GC9={ox:900,oy:600,w:300,h:300};
scene(12,'守りのしくみ',TAGC,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),topY=px=>235+(px-110)*.10,botY=px=>570-(px-110)*.09;
  const ang=.1+.95*(ease(seg(u,1,2.4))-ease(seg(u,2.9,4.3))),F=clamp(1-.75*Math.sin(ang)),act=Math.round(4+24*F);
  // 通り道の壁
  x.save();x.globalAlpha=a0;x.strokeStyle='rgba(200,214,235,.85)';x.lineWidth=3.5;x.beginPath();x.moveTo(110,topY(110));x.lineTo(800,topY(800));x.moveTo(110,botY(110));x.lineTo(800,botY(800));x.stroke();x.restore();
  for(let k=0;k<7;k++){const px=250+k*80;line(px,topY(px)+8,px,botY(px)-8,k%2?'#8aa0c0':GOLD,7,{a:a0*.4})}
  // 入口の羽根
  for(let i=0;i<4;i++){const yy=295+i*82;line(170-Math.cos(ang)*42,yy-Math.sin(ang)*42,170+Math.cos(ang)*42,yy+Math.sin(ang)*42,TEAL,11,{a:a0,glow:TEAL,blur:10})}
  txt('入口の羽根',170,628,34,TEAL,{w:900,a:seg(u,.8,1.4)});
  // 空気の粒
  for(let i=0;i<28;i++){if(i>=act)continue;const p=((t*.3*(.4+.6*F)+rnd(i))%1),px=140+p*660,fr=rnd(i+9);circ(px,topY(px)+16+(botY(px)-topY(px)-32)*fr,6.5,gcHeat(p),{a:a0*.9*seg(px,140,200)*(1-seg(px,760,800))})}
  // 抽気の弁
  const bo=seg(u,6.35,6.7)*(1-seg(u,8.2,8.6))+seg(u,10,10.3)*(1-seg(u,11.1,11.5)),vy=topY(520);
  rr(490,vy-46-14*bo,60,40,7,{fill:'#141d2c',stroke:bo>0?GOLD:DIM,lw:3.5,a:a0,glow:bo>0?GOLD:null});
  if(bo>0)for(let i=0;i<8;i++){const p=((t*.9+i/8)%1);circ(520+Math.sin(p*7+i)*18,vy-52-14-p*52,6+p*7,'#bfe3ff',{a:bo*(1-p)*.85})}
  txt('空気を逃がす',590,192,36,'#bfe3ff',{al:'left',w:900,a:bo});txt('弁',520,vy-82,28,DIM,{w:700,a:a0*(1-bo)*seg(u,4.4,5)});
  // 小さな運転の図
  const X=f=>GC9.ox+GC9.w*f,Y=pr=>GC9.oy-GC9.h*pr,ps=f=>.28+.6*f,ma=seg(u,3.6,4.4);
  line(GC9.ox,GC9.oy,GC9.ox,GC9.oy-GC9.h,DIM,2.5,{a:ma});line(GC9.ox,GC9.oy,GC9.ox+GC9.w,GC9.oy,DIM,2.5,{a:ma});
  curve(px=>Y(ps((px-GC9.ox)/GC9.w)),X(.1),X(1),RED,ma,5,40);curve(px=>Y(ps((px-GC9.ox)/GC9.w)-.1),X(.1),X(1),GOLD,ma*.9,3,40);
  txt('サージ線',1215,Y(ps(1))-24,30,RED,{al:'right',w:900,a:ma});txt('手を打つ位置',X(.32),Y(ps(.32)-.1)+56,30,GOLD,{w:900,a:ma});
  const kk=u<8.6?ease(seg(u,4.6,6.4))*(1-ease(seg(u,6.6,8.4))):.95*ease(seg(u,9,10.4))*(1-ease(seg(u,10.6,11.6))),fdd=.62-.14*kk,pdd=.37+.13*kk,gp=ps(fdd)-pdd;
  circ(X(fdd),Y(pdd),14,gp>.16?GREEN:gp>.1?GOLD:RED,{a:ma,glow:gp>.16?GREEN:RED,blur:20});
  gcEye(940,236,GREEN,seg(u,3.4,4.2));txt('制御装置が見張る',990,236,30,GREEN,{al:'left',w:900,a:seg(u,3.4,4.2)});
  pill('起動のとき',560,628,GOLD,{a:win(u,4.6,8.6,.35),size:36});
  gcNote(seg(u,1,1.6))},'road');
cap(.4,4.5,'入口の羽根（入口案内翼）は、角度を変えて、吸いこむ空気の量を整える。');cap(4.8,8.7,'起動のときは、途中の段から空気を外へ逃がす。抽気という。');cap(9,11.7,'制御装置は、線に近づく前に、これらを動かす。');ev(1,'tick');ev(2.9,'tick');ev(6.4,'whoosh');ev(10,'whoosh');ev(7.4,'ok');ev(10.8,'ok');

// ===== 10 汚れと、洗浄 =====
scene(11,'汚れと、洗浄',TAGC,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.8),bcx=520,bcy=480,th=-.2,ct=Math.cos(th),st=Math.sin(th),BP=(s,o)=>[bcx+s*ct-o*st,bcy+s*st+o*ct];
  const dirt=seg(u,.8,4.2),wash=seg(u,4.8,6.6),N=Math.round(70*dirt*(1-wash)),lv=1-.42*dirt*(1-wash)-.1*seg(u,6.6,7.4);
  // 空気の流れ
  for(let L=0;L<11;L++){const ly=290+L*36;for(let j=0;j<3;j++){const px=40+((t*170+j*300+L*83)%900);line(px-44,ly,px,ly,'rgba(95,176,255,.55)',4,{a:a0*seg(px,40,140)*(1-seg(px,820,940))*.7})}}
  x.save();x.globalAlpha=a0;x.translate(bcx,bcy);x.rotate(th);rr(-320,-40,640,80,40,{fill:'#7f8ea8',stroke:INK,lw:3});x.restore();
  // こびりつく汚れ
  const cols=['#b08a5a','#e8e4d4','#e0c060','#7e7a74'];
  for(let i=0;i<70;i++){const s=-290+rnd(i)*580,side=i%3===0?1:-1,o=side*(44+5*rnd(i+5)*dirt),q=BP(s,o),on=i<N;
    if(on)circ(q[0],q[1],6+rnd(i+2)*5,cols[i%4],{a:.95});
    if(i<30&&dirt>0&&dirt<1&&u<4.6){const p=((t*.6+rnd(i+20))%1),fx=60+p*(q[0]-60),fy=q[1]+(1-p)*(rnd(i+3)-.5)*200;if(i<N+6)circ(fx,fy,5,cols[i%4],{a:(1-p)*.85*a0})}}
  // 水洗
  if(wash>0&&wash<1){for(let i=0;i<40;i++){const p=((t*1.2+rnd(i))%1),px=240+rnd(i+4)*560,py=190+p*(bcy-190-50+(rnd(i+8)*40));circ(px,py,6.5,'#9ad0ff',{a:(1-p*.3)*.9*Math.sin(wash*Math.PI)})}}
  // 削れ・さびの跡（汚れが落ちると見える）
  const pit=seg(u,6.6,7.6),pp=[[-300,-34],[-170,40],[-60,-42],[80,42],[200,-42],[300,-30]];
  if(pit>0)pp.forEach((p,i)=>{const q=BP(p[0],p[1]),pl=1+.25*Math.sin(t*6+i)*win(u,7.4,10.6,.4);circ(q[0],q[1],13,'#3a1f14',{a:pit});circ(q[0],q[1],13*pl,'#d9733f',{stroke:1,lw:4,a:pit,glow:'#d9733f'})});
  // 出力のメーター
  const mx=1040,mh=360,ma=seg(u,.6,1.4);txt('発電に回る力',mx+25,224,34,INK,{w:900,a:ma});rr(mx,250,50,mh,10,{stroke:DIM,lw:2.5,a:ma});
  rr(mx+3,250+mh-mh*lv,44,mh*lv,7,{fill:lv<.7?RED:lv<.9?GOLD:GREEN,a:.95*ma});
  const bk=seg(u,7.4,8.2);if(bk>0){line(mx-14,250,mx+64,250,GOLD,3,{a:bk,dash:[6,5]});txt('戻らない分',mx-22,262+mh*(1-lv)*.5,34,GOLD,{al:'right',w:900,a:bk})}
  pill('ほこり・塩・油が、こびりつく',470,232,'#d6b27a',{a:win(u,1,4.6,.4),size:36});pill('水で洗うと、落ちる',470,232,'#9ad0ff',{a:win(u,4.8,7.2,.35),size:36});pill('削れ・さびは、洗っても戻らない',470,232,RED,{a:win(u,7.4,10.8,.4),size:36});
  gcNote(seg(u,1,1.6))},'road');
cap(.4,4.6,'空気といっしょに、ほこり・塩・油が入り、翼にこびりつく。');cap(4.9,8.3,'水で洗うと落ちる。運転中に洗う方法と、止めて洗う方法がある。');cap(8.4,10.95,'ただし、削れやさびは、洗っても戻らない。');ev(1,'tick');ev(4.9,'whoosh');ev(6.6,'ok');ev(7.6,'alarm');

// ===== 11 しめ =====
scene(6,'',TAGC,(u,d,t)=>{endcard(u,t,'少しずつ押し、はがさず、逆流させない。','圧縮機：出力の半分を使う、縁の下の主役')},'bright');
cap(.8,5.6,'炎やタービンの陰で、圧縮機は、黙って空気を押しこみつづけている。');ev(2,'big');
