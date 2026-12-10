const TAGF=['FAILOVER AND RECOVERY',BLUE];
// ---------- 台本内の小さな部品（fr 接頭辞）----------
function frNote(a=1){txt('図は説明用のイメージ',1244,702,18,DIM,{al:'right',w:700,a})}
function frX(px,py,s,a=1,lw=6){line(px-s,py-s,px+s,py+s,RED,lw,{a});line(px+s,py-s,px-s,py+s,RED,lw,{a})}
// 装置の箱（中心指定）。st=1 で止まった表示（灰色＋赤い×）
function frDev(px,py,w,h,label,col,a=1,st=0,o={}){const c=st?DIM:col;rr(px-w/2,py-h/2,w,h,12,{fill:'rgba(8,16,30,.95)',stroke:c,lw:3.2,a,glow:(!st&&o.glow)?col:null});
  if(label)txt(label,px+(o.lx||0),py+(o.ly||0),o.size||34,st?DIM:INK,{w:900,a,al:o.al});if(st)frX(px+(o.xx||0),py,o.xs||15,a)}
// 状態の札（金）。hollow=空の枠、dead=灰色
function frTok(px,py,a=1,o={}){const c=o.col||GOLD,w=o.w||36,h=o.h||26;
  if(o.hollow){rr(px-w/2,py-h/2,w,h,5,{stroke:c,lw:2.4,a,dash:[5,4]});return}
  const dd=o.dead||0;rr(px-w/2,py-h/2,w,h,5,{fill:dd?'#555b68':c,a:a*(dd?.85:1),glow:dd?null:c,blur:10});
  line(px-w*.26,py,px+w*.26,py,dd?'#2b303a':'rgba(27,32,41,.8)',3.5,{a})}
// 札が割れて落ちる。k:0→1
function frBreak(px,py,k,a=1,o={}){const w=o.w||36,h=o.h||26,c=o.col||GOLD;if(k<=0){frTok(px,py,a,o);return}
  for(const s of[-1,1]){x.save();x.globalAlpha*=a*(1-seg(k,.55,1));x.translate(px+s*w*.25*(1+k*1.4),py+k*k*70);x.rotate(s*k*1.2);
    x.fillStyle=mix(c,'#555b68',seg(k,0,.35));x.beginPath();const xo=s*w*.25,xi=-s*w*.25;x.moveTo(xo,-h/2);x.lineTo(xi,-h/2);x.lineTo(xi*.2,0);x.lineTo(xi,h/2);x.lineTo(xo,h/2);x.closePath();x.fill();x.restore()}}
function frLamp(px,py,on,col,a=1,r=15){const k=clamp(on);circ(px,py,r,mix('#2a3447',col,k),{a,glow:k>.5?col:null,blur:16});circ(px,py,r,'rgba(255,255,255,.28)',{stroke:1,lw:1.5,a})}
// 小さな端末
function frPh(px,py,a=1,o={}){const s=o.s||1,col=o.col||TEAL,on=o.on??1;rr(px-17*s,py-28*s,34*s,56*s,7*s,{fill:'rgba(8,16,30,.95)',stroke:on?col:DIM,lw:Math.max(1.6,2.6*s),a,glow:on&&o.glow?col:null});rr(px-12*s,py-21*s,24*s,36*s,3*s,{fill:on?(o.fill||'#10303a'):'#111c30',a});circ(px,py+22*s,2.6*s,on?col:DIM,{a})}
// 大きな端末。bars=電波の棒（0〜4）
function frPhone(px,py,s,a=1,bars=4,col=TEAL){rr(px-34*s,py-58*s,68*s,116*s,12*s,{fill:'rgba(8,16,30,.95)',stroke:col,lw:3.4,a,glow:col,blur:14});rr(px-27*s,py-47*s,54*s,86*s,5*s,{fill:'#10303a',a});
  for(let i=0;i<4;i++){const h=(7+i*7)*s;rr(px-21*s+i*12*s,py-15*s-h,8*s,h,2,{fill:i<bars?GREEN:'#2a3447',a,glow:i<bars?GREEN:null,blur:8})}circ(px,py+48*s,3.4*s,col,{a})}
function frBolt(px,py,k,a=1){x.save();x.globalAlpha*=a;x.translate(px,py);x.scale(k,k);x.fillStyle=RED;x.shadowColor=RED;x.shadowBlur=22;x.beginPath();x.moveTo(8,-40);x.lineTo(-18,6);x.lineTo(-3,6);x.lineTo(-12,40);x.lineTo(18,-8);x.lineTo(3,-8);x.lineTo(14,-40);x.closePath();x.fill();x.restore()}
// 名簿の 1 行。on=1 で登録あり、0 で空欄（赤い破線）
function frRow(px,py,w,on,a=1,hi=0){if(on>0){rr(px,py-19,w,38,8,{fill:'rgba(147,160,181,.10)',stroke:hi?GOLD:'rgba(147,160,181,.35)',lw:hi?3:1.6,a:a*on,glow:hi?GOLD:null,blur:12});frPh(px+30,py,a*on,{s:.5,col:hi?GOLD:TEAL});rr(px+62,py-7,w-190,14,6,{fill:hi?GOLD:'rgba(147,160,181,.45)',a:a*on});check(px+w-34,py+2,20,GREEN,a*on)}
  if(on<1)rr(px,py-19,w,38,8,{stroke:RED,lw:2.2,dash:[7,6],a:a*(1-on)})}
function frPerson(px,py,col,a=1){circ(px,py-30,17,col,{stroke:1,lw:3.4,a,glow:col});x.save();x.globalAlpha*=a;x.strokeStyle=col;x.lineWidth=3.4;x.shadowColor=col;x.shadowBlur=10;x.beginPath();x.arc(px,py+30,34,Math.PI*1.12,Math.PI*1.88);x.stroke();x.restore()}
function frKey(u,K){if(u<=K[0][0])return[K[0][1],K[0][2]];for(let i=0;i<K.length-1;i++){if(u<K[i+1][0]){const f=ease(seg(u,K[i][0],K[i+1][0]));return[K[i][1]+(K[i+1][1]-K[i][1])*f,K[i][2]+(K[i+1][2]-K[i][2])*f]}}const L=K[K.length-1];return[L[1],L[2]]}
// 場面 8 の粒の時刻表（絵の都合）。受け側は 1 秒あたり 6 個までさばける、という決まりで受理か溢れかを決める
function fr8Build(rel){const arr=rel.map(r=>r+1),acc=[],okT=[];for(let i=0;i<rel.length;i++){const c=okT.filter(q=>q>arr[i]-1&&q<=arr[i]).length;if(c<6){acc.push(1);okT.push(arr[i])}else acc.push(0)}return{rel,arr,acc}}
const FR8A=(()=>{const r=[];for(let i=0;i<18;i++)r.push(1+i*.08);return fr8Build(r)})();
const FR8B=(()=>{const r=[],gap=[.45,.3,.24,.2],cnt=[3,4,5,6];let tt=5.5;for(let s=0;s<4;s++)for(let k=0;k<cnt[s];k++){r.push(tt);tt+=gap[s]}return fr8Build(r)})();

