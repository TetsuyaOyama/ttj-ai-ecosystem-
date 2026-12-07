const TAG1=['なぜ錆びにくいのか',TEAL],TAGR=['鉄は錆びる',RED],TAGM=['不動態皮膜',TEAL],TAGW=['錆びにくい と 錆びない',GOLD],TAGC=['膜が負ける条件',RED];
const SF_STEEL='#39445c',SF_EDGE='#8793a8',SF_RUST='#b4532a',SF_BG='#0a1526',SF_O='#7FA8F5';
function sf_slab(px,py,w,h,a=1){rr(px,py,w,h,8,{fill:SF_STEEL,stroke:SF_EDGE,lw:2.5,a})}
function sf_film(px,py,w,a=1,k=1,hl=0){const ww=w*k;if(ww<=0)return;rr(px,py,ww,6,3,{fill:TEAL,a,glow:hl>0?TEAL:null,blur:10+hl*10})}
function sf_o(px,py,a=1,r=9){circ(px,py,r,SF_O,{a});txt('O',px,py+1,r+2,SF_BG,{w:900,a})}
function sf_bump(cx,cy,r,k,a=1){if(k<=0)return;circ(cx,cy,r*k,SF_RUST,{a:a*.9});circ(cx-r*k*.2,cy-r*k*.15,r*k*.55,'#d2682f',{a:a*.85})}
function sf_atoms(px,py,cols,rows,sp,crEvery,a=1){for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const cr=(j===0)&&(i%crEvery===1);circ(px+i*sp,py+j*sp,16,cr?TEAL:'#6a7690',{a:a*(cr?.95:.8)});circ(px+i*sp,py+j*sp,16,cr?'#bff3f4':'#98a4bb',{stroke:1,lw:1.5,a:a*.7})}}

function sf_atom(px,py,r,col,sym,a=1){if(a<=0)return;circ(px,py,r,col,{a});circ(px,py,r,'rgba(255,255,255,.4)',{stroke:1,lw:1.5,a});if(sym)txt(sym,px,py+1,Math.round(r*.9),'#0a1526',{w:900,a})}
function sf_leg(items,px,py,a=1,gap=120){items.forEach((it,i)=>{sf_atom(px+i*gap,py,13,it[0],it[1],a);txt(it[2],px+i*gap+22,py,16,INK,{al:'left',w:700,a})})}
const SF_FE='#9AA3B2';

// 1 題
scene(6,'',TAG1,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  sf_slab(250,470,780,110,a*.9);sf_film(250,462,780,a,seg(u,1,3),.5+.5*Math.sin(t*3));
  for(let i=0;i<9;i++){const p=((t*.12+rnd(i))%1);sf_o(290+i*90,300+p*150,a*(1-p)*.8,8)}
  title('なぜ錆びにくいのか','目に見えない膜が、自分で直る',a,{y:200,size:80,k:'ステンレス鋼の部屋 第 1 章'})},'cool');
cap(.8,5.6,'ステンレス鋼は、なぜ錆びにくいのか。その理由は、目に見えない膜にある。');ev(.6,'ding');

// 2 鉄は錆びる
scene(11,'鉄は、そのままでは錆びる',TAGR,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,1);sf_slab(190,360,900,140,a0);txt('鉄',640,440,38,DIM,{w:900,a:a0});
  pill('空気や水の中の酸素',640,130,SF_O,{a:seg(u,.5,1.2),size:20});
  for(let i=0;i<14;i++){const px=215+rnd(i)*850,p=((t*.14+rnd(i+2))%1),py=170+p*172;sf_o(px,py,a0*seg(u,.8,1.6)*(1-p*p*.6),9)}
  for(let i=0;i<9;i++){const k=ease(seg(u,2+i*.55,5+i*.55));sf_bump(235+i*100+rnd(i+11)*30,360,30+rnd(i+4)*14,k)}
  banner('赤い錆が、広がっていく',RED,seg(u,7,8),575,32)},'tense');
