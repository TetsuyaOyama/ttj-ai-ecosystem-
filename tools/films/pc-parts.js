const TAGP=['PC PARTS AND HOW THEY FIT',GREEN];
const PCV='#c9a0ff',PCB='#5fb0ff',PCO='#ff9a3c';
// ---------- この作品だけの部品（接頭辞 pc） ----------
function pcNote(a=1,s='数字は説明用の例'){txt(s,1240,702,15,DIM,{al:'right',w:700,a})}
function pcX(px,py,s,col,a=1){line(px-s,py-s,px+s,py+s,col,s*.42,{a,glow:col});line(px+s,py-s,px-s,py+s,col,s*.42,{a,glow:col})}
function pcFile(px,py,s,col,a=1){x.save();x.globalAlpha*=a;x.shadowColor=col;x.shadowBlur=10;x.fillStyle='#0b1730';x.strokeStyle=col;x.lineWidth=3;x.beginPath();x.moveTo(px-s*.4,py-s*.5);x.lineTo(px+s*.12,py-s*.5);x.lineTo(px+s*.4,py-s*.24);x.lineTo(px+s*.4,py+s*.5);x.lineTo(px-s*.4,py+s*.5);x.closePath();x.fill();x.stroke();x.shadowBlur=0;for(let i=0;i<3;i++)line(px-s*.22,py-s*.08+i*s*.17,px+s*.22,py-s*.08+i*s*.17,col,2,{a:.8});x.restore()}
function pcSocket(cx,cy,s,a=1,col){rr(cx-s/2,cy-s/2,s,s,10,{fill:'rgba(8,16,30,.95)',stroke:col||'#8793a8',lw:col?4:3,a,glow:col||null});for(let i=0;i<6;i++)for(let j=0;j<6;j++)circ(cx-s*.34+i*s*.136,cy-s*.34+j*s*.136,2.4,'#8793a8',{a:a*.7});x.save();x.globalAlpha*=a;x.fillStyle=GOLD;x.beginPath();x.moveTo(cx-s/2+6,cy-s/2+6);x.lineTo(cx-s/2+6+s*.16,cy-s/2+6);x.lineTo(cx-s/2+6,cy-s/2+6+s*.16);x.closePath();x.fill();x.restore()}
function pcCPU(cx,cy,s,col,key,a,tag){x.save();x.globalAlpha*=a;rr(cx-s/2,cy-s/2,s,s,10,{fill:'#3a2d08',stroke:col,lw:4,glow:col,blur:16});x.fillStyle='#0a1526';x.beginPath();if(key===0){x.moveTo(cx-s/2,cy-s/2);x.lineTo(cx-s/2+s*.2,cy-s/2);x.lineTo(cx-s/2,cy-s/2+s*.2)}else{x.moveTo(cx+s/2,cy-s/2);x.lineTo(cx+s/2-s*.2,cy-s/2);x.lineTo(cx+s/2,cy-s/2+s*.2)}x.closePath();x.fill();x.restore();txt('CPU',cx,cy-s*.08,s*.27,INK,{w:900,a});txt(tag,cx,cy+s*.22,s*.22,col,{w:900,a})}
function pcDimm(cx,bot,w,h,col,nf,label,a=1){const x0=cx-w/2;rr(x0,bot-h,w,h,6,{fill:'#0d2a3a',stroke:col,lw:3,a,glow:col,blur:10});for(let i=0;i<6;i++)rr(x0+30+i*((w-60)/6),bot-h+16,(w-60)/6-12,38,3,{fill:'#141d2c',a});const nx=x0+nf*w;line(x0+10,bot-7,nx-16,bot-7,GOLD,5,{a});line(nx+16,bot-7,x0+w-10,bot-7,GOLD,5,{a});x.save();x.globalAlpha*=a;x.fillStyle='#0a1526';x.beginPath();x.arc(nx,bot,15,Math.PI,0);x.fill();x.strokeStyle=col;x.lineWidth=2;x.beginPath();x.arc(nx,bot,15,Math.PI,0);x.stroke();x.restore();txt(label,cx,bot-h*.3,38,col,{w:900,a})}
function pcFan(px,py,r,t,col,a=1){circ(px,py,r,col,{stroke:1,lw:3,a});for(let b=0;b<4;b++){const an=t*7+b*1.5708;line(px,py,px+Math.cos(an)*r*.85,py+Math.sin(an)*r*.85,col,4,{a})}circ(px,py,5,col,{a})}
function pcBtn(px,py,r,col,a=1){circ(px,py,r,col,{stroke:1,lw:4,a,glow:col});line(px,py-r*.7,px,py+r*.05,col,4,{a})}
function pcPieceDraw(px,py,a=1){rr(px-32,py-40,64,80,8,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a,glow:GOLD,blur:14});chip(px,py-6,30,{a});line(px-16,py+24,px+16,py+24,GOLD,3,{a})}

// ===== 1 題 =====
scene(6,'',TAGP,(u,d,t)=>{bgPlant(t);x.save();x.globalAlpha=.45;mobo(t,'all');x.restore();rr(0,0,W,H,0,{fill:'rgba(6,13,28,.55)'});title('部品の役割と相性','8つの部品は、どう組み合わさるか',seg(u,.6,1.6),{y:320,size:80,k:'自作PC',kc:GREEN})},'cool');
cap(.8,5.9,'自作PCは、部品を選んで組む。はまるか、電気が足りるか、見ていこう。');ev(.6,'ding');