// ===== 1 題 =====
scene(6,'',TAGF,(u,d,t)=>{bgPlant(t);const a=seg(u,.5,1.5),LY=[450,535,620],DX=640,dead=u>2.6&&u<4.6;
  LY.forEach(y=>line(120,y,1160,y,'rgba(147,160,181,.25)',2,{a,dash:[3,10]}));
  for(let i=0;i<3;i++)for(let n=0;n<12;n++){const b=n*.5+i*.17,p=(u-b)*.27;if(p<0||p>1)continue;const xx=120+p*1040;let y=LY[i];
    if(i===1){const td=b+(380-120)/1040/.27,det=td>=2.4&&td<4.6;if(det)y=LY[1]+((n%2?LY[0]:LY[2])-LY[1])*ease(seg(xx,380,520));else if(dead&&xx>560&&xx<720)continue}
    circ(xx,y,8,TEAL,{glow:TEAL,a:a*Math.min(1,p*10,(1-p)*10)})}
  LY.forEach((y,i)=>frDev(DX,y,150,58,'ABC'[i],BLUE,a,i===1&&dead?1:0,{size:30,lx:-30,xx:42,xs:13}));
  const rg=seg(u,4.6,5.4);if(rg>0&&rg<1)ring(DX,LY[1],40+rg*50,GREEN,1-rg);
  title('冗長と復旧','倒れ方と、戻し方を設計する',a,{y:250,size:84,k:'FAILING AND COMING BACK'})},'deep');
cap(.9,5.9,'1台が倒れても続く。それだけでは足りない。倒れ方と、戻し方を先に設計する。');ev(.6,'ding');ev(2.6,'dn');ev(4.6,'up');

// ===== 2 同じ故障でも、結果が違う =====
scene(11,'同じ故障でも、結果が違う',TAGF,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1)),FT=3.6;
  [{c:302,tag:'状態を渡してある',col:GREEN,ok:1},{c:528,tag:'状態は、A の中だけ',col:RED,ok:0}].forEach(L=>{const c=L.c,yA=c-52,yB=c+52,TX=[640,740,840],PY=[c-62,c,c+62],dead=u>FT?1:0;
    txt(L.tag,60,c-112,32,L.col,{al:'left',w:900,a:a0});
    // 端末と線
    const toA=1-seg(u,FT,FT+.3),toB=L.ok?seg(u,FT,FT+.3):seg(u,FT+1.8,FT+2.4);
    PY.forEach((py,i)=>{const fl=!L.ok&&u>FT+.2&&u<FT+1.9?Math.abs(Math.sin((u-FT)*9)):0;frPh(150,py,a0,{col:fl>.5?RED:TEAL});if(fl>0)ring(150,py,36+fl*8,RED,fl*.8,3);
      line(182,py,430,yA,TEAL,3,{a:a0*toA*.8});if(toB>0)path([[182,py],[430,yB]],toB,TEAL,3,{a:a0*.8})});
    // 装置 A・B
    frDev(690,yA,520,76,'',BLUE,a0,dead,{});frDev(690,yB,520,76,'',BLUE,a0,0,{});txt('A',490,yA,40,dead?DIM:INK,{w:900,a:a0});txt('B',490,yB,40,INK,{w:900,a:a0});
    TX.forEach((tx,i)=>{
      if(L.ok){const q=seg(u,1.4+i*.4,2.3+i*.4);frTok(tx,yB,a0,{hollow:1,col:GOLD,w:56,h:38});if(q>0&&q<1){const p=along([[tx,yA],[tx+50,c],[tx,yB]],ease(q));frTok(p[0],p[1],a0,{w:56,h:38})}else if(q>=1)frTok(tx,yB,a0,{w:56,h:38});
        frTok(tx,yA,a0,{dead:dead,w:56,h:38});}
      else{const k=seg(u,FT,FT+1.1);frBreak(tx,yA,k,a0,{w:56,h:38});const q=seg(u,FT+2.4+i*.35,FT+2.9+i*.35);if(q>0)frTok(tx,yB,a0*q,{w:56,h:38})}});
    if(dead)frX(690,yA,20,a0);
    // 結果
    if(L.ok){txt('続く',1120,c,60,GREEN,{w:900,a:seg(u,FT+.6,FT+1.2),glow:GREEN})}
    else{txt('再接続',1120,c,60,RED,{w:900,a:seg(u,FT+.8,FT+1.4),glow:RED})}});
  txt('最初に問う：状態は、どこにある？',640,664,38,GOLD,{w:900,a:seg(u,8,8.8),glow:GOLD})},'cool');
cap(.5,5.6,'同じ故障でも、結果が違う。別の装置が受け持っても、状態が続くとは限らない。');cap(5.8,10.6,'状態が引き継がれなければ、利用者の側では再接続になる。');ev(1.5,'tick');ev(1.9,'tick');ev(2.3,'tick');ev(3.6,'dn');ev(4.6,'ok');ev(6,'blip');ev(6.4,'blip');ev(6.8,'blip');

