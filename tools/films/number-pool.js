const TAGN=['NUMBERS AS A RESOURCE',TEAL];
// ---------- 台本内の小さな部品（np 接頭辞）----------
const npL=(a,b,k)=>a+(b-a)*k;
function npBox(px,py,w,h,label,col,a=1,o={}){rr(px,py,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:o.lw||3,a,glow:o.glow?col:null,dash:o.dash});if(label)txt(label,px+w/2,py+h/2-(o.sub?11:0),o.size||19,o.tc||INK,{w:900,a});if(o.sub)txt(o.sub,px+w/2,py+h/2+16,o.ss||14,o.sc||DIM,{w:700,a})}
function npCell(px,py,col,a=1,o={}){rr(px,py,26,20,4,{fill:o.fill||col,stroke:col,lw:1.5,a:a*(o.fa??.7),dash:o.dash})}
function npNote(a=1){txt('図は説明用のイメージ',1244,700,14,DIM,{al:'right',w:700,a})}
function npEnv(px,py,col,a=1){rr(px-20,py-14,40,28,5,{fill:'#1c2431',stroke:col,lw:2.5,a,glow:col,blur:10});x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=2;x.beginPath();x.moveTo(px-20,py-14);x.lineTo(px,py+2);x.lineTo(px+20,py-14);x.stroke();x.restore()}
function npPhone(px,py,col,a=1,label,on=0){rr(px-34,py-56,68,112,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a,glow:on?col:null,blur:16});if(label)txt(label,px,py-4,34,col,{w:900,a});circ(px,py+44,3.5,col,{a:a*.8})}
function npBlk(px,py,col,a=1,s=1){rr(px-14*s,py-10*s,28*s,20*s,5,{fill:col,a:a*.9,glow:col,blur:8});rr(px-14*s,py-10*s,28*s,20*s,5,{stroke:'#fff',lw:1.2,a:a*.5})}
// 門。open 0=閉 1=開
function npGate(gx,y,open,a=1,hh=42){const h=8+2*hh*(1-open);rr(gx-14,y-hh-8,28,8,3,{fill:DIM,a});rr(gx-14,y+hh,28,8,3,{fill:DIM,a});rr(gx-6,y-hh,12,h,3,{fill:mix(RED,GREEN,open),a,glow:open<.5?RED:GREEN,blur:10})}
// 区切りつきの補間。K=[[秒,x,y],…]
function npKey(u,K){if(u<=K[0][0])return[K[0][1],K[0][2]];for(let i=0;i<K.length-1;i++){if(u<K[i+1][0]){const f=ease(seg(u,K[i][0],K[i+1][0]));return[K[i][1]+(K[i+1][1]-K[i][1])*f,K[i][2]+(K[i+1][2]-K[i][2])*f]}}const L=K[K.length-1];return[L[1],L[2]]}
function npTruck(px,py,col,a=1){rr(px-8,py-28,54,38,5,{fill:'rgba(8,16,30,.95)',stroke:col,lw:2.5,a,glow:col,blur:10});for(let i=0;i<3;i++)rr(px-2+i*16,py-22,12,22,3,{fill:col,a:a*.7});rr(px-46,py-14,36,24,5,{fill:'rgba(8,16,30,.95)',stroke:col,lw:2.5,a});circ(px-30,py+14,8,'#05080e',{a});circ(px-30,py+14,8,col,{stroke:1,lw:2,a});circ(px+30,py+14,8,'#05080e',{a});circ(px+30,py+14,8,col,{stroke:1,lw:2,a})}
function npWaves(px,py,t,col,a=1){for(let i=0;i<3;i++){const p=((t*.7)+i/3)%1;x.save();x.globalAlpha*=a*(1-p);x.strokeStyle=col;x.lineWidth=3;x.shadowColor=col;x.shadowBlur=8;x.beginPath();x.arc(px,py,14+p*34,-Math.PI*.85,-Math.PI*.15);x.stroke();x.restore()}}

// 1 題：6 つの識別子が、プールの皿に落ちて弾む
scene(6,'',TAGN,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  const L=['IMSI','MSISDN','ICCID','IMEI','EID','IP'],C=[GOLD,TEAL,BLUE,GREEN,GOLD,TEAL];
  rr(120,470,1040,110,28,{stroke:DIM,lw:2.5,a:seg(u,.3,1),dash:[8,8]});txt('限りある資源',640,620,26,GOLD2,{w:700,a:seg(u,2.4,3.2)});
  L.forEach((s,i)=>{const tt=u-(1+i*.3);if(tt<0)return;const px=215+i*170,k=seg(tt,0,.45),y=tt<.45?npL(300,520,k*k):520-Math.abs(Math.sin((tt-.45)*9))*28*Math.exp(-(tt-.45)*2.6);pill(s,px,y,C[i],{size:24,a:seg(tt,0,.15)})});
  title('番号と識別子の資源管理','採番・再利用・経路',a,{y:190,size:76})},'deep');
cap(1,5.6,'番号や識別子は、限りのある資源だ。採番から再利用、経路までを、どう管理するかの話だ。');for(let i=0;i<6;i++)ev(1.45+i*.3,'blip');ev(.6,'ding');

