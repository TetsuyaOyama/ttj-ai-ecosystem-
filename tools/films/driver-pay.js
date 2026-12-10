// ドライバーの収入の仕組み（講座 hire ch05）：歩合と固定給の式、体験記の例、公的統計、事故の費用と賃金の一般論
// 絵の中心：運賃の伝票が「売上のタンク」に積み上がり、歩合率の線から下が取り分の器へ流れる。固定給は売上と無関係な器（床）。
const TD=['HOW DRIVERS ARE PAID',GOLD],TDX=['体験記（筆者の体験）',GOLD2],TDS=['公的統計',TEAL],TDL=['一般論（法律）',BLUE];
const DP_P='#8fb4f5',DP_T=TEAL,DP_G=GOLD;
const dpL=(a,b,k)=>a+(b-a)*k;
function dpRamp(u,P){if(u<=P[0][0])return P[0][1];for(let i=1;i<P.length;i++){if(u<=P[i][0])return dpL(P[i-1][1],P[i][1],ease(seg(u,P[i-1][0],P[i][0])))}return P[P.length-1][1]}
function dpNote(a=1){txt('図は説明用のイメージ',1250,704,18,DIM,{al:'right',w:700,a})}
// 運賃の伝票
function dpSlip(px,py,a=1,s=1,rot=0){x.save();x.globalAlpha*=a;x.translate(px,py);x.rotate(rot);x.scale(s,s);x.fillStyle='#EFDD9A';x.beginPath();x.roundRect(-24,-17,48,34,4);x.fill();x.strokeStyle='rgba(27,32,41,.55)';x.lineWidth=2.5;for(let i=0;i<3;i++){x.beginPath();x.moveTo(-15,-8+i*9);x.lineTo(i===2?3:15,-8+i*9);x.stroke()}x.restore()}
// 伝票が降る：fn(時刻)=その時刻のタンクの水面の y
function dpRain(cx,w,y0,fn,u,u0,u1,n,a=1){for(let i=0;i<n;i++){const s=u0+(u1-u0)*i/n,p=seg(u,s,s+.6);if(p>0&&p<1){dpSlip(cx+(rnd(i+4)-.5)*(w-60),dpL(y0,fn(s+.6),p*p),a*Math.min(1,p*6),.9,(rnd(i+9)-.5)*.9)}}}
// 器：lv=液面(0..1)。cut を渡すと、下から cut の割合を緑（取り分）にする
function dpVessel(px,py,w,h,lv,col,a,o={}){const by=py+h,l=h*clamp(lv);rr(px,py,w,h,14,{fill:'rgba(8,16,30,.75)',a});
  if(l>1){x.save();x.beginPath();x.roundRect(px+3,py+3,w-6,h-6,11);x.clip();x.globalAlpha*=a;x.fillStyle=col;x.fillRect(px,by-l,w,l);
    if(o.cut!=null&&o.cutA>0){const gy=by-l*o.cut;x.fillStyle=`rgba(143,211,166,${.78*o.cutA})`;x.fillRect(px,gy,w,by-gy)}x.restore();line(px+4,by-l,px+w-4,by-l,o.surf||GOLD2,3,{a:a*.9})}
  rr(px,py,w,h,14,{stroke:o.stroke||DIM,lw:3,a})}
function dpBeads(pts,u,n,col,a,sp=.5){if(a<=0)return;for(let i=0;i<n;i++){const q=along(pts,((u*sp)+i/n)%1);circ(q[0],q[1],6,col,{a,glow:col,blur:10})}}
function dpCoin(px,py,r,col,a=1,dash=false){x.save();x.globalAlpha*=a;x.fillStyle='rgba(8,16,30,.96)';x.strokeStyle=col;x.lineWidth=3.5;x.shadowColor=col;x.shadowBlur=10;if(dash)x.setLineDash([7,6]);x.beginPath();x.arc(px,py,r,0,7);x.fill();x.stroke();x.shadowBlur=0;x.setLineDash([]);x.lineWidth=3;x.beginPath();x.moveTo(px-r*.42,py-r*.12);x.lineTo(px+r*.42,py-r*.12);x.moveTo(px-r*.42,py+r*.2);x.lineTo(px+r*.42,py+r*.2);x.stroke();x.restore()}
function dpTab(s,px,py,on,a,col){const w=tw(s,26,900)+34;rr(px-w/2,py-24,w,48,24,{fill:on?'rgba(40,52,76,.98)':'rgba(6,12,24,.8)',stroke:on?col:'rgba(147,160,181,.5)',lw:on?3:2,a,glow:on?col:null,blur:14});txt(s,px,py+1,26,on?col:DIM,{w:900,a})}

// ---------- 1 題 ----------
scene(6,'',TD,(u,d,t)=>{bgPlant(t);
  for(let i=0;i<16;i++){const p=((t*.26)+rnd(i))%1,px=90+rnd(i+30)*1100,py=40+p*660;dpSlip(px,py,.5*seg(u,.2,1),1.2,Math.sin(t*.8+i)*.5)}
  title('ドライバーの収入の仕組み','歩合と固定給',seg(u,.6,1.6),{y:300,size:72})},'warm');
cap(.8,5.6,'運転者の給料は、どう決まるのか。歩合と固定給を、式で見てみよう。');ev(.7,'ding');

