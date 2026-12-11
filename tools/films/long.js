// ---------- ロング版（路線を通しで見る）の幕間：路線の案内、駅の札、終点 ----------
// build.py --long が、LONG.init({...}) → LONG.open() → film(...)×本数 → LONG.close() の順に呼ぶ。
const LONG={init(o){Object.assign(this,o);this.tag=['路線'+o.n+' ・ ロング版',o.color]},
 bg(t){bgPlant(t);const g=x.createRadialGradient(640,330,120,640,330,760);g.addColorStop(0,'rgba(4,7,15,0)');g.addColorStop(1,'rgba(4,7,15,.82)');x.fillStyle=g;x.fillRect(0,0,W,H)},
 // 駅の並び。cur＝いまの駅（-1 なら全部うすく）、k＝列車が前の駅からいまの駅へ進んだ割合、lit＝明るくする駅の数
 rail(cur,k,a,lit){const F=this.films,n=F.length,x0=150,x1=1130,y=520,dx=n>1?(x1-x0)/(n-1):0,c=this.color;
  line(x0,y,x1,y,'rgba(147,160,181,.3)',6,{a});const lim=lit!=null?lit-1:cur-1+ease(clamp(k));
  if(lim>0)line(x0,y,x0+dx*Math.min(n-1,lim),y,c,6,{a,glow:c});
  for(let i=0;i<n;i++){const px=x0+dx*i,on=i<=lim+.001,me=i===cur&&k>=.98,r=me?14:9;circ(px,y,r,on?c:'#0b1424',{a});circ(px,y,r,on?c:'rgba(147,160,181,.75)',{stroke:1,lw:3,a,glow:me?c:null});
   txt(String(i+1),px,y+36,n>12?14:16,me?INK:DIM,{w:700,a})}
  if(cur>=0&&lit==null){const tx=x0+dx*Math.max(0,cur-1+ease(clamp(k)));rr(tx-26,y-46,52,24,8,{fill:c,a,glow:c,blur:16});for(let i=0;i<3;i++)rr(tx-19+i*14,y-41,9,9,2,{fill:'rgba(6,12,24,.85)',a})}},
 open(){const L=this,n=L.films.length;
  scene(9,'路線'+L.n+' '+L.name,L.tag,(u,d,t)=>{L.bg(t);const a=seg(u,.3,1);
   txt('通信 全アニメ化プロジェクト',640,120,24,GOLD,{w:700,a,glow:GOLD});
   txt('路線 '+L.n,640,196,34,L.color,{w:900,a:seg(u,.6,1.3),glow:L.color});
   txt(L.name,640,280,76,INK,{w:900,a:seg(u,.9,1.7),glow:BLUE,blur:30});
   txt(L.sub,640,360,28,GOLD2,{w:700,a:seg(u,1.6,2.4)});
   L.rail(-1,0,seg(u,2.2,3),clamp((u-3)/3.2)*n);
   pill('全 '+n+' 本 ・ 通しで およそ '+Math.max(1,Math.round(DUR/60))+' 分',640,620,L.color,{a:seg(u,5.6,6.3),size:22})},'bright');
  cap(.6,8.4,'路線'+L.n+'、'+L.name+'。'+L.sub+'。全部で'+n+'本を、通しで見ていきます。');ev(.6,'start');ev(5.6,'ok')},
 card(m,i){const L=this,n=L.films.length;
  scene(4.6,'第'+(i+1)+'駅　'+m.short,L.tag,(u,d,t)=>{L.bg(t);
   txt('路線'+L.n+'　'+L.name,640,120,22,L.color,{w:700,a:seg(u,.2,.8),glow:L.color});
   txt('第 '+(i+1)+' 駅',640,212,40,GOLD2,{w:900,a:seg(u,.3,.9)});
   const z=tw(m.short,68,900)>1060?Math.floor(68*1060/tw(m.short,68,900)):68;txt(m.short,640,304,z,INK,{w:900,a:seg(u,.5,1.2),glow:BLUE,blur:26});
   if(m.sub){const z2=tw(m.sub,26,700)>1080?Math.floor(26*1080/tw(m.sub,26,700)):26;txt(m.sub,640,382,z2,GOLD2,{w:700,a:seg(u,1,1.7)})}
   L.rail(i,seg(u,.4,2.4),seg(u,.2,.9))},'bright');
  cap(.4,4.3,'第'+(i+1)+'駅。'+m.short+'。');ev(.4,'ping');ev(2.4,'blip')},
 close(){const L=this,n=L.films.length;
  scene(11,'路線'+L.n+' 終点',L.tag,(u,d,t)=>{L.bg(t);
   txt('路線'+L.n+'　'+L.name,640,150,26,L.color,{w:700,a:seg(u,.3,1),glow:L.color});
   txt('終点です。おつかれさまでした',640,250,52,INK,{w:900,a:seg(u,.6,1.5),glow:BLUE,blur:26});
   L.rail(-1,0,seg(u,.8,1.6),n);
   if(L.nextName){txt('次の路線',640,372,22,DIM,{w:700,a:seg(u,2.4,3.1)});txt(L.nextName,640,420,34,GOLD2,{w:900,a:seg(u,2.6,3.4)})}
   else txt('全 12 路線、ここまでです',640,404,30,GOLD2,{w:900,a:seg(u,2.4,3.2)});
   txt('TTJ',640,650,22,GOLD,{w:900,a:seg(u,3.4,4.2)})},'bright');
  cap(.6,10,'路線'+L.n+'、'+L.name+'は、ここまでです。'+(L.nextName?'次は、'+L.nextName.replace('　','、')+'です。':'全部の路線を、走りきりました。'));ev(.6,'big')}};
