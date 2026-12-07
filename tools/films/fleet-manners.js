const TAGF=['FLEET MANNERS',TEAL];
function fmDev(px,py,s,col,a=1){rr(px-s*.5,py-s*.35,s,s*.7,s*.1,{fill:'rgba(8,16,30,.95)',stroke:col,lw:2.5,a});line(px,py-s*.35,px,py-s*.52,col,2.5,{a});circ(px,py-s*.55,s*.05,col,{a});circ(px,py,s*.12,col,{a:a*.8})}
function fmNote(s,a=1){txt(s||'数や形は説明用のイメージ',1244,700,14,DIM,{al:'right',w:700,a})}
function fmArc(px,py,r,p,col,a=1){x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=6;x.lineCap='round';x.shadowColor=col;x.shadowBlur=10;x.beginPath();x.arc(px,py,r,-Math.PI/2,-Math.PI/2+Math.PI*2*p);x.stroke();x.restore()}

scene(6,'',TAGF,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  for(let r=0;r<3;r++)for(let k=0;k<12;k++){const px=250+k*70,py=440+r*54,b=seg(u,1+k*.03+r*.1,1.6+k*.03+r*.1);fmDev(px,py,34,TEAL,b);const ph=(t*.5)%1;if(ph<.5&&u>2.5)ring(px,py,10+ph*50,GOLD,(1-ph*2)*.6*b,2)}
  title('大量端末の作法','同期を崩し、拒否を尊重させる',a,{y:190,size:84})},'tense');
cap(1,5.6,'1台ずつはおとなしい端末も、数が集まって動きがそろうと、網には大きな負荷になる。端末の側の作法の話だ。');ev(.6,'ding');

scene(12,'同期は、網にとって攻撃と同じ形',TAGF,(u,d,t)=>{bgPlant(t);
  const bx=330,bw=75,B=12,cap0=20;
  [[290,'ばらばらに動く設計',GREEN,0],[570,'毎時 0 分にそろえた設計',RED,1]].forEach((r,i)=>{const by=r[0],col=r[2],a=out(seg(u,.3+i*.5,.9+i*.5));
    txt(r[1],60,by-150,20,col,{al:'left',w:900,a});fmDev(100,by-90,46,col,a);txt('1台は、おとなしい',100,by-44,14,DIM,{w:700,a});
    line(bx,by,bx+B*bw,by,DIM,2,{a});line(bx,by-cap0*6,bx+B*bw,by-cap0*6,RED,2,{dash:[10,8],a});txt('制御面の処理の上限',bx+B*bw,by-cap0*6-14,14,RED,{al:'right',w:700,a});
    txt('時刻',bx+B*bw+6,by+16,14,DIM,{al:'right',w:700,a});
    const g=seg(u,i?3.6:1.4,i?7.6:3.8);
    for(let k=0;k<B;k++){const n=i?(k===0?36:0):2+Math.floor(rnd(k*3+2)*3),vis=Math.floor(n*g);for(let m=0;m<vis;m++)rr(bx+k*bw+4,by-6*(m+1),bw-8,5,1,{fill:m>=cap0?RED:TEAL,a:a*.95})}});
  txt('毎時 0 分',bx+bw/2,592,16,GOLD,{w:900,a:seg(u,3.6,4.2)});
  pill('1台ずつはおとなしくても、そろうと、制御面には一斉の攻撃と区別がつかない',640,650,GOLD,{a:seg(u,8,8.6),size:18});fmNote('1 マス ＝ 1 台。数は説明用のイメージ')},'tense');
cap(.5,6,'時刻がばらばらなら、手続きは上限の下で収まる。ところが、同じ時刻にそろえると、1台ずつは軽くても山になる。');cap(6.3,11.5,'網にとっては、一斉の攻撃と区別がつかない。第 2 章の嵐は、機器の側の同期から始まることが多い。');ev(3.6,'tick');ev(7,'alarm');

