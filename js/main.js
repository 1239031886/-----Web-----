/* ==========================================================
   寻味中华 · main.js
   导航 / 显现 / 弹窗 / 轮播 / 钟表榜 / 手风琴 / 演示视频
   ========================================================== */

/* ---------- 图片库 ---------- */
const IMG = {
  stew:'1547592180-85f173990554',
  tea:'1576092768241-dec231879fc3',
  seafood:'1555126634-323283e090fa',
  fish:'1599084993091-1cb5c0721cc6',
  chicken:'1604908176997-125f25cc6f3d',
  shrimp:'1559742811-822873691df8',
  pancake:'1628191139360-4083564d03fd',
  noodles:'1569718212165-3a8278d5f624',
  burger:'1568901346375-23c9450c58cd',
  breakfast:'1567620905732-2d1ec7ab7445',
  salad:'1546069901-ba9599a7e63c',
  veggie:'1512621776951-a57141f2eefd',
  dessert:'1565958011703-44f9829ba187',
  noodles2:'1551024506-0bccd828d307',
  kitchen:'1556910103-1c02745aae4d',
  fish2:'1563245372-f21724e3856d'
};
const PHOTO = {
  '北京烤鸭':'https://aka.doubaocdn.com/l/Y9tSIH2VAn',
  '糖醋鲤鱼':'https://aka.doubaocdn.com/l/g64QHeV4hO',
  '麻婆豆腐':'https://aka.doubaocdn.com/l/G2xaFCG4nw',
  '白切鸡':'https://aka.doubaocdn.com/l/CoAd71RwjN',
  '松鼠桂鱼':'https://aka.doubaocdn.com/l/a7v9Usei2d',
  '西湖醋鱼':'https://aka.doubaocdn.com/l/Vaa596H63j',
  '佛跳墙':'https://aka.doubaocdn.com/l/OXTxQA1F5d',
  '东坡肉':'https://aka.doubaocdn.com/l/QvfAol1DmV',
  '剁椒鱼头':'https://aka.doubaocdn.com/l/wVhfyULjL3',
  '臭鳜鱼':'https://aka.doubaocdn.com/l/JXQIerFSay',
  '冰糖葫芦':'https://aka.doubaocdn.com/l/dGCNhGKbp2',
  '馄饨':'https://aka.doubaocdn.com/l/NVVczaSHIP',
  '双皮奶':'https://aka.doubaocdn.com/l/I5pqTq7soY',
  '桂花糕':'https://aka.doubaocdn.com/l/max5XWjjif',
  '煎饼果子':'https://aka.doubaocdn.com/l/7ZwtXrFUer',
  '驴肉火烧':'https://aka.doubaocdn.com/l/kxqBzlV6Mk',
  '热干面':'https://aka.doubaocdn.com/l/tnxmaOcSe2',
  '担担面':'https://aka.doubaocdn.com/l/xeRmcel5Ri',
};
const shotOf = name => PHOTO[name] || null;
const imgOf = k => `https://images.unsplash.com/photo-${IMG[k]}?w=900&q=80&auto=format&fit=crop`;
const smallOf = k => `https://images.unsplash.com/photo-${IMG[k]}?w=500&q=80&auto=format&fit=crop`;

const VIDEO1 = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';
const VIDEO2 = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4';

