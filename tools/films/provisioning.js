const TAGP=['PROVISIONING',BLUE];
// ---------- 台本内の小さな部品（pv 接頭辞）----------
function pvNote(a=1,s='図は説明用のイメージ'){txt(s,1244,700,14,DIM,{al:'right',w:700,a})}
function pvK(u,K){if(u<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++)if(u<K[i+1][0])return K[i][1]+(K[i+1][1]-K[i][1])*ease(seg(u,K[i][0],K[i+1][0]));return K[K.length-1][1]}
function pvBox(px,py,w,h,label,col,a=1,o={}){rr(px,py,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:o.lw||3,a,glow:o.glow?col:null,dash:o.dash});if(label)txt(label,px+w/2,py+h/2,o.size||19,o.tc||INK,{w:900,a})}
function pvHatch(px,py,w,h,col,a=1){if(w<=0)return;x.save();x.globalAlpha*=a;x.beginPath();x.rect(px,py,w,h);x.clip();x.strokeStyle=col;x.lineWidth=2;for(let i=-h;i<w;i+=10){x.beginPath();x.moveTo(px+i,py+h);x.lineTo(px+i+h,py);x.stroke()}x.restore();rr(px,py,w,h,3,{stroke:col,lw:2,a})}
function pvClip(x0,x1){x.save();x.beginPath();x.rect(x0,0,Math.max(0,x1-x0),H);x.clip()}
function pvLamp(px,py,on,col,a=1,r=12){const k=clamp(on);circ(px,py,r,mix('#2a3447',col,k),{a,glow:k>.5?col:null,blur:16});circ(px,py,r,'rgba(255,255,255,.3)',{stroke:1,lw:1.5,a})}
// 受注の伝票（紙の札）
function pvSlip(px,py,s,a=1,col=GOLD,lines=3){const w=s*1.25,h=s;rr(px-w/2,py-h/2,w,h,6,{fill:'#1c2431',stroke:col,lw:2.5,a,glow:col,blur:12});for(let k=0;k<lines;k++)line(px-w*.32,py-h*.27+k*h*.27,px+w*.32-(k===lines-1?w*.22:0),py-h*.27+k*h*.27,col,Math.max(1.5,s*.05),{a:a*.7})}
function pvPhone(px,py,a=1,on=0,col=TEAL){rr(px-28,py-50,56,100,12,{fill:'rgba(8,16,30,.95)',stroke:on>.5?col:DIM,lw:3,a,glow:on>.5?col:null});rr(px-20,py-38,40,68,4,{fill:on>.5?'#10303a':'#111c30',a});circ(px,py+42,3.5,on>.5?col:DIM,{a})}
function pvEnv(px,py,col,a=1){rr(px-20,py-14,40,28,5,{fill:'#1c2431',stroke:col,lw:2.5,a,glow:col});x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=2;x.beginPath();x.moveTo(px-20,py-14);x.lineTo(px,py+2);x.lineTo(px+20,py-14);x.stroke();x.restore()}
// 料金メーター
function pvDial(px,py,r,ang,run,a=1){const c=run>.5?GOLD:DIM;circ(px,py,r,'rgba(8,16,30,.95)',{a});circ(px,py,r,c,{stroke:1,lw:3,a,glow:run>.5?GOLD:null,blur:14});
  for(let i=0;i<12;i++){const q=i/12*Math.PI*2;line(px+Math.cos(q)*r*.78,py+Math.sin(q)*r*.78,px+Math.cos(q)*r*.92,py+Math.sin(q)*r*.92,c,2,{a:a*.8})}
  line(px,py,px+Math.cos(ang)*r*.7,py+Math.sin(ang)*r*.7,run>.5?GOLD2:DIM,4,{a});circ(px,py,5,run>.5?GOLD2:DIM,{a})}
function pvCoinUp(px,py,u,a=1){for(let i=0;i<3;i++){const p=((u*.7)+i/3)%1;circ(px+(i-1)*20,py-p*40,7,GOLD,{a:a*(1-p),glow:GOLD,blur:10})}}
function pvCoinLeak(px,py,u,a=1){for(let i=0;i<3;i++){const p=((u*.7)+i/3)%1;circ(px+(i-1)*20,py+p*50,7,RED,{stroke:1,lw:2,a:a*(1-p)})}}
function pvClock(px,py,r,u,col,a=1){circ(px,py,r,'rgba(8,16,30,.95)',{a});circ(px,py,r,col,{stroke:1,lw:2.5,a});line(px,py,px+Math.sin(u*5)*r*.7,py-Math.cos(u*5)*r*.7,col,2.5,{a});line(px,py,px+Math.sin(u*.8)*r*.45,py-Math.cos(u*.8)*r*.45,col,3,{a})}

// ===== 1 題 =====
scene(6,'',TAGP,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);
  const cols=[GOLD,TEAL,BLUE,GREEN,GOLD,TEAL,BLUE];
  pvSlip(640,440,46,a,GOLD);
  for(let i=0;i<7;i++){const px=250+i*130,b=seg(u,1.2+i*.2,1.8+i*.2),on=seg(u,2.6+i*.3,2.9+i*.3);line(640,470,px,556,BLUE,2,{a:b*.6});
    rr(px-34,556,68,44,8,{fill:'rgba(8,16,30,.95)',stroke:cols[i],lw:2.5,a:b});pvLamp(px,578,on,cols[i],b,8);
    packet([[640,470],[px,556]],seg(u,2.0+i*.3,2.8+i*.3),'',cols[i])}
  title('プロビジョニング','受注から網の設定まで、順序と失敗の設計',a,{y:190,size:80})},'deep');
cap(1,5.6,'1本の回線が開くまでには、たくさんの場所への書きこみがある。その順序と、失敗の設計の話だ。');ev(.6,'ding');for(let i=0;i<7;i++)ev(2.8+i*.3,'blip');

