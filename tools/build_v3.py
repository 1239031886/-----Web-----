# -*- coding: utf-8 -*-
"""生成寻味中华 v3 页面：八大菜系 / 小吃点心 / 饮食文化 / 联系
（首页与名菜、演示页为独立文件，此脚本只覆盖上述四页）
"""
import os

HEAD = """<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{title} · 寻味中华</title>
<meta name="description" content="寻味中华——一个记录中国味道的开放社区：地域风味、八大菜系、名菜小吃与节气食俗。">
<link rel="stylesheet" href="https://fastly.jsdelivr.net/npm/swiper@11.0.3/swiper-bundle.min.css">
<link rel="stylesheet" href="https://miaoda.feishu.cn/fonts/css2?family=Noto+Serif+SC:wght@500;600;700;900&family=Noto+Sans+SC:wght@300;400;500;700&display=swap">
<link rel="stylesheet" href="css/style.css">
</head>
<body data-page="{page}">
<div class="bg-mesh"></div><div class="bg-noise"></div>
<canvas id="snow" aria-hidden="true"></canvas>
<div class="site">

<header class="site-header">
  <div class="container nav-wrap">
    <a class="brand" href="index.html"><span class="brand-mark">味</span><span class="brand-text"><strong>寻味中华</strong><small>CHINESE FOOD HERITAGE</small></span></a>
    <button class="nav-toggle" id="navToggle" aria-label="打开导航菜单"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16"/><path d="M4 12h16"/><path d="M4 18h16"/></svg></button>
    <nav class="site-nav" id="siteNav">
      <a href="index.html"{a_home}>首页</a>
      <a href="cuisines.html"{a_cui}>八大菜系</a>
      <a href="dishes.html"{a_dis}>名菜图谱</a>
      <a href="snacks.html"{a_sna}>小吃点心</a>
      <a href="culture.html"{a_cul}>饮食文化</a>
      <a href="contact.html"{a_con}>联系</a>
      <a href="demo.html"{a_dem}>作品演示</a>
    </nav>
  </div>
</header>
"""

TAIL = """
<footer class="site-footer">
  <div class="container footer-grid">
    <div>
      <p class="footer-brand">寻味中华 · CHINESE FOOD HERITAGE</p>
      <p>一口一味，把中国的味道记下来。这里是一个开放的美食记录社区：欢迎投稿你家乡的那道菜。</p>
    </div>
    <div>
      <h4>逛逛</h4>
      <ul>
        <li><a href="cuisines.html">八大菜系</a></li>
        <li><a href="dishes.html">名菜图谱</a></li>
        <li><a href="snacks.html">小吃点心</a></li>
        <li><a href="culture.html">饮食文化</a></li>
        <li><a href="demo.html">作品演示</a></li>
      </ul>
    </div>
    <div>
      <h4>一起做</h4>
      <p>投稿一道菜 · 提供一张老照片 · 说说你家的年饭</p>
      <p><a href="contact.html">进入联系页 →</a></p>
      <p>社区邮箱：hello@xunwei.community</p>
    </div>
  </div>
  <div class="footer-copy"><p>© <span id="year"></span> 寻味中华 · 社区内容仅供交流　|　图片版权归原作者所有</p></div>
</footer>
</div>

<div class="modal" id="aboutModal" role="dialog" aria-modal="true">
  <div class="modal-backdrop" data-close></div>
  <div class="modal-panel">
    <button class="modal-close" data-close aria-label="关闭">×</button>
    <h3>关于寻味中华</h3>
    <p>一个记录中国味道的开放社区。我们把地域、菜系、名菜、小吃与节气食俗串成几条线索，让每一道菜都能找到它的水土与来处。</p>
  </div>
</div>

<div class="food-modal" id="foodModal" aria-hidden="true">
  <div class="food-modal-backdrop" data-food-close></div>
  <div class="food-modal-panel" role="dialog" aria-modal="true">
    <button class="food-modal-close" data-food-close aria-label="关闭">×</button>
    <header class="food-modal-head">
      <h3 class="food-modal-title" id="foodModalTitle">标题</h3>
      <div class="food-modal-desc" id="foodModalDesc">说明</div>
    </header>
    <div class="food-grid" id="foodModalGrid"></div>
  </div>
</div>

<div id="toast-container" aria-live="polite"></div>
<button class="back-top" id="backTop" aria-label="返回顶部"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg></button>

<script src="https://fastly.jsdelivr.net/npm/swiper@11.0.3/swiper-bundle.min.js"></script>
<script src="js/main.js"></script>
</body>
</html>
"""

def head(title, page):
    keys = {'home':'a_home','cuisines':'a_cui','dishes':'a_dis','snacks':'a_sna','culture':'a_cul','contact':'a_con','demo':'a_dem'}
    active = keys[page]
    return HEAD.format(title=title, page=page, **{k:' class="active"' if k==active else '' for k in keys.values()})

