const TAG=['KIT A 見本',TEAL];
const HD=(s,sub)=>{txt(s,40,34,22,GOLD,{al:'left',w:900});if(sub)txt(sub,40,62,15,DIM,{al:'left'})};
// 背景を見せる場面：前に箱・字・アイコンを置く
function frontBox(u,name){card(180,200,420,200,TEAL,seg(u,.3,.9));txt('前に置く箱',390,260,26,INK,{w:900,a:seg(u,.5,1)});txt('背景の上でも読める',390,320,18,DIM,{a:seg(u,.7,1.2)});
  K.server(860,300,{s:1.2,label:'サーバー',sub:'前の絵',t:u,a:seg(u,.4,1)});pill(name,640,560,GOLD,{size:20,a:seg(u,.8,1.3)});K.link([[600,300],[780,300]],BLUE,{arrow:1,k:seg(u,1,1.8)})}
['grid','night','room','factory','world','desk','paper'].forEach(n=>{
 scene(6,'背景 '+n,TAG,(u,d,t)=>{K.bg(n,t);HD('K.bg(\''+n+'\')','背景の上に、箱・字・アイコンを置いたところ');frontBox(u,n)},'cool');
 cap(.5,5,'背景「'+n+'」の見え方の確認です。');});
// 背景を暗くする
scene(6,'K.bg の dim と K.spot',TAG,(u,d,t)=>{K.bg('world',t,{dim:.5*seg(u,0,1)});HD('K.bg dim=.5 + K.spot','暗くして、ここだけ明るく');
 K.cell(420,320,{s:1.4,label:'基地局',sub:'ここを見る'});K.cloud(860,320,{s:1.4,label:'クラウド'});K.spot(420,320,120+60*Math.sin(u),.78*seg(u,.5,1.2));
 K.callout(420,320,640,500,'この装置に注目',GOLD,{a:seg(u,1.5,2)})},'cool');
cap(.5,5,'背景を暗くして、見せたいところだけ明るくします。');
// zone / callout / pin / badge
scene(8,'K.zone / K.callout / K.pin / K.badge',TAG,(u,d,t)=>{K.bg('grid',t);HD('K.zone  K.callout  K.pin  K.badge');
 K.zone(60,110,520,380,'自分の国の網（ホーム側）',TEAL,{a:seg(u,.3,.9)});K.zone(660,110,560,380,'外国の網（訪問先の事業者の網。長い名前でも収まる）',GOLD,{a:seg(u,.8,1.4)});
 K.node(200,260,200,70,'登録の係',{icon:'db',col:TEAL,sub:'加入者の台帳',led:GREEN,a:seg(u,1,1.6)});K.node(440,380,180,64,'入口の装置',{icon:'router',col:TEAL,a:seg(u,1.2,1.8)});
 K.node(800,260,240,70,'訪問先の受付',{icon:'operator',col:GOLD,sub:'外国の網',hit:seg(u,3,4.2),a:seg(u,1.4,2)});
 K.callout(300,260,360,180,'ここで本人確認',GOLD,{a:seg(u,2.4,3)});
 K.pin(900,430,RED,'東京',{bounce:seg(u,3.5,4.5)});K.pin(1060,440,TEAL,'ロンドン',{bounce:seg(u,4,5)});K.pin(260,560,GREEN,'静止ピン');
 for(let i=0;i<4;i++)K.badge(i+1,420+i*70,570,[GOLD,TEAL,GREEN,RED][i],{a:seg(u,5+i*.3,5.6+i*.3),fill:i%2===1});K.badge('ABC',700,570,BLUE,{r:24,a:seg(u,6,6.6)});K.badge('！',780,570,RED,{r:22,fill:true,a:seg(u,6,6.6)})},'bright');
