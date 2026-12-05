const TAGA=['HOW AN AI AGENT WORKS','#c9a0ff'],VI='#c9a0ff';
function bot(px,py,s,col,a=1,blink=0){rr(px-s,py-s*.8,s*2,s*1.6,s*.3,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3,a,glow:col});circ(px-s*.4,py-s*.1,s*.16,col,{a:a*(blink>.9?.2:1)});circ(px+s*.4,py-s*.1,s*.16,col,{a:a*(blink>.9?.2:1)});line(px,py-s*.8,px,py-s*1.15,col,3,{a});circ(px,py-s*1.2,s*.1,col,{a,glow:col})}
function blk(px,py,w,label,col,a=1){rr(px,py,w,46,8,{fill:'rgba(8,16,30,.96)',stroke:col,lw:2.5,a});txt(label,px+w/2,py+24,17,INK,{w:700,a})}

scene(6,'',TAGA,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);bot(640,490,60,VI,a,(t*.7)%1);title('AIエージェントのしくみ','考える・道具を使う・確かめる、をくり返す',a,{y:220,size:76})},'cool');
cap(1,5.6,'頼んだ仕事を、自分で何手も進めてくれるAIエージェント。その中で、何が起きているのか。');ev(.6,'ding');

scene(14,'土台 ＝ 言葉の続きを選ぶ機械',TAGA,(u,d,t)=>{bgPlant(t);const W_=['空','が','暗く','なって','きた','。','傘','を'],n=Math.min(8,Math.floor(u/1.3)+1);let px=140;W_.slice(0,n).forEach((w,i)=>{const ww=tw(w,40,900)+30;rr(px,200,ww,70,10,{fill:'rgba(8,16,30,.95)',stroke:i===n-1?GOLD:'#39445c',lw:3,glow:i===n-1?GOLD:null});txt(w,px+ww/2,236,40,i===n-1?GOLD2:INK,{w:900});px+=ww+10});
  if(n<8||u<12){const C=n>=8?[['持って',.62],['忘れた',.2],['買った',.1]]:[[W_[n]||'持って',.6],['は',.18],['と',.09]];px=Math.min(px,720);txt('次に来そうな言葉',px+10,330,17,DIM,{al:'left',w:700});C.forEach((c,i)=>{const y=370+i*56;txt(c[0],px+10,y,24,i?DIM:GOLD2,{al:'left',w:900});rr(px+130,y-12,300*c[1],24,6,{fill:i?'#39445c':GOLD,glow:i?null:GOLD});txt(Math.round(c[1]*100)+'%',px+140+300*c[1],y,17,INK,{al:'left',w:700})})}
  pill('この1語を、トークンと呼ぶ',640,600,GOLD,{a:seg(u,8,8.6),size:20})},'cool');
cap(.5,7,'土台は、言葉の続きを選ぶ機械だ。ここまでの文を読み、次に来そうな1語を選ぶ。それをくり返す。');cap(7.3,13.5,'ただそれだけの動作が、膨大な文章から学ぶと、質問に答え、コードを書けるようになる。');for(let i=0;i<8;i++)ev(i*1.3+.1,'tick');

scene(14,'作業机 ＝ コンテキスト',TAGA,(u,d,t)=>{bgPlant(t);rr(160,200,960,220,16,{fill:'rgba(8,16,30,.7)',stroke:VI,lw:3,glow:VI});txt('コンテキスト（いま見えている範囲）',640,170,22,VI,{w:900});
  const B=[['指示',GOLD,150],['資料',TEAL,220],['これまでのやりとり',BLUE,260],['道具の結果',GREEN,200],['新しい結果',RED,220]],sh=ease(seg(u,8.4,10.4))*250;let px=190-sh;B.forEach((b,i)=>{const a=i<4?seg(u,.8+i*1.4,1.4+i*1.4):seg(u,8.4,9);if(px+b[2]>160&&px<1120){x.save();x.beginPath();x.rect(162,202,956,216);x.clip();rr(px,240,b[2],140,10,{fill:'rgba(8,16,30,.96)',stroke:b[1],lw:3,a});txt(b[0],px+b[2]/2,310,19,INK,{w:900,a});x.restore()}px+=b[2]+14});
  pill('机の広さには限りがある',640,480,GOLD,{a:seg(u,6.6,7.2),size:20});pill('あふれた分は、見えなくなる。だから、要点だけを残す工夫が要る',640,560,RED,{a:seg(u,10.6,11.2),size:19})},'cool');
