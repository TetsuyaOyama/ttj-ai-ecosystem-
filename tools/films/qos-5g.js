// 5GのQoSモデル — 流れごとに、扱いを決める（コアネットワーク講義 第20章）
// 筋：クルマの UE が送る 1 つのパケットを追う。だれが、どこで、印（QFI）を付け、扱いを変えるか。
const TAG=['5G QoS',GREEN];
const QQ={ue:TEAL,gnb:BLUE,amf:GOLD,smf:GREEN,upf:'#F2A65A',pcf:'#B79CF2',web:'#6FC8F0',voice:GOLD,grey:'#93a0b5'};

// ---------- この作品だけの部品 ----------
const qq_lerp=(a,b,k)=>a+(b-a)*k;
function qq_note(a,s){txt(s||'図は説明用のイメージ',1240,700,14,DIM,{al:'right',a})}
function qq_tag(px,py,label,col,a=1,size=16){const w=tw(label,size,800)+20;rr(px-w/2,py-15,w,30,8,{fill:'#0b1730',stroke:col,lw:2,a,glow:col,blur:8});txt(label,px,py+1,size,col,{w:800,a})}
function qq_pkt(px,py,col,a=1,s=1){rr(px-20*s,py-11*s,40*s,22*s,5,{fill:col,a:a*.9,glow:col,blur:8});rr(px-20*s,py-11*s,40*s,22*s,5,{stroke:'#fff',lw:1.2,a:a*.5})}
function qq_pipe(x1,x2,y,col,a=1,h=30){if(x2-x1<4)return;rr(x1,y-h/2,x2-x1,h,h/2,{fill:col,a:a*.16});rr(x1,y-h/2,x2-x1,h,h/2,{stroke:col,lw:2.5,a,glow:col,blur:8})}
// 粒の流れ。o.tag で札付き、o.cols で粒ごとの色、o.dir=-1 で逆向き
function qq_flow(x1,x2,y,col,t,o={}){const n=o.n||3,sp=o.sp||.15,a=o.a??1,dir=o.dir||1;
  for(let i=0;i<n;i++){const p=((t*sp)+i/n+(o.ph||0))%1,px=dir>0?x1+p*(x2-x1):x2-p*(x2-x1),aa=a*Math.min(1,p*8,(1-p)*8),c=o.cols?o.cols[i%o.cols.length]:col;
    qq_pkt(px,y,c,aa,o.s||1);if(o.tags)qq_tag(px,y-(o.ty||28),Array.isArray(o.tags)?o.tags[i%o.tags.length]:o.tags,c,aa*.95)}}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('night',t);
  const a=seg(u,.2,.8);
  K.tcu(250,480,{s:1.2,a});K.cell(640,480,{s:1.2,a:seg(u,.4,1)});K.router(1030,480,{s:1.2,a:seg(u,.6,1.2),t});
  qq_pipe(330,560,480,QQ.web,seg(u,1.4,2.2)*.8,16);qq_pipe(720,950,480,QQ.web,seg(u,1.4,2.2)*.8,16);
  qq_flow(330,560,480,QQ.web,t,{n:3,sp:.3,a:seg(u,2.2,2.8),cols:[QQ.web,QQ.voice]});qq_flow(720,950,480,QQ.web,t,{n:3,sp:.3,a:seg(u,2.2,2.8),cols:[QQ.web,QQ.voice]});
  title('5GのQoSモデル','流れごとに、扱いを決める',seg(u,.4,1.4),{y:210,size:76,k:'コアネットワーク講義 第20章',kc:GREEN})},'cool');
cap(.6,5.8,'1つのパケットを追って、5Gの「扱い」の決め方を見ます。');ev(.5,'ping');ev(2.4,'whoosh');