cap(.5,5.2,'鉄は、空気や水の中の酸素にふれると、赤い錆が出る。');cap(5.5,10.6,'錆は、表面から広がっていく。ステンレス鋼は、なぜ錆びにくいのか。');ev(2.2,'tick');ev(5,'tick');ev(7,'no');

// 3 クロムを 10.5％以上
scene(13,'クロムを 10.5％以上まぜる',TAGM,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,.9),cols=10,rows=7,sp=50,ox=100,oy=190;
  txt('鉄の中に、クロムをまぜる',ox+9*sp/2,130,24,INK,{w:900,a:a0});
  const crSet=[[1,0],[4,0],[7,0],[2,2],[6,2],[9,2],[0,4],[4,4],[8,4],[3,6],[7,6],[5,3]];
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const idx=crSet.findIndex(c=>c[0]===i&&c[1]===j),on=idx>=0?seg(u,1.6+idx*.35,2.2+idx*.35):0;
    circ(ox+i*sp,oy+j*sp,17,mix('#6a7690',TEAL,on),{a:a0*.9});circ(ox+i*sp,oy+j*sp,17,mix('#98a4bb','#bff3f4',on),{stroke:1,lw:1.5,a:a0*.7})}
  circ(110,520,10,'#6a7690',{a:seg(u,.6,1.2)});txt('鉄',130,520,18,INK,{al:'left',w:700,a:seg(u,.6,1.2)});circ(220,520,10,TEAL,{a:seg(u,.6,1.2)});txt('クロム',240,520,18,TEAL,{al:'left',w:700,a:seg(u,.6,1.2)});
  const a1=out(seg(u,4,4.8));card(660,150,570,340,GOLD,a1,0);
  txt('ステンレス鋼とは',690,190,24,GOLD,{al:'left',w:900,a:a1});txt('（JIS の用語の定義）',930,190,16,DIM,{al:'left',w:700,a:a1});
  txt('鉄が主成分の、合金鋼',690,235,21,INK,{al:'left',w:700,a:a1});
  const bx=700,bw=440,by=300,k=seg(u,5.2,6.6);
  rr(bx,by,bw,36,6,{fill:'rgba(147,160,181,.35)',a:a1});rr(bx,by,bw*.105*k,36,6,{fill:TEAL,glow:TEAL,a:a1});rr(bx+bw*.105,by,Math.max(3,bw*.012)*k,36,2,{fill:GOLD,a:a1*k});
  txt('鉄',bx+bw-10,by+18,17,DIM,{al:'right',w:700,a:a1});
  const a2=seg(u,6.6,7.4);line(bx+bw*.0525,by+36,bx+bw*.0525,by+60,TEAL,2,{a:a2});txt('クロム 10.5％以上',bx,by+78,24,TEAL,{al:'left',w:900,a:a2});
  const a3=seg(u,8.2,9);line(bx+bw*.111,by,bx+bw*.111,by-22,GOLD,2,{a:a3});txt('炭素 1.2％以下',bx,by-34,20,GOLD,{al:'left',w:900,a:a3});
  txt('棒の長さは、割合に合わせた絵',bx,by+128,15,DIM,{al:'left',w:700,a:a2});
  pill('クロムが、表面を守るもとになる',640,590,TEAL,{a:seg(u,10.4,11.2),size:20});
  txt('数字は説明用のイメージ',1244,628,14,DIM,{al:'right',w:700,a:seg(u,1,1.6)})},'cool');
cap(.5,5.6,'鉄にクロムをまぜた合金。ステンレス鋼は、クロムが 10.5％以上。');cap(5.9,12.2,'炭素は 1.2％以下。クロムが、表面を守るもとになる。');ev(2,'tick');ev(5.2,'up');ev(8.2,'tick');