// 2 識別子は、発番・在庫・経路の 3 つの持ち場を通る。持ち場は別の人
scene(10,'識別子ごとに、3 つを分けて考える',TAGN,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.2,.8)),BY=450,SX=[260,640,1020],S0=1.1,GAP=.85,V=200;
  const TK=['IMSI','MSISDN','ICCID','IMEI','EID','IP'],TC=[GOLD,TEAL,BLUE,GREEN,GOLD,TEAL];
  rr(70,BY-14,1140,28,14,{fill:'rgba(147,160,181,.08)',stroke:'rgba(147,160,181,.45)',lw:2,a:a0});
  line(90,BY,1190,BY,'rgba(147,160,181,.35)',2,{a:a0,dash:[10,14],off:-u*50});
  const ST=[['発番',GOLD,'別の部門'],['在庫',TEAL,'在庫の担当'],['経路',BLUE,'網の担当']];
  ST.forEach((s,i)=>{const a=out(seg(u,.4+i*.3,1+i*.3)),px=SX[i];card(px-105,225,210,160,s[1],a,0);txt(s[0],px,258,32,s[1],{w:900,a});
    line(px,BY+16,px,494,s[1],2,{a:a*.6,dash:[3,7]});person(px,548,'',s[1],a);txt(s[2],px,622,26,INK,{w:900,a})});
  // 発番：押印の輪
  const a1=out(seg(u,.4,1));circ(260,320,24,GOLD,{stroke:1,lw:3,a:a1,glow:GOLD});txt('＋',260,321,30,GOLD,{w:900,a:a1});
  TK.forEach((s,i)=>{const p=seg(u,S0+i*GAP-.1,S0+i*GAP+.5);if(p>0&&p<1)ring(260,320,26+p*22,GOLD,1-p,3)});
  // 在庫：枠が 1 つずつ減る
  for(let k=0;k<12;k++){const gone=k<6&&u>S0+k*GAP+(640-260)/V;npCell(547+(k%6)*32,300+Math.floor(k/6)*28,TEAL,a0*seg(u,.8,1.4),{dash:gone?[3,3]:null,fill:gone?'rgba(147,160,181,.15)':null,fa:gone?1:.8})}
  // 経路：分かれ道と、通るたびに灯るランプ
  const lamp=Math.max(...TK.map((s,i)=>win(u,S0+i*GAP+(1020-260)/V-.1,S0+i*GAP+(1020-260)/V+.3,.12)));
  circ(1020,320,24,BLUE,{stroke:1,lw:3,a:out(seg(u,.7,1.3)),glow:lamp>.3?BLUE:null});circ(1020,320,12,BLUE,{a:out(seg(u,.7,1.3))*(.25+.75*lamp)});
  line(1020,346,992,376,BLUE,3,{a:a0});line(1020,346,1048,376,BLUE,3,{a:a0});
  // 識別子（札）が帯を流れる
  TK.forEach((s,i)=>{const s0=S0+i*GAP;if(u<s0)return;const px=260+(u-s0)*V;if(px>1190)return;pill(s,px,BY,TC[i],{size:22,a:seg(u,s0,s0+.2)*(1-seg(px,1130,1190))})});
  // つなぎ目
  const sm=seg(u,6.2,7);[450,830].forEach(px=>{line(px,222,px,500,RED,2.5,{a:sm,dash:[7,7]});pill('つなぎ目',px,200,RED,{size:20,a:sm})})},'warm');
cap(.4,5,'電話番号（MSISDN）、SIM の番号（ICCID）、端末の番号（IMEI）などがある。');
cap(5.1,9.6,'発番、在庫、経路。3 点を分けると、担当部門とつなぎ目が見える。');
for(let i=0;i<6;i++)ev(1.1+i*.85,'blip');ev(6.2,'tick');

