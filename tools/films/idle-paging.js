const TAGP=['IDLE AND PAGING',BLUE];
function ipBox(px,py,w,h,col,name,sub,a=1,hl=0){rr(px-w/2,py-h/2,w,h,14,{fill:'rgba(8,16,30,.96)',stroke:col,lw:hl?4:2.5,a,glow:hl?col:null});txt(name,px,py-(sub?10:0),22,INK,{w:900,a});if(sub)txt(sub,px,py+20,14,DIM,{w:700,a})}
function ipPh(px,py,s,a=1,o={}){rr(px-22*s,py-38*s,44*s,76*s,8*s,{fill:'rgba(8,16,30,.96)',stroke:o.col||INK,lw:2.5,a,glow:o.glow});rr(px-17*s,py-29*s,34*s,50*s,3*s,{fill:o.on?'rgba(143,211,166,.35)':'rgba(92,195,199,.1)',a});circ(px,py+30*s,3*s,DIM,{a})}
function ipLamp(px,py,on,lab,col){circ(px,py,36,on?col:'#232c3e',{glow:on?col:null,blur:26});circ(px,py,36,on?'#fff':DIM,{stroke:1,lw:3,a:on?.5:.6});txt(lab,px+62,py-8,22,on?col:DIM,{al:'left',w:900});txt(on?'はい':'いいえ',px+62,py+22,16,on?INK:DIM,{al:'left',w:700})}
function ipGrid(x0,y0,a=1){for(let c=0;c<4;c++)for(let r=0;r<2;r++){rr(x0+c*128,y0+r*88,120,80,10,{fill:'rgba(8,16,30,.9)',stroke:DIM,lw:2,a});circ(x0+c*128+60,y0+r*88+40,5,GOLD,{a})}}
function ipRing(px,py,p,col,a=1){if(p>0&&p<1)circ(px,py,10+p*72,col,{stroke:1,lw:2.5,a:(1-p)*.8*a})}

scene(5,'',TAGP,(u,d,t)=>{bgPlant(t);const a=seg(u,.4,1.2);ipPh(640,520,1.6,a*.8);for(let i=0;i<3;i++)ipRing(640,500,((t*.4)+i/3)%1,BLUE,a);txt('zzz',690,470,34,DIM,{w:900,a:a*(.5+.5*Math.sin(t*3))});title('待ち受けと呼び出し','眠っている端末を、どう見つけるか',a,{y:250,size:76})},'deep');
cap(.5,4.6,'使っていない端末は、眠っている。着信があったとき、網はどうやって、端末を見つけるのだろう。');ev(.6,'ding');

scene(12,'3つの「つながり」 ＝ 層がちがう',TAGP,(u,d,t)=>{bgPlant(t);
  const N=[[200,'端末',GREEN],[640,'基地局',GOLD],[1080,'MME',BLUE]];N.forEach((n,i)=>{const a=out(seg(u,.3+i*.3,.9+i*.3));ipBox(n[0],200,170,80,n[2],n[1],'',a)});
  line(285,200,555,200,DIM,2,{dash:[4,8],a:seg(u,.9,1.4)});line(725,200,995,200,DIM,2,{dash:[4,8],a:seg(u,.9,1.4)});
  const B=[[[200,640],306,'RRC：無線の接続',GOLD,2],[[640,1080],306,'S1：基地局とMMEの接続',GOLD,3.4],[[200,1080],376,'ECM：つながっているか（RRC の接続 ＋ S1 の接続）',TEAL,5.2],[[200,1080],456,'EMM：登録されているか（MME が、端末の居場所を知っているか）',BLUE,8]];
  B.forEach(b=>{const a=seg(u,b[4],b[4]+.8);if(a>0){const y=b[1];path([[b[0][0],y-14],[b[0][0],y],[b[0][1],y],[b[0][1],y-14]],a,b[3],3.5);txt(b[2],(b[0][0]+b[0][1])/2,y+30,b[0][1]-b[0][0]>500?21:18,b[3],{w:900,a})}});
  pill('「登録されている」と「つながっている」は、別のこと',640,590,GOLD,{a:seg(u,10,10.6),size:20})},'cool');
cap(.5,4.6,'端末と網のつながりは、層で分けて考える。まず、端末と基地局の間の、無線の接続。基地局とMMEの間にも、接続がある。');
cap(4.9,11.5,'この2つがそろって、「つながっている」。さらに別の話として、MMEが端末の居場所を知っている状態が、「登録されている」だ。');ev(2,'tick');ev(3.4,'tick');ev(5.2,'tick');ev(8,'tick');ev(10,'ok');

