// 世代の移りかわり — 1Gから5Gまで、声とデータの運び方（通信の講義室 第1章）
// 筋：1 本の年表と、声・SMS・データの 3 本の帯。世代ごとに帯の色が塗りかわり、回線交換の領土が縮んでいく。
const TAG=['GENERATIONS','#D9B84A'];
const GH_AN='#B79CF2',GH_CS='#F2A65A',GH_IP='#6FC8F0',GH_NO='#6b7a94';
const GH_COL={an:GH_AN,cs:GH_CS,ip:GH_IP,none:GH_NO,mix:GH_CS,sgs:GH_CS,na:GH_NO};
// 5 世代 × 3 本の帯（声・SMS・データ）。文言は章の図のデータ（GENS の voice/sms/data）のまま
const GH=[
 [{k:'an',a:'アナログFM無線'},{k:'none',a:'存在せず'},{k:'none',a:'—'}],
 [{k:'cs',a:'CS（回線交換）',b:'デジタル音声'},{k:'cs',a:'CS-SMS 誕生',b:'MAP/SS7'},{k:'ip',a:'GPRS/EDGE',b:'〜数百kbps'}],
 [{k:'cs',a:'CS音声',b:'MSC'},{k:'cs',a:'CS-SMS'},{k:'ip',a:'パケット本格化',b:'HSPA'}],
 [{k:'mix',a:'CSFB→',b:'VoLTE（IMS）'},{k:'sgs',a:'SGs方式→',b:'SMS over IP'},{k:'ip',a:'完全IP化',b:'〜1Gbps級'}],
 [{k:'ip',a:'VoNR',b:'＋EPSフォールバック'},{k:'ip',a:'SMS over NAS',b:'SMSF'},{k:'ip',a:'超高速・低遅延',b:'大量接続'}]];
const GH_ROWS=['声','SMS','データ'];
const GH_CX=c=>336+200*c, GH_X0=c=>242+200*c, GH_Y0=r=>225+116*r;
function gh_rgba(c,a){const m=c.replace('#','');return 'rgba('+parseInt(m.slice(0,2),16)+','+parseInt(m.slice(2,4),16)+','+parseInt(m.slice(4,6),16)+','+a+')'}
function gh_fit(s,px,py,maxW,size,col,o){o=o||{};let z=size;const w=tw(s,z,o.w||800);if(w>maxW)z=Math.max(14,size*maxW/w);txt(s,px,py,z,col,o)}

// 年表の目もり（5 世代）。pos は列の中心にそろえる
const GH_TL=[{pos:.1,label:'1G',sub:'1980年代',col:GH_AN},{pos:.3,label:'2G',sub:'1990年代',col:GH_CS},{pos:.5,label:'3G',sub:'2000年代',col:GH_CS},{pos:.7,label:'4G',sub:'2010年代',col:GH_IP},{pos:.9,label:'5G',sub:'2020年代〜',col:GH_IP}];