// ---------- 2 入口：一日の運賃が売上として積み上がる。給料の決め方は 2 つ ----------
scene(10,'運賃が積み上がる：給料の決め方は2つ',TD,(u,d,t)=>{bgPlant(t);
  const TX=130,TY=200,TW=220,TH=330,BY=TY+TH,JX=560,GX=980;
  const Lf=q=>q<5.4?.1+.8*ease(seg(q,.4,5.4)):.7+.28*Math.sin((q-5.4)*1.7+.795);
  const L=Lf(u),ga=seg(u,3.4,4.2);
  dpRain(TX+TW/2,TW,160,q=>BY-TH*Lf(q),u,.4,5,12);
  dpVessel(TX,TY,TW,TH,L,'rgba(217,184,74,.5)',1,{cut:.5,cutA:ga});
  // 歩合：売上から管でつながる
  const pts=[[TX+TW/2,BY],[TX+TW/2,BY+34],[JX+TW/2,BY+34],[JX+TW/2,BY]];
  if(ga>0){path(pts,ga,TEAL,3,{glow:TEAL});dpBeads(pts,u,6,GREEN,ga*seg(u,4.2,4.8),.45)}
  dpVessel(JX,TY,TW,TH,.5*L*ga,'rgba(143,211,166,.85)',seg(u,3.2,4),{surf:GREEN,stroke:GREEN});
  // 固定給：売上とつながらない
  const fa=seg(u,6,6.8);dpVessel(GX,TY,TW,TH,.42*fa,'rgba(217,184,74,.75)',fa,{stroke:GOLD});
  if(fa>0)line(GX-26,BY-TH*.42,GX+TW+26,BY-TH*.42,GOLD,3,{a:fa,dash:[8,7]});
  const la=seg(u,.6,1.2);txt('売上',TX+TW/2,598,36,GOLD,{w:900,a:la});txt('運賃・料金の合計',TX+TW/2,638,26,INK,{w:700,a:la});
  txt('歩合（出来高）',JX+TW/2,598,34,GREEN,{w:900,a:seg(u,3.6,4.2)});txt('売上におうじて',JX+TW/2,638,26,INK,{w:700,a:seg(u,3.6,4.2)});
  txt('固定給',GX+TW/2,598,36,GOLD,{w:900,a:fa});txt('売上にかかわらず同じ額',GX+TW/2,638,26,INK,{w:700,a:fa});
  dpNote(seg(u,.8,1.4))},'warm');
cap(.4,4.6,'一日走ると、運賃・料金が、売上として積み上がっていく。');cap(4.8,9.6,'給料の決め方は、大きく2つ。売上におうじる歩合と、同じ額の固定給。');ev(.8,'tick');ev(2.2,'tick');ev(3.6,'tick');ev(4.4,'whoosh');ev(6.2,'ok');

// ---------- 3 歩合：売上 × 歩合率 ----------
scene(14,'歩合：売上 × 歩合率',TD,(u,d,t)=>{bgPlant(t);
  const TX=150,JX=890,TY=190,TW=240,TH=340,BY=TY+TH;
  const Sf=q=>q<7.8?.05+.95*ease(seg(q,.4,3)):1-.45*ease(seg(q,7.8,9.6));
  const S=Sf(u),r=dpRamp(u,[[0,.4],[4.2,.4],[6.4,.65]]),ca=seg(u,3,3.8);
  const adj=.07*ease(seg(u,10.8,11.4))-.09*ease(seg(u,12,12.8));
  dpRain(TX+TW/2,TW,160,q=>BY-TH*Sf(q),u,.3,3,10);
  dpVessel(TX,TY,TW,TH,S,'rgba(217,184,74,.5)',1,{cut:r,cutA:ca});
  const J=S*r*ca+(u>10.8?adj:0);
  dpVessel(JX,TY,TW,TH,J,'rgba(143,211,166,.85)',seg(u,3,3.8),{surf:GREEN,stroke:GREEN});
  const gy=BY-TH*S*r;
  if(ca>0){line(TX+TW,gy,JX,gy,TEAL,3,{a:ca*.8,dash:[10,8],glow:TEAL});const pts=[[TX+TW/2,BY],[TX+TW/2,BY+30],[JX+TW/2,BY+30],[JX+TW/2,BY]];path(pts,ca,TEAL,3,{a:.7});dpBeads(pts,u,6,GREEN,ca,.5);
    pill('歩合率',640,gy,TEAL,{size:30,a:ca,fill:'rgba(6,12,24,.96)',glow:TEAL})}
  const m1=win(u,4.4,7.6,.4);pill('歩合率が上がると、歩合給も上がる',640,232,TEAL,{a:m1,size:26});
  const m2=win(u,8.2,10.6,.4);pill('売上が減ると、歩合給も減る',640,232,GOLD,{a:m2,size:26});
  if(u>4.6&&u<6.6)arrow(640,gy-34,640,gy-66,TEAL,{a:.9,lw:5,h:14});
  if(u>8.4&&u<9.8)arrow(TX+TW/2,BY-TH*S-30,TX+TW/2,BY-TH*S+4,GOLD,{a:.9,lw:5,h:14});
  // 手当・控除
  const pA=seg(u,10.4,11.2);if(pA>0&&pA<1)pill('＋手当',JX+TW/2,dpL(176,BY-TH*J-34,pA*pA),GREEN,{size:30,fill:'rgba(6,12,24,.96)'});
  if(u>11.8){const p=seg(u,11.8,12.8);pill('－控除',JX+TW/2+p*340,BY-TH*J-22,RED,{size:30,a:1-p*.85,fill:'rgba(6,12,24,.96)'})}
  const la=seg(u,.6,1.2);txt('売上',TX+TW/2,574,34,GOLD,{w:900,a:la});txt('歩合給',JX+TW/2,574,34,GREEN,{w:900,a:seg(u,3,3.8)});
  const F=[['歩合給',GREEN,400],['＝',INK,520],['売上',GOLD,620],['×',INK,720],['歩合率',TEAL,850]];
  F.forEach((f,i)=>txt(f[0],f[2],648,44,f[1],{w:900,a:seg(u,.8+i*.5,1.4+i*.5)*(i<3&&u<3?0:1),glow:i%2===0?f[1]:null}));
  dpNote(seg(u,.8,1.4))},'road');
