const TAGC=['WHEN THE FILM FAILS',RED];
const SC_FE='#9AA3B2',SC_CR=TEAL,SC_O=BLUE,SC_MO='#B28CF0',SC_C='#2B2F3A',SC_CL=RED,SC_TI=GREEN,SC_NB='#F0A25C',SC_RUST='#B5532F',SC_RUST2='#D9733A',SC_PL='#39445c',SC_ST='#8793a8';
function sc_atom(px,py,r,col,sym,a=1,glow=0){
  if(a<=0)return;
  circ(px,py,r,col,{a,glow:glow?col:null,blur:12});
  circ(px,py,r,col===SC_C?'#9AA3B2':'rgba(255,255,255,.4)',{stroke:1,lw:1.5,a});
  if(sym&&r>=10)txt(sym,px,py+1,Math.round(r*.9),col===SC_C?INK:'#0a1526',{w:900,a});
}
function sc_note(a=1){txt('原子の絵は、説明用のイメージ',1244,626,14,DIM,{al:'right',w:700,a})}
function sc_legend(items,px,py,a=1,gap=150){items.forEach((it,i)=>{sc_atom(px+i*gap,py,13,it[0],it[1],a);txt(it[2],px+i*gap+22,py,16,INK,{al:'left',w:700,a})})}

// ---- 結晶の粒（ボロノイ）：粒界の場所を、あらかじめ計算 ----
const SC_SEEDS=[[150,250],[320,210],[500,250],[190,430],[385,440],[560,420]];
function sc_vor(px,py){let a=1e9,b=1e9,ia=0,ib=0;
  SC_SEEDS.forEach((s,i)=>{const d=Math.hypot(px-s[0],py-s[1]);if(d<a){b=a;ib=ia;a=d;ia=i}else if(d<b){b=d;ib=i}});
  const A=SC_SEEDS[ia],B=SC_SEEDS[ib],D=Math.hypot(B[0]-A[0],B[1]-A[1]);
  return{db:(b*b-a*a)/(2*D),nx:(B[0]-A[0])/D,ny:(B[1]-A[1])/D}}
const SC_GA=[],SC_GB=[],SC_GC=[];
(function(){
  for(let j=0;j<10;j++)for(let i=0;i<16;i++){const px=84+i*34,py=184+j*34,v=sc_vor(px,py);SC_GA.push({x:px,y:py,cr:rnd(i*7+j*13+2)<.5,...v})}
  for(let py=164;py<=518;py+=5)for(let px=64;px<=636;px+=5){const v=sc_vor(px,py);if(v.db<2.4)SC_GB.push([px,py])}
  for(let k=0;k<26;k++){const px=101+Math.floor(rnd(k*3+1)*15)*34,py=201+Math.floor(rnd(k*5+2)*9)*34,v=sc_vor(px,py);if(!SC_GC.some(c=>c.x===px&&c.y===py))SC_GC.push({x:px,y:py,...v})}
})();
// ---- 割れの枝分かれ ----
const SC_CRK=[];
(function gen(px,py,ang,len,dp,t0,k){const x2=px+Math.cos(ang)*len,y2=py+Math.sin(ang)*len;SC_CRK.push([px,py,x2,y2,t0,t0+.2,dp]);
  if(dp<4){gen(x2,y2,ang+(rnd(k+1)-.5)*.6,len*.82,dp+1,t0+.2,k*3+1);if(rnd(k+5)>.3)gen(x2,y2,ang+(rnd(k+9)>.5?1:-1)*(.7+rnd(k+3)*.5),len*.7,dp+1,t0+.2,k*3+2)}})(425,330,Math.PI/2,60,0,0,1);

// 1 題
scene(6,'',TAGC,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.2,1);
  for(let i=0;i<14;i++)for(let k=0;k<3;k++){const px=100+i*84,py=450+k*66,hole=Math.abs(i-8)<1&&k===0;sc_atom(px,py,26,k===0?SC_CR:SC_FE,k===0?'Cr':'Fe',A*.3*(hole?0:1))}
  sc_atom(100+8*84,380+30*Math.sin(t*3),22,SC_CL,'Cl',A*.4);
  title('膜が破れるとき','錆びにくい鋼が、錆びる 6 つの型',seg(u,.6,1.6),{y:250,size:84,k:'ステンレス鋼の部屋 第05章'});
  sc_note(A)},'tense');