// 帯の中の流れ：回線交換は途切れない線、パケットは区切られた粒、アナログは波
function gh_flow(k,X,Y,W,t,col){
  const x0=X+16,x1=X+W-16,L=x1-x0;
  if(k==='cs'||k==='mix'||k==='sgs'){const e=k==='cs'?x1:x0+L*.5;line(x0,Y,e,Y,GH_CS,4,{a:.45});const sx=x0+((t*70)%(e-x0-26));line(sx,Y,sx+26,Y,'#FFD9A8',4,{a:.95})}
  if(k==='ip'||k==='mix'||k==='sgs'){const s0=k==='ip'?x0:x0+L*.5+8;for(let i=0;i<8;i++){const px=s0+((i*22+t*55)%(x1-s0));circ(px,Y,3.6,GH_IP,{a:.95})}}
  if(k==='an'){x.save();x.strokeStyle=GH_AN;x.lineWidth=2.6;x.globalAlpha*=.95;x.beginPath();for(let i=0;i<=40;i++){const px=x0+L*i/40,py=Y+Math.sin(i*.8-t*5)*6;i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke();x.restore()}}

// 1 つの帯のマス。p＝塗りの進み（左から右へ塗りかわる）、A＝全体の濃さ
function gh_cell(c,r,p,A,t,o){o=o||{};const d=GH[c][r],X=GH_X0(c),Y=GH_Y0(r),W=188,H=104,col=GH_COL[d.k],none=(d.k==='none'||d.k==='na');
  if(o.skel>0)rr(X,Y,W,H,12,{fill:'rgba(8,16,30,.88)',stroke:'rgba(147,160,181,.5)',lw:2,dash:[6,6],a:o.skel*A});
  if(p<=0)return;
  x.save();x.globalAlpha*=A;
  if(none){rr(X,Y,W,H,12,{fill:'rgba(8,16,30,.9)',stroke:GH_NO,lw:2,dash:[6,6],a:p});
    gh_fit(d.a,X+W/2,Y+H/2,W-24,20,'#9aa7bd',{w:800,a:seg(p,.4,.9)});x.restore();return}
  x.save();x.beginPath();x.rect(X-3,Y-3,(W+6)*p,H+6);x.clip();
  rr(X,Y,W,H,12,{fill:'rgba(8,16,30,.96)'});
  if(d.k==='sgs'){const g=x.createLinearGradient(X,0,X+W,0);g.addColorStop(0,gh_rgba(GH_CS,.42));g.addColorStop(.5,gh_rgba(GH_CS,.3));g.addColorStop(1,gh_rgba(GH_IP,.42));rr(X,Y,W,H,12,{fill:g})}
  else if(d.k==='mix'){x.save();x.beginPath();x.roundRect(X,Y,W,H,12);x.clip();for(let i=-6;i<14;i++){x.fillStyle=gh_rgba(i%2?GH_IP:GH_CS,.3);x.beginPath();x.moveTo(X+i*18,Y+H);x.lineTo(X+i*18+18,Y+H);x.lineTo(X+i*18+18+H,Y);x.lineTo(X+i*18+H,Y);x.closePath();x.fill()}x.restore()}
  else rr(X,Y,W,H,12,{fill:gh_rgba(col,.3)});
  const sc=(d.k==='sgs'||d.k==='mix')?'#E9D3A8':col;
  rr(X,Y,W,H,12,{stroke:sc,lw:2.8,glow:col,blur:10});
  x.restore();
  const ta=seg(p,.5,.95);
  if(d.b){gh_fit(d.a,X+W/2,Y+28,W-20,19,INK,{w:800,a:ta});gh_fit(d.b,X+W/2,Y+53,W-20,16,'#d9e2f3',{w:700,a:ta})}
  else gh_fit(d.a,X+W/2,Y+40,W-20,20,INK,{w:800,a:ta});
  if(p>=1)gh_flow(d.k,X,Y+H-17,W,t,col);
  x.restore()}

function gh_legend(a,y){if(a<=0)return;y=y||600;
  const L=[['アナログ',GH_AN,0],['回線交換（CS）',GH_CS,1],['パケット／IP',GH_IP,2],['両方が残る',GH_CS,3]],X=[205,435,745,1000];
  L.forEach((l,i)=>{const aa=a*seg(a,i*.12,i*.12+.5);if(aa<=0)return;x.save();x.globalAlpha*=aa;
    if(l[2]===3){rr(X[i],y-14,28,28,6,{fill:gh_rgba(GH_CS,.35),stroke:GH_CS,lw:2});x.save();x.beginPath();x.rect(X[i]+14,y-14,14,28);x.clip();rr(X[i],y-14,28,28,6,{fill:gh_rgba(GH_IP,.55)});x.restore();rr(X[i],y-14,28,28,6,{stroke:'#E9D3A8',lw:2})}
    else rr(X[i],y-14,28,28,6,{fill:gh_rgba(l[1],.4),stroke:l[1],lw:2.5});
    txt(l[0],X[i]+40,y+1,19,INK,{al:'left',w:700});x.restore()})}

// 全体の絵：年表＋3 本の帯。o.paint＝列ごとの塗り（0〜1）、o.hi＝強調する列、o.only＝'cs' で回線交換だけ光らせる
function gh_chart(u,t,o){
  K.timeline(730,118,1000,GH_TL,o.tk,{col:'#D9B84A'});
  const la=o.labels??1;
  GH_ROWS.forEach((s,r)=>txt(s,138,GH_Y0(r)+52,r===1?28:30,INK,{w:900,a:la}));
  for(let c=0;c<5;c++)for(let r=0;r<3;r++){
    const d=GH[c][r],pr=seg(o.paint[c],r*.18,r*.18+.6);
    let A=(o.hi!=null&&o.hi>=0&&c!==o.hi)?.5:1;
    if(o.only==='cs'&&!(d.k==='cs'||d.k==='mix'||d.k==='sgs'))A*=.2;
    gh_cell(c,r,pr,A,t,{skel:o.skel??0})}}

// 題の絵：3 本の細い帯が、左から世代ごとに塗りかわる
function gh_strip(t,k){
  const rows=[['an','cs','cs','mix','ip'],['none','cs','cs','sgs','ip'],['none','ip','ip','ip','ip']];
  rows.forEach((R,r)=>R.forEach((kd,c)=>{const p=seg(k,c*.18,c*.18+.3+.1);if(p<=0)return;const X=150+c*196,Y=430+r*50;
    x.save();x.beginPath();x.rect(X,Y-4,192*p,40);x.clip();
    if(kd==='none'||kd==='na')rr(X,Y,188,32,8,{stroke:GH_NO,lw:2,dash:[6,6]});
    else{rr(X,Y,188,32,8,{fill:gh_rgba(GH_COL[kd],.55),stroke:GH_COL[kd],lw:2,glow:GH_COL[kd],blur:8});if(kd==='mix'||kd==='sgs'){x.beginPath();x.rect(X+94,Y,94,32);x.fillStyle=gh_rgba(GH_IP,.7);x.fill()}}
    x.restore()}))}

// ============================================================ 1. 題
scene(6,'',TAG,(u,d,t)=>{K.bg('night',t,{ground:false});
  gh_strip(t,seg(u,1.2,4.2));
  title('世代の移りかわり','1Gから5Gまで、声とデータの運び方',seg(u,.4,1.4),{y:230,size:76,k:'移動通信の世代史',kc:'#D9B84A'})},'cool');
cap(.6,5.6,'世代が変わるたびに、声とデータの運び方は変わってきた。');ev(.5,'ping');ev(2,'whoosh');

// ============================================================ 2. つかみ
scene(12,'世代がかわると、何がかわるのか',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});
  K.qa(u,['声・SMS・データ。','世代が変わると、運び方はどう変わる？'],{sub:'1Gから5Gまで、いちばん大きな流れをつかむ',col:'#D9B84A'})},'warm');
