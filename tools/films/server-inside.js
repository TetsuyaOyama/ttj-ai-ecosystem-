const TAGV=['INSIDE A SERVER',TEAL];
const PT={psu:[[262,150,150,86],[422,150,150,86]],gpu:[[596,150,240,86]],nic:[[860,150,160,60]],cpu:[[330,286,130,130],[700,286,130,130]],mem:[[482,276,196,150],[852,276,166,150]],fan:[[262,446,760,44]],ssd:[[262,506,760,60]]};
const PC={psu:RED,gpu:'#c9a0ff',nic:BLUE,cpu:GOLD,mem:TEAL,fan:INK,ssd:GREEN},PN={psu:'電源',gpu:'拡張スロット',nic:'NIC（通信）',cpu:'CPU',mem:'メモリ',fan:'ファン',ssd:'ストレージ'};
function chassis(t,hl,o={}){rr(240,130,800,450,14,{fill:'rgba(8,16,30,.9)',stroke:'rgba(200,214,235,.8)',lw:3});const dead=o.dead||{};
  for(const k in PT)PT[k].forEach((r,i)=>{const on=!hl||hl===k||hl==='all',a=(on?1:.35)*(dead[k+i]?.25:1),c=dead[k+i]?'#4a5670':PC[k];
    if(k==='fan'){for(let q=0;q<7;q++){const fx=r[0]+54+q*108,fy=r[1]+22;circ(fx,fy,20,c,{stroke:1,lw:2.5,a});for(let b=0;b<3;b++){const an=t*8+b*2.094+q;line(fx,fy,fx+Math.cos(an)*17,fy+Math.sin(an)*17,c,3,{a})}}}
    else if(k==='ssd'){for(let q=0;q<8;q++)rr(r[0]+q*95.5,r[1],88,r[3],6,{fill:'rgba(8,16,30,.95)',stroke:dead['ssd'+q]?'#4a5670':c,lw:2.5,a:(on?1:.35)*(dead['ssd'+q]?.3:1),glow:hl===k?c:null})}
    else if(k==='mem'){const n=Math.round(r[2]/24);for(let q=0;q<n;q++)rr(r[0]+q*24,r[1],14,r[3],3,{fill:'rgba(8,16,30,.95)',stroke:c,lw:2.5,a,glow:hl===k?c:null})}
    else{rr(r[0],r[1],r[2],r[3],8,{fill:'rgba(8,16,30,.95)',stroke:c,lw:3,a,glow:hl===k&&!dead[k+i]?c:null});if(k==='cpu')for(let q=0;q<5;q++)line(r[0]+16,r[1]+22+q*22,r[0]+r[2]-16,r[1]+22+q*22,c,2,{a:a*.5});txt(k==='cpu'?'CPU':k==='psu'?'電源':k==='nic'?'NIC':'拡張',r[0]+r[2]/2,r[1]+r[3]/2,k==='cpu'?24:17,dead[k+i]?'#6c7a92':INK,{w:900,a})}});
  txt('前',640,600,15,DIM,{w:700});txt('後ろ',640,116,15,DIM,{w:700})}
function tag2(k,sub,a,px,py){pill(PN[k]+(sub?'：'+sub:''),px,py,PC[k]===INK?TEAL:PC[k],{a,size:18})}

scene(6,'',TAGV,(u,d,t)=>{bgPlant(t);x.save();x.globalAlpha=.4;chassis(t,'all');x.restore();rr(0,0,W,H,0,{fill:'rgba(6,13,28,.6)'});title('サーバーの中身','1台の箱の中で、何が起きているか',seg(u,.6,1.6),{y:330,size:84})},'cool');
cap(1,5.6,'検索も、動画も、AIも。画面の向こうで働いているのが、サーバーだ。');ev(.6,'ding');

