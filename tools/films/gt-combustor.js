const TAGC2=['INSIDE THE COMBUSTOR',RED],HOT='#ff8a5c';
// ---------- 部品（この作品だけで使う） ----------
const gcL=(a,b,k)=>a+(b-a)*clamp(k);
function gcMA(a,b,k,al){const A=hex(a),B=hex(b);k=clamp(k);return'rgba('+A.map((v,i)=>Math.round(v+(B[i]-v)*k)).join(',')+','+al+')'}
function gcHeat(k){k=clamp(k);return k<.5?mix('#a8452c','#ff8a3c',k*2):mix('#ff8a3c','#fff3c4',(k-.5)*2)}
function gcNote(a=1){txt('図は説明用のイメージ',1244,700,16,DIM,{al:'right',w:700,a})}
function gcAt(px,py,sym,col,a=1,r=14){circ(px,py,r,col,{a});if(sym)txt(sym,px,py+1,Math.round(r*1.3),'#0a1526',{w:900,a})}
// 窒素と酸素が結びついた 1 組（赤い輪つき）
function gcNOp(px,py,a=1,s=1){circ(px,py,27*s,RED,{stroke:1,lw:3,a:a*.95,glow:RED,blur:12});gcAt(px-10*s,py,'N',BLUE,a,12*s);gcAt(px+11*s,py,'O',TEAL,a,12*s)}
function gcTube(x0,x1,yc,h,a=1,r=50){rr(x0,yc-h/2,x1-x0,h,r,{fill:'rgba(8,16,30,.9)',stroke:'rgba(200,214,235,.8)',lw:3,a})}
function gcTherm(px,yb,h,k,a=1,lab){rr(px-13,yb-h,26,h,13,{fill:'#0b1730',stroke:DIM,lw:2.5,a});const f=Math.max(8,h*clamp(k));rr(px-9,yb-f-4,18,f,9,{fill:gcHeat(k),a,glow:gcHeat(k),blur:10});if(lab)txt(lab,px,yb+26,24,INK,{w:900,a})}
// 横向きの炎（左から右へ）。hh=0 青白い 〜 1 橙と白
function gcFlameG(px,py,L,ry,hh,a,t,ph=0){if(a<=0||L<8)return;const fl=.9+.1*Math.sin(t*17+ph),wob=.92+.08*Math.sin(t*23+ph),m=hh<.5?['#5f9dff','#ffffff',hh*2]:['#ffffff','#ff9d2e',(hh-.5)*2],gm=al=>gcMA(m[0],m[1],m[2],al);
  const layer=(l,r,c0,c1,al)=>{const g=x.createLinearGradient(px,0,px+l,0);g.addColorStop(0,c0);g.addColorStop(.38,c1);g.addColorStop(1,gm(0));x.fillStyle=g;x.beginPath();x.ellipse(px+l/2,py,l/2,r,0,0,7);x.fill()};
  x.save();x.globalAlpha*=a;x.shadowColor=gm(1);x.shadowBlur=26;layer(L*fl,ry*wob,gm(.7),gm(.5));x.shadowBlur=0;layer(L*fl*.72,ry*wob*.55,'rgba(255,255,255,.95)',gcMA('#ffffff','#ffe08a',hh,.8));x.restore()}
function gcStoveFlame(px,py,k,t,a=1){for(let i=-3;i<=3;i++){const h=(34+46*k)*(1-Math.abs(i)*.13)*(.88+.12*Math.sin(t*15+i*2.1));const fx=px+i*17;x.save();x.globalAlpha*=a;const g=x.createLinearGradient(0,py-h,0,py);g.addColorStop(0,'rgba(255,122,60,0)');g.addColorStop(.45,gcMA('#ffaa50','#fff3c4',(k-.7)/1.2,.85));g.addColorStop(1,'rgba(200,225,255,.95)');x.fillStyle=g;x.beginPath();x.ellipse(fx,py-h/2,9,h/2,0,0,7);x.fill();x.restore()}}
function gcAir(x0,x1,yc,h,t,a,n=14){for(let i=0;i<n;i++){const p=((t*.22)+i/n)%1;circ(x0+p*(x1-x0),yc+(rnd(i*2.3)-.5)*h*.85,4,'#5fb0ff',{a:a*.55*Math.min(1,p*8,(1-p)*8)})}}
function gcCan(a=1,x0=130,x1=790,yc=330,h=190,lab=true){gcTube(x0,x1,yc,h,a,56);rr(x0-60,yc-46,64,92,10,{fill:'#141d2c',stroke:GOLD,lw:3,a});if(lab)txt('燃料ノズル',x0-28,yc+h/2+26,22,GOLD,{w:700,a})}