// ===== 2 入口：ファイルを開く（棚→机→CPU、電源を切ると机だけ消える） =====
scene(13,'入口 ＝ ファイルを開く',TAGP,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.2,.9),off=seg(u,8.6,9.2),offd=ease(off);
  rr(90,310,300,220,16,{fill:'rgba(8,16,30,.92)',stroke:BLUE,lw:3,a,glow:BLUE,blur:12});line(110,420,370,420,BLUE,2,{a:a*.5});
  [[150,365],[240,365],[330,365],[150,475],[240,475]].forEach(p=>pcFile(p[0],p[1],58,BLUE,a));
  line(520,470,800,470,TEAL,6,{a,glow:TEAL});line(545,470,545,545,TEAL,6,{a});line(775,470,775,545,TEAL,6,{a});
  const on=off<.5;chip(1090,420,150,{a,on:on?1:0,glow:on});
  // 写しが棚から机へ
  const p1=seg(u,1.5,3.7);
  if(p1>0&&p1<1){const q=along([[330,365],[470,240],[660,415]],ease(p1));pcFile(q[0],q[1],66,GOLD,1)}
  else if(p1>=1)pcFile(660,415,66,GOLD,1-offd);
  if(p1>=1&&u<4.2){ring(660,415,40+seg(u,3.7,4.2)*40,GOLD,1-seg(u,3.7,4.2),3)}
  // 机からCPUへ読み出し
  if(u>4.4&&off<.2){for(let k=0;k<4;k++){const p=((u-4.4)*.55+k/4)%1,q=along([[705,415],[870,320],[1020,405]],p);circ(q[0],q[1],8,GOLD,{glow:GOLD,a:Math.min(1,p*6,(1-p)*6)})}
    for(let i=0;i<4;i++){const an=t*3+i*1.5708;circ(1090+Math.cos(an)*100,420+Math.sin(an)*100,6,GOLD2,{glow:GOLD2,a:seg(u,5.4,6)})}}
  // 電源を切る
  if(u>8){const pc=on?GREEN:RED;pcBtn(660,225,26,pc,seg(u,7.8,8.4));txt('電源を切る',720,225,32,INK,{al:'left',w:900,a:seg(u,7.8,8.4)})}
  if(off>0){rr(500,300,330,270,12,{fill:'rgba(4,8,16,.6)',a:offd});rr(1000,330,180,180,12,{fill:'rgba(4,8,16,.6)',a:offd});
    const pp=seg(u,8.8,10.4);for(let i=0;i<9;i++)circ(655+(rnd(i)-.5)*70,415-pp*(60+rnd(i+3)*70),4,GOLD,{a:(1-pp)*.9*(pp>0?1:0)})}
  txt('SSD',240,585,40,BLUE,{w:900,a});txt('保管の棚',240,632,30,INK,{w:700,a});
  txt('メモリ',660,585,40,TEAL,{w:900,a});txt('作業の机',660,632,30,INK,{w:700,a});
  txt('CPU',1090,585,40,GOLD,{w:900,a});txt('考える',1090,632,30,INK,{w:700,a});
  txt('残る',240,265,38,GREEN,{w:900,a:seg(u,10.2,10.8),glow:GREEN});check(330,265,26,GREEN,seg(u,10.2,10.8));
  txt('消える',660,350,38,RED,{w:900,a:seg(u,10.2,10.8),glow:RED})},'warm');
cap(.4,5.4,'ファイルを開くと、保管の棚（SSD）から、作業の机（メモリ）へ運ばれる。');cap(5.7,8.3,'それを、考える部品（CPU）が読む。');cap(8.8,12.6,'電源を切ると、机の上は消える。棚には残る。');ev(1.6,'whoosh');ev(3.7,'tick');ev(8.8,'dn');ev(10.2,'ok');