cap(.5,7,'囲み、引き出し、ピン、番号の丸の見本です。');
// link / flowDots / rings
scene(8,'K.link / K.flowDots / K.rings',TAG,(u,d,t)=>{K.bg('grid',t);HD('K.link  K.flowDots  K.rings','線がのびる・流れる・点線・矢印・電波');
 K.phone(150,200,{s:1,label:'端末',sub:'スマホ'});K.cell(520,200,{s:1,label:'基地局'});K.cloud(900,200,{s:1,label:'外の世界'});
 K.rings(150,200,t,TEAL,{max:100,a:seg(u,1,1.6)});K.rings(520,200,t,GOLD,{max:80,n:2,dot:1,a:seg(u,1.5,2)});
 K.link([[210,200],[470,200]],BLUE,{k:seg(u,.6,2),arrow:1});K.link([[570,200],[840,200]],GOLD,{flow:t,arrow:1,k:seg(u,1.5,2.5)});
 K.link([[150,330],[150,420],[520,420],[520,330]],GREEN,{k:seg(u,2,4),arrow:1});K.link([[640,330],[640,420],[900,420],[900,340]],DIM,{dim:1});
 K.flowDots([[150,330],[150,420],[520,420],[520,330]],t,GREEN,{n:5,a:seg(u,4,4.6)});K.flowDots([[640,330],[640,420],[900,420],[900,340]],t,TEAL,{n:4,rev:1,speed:.4,r:6});
 K.link([[100,560],[400,560],[400,620],[800,620]],RED,{lw:5,k:seg(u,3,5),arrow:1,dots:6,t});
 K.link([[900,520],[1100,640]],BLUE,{lw:2,k:.5,arrow:1})},'bright');
cap(.5,7,'線、流れる粒、広がる輪の見本です。');
// burst / stamp / cross / check / lower
scene(8,'K.burst / K.stamp / K.cross / K.lower',TAG,(u,d,t)=>{K.bg('night',t);HD('K.burst  K.stamp  K.cross  K.lower');
 card(120,150,300,200,GREEN,1);txt('承認',270,250,36,GREEN,{w:900});K.burst(270,250,seg(u,1,2),GREEN,{r:60});K.burst(270,250,seg(u,3,4),GOLD,{r:70,n:16});
 K.stamp('承認済み',270,500,GREEN,seg(u,1.5,2.6));K.stamp('却下',600,500,RED,seg(u,3,4),{size:44,rot:.1,fade:seg(u,6,7.5)});K.stamp('長い文言のはんこ（確認待ち）',980,500,GOLD,seg(u,4.5,5.6),{size:26});
 K.cross(640,250,60,RED,seg(u,2,2.5));check(780,250,60,GREEN,seg(u,2.4,2.9));K.cross(900,250,34,RED);check(980,250,34,GREEN);K.cross(1060,250,20,RED);
 K.lower('帯の見出し：ローミング先の網を選ぶ','補足の一行。左下に出して、場面の説明に使う',seg(u,.4,1.2),{col:TEAL})},'tense');
cap(.5,7,'火花、はんこ、バツ印、左下の帯の見本です。');
// camera
scene(8,'K.cam / K.camTo',TAG,(u,d,t)=>{K.bg('room',t);HD('K.camTo(k,A,B,fn)','寄る・引く');
 K.camTo(seg(u,.5,4.5),[640,360,1],[300,260,2.2],()=>{K.server(300,250,{s:1.3,label:'台帳サーバー',sub:'ここに寄る',t:u});K.db(520,250,{s:1.3,label:'台帳'});K.link([[370,250],[470,250]],TEAL,{arrow:1});K.rack(760,250,{s:1.3,label:'ラック'});K.router(960,250,{s:1.3,label:'ルーター',t:u});
  K.zone(180,110,430,300,'機械室',GOLD)});
},'cool');
cap(.5,7,'カメラが寄ります。');
// 8 icons x4
const ICN=[
 [['phone','スマートフォン'],['tcu','車の通信ユニット'],['sim','SIM カード'],['sim','eSIM（基板に直付け）',{kind:'esim'}],['server','サーバー'],['rack','ラック'],['db','データベース'],['cloud','インターネット']],
 [['doc','書類'],['file','データファイル',{ext:'.json',lock:1}],['mail','SMS・通知',{dot:1}],['shield','守り（盾）'],['cert','証明書'],['factory','工場'],['office','会社の建物'],['globe','地球儀']],
 [['sat','人工衛星'],['gear','歯車',{rot:'t'}],['clock','時計'],['loupe','虫めがね'],['warn','注意'],['firewall','防火壁',{k:'u'}],['safe','金庫'],['router','ルーター']],
 [['laptop','ノート PC'],['operator','受付・指令台'],['cell','小さな基地局'],['battery','電池',{v:.55}],['invoice','請求書'],['truck','トラック'],['wrench','保守・設定'],['eye','監視・観測']]
];
ICN.forEach((row,si)=>scene(7,'アイコン '+(si+1)+'/4',TAG,(u,d,t)=>{K.bg(si%2?'grid':'paper',t,{dim:.3});HD('アイコン '+(si+1)+' / 4','label・sub つき（s=1.25）');
 row.forEach((r,i)=>{const px=190+(i%4)*300,py=215+Math.floor(i/4)*260,o=Object.assign({s:1.25,label:r[1],sub:'K.'+r[0],a:seg(u,.2+i*.15,.7+i*.15),t:u},r[2]||{});if(o.rot==='t')o.rot=u*.8;if(o.k==='u')o.k=seg(u,1,4.5);K[r[0]](px,py,o)})},'cool'));