cap(1,5.6,'錆びにくいはずのステンレス鋼が、錆びることがある。膜が破れるのは、どんなときか。');ev(.6,'ding');

// 2 復習：自己修復
scene(10,'ふだんは、傷ついても、膜は作り直される',TAGC,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.2,1),n=11,x0=360,sp=56,ys=[450,506,562],oy=416;
  sc_legend([[SC_FE,'Fe','鉄'],[SC_CR,'Cr','クロム'],[SC_O,'O','酸素']],490,112,A,150);
  for(let k=0;k<3;k++)for(let i=0;i<n;i++){const cr=k===0||rnd(i*3+k)<.2;sc_atom(x0+i*sp,ys[k],21,cr?SC_CR:SC_FE,cr?'Cr':'Fe',A)}
  for(let i=0;i<n;i++){const hit=i>=4&&i<=6;let al=A,py=oy;
    if(hit){const g=seg(u,2.8+(i-4)*.2,3.4+(i-4)*.2);const h0=4.8+(i-4)*.6,f=seg(u,h0,h0+1.4);
      if(f>0){al=A;py=170+(oy-170)*ease(f)}else al=A*(1-g)}
    if(al>0)sc_atom(x0+i*sp,py,15,SC_O,'O',al)}
  const sl=seg(u,2.2,3),sg=1-seg(u,3.6,4.4);
  if(sl*sg>0){line(x0+3.6*sp,oy-30,x0+6.4*sp,oy+12,RED,6,{a:sl*sg,glow:RED});txt('傷',x0+5*sp,oy-64,26,RED,{w:900,a:sl*sg})}
  const fa=seg(u,7,8);
  if(fa>0)rr(x0-30,oy-26,sp*n+4,52,12,{stroke:GOLD,lw:3,a:fa*(.7+.3*Math.sin(u*4)),glow:GOLD});
  txt('酸素が届くと、作り直される',640,340,22,TEAL,{w:900,a:seg(u,4.6,5.4)*(1-seg(u,7.8,8.4))});
  txt('自己修復',640,340,28,GOLD,{w:900,a:seg(u,8,8.8),glow:GOLD});
  pill('塗装やめっきとの違い：まわりに酸素があれば、すぐ自分で直る',640,618,GOLD,{a:seg(u,8.4,9.2),size:18});
  sc_note(A)},'cool');
cap(.5,4.4,'ステンレス鋼の表面には、不動態皮膜がある。傷がついても、');cap(4.6,9.6,'まわりに酸素があれば、膜はすぐに自分で作り直される。これが自己修復。');ev(3,'no');ev(6,'ok');

