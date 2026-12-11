// 3GPP読解入門 — 仕様書という言語（sdv-dojo 第16章）
// 筋：「仕様書に書いてあります」と言われた 1 枚の文書を、番号（棚と背番号）・版・言葉の重さの順に読んでいく。
const TAG=['SPEC READING','#9FB3D9'];
const SR_C='#9FB3D9';
const SR_W={shall:RED,should:GOLD,may:GREEN};

// 各まとまりを、指定の秒から順に出すための k（K.digits 用）
function sr_k(u,ts,d=1){let k=0;ts.forEach(t0=>{k+=seg(u,t0,t0+d)});return k}
// 最後に過ぎた時刻の番号（-1 なら、まだ）
function sr_idx(u,ts){let n=-1;ts.forEach((t0,i)=>{if(u>=t0)n=i});return n}
// 説明の帯
function sr_note(s,px,py,w,col,a=1){rr(px-w/2,py-26,w,52,12,{fill:'rgba(8,16,30,.94)',stroke:col,lw:2.5,a,glow:col,blur:10});K.fit(s,px,py+1,w-36,21,INK,{w:700,a})}
// 小さな注記（右下）
function sr_foot(s,a=1){txt(s,1240,700,14,DIM,{al:'right',a})}
// 棚（シリーズ）の箱
const SR_SH=[['21','要求条件・全体'],['22','サービス要求'],['23','アーキテクチャ'],['24','端末と網のやりとり'],['26','メディア・コーデック'],['29','コア網内プロトコル'],['31','SIM／UICC'],['33','セキュリティ'],['36/38','LTE／5G無線']];
function sr_shelfPos(i){const r=i<5?0:1,j=r?i-5:i,n=r?4:5,w=210,g=22,x0=640-(n*w+(n-1)*g)/2;return [x0+j*(w+g),r?300:130,w,150]}
function sr_shelf(i,a,col,hot){const p=sr_shelfPos(i),c=col||SR_C;
  rr(p[0],p[1],p[2],p[3],14,{fill:'rgba(8,16,30,.94)',stroke:c,lw:hot?4:2.2,a,glow:hot?c:null,blur:18});
  for(let k=0;k<9;k++){const h=26+((i*7+k*5)%4)*7;rr(p[0]+16+k*20,p[1]+14+(36-h),13,h,3,{fill:c,a:a*(hot?.75:.35)})}
  K.mtxt(SR_SH[i][0],p[0]+p[2]/2,p[1]+84,36,hot?c:INK,{w:900,a});
  K.fit(SR_SH[i][1],p[0]+p[2]/2,p[1]+127,p[2]-22,17,hot?INK:DIM,{w:700,a})}
// 走る人（実装を表す丸）
function sr_runner(px,py,col,a=1){circ(px,py-26,11,col,{glow:col,blur:14,a});line(px,py-14,px,py+10,col,5,{a});line(px,py+10,px-9,py+24,col,4,{a});line(px,py+10,px+9,py+24,col,4,{a});line(px-10,py-4,px+10,py-4,col,4,{a})}
// ばね
function sr_spring(px,y0,y1,col,a=1){const n=8,w=22;x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=4;x.lineJoin='round';x.beginPath();x.moveTo(px,y0);for(let i=0;i<n;i++){const yy=y0+(y1-y0)*(i+.5)/n;x.lineTo(px+(i%2?w:-w),yy)}x.lineTo(px,y1);x.stroke();x.restore()}

// ===== 1 題 =====
scene(6,'',TAG,(u,d,t)=>{K.bg('grid',t);const a=seg(u,.4,1.2);
  title('3GPP読解入門','仕様書という言語',a,{y:200,size:84});
  K.doc(640,470,{s:1.6,lines:5,col:SR_C,a:seg(u,.8,1.6)});
  [['シリーズ',GOLD,370],['版',BLUE,640],['言葉',GREEN,910]].forEach((n,i)=>{const e=seg(u,1.6+i*.5,2.4+i*.5);
    rr(n[2]-80,586,160,48,12,{fill:'rgba(8,16,30,.95)',stroke:n[1],lw:2.5,a:e,glow:n[1],blur:10});K.fit(n[0],n[2],611,136,22,n[1],{w:900,a:e});
    K.link([[640,540],[n[2],580]],n[1],{k:e,a:e*.7})});
},'bright');
cap(1,5.6,'番号と、版と、言葉。仕様書の読み方を学ぶ。');ev(.8,'ding');ev(2,'tick');ev(3,'tick');

