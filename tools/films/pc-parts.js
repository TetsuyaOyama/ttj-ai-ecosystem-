const TAGP=['PC PARTS AND HOW THEY FIT',GREEN];
const PARTS=[['CPU','考える',GOLD],['マザーボード','全部をつなぐ土台',GREEN],['メモリ','作業の机',TEAL],['SSD','保管の棚',BLUE],['GPU','画面と重い計算',' #c9a0ff'.trim()],['電源ユニット','電気を配る',RED],['ケース','箱と風の通り道',DIM],['CPU クーラー','CPUを冷やす','#5fb0ff']];

scene(6,'',TAGP,(u,d,t)=>{bgPlant(t);x.save();x.globalAlpha=.45;mobo(t,'all');x.restore();rr(0,0,W,H,0,{fill:'rgba(6,13,28,.55)'});title('部品の役割と相性','8つの部品は、どう組み合わさるか',seg(u,.6,1.6),{y:320,size:80,k:'自作PC',kc:GREEN})},'cool');
cap(1,5.6,'自作PCは、8つの部品を選んで組み合わせる。まずは、それぞれの役割から。');ev(.6,'ding');

scene(15,'8つの部品',TAGP,(u,d,t)=>{bgPlant(t);PARTS.forEach((p,i)=>{const a=out(seg(u,.5+i*1.1,1.2+i*1.1)),px=70+(i%4)*295,py=130+Math.floor(i/4)*250;card(px,py,265,210,p[2],a);txt(String(i+1),px+34,py+40,26,p[2],{w:900,a});txt(p[0],px+132,py+96,p[0].length>6?24:30,INK,{w:900,a});txt(p[1],px+132,py+150,18,p[2],{w:700,a})})},'cool');
cap(.5,7.4,'考えるCPU。全部をつなぐマザーボード。作業机のメモリ。保管するSSD。');cap(7.7,14.5,'画面と重い計算を受け持つGPU。電気を配る電源ユニット。それを収めるケースと、CPUを冷やすクーラー。');for(let i=0;i<8;i++)ev(.5+i*1.1,'tick');

scene(17,'マザーボード ＝ 全部をつなぐ土台',TAGP,(u,d,t)=>{bgPlant(t);const O=['sock','mem','m2','pcie','p24','p8'],S=['CPUを載せる','メモリを刺す','SSDを付ける','GPUを刺す','電源から','CPU用の電気'],i=Math.floor(clamp((u-1)/2.5,0,5.99));mobo(t,u<1||u>16?'all':O[i]);if(u>=1&&u<=16)mlabel(O[i],S[i],215,360);
  txt('刺す場所は、形で決まっている',1085,330,20,INK,{w:900,a:seg(u,3,3.6)});txt('まちがった所には',1085,372,17,DIM,{w:700,a:seg(u,3,3.6)});txt('入らないように作ってある',1085,398,17,DIM,{w:700,a:seg(u,3,3.6)})},'road');
cap(.5,6,'マザーボードには、部品ごとに決まった席がある。CPUの席、メモリの席、SSDの席。');cap(6.3,11.4,'GPUを刺す長い溝と、電源をつなぐ端子。');cap(11.7,16.5,'席の形はそれぞれ違う。まちがった所には、入らないように作ってある。');for(let q=0;q<6;q++)ev(1+q*2.5,'tick');

scene(15,'CPUとソケット ＝ 型が合うこと',TAGP,(u,d,t)=>{bgPlant(t);const ok=u>7.4;for(const s of[0,1]){const ox=180+s*560,c=s?GREEN:RED,a=seg(u,.5+s*6.9,1.1+s*6.9),dn=ease(seg(u,1.6+s*6.9,3.4+s*6.9));card(ox,150,360,420,c,a,0);txt(s?'型が合っている':'型が違う',ox+180,192,24,c,{w:900,a});
  rr(ox+100,400,160,160,8,{fill:'rgba(8,16,30,.95)',stroke:'#8793a8',lw:3,a});rr(ox+100+(s?0:120),400,40,40,0,{fill:'#0a1526',a});txt('ソケット '+(s?'A':'B'),ox+180,520,16,DIM,{w:700,a});
  const cy=230+ (s?170:110)*dn;rr(ox+104,cy,152,152,8,{fill:'#3a2d08',stroke:GOLD,lw:3,a,glow:GOLD});rr(ox+104,cy,36,36,0,{fill:'#0a1526',a});txt('CPU',ox+180,cy+70,26,GOLD2,{w:900,a});txt('A用',ox+180,cy+104,16,GOLD2,{w:700,a});
  if(!s&&dn>=1)txt('✕ 入らない',ox+180,596,22,RED,{w:900});if(s&&dn>=1)txt('○ ぴったり',ox+180,596,22,GREEN,{w:900})}},'tense');
cap(.5,7,'CPUは、マザーボードのソケットと型が合わなければ、載せられない。');cap(7.3,14.5,'まずCPUを決め、それに合うソケットのマザーボードを選ぶ。これが部品選びの出発点だ。');ev(3.4,'no');ev(10.3,'ok');