cap(.4,4.4,'歩合は、売上に、決まった割合（歩合率）を掛けて決める。歩合給は、売上×歩合率。');cap(4.6,10.6,'割合が上がれば、歩合給も上がる。売上が減れば、歩合給も減る。');cap(10.8,13.6,'実際には、手当や各種の控除が加わる。');ev(.6,'tick');ev(1.6,'tick');ev(2.6,'tick');ev(3.2,'ok');ev(4.4,'up');ev(8.2,'dn');ev(10.8,'ok');ev(12,'down');

// ---------- 4 歩合と固定給：どちらが得かは、3 つで決まる（見せ場） ----------
const DP_SV=[.8,1.1,.6,1.3,.9,1.2];
scene(16,'歩合と固定給：どちらが得かは決まり方しだい',TD,(u,d,t)=>{bgPlant(t);
  const BY=640,H0=270,X0=110,DX=165,CW=95;
  const r=dpRamp(u,[[0,.5],[9.2,.5],[10.2,.7],[13.4,.7],[14.2,.5]]);
  const F=dpRamp(u,[[0,.5],[10.8,.5],[11.8,.8],[13.4,.8],[14.2,.4]]);
  const K=dpRamp(u,[[0,1],[12.2,1],[13,.75],[13.4,.75],[14.2,1]]);
  const sl=ease(seg(u,14.4,15.6)),ga=seg(u,2.6,3.6),fy=BY-F*H0;
  line(X0-30,BY,X0+5*DX+CW+30,BY,DIM,3,{a:seg(u,.2,.8)});
  // 床（固定給）
  const fl=seg(u,4.4,5.8)*(1-seg(u,14.2,14.8));
  DP_SV.forEach((s,i)=>{const cx=X0+i*DX,g=out(seg(u,.5+i*.25,1.6+i*.25)),hs=s*K*H0*g,hg=r*hs*ga,lift=F*H0*sl;
    rr(cx,BY-hs,CW,hs,8,{fill:'rgba(217,184,74,.26)',stroke:GOLD,lw:2.5,dash:[8,6],a:1-.65*sl});
    if(sl>0)rr(cx,BY-F*H0*sl,CW,F*H0*sl,6,{fill:'rgba(217,184,74,.9)'});
    if(hg>1)rr(cx,BY-hg-lift,CW,hg,8,{fill:'rgba(143,211,166,.92)'});
    txt((i+1)+'か月目',cx+CW/2,BY+30,24,DIM,{w:700,a:seg(u,.8,1.4)})});
  if(fl>0){line(X0-30,fy,X0-30+(5*DX+CW+60)*seg(u,4.4,5.8),fy,GOLD,5,{glow:GOLD,dash:[14,9],a:1-seg(u,14.2,14.8)});
    txt('固定給',1160,fy-26,34,GOLD,{w:900,a:fl});txt('同じ額',1160,fy+14,28,GOLD,{w:900,a:fl})}
  txt('歩合：売上におうじて上がり下がり',640,200,32,GREEN,{w:900,a:seg(u,2.6,3.4)*(1-seg(u,8.4,8.8))});
  // 月 4（売上が多い）と月 3（売上が少ない）
  const p4=win(u,6,7.6,.3),p3=win(u,7.6,8.8,.3),c4=X0+3*DX+CW/2,c3=X0+2*DX+CW/2;
  if(p4>0){ring(c4,BY-DP_SV[3]*H0-10,58,GOLD,p4*.9,4);txt('売上が多くても',1160,fy+70,26,GOLD2,{w:900,a:p4});txt('増えない',1160,fy+104,30,GOLD2,{w:900,a:p4})}
  if(p3>0){ring(c3,BY-DP_SV[2]*H0-10,58,TEAL,p3*.9,4);txt('売上が少なくても',1160,fy+70,26,GOLD2,{w:900,a:p3});txt('安定',1160,fy+104,30,GOLD2,{w:900,a:p3})}
  // 3 つの要素と、どちらが上か
  const act=u>9&&u<10.6?1:u>10.6&&u<12?2:u>12&&u<13.4?0:-1,va=seg(u,8.8,9.4)*(1-seg(u,14,14.4));
  [['売上',380,0],['歩合率',640,1],['固定給の額',950,2]].forEach(e=>{const w=tw(e[0],30,900)+40,on=act===e[2];rr(e[1]-w/2,172,w,52,26,{fill:on?'rgba(60,76,104,.98)':'rgba(6,12,24,.8)',stroke:on?TEAL:'rgba(147,160,181,.45)',lw:on?3.5:2,a:va,glow:on?TEAL:null,blur:16});txt(e[0],e[1],199,30,on?TEAL:DIM,{w:900,a:va})});
  DP_SV.forEach((s,i)=>{const cx=X0+i*DX+CW/2,up=r*s*K>F;pill(up?'歩合が上':'固定が上',cx,262,up?GREEN:GOLD,{size:26,a:va})});
  // 組み合わせ
  const ca=seg(u,14.8,15.6);txt('固定給＋歩合',640,200,40,GOLD2,{w:900,a:ca,glow:GOLD});txt('2つを組み合わせる会社もある',640,248,28,INK,{w:700,a:ca});
  dpNote(seg(u,.8,1.4))},'tense');