// ===== 2 つかみ =====
scene(13,'「仕様書に書いてあります」',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.15});
  K.operator(170,360,{s:1.35,label:'話す人',a:seg(u,.2,.8)});
  const b=seg(u,.8,1.4);rr(290,150,420,64,16,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:2.5,a:b,glow:GOLD,blur:10});txt('「TS 23.401 に書いてあります」',500,183,22,INK,{w:800,a:b});
  K.doc(620,400,{s:2,lines:6,col:SR_C,label:'仕様書',a:seg(u,1.4,2.2)});
  [['どの棚の文書か',GOLD,230],['どの版か',BLUE,370],['どの言葉で書かれているか',GREEN,510]].forEach((n,i)=>{const e=seg(u,3+i*.9,3.8+i*.9);
    K.link([[740,400],[850,400],[850,n[2]],[900,n[2]]],n[1],{k:e,arrow:1,a:e});
    rr(910,n[2]-30,320,60,14,{fill:'rgba(8,16,30,.94)',stroke:n[1],lw:2.5,a:e,glow:n[1],blur:10});K.fit(n[0],1070,n[2]+1,290,21,n[1],{w:800,a:e});
    txt('？',1260,n[2]+2,34,n[1],{w:900,a:seg(u,5.6+i*.3,6.2+i*.3)*(.6+.4*Math.sin(t*5+i)),al:'right'})});
  const s=seg(u,8.2,9);if(s>0){rr(250,600,780,64,32,{fill:'rgba(6,12,24,.94)',stroke:SR_C,lw:3,a:s,glow:SR_C,blur:22});txt('読めれば、伝聞ではなく一次情報で話せる',640,633,26,SR_C,{w:900,a:s})}
  K.burst(640,633,seg(u,8.4,9.2),SR_C,{r:70,n:14});
},'warm');
cap(.5,6.5,'「仕様書に書いてあります」と言われた。何を確かめる？');cap(7,12.8,'棚と、版と、言葉。この三つを読めば、原典に近づく。');ev(1,'blip');ev(3.2,'tick');ev(4.1,'tick');ev(5,'tick');ev(8.3,'big');

// ===== 3 棚の地図 =====
scene(15,'棚の地図：シリーズ番号',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.2});
  txt('シリーズ番号 ＝ 図書館の棚',640,56,30,INK,{w:900,a:seg(u,0,.7)});
  const T=[5.2,8.4,11.2],ai=sr_idx(u,T),act=ai<0?-1:[2,3,5][ai],cc=[GOLD,GREEN,BLUE][Math.max(0,ai)];
  for(let i=0;i<9;i++)if(i!==act)sr_shelf(i,seg(u,.5+i*.3,1.1+i*.3),SR_C,false);
  if(act>=0){const p=sr_shelfPos(act),sp=seg(u,T[ai],T[ai]+.6);K.spot(p[0]+p[2]/2,p[1]+p[3]/2,150,.6*sp);sr_shelf(act,1,cc,true);K.burst(p[0]+p[2]/2,p[1]+20,seg(u,T[ai]+.1,T[ai]+.9),cc,{r:60,n:12})}
  const N=['23 番台：どの箱とどの箱が話すか。TS 23.401 はここ','24 番台：端末と網のやりとり（NAS）。ログの一行の意味はここ','29 番台：コアの中の Diameter と GTP。コアのログを読む日はここ'];
  if(ai>=0)sr_note(N[ai],640,600,1100,cc,seg(u,T[ai]+.3,T[ai]+.9));
  sr_foot('棚の一部のみ',seg(u,2,3));
},'cool');
cap(.4,5,'仕様書は、図書館のように、番号で棚が分かれている。');cap(5.2,8.2,'23番台は、どの箱が話すかの棚。');cap(8.4,11,'24番台は、端末と網のやりとり。');cap(11.2,14.6,'29番台は、コアの中の言葉。コアのログはここ。');ev(1,'tick');ev(5.3,'ding');ev(8.5,'ding');ev(11.3,'ding');