// ============================================================ 2. つかみ：4G は増やし、5G は札を付ける
scene(14,'4G は道を増やし、5G は札を付ける',TAG,(u,d,t)=>{K.bg('grid',t);
  const R=K.split(1,{lt:'4G：ベアラが単位',rt:'5G：QoSフローが単位',lc:GOLD,rc:GREEN,vs:'VS'});
  const L=R[0],Rt=R[1],a1=seg(u,.3,.9);
  const lx1=L[0]+130,lx2=L[0]+L[2]-110,rx1=Rt[0]+130,rx2=Rt[0]+Rt[2]-110;
  const yA=L[1]+L[3]*.3,yB=L[1]+L[3]*.62,yM=L[1]+L[3]*.46;
  // 左：4G
  K.tcu(L[0]+56,yM,{s:.8,label:'クルマ',a:a1});K.router(L[0]+L[2]-48,yM,{s:.8,label:'出口',a:a1,t});
  qq_pipe(lx1,lx2,yA,QQ.web,a1,34);qq_flow(lx1+10,lx2-10,yA,QQ.web,t,{n:3,sp:.22,a:a1});
  txt('ベアラ 5',(lx1+lx2)/2,yA-38,18,QQ.web,{w:800,a:a1});
  const k2=seg(u,4.4,6.2);
  if(k2>0){qq_pipe(lx1,lx1+(lx2-lx1)*k2,yB,QQ.voice,seg(u,4.4,5),34);if(k2>.99)qq_flow(lx1+10,lx2-10,yB,QQ.voice,t,{n:3,sp:.22,a:1});txt('ベアラ 6',(lx1+lx2)/2,yB+40,18,QQ.voice,{w:800,a:seg(u,5.4,6)})}
  pill('トンネルも、無線の道も、ふえる',L[0]+L[2]/2,L[1]+L[3]-34,RED,{size:18,a:seg(u,6.8,7.4)});
  // 右：5G
  K.tcu(Rt[0]+56,yM,{s:.8,label:'クルマ',a:a1});K.router(Rt[0]+Rt[2]-48,yM,{s:.8,label:'UPF',a:a1,t});
  qq_pipe(rx1,rx2,yM,GREEN,a1,120);
  qq_flow(rx1+10,rx2-10,yM,QQ.web,t,{n:2,sp:.2,a:a1*(1-seg(u,4.4,5)),ph:.1});
  txt('トンネル 1 本',(rx1+rx2)/2,yM-96,18,GREEN,{w:800,a:a1});
  const k3=seg(u,4.4,5.2);
  if(k3>0){qq_flow(rx1+10,rx2-10,yM+30,QQ.voice,t,{n:2,sp:.14,a:k3,ph:.6,tags:'QFI 2',ty:-30});qq_flow(rx1+10,rx2-10,yM-30,QQ.web,t,{n:2,sp:.14,a:k3,ph:.1,tags:'QFI 1',ty:30})}
  pill('トンネルは 1 本のまま',Rt[0]+Rt[2]/2,Rt[1]+Rt[3]-34,GREEN,{size:18,a:seg(u,7.2,7.8)});
  pill('音声の扱いを分けたい',640,640,GOLD,{size:20,a:seg(u,3.2,3.8)*(1-seg(u,8.6,9.2))});
  qq_note(seg(u,1,1.6))},'cool');
cap(.5,6.2,'4Gでは、QoSを分けたければ、ベアラを増やしました。');
cap(6.6,10,'すると、トンネルも無線の道も増えます。');
cap(10.4,13.6,'5Gでは、トンネルは1本のままです。');ev(.8,'tick');ev(4.6,'up');ev(5.4,'tick');ev(7,'no');ev(8.2,'ok');