P = {
 '烤鸭':'https://aka.doubaocdn.com/l/Y9tSIH2VAn',
 '糖醋鲤鱼':'https://aka.doubaocdn.com/l/g64QHeV4hO',
 '麻婆豆腐':'https://aka.doubaocdn.com/l/G2xaFCG4nw',
 '白切鸡':'https://aka.doubaocdn.com/l/CoAd71RwjN',
 '松鼠桂鱼':'https://aka.doubaocdn.com/l/a7v9Usei2d',
 '西湖醋鱼':'https://aka.doubaocdn.com/l/Vaa596H63j',
 '佛跳墙':'https://aka.doubaocdn.com/l/OXTxQA1F5d',
 '东坡肉':'https://aka.doubaocdn.com/l/QvfAol1DmV',
 '剁椒鱼头':'https://aka.doubaocdn.com/l/wVhfyULjL3',
 '臭鳜鱼':'https://aka.doubaocdn.com/l/JXQIerFSay',
 '糖葫芦':'https://aka.doubaocdn.com/l/dGCNhGKbp2',
 '馄饨':'https://aka.doubaocdn.com/l/NVVczaSHIP',
 '双皮奶':'https://aka.doubaocdn.com/l/I5pqTq7soY',
 '桂花糕':'https://aka.doubaocdn.com/l/max5XWjjif',
 '煎饼果子':'https://aka.doubaocdn.com/l/7ZwtXrFUer',
 '驴肉火烧':'https://aka.doubaocdn.com/l/kxqBzlV6Mk',
 '热干面':'https://aka.doubaocdn.com/l/tnxmaOcSe2',
 '担担面':'https://aka.doubaocdn.com/l/xeRmcel5Ri',
}
TEA = 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=1200&q=80&auto=format&fit=crop'

# ================= 八大菜系 =================
CU = [
 ('鲁菜','山东','咸鲜醇厚','火候足、汤宽味厚，善爆炒烧塌扒','糖醋鲤鱼','九转大肠','葱烧海参','咸鲜',P['糖醋鲤鱼'],3),
 ('川菜','四川','麻辣鲜香','一菜一格、百菜百味，善复合调味','麻婆豆腐','回锅肉','水煮鱼','麻辣',P['麻婆豆腐'],5),
 ('粤菜','广东','清鲜爽滑','重本味、轻调味，蒸灼炖为主','白切鸡','烤乳猪','白灼虾','清鲜',P['白切鸡'],1),
 ('苏菜','江苏','清甜平和','刀工精细、造型雅致，炖焖煨焐','松鼠桂鱼','狮子头','响油鳝糊','清甜',P['松鼠桂鱼'],1),
 ('浙菜','浙江','鲜嫩爽口','原汁原味、鱼虾时鲜，清鲜爽脆','西湖醋鱼','东坡肉','龙井虾仁','鲜嫩',P['西湖醋鱼'],1),
 ('闽菜','福建','鲜香醇厚','汤菜见长，红糟与海鲜提味','佛跳墙','荔枝肉','鸡汤汆海蚌','醇厚',P['佛跳墙'],1),
 ('湘菜','湖南','香辣浓鲜','重油重色、腊味合鲜，火候老到','剁椒鱼头','辣椒炒肉','腊味合蒸','香辣',P['剁椒鱼头'],4),
 ('徽菜','安徽','重油重色','善炖烧焖、山珍入馔，醇厚绵长','臭鳜鱼','毛豆腐','胡适一品锅','厚重',P['臭鳜鱼'],2),
]

def dots(n):
    return ''.join('<i class="on"></i>' if i < n else '<i></i>' for i in range(5))

cu_slides = "\n".join(
 f'''      <div class="swiper-slide" data-cuisine="{n}">
        <img src="{img}" alt="{n}">
        <div class="sw-cap"><span class="badge" style="background:rgba(255,255,255,.2);color:#fff">{p} · {tag}</span>
          <h3>{n}</h3><p>{feat}　点击读文化</p><span class="num" style="position:absolute;right:0;bottom:40px;font-family:'Noto Serif SC',serif;font-size:52px;color:rgba(255,255,255,.28)">{i+1:02d}</span>
        </div>
      </div>''' for i,(n,p,tag,feat,d1,d2,d3,fl,img,sp) in enumerate(CU))

atlas = "\n".join(
 f'''      <article class="atlas-card reveal" data-cuisine="{n}" style="--i:{i}">
        <span class="ac-bar"></span>
        <div class="ac-no">NO.{i+1:02d} / 08</div>
        <h3>{n}</h3>
        <div class="ac-tag">{tag} · {p}</div>
        <div class="ac-meta"><span>风味烈度 <span class="ac-dots">{dots(sp)}</span></span></div>
        <div class="ac-chips"><span>{d1}</span><span>{d2}</span><span>{d3}</span></div>
        <div class="ac-hint">↗ 点开读这一味的脾气</div>
      </article>''' for i,(n,p,tag,feat,d1,d2,d3,fl,img,sp) in enumerate(CU))

flips = "\n".join(
 f'''      <article class="card flip-card reveal" style="--i:{i}">
        <div class="flip-inner">
          <div class="flip-face flip-front"><img src="{img}" alt="{n}">
            <div class="card-body"><span class="badge">{p} · {tag}</span><h3>{n}</h3><p>{feat}</p></div></div>
          <div class="flip-face flip-back"><span class="badge">{n}</span><h3>{d1} · {d2}</h3>
            <p>{n}以{fl}见长，讲究“{feat.split('，')[0]}”。家常与席面两套做法，火候与调味各有分寸。</p>
            <p class="flip-extra">招牌：{d1} / {d2} / {d3}</p></div>
        </div>
      </article>''' for i,(n,p,tag,feat,d1,d2,d3,fl,img,sp) in enumerate(CU))