// ===== 1 題 =====
scene(6,'',TAGC2,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);gcCan(a*.6,200,960,360,220);gcFlameG(240,360,420,70,.8,a*.7,t);rr(0,0,W,H,0,{fill:'rgba(6,13,28,.45)'});title('燃焼器の中','高温の炎と、少ない窒素酸化物を両立させる',a,{y:150,size:84})},'tense');
cap(1,5.6,'ガスタービンの心臓は燃焼器。熱く燃やすことと、きれいに燃やすことが、ここでぶつかる。');ev(.6,'ding');

// ===== 2 入口：台所のコンロ =====
scene(10,'入口 ＝ 台所のコンロの炎',TAGC2,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,1),up=ease(seg(u,6.6,8.4)),k=.7+.9*up,px=340,by=590;
  // 空気の粒（窒素 4 に酸素 1）が、炎のまわりを上へ通りぬける
  for(let i=0;i<30;i++){const p=((t*.2)+rnd(i+3))%1,yy=by+6-p*(by-200),xx=px+(rnd(i)-.5)*310+Math.sin(t*1.7+i)*10,oxy=i%5===4,near=Math.abs(xx-px)<70&&yy>by-130&&yy<by,al=a0*Math.min(1,p*6,(1-p)*6);
    gcAt(xx,yy,oxy?'O':'N',oxy?TEAL:BLUE,al*(near?1:.8),near?14:12);}
  // コンロ
  rr(150,614,380,60,12,{fill:'#1d2634',stroke:'rgba(200,214,235,.8)',lw:3,a:a0});rr(262,592,156,26,10,{fill:'#2a3446',stroke:DIM,lw:2,a:a0});
  circ(232,644,20,'#0b1730',{a:a0});circ(232,644,20,GOLD,{stroke:1,lw:3,a:a0});const ka=-2.3+up*2.1;line(232,644,232+Math.cos(ka)*17,644+Math.sin(ka)*17,GOLD2,4,{a:a0});
  gcStoveFlame(px,by,k,t,a0);
  const g=x.createRadialGradient(px,by-40,10,px,by-40,150);g.addColorStop(0,gcMA('#ffb347','#fff3c4',up,.28*a0));g.addColorStop(1,'rgba(255,150,60,0)');x.fillStyle=g;x.fillRect(px-160,by-190,320,230);
  // 空気のなかみ
  const bw=510,bx=700,bar=seg(u,2.2,4);txt('空気のなかみ',955,262,32,INK,{w:900,a:bar});
  rr(bx,320,bw*.79*bar,64,0,{fill:BLUE,a:.85});rr(bx+bw*.79,320,bw*.21*bar,64,0,{fill:TEAL,a:.85*bar});rr(bx,320,bw*bar,64,10,{stroke:INK,lw:2.5,a:bar});
  txt('窒素 約8割',bx+bw*.395,420,30,BLUE,{w:900,a:seg(u,3.6,4.4)});txt('酸素 約2割',bx+bw*.895,420,28,TEAL,{w:900,a:seg(u,4,4.8)});
  txt('ふだんは、燃えずに通りぬける',955,500,28,INK,{w:700,a:seg(u,5.2,6)});
  txt('火を強くすると…？',955,590,40,GOLD,{w:900,a:seg(u,8.2,9),glow:GOLD})},'warm');
cap(.5,4.6,'台所のコンロの火も、空気の中で燃えている。');cap(4.9,8.2,'空気の約8割は窒素。ふだんは、炎を燃えずに通りぬける。');cap(8.4,9.8,'では、炎が熱くなると？');ev(2.4,'tick');ev(6.6,'up');

