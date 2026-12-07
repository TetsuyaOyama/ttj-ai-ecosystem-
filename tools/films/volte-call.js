const TAGC=['ONE VoLTE CALL',GOLD];
const XA=120,XTA=300,XIA=520,XIB=760,XTB=980,XB=1160,YS=300,YV=440;
function mini(cx,gy,sc,o={}){x.save();x.translate(cx,gy);x.scale(sc,sc);car(0,0,Object.assign({lights:1},o));x.restore()}
function phone(px,py,ring,a=1){const sh=ring?Math.sin(ring*40)*5:0;rr(px-26+sh,py-48,52,96,10,{fill:'rgba(8,16,30,.95)',stroke:ring?GOLD:INK,lw:3,a,glow:ring?GOLD:null});rr(px-18+sh,py-36,36,60,3,{fill:ring?'#3a2d08':'#111c30',a});circ(px+sh,py+36,4,DIM,{a})}
function stageC(t,o={}){bgPlant(t);const hl=o.hl||{},A=k=>hl[k]===0?.4:1;line(60,520,400,520,'rgba(92,195,199,.4)',2);line(880,520,1220,520,'rgba(92,195,199,.4)',2);
  mini(XA,520,.5,{a:A('a')});txt('かける側',XA,546,17,INK,{w:900});tower(XTA,520,150,'',{a:A('ta')});tower(XTB,520,150,'',{a:A('tb'),on:o.tbOn??1});phone(XB,470,o.ring||0);txt('受ける側',XB,546,17,INK,{w:900});
  box(XIA-100,190,200,80,'IMS',GOLD,{ly:30,sub:'かける側の網',size:24,glow:!!hl.ia});box(XIB-100,190,200,80,'IMS',TEAL,{ly:30,sub:'受ける側の網',size:24,glow:!!hl.ib});line(XIA+100,230,XIB-100,230,DIM,2,{dash:[4,8]});
  line(XTA,370,XIA-100,250,DIM,2,{dash:[4,8]});line(XTB,370,XIB+100,250,DIM,2,{dash:[4,8]})}
const SA=[[126,442],[XTA,370],[XIA-100,250]],SM=[[XIA+100,230],[XIB-100,230]],SB=[[XIB+100,250],[XTB,370],[XB,420]],FWD=SA.concat(SM,SB),BCK=[...FWD].reverse();
function msg(pts,p,label,col){if(p<=0||p>=1)return;const q=along(pts,ease(p));rr(q[0]-20,q[1]-14,40,28,5,{fill:'#1c2431',stroke:col,lw:2.5,glow:col});x.save();x.strokeStyle=col;x.lineWidth=2;x.beginPath();x.moveTo(q[0]-20,q[1]-14);x.lineTo(q[0],q[1]+2);x.lineTo(q[0]+20,q[1]-14);x.stroke();x.restore();if(label)pill(label,q[0],q[1]-38,col,{size:16})}
function voice(t,a,two=1){const P=[[126,442],[XTA,370],[XTA+40,YV+60],[XTB-40,YV+60],[XTB,370],[XB,420]];path(P,1,GOLD,16,{a:a*.2});path(P,1,GOLD,3,{a,glow:GOLD});if(a>=1)for(let i=0;i<10;i++){const p=((t*.3)+i/10)%1;const q=along(P,i%2&&two?1-p:p);circ(q[0],q[1],5,i%2&&two?TEAL:GOLD2,{glow:GOLD})}}

scene(6,'',TAGC,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5);for(let i=0;i<3;i++){const k=((t*.5)+i/3)%1;ring(640,500,30+k*120,GOLD,(1-k)*a*.8)}phone(640,500,t,a);title('VoLTEの通話1本','電話がつながるまでの数秒間',a,{y:220,size:84})},'cool');
cap(1,5.6,'番号を押してから、相手が出るまで。その数秒のあいだに、網の中では何が起きているのか。');ev(.6,'ping');ev(1.6,'ping');

