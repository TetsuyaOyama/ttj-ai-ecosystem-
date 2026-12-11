// ---------- 通信の絵の部品（kit）：図の骨組み（担当 B）。K.seq / table / digits / stack / encap / states / timeline / steps / tree / console / checklist / bars / matrix / split / gauge / qa / recap ----------
(function(){
const PANEL='rgba(8,16,30,.92)',PANEL2='rgba(4,9,18,.96)';
const PAL=[TEAL,GOLD,BLUE,GREEN,RED];
const TWO_PI=Math.PI*2;
// '#rrggbb' でも 'rgb(r,g,b)' でも rgba 文字列にする
function rgba(c,al){if(c[0]==='#'){const h=hex(c);return 'rgba('+h[0]+','+h[1]+','+h[2]+','+al+')'}const m=c.match(/[\d.]+/g);return 'rgba('+m[0]+','+m[1]+','+m[2]+','+al+')'}
// 幅に収まる字の大きさ（描かない）
const fit=(s,px,py,mw,size,col,o)=>K.fit(s,px,py,mw,size,col,Object.assign({min:14},o));
function sz(s,size,maxW,w,min){let z=size;const mn=Math.max(14,min||14);while(z>mn&&tw(s,z,w||500)>maxW)z--;return z}
function mz(s,size,maxW,w,min){let z=size;const mn=Math.max(14,min||14);while(z>mn&&K.mtw(s,z,w||600)>maxW)z--;return z}
function head(tx,ty,ang,col,s,al){x.save();x.globalAlpha*=al;x.fillStyle=col;x.beginPath();x.moveTo(tx,ty);x.lineTo(tx-Math.cos(ang-.42)*s,ty-Math.sin(ang-.42)*s);x.lineTo(tx-Math.cos(ang+.42)*s,ty-Math.sin(ang+.42)*s);x.closePath();x.fill();x.restore()}
// 札（暗い地＋色の枠＋字）。字は maxW に収める。幅を返す
function plate(s,px,py,col,o){o=o||{};let size=o.size||17;const w7=o.w||700;if(o.maxW){size=sz(s,size,o.maxW-24,w7,14)}
  const w=tw(s,size,w7)+24,h=size+15,al=o.a??1;
  rr(px-w/2,py-h/2,w,h,o.sq?7:h/2,{fill:o.fill||'rgba(6,12,24,.94)',stroke:rgba(col,o.edge??1),lw:o.lw||2,a:al,glow:o.glow?col:null,blur:o.blur||12});
  txt(s,px,py+1,size,o.tc||col,{w:w7,a:al});return w}
function rrTop(px,py,w,h,r,fill){x.beginPath();x.roundRect(px,py,w,h,[r,r,0,0]);x.fillStyle=fill;x.fill()}
function cubic(p0,c1,c2,p3,n){const a=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;a.push([u*u*u*p0[0]+3*u*u*t*c1[0]+3*u*t*t*c2[0]+t*t*t*p3[0],u*u*u*p0[1]+3*u*u*t*c1[1]+3*u*t*t*c2[1]+t*t*t*p3[1]])}return a}
function quad(p0,c,p2,n){const a=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;a.push([u*u*p0[0]+2*u*t*c[0]+t*t*p2[0],u*u*p0[1]+2*u*t*c[1]+t*t*p2[1]])}return a}
function polyDraw(pts,p,col,lw,o){o=o||{};if(p<=0)return;path(pts,p,col,lw,o);if(p>.1){const tip=along(pts,p),pr=along(pts,Math.max(0,p-.04));head(tip[0],tip[1],Math.atan2(tip[1]-pr[1],tip[0]-pr[0]),col,o.h||12,o.a??1)}}
function lbl(l){return Array.isArray(l)?l:[l]}
// 複数行の札の字（行の配列）を中心に収めて描く
function multi(l,px,py,size,col,maxW,o){o=o||{};const L=lbl(l),lh=o.lh||size*1.15;let z=size;for(const s of L)z=Math.min(z,sz(s,size,maxW,o.w||700,14));L.forEach((s,i)=>txt(s,px,py+(i-(L.length-1)/2)*lh,z,col,{w:o.w||700,a:o.a??1,al:o.al}));return z}

