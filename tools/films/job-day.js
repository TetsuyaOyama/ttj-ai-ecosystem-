const TAGB=['A DAY OF A COMPUTE JOB',GREEN];
function job(px,py,w,h,label,col,a=1,g){rr(px,py,w,h,8,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a,glow:g?col:null});rr(px,py,w,h,8,{fill:col,a:a*.22});txt(label,px+w/2,py+h/2,Math.min(18,h*.45),INK,{w:900,a})}
function grid(px,py,cols,rows,cw,ch,a=1){for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)rr(px+c*cw,py+r*ch,cw-6,ch-6,4,{stroke:'rgba(200,214,235,.25)',lw:1.5,a})}

scene(6,'',TAGB,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);job(540,430,200,70,'わたしのジョブ',GREEN,a,1);title('計算ジョブの一日','待ち行列に並び、GPUをもらい、走りきるまで',a,{y:210,size:80})},'cool');
cap(1,5.6,'大きな計算機は、みんなで分けあって使う。ひとつの計算の仕事、ジョブの一日を追ってみよう。');ev(.6,'ding');

scene(13,'投入 ＝ ほしいものを書いて出す',TAGB,(u,d,t)=>{bgPlant(t);person(200,400,'利用者',TEAL);const a=seg(u,1,1.8);rr(360,180,440,360,12,{fill:'rgba(6,12,24,.95)',stroke:GREEN,lw:3,a});txt('ジョブの申込書',580,220,20,GREEN,{w:900,a});[['GPU','8 枚'],['時間の上限','12 時間'],['メモリ','必要なだけ'],['動かすもの','学習のプログラム']].forEach((r,i)=>{const b=seg(u,2+i*1.2,2.5+i*1.2);txt(r[0],400,280+i*60,19,DIM,{al:'left',w:700,a:b});txt(r[1],760,280+i*60,22,INK,{al:'right',w:900,a:b})});
  const m=ease(seg(u,8,10));rr(940,260,240,200,12,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,glow:GOLD});txt('スケジューラ',1060,340,22,GOLD,{w:900});txt('（割り当て係）',1060,380,15,DIM,{w:700});if(u>8){arrow(810,360,930,360,GREEN,{lw:4});circ(815+m*110,360,9,GREEN,{glow:GREEN})}
  pill('時間の上限は、正直に。短いほど早く順番が来やすい',640,620,TEAL,{a:seg(u,10,10.6),size:18})},'road');
cap(.5,7.4,'まず、ほしい資源を書いて出す。GPUを何枚、何時間、メモリはどれだけ。そして何を動かすか。');cap(7.7,12.5,'申込みは、スケジューラという割り当て係に届く。時間の上限は短いほど、順番が早く回ってきやすい。');for(let i=0;i<4;i++)ev(2+i*1.2,'tick');ev(8,'whoosh');

scene(14,'待ち行列 ＝ だれを先に通すか',TAGB,(u,d,t)=>{bgPlant(t);const Q=[['急ぎの本番',RED,3],['わたしのジョブ',GREEN,2],['たくさん使った人',BLUE,1],['試しの計算',TEAL,2]];const sw=ease(seg(u,6,8));const ord=[0,1,3,2];Q.forEach((q,i)=>{const from=i,to=ord.indexOf(i),pos=from+(to-from)*sw;job(160,150+pos*100,400,76,q[0],q[1],seg(u,.5+i*.5,1+i*.5),i===1)});txt('待ち行列',360,120,18,DIM,{w:700});
  const R=[['優先度','大事な仕事は先に',RED,2],['公平さ','最近たくさん使った人は、少し後ろへ',BLUE,5],['待った時間','長く待つほど、少しずつ前へ',GOLD,9]];R.forEach((r,i)=>{const a=seg(u,r[3],r[3]+.6);card(680,150+i*130,500,106,r[2],a,0);txt(r[0],710,188+i*130,24,r[2],{al:'left',w:900,a});txt(r[1],710,226+i*130,17,INK,{al:'left',w:700,a})})},'cool');
cap(.5,6,'ジョブは待ち行列に並ぶ。ただし、先着順とはかぎらない。大事な仕事は先に通される。');cap(6.3,13.5,'最近たくさん使った人は、少し後ろへ回される。長く待ったジョブは、少しずつ前へ出る。みんなで公平に分けあうための決まりだ。');ev(2,'tick');ev(6,'whoosh');ev(9,'ok');