// 3 孔食
scene(12,'① 孔食：塩化物が、膜を点で破る',TAGC,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.2,1),n=11,x0=150,sp=50,ys=[330,382,434,486,538],pc=5,pp=seg(u,3.6,8.6);
  sc_legend([[SC_CL,'Cl','塩化物イオン'],[SC_CR,'Cr','クロム'],[SC_FE,'Fe','鉄']],150,112,A,190);
  if(pp>0){const dep=44+52*3*pp;rr(x0+pc*sp-23,ys[0]-23,46,dep,8,{fill:'#050a14',stroke:RED,lw:2.5,a:A,glow:RED,blur:8})}
  const fade=[seg(u,3.6,4.2),seg(u,5,5.6),seg(u,6.5,7.1),seg(u,8,8.6),0];
  for(let k=0;k<5;k++)for(let i=0;i<n;i++){const cr=k===0;let al=A;if(i===pc)al=A*(1-fade[k]);
    if(al>0)sc_atom(x0+i*sp,ys[k],19,cr?SC_CR:SC_FE,cr?'Cr':'Fe',al)}
  // 塩化物イオン
  const f=seg(u,1.2,3.4),dp=Math.min(1,pp*1.1),cy=ys[0]-44+(52*3+10)*dp*ease(seg(u,3.6,8.6));
  sc_atom(x0+pc*sp,f<1?190+(ys[0]-44-190)*ease(f):cy,16,SC_CL,'Cl',A);
  [[2,1.6],[8,2.4]].forEach(c=>{const g=seg(u,c[1],c[1]+1.8);if(g>0)sc_atom(x0+c[0]*sp,190+(ys[0]-44-190)*ease(g)+3*Math.sin(u*3+c[0]),15,SC_CL,'Cl',A)});
  txt('皮膜が点で破れる',x0+pc*sp,244,20,RED,{w:900,a:seg(u,4,4.8)});
  const b=seg(u,.6,1.4);card(770,140,470,420,RED,b,0);
  txt('孔食',1005,176,30,RED,{w:900,a:b});
  [['小さな穴が、深く進む',[],4.2],['起きやすい条件',['塩化物イオン（海水、塩、','塩素系の洗剤）'],5.8],['備え',['Mo や N の入った鋼種','（SUS316、二相系）。洗い流す'],8.6]].forEach((s,i)=>{
    const a=seg(u,s[2],s[2]+.8),y=228+i*108;
    if(i===0)txt(s[0],1005,y,21,INK,{w:900,a});else{txt(s[0],1005,y-14,18,i===2?TEAL:GOLD2,{w:900,a});s[1].forEach((l,k)=>txt(l,1005,y+16+k*26,18,INK,{w:700,a}))}});
  sc_note(A)},'tense');
cap(.5,5.6,'塩化物イオンが、膜のある点を破る。そこから、小さな穴が深く進む。これが孔食。');cap(6,11.6,'海水、塩、塩素系の洗剤に注意。モリブデンや窒素の入った鋼種と、洗い流すことが備え。');ev(3.6,'no');ev(8.6,'tick');

// 4 すき間腐食
scene(12,'② すき間腐食：酸素が奥まで届かない',TAGC,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.2,1),n=14,x0=341,sp=46,ys=[470,516,562],oy=437;
  sc_legend([[SC_FE,'Fe','鉄'],[SC_CR,'Cr','クロム'],[SC_O,'O','酸素']],450,104,A,150);
  rr(480,365,320,40,6,{fill:'#5a6478',stroke:SC_ST,lw:2.5,a:A});txt('ガスケット（すき間をつくる物）',640,385,16,INK,{w:700,a:A});
  for(let k=0;k<3;k++)for(let i=0;i<n;i++){const cr=k===0;let col=cr?SC_CR:SC_FE;
    if(k===0&&i>=6&&i<=9){const r=seg(u,6.6+(i-6)*.7,7.4+(i-6)*.7);col=r>.5?SC_RUST:SC_CR}
    sc_atom(x0+i*sp,ys[k],17,col,col===SC_RUST?'':(cr?'Cr':'Fe'),A)}
  for(let i=0;i<n;i++){const inGap=i>=4&&i<=9,dmg=(i===1)||(i>=6&&i<=9);let al=A,py=oy;
    if(dmg){const g=seg(u,2.4,3);al=A*(1-g)}
    if(i===1){const f=seg(u,4,5.4);if(f>0){al=A;py=160+(oy-160)*ease(f)}}
    if(i>=4&&i<=5&&!dmg)al=A;
    if(i>=6&&i<=9)al=0;
    if(al>0)sc_atom(x0+i*sp,py,12,SC_O,'O',al)}
  // すき間に入る酸素：入口でつかい切る
  [0,1].forEach(k=>{const f=seg(u,3.6+k*1.2,5.2+k*1.2),tx=x0+(6+k)*sp;if(f>0&&f<1)sc_atom(420+(tx-420)*ease(f)*.55,oy,12,SC_O,'O',A*(1-seg(f,.7,1)))});
  txt('外：酸素が届く',x0+1*sp,320,20,TEAL,{w:900,a:seg(u,5.4,6.2)});txt('作り直せる',x0+1*sp,346,17,TEAL,{w:700,a:seg(u,5.4,6.2)});
  txt('奥：酸素が足りない',x0+7.5*sp,300,20,RED,{w:900,a:seg(u,7,7.8)});
  pill('起きやすい所：ガスケットの下、重ね合わせ、付着物の下',640,176,GOLD,{a:seg(u,1.2,2),size:17});
  txt('皮膜を作り直せない → 腐食が進む',x0+7.5*sp,328,18,RED,{w:700,a:seg(u,8,8.8)});
  pill('備え：すき間を作らない設計。清掃',640,610,TEAL,{a:seg(u,9.6,10.4),size:19});
  sc_note(A)},'tense');