cap(.6,6.4,'声、SMS、データ。この3つは、世代ごとに、どう運ばれてきたのか。');cap(6.8,11.6,'1Gから5Gまで、いちばん大きな流れを見ていこう。');ev(.8,'ping');ev(3,'tick');

// ============================================================ 3. 年表と 3 本の帯
scene(13,'年表と、3本の帯',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.2});
  gh_chart(u,t,{tk:seg(u,.5,4),paint:[0,0,0,0,0],skel:seg(u,5.2,6.4),labels:seg(u,4.6,5.6)});
  gh_legend(seg(u,7,11),600);
  const a=seg(u,11.2,11.9);pill('世代ごとに、帯の色が塗りかわる',640,660,'#D9B84A',{size:20,a})},'cool');
cap(.5,6.4,'見る道具は2つ。上に世代の年表、下に声・SMS・データの3本の帯。');cap(6.8,12.4,'色は、アナログ、回線交換、パケットとIP。世代ごとに塗りかわる。');ev(1,'tick');ev(5.4,'whoosh');ev(7.4,'tick');ev(8.6,'tick');

// ============================================================ 4. 1G
scene(13,'1G ＝ 声だけの時代',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.3});
  gh_chart(u,t,{tk:.12,paint:[seg(u,1.2,3.4),0,0,0,0],skel:1,hi:0});
  const a=seg(u,7.2,7.9)*(1-seg(u,9.2,9.6));pill('音声しかない時代',640,640,GH_AN,{size:22,a});
  const b=seg(u,9.6,10.3);pill('デジタル化は、2Gの革命だった',640,640,GH_CS,{size:22,a:b});
  },'warm');