scene(14,'4つの顔 ＝ 登録とつながりの組み合わせ',TAGP,(u,d,t)=>{bgPlant(t);
  const PH=[['電源を入れた直後',0,0,['網は、端末を知らない']],['Attach の最中',0,1,['つながってはいるが、','登録は、まだ終わっていない']],['通信中',1,1,['登録もつながりもある。','データが流れる']],['待ち受け中',1,0,['登録は残る。MME は、','居場所を TAI list の単位で知っている']]];
  const T0=1,DT=3,cur=Math.min(3,Math.max(0,Math.floor((u-T0)/DT)));const st=PH[cur];
  ipPh(210,330,1.9,1,{on:st[2]&&st[1],glow:st[2]?GREEN:null});if(cur===3)txt('zzz',262,250,34,INK,{w:900,a:.4+.4*Math.sin(t*3)});if(cur===2)for(let i=0;i<4;i++){const p=((t*.5)+i/4)%1;circ(300+p*180,330,6,GOLD2,{glow:GOLD,a:1-Math.abs(p-.5)*.6})}
  ipLamp(480,260,st[1],'登録されている',BLUE);ipLamp(480,410,st[2],'つながっている',TEAL);
  const a=out(seg(u,T0+cur*DT,T0+cur*DT+.5));card(790,230,430,210,GOLD,1,0);txt(st[0],1005,275,26,GOLD,{w:900});st[3].forEach((l,k)=>txt(l,1005,335+k*32,19,INK,{w:700,a}));
  PH.forEach((p,i)=>{const on=i<=cur&&u>=T0;circ(250+i*260,560,15,i===cur&&u>=T0?GOLD:(on?TEAL:DIM),{a:on?1:.45});txt(String(i+1),250+i*260,560,15,on?'#0b1220':INK,{w:900});txt(p[0],250+i*260,598,15,i===cur?INK:DIM,{w:700});if(i<3)line(268+i*260,560,232+(i+1)*260,560,DIM,2,{a:.6})})},'warm');
cap(.5,8,'電源を入れた直後は、どちらもない。Attachの最中は、つながってはいるが、まだ登録は終わっていない。');
cap(8.3,13.5,'通信中は、両方ある。そして待ち受け中は、つながりだけが切れ、登録は残る。登録されていても、つながってはいない。');ev(1,'tick');ev(4,'tick');ev(7,'ok');ev(10,'tick');

scene(14,'居場所の登録 ＝ 一覧を大きくするか、小さくするか',TAGP,(u,d,t)=>{bgPlant(t);
  const P=[[64,'大きな TAI list',BLUE],[704,'小さな TAI list',TEAL]];
  P.forEach((p,i)=>{const x0=p[0],y0=240,a=out(seg(u,.3+i*.3,.9+i*.3));txt(p[1],x0+256,190,24,p[2],{w:900,a});ipGrid(x0,y0,a);
    if(!i)rr(x0-8,y0-8,528,192,14,{stroke:p[2],lw:3,a,glow:p[2]});else for(let c=0;c<4;c++)rr(x0+c*128-4,y0-6,128,188,12,{stroke:p[2],lw:2.5,a:a*.9})});
  const k=seg(u,1.6,7.6),ph=[ [64,0],[704,1] ];
  ph.forEach(q=>{const px=q[0]+60+k*392;if(u>1.2){ipPh(px,240+40,.55,1,{col:GREEN,glow:GREEN});}});
  [1,2,3].forEach(c=>{const kc=(128*c-4-60)/392,tu=1.6+kc*6,f=seg(u,tu,tu+1.2);if(f>0&&f<1){const px=704+128*c-4;ipRing(px,280,f,RED);pill('TAU',px,214,RED,{a:1-f*.5,size:15})}});
  const g=seg(u,8.4,11.4);for(let i=0;i<8;i++){const c=i%4,r=(i/4)|0;ipRing(64+c*128+60,240+r*88+40,(g*1.6+i*.0)%1*(g>0?1:0),BLUE,g>0&&g<1?1:0)}
  for(let r=0;r<2;r++)ipRing(704+3*128+60,240+r*88+40,(g*1.6)%1*(g>0?1:0),TEAL,g>0&&g<1?1:0);
  const f1=seg(u,7.6,8.2);pill('位置の更新（TAU）が、少ない',324,460,BLUE,{a:f1,size:17});pill('位置の更新（TAU）が、多い',964,460,RED,{a:f1,size:17});
  pill('呼び出しの対象が、増える',324,510,RED,{a:seg(u,11.4,12),size:17});pill('呼び出しは、効率的',964,510,GREEN,{a:seg(u,11.4,12),size:17});
  pill('どこまでを一覧にするか。これが、トラッキングエリア設計の核心',640,575,GOLD,{a:seg(u,12.2,12.8),size:18});pill('セルや回数は説明用のイメージ',1090,610,DIM,{a:.8,size:13})},'road');