// ============ K.seq：シーケンス図 ============
K.seq=function(cfg){
  const AC=cfg.actors,M=cfg.msgs,n=AC.length,x0=cfg.x0??60,x1=cfg.x1??1220,y0=cfg.y0??108,y1=cfg.y1??660;
  const hw=Math.min(n<=4?208:176,(x1-x0)/n-18),hh=AC.some(a=>a.sub||Array.isArray(a.label))?72:58;
  const cx=AC.map((a,i)=>n===1?(x0+x1)/2:x0+hw/2+i*(x1-x0-hw)/(n-1));
  const idx={};AC.forEach((a,i)=>{idx[a.id]=i;a.col=a.col||PAL[i%PAL.length]});
  const hasNote=i=>!!M[i].note,isSelf=i=>M[i].from===M[i].to;
  const firstY=y0+hh+46;
  const need=i=>Math.max(50,isSelf(i)?(hasNote(i)?76:62):(hasNote(i)?68:0));
  let rowH=cfg.rowH;if(!rowH){const avail=y1-firstY-14;rowH=Math.max(52,Math.min(80,M.length>1?avail/(M.length-1):60))}
  const ys=[];M.forEach((m,i)=>{ys.push(i===0?firstY:ys[i-1]+Math.max(rowH,need(i-1)))});
  const yEnd=Math.max(y1,(ys.length?ys[ys.length-1]:firstY)+34);
  const api={
    ax:id=>cx[idx[id]],my:i=>ys[i],hw,yEnd,
    draw(u,a,o){o=o||{};a=a??1;x.save();x.globalAlpha*=a;
      // 縦線
      AC.forEach((ac,i)=>{const p=out(seg(u,i*.12,i*.12+.5));line(cx[i],y0+hh,cx[i],yEnd,rgba(ac.col,.42),2,{dash:[3,8],a:p})});
      let last=-1;M.forEach((m,i)=>{if(u>=m.t)last=i});
      const bars=[];
      M.forEach((m,i)=>{
        const dur=m.dur||.7,kk=ease(seg(u,m.t,m.t+dur));if(kk<=0)return;
        const fi=idx[m.from],ti=idx[m.to],col=m.col||AC[fi].col,y=ys[i];
        let al=1;
        if(o.focus!=null){al=i===o.focus?1:.45}
        else{const nx=M[i+1];al=1-.4*(nx?seg(u,nx.t,nx.t+.5):0)}
        const bright=(o.focus!=null)?i===o.focus:i===last,lw=bright?3.6:3;
        const gl=bright?col:null;
        x.save();x.globalAlpha*=al;
        let mid,pw;const pa=seg(u,m.t+dur*.3,m.t+dur*.3+.3);
        if(fi===ti){
          const side=fi===n-1&&n>1?-1:1,sx=cx[fi];
          const pts=[[sx,y-10],[sx+side*46,y-10],[sx+side*46,y+12],[sx+side*4,y+12]];
          circ(sx,y-10,4,col,{a:.9});
          if(cfg.num&&pa>0)plate(String(i+1),sx-side*20,y-10,col,{size:14,a:pa});
          polyDraw(pts,kk,col,lw,{glow:gl,dash:m.dash?[9,7]:null,h:12});
          if(kk<1){const q=along(pts,kk);circ(q[0],q[1],5,'#fff',{glow:col})}
          if(pa>0){const t0=tw(m.label,17,700)+24;const px=sx+side*(46+10+t0/2);plate(m.label,px,y+1,col,{size:17,a:pa,glow:bright,maxW:cfg.pillMax||230});
            if(m.note)txt(m.note,px,y+31,14,DIM,{a:pa*seg(u,m.t+dur,m.t+dur+.3)})}
        }else{
          const dir=Math.sign(cx[ti]-cx[fi]),sx=cx[fi]+dir*5,ex=cx[ti]-dir*5,kf=m.fail?kk*.7:kk,tipx=sx+(ex-sx)*kf;
          circ(sx,y,4,col,{a:.9});
          line(sx,y,tipx-(m.fail?0:dir*(kk>.1?6:0)),y,col,lw,{glow:gl,dash:m.dash?[9,7]:null,blur:12});
          if(m.fail){const fp=out(seg(kk,.9,1));if(fp>0){const r=11*(.5+.5*fp);line(tipx-r,y-r,tipx+r,y+r,RED,4,{a:fp,glow:RED,blur:12});line(tipx+r,y-r,tipx-r,y+r,RED,4,{a:fp,glow:RED,blur:12})}else circ(tipx,y,5,'#fff',{glow:col})}
          else{if(kk>.08)head(tipx,y,dir>0?0:Math.PI,col,13,1);
          if(kk<1)circ(tipx,y,5,'#fff',{glow:col})}
          mid=(cx[fi]+cx[ti])/2;
          if(pa>0){const span=Math.abs(cx[ti]-cx[fi]);let px=mid;
            const wMax=Math.max(span-16,300);const sz0=sz(m.label,17,wMax-24,700,14);const pw0=tw(m.label,sz0,700)+24;
            px=Math.max(pw0/2+8,Math.min(1280-pw0/2-8,px));
            if(cfg.num){plate(String(i+1),px-pw0/2-18,y-21-(1-pa)*5,col,{size:14,a:pa,sq:0})}
            plate(m.label,px,y-21-(1-pa)*5,col,{size:sz0,a:pa,glow:bright,w:700});
            if(m.note)txt(m.note,mid,y+19,14,DIM,{a:pa*seg(u,m.t+dur,m.t+dur+.3)})}
        }
        x.restore();
      });
      // 登場人物の箱（縦線の上に重ねる）
      AC.forEach((ac,i)=>{const p=out(seg(u,i*.12,i*.12+.5)),py=y0+(1-p)*-10;
        x.save();x.globalAlpha*=p;
        rr(cx[i]-hw/2,py,hw,hh,13,{fill:PANEL,stroke:ac.col,lw:2.5,glow:ac.col,blur:10});
        rr(cx[i]-hw/2+10,py,hw-20,4,2,{fill:ac.col,a:.85});
        let ic=ac.icon&&K[ac.icon];const lw0=Array.isArray(ac.label)?Math.max.apply(null,ac.label.map(q=>tw(q,15,700))):tw(ac.label,15,700);if(ic&&lw0>hw-24-42)ic=null;const iw=ic?42:0;
        if(ic){K[ac.icon](cx[i]-hw/2+30,py+hh/2+1,{s:.36,col:ac.col})}
        const tx=cx[i]+iw/2+2,mw=hw-24-iw;
        if(Array.isArray(ac.label))multi(ac.label,tx,py+hh/2+2,18,INK,mw,{w:700,lh:21});
        else if(ac.sub){fit(ac.label,tx,py+26,mw,18,INK,{w:700});fit(ac.sub,tx,py+hh-19,mw,14,DIM,{w:500})}
        else fit(ac.label,tx,py+hh/2+2,mw,18,INK,{w:700});
        x.restore()});
      x.restore()}
  };
  return api};

// ============ K.table：表・台帳（px,py＝左上）============
K.table=function(px,py,cfg){
  const cols=cfg.cols,rows=cfg.rows,rh=cfg.rowH||44,size=cfg.size||18,hs=cfg.hsize||16,col=cfg.col||GOLD,k=cfg.k??rows.length,a=cfg.a??1,sk=cfg.sk??1;
  const hhh=cfg.hdrH||rh,Wt=cols.reduce((s,c)=>s+c.w,0),Ht=hhh+rows.length*rh,pad=14;
  const cx0=[];let acc=0;cols.forEach(c=>{cx0.push(px+acc);acc+=c.w});
  const cellX=(c,al)=>al==='r'?cx0[c]+cols[c].w-pad:al==='c'?cx0[c]+cols[c].w/2:cx0[c]+pad;
  const hl=cfg.hl||[],strike=cfg.strike||[];
  x.save();x.globalAlpha*=a;
  rr(px,py,Wt,Ht,12,{fill:PANEL,stroke:rgba(col,.6),lw:2.5,glow:col,blur:10});
  x.save();x.beginPath();x.roundRect(px,py,Wt,Ht,12);x.clip();
  x.fillStyle=rgba(col,.2);x.fillRect(px,py,Wt,hhh);
  x.restore();
  line(px+2,py+hhh,px+Wt-2,py+hhh,rgba(col,.8),2);
  cols.forEach((c,i)=>{const al=c.al||'l';
    if(Array.isArray(c.label))multi(c.label,cellX(i,al),py+hhh/2+1,hs,col,c.w-2*pad,{al:al==='l'?'left':al==='r'?'right':'center',lh:hs+2});
    else fit(c.label,cellX(i,al),py+hhh/2+1,c.w-2*pad,hs,col,{w:800,al:al==='l'?'left':al==='r'?'right':'center'})});
  rows.forEach((r,i)=>{
    const p=clamp(k-i);if(p<=0)return;const ry=py+hhh+i*rh,e=out(p),dy=(1-e)*8;
    x.save();x.globalAlpha*=e;
    const isS=strike.indexOf(i)>=0;
    if(i%2===1){x.fillStyle='rgba(255,255,255,.035)';x.fillRect(px+2,ry+dy,Wt-4,rh)}
    if(i<rows.length-1)line(px+10,ry+rh+dy,px+Wt-10,ry+rh+dy,'rgba(147,160,181,.16)',1);
    hl.forEach(h=>{if(h[0]!==i)return;const c=h[2]||GOLD;
      if(h[1]<0)rr(px+4,ry+3+dy,Wt-8,rh-6,8,{fill:rgba(c,.2),stroke:c,lw:2.5,glow:c,blur:12});
      else rr(cx0[h[1]]+3,ry+4+dy,cols[h[1]].w-6,rh-8,7,{fill:rgba(c,.14),stroke:c,lw:2.5,glow:c,blur:12})});
    r.forEach((cell,c)=>{const al=cols[c].al||'l',obj=(cell!==null&&typeof cell==='object')?cell:{s:String(cell)},ccol=obj.col||(c===0&&!cfg.mono&&!cols[c].mono?INK:INK);
      const mono=cfg.mono||cols[c].mono,mw=cols[c].w-2*pad,yy=ry+rh/2+1+dy;
      x.save();if(isS)x.globalAlpha*=.55;
      if(mono){const z=mz(obj.s,size,mw,600);K.mtxt(obj.s,cellX(c,al),yy,z,obj.col||mix(INK,DIM,.15),{al:al==='l'?'left':al==='r'?'right':'center',w:600})}
      else fit(obj.s,cellX(c,al),yy,mw,size,ccol,{w:obj.w||(c===0?700:500),al:al==='l'?'left':al==='r'?'right':'center'});
      x.restore()});
    if(isS){const q=sk,y=ry+rh/2+dy;line(px+14,y,px+14+(Wt-28)*q,y,RED,3,{glow:RED,blur:8})}
    x.restore()});
  x.restore();
  return {w:Wt,h:Ht,rowY:i=>py+hhh+i*rh+rh/2,colX:i=>cx0[i],colW:i=>cols[i].w}};

