const TAGP=['PROVISIONING',BLUE];
function pvBox(px,py,w,h,label,col,a=1,o={}){rr(px,py,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:col,lw:o.lw||3,a,glow:o.glow?col:null,dash:o.dash});txt(label,px+w/2,py+h/2-(o.sub?10:0),o.size||19,o.tc||INK,{w:900,a});if(o.sub)txt(o.sub,px+w/2,py+h/2+16,o.ss||13,DIM,{w:700,a})}
function pvHatch(px,py,w,h,col,a=1){x.save();x.globalAlpha*=a;x.beginPath();x.rect(px,py,w,h);x.clip();x.strokeStyle=col;x.lineWidth=2;for(let i=-h;i<w;i+=10){x.beginPath();x.moveTo(px+i,py+h);x.lineTo(px+i+h,py);x.stroke()}x.restore();rr(px,py,w,h,3,{stroke:col,lw:2,a})}
function pvClip(x0,x1){x.save();x.beginPath();x.rect(x0,0,Math.max(0,x1-x0),H);x.clip()}
function pvNote(a=1){txt('数や形は説明用のイメージ',1244,700,14,DIM,{al:'right',w:700,a})}

scene(6,'',TAGP,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);chip(640,430,70,{a:a});const T=7;for(let i=0;i<T;i++){const px=250+i*130,b=seg(u,1.2+i*.2,1.8+i*.2);line(640,465,px,560,BLUE,2,{a:b*.6});rr(px-34,556,68,44,8,{fill:'rgba(8,16,30,.95)',stroke:[GOLD,TEAL,BLUE,GREEN,GOLD,TEAL,BLUE][i],lw:2.5,a:b})}title('プロビジョニング','受注から網の設定まで、順序と失敗の設計',a,{y:190,size:80})},'deep');
cap(1,5.6,'1本の回線が開くまでには、たくさんの場所への書きこみがある。その順序と、失敗の設計の話だ。');ev(.6,'ding');

scene(12,'受注から、課金の開始まで',TAGP,(u,d,t)=>{bgPlant(t);
  const S=[['受注','',GOLD],['分解',['商品をサービスへ、','サービスを資源へ割る'],TEAL],['各システムへの設定','',BLUE],['確認','',GREEN],['課金の開始','',GOLD]];
  const br=seg(u,.4,1);line(50,200,1230,200,BLUE,3,{a:br});line(50,200,50,216,BLUE,3,{a:br});line(1230,200,1230,216,BLUE,3,{a:br});txt('プロビジョニング ＝ 網や各システムに、回線の設定を書きこむ作業',640,170,21,BLUE,{w:900,a:br});
  S.forEach((s,i)=>{const a=out(seg(u,1+i*1.2,1.7+i*1.2)),px=50+i*242;card(px,260,222,200,s[2],a,i===Math.min(4,Math.floor((u-1)/1.2)));txt(String(i+1),px+26,292,24,s[2],{w:900,a});txt(s[0],px+111,350,s[0].length>6?19:26,INK,{w:900,a});if(s[1]){txt(s[1][0],px+111,394,15,s[2],{w:700,a});txt(s[1][1],px+111,418,15,s[2],{w:700,a})}if(i<4)arrow(px+226,360,px+238,360,DIM,{a,lw:3,h:9})});
  if(u>1.6&&u<8){const q=along([[50,500],[1230,500]],seg(u,1.6,8));circ(q[0],q[1],8,GOLD,{glow:GOLD});line(50,500,q[0],500,GOLD,3,{a:.5})}
  pill('1件の回線が、左から右へ、順に進む',640,590,GOLD,{a:seg(u,8.6,9.2),size:19})},'road');
cap(.5,6.4,'プロビジョニングとは、網や各システムに、回線の設定を書きこむ作業。流れは5つに分かれる。');cap(6.7,11.5,'受注、分解、各システムへの設定、確認、課金の開始。分解は、商品をサービスへ、サービスを資源へ割る作業だ。');for(let i=0;i<5;i++)ev(1+i*1.2,'tick');