// ===== 3 状態の置き場所ごとの被害 =====
scene(12,'状態の置き場所ごとに、倒れたときの影響を見る',TAGF,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1)),X=[150,395,640,885,1130],BY=398;
  const N=[['移動管理の装置','MME／AMF'],['出口の装置',''],['加入者','データベース'],['DNS',''],['端末','']];
  const TAGS=['接続の状態','セッション','契約データ','装置選びの情報','「登録済み」'];
  const CQ=[['端末は','再接続になる'],['セッションが消え','端末は張り直す'],['一部の回線が','古い値で動く'],['冗長の切替が','働かない'],['不整合が残る','']];
  const COL=[BLUE,TEAL,GOLD,GREEN,RED],TS=[1.4,3.2,5,6.8];
  X.forEach((px,i)=>{
    if(N[i][1]){txt(N[i][0],px,200,32,COL[i],{w:900,a:a0});txt(N[i][1],px,236,28,DIM,{w:700,a:a0})}else txt(N[i][0],px,218,34,COL[i],{w:900,a:a0});
    const st=i<4&&u>TS[i]?1:0;frDev(px,BY,190,112,'',COL[i],a0,st,{xx:0,xs:22});
    if(i<4){const k=seg(u,TS[i],TS[i]+1);frBreak(px,BY,k,a0,{w:72,h:46});if(st)frX(px,BY,22,a0*seg(u,TS[i]+.3,TS[i]+.6))}
    else{frTok(px,BY,a0,{w:72,h:46});const pu=seg(u,8.8,9.4);if(pu>0){ring(px,BY,50+Math.sin(u*5)*5,GOLD,pu*.8,3)}}
    txt(TAGS[i],px,486,28,DIM,{w:700,a:a0});
    const ca=i<4?seg(u,TS[i]+.7,TS[i]+1.3):seg(u,9.2,9.8);txt(CQ[i][0],px,546,i<4?30:34,RED,{w:900,a:ca});if(CQ[i][1])txt(CQ[i][1],px,586,30,RED,{w:900,a:ca})});
  // 試験の探り針と落雷
  const ix=Math.min(3,Math.max(0,Math.floor((u-1.4)/1.8))),q=((u-1.4)%1.8)/1.8;let pxp;if(u<1.4)pxp=X[0];else if(u>=6.8+.9)pxp=X[4];else pxp=X[ix]+(X[Math.min(4,ix+1)]-X[ix])*ease(seg(q,.5,1));if(u>=8.6)pxp=X[4];
  const pa=a0*seg(u,.6,1.1)*(1-seg(u,9.6,10));if(pa>0){x.save();x.globalAlpha*=pa;x.fillStyle=RED;x.beginPath();x.moveTo(pxp-15,304);x.lineTo(pxp+15,304);x.lineTo(pxp,334);x.closePath();x.fill();x.restore()}
  TS.forEach(ts=>{const k=seg(u,ts-.15,ts+.1)*(1-seg(u,ts+.1,ts+.7));if(k>0){const i=TS.indexOf(ts);frBolt(X[i],BY-88,1.2+.5*k,k)}});
  txt('網が忘れても、端末は気づかない',640,676,38,RED,{w:900,a:seg(u,10,10.7),glow:RED});
  // 網の側の空いた札（端末とのずれ）
  if(u>10){const pa2=seg(u,10,10.8);path([[X[4],606],[X[4],628],[X[0],628],[X[0],606]],pa2,RED,4,{dash:[9,8],a:.9})}},'warm');
cap(.4,6.6,'状態の置き場所ごとに、倒れたときの影響は違う。1か所ずつ、止めて見る。');cap(6.8,11.8,'DNS は、誤りや期限切れで切替が働かない。端末は、網が忘れても気づかない。');ev(1.4,'thud');ev(3.2,'thud');ev(5,'thud');ev(6.8,'thud');ev(8.9,'ping');ev(10,'no');

// ===== 4 再起動した事実を伝える =====
scene(10,'再起動した事実を、相手に伝える',TAGF,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1));
  [{cx:330,title:'伝える手順がある',col:GREEN,yes:1},{cx:950,title:'伝える手順がない',col:RED,yes:0}].forEach(C=>{const cx=C.cx,dark=u>1&&u<2.4;
    txt(C.title,cx,192,34,C.col,{w:900,a:a0});
    // 再起動した装置
    rr(cx-150,230,300,80,12,{fill:'rgba(8,16,30,.95)',stroke:dark?DIM:BLUE,lw:3.2,a:a0,glow:dark?null:BLUE,blur:12});
    txt('再起動した装置',cx,270,30,dark?DIM:INK,{w:900,a:a0});
    if(dark){x.save();x.globalAlpha*=a0;x.strokeStyle=GOLD;x.lineWidth=4;x.lineCap='round';x.beginPath();x.arc(cx+125,270,12,u*7,u*7+4);x.stroke();x.restore()}
    // 相手の装置と、古い札
    rr(cx-230,420,460,200,14,{fill:'rgba(8,16,30,.95)',stroke:TEAL,lw:3.2,a:a0});txt('相手の装置',cx,452,30,TEAL,{w:900,a:a0});
    const sw=C.yes?seg(u,3.6,4.9):0,swx=cx-215+430*sw;
    for(let r=0;r<2;r++)for(let c=0;c<4;c++){const gx=cx-135+c*90,gy=502+r*48;let al=1;if(C.yes)al=1-seg(swx,gx-20,gx+20);
      frTok(gx,gy,a0*al*(C.yes||u<3.6?1:.55),{hollow:1,col:C.yes||u<3.6?GOLD:DIM,w:56,h:36});if(!C.yes&&u>3.6)line(gx-14,gy,gx+14,gy,DIM,3,{a:a0*.6})}
    if(C.yes&&sw>0&&sw<1){line(swx,470,swx,600,GREEN,4,{glow:GREEN,a:.9});circ(swx,600,6,GREEN,{glow:GREEN})}
    txt(C.yes?(u>5?'掃除された':'古いセッション'):(u>5.4?'残り続ける':'古いセッション'),cx,598,28,C.yes?(u>5?GREEN:DIM):(u>5.4?RED:DIM),{w:900,a:a0});
    // 通知
    if(C.yes){arrow(cx,316,cx,414,GREEN,{a:a0*seg(u,2.2,2.6),lw:4,h:14});const q=seg(u,2.5,3.6);if(q>0&&q<1){const p=along([[cx,316],[cx,414]],ease(q));circ(p[0],p[1],11,GOLD,{glow:GOLD,blur:24});ring(p[0],p[1],14+q*22,GOLD,1-q,3)}
      txt('再起動を伝える',cx+30,366,28,GOLD,{al:'left',w:900,a:seg(u,2.6,3.2)})}
    else{arrow(cx,316,cx,414,DIM,{a:a0*seg(u,2.2,2.6)*.6,lw:4,h:14,dash:[6,8]});const xa=seg(u,2.6,3.2);if(xa>0)frX(cx,366,16,xa);txt('伝えない',cx+30,366,28,RED,{al:'left',w:900,a:xa})}});
  txt('復旧の手順：TS 23.007',1244,702,20,DIM,{al:'right',w:700,a:seg(u,6,6.6)});
  pill('復旧の手順に、「再起動の事実を伝える」を入れる',640,664,GOLD,{a:seg(u,7.2,7.9),size:30})},'cool');