// 3 1 回線に 1 つの電話番号を前提にした門で、列が詰まる
const NP3=[{y:300,lab:'音声のある回線',tag:['電話番号',GREEN],blk:0,n:7},{y:440,lab:'データ専用の回線',tag:null,blk:1,n:6},{y:580,lab:'IoT の回線',tag:['機器向け番号帯',TEAL],blk:1,n:6}];
const NP3R=7.4,NP3V=230;
function np3S(L,j){return j<4||!L.blk?.6+j*1.1:NP3R+1.6+(j-4)*1.0}
function np3X(L,j,u){const s=np3S(L,j);if(u<s)return null;const free=110+(u-s)*NP3V;if(!L.blk||j>=4)return free;const stop=650-j*150,ta=s+(stop-110)/NP3V,tl=NP3R+j*.3;if(u<ta)return free;if(u<tl)return stop;return stop+(u-tl)*360}
scene(12,'IMSI と電話番号は、一対一とはかぎらない',TAGN,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.2,.8)),ph2=u>=NP3R;
  pill('システムの前提：1 回線に 1 つの電話番号',640,190,RED,{a:seg(u,.3,.9)*(1-seg(u,NP3R-.4,NP3R)),size:22});
  pill('電話番号を、任意の項目にする',640,190,GREEN,{a:seg(u,NP3R,NP3R+.5),size:22});
  NP3.forEach((L,i)=>{const y=L.y;
    txt(L.lab,60,y-52,26,INK,{al:'left',w:900,a:a0});
    rr(60,y-6,1000,12,6,{fill:'rgba(147,160,181,.08)',stroke:'rgba(147,160,181,.35)',lw:1.5,a:a0});
    const open=L.blk?seg(u,NP3R-.3,NP3R+.3):1;npGate(720,y,open,a0);
    let any=0;
    for(let j=0;j<L.n;j++){const px=np3X(L,j,u);if(px===null||px>1100)continue;
      const s=np3S(L,j),stop=650-j*150,ta=s+(stop-110)/NP3V,stuck=L.blk&&j<4&&u>=ta&&u<NP3R+j*.3,al=seg(u,s,s+.25)*(1-seg(px,1010,1090));
      if(px>980&&px<1090)any=1;
      rr(px-42,y-19,84,38,9,{fill:'rgba(8,16,30,.95)',stroke:stuck?RED:GOLD,lw:2.5,a:al,glow:stuck?RED:GOLD,blur:10});txt('IMSI',px,y,22,INK,{w:900,a:al});
      if(L.tag)pill(L.tag[0],px,y+38,L.tag[1],{size:16,a:al});else txt('番号なし',px,y+38,18,DIM,{w:700,a:al})}
    npBox(1090,y-30,150,60,'登録',any?GREEN:BLUE,a0,{size:22,glow:any});
    if(L.blk&&!ph2){const k=seg(u,3.6+i*.3,4.1+i*.3);txt('✕',830,y,40,RED,{w:900,a:k});txt('止まる',925,y,24,RED,{w:900,a:k})}});
  txt('登録の門',720,238,20,DIM,{w:700,a:a0});
  txt('開通',1165,664,22,GREEN,{w:900,a:seg(u,9.4,10)})},'tense');
cap(.4,4.4,'音声の回線は電話番号と対に見える。データ専用や IoT は違う。');
cap(4.6,7.2,'「1 回線に 1 つ」を前提にすると、登録で止まる。');
cap(7.6,11.6,'電話番号を任意の項目にすれば、電話番号のない回線も開通できる。');
ev(3.4,'no');ev(3.7,'no');ev(NP3R,'ok');ev(8.4,'tick');ev(9.4,'ok');

// 4 数える在庫と、数えない番号
scene(8,'数える在庫と、数えない番号',TAGN,(u,d,t)=>{bgPlant(t);
  const a0=out(seg(u,.2,.8));
  rr(50,215,520,350,16,{stroke:DIM,lw:2.5,a:a0});txt('通常の番号',80,250,26,GOLD,{al:'left',w:900,a:a0});
  const AS=k=>[104+(k%8)*58,303+Math.floor(k/8)*38],BS=k=>[124+k*56,494];
  const arrived=[0,1,2].filter(r=>u>=4.4+r*.5+.7).length,N=20+arrived;
  txt('数える在庫',372,250,22,INK,{al:'right',w:700,a:a0});txt(String(N),392,250,40,GOLD,{al:'left',w:900,a:a0,glow:arrived&&u<6.6?GOLD:null});
  for(let k=0;k<24;k++){const c=AS(k),lit=k<20;rr(c[0]-24,c[1]-15,48,30,6,{fill:lit?'rgba(217,184,74,.55)':null,stroke:GOLD,lw:lit?1.5:1.5,dash:lit?null:[4,4],a:a0*seg(u,.4+k*.01,.9+k*.01)*(lit?1:.55)})}
  rr(70,425,480,120,12,{stroke:GREEN,lw:2.5,a:a0,dash:[8,6]});txt('寝かせ期間',92,448,24,GREEN,{al:'left',w:900,a:a0});txt('在庫に数えない',280,448,20,GREEN,{al:'left',w:700,a:a0});
  for(let k=0;k<8;k++){const c=BS(k);rr(c[0]-24,c[1]-15,48,30,6,{stroke:DIM,lw:1.5,dash:[4,4],a:a0*.5})}
  npBox(590,420,100,54,'解約',RED,a0,{size:22});
  for(let r=0;r<3;r++){const ra=1+r*.5,lt=4.4+r*.5;let c;
    if(u<ra-.7)continue;
    if(u<ra)c=[npL(640,BS(r)[0],ease((u-(ra-.7))/.7)),npL(447,BS(r)[1],ease((u-(ra-.7))/.7))];
    else if(u<lt)c=BS(r);else c=[npL(BS(r)[0],AS(20+r)[0],ease(seg(u,lt,lt+.7))),npL(BS(r)[1],AS(20+r)[1],ease(seg(u,lt,lt+.7)))];
    const k=seg(u,lt-.1,lt+.7),col=mix(DIM,GOLD,k);
    rr(c[0]-24,c[1]-15,48,30,6,{fill:mix('#2a3447',GOLD,k*.8),stroke:col,lw:2.5,glow:k>.3?GOLD:null,blur:12,a:a0});
    if(u>=ra&&u<lt){rr(c[0]-22,c[1]+19,44,6,3,{fill:'#253044'});rr(c[0]-22,c[1]+19,44*seg(u,ra,lt),6,3,{fill:GREEN})}}
  // 右：機器向けの番号帯は、別に持つ
  rr(720,215,510,350,16,{stroke:TEAL,lw:2.5,a:a0});txt('機器向けの番号帯',752,250,26,TEAL,{al:'left',w:900,a:a0});txt('通常の番号とは、分けて持つ',752,284,20,INK,{al:'left',w:700,a:seg(u,1.4,2)});
  for(let k=0;k<28;k++){const gx=758+(k%7)*62,gy=330+Math.floor(k/7)*46;rr(gx,gy,52,34,7,{fill:'rgba(92,195,199,'+(.28+.18*Math.sin(t*2+k))+')',stroke:TEAL,lw:1.5,a:a0*seg(u,.8+k*.015,1.3+k*.015)})}
  npNote(seg(u,1,1.6))},'cool');