cap(.5,5.6,'ガスケットの下のような、せまいすき間では、外の酸素が奥まで届かない。');cap(6,11.6,'膜を作り直せないので、そこから腐食する。これがすき間腐食。備えは、すき間を作らない設計と清掃。');ev(2.4,'no');ev(7,'no');

// 5 粒界腐食
scene(15,'③ 粒界腐食：鋭敏化と、クロムの不足',TAGC,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.2,1),mv=ease(seg(u,6.6,9)),hot=seg(u,2.6,3.6),cor=ease(seg(u,11,14));
  rr(60,160,580,370,10,{fill:'rgba(6,12,24,.8)',stroke:DIM,lw:2,a:A});
  if(hot>0){x.save();x.globalAlpha=hot*.1;x.fillStyle=RED;x.fillRect(60,160,580,370);x.restore()}
  // 粒界（境目）
  const rc=mix('#c9d3e6',SC_RUST2,cor);
  SC_GB.forEach((p,i)=>{if(i%3===0&&seg(u,9,10.5)>0)circ(p[0],p[1],22,'rgba(240,117,106,.07)',{a:seg(u,9,10.5)});circ(p[0],p[1],3+3*cor,rc,{a:A,glow:cor>.3?SC_RUST2:null,blur:8})});
  // 原子
  SC_GA.forEach(a=>{const move=a.cr&&a.db<44;let px=a.x,py=a.y,al=A;
    if(move){px+=a.nx*a.db*mv;py+=a.ny*a.db*mv;al=A*(1-seg(mv,.75,1))}
    sc_atom(px,py,11,a.cr?SC_CR:SC_FE,'',al)});
  SC_GA.forEach((a,i)=>{if(a.cr&&a.db<44&&i%2===0)sc_atom(a.x+a.nx*a.db,a.y+a.ny*a.db,6,SC_C,'',A*seg(mv,.75,1))});
  SC_GC.forEach(c=>{const f=seg(u,4,5),move=c.db<60;let px=c.x,py=c.y,al=A*f;
    if(move){px+=c.nx*c.db*mv;py+=c.ny*c.db*mv;al=A*f*(1-seg(mv,.8,1))}
    sc_atom(px,py,6,SC_C,'',al)});
  pill('粒（結晶）の境目 ＝ 粒界',350,142,DIM,{a:seg(u,.8,1.6)*(1-hot),size:15});
  const sh=seg(u,9,10);
  if(sh>0)txt('クロムが足りない帯',350,548,19,RED,{w:900,a:sh});
  if(hot>0)pill('およそ 550〜800℃',350,142,SC_RUST2,{a:hot*seg(u,2.6,3.4),size:16,fill:'rgba(30,10,6,.95)'});
  // 右の手順
  const S=[['およそ 550〜800℃ に熱される','（溶接の熱の影響を受けた所）',2.6,SC_RUST2],['粒の境目に、クロムの炭化物ができる','（炭素とクロムが集まる）',6.4,GOLD],['そのまわりのクロムが足りなくなる','（青緑の丸が、境目の横から消える）',8.4,TEAL],['そこから、境目にそって腐食する','＝ 粒界腐食（鋭敏化）',11,RED]];
  S.forEach((s,i)=>{const a=out(seg(u,s[2],s[2]+.7)),y=160+i*98;card(690,y,550,84,s[3],a,0);
    txt(String(i+1),722,y+42,28,s[3],{w:900,a});txt(s[0],760,y+30,19,INK,{al:'left',w:900,a});txt(s[1],760,y+58,16,s[3],{al:'left',w:700,a})});
  sc_legend([[SC_CR,'Cr','クロム'],[SC_C,'C','炭素'],[SC_FE,'Fe','鉄']],70,584,A,130);
  sc_note(A)},'tense');