// ===== 2 受注から課金の開始まで：伝票が割れて、集まって、課金が回る =====
scene(11,'受注から、課金の開始まで',TAGP,(u,d,t)=>{bgPlant(t);
  const X=i=>140+i*250,BY=565,SY=385,N=['受注','分解','各システムへの設定','確認','課金の開始'];
  const K=[[0,0],[.9,0],[2,1],[3.5,1],[4.6,2],[6.4,2],[7.4,3],[8.1,3],[9.2,4]],s=pvK(u,K);
  const a0=seg(u,.2,.8);
  pill('プロビジョニング ＝ 網や各システムに、回線の設定を書きこむ作業',640,200,BLUE,{a:a0,size:20});
  line(X(0)-70,BY,X(4)+70,BY,'rgba(147,160,181,.45)',6,{a:a0});line(X(0)-70,BY,X(4)+70,BY,'rgba(245,241,227,.25)',2,{a:a0,dash:[10,16],off:-t*40});
  line(X(0),BY,X(s),BY,GOLD,5,{a:a0,glow:GOLD});
  N.forEach((n,i)=>{const lit=s>=i-.02;circ(X(i),BY,15,lit?GOLD:'#2a3447',{a:a0,glow:lit?GOLD:null});circ(X(i),BY,15,'rgba(255,255,255,.3)',{stroke:1,lw:1.5,a:a0});txt(n,X(i),BY+52,i===2?19:22,lit?INK:DIM,{w:900,a:a0})});
  const sx=X(0)+s*250,sp=ease(seg(u,2.1,2.9))*(1-ease(seg(u,7.5,8)));
  const drop=1-out(seg(u,.2,.8));
  if(sp<.02&&u<9.6)pvSlip(sx,SY-drop*90,84,a0*(1-seg(u,9,9.5)),GOLD);
  if(sp>=.02){const cols=[GOLD,TEAL,BLUE],la=seg(u,4.1,4.6)*(1-seg(u,7.1,7.5));
    for(let k=0;k<3;k++){const yy=SY+(k-1)*105*sp,xx=sx+(k-1)*(1-sp)*10;pvSlip(xx,yy,52,a0,cols[k],2);
      if(la>0){line(sx+40,yy,sx+104,yy,cols[k],2,{a:la*.6});const on=seg(u,4.9+k*.5,5.2+k*.5);pvLamp(sx+124,yy,on,cols[k],la,16);if(on>.5)check(sx+124,yy,20,'#06101c',seg(u,4.9+k*.5,5.3+k*.5)*la)}}}
  if(u>2.3&&u<4.4)txt('割れる',sx-62,SY,28,TEAL,{al:'right',w:900,a:seg(u,2.4,2.9)*(1-seg(u,3.9,4.4)),glow:TEAL});
  if(u>7.6)check(sx+18,SY-6,52,GREEN,seg(u,7.8,8.3)*(1-seg(u,9,9.5)));
  const da=seg(u,8.9,9.6);if(da>0){pvDial(X(4),SY,66,u*3,u>9.6?1:0,da);if(u>9.6)pvCoinUp(X(4),SY-76,u,1)}
  pill('1件の回線が、左から右へ、順に進む',640,672,GOLD,{a:seg(u,9.6,10.2),size:19})},'road');
cap(.4,4.3,'プロビジョニングは、網や各システムに、回線の設定を書きこむ作業だ。');cap(4.6,10.6,'伝票は、分解で割れ、設定を終えて、確認で1枚に戻る。そのあと、課金が始まる。');ev(.8,'press');ev(2.4,'tick');for(let i=0;i<3;i++)ev(5.2+i*.5,'blip');ev(7.9,'ok');ev(9.6,'ding');

// ===== 3 商品と資源は一対一ではない =====
scene(11,'商品と資源は、一対一ではない',TAGP,(u,d,t)=>{bgPlant(t);
  const LY=[215,340,465],P=[560,215],S=[[400,340],[720,340]],R=[[300,465],[480,465],[660,465],[840,465]];
  const Ly=[['商品','営業が売るもの',GOLD],['サービス','',TEAL],['資源','網が実現するもの',BLUE]];
  Ly.forEach((l,i)=>{const a=seg(u,.3+i*.2,.8+i*.2);txt(l[0],60,LY[i]-6,24,l[2],{al:'left',w:900,a});if(l[1])txt(l[1],60,LY[i]+22,15,DIM,{al:'left',w:700,a});line(50,LY[i]+46,920,LY[i]+46,l[2],1.5,{a:a*.25,dash:[3,8]})});
  const E=[[P,S[0],1],[P,S[1],1],[S[0],R[0],2],[S[0],R[1],2],[S[1],R[1],2],[S[1],R[2],2],[S[1],R[3],2]];
  const stale=u>5.6,w1=[1.4,2.4],w2=[2.8,4.0];
  E.forEach((e,i)=>{const bad=i===6&&stale,pts=[[e[0][0],e[0][1]+26],[e[1][0],e[1][1]-26]];
    line(pts[0][0],pts[0][1],pts[1][0],pts[1][1],bad?RED:'rgba(147,160,181,.55)',2.5,{a:seg(u,.9+e[2]*.3,1.4+e[2]*.3),dash:bad?[6,6]:null});
    const wv=e[2]===1?w1:w2;let p=seg(u,wv[0],wv[1]);
    if(stale){const w3=e[2]===1?[6.0,6.8]:[6.8,8.0];p=seg(u,w3[0],w3[1]);if(bad&&p>0)p=Math.min(p,.62)}
    if(p>0&&(p<1||bad)){const q=along(pts,ease(p));circ(q[0],q[1],7,bad?RED:GOLD,{glow:bad?RED:GOLD})}});
  const lit=(t0)=>seg(u,t0,t0+.3);
  const dr=(n,w,col,lab,l,a)=>{rr(n[0]-w/2,n[1]-26,w,52,12,{fill:'rgba(8,16,30,.95)',stroke:mix('#2a3447',col,.45+.55*l),lw:3,a,glow:l>.5?col:null});txt(lab,n[0],n[1],19,INK,{w:900,a})};
  dr(P,150,GOLD,'商品',lit(1.1),seg(u,.8,1.2));S.forEach(n=>dr(n,150,TEAL,'サービス',lit(2.3),seg(u,1.5,1.9)));
  R.forEach((n,i)=>{const bad=i===3&&stale;if(bad&&u>7.4){const b=seg(u,7.4,7.9);rr(n[0]-65,n[1]-26,130,52,12,{stroke:RED,lw:3,dash:[6,6],a:b,glow:RED});txt('資源',n[0],n[1],19,RED,{w:900,a:b});txt('✕',n[0]+50,n[1]-34,28,RED,{w:900,a:b})}
    else dr(n,130,BLUE,'資源',lit(3.7),seg(u,2.3,2.7))});
  const A=[['商品の受注',GOLD,1.1],['サービスの受注',TEAL,2.3],['サービスの開通・設定',BLUE,3.7]];
  txt('層ごとに、API の規格がある',1095,170,17,GOLD,{w:900,a:seg(u,4.6,5.2)});
  A.forEach((r,i)=>{const a=seg(u,4.2+i*.4,4.8+i*.4),l=lit(r[2]);pvBox(950,LY[i]-30,290,60,r[0],r[1],a,{size:r[0].length>8?18:20,glow:l>.5&&u<6});txt('API',1232,LY[i]-18,14,r[1],{al:'right',w:900,a})});
  pill('分解の表',130,402,GOLD,{a:seg(u,5.2,5.8),size:17});if(stale)pill('古い',230,402,RED,{a:seg(u,5.8,6.3),size:17});
  if(u>7.2){const b=seg(u,7.2,7.7);check(P[0]+100,P[1],22,GREEN,b);txt('受注は通る',P[0]+125,P[1],18,GREEN,{al:'left',w:900,a:b})}
  pill('受注は通るのに、網では実現できない',640,610,RED,{a:seg(u,8.6,9.2),size:22});pvNote(1)},'cool');