// ============================================================ 3. UE が、上りに札を付ける
scene(14,'UE：QoSルールで、上りに札を付ける',TAG,(u,d,t)=>{K.bg('grid',t);
  const a1=seg(u,.2,.8),TX=300,LY=545;
  K.tcu(120,300,{s:1.1,label:'UE',sub:'クルマの通信機',a:a1});
  const Tb=K.table(TX,150,{cols:[{label:'調べる順',w:120,al:'c'},{label:'パケットの種類',w:340},{label:'付ける札',w:260,al:'c'}],
    rows:[['1','Web などのパケット','QFI 1'],['2','音声のパケット','QFI 2'],['―','どれにも当たらない','既定の QoS ルール']],
    k:seg(u,.6,2.4)*3,rowH:68,size:20,hdrH:46,col:GREEN,a:a1,hl:u>=5.4&&u<8.6?[[1,-1,GOLD]]:(u>=10.6?[[2,-1,GOLD]]:[])});
  txt('UE の QoS ルール（例）',TX+Tb.w/2,118,19,GREEN,{w:800,a:a1});
  const mx=TX+Tb.w+36,PX=272;
  K.link([[TX,LY],[1010,LY]],DIM,{dim:1,a:seg(u,2,2.6)});
  K.cell(1110,LY,{s:.9,label:'gNB',sub:'基地局',a:seg(u,2,2.6)});
  // 1 つ目：音声のパケット
  const pth1=[[PX,Tb.rowY(1)+150],[PX,LY],[1000,LY]];
  {const m1=seg(u,2.6,3.2),r0=seg(u,3.2,3.4),r1=seg(u,4.4,4.8),lv=seg(u,6.2,8.4);
    if(u>=2.6&&u<6.2){let y=u<4.4?Tb.rowY(0):qq_lerp(Tb.rowY(0),Tb.rowY(1),ease(r1));let x0=u<3.2?qq_lerp(200,PX,ease(m1)):PX,y0=u<3.2?qq_lerp(300,Tb.rowY(0),ease(m1)):y;qq_pkt(x0,y0,QQ.voice,1,1.1)}
    if(u>=6.2&&u<8.6){const q=along([[PX,Tb.rowY(1)],[PX,LY],[1000,LY]],ease(lv));qq_pkt(q[0],q[1],QQ.voice,1,1.1);qq_tag(q[0],q[1]-30,'QFI 2',QQ.voice,seg(u,5.6,6.2))}
    else if(u>=5.4&&u<6.2)qq_tag(PX+4,Tb.rowY(1)-34,'QFI 2',QQ.voice,seg(u,5.4,5.9));
    K.cross(mx,Tb.rowY(0),32,RED,seg(u,3.8,4.3)*(1-seg(u,8.2,8.6)));check(mx,Tb.rowY(1),30,GREEN,seg(u,5,5.5)*(1-seg(u,8.2,8.6)))}
  // 2 つ目：どれにも当たらないパケット
  {const m1=seg(u,8.8,9.2),s1=seg(u,9.6,10),s2=seg(u,10.2,10.6),lv=seg(u,11.4,13.2);
    if(u>=8.8&&u<11.4){let y=u<9.6?Tb.rowY(0):(u<10.2?qq_lerp(Tb.rowY(0),Tb.rowY(1),ease(s1)):qq_lerp(Tb.rowY(1),Tb.rowY(2),ease(s2)));
      const x0=u<9.2?qq_lerp(200,PX,ease(m1)):PX,yy=u<9.2?qq_lerp(300,Tb.rowY(0),ease(m1)):y;qq_pkt(x0,yy,QQ.grey,1,1.1)}
    if(u>=11.4){const q=along([[PX,Tb.rowY(2)],[PX,LY],[1000,LY]],ease(lv));qq_pkt(q[0],q[1],QQ.grey,Math.min(1,(1-lv)*8+.0001)*1,1.1);qq_tag(q[0],q[1]-30,'既定',QQ.grey,1)}
    if(u>=9.6)K.cross(mx,Tb.rowY(0),30,RED,seg(u,9.8,10.2));if(u>=10.2)K.cross(mx,Tb.rowY(1),30,RED,seg(u,10.2,10.6));
    if(u>=10.6)check(mx,Tb.rowY(2),28,GREEN,seg(u,10.6,11))}
  pill('調べる順に見て、最初に当たったルールで決まる',640,640,GOLD,{size:18,a:seg(u,6.6,7.2)*(1-seg(u,8.4,8.8))});
  qq_note(seg(u,.8,1.4),'表は説明用の例')},'cool');
cap(.5,6.2,'UEは、上りのパケットを、QoSルールで札に振り分けます。');
cap(6.6,10.2,'最初に当たったルールの札が付きます。');
cap(10.6,13.8,'当たらなければ、既定のルールへ。');ev(2.8,'tick');ev(4,'no');ev(5.4,'ok');ev(10.6,'ok');ev(12,'whoosh');