/* ---------- 四地域数据 ---------- */
const REGIONS = [
  {
    key:'north', badge:'北方 · 华北东北', title:'北方风味', sub:'厚味实在，面食与肉食见长', img:PHOTO['北京烤鸭'],
    desc:'北方四季分明，食材以畜牧、麦作与旱作为主。口味偏咸鲜醇厚，烹调善用烧、炖、焖、炸，讲究火候足、汤宽味厚；面食花样极多，饺子、面条、饼类构成日常主食的核心。一桌北方菜，重在实在与暖和。',
    foods:[
      {name:'北京烤鸭', img:'https://aka.doubaocdn.com/l/Y9tSIH2VAn', desc:'皮酥肉嫩、色泽红润，片皮卷饼配葱丝与甜面酱，皮、肉、蘸料层次分明。'},
      {name:'老北京涮羊肉', img:smallOf('seafood'), desc:'炭火铜锅清汤，手切薄羊肉七上八下，麻酱小料鲜香而不膻。'},
      {name:'猪肉白菜饺子', img:smallOf('breakfast'), desc:'面皮劲道，馅足汁多，冬至与除夕团圆的必备主食。'},
      {name:'锅包肉', img:smallOf('stew'), desc:'里脊挂糊炸至酥脆，糖醋汁收口，外脆里嫩、酸甜开胃。'}
    ]
  },
  {
    key:'south', badge:'南方 · 江南华南', title:'南方风味', sub:'清鲜细腻，米食与甜品见长', img:PHOTO['白切鸡'],
    desc:'南方水网密布、物产丰饶，饮食讲究清鲜平和、原汁原味。米制点心、汤水甜品与河鲜时蔬尤为精致，菜量小巧而做工细腻，重“鲜”不重“重”。',
    foods:[
      {name:'白切鸡', img:'https://aka.doubaocdn.com/l/CoAd71RwjN', desc:'皮爽肉滑、骨中带血，蘸姜葱油食用，最大程度保留本味。'},
      {name:'双皮奶', img:'https://aka.doubaocdn.com/l/I5pqTq7soY', desc:'水牛奶两度蒸炖，奶皮厚滑、甜而不腻，是广式甜品代表。'},
      {name:'桂花糖藕', img:smallOf('salad'), desc:'糯米灌藕慢煮，糖桂花提香，软糯清甜、色泽温润。'},
      {name:'清蒸鲈鱼', img:smallOf('fish'), desc:'鱼身改刀，旺火短蒸，豉油葱丝提鲜，肉质细嫩清甜。'}
    ]
  },
  {
    key:'east', badge:'东部 · 沿海沿江', title:'东部沿海', sub:'河海鲜鲜，刀工与造型见长', img:PHOTO['松鼠桂鱼'],
    desc:'东部沿海与沿江地带海产河鲜资源丰富，厨艺讲究刀工、火候与菜形，调味平和精细。名菜多能成席，色、香、味、形、器相互配合。',
    foods:[
      {name:'糖醋鲤鱼', img:'https://aka.doubaocdn.com/l/g64QHeV4hO', desc:'黄河鲤鱼炸至金黄，头尾高昂，糖醋芡汁裹身，外酥里嫩。'},
      {name:'松鼠桂鱼', img:'https://aka.doubaocdn.com/l/a7v9Usei2d', desc:'改刀成松鼠形，浇汁时吱吱作响，酸甜适口、造型生动。'},
      {name:'佛跳墙', img:'https://aka.doubaocdn.com/l/OXTxQA1F5d', desc:'海参、鲍鱼、鸡鸭慢火煨制，汤稠味厚、荤素交融。'},
      {name:'龙井虾仁', img:smallOf('shrimp'), desc:'河虾仁配明前龙井，清鲜嫩滑，茶香入馔。'}
    ]
  },
  {
    key:'west', badge:'西南 · 川渝云贵', title:'西南山珍', sub:'麻辣鲜香，山货与调味见长', img:PHOTO['麻婆豆腐'],
    desc:'西南多山，食材善用辣椒、花椒、腌腊与山野菌菇。调味浓烈而层次复杂，讲求“一菜一格、百菜百味”，麻辣之外还有糊辣、酸辣、鱼香、怪味等数十种味型。',
    foods:[
      {name:'麻婆豆腐', img:'https://aka.doubaocdn.com/l/G2xaFCG4nw', desc:'嫩豆腐配牛肉末与郫县豆瓣，麻辣鲜香烫，豆腐滑嫩入味。'},
      {name:'担担面', img:smallOf('noodles'), desc:'细面配肉臊芽菜，红油花椒提味，小碗出餐、风味浓艳。'},
      {name:'过桥米线', img:smallOf('noodles2'), desc:'滚汤覆油保温，生片现汆，米线滑爽、汤鲜滚烫。'},
      {name:'酸汤鱼', img:'https://aka.doubaocdn.com/l/O6W55AKUuS', desc:'番茄与米汤发酵成酸，鱼片嫩滑，酸鲜开胃。'}
    ]
  }
];

/* ---------- 首页四板块 ---------- */
const TILES = [
  {
    key:'ns', badge:'地方风味', title:'南北风味', img:imgOf('fish2'),
    desc:'口味随地域而变：北方咸鲜醇厚、南方清鲜平和、西南浓烈麻辣、沿海突出本味。一方水土养一方菜，一菜一格，百菜百味。',
    foods:[
      {name:'咸鲜 · 北方', img:smallOf('stew'), desc:'以盐提鲜、以汤壮鲜，烧炖焖炸见长，重火候与分量。'},
      {name:'清甜 · 江南', img:smallOf('salad'), desc:'口味平和，刀工精细，时鲜入馔，讲究原汁原味。'},
      {name:'麻辣 · 西南', img:smallOf('noodles'), desc:'善用花椒辣椒，味型丰富、层次分明，下饭开胃。'}
    ]
  },
  {
    key:'family', badge:'家常滋味', title:'家宴滋味', img:PHOTO['东坡肉'],
    desc:'家宴是最日常的文化表达：一锅一汤盛满时节与团聚温情。长辈主厨、老少围坐，菜式里藏着家风与记忆，也藏着“团圆”二字的分量。',
    foods:[
      {name:'团圆围炉', img:smallOf('breakfast'), desc:'家人围坐一锅热汤，边煮边吃，暖意与情谊同在。'},
      {name:'时令家常菜', img:smallOf('veggie'), desc:'按季节选材，清炒、清蒸为主，留住食材本味。'},
      {name:'节庆硬菜', img:smallOf('chicken'), desc:'整鸡整鱼上桌，取“有头有尾、年年有余”的好意头。'}
    ]
  },
  {
    key:'vessel', badge:'餐桌礼仪', title:'一器一礼', img:PHOTO['佛跳墙'],
    desc:'碗筷杯碟皆有讲究：餐具形制与摆放对应身份与次序，进餐举止、夹菜方式与席间寒暄，共同构成中式餐桌礼数。',
    foods:[
      {name:'器皿成套', img:smallOf('noodles2'), desc:'盘碗碟盏讲求成套与对称，器物本身也是审美的一部分。'},
      {name:'席间次序', img:smallOf('kitchen'), desc:'长幼有序、先客后主，上菜顺序亦有冷热荤素的讲究。'},
      {name:'筷礼与茶礼', img:smallOf('tea'), desc:'不插筷、不敲碗；奉茶七分满，续水看杯不看人。'}
    ]
  },
  {
    key:'tea', badge:'茶席待客', title:'茶与饮食', img:imgOf('tea'),
    desc:'餐后饮茶解腻，客来奉茶，先茶后饭。茶席与宴席共同构成待客之道，一杯一盏之间，体现主客之间的尊重与寒暄。',
    foods:[
      {name:'餐后一盏茶', img:smallOf('tea'), desc:'清茶解腻、回甘助兴，是宴席自然的收尾。'},
      {name:'茶点相配', img:smallOf('dessert'), desc:'咸甜点心配茶，讲究与茶性相衬：绿茶配清甜，乌龙配油香。'},
      {name:'以茶入馔', img:smallOf('shrimp'), desc:'龙井虾仁、茶香鸡等，以茶香提鲜去腻，是江南妙笔。'}
    ]
  }
];