V = [
 ('选料','食材是第一道调味','好料不必重手：时令、产地、新鲜度，决定了一道菜的上限。','https://aka.doubaocdn.com/l/Y9tSIH2VAn','https://videos.pexels.com/video-files/2620043/2620043-sd_640_360_25fps.mp4#t=0.5'),
 ('刀工','刀是厨师的笔','丝、片、丁、块，形状决定受热与口感，也决定一盘菜的体面。','https://aka.doubaocdn.com/l/a7v9Usei2d','https://videos.pexels.com/video-files/2620043/2620043-sd_640_360_25fps.mp4#t=4'),
 ('火候','差一分则老，欠一分则生','旺火求脆、中火求嫩、小火求透；爆、炒、炖、焖，各有各的时间。','https://aka.doubaocdn.com/l/G2xaFCG4nw','https://videos.pexels.com/video-files/2620043/2620043-sd_640_360_25fps.mp4#t=7'),
 ('调味','咸为骨，鲜为魂','盐提鲜、汤壮鲜、糖和味、醋解腻；复合味型是一层层叠出来的。','https://aka.doubaocdn.com/l/OXTxQA1F5d','https://videos.pexels.com/video-files/2620043/2620043-sd_640_360_25fps.mp4#t=10'),
]
tech = "\n".join(
 f'''      <article class="tech-card reveal" style="--i:{i}">
        <video muted loop playsinline autoplay preload="metadata" poster="{pos}"><source src="{src}" type="video/mp4"></video>
        <span class="tc-play">技法影像 · 循环</span>
        <div class="tc-body"><div class="tc-no">{i+1:02d}</div><h3>{t}</h3><p>{d}</p></div>
      </article>''' for i,(t,sub,d,pos,src) in enumerate(V))

cuisines = head('八大菜系','cuisines') + f"""
<section class="page-hero"><div class="container"><span class="badge">Cuisines</span><h1>八大菜系</h1><p>八味巡礼 · 点开一张，读一方的火候与脾气</p></div></section>

<section class="section"><div class="container">
  <div class="section-head reveal"><span class="section-eyebrow">Cuisine Tour</span>
    <h2 class="section-title">风味巡礼 · 循环不止</h2>
    <p class="section-desc">八张卡片首尾相接，自动循环；点击文字或图片，弹出该菜系的文化与菜品赏析。</p></div>
  <div class="swiper-frame reveal">
    <div class="cuisine-caption"><span>可循环 · LOOP</span><b><i id="cuisineNow">01</i> / 08</b></div>
    <div class="swiper cuisine-swiper">
      <div class="swiper-wrapper">
{cu_slides}
      </div>
      <button class="sw-btn sw-prev" aria-label="上一张"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg></button>
      <button class="sw-btn sw-next" aria-label="下一张"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg></button>
      <div class="swiper-pagination"></div>
    </div>
  </div>
</div></section>

<section class="section" style="padding-top:0"><div class="container">
  <div class="section-head reveal"><span class="section-eyebrow">Cuisine Atlas</span><h2 class="section-title">菜系谱 · 八张牌</h2>
    <p class="section-desc">不发一张干表：每张牌写清产地、风味烈度与三道招牌，点开即读。</p></div>
  <div class="atlas-grid">
{atlas}
  </div>
</div></section>

<section class="section" style="padding-top:0"><div class="container">
  <div class="section-head reveal"><span class="section-eyebrow">Four Skills</span><h2 class="section-title">技法四要 · 配影像</h2>
    <p class="section-desc">选料、刀工、火候、调味，四段循环影像，四句行话。</p></div>
  <div class="tech-grid">
{tech}
  </div>
  <p style="margin-top:14px;font-size:12px;color:var(--muted);text-align:center">影像为氛围示意，正式发布可替换为自家灶台的实拍片段。</p>
</div></section>

<section class="section" style="padding-top:0"><div class="container">
  <div class="section-head reveal"><span class="section-eyebrow">Eight Notes</span><h2 class="section-title">八味小传 · 翻一张看一张</h2>
    <p class="section-desc">正面是这一味的性格，翻过来是它的招牌与脾气。</p></div>
  <div class="grid-4">
{flips}
  </div>
</div></section>

<section class="section" style="padding-top:0"><div class="container">
  <div class="grid-3">
    <div class="note-box reveal"><strong>为什么鲁菜排第一</strong><span>鲁菜技法成型早，爆、塌、扒、烧影响了大半个北方灶台，“以汤提鲜”的思路也被各地借用。</span></div>
    <div class="note-box reveal"><strong>川菜不止于辣</strong><span>川菜有二十多种复合味型，鱼香、怪味、荔枝味都不以辣为主，麻辣只是最容易被记住的那一面。</span></div>
    <div class="note-box reveal"><strong>徽菜的“重”</strong><span>重油重色来自山里人家的柴灶与长时间炖烧，为的是耐放、耐饿，也为了把山货的香气逼出来。</span></div>
  </div>
</div></section>
""" + TAIL
open('cuisines.html','w').write(cuisines)