// sizes
scene(8,'アイコンの大きさ s=0.6 と s=1.6',TAG,(u,d,t)=>{K.bg('grid',t);HD('s=0.6（上）と s=1.6（下）','小さくてもつぶれず、大きくても間のびしない');
 const names=['phone','tcu','sim','server','rack','db','cloud','doc','file','mail','shield','cert','factory','office','globe','sat'];
 names.forEach((n,i)=>K[n](70+i*76,110,{s:.6,label:i<8?'小':undefined,a:seg(u,.2+i*.05,.5+i*.05)}));
 const n2=['gear','clock','loupe','warn','firewall','safe','router','laptop','operator','cell','battery','invoice','truck','wrench','eye','bell'];
 n2.forEach((n,i)=>K[n](70+i*76,200,{s:.6,a:seg(u,.2+i*.05,.5+i*.05),rot:u,h:u,k:1,v:.4,ring:1,t:u}));
 ['phone','server','shield','gear','operator','truck','eye'].forEach((n,i)=>K[n](130+i*170,470,{s:1.6,label:'s=1.6',sub:'K.'+n,a:seg(u,2+i*.2,2.6+i*.2),rot:u,t:u}))},'cool');
cap(.5,7,'小さい絵と大きい絵の確認です。');
// states: on / ring / look / dim
scene(7,'on・ring・bars・look・K.node',TAG,(u,d,t)=>{K.bg('room',t,{dim:.2});HD('o.on  o.ring  o.look  K.node');
 K.server(130,170,{on:1,t:u,label:'on=1'});K.server(280,170,{on:.5,t:u,label:'on=.5'});K.server(430,170,{on:0,label:'on=0'});
 K.bell(620,170,{ring:seg(u,1,1.5),t:u,label:'ベル（鳴る）'});K.eye(780,170,{look:Math.sin(u*2),label:'目（視線）'});K.phone(930,170,{bars:Math.floor(u)%5,label:'電波の棒'});K.battery(1100,170,{v:1-u/7,label:'電池が減る'});
 K.node(250,400,300,76,'加入者データベース（長い名前の装置）',{icon:'db',col:BLUE,sub:'台帳の写し',led:GREEN});K.node(640,400,260,76,'ゲートウェイ',{icon:'router',col:TEAL,hit:seg(u,2,3.2)});
 K.node(1000,400,240,76,'うすい装置',{icon:'server',col:GOLD,dim:1});K.node(250,540,160,56,'小さい',{icon:'cell',col:GREEN});K.node(520,540,200,56,'アイコンなし',{col:RED,led:RED});K.node(800,540,300,90,'大きめの箱',{icon:'globe',col:BLUE,sub:'補足の説明が長めでも収まる',led:GOLD})},'cool');
cap(.5,6,'点灯・鳴る・視線・装置の箱の見本です。');
scene(5,'大きく見る',TAG,(u,d,t)=>{K.bg('grid',t);['sim','sim','globe','sat','file','cloud'].forEach((n,i)=>K[n](130+i*205,300,{s:1.7,kind:i===1?'esim':undefined,ext:'.apn',lock:1,label:n}))},'cool');
scene(5,'ground:false と rings の clip',TAG,(u,d,t)=>{K.bg(Math.floor(u/2.5)%2?'desk':'night',t,{ground:false});HD('K.bg ground:false（night / desk）  K.rings clip','地面・机の面なし。輪は機器の四角の外だけ');
 K.server(400,300,{s:1.3,label:'機器',t:u});K.rings(400,300,t,TEAL,{max:130,clip:[352,230,96,140]});K.node(800,300,260,70,'名前は8字まで',{icon:'db',sub:'長い説明は sub へ'});K.node(800,430,260,70,'とても長い名前の装置の例です',{icon:'db',sub:'アイコンを外して字に幅'});K.lower('左下の帯','補足は 14px 以上',1)},'cool');
scene(14,'',TAG,(u,d,t)=>endcard(u,t,'おわり','kit A test'));