cap(.4,3.6,'再起動した装置は、その事実を相手に伝える。');cap(3.8,6.6,'相手は、古いセッションを掃除する。');cap(6.8,9.6,'この手順がないと、古い状態が残り続ける。');ev(1,'dn');ev(2.4,'wake');ev(3.4,'whoosh');ev(4.6,'ok');ev(5.4,'no');

// ===== 5 沈黙の不通 =====
scene(13,'沈黙の不通は、アラームが出ない',TAGF,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1)),CX=700,CW=540;
  // 端末
  frPhone(165,340,1.7,a0,4);txt('網につながっている',165,478,28,GREEN,{w:900,a:a0});
  // 名簿
  rr(CX,180,CW,272,16,{fill:'rgba(8,16,30,.94)',stroke:BLUE,lw:3,a:a0});txt('網の登録名簿',CX+30,212,30,BLUE,{al:'left',w:900,a:a0});
  const rs=[262,312,362,412],fk=u>1.3&&u<2.2?.35+.35*Math.abs(Math.sin(u*14)):1,forgot=seg(u,2,2.5);
  rs.forEach((ry,i)=>{if(i===1)frRow(CX+24,ry,CW-48,1-forgot,a0*fk,1);else frRow(CX+24,ry,CW-48,1,a0*fk,0)});
  if(forgot>.2)txt('忘れた',CX+110,312,28,RED,{w:900,a:a0*seg(u,2.4,2.9)});
  if(u>1.3&&u<2.3)txt('網が再起動',CX+CW-30,212,24,GOLD,{al:'right',w:900,a:a0});
  // 発信：通る
  const on1=seg(u,2.8,3.4);if(on1>0){arrow(225,290,692,290,GREEN,{a:on1*.5,lw:3,h:12});for(let j=0;j<4;j++){const p=((u-2.8)*.4+j/4)%1;circ(225+p*467,290,8,GREEN,{glow:GREEN,a:on1*Math.min(1,p*8,(1-p)*8)})}
    txt('発信：できる',455,250,32,GREEN,{w:900,a:on1})}
  // 着信：呼べない
  const on2=seg(u,2.8,3.4);if(on2>0)arrow(692,400,225,400,DIM,{a:on2*.45,lw:3,h:12,dash:[8,8]});
  [4.4,6.4,8.2].forEach((ts,k)=>{const sc=seg(u,ts,ts+(k?.6:1.0));if(sc>0&&sc<1){const sy=240+sc*190;line(CX+16,sy,CX+CW-16,sy,TEAL,3,{glow:TEAL,a:.9});pill('名簿を見る',CX+CW-100,sy-24,TEAL,{size:22})}
    const q=seg(u,ts+(k?.6:1.0),ts+(k?1.3:1.7));
    if(sc>=1){const qa=1-seg(u,ts+(k?1.8:2.3),ts+(k?2.2:2.7));txt('？',CX+330,312,46,RED,{w:900,a:qa*seg(u,ts+(k?.6:1),ts+(k?.9:1.3))})}
    if(q>0&&u<ts+(k?2.4:2.9)){const bx=688-Math.sin(q*Math.PI)*38*(q<.6?1:0)-(q>=.6?0:0),sh=q>=.55?Math.sin(q*40)*3:0;const al=1-seg(u,ts+(k?1.8:2.3),ts+(k?2.3:2.8));pill('着信',bx-48+sh,400,GOLD,{size:26,a:al});if(q>=.55)frX(bx-124,400,16,al)}});
  txt('着信：できない',455,444,32,RED,{w:900,a:seg(u,5.4,6)});
  // 監視：全部緑
  rr(CX,478,CW,212,16,{fill:'rgba(8,16,30,.94)',stroke:GREEN,lw:2.6,a:a0});txt('網の側の監視',CX+30,510,30,GREEN,{al:'left',w:900,a:a0});
  for(let i=0;i<8;i++)frLamp(CX+60+i*62,566,.9+.1*Math.sin(t*2+i),GREEN,a0,16);
  txt('アラーム 0 件',CX+CW/2,640,46,GREEN,{w:900,a:a0,glow:GREEN});
  // 時計と苦情
  const ang=u*.5+Math.pow(seg(u,7,10),2)*30;circ(110,600,50,'rgba(8,16,30,.95)',{a:a0});circ(110,600,50,DIM,{stroke:1,lw:3,a:a0});for(let i=0;i<12;i++){const q=i/12*Math.PI*2;line(110+Math.cos(q)*38,600+Math.sin(q)*38,110+Math.cos(q)*45,600+Math.sin(q)*45,DIM,2,{a:a0})}
  line(110,600,110+Math.cos(ang)*34,600+Math.sin(ang)*34,GOLD2,4,{a:a0});line(110,600,110+Math.cos(ang/12)*22,600+Math.sin(ang/12)*22,GOLD2,5,{a:a0});circ(110,600,5,GOLD2,{a:a0});
  const tl=seg(u,3.2,3.8);if(tl>0){for(let j=0;j<6;j++){const p=((ang/(Math.PI*2))*.5+j/6)%1;circ(200+p*300,600,6,DIM,{a:tl*.8*Math.min(1,p*6,(1-p)*6)})}}
  const pp=seg(u,9.6,10.2);if(pp>0){frPerson(590,606,RED,pp);pill('着信しない',590,530,RED,{size:28,a:seg(u,10.1,10.6)})}
  txt('苦情が出るまで、気づけない',330,672,30,RED,{w:900,a:seg(u,10.8,11.5),glow:RED}) },'tense');
cap(.5,6.4,'端末が再起動に気づかないと、発信はできるのに着信できない。沈黙の不通だ。');cap(6.7,12.4,'装置は正常で、アラームも出ない。利用者の苦情が出るまで、気づけない。');ev(1.3,'dn');ev(2,'no');ev(2.8,'tick');ev(5.4,'thud');ev(7.2,'thud');ev(9,'thud');ev(10.2,'no');