// ===== 3 土台とソケット：型違いは手前で止まり、型合いは収まる =====
scene(15,'マザーボードとソケット ＝ 型が合うこと',TAGP,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.3,1);
  rr(220,270,840,400,14,{fill:'#0d2622',stroke:GREEN,lw:3,a});for(let i=0;i<9;i++)line(240+i*100,282,240+i*100,658,'rgba(143,211,166,.08)',1,{a});
  const hl=(u>=1&&u<4.6)?Math.floor((u-1)/.9):-1;const hc=k=>hl===k?GOLD:null;
  // 席：ソケット／メモリ／SSD／GPU
  pcSocket(430,490,200,a,hc(0));
  for(let i=0;i<4;i++)rr(640+i*40,310,22,250,4,{fill:'rgba(8,16,30,.95)',stroke:hl===1?GOLD:'#8793a8',lw:hl===1?3.5:2.5,a,glow:hl===1?GOLD:null});
  rr(840,470,190,26,4,{fill:'rgba(8,16,30,.95)',stroke:hl===2?GOLD:'#8793a8',lw:hl===2?3.5:2.5,a,glow:hl===2?GOLD:null});
  rr(300,606,500,26,4,{fill:'rgba(8,16,30,.95)',stroke:hl===3?GOLD:'#8793a8',lw:hl===3?3.5:2.5,a,glow:hl===3?GOLD:null});
  const L=[['CPUの席',430,365],['メモリの席',720,288],['SSDの席',935,440],['GPUの席',550,580]];
  if(hl>=0)pill(L[hl][0],L[hl][1],L[hl][2],GOLD,{size:32});
  txt('マザーボード ＝ 全部をつなぐ土台',800,214,36,GREEN,{w:900,a:seg(u,.6,1.4)});
  // CPU B：型違い
  const bIn=seg(u,5.4,5.9),bDn=ease(seg(u,5.7,7.0)),bUp=ease(seg(u,8.2,8.9));
  if(bIn>0&&bUp<1){const dec=Math.max(0,1-(u-7)/1.1),sx=u>7?Math.sin(u*44)*7*dec:0,cy=330+80*bDn-80*bUp;
    pcCPU(430+sx,cy,170,RED,1,Math.min(bIn,1-bUp),'B用');
    if(u>7&&u<8.4)ring(340,400,18+((u-7)%.5)*50,RED,1-((u-7)%.5)*2,3)}
  // CPU A：型が合う
  const aIn=seg(u,9.0,9.5),aDn=ease(seg(u,9.3,10.6));
  if(aIn>0){pcCPU(430,330+160*aDn,170,GOLD,0,aIn,'A用');if(u>10.6){const q=seg(u,10.6,11.4);ring(430,490,100+q*70,GREEN,1-q,4)}}
  if(u>7.05)txt('型が違う',1150,430,34,RED,{w:900,a:seg(u,7.05,7.6)*(1-seg(u,8.3,8.7)),glow:RED});
  if(u>7.05)pcX(1150,370,26,RED,seg(u,7.05,7.6)*(1-seg(u,8.3,8.7)));
  if(u>10.6){txt('ぴったり',1150,430,34,GREEN,{w:900,a:seg(u,10.6,11.1),glow:GREEN});check(1150,370,50,GREEN,seg(u,10.6,11.1))}
  pill('まずCPUを決め、合うソケットの基板を選ぶ',640,690,GOLD,{a:seg(u,11.8,12.5),size:30})},'tense');
cap(.3,5.4,'部品は、土台のマザーボードに差す。席の形は、部品ごとに決まっている。');cap(5.6,9.0,'CPUの型が違うと、ソケットには、はまらない。');cap(9.3,14.8,'型が合えば、すとんと収まる。まずCPUを決め、合うソケットの基板を選ぶ。');
for(let i=0;i<4;i++)ev(1+i*.9,'tick');ev(7.0,'no');ev(10.6,'ok');

// ===== 4 見せ場：ソケットが合うのに起動しない（UEFIの版） =====
scene(14,'ソケットが合っても、起動しないことがある',TAGP,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.3,1);
  // 小さな基板
  rr(70,230,430,320,14,{fill:'#0d2622',stroke:GREEN,lw:3,a});pcSocket(190,390,140,a);pcCPU(190,390,118,GOLD,0,a,'A用');
  rr(330,300,130,70,8,{fill:'rgba(8,16,30,.95)',stroke:TEAL,lw:3,a,glow:TEAL,blur:10});txt('UEFI',395,335,34,TEAL,{w:900,a});
  const upd=ease(seg(u,7.4,10.0)),v=1.10+.10*upd;
  txt('版 '+v.toFixed(2),395,420,34,upd>=1?GREEN:TEAL,{w:900,a});
  check(190,490,40,GREEN,seg(u,1,1.6));txt('型は合っている',190,532,32,GREEN,{w:700,a:seg(u,1,1.6)});
  // 電源ボタン
  const press=seg(u,2,2.3)-seg(u,2.4,2.8),ok=u>10.4;
  pcBtn(285,622,32,ok?GREEN:(u>2.2?RED:DIM),a);if(press>0)ring(285,622,36+press*20,GOLD,press,3);
  // 起動の進みぐあい
  const pr=u<2.2?0:(u<10.4?.42*ease(seg(u,2.2,3.6)):.42+.58*ease(seg(u,10.4,11.6)));
  rr(640,560,540,30,8,{stroke:DIM,lw:2,a});rr(642,562,Math.max(0,536*pr),26,6,{fill:ok?GREEN:GOLD,a:a*.9});
  if(u>3.6&&u<10.4){pcX(1000,575,0,RED,0);txt('CPUが見つからない…',910,625,34,RED,{w:900,a:seg(u,3.6,4.2),glow:RED});if(u>3.8)pcX(1130,575,12,RED,seg(u,3.6,4.2))}
  if(u>=11.6)txt('起動した',910,625,38,GREEN,{w:900,a:seg(u,11.6,12.2),glow:GREEN});
  // 版の物差し
  const rl=seg(u,4.8,5.6);
  rr(640,332,320,56,6,{fill:'rgba(240,117,106,.2)',a:rl});rr(960,332,230,56,6,{fill:'rgba(143,211,166,.22)',a:rl});
  txt('動かない',720,360,32,RED,{w:900,a:rl});txt('動く',1075,360,32,GREEN,{w:900,a:rl});
  // 対応リスト
  const ls=seg(u,5.8,6.6);rr(700,185,500,66,10,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:2.5,a:ls});txt('対応リスト　A用は 1.20 以降',950,218,32,INK,{w:900,a:ls});
  // 基板の版のピン
  const bx=800+160*upd;
  if(rl>0){x.save();x.globalAlpha*=rl;x.fillStyle=upd>=1?GREEN:TEAL;x.beginPath();x.moveTo(bx,336);x.lineTo(bx-14,310);x.lineTo(bx+14,310);x.closePath();x.fill();x.restore();txt('基板 '+v.toFixed(2),bx,284,32,upd>=1?GREEN:TEAL,{w:900,a:rl})}
  const cn=seg(u,6.6,7.2);if(cn>0){x.save();x.globalAlpha*=cn;x.fillStyle=GOLD;x.beginPath();x.moveTo(960,384);x.lineTo(946,410);x.lineTo(974,410);x.closePath();x.fill();x.restore();txt('CPUが要る 1.20〜',960,442,30,GOLD,{w:900,a:cn});
    if(upd<1&&u>7){const g=Math.sin(t*8)*.5+.5;line(bx+16,360,944,360,RED,6,{a:.5+g*.5,glow:RED});txt('足りない',(bx+944)/2,490,30,RED,{w:900,a:.5+g*.5})}}
  // 更新ファイルが飛び込む
  if(u>7&&u<9.4){const q=along([[620,225],[480,300],[400,320]],ease(seg(u,7.2,8.6)));if(u<8.8)pcFile(q[0],q[1],46,GOLD2,1);if(u>7&&u<7.4)txt('更新',620,262,26,GOLD2,{w:900})}
  if(u>7.4&&u<9.8)pill('UEFI を更新',540,262,GOLD,{size:28,a:seg(u,7.4,7.8)*(1-seg(u,9.3,9.8))});
  if(u>10.2){ring(960,360,30+seg(u,10.2,11)*40,GREEN,1-seg(u,10.2,11),4)}
  pill('ソケットが同じでも、UEFIの版も確かめる',640,672,GOLD,{a:seg(u,12.4,13),size:30});pcNote(seg(u,4.8,5.6))},'tense');