# ================= 小吃点心 =================
SN = [
 ('冰糖葫芦','北京','dGCNhGKbp2',P['糖葫芦'],'山楂裹糖，脆壳一咬即破，酸甜醒神。','冬日庙会的一串红。'),
 ('馄饨','江南',None,P['馄饨'],'薄皮鲜肉，清汤里漂着虾皮与紫菜。','皮薄如纸，汤清味正。'),
 ('煎饼果子','天津',None,P['煎饼果子'],'绿豆面摊薄，打蛋刷酱，夹油条或薄脆。','一摊一转一卷，早点功夫。'),
 ('热干面','武汉',None,P['热干面'],'碱面掸得弹滑，芝麻酱拌到根根挂酱。','武汉人“过早”的标配。'),
 ('担担面','四川',None,P['担担面'],'肉臊芽菜打底，红油花椒提味，小碗出香。','挑担叫卖，故称担担。'),
 ('驴肉火烧','河北',None,P['驴肉火烧'],'火烧起酥，夹卤驴肉与青椒，热吃最香。','天上龙肉，地上驴肉。'),
 ('双皮奶','广东',None,P['双皮奶'],'水牛奶两次结皮，蛋清蒸炖，甜而不腻。','关键是“两次结皮”。'),
 ('桂花糕','江南',None,P['桂花糕'],'米粉蒸制，缀糖桂花，清甜软糯。','米香里开出一朵花。'),
]
sn_img = {'冰糖葫芦':P['糖葫芦'],'馄饨':P['馄饨'],'煎饼果子':P['煎饼果子'],'热干面':P['热干面'],'担担面':P['担担面'],'驴肉火烧':P['驴肉火烧'],'双皮奶':P['双皮奶'],'桂花糕':P['桂花糕']}
ticks = "\n".join(
 f'''        <div class="tick" data-i="{i}"><span class="n">{i+1}</span>{n}</div>''' for i,(n,b,k,img,d,e) in enumerate(SN))
sn_flips = "\n".join(
 f'''      <article class="card flip-card reveal" style="--i:{i}">
        <div class="flip-inner">
          <div class="flip-face flip-front"><img src="{sn_img[n]}" alt="{n}">
            <div class="card-body"><span class="badge">{b}</span><h3>{n}</h3><p>{d}</p></div></div>
          <div class="flip-face flip-back"><span class="badge">{b} · 小吃</span><h3>{n}</h3>
            <p>{e}</p><p class="flip-extra">吃法提示：趁热、现做、少加料，先尝本味。</p></div>
        </div>
      </article>''' for i,(n,b,k,img,d,e) in enumerate(SN))