scene(15,'割り当て ＝ すき間に詰める',TAGB,(u,d,t)=>{bgPlant(t);const gx=160,gy=170,cw=80,ch=64;txt('GPU（縦）',gx-20,gy+160,16,DIM,{al:'right',w:700});txt('時間 →',gx+480,gy+350,16,DIM,{w:700});grid(gx,gy,12,5,cw,ch);
  job(gx,gy,cw*5-6,ch*3-6,'実行中 A',BLUE);job(gx,gy+ch*3,cw*3-6,ch*2-6,'実行中 B',TEAL);
  const a=seg(u,2,3);job(gx+cw*5,gy,cw*6-6,ch*5-6,'大きなジョブ（予約）',RED,a);
  const b=ease(seg(u,6,8));if(u>6)job(gx+cw*3,gy+ch*3-(1-b)*200,cw*2-6,ch*2-6,'わたし',GREEN,b,1);
  pill('大きなジョブは、全部が空くまで待つ',900,120,RED,{a:seg(u,2.4,3),size:17});pill('そのあいだの「すき間」に、小さなジョブを先に入れる',640,560,GREEN,{a:seg(u,8.4,9),size:19});pill('大きなジョブの開始は、遅らせない',640,612,GOLD,{a:seg(u,11,11.6),size:17})},'road');
cap(.5,6,'割り当ては、パズルに似ている。大きなジョブは、必要なGPUが全部空くまで待たなければならない。');cap(6.3,14.5,'そのあいだに空いているすき間へ、短くて小さなジョブを先に入れる。大きなジョブの開始は遅らせない。これで、機械が遊ぶ時間が減る。');ev(2,'thud');ev(6,'whoosh');ev(8,'ok');

scene(13,'起動 ＝ 走る前の支度',TAGB,(u,d,t)=>{bgPlant(t);const S=[['場所を確保',['GPUとメモリを','このジョブ専用に'],GOLD],['環境をそろえる',['必要なソフト一式を','呼び出す'],TEAL],['データをつなぐ',['学習に使うデータの','置き場を見えるように'],BLUE],['走り出す',['プログラムを','起動する'],GREEN]];S.forEach((s,i)=>{const a=out(seg(u,.6+i*2,1.3+i*2)),px=70+i*295;card(px,200,265,260,s[2],a);txt(String(i+1),px+34,240,26,s[2],{w:900,a});txt(s[0],px+132,310,25,INK,{w:900,a});txt(s[1][0],px+132,370,16,s[2],{w:700,a});txt(s[1][1],px+132,396,16,s[2],{w:700,a});if(i<3)arrow(px+268,330,px+292,330,DIM,{a,lw:4})});
  txt('ほかの人のジョブとは、互いに見えないように区切られる',640,560,22,INK,{w:900,a:seg(u,9.4,10.2),glow:TEAL})},'bright');
cap(.5,7,'順番が来たら、支度が始まる。GPUとメモリを確保し、必要なソフト一式を呼び出し、データの置き場をつなぐ。');cap(7.3,12.5,'ほかの人のジョブとは、互いに見えないように区切られる。支度がすんだら、いよいよ走り出す。');for(let i=0;i<4;i++)ev(.6+i*2,'tick');ev(9.4,'start');

scene(14,'実行中 ＝ 見守りと、途中保存',TAGB,(u,d,t)=>{bgPlant(t);const p=seg(u,.5,13);for(let i=0;i<8;i++){const v=.75+.2*Math.sin(t*3+i*1.7);rr(120+i*66,430-v*200,48,v*200,4,{fill:GREEN,a:.85});txt(String(i+1),144+i*66,450,14,DIM,{w:700})}txt('GPUの使われ具合',380,200,18,DIM,{w:700});
  rr(720,200,460,30,8,{stroke:DIM,lw:2});rr(720,200,460*p,30,8,{fill:GREEN});txt('進み具合',720,180,17,DIM,{al:'left',w:700});txt(Math.round(p*100)+'%',1180,180,20,GREEN,{al:'right',w:900});
  for(let i=1;i<=4;i++){const on=p>i/5;const px=720+460*i/5;line(px,236,px,270,on?GOLD:DIM,3);if(on)rr(px-22,274,44,34,4,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:2.5,glow:GOLD})}txt('途中保存（チェックポイント）',950,340,18,GOLD,{w:900});
  pill('ここまでの成果を、ときどき書き出しておく',950,420,GOLD,{a:seg(u,4,4.6),size:17});pill('使われていないGPUがあれば、もったいない',380,520,TEAL,{a:seg(u,8,8.6),size:17})},'road');