cap(.4,4.6,'ソケットが合っていても、起動しないことがある。');cap(4.9,9.6,'原因のひとつは、基板の最初のプログラム（UEFI）の版が古いこと。');cap(9.9,13.8,'CPUの対応リストで必要な版を確かめ、更新すれば動く。');
ev(2.2,'click');ev(3.7,'alarm');ev(8.6,'whoosh');ev(10.4,'ok');ev(11.6,'big');

// ===== 5 メモリ：切り欠きと席の出っぱり、2枚は決まった席 =====
scene(14,'メモリ ＝ 世代が合うこと',TAGP,(u,d,t)=>{bgPlant(t);
  const p1=1-seg(u,7.9,8.5),a=seg(u,.3,.9)*p1;
  if(p1>0){
    rr(340,560,600,48,6,{fill:'rgba(8,16,30,.95)',stroke:'#8793a8',lw:3,a});rr(704,546,16,64,3,{fill:GOLD,a,glow:GOLD,blur:8});
    txt('DDR5 の席',640,650,34,TEAL,{w:900,a});txt('出っぱり',712,520,30,GOLD,{w:900,a:a*seg(u,1,1.6)});
    // DDR4
    const i4=seg(u,1.2,1.8),d4=ease(seg(u,1.8,3.4)),up=ease(seg(u,4.8,5.5));
    if(i4>0&&up<1){const dec=Math.max(0,1-(u-3.4)/1.2),sx=u>3.4?Math.sin(u*46)*6*dec:0,bot=420+128*d4-128*up;pcDimm(640+sx,bot,560,110,RED,.45,'DDR4',Math.min(i4,1-up)*a);
      if(u>3.4&&u<4.8){const q=(u-3.4)%.5;ring(712,548,12+q*40,RED,(1-q*2)*.9,3);pcX(1050,470,24,RED,seg(u,3.4,3.9)*(1-seg(u,4.6,5.1)));txt('世代がちがう',1050,530,32,RED,{w:900,a:seg(u,3.4,3.9)*(1-seg(u,4.6,5.1)),glow:RED})}}
    // DDR5
    const i5=seg(u,5.6,6.1),d5=ease(seg(u,6.1,7.3));
    if(i5>0){pcDimm(640,420+170*d5,560,110,TEAL,.6286,'DDR5',i5*a);if(u>7.3){const q=seg(u,7.3,8.0);ring(712,590,30+q*60,GREEN,(1-q)*a,4);check(1050,470,50,GREEN,seg(u,7.3,7.8)*a);txt('世代が合う',1050,530,32,GREEN,{w:900,a:seg(u,7.3,7.8)*a,glow:GREEN})}}
  }
  // 2枚は決まった席へ
  const b=seg(u,8.6,9.2);
  if(b>0){
    chip(800,262,110,{a:b});txt('CPU',715,262,32,GOLD,{w:900,a:b,al:'right'});
    for(let i=0;i<4;i++)rr(618+i*100,400,50,230,6,{fill:'rgba(8,16,30,.95)',stroke:(i===1||i===3)?GOLD:'#8793a8',lw:(i===1||i===3)?3.5:2.5,a:b,glow:(i===1||i===3)?GOLD:null,blur:10});
    [1,3].forEach((s,k)=>{const dd=ease(seg(u,9.2+k*.5,10.3+k*.5));const px=643+s*100,yy=250+160*dd-0;rr(px-17,yy+130-0,34,0,0,{});rr(px-17,yy,34,210,5,{fill:'#0d2a3a',stroke:TEAL,lw:3,a:b*seg(u,9.2+k*.5,9.6+k*.5),glow:TEAL,blur:10})});
    const pa=[[770,330],[743,398]],pb=[[830,330],[943,398]];
    if(u>11){[pa,pb].forEach((pp,k)=>{line(pp[0][0],pp[0][1],pp[1][0],pp[1][1],TEAL,3,{a:.6,dash:[2,8]});for(let m=0;m<3;m++){const p=((t*.5)+m/3+k*.15)%1,q=along(pp,p);circ(q[0],q[1],7,TEAL,{glow:TEAL,a:Math.min(1,p*6,(1-p)*6)*seg(u,11,11.4)})}})}
    txt('2枚なら',330,420,40,INK,{w:900,a:b});txt('決まった席へ',330,476,40,GOLD,{w:900,a:b});txt('同じ組を2枚',330,534,32,TEAL,{w:700,a:b});
    txt('通り道が2本',790,672,36,TEAL,{w:900,a:seg(u,11,11.8),glow:TEAL})}},'cool');
