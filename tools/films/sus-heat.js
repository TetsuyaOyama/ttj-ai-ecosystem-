const TAGH=['HARDNESS AND HEAT',GOLD],SH_HOT='#ff9a3c',SH_ST='#8793a8',SH_PL='#39445c';
function sh_note(s,a=1){txt(s,1244,626,14,DIM,{al:'right',w:700,a})}
// 熱の色の棒（左端から front の所まで、熱い→さめる）
function sh_hbar(px,py,w,h,front,a=1){
  rr(px,py,w,h,6,{fill:SH_PL,stroke:SH_ST,lw:2,a});
  if(front<=0)return;
  const N=64,fw=w*front;
  for(let i=0;i<N;i++){const q=i/N,sx=px+q*fw,sw=fw/N+1;if(sx>px+w)break;
    x.save();x.globalAlpha*=a;x.fillStyle=mix(SH_HOT,SH_PL,Math.pow(q,.8)*.95);x.fillRect(sx,py+2,Math.min(sw,px+w-sx),h-4);x.restore()}
  rr(px,py,w,h,6,{stroke:SH_ST,lw:2,a})}

// 1 題
scene(6,'',TAGH,(u,d,t)=>{bgPlant(t);
  [[470,.45],[550,.7],[630,1]].forEach((r,i)=>{sh_hbar(160,r[0],960,40,ease(seg((u*.5+i*.12)%1,0,1))*.9*r[1],.35)});
  title('硬さと熱の性質','熱が逃げにくく、よくのびる',seg(u,.6,1.6),{y:250,size:84,k:'ステンレス鋼の部屋 第04章'})},'warm');
cap(1,5.6,'ステンレス鋼は、どれくらい硬いのか。熱をかけると、どうなるのか。');ev(.6,'ding');

// 2 硬さの物差し
function sh_indent(px,py,kind,f,a=1){
  const dep=14*f,top=py-60+60*f-6;
  x.save();x.globalAlpha*=a;x.fillStyle='#c9d3e6';x.strokeStyle=INK;x.lineWidth=2.5;x.beginPath();
  if(kind===0){x.arc(px,top-34,34,0,7)}
  else if(kind===1){x.arc(px,top-18,18,0,7)}
  else if(kind===2){x.moveTo(px-14,top-6);x.lineTo(px,top+30);x.lineTo(px+14,top-6);x.lineTo(px+14,top-60);x.lineTo(px-14,top-60);x.closePath()}
  else{x.moveTo(px-24,top-6);x.lineTo(px,top+30);x.lineTo(px+24,top-6);x.lineTo(px+24,top-60);x.lineTo(px-24,top-60);x.closePath()}
  x.fill();x.stroke();x.restore();
  // へこみ
  if(f>.9){x.save();x.globalAlpha*=a*seg(f,.9,1);x.fillStyle='#0a1526';x.beginPath();x.moveTo(px-18,py);x.lineTo(px,py+13);x.lineTo(px+18,py);x.closePath();x.fill();x.restore()}}
scene(11,'硬さの物差しは、1 つではない',TAGH,(u,d,t)=>{bgPlant(t);
  const K=[['HBW','ブリネル',BLUE,0],['HRB','ロックウェル B',TEAL,1],['HRC','ロックウェル C',GOLD,2],['HV','ビッカース',GREEN,3]];
  K.forEach((k,i)=>{const a=out(seg(u,.4+i*.8,1.1+i*.8)),px=60+i*295,cx=px+135,py=380;
    card(px,130,270,330,k[2],a,0);
    txt(k[0],cx,175,34,k[2],{w:900,a});txt(k[1],cx,213,17,INK,{w:700,a});
    rr(cx-100,py,200,50,6,{fill:SH_PL,stroke:SH_ST,lw:2.5,a});
    sh_indent(cx,py,k[3],ease(seg(u,2.2+i*1.1,3.4+i*1.1)),a)});
  pill('押しこむ物と、力が違う。別々の物差し',640,516,GOLD,{a:seg(u,7.4,8.2),size:21});
  pill('おたがいの換算は、おおよその目安でしかない',640,566,DIM,{a:seg(u,8.8,9.6),size:18})},'bright');