scene(12,'商品と資源は、一対一ではない',TAGP,(u,d,t)=>{bgPlant(t);
  const L=[[130,'商品',['営業が売るもの'],GOLD],[270,'サービス','',TEAL],[410,'資源',['網が実現するもの'],BLUE]];
  L.forEach((l,i)=>{const a=seg(u,.3+i*.3,.9+i*.3);txt(l[1],70,l[0]-8,24,l[3],{al:'left',w:900,a});if(l[2])txt(l[2][0],70,l[0]+20,14,DIM,{al:'left',w:700,a});line(60,l[0]+48,830,l[0]+48,l[3],1.5,{a:a*.3,dash:[3,8]})});
  const N0=[[510,130]],N1=[[350,270],[670,270]],N2=[[270,410],[430,410],[590,410],[750,410]];
  const draw=(n,col,a,w)=>pvBox(n[0]-w/2,n[1]-26,w,52,'',col,a);
  const E=[[N0[0],N1[0],1.6],[N0[0],N1[1],1.8],[N1[0],N2[0],2.6],[N1[0],N2[1],2.8],[N1[1],N2[1],3],[N1[1],N2[2],3.2],[N1[1],N2[3],3.4]];
  E.forEach(e=>{const p=seg(u,e[2],e[2]+.6);if(p>0)path([[e[0][0],e[0][1]+26],[e[1][0],e[1][1]-26]],p,DIM,2.5,{a:.9})});
  N0.forEach(n=>{const a=seg(u,1,1.6);draw(n,GOLD,a,150);txt('商品',n[0],n[1],18,INK,{w:900,a})});N1.forEach((n,i)=>{const a=seg(u,2,2.6);draw(n,TEAL,a,150);txt('サービス',n[0],n[1],18,INK,{w:900,a})});N2.forEach((n,i)=>{const a=seg(u,3,3.6);draw(n,BLUE,a,130);txt('資源',n[0],n[1],18,INK,{w:900,a})});
  const R=[['商品の受注',GOLD],['サービスの受注',TEAL],['サービスの開通・設定',BLUE]];txt('別の層ごとに、API の規格がある',1000,130,17,GOLD,{w:900,a:seg(u,4.8,5.4)});
  R.forEach((r,i)=>{const a=seg(u,5.2+i*.6,5.8+i*.6);pvBox(830,170+i*80,340,60,r[0],r[1],a,{size:19});txt('API',1210,200+i*80,15,r[1],{w:900,a})});
  const bad=seg(u,8,8.6);if(bad>0){pill('分解の表が古いままだと、受注は通るのに、網では実現できない',640,590,RED,{a:bad,size:19})}pvNote(1)},'cool');
cap(.5,6.4,'営業が売る商品と、網が実現する資源は、一対一ではない。商品は、サービスを経て、資源に割られる。');cap(6.7,11.5,'受注と開通は、別の層で扱い、層ごとにAPIの規格がある。分解の表が古いと、受注は通るのに実現できない。');ev(1.6,'tick');ev(3,'tick');ev(8,'no');

scene(15,'書きこむ先は、いくつもある',TAGP,(u,d,t)=>{bgPlant(t);
  const T=[['加入者データベース','失敗したら、先へ進めない',GOLD],['ポリシー・課金','失敗したら再試行し、尽きたら戻す',TEAL],['メッセージの装置','音声やデータと切り分けて、再試行できる設計',BLUE],['eSIM の管理サーバー','回線の状態との組み合わせに注意',GREEN],['番号ポータビリティのデータベース','番号を持ちこむ・移す場合に必要',GOLD],['法人向けの回線管理基盤','網の反映と、見える状態をずらさない',TEAL],['回線管理の台帳','最後に更新する先。ずれは突合で直す',BLUE]];
  const a0=seg(u,.3,.9);chip(120,360,64,{a:a0});txt('1本の回線',120,420,20,INK,{w:900,a:a0});
  T.forEach((r,i)=>{const y=106+i*72,b=seg(u,1+i*.5,1.6+i*.5),lastc=i===4&&u>4.4&&u<9.6;line(165,360,340,y+27,r[2],2,{a:b*.5});const wr=seg(u,1.8+i*.5,2.6+i*.5);rr(340,y,300,54,10,{fill:'rgba(8,16,30,.95)',stroke:lastc?RED:r[2],lw:3,a:b,glow:lastc?RED:null});txt(r[0],490,y+27,r[0].length>12?15:18,INK,{w:900,a:b});
    if(b>0&&wr<1&&wr>0){const q=along([[165,360],[340,y+27]],wr);circ(q[0],q[1],6,r[2],{glow:r[2]})}
    if(wr>=1&&i!==4)check(650,y+27,18,GREEN,seg(u,2.4+i*.5,2.8+i*.5));
    const n=seg(u,9+i*.5,9.6+i*.5);txt(r[1],684,y+27,16,r[2],{al:'left',w:700,a:n})});
  if(u>4.4){const f=seg(u,4.4,4.9);txt('✕',650,106+4*72+27,30,RED,{w:900,a:f});pill('一部だけ書けた状態',130,230,RED,{a:seg(u,5.2,5.8)*(1-seg(u,8.6,9.2)),size:18})}
  pill('どの先が正で、どの先が写しか、あらかじめ決めておく',640,640,GOLD,{a:seg(u,13,13.6),size:18});pvNote(1)},'road');