// ============ K.digits：番号の解剖（px＝中心）============
K.digits=function(px,py,str,groups,o){
  o=o||{};const cell=o.cell||44,gap=o.gap??12,k=o.k??groups.length,ch=cell*1.28,chars=Array.from(str),N=chars.length,a=o.a??1;
  const gi=[];let p=0;groups.forEach((g,j)=>{for(let i=0;i<g.n;i++)gi[p++]=j});
  const xs=[];let xx=0;for(let i=0;i<N;i++){if(i>0&&gi[i]!==gi[i-1])xx+=gap;xs[i]=xx;xx+=cell+(i<N-1?4:0)}
  const left=px-xx/2,mask=o.mask||[],drop=o.drop||[],top=py-ch/2,yb=py+ch/2+16;
  x.save();x.globalAlpha*=a;
  // 先に角かっこ（ます目の下）
  const info=groups.map((g,j)=>{let i0=gi.indexOf(j),i1=gi.lastIndexOf(j);if(i0<0)return null;const xl=left+xs[i0],xr=left+xs[i1]+cell,cxg=(xl+xr)/2,lz=sz(g.label||'',17,200,700,13),sz2=g.sub?sz(g.sub,14,200,500,11):14;const lw=Math.max(g.label?tw(g.label,lz,700):0,g.sub?tw(g.sub,sz2,500):0);return {j,xl,xr,cxg,lz,sz2,lw,lev:0}}).filter(Boolean);
  info.forEach((g,i)=>{let lev=0;for(;;lev++){let ok=true;for(let q=0;q<i;q++)if(info[q].lev===lev&&Math.abs(info[q].cxg-g.cxg)<(info[q].lw+g.lw)/2+14){ok=false;break}if(ok)break}g.lev=lev});
  info.forEach(g=>{const G=groups[g.j],c=G.col||PAL[g.j%PAL.length],kk=clamp(k-g.j);if(kk<=0)return;
    const pts=[[g.xl+4,yb-9],[g.xl+4,yb],[g.xr-4,yb],[g.xr-4,yb-9]];
    path(pts,out(kk),c,2.5,{glow:c,blur:8});
    const ly=yb+30+g.lev*54,la=seg(kk,.45,.95);
    if(g.lev>0)line(g.cxg,yb,g.cxg,ly-16,rgba(c,.6),1.5,{a:la,dash:[3,4]});
    if(G.label)txt(G.label,g.cxg,ly+(1-la)*5,g.lz,c,{w:700,a:la});
    if(G.sub)txt(G.sub,g.cxg,ly+22+(1-la)*5,g.sz2,DIM,{w:500,a:la})});
  // ます目
  for(let i=0;i<N;i++){const j=gi[i],c=j==null?DIM:(groups[j].col||PAL[j%PAL.length]),gn=j==null?1:groups[j].n,ii=j==null?0:i-gi.indexOf(j),kk=j==null?0:clamp(clamp(k-j)*1.6-ii/gn*.6),e=out(kk),cxc=left+xs[i]+cell/2,sc=1+.09*Math.sin(Math.PI*clamp(kk));
    const dd=drop.indexOf(i)>=0?clamp(o.dropK||0):0,fall=seg(dd,.35,1);
    x.save();x.translate(cxc,py+fall*fall*80);x.scale(sc,sc);x.globalAlpha*=1-fall;
    rr(-cell/2,-ch/2,cell,ch,8,{fill:kk>0?rgba(c,.1+.1*e):PANEL,stroke:kk>0?c:'rgba(147,160,181,.45)',lw:2.5,glow:kk>0?c:null,blur:8,a:1});
    if(mask.indexOf(i)>=0){rr(-cell*.23,-ch*.2,cell*.46,ch*.4,4,{fill:rgba(kk>0?c:DIM,.75)})}
    else K.mtxt(chars[i],0,2,cell*.66,kk>0?c:mix(DIM,INK,.5),{w:700,glow:kk>0?c:null,blur:8});
    if(dd>0){const xa=out(seg(dd,0,.3)),r=cell*.3;line(-r,-r,r,r,RED,4.5,{a:xa,glow:RED,blur:10});line(r,-r,-r,r,RED,4.5,{a:xa,glow:RED,blur:10})}
    x.restore()}
  (o.mark||[]).forEach(i=>{const mc=o.markCol||GOLD,cxc=left+xs[i]+cell/2;rr(cxc-cell/2-5,top-5,cell+10,ch+10,12,{stroke:mc,lw:4,glow:mc,blur:16})});
  x.restore();
  return {x0:left,x1:left+xx,w:xx,top,bottom:py+ch/2,cx:i=>left+xs[i]+cell/2,h:ch}};

// ============ K.stack：プロトコルの積み木（px,py＝全体の中心）============
K.stack=function(px,py,w,layers,o){
  o=o||{};const n=layers.length,h=o.h||46,g=o.gap??7,tot=n*h+(n-1)*g,k=o.k??n,a=o.a??1,ys=[];
  for(let i=0;i<n;i++)ys.push(py+tot/2-h/2-i*(h+g));
  x.save();x.globalAlpha*=a;
  layers.forEach((L,i)=>{const kk=clamp(k-i);if(kk<=0)return;const e=out(kk),c=L.col||PAL[i%PAL.length],hl=o.hl==null?null:(Array.isArray(o.hl)?o.hl.indexOf(i)>=0:o.hl===i),yy=ys[i]-(1-e)*26;
    const dimv=(o.hl!=null&&!hl)?.55:1;
    x.save();x.globalAlpha*=e*dimv;
    rr(px-w/2,yy-h/2,w,h,10,{fill:PANEL,stroke:c,lw:hl?3.5:2.5,glow:c,blur:hl?20:8});
    rr(px-w/2+2,yy-h/2+2,w-4,h-4,8,{fill:rgba(c,hl?.3:.14)});
    if(L.sub){const sw=Math.min(w*.42,tw(L.sub,14,500));fit(L.label,px-w/2+18,yy,w-36-sw-22,20,INK,{w:800,al:'left'});fit(L.sub,px+w/2-16,yy,sw+2,14,hl?INK:DIM,{w:500,al:'right'})}
    else fit(L.label,px,yy+1,w-30,20,INK,{w:800});
    x.restore()});
  x.restore();return ys};

