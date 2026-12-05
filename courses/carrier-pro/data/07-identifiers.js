/* 第07章のデータ（識別子の値は、すべて明らかな架空値。試験用の網の番号 001 01 を使う） */
CN.add('ident', 'c07-ids', {
  title: '識別子の分解（値はすべて架空）',
  items: [
    { name: 'IMSI', full: 'International Mobile Subscriber Identity', summary: '回線を網の中で特定する番号。**国の番号＋事業者の番号＋加入者の番号**でできています（ITU-T E.212）。', where: 'SIM の中と、加入者データベース。ローミングの相手は、範囲を単位に経路を設定する。', ch: [7], parts: [
      { grp: '網', label: '国の番号', full: 'Mobile Country Code', val: '001', bits: '国', d: '試験用の国の番号（架空の例）。', c: 1 },
      { grp: '網', label: '事業者の番号', full: 'Mobile Network Code', val: '01', bits: '事業者', d: '試験用の網の番号（架空の例）。事業者を決める部分。', c: 2 },
      { label: '加入者の番号', full: '事業者が割り振る部分', val: '0123456789', bits: '加入者', d: '事業者が回線ごとに割り振る。再利用しない（第05章）。', c: 3 }
    ] },
    { name: 'MSISDN', full: '電話番号（ITU-T E.164 の形）', summary: '利用者に見える**電話番号**です。IMSI と 1 対 1 とはかぎりません。', where: '回線管理の台帳と加入者データベース。番号ポータビリティの照会で、事業者が決まる。', ch: [7], parts: [
      { label: '国の番号', full: '国番号', val: '+000', bits: '国', d: '架空の国番号。実在の番号ではない。', c: 1 },
      { label: '国内の番号', full: '国内での番号', val: '00 0000 0000', bits: '国内', d: '架空の値。番号ポータビリティで、実際の事業者が変わりうる部分。', c: 3 }
    ] },
    { name: 'ICCID', full: 'Integrated Circuit Card Identifier', summary: '**SIM カードの番号**です（ITU-T E.118）。SIM の台帳の鍵で、IMSI とは別の番号です。', where: 'SIM の台帳。ICCID・IMSI・鍵の対応を持つ。', ch: [7], parts: [
      { label: '発行者を示す前半', full: '共通の先頭部分と発行者', val: '89 00 01', bits: '前半', d: '架空の値。構成の詳細は規格を参照。', c: 1 },
      { label: '個別の番号', full: 'カードごとの番号', val: '0000000001', bits: '個別', d: '架空の値。カードごとに異なる。', c: 3 },
      { label: '検査数字', full: 'チェックディジット', val: '0', bits: '末尾', d: '入力の誤りを見つけるための数字（架空の例）。', c: 5 }
    ] },
    { name: 'IMEI', full: 'International Mobile Equipment Identity', summary: '**端末**の番号です。端末の台帳と、盗難端末の照会（EIR）で使います。', where: '端末の台帳と EIR。回線と端末の組の検査にも使う。', ch: [7], parts: [
      { label: '機種の番号', full: 'Type Allocation Code', val: '00123400', bits: '機種', d: '機種ごとの先頭部分（TAC。架空の値）。機種で割って観測するときの鍵になる。', c: 1 },
      { label: '製造の番号', full: '端末ごとの番号', val: '123456', bits: '個別', d: '架空の値。端末ごとに異なる。', c: 3 },
      { label: '検査数字', full: 'チェックディジット', val: '0', bits: '末尾', d: '入力の誤りを見つけるための数字（架空の例）。', c: 5 }
    ] }
  ]
});

CN.add('quiz', 'c07-quiz', { items: [
  { q: '番号ポータビリティがある網で、音声の経路を決める前にすることはどれですか。', c: ['どの事業者の番号かを照会する', '番号の先頭だけで事業者を決める', 'IMSI を再割り当てする', '寝かせ期間を短くする'], a: 0, why: '番号を移すと、番号を見ても事業者が分かりません。**照会**してから経路を決めます。', ch: 7 },
  { q: '新しい IMSI の範囲を足したとき、ローミングで起きることはどれですか。', c: ['相手の全事業者に、経路の設定の作業が発生する', '自事業者の作業だけで済む', 'IR.21 の更新が不要になる', '範囲内の SIM は、すぐ海外でつながる'], a: 0, why: '相手は、IMSI の範囲を単位に経路を設定します。IR.21 で知らせ、相手の設定が終わるまでは海外でつながりません。', ch: 7 },
  { q: '返却された IP アドレスを、すぐに別の端末へ割り当てないのはなぜですか。', c: ['前の端末あての通信が、次の端末に届くことがあるため', 'IPv6 では再利用できないため', 'アドレスの数が増えるため', '固定の番号が、自動で変わるため'], a: 0, why: '返されたアドレスあての通信が残っていると、次の端末へ届きます。', ch: 7 }
]});

CN.glossary([
  { t: 'IMSI', en: 'International Mobile Subscriber Identity', d: '回線を網の中で特定する番号。国の番号、事業者の番号、加入者の番号でできている（ITU-T E.212）。再利用しない。', ch: [7] },
  { t: 'MSISDN', en: 'Mobile Station International Subscriber Directory Number', d: '利用者に見える電話番号（ITU-T E.164 の形）。IMSI と 1 対 1 とはかぎらない。', ch: [7] },
  { t: 'ICCID', en: 'Integrated Circuit Card Identifier', d: 'SIM カードの番号（ITU-T E.118）。SIM の台帳の鍵になる。', ch: [7] },
  { t: 'IMEI', en: 'International Mobile Equipment Identity', d: '端末の番号。端末の台帳と、盗難端末の照会に使う。先頭部分は機種を示す（TAC）。', ch: [7] },
  { t: '番号ポータビリティ', en: 'Number Portability', d: '番号を持ったまま事業者を移れるしくみ。番号だけでは事業者が決まらないので、経路の前に照会する。', ch: [7] },
  { t: 'EIR', en: 'Equipment Identity Register', d: '機器識別の登録装置。盗難端末などを IMEI で照会し、接続を許すか止めるかを決める。', ch: [7] }
]);

CN.exam([
  { part: '2', q: 'データ専用や IoT の回線を扱うとき、IMSI と MSISDN の関係について正しい設計はどれですか。', c: ['MSISDN を任意の項目とし、電話番号を持たない回線でも開通できるようにする', '全回線に、通常の電話番号を 1 つ必ず割り当てる', 'IMSI を MSISDN から計算して決める', 'IMSI と MSISDN を同じ台帳の同じ項目にする'], a: 0, why: 'データ専用や IoT では、電話番号を持たない、機器向けの番号帯を使う、といった回線があります。', ch: 7 }
]);