scene(13,'前提 ＝ IMSに登録してある',TAGC,(u,d,t)=>{stageC(t,{hl:{ia:1,ib:1}});const a=seg(u,1,1.6);path(SA,1,TEAL,3,{a,dash:[8,8],off:-u*40});path([...SB].reverse(),1,TEAL,3,{a,dash:[8,8],off:-u*40});check(XIA,150,30,GREEN,seg(u,2.6,3.2));check(XIB,150,30,GREEN,seg(u,3.4,4));
  pill('合図を送るための道は、いつも開けてある',640,620,TEAL,{a:seg(u,5,5.6),size:20});pill('VoLTE：音声も、データと同じパケットで運ぶ',640,110,GOLD,{a:seg(u,8,8.6),size:19})},'cool');
cap(.5,6.4,'かける側も受ける側も、あらかじめIMSという通話の交換機に登録してある。合図を送る道は、いつも開いている。');cap(6.7,12.5,'VoLTEは、声もデータと同じパケットで運ぶ方式だ。だから、まず合図のやりとりから始まる。');ev(2.6,'ok');ev(3.4,'ok');ev(8,'tick');

scene(15,'発信 ＝ 「話したい」と伝える',TAGC,(u,d,t)=>{stageC(t,{hl:{ia:u>2.6&&u<6,ib:u>5.4&&u<8.4}});msg(SA,seg(u,1,3.2),'INVITE',GOLD);msg(SM,seg(u,3.6,5.6),'INVITE',GOLD);
  const a=seg(u,6,6.6);card(390,560,500,110,GOLD,a);txt('INVITE の中身',420,592,17,DIM,{al:'left',w:700,a});txt('だれに：相手の電話番号',420,622,19,INK,{al:'left',w:700,a});txt('どんな声で：使える音声の形式',420,650,19,INK,{al:'left',w:700,a});
  pill('相手の番号から、どの網の人かを調べる',640,110,TEAL,{a:seg(u,9,9.6),size:19})},'road');
cap(.5,6,'発信ボタンを押すと、INVITEという合図が飛ぶ。「この番号の人と話したい」。');cap(6.3,10.6,'合図には、相手の番号と、自分が使える音声の形式が書いてある。');cap(10.9,14.5,'IMSは、番号から相手の網を調べ、合図を引き渡す。');ev(1,'up');ev(3.6,'whoosh');ev(6,'tick');ev(9,'ok');

scene(15,'呼び出し ＝ 相手を探して、鳴らす',TAGC,(u,d,t)=>{const rg=u>8.6?t:0;stageC(t,{hl:{ib:u<8},ring:rg,tbOn:u>2?1:.4});
  if(u>1.4&&u<5)for(let i=0;i<3;i++){const k=((u-1.4)*.7+i/3)%1;ring(XTB,370,20+k*130,TEAL,(1-k)*.8)}pill('ページング：眠っている端末を呼ぶ',XTB,300-40,TEAL,{a:win(u,1.4,5,.3),size:16});
  msg(SB,seg(u,5.4,8.2),'INVITE',GOLD);msg(BCK,seg(u,9,12.6),'鳴らしています',TEAL);
  if(u>12.6){for(let i=0;i<2;i++){const k=((t*.6)+i/2)%1;ring(126,442,16+k*50,GOLD2,(1-k)*.8)}pill('プルルル…',XA,360,GOLD2,{size:17})}},'road');
cap(.5,5,'受ける側の端末は、眠っているかもしれない。まずページングで呼び起こす。');cap(5.3,9,'端末が応えたら、INVITEを届ける。着信音が鳴りはじめる。');cap(9.3,14.5,'「鳴らしています」の合図が、来た道を戻る。かけた側で呼び出し音が聞こえるのは、このときだ。');ev(1.4,'ping');ev(2.6,'ping');ev(5.4,'whoosh');ev(8.6,'wake');ev(9,'dn');ev(12.6,'ping');ev(13.6,'ping');