cap(.4,5.4,'歩合は、売上が多い月に給料が上がり、少ない月には下がる。');cap(5.6,9,'固定給は、安定している。でも、売上が多くても増えない。');cap(9.2,15.8,'どちらが得かは、売上と歩合率と固定給の額で決まる。2つを組み合わせる会社もある。');ev(.8,'tick');ev(4.6,'whoosh');ev(6.4,'tick');ev(9,'ok');ev(9.6,'tick');ev(11.2,'tick');ev(12.4,'tick');ev(14.6,'up');

// ---------- 5 数字は 3 種類：札で見分け、混ぜない ----------
scene(9,'この章の数字は、3種類ある',TD,(u,d,t)=>{bgPlant(t);
  const K=[['体験記の金額','筆者の体験での一例',GOLD,0],['公的統計の数字','調査名・年・条件つき',TEAL,0],['説明用の例','学習用の架空の例',DP_P,1]];
  K.forEach((k,i)=>{const px=70+i*400,cx=px+170,a=out(seg(u,.3+i*.3,1+i*.3));
    txt(k[0],cx,214,36,k[2],{w:900,a});txt(k[1],cx,262,26,INK,{w:700,a});
    rr(px,380,340,150,16,{fill:'rgba(8,16,30,.9)',stroke:k[2],lw:3,dash:k[3]?[10,8]:null,a,glow:k[2],blur:12});
    const s0=1.6+i*1.1,p=seg(u,s0,s0+.7);let ty=dpL(310,490,out(p)),tx=cx;
    if(i===0&&u>5){const a1=ease(seg(u,5,5.7)),a2=ease(seg(u,5.7,6.4)),a3=ease(seg(u,6.9,7.6));tx=dpL(cx,440,a2*(1-a3));ty=dpL(490,400,a1*(1-a3))}
    if(p>0)dpCoin(tx,ty,36,k[2],seg(p,0,.2),k[3]);
    if(p>.9&&u<s0+1.4)ring(cx,490,50+(u-s0-.7)*60,k[2],1-seg(u,s0+.7,s0+1.4))});
  const bl=win(u,6.2,7.4,.15);if(bl>0){txt('✕',455,420,70,RED,{w:900,a:bl,glow:RED})}
  txt('混ぜずに見る',640,600,44,INK,{w:900,a:seg(u,5.2,6),glow:GOLD});
  pill('転職や副業を勧めるものではなく、あなたの収入の予想でもありません',640,660,GOLD2,{a:seg(u,7.4,8.2),size:27})},'cool');
cap(.4,5,'出てくる数字は、3種類ある。体験記の金額と、公的統計の数字、そして説明用の例だ。');cap(5.2,8.8,'どれも、転職や副業を勧めるものではない。あなたの収入の予想でもない。');ev(1.9,'tick');ev(3,'tick');ev(4.1,'tick');ev(6.2,'no');ev(7.4,'ok');

// ---------- 6 体験記：金額の一例 ----------
scene(10,'体験記：金額の一例',TDX,(u,d,t)=>{bgPlant(t);
  const U=42,B0=500;
  pill('筆者の体験での一例',640,200,GOLD2,{a:seg(u,.2,.8),size:30});
  [[330,'出来高制（歩合）',GOLD],[950,'固定給',INK]].forEach((e,i)=>{const cx=e[0],ea=out(seg(u,.4+i*2.8,1.1+i*2.8));
    if(i===0)for(let j=0;j<5;j++){const a=out(seg(u,1+j*.45,1.5+j*.45));if(a>0)rr(cx-100,B0-(j+1)*U+(1-a)*30,200,U-4,6,{fill:GOLD,a,glow:GOLD,blur:8});}
    if(i===1){for(let j=0;j<2;j++){const a=out(seg(u,3.8+j*.45,4.3+j*.45));if(a>0)rr(cx-100,B0-(j+1)*U+(1-a)*30,200,U-4,6,{fill:'#c9cdd6',a})}
      const a=out(seg(u,4.7,5.2));if(a>0)rr(cx-100,B0-2*U-U*.8+(1-a)*30,200,U*.8-4,6,{fill:'#c9cdd6',a});
      const g=out(seg(u,5.6,6.2));if(g>0)rr(cx-100,B0-3*U-U*.8-4,200,U-4,6,{stroke:INK,lw:3,dash:[9,7],a:g})}
    rr(cx-140,B0,280,130,12,{fill:'rgba(8,16,30,.96)',stroke:e[2],lw:3,a:ea,glow:e[2],blur:12});line(cx-140,B0,cx,B0+56,e[2],3,{a:ea});line(cx+140,B0,cx,B0+56,e[2],3,{a:ea});
    txt(e[1],cx,B0+96,32,e[2],{w:900,a:ea})});
  txt('月50万円ほど',330,262,48,GOLD,{w:900,a:seg(u,2.8,3.4),glow:GOLD});
  txt('月28万円＋αほど',950,262,42,INK,{w:900,a:seg(u,6,6.6)});
  pill('筆者個人の体験で、一般的な相場や統計ではありません',640,678,GOLD2,{a:seg(u,7.4,8.2),size:26})},'warm');