cap(.4,4.2,'電話番号はブロックで管理する。機器向けの番号帯は、別に持つ。');
cap(4.5,7.6,'寝かせ期間の番号は、在庫に数えない。');
ev(1,'drop');ev(1.5,'drop');ev(2,'drop');ev(5.1,'up');ev(5.6,'up');ev(6.1,'up');

// 5 在庫は、先の見通しで：同じ大口契約でも、動き出す時点で結果が分かれる
const NP5=[{y:340,lab:'いまの数を見て動く',col:RED,leave:4.1},{y:550,lab:'先の見通しで動く',col:GREEN,leave:.4}],NP5T=4.4;
function np5Base(u){return u<3?.8-.04*u:u<3.5?npL(.68,.2,ease((u-3)/.5)):Math.max(0,.2-.07*(u-3.5))}
function np5Lev(u,arr){return u<arr?np5Base(u):Math.min(1,np5Base(arr)+.8*seg(u,arr,arr+.9))}
scene(12,'在庫は、いまの数ではなく見通しで',TAGN,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.2,.8));
  NP5.forEach((R,i)=>{const y=R.y,arr=R.leave+NP5T,lev=np5Lev(u,arr),n=Math.ceil(lev*15-.001),empty=lev<.01&&u<arr&&u>3;
    txt(R.lab,90,y-62,26,R.col,{al:'left',w:900,a:a0});
    rr(80,y-34,330,68,12,{fill:'rgba(8,16,30,.95)',stroke:empty?RED:(lev<.2?GOLD:DIM),lw:3,a:a0,glow:empty?RED:null});
    for(let k=0;k<15;k++)rr(92+k*21,y-22,18,44,4,{fill:k<n?(lev<.2?RED:GOLD):'rgba(147,160,181,.12)',a:a0*(k<n?.85:1)});
    if(empty)txt('枯渇',245,y,36,RED,{w:900,a:.6+.4*Math.sin(u*9),glow:RED});
    // 大口の契約
    const ct=win(u,2.6,4.2,.3);if(ct>0){pill('大口の契約が、いっぺんに',600,y-62,GOLD,{size:20,a:ct});arrow(470,y-44,360,y-20,GOLD,{a:ct,lw:2.5,h:9})}
    // 道とトラック
    line(470,y+27,1220,y+27,'rgba(147,160,181,.4)',2,{a:a0,dash:[6,8]});
    txt('国からの割り当て',1220,y-52,20,DIM,{al:'right',w:700,a:a0});
    const p=seg(u,R.leave,R.leave+NP5T),tx=npL(1180,470,p),ta=u<R.leave?.35:1-seg(u,arr+.9,arr+1.6);
    if(ta>0)npTruck(tx+20,y,i?GREEN:RED,a0*ta);
    if(u>arr+.5)check(445,y,30,GREEN,seg(u,arr+.5,arr+1));
    if(u>R.leave&&u<R.leave+.5)ring(1180,y,20+seg(u,R.leave,R.leave+.5)*30,i?GREEN:RED,1-seg(u,R.leave,R.leave+.5),3)});
  pill('いまの数ではなく、先の見通しで管理する',640,665,GOLD,{a:seg(u,10.2,10.8),size:22});npNote(1)},'cool');
cap(.4,5.2,'大口の契約で、数はある日いっぺんに動く。在庫は、先の見通しで管理する。');
cap(5.5,11.6,'国からの割り当てを待つ間に枯渇しないよう、早めに動く。');
ev(3,'thud');ev(.5,'whoosh');ev(4.2,'whoosh');ev(6.4,'alarm');ev(4.9,'ok');ev(9.4,'ok');

