// ---------- 通信の絵の部品（kit）：土台。K.* の名前はここと kit/k-*.js だけが使う ----------
const K={};
K.at=(u,t0,dur=.6)=>out(seg(u,t0,t0+dur));               // t0 秒から dur 秒かけて 0→1（やわらかく止まる）
K.lerp=(a,b,k)=>a+(b-a)*clamp(k);
K.pulse=(t,hz=1)=>.5+.5*Math.sin(t*hz*6.283);            // 0〜1 をくり返す
K.mono='"SFMono-Regular",Menlo,Consolas,"Noto Sans Mono CJK JP","Noto Sans Mono",monospace';
// 幅に収まるまで字を小さくして 1 行で描く（折り返さない）。描いた字の大きさを返す
K.fit=function(s,px,py,maxW,size,col,o={}){let z=size;const mn=o.min||13;while(z>mn&&tw(s,z,o.w||500)>maxW)z-=1;txt(s,px,py,z,col,o);return z};
// 行の配列を、行間をそろえて描く（1 行ずつ K.fit で収める）。o.lh=行の高さ（省略時は size*1.45）、o.maxW=幅の上限
K.lines=function(arr,px,py,size,col,o={}){const lh=o.lh||size*1.45;arr.forEach((s,i)=>{if(o.maxW)K.fit(s,px,py+i*lh,o.maxW,size,col,o);else txt(s,px,py+i*lh,size,col,o)});return py+arr.length*lh};
// 文字なしの等幅の字（数字やログ向け）
K.mtxt=function(s,px,py,size,col,o={}){x.save();x.font=`${o.w||600} ${size}px ${K.mono}`;x.textAlign=o.al||'center';x.textBaseline='middle';x.globalAlpha*=(o.a??1);if(o.glow){x.shadowColor=o.glow;x.shadowBlur=o.blur||14}x.fillStyle=col;x.fillText(s,px,py);x.restore()};
K.mtw=function(s,size,w=600){x.save();x.font=`${w} ${size}px ${K.mono}`;const m=x.measureText(s).width;x.restore();return m};
