// IPの住所と関所 — IPプール・IPv6・DNSフィルタ（通信の講義室 第13章）
// 筋：1 台の機器が、住所の箱から住所をもらい、数が増えて箱が足りなくなり、IPv6 では範囲をもらい、
//     名前を引く関所で通る・止まる。関所の横を素通りする暗号化 DNS までを、同じ機器で追う。
const ip_C='#6FC8F0';
const TAG=['IP POOL・DNS',ip_C];

// 席（住所の 1 つ分）の格子。n 個目まで埋まる（小数は途中）。col の席の色。o.warn で終盤の席を金→赤に
function ip_slots(px,py,cols,rows,sz,gap,n,col,o){o=o||{};const A=o.a??1,pos=i=>[px+(i%cols)*(sz+gap)+sz/2,py+Math.floor(i/cols)*(sz+gap)+sz/2];
  for(let i=0;i<cols*rows;i++){const p=pos(i),f=clamp(n-i);
    rr(p[0]-sz/2,p[1]-sz/2,sz,sz,6,{fill:'rgba(8,16,30,.85)',stroke:'rgba(150,170,200,.45)',lw:1.5,a:A});
    if(f>0){let c=col;if(o.warn&&i>=cols*rows-o.warn)c=(i>=cols*rows-Math.ceil(o.warn/2))?RED:GOLD;
      rr(p[0]-sz/2+3,p[1]-sz/2+3,sz-6,sz-6,4,{fill:c,a:A*(.35+.5*f)})}}
  return pos}
// 光の玉が a から b へ飛ぶ（k 0→1）
function ip_fly(a,b,k,col){if(k<=0||k>=1)return;const e=ease(k),px=a[0]+(b[0]-a[0])*e,py=a[1]+(b[1]-a[1])*e-Math.sin(k*Math.PI)*40;circ(px,py,9,col,{glow:col,blur:20});circ(px,py,4,'#fff')}
function ip_note(a){txt('図は説明用のイメージ',1240,700,14,DIM,{al:'right',a})}
// 1 つの箱の中の文字セル（アドレスの 16 ビット分）
function ip_cell(s,cx,cy,w,col,a,o){o=o||{};rr(cx-w/2,cy-36,w,72,10,{fill:'rgba(8,16,30,.92)',stroke:col,lw:o.lw||2.5,a,glow:o.glow?col:null});txt(s,cx,cy+1,o.size||30,o.tc||INK,{w:800,a})}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('night',t);
  K.tcu(250,470,{s:1.2,a:seg(u,.2,.8)});K.firewall(640,462,{s:1.2,k:seg(u,1,2.4),t,a:seg(u,.6,1.2)});K.cloud(1030,470,{s:1.2,a:seg(u,.6,1.2)});
  K.link([[330,470],[550,470]],ip_C,{k:seg(u,1.6,3),arrow:1});K.link([[730,470],[940,470]],ip_C,{k:seg(u,2.4,3.8),arrow:1});
  K.flowDots([[330,470],[550,470]],t,GOLD2,{n:4,a:seg(u,3.8,4.4)});
  title('IPの住所と関所','IPプール・IPv6・DNSフィルタ',seg(u,.4,1.4),{y:210,size:72,k:'通信の講義室 第13章',kc:ip_C})},'cool');
cap(.6,5.8,'データの土管の「住所」と「関所」の話です。');ev(.5,'ping');ev(3,'whoosh');

// ============================================================ 2. つかみ
scene(11,'接続が張れたあとの世界',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.qa(u,['機器にどの住所を、どれだけ配る？','どこへの通信を、許す？'],{col:ip_C,sub:'接続が張れたあとを設計する',kicker:'問い'})},'cool');
cap(.5,5.5,'つながったあと、住所をどう配り、どこへ通すか。');
cap(5.8,10.4,'通信事業者と機器のメーカーが、ぶつかる所です。');ev(.6,'tick');ev(3,'ping');