// ===== 6 対策は 2 つ =====
scene(11,'見えない不通を、見えるようにする',TAGF,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1));
  line(60,432,1220,432,'rgba(147,160,181,.3)',2,{a:a0,dash:[4,10]});
  // ① 網の側から再登録を促す
  txt('① 網の側から、再登録を促す',60,196,34,GOLD,{al:'left',w:900,a:a0});
  const fill=seg(u,4.6,5.2);frPhone(180,330,1.25,a0,4);
  line(272,312,722,312,'rgba(147,160,181,.35)',2,{a:a0,dash:[4,9]});line(272,360,722,360,'rgba(147,160,181,.35)',2,{a:a0,dash:[4,9]});
  rr(730,246,470,170,16,{fill:'rgba(8,16,30,.94)',stroke:BLUE,lw:3,a:a0});txt('網の名簿',765,280,30,BLUE,{al:'left',w:900,a:a0});frRow(756,355,418,fill,a0,1);
  const p1=seg(u,1.4,2.8);if(p1>0&&p1<1){const q=along([[722,312],[278,312]],ease(p1));circ(q[0],q[1],12,GOLD,{glow:GOLD,blur:24});ring(q[0],q[1],16+p1*22,GOLD,1-p1,3)}
  const fl=seg(u,2.8,3.3)*(1-seg(u,3.3,3.9));if(fl>0)ring(180,330,80+fl*22,GOLD,fl,4);
  const p2=seg(u,3.6,4.8);if(p2>0&&p2<1){const q=along([[278,360],[722,360]],ease(p2));circ(q[0],q[1],11,GREEN,{glow:GREEN,blur:20})}
  // ② 利用者の側から、着信を試す
  txt('② 着信の成功を、利用者の側から確かめる試験',60,466,34,GOLD,{al:'left',w:900,a:a0});
  frDev(190,592,220,110,'試験',GOLD,a0,0,{size:36,ly:16});
  frLamp(274,548,seg(u,7.8,8.2),RED,a0,15);
  frDev(640,592,280,110,'網',BLUE,a0,0,{size:36,ly:16});for(let i=0;i<4;i++)frLamp(560+i*53,548,1,GREEN,a0,12);
  frPhone(1090,592,.95,a0,4);
  line(310,592,498,592,'rgba(147,160,181,.4)',2,{a:a0,dash:[4,9]});line(782,592,1034,592,'rgba(147,160,181,.4)',2,{a:a0,dash:[4,9]});
  const c1=seg(u,5.6,6.8);if(c1>0&&c1<1){const q=along([[310,592],[498,592]],ease(c1));circ(q[0],q[1],10,GOLD,{glow:GOLD});pill('着信',q[0],q[1]-46,GOLD,{size:26})}
  const c2=seg(u,6.9,7.7);if(c2>0&&u<8.4){const q=along([[782,592],[880,592]],ease(c2));circ(q[0],q[1],10,GOLD,{glow:GOLD,a:1-seg(u,7.7,8.4)});frX(912,592,18,seg(u,7.6,7.9)*(1-seg(u,8.6,9.2)))}
  txt('失敗が、見える',190,672,30,RED,{w:900,a:seg(u,8.2,8.8)});
  txt('網の灯は、緑のまま',640,672,30,GREEN,{w:900,a:seg(u,8.2,8.8)}) },'warm');
cap(.5,5.6,'1つめは、網の側から再登録を促すしくみ。復旧の手順に組み込む。');cap(5.8,10.6,'2つめは、着信の成功を利用者の側から確かめる試験。これも手順に入れる。');ev(1.4,'whoosh');ev(3.2,'ping');ev(4.8,'ok');ev(5.6,'whoosh');ev(7.7,'no');ev(8,'alarm');