// ============ K.encap：包む（px,py＝全体の中心）============
K.encap=function(px,py,parts,k,o){
  o=o||{};const n=parts.length,h=o.h||58,g=6,pad=14,a=o.a??1;
  const ws=parts.map(p=>p.w||Math.max(78,tw(Array.isArray(p.label)?p.label.reduce((m,s)=>s.length>m.length?s:m,''):p.label,19,700)+36));
  const tot=ws.reduce((s,v)=>s+v,0)+g*(n-1)+2*pad,R=px+tot/2-pad;
  const rt=[];{let r=R;for(let i=0;i<n;i++){rt.push(r);r-=ws[i]+g}}
  const lf=i=>rt[i]-ws[i];
  const v=clamp(k,0,n-1),c0=Math.floor(v),f=v-c0,L=c0>=n-1?lf(n-1):lf(c0)+(lf(c0+1)-lf(c0))*ease(f);
  const top=py-h/2-pad,newest=Math.min(n-1,Math.ceil(v-1e-9));
  const fc=parts[Math.max(0,newest)].col||GOLD;
  x.save();x.globalAlpha*=a;
  rr(L-pad,top,R+pad-(L-pad),h+2*pad,16,{fill:rgba(fc,.07),stroke:fc,lw:3,glow:fc,blur:16});
  for(let i=n-1;i>=0;i--){const kk=i===0?1:clamp(k-(i-1));if(kk<=0)continue;const e=out(kk),c=parts[i].col||PAL[i%PAL.length],ox=-(1-e)*60;
    x.save();x.globalAlpha*=e;
    rr(lf(i)+ox,py-h/2,ws[i],h,10,{fill:PANEL,stroke:c,lw:2.5,glow:c,blur:8});
    rr(lf(i)+ox+2,py-h/2+2,ws[i]-4,h-4,8,{fill:rgba(c,.2)});
    multi(parts[i].label,lf(i)+ox+ws[i]/2,py+1,19,INK,ws[i]-14,{w:800,lh:20});
    x.restore()}
  x.restore();
  return {x0:L-pad,x1:R+pad,top,bottom:top+h+2*pad,cxPart:i=>lf(i)+ws[i]/2}};

// ============ K.states：状態の図 ============
K.states=function(cfg){
  const N={};cfg.nodes.forEach((n,i)=>{n.w=n.w||150;n.h=n.sub?66:54;n.col=n.col||PAL[i%PAL.length];N[n.id]=n});
  const E=cfg.edges;
  const inside=(n,p,pad)=>Math.abs(p[0]-n.x)<=n.w/2+pad&&Math.abs(p[1]-n.y)<=n.h/2+pad;
  E.forEach((e,i)=>{const A=N[e.from],B=N[e.to];e._poly=null;
    if(A===B){const t=A.y-A.h/2;e._poly=cubic([A.x-18,t],[A.x-38,t-52],[A.x+38,t-52],[A.x+18,t-4],30);e._lab=[A.x,t-56];return}
    const rev=E.some(q=>q!==e&&q.from===e.to&&q.to===e.from);
    const bend=e.bend!=null?e.bend:(rev?40:0);
    const dx=B.x-A.x,dy=B.y-A.y,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;
    const mid=[(A.x+B.x)/2+nx*bend*2,(A.y+B.y)/2+ny*bend*2];
    const s=quad([A.x,A.y],mid,[B.x,B.y],80);
    let a0=0,a1=s.length-1;while(a0<s.length&&inside(A,s[a0],3))a0++;while(a1>0&&inside(B,s[a1],8))a1--;
    e._poly=s.slice(Math.max(0,a0-1),a1+1);if(e._poly.length<2)e._poly=[s[0],s[s.length-1]];
    const m=along(e._poly,.5),sg=bend?Math.sign(bend):(Math.abs(ny)>.02?(ny<0?1:-1):(nx>0?1:-1)),off=bend?24:22;e._lab=[m[0]+nx*sg*off,m[1]+ny*sg*off]});
  const mid=e=>e._lab;
  return {pos:id=>[N[id].x,N[id].y],
  draw(u,a,o){o=o||{};a=a??1;x.save();x.globalAlpha*=a;
    const cur=o.cur,done=o.done||[],show=o.show??E.length;
    // 矢印
    E.forEach((e,i)=>{const lit=o.from&&o.from===e.from&&o.to===e.to,p=lit?1:out(clamp(show-i));if(p<=0)return;
      const B=N[e.to],out_=cur&&e.from===cur,al=cur&&!out_&&!lit?.5:1;
      const base=e.col||mix(DIM,INK,.3);
      x.save();x.globalAlpha*=al;
      polyDraw(e._poly,p,base,out_?3:2.5,{h:12});
      if(lit){const kk=clamp(o.k??0);if(kk>0)path(e._poly,kk,B.col,4.5,{glow:B.col,blur:14})}
      x.restore()});
    // 状態の箱
    cfg.nodes.forEach(n=>{const on=cur===n.id,c=n.col,isDone=done.indexOf(n.id)>=0,al=cur&&!on?.8:1;
      x.save();x.globalAlpha*=al;
      if(on){const pu=o.t==null?.5:K.pulse(o.t,.9);rr(n.x-n.w/2-5-pu*6,n.y-n.h/2-5-pu*6,n.w+10+pu*12,n.h+10+pu*12,18+pu*4,{stroke:c,lw:2,a:.45*(1-pu*.6)})}
      rr(n.x-n.w/2,n.y-n.h/2,n.w,n.h,14,{fill:PANEL,stroke:c,lw:on?4:2.5,glow:c,blur:on?24:8});
      rr(n.x-n.w/2+2.5,n.y-n.h/2+2.5,n.w-5,n.h-5,12,{fill:rgba(c,on?.3:.12)});
      if(n.sub){fit(n.label,n.x,n.y-9,n.w-20,18,INK,{w:800});fit(n.sub,n.x,n.y+16,n.w-16,14,on?INK:DIM,{w:500})}
      else fit(n.label,n.x,n.y+1,n.w-20,18,INK,{w:800});
      if(isDone){circ(n.x+n.w/2-6,n.y-n.h/2+4,11,PANEL,{});circ(n.x+n.w/2-6,n.y-n.h/2+4,11,GREEN,{stroke:1,lw:2});check(n.x+n.w/2-6,n.y-n.h/2+4,9,GREEN)}
      x.restore()});
    // 矢印の札
    E.forEach((e,i)=>{if(!e.label)return;const lit=o.from&&o.from===e.from&&o.to===e.to,p=lit?1:clamp(show-i);if(p<.6)return;const m=mid(e),al=(cur&&e.from!==cur&&!lit)?.55:1;
      plate(e.label,m[0],m[1],lit?N[e.to].col:(e.col||mix(DIM,INK,.45)),{size:15,a:al*seg(p,.6,1),sq:1,w:700,edge:lit?1:.6,glow:lit})});
    // 玉
    if(o.from&&o.to&&o.k!=null){const e=E.find(q=>q.from===o.from&&q.to===o.to);if(e){const kk=clamp(o.k);if(kk>0&&kk<1){const q=along(e._poly,kk);circ(q[0],q[1],10,N[o.to].col,{glow:N[o.to].col,blur:22});circ(q[0],q[1],4.5,'#fff')}}}
    x.restore()}}};