cap(.5,5.2,'営業が売る商品と、網が実現する資源は、一対一ではない。商品はサービスを経て資源に割られる。');cap(5.5,10.6,'層ごとにAPIの規格がある。分解の表が古いと、受注は通るのに、実現できない。');ev(1.2,'tick');ev(2.8,'tick');ev(5.8,'no');ev(7.4,'no');

// ===== 4 書きこむ先：一部だけ書けた（見せ場）=====
scene(13,'書きこむ先は、いくつもある',TAGP,(u,d,t)=>{bgPlant(t);
  const T=[['加入者データベース','失敗したら、先へ進めない',GOLD],['ポリシー・課金','失敗したら再試行し、尽きたら戻す',TEAL],['メッセージの装置','音声やデータと切り分けて、再試行できる設計',BLUE],['eSIM の管理サーバー','回線の状態との組み合わせに注意',GREEN],['番号ポータビリティのデータベース','番号を持ちこむ・移す場合に必要',GOLD],['法人向けの回線管理基盤','網の反映と、見える状態をずらさない',TEAL],['回線管理の台帳','最後に更新する先。ずれは突合で直す',BLUE]];
  const RX=250,BX=330,BW=350,NX=712,Y=i=>205+i*66,ta=i=>1.2+i*.9,FAIL=4;
  const a0=seg(u,.3,.9);
  line(RX,Y(0),RX,Y(6),'rgba(147,160,181,.4)',3,{a:a0,dash:[3,9]});
  T.forEach((r,i)=>{const bad=i===FAIL&&u>5.2,notyet=i>FAIL&&u>5.4,al=a0*(notyet?.5:1);
    rr(BX,Y(i)-25,BW,50,10,{fill:'rgba(8,16,30,.95)',stroke:bad?RED:r[2],lw:3,a:al,glow:bad?RED:null});
    txt(r[0],BX+BW/2+14,Y(i)+1,r[0].length>12?18:22,INK,{w:900,a:al});
    const on=seg(u,ta(i)+.5,ta(i)+.8)*(i<FAIL?1:0);pvLamp(BX+22,Y(i),bad?1:on,bad?RED:r[2],al,10);
    if(i<FAIL)check(BX+BW-22,Y(i),16,GREEN,seg(u,ta(i)+.7,ta(i)+1.0));
    if(i===FAIL)txt('✕',BX+BW-22,Y(i),26,RED,{w:900,a:seg(u,5.0,5.3)});
    const na=i<=FAIL?seg(u,ta(i)+1,ta(i)+1.5):seg(u,6.6+(i-FAIL-1)*.7,7.1+(i-FAIL-1)*.7);
    txt(r[1],NX,Y(i)+1,19,r[2],{al:'left',w:700,a:na})});
  const cy=pvK(u,[[.4,440],[1.2,Y(0)],[2.1,Y(1)],[3,Y(2)],[3.9,Y(3)],[4.8,Y(4)]]),cx=pvK(u,[[.4,120],[1.2,RX]]);
  chip(cx,cy,48,{a:a0,on:u<5.1?1:0});
  if(u<1.2)txt('1本の回線',120,500,19,INK,{w:900,a:seg(u,.3,.8)});
  for(let i=0;i<=FAIL;i++){if(i<FAIL){const p=seg(u,ta(i)+.1,ta(i)+.5);if(p>0&&p<1)circ(RX+(BX-RX)*p,Y(i),6,T[i][2],{glow:T[i][2]})}else{const q=seg(u,ta(i)+.1,ta(i)+.5),r=seg(u,ta(i)+.5,ta(i)+.8);if(q>0&&r<1){const px=RX+(BX-RX)*(q<1?q:1-r*.6);circ(px,Y(i),6,RED,{glow:RED})}}}
  if(u>5.0)ring(cx,cy,34+seg(u,5,6)*10,RED,1-seg(u,5,6.4));
  const br=seg(u,5.6,6.2);if(br>0){line(BX-26,Y(0)-22,BX-26,Y(3)+22,GREEN,4,{a:br});line(BX-26,Y(0)-22,BX-16,Y(0)-22,GREEN,4,{a:br});line(BX-26,Y(3)+22,BX-16,Y(3)+22,GREEN,4,{a:br})}
  pill('一部だけ書けた状態',135,560,RED,{a:seg(u,5.8,6.4),size:19});
  if(u>5.8)arrow(180,540,BX-34,Y(3)+10,RED,{a:seg(u,6,6.6)*.7,lw:2.5,dash:[5,6]});
  pill('どの先が正で、どの先が写しか、あらかじめ決めておく',640,655,GOLD,{a:seg(u,10.8,11.6),size:20});pvNote(seg(u,.6,1.2))},'road');