cap(.5,6.4,'1980年代の1G。アナログの電波で、声だけを運んでいた。');cap(6.8,12.4,'SMSもデータも、まだ存在しない。音声しかない時代だった。');ev(1.4,'tick');ev(7.2,'ping');ev(9.6,'up');

// ============================================================ 5. 2G
scene(15,'2G ＝ 声がデジタルに、SMSが生まれる',TAG,(u,d,t)=>{K.bg('world',t,{dim:.5});
  gh_chart(u,t,{tk:seg(u,0,.6)*.2+.12,paint:[1,seg(u,1,3.6),0,0,0],skel:1,hi:1});
  const bk=seg(u,6.4,7.2);if(bk>0&&bk<1)K.burst(GH_CX(1),GH_Y0(1)+52,bk,GH_CS);
  K.stamp('SMS 誕生',GH_CX(1)+10,GH_Y0(1)+130,GH_CS,seg(u,6.4,7),{size:24,fade:seg(u,9,9.6)});
  const a=seg(u,7.8,8.5)*(1-seg(u,11.4,11.9));pill('SMSと国際ローミングの原型が、ここで完成',640,640,GH_CS,{size:20,a});
  const b=seg(u,12,12.7);pill('GSMの遺産は、今も生きている',640,640,'#D9B84A',{size:20,a:b})},'warm');
cap(.5,5.8,'1990年代の2G。声がデジタルになり、回線交換で運ばれた。');cap(6.2,10.6,'SMSが生まれた。運び方は、同じ回線交換の側だ。');cap(11,14.8,'データは、GPRSやEDGEで数百kbpsまで。');ev(1.2,'tick');ev(6.4,'ding');ev(8,'tick');ev(12,'ok');

// ============================================================ 6. 3G
scene(14,'3G ＝ パケット通信が本格化',TAG,(u,d,t)=>{K.bg('factory',t,{dim:.5});
  gh_chart(u,t,{tk:.5,paint:[1,1,seg(u,1,3.6),0,0],skel:1,hi:2});
  const a=seg(u,7,8);K.tcu(530,648,{s:.7,label:'IoT機器',a});
  K.link([[530,612],[530,570]],GH_CS,{k:seg(u,8,9),arrow:1,a});
  pill('初期のIoT機器の多くが、3Gモジュールを搭載',905,640,GH_CS,{size:19,a:seg(u,9.2,10)});
  pill('だから、3G停波がいま一大事になる',905,684,RED,{size:19,a:seg(u,11,11.8)})},'warm');
cap(.5,6,'2000年代の3G。声は回線交換のまま、データのパケット通信が本格化した。');cap(6.6,12.8,'初期のIoT機器の多くが、3Gのモジュールを積んでいた。');ev(1.2,'tick');ev(7.4,'ping');ev(11,'alarm');

// ============================================================ 7. 4G
scene(15,'4G ＝ データは完全IP、声とSMSは移りかわりの途中',TAG,(u,d,t)=>{K.bg('room',t,{dim:.5});
  gh_chart(u,t,{tk:.72,paint:[1,1,1,seg(u,1,3.6),0],skel:1,hi:3});
  const bk=seg(u,6.4,7.2);if(bk>0&&bk<1)K.burst(GH_CX(3),GH_Y0(1)+52,bk,GH_IP);
  const a=seg(u,10.6,11.3);K.callout(GH_CX(3),GH_Y0(0)+104,GH_CX(3)+210,GH_Y0(0)+150,'移りかわりの途中',GH_CS,{a,size:18});
  gh_legend(seg(u,4,6),600);
  pill('商用網の構成によって、CS機能が残る',640,656,GH_CS,{size:20,a:seg(u,12.2,13)})},'cool');