cap(.4,5.2,'メモリは世代ごとに、切り欠きの位置が違う。違う世代は、刺さらない。');cap(5.5,8.0,'世代が合えば、カチッと収まる。');cap(8.6,13.8,'2枚使うときは、基板の図で決まった席へ。通り道が2本、同時に働く。');
ev(3.4,'no');ev(7.3,'click');ev(7.4,'ok');ev(9.8,'tick');ev(10.5,'tick');

// ===== 6 GPU：長さがケースに当たる、電気は2つの道 =====
scene(13,'GPU ＝ 大きくて、電気を食う',TAGP,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.2,.8);
  rr(120,190,1040,450,14,{fill:'rgba(8,16,30,.9)',stroke:'rgba(200,214,235,.8)',lw:3,a});rr(1010,215,34,400,6,{fill:'#0d2622',stroke:GREEN,lw:3,a});rr(1000,412,12,34,2,{fill:GOLD,a});
  pcFan(210,410,62,t,'#5fb0ff',a);txt('前のファン',210,510,30,PCB,{w:900,a});
  const card=(len,k,col,al)=>{x.save();x.translate(1010,410);x.scale(k,k);x.translate(-1010,-410);const l=1010-len;rr(l,368,len,84,10,{fill:'#1a1430',stroke:col,lw:3.5,a:al,glow:col,blur:14});pcFan(l+len*.35,410,30,t,col,al);pcFan(l+len*.7,410,30,t,col,al);txt('GPU',l+len*.5,410,34,INK,{w:900,a:al});x.restore()};
  // 長いカード
  const i1=seg(u,.9,1.4),d1=ease(seg(u,1.4,3.2)),u1=ease(seg(u,4.2,5.0));
  if(i1>0&&u1<1){const k=1.16-.11*d1+.11*u1;const dec=Math.max(0,1-(u-3.2)/.9),sx=u>3.2?Math.sin(u*46)*5*dec:0;x.save();x.translate(sx,0);card(800,k,PCV,Math.min(i1,1-u1));
    if(u>3.2&&u<4.6){rr(150,360,128,100,14,{fill:'rgba(240,117,106,.28)',stroke:RED,lw:4,glow:RED});}x.restore();
    if(u>3.2&&u<4.6){txt('当たる',210,318,34,RED,{w:900,glow:RED})}}
  if(u>3.2&&u<4.6)txt('長すぎる',640,265,38,RED,{w:900,glow:RED,a:seg(u,3.2,3.7)});
  // 短いカード
  const i2=seg(u,5.7,6.2),d2=ease(seg(u,6.2,7.4));
  if(i2>0&&u<8.6){card(600,1.16-.16*d2,PCV,i2*(1-seg(u,8.3,8.8)));if(u>7.4&&u<8.6){check(640,265,50,GREEN,seg(u,7.4,7.9));txt('収まる',760,265,38,GREEN,{w:900,a:seg(u,7.4,7.9),glow:GREEN});ring(1010,430,20+seg(u,7.4,8)*50,GREEN,1-seg(u,7.4,8),3)}}
  // 電気の2つの道
  const e=seg(u,8.8,9.6);
  if(e>0){card(600,1,PCV,e);rr(560,550,230,70,10,{fill:'rgba(8,16,30,.95)',stroke:RED,lw:3,a:e,glow:RED,blur:10});txt('電源',675,585,34,RED,{w:900,a:e});
    const c1=[[790,585],[900,585],[900,458]],c2=[[1027,590],[1027,430],[1000,430],[960,430]];
    line(790,585,900,585,RED,5,{a:e*.55});line(900,585,900,458,RED,5,{a:e*.55});line(1027,590,1027,430,GOLD,5,{a:e*.55});
    for(let m=0;m<4;m++){const p=((t*.45)+m/4)%1;let q=along(c1,p);circ(q[0],q[1],8,RED,{glow:RED,a:e});q=along(c2,p);circ(q[0],q[1],8,GOLD,{glow:GOLD,a:e})}
    txt('①',1075,505,40,GOLD,{w:900,a:e});txt('②',930,520,40,RED,{w:900,a:e});
    pill('電気は、①スロット　②専用ケーブル',640,682,GOLD,{a:seg(u,10.4,11),size:28})}},'deep');