cap(.5,7,'1本の回線のために、書く先はいくつもある。先が増えるほど、一部だけ書けた状態が生まれる。');cap(7.3,14.5,'先ごとに、失敗したときの考え方が違う。どの先が正で、どれが写しかを、決めておく。');for(let i=0;i<7;i++)ev(1.8+i*.5,'blip');ev(4.4,'no');

scene(13,'順序は、避けたい事故から決める',TAGP,(u,d,t)=>{bgPlant(t);
  const X0=360,XS=600,X1=1210,cur=X0+(X1-X0)*seg(u,.8,7);
  const Ls=[[110,'基本','つながる前に、課金の準備'],[290,'順序が逆','課金の準備が、あとになる'],[470,'課金が先に始まる','使えない期間に、請求が立つ']];
  Ls.forEach((l,i)=>{const a=seg(u,.2+i*.3,.8+i*.3);txt(l[1],50,l[0]+20,23,[GREEN,RED,RED][i],{al:'left',w:900,a});txt(l[2],50,l[0]+52,15,INK,{al:'left',w:700,a});txt('回線',X0-10,l[0]+14,14,DIM,{al:'right',w:700,a});txt('課金',X0-10,l[0]+50,14,DIM,{al:'right',w:700,a})});
  pvClip(X0,cur);
  rr(XS,110,X1-XS,28,4,{fill:TEAL,a:.85});rr(X0,146,X1-X0,28,4,{fill:GREEN,a:.4});rr(X0,146,XS-X0,28,4,{fill:GREEN,a:.85});
  rr(X0,290,X1-X0,28,4,{fill:TEAL,a:.85});rr(XS,326,X1-XS,28,4,{fill:GREEN,a:.85});pvHatch(X0,290,XS-X0,28,RED);
  rr(XS,470,X1-XS,28,4,{fill:TEAL,a:.85});rr(X0,506,X1-X0,28,4,{fill:GREEN,a:.85});pvHatch(X0,506,XS-X0,28,RED);
  x.restore();
  txt('課金の準備',(X0+XS)/2,160,13,INK,{w:900,a:seg(u,2,2.6)});txt('つながる',(XS+X1)/2,124,13,INK,{w:900,a:seg(u,3.6,4.2)});txt('つながる',(XS+X1)/2,484,13,INK,{w:900,a:seg(u,3.6,4.2)});txt('課金の準備',(XS+X1)/2,340,13,INK,{w:900,a:seg(u,3.6,4.2)});txt('課金の開始',(XS+X1)/2,520,13,INK,{w:900,a:seg(u,3.6,4.2)});
  txt('課金なしの利用 → 収益の漏れ',X0,380,17,RED,{al:'left',w:900,a:seg(u,7.4,8)});txt('使えない期間の請求 → 苦情',X0,562,17,RED,{al:'left',w:900,a:seg(u,8.6,9.2)});
  if(u>.8&&u<7.2)line(cur,90,cur,550,GOLD,2,{a:.8,glow:GOLD});
  pill('どちらを避けるかは、商品ごとに決める。順序と、課金を開始する契機に反映する',640,640,GOLD,{a:seg(u,10.4,11),size:18})},'tense');