// 4 目に見えない膜
scene(13,'表面に、目に見えない膜ができる',TAGM,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.3,.9),sx=300,sy=380,sw=680;
  sf_slab(sx,sy,sw,190,a0);sf_atoms(sx+34,sy+26,15,4,45,3,a0);
  // 膜
  const k=seg(u,3.6,9);sf_film(sx,sy-8,sw,a0,k,.5+.5*Math.sin(t*4));
  if(k>0){const hx=sx+sw*k;if(k<1)circ(hx,sy-5,10,'#fff',{a:.7,glow:TEAL})}
  for(let i=0;i<10;i++){const px=sx+34+i*66,p=((t*.2+rnd(i))%1),py=170+p*(sy-20-170);const dim=(px-sx)/sw<k?1-seg(p,.6,.95):1;sf_o(px,py,a0*seg(u,1,1.8)*dim,9)}
  // 拡大の説明
  txt('ふつうの大きさで見ると',160,190,17,DIM,{w:700,a:seg(u,.5,1.2)});
  sf_slab(70,230,180,34,seg(u,.5,1.2));ring(200,247,38,TEAL,seg(u,.8,1.6)*(.6+.4*Math.sin(u*5)));
  arrow(205,290,285,372,TEAL,{a:seg(u,1,1.8),lw:3});txt('拡大',160,320,20,TEAL,{w:900,a:seg(u,1.2,1.8)});
  // 凡例
  const la=seg(u,.8,1.4);circ(1030,420,10,'#6a7690',{a:la});txt('鉄',1052,420,17,INK,{al:'left',w:700,a:la});circ(1030,460,10,TEAL,{a:la});txt('クロム',1052,460,17,TEAL,{al:'left',w:700,a:la});sf_o(1030,500,la,10);txt('酸素',1052,500,17,SF_O,{al:'left',w:700,a:la});
  txt('クロムが酸素と結びつく',640,130,24,INK,{w:900,a:seg(u,2,2.8)});
  pill('不動態皮膜：数ナノメートルほど（代表値）',640,612,TEAL,{a:seg(u,8.6,9.4),size:21});
  txt('目に見えない、ごく薄い酸化物の膜',640,650,18,GOLD2,{w:700,a:seg(u,9.8,10.6)});
  txt('絵は、膜を厚く描いています',1244,690,13,DIM,{al:'right',w:700,a:seg(u,9,9.6)})},'deep');
cap(.5,4.6,'クロムが、空気や水の中の酸素と結びつく。');cap(4.8,9.6,'表面に、ごく薄い酸化物の膜ができる。これが不動態皮膜。');cap(9.8,12.6,'数ナノメートルほど。目には見えない。');ev(3.6,'whoosh');ev(8.6,'ok');