// ===== 7 加入者データベースの冗長 =====
scene(12,'加入者データベースの冗長：2つの難しさ',TAGF,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1)),z=1-seg(u,5.2,5.7);
  const chip=(px,py,col,a=1)=>rr(px-34,py-18,68,36,7,{fill:col,a,glow:col,blur:12});
  const rep=(px,py,lab,a=1)=>{rr(px-110,py-65,220,130,12,{fill:'rgba(8,16,30,.95)',stroke:TEAL,lw:3,a});txt(lab,px,py-32,30,INK,{w:900,a})};
  if(z>0){x.save();x.globalAlpha*=z;
  line(640,176,640,620,'rgba(147,160,181,.3)',2,{a:a0,dash:[4,10]});
  txt('複製の遅れ',320,190,36,GOLD,{w:900,a:a0});txt('同時書き込みの衝突',960,190,36,RED,{w:900,a:a0});
  // 左：複製の遅れ
  const R1=[150,350],R2=[490,350],w1=seg(u,.9,1.3),arr=seg(u,1.4,4.2);
  rep(R1[0],R1[1],'複製 1',a0);rep(R2[0],R2[1],'複製 2',a0);
  chip(R1[0],R1[1]+20,mix(BLUE,GOLD,w1),a0);chip(R2[0],R2[1]+20,arr>=1?GOLD:BLUE,a0);
  const wa=seg(u,.5,.9)*(1-seg(u,1.5,1.8));if(wa>0){arrow(R1[0],226,R1[0],R1[1]-70,GOLD,{a:wa,lw:5,h:16});txt('書く',R1[0]+40,248,32,GOLD,{al:'left',w:900,a:wa})}
  if(arr>0&&arr<1){arrow(R1[0]+114,R1[1]+20,R2[0]-114,R2[1]+20,DIM,{a:.6,lw:3,h:10,dash:[6,7]});circ(R1[0]+114+arr*(R2[0]-R1[0]-228),R1[1]+20,10,GOLD,{glow:GOLD})}
  const rd=seg(u,2.4,2.8)*(1-seg(u,4.4,4.8));if(rd>0){arrow(R2[0],500,R2[0],R2[1]+72,TEAL,{a:rd,lw:5,h:16});txt('読む',R2[0]+40,466,32,TEAL,{al:'left',w:900,a:rd});chip(R2[0],526,BLUE,rd*seg(u,3,3.4))}
  if(u<4.4)txt('古い値が返る',320,590,36,RED,{w:900,a:seg(u,3.2,3.8)});else txt('少し遅れて、そろう',320,590,36,GREEN,{w:900,a:seg(u,4.4,5)});
  // 右：同時書き込みの衝突
  const Q1=[790,350],Q2=[1130,350],w2=seg(u,.9,1.3),x2=seg(u,2.2,4);
  rep(Q1[0],Q1[1],'複製 1',a0);rep(Q2[0],Q2[1],'複製 2',a0);
  if(wa>0){arrow(Q1[0],226,Q1[0],Q1[1]-70,GOLD,{a:wa,lw:5,h:16});txt('甲',Q1[0]+40,248,38,GOLD,{al:'left',w:900,a:wa});arrow(Q2[0],226,Q2[0],Q2[1]-70,TEAL,{a:wa,lw:5,h:16});txt('乙',Q2[0]+40,248,38,TEAL,{al:'left',w:900,a:wa})}
  const flick=x2>=1?(Math.sin(u*6)>0?1:0):0;
  chip(Q1[0],Q1[1]+20,x2>=1?(flick?TEAL:GOLD):mix(BLUE,GOLD,w2),a0);chip(Q2[0],Q2[1]+20,x2>=1?(flick?GOLD:TEAL):mix(BLUE,TEAL,w2),a0);
  if(x2>0&&x2<1){circ(Q1[0]+114+x2*(Q2[0]-Q1[0]-228),Q1[1]+8,10,GOLD,{glow:GOLD});circ(Q2[0]-114-x2*(Q2[0]-Q1[0]-228),Q1[1]+32,10,TEAL,{glow:TEAL})}
  if(x2>=1)txt('？',960,350,76,RED,{w:900,a:seg(u,4,4.5),glow:RED});
  txt('どちらが残る？',960,590,36,RED,{w:900,a:seg(u,4.2,4.8)});
  x.restore()}
  // 5G は前段と保管を分ける
  const b=seg(u,5.7,6.3);
  if(b>0){txt('5G は、2つに分ける',640,240,40,GOLD,{w:900,a:b});
    const sp=ease(seg(u,7.2,8)),g=sp*44,one=1-sp;
    if(sp<1)frDev(640,410,640,150,'加入者データベース',BLUE,b*one,0,{size:38});
    const dp=ease(seg(u,8.6,9.4));if(sp>0){[2,1].forEach(k=>{rr(640-190-g+k*18*dp-180,410-75+k*18*dp,360,150,14,{fill:'rgba(8,16,30,.95)',stroke:BLUE,lw:2.6,a:sp*dp*.8});rr(640+190+g+k*18*dp-180,410-75+k*18*dp,360,150,14,{fill:'rgba(8,16,30,.95)',stroke:TEAL,lw:2.6,a:sp*dp*.8})});frDev(640-190-g,410,360,150,'UDM',BLUE,sp,0,{size:46,ly:-20,glow:1});txt('処理の前段',640-190-g,448,32,DIM,{w:700,a:sp});frDev(640+190+g,410,360,150,'UDR',TEAL,sp,0,{size:46,ly:-20,glow:1});txt('データの保管',640+190+g,448,32,DIM,{w:700,a:sp})}
    txt('冗長の設計も、別々に考える',640,590,40,GREEN,{w:900,a:seg(u,9.4,10),glow:GREEN})} },'warm');
cap(.4,5.9,'書いた直後に別の複製を読むと古い値が返る。2か所から書くと、どちらが残るか。');cap(6,9.6,'5G は、前段の UDM と、保管の UDR を分ける。');cap(9.8,11.7,'冗長も、別々に設計する。');ev(1,'tick');ev(3.2,'no');ev(4.2,'no');ev(4.4,'ok');ev(7.4,'whoosh');

// ===== 8 復旧のあとの波 =====
scene(12,'復旧のあとの波は、段階的に受ける',TAGF,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1)),ph2=u>=4.9,PH=ph2?FR8B:FR8A;
  const HX=i=>96+(i%6)*44,HY=i=>336+Math.floor(i/6)*56,GX=520,GY=392,DX=700;
  const sK=[FR8B.rel[0],FR8B.rel[3],FR8B.rel[7],FR8B.rel[12]],stage=ph2?(u>=sK[3]?3:u>=sK[2]?2:u>=sK[1]?1:0):-1,OP=[44,76,108,140];
  let oh=210;if(ph2){const cur=OP[Math.max(0,stage)],prev=stage<=0?OP[0]:OP[stage-1],tk=stage>0?ease(seg(u,sK[stage],sK[stage]+.4)):1;oh=prev+(cur-prev)*tk}
  // 門
  const wc=ph2?GREEN:DIM;rr(GX-13,236,26,GY-oh/2-236,5,{fill:'#2a3447',stroke:wc,lw:2.5,a:a0});rr(GX-13,GY+oh/2,26,540-(GY+oh/2),5,{fill:'#2a3447',stroke:wc,lw:2.5,a:a0});
  txt('門',GX,218,28,DIM,{w:900,a:a0});
  // 受け側
  const cnt=PH.arr.filter(q=>q<=u&&q>u-1).length,lv=clamp(cnt/12,0,1.15),over=lv>.5,shk=(!ph2&&over)?Math.sin(u*60)*3:0;
  rr(DX+shk,300,200,184,14,{fill:'rgba(8,16,30,.95)',stroke:over?RED:TEAL,lw:3.6,a:a0,glow:over?RED:TEAL,blur:over?24:10});txt('受ける',DX+100+shk,372,32,over?RED:INK,{w:900,a:a0});txt('装置',DX+100+shk,412,32,over?RED:INK,{w:900,a:a0});
  // 負荷メーター
  const MX=1040,MT=215,MB=620,MH=MB-MT;rr(MX,MT,58,MH,8,{fill:'#16202f',stroke:DIM,lw:2.4,a:a0});const fh=MH*Math.min(1,lv);if(fh>1)rr(MX,MB-fh,58,fh,8,{fill:lv>.5?RED:GREEN,a:a0,glow:lv>.5?RED:GREEN,blur:12});
  const ly=MB-MH*.5;line(MX-16,ly,MX+72,ly,RED,4,{a:a0,dash:[9,6]});txt('処理できる',MX+72,ly-30,26,RED,{al:'left',w:900,a:a0});txt('上限',MX+72,ly-2,26,RED,{al:'left',w:900,a:a0});txt('負荷',MX+29,198,28,DIM,{w:900,a:a0});
  // 群れと粒
  txt('再接続を待つ端末',210,262,32,INK,{w:900,a:a0});
  for(let i=0;i<18;i++){const hx=HX(i)+(rnd(i)-.5)*8,hy=HY(i)+(rnd(i+9)-.5)*8,r=PH.rel[i],ar=PH.arr[i],acc=PH.acc[i];let px=hx,py=hy,col=TEAL,al=a0,p=(u-r)/1;
    if(u<r){if(ph2)al=a0*seg(u,5,5.4);else al=a0*seg(u,.3,.7)}
    else{const gy=GY+((i*37)%100/100-.5)*Math.min(oh*.7,150),dy=GY+((i*53)%100/100-.5)*90;
      if(p<.5){const k=ease(p/.5);px=hx+(GX-hx)*k;py=hy+(gy-hy)*k}else if(p<=1){const k=(p-.5)/.5;px=GX+(DX-GX)*k;py=gy+(dy-gy)*k}
      else{px=DX;py=dy;if(acc)al=a0*(1-seg(p,1,1.2));else{col=RED;py=dy+Math.pow(p-1,2)*300;px=DX+(i%2?-1:1)*(p-1)*46;al=a0*(1-seg(p,1.3,2))}}}
    if(al>.02)circ(px,py,11,col,{glow:col,a:al,blur:12})}
  // 門の開き具合の目印
  if(ph2){txt('受付の率',GX,574,28,GREEN,{w:900,a:seg(u,5,5.5)});[0,1,2,3].forEach(i=>{const h=20+i*18;rr(GX-58+i*30,666-h,22,h,3,{fill:stage>=i?GREEN:'#253044',a:a0,glow:stage>=i?GREEN:null,blur:8})})}
  else{txt('全開',GX,574,28,RED,{w:900,a:seg(u,.8,1.4)});rr(GX-58,646,116,20,3,{fill:RED,a:a0*seg(u,.8,1.4),glow:RED,blur:8})}
  txt(ph2?'段階的に受ける':'いっせいに受ける',DX+100,262,34,ph2?GREEN:RED,{w:900,a:a0*(ph2?seg(u,5.2,5.8):seg(u,.8,1.4))});
  const i0=FR8A.acc.indexOf(0);if(!ph2&&i0>=0){const ft=FR8A.arr[i0];txt('上限を超える',DX+100,540,34,RED,{w:900,a:seg(u,ft,ft+.5)*(1-seg(u,4.4,4.8)),glow:RED})}
  frNote(a0)},'tense');