cap(.5,5.6,'1本の回線のために、書く先はいくつもある。順に書いていくと、途中で失敗することがある。');cap(5.9,12.5,'先が増えるほど、一部だけ書けた状態が生まれる。先ごとに、失敗の考え方も違う。');for(let i=0;i<4;i++)ev(1.8+i*.9,'blip');ev(5,'no');ev(5.8,'thud');ev(10.8,'ok');

// ===== 5 順序：避けたい事故から決める =====
scene(12,'順序は、避けたい事故から決める',TAGP,(u,d,t)=>{bgPlant(t);
  const X0=350,XS=620,X1=1000,cur=X0+(X1-X0)*seg(u,.9,7.4);
  const Rw=[
    {y:176,t:'基本',s:'つながる前に、課金の準備',c:GREEN,cs:XS,bs:X0,bl:'課金の準備',bh:0},
    {y:342,t:'順序が逆',s:'課金の準備が、あとになる',c:RED,cs:X0,bs:XS,bl:'課金の準備',bh:0},
    {y:508,t:'課金が先に始まる',s:'使えない期間に、請求が立つ',c:RED,cs:XS,bs:X0,bl:'課金の開始',bh:1}];
  Rw.forEach((r,i)=>{const a=seg(u,.2+i*.3,.8+i*.3),y=r.y;
    txt(r.t,40,y+20,25,r.c,{al:'left',w:900,a});txt(r.s,40,y+54,16,INK,{al:'left',w:700,a});
    rr(X0,y+4,X1-X0,34,6,{stroke:'rgba(147,160,181,.25)',lw:1.5,a});rr(X0,y+48,X1-X0,34,6,{stroke:'rgba(147,160,181,.25)',lw:1.5,a});
    txt('つながる',X0-10,y+22,16,DIM,{al:'right',w:700,a});txt('課金',X0-10,y+66,16,DIM,{al:'right',w:700,a});
    pvClip(X0,cur);
    rr(r.cs,y+4,X1-r.cs,34,6,{fill:TEAL,a:.85});
    if(i===0){rr(r.bs,y+48,XS-r.bs,34,6,{fill:GREEN,a:.85});rr(XS,y+48,X1-XS,34,6,{fill:GREEN,a:.35})}else rr(r.bs,y+48,X1-r.bs,34,6,{fill:GREEN,a:.85});
    if(i===1)pvHatch(X0,y+4,XS-X0,34,RED);if(i===2)pvHatch(X0,y+48,XS-X0,34,RED);
    x.restore();
    const lab=(s,px,py,w)=>txt(s,px,py,17,'#06101c',{w:900,a:a*seg(cur,px-w/2+4,px+w/2)});
    lab('つながる',(XS+X1)/2,y+22,76);lab(r.bl,i===0?(X0+XS)/2:(XS+X1)/2,y+66,96);
    const ph=cur>r.cs?1:0,billOn=r.bh?(cur>r.bs?1:0):(cur>Math.max(r.cs,r.bs)?1:0);
    pvPhone(1110,y+44,a,ph,GREEN);pvDial(1200,y+44,32,u*3+i,billOn,a);txt('回線',1110,y+108,15,DIM,{w:700,a});txt('請求',1200,y+88,15,DIM,{w:700,a});
    if(billOn)pvCoinUp(1200,y+4,u+i,a);
    if(i===1&&ph&&cur<XS){pvCoinLeak(1200,y+88,u,a*.9);for(let k=0;k<3;k++){const p=((u*.8)+k/3)%1;circ(1130+p*40,y+44,4,TEAL,{a:a*(1-p),glow:TEAL})}}
    if(i===2&&!ph&&cur>X0+30&&cur<XS)pvEnv(1110,y-4,RED,a*seg(cur,X0+30,X0+80)*(1-seg(cur,XS-30,XS)))});
  if(u>.9&&u<7.6)line(cur,168,cur,640,GOLD,2,{a:.8,glow:GOLD});
  txt('課金なしの利用 → 収益の漏れ',X0,446,18,RED,{al:'left',w:900,a:seg(u,6.8,7.4)});
  txt('使えない期間の請求 → 苦情',X0,612,18,RED,{al:'left',w:900,a:seg(u,7.4,8)});
  pill('どちらを避けるかは、商品ごとに決める。順序と、課金を開始する契機に反映する',640,666,GOLD,{a:seg(u,9.4,10),size:18})},'tense');
cap(.5,6,'基本は、つながる前に、課金の準備ができていること。逆だと、課金なしの利用が生まれる。');cap(6.3,11.5,'課金が先に始まり、使えない期間に請求が立てば、苦情になる。避けるほうを、商品ごとに決める。');ev(.9,'tick');ev(6.8,'no');ev(7.4,'no');ev(9.4,'ok');