cap(.5,5.6,'硬さの物差しは、HBW、HRB、HRC、HV と、いくつもある。押しこむ物と力が違う。');cap(6,10.6,'どれも別々の物差し。おたがいの換算は、おおよその目安だ。');ev(2.4,'tick');ev(3.5,'tick');ev(4.6,'tick');ev(5.7,'tick');

// 3 以下と以上
function sh_gauge(px,py,w,lim,mode,a,col){
  rr(px,py,w,26,8,{fill:'#0a1526',stroke:DIM,lw:2,a});
  const lx=px+w*lim,f=ease(a>0?1:0);
  if(mode==='le')rr(px,py,w*lim,26,8,{fill:col,a:a*.55});else rr(lx,py,w*(1-lim),26,8,{fill:col,a:a*.55});
  line(lx,py-14,lx,py+40,INK,4,{a});
}
scene(13,'「以下」と「以上」',TAGH,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,1);
  txt('JIS の規格値。版は未照合',640,112,16,DIM,{w:700,a:A});
  const C=[[60,TEAL,'オーステナイト系',['SUS304、SUS316','固溶化熱処理の状態'],'HBW 187 以下','le',.55,'上限：やわらかく、ねばり強い状態で納める',1],
           [660,RED,'マルテンサイト系',['SUS440C','焼入れ焼戻しの状態'],'HRC 58 以上','ge',.45,'下限：熱処理で硬くして使う',5.2]];
  C.forEach((c,i)=>{const a=out(seg(u,c[8]-.6,c[8]+.1)),px=c[0];
    card(px,140,560,300,c[1],a,0);
    txt(c[2],px+280,178,26,c[1],{w:900,a});txt(c[3][0]+'（'+c[3][1]+'）',px+280,216,17,INK,{w:700,a});
    sh_gauge(px+50,292,460,c[6],c[5],a*seg(u,c[8],c[8]+.8),c[1]);
    txt('やわらかい',px+50,356,15,DIM,{al:'left',w:700,a:a*seg(u,c[8],c[8]+.8)});txt('硬い',px+510,356,15,DIM,{al:'right',w:700,a:a*seg(u,c[8],c[8]+.8)});
    txt(c[4],px+50+460*c[6],246,24,c[1],{w:900,a:a*seg(u,c[8]+.8,c[8]+1.6)});
    txt(c[7],px+280,404,17,INK,{w:700,a:seg(u,c[8]+2,c[8]+2.8)})});
  pill('固溶化熱処理：およそ 1,000〜1,100℃ に熱して、急冷する（代表値）',640,500,GOLD,{a:seg(u,10,10.8),size:19});
  txt('オーステナイト系の「焼なまし」にあたる',640,548,17,DIM,{w:700,a:seg(u,10.6,11.4)})},'warm');
cap(.5,5,'オーステナイト系の硬さは「以下」。やわらかく、ねばり強い状態で納めるためだ。');cap(5.3,9.6,'SUS440C の硬さは「以上」。熱処理で硬くして使うからだ。');cap(10,12.6,'納める状態は、固溶化熱処理。高い温度に熱して、急冷する。');ev(1.6,'tick');ev(5.8,'tick');