cap(.5,7.6,'端末には、居場所の一覧、TAI listが渡される。一覧のなかなら、動き回っても、位置を知らせなくていい。');
cap(7.9,13.5,'一覧が大きいと、位置の更新は減る。けれど、呼び出すセルが増える。小さいと、その逆になる。');ev(1.6,'tick');ev(3.7,'no');ev(5.6,'no');ev(7.6,'no');ev(8.6,'whoosh');

scene(13,'TAU ＝ 位置の更新が起きるとき',TAGP,(u,d,t)=>{bgPlant(t);
  const CX=[185,370,555],CY=240,EM=[640,520];
  const inList=u<5.2?[1,1,0]:[1,1,1];
  CX.forEach((cx,i)=>{const a=out(seg(u,.3+i*.2,.9+i*.2));rr(cx-80,CY-60,160,120,12,{fill:'rgba(8,16,30,.9)',stroke:i<2?BLUE:RED,lw:i<2||u>5.6?2.5:2,a});circ(cx,CY-30,5,GOLD,{a});if(i===2)txt(u<5.2?'リストに ない':'リストに 加わる',cx,CY-88,15,u<5.2?RED:GREEN,{w:900,a:a})});
  rr(95,CY-72,360,144,16,{stroke:BLUE,lw:3,glow:BLUE,a:seg(u,1,1.6)*(1-seg(u,5.2,5.6)*0)});if(u>5.8)rr(95,CY-72,540,144,16,{stroke:GREEN,lw:3,a:seg(u,5.8,6.4)});
  txt('いまの TAI list',275,CY-92,16,BLUE,{w:900,a:seg(u,1,1.6)});
  const k=seg(u,1.4,4.6),px=140+k*440;ipPh(px,CY+10,.55,seg(u,1,1.4),{col:GREEN,glow:GREEN});
  const mm=out(seg(u,.5,1));ipBox(EM[0],EM[1],200,80,BLUE,'MME','',mm);
  if(u>4.7&&u<6.6)packet([[555,CY+64],[EM[0],EM[1]-40]],seg(u,4.7,6.6),'',RED);if(u>6.8&&u<8.2)packet([[EM[0],EM[1]-40],[555,CY+64]],seg(u,6.8,8.2),'',GREEN);
  const rx=1010,ry=300,f=seg(u,8.6,11.6);txt('周期タイマー',rx,ry-120,19,TEAL,{w:900,a:seg(u,8,8.6)});circ(rx,ry,70,DIM,{stroke:1,lw:6,a:seg(u,8,8.6)*.5});x.save();x.globalAlpha=seg(u,8,8.6);x.strokeStyle=TEAL;x.lineWidth=8;x.lineCap='round';x.shadowColor=TEAL;x.shadowBlur=14;x.beginPath();x.arc(rx,ry,70,-Math.PI/2,-Math.PI/2+f*Math.PI*2);x.stroke();x.restore();txt('T3412',rx,ry,22,INK,{w:900,a:seg(u,8,8.6)});
  if(u>11.6&&u<12.8)packet([[rx-70,ry+10],[EM[0]+90,EM[1]-35]],seg(u,11.6,12.8),'',TEAL);
  pill('TAU の要求を送る',470,450,RED,{a:seg(u,4.8,5.2)*(1-seg(u,6.6,7)),size:16});pill('新しい TAI list をもらう',470,450,GREEN,{a:seg(u,6.9,7.3),size:16});
  pill('一覧の中なら、動いても何も送らない',275,400,BLUE,{a:seg(u,2,2.6)*(1-seg(u,4.6,5)),size:16});pill('一覧にない TA に入ったら、TAU',275,400,RED,{a:seg(u,5,5.6),size:16});
  pill('登録されたまま、位置と一覧が更新される。Attach ではない',640,610,GOLD,{a:seg(u,7.2,7.8),size:18});pill('もう1つの契機。時間が来たら、生きていると知らせる',1040,450,TEAL,{a:seg(u,9.6,10.2),size:15})},'cool');