// ============ K.timeline：年表（px＝中心）============
K.timeline=function(px,py,w,items,k,o){
  o=o||{};const col=o.col||GOLD,a=o.a??1,x0=px-w/2,x1=px+w/2,n=items.length;
  x.save();x.globalAlpha*=a;
  line(x0,py,x1,py,'rgba(147,160,181,.4)',4);
  const kx=x0+w*clamp(k);
  if(k>0){x.save();x.shadowColor=col;x.shadowBlur=14;x.strokeStyle=col;x.lineWidth=4.5;x.lineCap='round';x.beginPath();x.moveTo(x0,py);x.lineTo(kx,py);x.stroke();x.restore()}
  // 札の置き場所（上下に交互。重なれば 1 段遠くへ）
  const pl=items.map((it,i)=>{const lz=sz(it.label,17,210,700,13),sz2=it.sub?sz(it.sub,14,210,500,11):14,wd=Math.max(tw(it.label,lz,700),it.sub?tw(it.sub,sz2,500):0),cxi=x0+w*it.pos;return {it,i,cxi,lz,sz2,wd,side:i%2?1:-1,lev:0}});
  pl.forEach((g,i)=>{for(let lev=0;;lev++){let ok=true;for(let q=0;q<i;q++){const h=pl[q];if(h.side===g.side&&h.lev===lev&&Math.abs(h.cxi-g.cxi)<(h.wd+g.wd)/2+14){ok=false;break}}if(ok){g.lev=lev;break}}});
  pl.forEach(g=>{const it=g.it,c=it.col||col,reach=seg(k,it.pos-.012,it.pos+.015),on=reach>.5,al=.4+.6*reach,off=38+g.lev*62;
    const ly=py+g.side*off;
    line(g.cxi,py+g.side*13,g.cxi,ly-g.side*12,rgba(c,.55),1.5,{a:al});
    if(g.side<0){if(it.sub){txt(it.label,g.cxi,ly-22,g.lz,on?INK:DIM,{w:800,a:al});txt(it.sub,g.cxi,ly,g.sz2,DIM,{w:500,a:al})}else txt(it.label,g.cxi,ly,g.lz,on?INK:DIM,{w:800,a:al})}
    else{txt(it.label,g.cxi,ly,g.lz,on?INK:DIM,{w:800,a:al});if(it.sub)txt(it.sub,g.cxi,ly+22,g.sz2,DIM,{w:500,a:al})}
    circ(g.cxi,py,on?10:8,PANEL);
    if(on)circ(g.cxi,py,10,c,{glow:c,blur:16});else circ(g.cxi,py,8,'rgba(147,160,181,.7)',{stroke:1,lw:2.5});
    if(on)circ(g.cxi,py,4,'#fff',{a:.9})});
  if(k>0&&k<1)circ(kx,py,7,'#fff',{glow:col,blur:20});
  x.restore();return {x:p=>x0+w*p}};

// ============ K.steps：工程の鎖（px,py＝中心）============
K.steps=function(px,py,w,items,cur,o){
  o=o||{};const n=items.length,a=o.a??1,col0=o.col||GOLD,vert=!!o.vert;
  x.save();x.globalAlpha*=a;
  const gapA=n<=4?44:n<=5?36:30;
  let bw,bh,pos;
  if(!vert){bw=(w-(n-1)*gapA)/n;bh=o.h||(items.some(s=>s.sub)?84:68);pos=i=>[px-w/2+bw/2+i*(bw+gapA),py]}
  else{bw=o.bw||340;const gv=n<=5?30:24;bh=Math.min(o.h||70,(w-(n-1)*gv)/n);pos=i=>[px,py-w/2+bh/2+i*(bh+gv)]}
  const cc=i=>items[i].col||PAL[i%PAL.length];
  const gap=vert?(w-n*bh)/Math.max(1,n-1):gapA;
  // つなぐ矢印
  for(let i=0;i<n-1;i++){const A=pos(i),B=pos(i+1),pr=out(clamp(cur-i));
    let p0,p1;if(!vert){p0=[A[0]+bw/2+4,A[1]];p1=[B[0]-bw/2-4,B[1]]}else{p0=[A[0],A[1]+bh/2+3];p1=[B[0],B[1]-bh/2-3]}
    const sp=[p0,p1];path(sp,1,'rgba(147,160,181,.45)',3);
    if(pr>0){path(sp,pr,cc(i+1>=n?i:i+1),3.5,{glow:cc(i+1),blur:10});if(pr>.2){const tp=along(sp,pr);head(tp[0],tp[1],vert?Math.PI/2:0,cc(i+1),11,1)}}
    else head(p1[0],p1[1],vert?Math.PI/2:0,'rgba(147,160,181,.6)',10,1)}
  items.forEach((it,i)=>{const c=cc(i),P=pos(i),isDone=cur>=i+1,isCur=!isDone&&cur>=i&&cur<n,fut=!isDone&&!isCur;
    const dn=out(clamp(cur-i-.0)),al=fut?.45:1,bx=P[0]-bw/2,by=P[1]-bh/2;
    x.save();x.globalAlpha*=al;
    const pu=isCur&&o.t!=null?K.pulse(o.t,.9):0;
    if(isCur)rr(bx-4-pu*5,by-4-pu*5,bw+8+pu*10,bh+8+pu*10,16,{stroke:c,lw:2,a:.4*(1-pu*.5)});
    rr(bx,by,bw,bh,13,{fill:PANEL,stroke:fut?'rgba(147,160,181,.8)':c,lw:isCur?3.8:2.5,glow:isCur?c:(isDone?c:null),blur:isCur?22:6});
    rr(bx+2.5,by+2.5,bw-5,bh-5,11,{fill:rgba(c,isCur?.28:isDone?.12:.04)});
    if(!vert){
      const L=lbl(it.label),lh=19,ty=it.sub?py-10:py+1;
      const sub=it.sub;let z=19;L.forEach(s=>{z=Math.min(z,sz(s,19,bw-18,800,11))});
      L.forEach((s,j)=>txt(s,P[0],(sub?py-(L.length>1?14:9):py)+(j-(L.length-1)/2)*(z+2)+(L.length>1&&!sub?0:0),z,INK,{w:800}));
      if(sub)fit(sub,P[0],py+(L.length>1?20:17),bw-14,14,fut?DIM:INK,{w:500,a:.9})}
    else{
      const L=lbl(it.label).join(' ');fit(L,bx+50,P[1],(it.sub?bw*.52:bw-70),20,INK,{w:800,al:'left'});
      if(it.sub)fit(it.sub,bx+bw-16,P[1],bw*.4-34,14,fut?DIM:INK,{w:500,al:'right',a:.9})}
    x.restore();
    // 番号／チェックの丸（左上の角）
    const bxc=bx+12,byc=by+2;x.save();x.globalAlpha*=al;
    if(isDone){circ(bxc,byc,12,c,{glow:c,blur:8});check(bxc,byc+1,10,'#06101e')}
    else{circ(bxc,byc,12,PANEL);circ(bxc,byc,12,fut?'rgba(147,160,181,.8)':c,{stroke:1,lw:2.2});txt(String(i+1),bxc,byc+1,14,fut?DIM:INK,{w:800})}
    x.restore()});
  x.restore()};