// ===== 4 番号の解剖 =====
scene(18,'番号の解剖：23.401',TAG,(u,d,t)=>{K.bg('grid',t);
  const z=ease(seg(u,6.8,8.4))*(1-ease(seg(u,11,12.4)));
  const TK=[1,3.2,3.5,5,5.2];
  K.camTo(z,[640,360,1],[740,270,1.5],()=>{
    K.digits(640,230,'23.401',[{n:2,label:'シリーズ',sub:'棚の番号',col:GOLD},{n:1,label:'',col:DIM},{n:3,label:'背番号',sub:'棚の中',col:BLUE}],{cell:72,gap:12,k:sr_k(u,[1,2.8,3.1],1)})});
  pill('TS ＝ 規範文書',220,230,SR_C,{size:21,a:seg(u,.4,1)});
  const n1=seg(u,3.2,3.8)*(1-seg(u,10.6,11.2)),n2=seg(u,5.2,5.8)*(1-seg(u,10.6,11.2));
  if(n1>0)sr_note('23 ＝ アーキテクチャの棚',640,520,780,GOLD,n1);
  if(n2>0)sr_note('401 ＝ EPS（LTEコア）の全体設計書',640,590,780,BLUE,n2);
  const c=seg(u,14.6,15.2);
  [['24.301','EPSのNAS。reject cause の出典',240,GREEN],['29.272','S6a（コア網内のプロトコル）',640,BLUE],['33.401','EPSセキュリティ',1040,TEAL]].forEach((r,i)=>{const e=seg(u,12.6+i*.8,13.3+i*.8);
    rr(r[2]-190,480,380,120,16,{fill:'rgba(8,16,30,.94)',stroke:r[3],lw:2.5,a:e,glow:r[3],blur:12});
    K.mtxt(r[0],r[2],522,36,r[3],{w:900,a:e});K.fit(r[1],r[2],572,350,18,INK,{w:700,a:e})});
  if(c>0)txt('番号を見た瞬間に、何の話かが分かる',640,440,24,SR_C,{w:900,a:c});
},'cool');
cap(.4,4.2,'番号は、前半がシリーズ、後半が棚の中の背番号。');cap(4.6,11.2,'23.401は、EPS、つまりLTEコアの全体設計書だ。');cap(11.4,17.9,'24.301はNAS、29.272はS6a、33.401はセキュリティ。');ev(1.1,'tick');ev(3.3,'tick');ev(5.3,'tick');ev(12.8,'tick');ev(13.6,'tick');ev(14.4,'tick');

// ===== 5 TS と TR =====
scene(13,'TS と TR',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.25,ground:false});
  K.doc(380,400,{s:1.8,lines:6,col:GOLD,label:'TS',sub:'規範文書（従うべきもの）',a:seg(u,.3,.9)});
  K.doc(900,400,{s:1.8,lines:6,col:DIM,label:'TR',sub:'検討報告（拘束力なし）',a:seg(u,.5,1.1)});
  // おもり（要求）が落ちる
  const f1=ease(seg(u,2,3)),f2=ease(seg(u,6,7)),sl=ease(seg(u,7.2,8.6));
  const by1=120+f1*(250-120);rr(300,by1-30,160,56,12,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a:seg(u,1.6,2)*1,glow:GOLD,blur:12});txt('要求',380,by1,26,GOLD,{w:900,a:seg(u,1.6,2)});
  K.burst(380,290,seg(u,3,3.8),GREEN,{r:60,n:12});check(500,270,34,GREEN,seg(u,3.2,3.8));
  const bx2=820+sl*200,by2=120+f2*(250-120)+sl*220,ba=seg(u,5.8,6.1)*(1-sl);
  rr(bx2-80,by2-30,160,56,12,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a:ba,glow:GOLD,blur:12});txt('要求',bx2,by2,26,GOLD,{w:900,a:ba});
  K.cross(1010,270,40,RED,seg(u,7.4,8));pill('支えにならない',900,200,RED,{size:20,a:seg(u,7.8,8.4)});
  const s=seg(u,10,10.8);if(s>0){rr(230,590,820,64,32,{fill:'rgba(6,12,24,.94)',stroke:SR_C,lw:3,a:s,glow:SR_C,blur:20});txt('TR を根拠に求められたら、静かに区別を示す',640,623,26,SR_C,{w:900,a:s})}
},'warm');
cap(.4,5,'TSは、従うべき規範文書。要求の土台になる。');cap(5.4,9.6,'TRは検討の報告で、拘束力はない。');cap(10,12.6,'この区別を、静かに示そう。');ev(3,'thud');ev(3.3,'ok');ev(7,'thud');ev(7.5,'no');