// ============================================================ 3. 住所の箱から、1 つずつ
scene(16,'住所は、箱から 1 つずつ',TAG,(u,d,t)=>{K.bg('grid',t);
  K.zone(50,110,480,350,'閉域APNのプール（例：10.x/16）',ip_C,{a:seg(u,.3,.9),tabW:460});
  const starts=[2,3.2,4.4,5.6],dx=[700,830,960,1090];
  const nfill=starts.reduce((n,s)=>n+(seg(u,s+1.1,s+1.2)>0?1:0),0);
  const pos=ip_slots(110,175,6,4,50,12,nfill,ip_C,{a:seg(u,.5,1.2)});
  dx.forEach((X,i)=>{K.tcu(X,260,{s:.7,label:'機器',a:seg(u,1+i*.2,1.6+i*.2)});
    ip_fly(pos(i),[X,224],seg(u,starts[i],starts[i]+1.1),GOLD2);
    const a=seg(u,starts[i]+1.1,starts[i]+1.6);if(a>0)pill('住所'+(i+1),X,345,ip_C,{size:16,a})});
  // 箱の大きさ
  const f=seg(u,8,8.8);if(f>0)pill('初期の箱 ＝ 最終の台数 × 余裕率',300,505,GOLD,{size:19,a:f});
  // 固定 IP
  const L=seg(u,10.6,11.4);if(L>0){const p=pos(3);rr(p[0]-27,p[1]-27,54,54,8,{stroke:GOLD,lw:3,glow:GOLD,a:L});lockIcon(p[0],p[1]-2,22,GOLD,L);
    rr(1040,300,100,100,14,{stroke:GOLD,lw:2.5,a:L,glow:GOLD});
    pill('固定IP',1090,430,GOLD,{size:18,a:L});
    pill('プールの席を、ずっと占める',900,500,GOLD,{size:18,a:seg(u,11.6,12.2)});
    pill('料金も、管理の手間も増える',900,550,RED,{size:17,a:seg(u,12.4,13)})}
  },'cool');
cap(.5,6,'住所は、箱に入ったプールから、1つずつ配られます。');
cap(6.4,10.2,'箱の大きさは、最終の台数に余裕率をかけて決めます。');
cap(10.6,15.6,'固定の住所は、席をずっと占めます。');ev(2,'tick');ev(3.2,'tick');ev(4.4,'tick');ev(5.6,'tick');ev(10.8,'big');

// ============================================================ 4. 並行宇宙
scene(12,'APNが違えば、同じ住所が同居する',TAG,(u,d,t)=>{K.bg('paper',t);
  const Z=[[70,'閉域APN：顧客ア向け',0],[690,'閉域APN：顧客イ向け',3.2]];
  Z.forEach((z,i)=>{const s=z[2],a=seg(u,s+.2,s+.8);
    K.zone(z[0],150,520,330,z[1],ip_C,{a,tabW:400});
    const pos=ip_slots(z[0]+40,210,4,3,44,10,12,ip_C,{a});
    const hp=pos(5);rr(hp[0]-24,hp[1]-24,48,48,8,{stroke:GOLD,lw:3,glow:GOLD,a:seg(u,s+1,s+1.5)});
    K.tcu(z[0]+370,290,{s:.9,label:'機器',a});
    ip_fly(hp,[z[0]+370,262],seg(u,s+1.2,s+2.2),GOLD2);
    pill('10.0.0.5（例）',z[0]+370,400,GOLD,{size:19,a:seg(u,s+2.2,s+2.8)})});
  const w=seg(u,6.4,7.6);line(640,150,640,150+330*w,ip_C,3,{dash:[8,6],a:.9});
  if(u>7.4){pill('＝',640,315,GOLD,{size:28,a:seg(u,7.4,8)});}
  if(u>8)K.stamp('同居できる',640,555,GREEN,seg(u,8,8.8),{size:34});
  pill('プライベートの空間は、APNごとの並行宇宙',640,630,ip_C,{size:20,a:seg(u,9.4,10)});
  },'cool');
cap(.5,6,'閉域APNごとに、専用のプールを切ります。');
cap(6.4,11.6,'APNが違えば、同じ10.0.0.5も同居できます。');ev(1.6,'tick');ev(4.8,'tick');ev(8.2,'ok');