cap(.5,5.2,'筆者の体験での、一例。出来高制では、月50万円ほどになることがあった。');cap(5.4,9.8,'固定給の場合は、その分安く、月28万円＋αほどだった。');ev(1.2,'tick');ev(1.65,'tick');ev(2.1,'tick');ev(2.55,'tick');ev(3,'ok');ev(4,'tick');ev(4.5,'tick');ev(4.9,'tick');ev(6,'tick');

// ---------- 7 公的統計：月間給与×12＋年間賞与＝年間推計額 ----------
scene(15,'公的統計：タクシー運転者と全産業労働者',TDS,(u,d,t)=>{bgPlant(t);
  const BY=692,SK=.06,CX=[400,830],CW=150,dim=1-.92*seg(u,11,11.8);
  const cols=[{c:GOLD,fill:'rgba(217,184,74,.88)',bf:'rgba(239,221,154,.95)',name:'● タクシー運転者',age:'平均年齢 56.8歳',hr:'月間労働時間 192時間',m:359.2,ms:'359.2',b:197.8,bs:'197.8',tot:'4,508.2'},
    {c:DP_P,fill:'rgba(143,180,245,.88)',bf:'rgba(190,212,250,.95)',name:'● 全産業労働者',age:'平均年齢 44.4歳',hr:'月間労働時間 173時間',m:370.5,ms:'370.5',b:1009.6,bs:'1,009.6',tot:'5,455.6'}];
  const ia=win(u,.2,3.6,.4);
  if(ia>0){rr(140,290,1000,200,18,{fill:'rgba(8,16,30,.94)',stroke:TEAL,lw:3,a:ia,glow:TEAL,blur:14});
    txt('令和7年賃金構造基本統計調査。6月分の賃金',640,338,34,TEAL,{w:900,a:ia});txt('（年間賞与は、前年1年間の合計）',640,384,28,INK,{w:700,a:ia});
    txt('厚生労働省の調査を、業界団体が令和8年5月にまとめた資料',640,438,28,DIM,{w:700,a:ia})}
  cols.forEach((c,i)=>{const cx=CX[i],x0=cx-CW/2,hm=c.m*SK,ha=seg(u,3.4,4.2)*dim;
    txt(c.name,cx,190,32,c.c,{w:900,a:ha});txt(c.age,cx,224,26,INK,{w:700,a:ha});txt(c.hr,cx,254,26,INK,{w:700,a:ha});
    for(let k=0;k<12;k++){const a=out(seg(u,4.2+k*.22,4.6+k*.22));if(a>0)rr(x0,BY-(k+1)*hm+1.5-(1-a)*20,CW,hm-3,4,{fill:c.fill,a:a*dim})}
    const bh=c.b*SK,top=BY-12*hm-bh,ab=out(seg(u,7.2,8));
    if(ab>0)rr(x0,top-(1-ab)*24,CW,bh-2,5,{fill:c.bf,stroke:c.c,lw:3,a:ab*dim});
    const ba=seg(u,6.6,7.2)*dim;line(x0-10,BY,x0-10,BY-12*hm,c.c,3,{a:ba});
    txt('月間給与',x0-26,BY-6*hm-16,26,c.c,{al:'right',w:900,a:ba});txt(c.ms+'千円 ×12',x0-26,BY-6*hm+18,28,INK,{al:'right',w:900,a:ba});
    const la=seg(u,8,8.8)*dim;txt('年間賞与',x0+CW+16,top+bh/2-14,26,c.c,{al:'left',w:900,a:la});txt(c.bs+'千円',x0+CW+16,top+bh/2+18,28,INK,{al:'left',w:900,a:la});
    const ta=seg(u,9,9.8)*dim;txt('年間推計額',cx,top-84,26,c.c,{w:900,a:ta});txt(c.tot+'千円',cx,top-48,38,c.c,{w:900,a:ta,glow:c.c})});
  const ba=seg(u,11,11.8);
  if(ba>0){rr(190,280,900,270,18,{fill:'rgba(8,16,30,.96)',stroke:GOLD2,lw:3,a:ba,glow:GOLD2,blur:16});
    txt('集団の平均',640,336,46,GOLD2,{w:900,a:ba});txt('ハイヤーだけの数字でも、歩合か固定かの内訳でもない',640,404,30,INK,{w:700,a:seg(u,11.6,12.4)});
    txt('体験記の金額とは条件が違い、直接は比べられない',640,462,30,INK,{w:700,a:seg(u,13,13.8)})}},'cool');