cap(.5,2.8,'金属は、小さな結晶の粒が集まってできている。粒と粒の境目が、粒界。');cap(3,6.2,'溶接の熱で、およそ 550 から 800℃ に熱されると、');cap(6.5,10.8,'粒界にクロムの炭化物ができる。まわりのクロムが足りなくなる。');cap(11,14.6,'そこから、境目にそって腐食する。これが粒界腐食。');ev(2.6,'up');ev(6.6,'tick');ev(9.6,'no');ev(12,'alarm');

// 6 備え
scene(9,'粒界腐食への備え',TAGC,(u,d,t)=>{bgPlant(t);
  const C=[[60,120,'L 材',['炭素を減らした低炭素の鋼','（炭素 0.030 以下。JIS の規格値）'],TEAL,.4],[660,120,'安定化した鋼種',['チタン・ニオブが、','炭素を先につかまえる'],GREEN,1.6],
           [60,330,'固溶化熱処理',['およそ 1,000〜1,100℃ に熱し、','炭化物を溶かしこんで急冷（代表値）'],GOLD,2.8],[660,330,'入熱を抑える',['溶接の熱を少なくして、','鋭敏化を避ける'],BLUE,4]];
  C.forEach((c,i)=>{const a=out(seg(u,c[5],c[5]+.7)),px=c[0],py=c[1];card(px,py,560,190,c[4],a,0);
    txt(c[2],px+370,py+44,26,c[4],{w:900,a});c[3].forEach((l,k)=>txt(l,px+370,py+96+k*32,17,INK,{w:700,a}));
    const cx=px+110,cy=py+95;
    if(i===0){for(let k=0;k<8;k++)sc_atom(cx-70+(k%4)*36,cy-22+Math.floor(k/4)*36,13,SC_C,'C',a*(k<3?1:1-seg(u,1.4,2.2)))}
    if(i===1){sc_atom(cx-40,cy,20,SC_TI,'Ti',a);sc_atom(cx+30,cy,15,SC_C,'C',a);sc_atom(cx+8,cy+48,20,SC_CR,'Cr',a)}
    if(i===2){for(let k=0;k<3;k++)sc_atom(cx-60+k*40,cy+10,16,k===1?SC_C:SC_CR,'',a);arrow(cx-70,cy-44,cx+70,cy-44,SC_RUST2,{a:a*seg(u,3.2,3.8),lw:4});txt('熱',cx,cy-62,16,SC_RUST2,{w:900,a:a*seg(u,3.2,3.8)})}
    if(i===3){circ(cx,cy,34,SC_RUST2,{stroke:1,lw:2,a:a*.5});circ(cx,cy,14,SC_RUST2,{a:a*.9,glow:SC_RUST2});txt('熱',cx,cy,14,'#0a1526',{w:900,a})}});
  pill('鋭敏化を避けるための 4 つの備え',640,566,GOLD,{a:seg(u,6,6.8),size:20});
  sc_note(seg(u,.4,1))},'cool');
cap(.5,4.5,'備えは、低炭素の L 材と、チタンやニオブで安定化した鋼種。');cap(4.8,8.6,'固溶化熱処理で炭化物を溶かしこむ。溶接の入熱は、抑える。');ev(.6,'tick');ev(1.8,'tick');ev(3,'tick');ev(4.2,'tick');