scene(15,'メモリとSSD',TAGP,(u,d,t)=>{bgPlant(t);const a1=seg(u,.5,1.1),a2=seg(u,7,7.6);card(80,140,540,430,TEAL,a1,0);txt('メモリ',350,184,28,INK,{w:900,a:a1});for(const s of[0,1]){const y=250+s*110,nx=s?350:300;rr(140,y,420,56,4,{fill:'#0d2a3a',stroke:TEAL,lw:2.5,a:a1});for(let i=0;i<8;i++)rr(160+i*48,y+10,36,24,2,{fill:'#141d2c',a:a1});rr(nx,y+44,14,14,0,{fill:'#0a1526',a:a1});txt(s?'DDR5':'DDR4',140,y-16,17,TEAL,{w:900,a:a1,al:'left'})}
  txt('切り欠きの位置が違い、互いに刺さらない',350,470,18,INK,{w:700,a:seg(u,3,3.6)});txt('同じものを2枚1組で',350,520,20,TEAL,{w:900,a:seg(u,4.6,5.2)});
  card(660,140,540,430,BLUE,a2,0);txt('SSD（M.2）',930,184,28,INK,{w:900,a:a2});rr(760,270,340,70,6,{fill:'#0d1a3a',stroke:BLUE,lw:2.5,a:a2});for(let i=0;i<3;i++)rr(790+i*90,284,70,42,3,{fill:'#141d2c',a:a2});rr(760,290,10,30,0,{fill:GOLD,a:a2});circ(1086,305,8,'#0a1526',{a:a2});
  txt('ガムほどの大きさの板',930,390,18,INK,{w:700,a:a2});txt('マザーボードに直接ねじ止め',930,470,18,INK,{w:700,a:seg(u,9.4,10)});txt('配線いらずで、とても速い',930,520,20,BLUE,{w:900,a:seg(u,10.6,11.2)})},'cool');
cap(.5,6.6,'メモリには世代がある。切り欠きの位置が違うので、合わない世代は刺さらない。同じものを2枚1組で使う。');cap(6.9,14.5,'SSDは、ガムほどの大きさの板。マザーボードに直接ねじで留める。配線がいらず、とても速い。');ev(.5,'tick');ev(3,'no');ev(7,'tick');ev(10.6,'ok');

scene(15,'GPU ＝ 大きくて、電気を食う',TAGP,(u,d,t)=>{bgPlant(t);mobo(t,'pcie');const dn=ease(seg(u,1.4,3.6));rr(330,300+110*dn,560,100,10,{fill:'#1a1430',stroke:'#c9a0ff',lw:3,glow:'#c9a0ff'});for(let i=0;i<3;i++){const fx=440+i*160,fy=350+110*dn;circ(fx,fy,36,'#c9a0ff',{stroke:1,lw:2.5});for(let b=0;b<5;b++){const an=t*6+b*1.257;line(fx,fy,fx+Math.cos(an)*30,fy+Math.sin(an)*30,'#c9a0ff',3)}}txt('GPU',370,350+110*dn,20,'#c9a0ff',{w:900});
  const C=[['長さ','ケースに収まるか',1085,200,4.4],['厚み','となりの席をふさがないか',1085,330,6.4],['電気','専用の電源ケーブルが要る',1085,460,8.4]];C.forEach(c=>{const a=seg(u,c[4],c[4]+.6);card(940,c[3]-50,300,100,'#c9a0ff',a,0);txt(c[0],965,c[3]-14,22,'#c9a0ff',{al:'left',w:900,a});txt(c[1],965,c[3]+20,15,INK,{al:'left',w:700,a})});
  pill('ゲームやAIをしないなら、なくても動くことが多い',300,640,GOLD,{a:seg(u,11,11.6),size:17})},'deep');
cap(.5,6.2,'GPUは、いちばん大きな部品。長い溝に刺し、専用の電源ケーブルをつなぐ。');cap(6.5,10.8,'長さがケースに収まるか。厚みで、となりの席をふさがないか。買う前に寸法を確かめる。');cap(11.1,14.5,'ゲームやAIをしないなら、GPUなしで動くCPUもある。');ev(1.4,'whoosh');ev(3.6,'click');ev(4.4,'tick');ev(6.4,'tick');ev(8.4,'tick');