cap(.5,6.4,'AIが一度に見られる範囲を、コンテキストという。指示も、資料も、これまでのやりとりも、すべてこの机の上に置かれる。');cap(6.7,13.5,'机の広さには限りがある。あふれた分は見えなくなる。だから、何を机に載せるかが腕の見せどころだ。');for(let i=0;i<4;i++)ev(.8+i*1.4,'tick');ev(8.4,'whoosh');ev(10.6,'no');

scene(15,'チャットと、エージェント',TAGA,(u,d,t)=>{bgPlant(t);for(const s of[0,1]){const ox=80+s*600,c=s?VI:TEAL,a=seg(u,.5+s*5.6,1.1+s*5.6);card(ox,140,520,430,c,a,s);txt(s?'エージェント':'チャット',ox+260,186,28,INK,{w:900,a});
  if(!s){person(ox+110,320,'',TEAL,a);bot(ox+410,320,40,TEAL,a);const p=((t*.4)%1);arrow(ox+160,290,ox+350,290,GOLD,{a,lw:3});arrow(ox+350,350,ox+160,350,GREEN,{a,lw:3});txt('質問',ox+255,268,17,GOLD2,{w:700,a});txt('答え',ox+255,374,17,GREEN,{w:700,a});txt('1往復で終わる',ox+260,480,22,TEAL,{w:900,a})}
  else{person(ox+90,250,'',VI,a);arrow(ox+140,240,ox+230,240,GOLD,{a,lw:3});txt('目標',ox+185,218,17,GOLD2,{w:700,a});bot(ox+330,330,44,VI,a,(t*.7)%1);const an=t*2.2;for(let i=0;i<4;i++){const q=an+i*1.571;circ(ox+330+Math.cos(q)*100,330+Math.sin(q)*80,7,[GOLD,TEAL,GREEN,BLUE][i],{a,glow:[GOLD,TEAL,GREEN,BLUE][i]})}x.save();x.globalAlpha=a*.5;x.strokeStyle=VI;x.lineWidth=2;x.setLineDash([6,8]);x.beginPath();x.ellipse(ox+330,330,100,80,0,0,7);x.stroke();x.restore();txt('自分で何手も進める',ox+260,480,22,VI,{w:900,a})}}
  txt('違いは、道具と、くり返し',640,630,26,INK,{w:900,a:seg(u,11,11.8),glow:VI})},'road');
cap(.5,5.6,'チャットは、質問に答えて終わり。1往復だ。');cap(5.9,10.6,'エージェントは、目標を受け取ると、自分で段取りを考え、何手も進めていく。');cap(10.9,14.5,'違いを生むのは、道具と、くり返しだ。');ev(.5,'tick');ev(6.1,'whoosh');ev(11,'ok');

scene(18,'ループ ＝ 考える・使う・読む',TAGA,(u,d,t)=>{bgPlant(t);const S=[['考える','次の一手を決める',GOLD],['道具を使う','読む・実行する',TEAL],['結果を読む','うまくいったか',GREEN]],cyc=Math.max(0,(u-1.6)/1.05),cur=Math.floor(cyc)%3,done=Math.floor(cyc/3);
  S.forEach((s,i)=>{const an=-Math.PI/2+i*2.094,px=330+Math.cos(an)*170,py=380+Math.sin(an)*170,on=u>1.6&&i===cur&&done<5;circ(px,py,70,'rgba(8,16,30,.95)');circ(px,py,70,s[2],{stroke:1,lw:on?5:3,glow:on?s[2]:null,blur:26});txt(s[0],px,py-8,22,INK,{w:900});txt(s[1],px,py+18,13,s[2],{w:700});const a2=an+1.047;txt('›',330+Math.cos(a2)*180,380+Math.sin(a2)*180,34,DIM,{w:900})});bot(330,380,34,VI,1,(t*.7)%1);
  txt('頼まれた仕事：テストが落ちる原因を直す',880,150,19,GOLD2,{w:900});const L=['関係するファイルを読む','落ちるテストを実行して、エラーを見る','原因の1行を見つけて、直す','もう一度テストを実行する','通った。変更点をまとめて報告'];L.forEach((l,i)=>{const a=seg(done,i-.2,i+.4)>0||done>i?1:.25;card(640,190+i*82,480,64,done>i?GREEN:done===i?GOLD:'#39445c',1,done===i);if(done>i)check(676,222+i*82,20,GREEN,1);txt(l,704,223+i*82,17,INK,{al:'left',w:700,a})})},'road');