// 6 番号だけでは、事業者が決まらない：照会で道が切りかわり、台帳がずれると門で跳ね返される
const NP6=[[190,395],[360,395],[600,395],[680,395],[780,475],[1100,475],[1190,475]],NP6D=[0,170,410,490,618,938,1028];
function np6At(d){for(let i=0;i<NP6.length-1;i++){if(d<=NP6D[i+1]){const f=(d-NP6D[i])/(NP6D[i+1]-NP6D[i]);return[npL(NP6[i][0],NP6[i+1][0],f),npL(NP6[i][1],NP6[i+1][1],f)]}}return NP6[NP6.length-1]}
function np6D(u,K){if(u<=K[0][0])return null;for(let i=0;i<K.length-1;i++){if(u<K[i+1][0]){return K[i][1]+(K[i+1][1]-K[i][1])*ease(seg(u,K[i][0],K[i+1][0]))}}return K[K.length-1][1]}
scene(12,'番号だけでは、事業者が決まらない',TAGN,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.2,.8)),led=seg(u,5.6,6.2),gOpen=1-seg(u,6.2,6.8);
  pill('番号を見ても、どの事業者か分からない',640,190,GOLD,{a:seg(u,.3,.9)*(1-seg(u,5.4,5.8)),size:22});
  pill('ところが、2 つの台帳がずれると',640,190,RED,{a:seg(u,5.8,6.3),size:22});
  npBox(40,365,150,60,'着信',BLUE,a0,{size:24});
  npBox(360,290,240,150,'',GOLD,a0,{glow:win(u,1.6,3,.2)>.3});txt('照会のデータベース',480,320,22,GOLD,{w:900,a:a0});txt('どの事業者の番号か',480,350,20,DIM,{w:700,a:a0});
  // 道とポイント
  const lev=u<2.2?-1:ease(seg(u,2.2,2.8))*2-1;  // -1=A 側 +1=B 側
  const cols=[DIM,TEAL];
  path([[680,395],[780,315],[930,315]],1,DIM,3,{a:a0*(lev>0?.35:.9)});path([[680,395],[780,475],[930,475]],1,TEAL,3,{a:a0*(lev>0?.95:.35)});
  line(600,395,680,395,DIM,3,{a:a0});
  const ang=lev<0?-Math.atan2(80,100):Math.atan2(80,100);const ang2=npL(-Math.atan2(80,100),Math.atan2(80,100),(lev+1)/2);
  line(680,395,680+Math.cos(ang2)*70,395+Math.sin(ang2)*70,GOLD,6,{a:a0,glow:GOLD});circ(680,395,9,GOLD,{a:a0});
  npBox(930,285,170,60,'事業者 A',DIM,a0,{size:20});npBox(930,445,170,60,'事業者 B',TEAL,a0,{size:20,glow:u>4&&u<5.2});
  // 門（台帳）
  npGate(1130,475,gOpen,a0);
  // 端末
  const ringT=u>4.5&&u<5.5?1:0;npPhone(1215,475,TEAL,a0,'',ringT);if(ringT)npWaves(1215,455,t,TEAL,1);
  // 1 回目：届く
  const d1=np6D(u,[[.9,0],[1.7,290],[2.8,290],[3.8,618],[4.6,938],[4.9,1028]]);
  if(d1!==null&&u<5.2){const q=np6At(d1);circ(q[0],q[1],10,BLUE,{glow:BLUE,blur:22,a:1-seg(u,4.9,5.2)});circ(q[0],q[1],4,'#fff',{a:1-seg(u,4.9,5.2)});if(d1<150)pill('着信',q[0],q[1]-34,BLUE,{size:17})}
  if(u>=1.7&&u<2.8)ring(480,395,20+seg(u,1.7,2.8)*30,GOLD,1-seg(u,1.7,2.8),3);
  if(u>4.8&&u<5.8)check(1215,400,32,GREEN,seg(u,4.8,5.1));
  // 2 回目：ずれていて跳ね返される
  const d2=np6D(u,[[6.4,0],[7.2,290],[7.5,290],[8.4,618],[9.2,946],[9.6,946],[10.4,760]]);
  if(d2!==null&&u<10.8){const q=np6At(d2),bad=d2>=940;circ(q[0],q[1],10,bad?RED:BLUE,{glow:bad?RED:BLUE,blur:22,a:1-seg(u,10.2,10.8)});circ(q[0],q[1],4,'#fff',{a:1-seg(u,10.2,10.8)})}
  if(u>9.2)txt('✕',1145,420,40,RED,{w:900,a:win(u,9.2,11.8,.3)});
  if(u>9.6)txt('届かない',1205,392,22,RED,{w:900,a:seg(u,9.6,10)});
  // 2 枚の台帳
  npBox(150,545,380,70,'',GOLD,led,{});txt('照会のデータベース',340,566,19,GOLD,{w:900,a:led});txt('番号を移した、と記録',340,594,19,INK,{w:700,a:led});
  npBox(750,545,380,70,'',BLUE,led,{});txt('回線の台帳',940,566,19,BLUE,{w:900,a:led});txt('まだ持っている、と記録',940,594,19,INK,{w:700,a:led});
  txt('≠',640,580,56,RED,{w:900,a:led,glow:RED});
  line(1060,545,1128,505,RED,2.5,{a:led,dash:[4,6]})},'road');
cap(.4,5.2,'番号ポータビリティがあると、番号だけでは事業者が決まらない。先に照会する。');
cap(5.6,11.6,'照会のデータベースと回線の台帳がずれると、着信が届かなくなる。');
ev(1.7,'ping');ev(2.5,'click');ev(4.9,'ok');ev(6.3,'no');ev(9.6,'no');