scene(16,'電源ユニット ＝ 足し算して、余裕をもつ',TAGP,(u,d,t)=>{bgPlant(t);const P=[['CPU',125,GOLD],['GPU',300,'#c9a0ff'],['他',75,TEAL]];let sum=0,px=200;txt('使う電力を足す（例）',200,130,22,INK,{al:'left',w:900});rr(200,300,900,60,8,{fill:'#141d2c'});
  P.forEach((p,i)=>{const g=ease(seg(u,1+i*2.4,2.6+i*2.4)),w=p[1]*1.2*g;rr(px,300,w,60,6,{fill:p[2],a:.92,glow:p[2]});if(g>.5)txt(p[0]+' '+p[1]+'W',px+w/2,331,18,'#10151f',{w:900});px+=w;sum+=p[1]*g});
  txt('合計',200,410,20,DIM,{al:'left',w:700});txt(Math.round(sum)+' W',330,412,34,INK,{al:'left',w:900});
  const a=seg(u,9,9.6);line(1100,280,1100,380,GREEN,4,{a,dash:[6,6]});txt('750〜850W の電源を選ぶ',960,250,22,GREEN,{w:900,a});rr(800,300,300,60,6,{stroke:GREEN,lw:2.5,dash:[8,6],a});txt('余裕',950,331,18,GREEN,{w:900,a});
  pill('ぎりぎりだと不安定に。半分強で動かすのが、静かで長持ち',640,540,GOLD,{a:seg(u,11.4,12),size:19});txt('数字は説明用の例',1230,696,14,DIM,{al:'right'})},'road');
cap(.5,8.6,'電源は、部品の電力を足し算して選ぶ。CPUで125ワット、GPUで300ワット、そのほかで75ワットなら、合計500ワット。');cap(8.9,15.5,'そこに余裕をのせて、750から850ワットの電源を選ぶ。ぎりぎりだと、不安定になる。');ev(1,'tick');ev(3.4,'tick');ev(5.8,'tick');ev(9,'ok');

scene(14,'ケースと冷却 ＝ 風の通り道',TAGP,(u,d,t)=>{bgPlant(t);rr(360,110,520,500,14,{fill:'rgba(8,16,30,.9)',stroke:'rgba(200,214,235,.8)',lw:3});rr(420,170,300,330,6,{fill:'#0d2622',stroke:GREEN,lw:2});rr(520,220,90,90,6,{fill:'#141d2c',stroke:'#5fb0ff',lw:3,glow:'#5fb0ff'});txt('クーラー',565,265,14,'#5fb0ff',{w:900});rr(430,380,280,56,6,{fill:'#1a1430',stroke:'#c9a0ff',lw:2.5});rr(380,530,200,64,6,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:2.5});txt('電源',480,562,15,RED,{w:900});
  for(const f of[[850,220],[850,400]]){circ(f[0],f[1],26,INK,{stroke:1,lw:2.5});for(let b=0;b<3;b++){const an=t*8+b*2.094;line(f[0],f[1],f[0]+Math.cos(an)*22,f[1]+Math.sin(an)*22,INK,3)}}circ(390,240,22,INK,{stroke:1,lw:2.5});circ(600,136,20,INK,{stroke:1,lw:2.5});
  for(let i=0;i<12;i++){const p=((t*.4)+rnd(i))%1,px=980-p*680,py=200+rnd(i+3)*230-(p>.7?(p-.7)*200:0);circ(px,py,5,mix('#5fb0ff','#ff7a3c',p),{glow:mix('#5fb0ff','#ff7a3c',p)})}
  txt('前から吸う',1040,310,20,'#5fb0ff',{w:900});txt('後ろと上へ出す',230,200,20,'#ff9a3c',{w:900});pill('クーラーの高さと、GPUの長さが収まるかを確かめる',640,660,GOLD,{a:seg(u,8,8.6),size:18})},'cool');
cap(.5,7,'ケースは、ただの箱ではない。前から冷たい空気を吸い、後ろと上へ熱を出す、風の通り道だ。');cap(7.3,13.5,'クーラーの高さと、GPUの長さ。この2つがケースに収まるかを、買う前に確かめる。');ev(.6,'whoosh');ev(8,'ok');

scene(14,'相性の確かめ方',TAGP,(u,d,t)=>{bgPlant(t);const C=['CPU と マザーボードの ソケット','メモリの 世代','GPU・クーラーの 大きさ と ケース','電源の 容量 と ケーブルの本数','マザーボードの 大きさ と ケース'];txt('買う前の5つの確認',640,110,30,INK,{w:900,a:seg(u,.3,.9)});
  C.forEach((c,i)=>{const a=out(seg(u,1+i*1.6,1.7+i*1.6));card(240,160+i*88,800,70,GREEN,a,0);check(290,195+i*88,26,GREEN,a*seg(u,1.5+i*1.6,2+i*1.6));txt(c,340,196+i*88,23,INK,{al:'left',w:900,a})});
  pill('合わない組み合わせは、形か説明書でかならず分かる',640,640,GOLD,{a:seg(u,10,10.6),size:19})},'bright');
cap(.5,7.4,'確かめるのは5つ。ソケット、メモリの世代、大きさ、電源の容量、そしてマザーボードとケースの大きさ。');cap(7.7,13.5,'合わない組み合わせは、形か説明書でかならず分かる。順に確かめれば、失敗はしない。');for(let i=0;i<5;i++)ev(1.5+i*1.6,'ok');

scene(7,'',TAGP,(u,d,t)=>{endcard(u,t,'役割を知り、型を合わせる。','自作PC：8つの部品と、5つの確認')},'bright');
cap(.8,6.5,'部品がそろったら、次はいよいよ組み立てだ。');ev(2,'big');