// ============================================================ 4. gNB：QFI を見て、無線の道に載せる
scene(14,'gNB：札を見て、無線の道に載せる',TAG,(u,d,t)=>{K.bg('night',t,{ground:false});
  const a1=seg(u,.2,.8),Y=380,X1=200,X2=560;
  K.tcu(110,Y,{s:1.1,label:'UE',a:a1});K.cell(640,Y,{s:1.5,label:'gNB',sub:'基地局',a:a1});
  K.rings(640,Y-20,t,BLUE,{a:.5*a1,clip:[560,Y-80,160,160],max:70});
  const g1=seg(u,.8,1.8);
  qq_pipe(X1,X1+(X2-X1)*g1,Y-56,QQ.web,.9,26);qq_pipe(X1,X1+(X2-X1)*g1,Y+56,QQ.voice,.9,26);
  const f=seg(u,1.8,2.4);
  txt('DRB 1',(X1+X2)/2,Y-92,18,QQ.web,{w:800,a:f});txt('DRB 2',(X1+X2)/2,Y+92,18,QQ.voice,{w:800,a:f});
  qq_flow(X1+6,X2-6,Y-56,QQ.web,t,{n:2,sp:.14,a:f,tags:'QFI 1',ty:-28});qq_flow(X1+6,X2-6,Y+56,QQ.voice,t,{n:2,sp:.14,a:f,tags:'QFI 2',ty:28,ph:.5});
  pill('SDAP：QFI → DRB',640,Y-130,BLUE,{size:19,a:seg(u,3.6,4.2)});
  // gNB が持つもの
  const c=seg(u,5.4,6.2);
  rr(800,222,420,176,14,{fill:'rgba(8,16,30,.94)',stroke:BLUE,lw:2.5,a:c,glow:BLUE,blur:12});
  txt('gNB が受け取る：QoS プロファイル',1010,252,18,BLUE,{w:900,a:c});
  txt('QFI ごとの 5QI と ARP',1010,296,19,INK,{a:seg(u,6.2,6.8)});
  K.eye(900,358,{s:.7,look:Math.sin(u*2)*.4,a:seg(u,7,7.6)});K.cross(958,358,30,RED,seg(u,7.6,8.1));txt('パケットの中身は見ない',1092,358,18,GOLD,{w:800,a:seg(u,7.8,8.4)});
  const m=seg(u,9.6,10.4);
  pill('割り当ては gNB が決め、RRC で UE に伝える',640,590,GREEN,{size:19,a:m});
  pill('複数の QFI を、1 本の DRB に載せてもよい',640,640,GOLD,{size:19,a:seg(u,11.4,12)});
  },'cool');
cap(.5,5.5,'gNBは、パケットの中身を見ません。QFIの札を見るだけです。');
cap(6,10.4,'QFIごとに、どの無線の道（DRB）に載せるかを決めます。');
cap(10.8,13.8,'複数のQFIを、1本にまとめてもよい。');ev(1.2,'tick');ev(3.8,'ping');ev(5.6,'up');ev(7.6,'no');

// ============================================================ 5. N3：トンネルは 1 本、QFI は外側の札
const qq_enc=[{label:['UEの','IPパケット'],col:TEAL,w:230},{label:['拡張ヘッダ','（QFI）'],col:GOLD,w:240},{label:['GTP-U','（TEID 1つ）'],col:GREEN,w:250}];
scene(14,'N3：トンネルは 1 本、QFI は外側の札',TAG,(u,d,t)=>{K.bg('room',t,{dim:.2});
  const a1=seg(u,.2,.8),Y=170;
  K.tcu(120,Y,{s:.8,label:'UE',a:a1});K.cell(400,Y,{s:.8,label:'gNB',a:a1});K.router(900,Y,{s:.8,label:'UPF',a:a1,t});K.cloud(1160,Y,{s:.8,label:'DN',sub:'外部網',a:a1});
  K.link([[185,Y],[335,Y]],TEAL,{k:seg(u,.5,1.2),a:a1});K.link([[965,Y],[1085,Y]],QQ.upf,{k:seg(u,.5,1.2),a:a1});
  const tk=seg(u,1,2.4);pipe([[465,Y],[835,Y]],tk,GREEN,{flow:t,a:a1});
  const tf=seg(u,2.4,3);
  qq_flow(480,820,Y+2,QQ.web,t,{n:4,sp:.12,a:tf,cols:[QQ.web,QQ.voice],tags:['QFI 1','QFI 2'],ty:30});
  pill('N3 のトンネル：PDU セッションに 1 本',650,Y+78,GREEN,{size:18,a:seg(u,3.2,3.8)});
  const E=K.encap(640,470,qq_enc,seg(u,5,9)*2,{h:84});
  if(u>9.2){const c=seg(u,9.2,9.8);K.callout(E.cxPart(0),E.bottom+16,E.cxPart(0)+10,E.bottom+70,'書き換えない',TEAL,{a:c,size:18});K.callout(E.cxPart(1),E.top-16,E.cxPart(1),E.top-62,'外側に付く札',GOLD,{a:seg(u,10.2,10.8),size:18})}
  txt('1 つのパケットは、こう包まれる',640,300,19,DIM,{a:seg(u,4.4,5)});
  },'cool');
cap(.5,5.6,'gNBから先のN3トンネルは、PDUセッションに1本だけ。');
cap(6,10.4,'QFIは、GTP-Uの拡張ヘッダに入ります。');
cap(10.8,13.8,'UEのパケット自体は、書き換えません。');ev(1.6,'whoosh');ev(3,'tick');ev(5.4,'tick');ev(7.4,'tick');ev(9.4,'ok');