// 7 IMSI の範囲を足すと、相手に作業が出る：相手の門が順に開く
const NP7F=[5.8,7,8.2,9.2,10.4,11.4],NP7Y=i=>215+i*66;
scene(13,'IMSI の範囲を足すと、相手に作業が出る',TAGN,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.2,.8));
  card(40,225,300,330,GOLD,a0,0);txt('IMSI の範囲',190,258,26,GOLD,{w:900,a:a0});
  rr(70,290,240,48,8,{fill:'rgba(217,184,74,.25)',stroke:GOLD,lw:2,a:a0});txt('これまでの範囲',190,314,19,INK,{w:700,a:a0});
  const nw=out(seg(u,1,1.8));rr(70+(1-nw)*200,360,240,48,8,{fill:'rgba(240,248,255,.2)',stroke:INK,lw:3,a:nw,glow:INK});txt('新しい範囲',190+(1-nw)*200,384,22,INK,{w:900,a:nw});
  txt('その SIM',190,445,20,DIM,{w:700,a:nw});chip(190,490,40,{a:nw});
  const lone=Math.max(0,1-NP7F.filter(f=>u>f).length/6);txt('つながらない網が残る',190,600,22,RED,{w:900,a:seg(u,6.4,7)*(lone>0?1:0)});
  for(let i=0;i<6;i++){const y=NP7Y(i),ok=u>NP7F[i],op=seg(u,NP7F[i]-.3,NP7F[i]+.3);
    line(345,384,892,y,'rgba(147,160,181,.22)',1.5,{a:a0,dash:[3,8]});
    npGate(900,y,op,a0,20);
    rr(980,y-26,230,52,10,{fill:'rgba(8,16,30,.95)',stroke:ok?GREEN:BLUE,lw:3,a:a0,glow:ok?GREEN:null});
    txt('相手 '+(i+1),998,y,24,INK,{al:'left',w:900,a:a0});txt(ok?'設定完了':'作業中',1196,y,20,ok?GREEN:GOLD,{al:'right',w:900,a:a0});
    // 文書の配達
    const tt=u-(2.2+i*.18),q=seg(tt,0,1.1);if(q>0&&q<1){npEnv(npL(330,990,ease(q)),npL(300,y,ease(q)),GOLD,a0)}}
  pill('技術情報の交換の文書（IR.21）で知らせる',640,190,GOLD,{a:win(u,1.8,5.4,.4),size:21});
  // SIM の試行
  for(let k=0;k<26;k++){const tau=3.6+k*.42,i=k%6,du=u-tau;if(du<0||du>1.3)continue;const gx=900,y=NP7Y(i),open=(tau+.55)>NP7F[i];let px,py,al=1;
    if(du<.55){const q=ease(du/.55);px=npL(345,gx-20,q);py=npL(384,y,q)}
    else if(open){const q=seg(du,.55,.9);px=npL(gx-20,955,q);py=y;al=1-seg(du,.75,1.05);}
    else{const q=ease(seg(du,.55,1.1));px=npL(gx-20,345,q);py=npL(y,384,q);al=1-seg(du,1,1.3);txt('✕',gx-42,y,28,RED,{w:900,a:win(du,.5,.95,.1)})}
    chip(px,py,32,{a:al,on:1,blur:10})}
  pill('範囲の割り振りは、先の見通しをもって決める',640,650,GREEN,{a:seg(u,11.6,12.2),size:22})},'cool');
cap(.4,4.2,'ローミングの相手は、IMSI の範囲を単位に経路を設定する。');
cap(4.4,8.4,'範囲を足すと、相手の全事業者に作業が出る。');
cap(8.7,12.6,'設定が終わるまで、その範囲の SIM がつながらない網が残る。');
ev(1.4,'tick');for(let i=0;i<6;i++)ev(2.2+i*.18+.9,'blip');for(let i=0;i<6;i++)ev(NP7F[i],'ok');

// 8・9 返されたアドレスを、すぐ使い回さない
// 道（パイプ）を、アドレス X あての通信が流れる。持ち主は A → B
const NPY=455;
function np8Base(u,c){const V=c.V,y=NPY,own=c.own;
  rr(30,y-34,128,68,14,{stroke:DIM,lw:2.5});txt('相手',94,y,26,DIM,{w:900});
  rr(170,y-28,830,56,28,{fill:'rgba(147,160,181,.07)',stroke:'rgba(147,160,181,.45)',lw:2});line(1000,y,1110,y,'rgba(147,160,181,.4)',2,{dash:[4,8]});
  // 出口ごとの在庫
  rr(790,200,330,96,14,{stroke:GOLD,lw:2.5});txt('出口ごとの在庫',955,224,22,GOLD,{w:900});
  // 端末
  const aA=1-seg(u,c.Lt,c.Lt+.6),aB=seg(u,c.Bt-.9,c.Bt-.3);
  if(aA>0)npPhone(1170,y+ease(seg(u,c.Lt,c.Lt+.6))*90,GOLD,aA,'A',own(u)==='A');
  if(aB>0)npPhone(1170,y-(1-aB)*90,TEAL,aB,'B',own(u)==='B');
  // 札（アドレス X）
  const pl=npKey(u,c.plate);rr(pl[0]-40,pl[1]-27,80,54,10,{fill:'rgba(8,16,30,.95)',stroke:GOLD2,lw:3,glow:GOLD2,blur:14});txt('X',pl[0],pl[1]+1,34,GOLD2,{w:900});
  pill('IP アドレス X',1060,y-74,GOLD2,{size:20,a:win(u,.3,2.2,.3)});
  // 通信
  let bad=0,good=0;
  c.pk.forEach(([s,who])=>{const tc=s+(1000-170)/V,tp=s+(1085-170)/V;if(u<s)return;const o=own(tc),col=who==='A'?GOLD:TEAL;
    if(u<tc){npBlk(170+(u-s)*V,y,col,1,1.5);return}
    if(!o){const dt=u-tc;if(dt<.8)npBlk(1000+dt*70,y+dt*dt*420,col,1-seg(dt,.2,.8),1.5);return}
    const miss=o!==who;if(u<tp)npBlk(npL(1000,1085,(u-tc)/(tp-tc)),y,miss?RED:col,1,1.5);
    else{const k=seg(u,tp,tp+.5);if(k<1){ring(1170,y,36+k*40,miss?RED:GREEN,1-k,3)}if(miss)bad++;else if(who==='B')good++}});
  return{bad,good}}