cap(.5,5.6,'2010年代の4G。データは、すべてIPになった。');cap(6,11,'SMSは、SGs方式からSMS over IPへと移っていく。');cap(11.4,14.8,'声も、CSFBからVoLTEへ移っていく。');ev(1.2,'tick');ev(6.4,'whoosh');ev(10.8,'tick');ev(12.4,'ping');

// ============================================================ 8. 5G
scene(14,'5G ＝ 声はVoNR、データは超高速',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.3});
  gh_chart(u,t,{tk:.92,paint:[1,1,1,1,seg(u,1,3.6)],skel:1,hi:4});
  const bk=seg(u,3.6,4.4);if(bk>0&&bk<1)K.burst(GH_CX(4),GH_Y0(0)+52,bk,GH_IP);
  K.rings(GH_CX(4),GH_Y0(2)+52,t,GH_IP,{n:2,max:60,a:seg(u,7,8)*.7,clip:[GH_X0(4),GH_Y0(2),188,104]});
  pill('ネットワークスライシング等、IoT向けの新しい武器',640,650,GH_IP,{size:20,a:seg(u,8.6,9.4)})},'bright');
cap(.5,6,'2020年代の5G。声はVoNR。EPSフォールバックも併用。');cap(6.4,12.8,'データは超高速・低遅延・大量接続。IoT向けの新しい武器もそろう。');ev(1.2,'tick');ev(3.8,'ding');ev(8.6,'ok');

// ============================================================ 9. 回線交換の領土
function gh_sq(cx,cy,kind,a){if(a<=0)return;x.save();x.globalAlpha*=a;
  if(kind==='none')rr(cx-17,cy-17,34,34,7,{stroke:GH_NO,lw:2,dash:[5,5]});
  else{rr(cx-17,cy-17,34,34,7,{fill:gh_rgba(GH_CS,.55),stroke:GH_CS,lw:2.5,glow:GH_CS,blur:8});
    if(kind==='half'){x.save();x.beginPath();x.rect(cx,cy-17,17,34);x.clip();rr(cx-17,cy-17,34,34,7,{fill:gh_rgba(GH_IP,.75)});x.restore();rr(cx-17,cy-17,34,34,7,{stroke:'#E9D3A8',lw:2.5})}}
  x.restore()}
scene(14,'回線交換の領土が、縮んでいく',TAG,(u,d,t)=>{K.bg('paper',t,{dim:.2});
  const k=seg(u,.6,1.6);
  gh_chart(u,t,{tk:1,paint:[1,1,1,1,1],skel:1,only:k>0?'cs':null});
  // only は、光らせる切りかえ（k で濃さを補う）
  const SQ=[['none','none'],['full','full'],['full','full'],['half','half'],['none','none']];
  txt('回線交換の帯',138,618,19,GH_CS,{w:900,a:seg(u,4.4,5)});
  SQ.forEach((s,c)=>{const a=seg(u,5+c*1.1,5.6+c*1.1);gh_sq(GH_CX(c)-26,618,s[0],a);gh_sq(GH_CX(c)+26,618,s[1],a)});
  const b=seg(u,10.6,11.3);rr(GH_X0(4)-4,GH_Y0(0)-6,196,326,16,{stroke:GH_IP,lw:3,dash:[9,6],a:b,glow:GH_IP});
  txt('図は説明用のイメージ',1240,700,14,DIM,{al:'right',a:seg(u,5,5.6)})},'deep');
cap(.5,6.4,'全体を見わたそう。回線交換の色が濃いのは、2Gと3Gの列だ。');cap(6.8,13.4,'4Gでは一部に減り、5Gの列に回線交換は出てこない。領土は縮んだ。');ev(1,'whoosh');ev(5.4,'tick');ev(8.8,'tick');ev(10.8,'ok');