cap(.4,5.5,'絵を描く部品（GPU）は大きい。長すぎると、ケースの前のファンに当たる。');cap(5.7,9.2,'寸法が収まれば、はまる。長さは、買う前に確かめる。');cap(9.3,12.9,'電気は、スロットと専用ケーブルの、2つの道から届く。');
ev(3.2,'no');ev(7.4,'ok');ev(8.9,'whoosh');ev(10.4,'tick');

// ===== 7 クーラーとケース：高いとふたが閉まらない、風の道 =====
scene(12,'クーラーとケース ＝ 高さと風の道',TAGP,(u,d,t)=>{bgPlant(t);
  const s1=1-seg(u,7.1,7.7),a=seg(u,.2,.8)*s1;
  if(s1>0){
    line(260,190,700,190,'rgba(200,214,235,.8)',3,{a});line(260,650,700,650,'rgba(200,214,235,.8)',3,{a});line(260,190,260,650,'rgba(200,214,235,.8)',3,{a});
    rr(300,215,30,410,5,{fill:'#0d2622',stroke:GREEN,lw:3,a});rr(330,405,26,60,3,{fill:'#3a2d08',stroke:GOLD,lw:2.5,a});
    line(700,190,700,650,GREEN,2.5,{a:a*.8,dash:[8,8]});txt('上限',700,676,30,GREEN,{w:900,a});
    const fins=(len,al,col)=>{rr(356,350,len,170,6,{fill:'rgba(95,176,255,.12)',stroke:col,lw:3.5,a:al,glow:col,blur:10});for(let i=1;i<len/22;i++)line(356+i*22,356,356+i*22,514,col,2,{a:al*.6});txt('クーラー',356+len/2,436,32,INK,{w:900,a:al})};
    const tallA=1-seg(u,4.0,4.8),shortA=seg(u,4.4,5.2)*(1);const lift=ease(seg(u,4.0,4.8))*-80;
    if(tallA>0){x.save();x.translate(0,lift);fins(470,a*tallA,RED);x.restore()}
    if(shortA>0){x.save();x.translate(0,(1-ease(seg(u,4.4,5.2)))*-80);fins(300,a*shortA,PCB);x.restore()}
    // ふた
    const hitX=828,close1=ease(seg(u,.9,2.8)),close2=ease(seg(u,5.6,6.8));let px=u<4.4?1000+(hitX-1000)*close1:(u<5.4?hitX:hitX+(700-hitX)*close2);
    if(u>=2.8&&u<4.2){px+=Math.sin(u*46)*5*Math.max(0,1-(u-2.8)/1.2)}
    rr(px,190,64,460,6,{fill:'rgba(150,165,190,.35)',stroke:'rgba(200,214,235,.9)',lw:3,a});txt('ふた',px+32,226,30,INK,{w:900,a});
    if(u>2.8&&u<4.4){const g=seg(u,2.8,3.3)*(1-seg(u,4.0,4.4));line(700,300,826,300,RED,6,{a:g,glow:RED});txt('高すぎる',600,262,34,RED,{w:900,a:g,glow:RED});pcX(930,420,22,RED,g)}
    if(u>6.8){const q=seg(u,6.8,7.4);ring(715,420,20+q*60,GREEN,(1-q)*.9,4);check(860,420,50,GREEN,seg(u,6.8,7.2)*s1);txt('閉まる',860,480,34,GREEN,{w:900,a:seg(u,6.8,7.2)*s1,glow:GREEN})}
  }
  // 風の道（正面から見た図）
  const b=seg(u,7.6,8.4);
  if(b>0){
    rr(330,210,620,430,14,{fill:'rgba(8,16,30,.9)',stroke:'rgba(200,214,235,.8)',lw:3,a:b});rr(390,240,400,370,8,{fill:'#0d2622',stroke:GREEN,lw:2.5,a:b});
    const hot=.5+.5*Math.sin(t*5);rr(520,350,130,130,10,{fill:'rgba(95,176,255,.15)',stroke:mix('#5fb0ff','#ff7a3c',.5+.3*hot),lw:4,a:b,glow:PCO,blur:14});txt('クーラー',585,415,28,INK,{w:900,a:b});
    pcFan(352,420,34,t,PCB,b);pcFan(930,300,34,t,PCO,b);
    for(let i=0;i<30;i++){const p=((t*.28)+rnd(i))%1,px=300+p*680,wob=Math.sin(p*9+i)*10,py=330+rnd(i+3)*190*(1)+wob-(p>.65?(p-.65)*220:0);const k=seg(p,.35,.6);circ(px,py,5.5,mix('#5fb0ff','#ff7a3c',k),{glow:mix('#5fb0ff','#ff7a3c',k),a:b*Math.min(1,p*8,(1-p)*8)})}
    txt('冷たい空気',250,300,32,PCB,{w:900,a:b*seg(u,8.4,9),al:'center'});txt('熱い空気',1070,230,32,PCO,{w:900,a:b*seg(u,8.8,9.4)});
    txt('入口',352,480,32,PCB,{w:900,a:b});txt('出口',930,352,32,PCO,{w:900,a:b});
    pill('熱は、風に乗って外へ',640,675,GOLD,{a:seg(u,10,10.7),size:28})}},'cool');