// ===== 6 版（落とし穴：Release 違い） =====
scene(15,'落とし穴：Release 違い',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.15});
  txt('版の読み方（例：V17.4.0）',640,50,26,INK,{w:900,a:seg(u,0,.7)});
  K.digits(640,170,'17.4.0',[{n:2,label:'Release',sub:'機能の世代',col:GOLD},{n:1,label:'',col:DIM},{n:1,label:'技術版',sub:'技術的な修正',col:BLUE},{n:1,label:'',col:DIM},{n:1,label:'編集版',sub:'誤字などの直し',col:GREEN}],{cell:70,gap:34,k:sr_k(u,[.8,2.2,2.4,4.2,4.4],.9)});
  const a=seg(u,7,7.8);
  K.doc(330,500,{s:1,lines:4,col:GOLD,label:'Release 17 の版',a});
  K.doc(950,500,{s:1,lines:4,col:BLUE,label:'別の Release の版',a:a*1});
  const p=[[430,500],[850,500]];K.link(p,SR_C,{k:seg(u,7.8,8.8),a});
  K.cross(640,500,40,RED,seg(u,8.8,9.4));K.burst(640,500,seg(u,8.8,9.6),RED,{r:50});
  pill('議論が噛み合わない',640,440,RED,{size:21,a:seg(u,9.2,9.8)});
  const f=seg(u,11.4,12.2);if(f>0){rr(190,590,900,64,32,{fill:'rgba(6,12,24,.94)',stroke:GOLD,lw:3,a:f,glow:GOLD,blur:20});txt('最初に、どの Release の話かをそろえる',640,623,26,GOLD,{w:900,a:f})}
  sr_foot('版の数字は例',seg(u,.6,1.2));
},'tense');
cap(.4,6.6,'版の数字は三つ。Releaseは機能の世代。次に技術版と編集版。');cap(7,11,'Releaseがちがうと、議論は噛み合わない。');cap(11.4,14.6,'最初にReleaseをそろえよう。');ev(.9,'tick');ev(2.5,'tick');ev(4.5,'tick');ev(8.9,'no');ev(11.5,'ding');

// ===== 7 三つのおもり =====
scene(15,'言葉の重さ：shall・should・may',TAG,(u,d,t)=>{K.bg('grid',t);
  txt('同じ「書いてある」でも、重さがちがう',640,56,28,INK,{w:900,a:seg(u,0,.7)});
  const W=[['shall','義務','やらなければ非準拠',RED,300,1,1.3,230,150],['should','推奨','外すなら合理的理由が要る',GOLD,640,.55,4.3,180,110],['may','任意','実装依存',GREEN,980,.2,7.3,130,70]];
  W.forEach((w,i)=>{const px=w[4],t0=w[6],f=ease(seg(u,t0,t0+.7)),land=seg(u,t0+.55,t0+.9),rb=Math.sin(seg(u,t0+.7,t0+1.5)*Math.PI*3)*(1-seg(u,t0+.7,t0+1.5))*5;
    const comp=w[5]*110*ease(land),py=380+comp+rb,a=seg(u,t0-.2,t0);
    rr(px-110,540,220,22,6,{fill:'rgba(30,44,70,.95)',stroke:SR_C,lw:2,a:seg(u,.3,.9)});
    sr_spring(px,py,540,w[3],seg(u,.3,.9));
    rr(px-120,py-6,240,14,5,{fill:w[3],a:seg(u,.3,.9)*.9});
    const wy=-250+f*(py-6-w[8]+250);rr(px-w[7]/2,wy,w[7],w[8],12,{fill:'rgba(8,16,30,.96)',stroke:w[3],lw:4,a:Math.min(1,a*4),glow:w[3],blur:16});
    K.mtxt(w[0],px,wy+w[8]/2,i===0?46:i===1?38:30,w[3],{w:900,a:Math.min(1,a*4)});
    K.burst(px,py-10,seg(u,t0+.55,t0+1.3),w[3],{r:50,n:10});
    const e=seg(u,t0+1.2,t0+1.9);txt(w[1],px,596,30,w[3],{w:900,a:e});K.fit(w[2],px,636,300,19,INK,{w:700,a:e})});
  sr_foot('おもりの大きさは説明用のイメージ',seg(u,1,1.6));
},'deep');
cap(.5,4.2,'shallは、いちばん重い。義務だ。');cap(4.4,8,'shouldは推奨。外すなら理由が要る。');cap(8.2,11.6,'mayは、いちばん軽い。任意だ。');cap(11.8,14.8,'おもりの重さが、言葉の重さ。');ev(1.8,'thud');ev(4.8,'thud');ev(7.8,'thud');