snacks = head('小吃点心','snacks') + f"""
<section class="page-hero"><div class="container"><span class="badge">Snacks</span><h1>小吃点心</h1><p>街头巷尾 · 一口一个的地方</p></div></section>

<section class="section"><div class="container">
  <div class="section-head reveal"><span class="section-eyebrow">Clock Ranking</span><h2 class="section-title">转一圈，吃掉一座城</h2>
    <p class="section-desc">八样点心排在一只表盘上。点任意刻度，指针会转到它，右侧同步换图换文。</p></div>
  <div class="clock-wrap reveal">
    <div>
      <div class="clock">
        <div class="clock-hand" aria-hidden="true"></div>
{ticks}
        <div class="clock-center"><div><div class="top">寻味钟表</div><div class="nm" id="clockName">冰糖葫芦</div><div style="font-size:11px;opacity:.85" id="clockBadge">北京 · 第 1 名</div></div></div>
      </div>
      <p class="clock-note">点击刻度 → 指针就位</p>
    </div>
    <div class="clock-detail">
      <span class="badge">EIGHT O'CLOCK</span>
      <h3 id="clockTitle">冰糖葫芦</h3>
      <img id="clockImg" src="{sn_img['冰糖葫芦']}" alt="冰糖葫芦">
      <p id="clockDesc">山楂裹糖，脆壳一咬即破，酸甜醒神。 冬日庙会的一串红。</p>
    </div>
  </div>
</div></section>

<section class="section" style="padding-top:0"><div class="container">
  <div class="section-head reveal"><span class="section-eyebrow">North & South</span><h2 class="section-title">南北双味 · 同一口，两种做法</h2>
    <p class="section-desc">不列表，摆两摊：一摊面香扎实，一摊米香精巧。</p></div>
  <div class="snack-compare reveal">
    <div class="sc-card">
      <div class="sc-head"><img src="{P['煎饼果子']}" alt="北方小吃"><h3>北 · 面香扎实</h3></div>
      <ul>
        <li><b>主料</b><span>小麦面粉、杂粮面，讲究筋道与麦香</span></li>
        <li><b>口味</b><span>咸鲜、酱香，重油重盐更耐饿</span></li>
        <li><b>手法</b><span>擀、烙、炸、蒸，份量实在</span></li>
        <li><b>场景</b><span>早点摊、庙会、赶集，站着吃完就走</span></li>
      </ul>
    </div>
    <div class="sc-card">
      <div class="sc-head"><img src="{P['桂花糕']}" alt="南方小吃"><h3>南 · 米香甜巧</h3></div>
      <ul>
        <li><b>主料</b><span>稻米、糯米粉，讲究软糯与米香</span></li>
        <li><b>口味</b><span>清甜、鲜滑，甜咸各有分寸</span></li>
        <li><b>手法</b><span>蒸、煮、包、卷，重造型与口感层次</span></li>
        <li><b>场景</b><span>茶楼、糖水铺、夜市，配一壶茶慢慢吃</span></li>
      </ul>
    </div>
  </div>
</div></section>

<section class="section" style="padding-top:0"><div class="container">
  <div class="section-head reveal"><span class="section-eyebrow">A Day of Snacks</span><h2 class="section-title">一天四时辰</h2>
    <p class="section-desc">小吃有自己的钟点：清晨、午后、夜里、节庆。</p></div>
  <div class="time-line">
    <div class="time-card reveal"><div class="t">07:00</div><h4>早点摊</h4><p>煎饼果子、热干面、豆浆油条。热气腾腾，五分钟解决一顿。</p></div>
    <div class="time-card reveal"><div class="t">15:00</div><h4>茶楼</h4><p>虾饺、桂花糕、双皮奶。一盅两件，坐着说话。</p></div>
    <div class="time-card reveal"><div class="t">21:00</div><h4>夜市</h4><p>烤串、馄饨、糖水。灯亮起来，胃才真正醒。</p></div>
    <div class="time-card reveal"><div class="t">节庆</div><h4>庙会 · 年节</h4><p>糖葫芦、驴肉火烧、年糕。人多，吃的是热闹。</p></div>
  </div>
</div></section>

<section class="section" style="padding-top:0"><div class="container">
  <div class="section-head reveal"><span class="section-eyebrow">Flip Gallery</span><h2 class="section-title">八样点心 · 翻面看门道</h2>
    <p class="section-desc">正面是模样，背面是吃法与来历。</p></div>
  <div class="grid-4">
{sn_flips}
  </div>
  <div class="note-box reveal" style="margin-top:22px"><strong>点单笔记</strong><span>小吃讲究“现做现吃”。打包回锅，脆的变软、滑的变老；能吃多少点多少，趁热最好。</span></div>
</div></section>
""" + TAIL
open('snacks.html','w').write(snacks)
print('cuisines / snacks done')

# ================= 饮食文化 =================
FOLDS = [
 ('热食','WHY HOT','为什么中国人讲究“趁热吃”',
  '热食先是一层香气：油脂在高温下释放挥发物，汤在滚时最鲜。蒸、煮、炒、爆这些主流做法，也决定了菜要“出锅即上桌”。',
  '合餐制让一桌人共享同一口热菜，热度因此成了待客的诚意：菜凉了，席就散了。',
  ['镬气','蒸煮传统','合餐','待客'],
  P['东坡肉']),
 ('座次','WHY ORDER','为什么席面上要有座次',
  '八仙桌与圆桌都把“位”写进规矩：主位对着门或主墙，主客在侧，长幼依序。座次不是排场，是让一顿饭有秩序。',
  '上菜方向、敬酒顺序、谁先动筷，都顺着座次走。知道谁坐哪儿，就知道这顿饭为谁而设。',
  ['主位','长幼','敬酒','上菜'],
  P['佛跳墙']),
 ('节气','WHY SEASON','为什么按节气换着吃',
  '“不时不食”是物候的经验：什么时候出笋、什么时候有蟹、什么时候该腌肉，老天给的时间表比菜谱更早。',
  '在没有冷藏的年代，节气也是保存技术：小雪腌菜、大雪腌肉、冬至酿酒，都是把当季存到下一季。',
  ['不时不食','物候','腌藏','尝新'],
  P['桂花糕']),
 ('茶','WHY TEA','为什么茶要单独成一席',
  '茶不只是解腻的饮料。客来奉茶是礼，餐后一盏是收尾，工夫茶把泡、分、饮拆成一整套动作。',
  '茶席与宴席并行：一热一清，一浓一淡。茶把一顿饭从“吃饱”延长到“坐一会儿”。',
  ['奉茶','解腻','工夫茶','茶器'],
  TEA),
 ('米面','WHY GRAIN','为什么“南米北面”',
  '作物决定主食：南方水田种稻，北方旱地种麦。磨粉、擀面、蒸饭、煮粥，工具与手艺也跟着分家。',
  '主食又反过来塑造菜：北方菜配面食要咸香厚重，南方菜配米饭要下饭、要有汤汁。',
  ['水稻','小麦','主食','下饭'],
  'https://aka.doubaocdn.com/l/xeRmcel5Ri'),
]
folds = "\n".join(
 f'''      <div class="fold-item reveal{' open' if i==0 else ''}" style="--i:{i}">
        <button class="fold-head" aria-expanded="{'true' if i==0 else 'false'}">
          <span class="fold-no">{i+1:02d}</span>
          <span class="fold-title">{t}<span>{en}</span></span>
          <span class="fold-ico">＋</span>
        </button>
        <div class="fold-body"><div class="fold-inner">
          <div><p>{a}</p><p>{b}</p><div class="mini-tags">{''.join(f'<span>{x}</span>' for x in tags)}</div></div>
          <img src="{img}" alt="{t}">
        </div></div>
      </div>''' for i,(t,en,title,a,b,tags,img) in enumerate(FOLDS))