cap(.4,5.2,'CPUを冷やすクーラーが高すぎると、ケースのふたが閉まらない。');cap(5.5,7.6,'上限に収まれば、閉まる。');cap(7.9,11.8,'ケースの中は、空気の入口から出口へ、熱を運ぶ道になる。');
ev(2.8,'thud');ev(3.0,'no');ev(6.8,'click');ev(6.9,'ok');ev(7.8,'whoosh');

// ===== 8 電源：足し算した電力を器に積む、一瞬の山であふれる =====
const PCS=.5,PCB0=650;
function pcTank(cx,h,w,col,a,label,lc){rr(cx-w/2,PCB0-h,w,h,10,{fill:'rgba(8,16,30,.8)',stroke:col,lw:3.5,a});txt(label,cx,PCB0+36,30,lc||col,{w:900,a})}
function pcBlocks(cx,w,tg,a,over){const B=[['GPU 300W',300,PCV],['CPU 125W',125,GOLD],['他 75W',75,TEAL]];let top=PCB0;B.forEach((b,i)=>{const fall=1-ease(seg(tg,i*1.2,i*1.2+.6)),hh=b[1]*PCS,yy=top-hh-fall*260;if(tg>i*1.2){rr(cx-w/2+4,yy,w-8,hh-3,5,{fill:b[2],a:a*.92*seg(tg,i*1.2,i*1.2+.2),glow:b[2],blur:8});txt(b[0],cx,yy+(hh-3)/2,hh<45?25:28,'#10151f',{w:900,a:a*seg(tg,i*1.2,i*1.2+.3)})}top-=hh});return top}
scene(14,'電源ユニット ＝ 足し算して、余裕をもつ',TAGP,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.2,.8),A=1-seg(u,8.6,9.4),Bo=seg(u,8.8,9.6);
  const hA=300,hB=425,cA=330,cB=830,w=200;
  pcTank(cA,hA,w,RED,a,'小さめの電源',RED);pcTank(cB,hB,w,GREEN,a,'750〜850W の電源',GREEN);
  txt('電源ユニット ＝ 電気を配る箱',90,200,34,INK,{al:'left',w:900,a:seg(u,.4,1)});
  // 合計
  const sum=Math.round(125*seg(u,2.2,2.8)+300*seg(u,1,1.6)+75*seg(u,3.4,4));
  txt('合計',590,330,32,DIM,{w:700,a:seg(u,1,1.6)});txt(sum+' W',590,382,50,INK,{w:900,a:seg(u,1,1.6)});txt('（例）',590,426,28,DIM,{w:700,a:seg(u,1,1.6)});
  // 小さめの電源に積む
  let topA=pcBlocks(cA,w,u-1,a*A,0);
  // 一瞬の山
  const spk=u>=5.6&&u<8.6?Math.pow(Math.sin((u-5.6)*1.6),2):0;
  if(A>0&&u>=5.6){const hs=200*PCS*spk;rr(cA-w/2+4,topA-hs,w-8,hs,5,{fill:'rgba(255,217,102,.55)',stroke:GOLD2,lw:2,a:A});
    if(spk>.05)txt('一瞬の山',cA-w/2-12,topA-hs*.5-8,32,GOLD2,{w:900,al:'right',a:A*Math.min(1,spk*3)});
    if(topA-hs<PCB0-hA){const ov=PCB0-hA-(topA-hs);for(let i=0;i<8;i++){const p=((t*1.3)+rnd(i))%1;circ(cA-w/2+10+rnd(i+2)*(w-20),PCB0-hA-10-p*50*(.5+rnd(i+5)),4,RED,{glow:RED,a:(1-p)*Math.min(1,ov/6)*A})}
      rr(cA-w/2-4,PCB0-hA-6,w+8,10,4,{fill:RED,a:.9*A,glow:RED})}}
  if(u>6.5&&u<8.8){pill('あふれる ＝ 足りない',330,252,RED,{a:seg(u,6.5,7)*A,size:30});pcX(330,305,18,RED,seg(u,6.5,7)*A)}
  // 移し替え
  if(u>8.6){arrow(450,500,690,500,GOLD,{a:seg(u,8.6,9.2)*(1-seg(u,9.8,10.2)),lw:5,h:16});txt('余裕のある電源へ',570,462,28,GOLD,{w:900,a:seg(u,8.6,9.2)*(1-seg(u,9.8,10.2))})}
  if(Bo>0){const topB=pcBlocks(cB,w,Math.max(0,(u-8.8)*3),a*Bo,0);
    const spk2=u>=10.4&&u<13?Math.pow(Math.sin((u-10.4)*1.6),2):0;
    if(u>=10.4){const hs=200*PCS*spk2;rr(cB-w/2+4,topB-hs,w-8,hs,5,{fill:'rgba(255,217,102,.55)',stroke:GOLD2,lw:2,a:1});}
    const mg=seg(u,10.8,11.6);rr(cB+w/2+14,PCB0-hB,0,0,0,{});line(cB+w/2+16,PCB0-hB+4,cB+w/2+16,topB-6,GREEN,4,{a:mg});txt('余裕',cB+w/2+24,(PCB0-hB+topB)/2,34,GREEN,{al:'left',w:900,a:mg,glow:GREEN});
    if(u>11){check(cB,170,44,GREEN,seg(u,11,11.6));txt('足りる',cB+70,172,34,GREEN,{al:'left',w:900,a:seg(u,11,11.6),glow:GREEN})}}
  pcNote(a,'数字・山の大きさは説明用のイメージ')},'road');