cap(.5,7.8,'一覧のなかを動くあいだは、何も送らない。一覧にない場所に入ると、端末は位置の更新、TAUを送り、新しい一覧をもらう。');
cap(8.1,12.5,'もう1つの契機が、周期タイマーだ。時間が来ると、端末は、生きていると知らせる。値は網が指定する。');ev(1.4,'tick');ev(4.7,'whoosh');ev(6.8,'ok');ev(11.6,'ping');

scene(15,'呼び出し ＝ 眠っている端末を、起こす',TAGP,(u,d,t)=>{bgPlant(t);
  const SG=[330,470],MM=[330,190],EB=[700,900,1100],PH=[900,470],awake=u>10.6;
  rr(615,120,570,140,18,{stroke:BLUE,lw:3,a:seg(u,6,6.6),glow:BLUE});txt('TAI list の範囲',900,106,17,BLUE,{w:900,a:seg(u,6,6.6)});
  line(190,470,290,470,GOLD,6,{a:.8});line(330,230,330,430,BLUE,3,{a:.8});line(405,190,1030,190,BLUE,3,{a:.8});
  ipBox(110,470,150,80,DIM,'下りのデータ','',1);ipBox(SG[0],SG[1],150,80,GOLD,'S-GW','',1,u>3&&u<7);ipBox(MM[0],MM[1],150,80,BLUE,'MME','',1,u>5&&u<8);EB.forEach(e=>ipBox(e,190,130,80,GOLD,'基地局','',1,u>7&&u<10));
  for(let i=0;i<3;i++){const a=seg(u,3.2+i*.3,3.6+i*.3);rr(SG[0]-45+i*34,520,28,22,4,{fill:GOLD2,stroke:GOLD,lw:2,a});}
  txt('溜めておく',SG[0],566,15,GOLD,{w:900,a:seg(u,3.6,4.2)});
  if(u>1&&u<3)packet([[185,470],[255,470]],seg(u,1,3),'着信',GOLD);
  if(u>4&&u<6.2)packet([[330,430],[330,230]],seg(u,4,6.2),'データが届いた',BLUE);
  EB.forEach((e,i)=>{if(u>6.8&&u<9)packet([[405,190],[e-72,190]],seg(u,6.8,9),'',BLUE)});
  if(u>9){const g=seg(u,9,12);EB.forEach(e=>{for(let k=0;k<2;k++){const p=((g*1.3)+k*.5)%1;if(g>0&&g<1){x.save();x.globalAlpha=(1-p)*.7*(1-seg(u,11.6,12));x.strokeStyle=BLUE;x.lineWidth=2.5;x.beginPath();x.arc(e,235,20+p*250,.15*Math.PI,.85*Math.PI);x.stroke();x.restore()}}})}
  pill('端末の呼び名で、一斉に呼び出す',640,300,BLUE,{a:seg(u,7.4,8),size:17,fill:'rgba(6,12,24,.97)'});
  ipPh(PH[0],PH[1],1.2,1,{on:awake,col:awake?GREEN:INK,glow:awake?GREEN:null});txt('端末',PH[0],PH[1]+66,16,INK,{w:900});if(!awake)txt('zzz',PH[0]+40,PH[1]-48,30,INK,{w:900,a:.4+.4*Math.sin(t*3)});
  pill('呼び出しに応じて、つながっている状態へ',PH[0]+40,PH[1]+98,GREEN,{a:seg(u,11.2,11.8),size:16});
  txt('呼び出しの中身：端末の呼び名（S-TMSI）、IMSI を 1024 で割った余り、TAI list など',640,606,16,DIM,{w:700,a:seg(u,8.6,9.4)})},'tense');
cap(.5,6.4,'着信があった。端末は待ち受けで、基地局への道がない。S-GWは、届いたデータを一時的に溜め、MMEに知らせる。');
cap(6.7,14.5,'MMEは、端末の居場所の一覧にある基地局へ、呼び出しを送る。基地局が一斉に呼ぶと、端末が起きて、応じる。');ev(1,'whoosh');ev(4,'whoosh');ev(6.8,'whoosh');ev(9,'alarm');ev(10.6,'wake');