// ============================================================ 5. 枯渇
scene(14,'箱が尽きると、再接続だけ失敗する',TAG,(u,d,t)=>{K.bg('grid',t);
  K.zone(50,110,640,360,'機器が増えたあとのプール',ip_C,{a:seg(u,.2,.8),tabW:440});
  const n=seg(u,1,7.5)*40;
  ip_slots(127,170,8,5,48,10,n,ip_C,{warn:6});
  const full=seg(u,7.4,8);
  if(full>0){rr(50,110,640,360,18,{stroke:RED,lw:3.5,glow:RED,a:full*(.6+.4*Math.sin(t*6)*.5+.2)});K.burst(370,300,seg(u,7.4,8.2),RED,{r:90,n:16})}
  K.tcu(920,300,{s:.9,label:'再接続の機器',a:seg(u,6,6.8)});
  const q=seg(u,8.6,10);ip_fly([880,280],[700,300],q,GOLD2);
  if(u>9.9){K.cross(705,300,44,RED,seg(u,9.9,10.4));pill('新しい住所が取れない',900,420,RED,{size:19,a:seg(u,10.2,10.8)})}
  pill('初期の症状：再接続だけ失敗',640,540,GOLD,{size:21,a:seg(u,11,11.8)});
  ip_note(seg(u,1,1.6))},'tense');
cap(.5,7,'機器が増えると、箱の席が、少しずつ埋まります。');
cap(7.4,11.6,'尽きると、新しい住所が取れません。');
cap(11.8,13.8,'再接続だけが失敗します。');ev(2,'tick');ev(7.5,'alarm');ev(10,'no');

// ============================================================ 6. 拡大の実務
scene(15,'箱を広げる 4 つの手',TAG,(u,d,t)=>{K.bg('room',t,{dim:.25});
  const cur=seg(u,1,9.5)*3.6;
  K.steps(640,150,1160,[{label:['追加セグメント','の確保']},{label:['プール設定','の追加'],sub:'P-GW/GGSN'},{label:['顧客側へ','周知'],sub:'FWと経路表'},{label:['払い出しの','監視'],sub:'ログ'}],cur,{t});
  // 下の絵：今のプール、追加分、P-GW/GGSN、顧客側 FW、顧客の網
  const A0=seg(u,.3,.9);
  K.zone(50,300,200,170,'今のプール',ip_C,{a:A0,tabW:190});ip_slots(80,350,4,3,34,8,12,ip_C,{a:A0});
  const nw=seg(u,2.2,3);K.zone(280,300,200,170,'追加分',GOLD,{a:nw,tabW:190});ip_slots(310,350,4,3,34,8,cur>=1.5?(seg(u,4.8,6)*12):0,GOLD,{a:nw});
  K.router(640,380,{s:.9,label:'P-GW/GGSN',a:A0,t});
  K.link([[250,385],[575,385]],ip_C,{k:A0,a:.8});
  K.link([[480,385],[575,385]],GOLD,{k:seg(u,5,6),a:seg(u,5,5.4)});
  K.firewall(900,375,{s:.9,k:1,label:'顧客側FW',t,a:A0});
  K.cloud(1130,385,{s:.9,label:'顧客の網',a:A0});
  K.link([[705,385],[835,385]],ip_C,{k:A0,a:.8});K.link([[965,385],[1060,385]],ip_C,{k:A0,a:.8});
  const ck=seg(u,6.8,7.6);if(ck>0){check(900,300,30,GREEN,ck);pill('新セグメントを許可',900,540,GREEN,{size:17,a:ck})}
  const lg=seg(u,8.6,9.4);if(lg>0){K.loupe(640,545,{s:.6,a:lg});pill('払い出しのログ',640,600,ip_C,{size:17,a:lg})}
  },'cool');
cap(.5,5.6,'広げる手は4つ。まず、追加の住所の帯を確保します。');
cap(6,10.6,'次に網のプール設定へ足し、顧客側にも知らせます。');
cap(11,14.4,'最後は、払い出しのログを見守ります。');ev(2.4,'tick');ev(5,'tick');ev(7,'ok');ev(8.8,'ping');