cap(.5,6,'基本は、つながる前に、課金の準備ができていること。順序が逆だと、課金なしの利用が生まれる。');cap(6.3,12.5,'逆に、課金が先に始まって、使えない期間に請求が立てば、苦情になる。避けたいほうを、商品ごとに決める。');ev(.8,'tick');ev(7.4,'no');ev(8.6,'no');ev(10.4,'ok');

scene(15,'途中で失敗したら、戻すか、進め切るか',TAGP,(u,d,t)=>{bgPlant(t);
  const R=[[120,'全部を戻す','（補償処理）',GOLD],[290,'進め切る','（再試行）',TEAL]];
  R.forEach((r,i)=>{const a=seg(u,.3+i*.4,.9+i*.4);txt(r[1],40,r[0]+22,24,r[3],{al:'left',w:900,a});txt(r[2],40,r[0]+52,17,r[3],{al:'left',w:700,a})});
  const bx=k=>330+k*225;
  for(let i=0;i<2;i++){const t0=i?6.4:1.2,y=R[i][0];for(let k=0;k<4;k++){const a=seg(u,.3+k*.2,.9+k*.2);let col=DIM;
      if(k<2&&u>t0+k*.8)col=GREEN;if(k===2&&u>t0+2)col=RED;
      if(i===0&&k<2&&u>t0+3.2+(1-k)*.9)col=DIM;
      if(i===1&&k===2&&u>t0+3.6)col=GREEN;if(i===1&&k===3&&u>t0+4.6)col=GREEN;
      pvBox(bx(k),y,180,74,'手順 '+(k+1),col,a);if(k<3)arrow(bx(k)+184,y+37,bx(k+1)-4,y+37,DIM,{a,lw:3,h:9})}
    if(u>t0+2)txt('✕',bx(2)+90,y-14,26,RED,{w:900,a:seg(u,t0+2,t0+2.4)});
    if(i===0)for(const k of [1,0]){const b=seg(u,t0+2.8+(1-k)*.9,t0+3.4+(1-k)*.9);txt('↶ 取り消す',bx(k)+90,y+96,15,GOLD,{w:900,a:b})}
    if(i===1){txt('↻ もう一度',bx(2)+90,y+96,15,TEAL,{w:900,a:seg(u,t0+2.4,t0+2.8)*(1-seg(u,t0+3.8,t0+4.2))});txt('最後まで進む',bx(3)+90,y+96,15,GREEN,{w:900,a:seg(u,t0+4.6,t0+5.2)})}}
  const C=[['戻す手順が複雑で、進め切るほうが安全なら','→ 再試行',TEAL,11.4],['進め切れない原因（例：番号の枯渇）なら','→ 戻す',GOLD,12.6]];C.forEach((c,i)=>{const a=seg(u,c[3],c[3]+.6);card(60+i*600,430,560,110,c[2],a,0);txt(c[0],340+i*600,468,18,INK,{w:900,a});txt(c[1],340+i*600,508,26,c[2],{w:900,a})});
  pill('どちらにするかは、手順ごとに、先に決めておく',640,610,GREEN,{a:seg(u,12.4,13),size:19})},'cool');
cap(.5,6.5,'失敗したときの方針は2つ。全部を戻す補償処理か、進め切る再試行だ。手順ごとに決めておく。');cap(6.8,14.5,'戻す手順が複雑で、進め切るほうが安全なら再試行。番号の枯渇のように進め切れない原因なら、戻すほうに倒す。');ev(3.2,'no');ev(8.4,'no');ev(11.4,'tick');ev(12.6,'tick');