// ===== 3 熱いほど NOx =====
const GC3R=.28,GC3PC=.45;
function gcT3(u){return u<1.5?.3:u<7.2?gcL(.3,.95,ease(seg(u,1.5,7))):gcL(.95,.72,ease(seg(u,7.6,9.4)))}
scene(13,'炎が熱いほど、NOx（窒素酸化物）が増える',TAGC2,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,1),T=gcT3(u),X0=150,X1=900,yc=360,n=20,fx=X0+20+(X1-X0-40)*GC3PC;
  gcTube(X0,X1,yc,200,a0,60);
  gcFlameG(fx-110,yc,230+120*T,28+52*T,T*.9,a0,t);
  let fresh=0;
  for(let i=0;i<n;i++){const c=t*GC3R+i/n,cyc=Math.floor(c),p=c-cyc,xx=X0+20+p*(X1-X0-40),yy=yc-70+rnd(i*3.7+cyc*5.1)*140+Math.sin(t*2+i)*6,uc=u-(p-GC3PC)/GC3R,Tc=gcT3(uc),re=rnd(i*7.3+cyc*13.7)<Math.pow(Tc,6),al=a0*Math.min(1,p*8,(1-p)*8);
    if(p>GC3PC&&re){gcNOp(xx,yy,al,.85);if(p<GC3PC+.06)ring(xx,yy,22+(p-GC3PC)*600,RED,(1-(p-GC3PC)/.06)*.8,3)}
    else{gcAt(xx-12,yy-2,'N',BLUE,al,12);gcAt(xx+12,yy+7,'O',TEAL,al,12)}}
  txt('空気',X0+10,232,26,INK,{al:'left',w:900,a:a0});arrow(X0+80,232,X0+150,232,INK,{a:a0*.8});
  gcTherm(78,470,220,T,a0,'炎の温度');
  // 右：温度とNOx
  const gx=985,gy=545,gw=240,gh=270;line(gx,gy,gx,gy-gh,DIM,2,{a:a0});line(gx,gy,gx+gw,gy,DIM,2,{a:a0});
  txt('窒素酸化物（NOx）',1100,226,26,RED,{w:900,a:a0});txt('炎の温度 →',gx+gw-10,gy+30,24,DIM,{al:'right',w:700,a:a0});
  curve(px=>gy-Math.pow((px-gx)/gw,6)*gh,gx,gx+gw,RED,a0,4);const dx=gx+T*gw,dy=gy-Math.pow(T,6)*gh;line(dx,dy,dx,gy,RED,2,{a:.5,dash:[4,6]});circ(dx,dy,10,RED,{glow:RED});
  txt('急にふえる',1060,300,30,RED,{w:900,a:seg(u,5.4,6.2),glow:RED});
  txt('少し冷やすだけで、大きく減る',640,625,32,GREEN,{w:900,a:seg(u,8.8,9.6),glow:GREEN});
  // 凡例
  gcAt(160,566,'N',BLUE,a0,14);txt('窒素',184,566,28,INK,{al:'left',w:700,a:a0});gcAt(300,566,'O',TEAL,a0,14);txt('酸素',324,566,28,INK,{al:'left',w:700,a:a0});circ(450,566,16,RED,{stroke:1,lw:3,a:a0});txt('結びついた ＝ NOx',478,566,28,RED,{al:'left',w:900,a:a0});
  gcNote(seg(u,1,1.6))},'cool');
cap(.5,5.5,'炎が熱くなると、空気中の窒素と酸素が、結びつきはじめる。');cap(5.8,9.2,'できるのが窒素酸化物（NOx）。ある温度から、急にふえる。');cap(9.5,12.6,'逆に、炎を少し冷やすだけで、大きく減らせる。');ev(1.6,'tick');ev(5.4,'alarm');ev(8.8,'ok');

// ===== 4 同じ熱を、空気で分ける =====
scene(10,'炎の温度を下げる ＝ 空気を多くして、薄める',TAGC2,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,1),gate=ease(seg(u,2.4,6.4)),nEff=9+27*gate,k=clamp(9/nEff),bx0=330,bx1=1050,by0=250,by1=560;
  // 燃料の熱（いつも同じ）
  rr(60,330,200,150,16,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:3,a:a0,glow:GOLD,blur:12});
  txt('燃料の熱',160,368,30,GOLD,{w:900,a:a0});txt('いつも同じ',160,412,28,INK,{w:700,a:a0});for(let i=0;i<3;i++)gcStoveFlame(120+i*40,462,.1,t+i,a0*.9);
  arrow(268,405,322,405,GOLD,{a:a0,lw:4});
  rr(bx0,by0,bx1-bx0,by1-by0,30,{fill:'rgba(8,16,30,.9)',stroke:'rgba(200,214,235,.8)',lw:3,a:a0});
  for(let i=0;i<36;i++){const hx=bx0+40+rnd(i)*(bx1-bx0-80)+Math.sin(t*1.3+i)*14,hy=by0+40+rnd(i+30)*(by1-by0-80)+Math.sin(t*1.1+i*2)*14;
    const ts=i<9?-1:2.4+(i-9)*.145,e=i<9?1:ease(seg(u,ts,ts+1));if(e<=0)continue;const sx=i<9?hx:gcL(1180,hx,e),sy=i<9?hy:gcL(by0-20,hy,e);
    circ(sx,sy,14,gcHeat(k),{a:a0*Math.min(1,e*3),glow:k>.5?gcHeat(k):null,blur:12})}
  // 空気を足す
  if(u>2.2&&u<6.8){const aa=Math.min(seg(u,2.2,2.8),1-seg(u,6.2,6.8));txt('空気を足す',1160,by0-48,30,BLUE,{w:900,a:aa});arrow(1160,by0-22,1160,by0+24,BLUE,{a:aa,lw:4})}
  gcTherm(1160,by1,230,k,a0,'炎の温度');
  txt('同じ熱を、たくさんの粒で分ける',690,by1+54,30,INK,{w:900,a:seg(u,6.4,7.2)});
  txt('空気が多い ＝ 薄い燃焼',690,by0-26,32,GREEN,{w:900,a:seg(u,7.2,8),glow:GREEN});
  gcNote(seg(u,1,1.6))},'road');