// ============ K.tree：切り分けの木 ============
K.tree=function(cfg){
  const N={};cfg.nodes.forEach((n,i)=>{n.kind=n.kind||'q';n.w=n.w||(n.kind==='q'?200:170);n.h=n.kind==='q'?(n.sub||Array.isArray(n.label)?78:68):(n.sub||Array.isArray(n.label)?62:52);n.col=n.col||(n.kind==='q'?GOLD:TEAL);N[n.id]=n});
  const E=cfg.edges;
  E.forEach(e=>{const A=N[e.from],B=N[e.to];let pts;
    if(B.y-A.y>20){const p0=[A.x,A.y+A.h/2],p3=[B.x,B.y-B.h/2-5],my=(p0[1]+p3[1])/2;pts=cubic(p0,[p0[0],my],[p3[0],my],p3,36)}
    else{const dir=B.x>=A.x?1:-1,p0=[A.x+dir*A.w/2,A.y],p3=[B.x-dir*(B.w/2+5),B.y],mx=(p0[0]+p3[0])/2;pts=cubic(p0,[mx,p0[1]],[mx,p3[1]],p3,36)}
    e._poly=pts});
  function shape(n,al,c,on,gl){
    x.save();x.globalAlpha*=al;
    if(n.kind==='q'){const h=n.h,hx=h*.5;x.beginPath();x.moveTo(n.x-n.w/2,n.y);x.lineTo(n.x-n.w/2+hx,n.y-h/2);x.lineTo(n.x+n.w/2-hx,n.y-h/2);x.lineTo(n.x+n.w/2,n.y);x.lineTo(n.x+n.w/2-hx,n.y+h/2);x.lineTo(n.x-n.w/2+hx,n.y+h/2);x.closePath();
      x.fillStyle=PANEL;if(gl){x.shadowColor=c;x.shadowBlur=on?24:8}x.fill();x.shadowBlur=0;x.fillStyle=rgba(c,on?.28:.1);x.fill();x.strokeStyle=c;x.lineWidth=on?3.8:2.5;x.lineJoin='round';if(gl){x.shadowColor=c;x.shadowBlur=on?24:8}x.stroke()}
    else rr(n.x-n.w/2,n.y-n.h/2,n.w,n.h,14,{fill:PANEL,stroke:c,lw:on?3.8:2.5,glow:c,blur:on?24:8});
    x.restore();
    if(n.kind!=='q'){x.save();x.globalAlpha*=al;rr(n.x-n.w/2+2.5,n.y-n.h/2+2.5,n.w-5,n.h-5,12,{fill:rgba(c,on?.28:.12)});x.restore()}
    x.save();x.globalAlpha*=al;const iw=n.w-(n.kind==='q'?n.h*1.05:24);
    if(n.sub){multi(n.label,n.x,n.y-9,19,INK,iw,{w:800});fit(n.sub,n.x,n.y+n.h/2-17,iw,14,DIM,{w:500})}
    else multi(n.label,n.x,n.y+1,19,INK,iw,{w:800,lh:21});
    x.restore()}
  return {draw(u,a,o){o=o||{};a=a??1;x.save();x.globalAlpha*=a;
    const path_=o.path,hasP=!!path_,k=o.k??0,lit={},elit={};
    if(hasP){path_.forEach((id,i)=>{lit[id]=i===0?1:seg(k,i-.2,i)});for(let i=0;i<path_.length-1;i++){const e=E.findIndex(q=>q.from===path_[i]&&q.to===path_[i+1]);if(e>=0)elit[e]=out(clamp(k-i))}}
    E.forEach((e,i)=>{const lp=elit[i]||0,base=hasP?.2:.8;
      x.save();x.globalAlpha*=base;polyDraw(e._poly,1,e.col||DIM,2.5,{h:11});x.restore();
      if(lp>0){const c=N[e.to].col;polyDraw(e._poly,lp,c,4.5,{glow:c,blur:14,h:14})}});
    cfg.nodes.forEach(n=>{const l=hasP?(lit[n.id]||0):0,al=hasP?(.28+.72*l):1;shape(n,al,n.col,hasP&&l>.5,true)});
    E.forEach((e,i)=>{if(!e.label)return;const m=along(e._poly,.5),lp=elit[i]||0,al=hasP?(.3+.7*lp):1;
      plate(e.label,m[0],m[1],lp>.5?N[e.to].col:(e.col||mix(DIM,INK,.45)),{size:15,sq:1,a:al,edge:.8,glow:lp>.5})});
    x.restore()}}};