// ===== 8 三段の柵 =====
scene(17,'外して通ると？',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.1});
  txt('要求の柵を、外して通ると…',640,44,26,INK,{w:900,a:seg(u,0,.7)});
  const L=[['shall',RED,260,150,1.2,5.2],['should',GOLD,450,90,5.8,9.8],['may',GREEN,640,30,10.4,14.4]];
  L.forEach((l,i)=>{const base=l[2],H=l[3],c=l[1],a=seg(u,.3+i*.3,.9+i*.3);
    K.mtxt(l[0],110,base-34,i===0?36:i===1?32:30,c,{w:900,a});
    line(180,base+26,1120,base+26,'rgba(160,178,210,.35)',3,{a});
    rr(633,base+26-H,16,H,4,{fill:c,a:a*.9,glow:c,blur:10});
    const w=seg(u,l[4],l[5]),rx=240+(1000-240)*w;
    let ry=base+2;if(rx>540&&rx<740){const p=(rx-540)/200;ry-=4*(H+46)*p*(1-p)}
    if(u>=l[4]-.6){const ra=Math.min(1,seg(u,l[4]-.6,l[4]-.2));sr_runner(w>0?rx:240,w>0?ry:base+2,c,ra);
      if(i===1)pill('合理的理由',(w>0?rx:240),(w>0?ry:base+2)-66,GOLD,{size:17,a:ra})}
    if(i===0){const s=seg(u,4.6,5.4);K.stamp('非準拠',1060,base-30,RED,s,{size:32});}
    if(i===1){const s=seg(u,9.2,9.9);check(1060,base-20,34,GREEN,s);txt('理由があれば',1130,base-20,19,GREEN,{w:800,al:'left',a:s})}
    if(i===2){const s=seg(u,13.6,14.4);txt('実装しだい',1130,base-20,22,GREEN,{w:900,al:'left',a:s})}
  });
  sr_foot('柵の高さは説明用のイメージ',seg(u,1,1.6));
},'tense');
cap(.5,5.6,'shallの柵は、高い。外して通ると、非準拠になる。');cap(5.9,10.4,'shouldは中くらい。合理的な理由があれば外せる。');cap(10.5,15.6,'mayの柵は、低い。通るかどうかは、実装に任される。');ev(1.2,'tick');ev(4.7,'no');ev(8.4,'tick');ev(9.3,'ok');ev(13.6,'tick');

// ===== 9 会議の札 =====
scene(14,'会議での使いどころ',TAG,(u,d,t)=>{K.bg('room',t,{dim:.35});
  txt('言葉の重さは、会議の札にもなる',640,48,28,INK,{w:900,a:seg(u,0,.7)});
  const C=[['「shall違反です」','場を一撃で決める、最強の札',RED,1],['「should止まりですよね」','相手の要求を値切る、防御の札',GOLD,3.8],['「mayなので実装依存です」','IMSの実装差の多くが、ここに棲む',GREEN,6.6]];
  C.forEach((c,i)=>{const e=seg(u,c[3],c[3]+.7),y=130+i*135,x0=60-(1-e)*80;
    rr(x0,y,740,112,16,{fill:'rgba(8,16,30,.95)',stroke:c[2],lw:3,a:e,glow:c[2],blur:12});
    K.fit(c[0],x0+30,y+36,680,32,c[2],{w:900,al:'left',a:e});K.fit(c[1],x0+30,y+82,680,21,INK,{w:700,al:'left',a:e})});
  const v=.85-.65*ease(seg(u,9.4,12.4));
  const ga=seg(u,8.6,9.2);if(ga>0){x.save();x.globalAlpha=ga;K.gauge(1000,370,125,v,'まわりの信用',{rev:true,val:''});x.restore()}
  pill('「shall違反」を乱発すると',1000,190,RED,{size:21,a:seg(u,9,9.6)});
  if(u>12.4)pill('信用を失う',1000,520,RED,{size:22,a:seg(u,12.4,13)});
  sr_foot('図は説明用のイメージ',seg(u,8.6,9.2));
},'warm');
cap(.4,6.4,'shall違反は最強の札。should止まりは値切る札。');cap(6.8,10.6,'mayなので実装依存は、実装差が棲む一言だ。');cap(10.7,13.9,'shall違反の乱発は、信用を失う。');ev(1.2,'thud');ev(4,'tick');ev(6.8,'tick');ev(12.5,'dn');