// 4 加工硬化
scene(10,'加工硬化：曲げると、そこだけ硬くなる',TAGH,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,1),th=1.0*ease(seg(u,1.5,4)),Ax=170,Ay=480,Bx=470,By=480,L=230,Cx=Bx+L*Math.cos(th),Cy=By-L*Math.sin(th),h=ease(seg(u,4,6));
  const P=[[Ax,Ay],[Bx,By],[Cx,Cy]];
  path(P,1,SH_PL,36,{a:A});path(P,1,SH_ST,30,{a:A});
  // 曲げた所の色（Bの前後）
  const s1=[[Bx-55,By],[Bx,By],[Bx+55*Math.cos(th),By-55*Math.sin(th)]];
  path(s1,1,mix(SH_ST,SH_HOT,h),30,{a:A});
  txt('曲げる',Bx+80,By-190+0*u,22,INK,{w:900,a:seg(u,1.2,1.8)*(1-seg(u,4,4.6))});
  arrow(Bx+130,By-170,Bx+170,By-120,GOLD,{a:seg(u,1.2,1.8)*(1-seg(u,4,4.6)),lw:4});
  ring(Bx,By,52,SH_HOT,h*(.6+.4*Math.sin(u*5)),3);
  txt('ここだけ、硬く強くなる',Bx-100,By+80,20,SH_HOT,{w:900,a:seg(u,5.4,6.2)});
  card(760,150,470,300,GOLD,seg(u,.4,1.1),0);
  txt('冷間加工',995,190,24,GOLD,{w:900,a:seg(u,.8,1.5)});
  txt('曲げる・絞る・切る',995,232,20,INK,{w:700,a:seg(u,.8,1.5)});
  txt('オーステナイト系は、硬く強くなる',995,290,20,INK,{w:900,a:seg(u,5,5.8)});
  txt('＝ 加工硬化',995,330,26,SH_HOT,{w:900,a:seg(u,5.6,6.4)});
  pill('ばね用の材料は、これを利用する',995,388,TEAL,{a:seg(u,7,7.8),size:17});
  pill('切削では、刃が傷みやすい理由にもなる',995,430,RED,{a:seg(u,8,8.8),size:17})},'road');
cap(.5,4.6,'オーステナイト系は、曲げる、絞る、切るなどの冷間加工で、硬く強くなる。');cap(5,9.6,'これが加工硬化。ばねに使われる一方、切削では刃が傷みやすい。');ev(2.6,'thud');ev(5,'ok');

// 5 熱の逃げ方
scene(13,'熱の逃げ方：同じ熱を、棒の片端に当てる',TAGH,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,1),R=[['SUS304',16,'約 16',210,TEAL],['炭素鋼',50,'約 50',340,INK],['銅',390,'約 390',470,GOLD]],bx=290,bw=620;
  pill('熱伝導率（W/(m·K)）。室温付近の代表値（おおよそ）',640,118,DIM,{a:A,size:16});
  R.forEach((r,i)=>{const e=Math.max(0,u-1.8),rate=Math.sqrt(r[1]/390)*.55,front=Math.min(1,rate*e);
    txt(r[0],60,r[3],26,r[4],{al:'left',w:900,a:A});
    sh_hbar(bx,r[3]-28,bw,56,front,A);
    const g=seg(u,.6,1.4);circ(bx-26,r[3],14+4*Math.sin(u*8),SH_HOT,{a:g,glow:SH_HOT});txt('熱',bx-26,r[3],14,'#0a1526',{w:900,a:g});
    txt(r[2],960,r[3],34,r[4],{al:'left',w:900,a:seg(u,6.4+i*.8,7.2+i*.8)})});
  pill('SUS304 は炭素鋼の、およそ 3 分の 1。熱が逃げにくい',640,556,TEAL,{a:seg(u,9.6,10.4),size:19});
  pill('銅は炭素鋼の、およそ 8 倍。熱が非常によく逃げる',640,602,GOLD,{a:seg(u,11,11.8),size:19});
  sh_note('熱の進む速さは、説明用のイメージ',A)},'cool');
cap(.5,6,'同じ熱を、3 本の棒の片端に当てる。熱が進む速さが、材料でまるで違う。');cap(6.4,12.6,'熱伝導率は、SUS304 が約 16、炭素鋼が約 50、銅が約 390。代表値だ。');ev(1.8,'whoosh');ev(7,'tick');ev(8,'tick');ev(9,'tick');