/* ---------- 八大菜系 ---------- */
const CUISINES = [
  {
    name:'鲁菜', badge:'山东 · 咸鲜', img:'https://aka.doubaocdn.com/l/g64QHeV4hO', flavor:'咸鲜醇厚，火候讲究',
    desc:'鲁菜是历史最悠久、技法最丰富的菜系之一。讲求原料质地优良，以盐提鲜、以汤壮鲜，调味咸鲜纯正、突出本味；善爆、炒、烧、塌、扒，刀工与火候并重。',
    story:'经典典故：糖醋鲤鱼头尾高昂，寓意“鲤鱼跃龙门”；葱烧海参以葱段添香，海参柔软香滑、盘中无余汁。',
    dishes:['糖醋鲤鱼','九转大肠','葱烧海参','油焖大虾']
  },
  {
    name:'川菜', badge:'四川 · 麻辣', img:'https://aka.doubaocdn.com/l/G2xaFCG4nw', flavor:'麻辣鲜香，一菜一格',
    desc:'川菜调味多变、菜式多样，善用麻辣而不止于麻辣。讲求“一菜一格、百菜百味”，麻、辣、鲜、香、烫并存，鱼香、怪味、糊辣等味型层次极为丰富。',
    story:'经典典故：麻婆豆腐出自清同治年间成都万福桥边的小店，突出麻辣鲜香烫嫩；回锅肉讲究“灯盏窝”与红亮色泽。',
    dishes:['麻婆豆腐','回锅肉','水煮鱼','夫妻肺片']
  },
  {
    name:'粤菜', badge:'广东 · 清鲜', img:'https://aka.doubaocdn.com/l/CoAd71RwjN', flavor:'清鲜爽滑，本味为先',
    desc:'粤菜取材广泛，追求食材本味，清淡鲜嫩、做工精细。讲究季节性“不时不食”，早茶点心尤为繁盛，蒸、炖、白灼最能体现其技法。',
    story:'经典典故：白切鸡讲“三提三放”，皮爽肉滑；烤乳猪皮如琥珀，是广式宴席的头菜。',
    dishes:['白切鸡','烤乳猪','白灼虾','虾饺']
  },
  {
    name:'苏菜', badge:'江苏 · 平和', img:'https://aka.doubaocdn.com/l/a7v9Usei2d', flavor:'清甜平和，刀工精细',
    desc:'苏菜菜品形态精致、口味平和，炖焖煨焐见长，清甜不腻。刀工与造型在各大菜系中尤为突出，讲究“浓油赤酱”与“清淡见长”并存。',
    story:'经典典故：松鼠桂鱼上桌浇汁时吱吱作响，形声兼备；狮子头以细切粗斩的肉粒成形，软糯而不散。',
    dishes:['松鼠桂鱼','清炖狮子头','盐水鸭','大煮干丝']
  },
  {
    name:'浙菜', badge:'浙江 · 鲜嫩', img:'https://aka.doubaocdn.com/l/Vaa596H63j', flavor:'鲜嫩爽口，注重原味',
    desc:'浙菜注重鲜嫩软滑、保持原汁原味，鱼虾时鲜入馔见长。口味清鲜爽脆，菜式精巧雅致，讲求“清、鲜、脆、嫩”四字。',
    story:'经典典故：西湖醋鱼又名“叔嫂传珍”，讲究“饿养”活鱼、糖醋轻芡；东坡肉出自苏轼“慢着火、少着水，火候足时它自美”。',
    dishes:['西湖醋鱼','东坡肉','龙井虾仁','片儿川']
  },
  {
    name:'闽菜', badge:'福建 · 醇厚', img:'https://aka.doubaocdn.com/l/OXTxQA1F5d', flavor:'鲜香醇厚，汤菜见长',
    desc:'闽菜汤菜工夫深厚，香郁醇厚，善用红糟与海鲜调味。刀工细腻，以汤吊鲜、以味取胜，有“一汤十变”之说。',
    story:'经典典故：佛跳墙集海参、鲍鱼、鸡鸭于一坛，慢火煨制，相传香到连寺院僧人也翻墙而来；荔枝肉形似荔枝、酸甜开胃。',
    dishes:['佛跳墙','荔枝肉','海蛎煎','沙茶面']
  },
  {
    name:'湘菜', badge:'湖南 · 香辣', img:'https://aka.doubaocdn.com/l/wVhfyULjL3', flavor:'香辣浓鲜，重油重色',
    desc:'湘菜口味香辣浓郁，腊味与鲜辣结合，重油重色、下饭开胃。山珍与河鲜并用，火候老到，讲究“香辣而不燥、油重而不腻”。',
    story:'经典典故：剁椒鱼头以坛藏剁椒覆盖鱼头旺火蒸制，鲜辣过瘾；辣椒炒肉以“煸香虎皮”为要，是湘菜家常之魂。',
    dishes:['剁椒鱼头','辣椒炒肉','腊味合蒸','口味蛇']
  },
  {
    name:'徽菜', badge:'安徽 · 厚重', img:'https://aka.doubaocdn.com/l/JXQIerFSay', flavor:'重油重色，善用火候',
    desc:'徽菜讲究火功、重油重色，山珍野味入菜，咸鲜厚重。善用炖、烧、焖，原汁原味、醇厚绵长，与徽州山区的物产与气候密切相关。',
    story:'经典典故：臭鳜鱼“闻臭吃香”，木桶腌制使肉质紧实成蒜瓣状；毛豆腐经发酵长出白毛，煎香后蘸辣酱食用。',
    dishes:['臭鳜鱼','毛豆腐','火腿炖甲鱼','一品锅']
  }
];