cap(.5,7,'走っているあいだ、GPUがちゃんと働いているかを見守る。そして、ここまでの成果をときどき書き出しておく。');cap(7.3,13.5,'これが途中保存、チェックポイントだ。何時間もかかる計算では、命綱になる。');for(let i=1;i<=4;i++)ev(.5+12.5*i/5,'blip');

scene(13,'故障 ＝ 途中から、やり直す',TAGB,(u,d,t)=>{bgPlant(t);const dead=u>2&&u<7.5;for(let i=0;i<4;i++){const bad=i===2&&dead;rr(140+i*130,200,100,160,8,{fill:'rgba(8,16,30,.95)',stroke:bad?RED:GREEN,lw:3,glow:bad?RED:null});txt(bad?'故障':'動作中',190+i*130,280,17,bad?RED:GREEN,{w:900})}txt('計算ノード',400,170,17,DIM,{w:700});
  rr(720,220,460,30,8,{stroke:DIM,lw:2});const back=u>5?ease(seg(u,5,6)):0;const prog=u<2?.3+u*.15:(u<5?.6:(u<7.5?.6-back*.2:.4+(u-7.5)*.1));rr(720,220,460*clamp(prog,0,1),30,8,{fill:dead?RED:GREEN});line(720+460*.4,210,720+460*.4,262,GOLD,3);txt('最後の途中保存',720+460*.4,286,15,GOLD,{w:900});
  if(dead)banner('ノードが止まった',RED,seg(u,2,2.5),430,26);pill('最初からではなく、最後の保存から再開する',640,520,GREEN,{a:seg(u,7.5,8.1),size:19});pill('止まったノードは外され、ほかのノードが引き継ぐ',640,572,TEAL,{a:seg(u,9.6,10.2),size:17})},'tense');
cap(.5,6.8,'何千台もあれば、どれかは壊れる。計算の途中でノードが止まることもある。');cap(7.1,12.5,'でも大丈夫。最初からではなく、最後の途中保存から再開できる。壊れたノードは外され、ほかが引き継ぐ。');ev(2,'alarm');ev(5,'down');ev(7.5,'ok');

scene(12,'完了 ＝ 片づけて、次の人へ',TAGB,(u,d,t)=>{bgPlant(t);const C=[['成果を保存','できあがったモデルと記録を残す',GREEN],['資源を返す','GPUとメモリを、すぐ次のジョブへ',TEAL],['使った量を記録','だれが、どれだけ使ったかを帳簿に',GOLD]];C.forEach((c,i)=>{const a=out(seg(u,.6+i*2.4,1.4+i*2.4));card(160,130+i*140,960,116,c[2],a,0);txt(c[0],200,170+i*140,26,c[2],{al:'left',w:900,a});txt(c[1],200,212+i*140,18,INK,{al:'left',w:700,a});check(1060,188+i*140,26,GREEN,a*seg(u,1.6+i*2.4,2.1+i*2.4))});
  txt('空いたGPUには、もう次のジョブが入っている',640,600,22,INK,{w:900,a:seg(u,8.6,9.4),glow:GREEN})},'bright');
cap(.5,6,'走りきったら、成果を保存し、GPUとメモリを返す。だれがどれだけ使ったかも、帳簿に残る。');cap(6.3,11.5,'空いたGPUには、もう次のジョブが入っている。高価な機械を、一瞬も遊ばせないためだ。');for(let i=0;i<3;i++)ev(1.6+i*2.4,'ok');

scene(7,'',TAGB,(u,d,t)=>{endcard(u,t,'並んで、詰めて、走って、返す。','スケジューラ：高価な計算機を、みんなで使いきる係')},'bright');
cap(.8,6.5,'巨大な計算機の一日は、無数のジョブの、こうした受け渡しでできている。');ev(2,'big');