// ===== 6 途中で失敗したら：戻すか、進め切るか =====
scene(13,'途中で失敗したら、戻すか、進め切るか',TAGP,(u,d,t)=>{bgPlant(t);
  const NXf=k=>420+k*170,L=[225,375,525],a0=seg(u,.2,.8);
  L.forEach(y=>{line(NXf(0),y,NXf(3),y,'rgba(147,160,181,.4)',3,{a:a0,dash:[3,9]})});
  txt('手順',NXf(0)-6,L[0]-46,16,DIM,{al:'right',w:700,a:a0});
  const lab=[['全部を戻す','（補償処理）',GOLD],['進め切る','（再試行）',TEAL],['進め切れない原因','（例：番号の枯渇）',GOLD]];
  lab.forEach((l,i)=>{const a=seg(u,.2+i*.15,.8+i*.15);txt(l[0],40,L[i]-12,i===2?22:25,l[2],{al:'left',w:900,a});txt(l[1],40,L[i]+20,17,l[2],{al:'left',w:700,a})});
  const node=(k,y,st,a)=>{const c=st===1?GREEN:st===2?RED:DIM;circ(NXf(k),y,25,st===1?'#173a2a':'rgba(8,16,30,.95)',{a});circ(NXf(k),y,25,c,{stroke:1,lw:3,a,glow:st?c:null});if(st===2)txt('✕',NXf(k),y+1,26,RED,{w:900,a});else txt(String(k+1),NXf(k),y+1,22,c,{w:900,a})};
  const tok=(px,y,col,a=1)=>{circ(px,y,13,col,{glow:col,blur:22,a});circ(px,y,5,'#fff',{a})};
  {const t0=.6,y=L[0],p=pvK(u,[[t0,0],[t0+.7,1],[t0+1.4,2],[t0+2.2,2],[t0+2.9,1],[t0+3.6,0]]);
    node(0,y,u>=t0&&u<t0+3.6?1:0,a0);node(1,y,u>=t0+.7&&u<t0+2.9?1:0,a0);node(2,y,u>=t0+1.4&&u<t0+2.3?2:0,a0);node(3,y,0,a0);
    if(u>=t0+2.3&&u<t0+3.8)txt('↶ 取り消す',NXf(1),y+48,17,GOLD,{w:900,a:seg(u,t0+2.3,t0+2.7)*(1-seg(u,t0+3.4,t0+3.8))});
    tok(NXf(p),y,GOLD);txt('元の状態へ',NXf(3)+40,y,19,GOLD,{al:'left',w:900,a:seg(u,t0+3.7,t0+4.2)})}
  {const t0=4.9,y=L[1],p=pvK(u,[[t0,0],[t0+.7,1],[t0+1.4,2],[t0+2.0,1.7],[t0+2.5,2],[t0+3.1,3]]);
    node(0,y,u>=t0?1:0,a0);node(1,y,u>=t0+.7?1:0,a0);node(2,y,u>=t0+2.6?1:(u>=t0+1.4?2:0),a0);node(3,y,u>=t0+3.2?1:0,a0);
    if(u>=t0+1.9&&u<t0+2.9)txt('↻ もう一度',NXf(2),y+48,17,TEAL,{w:900,a:seg(u,t0+1.9,t0+2.2)*(1-seg(u,t0+2.6,t0+2.9))});
    tok(NXf(p),y,TEAL,.35+.65*seg(u,t0-.3,t0));const b=seg(u,t0+3.6,t0+4.2);txt('最後まで進む',NXf(3)+40,y-14,19,GREEN,{al:'left',w:900,a:b});
    txt('戻す手順が複雑で、',NXf(3)+40,y+12,16,TEAL,{al:'left',w:700,a:b});txt('進め切るほうが安全なら',NXf(3)+40,y+34,16,TEAL,{al:'left',w:700,a:b})}
  {const t0=9.0,y=L[2],p=pvK(u,[[t0,0],[t0+.6,1],[t0+1.1,1.9],[t0+1.35,1.5],[t0+1.8,1.9],[t0+2.05,1.5],[t0+2.5,1.9],[t0+2.75,1.5],[t0+3.3,1],[t0+3.9,0]]);
    const fails=[t0+1.1,t0+1.8,t0+2.5],fl=fails.some(f=>u>=f&&u<f+.45);
    node(0,y,u>=t0&&u<t0+3.9?1:0,a0);node(1,y,u>=t0+.6&&u<t0+3.3?1:0,a0);node(2,y,fl?2:0,a0);node(3,y,0,a0);
    line(NXf(2),y-46,NXf(2),y-25,RED,2.5,{a:a0,dash:[3,5]});rr(NXf(2)-30,y-92,60,46,8,{stroke:RED,lw:2.5,dash:[5,5],a:a0});txt('番号',NXf(2),y-69,18,RED,{w:900,a:a0});
    fails.forEach((f,k)=>{circ(NXf(2)-24+k*24,y+46,7,RED,{a:seg(u,f,f+.2)})});
    tok(NXf(p),y,RED,.35+.65*seg(u,t0-.3,t0));const b=seg(u,t0+3.4,t0+4);txt('再試行しても通らない',NXf(3)+40,y-12,17,RED,{al:'left',w:700,a:b});txt('→ 戻すほうに倒す',NXf(3)+40,y+16,20,GOLD,{al:'left',w:900,a:b})}
  pill('どちらにするかは、手順ごとに、先に決めておく',640,640,GREEN,{a:seg(u,12.2,12.8),size:20});pvNote(1,'図・回数は説明用のイメージ')},'cool');
cap(.5,4.6,'失敗したときの方針は2つ。全部を戻す補償処理か、進め切る再試行だ。');cap(4.9,8.8,'戻す手順が複雑で、進め切るほうが安全なら、もう一度やって、最後まで進める。');cap(9.1,12.9,'進め切れない原因、たとえば番号の枯渇なら、戻すほうに倒す。');ev(2.2,'no');ev(3.6,'dn');ev(6.4,'no');ev(7.4,'up');ev(7.9,'ok');ev(10.1,'no');ev(10.8,'no');ev(11.5,'no');ev(12.4,'tick');