/* ---------- 名菜 ---------- */
const DISHES = [
  {name:'北京烤鸭', badge:'京菜', img:'https://aka.doubaocdn.com/l/Y9tSIH2VAn', desc:'皮酥肉嫩、色泽红润。片皮卷饼配葱丝与甜面酱，先趁热吃皮，再吃肉与腿，层次分明。',
   extra:'起源：明清宫廷御膳，今以全聚德挂炉、便宜坊焖炉两派为代表。'},
  {name:'糖醋鲤鱼', badge:'鲁菜', img:'https://aka.doubaocdn.com/l/g64QHeV4hO', desc:'黄河鲤鱼炸至金黄，头尾高昂如跃龙门，糖醋芡汁裹身，外酥里嫩、酸甜开胃。',
   extra:'技法要点：先炸定型再复炸增脆，浇汁要匀、要快，成菜有“吱吱”声。'},
  {name:'麻婆豆腐', badge:'川菜', img:'https://aka.doubaocdn.com/l/G2xaFCG4nw', desc:'嫩豆腐配牛肉末与郫县豆瓣、花椒面，麻辣鲜香烫嫩，豆腐滑而不散、红油亮而不燥。',
   extra:'口味六字诀：麻、辣、鲜、香、烫、嫩；勾芡讲究“三推三芡”。'},
  {name:'白切鸡', badge:'粤菜', img:'https://aka.doubaocdn.com/l/CoAd71RwjN', desc:'白浸至皮爽肉滑，骨中微带血色为佳，蘸姜葱油食用，清淡鲜美、最大程度保留本味。',
   extra:'地位：粤式冷盘之首，广式酒楼宴席必备，讲“鸡有鸡味”。'},
  {name:'松鼠桂鱼', badge:'苏菜', img:'https://aka.doubaocdn.com/l/a7v9Usei2d', desc:'桂鱼改刀成松鼠形，炸至定型后浇滚热糖醋汁，外脆里嫩、形声兼备。',
   extra:'趣闻：上桌浇汁时吱吱作响，酷似松鼠叫声，故名。'},
  {name:'西湖醋鱼', badge:'浙菜', img:'https://aka.doubaocdn.com/l/Vaa596H63j', desc:'草鱼饿养去泥味，沸水汆至断生，糖醋轻芡，鲜嫩带蟹味、酸甜适口。',
   extra:'典故：又名“叔嫂传珍”，传为民间叔嫂互助的温情故事。'},
  {name:'佛跳墙', badge:'闽菜', img:'https://aka.doubaocdn.com/l/OXTxQA1F5d', desc:'海参、鲍鱼、干贝、鸡鸭等十余种原料分层入坛，绍兴酒坛密封慢煨，汤稠味厚、荤素交融。',
   extra:'地位：闽菜之王，制作技艺列入国家级非物质文化遗产。'},
  {name:'东坡肉', badge:'浙菜', img:'https://aka.doubaocdn.com/l/QvfAol1DmV', desc:'五花肉切方块，黄酒代水、慢火焖炖，色泽红亮、肥而不腻，酥烂成形而不塌。',
   extra:'典故：取自苏轼《猪肉颂》“慢着火、少着水，火候足时它自美”。'}
];