scene(15,'眠る時間 ＝ 省電力と、届くこと',TAGP,(u,d,t)=>{bgPlant(t);
  const X0=250,W=960,R=[[170,'DRX',GREEN],[320,'eDRX',TEAL],[470,'PSM',GOLD]],k=seg(u,1,12.5),PX=X0+k*W;
  R.forEach((r,i)=>{const a=out(seg(u,.3+i*.4,.9+i*.4));txt(r[1],130,r[0]+22,34,r[2],{w:900,a});rr(X0,r[0],W,44,8,{fill:'rgba(8,16,30,.94)',stroke:DIM,lw:2,a})});
  const on=[];
  for(let n=0;n<8;n++)on.push([0,X0+50+n*118,18,GREEN]);
  [0,1].forEach(n=>{on.push([1,X0+40+n*500,150,TEAL])});on.push([2,X0+16,90,GOLD]);on.push([2,X0+820,40,GOLD]);
  on.forEach(b=>{const y=R[b[0]][0],lit=PX>=b[1]&&PX<=b[1]+b[2];rr(b[1],y+4,b[2],36,5,{fill:b[3],a:lit?.95:.45,glow:lit?b[3]:null});if(b[0]===1)for(let q=0;q<4;q++)rr(b[1]+14+q*34,y+12,12,20,3,{fill:'rgba(5,10,20,.7)'})});
  const h=seg(u,5.4,6);if(h>0){for(let q=0;q<10;q++)line(X0+120+q*60,R[2][0]+42,X0+150+q*60,R[2][0]+2,RED,2,{a:.35*h});txt('呼べない',X0+440,R[2][0]+22,16,RED,{w:900,a:h})}
  txt('ページング機会',X0+59,R[0][0]-14,14,GREEN,{w:900,a:seg(u,1.5,2.1)});txt('受けられる「窓」（PTW）',X0+115,R[1][0]-14,14,TEAL,{w:900,a:seg(u,1.5,2.1)});txt('T3324',X0+61,R[2][0]-14,14,GOLD,{w:900,a:seg(u,1.5,2.1)});txt('次の TAU',X0+840,R[2][0]-14,14,GOLD,{w:900,a:seg(u,1.5,2.1)});
  R.forEach(r=>line(PX,r[0]-4,PX,r[0]+48,INK,2.5,{a:seg(u,1,1.3)*.9,glow:INK}));
  [['呼び出しの機会だけ起きて、受信する',R[0][0]+72,0.8],['間隔を長くする。呼べるのは、窓（PTW）の間だけ',R[1][0]+72,1.2],['一定時間（T3324）のあと、受信を止める。次の TAU か、自分が起きるまで呼べない',R[2][0]+72,1.6]].forEach((l,i)=>txt(l[0],X0,l[1],17,INK,{al:'left',w:700,a:seg(u,l[2],l[2]+.6)}));
  txt('間隔は、LTE-M で約 43.7 分、NB-IoT で約 2.9 時間まで延ばせる',X0,R[1][0]+98,14,DIM,{al:'left',w:700,a:seg(u,6.5,7.1)});txt('周期は、数日以上にも設定できる',X0,R[2][0]+98,14,DIM,{al:'left',w:700,a:seg(u,9,9.6)});
  pill('PSM のあいだは、登録されているのに、届かない',640,612,RED,{a:seg(u,11.4,12),size:19})},'deep');
cap(.5,5.6,'待ち受けの端末は、ずっと聞いているわけではない。決まった呼び出しの機会だけ起きる。これが、DRXだ。');
cap(5.9,10.5,'IoT機器は、さらに間隔を延ばす。eDRXは、呼べる窓を持つ。PSMは、一定時間のあと、受信を完全に止める。');
cap(10.8,14.5,'電池をもたせるかわりに、呼べる時間は減る。PSMの端末は、登録されたままでも、呼び出しは届かない。');ev(1,'tick');ev(6,'down');ev(11.4,'no');

scene(10,'取りちがえやすいところ',TAGP,(u,d,t)=>{bgPlant(t);R3(u,[['「登録されている」は、「つながっている」ではない','待ち受け中も、登録はされたまま。通信できるかは、つながりの層で見る',BLUE],['TAU は、Attach ではない','登録されたまま、位置と TAI list が更新される',GOLD],['「着信しない」の典型的な原因','TAU が遅れると、MME が持つ位置が古くなり、呼び出しが空振りする',RED]],'登録と、つながりと、居場所は、別々に見る',GOLD)},'bright');
cap(.5,5.6,'登録されていることと、つながっていることは別だ。TAUは、登録しなおすことでもない。');
cap(5.9,9.5,'位置の更新が遅れると、呼び出しは、端末のいない基地局にだけ届く。着信しない、典型的な原因だ。');for(let i=0;i<3;i++)ev(.6+i*2.6,'ok');

scene(14,'',TAGP,(u,d,t)=>{endcard(u,t,'つながる前に、まず呼ぶ。','待ち受けと呼び出し：眠る端末と、居場所の台帳')},'bright');
cap(.8,6.5,'5Gでも、名前は変わるが、居場所の登録と呼び出しの考え方は引き継がれる。');ev(2,'big');