cap(.5,5.6,'燃料が出す熱は、いつも同じ。空気の粒をふやすと、その熱を、たくさんの粒で分けあう。');cap(5.9,9.6,'炎は薄まって、温度が下がる。タービンの耐熱のために、空気はたっぷり使う。');ev(2.6,'whoosh');ev(7.2,'ok');

// ===== 5 2つの燃やし方 =====
scene(14,'2つの燃やし方 ＝ 拡散燃焼と予混合燃焼',TAGC2,(u,d,t)=>{bgPlant(t);
  const aA=seg(u,.4,1),aB=seg(u,6.2,7),XA=150,XB=930,yA=300,yB=545,hT=170;
  // A 拡散
  txt('拡散燃焼',150,196,38,RED,{al:'left',w:900,a:aA});txt('出会った所で燃える',350,198,28,INK,{al:'left',w:700,a:aA});
  gcTube(XA,XB,yA,hT,aA,40);line(XA+10,yA,520,yA,DIM,1.5,{a:aA*.6,dash:[4,8]});
  gcFlameG(520,yA,360,34,1,aA,t);gcFlameG(520,yA,330,13,1,aA,t,1.3);
  for(let i=0;i<28;i++){const c=t*.2+rnd(i+9),p=c-Math.floor(c),xx=XA+20+p*(XB-XA-40),fu=i%2===0,l0=fu?236+rnd(i+2)*54:310+rnd(i+5)*54,yy=gcL(l0,yA,seg(xx,470,700)*.9),al=aA*Math.min(1,p*8)*(1-seg(xx,760,860));
    circ(xx,yy,9,fu?GOLD:BLUE,{a:al})}
  txt('燃料',185,255,24,GOLD,{al:'left',w:900,a:aA});txt('空気',185,345,24,BLUE,{al:'left',w:900,a:aA});
  gcTherm(1010,386,140,.95,aA);txt('炎の芯が',1045,285,26,INK,{al:'left',w:700,a:aA});txt('とても熱い',1045,318,28,RED,{al:'left',w:900,a:aA});
  // B 予混合
  txt('予混合燃焼',150,441,38,GREEN,{al:'left',w:900,a:aB});txt('先に混ぜてから燃える',390,443,28,INK,{al:'left',w:700,a:aB});
  gcTube(XA,XB,yB,hT,aB,40);
  gcFlameG(520,yB,380,66,.25,aB,t,2);
  rr(300,yB-hT/2+8,200,hT-16,12,{stroke:TEAL,lw:2,dash:[6,6],a:aB*.8});txt('混ぜる',400,yB+hT/2+24,26,TEAL,{w:900,a:aB});
  for(let i=0;i<28;i++){const c=t*.2+rnd(i+19),p=c-Math.floor(c),xx=XA+20+p*(XB-XA-40),fu=i%3===0,l0=fu?478+rnd(i+2)*54:555+rnd(i+5)*60,m=ease(seg(xx,290,500)),yy=gcL(l0,yB-60+rnd(i+40)*120,m)+Math.sin(t*3+i)*5*m,al=aB*Math.min(1,p*8)*(1-seg(xx,760,860));
    circ(xx,yy,9,fu?GOLD:BLUE,{a:al})}
  gcTherm(1010,631,140,.4,aB);txt('炎の温度が',1045,527,26,INK,{al:'left',w:700,a:aB});txt('低い',1045,560,28,GREEN,{al:'left',w:900,a:aB});
  pill('空気を多めにして、薄く混ぜるほど、炎の温度は下がる',860,676,GOLD,{a:seg(u,11.4,12.2),size:24});
  gcNote(seg(u,1,1.6))},'road');
cap(.5,5.8,'燃料と空気を、燃える場所で出会わせるのが、拡散燃焼。出会った細い芯が、とても熱い。');cap(6.1,10.4,'先によく混ぜてから燃やすのが、予混合燃焼。空気が多ければ、炎は広がって温度が低い。');cap(10.7,13.6,'いまの主流は、この薄い予混合だ。');ev(.6,'tick');ev(6.2,'ok');ev(11.4,'ok');