scene(11,'同期の種は 3 つある',TAGF,(u,d,t)=>{bgPlant(t);
  const C=[['同じ時刻に動く','毎時 0 分のような定時',GOLD,[.2,.7]],['同じ再試行の間隔','失敗した機器が、そろって次へ来る',TEAL,[.1,.32,.54,.76]],['同じ復旧のきっかけ','復旧の直後に、全台が再接続する',RED,[.4]]];
  C.forEach((c,i)=>{const px=40+i*410,a=out(seg(u,.3+i*.5,.9+i*.5));card(px,110,390,380,c[2],a,0);txt(c[0],px+195,148,24,c[2],{w:900,a});txt(c[1],px+195,184,16,INK,{w:700,a});txt('機器 6 台が動く時刻',px+30,226,13,DIM,{al:'left',w:700,a});
    if(i===2){const b=seg(u,1.8,2.4);line(px+30+.2*330,240,px+30+.2*330,470,GOLD,2.5,{a:b});txt('復旧',px+30+.2*330,478,15,GOLD,{w:900,a:b})}
    for(let k=0;k<6;k++){const y=260+k*34;line(px+30,y,px+360,y,DIM,1,{a:a*.4});c[3].forEach((q,j)=>{const b=seg(u,2.4+i*.3+j*.6,2.8+i*.3+j*.6);circ(px+30+q*330,y,6,c[2],{a:b,glow:c[2]})})}
    c[3].forEach((q,j)=>{const b=seg(u,2.4+i*.3+j*.6,2.8+i*.3+j*.6);line(px+30+q*330,244,px+30+q*330,464,c[2],1.5,{dash:[4,6],a:b*.6})})});
  pill('どれも、設計者には「きれいで分かりやすい」。だから放っておくと入りこむ',640,570,GOLD,{a:seg(u,6.6,7.2),size:19});fmNote()},'cool');
cap(.5,5.6,'同期の種は 3 つ。同じ時刻に動くこと、同じ再試行の間隔で動くこと、同じ復旧のきっかけで動くことだ。');cap(5.9,10.5,'どれも「きれいで分かりやすい」設計なので、放っておくと入りこむ。');for(let i=0;i<3;i++)ev(2.4+i*.3,'tick');

scene(14,'崩す対策は 3 つ',TAGF,(u,d,t)=>{bgPlant(t);
  const N=10,X0=110,K=41,S=27,py=570;
  const att=(k,mode)=>{const r=[];if(mode===0){for(let m=0;m<12;m++)r.push(m*2.25);return r}let T=rnd(k*3+1)*3;r.push(T);[1,2,4,8].forEach((g,j)=>{T+=g*(1+.3*rnd(k*7+j+5));r.push(T)});return r};
  const ph=u<5.2?0:1,cur=ph?seg(u,5.8,11)*S:seg(u,.8,4.6)*S,fa=ph?seg(u,5.4,5.8):1;
  const a=ph?fa:seg(u,.3,.9);
  axes(X0,py,S*K,150,'時間','',a);
  for(let k=0;k<N;k++){const y=150+k*20,A=att(k,ph);line(X0,y,X0+S*K,y,DIM,1,{a:a*.35});
    if(ph&&cur>A[A.length-1]){const x0=X0+A[A.length-1]*K,x1=X0+Math.min(cur,S)*K;pvH(x0,y-6,x1-x0,12,TEAL,a)}
    A.forEach(T=>{if(T<=cur)circ(X0+T*K,y,5,ph?GREEN:RED,{a,glow:ph?GREEN:RED})})}
  for(let b=0;b<S;b++){let n=0;for(let k=0;k<N;k++)att(k,ph).forEach(T=>{if(T<=cur&&Math.floor(T)===b)n++});for(let m=0;m<n;m++)rr(X0+b*K+3,py-14*(m+1),K-6,12,2,{fill:ph?TEAL:RED,a:a*.9})}
  if(!ph){pill('同じ時刻・同じ間隔：失敗した機器が、そろって次の試行に来る',640,630,RED,{a:seg(u,2,2.6),size:18})}
  else{[[330,'乱数でずらす',seg(u,6.2,6.8)],[640,'待ち時間を倍々に延ばす',seg(u,7.4,8)],[1010,'上限の回数のあと、長く休む',seg(u,8.6,9.2)]].forEach((p,i)=>pill(p[1],p[0],i?646:646,[GOLD,TEAL,BLUE][i],{a:p[2],size:16}));
    pill('組み合わせると、失敗が続いても圧力が下がり、成功した機器から順に戻ってくる',640,606,GREEN,{a:seg(u,11.2,11.8),size:18})}
  fmNote('回数・間隔は説明用のイメージ（斜線は長い休み）')},'road');