scene(14,'サーバー ＝ 頼まれた仕事を返す',TAGV,(u,d,t)=>{bgPlant(t);rr(880,230,220,240,14,{fill:'rgba(8,16,30,.95)',stroke:TEAL,lw:3,glow:TEAL});for(let i=0;i<4;i++){rr(900,254+i*52,180,38,6,{stroke:TEAL,lw:2});circ(1060,273+i*52,4,GREEN,{glow:GREEN,a:.5+.5*Math.sin(t*6+i)})}txt('サーバー',990,500,22,INK,{w:900});
  for(let i=0;i<5;i++){const py=170+i*90,a=seg(u,.4+i*.3,.9+i*.3);rr(150,py,44,70,8,{fill:'rgba(8,16,30,.95)',stroke:INK,lw:2.5,a});const p=((t*.35)+i*.23)%1;if(a>=1){const go=p<.5,q=go?p*2:(p-.5)*2;circ(go?200+q*680:880-q*680,py+35+(350-py-35)*(go?q:1-q)*.9,6,go?GOLD:GREEN,{glow:go?GOLD:GREEN})}}
  txt('頼む',520,250,20,GOLD,{w:900,a:seg(u,2.4,3)});txt('返す',520,470,20,GREEN,{w:900,a:seg(u,4,4.6)});pill('24時間、何千人からの頼みを同時にさばく',640,600,TEAL,{a:seg(u,7.4,8),size:20})},'cool');
cap(.5,6.6,'スマホが「このページを見せて」と頼む。サーバーが答えを作って返す。');cap(6.9,13.5,'それを24時間、何千人ぶんも同時にさばく。そのために作られた、専用のコンピューターだ。');ev(.6,'up');ev(4,'dn');ev(7.4,'ok');

scene(17,'ふたを開ける',TAGV,(u,d,t)=>{bgPlant(t);const O=['cpu','mem','ssd','nic','psu','fan'],i=Math.floor(clamp((u-1)/2.4,0,5.99)),k=u<1?'all':u>15.4?'all':O[i];chassis(t,k);
  const S={cpu:'考える',mem:'作業の机',ssd:'保管の棚',nic:'外とつなぐ',psu:'電気を配る',fan:'熱を出す'};if(u>=1&&u<=15.4)tag2(k,S[k],1,130,360)},'road');
cap(.5,5.6,'ふたを開けると、部品が整然と並んでいる。考える役のCPU。作業の机になるメモリ。');cap(5.9,10.4,'データをしまっておくストレージ。外とやりとりするNIC。');cap(10.7,16.5,'そして、電気を配る電源と、熱を外へ出すファン。役割は、はっきり分かれている。');for(let q=0;q<6;q++)ev(1+q*2.4,'tick');

scene(16,'頼みごとが通る道',TAGV,(u,d,t)=>{bgPlant(t);const R=[[1160,180],[940,180],[765,350],[580,350],[640,536],[580,350],[765,350],[940,180],[1160,180]],p=seg(u,1,13.4),st=Math.min(7,Math.floor(p*8)),K=['nic','cpu','mem','ssd','mem','cpu','nic','nic'][st];chassis(t,K);
  path(R.slice(0,st+2),1,'rgba(239,221,154,.35)',3,{dash:[6,8]});if(p>0&&p<1){const q=along(R,p);circ(q[0],q[1],10,p<.5?GOLD:GREEN,{glow:p<.5?GOLD:GREEN,blur:24});circ(q[0],q[1],4,'#fff')}
  const M=['NICが受け取る','CPUが内容を読む','メモリで作業する','ストレージから取り出す','メモリに広げる','CPUが答えを組み立てる','NICが送り返す','NICが送り返す'];pill(M[st],130,360,PC[K]===INK?TEAL:PC[K],{size:18})},'road');
cap(.5,5.6,'頼みごとは、まずNICに届く。CPUが中身を読み、必要なデータをストレージから取り出す。');cap(5.9,10.6,'取り出したデータはメモリに広げ、CPUが答えを組み立てる。');cap(10.9,15.5,'できた答えは、またNICから送り返される。これが、1秒に何千回もくり返されている。');ev(1,'up');ev(4.2,'blip');ev(7.2,'blip');ev(11.8,'dn');