// ============================================================ 6. UPF：PDR・QER・FAR
scene(16,'UPF：見分け、扱いを決め、送り先を決める',TAG,(u,d,t)=>{K.bg('paper',t);
  const cur=seg(u,1.2,6.4)*3,Y=230;
  K.steps(640,Y+30,1020,[{label:'PDR',sub:'パケットを見分ける',col:TEAL},{label:'QER',sub:'QoSを適用する',col:GOLD},{label:'FAR',sub:'行き先を決める',col:QQ.upf}],cur,{t});
  txt('SMF が N4（PFCP）で配った 3 種類の規則',640,Y-96,19,GREEN,{w:800,a:seg(u,.4,1)});
  // パケットが 3 つの箱を渡る
  const pp=seg(u,1.4,6.8),q=[[210,Y+120],[1070,Y+120]];
  if(pp>0&&pp<1){const px=210+860*pp;qq_pkt(px,Y+130,QQ.voice,1,1.2);qq_tag(px,Y+96,'QFI 2',QQ.voice,1)}
  const T=K.table(150,430,{cols:[{label:'向き',w:110,al:'c'},{label:'PDR の見分け方',w:440},{label:'そのあと',w:400}],
    rows:[['上り','N3 のトンネル（F-TEID）と QFI','外側の GTP-U を外す'],['下り','UE の IP アドレスと SDF フィルタ','QER が QFI を付け、FAR が N3 へ']],
    k:seg(u,8,12)*2,rowH:80,size:19,hdrH:46,col:QQ.upf,a:seg(u,7.8,8.4),hl:u>12.8?[[1,-1,GOLD]]:[]});
  },'cool');
cap(.5,6.4,'UPFには、N4で規則が配られます。まずPDRが、パケットを見分けます。');
cap(6.8,11.6,'次にQERがQoSを適用し、FARが行き先を決めます。');
cap(12,15.6,'上りと下りで、見分け方が違います。');ev(1.4,'tick');ev(3.4,'tick');ev(5.6,'tick');ev(8.2,'ping');ev(12.8,'ok');

// ============================================================ 7. 5QI：特性の種類
scene(15,'5QI：このフローの、扱いの特性',TAG,(u,d,t)=>{K.bg('grid',t);
  const a1=seg(u,.2,.8),TX=220;
  const Tb=K.table(TX,120,{cols:[{label:'5QI',w:80,al:'c'},{label:'リソース種別',w:170},{label:'優先度',w:110,al:'c'},{label:'PDB（ms）',w:130,al:'c'},{label:'PER',w:110,al:'c'},{label:'用途の例',w:400}],
    rows:[['1','GBR','20','100','10^-2','会話音声（VoNR の通話音声）'],['9','Non-GBR','90','300','10^-6','一般的なデータ（既定フローで多用）']],
    k:seg(u,2.4,5)*2,rowH:68,size:19,hdrH:46,col:GREEN,a:a1,hl:u>8?[[0,-1,GOLD]]:[]});
  const f2=seg(u,1,1.8);
  qq_tag(110,Tb.rowY(0),'QFI 2',QQ.voice,seg(u,1.4,2),18);qq_tag(110,Tb.rowY(1),'QFI 1',QQ.web,seg(u,1.4,2),18);
  K.link([[158,Tb.rowY(0)],[TX-8,Tb.rowY(0)]],QQ.voice,{k:seg(u,2,3),arrow:1});K.link([[158,Tb.rowY(1)],[TX-8,Tb.rowY(1)]],QQ.web,{k:seg(u,2.4,3.4),arrow:1});
  txt('QFI は名札、5QI は特性の種類',640,330,22,INK,{w:800,a:seg(u,5.4,6)});
  K.bars(160,380,560,230,[{label:'5QI 1',v:.33,col:QQ.voice,val:'100'},{label:'5QI 9',v:1,col:QQ.web,val:'300'}],seg(u,6,8.4),{demo:true});
  txt('遅延の上限（PDB）',440,368,18,GREEN,{w:800,a:seg(u,6,6.6)});
  pill('優先度は、小さい数ほど優先',960,420,GOLD,{size:19,a:seg(u,9,9.6)});
  pill('5QI 1〜9 は QCI 1〜9 に対応（優先度の値は 10 倍）',960,490,BLUE,{size:17,a:seg(u,10.4,11)});
  pill('ARP の優先度とは、別物',960,560,RED,{size:19,a:seg(u,11.8,12.4)});
  },'cool');