function np8Legend(a=1){npBlk(90,625,GOLD,a,1.1);txt('A あての通信',125,625,22,GOLD,{al:'left',w:900,a});npBlk(360,625,TEAL,a,1.1);txt('B あての通信',395,625,22,TEAL,{al:'left',w:900,a})}
// 8：すぐ渡すと、道に残った A あての通信が B に届く
scene(11,'返されたアドレスを、すぐ使い回さない',TAGN,(u,d,t)=>{bgPlant(t);
  const c={V:200,Lt:3.2,Bt:4.8,own:q=>q<3.2?'A':(q<4.8?null:'B'),
    plate:[[0,1060,NPY],[3.2,1060,NPY],[3.9,955,262],[4.1,955,262],[4.8,1060,NPY]],
    pk:[[-3.8,'A'],[-3.2,'A'],[.7,'A'],[1.2,'A'],[1.7,'A'],[2.2,'A'],[2.7,'A']]};
  const r=np8Base(u,c);np8Legend(1);
  pill('A が使用中',1170,NPY-98,GOLD,{size:20,a:win(u,.3,3,.3)});
  txt('返却',1010,360,26,GREEN,{w:900,a:win(u,3.2,4.4,.3)});
  if(r.bad>0){txt('身に覚えのない通信',1090,570,28,RED,{al:'right',w:900,glow:RED});txt(String(r.bad),1115,570,56,RED,{al:'left',w:900,glow:RED});txt('✕',1170,NPY-100,56,RED,{w:900,a:.5+.5*Math.sin(u*14)})}
  npNote(1)},'warm');
cap(.4,4.4,'IP アドレスは、出口（APN/DNN）ごとの在庫から渡す。返すと在庫へ戻る。');
cap(4.8,10.6,'すぐ別の端末へ渡すと、道に残っていた前の端末あての通信が、次の端末に届く。');
ev(3.2,'tick');ev(4.8,'click');for(let i=0;i<5;i++)ev(5.9+i*.5+.9,'no');

// 9：寝かせてから渡す。道に残った通信は行き先がなく落ち、空になってから B へ
scene(12,'返されたアドレスは、寝かせてから渡す',TAGN,(u,d,t)=>{bgPlant(t);
  const c={V:330,Lt:1.4,Bt:5.3,own:q=>q<1.4?'A':(q<5.3?null:'B'),
    plate:[[0,1060,NPY],[1.4,1060,NPY],[2,955,262],[2.1,955,262],[2.5,1075,360],[4.6,1075,360],[5.3,1060,NPY]],
    pk:[[-2.6,'A'],[-2,'A'],[-.2,'A'],[.2,'A'],[.6,'A'],[1,'A'],[5.3,'B'],[5.8,'B'],[6.3,'B']]};
  const r=np8Base(u,c);np8Legend(1);
  // 寝かせの棚
  const sl=seg(u,1.9,2.4);rr(790,320,330,80,14,{stroke:GREEN,lw:2.5,dash:[8,6],a:sl});txt('寝かせ',812,360,26,GREEN,{al:'left',w:900,a:sl});rr(900,350,120,22,6,{stroke:DIM,lw:2,a:sl});rr(900,350,120*seg(u,2.5,4.6),22,6,{fill:GREEN,a:sl});
  // 道が空になる
  txt('道に残った通信は、行き先がなく落ちる',500,350,26,RED,{w:900,a:win(u,2.4,3.8,.3)});
  txt('道は空になった',500,350,28,GREEN,{w:900,a:win(u,3.9,5.4,.3)});
  if(r.good>0){txt('自分あての通信だけ',1090,570,28,GREEN,{al:'right',w:900});txt(String(r.good),1115,570,56,GREEN,{al:'left',w:900})}
  pill('固定の番号は台帳',360,680,GOLD,{a:seg(u,9,9.6),size:22});pill('IPv6 の扱い',900,680,TEAL,{a:seg(u,9.8,10.4),size:22});
  npNote(1)},'warm');