// 5 塗装との違い
scene(16,'傷がついたら、どうなる？',TAGM,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,.9);
  card(40,100,590,500,GOLD,A,0);card(650,100,590,500,TEAL,A,0);
  txt('塗装・めっき',335,138,28,GOLD,{w:900,a:A});txt('ステンレス鋼',945,138,28,TEAL,{w:900,a:A});
  const cl=335,cr=945,top=360,sk=ease(seg(u,2,2.8));
  // 左：塗装
  sf_slab(95,top,480,150,A);rr(95,top-18,480,18,4,{fill:GOLD,a:A*.85});txt('鉄',cl,top+90,26,DIM,{w:900,a:A});
  if(sk>0){rr(cl-22*sk,top-20,44*sk,22,2,{fill:SF_BG,a:A});txt('傷',cl+70,top-52,22,RED,{w:900,a:sk});line(cl+52,top-44,cl+12,top-14,RED,2.5,{a:sk})}
  const rk=ease(seg(u,3.6,7));if(rk>0){[[-16,3,15],[14,5,17],[-44,2,12],[44,3,13],[0,-2,19]].forEach((q,i)=>sf_bump(cl+q[0]*rk,top-4+q[1],q[2],seg(rk,i*.12,.5+i*.12),A))}
  // 右：ステンレス（原子の丸）
  const n=9,sp=54,x0=cr-4*sp,ys=[410,458,506],oy=ys[0]-32,hx=(i)=>x0+i*sp;
  sf_leg([[SF_FE,'Fe','鉄'],[TEAL,'Cr','クロム'],[BLUE,'O','酸素']],770,180,seg(u,.5,1.2),120);
  for(let k=0;k<3;k++)for(let i=0;i<n;i++){const c=k===0||rnd(i*3+k)<.2;sf_atom(hx(i),ys[k],19,c?TEAL:SF_FE,c?'Cr':'Fe',A);
    if(k===0&&i>=3&&i<=5){const pu=seg(u,3.2,4)*(1-seg(u,8,8.8));if(pu>0)ring(hx(i),ys[0],24+4*Math.sin(u*7),TEAL,pu*(.6+.4*Math.sin(u*7)))}}
  for(let i=0;i<n;i++){const hit=i>=3&&i<=5;let al=A,py=oy;
    if(hit){const g=seg(u,2.2+(i-3)*.15,2.8+(i-3)*.15),h0=4.6+(i-3)*1.2,f=seg(u,h0,h0+1.6);
      if(f>0){py=250+(oy-250)*ease(f);al=A*seg(f,0,.25)}else al=A*(1-g)}
    if(al>0)sf_atom(hx(i),py,14,BLUE,'O',al)}
  const sl=seg(u,2.2,2.9),sg=1-seg(u,3.6,4.3);
  if(sl*sg>0){line(hx(2.6),oy-30,hx(5.4),oy+12,RED,6,{a:sl*sg,glow:RED});txt('傷',cr,oy-62,24,RED,{w:900,a:sl*sg});}
  txt('まわりの酸素',cr,215,17,BLUE,{w:900,a:seg(u,4.2,4.9)*(1-seg(u,8.2,8.8))});
  const fa=seg(u,.6,1.4),fl=x0-26,fw=sp*(n-1)+52,gh=(1.5*sp+8)*ease(seg(u,2.2,2.8))*(1-ease(seg(u,8.2,9.2)));
  if(fa>0){const gl=.7+.3*Math.sin(u*4),fy=oy-24,fh=48,go={a:fa*gl,glow:GOLD};
    if(gh<1)rr(fl,fy,fw,fh,12,{stroke:GOLD,lw:3,...go});
    else{const gx=cr-gh,gx2=cr+gh;[[fl+8,gx],[gx2,fl+fw-8]].forEach(p=>{line(p[0],fy,p[1],fy,GOLD,3,go);line(p[0],fy+fh,p[1],fy+fh,GOLD,3,go)});line(fl,fy+8,fl,fy+fh-8,GOLD,3,go);line(fl+fw,fy+8,fl+fw,fy+fh-8,GOLD,3,go)}}
  txt('不動態皮膜',fl,oy-40,16,GOLD,{al:'left',w:900,a:fa});
  txt('原子の絵は、説明用のイメージ',1244,626,14,DIM,{al:'right',w:700,a:A});
  txt('傷で、下の鉄がむき出しになる',cl,545,19,INK,{w:700,a:seg(u,6,6.6)});
  txt('むき出しの鉄が、錆びる',cl,577,22,RED,{w:900,a:seg(u,6.2,6.8)});
  txt('酸素があれば、すぐに',cr,545,19,INK,{w:700,a:seg(u,9.4,10)});
  txt('自分で作り直す（自己修復）',cr,577,22,GREEN,{w:900,a:seg(u,9.6,10.2)});
  pill('塗装は、下が錆びる。膜は、自分で直る',640,636,GOLD,{a:seg(u,13,13.8),size:21})},'warm');
cap(.5,5.5,'塗装やめっきは、傷がつくと、むき出しの鉄が錆びる。');cap(5.8,10.5,'ステンレス鋼の膜は、傷がついても、まわりに酸素があれば、すぐに自分で作り直される。');cap(10.8,15.4,'これが自己修復。塗装やめっきとの、いちばんの違い。');ev(2,'thud');ev(6,'no');ev(9.4,'ok');