cap(.4,5.4,'復旧のあとには、一斉の再接続という波が来る。そのまま受けると上限を超える。');cap(5.6,11.5,'受付の率を絞って、段階的に受ける。過負荷の守りと、復旧の手順をつなぐ。');ev(1.2,'tick');ev(2.6,'alarm');ev(4.9,'whoosh');ev(5.5,'tick');ev(7,'tick');ev(8.5,'tick');ev(10,'ok');

// ===== 9 計画作業 =====
scene(12,'計画作業：寄せてから止める。戻し方は先に書く',TAGF,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1));
  const NX=[190,470,750,1030],NL=['戻し手順を先に書く','設計側と確かめる','別の装置へ寄せる','止める'],WIN=[.8,3.4,5.8,9];
  const cur=u<3.4?0:u<5.6?1:u<9?2:3;
  line(NX[0],206,NX[3],206,'rgba(147,160,181,.4)',3,{a:a0,dash:[3,9]});const pr=ease(seg(u,WIN[0],9.4));path(NX.map(v=>[v,206]),Math.min(1,pr*.9+seg(u,9,9.6)*.1),GOLD,4,{a:a0,glow:GOLD});
  NX.forEach((nx,i)=>{const done=u>(WIN[i+1]||9.8)-.2&&i<3||(i===3&&u>10),on=cur===i&&u>.7;circ(nx,206,26,'rgba(8,16,30,.95)',{a:a0});circ(nx,206,26,done?GREEN:on?GOLD:DIM,{stroke:1,lw:3.4,a:a0,glow:on||done?(done?GREEN:GOLD):null});if(done)check(nx,206,26,GREEN,a0);else txt(String(i+1),nx,207,28,on?GOLD:DIM,{w:900,a:a0});txt(NL[i],nx,262,28,on?INK:DIM,{w:900,a:a0})});
  // 手順書
  rr(50,330,260,270,10,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3,a:a0});txt('運用の手順書',180,362,28,GOLD,{w:900,a:a0});
  [0,1,2].forEach(i=>{const w=210*seg(u,.9+i*.7,1.7+i*.7);rr(75,400+i*40,w,14,6,{fill:'rgba(245,241,227,.6)',a:a0})});
  if(u>.9&&u<3.1){const q=(u-.9)/.7,li=Math.min(2,Math.floor(q)),pxp=75+210*(q-li);circ(pxp,407+li*40,6,GOLD,{glow:GOLD})}
  const blank=1-seg(u,4.7,5.1);rr(75,528,210,40,8,{stroke:RED,lw:2.4,dash:[7,6],a:a0*blank*seg(u,3.4,3.9)});txt('消える状態は？',180,548,26,RED,{w:900,a:a0*blank*seg(u,3.4,3.9)});
  if(blank<1){rr(75,528,210,40,8,{fill:GOLD,a:a0*(1-blank)});txt('状態の置き場所',180,548,26,'#1B2029',{w:900,a:a0*(1-blank)})}
  // 設計側
  const pa=a0*seg(u,3.2,3.8);frPerson(1130,470,BLUE,pa);txt('網の設計部門',1130,552,26,BLUE,{w:900,a:pa});
  const pv=seg(u,4,5.2);if(pv>0&&pv<1){const q=along([[1090,430],[700,330],[300,500],[290,548]],ease(pv));pill('状態の置き場所',q[0],q[1],GOLD,{size:26})}
  // 装置 A・B と、状態の粒
  const aDead=u>9.2;frDev(500,470,170,190,'',BLUE,a0,aDead,{});txt('A',500,392,36,aDead?DIM:INK,{w:900,a:a0});frDev(820,470,170,190,'',BLUE,a0,0,{});txt('B',820,392,36,INK,{w:900,a:a0});
  const mv=i=>seg(u,5.9+i*.32,6.8+i*.32);
  for(let i=0;i<8;i++){const sx=468+(i%2)*64,sy=430+Math.floor(i/2)*38,ex=788+(i%2)*64,m=mv(i);if(m<=0)frTok(sx,sy,a0,{w:44,h:28});else if(m<1){const p=along([[sx,sy],[(sx+ex)/2,sy-64],[ex,sy]],ease(m));frTok(p[0],p[1],a0,{w:44,h:28})}else frTok(ex,sy,a0,{w:44,h:28})}
  const fl=seg(u,5.8,6.2)*(1-seg(u,8.8,9.2));if(fl>0)arrow(594,470,724,470,TEAL,{a:fl*.7,lw:4,h:14,dash:[8,7]});
  if(aDead)frX(500,470,20,a0);
  txt('状態を失う利用者を減らせる',640,628,30,GREEN,{w:900,a:seg(u,9.6,10.2)});
  const fz=seg(u,10.6,11.2);if(fz>0){lockIcon(420,676,34,RED,fz);pill('繁忙期は、作業を凍結する',700,676,RED,{a:fz,size:30})} },'warm');