// 7 応力腐食割れ
scene(11,'④ 応力腐食割れ：引っぱる力と、塩化物と、温度',TAGC,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.2,1),gx=seg(u,5,9.4)*.75;
  sc_legend([[SC_CL,'Cl','塩化物イオン'],[SC_FE,'Fe','鉄']],150,112,A,190);
  const bx=140,by=320,cols=16,rows=6,sp=34;
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++)sc_atom(bx+i*sp+17,by+j*sp+17,13,SC_FE,'',A*.85);
  // 濡れ＋塩化物
  rr(bx-4,by-26,cols*sp+8,22,6,{fill:'rgba(127,168,245,.3)',stroke:BLUE,lw:1.5,a:A*seg(u,1.4,2.2)});
  for(let i=0;i<8;i++)sc_atom(bx+30+i*66,by-15,9,SC_CL,'',seg(u,1.6+i*.1,2.4+i*.1)*A);
  txt('濡れ',bx-34,by-15,15,BLUE,{w:700,a:seg(u,1.6,2.4)});
  // 引っぱる力
  const pl=seg(u,2.4,3.4);
  arrow(bx-10,by+100,bx-90,by+100,GOLD,{a:pl,lw:7,h:20});arrow(bx+cols*sp+10,by+100,bx+cols*sp+90,by+100,GOLD,{a:pl,lw:7,h:20});
  txt('引っぱる力',bx-50,by+140,17,GOLD,{w:900,a:pl});txt('引っぱる力',bx+cols*sp+50,by+140,17,GOLD,{w:900,a:pl});
  // 割れ
  SC_CRK.forEach(s=>{const f=clamp((gx-s[4])/(s[5]-s[4]));if(f<=0)return;const X1=s[0]-425+412,Y1=s[1]-330+by,X2=X1+(s[2]-s[0])*f,Y2=Y1+(s[3]-s[1])*f;
    line(X1,Y1,X2,Y2,'#050a14',7-s[6],{a:A});line(X1,Y1,X2,Y2,RED,2,{a:A*.8,glow:RED})});
  txt('枝分かれした割れ',bx+8*sp+20,by+rows*sp+40,22,RED,{w:900,a:seg(u,8.4,9.2)});
  // 条件
  const b=seg(u,3.4,4.2);
  card(790,150,450,420,GOLD,b,0);
  txt('そろうと、割れる',1015,186,24,GOLD,{w:900,a:b});
  ['オーステナイト系','塩化物','引っぱる応力（溶接の残留応力など）','温度'].forEach((s,i)=>{const a=seg(u,4+i*.7,4.7+i*.7),y=240+i*50;
    txt((i?'＋ ':'')+s,1015,y,i===2?17:21,INK,{w:900,a})});
  txt('備え',1015,462,20,TEAL,{w:900,a:seg(u,8.4,9.2)});
  ['フェライト系や二相系。応力を残さない。','濡らさない（保温材の下の濡れ）'].forEach((l,k)=>txt(l,1015,494+k*28,16,INK,{w:700,a:seg(u,8.8,9.6)}));
  sc_note(A)},'tense');
cap(.5,5,'オーステナイト系に、引っぱる力がかかったまま、塩化物のある環境にあると、');cap(5.3,10.6,'枝分かれした割れが起きる。これが応力腐食割れ。温度も関わる。');ev(2.6,'tick');ev(6,'alarm');