// ===== 6 見せ場：窓の中の針 =====
function gcM6(u){return .47+.37*ease(seg(u,2,4.4))-.37*ease(seg(u,5.4,6.6))-.37*ease(seg(u,6.9,9))+.012*Math.sin(u*9)+.008*Math.sin(u*5.3)}
scene(14,'狭い窓 ＝ 薄すぎれば消え、濃ければNOx',TAGC2,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,1),m=gcM6(u),out=clamp((.2-m)/.06),lift=100*clamp((.38-m)/.2),L=150+330*clamp((m-.1)/.8),hh=clamp((m-.3)/.55),fa=(1-out)*a0;
  gcCan(a0,170,750,340,190);gcAir(180,740,340,150,t,a0*(1-out*.5));
  gcFlameG(235+lift,340,L*(1-out*.6),(30+60*clamp((m-.1)/.8))*(1-.5*out),hh,fa,t);
  if(m<.4&&m>.14){for(let i=0;i<4;i++){const p=((t*.8)+i/4)%1;circ(330+lift+p*160,340+Math.sin(t*9+i)*14,5,'#8ab4ff',{a:(1-p)*.5*(1-out)})}}
  if(out>0){for(let i=0;i<7;i++){const p=((t*.6)+i/7)%1;circ(480+p*200,340-p*60+Math.sin(i*3)*18,10+p*22,'#7a8497',{a:(1-p)*.35*out})}}
  if(m>.58){const nn=Math.round(9*clamp((m-.58)/.3));for(let i=0;i<nn;i++){const p=((t*.45)+i/nn)%1;gcNOp(560+p*170,340+Math.sin(i*5.1)*55,Math.min(1,p*6,(1-p)*3)*a0,.7)}}
  // 針の帯
  const bx=190,bw=900,by=570,bh=66,z1=.36,z2=.58;
  txt('薄い（空気が多い）',bx,by-bh/2-26,28,BLUE,{al:'left',w:700,a:a0});txt('濃い（燃料が多い）',bx+bw,by-bh/2-26,28,RED,{al:'right',w:700,a:a0});
  rr(bx,by-bh/2,bw*z1,bh,12,{fill:BLUE,a:.3*a0});rr(bx+bw*z1,by-bh/2,bw*(z2-z1),bh,0,{fill:GREEN,a:.5*a0});rr(bx+bw*z2,by-bh/2,bw*(1-z2),bh,12,{fill:RED,a:.3*a0});rr(bx,by-bh/2,bw,bh,12,{stroke:DIM,lw:2,a:a0});
  txt('消える',bx+bw*z1/2,by,30,INK,{w:900,a:a0});txt('ちょうどよい',bx+bw*(z1+z2)/2,by,28,INK,{w:900,a:a0});txt('NOxがふえる',bx+bw*(z2+1)/2,by,30,INK,{w:900,a:a0});
  const mx=bx+bw*clamp(m,.02,.98);line(mx,by-bh/2-3,mx,by+bh/2+14,GOLD,5,{glow:GOLD,a:a0});circ(mx,by+bh/2+22,10,GOLD,{glow:GOLD,a:a0});
  // 状態
  const st=out>.5?['炎が消えた','吹き消え',BLUE]:m<z1?['消えそう','炎が弱り、浮いてくる',BLUE]:m<z2?['ちょうどよい','炎は安定、NOxも少ない',GREEN]:['NOxがふえる','炎が熱くなる',RED];
  rr(790,250,440,150,18,{fill:'rgba(8,16,30,.94)',stroke:st[2],lw:3,a:a0,glow:st[2],blur:14});txt(st[0],1010,306,46,st[2],{w:900,a:a0});txt(st[1],1010,364,28,INK,{w:700,a:a0});
  pill('負荷が上がる ＝ 燃料がふえる',640,500,RED,{a:win(u,2.6,5.8,.4),size:26});pill('負荷が下がる ＝ 燃料がへる',640,500,BLUE,{a:win(u,7,10.4,.4),size:26});
  txt('窓は、とても狭い',640,204,36,GOLD,{w:900,a:seg(u,11,11.8),glow:GOLD});
  gcNote(seg(u,1,1.6))},'tense');
cap(.5,6.8,'薄く燃やせる範囲は狭い。濃くなれば、NOxがふえる。針は、負荷で動く。');cap(7,11.2,'薄すぎれば、炎は浮いて、吹き消える。気温が変われば、空気の量も変わる。');ev(2.4,'tick');ev(4.2,'alarm');ev(8.6,'no');

