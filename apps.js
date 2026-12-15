/* まとめサイトに出すアプリの一覧。アプリを足すときは、ここに1かたまり足して、写真を assets/ に置く。
   並びは「教科書の順」: GROUPS の順 → 同じかたまりの中は、ここに書いた順。
   group   : GROUPS の id
   unit    : 単元（札の上の小さい字）
   fact    : 札の太い1行（時間・人数など。無ければ ''）
   device  : 使える端末
   student : 参加者用の URL（1つだけのアプリは、ここに入れて teacher を '' に）
   teacher : 先生用の URL
   status  : 'open'＝開ける／'soon'＝まだ公開していない
   pick    : true で、上の「ピックアップ」に出る
   isNew   : true で、写真に「新着」の札 */
const GROUPS = [
  { id: 'j1', name: '中学1年', sub: '理科' },
  { id: 'j2', name: '中学2年', sub: '理科' },
  { id: 'j3', name: '中学3年', sub: '理科' },
  { id: 'rec', name: '学級レク', sub: '教科の内容をふくまないもの' },
  { id: 'etc', name: 'そのほか', sub: 'いろいろな教科で使えるもの' },
];
const APPS = [
  { id: 'hanno', group: 'j2', unit: '生物　刺激と反応', name: '反応タイム対決', fact: '', device: '',
    desc: '光や音の合図にどれだけ早く反応できるかを、クラスの全員で比べます。',
    img: 'assets/hanno.jpg', student: '', teacher: '', status: 'soon' },
  { id: 'umachi', group: 'j2', unit: '天気　大雨と防災', name: 'Uの町', fact: '4人で1つの家族', device: 'スマホ・パソコン',
    desc: '4人が1つの家族になって、2階建ての家に家具や家電を置きます。夕方から雨が強くなり、レベル4の警報が出ます。水が来るまでの10分で何を2階へ運ぶかを、家族で決めます。最後に、本当の大雨ではいつ何をすればよかったかを確かめます。',
    note: '紙のボードゲーム版と、きまりも数字も同じです。',
    img: 'assets/umachi-house.jpg', student: 'u/', teacher: 'u/teacher.html', status: 'open', pick: true, isNew: true },
  { id: 'watt', group: 'j2', unit: '電流　電力', name: '消費電力ランキング', fact: '50分', device: '',
    desc: '班ごとに家電の消費電力を予想してから調べ、クラスのランキングを作ります。',
    img: 'assets/watt.jpg', pos: 'left', student: '', teacher: '', status: 'soon' },
  { id: 'hoshoku', group: 'j3', unit: '生物　生物の数量のつり合い', name: '捕食圏', fact: '50分・45人まで', device: 'パソコン（キーボード）',
    desc: '生徒はウサギかオオタカになって、同じ草原で食べたり逃げたりします。生物の数が変わると、画面の生態系ピラミッドも形を変えます。終わったあとは、早回しの映像で数の変化をふり返ります。',
    note: '2026年12月の授業で使いました。',
    img: 'assets/hoshoku.jpg', pos: 'right', student: 'https://dantakashi.github.io/rika-rpg-play/hoshoku/', teacher: 'https://dantakashi.github.io/rika-rpg-play/hoshoku/teacher.html', status: 'open', pick: true },
  { id: 'seizonken', group: 'j3', unit: '生物　食物網', name: '生存圏（教室版）', fact: '', device: '',
    desc: 'バッタやウサギ、ヘビ、オオタカなど6種類の生物になって、食べられる前に子を残すことを目指します。',
    img: 'assets/seizonken.jpg', student: '', teacher: '', status: 'soon' },
  { id: 'oni', group: 'rec', unit: '鬼ごっこ', name: 'ふえおに3D', fact: '', device: 'パソコン',
    desc: '鬼につかまった人も鬼になる、増え鬼です。鬼は、手をのばして相手にさわります。',
    note: 'もとになった平面の版は、2026年7月に30人のクラスで使いました。',
    img: 'assets/oni.jpg', student: 'oni/', teacher: 'oni/teacher.html', status: 'open', isNew: true },
  { id: 'jinro', group: 'rec', unit: '人狼', name: '宇宙人狼3D', fact: '40人まで', device: 'パソコン',
    desc: '校舎の中で作業を進める人たちの中に、じゃまをする役の人がまぎれています。話し合いと投票で、その人を見つけます。',
    img: 'assets/jinro.jpg', student: 'jinro/', teacher: 'jinro/teacher.html', status: 'open', isNew: true },
  { id: 'athle', group: 'rec', unit: '障害物レース', name: 'ふえおにアスレ', fact: '3ステージ', device: 'パソコン',
    desc: 'うごく床やしかけのあるコースを走るレースです。ステージは3つあり、上位3分の2が次のステージへ進みます。脱落した人は鬼になって、豆鉄砲で走る人のじゃまをします。',
    img: 'assets/athle.jpg', student: 'athle/', teacher: 'athle/teacher.html', status: 'open', isNew: true },
  { id: 'atekko', group: 'etc', unit: '110題材', name: 'あてっこ対戦', fact: '2人で対戦', device: '',
    desc: '相手が持っているカードを、質問をしながら当てます。部屋の番号を合わせると、となりの人と対戦できます。1人でも遊べます。',
    note: '生徒向けのサイトに置いてあるので、授業の時間帯はパスワードがかかります。',
    img: 'assets/atekko.jpg', pos: 'left top', student: 'https://dantakashi.github.io/rika-rpg-play/quizbattle/', teacher: '', status: 'open' },
];