SEA = [
 ('春','SPRING','立春 · 清明','咬春、青团、香椿','春天吃“新”：春饼卷合菜、青团咬一口艾草香，香椿芽拌豆腐，都是尝鲜。',
  ['立春咬春：萝卜、春饼','清明青团：艾草与豆沙','谷雨香椿：拌豆腐最香']),
 ('夏','SUMMER','立夏 · 大暑','凉面、绿豆、冬瓜','夏天吃“清”：凉面过水、绿豆煮汤、冬瓜配火腿，求的是解暑不伤胃。',
  ['夏至凉面：芝麻酱过水','小暑绿豆汤：冰镇更爽','大暑冬瓜盅：清而不寒']),
 ('秋','AUTUMN','立秋 · 霜降','贴秋膘、蟹、柿子','秋天吃“厚”：炖肉贴秋膘，秋分吃蟹，霜降的柿子甜到流蜜。',
  ['立秋炖肉：补一夏的亏','秋分食蟹：姜醋去寒','霜降柿子：软了才甜']),
 ('冬','WINTER','立冬 · 大寒','羊肉炉、饺子、年糕','冬天吃“暖”：羊肉炉围炉、冬至饺子汤圆、腊味挂在檐下，年是吃出来的。',
  ['立冬羊肉炉：姜与酒','冬至饺子：北方；汤圆：南方','大寒年糕：年年高']),
]
sea_cells = "\n".join(
 f'''        <div class="season-cell v3">
          <div class="season-inner v3">
            <div class="season-face v3"><div class="big">{c}</div><div class="en">{en}</div><h3>{r}</h3><p style="font-size:13px;color:rgba(255,255,255,.72);margin:0 0 10px">{sub}</p><p>{slogan}</p><span class="hint">点击翻面 →</span></div>
            <div class="season-face season-back v3"><div class="big">{c}</div><h3>{r}</h3>
              <ul class="season-list">{''.join(f'<li>{x}</li>' for x in lst)}</ul>
              <p style="margin-top:10px;font-size:12px;color:var(--muted)">再点一次翻回</p>
            </div>
          </div>
        </div>''' for c,en,r,sub,slogan,lst in SEA)

JQ = [
 ('春','立春','咬春萝卜'),('春','雨水','春笋上市'),('春','惊蛰','炒豆驱虫'),('春','春分','春菜煮汤'),('春','清明','青团艾饺'),('春','谷雨','香椿拌豆腐'),
 ('夏','立夏','立夏饭蚕豆'),('夏','小满','苦菜尝鲜'),('夏','芒种','煮青梅'),('夏','夏至','过水凉面'),('夏','小暑','绿豆汤'),('夏','大暑','冬瓜老鸭'),
 ('秋','立秋','贴秋膘炖肉'),('秋','处暑','百合莲子'),('秋','白露','米酒龙眼'),('秋','秋分','蒸蟹姜醋'),('秋','寒露','芝麻糊'),('秋','霜降','软柿子'),
 ('冬','立冬','羊肉炉'),('冬','小雪','腌菜糍粑'),('冬','大雪','腌肉暖锅'),('冬','冬至','饺子汤圆'),('冬','小寒','腊八粥'),('冬','大寒','年糕杀猪菜'),
]
jq_chips = "\n".join(
 f'''        <div class="jq-chip"><div class="jq-s">{s}季</div><h4>{n}</h4><p>{f}</p><span class="jq-dot"></span></div>''' for s,n,f in JQ)

RITES = [
 ('迎客','门口接人，先递一盏茶；客人未坐，主人不坐。'),
 ('上菜','先冷后热、先咸后甜；鱼不翻面，鸡头朝主客。'),
 ('敬酒','先长后幼、先客后主；杯沿略低，是分寸。'),
 ('送客','送到门外，目送几步；剩菜打包，不铺张。'),
]
rites = "\n".join(f'''      <div class="rite reveal"><b>{i+1}</b><h4>{t}</h4><p>{d}</p></div>''' for i,(t,d) in enumerate(RITES))