/* ---------- 小吃 ---------- */
const SNACKS = [
  {name:'冰糖葫芦', badge:'北京', img:'https://aka.doubaocdn.com/l/dGCNhGKbp2', desc:'山楂串竹签、裹麦芽糖衣，冷却后脆响，酸甜开胃，是冬日街头的经典甜食。',
   extra:'旧时庙会常见，讲究糖衣薄而透亮、不粘牙。'},
  {name:'馄饨', badge:'江南', img:'https://aka.doubaocdn.com/l/NVVczaSHIP', desc:'薄皮包鲜肉，汤清味鲜，撒虾皮、紫菜与葱花，皮薄如纸、入口即化。',
   extra:'南北叫法各异：北方称馄饨，闽台称扁食，川渝称抄手。'},
  {name:'煎饼果子', badge:'天津', img:PHOTO['煎饼果子'], desc:'绿豆面糊摊成薄饼，打蛋刷酱，夹油条或薄脆卷食，咸香有嚼劲。',
   extra:'天津“早点”代表，讲究“一摊一转一磕一刷一卷”的手上功夫。'},
  {name:'热干面', badge:'武汉', img:PHOTO['热干面'], desc:'碱面掸至弹滑，拌芝麻酱、萝卜丁与葱花，香浓干爽，是武汉人“过早”的标配。',
   extra:'面条要“三掸三晾”，芝麻酱需用香油调开才够顺滑。'},
  {name:'担担面', badge:'四川', img:PHOTO['担担面'], desc:'细面配肉臊芽菜，红油、花椒面、花生碎提味，小碗出餐、麻辣鲜香。',
   extra:'原为挑担沿街叫卖，一头是面锅、一头是臊子炉，故称“担担”。'},
  {name:'驴肉火烧', badge:'河北', img:PHOTO['驴肉火烧'], desc:'火烧外皮层层起酥，夹卤驴肉与青椒，热吃酥香、凉吃筋道。',
   extra:'谚云“天上龙肉，地上驴肉”，保定与河间两派做法略有不同。'},
  {name:'双皮奶', badge:'广东', img:'https://aka.doubaocdn.com/l/I5pqTq7soY', desc:'水牛奶煮沸结皮，再与蛋清糖液二次蒸炖，奶皮厚滑、甜而不腻。',
   extra:'关键在于“两次结皮”，火候过大则蜂窝、过小则不成皮。'},
  {name:'桂花糕', badge:'江南', img:'https://aka.doubaocdn.com/l/max5XWjjif', desc:'糯米粉与粳米粉配比蒸制，缀糖桂花，清甜软糯、色泽温润。',
   extra:'以桂花提香，米香与花香相融，最宜配一盏绿茶。'}
];

/* ---------- 文化问答 ---------- */
const ACCORDION = [
  {q:'节气食俗：不时不食',
   a:'春食春卷、春笋尝鲜；端午食粽祭屈子；中秋赏月品月饼；冬至包饺子、喝羊汤。中国人按节气选择时令食材，顺时而食，把节气的记忆一代代留在餐桌之上。'},
  {q:'餐桌礼仪：长幼有序',
   a:'长辈先动筷，晚辈方可进食；夹菜只取面前菜肴，不在盘中翻搅；席间轻声细语，举杯时杯沿略低以示谦让；用餐完毕把碗筷整齐摆放。这些细节构成中式餐桌的礼数。'},
  {q:'菜系源流：地方风味成型',
   a:'明清时期，各地饮食在食材、调味与技艺上逐渐形成稳定风格。鲁川粤苏浙闽湘徽八大菜系相继定名，反映出不同地域的物产、气候与生活方式。'},
  {q:'茶与饮食：待客之道',
   a:'餐后饮茶解腻，客来奉茶，先茶后饭。茶席与宴席共同构成中华待客之道——一杯一盏之间，体现的是主客之间的尊重与寒暄。'},
  {q:'医食同源：食养结合',
   a:'中国人很早就把饮食与养生联系起来：冬补羊肉、夏日绿豆，寒热温凉各有对应。药膳、汤羹与节令进补，是“医食同源”在日常生活中的具体落点。'}
];

/* ---------- 四季 ---------- */
const SEASONS = [
  {name:'春 · 尝鲜', short:'春卷、春笋、荠菜，顺时而食尝头鲜。',
   back:'春季万物生发，讲究吃“头鲜”：春笋嫩脆、荠菜清香，春卷卷入时蔬，以清淡菜式迎接回暖时节。江南还有“腌笃鲜”，以咸肉与鲜肉同炖春笋，鲜上加鲜。'},
  {name:'夏 · 清润', short:'冷面、绿豆汤、荷塘小炒，清淡消暑解腻。',
   back:'暑热难耐，饮食以清润消暑为主：冷面爽滑、绿豆汤清甜，荷塘小炒取莲藕、莲子与鲜荷，少油少腻、开胃生津。旧时还有“伏茶”解暑的传统。'},
  {name:'秋 · 丰登', short:'月饼、螃蟹、桂花糕，庆贺丰收团圆。',
   back:'秋收冬藏，秋季食材最是丰足：中秋月饼团圆，蟹肥膏满，桂花糕甜香。江南“贴秋膘”与北方的“啃秋”，都是对一年丰收的庆贺。'},
  {name:'冬 · 温补', short:'羊肉汤、饺子、腊味，暖身御寒积蓄暖意。',
   back:'寒冬进补，羊肉汤暖身、饺子围炉、腊味腌藏留味。冬季饮食重在温补积蓄，为来年开春储备元气，腊八粥与年糕也在此间登场。'}
];