scene(14,'声の専用路 ＝ 遅れを保証する道',TAGC,(u,d,t)=>{stageC(t,{hl:{ia:1,ib:1},ring:u<13?t:0});const g=ease(seg(u,3,6));const P=[[126,442],[XTA,370],[XTA+40,YV+60],[XTB-40,YV+60],[XTB,370],[XB,420]];path(P,g,GOLD,16,{a:.2});path(P,g,GOLD,3,{glow:GOLD});
  arrow(XIA,272,XIA,YV+40,GOLD,{a:seg(u,1.4,2),dash:[6,6]});arrow(XIB,272,XIB,YV+40,GOLD,{a:seg(u,1.4,2),dash:[6,6]});pill('「声の道を作って」',640,360,GOLD,{a:win(u,1.4,6,.3),size:17});
  card(390,560,500,110,GOLD,seg(u,6.6,7.2));txt('声の専用路（専用ベアラ）',640,594,22,GOLD2,{w:900,a:seg(u,6.6,7.2)});txt('速さと遅れを保証。ほかのデータに割りこまれない',640,634,17,INK,{w:700,a:seg(u,6.6,7.2)})},'deep');
cap(.5,6.2,'呼び出しているあいだに、IMSは網に頼む。「この2人のために、声の道を作って」。');cap(6.5,13.5,'できるのは、声の専用路。速さと遅れが保証され、動画やダウンロードに割りこまれない。だから声が途切れない。');ev(1.4,'up');ev(3,'whoosh');ev(6.6,'big');

scene(13,'応答 ＝ 通話が始まる',TAGC,(u,d,t)=>{const on=u>5.6;stageC(t,{hl:{ia:1,ib:1},ring:u<1.4?t:0});voice(t,on?1:.5);if(u>1.4&&u<2.4)ring(XB,470,20+(u-1.4)*80,GREEN,1-(u-1.4));
  msg(BCK,seg(u,1.6,4.6),'200 OK（出ました）',GREEN);msg(FWD,seg(u,4.6,5.8),'',GREEN);banner('通話中',GREEN,seg(u,5.8,6.4),110,30);
  txt('もしもし',XA,372,20,GOLD2,{w:900,a:win(u,6.6,9,.3)});txt('はい',XB,372,20,TEAL,{w:900,a:win(u,8.4,11,.3)})},'bright');
cap(.5,5.4,'相手が出ると、「出ました」という合図が戻る。かけた側が確認を返す。');cap(5.7,12.5,'これで通話開始。ここまで、ふつうは2、3秒。声は専用路を、行きと帰りに流れはじめる。');ev(1.4,'click');ev(1.6,'dn');ev(4.6,'up');ev(5.8,'big');

scene(15,'声を運ぶ ＝ 20ミリ秒ごとの小包',TAGC,(u,d,t)=>{bgPlant(t);const a1=seg(u,.5,1.1),a2=seg(u,4,4.6),a3=seg(u,8,8.6);
  rr(80,180,460,160,12,{fill:'rgba(6,12,24,.9)',stroke:'rgba(127,168,245,.5)',lw:2,a:a1});x.save();x.globalAlpha=a1;x.strokeStyle=GOLD;x.lineWidth=3;x.shadowColor=GOLD;x.shadowBlur=10;x.beginPath();for(let k=0;k<=440;k+=3){const v=Math.sin(k*.05+t*4)*40*Math.sin(k*.013+t)*.9;k?x.lineTo(90+k,260+v):x.moveTo(90+k,260+v)}x.stroke();x.restore();txt('声の波',310,370,19,INK,{w:900,a:a1});
  for(let i=0;i<11;i++)line(90+i*44,190,90+i*44,330,'rgba(245,241,227,.35)',1.5,{a:a2,dash:[4,6]});txt('20ミリ秒ごとに区切る',310,160,18,TEAL,{w:900,a:a2});arrow(560,260,640,260,INK,{a:a2,lw:4});
  for(let i=0;i<6;i++){const p=((t*.25)+i/6)%1;rr(680+p*460,240,44,40,5,{fill:'#231b0c',stroke:GOLD,lw:2.5,a:a2*Math.min(p*8,1,(1-p)*8),glow:GOLD})}txt('1秒に50個の小包',900,330,19,GOLD2,{w:900,a:a2});
  card(200,450,880,150,TEAL,a3);txt('声の形式（コーデック）',240,490,19,DIM,{al:'left',w:700,a:a3});txt('声を小さく圧縮して、小包に詰める',240,530,22,INK,{al:'left',w:900,a:a3});txt('VoLTEは、昔の電話より高い音まで運べる。だから、こもらず聞こえる',240,568,18,TEAL,{al:'left',w:700,a:a3})},'cool');