cap(.4,3.4,'公的統計（令和7年賃金構造基本統計調査）の、全国の平均だ。');cap(4,10.4,'月間給与は、タクシー運転者359.2千円、全産業労働者370.5千円。');cap(11,14.6,'ただし集団の平均で、ハイヤーだけの数字でも、歩合か固定かの内訳でもない。');ev(1,'tick');for(let k=0;k<6;k++)ev(4.4+k*.44,'tick');ev(7.4,'ok');ev(9,'blip');ev(11.2,'ok');

// ---------- 8 事故の費用と、賃金の決まり ----------
scene(13,'事故の費用と、賃金の決まり',TDL,(u,d,t)=>{bgPlant(t);
  const A=win(u,0,4.6,.4),B=win(u,4.4,8.8,.4),C=win(u,8.6,11.8,.4),D=seg(u,11.6,12.2);
  // A 天引き
  if(A>0){txt('体験記：事故があると',640,200,34,GOLD2,{w:900,a:A});
    const bx=360,by=580,gh=110,ch=44,mv=ease(seg(u,2.4,3.8)),hl=seg(u,1.2,1.8);
    rr(bx-130,by-80,260,80,10,{fill:'rgba(147,160,181,.6)',a:A});txt('賃金',bx,by-40,32,INK,{w:900,a:A});
    rr(bx-130,by-80-gh+ch,260,gh-ch,10,{fill:'rgba(143,211,166,.7)',a:A});txt('歩合',bx,by-80-(gh-ch)/2,32,INK,{w:900,a:A});
    if(mv>.03)rr(bx-130,by-80-gh,260,ch,10,{stroke:RED,lw:2.5,dash:[8,6],a:A*.8});
    const cx2=bx+480*mv,cy2=by-80-gh+130*mv;
    rr(cx2-130,cy2,260,ch,10,{fill:mix('#6aa683','#6b2f30',Math.max(hl,mv)),stroke:RED,lw:3,a:A*seg(u,.6,1),glow:hl>0?RED:null,blur:12});
    txt('事故の費用　？',cx2,cy2+ch/2+1,26,INK,{w:900,a:A*hl});
    txt('天引き',840,420,68,RED,{w:900,a:A*seg(u,3.4,4),glow:RED});
    txt('法律に反していたかは、この講座では判断しません',640,658,28,DIM,{w:700,a:A*seg(u,3.6,4.2)})}
  // B 第24条
  if(B>0){txt('第24条　賃金の全額払い',640,200,36,BLUE,{w:900,a:B});
    rr(520,262,240,54,10,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,a:B,glow:BLUE});txt('原則：全額',640,290,32,INK,{w:900,a:B});
    rr(520,316,20,150,4,{fill:BLUE,a:B*.8});rr(740,316,20,150,4,{fill:BLUE,a:B*.8});
    const p=seg(u,5,7.6),bx=dpL(200,1080,ease(p));
    line(160,440,1120,440,'rgba(147,160,181,.35)',3,{a:B,dash:[8,8]});
    rr(bx-55,380,110,60,8,{fill:'rgba(147,160,181,.65)',a:B});rr(bx-55,360,110,22,6,{fill:'rgba(143,211,166,.75)',a:B});
    txt('例外',640,512,30,TEAL,{w:900,a:B*seg(u,6.4,7)});
    pill('税金・社会保険料',400,572,TEAL,{size:28,a:B*seg(u,6.6,7.2)});pill('労使協定で認められたものなど',860,572,TEAL,{size:28,a:B*seg(u,7.2,7.8)});
    arrow(520,456,440,540,TEAL,{a:B*seg(u,6.6,7.2),lw:3});arrow(760,456,830,540,TEAL,{a:B*seg(u,7.2,7.8),lw:3})}
  // C 第16条
  if(C>0){txt('第16条　賠償予定の禁止',640,200,36,TEAL,{w:900,a:C});
    rr(320,250,640,230,14,{fill:'rgba(243,234,210,.1)',stroke:TEAL,lw:3,a:C});
    txt('違約金を決めたり、',640,306,32,INK,{w:700,a:C*seg(u,9,9.6)});txt('損害賠償の額を、あらかじめ決めたりする契約',640,360,28,INK,{w:700,a:C*seg(u,9.4,10)});
    const sp=seg(u,10.2,10.6);if(sp>0){x.save();x.globalAlpha=C*sp;x.translate(840,430);x.rotate(-.22);x.scale(2-sp,2-sp);txt('禁止',0,0,86,RED,{w:900,glow:RED});rr(-92,-52,184,104,10,{stroke:RED,lw:6});x.restore()}}
  // D どちらとも関わる
  if(D>0){const e=D;
    rr(150,300,300,90,16,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,a:e});txt('第24条',300,345,38,BLUE,{w:900,a:e});
    rr(830,300,300,90,16,{fill:'rgba(8,16,30,.95)',stroke:TEAL,lw:3,a:e});txt('第16条',980,345,38,TEAL,{w:900,a:e});
    line(450,345,540,345,RED,4,{a:e,dash:[8,7],glow:RED});line(740,345,830,345,RED,4,{a:e,dash:[8,7],glow:RED});
    rr(540,300,200,90,16,{fill:'rgba(240,117,106,.18)',stroke:RED,lw:3.5,a:e,glow:RED});txt('事故の費用',640,333,28,RED,{w:900,a:e});txt('の天引き',640,365,28,RED,{w:900,a:e});
    pill('どちらとも関わるため、一般に、法律上の論点になりえる',640,520,GOLD,{a:seg(u,12,12.6),size:30})}},'tense');