cap(.5,4.8,'同じ時刻に始め、同じ間隔でくり返すと、失敗した機器がそろって次の試行に来る。山は消えない。');cap(5.6,10.4,'対策は 3 つ。乱数でずらす。待ち時間を倍々に延ばす。上限の回数のあとは、長く休む。');cap(10.7,13.5,'3 つを組み合わせると、網への圧力が下がり、成功した順に戻ってくる。');ev(6.2,'tick');ev(7.4,'tick');ev(8.6,'tick');ev(11.2,'ok');
function pvH(px,py,w,h,col,a=1){x.save();x.globalAlpha*=a;x.beginPath();x.rect(px,py,Math.max(0,w),h);x.clip();x.strokeStyle=col;x.lineWidth=2;for(let i=-h;i<w;i+=8){x.beginPath();x.moveTo(px+i,py+h);x.lineTo(px+i+h,py);x.stroke()}x.restore()}

scene(13,'拒否の原因値は、次の動きの指示',TAGF,(u,d,t)=>{bgPlant(t);
  [[40,'原因値を無視する機器',RED],[660,'原因値に従う機器',GREEN]].forEach((p,i)=>{const px=p[0],col=p[2],a=out(seg(u,.3+i*.4,.9+i*.4));card(px,100,580,330,col,a,0);txt(p[1],px+290,136,22,col,{w:900,a});
    fmDev(px+90,290,60,col,a);rr(px+410,255,140,70,12,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a});txt('網',px+480,290,22,GOLD,{w:900,a});line(px+150,290,px+410,290,DIM,2,{a:a*.5,dash:[4,8]});
    const rj=seg(u,1.4,2.6);if(rj>0&&rj<1)packet([[px+410,290],[px+150,290]],rj,'拒否：契約がない',RED,{size:14});
    if(i===0&&u>3.2){const ph=(u-3.2)/1.4,k=Math.floor(ph),f=ph-k;if(f<.5)packet([[px+150,290],[px+410,290]],f/.5,'再接続',RED,{size:14});else packet([[px+410,290],[px+150,290]],(f-.5)/.5,'拒否',RED,{size:14});
      txt('無駄な試行',px+290,372,16,DIM,{w:700,a});big((k+1)+' 回',px+290,404,34,RED,seg(u,3.2,3.8))}
    if(i===1&&u>2.6){fmArc(px+90,290,48,seg(u,2.8,11),GREEN,.9);txt('長く待つ',px+90,360,18,GREEN,{w:900,a:seg(u,2.8,3.4)});txt('網が示した「次の動き」に従う',px+380,372,17,GREEN,{w:900,a:seg(u,4,4.6)})}});
  txt('1 台でも無駄な負荷。数が多ければ、攻撃と同じ負荷',350,460,18,RED,{w:900,a:seg(u,6,6.6)});
  pill('原因値ごとの端末の動きは、規格（TS 24.301）に定められている',640,520,GOLD,{a:seg(u,7.4,8),size:18});
  pill('すぐ再試行してよいものと、長く待つべきものがあり、機器はその区別に従う',640,572,TEAL,{a:seg(u,8.8,9.4),size:18});
  pill('拒否の原因は、網が機器に「次にどう動くか」を伝える手段',640,624,GREEN,{a:seg(u,10.2,10.8),size:18});fmNote('回数は説明用のイメージ')},'cool');
cap(.5,6,'契約がない、のような恒久的な拒否に、機器が再試行を続けると、1台でも無駄だ。数が多ければ攻撃と同じになる。');cap(6.3,12.5,'原因値ごとの端末の動きは、規格に定められている。拒否の原因は、網が「次にどう動くか」を伝える手段でもある。');ev(1.4,'no');ev(2.6,'ok');ev(6,'alarm');