// ============================================================ 7. 落とし穴：周知もれ
scene(13,'落とし穴：増設分だけ繋がらない',TAG,(u,d,t)=>{K.bg('grid',t);
  const fx=700,Y1=250,Y2=470;
  K.tcu(130,Y1,{s:.8,label:'今の機器',a:seg(u,.2,.8)});K.tcu(130,Y2,{s:.8,label:'増設分の機器',a:seg(u,.2,.8)});
  K.firewall(fx,360,{s:1.2,k:seg(u,.6,2),label:'顧客側FW',t});K.cloud(1130,360,{s:1.1,label:'顧客の網',a:seg(u,.4,1)});
  const fix=seg(u,9,10);
  const P1=[[200,Y1],[fx-60,300],[fx+60,300],[1050,350]],P2=[[200,Y2],[fx-60,420]];
  K.link(P1,ip_C,{k:seg(u,2,3),a:.9});
  K.flowDots(P1,t,GOLD2,{n:5,a:seg(u,3,3.6)});
  K.link(fix>0?[[200,Y2],[fx-60,420],[fx+60,420],[1050,370]]:P2,GOLD,{k:seg(u,2.2,3.4),a:.9});
  if(fix<=0){const b=seg(u,3.4,4.4);K.flowDots(P2,t,GOLD2,{n:3,a:b*(1-seg(u,5.6,6)),speed:.35})}
  K.firewall(fx,360,{s:1.2,k:1,label:'顧客側FW',t,a:seg(u,.6,1.2)});
  const x=seg(u,5,5.6);if(x>0&&fix<=0){K.cross(fx-84,420,40,RED,x);pill('増設分だけ繋がらない',460,540,RED,{size:20,a:seg(u,5.6,6.2)})}
  if(fix>0){K.flowDots([[200,Y2],[fx-60,420],[fx+60,420],[1050,370]],t,GOLD2,{n:5,a:fix});check(fx,500,32,GREEN,seg(u,10,10.6));pill('許可を足した',fx,545,GREEN,{size:19,a:seg(u,10,10.6)})}
  pill('定番の事故：新しい帯の周知もれ',640,640,GOLD,{size:20,a:seg(u,6.6,7.4)});
  },'tense');
cap(.5,5.4,'広げたのに、増設分の機器だけつながらない。');
cap(5.8,9.2,'顧客側に、新しい帯を知らせ忘れた事故です。');
cap(9.4,12.6,'許可と経路を足せば、通ります。');ev(2.4,'tick');ev(5.2,'buzz');ev(9.6,'ok');

// ============================================================ 8. IPv6 は範囲をもらう
scene(13,'IPv6：範囲をもらい、残りは自分で',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.15});
  const [L,R]=K.split(seg(u,.3,.9),{lt:'住所を 1 つずつ配る',rt:'範囲をもらう（IPv6）',lc:ip_C,rc:GREEN,y0:92,y1:670});
  const lx=L[0],lw=L[2],ly=L[1],lh=L[3],rx=R[0],rw=R[2];
  // 左：箱から 1 つ
  const pos=ip_slots(lx+(lw-4*50-30)/2,ly+80,4,3,50,10,seg(u,3.6,4.2)*1,ip_C,{a:seg(u,.8,1.4)});
  K.tcu(lx+lw/2,ly+380,{s:.8,label:'機器',a:seg(u,1,1.6)});
  ip_fly(pos(5),[lx+lw/2,ly+345],seg(u,2.6,3.8),GOLD2);
  pill('住所 1 つ',lx+lw/2,ly+455,ip_C,{size:19,a:seg(u,3.8,4.4)});
  // 右：範囲
  K.router(rx+rw/2,ly+90,{s:.8,label:'P-GW',a:seg(u,1,1.6),t});
  K.tcu(rx+rw/2,ly+380,{s:.8,label:'機器',a:seg(u,1,1.6)});
  const bk=seg(u,5,6.4);
  if(bk>0){const bx=rx+60,bw=rw-120;rr(bx,ly+225,bw,90,14,{fill:'rgba(8,16,30,.85)',stroke:GREEN,lw:3,glow:GREEN,a:bk});
    rr(bx,ly+225,bw*.5,90,14,{fill:'rgba(143,211,166,.25)',a:bk});
    txt('網が決める',bx+bw*.25,ly+270,20,GREEN,{w:800,a:bk});txt('機器が決める',bx+bw*.75,ly+270,20,ip_C,{w:800,a:seg(u,7.4,8)});
    pill('/64 の範囲',rx+rw/2,ly+195,GREEN,{size:20,a:bk});
    K.link([[rx+rw/2,ly+212],[rx+rw/2,ly+225]],GREEN,{k:bk,a:bk})}
  const p2=seg(u,8.4,9.2);if(p2>0)pill('固定網のように、1つずつは配らない',rx+rw/2,ly+455,GOLD,{size:17,a:p2});
  },'cool');