cap(.4,4.6,'筆者の勤務では、事故があると、給料から天引きがあった。法律上どうかは、ここでは判断しない。');cap(4.8,10.4,'賃金は、原則として全額を払う。賠償の額を、あらかじめ決める契約は禁止だ。');cap(10.6,12.9,'事故の費用の天引きは、この2つと関わる。一般に、法律上の論点になりえる。');ev(2.4,'tick');ev(3.4,'thud');ev(5,'whoosh');ev(6.6,'tick');ev(7.2,'tick');ev(10.2,'thud');ev(12,'ok');

// ---------- 9 一般論：3 つの手がかり ----------
scene(14,'一般論：3つの手がかり',TDL,(u,d,t)=>{bgPlant(t);
  const A=win(u,.2,4.8,.4),B=win(u,4.6,9.6,.4),C=win(u,9.4,14,.4);
  [['厚生労働省のＱ＆Ａ',260,A,BLUE],['最高裁判所の判決',640,B,TEAL],['別の話：懲戒の減給',1020,C,GOLD]].forEach(e=>dpTab(e[0],e[1],196,e[2]>.5,seg(u,.2,.8),e[3]));
  // A
  if(A>0){const a=A;txt('✓',330,292,52,GREEN,{w:900,a:a*seg(u,.8,1.4)});
    txt('故意や過失で損害が生じたとき、',690,282,30,INK,{w:700,a:a*seg(u,.8,1.4)});txt('賠償の責任が生じることはある',690,322,30,INK,{w:700,a:a*seg(u,.8,1.4)});
    const jx=250,jy=480;rr(jx-50,jy-50,100,100,12,{fill:'rgba(143,211,166,.4)',stroke:GREEN,lw:3,a});txt('賃金',jx,jy,28,INK,{w:900,a});
    const p=ease(seg(u,2,3));arrow(jx+60,jy,jx+60+(380)*p,jy,RED,{a:a*seg(u,2,2.4),lw:5,h:16});
    rr(720,jy-70,26,140,6,{fill:RED,a:a*seg(u,2.9,3.3),glow:RED});txt('✕',733,jy,36,INK,{w:900,a:a*seg(u,3,3.4)});
    txt('一方的に賃金から差し引くことは、',490,580,30,RED,{w:900,a:a*seg(u,3,3.6)});txt('原則として許されない',490,626,34,RED,{w:900,a:a*seg(u,3,3.6)})}
  // B
  if(B>0){const a=B,u2=u-4.6;
    [['同意が自由な意思に基づく',310,seg(u2,1.2,1.8)],['客観的に合理的な理由がある',400,seg(u2,2.4,3)]].forEach((l,i)=>{const op=l[2];if(i===0||true){lockIcon(330,l[1]-8,52,op>.5?GREEN:RED,a);txt(l[0],380,l[1],30,INK,{al:'left',w:700,a:a*seg(u2,.4+i*.5,1+i*.5)});if(op>.5)check(860,l[1],34,GREEN,a*op)}});
    const dp=seg(u2,3.2,3.8);txt('合意による相殺が許される',640,478,36,GREEN,{w:900,a:a*dp,glow:GREEN});txt('この2つがそろったときに限る',640,520,30,INK,{w:700,a:a*dp});
    const sb=ease(seg(u2,3.6,4.6));rr(260,572,760,34,8,{fill:'rgba(143,211,166,.5)',a:a*seg(u2,3.4,3.8)});rr(260,572,760*dpL(1,.35,sb),34,8,{fill:GREEN,a:a*seg(u2,3.4,3.8)});
    txt('別の判決：請求できる賠償の範囲は、信義則で制限されることがある',640,640,26,INK,{w:700,a:a*seg(u2,3.8,4.4)})}
  // C
  if(C>0){const a=C,u3=u-9.4;
    txt('1回につき',350,300,30,GOLD2,{w:900,a:a*seg(u3,.4,1)});rr(250,330,200,80,10,{fill:'rgba(217,184,74,.3)',stroke:GOLD,lw:3,a:a*seg(u3,.4,1)});txt('平均賃金の1日分',350,370,24,INK,{w:900,a:a*seg(u3,.4,1)});
    const h=ease(seg(u3,1.2,2));rr(250,330,200*.5*h,80,10,{fill:'rgba(240,117,106,.55)',a:a*h});txt('半額まで',350,440,34,RED,{w:900,a:a*seg(u3,1.6,2.2)});
    txt('総額は',830,300,30,GOLD2,{w:900,a:a*seg(u3,2.2,2.8)});
    for(let k=0;k<10;k++){const ca=seg(u3,2.2+k*.05,2.8+k*.05);rr(560+k*54,330,48,80,6,{fill:k===0?'rgba(240,117,106,.7)':'rgba(217,184,74,.22)',stroke:k===0?RED:GOLD,lw:2.5,a:a*ca})}
    txt('1賃金支払期間の賃金総額の',830,440,26,INK,{w:700,a:a*seg(u3,2.6,3.2)});txt('10分の1まで',830,478,34,RED,{w:900,a:a*seg(u3,3,3.6)});
    txt('事故の費用の天引きと、懲戒の減給は、別の話',640,580,32,GOLD2,{w:900,a:a*seg(u3,3.6,4.2),glow:GOLD});
    txt('個別のケースが適法かどうかは、この講座では判断しません',640,632,26,DIM,{w:700,a:a*seg(u3,4,4.6)})}},'cool');