/* ---------- 演示视频脚本 ---------- */
const DEMO = [
  {tag:'01 站点概览', title:'寻味中华 · 作品演示', img:imgOf('kitchen'),
   caption:'各位老师好，这是网页设计课程实训作品《寻味中华》，以中华传统饮食文化为主题，共七个页面。'},
  {tag:'02 首页 · 四区域风味', title:'南北东西，分区寻味', img:imgOf('fish2'),
   caption:'首页顶部轮播分北方、南方、东部与西南四块，尺寸与字号重新调过；点图即看该地区的代表吃食。'},
  {tag:'03 风味图谱', title:'影像轮播与四板块', img:imgOf('burger'),
   caption:'风味图谱改用三帧影像轮播，配扫描光效；四个板块点击可看文化介绍；全站加入飘雪氛围。'},
  {tag:'04 八大菜系', title:'鲁川粤苏浙闽湘徽', img:imgOf('seafood'),
   caption:'八大菜系改为可循环的翻转轮播，右上角显示当前序号；下方菜系谱用卡片替代表格，点开即读文化与招牌。'},
  {tag:'05 名菜图谱', title:'卡片堆叠式轮播', img:imgOf('chicken'),
   caption:'名菜页改用 Swiper 的 cards 堆叠效果，与首页轮播样式完全不同；卡背附口味要点与典故，并配有菜谱步骤。'},
  {tag:'06 小吃点心', title:'钟表榜单与翻转图鉴', img:imgOf('noodles'),
   caption:'小吃榜做成钟表盘，指针会转到选中的刻度；八样点心的图片与文字逐一对应，下方卡片可翻转读来历。'},
  {tag:'07 饮食文化', title:'手风琴问答 · 四季食俗', img:imgOf('tea'),
   caption:'文化页整体重做：五问折页、四季巨字翻板、二十四节气横向轨道、宴席礼序四步与茶席分栏。'},
  {tag:'08 联系与演示小结', title:'层次分明的两栏布局', img:imgOf('salad'),
   caption:'联系页左右两栏整齐对齐，加入光晕层次；本站在此演示结束，感谢老师观看，欢迎留下建议。'}
];

/* ==========================================================
   通用工具
   ========================================================== */
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));

function toast(msg){
  const box = $('#toast-container');
  if(!box) return;
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  box.appendChild(t);
  setTimeout(()=>{ t.classList.add('leaving'); setTimeout(()=>t.remove(),300); },2400);
}

let revealObs = null;
function initReveal(){
  if(revealObs) revealObs.disconnect();
  revealObs = new IntersectionObserver(es=>{
    es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('visible'); revealObs.unobserve(e.target); } });
  },{threshold:.12});
  $$('.reveal').forEach(el=>revealObs.observe(el));
}

/* ---------- 弹窗 ---------- */
function openModal(title, desc, foods){
  const m = $('#foodModal');
  if(!m) return;
  $('#foodModalTitle').textContent = title;
  $('#foodModalDesc').textContent = desc;
  $('#foodModalGrid').innerHTML = foods.map(f=>`
    <div class="food-card">
      <img src="${f.img}" alt="${f.name}">
      <div class="food-card-info"><h4>${f.name}</h4><p>${f.desc}</p></div>
    </div>`).join('');
  m.classList.add('is-open');
  m.setAttribute('aria-hidden','false');
  document.body.style.overflow='hidden';
}
function closeModal(){
  const m = $('#foodModal');
  if(!m) return;
  m.classList.remove('is-open');
  m.setAttribute('aria-hidden','true');
  document.body.style.overflow='';
}

/* ==========================================================
   各页面初始化
   ========================================================== */
let swipers = [];
function destroySwipers(){ swipers.forEach(s=>{ try{ s && s.destroy(true,true); }catch(e){} }); swipers=[]; }

/* 首页 */
function initHome(){
  if(typeof Swiper === 'undefined') return;
  swipers.push(new Swiper('.home-banner',{
    effect:'coverflow', grabCursor:true, centeredSlides:true, slidesPerView:'auto', loop:true,
    coverflowEffect:{rotate:0,stretch:80,depth:250,modifier:1,slideShadows:false},
    autoplay:{delay:3600,disableOnInteraction:false},
    pagination:{el:'.home-banner .swiper-pagination',clickable:true}
  }));
  $$('[data-region]').forEach(el=>{
    el.addEventListener('click',()=>{
      const r = REGIONS.find(x=>x.key===el.dataset.region);
      if(r) openModal(r.title + ' · ' + r.badge, r.desc, r.foods);
    });
  });
  $$('[data-tile]').forEach(el=>{
    el.addEventListener('click',()=>{
      const t = TILES.find(x=>x.key===el.dataset.tile);
      if(t) openModal(t.title, t.desc, t.foods);
    });
  });
  $$('.marq-item').forEach(el=>{
    el.addEventListener('click',()=>{
      const t = TILES.find(x=>x.key===el.dataset.tile);
      if(t) openModal(t.title, t.desc, t.foods);
    });
  });
}

/* 八大菜系 */
function initCuisines(){
  const count = document.querySelector('#cuisineNow');
  const setCount = sw=>{
    if(!count) return;
    const i = typeof sw.realIndex === 'number' ? sw.realIndex : sw.activeIndex;
    count.textContent = String((i % 8) + 1).padStart(2,'0');
  };
  if(typeof Swiper !== 'undefined'){
    const sw = new Swiper('.cuisine-swiper',{
      effect:'flip', grabCursor:true, loop:true, speed:820,
      slidesPerView:1, spaceBetween:0, centeredSlides:true,
      flipEffect:{slideShadows:true, limitRotation:true},
      autoplay:{delay:3400,disableOnInteraction:false},
      pagination:{el:'.cuisine-swiper .swiper-pagination',clickable:true},
      navigation:{prevEl:'.cuisine-swiper .sw-prev', nextEl:'.cuisine-swiper .sw-next'},
      on:{
        init(sw){ setCount(sw); },
        slideChange(sw){ setCount(sw); }
      }
    });
    swipers.push(sw);
  }
  $$('[data-cuisine]').forEach(el=>{
    el.addEventListener('click',()=>{
      const c = CUISINES.find(x=>x.name===el.dataset.cuisine);
      if(!c) return;
      openModal(c.name + ' · ' + c.badge, c.desc + '\n' + c.story,
        c.dishes.map((d,i)=>({name:d, img:c.img, desc:i===0?'招牌代表，最见该菜系火候与调味功力。':'同属该菜系的经典菜品，制作技艺一脉相承。'})));
    });
  });
  $$('.flip-card').forEach(card=>{
    card.addEventListener('click',()=>card.classList.toggle('flipped'));
  });
}