cap(.5,5.8,'次は5QI。このフローに、どんな扱いをするかを決めます。');
cap(6.2,11.2,'QFIは名札、5QIは特性の種類。遅延の上限などが決まります。');
cap(11.6,14.8,'ARPの優先度とは別物です。');ev(1.6,'tick');ev(3,'tick');ev(7,'tick');ev(9.2,'ping');

// ============================================================ 8. だれが、何を持つか（配られる先）
scene(15,'同じ決まりが、3 か所に別の形で配られる',TAG,(u,d,t)=>{K.bg('grid',t);
  const a1=seg(u,.2,.8);
  K.node(220,140,200,72,'PCF',{icon:'doc',col:QQ.pcf,sub:'PCC ルール',led:GREEN,a:a1});
  K.node(640,140,250,72,'SMF',{icon:'gear',col:QQ.smf,sub:'QoS フローを作る',led:GREEN,a:a1,hit:seg(u,2.6,3.4)});
  K.link([[322,140],[513,140]],QQ.pcf,{k:seg(u,1,2),arrow:1,dots:3,t});
  pill('N7',430,106,QQ.pcf,{size:16,a:seg(u,1.8,2.4)});
  K.node(430,300,190,64,'AMF',{icon:'operator',col:QQ.amf,sub:'中身は見ない',led:GREEN,a:seg(u,3.2,3.8)});
  K.link([[590,178],[590,232],[430,232],[430,268]],QQ.smf,{k:seg(u,3.2,4.2),arrow:1,a:seg(u,3.2,3.6)});
  // 3 つの行き先
  const Y=520,xs=[220,520,1040];
  const dest=[['UE','tcu',QQ.ue,'QoS ルール','上りを振り分ける'],['gNB','cell',QQ.gnb,'QoS プロファイル','DRB と無線資源'],['UPF','router',QQ.upf,'PDR／FAR／QER','見分け・QoS・送り先']];
  dest.forEach((r,i)=>{const a=seg(u,5+i*2.6,5.8+i*2.6);K.node(xs[i],Y,250,76,r[0],{icon:r[1],col:r[2],sub:r[3],led:GREEN,a,hit:seg(u,5.8+i*2.6,6.6+i*2.6)});txt(r[4],xs[i],Y+66,18,r[2],{w:700,a:seg(u,5.6+i*2.6,6.2+i*2.6)})});
  const L1=[[430,332],[430,410],[220,410],[220,482]],L2=[[430,410],[520,410],[520,482]],L3=[[765,140],[1040,140],[1040,482]];
  K.link(L1,QQ.amf,{k:seg(u,5,6),arrow:1,flow:t,a:seg(u,5,5.4)});pill('N1',325,368,QQ.amf,{size:16,a:seg(u,5.8,6.4)});
  K.link(L2,QQ.amf,{k:seg(u,7.6,8.4),arrow:1,flow:t,a:seg(u,7.6,8)});pill('N2',500,368,QQ.amf,{size:16,a:seg(u,8.4,9)});
  K.link(L3,QQ.upf,{k:seg(u,10.2,11.4),arrow:1,flow:t,a:seg(u,10.2,10.6)});pill('N4',890,106,QQ.upf,{size:16,a:seg(u,11,11.6)});
  },'cool');
cap(.5,5.6,'PCFが決めた意図をもとに、SMFが3か所へ配ります。');
cap(6,10.2,'UEにはQoSルール、gNBにはQoSプロファイル。');
cap(10.6,14.8,'UPFには、N4でPDR、FAR、QERを渡します。');ev(1.6,'tick');ev(3.4,'ping');ev(5.4,'whoosh');ev(8,'whoosh');ev(10.6,'whoosh');

// ============================================================ 9. QoS フローが 1 本増える（前半）
const qq_seq9=K.seq({x0:50,x1:1230,y0:92,y1:684,num:true,actors:[
  {id:'p',label:'PCF',sub:'ポリシー',col:QQ.pcf,icon:'doc'},
  {id:'s',label:'SMF',sub:'セッションの主役',col:QQ.smf,icon:'gear'},
  {id:'a',label:'AMF',sub:'中継',col:QQ.amf,icon:'operator'},
  {id:'g',label:'gNB',sub:'基地局',col:QQ.gnb,icon:'cell'},
  {id:'u',label:'UE',sub:'クルマの通信機',col:QQ.ue,icon:'tcu'}],
 msgs:[
  {t:1.2,from:'p',to:'s',label:'PCC ルールを通知',note:'通話の開始など'},
  {t:3.2,from:'s',to:'s',label:'新しい QFI を決める'},
  {t:5.2,from:'s',to:'a',label:'N1 と N2 を託す',note:'N1N2MessageTransfer'},
  {t:7.2,from:'a',to:'g',label:'MODIFY REQUEST',note:'QFI と QoS の条件'},
  {t:9.2,from:'g',to:'g',label:'受け入れと DRB'},
  {t:11.2,from:'g',to:'u',label:'RRCReconfiguration',note:'DRB と QoS ルール'}]});