// ===== 7 冪等（へえの一点）=====
scene(12,'どちらの方針でも、操作は冪等に',TAGP,(u,d,t)=>{bgPlant(t);
  const P=[[40,'要求に番号がない',RED],[660,'要求に番号をつける',GREEN]],LY=340;
  P.forEach((p,i)=>{const px=p[0],a=out(seg(u,.3+i*.3,.9+i*.3));card(px,170,580,430,p[2],a,0);txt(p[1],px+290,206,25,p[2],{w:900,a});
    line(px+146,LY,px+434,LY,'rgba(147,160,181,.35)',2,{a,dash:[3,8]});line(px+146,LY+34,px+434,LY+34,'rgba(147,160,181,.2)',2,{a,dash:[3,8]});pvBox(px+22,LY-40,120,80,'依頼側',TEAL,a,{size:20});pvBox(px+438,LY-40,120,80,'書きこむ先',GOLD,a,{size:19});
    const lb=i?'No.1':'要求',send=(t0,t1)=>{const q=seg(u,t0,t1);if(q>0&&q<1)packet([[px+146,LY],[px+434,LY]],q,lb,TEAL,{size:19})};
    send(1.0,2.2);send(4.0,5.0);
    const rp=seg(u,2.7,5.9);if(rp>0&&rp<1)packet([[px+434,LY+34],[px+146,LY+34]],rp,'完了',GREEN,{size:18});
    const wt=seg(u,2.7,3.8);if(wt>0&&u<4.0)pvClock(px+82,LY-84,22,u,GOLD,wt*(1-seg(u,3.7,4.0)));
    if(u>3.6&&u<5.4)pill('応答が遅れて、再送',px+290,LY-90,GOLD,{a:seg(u,3.6,4.1)*(1-seg(u,5.0,5.4)),size:16});
    const w1=seg(u,2.2,2.6),w2=seg(u,5.0,5.4);
    coins(px+498,LY+150,w1>0?1:0,GOLD,1);
    if(i===0){if(w2>0){x.save();x.beginPath();x.ellipse(px+498,LY+141,24,9,0,0,7);x.fillStyle='rgba(8,16,30,.95)';x.fill();x.strokeStyle=RED;x.lineWidth=2.5;x.shadowColor=RED;x.shadowBlur=10;x.stroke();x.restore()}}
    else{const bd=seg(u,2.3,2.7),ok=u>5;rr(px+438,LY-112,120,44,8,{fill:'rgba(8,16,30,.95)',stroke:ok?GREEN:GOLD,lw:2.5,a:bd,glow:ok&&u<6.5?GREEN:null});txt('No.1',px+498,LY-90,19,ok?GREEN:GOLD,{w:900,a:bd});
      if(u>=5.0&&u<6.3){const q=seg(u,5.0,6.3),bx=px+380-q*30,by=LY-18-q*64;txt('✕',px+430,LY,34,RED,{w:900,a:1-seg(u,5.6,6.3)});x.save();x.globalAlpha=1-q;x.translate(bx,by);x.rotate(q*2.2);rr(-26,-15,52,30,5,{fill:'#1c2431',stroke:RED,lw:2.5});txt('No.1',0,1,15,RED,{w:900});x.restore()}}
    txt('書いた回数',px+498,LY+86,15,DIM,{w:700,a:seg(u,2.6,3)});
    const two=i===0&&u>5.3;big((two?2:1)+'回',px+498,LY+198,38,two?RED:GREEN,seg(u,2.6,3));
    const e=seg(u,6.4,7);if(i===0){txt('二度目と新しい要求を、',px+290,LY+130,18,RED,{w:900,a:e});txt('区別できない',px+290,LY+158,18,RED,{w:900,a:e});txt('二重に書く・二重に課金',px+290,LY+206,20,RED,{w:900,a:seg(u,7.2,7.8)})}
    else{txt('同じ番号は、捨てる',px+290,LY+130,20,GREEN,{w:900,a:e});txt('二度受けても、結果が同じ',px+290,LY+166,18,GREEN,{w:900,a:seg(u,6.8,7.4)})}});
  pill('再試行の仕組みを足す前に、要求の番号と、重複の捨て方を決める',640,650,GOLD,{a:seg(u,9.2,9.8),size:20});txt('番号は説明用の例',1244,700,14,DIM,{al:'right',w:700})},'tense');
cap(.5,5.6,'どちらの方針でも、操作は冪等に。同じ要求を二度受けても、結果が同じになるようにする。');cap(5.9,11.5,'番号がなければ、二度目と新しい要求を区別できない。二重に書き、二重に課金する事故になる。');ev(1.0,'whoosh');ev(4.0,'whoosh');ev(2.2,'tick');ev(5.1,'no');ev(5.2,'thud');ev(9.2,'ok');