cap(.5,7.4,'声は、20ミリ秒ごとに区切られ、圧縮されて小包になる。1秒に50個。');cap(7.7,14.5,'VoLTEの音声形式は、昔の電話より高い音まで運べる。相手の声がこもらず、はっきり聞こえるのはそのためだ。');ev(.5,'whoosh');ev(4,'tick');ev(8,'ok');

scene(12,'切る ＝ 道を片づける',TAGC,(u,d,t)=>{const off=seg(u,5,6.4);stageC(t,{hl:{ia:1,ib:1}});voice(t,1-off);msg(FWD,seg(u,1,4),'BYE（切ります）',RED);msg(BCK,seg(u,4.2,5.6),'',GREEN);
  pill('声の専用路は、すぐに返す',640,620,TEAL,{a:seg(u,6.6,7.2),size:20});pill('合図の道は、そのまま残る',640,110,GOLD,{a:seg(u,8.4,9),size:19});if(u>6.4){path(SA,1,TEAL,3,{dash:[8,8],off:-u*40});path([...SB].reverse(),1,TEAL,3,{dash:[8,8],off:-u*40})}},'cool');
cap(.5,5.6,'どちらかが切ると、BYEという合図が飛ぶ。');cap(5.9,11.5,'声の専用路はすぐに片づけ、網に返す。合図の道だけが残り、次の着信を待つ。');ev(1,'dn');ev(5,'drop');ev(6.6,'ok');

scene(14,'つながらないとき',TAGC,(u,d,t)=>{bgPlant(t);const C=[['VoLTEが使えない場所','3Gに切り替えて、通話をつなぐ','CSフォールバック',GOLD],['緊急通報','ほかの通話より優先して通す','位置の情報も一緒に送る',RED],['相手が圏外・電源オフ','しばらく探して、見つからなければ','留守番電話や案内へ',TEAL]];
  C.forEach((c,i)=>{const a=out(seg(u,.6+i*3.4,1.4+i*3.4)),px=60+i*395;card(px,170,365,340,c[3],a);txt(c[0],px+182,230,23,c[3],{w:900,a});line(px+24,266,px+341,266,c[3],1.5,{a:a*.6});txt(c[1],px+182,330,18,INK,{w:700,a});txt(c[2],px+182,400,21,INK,{w:900,a})});
  txt('つながることが、何より優先',640,600,28,INK,{w:900,a:seg(u,10.8,11.6),glow:GOLD})},'tense');
cap(.5,6.6,'VoLTEが使えない場所では、3Gに切り替えて通話をつなぐ。緊急通報は、ほかの通話より優先される。');cap(6.9,13.5,'相手が圏外なら、しばらく探してから、留守番電話や案内に回す。どんなときも、つなぐ努力が続く。');ev(.6,'tick');ev(4,'alarm');ev(7.4,'tick');ev(10.8,'ok');

scene(14,'',TAGC,(u,d,t)=>{endcard(u,t,'合図で道を作り、声を小包で運ぶ。','VoLTEの通話1本：呼ぶ・鳴らす・話す・片づける')},'bright');
cap(.8,6.5,'「もしもし」の一言の裏で、これだけのやりとりが、数秒で終わっている。');ev(2,'big');