cap(.5,6,'3GPPのIPv6は、住所を1つずつ配りません。');
cap(6.4,12,'網は範囲をひとつ渡し、残りは機器が決めます。');ev(2.8,'tick');ev(5.2,'big');ev(7.6,'tick');

// ============================================================ 9. 流れ（シーケンス）
const ip_seq=K.seq({x0:60,x1:1220,y0:92,y1:684,num:true,rowH:100,actors:[
  {id:'d',label:'IoT機器',col:TEAL,icon:'tcu'},
  {id:'n',label:'MME/網',col:ip_C,icon:'cell'},
  {id:'p',label:'P-GW',col:GREEN,icon:'router'},
  {id:'s',label:'DNS',sub:'サーバー',col:GOLD,icon:'server'}],
 msgs:[
  {t:1,from:'d',to:'n',label:'PDN接続要求',note:'PDN Type=IPv4v6'},
  {t:3.4,from:'p',to:'p',label:'/64を1つ紐付け',note:'ベアラに 1 つ'},
  {t:5.8,from:'n',to:'d',label:'RAでプレフィクス通知',dash:true},
  {t:8.2,from:'d',to:'d',label:'SLAACで住所を自作',note:'プレフィクス＋インターフェースID'},
  {t:10.6,from:'d',to:'s',label:'AAAAとAを並行照会',note:'繋がる方を選ぶ'}]});
scene(17,'v6がつながるまでの流れ',TAG,(u,d,t)=>{K.bg('grid',t);ip_seq.draw(u,1,{})},'cool');
cap(.5,5.6,'機器が接続を求め、P-GWが/64を紐付けます。');
cap(5.9,10.4,'RAで知らせ、機器はSLAACで自分の住所を作ります。');
cap(10.7,16.4,'名前は、AAAAとAを並べて引き、繋がる方を使います。');ev(1,'up');ev(3.4,'tick');ev(5.8,'dn');ev(8.2,'tick');ev(10.6,'up');

// ============================================================ 10. SLAAC で住所を作る
const ip_pre=['2001','0db8','abcd','0012'],ip_pre2=['2001','0db8','abcd','0034'],ip_id=['0a1b','2c3d','4e5f','6071'];
scene(15,'プレフィクス ＋ 自分の番号',TAG,(u,d,t)=>{K.bg('paper',t);
  const cw=104,gp=10,x0=166,Y=390,gx=x0+4*(cw+gp)-gp+56;
  const cxP=i=>x0+i*(cw+gp)+cw/2,cxI=i=>gx+i*(cw+gp)+cw/2;
  K.router(190,150,{s:.8,label:'P-GW',sub:'/64 を渡す',a:seg(u,.2,.8),t});
  K.tcu(1090,150,{s:.8,label:'IoT機器',sub:'残りを決める',a:seg(u,.2,.8)});
  const re=seg(u,10.2,11);   // 再接続でプレフィクスが変わる
  for(let i=0;i<4;i++){
    const s0=1.6+i*.35,k=seg(u,s0,s0+1);const px=cxP(i),from=[190,262],cur=[from[0]+(px-from[0])*ease(k),from[1]+(Y-from[1])*ease(k)];
    if(k>0){const v=(re>.5)?ip_pre2[i]:ip_pre[i];ip_cell(v,cur[0],cur[1],cw,GOLD,Math.min(1,k*3),{glow:k>=1});
      if(re>0&&re<1&&i===3)circ(px,Y,60*re,GOLD,{stroke:1,lw:3,a:1-re})}
    const s1=5+i*.35,k2=seg(u,s1,s1+1),ix=cxI(i),c2=[1090+(ix-1090)*ease(k2),262+(Y-262)*ease(k2)];
    if(k2>0)ip_cell(ip_id[i],c2[0],c2[1],cw,TEAL,Math.min(1,k2*3),{glow:k2>=1})}
  const b1=seg(u,3.4,4.2),b2=seg(u,6.6,7.4),b3=seg(u,7.8,8.6);
  if(b1>0){line(x0,330,x0+4*(cw+gp)-gp,330,GOLD,3,{a:b1});txt('網からもらう：/64 の範囲',(x0+x0+4*(cw+gp)-gp)/2,305,19,GOLD,{w:800,a:b1})}
  if(b2>0){line(gx,330,gx+4*(cw+gp)-gp,330,TEAL,3,{a:b2});txt('機器が決める：インターフェースID',(gx+gx+4*(cw+gp)-gp)/2,305,19,TEAL,{w:800,a:b2})}
  if(b3>0){line(x0,455,gx+4*(cw+gp)-gp,455,GREEN,3,{a:b3});txt('これが、機器のグローバル住所',640,485,22,GREEN,{w:800,a:b3});txt('（数字は文書用の例）',640,518,16,DIM,{a:b3})}
  if(re>0){pill('再接続',640,230,GOLD,{size:20,a:re});}
  const w=seg(u,11.6,12.4);if(w>0){pill('プレフィクスは変わり得る。住所を固定で記録しない',640,590,GOLD,{size:19,a:w})}
  },'cool');