// ===== 10 may と相互接続（落とし穴） =====
scene(16,'落とし穴：may のなかの差',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  K.zone(150,100,980,360,'may：実装に任される所',GREEN,{a:seg(u,.3,.9),fill:'rgba(120,210,150,.04)'});
  K.router(340,270,{s:1.3,label:'機器 A',a:seg(u,.8,1.4),t});K.router(940,270,{s:1.3,label:'機器 B',a:seg(u,1,1.6),t});
  pill('やり方 ①',340,382,GREEN,{size:21,a:seg(u,2.6,3.2)});pill('やり方 ②',940,382,TEAL,{size:21,a:seg(u,3.6,4.2)});
  txt('どちらも、規格の範囲内',640,150,24,GREEN,{w:900,a:seg(u,4.4,5)});
  const p=[[430,270],[850,270]];K.link(p,GOLD,{k:seg(u,5.6,7.4)*.55,a:seg(u,5.6,6),arrow:0});
  if(u>6&&u<8.2)K.flowDots([[430,270],[640,270]],t,GOLD2,{n:3,a:seg(u,6,6.4)});
  K.cross(640,270,44,RED,seg(u,7.4,8));K.burst(640,270,seg(u,7.4,8.2),RED,{r:60});
  const b=seg(u,9,9.8);if(b>0){rr(300,520,680,76,38,{fill:'rgba(6,12,24,.95)',stroke:RED,lw:3,a:b,glow:RED,blur:22});txt('相互接続障害の巣',640,559,32,RED,{w:900,a:b})}
  sr_foot('機器・やり方は説明用の例（架空）',seg(u,.8,1.4));
},'tense');
cap(.4,5.2,'mayは任意。機器ごとに、やり方がちがってよい所だ。');cap(5.6,9.2,'どちらも範囲内なのに、つながらないことがある。');cap(9.4,15,'mayの所の実装差は、相互接続障害の巣になる。');ev(1,'tick');ev(2.8,'tick');ev(3.8,'tick');ev(7.5,'no');ev(9.2,'alarm');

// ===== 11 3GPP と GSMA の分業 =====
scene(17,'分業：3GPPとGSMA',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.2});
  K.zone(60,120,520,390,'3GPP：技術仕様',SR_C,{a:seg(u,.3,.9)});K.zone(700,120,520,390,'GSMA：運用の取り決め',GOLD,{a:seg(u,.3,.9)});
  K.doc(200,310,{s:1.7,lines:6,col:SR_C,a:seg(u,.9,1.5)});
  const l1=seg(u,1.6,2.2);txt('プロトコルと',410,280,28,INK,{w:800,a:l1});txt('手順を決める',410,324,28,INK,{w:800,a:l1});
  ['ローミング協定の型','SAS 工場認定','RSP の運用枠組み','IR 系ガイドライン'].forEach((s,i)=>{const e=seg(u,3+i*.9,3.7+i*.9);
    rr(730,180+i*74,460,60,12,{fill:'rgba(8,16,30,.94)',stroke:GOLD,lw:2.5,a:e,glow:GOLD,blur:8});K.fit(s,960,211+i*74,420,22,INK,{w:800,a:e})});
  const q=seg(u,8,8.8);if(q>0)pill('「規格にはあるのに繋がらない」',640,70,RED,{size:23,a:q});
  const lp=seg(u,8.8,10),lq=seg(u,10.2,11.6);
  if(u>=8.8){const lx=320+(1000-320)*ease(lq)+Math.sin(t*6)*14*(1-lq),ly=420+(ease(lq)*60)+Math.cos(t*5)*10*(1-lq);K.loupe(lx,ly,{s:1,a:lp})}
  const nx=seg(u,9.6,10.2)*(1-seg(u,10.2,10.6));if(nx>0)K.cross(320,450,40,RED,nx);
  check(1130,484,34,GREEN,seg(u,12,12.6));K.burst(1130,484,seg(u,11.8,12.6),GOLD,{r:50,n:12});
  const f=seg(u,13,13.8);if(f>0){rr(230,560,820,64,32,{fill:'rgba(6,12,24,.94)',stroke:GOLD,lw:3,a:f,glow:GOLD,blur:20});txt('答えは、しばしば運用側の文書にある',640,593,26,GOLD,{w:900,a:f})}
},'cool');
cap(.4,4.4,'3GPPは、プロトコルと手順を決める技術仕様。');cap(4.6,8.6,'GSMAは運用の取り決め。協定の型など。');cap(8.8,12.5,'「規格にはあるのに繋がらない」。どこを探す？');cap(12.6,16.2,'答えは、しばしば運用側の文書にある。');ev(1,'tick');ev(3.1,'tick');ev(4,'tick');ev(4.9,'tick');ev(5.8,'tick');ev(10,'no');ev(12,'ok');