scene(13,'独自の再試行が、規格の守りを無効にする',TAGF,(u,d,t)=>{bgPlant(t);
  const R=[[180,'網',GOLD],[270,'端末の標準の動き',TEAL],[360,'機器のアプリ',RED]];
  R.forEach((r,i)=>{const a=seg(u,.3+i*.3,.9+i*.3);txt(r[1],60,r[0],18,r[2],{al:'left',w:900,a});line(330,r[0]+28,1210,r[0]+28,DIM,1,{a:a*.4})});
  const b1=seg(u,1,1.6);rr(350,152,220,52,10,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a:b1});txt('拒否',460,178,20,RED,{w:900,a:b1});
  const wb=seg(u,1.8,3.2);rr(360,244,Math.max(8,780*wb),52,10,{fill:TEAL,a:.3});rr(360,244,780,52,10,{stroke:TEAL,lw:2.5,a:wb>0?1:0});txt('長く待つよう指示',750,270,19,TEAL,{w:900,a:seg(u,2.6,3.2)});
  const cnt=Math.floor(seg(u,3.6,8)*18);for(let k=0;k<cnt;k++){const px=380+k*42;line(px,330,px,360,RED,2,{a:.5,dash:[3,5]});circ(px,388,7,RED,{glow:RED})}
  if(cnt>0)txt('短い間隔で再接続',1200,420,17,RED,{al:'right',w:900,a:seg(u,3.6,4.2)});
  const lo=seg(u,8.2,8.8);if(lo>0){line(360,270,1140,270,RED,3,{a:lo*.9});txt('長く待つよう指示',750,270,19,TEAL,{w:900,a:lo});txt('規格の待ち時間が、意味を失う',640,470,26,RED,{w:900,a:lo,glow:RED})}
  pill('再試行の責任をどの層が持つか、機器の設計で 1 か所に決める',640,530,GOLD,{a:seg(u,9.6,10.2),size:19});
  pill('出荷前に、再試行の間隔とゆらぎの入れ方を、設計書の項目として確かめる',640,582,TEAL,{a:seg(u,10.8,11.4),size:18});
  txt('同じ型の機器が多く出るほど、1 つの設計の誤りが、全台の同期として現れる',640,636,17,RED,{w:900,a:seg(u,11.8,12.4)});fmNote()},'tense');
cap(.5,7.8,'端末の標準の動きは、長く待てと指示している。ところが、機器のアプリが短い間隔で再接続を試みると、どうなるか。');cap(8.1,12.8,'規格の待ち時間は意味を失う。再試行の責任は、設計で 1 か所に決める。網の側は、後から直せない。');ev(1,'no');ev(8.4,'alarm');ev(9.6,'ok');