cap(.5,5.2,'網からもらったプレフィクスが、住所の前半になります。');
cap(5.6,9.6,'後ろは、機器が自分で決めます。');
cap(10,14.4,'再接続で前半が変わり得る。住所を固定で記録しない。');ev(1.8,'tick');ev(5.2,'tick');ev(7.8,'ok');ev(10.4,'ping');

// ============================================================ 11. DNS フィルタ（関所）
scene(16,'関所は、名前を引く所で決める',TAG,(u,d,t)=>{K.bg('room',t,{dim:.3});
  const Y=270,gx=560;
  K.tcu(130,Y,{s:.9,label:'機器',a:seg(u,.2,.8)});
  K.firewall(gx,Y-8,{s:1.1,k:seg(u,.5,1.8),label:'DNSフィルタ',t});
  K.cloud(1050,Y,{s:1,label:'行き先',a:seg(u,.4,1)});
  K.link([[200,Y],[gx-70,Y]],ip_C,{k:seg(u,1,1.8),a:.8});K.link([[gx+70,Y],[980,Y]],ip_C,{k:seg(u,1,1.8),a:.8});
  pill('定石：デフォルト拒否、名指しで許可',640,130,GOLD,{size:20,a:seg(u,1.6,2.2)});
  const cases=[{s:3,ok:1,l:'自社サービスAPI'},{s:6,ok:1,l:'時刻同期（NTP）'},{s:9,ok:0,l:'無関係な外部サイト'}];
  cases.forEach(c=>{const k=seg(u,c.s,c.s+1.6);
    if(k>0&&k<1){const px=c.ok?200+(980-200)*ease(k):200+(gx-80-200)*ease(Math.min(1,k/.7));circ(px,Y,9,c.ok?GOLD2:RED,{glow:c.ok?GOLD2:RED,blur:20});circ(px,Y,4,'#fff');pill(c.l,px,Y-46,c.ok?GOLD:RED,{size:16})}
    const v=seg(u,c.s+1.2,c.s+1.8);
    if(v>0&&c.ok&&u<c.s+2.6)check(gx,Y-110,30,GREEN,v*(1-seg(u,c.s+2.2,c.s+2.6)));
    if(v>0&&!c.ok){K.cross(gx-80,Y,40,RED,v)}});
  const T=K.table(110,430,{cols:[{label:'行き先',w:330},{label:'判定',w:150,al:'c'},{label:'理由',w:560}],
    rows:[['自社サービスAPI',{s:'許可',col:GREEN},'CDNでIPは変わる。IPでなく名前で許可'],['時刻同期（NTP）',{s:'許可',col:GREEN},'塞ぐと再起動後だけTLSが失敗する'],['無関係な外部サイト',{s:'拒否',col:RED},'請求の事故、感染の通信を止める']],
    k:seg(u,3.2,12)*3,rowH:48,size:18,col:ip_C,hdrH:42,a:seg(u,2.4,3)});
  const g=seg(u,12.6,13.4);if(g>0)pill('拒否のログは、感染を知らせるセンサー',640,640,GOLD,{size:19,a:g});
  },'cool');