// ===== 8 大量の処理：流量を絞る =====
scene(9,'一括開通は、流量を絞る',TAGP,(u,d,t)=>{bgPlant(t);
  const a0=seg(u,.2,.7);
  txt('加入者データベースへの書きこみ',330,200,21,GOLD,{w:900,a:a0});txt('夜間と定時の処理を、ずらす',950,200,21,TEAL,{w:900,a:a0});
  const TX=270,TW=120,TY=330,TH=230,capL=.58,capY=TY+TH-TH*capL;
  const lvl=u<3.4?Math.min(1.12,Math.max(0,(u-.5)*.42)):(u<4.2?1.12-.78*seg(u,3.4,4.2):.34+Math.sin(u*2.2)*.03+.04*seg(u,4.2,5));
  const over=lvl>capL,fc=over?RED:GREEN,lh=Math.min(lvl,1)*TH;
  rr(TX,TY+TH-lh,TW,lh,6,{fill:fc,a:.55*a0});rr(TX,TY,TW,TH,8,{stroke:INK,lw:3,a:a0});
  line(TX-30,capY,TX+TW+30,capY,GOLD,2.5,{a:a0,dash:[8,6]});txt('上限',TX-36,capY-8,18,GOLD,{al:'right',w:900,a:a0});txt('（書きこみ性能）',TX-36,capY+14,14,GOLD,{al:'right',w:700,a:a0});
  const open=u<3.4?1:1-.75*seg(u,3.4,4.0);
  x.save();x.globalAlpha=a0;x.fillStyle='rgba(147,160,181,.18)';x.strokeStyle=DIM;x.lineWidth=3;x.beginPath();x.moveTo(TX-30,250);x.lineTo(TX+TW+30,250);x.lineTo(TX+TW/2+14,296);x.lineTo(TX+TW/2-14,296);x.closePath();x.fill();x.stroke();x.restore();
  const gw=8+open*20;if(u>3.4){const b=seg(u,3.4,3.9);line(TX+TW/2-34,300,TX+TW/2-gw/2-4,300,GOLD,6,{a:b});line(TX+TW/2+34,300,TX+TW/2+gw/2+4,300,GOLD,6,{a:b})}
  const n=u<3.4?9:3;for(let i=0;i<n;i++){const sp=u<3.4?1.5:.9,p=((u*sp)+i/n)%1,py=300+p*(TY+TH-lh-300);if(u>.5&&py<TY+TH-lh)circ(TX+TW/2+Math.sin(i*5)*(2+open*8),py,5,GOLD,{a:a0,glow:GOLD,blur:8})}
  for(let i=0;i<8;i++){const p=((u*.8)+i/8)%1;txt('回線',TX+TW/2+(rnd(i)-.5)*70,215+p*30,13,DIM,{w:700,a:a0*(1-p)*(u<3.4||i<3?1:.4)})}
  if(over&&u<3.6)pill('あふれる',TX+TW/2,610,RED,{a:seg(u,2.4,2.9),size:21});
  if(u>=4.2)pill('上限の下で、流す',TX+TW/2,610,GREEN,{a:seg(u,4.2,4.8),size:21});
  if(over&&u<3.4)for(let k=0;k<6;k++){const p=((u*1.4)+k/6)%1;circ(TX+(k%2?TW+4:-4)+(k%2?1:-1)*p*30,capY-6+p*70,4,RED,{a:(1-p)*.9})}
  const AX0=690,AX1=1230;line(AX0,500,AX1,500,DIM,2,{a:a0});arrow(AX1-20,500,AX1,500,DIM,{a:a0,lw:2});txt('時間',AX1,528,16,DIM,{al:'right',w:700,a:a0});
  const tx0=780,tw=170,gw2=220,gx=pvK(u,[[0,700],[4.6,700],[6.4,1000]]);
  rr(tx0,300,tw,50,8,{fill:TEAL,a:.85*a0});rr(gx,390,gw2,50,8,{fill:GOLD,a:.9*a0});
  const ox=Math.max(tx0,gx),ox1=Math.min(tx0+tw,gx+gw2);if(ox1>ox&&u>1.2){pvHatch(ox,294,ox1-ox,152,RED,seg(u,1.2,1.8)*.55);txt('ぶつかる',(ox+ox1)/2,470,19,RED,{w:900,a:seg(u,1.4,2)*(1-seg(u,5.2,6))})}
  txt('網の定時処理',tx0+tw/2,326,18,'#06101c',{w:900,a:a0});txt('夜間の一括処理',gx+gw2/2,416,18,'#06101c',{w:900,a:a0});
  if(u>6.5)pill('ぶつからない時間帯',960,590,GREEN,{a:seg(u,6.5,7.1),size:19});
  pvNote(1)},'cool');
cap(.4,4.4,'一括開通では、流量を絞る。上限は、加入者データベースの書きこみ性能だ。');cap(4.7,8.6,'夜間の一括処理と、網の定時処理がぶつかる時間帯は、避ける。');ev(1.4,'no');ev(2.4,'alarm');ev(3.6,'press');ev(4.4,'ok');ev(6.8,'ok');

// ===== 9 突きあわせ =====
scene(11,'台帳と網を、突きあわせる',TAGP,(u,d,t)=>{bgPlant(t);
  const CX1=410,CX2=870,W=220,y0=215,rh=44,N=8,only1=2,only2=5;
  const sc=seg(u,1.6,6.2)*N,fix=seg(u,7.2,8.4);
  txt('回線管理の台帳',CX1,190,21,BLUE,{w:900,a:seg(u,.3,.9)});txt('網',CX2,190,21,GOLD,{w:900,a:seg(u,.3,.9)});
  for(let i=0;i<N;i++){const y=y0+i*rh,a=seg(u,.5+i*.08,1.1+i*.08),done=i<sc,fx=i===only1||i===only2,miss1=i===only2,miss2=i===only1;
    const side=(cx,miss,col,mine)=>{if(!miss){rr(cx-W/2,y,W,36,8,{fill:'rgba(8,16,30,.95)',stroke:(mine&&done)?(fix>0?GREEN:RED):col,lw:2.5,a,glow:(mine&&done&&!fix)?RED:null,blur:12});txt('回線',cx,y+18,16,INK,{w:700,a})}
      else{rr(cx-W/2,y,W,36,8,{stroke:fix>0?GREEN:DIM,lw:fix>0?2.5:1.5,a:a*(fix>0?fix:.6),fill:fix>0?'rgba(8,16,30,.95)':null,dash:fix>0?null:[5,6]});if(fix>0)txt('回線',cx,y+18,16,INK,{w:700,a:fix})}};
    side(CX1,miss1,BLUE,i===only1);side(CX2,miss2,GOLD,i===only2);
    if(done&&!fx)line(CX1+W/2,y+18,CX2-W/2,y+18,GREEN,2.5,{a:.8});
    if(done&&fx&&!fix)txt('✕',640,y+18,24,RED,{w:900});
    if(fx&&fix>0)line(CX1+W/2,y+18,CX2-W/2,y+18,GREEN,2.5,{a:fix*.8})}
  if(u>1.6&&u<6.8)line(150,y0+Math.min(sc,N)*rh,1130,y0+Math.min(sc,N)*rh,GOLD,2,{a:.7,glow:GOLD});
  const l1=seg(u,3.6,4.2)*(1-seg(u,7.2,7.8)),l2=seg(u,5.2,5.8)*(1-seg(u,7.2,7.8));
  txt('台帳にだけある回線',CX1-W/2-14,y0+only1*rh+10,17,RED,{al:'right',w:900,a:l1});txt('→ 苦情',CX1-W/2-14,y0+only1*rh+32,17,RED,{al:'right',w:900,a:l1});
  txt('網にだけある回線',CX2+W/2+14,y0+only2*rh+10,17,RED,{al:'left',w:900,a:l2});txt('→ 収益の漏れ',CX2+W/2+14,y0+only2*rh+32,17,RED,{al:'left',w:900,a:l2});
  const lg=seg(u,8.2,9),bx=1100,by=520;rr(bx-40,by-36,80,72,8,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:2.5,a:lg});[0,1,2].forEach(k=>line(bx-26,by-18+k*16,bx-26+52*seg(u,8.4+k*.35,8.8+k*.35),by-18+k*16,GOLD,3,{a:lg}));txt('直した記録',bx,by+58,18,INK,{w:900,a:lg});
  if(fix>0)txt('差分を直す',640,598,22,GREEN,{w:900,a:seg(u,7.2,7.8)});
  pill('差分を直す手順と、直した記録を残す',640,650,GREEN,{a:seg(u,9.4,10),size:20});pvNote(1)},'cool');