// ===== 7 配分：系統と低負荷 =====
function gcLoad7(u){return 1-.88*ease(seg(u,1.6,8.4))}
scene(14,'燃料の配分を変えて、窓の中にとどまる',TAGC2,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,1),ld=gcLoad7(u),dif=ease(seg(u,9.4,10.4)),aB=clamp((ld-.5)/.5),aA=clamp((ld-.2)/.6),pl=.4;
  gcTube(390,1010,370,250,a0,40);gcAir(400,1000,370,230,t,a0*(1-dif*.6),16);
  const lanes=[[312,'主の燃料 A',aA,BLUE],[370,'主の燃料 B',aB,TEAL],[428,'パイロット（種火）',pl,GOLD]];
  lanes.forEach((l,i)=>{const on=l[2]>.02&&(i==2||dif<.5);rr(332,l[0]-17,56,34,8,{fill:'#141d2c',stroke:on?l[3]:'#3a4558',lw:3,a:a0,glow:on?l[3]:null,blur:10});txt(l[1],320,l[0],i==2?22:24,on?l[3]:DIM,{al:'right',w:900,a:a0});
    if(on){for(let k=0;k<4;k++){const p=((t*.7)+k/4)%1;circ(395+p*50,l[0],4+l[2]*3,l[3],{a:a0*(1-p)*.9})}}});
  gcFlameG(410,312,60+400*aA,15+12*aA,.2,a0*(1-dif)*(aA>.02?1:0),t,1);gcFlameG(410,370,60+400*aB,15+12*aB,.2,a0*(1-dif)*(aB>.02?1:0),t,2);gcFlameG(410,428,170,13,.8,a0*(1-dif),t,3);
  // 低い負荷：拡散燃焼
  if(dif>0){gcFlameG(400,370,450,80,.95,dif*a0,t,4);gcFlameG(400,370,380,26,1,dif*a0,t,5);for(let i=0;i<6;i++){const p=((t*.45)+i/6)%1;gcNOp(760+p*220,370+Math.sin(i*4.3)*70,Math.min(1,p*6,(1-p)*3)*dif*a0,.7)}}
  // 負荷のつまみ
  const sx=1160,sy0=270,sy1=560;txt('負荷',sx,215,30,INK,{w:900,a:a0});rr(sx-6,sy0,12,sy1-sy0,6,{fill:'#0b1730',stroke:DIM,lw:2,a:a0});circ(sx,gcL(sy0,sy1,1-ld)+0,17,GOLD,{glow:GOLD,a:a0});txt('高',sx+34,sy0,24,DIM,{w:700,a:a0});txt('低',sx+34,sy1,24,DIM,{w:700,a:a0});
  // 小さな窓
  const bx=390,bw=620,by=620,bh=44,z1=.36,z2=.58,m=.47+.012*Math.sin(u*7)+.008*Math.sin(u*4.1),gone=seg(u,9.2,9.8);
  rr(bx,by-bh/2,bw*z1,bh,10,{fill:BLUE,a:.3*a0});rr(bx+bw*z1,by-bh/2,bw*(z2-z1),bh,0,{fill:GREEN,a:.5*a0});rr(bx+bw*z2,by-bh/2,bw*(1-z2),bh,10,{fill:RED,a:.3*a0});rr(bx,by-bh/2,bw,bh,10,{stroke:DIM,lw:2,a:a0});
  txt('ちょうどよい',bx+bw*(z1+z2)/2,by,22,INK,{w:900,a:a0});
  const mx=bx+bw*m;line(mx,by-bh/2-10,mx,by+bh/2+10,GOLD,5,{glow:GOLD,a:a0*(1-gone)});
  if(gone>0)txt('→ 拡散燃焼に切りかえ',bx+bw/2,by-bh/2-34,30,HOT,{w:900,a:gone,glow:HOT});
  txt('針をここにとどめる',bx-14,by,24,INK,{al:'right',w:700,a:a0*(1-gone)});
  pill('NOxは、そのあいだ増える',700,238,RED,{a:seg(u,11,11.8),size:26});
  gcNote(seg(u,1,1.6))},'tense');
cap(.5,3.2,'燃料のノズルは、何系統にも分かれている。');cap(3.4,6.1,'負荷に合わせて系統ごとの量を変え、針を窓の中にとどめる。');cap(6.3,9.6,'種火の役をする小さな炎（パイロット）は、いつも残す。');cap(9.9,13.6,'負荷がとても低く、火が不安定なときは、拡散燃焼に切りかえる機種が多い。');ev(2,'tick');ev(5,'tick');ev(9.4,'no');ev(11,'alarm');