// 6 のび方
scene(11,'のび方：同じだけ熱したときの、長さの違い',TAGH,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,1),x0=200,w=520,R=[['SUS304',17,'約 17',230,TEAL],['炭素鋼',12,'約 12',400,INK]],h=ease(seg(u,2,6));
  pill('線膨張係数（×10⁻⁶/K）。室温付近の代表値（おおよそ）',640,118,DIM,{a:A,size:16});
  R.forEach((r,i)=>{const ext=r[1]*3.4*h;
    txt(r[0],60,r[3],26,r[4],{al:'left',w:900,a:A});
    rr(x0,r[3]-26,w,52,6,{stroke:DIM,lw:2,dash:[8,6],a:A*.8});
    rr(x0,r[3]-26,w+ext,52,6,{fill:mix(SH_PL,SH_HOT,h*.8),stroke:SH_ST,lw:2,a:A});
    line(x0+w,r[3]-44,x0+w,r[3]+44,DIM,2,{a:A*.6});
    if(h>.98){arrow(x0+w,r[3]-40,x0+w+r[1]*3.4,r[3]-40,r[4],{a:seg(u,6,6.6),lw:4});txt('のび',x0+w+r[1]*3.4/2,r[3]-62,16,r[4],{w:900,a:seg(u,6,6.6)})}
    txt(r[2],900,r[3],34,r[4],{al:'left',w:900,a:seg(u,6.4+i*.8,7.2+i*.8)})});
  pill('SUS304 は、炭素鋼より、およそ 1.5 倍のびる',640,534,TEAL,{a:seg(u,8.6,9.4),size:21});
  sh_note('のびの大きさは、強調した説明用のイメージ',A)},'tense');
cap(.5,5.6,'同じだけ熱したとき、棒はのびる。そののびかたも、材料で違う。');cap(6,10.6,'線膨張係数は、SUS304 が約 17、炭素鋼が約 12。およそ 1.5 倍のびる。');ev(2,'whoosh');ev(7,'tick');

// 7 重なると
function sh_warp(cx,by,ang,hr,hotk,a){
  const g=x.createRadialGradient(cx,by-10,4,cx,by-10,hr);g.addColorStop(0,'rgba(255,170,60,'+(.85*hotk)+')');g.addColorStop(1,'rgba(255,122,60,0)');
  x.save();x.globalAlpha*=a;x.fillStyle=g;x.fillRect(cx-hr,by-10-hr,hr*2,hr*2);x.restore();
  const E=230,P=[[cx-E,by-ang*E*1.1],[cx,by],[cx+E,by-ang*E*1.1]];
  path(P,1,SH_PL,34,{a});path(P,1,SH_ST,28,{a});
  const Q=[[cx-hr*.5,by-ang*hr*.55],[cx,by],[cx+hr*.5,by-ang*hr*.55]];path(Q,1,mix(SH_ST,SH_HOT,hotk),28,{a:a*.9})}
scene(12,'2 つが重なると、熱がこもって、大きくひずむ',TAGH,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,1),h=ease(seg(u,1.5,5)),wp=ease(seg(u,4,8));
  const cards=[[40,INK,'炭素鋼',['熱が逃げやすい','ひずみは、小さめ'],190,.05,.55],[660,TEAL,'SUS304',['熱が逃げにくく、よくのびる','熱がこもり、大きくひずむ'],110,.2,1]];
  cards.forEach((c,i)=>{card(c[0],130,580,380,c[1],A,0);txt(c[2],c[0]+290,168,26,c[1],{w:900,a:A});
    sh_warp(c[0]+290,350,c[5]*wp,c[4]*(.5+.5*h),c[6]*h,A);
    const p=seg(u,1.2,1.8);circ(c[0]+290,332,10+3*Math.sin(u*9),SH_HOT,{a:p*A,glow:SH_HOT});
    c[3].forEach((s,k)=>txt(s,c[0]+290,430+k*36,k?22:19,k?c[1]:INK,{w:900,a:seg(u,5+k*1.5+i*0,5.8+k*1.5)}))});
  pill('くわしくは、第08章（ステンレス鋼の溶接）へ',640,570,GOLD,{a:seg(u,9.6,10.4),size:19});
  sh_note('ひずみの大きさは、説明用のイメージ',A)},'tense');