/* 名菜 */
function initDishes(){
  if(typeof Swiper !== 'undefined'){
    swipers.push(new Swiper('.dish-stack',{
      effect:'cards', grabCursor:true, loop:false,
      slidesPerView:1.55, spaceBetween:0, centeredSlides:true,
      cardsEffect:{slideShadows:true, rotate:true, perSlideRotate:1.5, perSlideOffset:9},
      autoplay:{delay:3600,disableOnInteraction:false},
      pagination:{el:'.dish-stack .swiper-pagination',clickable:true},
      navigation:{prevEl:'.dish-stack .sw-prev', nextEl:'.dish-stack .sw-next'}
    }));
  }
  $$('[data-dish]').forEach(el=>{
    el.addEventListener('click',()=>{
      const d = DISHES.find(x=>x.name===el.dataset.dish);
      if(d) openModal(d.name + ' · ' + d.badge, d.desc + '\n' + d.extra,
        [{name:d.name, img:d.img, desc:'名菜赏析：' + d.desc}]);
    });
  });
  $$('.flip-card').forEach(card=>{
    card.addEventListener('click',()=>card.classList.toggle('flipped'));
  });
}

/* 小吃：钟表榜 */
function initSnacks(){
  const clock = $('.clock');
  if(clock){
    const ticks = $$('.tick');
    const n = ticks.length;
    ticks.forEach((t,i)=>{
      const angle = (i / n) * Math.PI * 2 - Math.PI/2;
      const r = 132;
      t.style.left = (50 + Math.cos(angle) * (r/360*100)) + '%';
      t.style.top  = (50 + Math.sin(angle) * (r/360*100)) + '%';
      t.dataset.i = i;
    });
    const hand = $('.clock-hand');
    const show = i=>{
      const s = SNACKS[i];
      ticks.forEach((t,idx)=>t.classList.toggle('active', idx===i));
      if(hand) hand.style.transform = `rotate(${i*(360/n)}deg)`;
      const nm = $('#clockName'); if(nm) nm.textContent = s.name;
      const im = $('#clockImg'); if(im){ im.src = s.img; im.alt = s.name; }
      const tt = $('#clockTitle'); if(tt) tt.textContent = s.name;
      const ds = $('#clockDesc'); if(ds) ds.textContent = s.desc + ' ' + s.extra;
      const bd = $('#clockBadge'); if(bd) bd.textContent = `${s.badge} · 第 ${i+1} 名`;
    };
    ticks.forEach(t=>t.addEventListener('click',()=>show(+t.dataset.i)));
    show(0);
  }
  $$('.flip-card').forEach(card=>{
    card.addEventListener('click',()=>card.classList.toggle('flipped'));
  });
}

/* 饮食文化 */
function initCulture(){
  $$('.season-cell').forEach(cell=>{
    cell.addEventListener('click',()=>cell.classList.toggle('flipped'));
  });
  initFolds();
}

/* 折页式问答（文化页） */
function initFolds(){
  $$('.fold-item').forEach(item=>{
    const head = item.querySelector('.fold-head');
    const body = item.querySelector('.fold-body');
    if(!head || !body) return;
    const set = open=>{
      item.classList.toggle('open', open);
      body.style.maxHeight = open ? (body.scrollHeight + 10) + 'px' : '0';
    };
    head.addEventListener('click', ()=>set(!item.classList.contains('open')));
    set(item.classList.contains('open'));
    const img = body.querySelector('img');
    if(img && !img.complete) img.addEventListener('load',()=>{ if(item.classList.contains('open')) body.style.maxHeight = (body.scrollHeight + 10) + 'px'; });
  });
}

/* 全站氛围雪 */
function initSnow(){
  const cv = document.getElementById('snow');
  if(!cv || !cv.getContext) return;
  if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = cv.getContext('2d');
  let W = 0, H = 0, dpr = 1, flakes = [], raf = 0;
  const resize = ()=>{
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const n = Math.min(120, Math.max(45, Math.round(W / 13)));
    flakes = Array.from({length:n},()=>({
      x: Math.random()*W, y: Math.random()*H,
      r: 1 + Math.random()*2.4, s: .35 + Math.random()*.95,
      drift: (Math.random()-.5)*.7, o: .22 + Math.random()*.5,
      gold: Math.random() < .26, ph: Math.random()*Math.PI*2
    }));
  };
  const draw = t=>{
    ctx.clearRect(0,0,W,H);
    flakes.forEach(f=>{
      f.y += f.s;
      f.x += Math.sin(t/900 + f.ph)*.6 + f.drift;
      if(f.y > H + 6){ f.y = -6; f.x = Math.random()*W; }
      if(f.x < -6) f.x = W + 6; else if(f.x > W + 6) f.x = -6;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI*2);
      ctx.fillStyle = f.gold ? `rgba(192,138,62,${f.o})` : `rgba(255,255,255,${f.o})`;
      ctx.fill();
    });
    raf = requestAnimationFrame(draw);
  };
  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', ()=>{
    if(document.hidden){ cancelAnimationFrame(raf); }
    else { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
  });
  raf = requestAnimationFrame(draw);
}