cap(.5,6.4,'台帳と網を、定期的に突きあわせる。台帳にだけある回線は苦情、網にだけある回線は収益の漏れ。');cap(6.7,10.6,'差分を直す。直した記録も、残しておく。');ev(1.6,'tick');ev(3.6,'no');ev(5.2,'no');ev(7.4,'ok');ev(9.0,'tick');

// ===== 10 受付と完了を分けて返す =====
scene(12,'受付と、完了を分けて返す',TAGP,(u,d,t)=>{bgPlant(t);
  const Lz=[[168,'受付の時点で「できました」',RED,.4],[388,'受付と完了を分ける',GREEN,5.4]];
  Lz.forEach((l,i)=>{const yb=l[0],a=seg(u,l[3]-.2,l[3]+.4),t0=l[3]+.2;card(40,yb,1200,205,l[2],a,0);txt(l[1],70,yb+30,23,l[2],{al:'left',w:900,a});
    const ph=(on,col)=>pvPhone(120,yb+118,a,on,col);
    pvBox(500,yb+86,190,64,'顧客向けの API',GOLD,a,{size:17});pvBox(960,yb+86,150,64,'網',BLUE,a,{size:22});
    const bar=p=>{rr(960,yb+160,150,12,6,{fill:'#253044',a});rr(960,yb+160,150*p,12,6,{fill:BLUE,a})};
    const g=(t1,t2,pts,lab,col)=>{const q=seg(u,t1,t2);if(q>0&&q<1)packet(pts,q,lab,col,{size:15})};
    g(t0+.2,t0+1.2,[[160,yb+104],[496,yb+104]],'依頼',TEAL);
    g(t0+1.4,t0+2.4,[[694,yb+104],[956,yb+104]],'設定の依頼',GOLD);
    txt('反映中',1035,yb+186,14,BLUE,{w:700,a:seg(u,t0+2,t0+2.5)*a});
    if(i===0){g(t0+1.4,t0+2.4,[[496,yb+140],[160,yb+140]],'できました',RED);
      bar(seg(u,t0+1.9,t0+5.4)*.9);ph(u>t0+2.4?1:0,GREEN);if(u>t0+2.4)check(120,yb+118,22,GREEN,seg(u,t0+2.4,t0+2.8));
      g(t0+2.8,t0+3.8,[[160,yb+160],[955,yb+160]],'使う',TEAL);
      if(u>t0+3.8)txt('✕',958,yb+160,30,RED,{w:900,a:seg(u,t0+3.8,t0+4.1)});
      [0,1,2].forEach(k=>{const b=seg(u,t0+4.0+k*.3,t0+4.4+k*.3);if(b>0)pvEnv(250+k*52,yb+72,RED,b)});
      txt('→ 問い合わせが増える',250,yb+108,17,RED,{al:'left',w:900,a:seg(u,t0+4.8,t0+5.3)})}
    else{g(t0+1.4,t0+2.4,[[496,yb+140],[160,yb+140]],'受け付けました',GREEN);
      bar(seg(u,t0+1.9,t0+4.3));const done=u>t0+4.3;ph(done?1:0,GREEN);if(!done&&u>t0+2.4)pvClock(120,yb+118,20,u,GOLD,seg(u,t0+2.4,t0+2.8));if(done)check(120,yb+118,22,GREEN,seg(u,t0+4.3,t0+4.6));
      g(t0+2.6,t0+3.2,[[160,yb+160],[496,yb+160]],'照会',TEAL);g(t0+3.2,t0+3.8,[[496,yb+178],[160,yb+178]],'反映中',BLUE);
      g(t0+4.2,t0+5.4,[[955,yb+140],[694,yb+140],[496,yb+140],[160,yb+140]],'完了の通知',GREEN)}});
  txt('完了は、通知か、状態の照会で伝える',640,640,21,GREEN,{w:900,a:seg(u,10.4,11)});pvNote(1,'図・時間は説明用のイメージ')},'road');
cap(.4,5.2,'受付の時点で「できました」と返すと、顧客は使い始めて、つまずく。問い合わせが増える。');cap(5.6,11.6,'受付と完了を分けて返す。完了は、通知か、状態の照会で伝える。');ev(1.0,'whoosh');ev(2.6,'no');ev(4.8,'no');ev(6.6,'whoosh');ev(8.6,'tick');ev(10.6,'ok');

// ===== 11 しめ =====
scene(14,'',TAGP,(u,d,t)=>{endcard(u,t,'順序を決め、失敗を決め、突きあわせる。','プロビジョニング：受注から網の設定まで')},'bright');
cap(.8,6.5,'順序を決め、失敗の扱いを決め、台帳と網を突きあわせる。それが、プロビジョニングの設計だ。');ev(2,'big');