cap(.5,5.4,'戻し手順は、作業の前に先に書く。ない作業は、始めない。設計側と確かめる。');cap(5.6,10,'どの状態が消えるかを確かめて、流量を別の装置へ寄せてから、止める。');cap(10.1,11.9,'繁忙期は、作業を凍結する。');ev(.9,'tick');ev(1.6,'tick');ev(2.3,'tick');ev(4.8,'ok');ev(5.9,'whoosh');ev(9.2,'dn');ev(10.6,'press');

// ===== 10 共通原因で同時に倒れる =====
scene(12,'冗長にしても、同時に倒れる原因がある',TAGF,(u,d,t)=>{bgPlant(t);const a0=out(seg(u,.3,1)),DX=[250,640,1030],DY=250,hit=u>5&&u<7.1,ph2=u>=7.2;
  const BAR=[80,440,1120,116],PL=['証明書の期限','設定の一斉配布','時刻','名前解決'];
  // 足
  DX.forEach(px=>line(px,DY+48,px,BAR[1],'rgba(147,160,181,.55)',4,{a:a0}));
  // 共有物の帯
  rr(BAR[0],BAR[1],BAR[2],BAR[3],14,{fill:'rgba(8,16,30,.95)',stroke:GOLD,lw:3.2,a:a0});
  PL.forEach((s,i)=>{const px=BAR[0]+BAR[2]/4*(i+.5),aa=seg(u,1+i*.4,1.6+i*.4);if(i)line(BAR[0]+BAR[2]/4*i,BAR[1]+12,BAR[0]+BAR[2]/4*i,BAR[1]+BAR[3]-12,'rgba(217,184,74,.4)',2,{a:a0});txt(s,px,BAR[1]+42,32,(hit&&i===0)?RED:GOLD,{w:900,a:a0*aa})});
  txt('同じものを共有している',460,382,28,DIM,{w:700,a:seg(u,2.6,3.2)*(1-seg(u,7,7.3))});
  // 導火線（証明書の期限）
  const fz=seg(u,3,5);if(u>2.8&&u<5.2){const fw=240*(1-fz);rr(BAR[0]+20,BAR[1]+84,240,12,6,{fill:'#253044',a:a0});rr(BAR[0]+20,BAR[1]+84,fw,12,6,{fill:GOLD,a:a0});circ(BAR[0]+20+fw,BAR[1]+90,9,'#FFE9B0',{glow:GOLD,blur:22})}
  // 装置
  DX.forEach((px,i)=>{const dead=hit&&u>5.4,upd=ph2&&u>=7.7+i*1.35&&u<9.0+i*1.35,done=ph2&&u>=9.0+i*1.35;frDev(px,DY,280,92,'ABC'[i],upd?GOLD:BLUE,a0,dead?1:0,{size:38,glow:upd,lx:-40,xx:60,xs:16});if(done)check(px+80,DY,26,GREEN,a0);if(upd){const q=(u*1.2)%1;ring(px,DY,70+q*30,GOLD,1-q,3)}});
  // 赤い波が、3 本の足を同時に上る
  const rp=seg(u,4.8,5.4);if(hit&&rp>0)DX.forEach(px=>{const y=BAR[1]-(BAR[1]-DY-48)*rp;circ(px,y,10,RED,{glow:RED,blur:24});line(px,BAR[1],px,y,RED,5,{glow:RED})});
  if(hit){txt('同時に倒れる',640,612,48,RED,{w:900,a:seg(u,5.6,6.2),glow:RED});txt('束にした意味がなくなる',640,664,32,RED,{w:900,a:seg(u,6.1,6.7)})}
  // 段階的に
  if(ph2){txt('更新や配布は、段階的に',640,612,42,GREEN,{w:900,a:seg(u,7.4,8),glow:GREEN});txt('1台ずつ。残りは動き続ける',640,664,32,INK,{w:900,a:seg(u,8,8.6)});
    DX.forEach((px,i)=>{const s=7.7+i*1.35,q=seg(u,s-.4,s+.5);if(q>0&&q<1){const y=BAR[1]-(BAR[1]-DY-48)*q;circ(px,y,10,GOLD,{glow:GOLD,blur:20});line(px,BAR[1],px,y,GOLD,5,{a:.8})}})} },'tense');
cap(.3,5.8,'冗長でも、同時に倒れる原因がある。証明書の期限、設定の一斉配布、時刻、名前解決。');cap(6,11.6,'共有物を洗い出して、更新や配布を、一斉ではなく段階的にする。');ev(1,'tick');ev(1.4,'tick');ev(1.8,'tick');ev(2.2,'tick');ev(5,'alarm');ev(5.4,'dn');ev(7.4,'wake');ev(9,'ok');ev(10.35,'ok');ev(11.7,'ok');

// ===== 11 しめ =====
scene(14,'',TAGF,(u,d,t)=>{endcard(u,t,'倒れ方を知り、戻し方を先に書く。','冗長と復旧：状態、再起動の通知、復旧の波、共有物');
  ['状態は、引き継がれるか','復旧後に、端末は正しく戻るか','共有物は、同時に止まらないか'].forEach((s,i)=>{const a=seg(u,6+i*1.5,6.7+i*1.5);if(a>0){pill(s,640,446+i*58,GREEN,{a,size:32,w:900});check(640-tw(s,32,900)/2-50,448+i*58,20,GREEN,a)}})},'bright');
cap(.8,5.4,'冗長が正しく動いても、状態が失われれば、利用者には障害に見える。');cap(5.8,12.5,'試験は、状態、復旧後の端末、共有物を、別々に確かめる。');ev(2,'big');ev(6.2,'ok');ev(7.7,'ok');ev(9.2,'ok');