scene(12,'一斉配信と、機器が集まる場所',TAGF,(u,d,t)=>{bgPlant(t);
  const a=out(seg(u,.3,.9));card(40,100,580,440,GOLD,a,0);txt('更新と一斉配信は、同期の種',330,136,21,GOLD,{w:900,a});
  rr(70,230,130,70,10,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a});txt('配信',135,265,20,INK,{w:900,a});
  const m=seg(u,5,6.4);for(let i=0;i<3;i++){const y=190+i*86;txt('地域 '+(i+1),240,y+16,16,DIM,{al:'left',w:700,a});line(330,y+44,590,y+44,DIM,1,{a:a*.4});const sx=330+m*i*90;rr(sx,y+14,96,32,6,{fill:m>.5?GREEN:RED,a:seg(u,1.2,2)*.85});arrow(205,265,228,y+22,DIM,{a:seg(u,1,1.6),lw:2,h:8})}
  if(u<5)txt('全台に同じ指示を、同じ時刻に出すと、全台が同時に接続を始める',330,470,16,RED,{w:900,a:seg(u,2.4,3)});else txt('配る側で流量を絞り、地域と時間で分けて出す',330,470,17,GREEN,{w:900,a:seg(u,5.4,6)});
  const b=out(seg(u,.6,1.2));card(660,100,580,440,TEAL,b,0);txt('全体が分散していても、集まる場所がある',950,136,19,TEAL,{w:900,a:b});
  const cx=(c)=>700+c*125,cy=(r)=>170+r*95;for(let r=0;r<3;r++)for(let c=0;c<4;c++){const hot=r===1&&c===2,lim=hot&&u>8;rr(cx(c),cy(r),115,85,8,{fill:'rgba(8,16,30,.9)',stroke:lim?RED:DIM,lw:lim?3:1.5,a:b,glow:lim?RED:null});const n=hot?26:2+Math.floor(rnd(r*4+c)*3);for(let k=0;k<n*seg(u,1.4+(hot?3.4:0),hot?6.4:2.4);k++)circ(cx(c)+12+(k%7)*14.5,cy(r)+18+Math.floor(k/7)*15,3.5,hot?RED:TEAL,{a:b})}
  txt('工場・港のヤード・駐車場など',950,470,16,RED,{w:900,a:seg(u,7,7.6)});txt('そのセルだけが限界に達する',950,498,16,RED,{w:900,a:seg(u,8,8.6)});
  pill('配る単位を、地図の上の集まり方と合わせて決める',640,596,GOLD,{a:seg(u,9.4,10),size:19});fmNote('台数と配置は説明用のイメージ')},'road');
cap(.5,6,'遠隔更新や一斉配信も同期の種だ。全台に同じ時刻に出さず、配る側で流量を絞り、地域と時間で分ける。');cap(6.3,11.5,'もう 1 つの注意は置き方だ。1 つのセルに数千台が集まる場所では、そのセルだけが限界に達する。');ev(5,'ok');ev(8,'alarm');

scene(12,'受け入れ試験と、契約で決めること',TAGF,(u,d,t)=>{bgPlant(t);
  txt('受け入れ試験で見るのは、うまくいかないときの振る舞い',320,112,18,TEAL,{w:900,a:seg(u,.3,.9)});
  ['圏外のとき','拒否されたとき','サーバーに届かないとき'].forEach((s,i)=>{const y=146+i*104,a=out(seg(u,.6+i*.5,1.2+i*.5));card(40,y,600,88,TEAL,a,0);txt(s,70,y+44,22,INK,{al:'left',w:900,a});
    ['間隔','回数','原因値'].forEach((l,j)=>{const b=seg(u,2.6+i*.6+j*.3,3+i*.6+j*.3);pill(l,430+j*70+(j===2?14:0),y+44,GOLD,{a:b,size:15})})});
  txt('どの間隔で、何回、どの原因値でどう動くかを記録する',340,476,16,INK,{w:700,a:seg(u,5,5.6)});
  txt('ここで合格した機器は、障害時にも網を傷めにくい',340,506,16,GREEN,{w:900,a:seg(u,5.8,6.4)});
  txt('契約と設計の段階で、事故の前に決める',940,112,18,GOLD,{w:900,a:seg(u,6,6.6)});
  [['再試行の方針','間隔とゆらぎの入れ方'],['更新の配り方','配る側で流量を絞る'],['問題発生時の止め方','遠隔で静かにさせる手段']].forEach((s,i)=>{const y=146+i*104,a=out(seg(u,6.4+i*.5,7+i*.5));card(670,y,570,88,GOLD,a,0);txt(s[0],700,y+34,22,GOLD,{al:'left',w:900,a});txt(s[1],700,y+66,16,INK,{al:'left',w:700,a})});
  pill('提供元と事業者の双方が同意する。合格条件にも、同じ項目を入れる',640,600,GREEN,{a:seg(u,9.4,10),size:19});txt('同意がなければ、問題が起きたとき、責任の線が引けない',640,648,16,RED,{w:900,a:seg(u,10.4,11)})},'warm');
cap(.5,6,'指針に沿った受け入れ試験では、圏外、拒否、サーバーに届かないときの振る舞いを記録する。');cap(6.3,11.5,'契約と設計では、再試行の方針、更新の配り方、止め方を決める。双方の同意がなければ責任の線が引けない。');for(let i=0;i<3;i++){ev(.6+i*.5,'tick');ev(6.4+i*.5,'tick')}ev(9.4,'ok');