scene(14,'机と棚 ＝ メモリとストレージ',TAGV,(u,d,t)=>{bgPlant(t);for(const s of[0,1]){const ox=100+s*580,c=s?GREEN:TEAL,a=seg(u,.5+s*4.4,1.1+s*4.4);card(ox,150,500,400,c,a);txt(s?'ストレージ ＝ 棚':'メモリ ＝ 机',ox+250,196,28,INK,{w:900,a});
  if(!s){rr(ox+90,320,320,24,4,{fill:c,a});line(ox+110,344,ox+110,420,c,6,{a});line(ox+390,344,ox+390,420,c,6,{a});for(let i=0;i<3;i++)rr(ox+130+i*90,286-(i%2)*8,70,30,3,{fill:'rgba(8,16,30,.95)',stroke:GOLD2,lw:2,a})}else{for(let r=0;r<3;r++){line(ox+90,290+r*60,ox+410,290+r*60,c,6,{a});for(let i=0;i<9;i++)rr(ox+100+i*34,250+r*60,24,38,2,{fill:'rgba(8,16,30,.95)',stroke:GOLD2,lw:2,a})}}
  txt(s?'遅いが、電源を切っても残る':'速いが、電源を切ると消える',ox+250,480,20,c,{w:900,a});txt(s?'たくさん置ける':'広さに限りがある',ox+250,516,17,INK,{w:700,a})}
  txt('机が広いほど、一度にたくさんの仕事ができる',640,610,24,INK,{w:900,a:seg(u,9.6,10.4)})},'cool');
cap(.5,6.4,'メモリは作業机。手を伸ばせばすぐ届くが、電源を切ると消えてしまう。');cap(6.7,13.5,'ストレージは棚。取り出すのに少し時間がかかるが、電源を切っても残る。両方があって仕事が回る。');ev(.5,'tick');ev(4.9,'tick');ev(9.6,'ok');

scene(16,'GPU ＝ 同じ計算を、いっせいに',TAGV,(u,d,t)=>{bgPlant(t);const a1=seg(u,.5,1.1),a2=seg(u,4.4,5);card(90,150,480,380,GOLD,a1);txt('CPU',330,196,30,GOLD2,{w:900,a:a1});for(let i=0;i<16;i++){const on=Math.sin(t*3+i*1.7)>.3;rr(170+(i%4)*84,240+Math.floor(i/4)*60,68,44,6,{fill:on?'#3a2d08':'rgba(8,16,30,.95)',stroke:GOLD,lw:2.5,a:a1,glow:on?GOLD:null})}txt('数十人の万能選手。複雑な仕事を順に',330,500,17,INK,{w:700,a:a1});
  card(710,150,480,380,'#c9a0ff',a2);txt('GPU',950,196,30,'#c9a0ff',{w:900,a:a2});const wv=(t*2.2)%3;for(let i=0;i<20;i++)for(let j=0;j<10;j++){const on=Math.abs((i/20+j/40)-wv/1.5+.5)<.18;rr(760+i*19.5,236+j*24,14,18,2,{fill:on?'#c9a0ff':'#2a2440',a:a2})}txt('数千人の作業員。同じ計算をいっせいに',950,500,17,INK,{w:700,a:a2});
  pill('AIの計算は、この「いっせいに」が得意な仕事',640,590,'#c9a0ff',{a:seg(u,8.6,9.2),size:19});pill('8枚積むと、1台で約10キロワット',640,640,RED,{a:seg(u,11.6,12.2),size:18})},'deep');
cap(.5,7,'CPUは、数十人の万能選手。複雑な仕事を、順番にこなす。');cap(7.3,11.4,'GPUは、数千人の作業員。単純な計算を、いっせいに片づける。AIの計算は、まさにこの形だ。');cap(11.7,15.5,'ただし電気を食う。GPUを8枚積んだサーバーは、1台でおよそ10キロワットになる。');ev(.5,'tick');ev(4.4,'whoosh');ev(8.6,'ok');ev(11.6,'no');

scene(15,'止まらない工夫 ＝ 冗長化',TAGV,(u,d,t)=>{bgPlant(t);const d1=u>3.4,d2=u>8.4;chassis(t,'all',{dead:Object.assign({},d1?{psu0:1}:{},d2?{ssd3:1}:{})});
  if(d1&&u<8.2){txt('✕',337,193,56,RED,{w:900,glow:RED});pill('電源が1台止まっても、もう1台で動きつづける',640,660,GREEN,{size:19,a:seg(u,4.2,4.8)})}
  if(d2){txt('✕',592,536,50,RED,{w:900,glow:RED});pill('ストレージが1台壊れても、ほかの台から中身を復元できる',640,660,GREEN,{size:19,a:seg(u,9.2,9.8)})}
  circ(1120,200,18,GREEN,{glow:GREEN,blur:30});txt('稼働中',1120,240,18,GREEN,{w:900});pill('大事な部品は、2つ以上持つ',640,80,GOLD,{a:seg(u,.6,1.2),size:20})},'tense');
