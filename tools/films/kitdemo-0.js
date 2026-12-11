const TAG=['KIT TEST',TEAL];
scene(6,'K.fit / K.lines / K.mtxt',TAG,(u,d,t)=>{bgPlant(t);K.fit('とても長い名前の装置（加入者の情報を持つ台帳）',640,200,420,30,INK,{w:900});K.lines(['1 行目の文','2 行目の文はすこし長い'],640,320,24,GOLD,{w:700});K.mtxt('440 10 1234567890',640,480,34,TEAL)},'cool');
cap(.5,5,'部品の土台の確認です。');
scene(4,'',TAG,(u,d,t)=>endcard(u,t,'おわり','kit test'));