// ===== 12 読み方の木 =====
const SR_TR=K.tree({nodes:[{id:'q',kind:'q',label:'どの言葉？',x:330,y:140,w:260,col:SR_C},
  {id:'a1',kind:'a',label:'非準拠',sub:'義務を外した',x:140,y:400,w:200,col:RED},{id:'a2',kind:'a',label:'理由を聞く',sub:'推奨を外した',x:350,y:400,w:200,col:GOLD},{id:'a3',kind:'a',label:'実装依存',sub:'任意の所',x:560,y:400,w:200,col:GREEN}],
  edges:[{from:'q',to:'a1',label:'shall'},{from:'q',to:'a2',label:'should'},{from:'q',to:'a3',label:'may'}]});
scene(14,'読み方の手順',TAG,(u,d,t)=>{K.bg('grid',t);
  const T=[2.2,5.6,9],w=Math.max(0,sr_idx(u,T));
  SR_TR.draw(u,1,{path:[['q','a1'],['q','a2'],['q','a3']][w],k:u<T[0]?0:1});
  K.doc(990,320,{s:1.9,lines:6,col:SR_C,label:'仕様書の一文',a:seg(u,.4,1)});
  const li=u<T[0]?-1:w;if(li>=0){const cc=[RED,GOLD,GREEN][li];pill(['shall','should','may'][li],990,185,cc,{size:32,a:seg(u,T[li],T[li]+.5),glow:cc});K.loupe(1010+Math.sin(t*2)*30,330+Math.cos(t*2.6)*30,{s:.9,a:seg(u,T[li],T[li]+.5)})}
  const a=seg(u,11,11.8);if(a>0){rr(130,590,1020,64,32,{fill:'rgba(6,12,24,.94)',stroke:SR_C,lw:3,a,glow:SR_C,blur:20});txt('どの言葉かで、次の一手が変わる',640,623,26,SR_C,{w:900,a})}
},'cool');
cap(.4,5.2,'文の中の言葉を見る。まず、どの言葉かを確かめる。');cap(5.6,8.8,'shallなら、外した所は非準拠。');cap(9,13.6,'shouldなら理由を聞く。mayなら実装依存だ。');ev(2.3,'tick');ev(5.7,'tick');ev(9.1,'tick');

// ===== 13 まとめ =====
scene(10,'まとめ',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.recap(u,['番号は、シリーズと背番号に分けて読む','版は、Release・技術版・編集版','shall・should・may は、義務・推奨・任意','3GPPは技術、GSMAは運用の取り決め'],{col:SR_C,t0:.8,step:1.6});
},'bright');
cap(.4,5.2,'番号は棚と背番号。版はReleaseから読む。');cap(5.4,9.8,'言葉は義務、推奨、任意。技術は3GPP、運用はGSMA。');

// ===== 14 しめ =====
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'番号と言葉を、読む。','3GPP読解入門'),'bright');
cap(.8,6.5,'読めれば、伝聞ではなく、一次情報で話せる。');ev(2,'big');