scene(15,'QoSフローが 1 本ふえる（1）',TAG,(u,d,t)=>{K.bg('grid',t);qq_seq9.draw(u,1,{})},'cool');
cap(.5,6.4,'通話の開始で、PCFが新しいルールをSMFに通知します。');
cap(6.8,11,'SMFは新しいQFIを決め、荷物をAMFに託します。');
cap(11.2,14.8,'gNBが受け入れて、DRBをUEに伝えます。');ev(1.2,'up');ev(3.6,'tick');ev(5.2,'whoosh');ev(7.2,'up');ev(9.4,'tick');ev(11.2,'whoosh');

// ============================================================ 10. QoS フローが 1 本増える（後半）
const qq_seq10=K.seq({x0:50,x1:1230,y0:92,y1:684,num:true,actors:[
  {id:'u',label:'UE',col:QQ.ue,icon:'tcu'},
  {id:'g',label:'gNB',col:QQ.gnb,icon:'cell'},
  {id:'a',label:'AMF',col:QQ.amf,icon:'operator'},
  {id:'s',label:'SMF',col:QQ.smf,icon:'gear'},
  {id:'f',label:'UPF',col:QQ.upf,icon:'router'},
  {id:'p',label:'PCF',col:QQ.pcf,icon:'doc'}],
 msgs:[
  {t:1.2,from:'g',to:'a',label:'MODIFY RESPONSE',dash:true,note:'失敗した QFI も返る'},
  {t:3.2,from:'u',to:'a',label:'MODIFICATION COMPLETE',note:'QoS ルールを受理'},
  {t:5.2,from:'a',to:'s',label:'UpdateSMContext',note:'N2 と N1 の結果は、別々に届く'},
  {t:7.2,from:'s',to:'f',label:'N4 Modification',note:'PDR／FAR／QER を入れる'},
  {t:9.2,from:'s',to:'p',label:'ruleReports',note:'実施できたかを報告'}]});
scene(15,'QoSフローが 1 本ふえる（2）',TAG,(u,d,t)=>{K.bg('grid',t);qq_seq10.draw(u,1,{});
  if(u>10.6)K.stamp('フロー 1 本ふえた',1000,600,GREEN,seg(u,10.6,11.4),{size:30});
  if(u>12.6)pill('N3 のトンネルは、ふえない',640,640,GOLD,{size:20,a:seg(u,12.6,13.2)})},'cool');
cap(.5,6.4,'gNBとUEの返事が、AMFを通ってSMFへ戻ります。');
cap(6.8,11,'SMFが、UPFにPDR、FAR、QERを入れます。');
cap(11.4,14.8,'最後に、PCFへ結果を報告します。');ev(1.2,'dn');ev(3.2,'up');ev(5.2,'up');ev(7.2,'up');ev(9.2,'up');ev(11,'ok');