/* 联系页 */
function initContact(){
  const form = $('#contactForm');
  if(!form) return;
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const name = $('#username').value.trim();
    const phone = $('#phone').value.trim();
    const msg = $('#message').value.trim();
    const tip = $('#formTip');
    if(!name || !phone || msg.length < 5){ tip.style.color = '#B4442E'; tip.textContent = '请完整填写称呼与手机号，留言不少于 5 个字。'; return; }
    if(!/^1\d{10}$/.test(phone)){ tip.style.color = '#B4442E'; tip.textContent = '手机号格式不正确，请输入 11 位手机号。'; return; }
    tip.style.color = ''; tip.textContent = '已记下你的留言（前端演示）。真实投稿请发邮件至 hello@xunwei.community。';
    toast('留言已记下，谢谢');
    form.reset();
  });
}

/* 演示页 */
let demoTimer = null;
function initDemo(){
  const slides = $$('.demo-slide');
  if(!slides.length) return;
  const bar = $('#demoBar'), time = $('#demoTime'), cap = $('#demoCaption'), btn = $('#demoPlay');
  let idx = 0, playing = false;
  const SEG = 5200;

  const speak = text=>{
    if(!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'zh-CN'; u.rate = 1.02; u.pitch = 1; u.volume = 1;
    const zh = window.speechSynthesis.getVoices().find(v=>/zh|Chinese/i.test(v.lang));
    if(zh) u.voice = zh;
    window.speechSynthesis.speak(u);
  };

  const show = i=>{
    slides.forEach((s,k)=>s.classList.toggle('active', k===i));
    if(cap) cap.textContent = DEMO[i].caption;
    if(bar) bar.style.width = ((i+1)/DEMO.length*100) + '%';
    if(time) time.textContent = `${i+1} / ${DEMO.length}`;
    speak(DEMO[i].caption);
  };
  const tick = ()=>{ idx = (idx+1) % DEMO.length; show(idx); };
  const play = ()=>{
    if(playing) return;
    playing = true;
    if(btn) btn.textContent = '⏸ 暂停';
    demoTimer = setInterval(tick, SEG);
  };
  const pause = ()=>{
    playing = false;
    clearInterval(demoTimer);
    if(btn) btn.textContent = '▶ 播放';
    if('speechSynthesis' in window) window.speechSynthesis.cancel();
  };

  if(btn) btn.addEventListener('click',()=> playing ? pause() : play());
  const rp = $('#demoRestart');
  if(rp) rp.addEventListener('click',()=>{ pause(); idx = 0; show(0); play(); });

  if('speechSynthesis' in window) window.speechSynthesis.getVoices();
  show(0);
  setTimeout(play, 700);
}

/* 手风琴（文化页与联系页 FAQ 共用） */
function initAccordions(){
  $$('.acc-item').forEach(item=>{
    const head = item.querySelector('.acc-head');
    const body = item.querySelector('.acc-body');
    if(!head || !body) return;
    const set = open=>{
      item.classList.toggle('open', open);
      body.style.maxHeight = open ? (body.scrollHeight + 10) + 'px' : '0';
    };
    head.addEventListener('click',()=>set(!item.classList.contains('open')));
    set(item.classList.contains('open'));
  });
  window.addEventListener('resize',()=>{
    $$('.acc-item.open .acc-body').forEach(b=>{ b.style.maxHeight = b.scrollHeight + 'px'; });
  });
}

/* ==========================================================
   启动
   ========================================================== */
document.addEventListener('DOMContentLoaded', ()=>{
  const page = document.body.dataset.page || 'home';

  /* 导航 */
  const tgl = $('#navToggle'), nav = $('#siteNav');
  if(tgl && nav) tgl.addEventListener('click',()=> nav.classList.toggle('open'));
  $$('.site-nav a').forEach(a=>a.addEventListener('click',()=> nav && nav.classList.remove('open')));

  /* 返回顶部 */
  const bt = $('#backTop');
  if(bt){
    window.addEventListener('scroll',()=> bt.classList.toggle('show', window.scrollY > 420));
    bt.addEventListener('click',()=> window.scrollTo({top:0,behavior:'smooth'}));
  }

  /* 年份 */
  const y = $('#year'); if(y) y.textContent = new Date().getFullYear();

  /* 弹窗关闭 */
  const m = $('#foodModal');
  if(m){
    m.addEventListener('click', e=>{ if(e.target.hasAttribute('data-food-close')) closeModal(); });
    document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeModal(); });
  }

  /* 关于弹窗 */
  $$('[data-modal-open]').forEach(b=>{
    b.addEventListener('click',()=>{ const am=$('#aboutModal'); if(am) am.classList.add('open'); });
  });
  $$('[data-close]').forEach(b=>{
    b.addEventListener('click',()=>{ const am=$('#aboutModal'); if(am) am.classList.remove('open'); });
  });

  /* 分页初始化 */
  destroySwipers();
  if(page==='home') initHome();
  if(page==='cuisines') initCuisines();
  if(page==='dishes') initDishes();
  if(page==='snacks') initSnacks();
  if(page==='culture') initCulture();
  if(page==='contact') initContact();
  if(page==='demo') initDemo();

  initAccordions();
  initSnow();
  initReveal();
});