culture = head('饮食文化','culture') + f"""
<section class="culture-hero"><div class="container">
  <span class="ch-bg">食</span>
  <span class="badge">Culture</span>
  <h1>吃之外，<br>还有一套讲究</h1>
  <p>为什么趁热吃、为什么排座次、为什么按节气换菜、为什么茶要单独一席——五个问题，五种看法。</p>
  <div class="hero-actions" style="margin-top:22px">
    <a class="btn btn-primary" href="#folds">看五问</a>
    <a class="btn btn-ghost" href="#seasons">四季食俗</a>
  </div>
</div></section>

<section class="section" id="folds" style="padding-top:34px"><div class="container">
  <div class="section-head reveal"><span class="section-eyebrow">Five Questions</span><h2 class="section-title">五问 · 折页</h2>
    <p class="section-desc">一张折页一个问题，点开读，读完合上。</p></div>
  <div class="fold-list">
{folds}
  </div>
</div></section>

<section class="section" id="seasons" style="padding-top:0"><div class="container">
  <div class="section-head reveal"><span class="section-eyebrow">Four Seasons</span><h2 class="section-title">四季食俗 · 一块背景板，四格翻面</h2>
    <p class="section-desc">春尝新、夏求清、秋吃厚、冬图暖。点每一格，翻过来看这一季的吃法。</p></div>
  <div class="season-board v3 reveal">
    <div class="season-grid v3">
{sea_cells}
    </div>
  </div>
</div></section>

<section class="section" style="padding-top:0"><div class="container">
  <div class="section-head reveal"><span class="section-eyebrow">24 Solar Terms</span><h2 class="section-title">二十四节气 · 顺着时间吃</h2>
    <p class="section-desc">横着滑一遍，一年就过去了。每格一个节气，一句吃法。</p></div>
  <div class="jieqi-rail reveal"><div class="jieqi-scroll">
{jq_chips}
      </div></div>
  <p style="font-size:12px;color:var(--muted);text-align:center">← 左右滑动查看全年 →</p>
</div></section>

<section class="section" style="padding-top:0"><div class="container">
  <div class="section-head reveal"><span class="section-eyebrow">Table Manners</span><h2 class="section-title">宴席礼序 · 四步</h2>
    <p class="section-desc">从迎客到送客，一顿饭的起承转合。</p></div>
  <div class="rite-wrap">
{rites}
  </div>
</div></section>

<section class="section" style="padding-top:0"><div class="container">
  <div class="tea-split reveal">
    <img src="{TEA}" alt="茶席">
    <div class="ts-body">
      <span class="badge">Tea</span>
      <h3 style="margin-top:10px">餐后一盏，客来一杯</h3>
      <p>茶在中国人的餐桌上有两个位置：开席前奉客，是礼；餐后一盏，是收尾。绿茶清、乌龙香、普洱厚，配什么菜、什么时辰喝，都有说法。</p>
      <p>工夫茶把泡茶拆成一套动作：温壶、置茶、高冲、低斟、分杯。动作慢下来，话才说得长。</p>
      <div class="ts-tags"><span>客来奉茶</span><span>餐后解腻</span><span>工夫茶</span><span>茶配点心</span></div>
    </div>
  </div>
</div></section>
""" + TAIL
open('culture.html','w').write(culture)