// ===== 8 燃焼振動 =====
const gcA8=uu=>ease(seg(uu,2,8))*(1-ease(seg(uu,9.6,11.6))*.9);
scene(13,'燃焼振動 ＝ 炎が、うなる',TAGC2,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,1),amp=gcA8(u),sh=Math.sin(t*26)*amp*10;
  x.save();x.translate(sh,0);gcCan(a0,150,790,330,190);
  // 圧力の波（缶の中の縞）
  x.save();x.beginPath();x.roundRect(150,235,640,190,56);x.clip();for(let k=0;k<16;k++){const xx=160+k*40;rr(xx,235,20,190,0,{fill:HOT,a:amp*.45*Math.abs(Math.sin(t*13-k*.9))})}x.restore();
  gcFlameG(220,330,360*(1+.22*amp*Math.sin(t*26)),66*(1+.3*amp*Math.sin(t*26)),.7,a0,t);
  // ひび
  const cr=seg(u,8,8.6)*(1-seg(u,9.4,9.8)*0);if(cr>0){const pts=[[470,236],[484,262],[462,284],[490,312]];path(pts,cr,RED,5,{glow:RED})}
  // 小部屋
  const sr=seg(u,9.2,10);if(sr>0){rr(380,150,170,80,12,{fill:'rgba(8,16,30,.94)',stroke:GREEN,lw:3,a:sr,glow:GREEN});txt('小部屋',465,190,28,GREEN,{w:900,a:sr});line(465,230,465,238,GREEN,4,{a:sr})}
  x.restore();
  // 悪循環の輪
  const cx=1030,cy=330,R=95,la=seg(u,1.4,2.2),N=[[-Math.PI/2,'炎がゆらぐ',cx,cy-R-34],[Math.PI/6,'圧力の波',cx+R*.87+30,cy+R*.5+36],[Math.PI*5/6,'流れがゆらぐ',cx-R*.87-30,cy+R*.5+36]];
  circ(cx,cy,R,GOLD,{stroke:1,lw:3+amp*7,a:la*(.4+.5*amp)});const ang=t*2.2;for(let i=0;i<5;i++)circ(cx+Math.cos(ang-i*.22)*R,cy+Math.sin(ang-i*.22)*R,9-i,GOLD,{a:la*(1-i*.18),glow:GOLD});
  N.forEach(nn=>{circ(cx+Math.cos(nn[0])*R,cy+Math.sin(nn[0])*R,10,RED,{a:la,glow:RED});txt(nn[1],nn[2],nn[3],26,INK,{w:900,a:la})});
  txt('回るほど',cx,cy-12,26,GOLD,{w:900,a:la});txt('大きくなる',cx,cy+18,26,GOLD,{w:900,a:la});
  // 圧力の波形
  txt('燃焼器の中の圧力',160,505,28,INK,{al:'left',w:900,a:a0});line(160,585,1120,585,DIM,1.5,{a:.5});
  x.save();x.strokeStyle=HOT;x.lineWidth=3;x.shadowColor=HOT;x.shadowBlur=10;x.globalAlpha=a0;x.beginPath();for(let px=160;px<=1120;px+=4){const tt=u-(1120-px)/110,py=585-gcA8(tt)*Math.sin(tt*24)*50;px===160?x.moveTo(px,py):x.lineTo(px,py)}x.stroke();x.restore();
  if(u>6.4)txt('部品を割ることもある',640,674,32,RED,{w:900,a:seg(u,6.4,7.2)*(1-seg(u,9.4,10)),glow:RED});
  if(u>10)txt('うなりが収まる',640,674,32,GREEN,{w:900,a:seg(u,10.2,11),glow:GREEN});
  gcNote(seg(u,1,1.6))},'tense');
cap(.5,5.6,'薄く燃やす炎は、ゆらぎやすい。ゆらぎが、圧力の波を生む。');cap(5.9,9.2,'波が流れをゆらし、炎がさらにゆらぐ。これが燃焼振動だ。');cap(9.5,12.6,'小部屋で共鳴を消し、燃料の配分の調整とあわせて、抑えこむ。');ev(2,'buzz');ev(4.4,'buzz');ev(8,'alarm');ev(9.6,'ok');

// ===== 9 逆火 =====
function gcFx9(u){if(u<3.6)return 620;if(u<6.2)return gcL(620,215,ease(seg(u,3.6,6.2)));if(u<8.4)return 215;if(u<9)return 620;return gcL(620,215,ease(seg(u,9.2,10.2)))}
scene(11,'逆火 ＝ 炎が、さかのぼる',TAGC2,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,1),X0=150,X1=960,yc=400,fx0=gcFx9(u)+Math.sin(t*20)*3,reset=u>7.4&&u<8.6?1-Math.abs(seg(u,7.4,8)-seg(u,8,8.6)):0,h2=u>8.8,fa=a0*(u>7.4&&u<8.4?0:1);
  gcTube(X0,X1,yc,230,a0,50);
  const hit=u>5.6&&u<8,hit2=u>10;rr(88,yc-50,64,100,10,{fill:hit||hit2?'#4a1c1c':'#141d2c',stroke:hit||hit2?RED:GOLD,lw:3,a:a0,glow:hit||hit2?RED:null,blur:18});
  txt('混ぜる場所',340,266,30,TEAL,{w:900,a:a0});txt('燃える場所',760,266,30,HOT,{w:900,a:a0});line(540,290,540,510,DIM,2,{a:a0*.6,dash:[5,7]});
  for(let i=0;i<26;i++){const c=t*.16+rnd(i+9),p=c-Math.floor(c),xx=X0+30+p*(X1-X0-60),gold=i%3===0,l0=gold?yc-60+rnd(i+2)*40:yc+10+rnd(i+5)*50,m=ease(seg(xx,200,520)),yy=gcL(l0,yc-70+rnd(i+40)*140,m)+Math.sin(t*3+i)*5*m;
    if(xx>fx0+10)continue;circ(xx,yy,9,gold?GOLD:BLUE,{a:a0*Math.min(1,p*8)})}
  if(h2){const hn=Math.round(10*seg(u,8.8,9.8));for(let i=0;i<hn;i++){const p=((t*.5)+i/10)%1,xx=190+p*(Math.max(300,fx0)-190);if(xx<fx0)gcAt(xx,yc-80+rnd(i+70)*160,'H',GREEN,a0,10)}}
  gcFlameG(fx0,yc,Math.max(60,900-fx0),80,.65,fa,t);
  if(u>3&&u<6.4||u>8.8&&u<10.6){arrow(fx0-6,yc-88,fx0-70,yc-88,RED,{a:a0,lw:5,h:16,glow:1})}
  if(hit||hit2){const z=[[110,yc-40],[128,yc-14],[104,yc+8],[126,yc+36]];path(z,1,RED,5,{glow:RED});ring(120,yc,40+((t*60)%40),RED,.6)}
  pill('混ぜる場所は、燃える場所の手前',640,610,GOLD,{a:seg(u,.6,1.2)*(1-seg(u,3.6,4)),size:28});
  pill('ノズルが焼ける',640,610,RED,{a:win(u,6,8.2,.3),size:30});
  pill('水素を混ぜると、起きやすい',640,610,GREEN,{a:seg(u,9,9.8),size:30});
  gcNote(seg(u,1,1.6))},'tense');