cap(.5,5.8,'関所は、名前を引く所で、通す・止めるを決めます。');
cap(6.2,10.4,'時刻同期も、許可に入れておきます。');
cap(10.8,15.6,'無関係な先は止め、その記録は感染の手がかりです。');ev(3,'whoosh');ev(4.6,'ok');ev(6,'whoosh');ev(7.6,'ok');ev(9,'whoosh');ev(10.6,'no');

// ============================================================ 12. 落とし穴：暗号化 DNS
scene(16,'落とし穴：関所の横を素通りする',TAG,(u,d,t)=>{K.bg('grid',t);
  const k=seg(u,3.4,5)-seg(u,10.6,12);
  K.camTo(k,[640,360,1],[600,300,1.1],()=>{
    K.tcu(120,380,{s:.9,label:'機器',a:seg(u,.2,.8)});
    K.firewall(560,430,{s:1.1,k:seg(u,.5,1.8),label:'網内DNSフィルタ',t});
    K.cloud(1080,430,{s:.9,label:'行き先',a:seg(u,.4,1)});
    K.cloud(1050,175,{s:.8,label:'外部リゾルバ',a:seg(u,1.2,1.8),col:RED});
    K.link([[190,380],[490,420]],ip_C,{k:seg(u,1.6,2.4),a:.8});K.link([[630,430],[1010,430]],ip_C,{k:seg(u,1.6,2.4),a:.8});
    // 素通り
    const P=[[170,330],[170,200],[960,200]];
    const bp=seg(u,3.2,4.6);
    K.link(P,RED,{k:bp,arrow:1,a:.95,lw:4});
    if(bp>=1){K.flowDots(P,t,RED,{n:5,a:seg(u,4.6,5)*(1-seg(u,9.2,9.6)),speed:.3})}
    pill('DoT／DoH（暗号化DNS）',470,152,RED,{size:18,a:seg(u,4.2,4.8)});
    if(u>5.4){K.eye(560,330,{s:.7,look:Math.sin(u*2)*.5,a:seg(u,5.4,6)});pill('関所には見えない',700,330,GOLD,{size:17,a:seg(u,6,6.6)})}
    // 塞ぐ
    const bl=seg(u,9.2,10);if(bl>0){K.cross(760,200,44,RED,bl);pill('853／443の外部宛を塞ぐ',760,250,GREEN,{size:17,a:bl})}
    });
  const fx=seg(u,7.2,8);if(fx>0){pill('機器のDNSは、網内に固定（DHCP／RAで配布）',640,662,GREEN,{size:19,a:fx})}
  if(u>12.4)K.stamp('ここまでで「縛った」',1040,600,GREEN,seg(u,12.4,13.2),{size:28});
  },'tense');
cap(.5,5.2,'機器が暗号化DNSで、外のリゾルバに直接たずねると。');
cap(5.6,9.2,'関所には見えず、横を素通りします。');
cap(9.6,15.2,'外への道を塞ぎ、DNSを網内に固定して、はじめて縛れます。');ev(1.8,'tick');ev(4,'whoosh');ev(6,'buzz');ev(9.4,'big');ev(12.6,'ok');

// ============================================================ 13. まとめ
scene(11,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['住所は箱から1つずつ。尽きると再接続が失敗','広げたら、顧客側への周知まで','IPv6は/64の範囲をもらい、残りは自分で','関所は名前で決める。暗号化DNSも塞ぐ'],{col:ip_C,t0:.6,step:1.2})},'bright');
cap(.5,5.2,'住所は箱から。IPv6は範囲をもらって、自分で作る。');
cap(5.6,10.4,'関所は名前で決め、暗号化DNSの道も塞ぎます。');ev(.8,'tick');ev(2,'tick');ev(3.2,'tick');ev(4.4,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'住所を配り、関所で見張る。','IPプール・IPv6・DNSフィルタ'),'bright');
cap(.8,7,'配る住所と、通す先。両方を決めて、土管は守れます。');ev(2,'big');