cap(.4,4.4,'厚生労働省は、損害の賠償責任は生じうると説明する。');cap(4.6,9.2,'一方的な天引きは、原則許されない。最高裁は、合意による相殺に厳しい条件を示した。');cap(9.4,13.6,'懲戒の減給には上限がある。事故の費用の天引きとは、別の話だ。');ev(.8,'tick');ev(3,'no');ev(5.8,'tick');ev(7,'ok');ev(8.4,'ok');ev(10.6,'tick');ev(12,'tick');ev(13,'ok');

// ---------- 10 つまずきやすい点 ----------
scene(9,'つまずきやすい点',['まとめ',GOLD],(u,d,t)=>{bgPlant(t);
  const P=[['1　歩合率が高くても','得とは限らない',GOLD,60],['2　統計と体験記は','同じ条件で比べない',TEAL,450],['3　例の数字は、実際の','賃金ではない',DP_P,840]];
  P.forEach((p,i)=>{const a=out(seg(u,.4+i*2.4,1.1+i*2.4)),cx=p[3]+190;card(p[3],170,380,430,p[2],a,0);txt(p[0],cx,214,30,p[2],{w:900,a});txt(p[1],cx,254,30,p[2],{w:900,a});line(p[3]+30,284,p[3]+350,284,p[2],2,{a:a*.5});
    const s=seg(u,1+i*2.4,2+i*2.4);
    if(i===0){const k=out(s),bite=ease(seg(u,2.4,3.2)),gA=150*k,fA=16*k,gB=95*k,fB=45*k;
      rr(cx-110,460-gA,80,gA,6,{fill:GREEN,a});rr(cx-110,460-gA-fA,80,fA,4,{fill:GOLD,a});rr(cx-110,460-gA-fA,80,50*bite,4,{fill:'rgba(240,117,106,.45)',stroke:RED,lw:2.5,a:a*bite});
      rr(cx+30,460-gB,80,gB,6,{fill:GREEN,a});rr(cx+30,460-gB-fB,80,fB,4,{fill:GOLD,a});
      txt('A',cx-70,490,30,INK,{w:900,a});txt('B',cx+70,490,30,INK,{w:900,a});
      txt('固定給が低かったり、',cx,524,26,INK,{w:700,a:a*seg(u,3,3.6)});txt('費用の負担があったりするから',cx,558,26,INK,{w:700,a:a*seg(u,3,3.6)})}
    if(i===1){const e=ease(seg(u,3.6,4.4));rr(cx-120,430-120*out(s),70,120*out(s),6,{fill:GOLD,a});rr(cx+50,430-90*out(s),70,90*out(s),6,{fill:DP_P,a});
      txt('≠',cx,400,70,RED,{w:900,a:a*e,glow:RED});
      txt('統計は集団の平均。',cx,524,26,INK,{w:700,a:a*seg(u,5.4,6)});txt('体験記は、筆者個人の一例',cx,558,26,INK,{w:700,a:a*seg(u,5.4,6)})}
    if(i===2){const q=seg(u,6.2,6.8);rr(cx-120,350,240,150,12,{fill:'rgba(8,16,30,.9)',stroke:DP_P,lw:3,dash:[10,8],a});line(cx-120,350,cx,430,DP_P,3,{a});line(cx+120,350,cx,430,DP_P,3,{a});
      if(q>0){x.save();x.globalAlpha=a*q;x.translate(cx,420);x.rotate(-.2);x.scale(2-q,2-q);txt('例',0,0,80,RED,{w:900,glow:RED});circ(0,0,52,RED,{stroke:1,lw:5});x.restore()}}
  });
  pill('困ったときは、勤務先の書面を持って、労働基準監督署などの窓口へ',640,650,GOLD2,{a:seg(u,7,7.8),size:26});dpNote(seg(u,.8,1.4))},'bright');
cap(.4,8.6,'歩合率が高い会社が得とは限らない。統計と体験記は比べない。例の数字は、実際の賃金ではない。');ev(.8,'tick');ev(3.2,'tick');ev(5.6,'tick');ev(6.4,'thud');ev(7,'ok');

// ---------- 11 しめ ----------
scene(7,'',TD,(u,d,t)=>{endcard(u,t,'ドライバーの収入の仕組み','歩合と固定給を、式と例で読む')},'bright');
cap(.8,6.4,'式を知って、数字の条件を読む。それが、収入を考える第一歩だ。');ev(2,'big');