cap(.5,4.4,'予混合では、混ぜる場所が、燃える場所の手前にある。');cap(4.7,8.2,'炎がそこまでさかのぼるのが逆火。ノズルが焼けて、傷む。');cap(8.5,10.8,'燃えるのが速い水素を混ぜると、起きやすい。');ev(3.8,'alarm');ev(6,'no');ev(9.4,'tick');ev(10.4,'no');

// ===== 10 壁を守り、むらをならす =====
const GC10=[.5,.62,1,.78,.5,.6,.48];
scene(12,'壁を守り、温度をならして、タービンへ渡す',TAGC2,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,1),yc=400,h=220,wall=u<4.2?seg(u,.8,3.6):1-ease(seg(u,4.6,6.4)),film=ease(seg(u,4.2,5));
  const wc=mix('#c8d6eb','#ff4a3a',wall);rr(150,yc-h/2,640,h,56,{fill:'rgba(8,16,30,.9)',stroke:wc,lw:3+wall*4,a:a0,glow:wall>.4?'#ff4a3a':null,blur:22});rr(90,yc-46,64,92,10,{fill:'#141d2c',stroke:GOLD,lw:3,a:a0});
  gcFlameG(200,yc,400,56,.7,a0,t);
  if(film>0){for(const s of[-1,1]){rr(170,yc+s*(h/2-14)-6,600,12,6,{fill:BLUE,a:.28*film});for(let i=0;i<16;i++){const p=((t*.3)+i/16)%1;circ(190+p*580,yc+s*(h/2-14)+Math.sin(i*2.7)*3,4,'#5fb0ff',{a:film*(1-Math.abs(p-.5)*1.4)})}}}
  // 出口の温度のむら と 後ろの翼
  const ev2=ease(seg(u,8,9.8)),b=seg(u,6.4,7.2);
  txt('出口の温度',940,266,28,INK,{w:900,a:b});txt('後ろの翼',1150,266,28,INK,{w:900,a:b});
  GC10.forEach((tp,i)=>{const T=gcL(tp,.66,ev2),y=yc-90+i*30;rr(830,y-10,220*T,20,6,{fill:gcHeat(T),a:b,glow:gcHeat(T),blur:8});
    const hot=clamp((T-.62)/.38);rr(1100,y-10,100,20,10,{fill:mix('#39445c','#ff4a3a',hot),stroke:hot>.4?RED:DIM,lw:2,a:b,glow:hot>.4?RED:null,blur:14})});
  line(812,yc-110,812,yc+110,DIM,2,{a:b});
  pill('冷やさないと、壁がもたない',640,610,RED,{a:win(u,1.6,4.2,.3),size:30});pill('壁のすぐ内側に、冷たい空気の膜',640,610,BLUE,{a:win(u,4.4,7.2,.3),size:30});
  pill('むらがあると、翼の一部だけが焼ける',640,610,RED,{a:win(u,7.2,9,.3),size:30});pill('温度をならして、渡す',640,610,GREEN,{a:seg(u,9.2,10),size:30});
  gcNote(seg(u,1,1.6))},'road');
cap(.5,6.4,'炎は、金属が耐えられる温度よりずっと熱い。壁のすぐ内側に、冷たい空気を流して守る。');cap(6.7,11.2,'出口の温度にむらがあると、後ろの翼の一部だけが焼ける。だから、ならす。');ev(1,'alarm');ev(4.4,'whoosh');ev(7.4,'no');ev(9.4,'ok');

// ===== 11 しめ =====
scene(7,'',TAGC2,(u,d,t)=>{endcard(u,t,'薄く、むらなく、消さずに燃やす。','燃焼器：熱さと、きれいさの、綱渡り')},'bright');
cap(.8,6.5,'効率を上げたければ熱く、空をよごしたくなければ涼しく。その綱の上で、炎は燃えている。');ev(2,'big');