scene(11,'どちらの方針でも、操作は冪等に',TAGP,(u,d,t)=>{bgPlant(t);
  const P=[[40,'要求に番号がない',RED],[660,'要求に番号をつける',GREEN]];
  P.forEach((p,i)=>{const a=out(seg(u,.3+i*.3,.9+i*.3));card(p[0],100,580,430,p[2],a,0);txt(p[1],p[0]+290,138,24,p[2],{w:900,a});pvBox(p[0]+30,250,130,70,'依頼側',TEAL,a,{size:17});pvBox(p[0]+420,250,130,70,'書きこむ先',GOLD,a,{size:17});
    const send=(t0,lab)=>{const q=seg(u,t0,t0+1.6);if(q>0&&q<1)packet([[p[0]+165,285],[p[0]+415,285]],q,lab,TEAL,{size:15})};
    send(1.6,i?'No.1':'要求');if(u>3.6&&u<5)txt('応答が遅れて、再送',p[0]+290,200,16,GOLD,{w:900,a:seg(u,3.6,4.2)});send(4.8,i?'No.1':'要求');
    const c1=seg(u,3.2,3.6),c2=seg(u,6.6,7);txt('書いた回数',p[0]+485,360,15,DIM,{w:700,a:c1});big(i?'1回':(u>6.6?'2回':'1回'),p[0]+485,400,38,i?GREEN:(u>6.6?RED:GREEN),c1);
    if(i===1&&u>6.6)txt('同じ番号は、捨てる',p[0]+290,360,18,GREEN,{w:900,a:c2});if(i===1&&u>6.4)txt('✕',p[0]+400,285,30,RED,{w:900,a:seg(u,6.4,6.8)});
    if(i===0)txt('二度目と新しい要求を、区別できない',p[0]+290,470,17,RED,{w:900,a:c2});else txt('同じ要求を二度受けても、結果が同じ',p[0]+290,470,17,GREEN,{w:900,a:c2})});
  pill('再試行の仕組みを足す前に、要求の番号と、重複の捨て方を決める',640,600,GOLD,{a:seg(u,8.6,9.2),size:19});txt('番号は説明用の例',1244,700,14,DIM,{al:'right',w:700})},'tense');
cap(.5,5.6,'どちらの方針でも、操作は冪等にする。同じ要求を二度受けても、結果が同じになるように。');cap(5.9,10.5,'番号がなければ、二度目と新しい要求の区別がつかず、二重に書く、二重に課金する事故になる。');ev(1.6,'whoosh');ev(4.8,'whoosh');ev(6.6,'no');

scene(13,'大量の処理と、突きあわせ',TAGP,(u,d,t)=>{bgPlant(t);
  pill('一括開通は、流量を絞る。上限は、加入者データベースの書きこみ性能',640,104,GOLD,{a:seg(u,.4,1),size:17});pill('夜間の一括処理と、網の定時処理がぶつかる時間帯は避ける',640,150,TEAL,{a:seg(u,1.4,2),size:17});
  const CX1=410,CX2=870,W=220,y0=210,rh=44,N=8;txt('回線管理の台帳',CX1,190,19,BLUE,{w:900,a:seg(u,2.4,3)});txt('網',CX2,190,19,GOLD,{w:900,a:seg(u,2.4,3)});
  const only1=2,only2=5,sc=seg(u,3.2,8.6)*N;
  for(let i=0;i<N;i++){const y=y0+i*rh,a=seg(u,2.6+i*.12,3.2+i*.12),done=i<sc;
    if(i!==only2)rr(CX1-W/2,y,W,36,8,{fill:'rgba(8,16,30,.95)',stroke:i===only1&&done?RED:BLUE,lw:2.5,a});else rr(CX1-W/2,y,W,36,8,{stroke:DIM,lw:1.5,a:a*.6,dash:[5,6]});
    if(i!==only1)rr(CX2-W/2,y,W,36,8,{fill:'rgba(8,16,30,.95)',stroke:i===only2&&done?RED:GOLD,lw:2.5,a});else rr(CX2-W/2,y,W,36,8,{stroke:DIM,lw:1.5,a:a*.6,dash:[5,6]});
    if(i!==only1&&i!==only2){txt('回線',CX1,y+18,15,INK,{w:700,a});txt('回線',CX2,y+18,15,INK,{w:700,a});if(done)line(CX1+W/2,y+18,CX2-W/2,y+18,GREEN,2.5,{a:.8})}
    else{ if(i===only1){txt('回線',CX1,y+18,15,INK,{w:700,a});if(done){txt('✕',640,y+18,22,RED,{w:900})}}else{txt('回線',CX2,y+18,15,INK,{w:700,a});if(done)txt('✕',640,y+18,22,RED,{w:900})}}}
  if(u>3.2&&u<8.8)line(150,y0+sc*rh,1130,y0+sc*rh,GOLD,2,{a:.6,glow:GOLD});
  const l1=seg(u,5.4,6),l2=seg(u,7.6,8.2);txt('台帳にだけある回線',CX1-W/2-14,y0+only1*rh+10,15,RED,{al:'right',w:900,a:l1});txt('→ 苦情',CX1-W/2-14,y0+only1*rh+30,15,RED,{al:'right',w:900,a:l1});
  txt('網にだけある回線',CX2+W/2+14,y0+only2*rh+10,15,RED,{al:'left',w:900,a:l2});txt('→ 収益の漏れ',CX2+W/2+14,y0+only2*rh+30,15,RED,{al:'left',w:900,a:l2});
  pill('差分を直す手順と、直した記録を残す',640,620,GREEN,{a:seg(u,10.4,11),size:19});pvNote(1)},'cool');