cap(.5,5.6,'SUS304 は、熱が逃げにくく、よくのびる。溶接の熱は、1 か所にこもる。');cap(6,11.6,'炭素鋼にくらべて、大きくひずむ。これが、溶接のむずかしさのもとだ。');ev(1.6,'whoosh');ev(6,'down');

// 8 磁石
scene(11,'磁石：系統で違う',TAGH,(u,d,t)=>{bgPlant(t);
  const A=seg(u,.3,1),B=[['SUS304','つかない',false,['焼なまし状態。強く冷間加工すると、','少しつくことがある'],TEAL],['SUS430','つく',true,'フェライト系',BLUE],['炭素鋼','つく',true,'',INK],['銅','つかない',false,'',GOLD]];
  const T=i=>1.4+2.1*i,bx=i=>220+i*290;
  let mx=bx(0)-80+80*ease(seg(u,.4,1.4));for(let i=0;i<3;i++)mx+=(bx(i+1)-bx(i))*ease(seg(u,T(i)+1.7,T(i)+2.1));
  const my=240;txt('磁石を近づけると',640,130,26,INK,{w:900,a:A});
  B.forEach((b,i)=>{let lift=0;if(b[2])lift=seg(u,T(i)+.3,T(i)+.8)*(1-seg(u,T(i)+1.6,T(i)+2.1));
    const by=390-110*lift;
    rr(bx(i)-90,by,180,80,10,{fill:SH_PL,stroke:b[4],lw:3,a:A});txt(b[0],bx(i),by+40,24,b[4],{w:900,a:A});
    const v=seg(u,T(i)+.6,T(i)+1.2);
    txt(b[1],bx(i),500,26,b[2]?GREEN:RED,{w:900,a:v});
    if(b[3])[].concat(b[3]).forEach((l,k)=>txt(l,bx(i),540+k*22,16,DIM,{w:700,a:v}))});
  // 磁石
  rr(mx-48,my-26,96,52,8,{fill:RED,a:A});rr(mx-48,my-26,48,52,8,{fill:BLUE,a:A});txt('N',mx-24,my,20,'#0a1526',{w:900,a:A});txt('S',mx+24,my,20,'#0a1526',{w:900,a:A});
  },'cool');
cap(.5,5.6,'磁石を近づける。SUS304 はつかない。SUS430 や炭素鋼は、つく。');cap(6,10.6,'銅はつかない。ただし SUS304 も、強く冷間加工すると、少しつくことがある。');ev(2.4,'tick');ev(4.5,'tick');

// 9 まとめ
scene(11,'まとめ',TAGH,(u,d,t)=>{bgPlant(t);
  G4(u,[['硬さの物差し','押しこむ物と力が違う、別々の物差し',BLUE],['「以下」と「以上」','納める上限と、硬くして使う下限',GOLD],['加工硬化','オーステナイト系は、曲げると硬くなる',TEAL],['熱が逃げにくく、よくのびる','およそ 3 分の 1 と、およそ 1.5 倍',RED]],'磁石がつくかは、系統で違う',GOLD2)},'warm');
cap(.5,5,'硬さは、物差しごとに別。「以下」と「以上」で、使い方が分かる。');cap(5.4,10.6,'加工で硬くなり、熱は逃げにくく、よくのびる。磁石は系統で違う。');ev(1,'tick');ev(3,'tick');ev(5,'tick');ev(7,'tick');

// 10 しめ
scene(10,'',TAGH,(u,d,t)=>{endcard(u,t,'こもる熱と、のび。それがひずみのもと。','硬さと熱の性質：TTJ')},'bright');
cap(.8,9,'熱が逃げにくく、よくのびる。その性質は、第 08 章の溶接で、ひずみになって現れる。');ev(2,'big');