// 6 錆びにくい ≠ 錆びない
scene(9,'「錆びにくい」であって「錆びない」ではない',TAGW,(u,d,t)=>{bgPlant(t);
  const A=out(seg(u,.4,1.1)),B=out(seg(u,1.6,2.3));
  card(130,110,470,170,GREEN,A,0);txt('錆びにくい',365,185,52,GREEN,{w:900,a:A});check(552,148,34,GREEN,seg(u,1.2,1.8));
  card(680,110,470,170,RED,B,0);txt('錆びない',915,185,52,RED,{w:900,a:B});
  if(B>0){x.save();x.globalAlpha=seg(u,2.3,2.9);x.strokeStyle=RED;x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(1090,134);x.lineTo(1126,170);x.moveTo(1126,134);x.lineTo(1090,170);x.stroke();x.restore()}
  txt('stainless ＝「錆びにくい」',640,330,22,GOLD2,{w:700,a:seg(u,2.8,3.4)});
  const sx=390,sy=440,sw=500,a2=seg(u,3.4,4);sf_slab(sx,sy,sw,90,a2);
  for(let i=0;i<6;i++){const p=((t*.3+i/6)%1),fx=sx+30+i*50;sf_o(fx,340+p*92,a2*(1-seg(p,.85,1)),8)}
  const dim=seg(u,5.6,6.8);
  rr(sx,sy-8,sw-120,6,3,{fill:TEAL,a:a2*(.7+.3*Math.sin(t*4)),glow:TEAL,blur:10});rr(sx+sw-120,sy-8,120,6,3,{fill:mix(TEAL,'#6a7690',dim),a:a2});
  sf_bump(sx+sw-60,sy-6,24,ease(seg(u,6.4,8.2)),a2);
  txt('膜が作り直せない条件では、錆びる',640,590,22,RED,{w:900,a:seg(u,6,6.8)})},'tense');
cap(.5,4.6,'ステンレスは「錆びにくい」であって、「錆びない」ではない。');cap(4.9,8.6,'膜が作り直せない条件では、錆びる。');ev(1.2,'ok');ev(2.3,'no');ev(6.4,'down');

// 7 膜が負ける 3 つの条件
function sf_panel(i,u,t0,col,title,sub1,sub2,draw){
  const px=40+i*410,a=out(seg(u,t0,t0+.7)),v=seg(u,t0+.8,t0+4.6);
  card(px,100,380,490,col,a,0);txt(title,px+190,138,26,col,{w:900,a});
  if(a>0.01){draw(px,v,a)}
  txt(sub1,px+190,530,19,INK,{w:900,a:a*seg(v,.3,.6)});txt(sub2,px+190,562,16,DIM,{w:700,a:a*seg(v,.5,.8)})}