// ============ K.console：端末の窓（px,py＝左上）============
K.console=function(px,py,w,h,lines,k,o){
  o=o||{};const col=o.col||TEAL,size=o.size||16,a=o.a??1,lh=Math.round(size*1.65),top=38,pad=16;
  const n=lines.length,L=lines.map(l=>typeof l==='string'?{s:l}:l);
  x.save();x.globalAlpha*=a;
  rr(px,py,w,h,12,{fill:PANEL2,stroke:rgba(col,.85),lw:2.5,glow:col,blur:12});
  x.save();x.beginPath();x.roundRect(px+1,py+1,w-2,top-1,[11,11,0,0]);x.fillStyle=rgba(col,.16);x.fill();x.restore();
  line(px+2,py+top,px+w-2,py+top,rgba(col,.6),1.5);
  [RED,GOLD,GREEN].forEach((c,i)=>circ(px+24+i*20,py+top/2,6,c,{a:.85}));
  if(o.title)K.mtxt(o.title,px+w/2,py+top/2+1,14,DIM,{w:600});
  // 字の大きさ：いちばん長い行が窓に収まるように
  let fs=size;{const key=lines;let mx=0;L.forEach(l=>{const m=K.mtw(l.s,size,600);if(m>mx)mx=m});const avail=w-2*pad-4;if(mx>avail)fs=Math.max(14,Math.floor(size*avail/mx*10)/10)}
  const vis=Math.max(1,Math.floor((h-top-2*pad+8)/lh));
  const fl=Math.floor(k),fr=k-fl;
  const cnt=Math.min(n,fl+(fr>0?out(Math.min(1,fr*4)):0));
  const off=Math.max(0,cnt-vis);
  x.save();x.beginPath();x.rect(px+3,py+top+pad-2,w-6,h-top-pad-6);x.clip();
  const by=py+top+pad+4;
  const hlset=o.hl==null?[]:(Array.isArray(o.hl)?o.hl:[o.hl]);
  const isCmd=l=>l.typed!=null?l.typed:/^[$>#]\s/.test(l.s)||o.typeAll;
  for(let i=0;i<n;i++){const f=clamp(k-i);if(f<=0)break;const yy=by+(i-off+.5)*lh;if(yy<py+top-lh||yy>py+h+lh)continue;
    const l=L[i],cmd=isCmd(l),al=cmd?1:clamp(f*5);
    if(hlset.indexOf(i)>=0){const hc=o.hlc||GOLD;x.save();x.globalAlpha*=al;x.fillStyle=rgba(hc,.2);x.fillRect(px+3,yy-lh/2,w-6,lh);x.fillStyle=hc;x.fillRect(px+3,yy-lh/2,4,lh);x.restore()}
    let s=l.s,pre='',body=s;const pm=/^([$>#])\s/.exec(s);if(pm){pre=pm[0];body=s.slice(pre.length)}
    let shown=body;if(cmd&&f<1)shown=body.slice(0,Math.floor(f*body.length*1.0+(f>0?1:0)));
    const tx=px+pad;let cx=tx;
    x.save();x.globalAlpha*=al;
    if(pre){K.mtxt(pre,cx,yy,fs,pm[1]==='$'?GREEN:TEAL,{al:'left',w:700});cx+=K.mtw(pre,fs,700)}
    const bc=l.col||(cmd?INK:(l.s==='OK'?GREEN:mix(DIM,INK,.45)));
    if(shown)K.mtxt(shown,cx,yy,fs,bc,{al:'left',w:600});
    x.restore();
    if(i===Math.min(n-1,Math.ceil(k-1e-9)-1)){const blink=o.t==null||Math.floor(o.t*2)%2===0;if(blink&&k>0){const cw=K.mtw(shown,fs,600);rr(cx+cw+2,yy-lh/2+4,fs*.58,lh-8,2,{fill:rgba(INK,.75)})}}}
  x.restore();x.restore()};

// ============ K.checklist：点検の表（px,py＝左上）============
K.checklist=function(px,py,w,items,k,o){
  o=o||{};const rh=o.rowH||48,col=o.col||GREEN,a=o.a??1,bs=28;
  x.save();x.globalAlpha*=a;
  items.forEach((it,i)=>{const I=typeof it==='string'?{label:it}:it,ry=py+i*rh+rh/2,kk=clamp(k-i),on=kk>0,ng=!!I.ng,c=ng?(o.ngCol||RED):col;
    const al=on?1:.6;
    if(i>0)line(px+4,py+i*rh,px+w-4,py+i*rh,'rgba(147,160,181,.16)',1,{a:.9});
    const pop=on&&kk<.4?1+.32*Math.sin(clamp(kk/.4)*Math.PI):1,bx=px+8+bs/2;
    x.save();x.translate(bx,ry);x.scale(pop,pop);
    rr(-bs/2,-bs/2,bs,bs,7,{fill:on?rgba(c,.2):PANEL,stroke:on?c:'rgba(147,160,181,.7)',lw:2.5,glow:on?c:null,blur:12});
    if(on){const ca=clamp(kk*4);if(ng){line(-6.5,-6.5,6.5,6.5,c,3.2,{a:ca,glow:c});line(6.5,-6.5,-6.5,6.5,c,3.2,{a:ca,glow:c})}else check(0,1,16,c,ca)}
    x.restore();
    const subw=I.sub?Math.min(w*.42,tw(I.sub,14,500)+4):0,lx=px+8+bs+16;
    fit(I.label,lx,ry+1,w-(lx-px)-subw-24,20,on?INK:mix(DIM,INK,.4),{w:700,al:'left',a:al});
    if(I.sub)fit(I.sub,px+w-12,ry+1,w*.42,14,ng?(o.ngCol||RED):DIM,{w:500,al:'right',a:al})});
  x.restore();return {h:items.length*rh,rowY:i=>py+i*rh+rh/2}};

// ============ K.bars：棒グラフ（px,py＝左上）============
K.bars=function(px,py,w,h,items,k,o){
  o=o||{};const n=items.length,a=o.a??1,slot=w/n,bwid=Math.min(72,slot*.56),base=py+h-34,maxH=h-34-30;
  x.save();x.globalAlpha*=a;
  line(px,base,px+w,base,'rgba(147,160,181,.7)',2);
  line(px,py+24,px,base,'rgba(147,160,181,.3)',1.5);
  items.forEach((it,i)=>{const c=it.col||PAL[i%PAL.length],cxb=px+slot*(i+.5),p=ease(clamp(k*(1+.35*(n-1))-i*.35));
    const hh=Math.max(0,maxH*clamp(it.v)*p);
    if(hh>1){const g=x.createLinearGradient(0,base-hh,0,base);g.addColorStop(0,rgba(c,.95));g.addColorStop(1,rgba(c,.35));
      x.save();x.shadowColor=c;x.shadowBlur=12;x.beginPath();x.roundRect(cxb-bwid/2,base-hh,bwid,hh,[8,8,0,0]);x.fillStyle=g;x.fill();x.shadowBlur=0;x.strokeStyle=c;x.lineWidth=2.5;x.stroke();x.restore()}
    if(it.val!=null&&p>.7)txt(String(it.val),cxb,base-hh-16,19,INK,{w:800,a:seg(p,.7,1)});
    fit(it.label,cxb,base+20,slot-10,16,mix(DIM,INK,.5),{w:700})});
  if(o.demo)txt('数字は説明用のイメージ',px+w,py+h+16,14,DIM,{al:'right'});
  x.restore()};

// ============ K.matrix：分担の表（px,py＝左上）============
K.matrix=function(px,py,cfg){
  const R=cfg.rows,C=cfg.cols,cells=cfg.cells,colW=cfg.colW||110,rh=cfg.rowH||46,labW=cfg.labW||210,k=cfg.k??R.length,a=cfg.a??1,hh=cfg.hdrH||(C.some(s=>Array.isArray(s))?58:46);
  const Wt=labW+colW*C.length,Ht=hh+rh*R.length,cc=j=>(cfg.colors&&cfg.colors[j])||PAL[j%PAL.length];
  x.save();x.globalAlpha*=a;
  rr(px,py,Wt,Ht,12,{fill:PANEL,stroke:'rgba(147,160,181,.5)',lw:2.5});
  x.fillStyle='rgba(255,255,255,.04)';x.save();x.beginPath();x.roundRect(px,py,Wt,hh,[12,12,0,0]);x.fill();x.restore();
  line(px+2,py+hh,px+Wt-2,py+hh,'rgba(147,160,181,.5)',1.5);
  C.forEach((c,j)=>{const cx=px+labW+colW*(j+.5);multi(c,cx,py+hh/2+1,16,cc(j),colW-12,{w:800,lh:18});
    if(j>0)line(px+labW+colW*j,py+6,px+labW+colW*j,py+Ht-6,'rgba(147,160,181,.12)',1)});
  R.forEach((r,i)=>{const p=clamp(k-i);if(p<=0)return;const e=out(p),ry=py+hh+i*rh;
    x.save();x.globalAlpha*=e;
    if(i%2===1){x.fillStyle='rgba(255,255,255,.03)';x.fillRect(px+2,ry,Wt-4,rh)}
    if(i>0)line(px+10,ry,px+Wt-10,ry,'rgba(147,160,181,.14)',1);
    fit(Array.isArray(r)?r.join(' '):r,px+16,ry+rh/2+1,labW-26,18,INK,{w:700,al:'left'});
    C.forEach((c,j)=>{const v=cells[i]?cells[i][j]:0,cx=px+labW+colW*(j+.5),cy=ry+rh/2,col=cc(j),pp=out(clamp(p*1.4-.2-j*.03));
      if(v===1)circ(cx,cy,11*(.6+.4*pp),col,{glow:col,blur:12,a:pp});
      else if(v===2)circ(cx,cy,10*(.6+.4*pp),col,{stroke:1,lw:2.6,a:pp})});
    x.restore()});
  if(cfg.legend!==false){const ly=py+Ht+22;circ(px+14,ly,8,GOLD,{a:.9});txt('主担当',px+30,ly+1,14,DIM,{al:'left'});circ(px+104,ly,8,GOLD,{stroke:1,lw:2.4});txt('関わる',px+120,ly+1,14,DIM,{al:'left'})}
  x.restore();return {w:Wt,h:Ht}};

// ============ K.split：左右の見くらべ ============
K.split=function(a,o){
  o=o||{};a=a??1;const y0=o.y0??92,y1=o.y1??662,xm=640,gw=o.gap??18,lc=o.lc||TEAL,rc=o.rc||GOLD,hh=50;
  const L=[44,y0,xm-gw-44,y1-y0],R=[xm+gw,y0,1280-44-(xm+gw),y1-y0];
  x.save();x.globalAlpha*=a;
  [[L,lc,o.lt],[R,rc,o.rt]].forEach(P=>{const r=P[0],c=P[1];
    rr(r[0],r[1],r[2],r[3],16,{fill:rgba(c,.05),stroke:rgba(c,.75),lw:2.5,dash:[10,8],glow:c,blur:6});
    x.save();x.beginPath();x.roundRect(r[0]+1.5,r[1]+1.5,r[2]-3,hh,[14,14,0,0]);x.fillStyle=rgba(c,.2);x.fill();x.restore();
    if(P[2])fit(P[2],r[0]+r[2]/2,r[1]+hh/2+2,r[2]-40,24,INK,{w:900})});
  line(xm,y0+8,xm,y1-8,'rgba(147,160,181,.35)',1.5);
  if(o.vs){circ(xm,(y0+y1)/2,22,PANEL);circ(xm,(y0+y1)/2,22,DIM,{stroke:1,lw:2});txt(o.vs,xm,(y0+y1)/2+1,15,INK,{w:800})}
  x.restore();
  const m=hh+14;return [[L[0]+16,L[1]+m,L[2]-32,L[3]-m-14],[R[0]+16,R[1]+m,R[2]-32,R[3]-m-14]]};

// ============ K.gauge：半円の計器（px,py＝針の根もと）============
K.gauge=function(px,py,r,v,label,o){
  o=o||{};const a=o.a??1,vv=clamp(v),lw=Math.max(10,r*.12);
  const zc=o.rev?[RED,GOLD,GREEN]:[GREEN,GOLD,RED],col=o.col||(vv<.5?mix(zc[0],zc[1],vv*2):mix(zc[1],zc[2],(vv-.5)*2));
  x.save();x.globalAlpha*=a;x.lineCap='butt';
  zc.forEach((c,i)=>{x.beginPath();x.arc(px,py,r,Math.PI+Math.PI*i/3+(i?.01:0),Math.PI+Math.PI*(i+1)/3-(i<2?.01:0));x.strokeStyle=rgba(c,.22);x.lineWidth=lw;x.stroke()});
  if(vv>0){x.save();x.shadowColor=col;x.shadowBlur=16;x.beginPath();x.arc(px,py,r,Math.PI,Math.PI+Math.PI*vv);x.strokeStyle=col;x.lineWidth=lw;x.stroke();x.restore()}
  for(let i=0;i<=10;i++){const an=Math.PI+Math.PI*i/10,r0=r-lw/2-6,r1=r-lw/2-(i%5===0?16:11);line(px+Math.cos(an)*r0,py+Math.sin(an)*r0,px+Math.cos(an)*r1,py+Math.sin(an)*r1,'rgba(147,160,181,.6)',i%5===0?2.5:1.5)}
  const an=Math.PI+Math.PI*vv,nl=r-lw/2-22;
  line(px,py,px+Math.cos(an)*nl,py+Math.sin(an)*nl,INK,4,{glow:col,blur:12});
  circ(px,py,10,PANEL);circ(px,py,10,INK,{stroke:1,lw:3});circ(px,py,3.5,col);
  let yy=py+Math.max(20,r*.28);
  if(o.val!=null){const vs=Math.max(22,r*.3);txt(String(o.val),px,yy+vs*.3,vs,INK,{w:900,glow:col,blur:14});yy+=vs*.3+vs*.7+4}else yy+=6
  if(label)fit(label,px,yy+6,r*2.2,Math.max(16,r*.17),mix(DIM,INK,.5),{w:700});
  x.restore()};

// ============ K.qa：問いの場面 ============
K.qa=function(u,q,o){
  o=o||{};const col=o.col||GOLD,L=Array.isArray(q)?q:[q],n=L.length;
  x.save();
  const pa=out(seg(u,0,1.2));
  txt('？',640,372+Math.sin(u*1.1)*5,560,col,{w:900,a:.075*pa});
  const ka=out(seg(u,0,.6));
  plate(o.kicker||'問い',640,188,col,{size:18,a:ka,glow:true,w:800});
  const size=n===1?60:52,lh=88,y0=n===1?350:350-lh/2;
  L.forEach((s,i)=>{const t0=.4+i*.9,a=out(seg(u,t0,t0+.8)),yy=y0+i*lh+(1-a)*18,z=sz(s,size,1120,900,26);txt(s,640,yy,z,INK,{w:900,a,glow:BLUE,blur:26})});
  if(o.sub){const t0=.4+n*.9+.1,a=out(seg(u,t0,t0+.7));line(560,y0+(n-1)*lh+66,720,y0+(n-1)*lh+66,rgba(col,.7),2,{a});fit(o.sub,640,y0+(n-1)*lh+104+(1-a)*8,1000,24,GOLD2,{w:700,a})}
  x.restore()};

// ============ K.recap：まとめの場面 ============
K.recap=function(u,items,o){
  o=o||{};const col=o.col||GOLD,t0=o.t0??.8,st=o.step??1.6,n=items.length,ch=n<=3?92:82,gp=n<=3?26:20,tot=n*ch+(n-1)*gp,y0=150+(520-tot)/2+14;
  x.save();
  const ta=out(seg(u,0,.6));
  txt(o.title||'まとめ',640,y0-58,30,col,{w:900,a:ta,glow:col,blur:16});
  line(590,y0-34,690,y0-34,rgba(col,.7),2,{a:ta});
  items.forEach((it,i)=>{const I=typeof it==='string'?{s:it}:it,ti=t0+i*st,a=out(seg(u,ti,ti+.55)),yy=y0+i*(ch+gp)+ch/2,ox=(1-a)*-34,c=I.col||col;
    x.save();x.globalAlpha*=a;
    rr(90+ox,yy-ch/2,1100,ch,16,{fill:PANEL,stroke:rgba(c,.6),lw:2.5,glow:c,blur:8});
    const bx=150+ox;
    if(K.badge)K.badge(i+1,bx,yy,c,{r:25,fill:true});
    else{circ(bx,yy,25,c,{glow:c,blur:12});txt(String(i+1),bx,yy+1,28,'#06101e',{w:900})}
    if(I.sub){fit(I.s,215+ox,yy-12,900,29,INK,{w:800,al:'left'});fit(I.sub,215+ox,yy+24,900,17,DIM,{w:500,al:'left'})}
    else fit(I.s,215+ox,yy+1,900,30,INK,{w:800,al:'left'});
    x.restore();
    const ca=seg(u,ti+.7,ti+1.1);if(ca>0){const sc=1+.3*Math.sin(Math.PI*clamp(ca));x.save();x.translate(1150,yy);x.scale(sc,sc);check(0,0,30,GREEN,ca);x.restore()}});
  x.restore()};
})();