scene(13,'網の最後の守りと、機種で割る観測',TAGF,(u,d,t)=>{bgPlant(t);
  const a=out(seg(u,.3,.9));card(40,100,580,440,BLUE,a,0);txt('網の側の最後の守り（機器の努力に頼らない）',330,134,18,BLUE,{w:900,a});
  ['出口（APN/DNN）単位の輻輳制御','低優先度の端末の規制','問題のある機器を、検疫用の出口へ移す'].forEach((s,i)=>txt(s,70,176+i*34,17,INK,{al:'left',w:700,a:seg(u,.8+i*.5,1.4+i*.5)}));
  line(80,330,580,330,DIM,2,{a:seg(u,2,2.6),dash:[4,8]});rr(300,290,36,80,6,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:3,a:seg(u,2,2.6)});rr(240,440,160,50,10,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:2.5,a:seg(u,2,2.6)});txt('検疫用の出口',300,465,15,RED,{w:900,a:seg(u,2,2.6)});
  for(let k=0;k<8;k++){const p=((u*.14)+k/8)%1,bad=k===3,px=80+p*500;if(u>2.6){const q=bad&&px>318?Math.min(1,(px-318)/40):0;fmDev(bad&&px>318?372:px,330+q*135,22,bad?RED:TEAL,seg(u,2.6,3.2))}}
  if(u>5)txt('機器が守れなかったときの、網の最後の手段',330,520,15,DIM,{w:700,a:seg(u,5,5.6)});
  const b=out(seg(u,.6,1.2));card(660,100,580,440,TEAL,b,0);txt('原因は、機種（TAC）で割って探す',950,134,19,TEAL,{w:900,a:b});
  const py=420,vals=[34,40,30,38,36,150];axes(700,py,500,200,'','',seg(u,3,3.6));
  vals.forEach((v,i)=>{const h=v*seg(u,3.4+i*.2,4+i*.2);rr(720+i*80,py-h,56,h,4,{fill:i===5?RED:TEAL,a:.9});txt('機種 '+'ABCDEF'[i],748+i*80,py+18,14,DIM,{w:700,a:seg(u,3.4,4)})});
  const avg=py-(34+40+30+38+36+150)/6*seg(u,6,6.6);line(700,avg,1200,avg,GOLD,2,{dash:[8,6],a:seg(u,6,6.6)});txt('全体の平均',1200,avg-14,14,GOLD,{al:'right',w:900,a:seg(u,6,6.6)});
  txt('平均では埋もれる異常が、1 つの機種に集中している',950,490,16,RED,{w:900,a:seg(u,7,7.6)});txt('TAC ＝ 端末の機種の番号（IMEI の先頭部分）。拒否の原因値の分布も見る',950,516,13,DIM,{w:700,a:seg(u,7.6,8.2)});
  pill('機種の偏りが見えても、直せるのは機器のソフトの側。運用部門と機器の担当部門のつなぎ目',640,588,GOLD,{a:seg(u,9,9.6),size:18});pill('見つけた偏りを、どの窓口から機器の提供元へ返すかを、先に決めておく',640,640,GREEN,{a:seg(u,10.4,11),size:18});fmNote('量は説明用のイメージ')},'cool');
cap(.5,6,'機器が守れなかったときのために、網にも守りを置く。出口ごとの輻輳制御、低優先度の規制、検疫用の出口への移動だ。');cap(6.3,12.5,'原因は機種の番号で割って探す。偏りを返す窓口を、運用部門と機器の担当部門の間で、あらかじめ決めておく。');ev(2.6,'tick');ev(3.4,'tick');ev(7,'alarm');ev(10.4,'ok');

scene(14,'',TAGF,(u,d,t)=>{endcard(u,t,'そろえず、従わせ、先に決める。','大量端末の作法：機器の設計で守り、網は最後の守りに回る')},'bright');
cap(.8,6.5,'同期は崩す。拒否には従う。止め方は、事故の前に決めておく。');ev(2,'big');