scene(18,'膜が負ける条件 3 つ',TAGC,(u,d,t)=>{bgPlant(t);
  // 1 すき間
  sf_panel(0,u,.4,GOLD,'① すき間','酸素が届かないすき間','膜を作り直せず、錆びる',(px,v,a)=>{
    sf_slab(px+30,440,320,60,a);rr(px+130,382,220,38,4,{fill:SF_STEEL,stroke:SF_EDGE,lw:2.5,a});
    sf_film(px+30,432,100,a,1);sf_film(px+130,374,220,a,1);sf_film(px+134,420,60,a*.9,1);sf_film(px+134,432,0,a,0);
    for(let k=0;k<7;k++){const p=((t*.22+k/7)%1),fx=px+50+k*42,fy=(fx>px+130?372:425);sf_o(fx,190+p*(fy-190),a*seg(v,0,.2)*(1-seg(p,.85,1)),8)}
    for(let k=0;k<5;k++){const p=((t*.3+k/5)%1),ox=px+50+p*150;sf_o(ox,404+Math.sin(k*3)*5,a*(1-seg(p,.7,1))*seg(v,0,.2),7)}
    sf_bump(px+300,430,16,ease(seg(v,.5,1)),a);sf_bump(px+270,432,12,ease(seg(v,.6,1)),a)});
  // 2 塩化物イオン
  sf_panel(1,u,5.8,RED,'② 塩化物イオン','海水、塩、塩素系の洗剤','膜が点で破れ、小さな穴が深く進む',(px,v,a)=>{
    sf_slab(px+40,420,300,80,a);sf_film(px+40,412,300,a,1);
    for(let k=0;k<6;k++){const p=((t*.35+k/6)%1),ox=px+70+k*48,oy=200+p*205;circ(ox,oy,12,RED,{a:a*seg(v,0,.2)*(1-seg(p,.9,1))});txt('Cl⁻',ox,oy+1,10,SF_BG,{w:900,a:a*seg(v,0,.2)})}
    const hk=ease(seg(v,.35,1));x.save();x.globalAlpha=a*seg(v,.3,.5);x.fillStyle=SF_BG;x.beginPath();x.moveTo(px+176,408);x.lineTo(px+204,408);x.lineTo(px+196,408+80*hk);x.lineTo(px+184,408+80*hk);x.closePath();x.fill();x.restore();
    ring(px+190,412,24,RED,a*seg(v,.35,.7),3)});
  // 3 鉄粉
  sf_panel(2,u,11.2,BLUE,'③ ついた鉄の粉','炭素鋼用の工具などで、鉄の粉がつく','粉が錆び、そこから膜も傷む',(px,v,a)=>{
    sf_slab(px+40,420,300,80,a);sf_film(px+40,412,300,a,1);
    [[110,0],[190,.15],[270,.3]].forEach((s,i)=>{const fall=ease(seg(v,s[1],s[1]+.25)),yy=330+(404-330)*fall;
      x.save();x.globalAlpha=a;x.fillStyle='#b9a99a';x.beginPath();x.moveTo(px+s[0]-15,yy+10);x.lineTo(px+s[0]-6,yy-12);x.lineTo(px+s[0]+12,yy-6);x.lineTo(px+s[0]+16,yy+10);x.closePath();x.fill();x.restore();
      sf_bump(px+s[0],408,18,ease(seg(v,.45+i*.1,1)),a)});
    txt('鉄の粉が、膜の上にのる',px+190,250,17,DIM,{w:700,a:a*seg(v,0,.3)});txt('もらい錆',px+190,330,22,BLUE,{w:900,a:a*seg(v,.5,.8)})});
  pill('どれも、膜を作り直せない条件',640,632,GOLD,{a:seg(u,16.2,17),size:20})},'tense');
cap(.5,5.5,'1 つ目。酸素が届かないすき間では、膜を作り直せない。');cap(5.9,11,'2 つ目。塩化物イオン。膜が点で破れ、小さな穴が深く進む。');cap(11.3,16.6,'3 つ目。ついた鉄の粉が錆び、そこから膜も傷む。');ev(.6,'tick');ev(6,'tick');ev(11.4,'tick');ev(16.2,'ok');

// 8 まとめの札
scene(12,'まとめ',TAG1,(u,d,t)=>{bgPlant(t);
  R3(u,[['① クロム 10.5％以上','鉄を主成分に、クロムをまぜた合金鋼（JIS の用語の定義）',TEAL],['② 不動態皮膜','表面にできる、目に見えない膜。数ナノメートルほど（代表値）',BLUE],['③ 自己修復','傷がついても、まわりに酸素があれば、すぐに作り直される',GREEN],['④ 錆びにくい ＝ 錆びない、ではない','すき間・塩化物イオン・鉄の粉では、膜が負ける',RED]],'膜を作り直せる環境かどうかが、分かれ目',GOLD,{step:2.1})},'warm');
cap(.5,5.5,'クロム 10.5％以上が、目に見えない膜を作る。');cap(5.8,11.4,'膜は自分で直る。ただし、条件によっては負ける。');ev(1,'tick');ev(3.1,'tick');ev(5.2,'tick');ev(7.3,'tick');ev(9.2,'ok');

// 9 しめ
scene(10,'',TAG1,(u,d,t)=>{endcard(u,t,'錆びにくいのは、膜のおかげ。','なぜ錆びにくいのか：TTJ')},'bright');
cap(.8,9,'膜が自分で直るから、ステンレス鋼は錆びにくい。膜が直せない所では、錆びる。');ev(2,'big');