cap(.5,7.6,'サーバーは止まってはいけない。だから電源は2台。1台が壊れても、もう1台で動きつづける。');cap(7.9,14.5,'ストレージも同じ。1台壊れても、残りの台から中身を復元できる。壊れる前提で、作ってある。');ev(3.4,'no');ev(4.2,'ok');ev(8.4,'no');ev(9.2,'ok');

scene(14,'ラックに積む',TAGV,(u,d,t)=>{bgPlant(t);rr(420,90,260,560,8,{fill:'rgba(8,16,30,.9)',stroke:'rgba(200,214,235,.8)',lw:3});const n=Math.floor(20*ease(seg(u,1,8)));for(let i=0;i<n;i++){const y=618-i*26;rr(432,y,236,22,3,{fill:'rgba(8,16,30,.95)',stroke:TEAL,lw:2});circ(650,y+11,3,GREEN,{glow:GREEN,a:.5+.5*Math.sin(t*5+i)});for(let q=0;q<6;q++)rr(442+q*26,y+6,18,10,1,{fill:'#1b2740'})}
  line(380,618,380,640,GOLD,2);line(372,618,388,618,GOLD,2);line(372,640,388,640,GOLD,2);txt('1U ＝ 約4.4 cm',364,629,17,GOLD2,{al:'right',w:700});line(720,96,720,644,DIM,2);txt('42U',740,360,26,INK,{al:'left',w:900});txt('高さ 約2 m',740,394,17,DIM,{al:'left',w:700});
  card(880,200,330,230,GOLD,seg(u,8.4,9));txt('1ラックの電力',1045,240,19,DIM,{w:700,a:seg(u,8.4,9)});txt('ふつうのサーバー',1045,290,18,INK,{w:700,a:seg(u,8.4,9)});txt('数キロワット',1045,320,24,TEAL,{w:900,a:seg(u,8.4,9)});txt('AI用',1045,366,18,INK,{w:700,a:seg(u,10,10.6)});txt('100キロワット超も',1045,398,24,RED,{w:900,a:seg(u,10,10.6)})},'road');
cap(.5,7.6,'サーバーは、ラックという棚に積む。高さの単位はユー。1ユーは約4.4センチで、ラックは42ユーが標準だ。');cap(7.9,13.5,'1ラックの電力は、ふつう数キロワット。AI用では、100キロワットを超えるものも出てきた。');ev(1,'whoosh');ev(8.4,'ok');ev(10,'no');

scene(13,'熱と風',TAGV,(u,d,t)=>{bgPlant(t);chassis(t,'fan');for(let i=0;i<14;i++){const p=((t*.45)+rnd(i))%1,px=280+rnd(i+5)*720,py=640-p*560;circ(px,py,5,mix('#5fb0ff','#ff7a3c',p),{glow:mix('#5fb0ff','#ff7a3c',p),a:.9})}
  txt('冷たい空気',640,694,20,'#5fb0ff',{w:900});txt('熱くなった空気',640,70,20,'#ff9a3c',{w:900});pill('使った電気は、ほぼすべて熱になる',640,640,RED,{a:seg(u,6.4,7),size:17})},'cool');
cap(.5,6,'冷たい空気を前から吸い、部品の熱をうばって、後ろへ吐き出す。');cap(6.3,12.5,'使った電気は、ほぼすべて熱になる。その熱をどう運び出すかが、次の大きなテーマだ。');ev(.6,'whoosh');ev(6.4,'ok');

scene(7,'',TAGV,(u,d,t)=>{endcard(u,t,'考える、置く、つなぐ、冷やす。','サーバーの中身：役割を分けて、止まらないように')},'bright');
cap(.8,6.5,'次は、このサーバーを何万台も並べた建物、データセンターを見てみよう。');ev(2,'big');