// 8 もらい錆と異種金属接触腐食
scene(13,'⑤ もらい錆と、⑥ 異種金属接触腐食',TAGC,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.2,.9),B=seg(u,6.4,7.2);
  // ⑤
  card(40,110,570,460,TEAL,A,0);txt('⑤ もらい錆',325,146,26,TEAL,{w:900,a:A});
  rr(100,320,450,50,6,{fill:SC_PL,stroke:SC_ST,lw:2.5,a:A});txt('ステンレス鋼',325,345,16,INK,{w:700,a:A});
  const rs=ease(seg(u,3.4,5.6)),pw=[[190,0],[260,1],[330,2],[420,3],[480,4]];
  line(100,320,550,320,SC_CR,4,{a:A});
  const brk=seg(u,4.4,5.6);if(brk>0)line(300,320,360,320,'#0a1526',5,{a:brk*A});
  pw.forEach((p,i)=>{const f=seg(u,1.2+i*.3,2+i*.3),py=210+(308-210)*ease(f);const col=mix(SC_FE,SC_RUST2,rs);
    if(f>0)sc_atom(p[0],py,10,col,'',A);if(f>=1&&rs>0)circ(p[0],308,10+14*rs,SC_RUST2,{a:.18*A})});
  txt('ついた鉄の粉',225,196,17,SC_FE,{w:900,a:seg(u,1.4,2.2)});
  txt('錆びる → 皮膜も傷む',325,418,19,SC_RUST2,{w:900,a:seg(u,5,5.8)});
  txt('炭素鋼用の工具・砥石・',325,462,16,INK,{w:700,a:seg(u,2.6,3.4)});txt('ワイヤブラシの共用が原因',325,486,16,INK,{w:700,a:seg(u,2.6,3.4)});
  txt('備え：ステンレス専用の工具。ついたら落とす',325,534,16,TEAL,{w:900,a:seg(u,5.6,6.4)});
  // ⑥
  card(670,110,570,460,RED,B,0);txt('⑥ 異種金属接触腐食',955,146,26,RED,{w:900,a:B});
  rr(710,260,230,110,6,{fill:SC_PL,stroke:TEAL,lw:3,a:B});txt('ステンレス鋼',825,315,20,TEAL,{w:900,a:B});
  const cr=ease(seg(u,8.2,11.4));
  rr(944,260,230,110,6,{fill:'#4a4f5c',stroke:INK,lw:3,a:B});txt('炭素鋼',1059,315,20,INK,{w:900,a:B});
  for(let i=0;i<6;i++){const px=968+i*38,rr2=6+10*cr*rnd(i+3);circ(px,262+4*rnd(i),rr2,SC_RUST,{a:cr*B*.9})}
  rr(944,368,230,6,3,{fill:SC_RUST2,a:cr*B*.8});
  for(let i=0;i<5;i++){const w=seg(u,7.4+i*.2,8+i*.2);circ(870+i*52,250+4*Math.sin(u*3+i),6,BLUE,{a:w*B*.8})}
  txt('水',940,226,16,BLUE,{w:900,a:seg(u,7.6,8.4)});
  txt('炭素鋼の側が、腐食しやすい',955,420,19,SC_RUST2,{w:900,a:seg(u,9.6,10.4)});
  txt('ふれ合い＋水で、片方が早く腐食',955,462,16,INK,{w:700,a:seg(u,8,8.8)});
  txt('備え：絶縁する。同じ材料でそろえる',955,534,16,TEAL,{w:900,a:seg(u,11.2,12)});
  sc_note(A)},'tense');
cap(.5,6,'炭素鋼用の工具やブラシで、鉄の粉がつくと、それが錆びて、膜も傷む。これがもらい錆。');cap(6.5,12.6,'ステンレス鋼と炭素鋼がふれ合い、水があると、炭素鋼の側が早く腐食する。絶縁して防ぐ。');ev(4,'no');ev(9,'no');

// 9 まとめ
scene(10,'6 つの型と、備え',TAGC,(u,d,t)=>{bgPlant(t);
  const C=[['① 孔食','塩化物で、点の穴。Mo・N の鋼種。洗い流す',RED],['② すき間腐食','すき間で酸素不足。すき間を作らない。清掃',GOLD],['③ 粒界腐食','鋭敏化。L 材、安定化、固溶化熱処理',TEAL],['④ 応力腐食割れ','引っぱる力＋塩化物。応力を残さない。濡らさない',BLUE],['⑤ もらい錆','ついた鉄の粉。ステンレス専用の工具',GREEN],['⑥ 異種金属接触腐食','炭素鋼の側が腐食。絶縁する。材料をそろえる',SC_RUST2]];
  C.forEach((c,i)=>{const a=out(seg(u,.4+i*.9,1.1+i*.9)),px=40+(i%2)*600,py=120+Math.floor(i/2)*150;
    card(px,py,580,126,c[2],a,0);txt(c[0],px+30,py+40,26,c[2],{al:'left',w:900,a});txt(c[1],px+30,py+88,17,INK,{al:'left',w:700,a})});
  txt('原因を知って、備える',640,606,22,GOLD2,{w:900,a:seg(u,7,7.8),glow:GOLD})},'warm');
cap(.5,5,'孔食、すき間腐食、粒界腐食。応力腐食割れ、もらい錆、異種金属接触腐食。');cap(5.4,9.6,'6 つの型ごとに、原因を知り、備える。');ev(1,'tick');ev(3,'tick');ev(5,'tick');ev(7,'ok');

// 10 しめ
scene(10,'',TAGC,(u,d,t)=>{endcard(u,t,'膜が負ける条件を知れば、備えが見える。','膜が破れるとき：TTJ')},'bright');
cap(.8,9,'ステンレス鋼は、錆びにくい。錆びない、ではない。だから、条件を知って備える。');ev(2,'big');