cap(.4,4.6,'返されたアドレスは、すぐには再利用しない。寝かせる。');
cap(4.9,8.6,'道が空になってから渡せば、次の端末には自分あての通信だけが届く。');
cap(8.8,11.8,'固定で渡す番号は台帳で管理し、IPv6 の扱いも決める。');
ev(1.4,'tick');ev(2,'drop');ev(2.8,'down');ev(3.1,'down');ev(3.4,'down');ev(5.3,'click');ev(8.2,'ok');ev(8.7,'ok');ev(9.2,'tick');

// 10 端末の番号は、止める・組を見る
scene(12,'端末の番号は、止める・組を見る',TAGN,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.2,.8)),BY=480;
  txt('盗難端末を止める',330,200,30,RED,{w:900,a:a0});txt('回線と端末の組を見る',930,200,30,TEAL,{w:900,a:a0});line(640,185,640,650,DIM,1.5,{a:a0*.4,dash:[4,8]});
  // 左：EIR の門
  line(50,BY+44,610,BY+44,'rgba(147,160,181,.45)',3,{a:a0,dash:[10,12],off:-u*50});
  npBox(180,255,220,100,'EIR',GOLD,a0,{size:34,sub:'機器識別の登録装置',ss:16});
  npGate(430,BY,seg(u,4.6,5)<.5?1:0,a0,56);
  npWaves(575,BY-50,t,GREEN,a0*seg(u,2,2.6));txt('つながる',575,BY-110,24,GREEN,{w:900,a:seg(u,2.4,3)});
  [[.6,0],[2,0],[3.4,1]].forEach(([s,st],i)=>{if(u<s)return;let px=60+(u-s)*170;if(st)px=Math.min(px,355);if(px>600)return;
    const near=px>250&&px<400,al=seg(u,s,s+.3)*(1-seg(px,520,600)),sh=st&&u>5.2?Math.sin(u*30)*3:0;
    if(near&&(!st||u<5.6)){line(290,360,px,BY-50,GOLD,2,{a:.8,dash:[4,5]});ring(px,BY-50,18+((u*2)%1)*14,GOLD,1-((u*2)%1),2)}
    rr(px-26+sh,BY-48,52,84,10,{fill:'rgba(8,16,30,.95)',stroke:st?RED:BLUE,lw:3.5,a:al,glow:st?RED:null});circ(px+sh,BY+26,3.5,st?RED:BLUE,{a:al});txt('IMEI',px+sh,BY+68,18,DIM,{w:700,a:al});
    if(!st&&px>300&&px<460)check(px,BY-84,26,GREEN,al)});
  if(u>5.2){pill('盗難',290,395,RED,{a:seg(u,5.2,5.6),size:22});txt('✕',355,BY-100,52,RED,{w:900,a:seg(u,5.3,5.7)});txt('接続を止める',300,BY+110,28,RED,{w:900,a:seg(u,5.6,6.2)})}
  // 右：回線と端末の組
  tower(940,405,130,'',{col:TEAL,a:a0});
  const chipPos=npKey(u,[[0,790,480],[7.4,790,480],[8,790,375],[8.7,1090,375],[9.2,1090,480]]),inB=u>9.2;
  [[790,'機器 A'],[1090,'機器 B']].forEach(([px,l],i)=>{rr(px-62,420,124,120,14,{fill:'rgba(8,16,30,.95)',stroke:(i?(inB?RED:BLUE):GREEN),lw:3,a:a0,glow:(!i&&u<7.4)||(i&&inB)?(i?RED:GREEN):null});txt(l,px,568,26,INK,{w:900,a:a0})});
  chip(chipPos[0],chipPos[1],56,{a:a0*seg(u,.6,1.2),on:1});
  const linkA=u<7.4?1:0;
  if(linkA){line(820,420,925,330,GREEN,3,{glow:GREEN,a:a0});npWaves(850,390,t,GREEN,.7)}
  if(inB){line(1060,420,955,330,RED,3,{dash:[5,7],a:seg(u,9.2,9.5)});txt('✕',1010,370,48,RED,{w:900,a:seg(u,9.4,9.8)});txt('組が違う → 止める',1090,620,28,RED,{w:900,a:seg(u,9.8,10.4)})}
  card(680,600,220,56,TEAL,seg(u,1,1.6),0);txt('登録された組',790,628,22,TEAL,{w:900,a:seg(u,1,1.6)})},'tense');
cap(.4,3.4,'端末の番号（IMEI）は、端末の台帳で管理する。');
cap(3.6,7.4,'盗難端末は、機器識別の登録装置（EIR）で照会して止める。');
cap(7.8,11.6,'SIM と端末の組を検査すれば、差しかえを防げる。');
ev(1.2,'blip');ev(2.6,'ok');ev(4,'blip');ev(5.4,'no');ev(8,'whoosh');ev(9.3,'no');

// 11 しめ
scene(14,'',TAGN,(u,d,t)=>{endcard(u,t,'発番、枯渇、経路を、分けて見る。','番号と識別子の資源管理')},'bright');
cap(.8,6.8,'返す、寝かせる、先を見て割り振る。番号は、限りある資源として管理する。');ev(2,'big');