cap(.4,6.0,'電源ユニットは、電気を配る箱。使う電力を足し算する。例では合計500ワット。');cap(6.2,10.2,'ぎりぎりの電源だと、一瞬の山であふれて、不安定になる。');cap(10.4,13.8,'余裕をのせて、750から850ワットの電源を選ぶ。');
ev(1,'tick');ev(2.2,'tick');ev(3.4,'tick');ev(6.6,'alarm');ev(9,'whoosh');ev(11.2,'ok');

// ===== 9 まとめ：5つの関門を駒が通る。CPUを替えるとやり直し =====
function pcGate(gx,i,op,a){const gy=300;
  rr(gx-72,gy,144,270,10,{fill:'rgba(8,16,30,.3)',stroke:op>.5?GREEN:'#8793a8',lw:3.5,a,glow:op>.5?GREEN:null,blur:12});
  // 扉
  const dh=250*(1-op);if(dh>2)rr(gx-60,gy+10,120,dh,6,{fill:'rgba(80,95,120,.55)',stroke:DIM,lw:2.5,a});
  // 絵文字ではなく図
  const py=240;x.save();x.globalAlpha*=a;
  if(i===0){rr(gx-26,py-26,52,52,6,{stroke:INK,lw:3});for(let m=0;m<3;m++)for(let n=0;n<3;n++)circ(gx-14+m*14,py-14+n*14,2.5,INK)}
  if(i===1){rr(gx-34,py-14,68,28,3,{stroke:INK,lw:3});x.fillStyle='#0a1526';x.fillRect(gx-4,py+8,12,8);line(gx-34,py+14,gx-8,py+14,GOLD,3);line(gx+12,py+14,gx+34,py+14,GOLD,3)}
  if(i===2){rr(gx-36,py-12,72,24,3,{stroke:INK,lw:3});rr(gx-34,py-6,10,12,1,{fill:GOLD})}
  if(i===3){line(gx-34,py,gx+34,py,INK,3);line(gx-34,py-10,gx-34,py+10,INK,3);line(gx+34,py-10,gx+34,py+10,INK,3);line(gx-34,py,gx-24,py-8,INK,3);line(gx-34,py,gx-24,py+8,INK,3);line(gx+34,py,gx+24,py-8,INK,3);line(gx+34,py,gx+24,py+8,INK,3)}
  if(i===4){x.fillStyle=GOLD;x.beginPath();x.moveTo(gx+8,py-30);x.lineTo(gx-18,py+4);x.lineTo(gx-2,py+4);x.lineTo(gx-8,py+30);x.lineTo(gx+18,py-6);x.lineTo(gx+2,py-6);x.closePath();x.fill()}
  x.restore()}
scene(12,'まとめ ＝ 5つの関門を順に通す',TAGP,(u,d,t)=>{bgPlant(t);
  const a=seg(u,.2,.8),X=[190,415,640,865,1090],NM=['ソケット','メモリ','SSD','大きさ','電源'];
  const xp1=60+1130*ease(seg(u,1,6.4)),back=ease(seg(u,6.9,7.6)),xp2=60+1130*ease(seg(u,8.2,11));
  const xp=u<6.9?xp1:(u<8.2?xp1+(60-xp1)*back:xp2);
  const clr=seg(u,6.9,7.4);
  X.forEach((gx,i)=>{const o1=seg(xp1,gx-190,gx-95)*(1-clr),o2=seg(xp2,gx-190,gx-95),op=Math.max(o1,o2);
    pcGate(gx,i,op,a);txt(NM[i],gx,605,32,INK,{w:900,a});
    const passed1=(xp1>gx+90&&u<6.9)?1:0,passed2=xp2>gx+90?1:0;const ck=Math.max(passed1*(1-clr),passed2);if(ck>0)check(gx,655,34,GREEN,ck)});
  line(40,545,1240,545,'rgba(147,160,181,.45)',3,{a,dash:[4,10]});
  pcPieceDraw(xp,500,a);
  txt('あなたの構成',60,420,30,GOLD,{w:900,a:a*(1-seg(u,1.8,2.4)),al:'left'});
  if(u>6.3&&u<9)pill('CPUを替える',640,186,RED,{a:seg(u,6.3,6.8)*(1-seg(u,8.3,8.9)),size:30});
  if(u>7.4&&u<9.2)txt('あとの関門も、最初から',640,660,34,GOLD,{w:900,a:seg(u,7.4,8)*(1-seg(u,8.6,9.2)),glow:GOLD});
  if(u>11.2)pill('通れば、組み立てへ',640,186,GREEN,{a:seg(u,11.2,11.7),size:28})},'bright');
cap(.4,6.4,'買う前に、5つの関門を順に通す。ソケット、メモリ、SSD、大きさ、電源。');cap(6.9,11.6,'部品を1つ替えたら、あとの関門も、最初から確かめ直す。');
for(let i=0;i<5;i++)ev(1.9+i*1.0,'ok');ev(6.9,'no');for(let i=0;i<5;i++)ev(8.6+i*.55,'tick');

scene(7,'',TAGP,(u,d,t)=>{endcard(u,t,'形を合わせ、電気を足す。','自作PC：部品の役割と相性')},'bright');
cap(.8,6.5,'はまるか、足りるか。買う前に、順に確かめよう。');ev(2,'big');