cap(.5,6.4,'一括開通では流量を絞る。そのうえで、台帳と網を、定期的に突きあわせる。');cap(6.7,12.5,'網にだけある回線は収益の漏れ、台帳にだけある回線は苦情になる。差分を直し、記録を残す。');ev(3.2,'tick');ev(5.4,'no');ev(7.6,'no');ev(10.4,'ok');

scene(12,'受付と、完了を分けて返す',TAGP,(u,d,t)=>{bgPlant(t);
  const Lz=[[100,'受付の時点で「できました」',RED,.4],[340,'受付と完了を分ける',GREEN,5.4]];
  Lz.forEach((l,i)=>{const y=l[0],a=seg(u,l[3],l[3]+.6);card(40,y,1200,210,l[2],a,0);txt(l[1],70,y+30,21,l[2],{al:'left',w:900,a});
    pvBox(100,y+70,150,60,'顧客',TEAL,a,{size:19});pvBox(520,y+70,170,60,'顧客向けの API',GOLD,a,{size:17});pvBox(960,y+70,150,60,'網',BLUE,a,{size:19});
    const t0=l[3]+.6,g=(t1,t2,pts,lab,col)=>{const q=seg(u,t1,t2);if(q>0&&q<1)packet(pts,q,lab,col,{size:14})};
    const pbar=(p)=>{rr(960,y+160,150,12,6,{fill:'#253044',a});rr(960,y+160,150*p,12,6,{fill:BLUE,a})};
    g(t0+.4,t0+1.6,[[255,y+100],[515,y+100]],'依頼',TEAL);
    if(i===0){g(t0+2,t0+3.2,[[515,y+150],[255,y+150]],'できました',RED);g(t0+2,t0+3.2,[[695,y+100],[955,y+100]],'設定の依頼',GOLD);pbar(seg(u,t0+2.4,t0+4.8));txt('反映中',1035,y+190,14,BLUE,{w:700,a:seg(u,t0+2.4,t0+3)});
      txt('反映済みと思って使い始める',175,y+190,15,RED,{w:900,a:seg(u,t0+3.4,t0+4)});txt('→ 問い合わせが増える',520,y+190,17,RED,{w:900,a:seg(u,t0+4.2,t0+4.8)})}
    else{g(t0+1.6,t0+2.8,[[515,y+150],[255,y+150]],'受け付けました',GREEN);g(t0+1.6,t0+2.8,[[695,y+100],[955,y+100]],'設定の依頼',GOLD);pbar(seg(u,t0+2,t0+3.6));
      g(t0+3.8,t0+5,[[955,y+150],[695,y+150],[515,y+150],[255,y+150]],'完了の通知',GREEN);txt('状態の照会でも、完了を伝える',520,y+190,16,GREEN,{w:900,a:seg(u,t0+4.6,t0+5.2)})}});
  ev(0,'tick')},'road');
cap(.5,5.2,'受付の時点で「できました」と返すと、顧客は反映済みと思って使い始める。問い合わせが増える。');cap(5.6,11.5,'顧客向けのAPIは、受付と完了を分けて返す。完了は、通知か、状態の照会で伝える。');ev(1.8,'whoosh');ev(4.6,'no');ev(6.4,'whoosh');ev(9.8,'ok');

scene(14,'',TAGP,(u,d,t)=>{endcard(u,t,'順序を決め、失敗を決め、突きあわせる。','プロビジョニング：受注から網の設定まで')},'bright');
cap(.8,6.5,'順序を決め、失敗の扱いを決め、台帳と網を突きあわせる。それが、プロビジョニングの設計だ。');ev(2,'big');