// ============================================================ 11. Reflective QoS
scene(15,'Reflective QoS：下りから、上りのルールを作る',TAG,(u,d,t)=>{K.bg('night',t,{ground:false});
  const a1=seg(u,.2,.8),Y=170;
  K.router(190,Y,{s:.8,label:'UPF',a:a1,t});K.cell(640,Y,{s:.8,label:'gNB',a:a1});K.tcu(1090,Y,{s:.8,label:'UE',a:a1});
  const lk=[[255,Y],[575,Y],[705,Y],[1025,Y]];
  K.link(lk,DIM,{dim:1,a:a1});
  // 下りのパケット（RQI と QFI が付く）
  const dn=seg(u,1.2,4.6);
  if(dn>0&&dn<1){const q=along(lk,ease(dn));qq_pkt(q[0],q[1],QQ.voice,1,1.2);qq_tag(q[0],q[1]-34,'RQI ＋ QFI 2',QQ.voice,1)}
  pill('下り',420,Y+54,GOLD,{size:17,a:seg(u,1.4,2)});
  if(u>4.6)K.burst(1090,Y,seg(u,4.6,5.3),GOLD,{r:56});
  // UE の中で、ヘッダを入れ替える
  const R=seg(u,5,5.8);
  rr(250,290,780,250,16,{fill:'rgba(8,16,30,.92)',stroke:TEAL,lw:2.5,a:R,glow:TEAL,blur:10});
  txt('UE の中で',640,318,19,TEAL,{w:800,a:R});
  const sw=ease(seg(u,6.2,7.6)),bx=[460,820];
  const x1=qq_lerp(bx[0],bx[1],sw),x2=qq_lerp(bx[1],bx[0],sw);
  const bA=seg(u,5.6,6.2);
  rr(x1-90,360,180,54,10,{fill:'#0b1730',stroke:QQ.voice,lw:2.5,a:bA});txt('送信元',x1,388,19,QQ.voice,{w:800,a:bA});
  rr(x2-90,360,180,54,10,{fill:'#0b1730',stroke:QQ.web,lw:2.5,a:bA});txt('宛先',x2,388,19,QQ.web,{w:800,a:bA});
  txt('下りのヘッダを、入れ替えてフィルタにする',640,450,19,INK,{a:seg(u,7.6,8.2)});
  pill('UE 導出の QoS ルール：このフィルタ → QFI 2',640,500,GREEN,{size:19,a:seg(u,8.4,9)});
  K.clock(1130,420,{s:.7,h:2+u*1.2,label:'RQ Timer',a:seg(u,9.4,10)});
  txt('受けるたびに更新',1130,505,16,DIM,{a:seg(u,9.8,10.4)});
  // 上りが同じ QoS に乗る
  const up=seg(u,10.8,13.4);
  if(up>0&&up<1){const q=along([[1025,Y+50],[705,Y+50],[575,Y+50],[255,Y+50]],ease(up));qq_pkt(q[0],q[1],QQ.voice,1,1.2);qq_tag(q[0],q[1]+34,'QFI 2',QQ.voice,1)}
  pill('上り',860,Y+104,GOLD,{size:17,a:seg(u,11,11.6)});
  pill('下りが先に来ない上りは、救われない',640,620,RED,{size:19,a:seg(u,12.2,12.8)});
  },'cool');
cap(.5,6,'上りのQoSルールを、UEに配らない方法もあります。');
cap(6.4,10.6,'下りのパケットから、UEが自分でルールを作ります。');
cap(11,14.4,'ルールは、タイマーが切れると消えます。');ev(1.4,'whoosh');ev(4.6,'ok');ev(6.6,'tick');ev(8.6,'ping');ev(11,'whoosh');

// ============================================================ 12. 落とし穴
scene(13,'落とし穴：4G の感覚で見ると、つまずく',TAG,(u,d,t)=>{K.bg('paper',t);
  txt('こう考えると、つまずく',640,110,22,RED,{w:800,a:seg(u,.2,.8)});
  K.warn(150,400,{s:1.5,t});
  const CK=K.checklist(260,150,860,[
    {label:'QFI は 5QI だと思う',ng:true},{label:'フローごとのトンネルを探す',ng:true},{label:'QoS ルールで、下りも分けると思う',ng:true},{label:'フローが成功したと思い込む',ng:true}],
    seg(u,1,8)*4,{rowH:100});
  ['名札（QFI）と、特性の種類（5QI）は別物','N3 のトンネルは、PDU セッションに 1 本','QoS ルールは上りの話。下りは UPF の PDR','gNB の応答の、失敗リストを必ず読む'].forEach((q,i)=>txt(q,312,CK.rowY(i)+34,19,GOLD,{al:'left',w:600,a:seg(u,1.5+i*1.75,2.2+i*1.75)}));
  },'tense');
cap(.5,5.8,'つまずきやすい点を、4つ見ておきます。');
cap(6.4,12.4,'とくに、gNBの失敗リストは、必ず読みましょう。');ev(1.6,'no');ev(3.4,'no');ev(5.2,'no');ev(7,'no');

// ============================================================ 13. まとめ
scene(11,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['QoS の単位は QoS フロー。札は QFI','UE の QoS ルールと、UPF の PDR が分ける','5QI が特性を決め、トンネルは 1 本のまま','SMF が、UE・gNB・UPF に別の形で配る'],{col:GREEN,t0:.6,step:1.3})},'bright');
cap(.5,5,'札はQFI。分けるのは、UEのルールとUPFのPDRです。');
cap(5.4,10.6,'決まりは、SMFが3か所に、別の形で配ります。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 14. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'札を付けて、扱いを分ける。','5GのQoS：QFI・5QI・QoSルール・PDR／FAR／QER'),'bright');
cap(.8,7,'トンネルは1本のまま、札だけで扱いを変えます。');ev(2,'big');