# ================= 联系 =================
contact = head('联系','contact') + f"""
<section class="page-hero"><div class="container"><span class="badge">Contact</span><h1>联系 · 一起做这本味道笔记</h1><p>投稿一道菜 · 提供一张老照片 · 说说你家的年饭</p></div></section>

<section class="section"><div class="container">
  <div class="section-head reveal"><span class="section-eyebrow">Visit</span><h2 class="section-title">到访寻味中华</h2>
    <p class="section-desc">左边是工作室的样子，右边是现在能一起做的事。</p></div>
  <div class="contact-board v3 reveal">
    <div class="visit-card">
      <div class="vc-img"><img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=1400&q=80&auto=format&fit=crop" alt="厨房与餐桌">
        <div class="vc-label"><b>寻味工作室</b><span>一灶 · 一桌 · 一盏茶</span></div></div>
      <div class="vc-body">
        <div class="vc-row"><i>址</i><span>线上社区 · 每周三更新一篇地方味道</span></div>
        <div class="vc-row"><i>时</i><span>工作日 9:00—18:00 回复留言，节假日顺延</span></div>
        <div class="vc-row"><i>做</i><span>收集家常菜谱、老照片与地方小吃的做法差异</span></div>
        <div class="vc-row"><i>诺</i><span>署名保留、原图不用商用；未经同意不转载</span></div>
        <div class="vc-cta">
          <a class="btn btn-accent" href="#message">写一条留言</a>
          <a class="btn btn-ghost" href="mailto:hello@xunwei.community">发邮件</a>
        </div>
      </div>
    </div>
    <div style="display:grid;gap:14px;align-content:start">
      <div class="sub-card">
        <h3>投稿一道菜</h3>
        <p>一道菜名、一张图、一段来历。写明是家里做法还是店里的味道，我们会整理成一篇小记。</p>
        <span class="sc-link">投稿邮箱 hello@xunwei.community →</span>
        <div class="sci-strip"><div><b>3</b><span>张图起</span></div><div><b>300</b><span>字以内</span></div><div><b>7</b><span>天内回复</span></div></div>
      </div>
      <div class="sub-card" style="background:linear-gradient(135deg,#152420,#3a2a17)">
        <h3>一起做内容</h3>
        <p>会拍照、会写、会做菜，或者只是爱吃——都欢迎。我们按地域分工，一起把这张味道地图补齐。</p>
        <span class="sc-link">加入方式：留言注明“参与” →</span>
        <div class="sci-strip"><div><b>4</b><span>个分区</span></div><div><b>8</b><span>个菜系</span></div><div><b>24</b><span>个节气</span></div></div>
      </div>
    </div>
  </div>
</div></section>

<section class="section" style="padding-top:0"><div class="container">
  <div class="section-head reveal"><span class="section-eyebrow">How it works</span><h2 class="section-title">三条线，把话递到</h2>
    <p class="section-desc">写清楚、留方式、等回复，就够了。</p></div>
  <div class="steps reveal">
    <div class="step"><div class="idx">01</div><h4>写下由头</h4><p>想投稿哪道菜、想补哪段食俗，或只是想说一句“我家也这么做”。具体一点，回复就有内容。</p></div>
    <div class="step"><div class="idx">02</div><h4>留下方式</h4><p>称呼与手机号用于回复（仅做格式校验），邮箱选填。图片可先发一张，确认后再补原图。</p></div>
    <div class="step"><div class="idx">03</div><h4>一起校对</h4><p>我们会把整理稿发回确认菜名、做法与出处；署名方式由你定，转载前一定再问一次。</p></div>
  </div>
</div></section>

<section class="section" style="padding-top:0"><div class="container">
  <div class="section-head reveal"><span class="section-eyebrow">Message</span><h2 class="section-title">留言 · 联系方式</h2>
    <p class="section-desc">左右等高：左边一张表单，右边一张深色联络卡，光晕与描边拉开层次。</p></div>
  <div class="form-wrap">
    <form class="form-card v3 reveal" id="contactForm" action="#" method="post">
      <div class="form-row">
        <div class="form-group"><label for="username">你的称呼 <span class="required">*</span></label><input type="text" id="username" name="username" placeholder="怎么称呼你"></div>
        <div class="form-group"><label for="phone">手机号 <span class="required">*</span></label><input type="tel" id="phone" name="phone" placeholder="11 位，仅用于回复"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label for="email">邮箱</label><input type="email" id="email" name="email" placeholder="选填，方便收长回复"></div>
        <div class="form-group"><label for="topic">想聊哪一栏</label><select id="topic" name="topic"><option value="cuisines">八大菜系</option><option value="dishes">名菜图谱</option><option value="snacks">小吃点心</option><option value="culture">饮食文化</option></select></div>
      </div>
      <div class="form-group"><label for="message">留言内容 <span class="required">*</span></label><textarea id="message" name="message" placeholder="一道菜、一段记忆，或一句建议（不少于 5 个字）"></textarea></div>
      <button type="submit" class="btn btn-accent">递出去</button>
      <p class="form-tip" id="formTip"></p>
    </form>

    <aside class="aside-card v3 reveal">
      <span class="as-badge">CONTACT · 寻味社区</span>
      <h3>找到我们</h3>
      <p>不急着回，但一定会回。写明菜名与地名，我们更容易对上号。</p>
      <ul class="as-list">
        <li><b>邮箱</b><span>hello@xunwei.community</span></li>
        <li><b>投稿</b><span>菜名 + 1—3 张图 + 一段来历</span></li>
        <li><b>回复</b><span>工作日 9:00—18:00，节假日顺延</span></li>
        <li><b>约定</b><span>署名保留，原图不商用，转载先问</span></li>
      </ul>
      <div class="sci-strip" style="position:relative">
        <div><b>4</b><span>分区</span></div><div><b>8</b><span>菜系</span></div><div><b>24</b><span>节气</span></div>
      </div>
      <p style="margin-top:auto;font-size:11.5px;color:rgba(255,255,255,.5);position:relative">本页表单为前端演示，不会真实发送；如需收集反馈可接入表单服务。</p>
    </aside>
  </div>
</div></section>

<section class="section" style="padding-top:0"><div class="container">
  <div class="section-head center reveal"><span class="section-eyebrow">FAQ</span><h2 class="section-title">常问的几句话</h2></div>
  <div class="mini-faq reveal">
    <div class="acc-item open">
      <button class="acc-head"><span>投稿一定要用自己拍的照片吗？</span><span class="acc-icon">＋</span></button>
      <div class="acc-body"><div class="inner">最好是自己拍的。若用他人图片，请注明作者与出处，并确认允许转载；商用图片请先取得授权。</div></div>
    </div>
    <div class="acc-item">
      <button class="acc-head"><span>地方小吃的做法不一样，会不会写错？</span><span class="acc-icon">＋</span></button>
      <div class="acc-body"><div class="inner">同一道小吃常有一县一做法。我们会写清“哪一地、哪一家”的版本，也欢迎在留言里补充你那边的做法。</div></div>
    </div>
    <div class="acc-item">
      <button class="acc-head"><span>表单提交后去哪儿了？</span><span class="acc-icon">＋</span></button>
      <div class="acc-body"><div class="inner">本页是静态网页，表单只做前端格式校验（称呼、手机号、字数），不写入后台。真实投稿请发邮件，或接入表单服务后再用。</div></div>
    </div>
    <div class="acc-item">
      <button class="acc-head"><span>可以转载站内内容吗？</span><span class="acc-icon">＋</span></button>
      <div class="acc-body"><div class="inner">注明“寻味中华”与原链接即可非商业转载；图片与视频版权归原作者，转载前请单独确认。</div></div>
    </div>
  </div>
</div></section>
""" + TAIL
open('contact.html','w').write(contact)
print('culture / contact done')