// ============================================================ 10. 3G停波
scene(17,'3G停波 ＝ 網より機器のほうが長生き',TAG,(u,d,t)=>{K.bg('room',t,{dim:.5});
  const k=seg(u,1,5);
  K.bars(70,140,520,390,[{label:'網の寿命',v:.5,col:GH_CS,val:''},{label:'IoT機器の寿命',v:1,col:GH_IP,val:'10年超'}],k,{demo:true});
  pill('代わりの網に移れないと、CS音声・CS-SMSの機能を失う',330,610,RED,{size:19,a:seg(u,2.6,3.4)});
  txt('停波影響調査',940,150,26,'#D9B84A',{w:900,a:seg(u,6.4,7)});
  K.checklist(670,190,540,[{label:'音声（緊急通報を含む）',sub:'どの方式で？'},{label:'SMS',sub:'どの方式で？'},{label:'データ',sub:'どの方式で？'}],seg(u,7.4,15)*3,{rowH:96});
  txt('国・キャリアごとに、一つずつ潰す',940,520,22,GOLD2,{w:800,a:seg(u,13,13.8)})},'tense');
cap(.5,6,'代わりの網に移れないと、CS音声やCS-SMSに頼る機器は機能を失う。');cap(6.4,11.4,'機器の寿命は、網の寿命より長い。稼働10年超が当たり前だ。');cap(11.8,16.8,'声・SMS・データの方式を、国ごと、事業者ごとに確かめる。');ev(1.2,'tick');ev(2.8,'alarm');ev(8.4,'ok');ev(10.4,'ok');ev(12.4,'ok');

// ============================================================ 11. 落とし穴 ＝ 世代の名前は通称
scene(16,'落とし穴 ＝ 「4G」「5G」は通称',TAG,(u,d,t)=>{K.bg('desk',t,{dim:.3});
  K.table(110,130,{cols:[{label:'通称',w:170,al:'c'},{label:'正式なシステム名',w:360,al:'c',mono:true},{label:'リリース番号の例',w:420,al:'c'}],
    rows:[['2G','GSM','—'],['3G','UMTS','—'],['4G','EPS','LTE=Rel-8以降'],['5G','5GS','5G NR=Rel-15以降']],
    k:seg(u,1.2,8)*4,rowH:64,size:22,hl:[[3,1,GOLD],[2,2,GOLD]]});
  pill('仕様の検索は、3gpp.org の Specifications から',640,520,'#D9B84A',{size:20,a:seg(u,12,12.8)});
  pill('世代は通称。仕様は、正式名とリリース番号で探す',640,600,RED,{size:20,a:seg(u,9.6,10.4)})},'cool');
cap(.5,7,'世代の名前は通称。正式には、GSM、UMTS、EPS、5GSというシステム名だ。');cap(7.2,10.8,'仕様は、3GPPがリリース番号で管理している。');cap(11,15.8,'例：LTEはRel-8以降、5G NRはRel-15以降。');ev(1.6,'tick');ev(3.4,'tick');ev(5.2,'tick');ev(7,'tick');ev(9.8,'alarm');

// ============================================================ 12. まとめ
scene(12,'',TAG,(u,d,t)=>{K.bg('grid',t,{dim:.2});K.recap(u,['1G は、アナログで声だけを運んだ','2G で声がデジタルに。SMS が生まれた','4G でデータは完全 IP。回線交換は縮んだ','3G 停波は、網より長生きする機器の宿題'],{col:'#D9B84A',t0:.6,step:1.3})},'bright');
cap(.5,6.4,'声はアナログからデジタルへ。回線交換は、パケットに置きかわっていく。');cap(6.8,11.6,'その流れが、3G停波という宿題を生んだ。');ev(.8,'tick');ev(2.1,'tick');ev(3.4,'tick');ev(4.7,'ok');

// ============================================================ 13. しめ
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'塗りかわる、3本の帯。','世代史：回線交換から、パケット／IPへ'),'bright');
cap(.8,7,'運び方は、世代とともに入れかわる。その歴史を知ることが、第一歩だ。');ev(2,'big');