cap(.5,6,'エージェントの中心は、3拍子のループ。考える、道具を使う、結果を読む。');cap(6.3,12,'ファイルを読み、テストを実行し、エラーを見て、直し、もう一度確かめる。1手ごとに、結果を見て次を決める。');cap(12.3,17.5,'うまくいくまで回りつづけ、終わったら報告する。人が1手ずつ指示する必要はない。');for(let i=0;i<15;i++)ev(1.6+i*1.05,'tick');ev(17.4,'big');

scene(15,'道具 ＝ 手を持たないAIの、手',TAGA,(u,d,t)=>{bgPlant(t);bot(220,360,54,VI,1,(t*.7)%1);const T_=[['ファイルを読む・書く',TEAL],['コマンドを実行する',GOLD],['ウェブを調べる',BLUE],['ほかのアプリを操作する',GREEN]];T_.forEach((r,i)=>{const a=out(seg(u,.6+i*.8,1.2+i*.8));card(820,150+i*110,380,84,r[1],a,0);txt(r[0],1010,192+i*110,20,INK,{w:900,a})});
  const k=Math.floor(((u-4)/3)%4+4)%4,ph=((u-4)%3)/3;if(u>4){const A=[300,360],B=[820,192+k*110];if(ph<.45)packet([A,B],ph/.45,'これを実行して',GOLD);else if(ph>.55)packet([B,A],(ph-.55)/.45,'結果',GREEN)}
  rr(470,300,200,120,12,{fill:'rgba(8,16,30,.95)',stroke:DIM,lw:2.5,a:seg(u,3.4,4)});txt('実行する係',570,344,19,INK,{w:900,a:seg(u,3.4,4)});txt('（AIの外側）',570,376,15,DIM,{w:700,a:seg(u,3.4,4)});
  pill('AIは「これをして」と頼むだけ。実際に動かすのは、外側の係',640,620,VI,{a:seg(u,9,9.6),size:19})},'cool');
cap(.5,6.6,'AIそのものは、文章を出すことしかできない。そこで、道具を渡す。ファイルを読む、コマンドを実行する、ウェブを調べる。');cap(6.9,14.5,'AIは「これを実行して」と文章で頼むだけ。実際に動かすのは外側の係で、その結果がまたAIに返ってくる。');for(let i=0;i<4;i++)ev(.6+i*.8,'tick');ev(4,'up');ev(5.7,'dn');ev(7,'up');ev(8.7,'dn');

scene(16,'分担 ＝ サブエージェントと、モデルの使い分け',TAGA,(u,d,t)=>{bgPlant(t);bot(640,210,56,GOLD,1,(t*.7)%1);txt('まとめ役',640,300,20,INK,{w:900});txt('重いモデル：設計・判断・最終確認',640,330,16,GOLD2,{w:700});
  const S=[[260,'探す'],[640,'見比べる'],[1020,'書式を確かめる']];S.forEach((s,i)=>{const a=out(seg(u,2+i*.8,2.6+i*.8));bot(s[0],500,36,TEAL,a,(t*.9+i*.3)%1);txt(s[1],s[0],566,19,INK,{w:900,a});txt('軽いモデル',s[0],594,15,TEAL,{w:700,a});line(640,350,s[0],452,DIM,2,{a,dash:[4,8]});
    if(u>4.4){const ph=((u-4.4+i*.5)%4)/4;if(ph<.4)packet([[640,350],[s[0],452]],ph/.4,'',GOLD);else if(ph>.6)packet([[s[0],452],[640,350]],(ph-.6)/.4,'',GREEN)}});pill('任された側は、要点だけを返す',640,420,GREEN,{a:seg(u,6,6.6),size:16});
  pill('軽い仕事は、軽いモデルへ。速くて、安い',320,130,TEAL,{a:seg(u,8,8.6),size:18});pill('まとめ役の机は、要点だけで済む',960,130,GOLD,{a:seg(u,10.6,11.2),size:18})},'deep');
cap(.5,6.4,'大きな仕事は、分担する。まとめ役が、探す・見比べるといった軽い作業を、別のAIに任せる。');cap(6.7,11.4,'軽い作業には、軽くて速いモデルを使う。そのほうが安く、早く終わる。');cap(11.7,15.5,'任された側は、要点だけを返す。まとめ役の机が散らからず、大事な判断に集中できる。');ev(2,'tick');ev(2.8,'tick');ev(3.6,'tick');ev(4.4,'up');ev(8,'ok');

scene(14,'人の承認 ＝ 取り返しのつかないことは、人が決める',TAGA,(u,d,t)=>{bgPlant(t);const R=[['読む・調べる','そのまま進める',GREEN,'自動'],['書きかえる','変更点を見せて確かめる',GOLD,'確認'],['送る・消す・支払う','かならず人の承認を待つ',RED,'承認']];
  R.forEach((r,i)=>{const a=out(seg(u,.6+i*3,1.4+i*3)),py=150+i*150;card(140,py,1000,120,r[2],a,i===2);txt(r[0],180,py+46,26,INK,{al:'left',w:900,a});txt(r[1],180,py+86,18,r[2],{al:'left',w:700,a});rr(920,py+30,180,60,30,{fill:'rgba(8,16,30,.95)',stroke:r[2],lw:3,a});txt(r[3],1010,py+61,24,r[2],{w:900,a});if(i===2){const op=u>10.4;line(820,py+20,820,py+100,RED,6,{a:a*(op?.2:1)});if(op)check(860,py+60,26,GREEN,seg(u,10.4,11))}});
  txt('任せる範囲は、人が決めておく',640,640,26,INK,{w:900,a:seg(u,11.4,12.2),glow:VI})},'tense');
cap(.5,6.6,'何でも勝手にやらせるわけではない。読むだけなら自動。書きかえるときは、変更点を見せて確かめる。');cap(6.9,13.5,'送る、消す、支払う。取り返しのつかないことは、かならず人の承認を待つ。任せる範囲を決めるのは、人だ。');ev(.6,'tick');ev(3.6,'tick');ev(6.6,'no');ev(10.4,'ok');

scene(14,'得意と、苦手',TAGA,(u,d,t)=>{bgPlant(t);for(const s of[0,1]){const ox=80+s*600,c=s?RED:GREEN,a=seg(u,.5+s*5.4,1.1+s*5.4);card(ox,140,520,380,c,a,0);txt(s?'苦手':'得意',ox+260,190,30,c,{w:900,a});(s?['もっともらしい間違いを言う','長い作業で、前のことを忘れる','書いていない事情は、知らない']:['大量の資料を、すぐ読む','同じ作業を、根気よくくり返す','いくつもの仕事を、同時に進める']).forEach((l,i)=>{const b=a*seg(u,1.2+s*5.4+i*.9,1.7+s*5.4+i*.9);circ(ox+50,270+i*76,8,c,{a:b});txt(l,ox+74,271+i*76,20,INK,{al:'left',w:700,a:b})})}
  pill('だから、確かめる工程と、記録が要る',640,600,GOLD,{a:seg(u,10.6,11.2),size:21})},'cool');
cap(.5,5.6,'得意なのは、大量に読むこと、根気よくくり返すこと、いくつも同時に進めること。');cap(5.9,13.5,'苦手は、もっともらしい間違いと、長い作業での物忘れ。だから、結果を確かめる工程と、記録を残すしくみが欠かせない。');ev(.5,'ok');ev(5.9,'no');ev(10.6,'big');

scene(7,'',TAGA,(u,d,t)=>{endcard(u,t,'考えて、動いて、確かめる。','AIエージェント：任せ方しだいで、頼れる相棒になる')},'bright');
cap(.8,6.5,'しくみを知っていれば、どこまで任せ、どこを自分で見るかが決められる。');ev(2,'big');
