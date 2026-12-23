// Everything the site says, in Chinese and English. Body facts are written for children.
export const T = {
  zh: {
    brand: '宇宙之旅', sub: 'Coniverse', journey: '旅程', home: '回到地球',
    ladder: ['行星', '太阳系', '邻近恒星', '银河系', '星系', '宇宙'],
    go: '带我去看看', home2: '回家看看', close: '关闭', read: '读给我听', stop: '停止朗读', more: '了解更多',
    helpTitle: '怎么玩', help: ['拖动：转动视角', '滚轮，或双指捏合：放大和缩小。一直缩小，就能看到整个宇宙！', '点一点星球或它的名字：听听它的故事', '双击：飞过去', '点击下方台阶：一级一级去旅行'],
    speeds: ['暂停', '真实时间', '1 小时/秒', '6 小时/秒', '1 天/秒', '30 天/秒', '1 年/秒'],
    loading: '正在点亮宇宙…', graphicsTitle: '正在找回画面…', graphicsBody: '显卡暂时休息了一下，画面马上就会回来。', view: '现在的视野宽', noteLarge: '宇宙大尺度结构为示意图', noteStar: '近看的恒星是画出来的，比真实样子大得多', credit: '数据、来源与许可',
    musicPlay: '播放音乐', musicPause: '暂停音乐', viewSuffix: ' 宽', distLead: '它距离我们约 ', distLY: ' 光年。',
    types: { star: '恒星', planet: '行星', dwarf: '矮行星', moon: '卫星', belt: '小天体带', comet: '彗星', galaxy: '星系', group: '星系', universe: '宇宙', place: '地点' },
    kDia: '直径', kSun: '离太阳', kEarth: '离地球', kDay: '一天', kYear: '一年', kMoons: '已知卫星', kDist: '距离', kStars: '恒星数量', kTemp: '表面温度',
    constellations: '星座', day: '天', hour: '小时', year: '年',
    neighbors: '太阳的邻居', solarSystem: '太阳系', nearby: '邻近恒星', galaxies: '星系世界',
    startHint: '这是地球，我们的家。滚动鼠标或捏合手指，开始向宇宙出发吧！',
    genericStar: '是一颗恒星。它的光走了很久才到达这里。',
    genericGalaxy: ['这是一个星系：由几千亿颗恒星组成的大家庭，像一座漂浮在宇宙中的星星之城。', '星系与星系之间，隔着几百万光年的太空。'],
    genericMoon: '是一颗卫星，它绕着行星转。',
    creditBody: '代码：在人指导下由 AI 协助编写（MIT 许可）；原创故事与文字：CC BY 4.0；恒星数据：HYG 星表（CC BY-SA 4.0）；星系数据：OpenNGC（CC BY-SA 4.0）；星座连线与名称：d3-celestial（BSD-3）；行星贴图：Solar System Scope（CC BY 4.0）；音乐：《Frozen Star》，Kevin MacLeod（incompetech.com），CC BY 4.0；三维引擎：three.js（MIT）；朗读录音：使用 NVIDIA Magpie TTS Multilingual（NVIDIA 开放模型许可）在本地生成并保存。行星位置按开普勒轨道公式计算，精度适合观看，不用于观测。卫星轨道为简化模型。大尺度宇宙网为程序生成的示意图。恒星近看时的样子为示意，比真实大小画得大得多。',
    bodies: {
      sun: { n: '太阳', tag: '离我们最近的恒星', f: [
        '太阳是一颗恒星：一个巨大的、燃烧着的气体球，主要成分是氢和氦。',
        '它非常巨大，里面能装下大约 130 万个地球。',
        '阳光跑到地球，需要 8 分 20 秒。',
        '太阳系里 99.8% 的东西都在太阳里。行星、卫星、小行星加起来，只是一小撮。',
        '太阳已经 46 亿岁了，还能再发光大约 50 亿年。'], s: [['kDia', '1,392,700 km'], ['kTemp', '约 5,500 °C']], d: [
          '太阳的核心温度约 1,500 万 °C。那里的氢原子核聚变成氦，释放出巨大的能量，这就是太阳能发光发热的原因。',
          '太阳的表面并不平静：会出现黑子、耀斑和日冕物质抛射。太阳风暴有时会影响地球上的无线电和卫星。',
          '太阳的引力牵着八大行星、矮行星、小行星和彗星，组成了我们所在的太阳系。'] },
      mercury: { n: '水星', tag: '最小的行星', f: [
        '水星是离太阳最近、也是最小的行星。',
        '它的表面坑坑洼洼，长得很像月亮。',
        '白天热得能熔化铅（430 °C），夜晚却冷到零下 180 °C。',
        '水星上的一年只有 88 个地球日。'], d: [
          '水星绕太阳一圈只要 88 天，跑得比任何行星都快，平均速度约每秒 47 公里。',
          '水星几乎没有大气层，白天和夜晚的温差是太阳系行星里最大的。它的表面布满了陨石坑，最大的叫卡洛里盆地。',
          '虽然水星离太阳最近，但最热的行星不是它，而是被厚厚大气裹住的金星。'] },
      venus: { n: '金星', tag: '最热的行星', f: [
        '金星是夜空中最亮的行星，看起来像一颗闪亮的星星。',
        '它是太阳系里最热的行星，约 465 °C，比水星还热。厚厚的二氧化碳大气像棉被一样，把热量裹住了。',
        '金星是"倒着"转的。在金星上，太阳从西边升起。',
        '金星上的一天，比它的一年还要长。'], d: [
          '金星的大小和地球差不多，常被称为地球的“姐妹星”。它的表面被厚厚的云层遮住，我们看到的只是云顶。',
          '金星的大气几乎全是二氧化碳，云里还有硫酸。气压是地球表面的 90 多倍，像在海底深处一样。',
          '金星自转一圈要 243 个地球日，而绕太阳一圈只要 225 个地球日。前苏联的“金星号”探测器曾在上面着陆。'] },
      earth: { n: '地球', tag: '我们的家', f: [
        '地球是我们大家的家，也是目前已知唯一有生命的世界。',
        '地球表面 71% 被海洋覆盖，从太空看是一颗蓝色的星球。',
        '地球只有一颗天然卫星：月亮。',
        '地球倾斜着自转（倾斜 23.4°），所以我们有春夏秋冬。',
        '地球绕太阳转一圈就是一年：365 天。'], d: [
          '地球内部像一个煮熟的鸡蛋：中心是滚烫的铁核，中间是地幔，外面薄薄的一层是地壳。',
          '地球的大气层主要含有氮气和氧气，它保护我们不受太空辐射伤害，也留住热量，让水保持液态。',
          '地球表面在慢慢移动：地壳分成许多板块，板块碰撞、分开，形成了高山、海沟和地震。'] },
      moon: { n: '月亮', tag: '地球的卫星', f: [
        '月亮是地球唯一的天然卫星，也是人类去过最远的地方。',
        '月亮离地球大约 38 万公里，坐火箭要飞 3 天左右。',
        '月亮总是用同一面朝着地球。',
        '1969 年到 1972 年，共有 12 名宇航员在月球上行走。',
        '月亮的引力拉着地球上的海水，形成了潮汐。'], d: [
          '月亮大约 45 亿年前形成：科学家认为，一颗火星大小的天体撞上早期地球，碎片聚集成了月亮。',
          '月亮表面有暗色的“月海”和明亮的月陆，还有大量陨石坑。月海并不是海，而是很久以前熔岩填满的大平原。',
          '因为没有大气，月亮上白天可达 120 °C，夜晚降到 −130 °C。宇航员在那里留下了脚印和科学仪器。'] },
      mars: { n: '火星', tag: '红色的行星', f: [
        '火星是红色的，因为它的土壤和岩石里有很多铁锈。',
        '火星上有太阳系最高的火山：奥林帕斯山。它高约 22 公里，是珠穆朗玛峰的 2.5 倍。',
        '火星的一天约 24.6 小时，和地球差不多；但一年有 687 天。',
        '火星上有机器人小车在探索，人类也计划亲自去那里。',
        '火星有两个很小的卫星：火卫一和火卫二。'], d: [
          '火星的直径大约是地球的一半。它的大气非常稀薄，主要成分是二氧化碳，所以虽然离太阳比地球远，中午有时也能到 20 °C 左右。',
          '奥林帕斯山高约 22 公里，底部宽约 600 公里，比整个珠穆朗玛峰还壮观；旁边的水手号峡谷长 4,000 多公里，是太阳系最大的峡谷之一。',
          '火星的两极有冰盖，地下和极冠里藏着水冰。科学家正在寻找火星过去或现在有生命的证据。',
          '“好奇号”“毅力号”等火星车在地面考察，“天问一号”也已经到达火星。'] },
      phobos: { n: '火卫一', generic: 'moon' }, deimos: { n: '火卫二', generic: 'moon' },
      jupiter: { n: '木星', tag: '最大的行星', f: [
        '木星是太阳系最大的行星。其他所有行星加起来，都没有它大。',
        '它表面的大红斑是一场比地球还大的风暴，已经刮了三百多年。',
        '木星转得飞快：一天只有大约 10 小时。',
        '木星有 90 多颗卫星。木卫三比行星水星还要大。'], d: [
          '木星是一颗气态巨行星，主要由氢和氦组成，没有坚硬的表面。大气中的氨冰云形成了明暗相间的条纹。',
          '木星的引力非常强，像太阳系的“吸尘器”，把许多彗星和小行星吸过去，可能保护了地球上的生命。',
          '木星有超过 90 颗卫星，其中四颗最大的——木卫一、木卫二、木卫三、木卫四——是伽利略在 1610 年用望远镜发现的。',
          '木星的磁场很强，它的两极有美丽的极光，比地球上的极光大得多。'] },
      io: { n: '木卫一', tag: '火山最多的地方', f: ['木卫一是太阳系里火山最多的天体，表面被硫染成了黄色和橙色。'], d: [
          '木卫一表面有 400 多座活火山，是太阳系火山活动最剧烈的天体。它的火山喷出的气体能升到几百公里高。',
          '火山的能量来自木星的引力拉扯：木星和旁边的卫星不停掰扯木卫一，把它内部摩擦得滚烫。',
          '木卫一的大小和月亮差不多。'] },
      europa: { n: '木卫二', tag: '冰下的海洋', f: ['木卫二的冰层下面藏着一片深深的海洋。科学家认为，那里可能有生命。'], d: [
          '木卫二表面覆盖着一层光滑的冰，下面可能有一片深达 100 公里的咸水海洋，水量比地球上所有海洋加起来还多。',
          '科学家发现木卫二冰面下有热源和水，认为它可能具备孕育生命的条件。',
          '美国“欧罗巴快船”探测器正在飞往木卫二，计划在 2030 年代研究它的冰层和海洋。'] },
      ganymede: { n: '木卫三', tag: '最大的卫星', f: ['木卫三是太阳系最大的卫星，比行星水星还要大。'], d: [
          '木卫三是太阳系最大的卫星，直径约 5,268 公里，比水星还大，甚至比冥王星大得多。',
          '它是唯一一颗拥有自己磁场的卫星，因此两极也有极光。',
          '木卫三表面有古老的暗色区域和较亮的沟纹地带，还有冰和岩石。1996 年，哈勃望远镜发现它可能有稀薄的大气。'] },
      callisto: { n: '木卫四', tag: '布满陨石坑', f: ['木卫四布满陨石坑，是太阳系里遭受撞击最多的天体之一。'], d: [
          '木卫四的表面几乎被陨石坑铺满，非常古老，看起来像月亮的高地和彗星的核拼在一起。',
          '它的冰壳下面可能也有一个地下海洋。木卫四离木星较远，受到的辐射较少，是未来探索木星卫星的一个候选地点。',
          '木卫四的直径约 4,821 公里，是太阳系第三大的卫星。'] },
      saturn: { n: '土星', tag: '戴着光环的行星', f: [
        '土星最出名的是它美丽的光环。',
        '光环由无数块冰和石头组成：有的像沙粒，有的像房子一样大。',
        '土星非常大，却很轻。它的密度比水还小。',
        '土星有 270 多颗卫星。',
        '土星的一天大约 10.7 小时，一年却有 29 个地球年那么长。'], d: [
          '土星的光环宽约 28 万公里，却只有几十米到一公里厚，就像一张大大的薄纸。',
          '土星是一颗气态巨行星，也有条纹和巨大的风暴。它的北极有一个奇特的六边形风暴，已经存在了很多年。',
          '土星最大的卫星是土卫六，有厚厚的大气层；土卫二的冰下海洋里则有水蒸气喷泉。',
          '2017 年，“卡西尼号”探测器完成使命，进入土星大气层。'] },
      titan: { n: '土卫六', tag: '有湖泊的卫星', f: ['土卫六有厚厚的大气层，还有由液态甲烷形成的湖泊和河流。'], d: [
          '土卫六是太阳系第二大卫星，比水星还大，也是唯一拥有浓厚大气的卫星。它的空气主要是氮气，颜色橙黄。',
          '土卫六表面很冷，约零下 180 °C，液态甲烷和乙烷在表面形成湖泊和河流，还有雨。',
          '2005 年，“惠更斯号”探测器成功降落在土卫六表面，拍下了第一批地面照片。'] }, enceladus: { n: '土卫二', generic: 'moon' }, mimas: { n: '土卫一', generic: 'moon' },
      tethys: { n: '土卫三', generic: 'moon' }, dione: { n: '土卫四', generic: 'moon' }, rhea: { n: '土卫五', generic: 'moon' },
      iapetus: { n: '土卫八', tag: '一半黑一半白的卫星', f: ['土卫八的一面很亮，另一面很暗，像戴了半边面具。它绕土星一圈要 79 天。'], d: [
          '土卫八的前进方向一侧又黑又暗，另一侧却被冰覆盖得雪白，明暗分界非常清楚。',
          '它的赤道有一道隆起的山脊，高约 13 公里，绕了大半圈，看起来像一个核桃的缝。',
          '土卫八直径约 1,470 公里，绕土星一圈要 79 天。'] },
      uranus: { n: '天王星', tag: '躺着转的行星', f: [
        '天王星是一颗蓝绿色的冰巨星。大气里的甲烷让它变成蓝色。',
        '天王星是"躺着"转的：它的自转轴倾斜了约 98°，可能是很久以前被撞倒的。',
        '它是第一颗用望远镜发现的行星，发现于 1781 年。',
        '天王星上一年长达 84 个地球年。'], d: [
          '天王星是一颗冰巨星，主要由水、氨和甲烷的冰组成。它离太阳很远，表面温度约零下 200 °C。',
          '天王星的轴倾斜约 98°，所以它几乎是躺着绕太阳转，一极对着太阳长达 42 年，然后进入 42 年的黑夜。',
          '天王星有 28 颗已知卫星和 13 道微弱的光环。它的卫星名字都来自莎士比亚和蒲柏的作品。',
          '它是在 1781 年由威廉·赫歇尔发现的。'] },
      titania: { n: '天卫三', generic: 'moon' }, oberon: { n: '天卫四', generic: 'moon' }, ariel: { n: '天卫一', generic: 'moon' }, umbriel: { n: '天卫二', generic: 'moon' },
      miranda: { n: '天卫五', tag: '有最高悬崖的卫星', f: ['天卫五上有一座约 20 公里高的悬崖，是太阳系已知最高的悬崖。'], d: [
          '天卫五的直径只有约 470 公里，却有着非常复杂、像拼图一样的地表，有峡谷、断层和高原。',
          '它的“维罗纳断崖”高约 20 公里，比珠穆朗玛峰高出两倍多，是太阳系已知最高的悬崖。',
          '天卫五是天王星的卫星，由旅行者 2 号在 1986 年飞过时近距离拍到。'] },
      neptune: { n: '海王星', tag: '最远的行星', f: [
        '海王星是离太阳最远的行星。深蓝色的外表来自大气中的甲烷。',
        '海王星上有太阳系最快的风，时速可超过 2,000 公里。',
        '海王星是"用数学算出来"的行星。1846 年，天文学家根据计算找到了它。',
        '海王星上一年长达 165 个地球年。从被发现到现在，它才刚绕完一圈。'], d: [
          '海王星是一颗冰巨星，大小和天王星差不多，但质量更大。它的大气里有甲烷，所以呈深蓝色。',
          '海王星的风速可以超过每小时 2,000 公里，是太阳系里最快的。它还有一个巨大的风暴，叫“大暗斑”。',
          '海王星有 16 颗已知卫星，最大的海卫一表面很冷，却会喷出氮气间歇泉。',
          '1846 年，勒维耶和亚当斯根据天王星轨道的偏差，分别算出海王星的位置，随后被发现。'] },
      triton: { n: '海卫一', tag: '倒着转的卫星', f: ['海卫一是海王星最大的卫星。它绕海王星运行的方向，和其他卫星相反。'], d: [
          '海卫一是太阳系第七大卫星，比月亮小一些，表面覆盖着氮冰和甲烷冰，非常明亮。',
          '它绕海王星的方向和大多数卫星相反，科学家认为它可能是被海王星俘获的柯伊伯带天体。',
          '海卫一的表面温度约零下 235 °C，是太阳系已测量过的天体里最冷的之一，却仍有活跃的氮气喷泉。',
          '海王星有 16 颗卫星，海卫一是最大的。'] }, proteus: { n: '海卫八', generic: 'moon' },
      pluto: { n: '冥王星', tag: '柯伊伯带里的矮行星', f: [
        '冥王星住在太阳系边缘的柯伊伯带里，是一颗矮行星。',
        '它的表面有一块巨大的心形区域，里面是冰。',
        '冥王星比月亮还小，却有 5 颗卫星。最大的卫星卡戎有它一半大。',
        '2006 年，天文学家把冥王星从"行星"改称为"矮行星"。',
        '2015 年，"新视野号"探测器飞过冥王星，拍下了它的照片。'], d: [
          '冥王星离太阳很远，平均距离约 59 亿公里，阳光要走大约 5 个半小时才能到。',
          '它的表面非常冷，约零下 230 °C，覆盖着氮冰、甲烷冰和一氧化碳冰。心形的“汤博区”特别显眼。',
          '冥王星绕太阳一圈要 248 年，而且它的轨道是倾斜、偏心的，有时会比海王星离太阳更近。',
          '它和卡戎组成双星系统，两者的引力中心位于冥王星之外。'] },
      charon: { n: '卡戎', tag: '冥王星的卫星', f: ['卡戎是冥王星最大的卫星，有冥王星的一半大。它们总是用同一面朝着对方。'], d: [
          '卡戎是冥王星最大的卫星，直径约 1,212 公里，超过冥王星直径的一半。',
          '卡戎和冥王星互相绕着转，并且总是用同一面朝着对方，就像两个人手拉手跳舞。',
          '卡戎的北极有一片红色的区域，叫“莫尔狄”，是凝结的甲烷冰。'] },
      ceres: { n: '谷神星', tag: '小行星带之王', f: ['谷神星是小行星带里最大的天体，也是离太阳最近的矮行星。'], d: [
          '谷神星直径约 940 公里，是小行星带里最大的天体，约占整个小行星带质量的三分之一。',
          '它由岩石和冰组成，表面下面可能藏着一个地下海洋。',
          '美国“黎明号”探测器在 2015 年进入谷神星轨道，发现了明亮的盐沉积和冰火山。'] },
      asteroids: { n: '小行星带', tag: '火星和木星之间', f: [
        '小行星带位于火星和木星之间，有几百万块岩石。',
        '虽然叫"带"，这里其实非常空旷。岩石和岩石之间，隔着几十万公里。',
        '小行星带里所有东西加起来，质量也远不如月亮。'], d: [
          '小行星带里最大的天体是谷神星，直径约 940 公里，被归类为矮行星。其次是灶神星、智神星等。',
          '这些岩石被认为诞生于太阳系早期，因为受到木星强大引力的扰动，没能聚合成一颗行星。',
          '有些小行星的轨道会靠近地球，科学家一直在追踪它们，研究如何保护地球。'] },
      kuiper: { n: '柯伊伯带', tag: '海王星之外', f: [
        '柯伊伯带在海王星外面，离太阳 30 到 50 天文单位。',
        '这里有很多冰做的小天体。矮行星冥王星就住在这里。',
        '许多彗星都是从这里出发，飞向太阳的。'], d: [
          '柯伊伯带是小行星带之外的第二条“冰带”，由冰冻的小天体组成，位于海王星轨道之外。',
          '这里的天体包括冥王星、妊神星、鸟神星、阋神星等矮行星，还有数不清的冰岩。',
          '柯伊伯带天体被看作太阳系早期的“化石”，研究它们能帮助了解太阳系是怎样形成的。',
          '美国“新视野号”在 2015 年飞越冥王星，之后又飞过了一个名为“Arrokoth”的柯伊伯带天体。'] },
      halley: { n: '哈雷彗星', tag: '每 76 年来一次', f: [
        '哈雷彗星大约每 76 年拜访地球一次。',
        '它上一次来是 1986 年，下一次会在 2061 年。',
        '彗星拖着长长的尾巴，尾巴总是背对太阳。'], d: [
          '哈雷彗星是一个“脏雪球”，主要由冰、尘埃和岩石组成，形状像一颗花生，长约 15 公里。',
          '它是一颗短周期彗星，轨道非常扁长。它最远时跑到海王星轨道之外，最近时来到地球轨道以内。',
          '英国天文学家爱德蒙·哈雷在 1705 年算出它会在 1758 年回来；虽然他没等到那一天，彗星却如约而至，因此以他的名字命名。',
          '下次它将在 2061 年再次造访，记得抬头看看！'] },
      milkyway: { n: '银河系', tag: '我们的家园星系', f: [
        '银河系是我们的家园星系。从里面看，它像一条洒满星星的河。',
        '银河系是一个棒旋星系：中间有一根"星棒"，伸出了几条旋臂，看起来像风车。',
        '银河系里大约有 2,000 亿颗恒星。太阳只是其中普通的一颗。',
        '太阳离银河系中心大约 2.6 万光年。它绕中心转一圈，需要约 2.3 亿年。',
        '银河系中心有一个超大质量黑洞，叫人马座 A*。'], s: [['kStars', '约 2,000 亿'], ['kDia', '约 10 万光年']], d: [
          '银河系属于一个叫“本星系群”的小群体，和它作伴的还有仙女座星系、三角座星系以及几十个矮星系。',
          '星系盘中年轻恒星发出蓝白色的光，旋臂里有许多明亮的星云，那里正在不断形成新恒星。',
          '银河系中央的黑洞人马座 A* 质量约为太阳的 400 万倍。2022 年，科学家公布了它的第一张照片。',
          '科学家预测，大约 45 亿年后，银河系将与仙女座星系会合。'] },
      sol: { n: '太阳', tag: '众多恒星中的一颗', f: [
        '从远处看，太阳只是一颗普通的黄色星星。',
        '离太阳最近的恒星是比邻星，距离约 4.24 光年。',
        '如果把太阳和比邻星缩小成两颗乒乓球，它们之间要相隔大约 1,100 公里。'], d: [
          '太阳看起来是黄色，其实它发出的光接近白色，穿过地球大气后才显得偏黄。',
          '太阳的直径约 140 万公里，是地球的 109 倍。它的质量占整个太阳系的 99.8% 以上。',
          '在银河系约 2,000 亿颗恒星中，太阳只是一颗中等大小、年龄约 46 亿年的普通恒星。'] },
      proxima: { n: '比邻星', tag: '离太阳最近的恒星', f: [
        '比邻星是离太阳最近的恒星，距离约 4.24 光年。',
        '它是一颗红矮星，比太阳小得多，也暗得多。',
        '比邻星有一颗行星"比邻星 b"，可能适合生命存在。',
        '即使用最快的探测器，到达比邻星也要几万年。'], d: [
          '比邻星是一颗红矮星，直径只有太阳的约七分之一，表面温度约 3,000 °C，比太阳低很多。',
          '它离我们约 4.24 光年，也就是约 40 万亿公里。即使是光，也要走 4 年多。',
          '比邻星 b 位于它的宜居带里，公转一圈约 11 天，质量可能比地球稍大。它是否真有生命，还需要更多观测。',
          '比邻星其实属于南门二恒星系统，是离我们最近的那颗成员。'] },
      alphacen: { n: '南门二', tag: '最近的恒星系统', f: [
        '南门二是离太阳最近的恒星系统，位于半人马座。',
        '它有三颗恒星：两颗像太阳的恒星，以及红矮星比邻星。'], d: [
          '南门二系统距离我们约 4.37 光年，主要由两颗恒星南门二 A 和南门二 B 组成，它们互相绕转一圈约 79 年。',
          '比邻星离这两颗恒星较远，但引力上仍属于这个系统。',
          '南门二是夜空中第三亮的恒星，只有在南半球才能看到它。'] },
      sirius: { n: '天狼星', tag: '夜空中最亮的恒星', f: [
        '天狼星是夜空中最亮的恒星，位于大犬座。',
        '它离我们 8.6 光年。',
        '天狼星其实是一对恒星：一颗很大很亮，另一颗是小巧的白矮星。'], d: [
          '天狼星离我们约 8.6 光年，是夜空中最亮的恒星。它的亮是因为它本身很亮，而且离我们比较近。',
          '天狼星旁边有一颗叫天狼星 B 的伴星，是一颗白矮星：大小和地球差不多，却几乎集中了太阳那样的质量。',
          '古埃及人注意到，天狼星在黎明前升起时，尼罗河就要开始泛滥了。'] },
      betelgeuse: { n: '参宿四', tag: '红超巨星', f: [
        '参宿四是一颗红超巨星，是猎户座"左肩"上那颗红色的亮星。',
        '它非常巨大。如果把它放在太阳的位置，会吞掉水星、金星、地球和火星。',
        '它随时可能爆炸成超新星。到那时，它会像满月一样亮。'], d: [
          '参宿四的直径大约是太阳的 700 多倍。如果放在太阳的位置，它的边缘会扩展到木星轨道附近。',
          '它是一颗已经接近生命后期的超巨星，表面有巨大的对流泡，亮度会不规则地变化。2019 年底到 2020 年初，它曾明显变暗，部分原因是尘埃遮挡。',
          '天文学家预计它会在未来某个时刻爆发成超新星，但也许还要等上十万年以上，现在不用担心。'] },
      polaris: { n: '北极星', tag: '指向北方', f: [
        '北极星几乎正对着地球的北极。',
        '在夜晚找到北极星，就能分辨方向：它所在的那一边就是北方。',
        '北极星离我们大约 433 光年。'], d: [
          '北极星其实是一个三合星系统，主星是一颗黄超巨星，距离我们约 433 光年。',
          '地球的自转轴在缓慢摆动，周期约 2.6 万年，所以北极星不是永远不变的“北极星”。大约 1.2 万年后，织女星会接过这个位置。',
          '北极星离北天极很近，看起来几乎不动，其他星星都绕着它转。'] },
      vega: { n: '织女一', tag: '织女星', f: [
        '织女一是天琴座最亮的星，在中国传说里就是织女星。',
        '它和牛郎星隔着银河，遥遥相望。',
        '织女星是夏夜天空中最亮的恒星之一，离我们 25 光年。'], d: [
          '织女星距离我们约 25 光年，直径约是太阳的 2.5 倍，表面温度约 9,600 °C。',
          '它转得非常快，赤道处大约 12.5 小时就转一圈，所以形状被甩得有点扁。',
          '织女星周围有一圈尘埃盘，天文学家认为那里可能正在形成行星。'] },
      altair: { n: '河鼓二', tag: '牛郎星', f: [
        '河鼓二就是牛郎星，是天鹰座最亮的星。',
        '它和织女星隔着银河相望。',
        '牛郎星离我们约 16.7 光年。它转得飞快，不到 10 小时就转一圈。'], d: [
          '牛郎星（河鼓二）距离我们约 16.7 光年，直径约为太阳的 1.8 倍。',
          '它自转极快，赤道转一圈不到 10 小时，所以赤道被甩得明显鼓起，两极看起来更扁、更热。',
          '牛郎星旁边有两颗较暗的恒星，它们一起位于天鹰座。'] },
      arcturus: { n: '大角星', tag: '北天最亮的星', f: ['大角星是北半球夜空中最亮的恒星，离我们约 37 光年。它是一颗橙色的巨星。'], d: [
          '大角星是一颗橙巨星，直径约是太阳的 25 倍，表面温度比太阳低一些。',
          '它已经耗尽了核心的氢，正在膨胀变亮，处于恒星生命后期的阶段。',
          '大角星离我们约 37 光年，是北半球夜空中最亮的恒星，在春天很容易在北斗七星斗柄的延长线上找到它。'] },
      rigel: { n: '参宿七', tag: '蓝超巨星', f: ['参宿七是猎户座"右脚"上的蓝白色亮星。它比太阳亮大约 12 万倍。'], d: [
          '参宿七距离我们约 860 光年，是一颗蓝超巨星，直径约是太阳的 70 多倍。',
          '它非常年轻，只有大约 800 万年，却已经走到生命的后期。它发出的光主要是蓝白色，表面温度约 12,000 °C。',
          '参宿七其实是一个多星系统，至少还有两颗伴星。'] },
      aldebaran: { n: '毕宿五', tag: '金牛的眼睛', f: ['毕宿五是金牛座里橙红色的亮星，像公牛发红的眼睛。'], d: [
          '毕宿五距离我们约 65 光年，直径约是太阳的 44 倍，是一颗橙巨星。',
          '它位于金牛座，是金牛座最亮的星。它的英文名意思是“跟随者”，因为它跟在昴星团后面升起。',
          '毕宿五的周围没有看见行星，但它的表面有缓慢的大气对流，和其他巨星不太一样。'] },
      antares: { n: '心宿二', tag: '火星的对手', f: ['心宿二是天蝎座里一颗红色的超巨星。它的名字意思是"火星的对手"，因为它们一样红。'], d: [
          '心宿二距离我们约 550 光年，是一颗红超巨星，直径约是太阳的 700 倍。',
          '它和参宿四一样，已经接近生命的最后阶段，未来会爆炸成超新星。',
          '心宿二有一颗蓝色的伴星，在望远镜里能看到，像红色火焰旁的一颗蓝宝石。'] },
      canopus: { n: '老人星', tag: '南天的亮星', f: ['老人星是夜空中第二亮的恒星，在北半球很难看到。'], d: [
          '老人星距离我们约 310 光年，是一颗明亮的白色超巨星，直径约为太阳的 70 倍。',
          '它比天狼星远多了，却仍然这么亮，说明它本身发出的光非常强，大约是太阳的 10,000 倍。',
          '在中国古代，老人星被认为是长寿的象征，只有在南方较矮的夜空中才能看到。'] },
      capella: { n: '五车二', tag: '御夫座的亮星', f: ['五车二是御夫座最亮的星，实际上是四颗挨得很近的恒星。'], d: [
          '五车二距离我们约 43 光年，实际上是两对恒星组成的四合星系统。',
          '其中两颗最大的黄巨星非常相似，互相每 104 天绕一圈。',
          '五车二的颜色偏黄白，是御夫座最亮的星，在冬季夜空中非常显眼。'] },
      spica: { n: '角宿一', tag: '室女座的亮星', f: ['角宿一是室女座最亮的星，是两颗靠得很近、转得飞快的蓝色恒星。'], d: [
          '角宿一距离我们约 250 光年，是两颗蓝色恒星组成的一对，互绕一圈只要 4 天左右。',
          '两颗星靠得非常近，强大的引力把它们的形状拉得有点像鸡蛋。',
          '角宿一是室女座最亮的星，在古希腊人们曾用它的颜色来判断收成。'] },
      pollux: { n: '北河三', tag: '双子之一', f: ['北河三是双子座里"弟弟"的头，是一颗橙色的巨星。'], d: [
          '北河三距离我们约 34 光年，是一颗橙巨星，直径约是太阳的 9 倍。',
          '它有至少一颗绕行的行星，名字叫波吕克斯 b，质量大约是木星的 3 倍。',
          '在双子座里，北河三（波吕克斯）和北河二（卡斯托耳）像一对双胞胎，北河三稍亮一些。'] },
      regulus: { n: '轩辕十四', tag: '小王', f: ['轩辕十四是狮子座最亮的星，名字的意思是"小国王"。'], d: [
          '轩辕十四距离我们约 79 光年，自转极快，一圈不到 16 小时，所以形状明显扁圆。',
          '它是一颗年轻的蓝白色主序星，表面温度约 12,000 °C。',
          '轩辕十四附近有一颗暗淡的伴星，可能是白矮星。'] },
      fomalhaut: { n: '北落师门', tag: '秋夜的孤星', f: ['北落师门是秋夜南天少数的亮星，周围环绕着一圈尘埃。'], d: [
          '北落师门距离我们约 25 光年，周围有一圈宽阔的尘埃盘，看起来像一只巨大的眼睛。',
          '它的尘埃盘里有一道清晰的环，科学家认为那里可能有小行星和彗星在碰撞。',
          '北落师门是一颗年轻的蓝白色恒星，年龄只有大约 4 亿年。'] },
      deneb: { n: '天津四', tag: '遥远而明亮', f: ['天津四是天鹅座的"尾巴"。它离我们超过 2,500 光年，却依然这么亮，说明它极其巨大。'], d: [
          '天津四距离我们约 2,600 光年，是肉眼能看到的最遥远、最明亮的恒星之一。',
          '它是一颗蓝白色超巨星，直径约是太阳的 200 倍，发出的光大约是太阳的 10 万倍。',
          '在夏季大三角中，天津四是最远的一颗星，也是天鹅座的尾巴。'] },
      barnard: { n: '巴纳德星', tag: '跑得最快的恒星', f: ['巴纳德星离太阳约 6 光年，是一颗暗淡的红矮星。它是天空中"自行"最快的恒星。'], d: [
          '巴纳德星离太阳约 6 光年，是仅次于南门二系统、离我们第二近的恒星系统。',
          '它是一颗红矮星，比太阳小得多、暗得多，表面温度约 3,000 °C。',
          '它每年在天空中移动约 10.3 角秒，是夜空中“自行”最快的恒星。'] },
      andromeda: { n: '仙女座星系', tag: '最近的大星系', f: [
        '仙女座星系是离银河系最近的大星系。',
        '它离我们约 250 万光年。你看到的星光，在人类出现之前就已经出发了。',
        '它非常遥远，但在没有月亮的夜晚，用肉眼就能看到它：一个淡淡的光斑。',
        '大约 45 亿年后，仙女座星系会和银河系相撞，合并成一个更大的星系。'], d: [
          '仙女座星系是一个巨大的旋涡星系，直径约 20 万光年，比银河系还大，拥有约 1 万亿颗恒星。',
          '它正以每秒约 110 公里的速度向银河系靠近。在它和银河系的周围，还有几十个矮星系。',
          '仙女座星系在天空中看起来比满月还大得多，只是太暗，要用双筒望远镜或照片才能看清。'] },
      triangulum: { n: '三角座星系', tag: '本星系群的一员', f: ['三角座星系是本星系群里第三大的星系，离我们约 270 万光年。'], d: [
          '三角座星系距离我们约 270 万光年，直径约 6 万光年，是本星系群第三大的星系。',
          '它是一颗旋涡星系，中心有一个较小的棒状结构，也被称为 M33。',
          '它是本星系群中离我们较远的一个，肉眼在非常好的夜空下才能勉强看到。'] },
      lmc: { n: '大麦哲伦云', tag: '银河系的伙伴', f: ['大麦哲伦云是银河系的一个小卫星星系，离我们约 16 万光年，只有在南半球才容易看到。'], d: [
          '大麦哲伦云是一个不规则的矮星系，直径约 1.4 万光年，离银河系约 16 万光年。',
          '它是银河系最大的卫星星系之一，在 1987 年这里爆发过一颗肉眼可见的超新星。',
          '它位于南天的剑鱼座和山案座一带，只有在南半球才能看到。'] },
      smc: { n: '小麦哲伦云', tag: '银河系的伙伴', f: ['小麦哲伦云是银河系的一个小卫星星系，离我们约 20 万光年。'], d: [
          '小麦哲伦云是一个不规则的矮星系，直径约 7,000 光年，离我们约 20 万光年。',
          '它和大麦哲伦云之间有一座稀薄的“气体桥”，两者可能正在互相绕转。',
          '小麦哲伦云里有许多年轻的蓝色恒星，说明那里仍在不断产生新恒星。'] },
      m51: { n: '涡状星系', tag: '美丽的旋涡', f: ['涡状星系有着漂亮而完整的旋臂，离我们约 2,300 万光年。'], d: [
          '涡状星系距离我们约 2,300 万光年，直径约 7.6 万光年，是一个正对着我们的旋涡星系。',
          '它旁边还有一个较小的伴星系 NGC 5195，两者之间的引力正在搅动旋臂。',
          '涡状星系是第一个被看出来具有旋涡结构的星系，1845 年由罗斯伯爵用望远镜观测到。'] },
      m81: { n: '波德星系', tag: '明亮的大星系', f: ['波德星系是一个又大又亮的旋涡星系，离我们约 1,200 万光年。'], d: [
          '波德星系距离我们约 1,200 万光年，直径约 9 万光年，是一个又大又亮的旋涡星系。',
          '它和附近的雪茄星系 M82 在引力上互相影响，周围还有一片微弱的气体。',
          '波德星系是北天中最亮的星系之一，用双筒望远镜就能看到它。'] },
      m87: { n: '室女座 A 星系', tag: '第一张黑洞照片', f: ['这个巨大的椭圆星系离我们约 5,300 万光年。2019 年公布的第一张黑洞照片，拍的就是它的中心。'], d: [
          '室女座 A 星系距离我们约 5,300 万光年，直径约 12 万光年，是室女座星系团里最大的星系之一。',
          '它的中心有一个超大质量黑洞，质量约为太阳的 65 亿倍。黑洞会把物质吸过去，并喷出长达 5,000 光年的喷流。',
          '2019 年公布的人类第一张黑洞照片，拍摄的正是这个黑洞周围的亮环。'] },
      m104: { n: '草帽星系', tag: '戴着草帽', f: ['草帽星系是一个侧对着我们的旋涡星系，看起来像戴着一圈宽宽的帽檐。'], d: [
          '草帽星系距离我们约 3,000 万光年，直径约 5 万光年，是一个侧对我们的旋涡星系。',
          '它的中心鼓起一个明亮的核球，一道黑暗的尘埃带横穿中间，看起来像墨西哥草帽的帽檐。',
          '草帽星系里有许多球状星团，科学家还在它的周围发现了潮汐星流。'] },
      universe: { n: '可观测宇宙', tag: '我们能看见的一切', f: [
        '可观测宇宙是我们能看到的一切，里面大约有 2 万亿个星系。',
        '宇宙诞生于约 138 亿年前，并且一直在膨胀。',
        '宇宙没有可以到达的"边缘"。可观测宇宙是一个以我们为中心、直径约 930 亿光年的球。',
        '星系不是随机分布的。它们连成一条条"宇宙长城"，像一张巨大的蜘蛛网。',
        '来自最遥远地方的光，走了 138 亿年才到达这里。所以我们看到的，是宇宙小时候的样子。'], d: [
          '宇宙的年龄约 138 亿年，它是从一个又热又密的状态开始膨胀的，这就是“大爆炸”。',
          '大爆炸并不是一次在空间里发生的爆炸，而是空间本身在扩大。星系之间越来越远。',
          '宇宙里普通物质只占约 5%，其余大部分是我们还不清楚的暗物质和暗能量。',
          '太阳系只是银河系里的一小部分，而银河系也只是宇宙中约 2 万亿个星系中的一个。'] },
    },
  },
  en: {
    brand: 'Journey to the Universe', sub: 'Coniverse', journey: 'Journey', home: 'Back to Earth',
    ladder: ['Planets', 'Solar System', 'Nearby Stars', 'Milky Way', 'Galaxies', 'Universe'],
    go: 'Take me there', home2: 'Fly home', close: 'Close', read: 'Read to me', stop: 'Stop reading', more: 'More about it',
    helpTitle: 'How to explore', help: ['Drag: look around', 'Scroll, or pinch with two fingers: zoom in and out. Keep zooming out to see the whole Universe!', 'Tap a planet or its name: hear its story', 'Double-tap: fly there', 'Tap the steps below: travel one step at a time'],
    speeds: ['Paused', 'Real time', '1 hour/s', '6 hours/s', '1 day/s', '30 days/s', '1 year/s'],
    loading: 'Lighting up the Universe…', graphicsTitle: 'Bringing the picture back…', graphicsBody: 'The graphics card took a short rest. The picture will be back in a moment.', view: 'Your view is', noteLarge: 'Large-scale structure is illustrative', noteStar: 'A star seen close up is drawn far larger than it really looks', credit: 'Data, sources and licences',
    musicPlay: 'Play music', musicPause: 'Pause music', viewSuffix: ' wide', distLead: 'It is about ', distLY: ' light-years away.',
    types: { star: 'Star', planet: 'Planet', dwarf: 'Dwarf planet', moon: 'Moon', belt: 'Belt of small worlds', comet: 'Comet', galaxy: 'Galaxy', group: 'Galaxies', universe: 'The Universe', place: 'Place' },
    kDia: 'Diameter', kSun: 'From the Sun', kEarth: 'From Earth', kDay: 'Day length', kYear: 'Year length', kMoons: 'Known moons', kDist: 'Distance', kStars: 'Stars', kTemp: 'Surface temperature',
    constellations: 'Constellations', day: 'days', hour: 'hours', year: 'years',
    neighbors: "The Sun's neighbours", solarSystem: 'Solar System', nearby: 'Nearby stars', galaxies: 'Galaxies',
    startHint: 'This is Earth, our home. Scroll or pinch to zoom out and start your journey into space.',
    genericStar: 'is a star. Its light travelled a long time to reach us.',
    genericGalaxy: ['This is a galaxy: a family of hundreds of billions of stars, like a city of stars floating in space.', 'Galaxies are separated by millions of light-years of nearly empty space.'],
    genericMoon: 'is a moon. It orbits a planet.',
    creditBody: 'Code: written with AI assistance under human direction (MIT licence). Original stories and text: CC BY 4.0. Stars: HYG database (CC BY-SA 4.0). Galaxies: OpenNGC (CC BY-SA 4.0). Constellation lines and names: d3-celestial (BSD-3). Planet textures: Solar System Scope (CC BY 4.0). Music: "Frozen Star" by Kevin MacLeod (incompetech.com), CC BY 4.0. 3D engine: three.js (MIT). Narration: generated locally with NVIDIA Magpie TTS Multilingual (NVIDIA Open Model License) and stored as local MP3s. Planet positions are computed from Keplerian orbits and are accurate enough for viewing, not for observation. Moon orbits are simplified. The cosmic web on the largest scale is a procedural illustration. Stars seen close up are drawn far larger than they really look.',
    bodies: {
      sun: { n: 'Sun', tag: 'Our closest star', f: [
        'The Sun is a star: a giant ball of hot gas, made mostly of hydrogen and helium.',
        'It is enormous. About 1.3 million Earths would fit inside.',
        'Sunlight takes 8 minutes and 20 seconds to reach Earth.',
        '99.8% of everything in the Solar System is the Sun. The planets, moons and asteroids are only a small pinch left over.',
        'The Sun is 4.6 billion years old and will keep shining for about 5 billion more years.'], s: [['kDia', '1,392,700 km'], ['kTemp', 'about 5,500 °C']], d: [
          'The Sun\'s core is about 15 million °C. There, hydrogen nuclei fuse into helium and release enormous energy — that is why the Sun shines and warms us.',
          'The surface is restless: it has dark sunspots, bright flares and giant eruptions called coronal mass ejections. Solar storms can disturb radio signals and satellites near Earth.',
          'Its gravity holds the eight planets, dwarf planets, asteroids and comets together in the Solar System.'] },
      mercury: { n: 'Mercury', tag: 'The smallest planet', f: [
        'Mercury is the closest planet to the Sun, and the smallest one.',
        'It is covered in craters and looks a lot like our Moon.',
        'Days are hot enough to melt lead (430 °C), but nights drop to −180 °C.',
        'A year on Mercury lasts only 88 Earth days.'], d: [
          'Mercury races around the Sun in just 88 days, faster than any other planet — about 47 km every second.',
          'It has almost no air, so day and night differ more than on any other planet. Its surface is covered in craters, including the huge Caloris Basin.',
          'Even though Mercury is closest to the Sun, it is not the hottest planet: that is Venus, wrapped in thick air.'] },
      venus: { n: 'Venus', tag: 'The hottest planet', f: [
        'Venus is the brightest planet in our night sky. It looks like a shining star.',
        'It is the hottest planet, about 465 °C, even hotter than Mercury. Its thick carbon-dioxide air traps heat like a blanket.',
        'Venus spins backwards. On Venus, the Sun rises in the west.',
        'A day on Venus is longer than its year.'], d: [
          'Venus is almost the same size as Earth, so people call it Earth\'s sister planet. Thick clouds hide its surface; we only see the tops of the clouds.',
          'Its air is almost all carbon dioxide, and the clouds contain sulphuric acid. The pressure at the surface is more than 90 times Earth\'s, like deep under the sea.',
          'Venus turns once in 243 Earth days, yet goes around the Sun in only 225 days. Soviet Venera probes landed there and sent back pictures.'] },
      earth: { n: 'Earth', tag: 'Our home', f: [
        'Earth is our home, and the only world known to have life.',
        '71% of its surface is covered by ocean. From space it looks blue.',
        'Earth has one natural moon.',
        'Earth spins on a tilted axis (23.4°), which gives us spring, summer, autumn and winter.',
        'One trip around the Sun is one year: 365 days.'], d: [
          'Inside, Earth is like a boiled egg: a hot iron core in the middle, a thick layer called the mantle, and a thin crust on the outside.',
          'The air around us is mostly nitrogen and oxygen. It shields us from space radiation and keeps Earth warm enough for liquid water.',
          'Earth\'s surface is moving slowly: the crust is broken into plates, and where they push, pull apart or slide, mountains, deep trenches and earthquakes form.'] },
      moon: { n: 'Moon', tag: "Earth's moon", f: [
        'The Moon is Earth\'s only natural moon, and the farthest place humans have ever travelled.',
        'It is about 380,000 km away. A rocket takes about 3 days to get there.',
        'The Moon always shows Earth the same side.',
        'Between 1969 and 1972, 12 astronauts walked on the Moon.',
        'The Moon\'s pull on the sea causes the tides.'], d: [
          'The Moon formed about 4.5 billion years ago: scientists think a Mars-sized body hit the young Earth, and the debris came together to make the Moon.',
          'Its surface has dark "seas" called maria and bright highlands, plus many craters. The maria are not water: they are huge plains once flooded by lava.',
          'Without air, the Moon swings from about 120 °C in daytime to −130 °C at night. Astronauts left footprints and instruments there.'] },
      mars: { n: 'Mars', tag: 'The red planet', f: [
        'Mars is red because its soil and rocks contain a lot of rust.',
        'Mars has the tallest volcano in the Solar System, Olympus Mons. It is about 22 km high, two and a half times Mount Everest.',
        'A day on Mars is about 24.6 hours, like Earth\'s. A year lasts 687 days.',
        'Robotic rovers are exploring Mars, and people plan to go there too.',
        'Mars has two tiny moons: Phobos and Deimos.'], d: [
          'Mars is about half the width of Earth. Its air is very thin and mostly carbon dioxide, so even though it is farther from the Sun than Earth, a midday temperature can sometimes reach about 20 °C.',
          'Olympus Mons is about 22 km high and 600 km wide, far bigger than Mount Everest. Nearby, Valles Marineris stretches more than 4,000 km — one of the largest canyons in the Solar System.',
          'Mars has ice caps at its poles, and water ice is frozen in the ground. Scientists are looking for signs that life may once have existed there.',
          'Rovers such as Curiosity and Perseverance explore its surface, and China\'s Tianwen-1 mission also reached Mars.'] },
      phobos: { n: 'Phobos', generic: 'moon' }, deimos: { n: 'Deimos', generic: 'moon' },
      jupiter: { n: 'Jupiter', tag: 'The largest planet', f: [
        'Jupiter is the largest planet. All the other planets put together are still smaller.',
        'Its Great Red Spot is a storm bigger than Earth. It has raged for more than 300 years.',
        'Jupiter spins very fast: a day is only about 10 hours long.',
        'Jupiter has more than 90 moons. Its moon Ganymede is bigger than the planet Mercury.'], d: [
          'Jupiter is a gas giant made mostly of hydrogen and helium, with no solid surface. Clouds of ammonia ice form its light and dark stripes.',
          'Its powerful gravity acts like a giant vacuum cleaner, catching many comets and asteroids and perhaps protecting life on Earth.',
          'Jupiter has more than 90 moons. The four largest — Io, Europa, Ganymede and Callisto — were found by Galileo with a telescope in 1610.',
          'Jupiter\'s magnetic field is very strong, and glowing auroras shine around its poles, far larger than Earth\'s.'] },
      io: { n: 'Io', tag: 'The most volcanoes', f: ['Io has more volcanoes than any other world in the Solar System. Sulphur stains it yellow and orange.'], d: [
          'Io has more than 400 active volcanoes, making it the most volcanically active world in the Solar System. Some eruptions shoot gas hundreds of kilometres high.',
          'The heat comes from Jupiter\'s gravity pulling and squeezing Io as it orbits, along with the other moons. That inner friction keeps it molten inside.',
          'Io is about the same size as our Moon.'] },
      europa: { n: 'Europa', tag: 'An ocean under ice', f: ['Under Europa\'s icy shell hides a deep ocean. Many scientists think life could exist there.'], d: [
          'Europa is covered by a smooth shell of ice. Beneath it may lie a salty ocean up to 100 km deep, holding more water than all of Earth\'s oceans together.',
          'Scientists think Europa has water and heat, the ingredients that might support life.',
          'NASA\'s Europa Clipper spacecraft is on its way to study its ice and hidden ocean close up.'] },
      ganymede: { n: 'Ganymede', tag: 'The largest moon', f: ['Ganymede is the largest moon in the Solar System. It is bigger than the planet Mercury.'], d: [
          'Ganymede is the largest moon in the Solar System, about 5,268 km across — bigger than the planet Mercury, and far bigger than Pluto.',
          'It is the only moon known to have a magnetic field of its own, so it has auroras at its poles too.',
          'Ganymede\'s surface has old dark patches and brighter grooved land, made of rock and ice. The Hubble Telescope found signs of a very thin atmosphere in 1996.'] },
      callisto: { n: 'Callisto', tag: 'Covered in craters', f: ['Callisto is covered in craters. It is one of the most heavily cratered worlds we know.'], d: [
          'Callisto is covered almost entirely with craters. Its surface is very old, looking like a mix of the Moon\'s highlands and a comet\'s dark core.',
          'There may be an ocean beneath its icy crust. Because Callisto orbits farther from Jupiter, it receives less radiation, which makes it a possible place for future exploration.',
          'About 4,821 km across, Callisto is the third-largest moon in the Solar System.'] },
      saturn: { n: 'Saturn', tag: 'The ringed planet', f: [
        'Saturn is famous for its beautiful rings.',
        'The rings are made of countless pieces of ice and rock. Some are like grains of sand, others as big as a house.',
        'Saturn is huge but light. Its density is lower than that of water.',
        'Saturn has more than 270 moons.',
        'A day on Saturn is about 10.7 hours, but a year lasts 29 Earth years.'], d: [
          'Saturn\'s rings stretch about 280,000 km across, yet are often only tens of metres to a kilometre thick — like a huge sheet of paper.',
          'Saturn is a gas giant with stripes and huge storms. Its north pole has a strange six-sided storm that has lasted for years.',
          'Its largest moon, Titan, has a thick atmosphere, and icy Enceladus shoots watery plumes from an ocean under its ice.',
          'In 2017 the Cassini spacecraft ended its mission by diving into Saturn\'s atmosphere.'] },
      titan: { n: 'Titan', tag: 'The moon with lakes', f: ['Titan has a thick atmosphere, plus lakes and rivers of liquid methane.'], d: [
          'Titan is the second-largest moon in the Solar System, bigger than Mercury, and the only moon with a thick atmosphere. Its air is mostly nitrogen and looks orange.',
          'It is very cold on the surface, about −180 °C. Liquid methane and ethane form lakes and rivers there, and it even rains methane.',
          'In 2005 the Huygens probe landed on Titan and sent back the first pictures from its surface.'] }, enceladus: { n: 'Enceladus', generic: 'moon' }, mimas: { n: 'Mimas', generic: 'moon' },
      tethys: { n: 'Tethys', generic: 'moon' }, dione: { n: 'Dione', generic: 'moon' }, rhea: { n: 'Rhea', generic: 'moon' },
      iapetus: { n: 'Iapetus', tag: 'The two-faced moon', f: ['One side of Iapetus is bright, the other is dark, like a half mask. It takes 79 days to circle Saturn.'], d: [
          'One side of Iapetus is as dark as coal, while the other is bright with ice. The border between light and dark is sharp.',
          'A ridge about 13 km high runs along much of its equator, like the seam of a walnut.',
          'Iapetus is about 1,470 km across, and takes 79 days to go around Saturn.'] },
      uranus: { n: 'Uranus', tag: 'The sideways planet', f: [
        'Uranus is a blue-green ice giant. Methane in its air gives it the blue colour.',
        'Uranus rolls on its side: its axis is tilted about 98°, perhaps because something crashed into it long ago.',
        'It was the first planet found with a telescope, in 1781.',
        'A year on Uranus lasts 84 Earth years.'], d: [
          'Uranus is an ice giant made mostly of water, ammonia and methane ices. It is very far from the Sun, with a surface temperature around −200 °C.',
          'Its axis is tilted about 98°, so it rolls around the Sun on its side. Each pole faces the Sun for 42 years of daylight, then 42 years of night.',
          'Uranus has 28 known moons and 13 faint rings. Its moons are named after characters from Shakespeare and Alexander Pope.',
          'William Herschel discovered the planet in 1781.'] },
      titania: { n: 'Titania', generic: 'moon' }, oberon: { n: 'Oberon', generic: 'moon' }, ariel: { n: 'Ariel', generic: 'moon' }, umbriel: { n: 'Umbriel', generic: 'moon' },
      miranda: { n: 'Miranda', tag: 'The moon with the tallest cliff', f: ['Miranda has a cliff about 20 km high, the tallest known cliff in the Solar System.'], d: [
          'Miranda is only about 470 km across, yet its surface is a jigsaw of canyons, faults and high plateaus.',
          'Its Verona Rupes is a cliff about 20 km high — more than twice the height of Mount Everest, and the tallest known cliff in the Solar System.',
          'Miranda is a moon of Uranus, seen close up when Voyager 2 flew past in 1986.'] },
      neptune: { n: 'Neptune', tag: 'The farthest planet', f: [
        'Neptune is the farthest planet from the Sun. Methane in its air makes it deep blue.',
        'Neptune has the fastest winds in the Solar System: over 2,000 km per hour.',
        'Neptune was found using mathematics. In 1846, astronomers knew where to look because of a calculation.',
        'A year on Neptune lasts 165 Earth years. Since its discovery, it has only just finished one lap.'], d: [
          'Neptune is an ice giant, about the same size as Uranus but heavier. Methane in its air gives it a deep blue colour.',
          'Its winds can blow faster than 2,000 km per hour, the fastest in the Solar System. It has also had a huge storm called the Great Dark Spot.',
          'Neptune has 16 known moons. Its largest, Triton, is icy cold yet has nitrogen geysers.',
          'In 1846 Le Verrier and Adams each worked out where Neptune should be from wobbles in Uranus\'s orbit, and it was found there.'] },
      triton: { n: 'Triton', tag: 'The backwards moon', f: ['Triton is Neptune\'s largest moon. It orbits Neptune in the opposite direction to most moons.'], d: [
          'Triton is the seventh-largest moon in the Solar System, a little smaller than our Moon. Its surface is covered in bright nitrogen and methane ice.',
          'It orbits Neptune backwards compared with most moons. Scientists think it may be a Kuiper Belt object that Neptune captured long ago.',
          'Its surface is about −235 °C, one of the coldest measured in the Solar System, yet nitrogen geysers still erupt there.',
          'Neptune has 16 known moons, and Triton is the largest.'] }, proteus: { n: 'Proteus', generic: 'moon' },
      pluto: { n: 'Pluto', tag: 'A dwarf planet in the Kuiper Belt', f: [
        'Pluto lives in the Kuiper Belt, at the edge of the Solar System. It is a dwarf planet.',
        'It has a huge heart-shaped region made of ice.',
        'Pluto is smaller than our Moon, yet it has 5 moons. Its largest moon, Charon, is half as big as Pluto.',
        'In 2006, astronomers reclassified Pluto from "planet" to "dwarf planet".',
        'In 2015, the New Horizons spacecraft flew past Pluto and took its picture.'], d: [
          'Pluto is very far from the Sun, on average about 5.9 billion km away. Sunlight takes about five and a half hours to reach it.',
          'Its surface is extremely cold, around −230 °C, covered with nitrogen, methane and carbon monoxide ices. Its heart-shaped Tombaugh Regio stands out.',
          'Pluto takes 248 years to circle the Sun, and its orbit is tilted and stretched, sometimes bringing it closer to the Sun than Neptune.',
          'Pluto and Charon form a pair whose centre of gravity lies outside Pluto itself.'] },
      charon: { n: 'Charon', tag: "Pluto's moon", f: ['Charon is Pluto\'s largest moon, half as big as Pluto. The two always show each other the same face.'], d: [
          'Charon is Pluto\'s largest moon, about 1,212 km across — more than half as wide as Pluto itself.',
          'Charon and Pluto circle each other and always keep the same face toward one another, like two dancers holding hands.',
          'Its north pole has a reddish cap called Mordor, made of frozen methane.'] },
      ceres: { n: 'Ceres', tag: 'King of the asteroid belt', f: ['Ceres is the largest object in the asteroid belt, and the closest dwarf planet to the Sun.'], d: [
          'Ceres is about 940 km across, the largest body in the asteroid belt and about a third of the belt\'s total mass.',
          'It is made of rock and ice, and there may be an ocean beneath its surface.',
          'NASA\'s Dawn spacecraft, launched in 2007, arrived in orbit around Ceres in 2015 and found bright salt deposits and icy volcanoes.'] },
      asteroids: { n: 'Asteroid Belt', tag: 'Between Mars and Jupiter', f: [
        'The Asteroid Belt lies between Mars and Jupiter. It holds millions of rocks.',
        'Although we call it a belt, it is mostly empty space. Neighbouring rocks are hundreds of thousands of kilometres apart.',
        'Everything in the belt put together is far lighter than the Moon.'], d: [
          'The largest object in the belt is Ceres, about 940 km across, classed as a dwarf planet. Vesta and Pallas are the next largest.',
          'These rocks are leftovers from the early Solar System. Jupiter\'s strong gravity disturbed them so that they never came together into a planet.',
          'Some asteroids\' orbits come close to Earth. Scientists track them and study how to keep our planet safe.'] },
      kuiper: { n: 'Kuiper Belt', tag: 'Beyond Neptune', f: [
        'The Kuiper Belt lies beyond Neptune, 30 to 50 times farther from the Sun than Earth is.',
        'It is full of small icy worlds. The dwarf planet Pluto lives here.',
        'Many comets start here, then set off towards the Sun.'], d: [
          'The Kuiper Belt is a second, icy belt beyond the asteroid belt, lying past Neptune\'s orbit.',
          'It holds dwarf planets such as Pluto, Haumea, Makemake and Eris, plus countless icy rocks.',
          'Kuiper Belt objects are like fossils from the early Solar System; studying them helps us understand how it formed.',
          'NASA\'s New Horizons flew past Pluto in 2015 and later passed a Kuiper Belt object named Arrokoth.'] },
      halley: { n: "Halley's Comet", tag: 'Returns every 76 years', f: [
        'Halley\'s Comet visits Earth roughly every 76 years.',
        'It last came in 1986. Its next visit will be in 2061.',
        'A comet has a long tail, and the tail always points away from the Sun.'], d: [
          'Halley\'s Comet is a "dirty snowball" of ice, dust and rock, shaped like a peanut and about 15 km long.',
          'It is a short-period comet on a very stretched orbit: at its farthest it goes beyond Neptune, and at its closest it comes inside Earth\'s orbit.',
          'British astronomer Edmond Halley worked out in 1705 that it would return in 1758. He did not live to see it, but the comet came back as predicted and was named after him.',
          'Its next visit is in 2061 — remember to look up!'] },
      milkyway: { n: 'Milky Way', tag: 'Our home galaxy', f: [
        'The Milky Way is our home galaxy. From inside, it looks like a river of stars across the sky.',
        'It is a barred spiral galaxy: a bar of stars in the middle, with spiral arms winding out like a pinwheel.',
        'The Milky Way holds about 200 billion stars. The Sun is just one ordinary star among them.',
        'The Sun is about 26,000 light-years from the centre. It takes about 230 million years to go around once.',
        'At the centre sits a supermassive black hole called Sagittarius A*.'], s: [['kStars', 'about 200 billion'], ['kDia', 'about 100,000 light-years']], d: [
          'The Milky Way belongs to a small family called the Local Group, together with the Andromeda Galaxy, the Triangulum Galaxy and dozens of dwarf galaxies.',
          'Young stars in the disc glow blue-white, and bright clouds of gas called nebulae in the spiral arms are where new stars are born.',
          'At the centre sits a black hole called Sagittarius A*, about 4 million times the Sun\'s mass. Its first picture was released in 2022.',
          'Scientists expect the Milky Way and Andromeda to meet and merge in about 4.5 billion years.'] },
      sol: { n: 'Sun', tag: 'One star among many', f: [
        'From far away, the Sun is just an ordinary yellow star.',
        'The closest star to the Sun is Proxima Centauri, about 4.24 light-years away.',
        'If the Sun and Proxima were shrunk to ping-pong balls, they would be about 1,100 km apart.'], d: [
          'The Sun looks yellow, but its light is almost white; Earth\'s air makes it look more yellow from the ground.',
          'The Sun is about 1.4 million km across — 109 Earths side by side — and holds more than 99.8% of the Solar System\'s mass.',
          'Among the roughly 200 billion stars in the Milky Way, the Sun is an ordinary, middle-sized star about 4.6 billion years old.'] },
      proxima: { n: 'Proxima Centauri', tag: 'The closest star to the Sun', f: [
        'Proxima Centauri is the closest star to the Sun, about 4.24 light-years away.',
        'It is a red dwarf: much smaller and fainter than the Sun.',
        'It has a planet called Proxima b, where life might be possible.',
        'Even our fastest spacecraft would take tens of thousands of years to get there.'], d: [
          'Proxima Centauri is a red dwarf, only about a seventh of the Sun\'s width. Its surface is about 3,000 °C, much cooler than the Sun.',
          'It is about 4.24 light-years from us — about 40 trillion km. Even light takes more than four years to get here.',
          'Proxima b lies in its star\'s habitable zone and goes around it in about 11 days. It may be slightly heavier than Earth. Whether it could support life needs much more study.',
          'Proxima is actually part of the Alpha Centauri star system — its closest member to us.'] },
      alphacen: { n: 'Alpha Centauri', tag: 'The closest star system', f: [
        'Alpha Centauri is the closest star system to the Sun, in the constellation Centaurus.',
        'It holds three stars: two Sun-like stars, and the red dwarf Proxima Centauri.'], d: [
          'Alpha Centauri is about 4.37 light-years away. Its two main stars, Alpha Centauri A and B, orbit each other once every 79 years.',
          'The red dwarf Proxima Centauri is far from the pair but still bound to them by gravity.',
          'Alpha Centauri is the third-brightest star in the night sky, and it can only be seen from the southern hemisphere.'] },
      sirius: { n: 'Sirius', tag: 'The brightest star in the night sky', f: [
        'Sirius is the brightest star in the night sky, in the constellation Canis Major.',
        'It is 8.6 light-years away.',
        'Sirius is really a pair of stars: a big bright one, and a small white dwarf.'], d: [
          'Sirius is about 8.6 light-years away and is the brightest star in the night sky. It looks so bright because it is luminous and fairly close.',
          'Its companion, Sirius B, is a white dwarf: about as wide as Earth yet almost as massive as the Sun.',
          'Ancient Egyptians noticed that when Sirius rose just before dawn, the Nile flood was on its way.'] },
      betelgeuse: { n: 'Betelgeuse', tag: 'A red supergiant', f: [
        'Betelgeuse is a red supergiant: the red star on Orion\'s "left shoulder".',
        'It is so huge that if it took the Sun\'s place, it would swallow Mercury, Venus, Earth and Mars.',
        'It may one day explode as a supernova. Then it would shine as bright as the full Moon.'], d: [
          'Betelgeuse is about 700 times as wide as the Sun. Placed where the Sun is, it would reach almost to Jupiter\'s orbit.',
          'It is a supergiant near the end of its life. Huge bubbles churn on its surface, making its brightness change. It dimmed suddenly in 2019–2020, partly because of dust.',
          'Astronomers expect it to explode as a supernova someday, but probably not for at least 100,000 years — no need to worry now.'] },
      polaris: { n: 'Polaris', tag: 'The North Star', f: [
        'Polaris lies almost exactly above Earth\'s North Pole.',
        'Find it at night and you can find your way: it marks the direction north.',
        'Polaris is about 433 light-years away.'], d: [
          'Polaris is really a triple star system. Its main star is a yellow supergiant about 433 light-years away.',
          'Earth\'s axis wobbles slowly over about 26,000 years, so Polaris is not the pole star forever. In about 12,000 years Vega will take its place.',
          'Because it sits almost exactly above the North Pole, Polaris seems to stay still while the other stars turn around it.'] },
      vega: { n: 'Vega', tag: 'The Weaver Star', f: [
        'Vega is the brightest star in Lyra. In a Chinese legend, it is the Weaver Girl.',
        'She and the Cowherd star stand on opposite sides of the Milky Way.',
        'Vega is one of the brightest stars of the summer sky, 25 light-years away.'], d: [
          'Vega is about 25 light-years away, about 2.5 times as wide as the Sun, with a surface around 9,600 °C.',
          'It spins so fast that its equator turns once in about 12.5 hours, making the star bulge at the middle.',
          'A disc of dust circles Vega, and astronomers think planets may be forming there.'] },
      altair: { n: 'Altair', tag: 'The Cowherd Star', f: [
        'Altair is the brightest star in Aquila. In China it is known as the Cowherd star.',
        'It faces Vega across the Milky Way.',
        'Altair is about 16.7 light-years away. It spins so fast that it turns around in under 10 hours.'], d: [
          'Altair is about 16.7 light-years away and about 1.8 times the Sun\'s width.',
          'It spins extremely fast — once in under 10 hours — so its equator bulges outward and its poles are hotter and flatter.',
          'Altair has two fainter companion stars and is the brightest star in Aquila.'] },
      arcturus: { n: 'Arcturus', tag: 'Brightest in northern skies', f: ['Arcturus is the brightest star in the northern half of the night sky, about 37 light-years away. It is an orange giant.'], d: [
          'Arcturus is an orange giant about 25 times as wide as the Sun, with a cooler surface.',
          'It has used up the hydrogen in its core and is swelling and brightening near the end of its life.',
          'About 37 light-years away, Arcturus is the brightest star in the northern half of the night sky. In spring, follow the curve of the Big Dipper\'s handle to find it.'] },
      rigel: { n: 'Rigel', tag: 'A blue supergiant', f: ['Rigel is the blue-white star on Orion\'s "right foot". It shines about 120,000 times brighter than the Sun.'], d: [
          'Rigel is about 860 light-years away: a blue supergiant more than 70 times as wide as the Sun.',
          'It is very young, only about 8 million years old, yet already near the end of its life. Its light is blue-white, from a surface around 12,000 °C.',
          'Rigel is a multiple star system with at least two fainter companions.'] },
      aldebaran: { n: 'Aldebaran', tag: 'The Bull\'s eye', f: ['Aldebaran is an orange-red star in Taurus. It looks like the bull\'s glowing red eye.'], d: [
          'Aldebaran is about 65 light-years away and 44 times as wide as the Sun — an orange giant.',
          'It is the brightest star in Taurus. Its name means "the follower", because it rises after the Pleiades cluster.',
          'No planets have been found around Aldebaran, but its atmosphere churns in a slow, unusual way for a giant star.'] },
      antares: { n: 'Antares', tag: 'Rival of Mars', f: ['Antares is a red supergiant in Scorpius. Its name means "rival of Mars", because they share the same red colour.'], d: [
          'Antares is about 550 light-years away: a red supergiant roughly 700 times as wide as the Sun.',
          'Like Betelgeuse, it is near the end of its life and will one day explode as a supernova.',
          'Antares has a blue companion star visible in telescopes, like a blue jewel beside a red flame.'] },
      canopus: { n: 'Canopus', tag: 'A bright southern star', f: ['Canopus is the second-brightest star in the night sky. It is hard to see from the northern hemisphere.'], d: [
          'Canopus is about 310 light-years away: a brilliant white supergiant roughly 70 times as wide as the Sun.',
          'It is much farther than Sirius yet still very bright, which means it shines with about 10,000 times the Sun\'s light.',
          'In ancient China Canopus was a symbol of long life, and it is visible only from low latitudes of the northern sky.'] },
      capella: { n: 'Capella', tag: 'A bright star in Auriga', f: ['Capella is the brightest star in Auriga. It is really four stars close together.'], d: [
          'Capella is about 43 light-years away and is really a system of four stars in two pairs.',
          'Its two largest yellow giants are very alike and orbit each other every 104 days.',
          'Capella is yellowish-white and is the brightest star in Auriga, standing out in the winter sky.'] },
      spica: { n: 'Spica', tag: 'A bright star in Virgo', f: ['Spica is the brightest star in Virgo: two blue stars spinning fast around each other.'], d: [
          'Spica is about 250 light-years away: a pair of blue stars that orbit each other in only about 4 days.',
          'The two stars are so close that their gravity stretches them slightly into egg shapes.',
          'Spica is the brightest star in Virgo.'] },
      pollux: { n: 'Pollux', tag: 'One of the twins', f: ['Pollux marks the head of one twin in the constellation Gemini. It is an orange giant.'], d: [
          'Pollux is about 34 light-years away: an orange giant about nine times as wide as the Sun.',
          'It has at least one planet, Pollux b, with about three times the mass of Jupiter.',
          'In Gemini, Pollux and Castor look like a pair of twins, with Pollux slightly brighter.'] },
      regulus: { n: 'Regulus', tag: 'The little king', f: ['Regulus is the brightest star in Leo. Its name means "little king".'], d: [
          'Regulus is about 79 light-years away and spins so fast that it turns once in less than 16 hours, making it visibly flattened.',
          'It is a young blue-white star with a surface around 12,000 °C.',
          'Regulus has a faint companion that may be a white dwarf.'] },
      fomalhaut: { n: 'Fomalhaut', tag: 'The lonely autumn star', f: ['Fomalhaut is one of the few bright stars in the southern sky in autumn. It is ringed by a disc of dust.'], d: [
          'Fomalhaut is about 25 light-years away, surrounded by a wide disc of dust that looks like a huge eye.',
          'The disc has a sharp, bright ring where small bodies may be colliding like asteroids and comets.',
          'Fomalhaut is a young blue-white star, only about 400 million years old.'] },
      deneb: { n: 'Deneb', tag: 'Far away, yet bright', f: ['Deneb is the "tail" of Cygnus, the Swan. It is more than 2,500 light-years away, yet still this bright, so it must be extremely large.'], d: [
          'Deneb is about 2,600 light-years away, one of the most distant stars you can see with the naked eye.',
          'It is a blue-white supergiant roughly 200 times as wide as the Sun, shining about 100,000 times brighter.',
          'In the Summer Triangle, Deneb is the farthest star — the tail of Cygnus the Swan.'] },
      barnard: { n: "Barnard's Star", tag: 'The fastest-moving star', f: ["Barnard's Star is about 6 light-years away. It is a faint red dwarf, and it moves across the sky faster than any other star."], d: [
          'Barnard\'s Star is about 6 light-years away, the second-closest star system to the Sun after Alpha Centauri.',
          'It is a red dwarf, much smaller and fainter than the Sun, with a surface around 3,000 °C.',
          'It moves about 10.3 seconds of arc across the sky each year — faster than any other star.'] },
      andromeda: { n: 'Andromeda Galaxy', tag: 'The nearest big galaxy', f: [
        'The Andromeda Galaxy is the nearest large galaxy to the Milky Way.',
        'It is about 2.5 million light-years away. The light you see left before humans existed.',
        'It is so far away, yet on a moonless night you can see it with your own eyes, as a faint smudge.',
        'In about 4.5 billion years, Andromeda and the Milky Way will collide and merge into one bigger galaxy.'], d: [
          'Andromeda is a huge spiral galaxy about 200,000 light-years wide, larger than the Milky Way, with around a trillion stars.',
          'It is moving toward the Milky Way at about 110 km per second, and dozens of dwarf galaxies surround the pair.',
          'On the sky Andromeda is much wider than the full Moon, but it is faint — binoculars or a long-exposure photo show it best.'] },
      triangulum: { n: 'Triangulum Galaxy', tag: 'A member of our Local Group', f: ['The Triangulum Galaxy is the third-largest galaxy in our Local Group, about 2.7 million light-years away.'], d: [
          'The Triangulum Galaxy is about 2.7 million light-years away and 60,000 light-years wide — the third-largest galaxy in our Local Group.',
          'It is a spiral galaxy with a small bar in the middle, also known as M33.',
          'It is a fairly distant member of the Local Group and is just barely visible to the naked eye from very dark skies.'] },
      lmc: { n: 'Large Magellanic Cloud', tag: "A companion of the Milky Way", f: ['The Large Magellanic Cloud is a small satellite galaxy of the Milky Way, about 160,000 light-years away. It is best seen from the southern hemisphere.'], d: [
          'The Large Magellanic Cloud is an irregular dwarf galaxy about 14,000 light-years wide, roughly 160,000 light-years from the Milky Way.',
          'It is one of the Milky Way\'s largest satellite galaxies. In 1987 a supernova exploded there that could be seen with the naked eye.',
          'It lies in the southern sky near Dorado and Mensa and can only be seen from the southern hemisphere.'] },
      smc: { n: 'Small Magellanic Cloud', tag: "A companion of the Milky Way", f: ['The Small Magellanic Cloud is a small satellite galaxy of the Milky Way, about 200,000 light-years away.'], d: [
          'The Small Magellanic Cloud is an irregular dwarf galaxy about 7,000 light-years wide and about 200,000 light-years away.',
          'A thin bridge of gas joins it to the Large Magellanic Cloud, and the two may orbit each other.',
          'The Small Magellanic Cloud contains many young blue stars, showing that new stars are still forming there.'] },
      m51: { n: 'Whirlpool Galaxy', tag: 'A beautiful spiral', f: ['The Whirlpool Galaxy has lovely, well-formed spiral arms. It is about 23 million light-years away.'], d: [
          'The Whirlpool Galaxy is about 23 million light-years away and 76,000 light-years wide, a spiral seen almost face-on.',
          'It has a smaller companion galaxy, NGC 5195, whose gravity is stirring its spiral arms.',
          'It was the first galaxy recognised as having a spiral shape, seen by Lord Rosse through his telescope in 1845.'] },
      m81: { n: "Bode's Galaxy", tag: 'A big, bright galaxy', f: ["Bode's Galaxy is a large, bright spiral galaxy about 12 million light-years away."], d: [
          'Bode\'s Galaxy is about 12 million light-years away and 90,000 light-years wide — a large, bright spiral.',
          'It and the nearby Cigar Galaxy (M82) pull on each other, surrounded by a faint stream of gas.',
          'Bode\'s Galaxy is one of the brightest galaxies in the northern sky and can be seen with binoculars.'] },
      m87: { n: 'Messier 87', tag: 'The first black hole photo', f: ['This giant elliptical galaxy is about 53 million light-years away. The first ever picture of a black hole, released in 2019, shows the one at its centre.'], d: [
          'Messier 87 is about 53 million light-years away and 120,000 light-years wide — one of the largest galaxies in the Virgo Cluster.',
          'Its centre holds a supermassive black hole about 6.5 billion times the Sun\'s mass, shooting out a jet thousands of light-years long.',
          'The first ever picture of a black hole, released in 2019, showed the glowing ring around this very black hole.'] },
      m104: { n: 'Sombrero Galaxy', tag: 'Wearing a hat', f: ['The Sombrero Galaxy is a spiral galaxy seen edge-on. It looks as if it wears a wide brim.'], d: [
          'The Sombrero Galaxy is about 30 million light-years away and 50,000 light-years wide, a spiral seen edge-on.',
          'It has a bright central bulge crossed by a dark lane of dust, which makes it look like a Mexican sombrero.',
          'It contains many globular clusters, and a faint tidal stream of stars surrounds it.'] },
      universe: { n: 'Observable Universe', tag: 'Everything we can see', f: [
        'The Observable Universe is everything we can see. It holds about 2 trillion galaxies.',
        'It began about 13.8 billion years ago, and it has been expanding ever since.',
        'The Universe has no edge you could reach. The Observable Universe is a ball about 93 billion light-years across, with us at its centre.',
        'Galaxies are not scattered at random. They form long "walls", like a giant spider\'s web.',
        'Light from the farthest places took 13.8 billion years to reach us. So we are seeing the Universe when it was young.'], d: [
          'The Universe is about 13.8 billion years old. It began expanding from a hot, dense state — that is the Big Bang.',
          'The Big Bang was not an explosion in space; space itself has been stretching, carrying galaxies farther apart.',
          'Ordinary matter makes up only about 5% of the Universe. Most of it seems to be dark matter and dark energy, which we still do not understand.',
          'Our Solar System is one tiny part of the Milky Way, and the Milky Way is just one of about 2 trillion galaxies.'] },
    },
  },
  // Japanese, German, Spanish, French and Arabic: the interface and every name are translated;
  // stories grow with time, and anything still missing falls back to English (see textFor).
  ja: {
    brand: '宇宙の旅', sub: 'Coniverse', journey: '旅', home: '地球に戻る',
    ladder: ['惑星', '太陽系', '近くの星', '銀河系', '銀河', '宇宙'],
    go: 'そこへ行こう', home2: '家に帰ろう', close: '閉じる', read: '読んで', stop: 'やめる', more: 'もっとくわしく',
    helpTitle: 'あそびかた',
    help: ['ドラッグ：見る方向をまわす', 'スクロール、または2本指でピンチ：ズーム。ずっと縮めると宇宙ぜんぶが見える！', '星や名前をタップ：物語をきける', 'ダブルタップ：そこへ飛ぶ', '下のステップをタップ：一歩ずつ旅する'],
    speeds: ['止まる', 'ほんものの速さ', '1時間/秒', '6時間/秒', '1日/秒', '30日/秒', '1年/秒'],
    loading: '宇宙を灯しています…', graphicsTitle: '画面をもどしています…', graphicsBody: 'グラフィックカードが少し休んでいます。もうすぐ画面が戻ります。',
    view: '見えている幅', noteLarge: '宇宙の大規模構造はイメージです', noteStar: '近くから見た星は描いたもので、本当の大きさよりずっと大きい',
    credit: 'データ・出典・ライセンス', musicPlay: '音楽をかける', musicPause: '音楽を止める', viewSuffix: 'の幅',
    types: { star: '恒星', planet: '惑星', dwarf: '準惑星', moon: '衛星', belt: '小天体の帯', comet: '彗星', galaxy: '銀河', group: '銀河', universe: '宇宙', place: 'ばしょ' },
    kDia: '直径', kSun: '太陽から', kEarth: '地球から', kDay: '1日の長さ', kYear: '1年の長さ', kMoons: '知られている衛星', kDist: '距離', kStars: '星の数', kTemp: '表面の温度',
    constellations: '星座', day: '日', hour: '時間', year: '年', neighbors: '太陽のとなり', solarSystem: '太陽系', nearby: '近くの星', galaxies: '銀河の世界',
    startHint: 'ここは地球、ぼくらの家。スクロールやピンチで、宇宙への旅に出よう！',
    genericStar: 'は恒星です。その光は長い旅をしてここへ届きました。', genericMoon: 'は衛星です。惑星のまわりをまわっています。',
    genericGalaxy: ['これは銀河：数千億の星の大家族で、宇宙にうかぶ星の町みたいです。', '銀河と銀河のあいだには、数百万光年のほぼ空っぽの宇宙が広がっています。'],
    distLead: '距離は約 ', distLY: ' 光年です。',
    creditBody: 'コード：人の指示のもと AI の支援で作成（MIT ライセンス）。オリジナルの物語と文章：CC BY 4.0。恒星データ：HYG（CC BY-SA 4.0）。銀河データ：OpenNGC（CC BY-SA 4.0）。星座：d3-celestial（BSD-3）。惑星の画像：Solar System Scope（CC BY 4.0）。音楽：「Frozen Star」Kevin MacLeod（incompetech.com）、CC BY 4.0。3Dエンジン：three.js（MIT）。朗読音声：NVIDIA Magpie TTS Multilingual（NVIDIA Open Model License）でローカルに生成し、ローカルに保存。',
    bodies: {
      sun: { n: '太陽', tag: 'いちばん近い恒星', f: [
        '太陽は恒星：水素とヘリウムからなる、もえるガスの大きな球です。',
        '太陽のまわりを、8個の惑星とたくさんの小さな天体がまわっています。',
        '太陽系にあるものの99.8%は太陽です。地球はごくごく小さなひと粒。'], d: [
        '太陽の中心部の温度は約1,500万 °Cです。そこで水素の原子核がヘリウムに変わる「核融合」が起こり、ものすごいエネルギーを生み出します。だから太陽は光り、ぼくたちをあたためてくれるのです。',
        '太陽の表面は静かではありません。黒い黒点や明るいフレア、コロナ質量放出と呼ばれる大爆発が起こります。太陽の嵐は、地球の近くの電波や衛星に影響を与えることがあります。',
        '太陽の重力が、8つの惑星、準惑星、小惑星、彗星を引きつけて、ぼくたちの住む太陽系をつくっています。'] },
      mercury: { n: '水星', tag: 'いちばん小さな惑星', f: [
        '水星は太陽にいちばん近く、いちばん小さな惑星です。',
        '表面はクレーターだらけで、月にとてもよく似ています。',
        '昼は鉛がとけるほど暑く（430 °C）、夜は−180 °Cまで冷えます。',
        '水星の1年は、地球の88日しかありません。'], d: [
        '水星は太陽のまわりをわずか88日で1周し、どの惑星より速く、平均で約秒速47 kmで走っています。',
        '大気がほとんどないので、昼と夜の温度差は太陽系の惑星の中でいちばん大きいです。表面はクレーターでいっぱいで、いちばん大きなものはカロリス盆地と呼ばれています。',
        '水星は太陽にいちばん近いのに、いちばん熱い惑星は水星ではなく、厚い大気に包まれた金星です。'] },
      venus: { n: '金星', tag: 'いちばん熱い惑星', f: [
        '金星は夜空でいちばん明るい惑星で、きらめく星のように見えます。',
        '太陽系でいちばん熱い惑星で、約465 °Cもあります。水星よりも熱いのです。厚い二酸化炭素の大気が、毛布のように熱を閉じこめています。',
        '金星は「逆回り」に自転しています。金星では、太陽が西から昇ります。',
        '金星の1日は、1年よりも長いのです。'], d: [
        '金星の大きさは地球とほとんど同じで、地球の「姉妹星」と呼ばれています。表面は厚い雲におおわれていて、わたしたちに見えるのは雲のてっぺんだけです。',
        '金星の大気はほとんどが二酸化炭素で、雲には硫酸も含まれています。表面の気圧は地球の90倍以上で、海のずっと深いところにいるようなものです。',
        '金星は1回自転するのに地球の243日かかり、太陽のまわりは225日で1周します。昔のソ連の探査機「ベネラ」は金星に着陸し、写真を送ってきました。'] },
      earth: { n: '地球', tag: 'ぼくらの家', f: [
        '地球はいちばん内側から3番めの惑星で、海のあるいちばんだけの星。',
        '月は地球のまわりを27日かけて1周します。',
        '地球は1日で1回転。1年は365日で、太陽のまわりを1周します。'], d: [
        '地球の中は、ゆでたまごに似ています。まん中には熱い鉄の核があり、そのまわりを厚いマントルがつつみ、いちばん外側はうすい地殻です。',
        'ぼくたちのまわりの大気は、主に窒素と酸素からできています。宇宙からの放射線からぼくたちを守り、地球をあたたかく保って、水が液体でいられるようにしています。',
        '地球の表面はゆっくり動いています。地殻はいくつものプレートに分かれ、ぶつかったり、はなれたり、ずれたりすると、山や深い海溝、地震ができます。'] },
      moon: { n: '月', tag: '地球のともだち', f: [
        '月は地球の衛星で、38万kmむこうをまわっています。',
        '月には空気も水たまりもありません。昼は暑く、夜は寒い。',
        '月はいつも同じ面を地球に向けています。'], d: [
        '月は約45億年前にできました。科学者たちは、火星くらいの大きさの天体が若い地球にぶつかり、そのかけらが集まって月になったと考えています。',
        '月の表面には、暗い「月の海」と明るい高地があり、クレーターもたくさんあります。「月の海」は本当の海ではなく、大むかしによう岩が流れこんでできた広い平野です。',
        '空気がないので、月の昼は約120 °Cまで上がり、夜は−130 °Cまで下がります。宇宙飛行士はそこに足あとや科学の器械を残してきました。'] },
      mars: { n: '火星', tag: '赤い惑星', f: [
        '火星は赤い。さびた砂のせいです。',
        'オリンポス山は高さ22km、太陽系いちばん高い火山です。',
        '火星には小さな衛星が2つ：フォボスとデイモス。'], d: [
        '火星の直径は地球のおよそ半分です。大気はとてもうすく、主に二酸化炭素なので、太陽から地球より遠いのに、昼にはときどき20 °Cくらいまで上がることもあります。',
        'オリンポス山は高さ約22 km、ふもとの幅は約600 kmもあり、エベレストよりずっと大きな山です。その近くのマリネリス峡谷は4,000 km以上も続く、太陽系でいちばん大きな峡谷のひとつです。',
        '火星の北極と南極には氷のキャップがあり、地面の下にも水の氷が閉じこめられています。科学者たちは、昔あるいは今、火星に生命がいた証拠を探しています。',
        '「キュリオシティ」や「パーサヴィアランス」といった探査車が表面を調べ、中国の「天問1号」も火星に到着しました。'] },
      phobos: { n: 'フォボス', generic: 'moon' },
      deimos: { n: 'デイモス', generic: 'moon' },
      jupiter: { n: '木星', tag: 'いちばん大きな惑星', f: [
        '木星は巨大なガスの惑星で、他の惑星をぜんぶ合わせより重い。',
        '大赤斑は、地球より大きい嵐です。',
        '木星には90以上の衛星。ガニメデは水星より大きい。'], d: [
        '木星は水素とヘリウムを主成分とする巨大ガス惑星で、かたい表面はありません。大気の中のアンモニアの氷の雲が、明るいしま模様と暗いしま模様をつくっています。',
        '木星の重力はとても強く、太陽系の大きな掃除機のように、たくさんの彗星や小惑星を引き寄せます。そのおかげで地球の生命が守られてきたのかもしれません。',
        '木星には90以上の衛星があります。その中でいちばん大きな4つ、イオ、エウロパ、ガニメデ、カリストは、1610年にガリレオが望遠鏡で発見しました。',
        '木星の磁場はとても強く、北極と南極には美しいオーロラが光っています。地球のオーロラよりずっと大きなものです。'] },
      io: { n: 'イオ', tag: 'いちばん火山が多い天体', f: [
        'イオは太陽系でいちばん火山が多い天体で、表面は硫黄によって黄色やオレンジ色に染まっています。'], d: [
        'イオの表面には400以上の活火山があり、太陽系でいちばん火山活動がさかんな天体です。ふき出すガスは数百kmの高さまで届くこともあります。',
        'その熱は、木星の重力がイオを引っぱったり押しつぶしたりして生まれます。まわりの衛星とともに、木星にたえずゆさぶられ、内部がこすれて熱くなるのです。',
        'イオの大きさは月とだいたい同じです。'] },
      europa: { n: 'エウロパ', tag: '氷の下の海', f: [
        'エウロパの氷の下には、深い海がかくれています。科学者たちは、そこに生命がいるかもしれないと考えています。'], d: [
        'エウロパの表面はなめらかな氷でおおわれています。その下には深さ100 kmに達する塩の海があり、地球のすべての海を合わせたよりも多くの水があるかもしれません。',
        '科学者たちは、エウロパには水と熱があると考えており、生命が生まれ育つ条件をそなえているかもしれないと見ています。',
        'アメリカの探査機「エウロパ・クリッパー」がエウロパへ向かって飛行中で、氷と海を間近で調べる計画です。'] },
      ganymede: { n: 'ガニメデ', tag: 'いちばん大きな衛星', f: [
        'ガニメデは太陽系でいちばん大きな衛星で、惑星の水星よりも大きいです。'], d: [
        'ガニメデは太陽系でいちばん大きな衛星で、直径は約5,268 km。水星より大きく、冥王星よりはずっと大きいです。',
        '自分だけの磁場を持つ、ただひとつの衛星です。だから北極と南極にはオーロラも光ります。',
        'ガニメデの表面には、古い暗い地域と明るいみぞ状の土地があり、氷と岩でできています。1996年、ハッブル宇宙望遠鏡が、ごくうすい大気があるかもしれないことを見つけました。'] },
      callisto: { n: 'カリスト', tag: 'クレーターだらけ', f: [
        'カリストはクレーターだらけで、太陽系でいちばん多くみがぶつかった天体のひとつです。'], d: [
        'カリストの表面はほとんどクレーターでうまっています。とても古い表面で、月の高地と彗星のかたい核を混ぜたように見えます。',
        '氷の殻の下にも、海があるかもしれません。カリストは木星から遠くをまわるので放射線を受けにくく、将来探査する場所の候補になっています。',
        '直径は約4,821 kmで、太陽系で3番めに大きな衛星です。'] },
      saturn: { n: '土星', tag: '環の惑星', f: [
        '土星は美しい環で有名です。',
        '環は氷と石の無数の欠片：砂の粒から家くらいの大きさまで。',
        '土星は巨大なのに軽い。水より密度が低い。衛星は270以上。'], d: [
        '土星の環は幅約28万kmもありますが、厚さは数十mから1kmくらいしかなく、大きなうすい紙のようです。',
        '土星は巨大ガス惑星で、しま模様や大きな嵐もあります。北極には、長いあいだ続いている不思議な六角形の嵐があります。',
        'いちばん大きな衛星タイタンには厚い大気があります。エンケラドゥスは、氷の下の海から水蒸気のふん水をふき出しています。',
        '2017年、探査機「カッシーニ」は任務を終え、土星の大気の中へ入っていきました。'] },
      titan: { n: 'タイタン', tag: '湖のある衛星', f: [
        'タイタンには厚い大気があり、液体のメタンでできた湖や川もあります。'], d: [
        'タイタンは太陽系で2番めに大きな衛星で、水星より大きいです。厚い大気を持つただひとつの衛星でもあります。空気は主に窒素で、オレンジ色に見えます。',
        '表面はとても寒く、約−180 °Cです。液体のメタンとエタンが湖や川をつくり、メタンの雨もふります。',
        '2005年、探査機「ホイヘンス」がタイタンの表面に着陸し、最初の地表の写真を送ってきました。'] },
      enceladus: { n: 'エンケラドゥス', generic: 'moon' },
      mimas: { n: 'ミマス', generic: 'moon' },
      tethys: { n: 'テティス', generic: 'moon' },
      dione: { n: 'ディオネ', generic: 'moon' },
      rhea: { n: 'レア', generic: 'moon' },
      iapetus: { n: 'イアペトゥス', tag: '半分黒く半分白い衛星', f: [
        'イアペトゥスの片側は明るく、反対側は暗く、半分のお面をつけているように見えます。土星のまわりを1周するのに79日かかります。'], d: [
        'イアペトゥスの進む側は石炭のように暗く、反対側は氷で真っ白です。明るいところと暗いところの境目は、はっきりしています。',
        '赤道には高さ約13 kmの山の列が長く続き、くるみの合わせ目のように見えます。',
        'イアペトゥスの直径は約1,470 kmで、土星のまわりを1周するのに79日かかります。'] },
      uranus: { n: '天王星', tag: '横たわってまわる惑星', f: [
        '天王星は青緑色の氷惑星です。大気の中のメタンが、青い色のもとになっています。',
        '天王星は「横たわって」まわっています。自転軸が約98°も傾いているのは、大むかし何かがぶつかったからかもしれません。',
        '望遠鏡で発見された最初の惑星で、1781年に見つかりました。',
        '天王星の1年は、地球の84年もあります。'], d: [
        '天王星は氷惑星で、主に水、アンモニア、メタンの氷からできています。太陽から遠く、表面温度は約−200 °Cです。',
        '自転軸が約98°傾いているので、ほとんど横になりながら太陽のまわりをまわっています。極は42年続けて太陽の方を向き、そのあと42年の夜が続きます。',
        '天王星には28個の知られている衛星と、13本のうすい環があります。衛星の名前は、シェイクスピアとポープの作品からとられています。',
        '1781年に、ウィリアム・ハーシェルが発見しました。'] },
      titania: { n: 'ティタニア', generic: 'moon' },
      oberon: { n: 'オベロン', generic: 'moon' },
      ariel: { n: 'アリエル', generic: 'moon' },
      umbriel: { n: 'ウンブリエル', generic: 'moon' },
      miranda: { n: 'ミランダ', tag: 'いちばん高いがけのある衛星', f: [
        'ミランダには高さ約20 kmのがけがあり、太陽系で知られているいちばん高いがけです。'], d: [
        'ミランダの直径は約470 kmしかありませんが、地表は谷や断層、高い台地がパズルのように組み合わさった、とても複雑な形をしています。',
        '「ベローナ断崖」は高さ約20 kmで、エベレストの2倍以上もあります。太陽系で知られているいちばん高いがけです。',
        'ミランダは天王星の衛星で、1986年に探査機「ボイジャー2号」が近くを通ったときに、近くから撮影されました。'] },
      neptune: { n: '海王星', tag: 'いちばん遠い惑星', f: [
        '海王星は太陽からいちばん遠い惑星です。大気の中のメタンが、深い青い色を作っています。',
        '海王星には太陽系でいちばん速い風がふいていて、時速2,000 kmをこえることもあります。',
        '海王星は「計算で見つかった」惑星です。1846年、天文学者たちは計算をもとに、見る場所を知って見つけました。',
        '海王星の1年は地球の165年もあります。発見されてから、まだ1周したばかりです。'], d: [
        '海王星は氷惑星で、大きさは天王星とだいたい同じですが、もっと重いです。大気の中のメタンが、深い青い色に見せています。',
        '海王星の風は時速2,000 kmをこえる速さでふくことがあり、太陽系でいちばん速いです。「大暗斑」と呼ばれる巨大な嵐もありました。',
        '海王星には16個の知られている衛星があります。いちばん大きなトリトンは、表面がとても冷たいのに、窒素の間欠泉をふき出しています。',
        '1846年、ル・ヴェリエとアダムズは、天王星の軌道のずれから海王星があるはずの場所をそれぞれ計算で求め、その場所で海王星が発見されました。'] },
      triton: { n: 'トリトン', tag: '逆にまわる衛星', f: [
        'トリトンは海王星でいちばん大きな衛星です。海王星のまわりを、ほかの多くの衛星とは反対の向きにまわっています。'], d: [
        'トリトンは太陽系で7番めに大きな衛星で、月より少し小さく、表面は窒素の氷とメタンの氷におおわれて、とても明るく光ります。',
        '海王星のまわりを、ほとんどの衛星とは逆向きにまわっています。科学者たちは、大むかし海王星に捕まえられたカイパーベルト天体ではないかと考えています。',
        '表面温度は約−235 °Cで、太陽系で測られた中でいちばん冷たい部類です。それでも窒素の間欠泉が今もふき出しています。',
        '海王星には16個の知られている衛星があり、トリトンがいちばん大きいです。'] },
      proteus: { n: 'プロテウス', generic: 'moon' },
      pluto: { n: '冥王星', tag: 'カイパーベルトの準惑星', f: [
        '冥王星は太陽系の端にあるカイパーベルトの中にすんでいて、準惑星です。',
        '表面には、氷でできた巨大なハート形の地域があります。',
        '冥王星は月より小さいのに、5つの衛星があります。いちばん大きな衛星カロンは、冥王星の半分の大きさです。',
        '2006年、天文学者たちは冥王星を「惑星」から「準惑星」に変えました。',
        '2015年、探査機「ニューホライズンズ」が冥王星のそばを通り、写真を撮りました。'], d: [
        '冥王星は太陽から遠く、平均で約59億kmはなれています。太陽の光が届くのに約5時間半かかります。',
        '表面はとても寒く、約−230 °Cで、窒素の氷、メタンの氷、一酸化炭素の氷におおわれています。ハート形の「トンボー領域」がひときわ目立ちます。',
        '冥王星は太陽のまわりを1周するのに248年かかります。軌道は傾いて細長く、海王星より太陽に近づくこともあります。',
        '冥王星とカロンはペアを組み、ふたつの重力の中心は冥王星の外側にあります。'] },
      charon: { n: 'カロン', tag: '冥王星の衛星', f: [
        'カロンは冥王星でいちばん大きな衛星で、冥王星の半分の大きさがあります。ふたつはいつも同じ面を向け合っています。'], d: [
        'カロンは冥王星でいちばん大きな衛星で、直径は約1,212 kmあり、冥王星の直径の半分をこえています。',
        'カロンと冥王星はたがいのまわりをまわり、いつも同じ面を向け合っています。手をつないでおどるふたりのダンサーのようです。',
        'カロンの北極には「モルドール」と呼ばれる赤い地域があり、凍ったメタンの氷でできています。'] },
      ceres: { n: 'ケレス', tag: '小惑星帯の王さま', f: [
        'ケレスは小惑星帯でいちばん大きな天体で、太陽にいちばん近い準惑星です。'], d: [
        'ケレスの直径は約940 kmで、小惑星帯でいちばん大きな天体です。小惑星帯全体の質量の約3分の1をしめています。',
        '岩と氷でできていて、表面の下には海がかくれているかもしれません。',
        '2007年に打ち上げられたアメリカの探査機「ドーン」は、2015年にケレスの軌道に入り、明るい塩の積み重なりや氷の火山を見つけました。'] },
      asteroids: { n: '小惑星帯', tag: '火星と木星のあいだ', f: [
        '小惑星帯は火星と木星のあいだにあり、何百万もの岩があります。',
        '「帯」と呼ばれていますが、じっさいはとてもすいていて、岩と岩のあいだは何十万kmもはなれています。',
        '小惑星帯にあるものをぜんぶ合わせても、月よりずっと軽いのです。'], d: [
        '小惑星帯でいちばん大きな天体はケレスで、直径約940 kmあり、準惑星に分類されています。その次はベスタやパラスなどです。',
        'これらの岩は、太陽系ができたころの残りものだと考えられています。木星の強い重力にじゃまされて、ひとつの惑星にまとまることができませんでした。',
        'なかには地球の近くまで来る軌道を持つ小惑星もあり、科学者たちはそれを追いかけ、地球を守る方法を研究しています。'] },
      kuiper: { n: 'カイパーベルト', tag: '海王星のむこう', f: [
        'カイパーベルトは海王星の外側にあり、太陽から地球までの30倍から50倍の距離にあります。',
        'ここには氷でできた小さな天体がたくさんあります。準惑星の冥王星もここにすんでいます。',
        '多くの彗星がここから出発して、太陽へ向かって飛んでいきます。'], d: [
        'カイパーベルトは小惑星帯の外側にある2つめの「氷の帯」で、海王星の軌道より向こう側にあります。',
        'ここには冥王星、ハウメア、マケマケ、エリスなどの準惑星や、数えきれないほど多くの氷の岩があります。',
        'カイパーベルトの天体は、太陽系ができたころの「化石」と考えられていて、調べることで太陽系がどのようにできたのかがわかります。',
        'アメリカの探査機「ニューホライズンズ」は2015年に冥王星のそばを通り、そのあと「アロコス」というカイパーベルト天体のそばも通りました。'] },
      halley: { n: 'ハレー彗星', tag: '約76年ごとに来る', f: [
        'ハレー彗星は、およそ76年ごとに地球にやって来ます。',
        '前回は1986年に来て、次は2061年に来る予定です。',
        '彗星は長い尾を引いていて、尾はいつも太陽と反対の方向を向いています。'], d: [
        'ハレー彗星は「汚れた雪玉」で、主に氷、ちり、岩からできています。形はピーナッツのようで、長さは約15 kmです。',
        '短周期彗星で、軌道はとても細長くのびています。いちばん遠いときは海王星の軌道より外へ行き、いちばん近いときは地球の軌道より内側に来ます。',
        'イギリスの天文学者エドモンド・ハレーは1705年に、この彗星が1758年に戻ってくると計算で求めました。ハレーはその日を見届けられませんでしたが、彗星は予想どおりに戻ってきたので、彼の名前がつけられました。',
        '次に来るのは2061年です。忘れずに空を見上げてくださいね！'] },
      milkyway: { n: '銀河系', tag: 'ぼくらの星の町', f: [
        '銀河系はぼくらの銀河：数千億の星が、渦の形に集まっています。',
        '銀河系の直径は約10万光年。太陽は中心から2万6000光年ほどのところにいます。',
        '夜空の帯は、銀河系の内側から見た渦の腕です。'], d: [
        '銀河系は「局部銀河群」と呼ばれる小さな仲間に入っています。アンドロメダ銀河や三角座銀河、さらに何十もの矮小銀河が仲間です。',
        '銀河の円盤では若い星が青白く光り、渦の腕にある明るい星雲では、新しい星が次々と生まれています。',
        '銀河系の中心にあるブラックホールは「いて座A*」と呼ばれ、質量は太陽の約400万倍です。2022年、科学者たちはその最初の写真を発表しました。',
        '科学者たちは、約45億年後に銀河系とアンドロメダ銀河が出会って合体すると予想しています。'] },
      sol: { n: '太陽', tag: 'たくさんの星のうちのひとつ', f: [
        '遠くから見ると、太陽はただのふつうの黄色い星です。',
        '太陽にいちばん近い恒星はプロキシマ・ケンタウリで、約4.24光年はなれています。',
        'もし太陽とプロキシマをピンポン玉くらいに縮めたら、ふたつのあいだは約1,100 kmもはなれていることになります。'], d: [
        '太陽は黄色に見えますが、本当に出す光はほとんど白に近く、地球の大気を通るうちに黄色っぽく見えるのです。',
        '太陽の直径は約140万kmで、地球が109個並ぶ幅です。その質量は太陽系全体の99.8%以上をしめています。',
        '銀河系にある約2,000億の星の中で、太陽は年齢約46億年の、ふつうの平均的な大きさの恒星にすぎません。'] },
      proxima: { n: 'プロキシマ・ケンタウリ', tag: 'いちばん近い恒星', f: [
        '太陽にいちばん近い恒星はプロキシマ・ケンタウリ、約4.24光年です。',
        'プロキシマbという惑星があり、命がすめるかもしれない場所です。',
        'いちばん速い探査機でも、着くまで何万年もかかります。'], d: [
        'プロキシマ・ケンタウリは赤色矮星で、直径は太陽のおよそ7分の1、表面温度は約3,000 °Cで、太陽よりずっと低いです。',
        '地球から約4.24光年、つまり約40兆kmはなれています。光でも4年以上かかります。',
        'プロキシマbは恒星のハビタブルゾーンにあり、まわるのに約11日かかります。質量は地球より少し大きいかもしれません。本当に生命がいるかどうかは、もっと多くの観測が必要です。',
        'プロキシマは実はケンタウルス座α星系の一部で、わたしたちにいちばん近いメンバーです。'] },
      alphacen: { n: 'ケンタウルス座α星', tag: 'いちばん近い恒星系', f: [
        'ケンタウルス座α星は太陽にいちばん近い恒星系で、ケンタウルス座にあります。',
        '3つの星があります。太陽に似た2つの星と、赤色矮星のプロキシマ・ケンタウリです。'], d: [
        'ケンタウルス座α星系は約4.37光年はなれていて、主にケンタウルス座α星AとBの2つの星からできています。ふたつは互いのまわりを約79年で1周します。',
        'プロキシマ・ケンタウリはこの2つの星からは遠くはなれていますが、重力ではこの星系の一員です。',
        'ケンタウルス座α星は夜空で3番めに明るい恒星で、南半球からしか見えません。'] },
      sirius: { n: 'シリウス', tag: '夜空でいちばん明るい恒星', f: [
        'シリウスは夜空でいちばん明るい恒星で、おおいぬ座にあります。',
        '地球から8.6光年はなれています。',
        'シリウスは実は2つの星のペアです。大きくて明るい星と、小さな白色矮星です。'], d: [
        'シリウスは地球から約8.6光年はなれていて、夜空でいちばん明るい恒星です。明るく見えるのは、星そのものが明るいうえに、地球に比較的近いからです。',
        'シリウスのとなりには「シリウスB」という伴星があり、白色矮星です。大きさは地球くらいなのに、質量は太陽とほとんど同じくらいあります。',
        '古代エジプトの人たちは、夜明け前にシリウスが昇ると、ナイル川の氾濫が始まることに気づいていました。'] },
      betelgeuse: { n: 'ベテルギウス', tag: '赤色超巨星', f: [
        'ベテルギウスは赤色超巨星で、オリオン座の「左肩」にある赤い明るい星です。',
        'とても大きいので、もし太陽の位置に置いたら、水星、金星、地球、火星をのみこんでしまいます。',
        'いつか超新星爆発を起こすかもしれません。そのときは満月と同じくらい明るく光るでしょう。'], d: [
        'ベテルギウスの直径は太陽の約700倍もあります。太陽の場所に置くと、その端は木星の軌道あたりまで届きます。',
        '一生の終わりに近づいた超巨星で、表面には大きな対流のあわがわいていて、明るさがふぞろいに変わります。2019年末から2020年初めには、ちりのせいもあって、はっきり暗くなりました。',
        '天文学者たちは、いつか超新星として爆発すると予想していますが、それまで少なくとも10万年はかかるかもしれません。今は心配いりません。'] },
      polaris: { n: 'ポラリス', tag: '北を指す星', f: [
        'ポラリスは、地球の北極のほぼ真上にあります。',
        '夜の空でポラリスを見つければ、方角がわかります。ポラリスがある側が北です。',
        'ポラリスは地球から約433光年はなれています。'], d: [
        'ポラリスは実は3つの星からなる三連星で、主星は地球から約433光年はなれた黄色の超巨星です。',
        '地球の自転軸は約2万6千年の周期でゆっくりゆれ動きます。だからポラリスがいつまでも「北極星」でいられるわけではありません。約1万2千年後には、ベガがその役わりを受けつぐでしょう。',
        '北極のほぼ真上にあるので、ポラリスは動かないように見え、ほかの星たちがそのまわりをまわっていくように見えます。'] },
      vega: { n: 'ベガ', tag: '織姫星', f: [
        'ベガはこと座でいちばん明るい星で、中国の伝説では織姫星です。',
        '織姫星のベガと彦星のアルタイルは、天の川をはさんで向かい合っています。',
        'ベガは夏の夜空でいちばん明るい恒星のひとつで、地球から25光年はなれています。'], d: [
        'ベガは地球から約25光年はなれていて、直径は太陽の約2.5倍、表面温度は約9,600 °Cです。',
        'とても速く自転していて、赤道では約12.5時間で1回転します。そのため、形が少し平たくつぶれています。',
        'ベガのまわりにはちりの円盤があり、天文学者たちはそこで惑星ができつつあるかもしれないと考えています。'] },
      altair: { n: 'アルタイル', tag: '彦星', f: [
        'アルタイルは彦星として知られ、わし座でいちばん明るい星です。',
        '天の川をはさんで、織姫星のベガと向かい合っています。',
        'アルタイルは地球から約16.7光年はなれています。自転がとても速く、10時間もかからずに1回転します。'], d: [
        'アルタイル（彦星）は地球から約16.7光年はなれていて、直径は太陽の約1.8倍です。',
        '自転が非常に速く、赤道を1回転するのに10時間もかかりません。そのため赤道が外にふくらみ、極のほうが平たく、熱くなっています。',
        'アルタイルのとなりには暗い星が2つあり、みんなわし座にあります。'] },
      arcturus: { n: 'アークトゥルス', tag: '北の空でいちばん明るい星', f: [
        'アークトゥルスは北半球の夜空でいちばん明るい恒星で、地球から約37光年はなれています。オレンジ色の巨星です。'], d: [
        'アークトゥルスはオレンジ色の巨星で、直径は太陽の約25倍、表面温度は太陽より少し低いです。',
        '中心にある水素を使い果たし、ふくらんで明るくなっていて、恒星の一生の終わりに近い段階にあります。',
        '地球から約37光年はなれていて、北半球の夜空でいちばん明るい恒星です。春には北斗七星の柄をのばした線の上で、簡単に見つかります。'] },
      rigel: { n: 'リゲル', tag: '青色超巨星', f: [
        'リゲルはオリオン座の「右脚」にある青白い明るい星です。太陽より約12万倍も明るく光っています。'], d: [
        'リゲルは地球から約860光年はなれた青色超巨星で、直径は太陽の70倍以上あります。',
        'まだ生まれて約800万年ととても若いのに、もう一生の終わりに近づいています。光は主に青白色で、表面温度は約12,000 °Cです。',
        'リゲルは実は多重星で、少なくとも2つの暗い伴星があります。'] },
      aldebaran: { n: 'アルデバラン', tag: 'おうしの目', f: [
        'アルデバランはおうし座にある赤橙色の明るい星で、おうしの赤く光る目のように見えます。'], d: [
        'アルデバランは地球から約65光年はなれていて、直径は太陽の約44倍のオレンジ色の巨星です。',
        'おうし座にあり、おうし座でいちばん明るい星です。英語の名前は「あとを追うもの」という意味で、すばる（プレアデス星団）のあとから昇ってくることから名づけられました。',
        'アルデバランのまわりには惑星は見つかっていませんが、表面の大気は、ほかの巨星とは少しちがうゆっくりした動きをしています。'] },
      antares: { n: 'アンタレス', tag: '火星のライバル', f: [
        'アンタレスはさそり座にある赤い超巨星です。名前は「火星のライバル」という意味で、火星と同じように赤いからです。'], d: [
        'アンタレスは地球から約550光年はなれていて、直径は太陽の約700倍の赤色超巨星です。',
        'ベテルギウスと同じように、一生の最後の段階に近く、いつか超新星として爆発します。',
        'アンタレスには青い伴星があり、望遠鏡で見えます。赤い炎のとなりにある青い宝石のようです。'] },
      canopus: { n: 'カノープス', tag: '南の空の明るい星', f: [
        'カノープスは夜空で2番めに明るい恒星で、北半球からはほとんど見えません。'], d: [
        'カノープスは地球から約310光年はなれた明るい白色超巨星で、直径は太陽の約70倍です。',
        'シリウスよりずっと遠いのに、それでもこんなに明るいのは、星そのものが太陽の約1万倍もの光を出しているからです。',
        '古代の中国では、カノープスは長生きの象徴とされていました。北半球では、南の低い空でしか見えません。'] },
      capella: { n: 'カペラ', tag: 'ぎょしゃ座の明るい星', f: [
        'カペラはぎょしゃ座でいちばん明るい星で、実は4つの星が近くに集まっています。'], d: [
        'カペラは地球から約43光年はなれていて、実は2組の星、合わせて4つの星からなる多重星です。',
        'その中でいちばん大きな2つの黄色巨星はとてもよく似ていて、104日ごとに互いのまわりを1周します。',
        'カペラは黄色がかった白で、ぎょしゃ座でいちばん明るい星です。冬の夜空でひときわ目立ちます。'] },
      spica: { n: 'スピカ', tag: 'おとめ座の明るい星', f: [
        'スピカはおとめ座でいちばん明るい星で、2つの青い星が、とても近くで速く回り合っています。'], d: [
        'スピカは地球から約250光年はなれていて、2つの青い星のペアです。互いのまわりをわずか約4日で1周します。',
        '2つの星はとても近く、強い重力で少し卵のような形にのばされています。',
        'スピカはおとめ座でいちばん明るい星です。'] },
      pollux: { n: 'ポルックス', tag: 'ふたごのひとり', f: [
        'ポルックスはふたご座の双子のひとりの頭にある星で、オレンジ色の巨星です。'], d: [
        'ポルックスは地球から約34光年はなれていて、直径は太陽の約9倍のオレンジ色の巨星です。',
        '少なくとも1つの惑星がまわっていて、名前は「ポルックスb」、質量は木星の約3倍です。',
        'ふたご座では、ポルックスとカストルが双子のように並んでいて、ポルックスが少し明るいです。'] },
      regulus: { n: 'レグルス', tag: '小さな王さま', f: [
        'レグルスはしし座でいちばん明るい星で、名前は「小さな王さま」という意味です。'], d: [
        'レグルスは地球から約79光年はなれていて、自転がとても速く、1回転するのに16時間もかかりません。そのため、形がはっきりと平たくなっています。',
        '表面温度約12,000 °Cの、若い青白色の主系列星です。',
        'レグルスのそばには暗い伴星があり、白色矮星かもしれません。'] },
      fomalhaut: { n: 'フォーマルハウト', tag: '秋の夜空のひとり星', f: [
        'フォーマルハウトは、秋の南の空にある数少ない明るい星のひとつです。まわりをちりの円盤がつつんでいます。'], d: [
        'フォーマルハウトは地球から約25光年はなれていて、まわりに広いちりの円盤があり、大きな目のように見えます。',
        '円盤の中にははっきりした環があり、科学者たちはそこで小惑星や彗星のようなものがぶつかり合っているかもしれないと考えています。',
        'フォーマルハウトは年齢が約4億年しかない、若い青白色の恒星です。'] },
      deneb: { n: 'デネブ', tag: '遠いのに明るい', f: [
        'デネブははくちょう座の「尾」です。地球から2,500光年以上もはなれているのにこんなに明るいので、ものすごく大きな星にちがいありません。'], d: [
        'デネブは地球から約2,600光年はなれていて、肉眼で見える星の中でいちばん遠く、いちばん明るい星のひとつです。',
        '直径が太陽の約200倍もある青白色の超巨星で、太陽の約10万倍もの光を出しています。',
        '夏の大三角の中で、デネブはいちばん遠い星で、はくちょう座の尾にあたります。'] },
      barnard: { n: 'バーナード星', tag: 'いちばん速く動く恒星', f: [
        'バーナード星は太陽から約6光年はなれた暗い赤色矮星です。空の上を「固有運動」がいちばん速く動く恒星です。'], d: [
        'バーナード星は太陽から約6光年はなれていて、ケンタウルス座α星系についで、わたしたちに2番めに近い恒星系です。',
        '赤色矮星で、太陽よりずっと小さく暗く、表面温度は約3,000 °Cです。',
        '空の上を毎年約10.3秒角動いていて、夜空で「固有運動」がいちばん速い恒星です。'] },
      andromeda: { n: 'アンドロメダ銀河', tag: 'いちばん近い大きな銀河', f: [
        'アンドロメダ銀河は、銀河系にいちばん近い大きな銀河です。',
        '地球から約250万光年はなれています。いま見えるその光は、人類が生まれる前にもう出発していたのです。',
        'とても遠いのに、月のない夜なら肉眼でも見えます。ぼんやりした小さな光のかたまりです。',
        '約45億年後、アンドロメダ銀河と銀河系はぶつかって合体し、もっと大きなひとつの銀河になります。'], d: [
        'アンドロメダ銀河は直径約20万光年の巨大な渦巻銀河で、銀河系より大きく、約1兆個の星があります。',
        '毎秒約110 kmの速さで銀河系に近づいています。ふたつのまわりには何十もの矮小銀河があります。',
        '空の上ではアンドロメダ銀河は満月よりずっと大きく見えますが、とても暗いので、双眼鏡や写真でないとよく見えません。'] },
      triangulum: { n: '三角座銀河', tag: '局部銀河群の一員', f: [
        '三角座銀河は局部銀河群で3番めに大きな銀河で、地球から約270万光年はなれています。'], d: [
        '三角座銀河は地球から約270万光年はなれ、直径は約6万光年で、局部銀河群で3番めに大きな銀河です。',
        '渦巻銀河で、中心に小さな棒のような構造があり、M33とも呼ばれています。',
        '局部銀河群の中では地球からかなり遠いほうで、とても暗い夜空でないと肉眼ではほとんど見えません。'] },
      lmc: { n: '大マゼラン雲', tag: '銀河系のともだち', f: [
        '大マゼラン雲は銀河系の小さな伴銀河で、地球から約16万光年はなれています。南半球からなら見つけやすいです。'], d: [
        '大マゼラン雲は直径約1.4万光年の不規則な矮小銀河で、銀河系から約16万光年はなれています。',
        '銀河系でいちばん大きな伴銀河のひとつです。1987年には、ここで肉眼でも見える超新星が爆発しました。',
        '南の空のカジキ座とかめ座のあたりにあり、南半球からしか見えません。'] },
      smc: { n: '小マゼラン雲', tag: '銀河系のともだち', f: [
        '小マゼラン雲は銀河系の小さな伴銀河で、地球から約20万光年はなれています。'], d: [
        '小マゼラン雲は直径約7,000光年の不規則な矮小銀河で、地球から約20万光年はなれています。',
        '大マゼラン雲とのあいだにはうすい「ガスの橋」がかかり、ふたつは互いのまわりをまわっているのかもしれません。',
        '小マゼラン雲には若い青い星がたくさんあり、今も新しい星が生まれ続けていることがわかります。'] },
      m51: { n: '子持ち銀河', tag: '美しい渦巻', f: [
        '子持ち銀河は美しく整った渦巻の腕を持っていて、地球から約2,300万光年はなれています。'], d: [
        '子持ち銀河は地球から約2,300万光年、直径約7.6万光年の渦巻銀河で、ほぼ正面から見えています。',
        'となりに小さな伴銀河NGC 5195があり、その重力が渦巻の腕をかき乱しています。',
        '子持ち銀河は、渦巻の形をしていることが最初にわかった銀河で、1845年にロス卿が望遠鏡で観測しました。'] },
      m81: { n: 'ボーデの銀河', tag: '明るい大きな銀河', f: [
        'ボーデの銀河は、地球から約1,200万光年はなれた、大きくて明るい渦巻銀河です。'], d: [
        'ボーデの銀河は地球から約1,200万光年、直径約9万光年の、大きくて明るい渦巻銀河です。',
        '近くの葉巻銀河（M82）と重力でたがいに影響し合い、まわりにはうすいガスが広がっています。',
        'ボーデの銀河は北の空でいちばん明るい銀河のひとつで、双眼鏡でも見ることができます。'] },
      m87: { n: 'M87', tag: '最初のブラックホール写真', f: [
        'この巨大な楕円銀河は地球から約5,300万光年はなれています。2019年に発表された、人類初のブラックホールの写真は、その中心を写したものです。'], d: [
        'M87は地球から約5,300万光年、直径約12万光年の、おとめ座銀河団でいちばん大きな銀河のひとつです。',
        '中心には太陽の約65億倍の質量を持つ超大質量ブラックホールがあり、数千光年の長さのジェットをふき出しています。',
        '2019年に発表された人類初のブラックホールの写真は、まさにこのブラックホールのまわりの明るい輪を写したものでした。'] },
      m104: { n: 'ソンブレロ銀河', tag: 'ソンブレロをかぶった銀河', f: [
        'ソンブレロ銀河は横から見た渦巻銀河で、広いつばのついた帽子をかぶっているように見えます。'], d: [
        'ソンブレロ銀河は地球から約3,000万光年、直径約5万光年の、真横から見える渦巻銀河です。',
        '中心には明るい核球がふくらみ、暗いちりの帯が真ん中を横切っていて、メキシコのソンブレロ（麦わら帽子）のように見えます。',
        'ソンブレロ銀河には球状星団がたくさんあり、科学者たちはまわりに潮汐星流も見つけています。'] },
      universe: { n: '宇宙', tag: 'すべてがそこにある', f: [
        '観測できる宇宙は、見えるすべて。約2兆の銀河があります。',
        '約138億年前に始まり、そのときからずっとふくらんでいます。',
        'いちばん遠いところの光は138億年かけて届きました。ぼくらは若い宇宙を見ています。'], d: [
        '宇宙の年齢は約138億年です。熱くてこい状態からふくらみ始めたのが「ビッグバン」です。',
        'ビッグバンは宇宙の中で起きた爆発ではなく、宇宙そのものが広がり続けているのです。銀河どうしはだんだん遠ざかっています。',
        '宇宙にある普通の物質は約5%だけです。ほとんどは、まだよくわかっていない暗黒物質と暗黒エネルギーです。',
        '太陽系は銀河系のごく小さな一部で、銀河系も宇宙にある約2兆の銀河のうちのひとつにすぎません。'] },
    },
  },
  de: {
    brand: 'Reise ins Universum', sub: 'Coniverse', journey: 'Reise', home: 'Zurück zur Erde',
    ladder: ['Planeten', 'Sonnensystem', 'Nahe Sterne', 'Milchstraße', 'Galaxien', 'Universum'],
    go: 'Flieg hin', home2: 'Nach Hause', close: 'Schließen', read: 'Lies mir vor', stop: 'Aufhören', more: 'Mehr erfahren',
    helpTitle: 'Wie es geht',
    help: ['Ziehen: umsehen', 'Scrollen oder mit zwei Fingern kneifen: zoomen. Zieh immer weiter zurück, bis das ganze Universum sichtbar ist!', 'Tippe einen Himmel oder seinen Namen: seine Geschichte hören', 'Doppeltippen: dorthin fliegen', 'Tippe die Stufen unten: eine Stufe nach der andern reisen'],
    speeds: ['Stillstand', 'Echtzeit', '1 Std./s', '6 Std./s', '1 Tag/s', '30 Tage/s', '1 Jahr/s'],
    loading: 'Das Universum wird erleuchtet…', graphicsTitle: 'Das Bild kommt zurück…', graphicsBody: 'Die Grafikkarte hat kurz gerastet. Das Bild ist gleich wieder da.',
    view: 'Dein Blick ist', noteLarge: 'Die großräumige Struktur ist anschaulich gemeint', noteStar: 'Ein nah gesehener Stern ist gemalt und viel größer als in Wirklichkeit',
    credit: 'Daten, Quellen und Lizenzen', musicPlay: 'Musik an', musicPause: 'Musik aus', viewSuffix: ' breit',
    types: { star: 'Stern', planet: 'Planet', dwarf: 'Zwergplanet', moon: 'Mond', belt: 'Ring kleiner Welten', comet: 'Komet', galaxy: 'Galaxie', group: 'Galaxien', universe: 'Universum', place: 'Ort' },
    kDia: 'Durchmesser', kSun: 'Von der Sonne', kEarth: 'Von der Erde', kDay: 'Tageslänge', kYear: 'Jahreslänge', kMoons: 'Bekannte Monde', kDist: 'Entfernung', kStars: 'Sterne', kTemp: 'Oberflächentemperatur',
    constellations: 'Sternbilder', day: 'Tage', hour: 'Stunden', year: 'Jahre', neighbors: 'Nachbarn der Sonne', solarSystem: 'Sonnensystem', nearby: 'Nahe Sterne', galaxies: 'Welt der Galaxien',
    startHint: 'Das ist die Erde, unser Zuhause. Scrolle oder kneife und leg los ins Universum!',
    genericStar: 'ist ein Stern. Sein Licht hat eine lange Reise hinter sich.', genericMoon: 'ist ein Mond. Er kreist um einen Planeten.',
    genericGalaxy: ['Das ist eine Galaxie: eine Familie von Hunderten von Milliarden Sternen, wie eine Stadt aus Sternen im Weltall.', 'Galaxien sind durch Millionen Lichtjahre fast leeren Raums getrennt.'],
    distLead: 'Sie ist etwa ', distLY: ' Lichtjahre entfernt.',
    creditBody: 'Code: unter menschlicher Anleitung mit KI-Unterstützung geschrieben (MIT-Lizenz). Eigene Geschichten und Texte: CC BY 4.0. Sterne: HYG (CC BY-SA 4.0). Galaxien: OpenNGC (CC BY-SA 4.0). Sternbilder: d3-celestial (BSD-3). Planetbilder: Solar System Scope (CC BY 4.0). Musik: „Frozen Star" von Kevin MacLeod (incompetech.com), CC BY 4.0. 3D-Engine: three.js (MIT). Vorlesestimme: lokal erzeugt mit NVIDIA Magpie TTS Multilingual (NVIDIA Open Model License) und als lokale MP3s gespeichert.',
    bodies: {
      sun: { n: 'Sonne', tag: 'Unser nächster Stern', f: [
        'Die Sonne ist ein Stern: eine riesige Kugel aus heißem Gas, meist Wasserstoff und Helium.',
        'Um sie kreisen acht Planeten und viele kleine Welten.',
        '99,8% von allem im Sonnensystem ist die Sonne. Die Erde ist nur eine winzige Kügelchen.'], d: [
        'Der Kern der Sonne ist etwa 15 Millionen °C heiß. Dort verschmelzen Wasserstoffkerne zu Helium und setzen riesige Energie frei – deshalb leuchtet und wärmt uns die Sonne.',
        'Ihre Oberfläche ist unruhig: Es gibt dunkle Sonnenflecken, helle Flares und riesige Ausbrüche, die koronale Massenauswürfe genannt werden. Sonnenstürme können Funksignale und Satelliten bei der Erde stören.',
        'Ihre Schwerkraft hält die acht Planeten, die Zwergplaneten, die Asteroiden und die Kometen als Sonnensystem zusammen.'] },
      mercury: { n: 'Merkur', tag: 'Der kleinste Planet', f: [
        'Merkur ist der Planet, der der Sonne am nächsten ist – und der kleinste.',
        'Seine Oberfläche ist voller Krater und sieht aus wie unser Mond.',
        'Tagsüber ist es so heiß, dass Blei schmilzt (430 °C), nachts sinkt die Temperatur auf −180 °C.',
        'Ein Jahr auf Merkur dauert nur 88 Erdentage.'], d: [
        'Merkur rast in nur 88 Tagen um die Sonne, schneller als jeder andere Planet – etwa 47 km pro Sekunde.',
        'Er hat fast keine Luft, deshalb ist der Unterschied zwischen Tag und Nacht größer als auf jedem anderen Planeten. Seine Oberfläche ist voller Krater, darunter das riesige Caloris-Becken.',
        'Obwohl Merkur der Sonne am nächsten ist, ist er nicht der heißeste Planet: Das ist Venus, die in dicker Luft eingehüllt ist.'] },
      venus: { n: 'Venus', tag: 'Der heißeste Planet', f: [
        'Venus ist der hellste Planet an unserem Nachthimmel. Sie sieht aus wie ein leuchtender Stern.',
        'Sie ist der heißeste Planet, etwa 465 °C, sogar heißer als Merkur. Ihre dicke Luft aus Kohlendioxid hält die Wärme wie eine Decke fest.',
        'Venus dreht sich rückwärts. Auf der Venus geht die Sonne im Westen auf.',
        'Ein Tag auf der Venus dauert länger als ihr Jahr.'], d: [
        'Venus ist fast so groß wie die Erde, deshalb nennt man sie auch den Schwesterplaneten der Erde. Dicke Wolken verbergen ihre Oberfläche; wir sehen nur die Wolkenoberseiten.',
        'Ihre Luft besteht fast nur aus Kohlendioxid, und die Wolken enthalten Schwefelsäure. Der Druck an der Oberfläche ist mehr als 90-mal so hoch wie auf der Erde, wie tief unten im Meer.',
        'Die Venus dreht sich einmal in 243 Erdentagen, braucht für eine Runde um die Sonne aber nur 225 Tage. Sowjetische Venera-Sonden landeten dort und schickten Bilder zurück.'] },
      earth: { n: 'Erde', tag: 'Unser Zuhause', f: [
        'Die Erde ist der dritte Planet von innen und der einzige mit einem Meer.',
        'Der Mond braucht 27 Tage für eine Runde um die Erde.',
        'Die Erde dreht sich in einem Tag. Ein Jahr ist ein Umlauf, 365 Tage.'], d: [
        'Im Inneren ist die Erde wie ein gekochtes Ei: In der Mitte liegt ein heißer Eisenkern, darüber eine dicke Schicht, der Mantel, und außen eine dünne Kruste.',
        'Die Luft um uns besteht meist aus Stickstoff und Sauerstoff. Sie schützt uns vor Strahlung aus dem All und hält die Erde warm genug für flüssiges Wasser.',
        'Die Erdoberfläche bewegt sich langsam: Die Kruste ist in Platten zerbrochen, und wo sie sich schieben, auseinanderziehen oder aneinander vorbeigleiten, entstehen Berge, tiefe Gräben und Erdbeben.'] },
      moon: { n: 'Mond', tag: 'Die Begleiterin', f: [
        'Der Mond ist der Mond der Erde, 384.000 km entfernt.',
        'Auf dem Mond ist keine Luft und kein Wasser. Der Tag ist heiß, die Nacht kalt.',
        'Der Mond zeigt uns immer dieselbe Seite.'], d: [
        'Der Mond entstand vor etwa 4,5 Milliarden Jahren: Wissenschaftler glauben, dass ein Körper von der Größe des Mars die junge Erde traf und sich die Trümmer zum Mond zusammenballten.',
        'Seine Oberfläche hat dunkle „Meere“, die Maria heißen, helle Hochländer und viele Krater. Die Maria sind kein Wasser: Es sind riesige Ebenen, die einst von Lava überflutet wurden.',
        'Ohne Luft schwankt der Mond zwischen etwa 120 °C am Tag und −130 °C in der Nacht. Astronauten haben dort Fußabdrücke und Messgeräte hinterlassen.'] },
      mars: { n: 'Mars', tag: 'Der rote Planet', f: [
        'Der Mars ist rot: von rostigem Sand.',
        'Der Olympus Mons ist 22 km hoch, der höchste Vulkan im Sonnensystem.',
        'Der Mars hat zwei kleine Monde: Phobos und Deimos.'], d: [
        'Der Mars ist etwa halb so breit wie die Erde. Seine Luft ist sehr dünn und besteht größtenteils aus Kohlendioxid. Deshalb kann es am Mittag trotz der größeren Entfernung von der Sonne manchmal etwa 20 °C warm werden.',
        'Der Olympus Mons ist etwa 22 km hoch und 600 km breit – viel größer als der Mount Everest. Daneben erstreckt sich das Valles Marineris über mehr als 4.000 km; es ist eine der größten Schluchten im Sonnensystem.',
        'Der Mars hat Eiskappen an den Polen, und im Boden steckt gefrorenes Wasser. Wissenschaftler suchen nach Spuren, ob dort früher Leben existiert haben könnte.',
        'Rover wie Curiosity und Perseverance erforschen seine Oberfläche, und auch Chinas Mission Tianwen-1 hat den Mars erreicht.'] },
      phobos: { n: 'Phobos', generic: 'moon' },
      deimos: { n: 'Deimos', generic: 'moon' },
      jupiter: { n: 'Jupiter', tag: 'Der größte Planet', f: [
        'Jupiter ist ein Gasriese, schwerer als alle andern Planeten zusammen.',
        'Der Große Rote Fleck ist ein Sturm, größer als die Erde.',
        'Jupiter hat mehr als 90 Monde. Ganymed ist größer als Merkur.'], d: [
        'Jupiter ist ein Gasriese, der größtenteils aus Wasserstoff und Helium besteht und keine feste Oberfläche hat. Wolken aus Ammoniakeis bilden seine hellen und dunklen Streifen.',
        'Seine starke Schwerkraft wirkt wie ein riesiger Staubsauger: Sie fängt viele Kometen und Asteroiden ab und schützt vielleicht das Leben auf der Erde.',
        'Jupiter hat mehr als 90 Monde. Die vier größten – Io, Europa, Ganymed und Kallisto – entdeckte Galileo 1610 mit einem Teleskop.',
        'Jupiters Magnetfeld ist sehr stark, und um seine Pole leuchten Polarlichter, die viel größer sind als die der Erde.'] },
      io: { n: 'Io', tag: 'Die meisten Vulkane', f: [
        'Io hat mehr Vulkane als jeder andere Himmelskörper im Sonnensystem. Schwefel färbt es gelb und orange.'], d: [
        'Io hat mehr als 400 aktive Vulkane und ist damit der vulkanisch aktivste Himmelskörper im Sonnensystem. Bei manchen Ausbrüchen schießt Gas hunderte Kilometer hoch.',
        'Die Wärme kommt von Jupiters Schwerkraft, die an Io zieht und zerrt, während er um den Planeten läuft – zusammen mit den anderen Monden. Diese innere Reibung hält ihn im Inneren flüssig.',
        'Io ist etwa so groß wie unser Mond.'] },
      europa: { n: 'Europa', tag: 'Ein Ozean unter Eis', f: [
        'Unter Europas Eisschicht verbirgt sich ein tiefer Ozean. Viele Wissenschaftler glauben, dass dort Leben möglich sein könnte.'], d: [
        'Europa ist von einer glatten Eisschicht bedeckt. Darunter könnte ein salziger Ozean liegen, bis zu 100 km tief, mit mehr Wasser als alle irdischen Ozeane zusammen.',
        'Wissenschaftler glauben, dass Europa Wasser und Wärme hat – die Zutaten, die Leben möglich machen könnten.',
        'Die Raumsonde Europa Clipper der NASA ist unterwegs, um Eis und verborgenen Ozean aus der Nähe zu erforschen.'] },
      ganymede: { n: 'Ganymed', tag: 'Der größte Mond', f: [
        'Ganymed ist der größte Mond im Sonnensystem. Er ist größer als der Planet Merkur.'], d: [
        'Ganymed ist der größte Mond im Sonnensystem, etwa 5.268 km breit – größer als der Planet Merkur und viel größer als Pluto.',
        'Er ist der einzige bekannte Mond mit einem eigenen Magnetfeld, deshalb gibt es auch an seinen Polen Polarlichter.',
        'Ganymeds Oberfläche hat alte dunkle Flecken und hellere, zerfurchte Gebiete aus Gestein und Eis. 1996 entdeckte das Hubble-Weltraumteleskop Hinweise auf eine sehr dünne Atmosphäre.'] },
      callisto: { n: 'Kallisto', tag: 'Voller Krater', f: [
        'Kallisto ist übersät mit Kratern. Er ist einer der am stärksten verkraterten Himmelskörper, die wir kennen.'], d: [
        'Kallisto ist fast vollständig mit Kratern bedeckt. Seine Oberfläche ist sehr alt und sieht aus wie eine Mischung aus den Hochländern des Mondes und dem dunklen Kern eines Kometen.',
        'Unter seiner Eiskruste könnte sich ein Ozean verbergen. Weil Kallisto weiter von Jupiter entfernt läuft, bekommt er weniger Strahlung – das macht ihn zu einem möglichen Ziel für künftige Erkundung.',
        'Mit etwa 4.821 km Durchmesser ist Kallisto der drittgrößte Mond im Sonnensystem.'] },
      saturn: { n: 'Saturn', tag: 'Der Planet mit Ringen', f: [
        'Saturn ist berühmt für seine schönen Ringe.',
        'Die Ringe bestehen aus unzähligen Eis- und Gesteinsstücken, von Sandkorn bis hausgroß.',
        'Saturn ist riesig, aber leicht: dichter als Wasser wird er nie. Über 270 Monde.'], d: [
        'Saturns Ringe breiten sich über etwa 280.000 km aus, sind aber oft nur einige zehn Meter bis einen Kilometer dick – wie ein riesiges Blatt Papier.',
        'Saturn ist ein Gasriese mit Streifen und riesigen Stürmen. An seinem Nordpol wirbelt ein seltsamer sechseckiger Sturm, der seit Jahren anhält.',
        'Sein größter Mond Titan hat eine dicke Atmosphäre, und der eisige Enceladus schleudert Wasserfontänen aus einem Ozean unter seinem Eis.',
        'Im Jahr 2017 beendete die Raumsonde Cassini ihre Mission, indem sie in Saturns Atmosphäre stürzte.'] },
      titan: { n: 'Titan', tag: 'Der Mond mit Seen', f: [
        'Titan hat eine dicke Atmosphäre und außerdem Seen und Flüsse aus flüssigem Methan.'], d: [
        'Titan ist der zweitgrößte Mond im Sonnensystem, größer als Merkur, und der einzige Mond mit einer dichten Atmosphäre. Seine Luft besteht größtenteils aus Stickstoff und sieht orange aus.',
        'Auf seiner Oberfläche ist es sehr kalt, etwa −180 °C. Flüssiges Methan und Ethan bilden dort Seen und Flüsse, und es regnet sogar Methan.',
        'Im Jahr 2005 landete die Sonde Huygens auf Titan und schickte die ersten Bilder von der Oberfläche zur Erde.'] },
      enceladus: { n: 'Enceladus', generic: 'moon' },
      mimas: { n: 'Mimas', generic: 'moon' },
      tethys: { n: 'Tethys', generic: 'moon' },
      dione: { n: 'Dione', generic: 'moon' },
      rhea: { n: 'Rhea', generic: 'moon' },
      iapetus: { n: 'Iapetus', tag: 'Der Mond mit zwei Gesichtern', f: [
        'Eine Seite von Iapetus ist hell, die andere dunkel – wie eine halbe Maske. Für eine Runde um Saturn braucht er 79 Tage.'], d: [
        'Eine Seite von Iapetus ist so dunkel wie Kohle, die andere dagegen hell vom Eis. Die Grenze zwischen hell und dunkel ist scharf.',
        'Ein Bergrücken von etwa 13 km Höhe läuft entlang eines großen Teils seines Äquators – wie die Naht einer Walnuss.',
        'Iapetus hat einen Durchmesser von etwa 1.470 km und braucht 79 Tage für eine Runde um Saturn.'] },
      uranus: { n: 'Uranus', tag: 'Der liegende Planet', f: [
        'Uranus ist ein blaugrüner Eisriese. Methan in seiner Atmosphäre gibt ihm die blaue Farbe.',
        'Uranus rollt auf der Seite: Seine Achse ist um etwa 98° geneigt, vielleicht weil vor langer Zeit etwas mit ihm zusammengestoßen ist.',
        'Er war der erste mit einem Teleskop entdeckte Planet, im Jahr 1781.',
        'Ein Jahr auf Uranus dauert 84 Erdenjahre.'], d: [
        'Uranus ist ein Eisriese, der größtenteils aus Eis aus Wasser, Ammoniak und Methan besteht. Er ist sehr weit von der Sonne entfernt, seine Oberflächentemperatur liegt bei etwa −200 °C.',
        'Seine Achse ist um etwa 98° geneigt, deshalb rollt er auf der Seite um die Sonne. Jeder Pol zeigt 42 Jahre lang zur Sonne und hat Tag, danach folgen 42 Jahre Nacht.',
        'Uranus hat 28 bekannte Monde und 13 schwache Ringe. Seine Monde sind nach Figuren aus Werken von Shakespeare und Alexander Pope benannt.',
        'William Herschel entdeckte den Planeten im Jahr 1781.'] },
      titania: { n: 'Titania', generic: 'moon' },
      oberon: { n: 'Oberon', generic: 'moon' },
      ariel: { n: 'Ariel', generic: 'moon' },
      umbriel: { n: 'Umbriel', generic: 'moon' },
      miranda: { n: 'Miranda', tag: 'Der Mond mit der höchsten Klippe', f: [
        'Miranda hat eine etwa 20 km hohe Klippe – die höchste bekannte Klippe im Sonnensystem.'], d: [
        'Miranda ist nur etwa 470 km breit, doch seine Oberfläche ist ein Puzzle aus Schluchten, Verwerfungen und hohen Hochebenen.',
        'Seine Verona Rupes ist eine etwa 20 km hohe Klippe – mehr als doppelt so hoch wie der Mount Everest und die höchste bekannte Klippe im Sonnensystem.',
        'Miranda ist ein Mond des Uranus. Als die Raumsonde Voyager 2 im Jahr 1986 vorbeiflog, wurde er aus der Nähe aufgenommen.'] },
      neptune: { n: 'Neptun', tag: 'Der äußerste Planet', f: [
        'Neptun ist der Planet, der der Sonne am fernsten ist. Methan in seiner Atmosphäre macht ihn tiefblau.',
        'Neptun hat die schnellsten Winde im Sonnensystem: über 2.000 km pro Stunde.',
        'Neptun wurde mit Mathematik gefunden. Im Jahr 1846 wussten Astronomen durch eine Berechnung, wo sie suchen mussten.',
        'Ein Jahr auf Neptun dauert 165 Erdenjahre. Seit seiner Entdeckung hat er gerade erst eine Runde geschafft.'], d: [
        'Neptun ist ein Eisriese, etwa so groß wie Uranus, aber schwerer. Methan in seiner Atmosphäre gibt ihm eine tiefblaue Farbe.',
        'Seine Winde können schneller als 2.000 km pro Stunde blasen – die schnellsten im Sonnensystem. Er hatte auch einen riesigen Sturm namens Großer Dunkler Fleck.',
        'Neptun hat 16 bekannte Monde. Sein größter, Triton, ist eiskalt und besitzt trotzdem Stickstoff-Geysire.',
        'Im Jahr 1846 berechneten Le Verrier und Adams unabhängig voneinander aus kleinen Störungen in der Uranusbahn, wo Neptun sein musste – und man fand ihn dort.'] },
      triton: { n: 'Triton', tag: 'Der rückwärts laufende Mond', f: [
        'Triton ist Neptuns größter Mond. Er läuft um Neptun in die entgegengesetzte Richtung als die meisten Monde.'], d: [
        'Triton ist der siebtgrößte Mond im Sonnensystem, etwas kleiner als unser Mond. Seine Oberfläche ist mit hellem Stickstoff- und Methaneis bedeckt.',
        'Er läuft um Neptun rückwärts, verglichen mit den meisten Monden. Wissenschaftler vermuten, dass er ein Objekt aus dem Kuipergürtel ist, das Neptun vor langer Zeit eingefangen hat.',
        'Seine Oberfläche ist etwa −235 °C kalt – eine der kältesten, die im Sonnensystem gemessen wurden. Trotzdem brechen dort noch Stickstoffgeysire aus.',
        'Neptun hat 16 bekannte Monde, und Triton ist der größte.'] },
      proteus: { n: 'Proteus', generic: 'moon' },
      pluto: { n: 'Pluto', tag: 'Ein Zwergplanet im Kuipergürtel', f: [
        'Pluto lebt im Kuipergürtel am Rand des Sonnensystems. Er ist ein Zwergplanet.',
        'Er hat eine riesige herzförmige Region aus Eis.',
        'Pluto ist kleiner als unser Mond und hat doch 5 Monde. Sein größter Mond, Charon, ist halb so groß wie Pluto.',
        'Im Jahr 2006 änderten Astronomen Plutos Einordnung von „Planet“ zu „Zwergplanet“.',
        'Im Jahr 2015 flog die Raumsonde New Horizons an Pluto vorbei und machte ein Foto von ihm.'], d: [
        'Pluto ist sehr weit von der Sonne entfernt, im Durchschnitt etwa 5,9 Milliarden km. Das Sonnenlicht braucht etwa fünfeinhalb Stunden bis zu ihm.',
        'Seine Oberfläche ist extrem kalt, etwa −230 °C, und mit Stickstoff-, Methan- und Kohlenmonoxideis bedeckt. Seine herzförmige Tombaugh-Region fällt besonders auf.',
        'Pluto braucht 248 Jahre für eine Runde um die Sonne. Seine Bahn ist geneigt und gestreckt, sodass er der Sonne manchmal näher kommt als Neptun.',
        'Pluto und Charon bilden ein Paar, dessen gemeinsamer Schwerpunkt außerhalb von Pluto liegt.'] },
      charon: { n: 'Charon', tag: 'Plutos Mond', f: [
        'Charon ist Plutos größter Mond und halb so groß wie Pluto. Die beiden zeigen einander immer dieselbe Seite.'], d: [
        'Charon ist Plutos größter Mond, etwa 1.212 km breit – mehr als halb so breit wie Pluto selbst.',
        'Charon und Pluto umkreisen einander und zeigen einander immer dieselbe Seite, wie zwei Tänzer, die Händchen halten.',
        'An seinem Nordpol liegt eine rötliche Kappe namens Mordor aus gefrorenem Methan.'] },
      ceres: { n: 'Ceres', tag: 'König des Asteroidengürtels', f: [
        'Ceres ist der größte Himmelskörper im Asteroidengürtel und der sonnennächste Zwergplanet.'], d: [
        'Ceres ist etwa 940 km breit und der größte Himmelskörper im Asteroidengürtel. Er enthält etwa ein Drittel der gesamten Masse des Gürtels.',
        'Er besteht aus Gestein und Eis, und unter seiner Oberfläche könnte sich ein Ozean verbergen.',
        'Die Raumsonde Dawn der NASA startete 2007 und schwenkte 2015 in eine Umlaufbahn um Ceres ein. Dort entdeckte sie helle Salzablagerungen und Eisvulkane.'] },
      asteroids: { n: 'Asteroidengürtel', tag: 'Zwischen Mars und Jupiter', f: [
        'Der Asteroidengürtel liegt zwischen Mars und Jupiter. In ihm kreisen Millionen von Gesteinsbrocken.',
        'Obwohl wir „Gürtel“ sagen, ist er größtenteils leerer Raum. Benachbarte Brocken sind Hunderttausende Kilometer voneinander entfernt.',
        'Alles im Gürtel zusammen ist viel leichter als der Mond.'], d: [
        'Der größte Himmelskörper im Gürtel ist Ceres, etwa 940 km breit und als Zwergplanet eingestuft. Die nächstgrößten sind Vesta und Pallas.',
        'Diese Gesteinsbrocken sind Überbleibsel aus der frühen Zeit des Sonnensystems. Jupiters starke Schwerkraft störte sie so, dass sie sich nie zu einem Planeten zusammenschlossen.',
        'Manche Asteroiden kommen auf ihren Bahnen der Erde nahe. Wissenschaftler beobachten sie und erforschen, wie wir unseren Planeten schützen können.'] },
      kuiper: { n: 'Kuipergürtel', tag: 'Hinter Neptun', f: [
        'Der Kuipergürtel liegt hinter Neptun, 30 bis 50 Mal so weit von der Sonne entfernt wie die Erde.',
        'Er ist voller kleiner eisiger Welten. Der Zwergplanet Pluto lebt hier.',
        'Viele Kometen starten hier und machen sich dann auf den Weg zur Sonne.'], d: [
        'Der Kuipergürtel ist ein zweiter, eisiger Gürtel hinter dem Asteroidengürtel, außerhalb der Neptunbahn.',
        'Er enthält Zwergplaneten wie Pluto, Haumea, Makemake und Eris sowie unzählige eisige Gesteinsbrocken.',
        'Objekte des Kuipergürtels sind wie Fossilien aus der Frühzeit des Sonnensystems. Ihr Studium hilft uns zu verstehen, wie es entstanden ist.',
        'Die Raumsonde New Horizons der NASA flog 2015 an Pluto vorbei und später an einem Kuipergürtel-Objekt namens Arrokoth.'] },
      halley: { n: 'Halleyscher Komet', tag: 'Kommt alle 76 Jahre wieder', f: [
        'Der Halleysche Komet besucht die Erde etwa alle 76 Jahre.',
        'Zuletzt kam er 1986. Sein nächster Besuch ist im Jahr 2061.',
        'Ein Komet hat einen langen Schweif, und der Schweif zeigt immer von der Sonne weg.'], d: [
        'Der Halleysche Komet ist ein „schmutziger Schneeball“ aus Eis, Staub und Gestein, geformt wie eine Erdnuss und etwa 15 km lang.',
        'Er ist ein kurzperiodischer Komet mit einer sehr lang gestreckten Bahn: Am weitesten entfernt ist er jenseits von Neptun, am nächsten kommt er innerhalb der Erdbahn.',
        'Der britische Astronom Edmond Halley berechnete 1705, dass er 1758 zurückkehren würde. Er erlebte es nicht mehr, aber der Komet kam wie vorhergesagt zurück und wurde nach ihm benannt.',
        'Sein nächster Besuch ist 2061 – denk daran, nach oben zu schauen!'] },
      milkyway: { n: 'Milchstraße', tag: 'Unsere Sternenstadt', f: [
        'Die Milchstraße ist unsere Galaxie: Hunderte Milliarden Sterne in Spiralen.',
        'Sie ist rund 100.000 Lichtjahre breit; die Sonne sitzt 26.000 Lichtjahre vom Zentrum.',
        'Der Band am Nachthimmel ist die Spirale von innen gesehen.'], d: [
        'Die Milchstraße gehört zu einer kleinen Familie namens Lokale Gruppe, zusammen mit der Andromedagalaxie, der Dreiecksgalaxie und Dutzenden Zwerggalaxien.',
        'Junge Sterne in der Scheibe leuchten blau-weiß, und leuchtende Gaswolken namens Nebel in den Spiralarmen sind die Orte, an denen neue Sterne geboren werden.',
        'Im Zentrum sitzt ein Schwarzes Loch namens Sagittarius A*, etwa 4 Millionen Mal so massereich wie die Sonne. Sein erstes Bild wurde 2022 veröffentlicht.',
        'Wissenschaftler erwarten, dass Milchstraße und Andromeda in etwa 4,5 Milliarden Jahren zusammentreffen und verschmelzen.'] },
      sol: { n: 'Sonne', tag: 'Ein Stern unter vielen', f: [
        'Aus der Ferne ist die Sonne nur ein gewöhnlicher gelber Stern.',
        'Der nächste Stern zur Sonne ist Proxima Centauri, etwa 4,24 Lichtjahre entfernt.',
        'Würde man Sonne und Proxima auf Tischtennisbälle schrumpfen, lägen sie etwa 1.100 km voneinander entfernt.'], d: [
        'Die Sonne sieht gelb aus, aber ihr Licht ist fast weiß; erst durch die Lufthülle der Erde wirkt es vom Boden aus gelblicher.',
        'Die Sonne hat einen Durchmesser von etwa 1,4 Millionen km – 109 Erden nebeneinander – und enthält mehr als 99,8% der Masse des Sonnensystems.',
        'Unter den etwa 200 Milliarden Sternen der Milchstraße ist die Sonne ein gewöhnlicher Stern mittlerer Größe, etwa 4,6 Milliarden Jahre alt.'] },
      proxima: { n: 'Proxima Centauri', tag: 'Der nächste Stern', f: [
        'Der der Sonne nächste Stern ist Proxima Centauri, etwa 4,24 Lichtjahre weg.',
        'Er hat einen Planeten, Proxima b, wo Leben möglich sein könnte.',
        'Sogar das schnellste Raumschiff bräuchte Zehntausende Jahre.'], d: [
        'Proxima Centauri ist ein Roter Zwerg, nur etwa ein Siebtel so breit wie die Sonne. Seine Oberfläche ist etwa 3.000 °C heiß, viel kühler als die Sonne.',
        'Er ist etwa 4,24 Lichtjahre von uns entfernt – rund 40 Billionen km. Selbst Licht braucht mehr als vier Jahre bis zu uns.',
        'Proxima b liegt in der bewohnbaren Zone seines Sterns und umrundet ihn in etwa 11 Tagen. Er könnte etwas schwerer als die Erde sein. Ob dort Leben möglich ist, muss noch viel genauer untersucht werden.',
        'Proxima ist eigentlich Teil des Sternsystems Alpha Centauri und dessen uns nächster Stern.'] },
      alphacen: { n: 'Alpha Centauri', tag: 'Das nächste Sternsystem', f: [
        'Alpha Centauri ist das nächste Sternsystem zur Sonne, im Sternbild Zentaur.',
        'Es enthält drei Sterne: zwei sonnenähnliche Sterne und den Roten Zwerg Proxima Centauri.'], d: [
        'Alpha Centauri ist etwa 4,37 Lichtjahre entfernt. Seine beiden Hauptsterne, Alpha Centauri A und B, umkreisen einander einmal in 79 Jahren.',
        'Der Rote Zwerg Proxima Centauri ist weit von den beiden entfernt, aber durch die Schwerkraft noch an sie gebunden.',
        'Alpha Centauri ist der dritthellste Stern am Nachthimmel, und man kann ihn nur von der Südhalbkugel aus sehen.'] },
      sirius: { n: 'Sirius', tag: 'Der hellste Stern am Nachthimmel', f: [
        'Sirius ist der hellste Stern am Nachthimmel, im Sternbild Großer Hund.',
        'Er ist 8,6 Lichtjahre entfernt.',
        'Sirius ist eigentlich ein Doppelstern: ein großer heller Stern und ein kleiner Weißer Zwerg.'], d: [
        'Sirius ist etwa 8,6 Lichtjahre entfernt und der hellste Stern am Nachthimmel. Er leuchtet so hell, weil er sehr leuchtkräftig und ziemlich nah ist.',
        'Sein Begleiter Sirius B ist ein Weißer Zwerg: etwa so breit wie die Erde, aber fast so massereich wie die Sonne.',
        'Die alten Ägypter merkten, dass die Nilschwemme bevorstand, wenn Sirius kurz vor der Morgendämmerung aufging.'] },
      betelgeuse: { n: 'Beteigeuze', tag: 'Ein Roter Überriese', f: [
        'Beteigeuze ist ein Roter Überriese: der rote Stern an Orions „linker Schulter“.',
        'Er ist so riesig, dass er Merkur, Venus, Erde und Mars verschlingen würde, stünde er an der Stelle der Sonne.',
        'Vielleicht explodiert er eines Tages als Supernova. Dann würde er so hell leuchten wie der Vollmond.'], d: [
        'Beteigeuze ist etwa 700 Mal so breit wie die Sonne. An der Stelle der Sonne würde er fast bis zur Jupiterbahn reichen.',
        'Er ist ein Überriese nahe dem Ende seines Lebens. Riesige Blasen wirbeln auf seiner Oberfläche und lassen seine Helligkeit schwanken. 2019/2020 wurde er plötzlich dunkler, teilweise weil Staub ihn verdeckte.',
        'Astronomen erwarten, dass er irgendwann als Supernova explodiert – aber wahrscheinlich erst in mindestens 100.000 Jahren. Du brauchst dir jetzt keine Sorgen zu machen.'] },
      polaris: { n: 'Polarstern', tag: 'Weist nach Norden', f: [
        'Der Polarstern steht fast genau über dem Nordpol der Erde.',
        'Wenn du ihn nachts findest, kannst du dich orientieren: Seine Richtung ist Norden.',
        'Der Polarstern ist etwa 433 Lichtjahre entfernt.'], d: [
        'Der Polarstern ist eigentlich ein Dreifachsternsystem. Sein Hauptstern ist ein gelber Überriese, etwa 433 Lichtjahre entfernt.',
        'Die Erdachse taumelt langsam mit einem Zyklus von etwa 26.000 Jahren. Darum bleibt der Polarstern nicht für immer der Polarstern. In etwa 12.000 Jahren übernimmt die Wega seinen Platz.',
        'Weil er fast genau über dem Nordpol steht, scheint der Polarstern stillzustehen, während sich die anderen Sterne um ihn drehen.'] },
      vega: { n: 'Wega', tag: 'Der Weberstern', f: [
        'Die Wega ist der hellste Stern in der Leier. In einer chinesischen Sage ist sie das Webermädchen.',
        'Sie und der Kuhhirtenstern stehen auf gegenüberliegenden Seiten der Milchstraße.',
        'Die Wega ist einer der hellsten Sterne am Sommerhimmel, 25 Lichtjahre entfernt.'], d: [
        'Die Wega ist etwa 25 Lichtjahre entfernt, etwa 2,5 Mal so breit wie die Sonne, mit einer Oberflächentemperatur von rund 9.600 °C.',
        'Sie dreht sich so schnell, dass ihr Äquator einmal in etwa 12,5 Stunden umläuft. Dadurch baucht sich der Stern in der Mitte auf.',
        'Eine Staubscheibe umkreist die Wega, und Astronomen glauben, dass sich dort Planeten bilden könnten.'] },
      altair: { n: 'Altair', tag: 'Der Kuhhirtenstern', f: [
        'Altair ist der hellste Stern im Adler. In China kennt man ihn als Kuhhirtenstern.',
        'Er blickt über die Milchstraße hinweg zur Wega.',
        'Altair ist etwa 16,7 Lichtjahre entfernt. Er dreht sich so schnell, dass er sich in weniger als 10 Stunden einmal um sich selbst dreht.'], d: [
        'Altair ist etwa 16,7 Lichtjahre entfernt und etwa 1,8 Mal so breit wie die Sonne.',
        'Er dreht sich extrem schnell – einmal in weniger als 10 Stunden. Dadurch wölbt sich sein Äquator nach außen, und seine Pole sind heißer und abgeflachter.',
        'Altair hat zwei schwächere Begleitsterne und ist der hellste Stern im Adler.'] },
      arcturus: { n: 'Arktur', tag: 'Der hellste Stern des Nordhimmels', f: [
        'Arktur ist der hellste Stern am Nachthimmel der Nordhalbkugel, etwa 37 Lichtjahre entfernt. Er ist ein oranger Riese.'], d: [
        'Arktur ist ein oranger Riese, etwa 25 Mal so breit wie die Sonne, mit einer kühleren Oberfläche.',
        'Er hat den Wasserstoff in seinem Kern verbraucht und schwillt an und wird heller – er nähert sich dem Ende seines Lebens.',
        'Arktur ist etwa 37 Lichtjahre entfernt und der hellste Stern am Nachthimmel der Nordhalbkugel. Im Frühling findest du ihn leicht, wenn du der Biegung des Stiels vom Großen Wagen folgst.'] },
      rigel: { n: 'Rigel', tag: 'Ein Blauer Überriese', f: [
        'Rigel ist der blau-weiße Stern an Orions „rechtem Fuß“. Er leuchtet etwa 120.000 Mal heller als die Sonne.'], d: [
        'Rigel ist etwa 860 Lichtjahre entfernt: ein Blauer Überriese, mehr als 70 Mal so breit wie die Sonne.',
        'Er ist sehr jung, erst etwa 8 Millionen Jahre alt, und doch schon nahe dem Ende seines Lebens. Sein Licht ist blau-weiß und kommt von einer Oberfläche mit etwa 12.000 °C.',
        'Rigel ist ein Mehrfachsternsystem mit mindestens zwei schwächeren Begleitern.'] },
      aldebaran: { n: 'Aldebaran', tag: 'Das Auge des Stiers', f: [
        'Aldebaran ist ein orange-roter Stern im Stier. Er sieht aus wie das glühende rote Auge des Stiers.'], d: [
        'Aldebaran ist etwa 65 Lichtjahre entfernt und 44 Mal so breit wie die Sonne – ein oranger Riese.',
        'Er ist der hellste Stern im Stier. Sein Name bedeutet „der Nachfolger“, weil er nach den Plejaden aufsteigt.',
        'Um Aldebaran wurden keine Planeten gefunden, aber seine Atmosphäre wallt auf eine langsame, für einen Riesen ungewöhnliche Weise.'] },
      antares: { n: 'Antares', tag: 'Der Rivale des Mars', f: [
        'Antares ist ein roter Überriese im Skorpion. Sein Name bedeutet „Rivale des Mars“, weil beide dieselbe rote Farbe haben.'], d: [
        'Antares ist etwa 550 Lichtjahre entfernt: ein Roter Überriese, etwa 700 Mal so breit wie die Sonne.',
        'Wie Beteigeuze steht er nahe dem Ende seines Lebens und wird eines Tages als Supernova explodieren.',
        'Antares hat einen blauen Begleitstern, der im Teleskop sichtbar ist – wie ein blauer Edelstein neben einer roten Flamme.'] },
      canopus: { n: 'Canopus', tag: 'Ein heller Stern des Südhimmels', f: [
        'Canopus ist der zweithellste Stern am Nachthimmel. Von der Nordhalbkugel aus ist er schwer zu sehen.'], d: [
        'Canopus ist etwa 310 Lichtjahre entfernt: ein strahlend weißer Überriese, etwa 70 Mal so breit wie die Sonne.',
        'Er ist viel weiter entfernt als Sirius und trotzdem sehr hell. Das heißt, er leuchtet etwa 10.000 Mal so stark wie die Sonne.',
        'Im alten China galt Canopus als Symbol für ein langes Leben. Er ist nur von niedrigen Breiten aus zu sehen.'] },
      capella: { n: 'Capella', tag: 'Ein heller Stern im Fuhrmann', f: [
        'Capella ist der hellste Stern im Fuhrmann. Eigentlich sind es vier Sterne, die eng beieinanderstehen.'], d: [
        'Capella ist etwa 43 Lichtjahre entfernt und eigentlich ein System aus vier Sternen in zwei Paaren.',
        'Seine beiden größten gelben Riesen sehen sich sehr ähnlich und umkreisen einander alle 104 Tage.',
        'Capella ist gelblich-weiß und der hellste Stern im Fuhrmann. Am Winterhimmel fällt er besonders auf.'] },
      spica: { n: 'Spica', tag: 'Ein heller Stern in der Jungfrau', f: [
        'Spica ist der hellste Stern in der Jungfrau: zwei blaue Sterne, die schnell umeinander kreisen.'], d: [
        'Spica ist etwa 250 Lichtjahre entfernt: ein Paar blauer Sterne, die einander in nur etwa 4 Tagen umkreisen.',
        'Die beiden Sterne stehen sich so nahe, dass ihre Schwerkraft sie etwas in Eiform streckt.',
        'Spica ist der hellste Stern in der Jungfrau.'] },
      pollux: { n: 'Pollux', tag: 'Einer der Zwillinge', f: [
        'Pollux bildet den Kopf eines Zwillings im Sternbild Zwillinge. Er ist ein oranger Riese.'], d: [
        'Pollux ist etwa 34 Lichtjahre entfernt: ein oranger Riese, etwa neun Mal so breit wie die Sonne.',
        'Er hat mindestens einen Planeten, Pollux b, der etwa dreimal so massereich ist wie Jupiter.',
        'Im Sternbild Zwillinge sehen Pollux und Castor aus wie ein Zwillingspaar, wobei Pollux etwas heller ist.'] },
      regulus: { n: 'Regulus', tag: 'Der kleine König', f: [
        'Regulus ist der hellste Stern im Löwen. Sein Name bedeutet „kleiner König“.'], d: [
        'Regulus ist etwa 79 Lichtjahre entfernt und dreht sich so schnell, dass er sich in weniger als 16 Stunden einmal um sich selbst dreht. Dadurch ist er sichtbar abgeflacht.',
        'Er ist ein junger blau-weißer Stern mit einer Oberflächentemperatur von etwa 12.000 °C.',
        'Regulus hat einen schwachen Begleiter, der ein Weißer Zwerg sein könnte.'] },
      fomalhaut: { n: 'Fomalhaut', tag: 'Der einsame Herbststern', f: [
        'Fomalhaut ist einer der wenigen hellen Sterne am Südhimmel im Herbst. Um ihn herum liegt eine Staubscheibe.'], d: [
        'Fomalhaut ist etwa 25 Lichtjahre entfernt und von einer breiten Staubscheibe umgeben, die wie ein riesiges Auge aussieht.',
        'Die Scheibe hat einen scharfen, hellen Ring. Dort könnten kleine Körper wie Asteroiden und Kometen zusammenstoßen.',
        'Fomalhaut ist ein junger blau-weißer Stern, erst etwa 400 Millionen Jahre alt.'] },
      deneb: { n: 'Deneb', tag: 'Weit entfernt und doch hell', f: [
        'Deneb ist der „Schweif“ des Schwans. Er ist mehr als 2.500 Lichtjahre entfernt und leuchtet doch so hell – er muss also enorm groß sein.'], d: [
        'Deneb ist etwa 2.600 Lichtjahre entfernt und einer der fernsten Sterne, die man mit bloßem Auge sehen kann.',
        'Er ist ein blau-weißer Überriese, etwa 200 Mal so breit wie die Sonne, und leuchtet etwa 100.000 Mal heller.',
        'Im Sommerdreieck ist Deneb der fernste Stern – der Schweif des Schwans.'] },
      barnard: { n: 'Barnards Stern', tag: 'Der schnellste Stern', f: [
        'Barnards Stern ist etwa 6 Lichtjahre entfernt. Er ist ein schwacher Roter Zwerg und bewegt sich schneller über den Himmel als jeder andere Stern.'], d: [
        'Barnards Stern ist etwa 6 Lichtjahre entfernt und das zweitnächste Sternsystem zur Sonne nach Alpha Centauri.',
        'Er ist ein Roter Zwerg, viel kleiner und schwächer als die Sonne, mit einer Oberflächentemperatur von etwa 3.000 °C.',
        'Er wandert jedes Jahr etwa 10,3 Bogensekunden über den Himmel – schneller als jeder andere Stern.'] },
      andromeda: { n: 'Andromedagalaxie', tag: 'Die nächste große Galaxie', f: [
        'Die Andromedagalaxie ist die nächste große Galaxie zur Milchstraße.',
        'Sie ist etwa 2,5 Millionen Lichtjahre entfernt. Das Licht, das du siehst, machte sich auf den Weg, bevor es Menschen gab.',
        'Sie ist so weit entfernt, und doch kann man sie in einer mondlosen Nacht mit bloßem Auge als schwachen Fleck sehen.',
        'In etwa 4,5 Milliarden Jahren werden die Andromedagalaxie und die Milchstraße zusammenstoßen und zu einer größeren Galaxie verschmelzen.'], d: [
        'Die Andromedagalaxie ist eine riesige Spiralgalaxie, etwa 200.000 Lichtjahre breit, größer als die Milchstraße, mit rund einer Billion Sternen.',
        'Sie bewegt sich mit etwa 110 km pro Sekunde auf die Milchstraße zu, und Dutzende Zwerggalaxien umgeben das Paar.',
        'Am Himmel ist die Andromedagalaxie viel breiter als der Vollmond, aber sie ist schwach – am besten sieht man sie mit einem Fernglas oder auf einer Langzeitaufnahme.'] },
      triangulum: { n: 'Dreiecksgalaxie', tag: 'Ein Mitglied unserer Lokalen Gruppe', f: [
        'Die Dreiecksgalaxie ist die drittgrößte Galaxie in unserer Lokalen Gruppe, etwa 2,7 Millionen Lichtjahre entfernt.'], d: [
        'Die Dreiecksgalaxie ist etwa 2,7 Millionen Lichtjahre entfernt und 60.000 Lichtjahre breit – die drittgrößte Galaxie in unserer Lokalen Gruppe.',
        'Sie ist eine Spiralgalaxie mit einem kleinen Balken in der Mitte und wird auch M33 genannt.',
        'Sie ist ein recht abgelegenes Mitglied der Lokalen Gruppe und mit bloßem Auge nur bei sehr dunklem Himmel gerade eben zu erkennen.'] },
      lmc: { n: 'Große Magellansche Wolke', tag: 'Eine Begleiterin der Milchstraße', f: [
        'Die Große Magellansche Wolke ist eine kleine Satellitengalaxie der Milchstraße, etwa 160.000 Lichtjahre entfernt. Am besten sieht man sie von der Südhalbkugel aus.'], d: [
        'Die Große Magellansche Wolke ist eine unregelmäßige Zwerggalaxie, etwa 14.000 Lichtjahre breit und rund 160.000 Lichtjahre von der Milchstraße entfernt.',
        'Sie ist eine der größten Satellitengalaxien der Milchstraße. Im Jahr 1987 explodierte dort eine Supernova, die man mit bloßem Auge sehen konnte.',
        'Sie liegt am Südhimmel in der Nähe von Schwertfisch und Tafelberg und ist nur von der Südhalbkugel aus zu sehen.'] },
      smc: { n: 'Kleine Magellansche Wolke', tag: 'Eine Begleiterin der Milchstraße', f: [
        'Die Kleine Magellansche Wolke ist eine kleine Satellitengalaxie der Milchstraße, etwa 200.000 Lichtjahre entfernt.'], d: [
        'Die Kleine Magellansche Wolke ist eine unregelmäßige Zwerggalaxie, etwa 7.000 Lichtjahre breit und rund 200.000 Lichtjahre von uns entfernt.',
        'Eine dünne Brücke aus Gas verbindet sie mit der Großen Magellanschen Wolke, und die beiden umkreisen sich vielleicht gegenseitig.',
        'Die Kleine Magellansche Wolke enthält viele junge blaue Sterne. Das zeigt, dass dort noch neue Sterne entstehen.'] },
      m51: { n: 'Whirlpool-Galaxie', tag: 'Eine wunderschöne Spirale', f: [
        'Die Whirlpool-Galaxie hat schöne, gut ausgebildete Spiralarme. Sie ist etwa 23 Millionen Lichtjahre entfernt.'], d: [
        'Die Whirlpool-Galaxie ist etwa 23 Millionen Lichtjahre entfernt und 76.000 Lichtjahre breit. Sie ist eine Spiralgalaxie, die wir fast von oben sehen.',
        'Sie hat eine kleinere Begleitgalaxie, NGC 5195, deren Schwerkraft ihre Spiralarme durcheinanderwirbelt.',
        'Sie war die erste Galaxie, bei der man eine Spiralform erkannte. Lord Rosse beobachtete sie 1845 durch sein Teleskop.'] },
      m81: { n: 'Bodes Galaxie', tag: 'Eine große, helle Galaxie', f: [
        'Bodes Galaxie ist eine große, helle Spiralgalaxie, etwa 12 Millionen Lichtjahre entfernt.'], d: [
        'Bodes Galaxie ist etwa 12 Millionen Lichtjahre entfernt und 90.000 Lichtjahre breit – eine große, helle Spiralgalaxie.',
        'Sie und die nahe Zigarren-Galaxie (M82) ziehen sich gegenseitig an. Umgeben sind sie von einem schwachen Gasstrom.',
        'Bodes Galaxie ist eine der hellsten Galaxien am nördlichen Himmel und schon mit einem Fernglas zu sehen.'] },
      m87: { n: 'Messier 87', tag: 'Das erste Foto eines Schwarzen Lochs', f: [
        'Diese riesige elliptische Galaxie ist etwa 53 Millionen Lichtjahre entfernt. Das erste Foto eines Schwarzen Lochs überhaupt, 2019 veröffentlicht, zeigt das Schwarze Loch in ihrem Zentrum.'], d: [
        'Messier 87 ist etwa 53 Millionen Lichtjahre entfernt und 120.000 Lichtjahre breit – eine der größten Galaxien im Virgo-Galaxienhaufen.',
        'In ihrem Zentrum sitzt ein supermassereiches Schwarzes Loch mit etwa 6,5 Milliarden Sonnenmassen. Es schleudert einen mehrere tausend Lichtjahre langen Jet ins All.',
        'Das erste Foto eines Schwarzen Lochs überhaupt zeigte 2019 den leuchtenden Ring um genau dieses Schwarze Loch.'] },
      m104: { n: 'Sombrero-Galaxie', tag: 'Mit Hut', f: [
        'Die Sombrero-Galaxie ist eine Spiralgalaxie, die wir von der Seite sehen. Sie sieht aus, als trüge sie eine breite Hutkrempe.'], d: [
        'Die Sombrero-Galaxie ist etwa 30 Millionen Lichtjahre entfernt und 50.000 Lichtjahre breit. Wir sehen sie von der Seite.',
        'Sie hat eine helle zentrale Verdickung (Bulge), die von einer dunklen Staubbahn durchzogen wird. Dadurch sieht sie aus wie ein mexikanischer Sombrero.',
        'Sie enthält viele Kugelsternhaufen, und ein schwacher Gezeitenstrom aus Sternen umgibt sie.'] },
      universe: { n: 'Universum', tag: 'Wo alles drin ist', f: [
        'Das beobachtbare Universum ist alles, was wir sehen können: etwa 2 Billionen Galaxien.',
        'Es begann vor etwa 13,8 Milliarden Jahren und weitet sich seitdem.',
        'Licht von den entferntesten Orten war 13,8 Milliarden Jahre unterwegs. Wir sehen ein junges Universum.'], d: [
        'Das Universum ist etwa 13,8 Milliarden Jahre alt. Es begann sich aus einem heißen, dichten Zustand auszudehnen – das ist der Urknall.',
        'Der Urknall war keine Explosion im Weltraum; der Weltraum selbst hat sich ausgedehnt und trägt die Galaxien immer weiter auseinander.',
        'Gewöhnliche Materie macht nur etwa 5% des Universums aus. Der Rest scheint Dunkle Materie und Dunkle Energie zu sein, die wir noch nicht verstehen.',
        'Unser Sonnensystem ist ein winziger Teil der Milchstraße, und die Milchstraße ist nur eine von etwa 2 Billionen Galaxien.'] },
    },
  },
  es: {
    brand: 'Viaje al Universo', sub: 'Coniverse', journey: 'Viaje', home: 'Volver a la Tierra',
    ladder: ['Planetas', 'Sistema Solar', 'Estrellas cercanas', 'Vía Láctea', 'Galaxias', 'Universo'],
    go: 'Llévame allí', home2: 'Volver a casa', close: 'Cerrar', read: 'Léemelo', stop: 'Parar', more: 'Más información',
    helpTitle: 'Cómo se juega',
    help: ['Arrastrar: mirar alrededor', 'Rueda, o pellizca con dos dedos: acercar y alejar. ¡Sigue alejando hasta ver todo el Universo!', 'Toca un astro o su nombre: oír su historia', 'Doble toque: volar allí', 'Toca los escalones de abajo: viajar de a poco'],
    speeds: ['Pausa', 'Tiempo real', '1 hora/s', '6 horas/s', '1 día/s', '30 días/s', '1 año/s'],
    loading: 'Encendiendo el Universo…', graphicsTitle: 'Recuperando la imagen…', graphicsBody: 'La tarjeta gráfica descansó un momento. La imagen vuelve enseguida.',
    view: 'Tu vista mide', noteLarge: 'La estructura a gran escala es ilustrativa', noteStar: 'Una vista de una estrella de cerca está dibujada, mucho más grande que la real',
    credit: 'Datos, fuentes y licencias', musicPlay: 'Poner música', musicPause: 'Parar música', viewSuffix: ' de ancho',
    types: { star: 'Estrella', planet: 'Planeta', dwarf: 'Planeta enano', moon: 'Luna', belt: 'Cinturón de mundos pequeños', comet: 'Cometa', galaxy: 'Galaxia', group: 'Galaxias', universe: 'Universo', place: 'Lugar' },
    kDia: 'Diámetro', kSun: 'Del Sol', kEarth: 'De la Tierra', kDay: 'Duración del día', kYear: 'Duración del año', kMoons: 'Lunas conocidas', kDist: 'Distancia', kStars: 'Estrellas', kTemp: 'Temperatura superficial',
    constellations: 'Constelaciones', day: 'días', hour: 'horas', year: 'años', neighbors: 'Vecinos del Sol', solarSystem: 'Sistema Solar', nearby: 'Estrellas cercanas', galaxies: 'Mundo de las galaxias',
    startHint: 'Esta es la Tierra, nuestra casa. Gira la rueda o pellizca ¡y emprende el viaje al Universo!',
    genericStar: 'es una estrella. Su luz viajó mucho tiempo hasta llegar aquí.', genericMoon: 'es una luna. Gira alrededor de un planeta.',
    genericGalaxy: ['Esto es una galaxia: una familia de cientos de miles de millones de estrellas, como una ciudad de estrellas flotando en el espacio.', 'Entre galaxia y galaxia hay millones de años luz de espacio casi vacío.'],
    distLead: 'Está a unos ', distLY: ' años luz.',
    creditBody: 'Código: escrito con ayuda de IA bajo dirección humana (licencia MIT). Historias y textos originales: CC BY 4.0. Estrellas: HYG (CC BY-SA 4.0). Galaxias: OpenNGC (CC BY-SA 4.0). Constelaciones: d3-celestial (BSD-3). Texturas de planetas: Solar System Scope (CC BY 4.0). Música: «Frozen Star» de Kevin MacLeod (incompetech.com), CC BY 4.0. Motor 3D: three.js (MIT). Narración: generada localmente con NVIDIA Magpie TTS Multilingual (NVIDIA Open Model License) y guardada como MP3 locales.',
    bodies: {
      sun: { n: 'Sol', tag: 'Nuestra estrella más cercana', f: [
        'El Sol es una estrella: una bola enorme de gas caliente, sobre todo hidrógeno y helio.',
        'Alrededor giran ocho planetas y muchas mundos pequeños.',
        'El 99,8% de todo el Sistema Solar es el Sol. La Tierra es solo una pizca.'], d: [
        'El núcleo del Sol está a unos 15 millones de °C. Allí los núcleos de hidrógeno se fusionan en helio y liberan una energía enorme: por eso el Sol brilla y nos da calor.',
        'La superficie no está quieta: tiene manchas solares oscuras, llamaradas brillantes y erupciones gigantes llamadas eyecciones de masa coronal. Las tormentas solares pueden alterar las señales de radio y los satélites cerca de la Tierra.',
        'Su gravedad mantiene juntos a los ocho planetas, los planetas enanos, los asteroides y los cometas en el Sistema Solar.'] },
      mercury: { n: 'Mercurio', tag: 'El planeta más pequeño', f: [
        'Mercurio es el planeta más cercano al Sol y también el más pequeño.',
        'Está lleno de cráteres y se parece mucho a nuestra Luna.',
        'De día hace tanto calor que se derrite el plomo (430 °C), pero de noche baja a −180 °C.',
        'Un año en Mercurio dura solo 88 días terrestres.'], d: [
        'Mercurio da la vuelta al Sol en solo 88 días, más rápido que cualquier otro planeta: unos 47 km por segundo.',
        'Casi no tiene aire, así que el cambio entre el día y la noche es mayor que en cualquier otro planeta. Su superficie está llena de cráteres, como la enorme cuenca Caloris.',
        'Aunque Mercurio es el más cercano al Sol, no es el planeta más caliente: ese es Venus, envuelto en un aire espesísimo.'] },
      venus: { n: 'Venus', tag: 'El planeta más caliente', f: [
        'Venus es el planeta más brillante de nuestro cielo nocturno. Parece una estrella que brilla.',
        'Es el planeta más caliente, unos 465 °C, incluso más que Mercurio. Su aire espeso de dióxido de carbono guarda el calor como una manta.',
        'Venus gira al revés. En Venus, el Sol sale por el oeste.',
        'Un día en Venus dura más que un año.'], d: [
        'Venus es casi del mismo tamaño que la Tierra, por eso la llaman la hermana de la Tierra. Nubes espesas tapan su superficie; solo vemos la parte de arriba de las nubes.',
        'Su aire es casi todo dióxido de carbono, y las nubes contienen ácido sulfúrico. La presión en la superficie es más de 90 veces la de la Tierra, como en lo más profundo del mar.',
        'Venus gira una vez cada 243 días terrestres, pero da la vuelta al Sol en solo 225 días. Las sondas soviéticas Venera aterrizaron allí y enviaron fotos.'] },
      earth: { n: 'Tierra', tag: 'Nuestra casa', f: [
        'La Tierra es el tercer planeta y el único con un mar.',
        'La Luna tarda 27 días en dar una vuelta a la Tierra.',
        'La Tierra gira en un día. Un año es una vuelta al Sol, 365 días.'], d: [
        'Por dentro, la Tierra es como un huevo cocido: un núcleo de hierro caliente en el centro, una capa gruesa llamada manto y una corteza fina por fuera.',
        'El aire que nos rodea es sobre todo nitrógeno y oxígeno. Nos protege de la radiación del espacio y guarda el calor para que el agua siga siendo líquida.',
        'La superficie de la Tierra se mueve despacio: la corteza está dividida en placas, y donde chocan, se separan o se deslizan nacen montañas, fosas profundas y terremotos.'] },
      moon: { n: 'Luna', tag: 'La compañera', f: [
        'La Luna es la luna de la Tierra, a 384.000 km.',
        'En la Luna no hay aire ni agua. El día es caliente, la noche fría.',
        'La Luna nos muestra siempre la misma cara.'], d: [
        'La Luna se formó hace unos 4.500 millones de años: los científicos creen que un cuerpo del tamaño de Marte chocó con la Tierra joven y los restos se juntaron para formar la Luna.',
        'Su superficie tiene «mares» oscuros y tierras altas brillantes, además de muchos cráteres. Los mares no son de agua: son grandes llanuras que hace mucho quedaron inundadas por lava.',
        'Como no tiene aire, en la Luna se pasa de unos 120 °C de día a −130 °C de noche. Los astronautas dejaron allí sus huellas e instrumentos.'] },
      mars: { n: 'Marte', tag: 'El planeta rojo', f: [
        'Marte es rojo: por arena oxidada.',
        'El monte Olimpo mide 22 km, el volcán más alto del Sistema Solar.',
        'Marte tiene dos lunas pequeñas: Fobos y Deimos.'], d: [
        'Marte mide más o menos la mitad que la Tierra. Su aire es muy fino y casi todo dióxido de carbono, así que, aunque está más lejos del Sol que la Tierra, al mediodía a veces puede llegar a unos 20 °C.',
        'El monte Olimpo mide unos 22 km de alto y 600 km de ancho, mucho más imponente que el Everest. Cerca, el cañón Valles Marineris se alarga más de 4.000 km: uno de los mayores del Sistema Solar.',
        'Marte tiene casquetes de hielo en los polos, y hay hielo de agua congelado en el suelo. Los científicos buscan señales de que la vida pudo existir allí.',
        'Vehículos como Curiosity y Perseverance exploran su superficie, y la misión china Tianwen-1 también llegó a Marte.'] },
      phobos: { n: 'Fobos', generic: 'moon' },
      deimos: { n: 'Deimos', generic: 'moon' },
      jupiter: { n: 'Júpiter', tag: 'El planeta más grande', f: [
        'Júpiter es un gigante gaseoso, más pesado que todos los demás planetas juntos.',
        'La Gran Mancha Roja es una tormenta más grande que la Tierra.',
        'Júpiter tiene más de 90 lunas. Ganímedes es más grande que Mercurio.'], d: [
        'Júpiter es un gigante gaseoso formado sobre todo por hidrógeno y helio, sin superficie sólida. Nubes de hielo de amoníaco forman sus franjas claras y oscuras.',
        'Su gravedad es tan fuerte que actúa como una gran aspiradora: atrapa muchos cometas y asteroides y quizá protege la vida en la Tierra.',
        'Júpiter tiene más de 90 lunas. Las cuatro más grandes —Ío, Europa, Ganímedes y Calisto— las descubrió Galileo con un telescopio en 1610.',
        'El campo magnético de Júpiter es muy intenso y alrededor de sus polos brillan auroras, mucho más grandes que las de la Tierra.'] },
      io: { n: 'Ío', tag: 'El mundo con más volcanes', f: [
        'Ío tiene más volcanes que ningún otro mundo del Sistema Solar. El azufre lo tiñe de amarillo y naranja.'], d: [
        'Ío tiene más de 400 volcanes activos, lo que lo hace el mundo más volcánico del Sistema Solar. Algunas erupciones lanzan gas a cientos de kilómetros de altura.',
        'El calor viene de la gravedad de Júpiter, que empuja y aprieta a Ío mientras gira, junto con las otras lunas. Esa fricción interior lo mantiene fundido por dentro.',
        'Ío es más o menos del mismo tamaño que nuestra Luna.'] },
      europa: { n: 'Europa', tag: 'Un océano bajo el hielo', f: [
        'Bajo la capa de hielo de Europa se esconde un océano profundo. Muchos científicos creen que allí podría haber vida.'], d: [
        'Europa está cubierta por una capa lisa de hielo. Debajo puede haber un océano salado de hasta 100 km de profundidad, con más agua que todos los océanos de la Tierra juntos.',
        'Los científicos creen que Europa tiene agua y calor, los ingredientes que podrían permitir la vida.',
        'La nave Europa Clipper de la NASA va de camino para estudiar de cerca su hielo y su océano escondido.'] },
      ganymede: { n: 'Ganímedes', tag: 'La luna más grande', f: [
        'Ganímedes es la luna más grande del Sistema Solar. Es más grande que el planeta Mercurio.'], d: [
        'Ganímedes es la luna más grande del Sistema Solar, con unos 5.268 km de ancho: más grande que el planeta Mercurio y mucho más que Plutón.',
        'Es la única luna que se conoce con campo magnético propio, así que también tiene auroras en los polos.',
        'La superficie de Ganímedes tiene manchas oscuras antiguas y zonas más claras con surcos, hechas de roca y hielo. En 1996, el telescopio Hubble encontró señales de una atmósfera muy fina.'] },
      callisto: { n: 'Calisto', tag: 'Cubierta de cráteres', f: [
        'Calisto está cubierta de cráteres. Es uno de los mundos con más cráteres que conocemos.'], d: [
        'Calisto está cubierta casi por completo de cráteres. Su superficie es muy antigua, como una mezcla de las tierras altas de la Luna y el núcleo oscuro de un cometa.',
        'Puede haber un océano bajo su corteza de hielo. Como Calisto orbita más lejos de Júpiter, recibe menos radiación, lo que la hace un posible lugar para explorar en el futuro.',
        'Con unos 4.821 km de ancho, Calisto es la tercera luna más grande del Sistema Solar.'] },
      saturn: { n: 'Saturno', tag: 'El planeta de los anillos', f: [
        'Saturno es famoso por sus hermosos anillos.',
        'Los anillos son pedazos de hielo y roca: del tamaño de un grano de arena al de una casa.',
        'Saturno es enorme pero ligero: flota en el agua, si la hubiera. Más de 270 lunas.'], d: [
        'Los anillos de Saturno miden unos 280.000 km de ancho, pero suelen tener solo de decenas de metros a un kilómetro de grosor: como una hoja de papel enormísima.',
        'Saturno es un gigante gaseoso con franjas y tormentas enormes. En su polo norte hay una extraña tormenta en forma de hexágono que lleva años durando.',
        'Su luna más grande, Titán, tiene una atmósfera espesa, y la helada Encélado lanza chorros de agua desde un océano bajo su hielo.',
        'En 2017, la nave Cassini terminó su misión hundiéndose en la atmósfera de Saturno.'] },
      titan: { n: 'Titán', tag: 'La luna con lagos', f: [
        'Titán tiene una atmósfera espesa y también lagos y ríos de metano líquido.'], d: [
        'Titán es la segunda luna más grande del Sistema Solar, más grande que Mercurio, y la única luna con una atmósfera espesa. Su aire es sobre todo nitrógeno y se ve naranja.',
        'En su superficie hace mucho frío, unos −180 °C. El metano y el etano líquidos forman lagos y ríos, y hasta llueve metano.',
        'En 2005, la sonda Huygens aterrizó en Titán y envió las primeras fotos de su superficie.'] },
      enceladus: { n: 'Encélado', generic: 'moon' },
      mimas: { n: 'Mimas', generic: 'moon' },
      tethys: { n: 'Tetis', generic: 'moon' },
      dione: { n: 'Dione', generic: 'moon' },
      rhea: { n: 'Rea', generic: 'moon' },
      iapetus: { n: 'Jápeto', tag: 'La luna de dos caras', f: [
        'Un lado de Jápeto es claro y el otro oscuro, como una media máscara. Tarda 79 días en dar una vuelta a Saturno.'], d: [
        'Un lado de Jápeto es tan oscuro como el carbón, mientras que el otro brilla por el hielo. La frontera entre la luz y la sombra es muy nítida.',
        'Una cordillera de unos 13 km de alto recorre gran parte de su ecuador, como la costura de una nuez.',
        'Jápeto mide unos 1.470 km de ancho y tarda 79 días en dar una vuelta a Saturno.'] },
      uranus: { n: 'Urano', tag: 'El planeta que gira de lado', f: [
        'Urano es un gigante de hielo de color azul verdoso. El metano de su aire le da ese color azul.',
        'Urano gira tumbado: su eje está inclinado unos 98°, quizá porque algo chocó con él hace mucho tiempo.',
        'Fue el primer planeta descubierto con un telescopio, en 1781.',
        'Un año en Urano dura 84 años terrestres.'], d: [
        'Urano es un gigante de hielo formado sobre todo por hielos de agua, amoníaco y metano. Está muy lejos del Sol, con una temperatura en la superficie de unos −200 °C.',
        'Su eje está inclinado unos 98°, así que gira alrededor del Sol tumbado de lado. Cada polo pasa 42 años con luz del Sol y después 42 años de noche.',
        'Urano tiene 28 lunas conocidas y 13 anillos tenues. Sus lunas llevan nombres de personajes de Shakespeare y de Alexander Pope.',
        'William Herschel descubrió el planeta en 1781.'] },
      titania: { n: 'Titania', generic: 'moon' },
      oberon: { n: 'Oberón', generic: 'moon' },
      ariel: { n: 'Ariel', generic: 'moon' },
      umbriel: { n: 'Umbriel', generic: 'moon' },
      miranda: { n: 'Miranda', tag: 'La luna con el acantilado más alto', f: [
        'Miranda tiene un acantilado de unos 20 km de alto, el más alto que se conoce en el Sistema Solar.'], d: [
        'Miranda mide solo unos 470 km de ancho, pero su superficie es un rompecabezas de cañones, fallas y mesetas altas.',
        'Su acantilado Verona Rupes mide unos 20 km de alto: más del doble que el Everest, y es el acantilado más alto que se conoce en el Sistema Solar.',
        'Miranda es una luna de Urano que se vio de cerca cuando pasó la nave Voyager 2 en 1986.'] },
      neptune: { n: 'Neptuno', tag: 'El planeta más lejano', f: [
        'Neptuno es el planeta más lejano del Sol. El metano de su aire le da un color azul profundo.',
        'Neptuno tiene los vientos más rápidos del Sistema Solar: más de 2.000 km por hora.',
        'Neptuno se encontró usando las matemáticas. En 1846, los astrónomos sabían dónde mirar gracias a un cálculo.',
        'Un año en Neptuno dura 165 años terrestres. Desde que se descubrió, apenas ha dado una vuelta.'], d: [
        'Neptuno es un gigante de hielo, de un tamaño parecido al de Urano pero más pesado. El metano de su aire le da su color azul profundo.',
        'Sus vientos pueden soplar a más de 2.000 km por hora, los más rápidos del Sistema Solar. También tuvo una tormenta enorme llamada la Gran Mancha Oscura.',
        'Neptuno tiene 16 lunas conocidas. Su luna más grande, Tritón, es helada pero tiene géiseres de nitrógeno.',
        'En 1846, Le Verrier y Adams calcularon por separado dónde debía estar Neptuno a partir de los desvíos en la órbita de Urano, y se encontró justo allí.'] },
      triton: { n: 'Tritón', tag: 'La luna que gira al revés', f: [
        'Tritón es la luna más grande de Neptuno. Orbita Neptuno en dirección contraria a la mayoría de las lunas.'], d: [
        'Tritón es la séptima luna más grande del Sistema Solar, un poco más pequeña que nuestra Luna. Su superficie está cubierta de hielo brillante de nitrógeno y metano.',
        'Orbita Neptuno al revés que la mayoría de las lunas. Los científicos creen que puede ser un objeto del Cinturón de Kuiper que Neptuno atrapó hace mucho tiempo.',
        'Su superficie está a unos −235 °C, una de las más frías medidas en el Sistema Solar, y aun así allí erupcionan géiseres de nitrógeno.',
        'Neptuno tiene 16 lunas conocidas, y Tritón es la más grande.'] },
      proteus: { n: 'Proteo', generic: 'moon' },
      pluto: { n: 'Plutón', tag: 'Un planeta enano del Cinturón de Kuiper', f: [
        'Plutón vive en el Cinturón de Kuiper, en el borde del Sistema Solar. Es un planeta enano.',
        'Tiene una enorme región en forma de corazón hecha de hielo.',
        'Plutón es más pequeño que nuestra Luna, pero tiene 5 lunas. Su luna más grande, Caronte, mide la mitad que Plutón.',
        'En 2006, los astrónomos cambiaron a Plutón de «planeta» a «planeta enano».',
        'En 2015, la nave New Horizons pasó junto a Plutón y le tomó una foto.'], d: [
        'Plutón está muy lejos del Sol, a unos 5.900 millones de km de media. La luz del Sol tarda unas cinco horas y media en llegar.',
        'Su superficie es extremadamente fría, unos −230 °C, y está cubierta de hielos de nitrógeno, metano y monóxido de carbono. Su región en forma de corazón, Tombaugh Regio, destaca mucho.',
        'Plutón tarda 248 años en dar una vuelta al Sol, y su órbita está inclinada y estirada; a veces lo acerca más al Sol que Neptuno.',
        'Plutón y Caronte forman una pareja cuyo centro de gravedad queda fuera de Plutón.'] },
      charon: { n: 'Caronte', tag: 'La luna de Plutón', f: [
        'Caronte es la luna más grande de Plutón, la mitad de grande que Plutón. Los dos se muestran siempre la misma cara.'], d: [
        'Caronte es la luna más grande de Plutón, con unos 1.212 km de ancho: más de la mitad del ancho de Plutón.',
        'Caronte y Plutón giran uno alrededor del otro y siempre se miran con la misma cara, como dos bailarines que van de la mano.',
        'Su polo norte tiene una zona rojiza llamada Mordor, hecha de metano congelado.'] },
      ceres: { n: 'Ceres', tag: 'El rey del cinturón de asteroides', f: [
        'Ceres es el objeto más grande del cinturón de asteroides y el planeta enano más cercano al Sol.'], d: [
        'Ceres mide unos 940 km de ancho; es el cuerpo más grande del cinturón de asteroides y tiene aproximadamente un tercio de su masa total.',
        'Está hecho de roca y hielo, y puede haber un océano bajo su superficie.',
        'La nave Dawn de la NASA llegó a la órbita de Ceres en 2015 y encontró brillantes depósitos de sal y volcanes de hielo.'] },
      asteroids: { n: 'Cinturón de asteroides', tag: 'Entre Marte y Júpiter', f: [
        'El cinturón de asteroides está entre Marte y Júpiter. Tiene millones de rocas.',
        'Aunque lo llamamos cinturón, casi todo es espacio vacío. Las rocas vecinas están a cientos de miles de kilómetros unas de otras.',
        'Todo lo que hay en el cinturón junto pesa mucho menos que la Luna.'], d: [
        'El objeto más grande del cinturón es Ceres, de unos 940 km de ancho, clasificado como planeta enano. Vesta y Palas son los siguientes.',
        'Estas rocas son restos del Sistema Solar temprano. La fuerte gravedad de Júpiter las alteró y no las dejó unirse en un planeta.',
        'Algunos asteroides tienen órbitas que se acercan a la Tierra. Los científicos los siguen y estudian cómo proteger nuestro planeta.'] },
      kuiper: { n: 'Cinturón de Kuiper', tag: 'Más allá de Neptuno', f: [
        'El Cinturón de Kuiper está más allá de Neptuno, de 30 a 50 veces más lejos del Sol que la Tierra.',
        'Está lleno de pequeños mundos helados. El planeta enano Plutón vive aquí.',
        'Muchos cometas empiezan aquí y luego salen hacia el Sol.'], d: [
        'El Cinturón de Kuiper es un segundo cinturón helado, más allá del cinturón de asteroides, situado después de la órbita de Neptuno.',
        'Tiene planetas enanos como Plutón, Haumea, Makemake y Eris, además de rocas heladas incontables.',
        'Los objetos del Cinturón de Kuiper son como fósiles del Sistema Solar temprano; estudiarlos nos ayuda a entender cómo se formó.',
        'La nave New Horizons de la NASA pasó junto a Plutón en 2015 y después pasó junto a un objeto del Cinturón de Kuiper llamado Arrokoth.'] },
      halley: { n: 'Cometa Halley', tag: 'Vuelve cada 76 años', f: [
        'El cometa Halley visita la Tierra más o menos cada 76 años.',
        'Vino por última vez en 1986. Su próxima visita será en 2061.',
        'Un cometa tiene una cola larga, y la cola siempre apunta en dirección contraria al Sol.'], d: [
        'El cometa Halley es una «bola de nieve sucia» hecha de hielo, polvo y roca, con forma de cacahuete y unos 15 km de largo.',
        'Es un cometa de período corto, con una órbita muy alargada: en su punto más lejano va más allá de Neptuno, y en el más cercano entra dentro de la órbita de la Tierra.',
        'El astrónomo británico Edmond Halley calculó en 1705 que volvería en 1758. No vivió para verlo, pero el cometa regresó como había predicho y recibió su nombre.',
        'Su próxima visita será en 2061: ¡acuérdate de mirar arriba!'] },
      milkyway: { n: 'Vía Láctea', tag: 'Nuestra ciudad de estrellas', f: [
        'La Vía Láctea es nuestra galaxia: cientos de miles de millones de estrellas en espiral.',
        'Mide unos 100.000 años luz; el Sol está a 26.000 del centro.',
        'La banda del cielo nocturno es la espiral vista desde dentro.'], d: [
        'La Vía Láctea pertenece a una pequeña familia llamada Grupo Local, junto con la galaxia de Andrómeda, la del Triángulo y decenas de galaxias enanas.',
        'Las estrellas jóvenes del disco brillan de color azul blanco, y en los brazos espirales hay nubes brillantes de gas llamadas nebulosas, donde nacen estrellas nuevas.',
        'En el centro hay un agujero negro llamado Sagitario A*, con unas 4 millones de veces la masa del Sol. Su primera imagen se publicó en 2022.',
        'Los científicos creen que la Vía Láctea y Andrómeda se encontrarán y se unirán dentro de unos 4.500 millones de años.'] },
      sol: { n: 'Sol', tag: 'Una estrella entre muchas', f: [
        'Visto de lejos, el Sol es solo una estrella amarilla corriente.',
        'La estrella más cercana al Sol es Próxima Centauri, a unos 4,24 años luz.',
        'Si el Sol y Próxima se encogieran hasta ser dos pelotas de ping-pong, estarían a unos 1.100 km de distancia.'], d: [
        'El Sol parece amarillo, pero su luz es casi blanca; el aire de la Tierra lo hace verse más amarillo desde el suelo.',
        'El Sol mide unos 1,4 millones de km de ancho —109 Tierras una al lado de otra— y contiene más del 99,8 % de la masa del Sistema Solar.',
        'Entre las aproximadamente 200.000 millones de estrellas de la Vía Láctea, el Sol es una estrella corriente, de tamaño mediano y unos 4.600 millones de años.'] },
      proxima: { n: 'Próxima Centauri', tag: 'La estrella más cercana', f: [
        'La estrella más cercana al Sol es Próxima Centauri, a unos 4,24 años luz.',
        'Tiene un planeta, Próxima b, donde la vida podría ser posible.',
        'Aun la nave más rápida tardaría decenas de miles de años.'], d: [
        'Próxima Centauri es una enana roja, de solo un séptimo del ancho del Sol. Su superficie está a unos 3.000 °C, mucho más fría que el Sol.',
        'Está a unos 4,24 años luz de nosotros, unos 40 billones de km. Hasta la luz tarda más de cuatro años en llegar.',
        'Próxima b está en la zona habitable de su estrella y la rodea en unos 11 días. Puede ser un poco más pesada que la Tierra. Si podría albergar vida es algo que necesita mucho más estudio.',
        'En realidad, Próxima forma parte del sistema estelar de Alfa Centauri: es su miembro más cercano a nosotros.'] },
      alphacen: { n: 'Alfa Centauri', tag: 'El sistema estelar más cercano', f: [
        'Alfa Centauri es el sistema estelar más cercano al Sol, en la constelación de Centauro.',
        'Tiene tres estrellas: dos parecidas al Sol y la enana roja Próxima Centauri.'], d: [
        'Alfa Centauri está a unos 4,37 años luz. Sus dos estrellas principales, Alfa Centauri A y B, giran una alrededor de la otra cada 79 años.',
        'La enana roja Próxima Centauri está lejos de las dos, pero sigue unida a ellas por la gravedad.',
        'Alfa Centauri es la tercera estrella más brillante del cielo nocturno, y solo se ve desde el hemisferio sur.'] },
      sirius: { n: 'Sirio', tag: 'La estrella más brillante del cielo nocturno', f: [
        'Sirio es la estrella más brillante del cielo nocturno, en la constelación de Can Mayor.',
        'Está a 8,6 años luz.',
        'Sirio es en realidad un par de estrellas: una grande y brillante, y una pequeña enana blanca.'], d: [
        'Sirio está a unos 8,6 años luz y es la estrella más brillante del cielo nocturno. Se ve tan brillante porque es muy luminosa y está bastante cerca.',
        'Su compañera, Sirio B, es una enana blanca: mide casi como la Tierra pero tiene casi la masa del Sol.',
        'Los antiguos egipcios se dieron cuenta de que, cuando Sirio salía justo antes del amanecer, las crecidas del Nilo estaban por llegar.'] },
      betelgeuse: { n: 'Betelgeuse', tag: 'Una supergigante roja', f: [
        'Betelgeuse es una supergigante roja: la estrella roja del «hombro izquierdo» de Orión.',
        'Es tan enorme que, si ocupara el lugar del Sol, se tragaría Mercurio, Venus, la Tierra y Marte.',
        'Algún día podría explotar como supernova. Entonces brillaría tanto como la Luna llena.'], d: [
        'Betelgeuse mide unas 700 veces el ancho del Sol. Si estuviera donde está el Sol, llegaría casi hasta la órbita de Júpiter.',
        'Es una supergigante cerca del final de su vida. En su superficie burbujean enormes burbujas que hacen cambiar su brillo. Se oscureció de golpe entre 2019 y 2020, en parte por el polvo.',
        'Los astrónomos esperan que explote como supernova algún día, pero probablemente no antes de 100.000 años: no hay por qué preocuparse ahora.'] },
      polaris: { n: 'Polaris', tag: 'La Estrella del Norte', f: [
        'Polaris está casi exactamente encima del Polo Norte de la Tierra.',
        'Búscala de noche y podrás orientarte: marca la dirección del norte.',
        'Polaris está a unos 433 años luz.'], d: [
        'Polaris es en realidad un sistema de tres estrellas. Su estrella principal es una supergigante amarilla a unos 433 años luz.',
        'El eje de la Tierra se bambolea despacio en un ciclo de unos 26.000 años, así que Polaris no será siempre la estrella polar. Dentro de unos 12.000 años, Vega ocupará su lugar.',
        'Como está casi exactamente encima del Polo Norte, Polaris parece quedarse quieta mientras las demás estrellas giran a su alrededor.'] },
      vega: { n: 'Vega', tag: 'La estrella tejedora', f: [
        'Vega es la estrella más brillante de Lyra. En una leyenda china, es la Tejedora.',
        'Ella y la estrella del Pastor están a lados opuestos de la Vía Láctea.',
        'Vega es una de las estrellas más brillantes del cielo de verano, a 25 años luz.'], d: [
        'Vega está a unos 25 años luz, mide unas 2,5 veces el ancho del Sol y su superficie está a unos 9.600 °C.',
        'Gira tan rápido que su ecuador da una vuelta en unas 12,5 horas, y eso hace que la estrella se ensanche por el medio.',
        'Un disco de polvo rodea a Vega, y los astrónomos creen que allí pueden estar formándose planetas.'] },
      altair: { n: 'Altair', tag: 'La estrella del Pastor', f: [
        'Altair es la estrella más brillante de Aquila. En China se la conoce como la estrella del Pastor.',
        'Está enfrente de Vega, al otro lado de la Vía Láctea.',
        'Altair está a unos 16,7 años luz. Gira tan rápido que da una vuelta en menos de 10 horas.'], d: [
        'Altair está a unos 16,7 años luz y mide unas 1,8 veces el ancho del Sol.',
        'Gira extremadamente rápido —una vuelta en menos de 10 horas—, así que su ecuador sobresale y sus polos son más calientes y más planos.',
        'Altair tiene dos estrellas compañeras más tenues y es la estrella más brillante de Aquila.'] },
      arcturus: { n: 'Arturo', tag: 'La más brillante del cielo del norte', f: [
        'Arturo es la estrella más brillante de la mitad norte del cielo nocturno, a unos 37 años luz. Es una gigante naranja.'], d: [
        'Arturo es una gigante naranja de unas 25 veces el ancho del Sol, con una superficie más fría.',
        'Ya gastó el hidrógeno de su núcleo y está creciendo y volviéndose más brillante, cerca del final de su vida.',
        'A unos 37 años luz, Arturo es la estrella más brillante de la mitad norte del cielo nocturno. En primavera, sigue la curva del asa de la Osa Mayor para encontrarla.'] },
      rigel: { n: 'Rigel', tag: 'Una supergigante azul', f: [
        'Rigel es la estrella blancoazulada del «pie derecho» de Orión. Brilla unas 120.000 veces más que el Sol.'], d: [
        'Rigel está a unos 860 años luz: una supergigante azul de más de 70 veces el ancho del Sol.',
        'Es muy joven, solo tiene unos 8 millones de años, pero ya está cerca del final de su vida. Su luz es blancoazulada, de una superficie a unos 12.000 °C.',
        'Rigel es un sistema de varias estrellas con al menos dos compañeras más tenues.'] },
      aldebaran: { n: 'Aldebarán', tag: 'El ojo del Toro', f: [
        'Aldebarán es una estrella roja anaranjada de Tauro. Parece el ojo rojo y brillante del toro.'], d: [
        'Aldebarán está a unos 65 años luz y mide 44 veces el ancho del Sol: es una gigante naranja.',
        'Es la estrella más brillante de Tauro. Su nombre significa «el que sigue», porque sale después de las Pléyades.',
        'No se han encontrado planetas alrededor de Aldebarán, pero su atmósfera se agita de una forma lenta y poco común para una estrella gigante.'] },
      antares: { n: 'Antares', tag: 'El rival de Marte', f: [
        'Antares es una supergigante roja de Escorpio. Su nombre significa «rival de Marte», porque tiene el mismo color rojo.'], d: [
        'Antares está a unos 550 años luz: una supergigante roja de unas 700 veces el ancho del Sol.',
        'Como Betelgeuse, está cerca del final de su vida y algún día explotará como supernova.',
        'Antares tiene una estrella compañera azul que se ve con telescopio, como una joya azul junto a una llama roja.'] },
      canopus: { n: 'Canopo', tag: 'Una estrella brillante del sur', f: [
        'Canopo es la segunda estrella más brillante del cielo nocturno. Es difícil de ver desde el hemisferio norte.'], d: [
        'Canopo está a unos 310 años luz: una supergigante blanca muy brillante, de unas 70 veces el ancho del Sol.',
        'Está mucho más lejos que Sirio y aun así es muy brillante, lo que significa que brilla con unas 10.000 veces la luz del Sol.',
        'En la antigua China, Canopo era un símbolo de vida larga, y solo se ve desde latitudes bajas del cielo del norte.'] },
      capella: { n: 'Capella', tag: 'Una estrella brillante de Auriga', f: [
        'Capella es la estrella más brillante de Auriga. En realidad son cuatro estrellas muy juntas.'], d: [
        'Capella está a unos 43 años luz y en realidad es un sistema de cuatro estrellas en dos parejas.',
        'Sus dos gigantes amarillas más grandes son muy parecidas y giran una alrededor de la otra cada 104 días.',
        'Capella es de color blanco amarillento y es la estrella más brillante de Auriga; destaca en el cielo de invierno.'] },
      spica: { n: 'Espiga', tag: 'Una estrella brillante de Virgo', f: [
        'Espiga es la estrella más brillante de Virgo: dos estrellas azules que giran rápido una alrededor de la otra.'], d: [
        'Espiga está a unos 250 años luz: un par de estrellas azules que giran una alrededor de la otra en solo unos 4 días.',
        'Las dos estrellas están tan cerca que su gravedad las estira un poco y les da forma de huevo.',
        'Espiga es la estrella más brillante de Virgo.'] },
      pollux: { n: 'Pólux', tag: 'Uno de los gemelos', f: [
        'Pólux marca la cabeza de uno de los gemelos de la constelación de Géminis. Es una gigante naranja.'], d: [
        'Pólux está a unos 34 años luz: una gigante naranja de unas nueve veces el ancho del Sol.',
        'Tiene al menos un planeta, Pólux b, con unas tres veces la masa de Júpiter.',
        'En Géminis, Pólux y Cástor parecen un par de gemelos, con Pólux un poco más brillante.'] },
      regulus: { n: 'Régulo', tag: 'El pequeño rey', f: [
        'Régulo es la estrella más brillante de Leo. Su nombre significa «pequeño rey».'], d: [
        'Régulo está a unos 79 años luz y gira tan rápido que da una vuelta en menos de 16 horas, lo que la hace verse claramente achatada.',
        'Es una estrella joven blancoazulada, con una superficie a unos 12.000 °C.',
        'Régulo tiene una compañera tenue que podría ser una enana blanca.'] },
      fomalhaut: { n: 'Fomalhaut', tag: 'La estrella solitaria del otoño', f: [
        'Fomalhaut es una de las pocas estrellas brillantes del cielo del sur en otoño. La rodea un disco de polvo.'], d: [
        'Fomalhaut está a unos 25 años luz y la rodea un amplio disco de polvo que parece un ojo enorme.',
        'El disco tiene un anillo nítido y brillante donde pueden estar chocando cuerpos pequeños, como asteroides y cometas.',
        'Fomalhaut es una estrella joven blancoazulada, de solo unos 400 millones de años.'] },
      deneb: { n: 'Deneb', tag: 'Lejana y aun así brillante', f: [
        'Deneb es la «cola» de Cygnus, el Cisne. Está a más de 2.500 años luz y aun así brilla tanto, así que debe ser extraordinariamente grande.'], d: [
        'Deneb está a unos 2.600 años luz, una de las estrellas más lejanas que se pueden ver a simple vista.',
        'Es una supergigante blancoazulada de unas 200 veces el ancho del Sol, y brilla unas 100.000 veces más.',
        'En el Triángulo de Verano, Deneb es la estrella más lejana: la cola del Cisne.'] },
      barnard: { n: 'Estrella de Barnard', tag: 'La estrella que más rápido se mueve', f: [
        'La estrella de Barnard está a unos 6 años luz. Es una enana roja tenue y se mueve por el cielo más rápido que cualquier otra estrella.'], d: [
        'La estrella de Barnard está a unos 6 años luz: es el segundo sistema estelar más cercano al Sol después de Alfa Centauri.',
        'Es una enana roja, mucho más pequeña y tenue que el Sol, con una superficie a unos 3.000 °C.',
        'Se mueve unos 10,3 segundos de arco por el cielo cada año, más rápido que cualquier otra estrella.'] },
      andromeda: { n: 'Galaxia de Andrómeda', tag: 'La gran galaxia más cercana', f: [
        'La galaxia de Andrómeda es la gran galaxia más cercana a la Vía Láctea.',
        'Está a unos 2,5 millones de años luz. La luz que ves salió antes de que existieran los seres humanos.',
        'Está muy lejos y, sin embargo, en una noche sin Luna puedes verla a simple vista, como una mancha tenue.',
        'Dentro de unos 4.500 millones de años, Andrómeda y la Vía Láctea chocarán y se unirán en una galaxia más grande.'], d: [
        'Andrómeda es una enorme galaxia espiral de unos 200.000 años luz de ancho, más grande que la Vía Láctea, con alrededor de un billón de estrellas.',
        'Se acerca a la Vía Láctea a unos 110 km por segundo, y decenas de galaxias enanas rodean a las dos.',
        'En el cielo, Andrómeda es mucho más ancha que la Luna llena, pero es tenue: se ve mejor con prismáticos o con una foto de larga exposición.'] },
      triangulum: { n: 'Galaxia del Triángulo', tag: 'Un miembro de nuestro Grupo Local', f: [
        'La galaxia del Triángulo es la tercera galaxia más grande de nuestro Grupo Local, a unos 2,7 millones de años luz.'], d: [
        'La galaxia del Triángulo está a unos 2,7 millones de años luz y mide unos 60.000 años luz de ancho: es la tercera galaxia más grande de nuestro Grupo Local.',
        'Es una galaxia espiral con una pequeña barra en el centro, también conocida como M33.',
        'Es un miembro bastante lejano del Grupo Local y apenas se ve a simple vista desde cielos muy oscuros.'] },
      lmc: { n: 'Gran Nube de Magallanes', tag: 'Una compañera de la Vía Láctea', f: [
        'La Gran Nube de Magallanes es una pequeña galaxia satélite de la Vía Láctea, a unos 160.000 años luz. Se ve mejor desde el hemisferio sur.'], d: [
        'La Gran Nube de Magallanes es una galaxia enana irregular de unos 14.000 años luz de ancho, a unos 160.000 años luz de la Vía Láctea.',
        'Es una de las galaxias satélite más grandes de la Vía Láctea. En 1987 explotó allí una supernova que se pudo ver a simple vista.',
        'Está en el cielo del sur, cerca de Dorado y Mensa, y solo se ve desde el hemisferio sur.'] },
      smc: { n: 'Pequeña Nube de Magallanes', tag: 'Una compañera de la Vía Láctea', f: [
        'La Pequeña Nube de Magallanes es una pequeña galaxia satélite de la Vía Láctea, a unos 200.000 años luz.'], d: [
        'La Pequeña Nube de Magallanes es una galaxia enana irregular de unos 7.000 años luz de ancho, a unos 200.000 años luz de nosotros.',
        'Un fino puente de gas la une a la Gran Nube de Magallanes, y las dos pueden estar girando una alrededor de la otra.',
        'La Pequeña Nube de Magallanes tiene muchas estrellas azules jóvenes, lo que muestra que allí siguen naciendo estrellas.'] },
      m51: { n: 'Galaxia del Remolino', tag: 'Una espiral preciosa', f: [
        'La galaxia del Remolino tiene unos brazos espirales hermosos y bien formados. Está a unos 23 millones de años luz.'], d: [
        'La galaxia del Remolino está a unos 23 millones de años luz y mide unos 76.000 años luz de ancho; es una espiral vista casi de frente.',
        'Tiene una galaxia compañera más pequeña, NGC 5195, cuya gravedad agita sus brazos espirales.',
        'Fue la primera galaxia reconocida con forma espiral; la vio Lord Rosse con su telescopio en 1845.'] },
      m81: { n: 'Galaxia de Bode', tag: 'Una galaxia grande y brillante', f: [
        'La galaxia de Bode es una galaxia espiral grande y brillante, a unos 12 millones de años luz.'], d: [
        'La galaxia de Bode está a unos 12 millones de años luz y mide unos 90.000 años luz de ancho: una espiral grande y brillante.',
        'Ella y la cercana galaxia del Cigarro (M82) se atraen entre sí, rodeadas por una tenue corriente de gas.',
        'La galaxia de Bode es una de las galaxias más brillantes del cielo del norte y se puede ver con prismáticos.'] },
      m87: { n: 'Messier 87', tag: 'La primera foto de un agujero negro', f: [
        'Esta gigantesca galaxia elíptica está a unos 53 millones de años luz. La primera foto de un agujero negro, publicada en 2019, muestra el que hay en su centro.'], d: [
        'Messier 87 está a unos 53 millones de años luz y mide unos 120.000 años luz de ancho: es una de las galaxias más grandes del cúmulo de Virgo.',
        'En su centro hay un agujero negro supermasivo de unas 6.500 millones de veces la masa del Sol, que lanza un chorro de miles de años luz de largo.',
        'La primera foto de un agujero negro, publicada en 2019, mostró el anillo brillante alrededor de este mismo agujero negro.'] },
      m104: { n: 'Galaxia del Sombrero', tag: 'Lleva un sombrero', f: [
        'La galaxia del Sombrero es una galaxia espiral vista de canto. Parece llevar un ala ancha.'], d: [
        'La galaxia del Sombrero está a unos 30 millones de años luz y mide unos 50.000 años luz de ancho; es una espiral vista de canto.',
        'Tiene un bulto central brillante cruzado por una franja oscura de polvo, que la hace parecer un sombrero mexicano.',
        'Contiene muchos cúmulos globulares, y una tenue corriente de marea de estrellas la rodea.'] },
      universe: { n: 'Universo', tag: 'Donde está todo', f: [
        'El Universo observable es todo lo que podemos ver: unos 2 billones de galaxias.',
        'Empezó hace unos 13.800 millones de años y no ha parado de crecer.',
        'La luz de lo más lejano tardó 13.800 millones de años. Vemos un Universo joven.'], d: [
        'El Universo tiene unos 13.800 millones de años. Empezó a expandirse desde un estado muy caliente y denso: eso es el Big Bang.',
        'El Big Bang no fue una explosión dentro del espacio: fue el espacio mismo el que empezó a estirarse, llevando a las galaxias cada vez más lejos.',
        'La materia normal es solo un 5 % del Universo. La mayor parte parece ser materia oscura y energía oscura, que todavía no entendemos.',
        'Nuestro Sistema Solar es una parte diminuta de la Vía Láctea, y la Vía Láctea es solo una de los unos 2 billones de galaxias.'] },
    },
  },
  fr: {
    brand: 'Voyage dans l\'Univers', sub: 'Coniverse', journey: 'Voyage', home: 'Retour sur Terre',
    ladder: ['Planètes', 'Système solaire', 'Étoiles proches', 'Voie lactée', 'Galaxies', 'Univers'],
    go: 'M\'y emmener', home2: 'Rentrer', close: 'Fermer', read: 'Lis-moi', stop: 'Arrêter', more: 'En savoir plus',
    helpTitle: 'Comment jouer',
    help: ['Glisser : regarder autour', 'Molette, ou pincer à deux doigts : zoomer. Continue de dézoomer jusqu\'à voir tout l\'Univers !', 'Touche un astre ou son nom : écouter son histoire', 'Double-touche : voler jusque-là', 'Touche les marches en bas : voyager marche par marche'],
    speeds: ['Pause', 'Temps réel', '1 heure/s', '6 heures/s', '1 jour/s', '30 jours/s', '1 an/s'],
    loading: 'On allume l\'Univers…', graphicsTitle: 'On récupère l\'image…', graphicsBody: 'La carte graphique a fait une petite pause. L\'image revient tout de suite.',
    view: 'Ta vue mesure', noteLarge: 'La structure à grande échelle est illustrative', noteStar: 'Une étoile vue de près est dessinée, bien plus grande qu\'en réalité',
    credit: 'Données, sources et licences', musicPlay: 'Mettre la musique', musicPause: 'Couper la musique', viewSuffix: ' de large',
    types: { star: 'Étoile', planet: 'Planète', dwarf: 'Planète naine', moon: 'Lune', belt: 'Ceinture de petits mondes', comet: 'Comète', galaxy: 'Galaxie', group: 'Galaxies', universe: 'Univers', place: 'Lieu' },
    kDia: 'Diamètre', kSun: 'Du Soleil', kEarth: 'De la Terre', kDay: 'Durée du jour', kYear: 'Durée de l\'année', kMoons: 'Lunes connues', kDist: 'Distance', kStars: 'Étoiles', kTemp: 'Température de surface',
    constellations: 'Constellations', day: 'jours', hour: 'heures', year: 'ans', neighbors: 'Voisins du Soleil', solarSystem: 'Système solaire', nearby: 'Étoiles proches', galaxies: 'Le monde des galaxies',
    startHint: 'Voici la Terre, notre maison. Fais défiler ou pince pour partir dans l\'Univers !',
    genericStar: 'est une étoile. Sa lumière a voyagé longtemps pour arriver ici.', genericMoon: 'est une lune. Elle tourne autour d\'une planète.',
    genericGalaxy: ['Ceci est une galaxie : une famille de centaines de milliards d\'étoiles, comme une ville d\'étoiles flottant dans l\'espace.', 'Entre les galaxies, des millions d\'années lumière d\'espace presque vide.'],
    distLead: 'Elle est à environ ', distLY: ' années lumière.',
    creditBody: 'Code : écrit avec l\'aide d\'une IA sous direction humaine (licence MIT). Histoires et textes originaux : CC BY 4.0. Étoiles : HYG (CC BY-SA 4.0). Galaxies : OpenNGC (CC BY-SA 4.0). Constellations : d3-celestial (BSD-3). Textures des planètes : Solar System Scope (CC BY 4.0). Musique : « Frozen Star » de Kevin MacLeod (incompetech.com), CC BY 4.0. Moteur 3D : three.js (MIT). Narration : générée localement avec NVIDIA Magpie TTS Multilingual (NVIDIA Open Model License) et stockée en MP3 locaux.',
    bodies: {
      sun: { n: 'Soleil', tag: 'Notre étoile la plus proche', f: [
        'Le Soleil est une étoile : une boule géante de gaz chaud, surtout de l\'hydrogène et de l\'hélium.',
        'Autour d\'elle tournent huit planètes et plein de petits mondes.',
        '99,8% de tout le Système solaire, c\'est le Soleil. La Terre n\'est qu\'une pincée.'], d: [
        'Le cœur du Soleil est à environ 15 millions de degrés Celsius. Là, des noyaux d\'hydrogène fusionnent en hélium et libèrent une énergie énorme : c\'est pour ça que le Soleil brille et nous réchauffe.',
        'La surface est agitée : elle a des taches sombres, des éruptions brillantes et d\'énormes jets appelés éjections de masse coronale. Les tempêtes solaires peuvent perturber les signaux radio et les satellites près de la Terre.',
        'Sa gravité retient ensemble les huit planètes, les planètes naines, les astéroïdes et les comètes du Système solaire.'] },
      mercury: { n: 'Mercure', tag: 'La plus petite planète', f: [
        'Mercure est la planète la plus proche du Soleil, et la plus petite.',
        'Elle est couverte de cratères et ressemble beaucoup à notre Lune.',
        'Le jour y est assez chaud pour fondre le plomb (430 °C), mais la nuit la température descend à -180 °C.',
        'Une année sur Mercure ne dure que 88 jours terrestres.'], d: [
        'Mercure fait le tour du Soleil en 88 jours seulement, plus vite que n\'importe quelle autre planète : environ 47 km par seconde.',
        'Elle n\'a presque pas d\'air, alors l\'écart entre le jour et la nuit est le plus grand de toutes les planètes. Sa surface est couverte de cratères, dont l\'immense bassin Caloris.',
        'Même si Mercure est la plus proche du Soleil, ce n\'est pas la planète la plus chaude : c\'est Vénus, enveloppée d\'un air épais.'] },
      venus: { n: 'Vénus', tag: 'La planète la plus chaude', f: [
        'Vénus est la planète la plus brillante de notre ciel nocturne. Elle ressemble à une étoile qui brille.',
        'C\'est la planète la plus chaude, environ 465 °C, encore plus chaude que Mercure. Son air épais, plein de dioxyde de carbone, retient la chaleur comme une couverture.',
        'Vénus tourne à l\'envers. Sur Vénus, le Soleil se lève à l\'ouest.',
        'Un jour sur Vénus dure plus longtemps que son année.'], d: [
        'Vénus est presque de la même taille que la Terre, alors on l\'appelle la planète sœur de la Terre. D\'épais nuages cachent sa surface : on ne voit que le sommet des nuages.',
        'Son air est presque entièrement fait de dioxyde de carbone, et les nuages contiennent de l\'acide sulfurique. La pression à la surface est plus de 90 fois celle de la Terre, comme au fond de la mer.',
        'Vénus tourne sur elle-même en 243 jours terrestres, mais fait le tour du Soleil en seulement 225 jours. Les sondes soviétiques Venera s\'y sont posées et ont envoyé des photos.'] },
      earth: { n: 'Terre', tag: 'Notre maison', f: [
        'La Terre est la troisième planète et la seule avec une mer.',
        'La Lune met 27 jours pour faire un tour de la Terre.',
        'La Terre tourne en un jour. Une année, c\'est un tour du Soleil, 365 jours.'], d: [
        'À l\'intérieur, la Terre ressemble à un œuf dur : un noyau de fer brûlant au centre, une épaisse couche appelée le manteau, et une fine croûte à l\'extérieur.',
        'L\'air autour de nous est surtout fait d\'azote et d\'oxygène. Il nous protège des radiations de l\'espace et garde la Terre assez chaude pour que l\'eau reste liquide.',
        'La surface de la Terre bouge lentement : la croûte est découpée en plaques, et là où elles se poussent, s\'écartent ou glissent, naissent des montagnes, des fosses profondes et des tremblements de terre.'] },
      moon: { n: 'Lune', tag: 'La compagne', f: [
        'La Lune est la lune de la Terre, à 384.000 km.',
        'Sur la Lune, pas d\'air ni d\'eau. Le jour brûle, la nuit gèle.',
        'La Lune nous montre toujours la même face.'], d: [
        'La Lune s\'est formée il y a environ 4,5 milliards d\'années : les scientifiques pensent qu\'un corps de la taille de Mars a frappé la jeune Terre, et que les débris se sont rassemblés pour former la Lune.',
        'Sa surface a des « mers » sombres et des hauts plateaux clairs, ainsi que beaucoup de cratères. Les mers ne sont pas de l\'eau : ce sont d\'immenses plaines autrefois recouvertes de lave.',
        'Sans air, la Lune passe d\'environ 120 °C le jour à -130 °C la nuit. Les astronautes y ont laissé des empreintes et des instruments.'] },
      mars: { n: 'Mars', tag: 'La planète rouge', f: [
        'Mars est rouge : à cause de sable rouillé.',
        'L\'Olympus Mons haut de 22 km est le plus grand volcan du Système solaire.',
        'Mars a deux petites lunes : Phobos et Déimos.'], d: [
        'Mars mesure environ la moitié de la largeur de la Terre. Son air est très mince et surtout fait de dioxyde de carbone ; c\'est pourquoi, même si elle est plus loin du Soleil que la Terre, il peut y faire environ 20 °C à midi.',
        'L\'Olympus Mons mesure environ 22 km de haut et 600 km de large, bien plus grand que l\'Everest. À côté, les Valles Marineris s\'étendent sur plus de 4.000 km : l\'un des plus grands canyons du Système solaire.',
        'Aux pôles de Mars, il y a des calottes de glace, et de la glace d\'eau est gelée dans le sol. Les scientifiques cherchent des traces de vie passée.',
        'Des rovers comme Curiosity et Perseverance explorent sa surface, et la mission chinoise Tianwen-1 est aussi arrivée sur Mars.'] },
      phobos: { n: 'Phobos', generic: 'moon' },
      deimos: { n: 'Déimos', generic: 'moon' },
      jupiter: { n: 'Jupiter', tag: 'La plus grande planète', f: [
        'Jupiter est une géante gazeuse, plus lourde que toutes les autres planètes réunies.',
        'La Grande Tache rouge est une tempête plus grande que la Terre.',
        'Jupiter a plus de 90 lunes. Ganymède est plus grande que Mercure.'], d: [
        'Jupiter est une géante gazeuse faite surtout d\'hydrogène et d\'hélium, sans surface solide. Des nuages de glace d\'ammoniac forment ses bandes claires et sombres.',
        'Sa gravité puissante agit comme un aspirateur géant : elle attrape beaucoup de comètes et d\'astéroïdes et protège peut-être ainsi la vie sur Terre.',
        'Jupiter a plus de 90 lunes. Les quatre plus grandes, Io, Europe, Ganymède et Callisto, ont été découvertes par Galilée avec une lunette en 1610.',
        'Le champ magnétique de Jupiter est très puissant, et de belles aurores brillent autour de ses pôles, bien plus grandes que celles de la Terre.'] },
      io: { n: 'Io', tag: 'Le monde le plus volcanique', f: [
        'Io a plus de volcans que n\'importe quel autre monde du Système solaire. Le soufre la colore en jaune et en orange.'], d: [
        'Io compte plus de 400 volcans actifs : c\'est le monde le plus volcanique du Système solaire. Certaines éruptions projettent des gaz à des centaines de kilomètres de haut.',
        'La chaleur vient de la gravité de Jupiter, qui tire et presse Io pendant sa course, avec les autres lunes. Ce frottement intérieur garde son intérieur en fusion.',
        'Io a à peu près la même taille que notre Lune.'] },
      europa: { n: 'Europe', tag: 'Un océan sous la glace', f: [
        'Sous la coquille de glace d\'Europe se cache un océan profond. Beaucoup de scientifiques pensent que la vie pourrait y exister.'], d: [
        'Europe est recouverte d\'une coquille de glace lisse. En dessous pourrait se trouver un océan salé de 100 km de profondeur, contenant plus d\'eau que tous les océans de la Terre réunis.',
        'Les scientifiques pensent qu\'Europe a de l\'eau et de la chaleur : les ingrédients qui pourraient permettre la vie.',
        'La sonde Europa Clipper de la NASA est en route pour étudier de près sa glace et son océan caché.'] },
      ganymede: { n: 'Ganymède', tag: 'La plus grande lune', f: [
        'Ganymède est la plus grande lune du Système solaire. Elle est plus grande que la planète Mercure.'], d: [
        'Ganymède est la plus grande lune du Système solaire, large d\'environ 5.268 km : plus grande que la planète Mercure, et bien plus grande que Pluton.',
        'C\'est la seule lune connue à avoir son propre champ magnétique, avec donc aussi des aurores à ses pôles.',
        'La surface de Ganymède présente de vieilles zones sombres et des régions plus claires et striées, faites de roche et de glace. En 1996, le télescope Hubble a trouvé des indices d\'une atmosphère très mince.'] },
      callisto: { n: 'Callisto', tag: 'Couverte de cratères', f: [
        'Callisto est couverte de cratères. C\'est l\'un des mondes les plus criblés de cratères que nous connaissons.'], d: [
        'Callisto est presque entièrement couverte de cratères. Sa surface est très ancienne : on dirait un mélange des hauts plateaux de la Lune et du noyau sombre d\'une comète.',
        'Un océan pourrait se cacher sous sa croûte de glace. Comme Callisto tourne plus loin de Jupiter, elle reçoit moins de radiations, ce qui en fait un lieu possible pour de futures explorations.',
        'Large d\'environ 4.821 km, Callisto est la troisième plus grande lune du Système solaire.'] },
      saturn: { n: 'Saturne', tag: 'La planète aux anneaux', f: [
        'Saturne est célèbre pour ses beaux anneaux.',
        'Les anneaux sont d\'innombrables morceaux de glace et de roche, du grain de sable à la maison.',
        'Saturne est énorme mais légère : moins dense que l\'eau. Plus de 270 lunes.'], d: [
        'Les anneaux de Saturne s\'étendent sur environ 280.000 km, mais ils n\'ont souvent que quelques dizaines de mètres à un kilomètre d\'épaisseur : comme une immense feuille de papier.',
        'Saturne est une géante gazeuse avec des bandes et d\'énormes tempêtes. Son pôle Nord porte une étrange tempête à six côtés qui dure depuis des années.',
        'Sa plus grande lune, Titan, a une atmosphère épaisse, et la lune glacée Encelade projette des panaches d\'eau depuis un océan caché sous sa glace.',
        'En 2017, la sonde Cassini a terminé sa mission en plongeant dans l\'atmosphère de Saturne.'] },
      titan: { n: 'Titan', tag: 'La lune aux lacs', f: [
        'Titan a une atmosphère épaisse, et aussi des lacs et des rivières de méthane liquide.'], d: [
        'Titan est la deuxième plus grande lune du Système solaire, plus grande que Mercure, et la seule lune avec une atmosphère épaisse. Son air est surtout de l\'azote et paraît orange.',
        'À sa surface, il fait très froid : environ -180 °C. Du méthane et de l\'éthane liquides y forment des lacs et des rivières, et il y pleut même du méthane.',
        'En 2005, la sonde Huygens s\'est posée sur Titan et a renvoyé les premières photos de sa surface.'] },
      enceladus: { n: 'Encelade', generic: 'moon' },
      mimas: { n: 'Mimas', generic: 'moon' },
      tethys: { n: 'Téthys', generic: 'moon' },
      dione: { n: 'Dioné', generic: 'moon' },
      rhea: { n: 'Rhéa', generic: 'moon' },
      iapetus: { n: 'Japet', tag: 'La lune à deux faces', f: [
        'Une face de Japet est claire et l\'autre est sombre, comme un demi-masque. Il met 79 jours pour faire le tour de Saturne.'], d: [
        'Un côté de Japet est aussi sombre que le charbon, tandis que l\'autre est blanc de glace. La frontière entre le clair et le sombre est nette.',
        'Une crête haute d\'environ 13 km longe une grande partie de son équateur, comme la couture d\'une noix.',
        'Japet mesure environ 1.470 km de diamètre et met 79 jours à faire le tour de Saturne.'] },
      uranus: { n: 'Uranus', tag: 'La planète couchée', f: [
        'Uranus est une géante de glace bleu-vert. Le méthane dans son air lui donne sa couleur bleue.',
        'Uranus roule sur le côté : son axe est incliné d\'environ 98°, peut-être parce que quelque chose l\'a heurtée il y a longtemps.',
        'C\'est la première planète découverte avec un télescope, en 1781.',
        'Une année sur Uranus dure 84 années terrestres.'], d: [
        'Uranus est une géante de glace faite surtout de glaces d\'eau, d\'ammoniac et de méthane. Elle est très loin du Soleil, avec une température de surface d\'environ -200 °C.',
        'Son axe est incliné d\'environ 98° : elle roule donc sur elle-même autour du Soleil. Chaque pôle regarde le Soleil pendant 42 ans de jour, puis 42 ans de nuit.',
        'Uranus a 28 lunes connues et 13 anneaux faibles. Ses lunes portent les noms de personnages de Shakespeare et d\'Alexander Pope.',
        'William Herschel a découvert la planète en 1781.'] },
      titania: { n: 'Titania', generic: 'moon' },
      oberon: { n: 'Obéron', generic: 'moon' },
      ariel: { n: 'Ariel', generic: 'moon' },
      umbriel: { n: 'Umbriel', generic: 'moon' },
      miranda: { n: 'Miranda', tag: 'La lune à la plus haute falaise', f: [
        'Miranda a une falaise d\'environ 20 km de haut, la plus haute connue du Système solaire.'], d: [
        'Miranda ne mesure qu\'environ 470 km de diamètre, mais sa surface est un puzzle de canyons, de failles et de hauts plateaux.',
        'Sa falaise Verona Rupes mesure environ 20 km de haut : plus de deux fois la hauteur de l\'Everest, et c\'est la plus haute falaise connue du Système solaire.',
        'Miranda est une lune d\'Uranus, observée de près quand Voyager 2 est passée en 1986.'] },
      neptune: { n: 'Neptune', tag: 'La planète la plus lointaine', f: [
        'Neptune est la planète la plus éloignée du Soleil. Le méthane dans son air la rend bleu foncé.',
        'Neptune a les vents les plus rapides du Système solaire : plus de 2.000 km/h.',
        'Neptune a été trouvée grâce aux mathématiques. En 1846, les astronomes ont su où regarder grâce à un calcul.',
        'Une année sur Neptune dure 165 années terrestres. Depuis sa découverte, elle vient tout juste de finir un tour.'], d: [
        'Neptune est une géante de glace, à peu près de la même taille qu\'Uranus mais plus lourde. Le méthane de son air lui donne une couleur bleu foncé.',
        'Ses vents peuvent souffler à plus de 2.000 km/h : les plus rapides du Système solaire. Elle a aussi eu une immense tempête appelée la Grande Tache sombre.',
        'Neptune a 16 lunes connues. Sa plus grande, Triton, est glacée mais a des geysers d\'azote.',
        'En 1846, Le Verrier et Adams ont chacun calculé où Neptune devait se trouver à partir des irrégularités de l\'orbite d\'Uranus, et on l\'y a trouvée.'] },
      triton: { n: 'Triton', tag: 'La lune qui tourne à l\'envers', f: [
        'Triton est la plus grande lune de Neptune. Elle tourne autour de Neptune dans le sens inverse de la plupart des lunes.'], d: [
        'Triton est la septième plus grande lune du Système solaire, un peu plus petite que notre Lune. Sa surface est couverte de glace brillante d\'azote et de méthane.',
        'Triton tourne autour de Neptune à l\'envers par rapport à la plupart des lunes. Les scientifiques pensent qu\'il pourrait être un objet de la ceinture de Kuiper capturé par Neptune il y a longtemps.',
        'Sa surface est à environ -235 °C, l\'une des plus froides jamais mesurées dans le Système solaire, et pourtant des geysers d\'azote y éclatent encore.',
        'Neptune a 16 lunes connues, et Triton est la plus grande.'] },
      proteus: { n: 'Protée', generic: 'moon' },
      pluto: { n: 'Pluton', tag: 'Une planète naine dans la ceinture de Kuiper', f: [
        'Pluton habite dans la ceinture de Kuiper, au bord du Système solaire. C\'est une planète naine.',
        'Elle a une immense région en forme de cœur, faite de glace.',
        'Pluton est plus petite que notre Lune, et pourtant elle a 5 lunes. Sa plus grande lune, Charon, fait la moitié de sa taille.',
        'En 2006, les astronomes ont fait passer Pluton du statut de « planète » à celui de « planète naine ».',
        'En 2015, la sonde New Horizons a survolé Pluton et l\'a photographiée.'], d: [
        'Pluton est très loin du Soleil, à environ 5,9 milliards de km en moyenne. La lumière du Soleil met environ cinq heures et demie pour l\'atteindre.',
        'Sa surface est extrêmement froide, environ -230 °C, recouverte de glaces d\'azote, de méthane et de monoxyde de carbone. Sa région en forme de cœur, Tombaugh Regio, est bien visible.',
        'Pluton met 248 ans pour faire le tour du Soleil, et son orbite est inclinée et étirée : parfois, elle passe plus près du Soleil que Neptune.',
        'Pluton et Charon forment un couple dont le centre de gravité se trouve en dehors de Pluton.'] },
      charon: { n: 'Charon', tag: 'La lune de Pluton', f: [
        'Charon est la plus grande lune de Pluton, moitié aussi grande que Pluton. Ils se montrent toujours la même face.'], d: [
        'Charon est la plus grande lune de Pluton, large d\'environ 1.212 km, soit plus de la moitié du diamètre de Pluton.',
        'Charon et Pluton tournent l\'un autour de l\'autre et se montrent toujours la même face, comme deux danseurs qui se tiennent par la main.',
        'Son pôle Nord porte une calotte rougeâtre appelée Mordor, faite de méthane gelé.'] },
      ceres: { n: 'Cérès', tag: 'La reine de la ceinture d\'astéroïdes', f: [
        'Cérès est le plus grand objet de la ceinture d\'astéroïdes, et la planète naine la plus proche du Soleil.'], d: [
        'Cérès mesure environ 940 km de diamètre : c\'est le plus grand corps de la ceinture d\'astéroïdes, avec environ un tiers de sa masse totale.',
        'Elle est faite de roche et de glace, et un océan pourrait se cacher sous sa surface.',
        'La sonde Dawn de la NASA, lancée en 2007, est entrée en orbite autour de Cérès en 2015 et y a trouvé des dépôts de sel brillants et des volcans de glace.'] },
      asteroids: { n: 'Ceinture d\'astéroïdes', tag: 'Entre Mars et Jupiter', f: [
        'La ceinture d\'astéroïdes se trouve entre Mars et Jupiter. Elle contient des millions de rochers.',
        'Même si on l\'appelle une ceinture, c\'est surtout du vide. Les rochers voisins sont séparés par des centaines de milliers de kilomètres.',
        'Tout ce qu\'elle contient réuni est bien plus léger que la Lune.'], d: [
        'Le plus grand objet de la ceinture est Cérès, large d\'environ 940 km, classée planète naine. Vesta et Pallas viennent ensuite.',
        'Ces rochers sont des restes du jeune Système solaire. La forte gravité de Jupiter les a perturbés, les empêchant de se rassembler en une planète.',
        'Certains astéroïdes passent près de la Terre. Les scientifiques les suivent et cherchent comment protéger notre planète.'] },
      kuiper: { n: 'Ceinture de Kuiper', tag: 'Au-delà de Neptune', f: [
        'La ceinture de Kuiper se trouve au-delà de Neptune, de 30 à 50 fois plus loin du Soleil que la Terre.',
        'Elle est pleine de petits mondes de glace. La planète naine Pluton y habite.',
        'Beaucoup de comètes partent d\'ici, puis s\'élancent vers le Soleil.'], d: [
        'La ceinture de Kuiper est une deuxième ceinture, glacée, située au-delà de la ceinture d\'astéroïdes, après l\'orbite de Neptune.',
        'Elle contient des planètes naines comme Pluton, Hauméa, Makémaké et Éris, et d\'innombrables rochers de glace.',
        'Les objets de la ceinture de Kuiper sont comme des fossiles du jeune Système solaire : les étudier nous aide à comprendre comment il s\'est formé.',
        'La sonde New Horizons de la NASA a survolé Pluton en 2015, puis un objet de la ceinture de Kuiper appelé Arrokoth.'] },
      halley: { n: 'Comète de Halley', tag: 'De retour tous les 76 ans', f: [
        'La comète de Halley rend visite à la Terre à peu près tous les 76 ans.',
        'Elle est venue pour la dernière fois en 1986. Sa prochaine visite sera en 2061.',
        'Une comète a une longue queue, et la queue pointe toujours à l\'opposé du Soleil.'], d: [
        'La comète de Halley est une « boule de neige sale » faite de glace, de poussière et de roche, en forme de cacahuète, longue d\'environ 15 km.',
        'C\'est une comète de courte période, sur une orbite très allongée : au plus loin, elle va au-delà de Neptune ; au plus près, elle passe à l\'intérieur de l\'orbite terrestre.',
        'L\'astronome britannique Edmond Halley a calculé en 1705 qu\'elle reviendrait en 1758. Il n\'a pas vécu assez longtemps pour la revoir, mais la comète est revenue comme prévu et porte son nom.',
        'Elle reviendra en 2061 : pense à lever les yeux !'] },
      milkyway: { n: 'Voie lactée', tag: 'Notre ville d\'étoiles', f: [
        'La Voie lactée est notre galaxie : des centaines de milliards d\'étoiles en spirale.',
        'Elle fait 100.000 années lumière de large ; le Soleil siège à 26.000 années lumière du centre.',
        'La bande du ciel nocturne, c\'est la spirale vue de l\'intérieur.'], d: [
        'La Voie lactée appartient à un petit groupe appelé le Groupe local, avec la galaxie d\'Andromède, la galaxie du Triangle et des dizaines de galaxies naines.',
        'Les jeunes étoiles du disque brillent d\'une lumière bleu-blanc, et de brillants nuages de gaz appelés nébuleuses, dans les bras en spirale, sont les berceaux de nouvelles étoiles.',
        'Au centre se trouve un trou noir supermassif appelé Sagittarius A*, environ 4 millions de fois la masse du Soleil. Sa première image a été publiée en 2022.',
        'Les scientifiques pensent que la Voie lactée et Andromède se rencontreront et fusionneront dans environ 4,5 milliards d\'années.'] },
      sol: { n: 'Soleil', tag: 'Une étoile parmi tant d\'autres', f: [
        'De loin, le Soleil n\'est qu\'une étoile jaune ordinaire.',
        'L\'étoile la plus proche du Soleil est Proxima du Centaure, à environ 4,24 années-lumière.',
        'Si on réduisait le Soleil et Proxima à des balles de ping-pong, elles seraient à environ 1.100 km l\'une de l\'autre.'], d: [
        'Le Soleil paraît jaune, mais sa lumière est presque blanche ; c\'est l\'air de la Terre qui le fait paraître plus jaune vu du sol.',
        'Le Soleil mesure environ 1,4 million de km de diamètre, soit 109 Terres côte à côte, et il contient plus de 99,8 % de la masse du Système solaire.',
        'Parmi les quelque 200 milliards d\'étoiles de la Voie lactée, le Soleil est une étoile ordinaire de taille moyenne, âgée d\'environ 4,6 milliards d\'années.'] },
      proxima: { n: 'Proxima du Centaure', tag: 'L\'étoile la plus proche', f: [
        'L\'étoile la plus proche du Soleil est Proxima du Centaure, à 4,24 années lumière.',
        'Elle a une planète, Proxima b, où la vie serait peut-être possible.',
        'Même la sonde la plus rapide mettrait des dizaines de milliers d\'années.'], d: [
        'Proxima du Centaure est une naine rouge, large d\'environ un septième du Soleil. Sa surface est à environ 3.000 °C, bien plus froide que le Soleil.',
        'Elle est à environ 4,24 années-lumière de nous, soit environ 40.000 milliards de km. Même la lumière met plus de quatre ans pour venir jusqu\'à nous.',
        'Proxima b se trouve dans la zone habitable de son étoile et en fait le tour en environ 11 jours. Elle pourrait être un peu plus lourde que la Terre. Savoir si la vie y est possible demande encore beaucoup d\'études.',
        'Proxima fait en fait partie du système d\'Alpha du Centaure : c\'est son membre le plus proche de nous.'] },
      alphacen: { n: 'Alpha du Centaure', tag: 'Le système d\'étoiles le plus proche', f: [
        'Alpha du Centaure est le système d\'étoiles le plus proche du Soleil, dans la constellation du Centaure.',
        'Il contient trois étoiles : deux étoiles semblables au Soleil, et la naine rouge Proxima du Centaure.'], d: [
        'Alpha du Centaure est à environ 4,37 années-lumière. Ses deux étoiles principales, Alpha du Centaure A et B, tournent l\'une autour de l\'autre en 79 ans.',
        'La naine rouge Proxima du Centaure est loin du couple, mais reste liée à lui par la gravité.',
        'Alpha du Centaure est la troisième étoile la plus brillante du ciel nocturne, et on ne peut la voir que depuis l\'hémisphère sud.'] },
      sirius: { n: 'Sirius', tag: 'L\'étoile la plus brillante du ciel nocturne', f: [
        'Sirius est l\'étoile la plus brillante du ciel nocturne, dans la constellation du Grand Chien.',
        'Elle est à 8,6 années-lumière.',
        'Sirius est en fait un couple d\'étoiles : une grande et brillante, et une petite naine blanche.'], d: [
        'Sirius est à environ 8,6 années-lumière et est l\'étoile la plus brillante du ciel nocturne. Elle brille tant parce qu\'elle est lumineuse et assez proche.',
        'Son compagnon, Sirius B, est une naine blanche : à peu près aussi large que la Terre, mais presque aussi massive que le Soleil.',
        'Les anciens Égyptiens avaient remarqué que, quand Sirius se levait juste avant l\'aube, la crue du Nil approchait.'] },
      betelgeuse: { n: 'Bételgeuse', tag: 'Une supergéante rouge', f: [
        'Bételgeuse est une supergéante rouge : l\'étoile rouge sur « l\'épaule gauche » d\'Orion.',
        'Elle est si grande que, si elle prenait la place du Soleil, elle avalerait Mercure, Vénus, la Terre et Mars.',
        'Un jour, elle pourrait exploser en supernova. Elle brillerait alors autant que la pleine Lune.'], d: [
        'Bételgeuse est environ 700 fois plus large que le Soleil. Placée là où est le Soleil, elle atteindrait presque l\'orbite de Jupiter.',
        'C\'est une supergéante proche de la fin de sa vie. D\'énormes bulles bouillonnent à sa surface, ce qui fait varier sa luminosité. Elle s\'est soudainement assombrie en 2019-2020, en partie à cause de poussière.',
        'Les astronomes pensent qu\'elle explosera un jour en supernova, mais sans doute pas avant au moins 100.000 ans : pas besoin de s\'inquiéter maintenant.'] },
      polaris: { n: 'Polaris', tag: 'L\'étoile du Nord', f: [
        'Polaris se trouve presque exactement au-dessus du pôle Nord de la Terre.',
        'Repère-la la nuit et tu pourras t\'orienter : elle indique la direction du nord.',
        'Polaris est à environ 433 années-lumière.'], d: [
        'Polaris est en fait un système de trois étoiles. Son étoile principale est une supergéante jaune à environ 433 années-lumière.',
        'L\'axe de la Terre vacille lentement sur environ 26.000 ans : Polaris n\'est donc pas l\'étoile polaire pour toujours. Dans environ 12.000 ans, Véga prendra sa place.',
        'Comme elle est presque exactement au-dessus du pôle Nord, Polaris semble immobile pendant que les autres étoiles tournent autour d\'elle.'] },
      vega: { n: 'Véga', tag: 'L\'étoile de la Tisserande', f: [
        'Véga est l\'étoile la plus brillante de la Lyre. Dans une légende chinoise, c\'est la Tisserande.',
        'Elle et l\'étoile du Bouvier se font face de part et d\'autre de la Voie lactée.',
        'Véga est l\'une des étoiles les plus brillantes du ciel d\'été, à 25 années-lumière.'], d: [
        'Véga est à environ 25 années-lumière, environ 2,5 fois plus large que le Soleil, avec une surface à environ 9.600 °C.',
        'Elle tourne si vite que son équateur fait un tour en 12,5 heures environ, ce qui la boursoufle au milieu.',
        'Un disque de poussière entoure Véga, et les astronomes pensent que des planètes pourraient s\'y former.'] },
      altair: { n: 'Altaïr', tag: 'L\'étoile du Bouvier', f: [
        'Altaïr est l\'étoile la plus brillante de l\'Aigle. En Chine, on l\'appelle l\'étoile du Bouvier.',
        'Elle fait face à Véga de l\'autre côté de la Voie lactée.',
        'Altaïr est à environ 16,7 années-lumière. Elle tourne si vite qu\'elle fait un tour en moins de 10 heures.'], d: [
        'Altaïr est à environ 16,7 années-lumière et environ 1,8 fois plus large que le Soleil.',
        'Elle tourne extrêmement vite, en moins de 10 heures, si bien que son équateur bombe vers l\'extérieur et que ses pôles sont plus chauds et plus plats.',
        'Altaïr a deux étoiles compagnes plus faibles et est l\'étoile la plus brillante de l\'Aigle.'] },
      arcturus: { n: 'Arcturus', tag: 'La plus brillante du ciel boréal', f: [
        'Arcturus est l\'étoile la plus brillante de la moitié nord du ciel nocturne, à environ 37 années-lumière. C\'est une géante orange.'], d: [
        'Arcturus est une géante orange environ 25 fois plus large que le Soleil, avec une surface plus froide.',
        'Elle a épuisé l\'hydrogène de son cœur et gonfle en devenant plus brillante, près de la fin de sa vie.',
        'À environ 37 années-lumière, Arcturus est l\'étoile la plus brillante de la moitié nord du ciel nocturne. Au printemps, suis la courbe de la queue de la Grande Ourse pour la trouver.'] },
      rigel: { n: 'Rigel', tag: 'Une supergéante bleue', f: [
        'Rigel est l\'étoile bleu-blanc sur le « pied droit » d\'Orion. Elle brille environ 120.000 fois plus que le Soleil.'], d: [
        'Rigel est à environ 860 années-lumière : c\'est une supergéante bleue plus de 70 fois plus large que le Soleil.',
        'Elle est très jeune, seulement 8 millions d\'années, et pourtant déjà proche de la fin de sa vie. Sa lumière est bleu-blanc, venue d\'une surface à environ 12.000 °C.',
        'Rigel est un système de plusieurs étoiles, avec au moins deux compagnes plus faibles.'] },
      aldebaran: { n: 'Aldébaran', tag: 'L\'œil du Taureau', f: [
        'Aldébaran est une étoile orange-rouge dans le Taureau. On dirait l\'œil rougeoyant du taureau.'], d: [
        'Aldébaran est à environ 65 années-lumière et 44 fois plus large que le Soleil : c\'est une géante orange.',
        'C\'est l\'étoile la plus brillante du Taureau. Son nom signifie « celle qui suit », parce qu\'elle se lève après l\'amas des Pléiades.',
        'Aucune planète n\'a été trouvée autour d\'Aldébaran, mais son atmosphère bouillonne lentement, d\'une façon inhabituelle pour une géante.'] },
      antares: { n: 'Antarès', tag: 'La rivale de Mars', f: [
        'Antarès est une supergéante rouge dans le Scorpion. Son nom signifie « rivale de Mars », parce qu\'elles ont la même couleur rouge.'], d: [
        'Antarès est à environ 550 années-lumière : une supergéante rouge à peu près 700 fois plus large que le Soleil.',
        'Comme Bételgeuse, elle est proche de la fin de sa vie et explosera un jour en supernova.',
        'Antarès a une étoile compagne bleue, visible au télescope, comme un bijou bleu près d\'une flamme rouge.'] },
      canopus: { n: 'Canopus', tag: 'Une étoile brillante du Sud', f: [
        'Canopus est la deuxième étoile la plus brillante du ciel nocturne. Elle est difficile à voir depuis l\'hémisphère nord.'], d: [
        'Canopus est à environ 310 années-lumière : une brillante supergéante blanche à peu près 70 fois plus large que le Soleil.',
        'Elle est bien plus loin que Sirius et pourtant encore très brillante : elle émet environ 10.000 fois la lumière du Soleil.',
        'Dans la Chine ancienne, Canopus était un symbole de longue vie, et elle n\'est visible que depuis les basses latitudes du ciel nord.'] },
      capella: { n: 'Capella', tag: 'Une étoile brillante du Cocher', f: [
        'Capella est l\'étoile la plus brillante du Cocher. C\'est en fait quatre étoiles très proches les unes des autres.'], d: [
        'Capella est à environ 43 années-lumière et constitue en fait un système de quatre étoiles en deux paires.',
        'Ses deux plus grandes géantes jaunes se ressemblent beaucoup et tournent l\'une autour de l\'autre tous les 104 jours.',
        'Capella est jaune-blanc et c\'est l\'étoile la plus brillante du Cocher, bien visible dans le ciel d\'hiver.'] },
      spica: { n: 'Spica', tag: 'Une étoile brillante de la Vierge', f: [
        'Spica est l\'étoile la plus brillante de la Vierge : deux étoiles bleues qui tournent vite l\'une autour de l\'autre.'], d: [
        'Spica est à environ 250 années-lumière : un couple d\'étoiles bleues qui tournent l\'une autour de l\'autre en seulement 4 jours environ.',
        'Les deux étoiles sont si proches que leur gravité les étire un peu en forme d\'œuf.',
        'Spica est l\'étoile la plus brillante de la Vierge.'] },
      pollux: { n: 'Pollux', tag: 'L\'un des Jumeaux', f: [
        'Pollux marque la tête de l\'un des jumeaux de la constellation des Gémeaux. C\'est une géante orange.'], d: [
        'Pollux est à environ 34 années-lumière : une géante orange environ neuf fois plus large que le Soleil.',
        'Elle a au moins une planète, Pollux b, avec environ trois fois la masse de Jupiter.',
        'Dans les Gémeaux, Pollux et Castor ressemblent à un couple de jumeaux, Pollux étant un peu plus brillante.'] },
      regulus: { n: 'Régulus', tag: 'Le petit roi', f: [
        'Régulus est l\'étoile la plus brillante du Lion. Son nom signifie « petit roi ».'], d: [
        'Régulus est à environ 79 années-lumière et tourne si vite qu\'elle fait un tour en moins de 16 heures, ce qui l\'aplatit visiblement.',
        'C\'est une jeune étoile bleu-blanc avec une surface à environ 12.000 °C.',
        'Régulus a une faible compagne qui pourrait être une naine blanche.'] },
      fomalhaut: { n: 'Fomalhaut', tag: 'L\'étoile solitaire de l\'automne', f: [
        'Fomalhaut est l\'une des rares étoiles brillantes du ciel sud en automne. Un disque de poussière l\'entoure.'], d: [
        'Fomalhaut est à environ 25 années-lumière, entourée d\'un large disque de poussière qui ressemble à un immense œil.',
        'Le disque a un anneau net et brillant, où de petits corps pourraient entrer en collision comme des astéroïdes et des comètes.',
        'Fomalhaut est une jeune étoile bleu-blanc, âgée d\'environ 400 millions d\'années seulement.'] },
      deneb: { n: 'Deneb', tag: 'Loin, mais brillante', f: [
        'Deneb est la « queue » du Cygne. Elle est à plus de 2.500 années-lumière, et pourtant encore si brillante : elle doit donc être extrêmement grande.'], d: [
        'Deneb est à environ 2.600 années-lumière, l\'une des étoiles les plus lointaines visibles à l\'œil nu.',
        'C\'est une supergéante bleu-blanc à peu près 200 fois plus large que le Soleil, brillant environ 100.000 fois plus.',
        'Dans le Triangle d\'été, Deneb est l\'étoile la plus lointaine : c\'est la queue du Cygne.'] },
      barnard: { n: 'Étoile de Barnard', tag: 'L\'étoile la plus rapide', f: [
        'L\'étoile de Barnard est à environ 6 années-lumière. C\'est une naine rouge faible, et elle se déplace dans le ciel plus vite que n\'importe quelle autre étoile.'], d: [
        'L\'étoile de Barnard est à environ 6 années-lumière : c\'est le deuxième système d\'étoiles le plus proche du Soleil, après Alpha du Centaure.',
        'C\'est une naine rouge, bien plus petite et plus faible que le Soleil, avec une surface à environ 3.000 °C.',
        'Elle se déplace d\'environ 10,3 secondes d\'arc par an dans le ciel, plus vite que n\'importe quelle autre étoile.'] },
      andromeda: { n: 'Galaxie d\'Andromède', tag: 'La grande galaxie la plus proche', f: [
        'La galaxie d\'Andromède est la grande galaxie la plus proche de la Voie lactée.',
        'Elle est à environ 2,5 millions d\'années-lumière. La lumière que tu vois est partie avant l\'apparition des humains.',
        'Elle est si loin, et pourtant, par une nuit sans Lune, tu peux la voir à l\'œil nu, comme une tache pâle.',
        'Dans environ 4,5 milliards d\'années, Andromède et la Voie lactée entreront en collision et fusionneront en une seule plus grande galaxie.'], d: [
        'Andromède est une immense galaxie spirale large d\'environ 200.000 années-lumière, plus grande que la Voie lactée, avec environ 1.000 milliards d\'étoiles.',
        'Elle se rapproche de la Voie lactée à environ 110 km/s, et des dizaines de galaxies naines entourent ce couple.',
        'Dans le ciel, Andromède est bien plus large que la pleine Lune, mais elle est faible : des jumelles ou une photo posée la montrent le mieux.'] },
      triangulum: { n: 'Galaxie du Triangle', tag: 'Un membre de notre Groupe local', f: [
        'La galaxie du Triangle est la troisième plus grande galaxie de notre Groupe local, à environ 2,7 millions d\'années-lumière.'], d: [
        'La galaxie du Triangle est à environ 2,7 millions d\'années-lumière et large de 60.000 années-lumière : la troisième plus grande galaxie de notre Groupe local.',
        'C\'est une galaxie spirale avec une petite barre au centre, aussi appelée M33.',
        'C\'est un membre assez éloigné du Groupe local, à peine visible à l\'œil nu depuis un ciel très sombre.'] },
      lmc: { n: 'Grand Nuage de Magellan', tag: 'Un compagnon de la Voie lactée', f: [
        'Le Grand Nuage de Magellan est une petite galaxie satellite de la Voie lactée, à environ 160.000 années-lumière. On le voit surtout depuis l\'hémisphère sud.'], d: [
        'Le Grand Nuage de Magellan est une galaxie naine irrégulière large d\'environ 14.000 années-lumière, à environ 160.000 années-lumière de la Voie lactée.',
        'C\'est l\'une des plus grandes galaxies satellites de la Voie lactée. En 1987, une supernova y a explosé, visible à l\'œil nu.',
        'Il se trouve dans le ciel austral, près de la Dorade et de la Table, et ne se voit que depuis l\'hémisphère sud.'] },
      smc: { n: 'Petit Nuage de Magellan', tag: 'Un compagnon de la Voie lactée', f: [
        'Le Petit Nuage de Magellan est une petite galaxie satellite de la Voie lactée, à environ 200.000 années-lumière.'], d: [
        'Le Petit Nuage de Magellan est une galaxie naine irrégulière large d\'environ 7.000 années-lumière, à environ 200.000 années-lumière de nous.',
        'Un fin pont de gaz le relie au Grand Nuage de Magellan, et tous les deux pourraient tourner l\'un autour de l\'autre.',
        'Le Petit Nuage de Magellan contient beaucoup de jeunes étoiles bleues, ce qui montre que de nouvelles étoiles s\'y forment encore.'] },
      m51: { n: 'Galaxie du Tourbillon', tag: 'Une belle spirale', f: [
        'La galaxie du Tourbillon a de beaux bras en spirale bien formés. Elle est à environ 23 millions d\'années-lumière.'], d: [
        'La galaxie du Tourbillon est à environ 23 millions d\'années-lumière et large de 76.000 années-lumière : une spirale vue presque de face.',
        'Elle a une plus petite galaxie compagne, NGC 5195, dont la gravité remue ses bras en spirale.',
        'C\'est la première galaxie reconnue comme ayant une forme spirale, observée par Lord Rosse avec son télescope en 1845.'] },
      m81: { n: 'Galaxie de Bode', tag: 'Une grande galaxie brillante', f: [
        'La galaxie de Bode est une grande galaxie spirale brillante, à environ 12 millions d\'années-lumière.'], d: [
        'La galaxie de Bode est à environ 12 millions d\'années-lumière et large de 90.000 années-lumière : une grande spirale brillante.',
        'Elle et la galaxie du Cigare (M82), toute proche, s\'attirent l\'une l\'autre, entourées d\'un faible courant de gaz.',
        'La galaxie de Bode est l\'une des galaxies les plus brillantes du ciel boréal et peut se voir aux jumelles.'] },
      m87: { n: 'Messier 87', tag: 'La première photo d\'un trou noir', f: [
        'Cette galaxie elliptique géante est à environ 53 millions d\'années-lumière. La première photo d\'un trou noir jamais prise, publiée en 2019, montre celui de son centre.'], d: [
        'Messier 87 est à environ 53 millions d\'années-lumière et large de 120.000 années-lumière : l\'une des plus grandes galaxies de l\'amas de la Vierge.',
        'Son centre abrite un trou noir supermassif d\'environ 6,5 milliards de fois la masse du Soleil, qui projette un jet long de milliers d\'années-lumière.',
        'La première photo d\'un trou noir jamais publiée, en 2019, montrait l\'anneau brillant autour de ce trou noir précis.'] },
      m104: { n: 'Galaxie du Sombrero', tag: 'Coiffée d\'un chapeau', f: [
        'La galaxie du Sombrero est une galaxie spirale vue par la tranche. On dirait qu\'elle porte un large bord de chapeau.'], d: [
        'La galaxie du Sombrero est à environ 30 millions d\'années-lumière et large de 50.000 années-lumière : une spirale vue par la tranche.',
        'Elle a un bulbe central brillant, traversé par une bande sombre de poussière, ce qui lui donne l\'air d\'un sombrero mexicain.',
        'Elle contient beaucoup d\'amas globulaires, et un faible courant d\'étoiles l\'entoure.'] },
      universe: { n: 'Univers', tag: 'Où tout se trouve', f: [
        'L\'Univers observable, c\'est tout ce qu\'on peut voir : environ 2 000 milliards de galaxies.',
        'Il a commencé il y a environ 13,8 milliards d\'années et n\'a cessé de grandir.',
        'La lumière des lieux les plus lointains a mis 13,8 milliards d\'années. Nous voyons un Univers jeune.'], d: [
        'L\'Univers a environ 13,8 milliards d\'années. Il a commencé à s\'étendre à partir d\'un état très chaud et très dense : c\'est le Big Bang.',
        'Le Big Bang n\'était pas une explosion dans l\'espace : c\'est l\'espace lui-même qui s\'étire, entraînant les galaxies les unes loin des autres.',
        'La matière ordinaire ne représente qu\'environ 5 % de l\'Univers. La plus grande partie semble être de la matière noire et de l\'énergie noire, que nous ne comprenons pas encore.',
        'Notre Système solaire est une toute petite partie de la Voie lactée, et la Voie lactée n\'est qu\'une des quelque 2 000 milliards de galaxies.'] },
    },
  },
  ar: {
    brand: 'رحلة إلى الكون', sub: 'Coniverse', journey: 'الرحلة', home: 'العودة إلى الأرض',
    ladder: ['الكواكب', 'المجموعة الشمسية', 'النجوم القريبة', 'درب التبانة', 'المجرات', 'الكون'],
    go: 'خذني إلى هناك', home2: 'عِد إلى البيت', close: 'إغلاق', read: 'اقرأ لي', stop: 'توقف', more: 'المزيد من المعلومات',
    helpTitle: 'كيف نلعب',
    help: ['اسحب: لتنظر حولك', 'العجلة، أو قرّب بإصبعين: تكبير وتصغير. واصل التصغير حتى ترى الكون كله!', 'انقر على عالم أو اسمه: لتسمع حكايته', 'نقرة مزدوجة: اطِر إلى هناك', 'انقر على الدرجات أسفل الشاشة: لتسافر درجة درجة'],
    speeds: ['توقف', 'الوقت الحقيقي', 'ساعة/ث', '6 ساعات/ث', 'يوم/ث', '30 يوماً/ث', 'سنة/ث'],
    loading: 'نُضيء الكون…', graphicsTitle: 'نعيد الصورة…', graphicsBody: 'بطاقة الرسم أخذت قسطاً من الراحة. ستعود الصورة سريعاً.',
    view: 'عرض مشهدك', noteLarge: 'البنية الكبيرة للكون صورة توضيحية', noteStar: 'النجم من قريب مرسوم، وأكبر بكثير من حقيقته',
    credit: 'البيانات والمصادر والتراخيص', musicPlay: 'شغّل الموسيقى', musicPause: 'أوقف الموسيقى', viewSuffix: ' عرضاً',
    types: { star: 'نجم', planet: 'كوكب', dwarf: 'كوكب قزم', moon: 'قمر', belt: 'حزام عوالم صغيرة', comet: 'مذنّب', galaxy: 'مجرة', group: 'مجرات', universe: 'الكون', place: 'مكان' },
    kDia: 'القطر', kSun: 'من الشمس', kEarth: 'من الأرض', kDay: 'طول اليوم', kYear: 'طول السنة', kMoons: 'الأقمار المعروفة', kDist: 'المسافة', kStars: 'النجوم', kTemp: 'حرارة السطح',
    constellations: 'الأبراج', day: 'أيام', hour: 'ساعات', year: 'سنوات', neighbors: 'جيران الشمس', solarSystem: 'المجموعة الشمسية', nearby: 'النجوم القريبة', galaxies: 'عالم المجرات',
    startHint: 'هذه الأرض، بيتنا. مرّر أو قرّب بإصبعين وابدأ رحلتك إلى الكون!',
    genericStar: 'نجم. سافر ضوؤه طويلاً حتى وصل إلى هنا.', genericMoon: 'قمر. يدور حول كوكب.',
    genericGalaxy: ['هذه مجرة: عائلة من مئات المليارات من النجوم، كمدينة من النجوم تطفو في الفضاء.', 'بين مجرة وأخرى ملايين السنين الضوئية من فضاء شبه خال.'],
    distLead: 'تقع على بعد نحو ', distLY: ' سنة ضوئية.',
    creditBody: 'الشيفرة: كُتبت بمساعدة الذكاء الاصطناعي بإشراف بشري (رخصة MIT). القصص والنصوص الأصلية: CC BY 4.0. النجوم: HYG (CC BY-SA 4.0). المجرات: OpenNGC (CC BY-SA 4.0). الأبراج: d3-celestial (BSD-3). صور الكواكب: Solar System Scope (CC BY 4.0). الموسيقى: «Frozen Star» لِـ Kevin MacLeod (incompetech.com)، CC BY 4.0. محرك ثلاثي الأبعاد: three.js (MIT). السرد الصوتي: مُولَّد محلياً باستخدام NVIDIA Magpie TTS Multilingual (رخصة NVIDIA المفتوحة للنماذج) ومحفوظ محلياً.',
    bodies: {
      sun: { n: 'الشمس', tag: 'أقرب نجم إلينا', f: [
        'الشمس نجم: كرة هائلة من غاز حارّ، معظمه هيدروجين وهيليوم.',
        'حولها تدور ثمانية كواكب وعوالم صغيرة كثيرة.',
        '99.8% من كل شيء في المجموعة الشمسية هو الشمس. الأرض مجرد رشة.'], d: [
        'تبلغ حرارة قلب الشمس نحو 15 مليون °C. هناك تتحد نوى الهيدروجين لتصنع الهيليوم وتطلق طاقة هائلة، ولهذا تشعّ الشمس وتدفئنا.',
        'سطح الشمس مضطرب: فيه بقع داكنة، وتوهّجات لامعة، وانفجارات ضخمة تُسمى الانبعاثات الكتلية الإكليلية. وقد تعطّل العواصف الشمسية إشارات الراديو والأقمار الصناعية قرب الأرض.',
        'جاذبية الشمس تُمسك الكواكب الثمانية والكواكب القزمة والكويكبات والمذنبات معاً في المجموعة الشمسية.'] },
      mercury: { n: 'عطارد', tag: 'أصغر الكواكب', f: [
        'عطارد أقرب الكواكب إلى الشمس، وهو أصغرها.',
        'سطحه مليء بالفوهات، ويشبه قمرنا كثيراً.',
        'النهار عليه حارّ بما يكفي لإذابة الرصاص (430 °C)، أما الليل فيهبط إلى −180 °C.',
        'السنة على عطارد لا تدوم إلا 88 يوماً من أيام الأرض.'], d: [
        'يدور عطارد حول الشمس في 88 يوماً فقط، أسرع من أي كوكب آخر، بسرعة نحو 47 كم في الثانية.',
        'ليس له هواء تقريباً، لذلك يختلف النهار والليل عليه أكثر من أي كوكب آخر. سطحه مليء بالفوهات، ومنها حوض كالوريس الضخم.',
        'مع أن عطارد أقرب الكواكب إلى الشمس، فهو ليس أحرّها؛ فأحرّ الكواكب هو الزهرة، لأن الغلاف الجوي السميك يلفّه.'] },
      venus: { n: 'الزهرة', tag: 'أحرّ الكواكب', f: [
        'الزهرة ألمع كوكب في سماء الليل، وتبدو كنجم لامع.',
        'هي أحرّ الكواكب، نحو 465 °C، وأشدّ حرارة من عطارد. غلافها السميك من ثاني أكسيد الكربون يحبس الحرارة كبطانية.',
        'تدور الزهرة إلى الخلف، ولذلك تشرق الشمس على الزهرة من الغرب.',
        'اليوم على الزهرة أطول من سنتها.'], d: [
        'الزهرة تقارب الأرض في الحجم، لذلك يسميها الناس أخت الأرض. سحبها السميكة تحجب سطحها، ولا نرى إلا قمم السحب.',
        'هواؤها كلّه تقريباً ثاني أكسيد الكربون، وفي سحبها حمض الكبريتيك. الضغط على سطحها أكثر من 90 مرة ضغط الأرض، كأنك في أعماق البحر.',
        'تدور الزهرة حول نفسها مرة كل 243 يوماً أرضياً، بينما تلفّ حول الشمس في 225 يوماً فقط. وقد هبطت عليها مركبات «فينيرا» السوفيتية وأرسلت صوراً.'] },
      earth: { n: 'الأرض', tag: 'بيتنا', f: [
        'الأرض هي الكوكب الثالث والوحيد الذي فيه بحر.',
        'القمر يدور حول الأرض مرة كل 27 يوماً.',
        'الأرض تدور حول نفسها في يوم. السنة دورة واحدة حول الشمس، 365 يوماً.'], d: [
        'الأرض من الداخل تشبه البيضة المسلوقة: قلب حديدي حارّ في الوسط، وطبقة سميكة تسمى الوشاح، وقشرة رقيقة في الخارج.',
        'الهواء حولنا معظمه نيتروجين وأكسجين. يحمينا من إشعاع الفضاء، ويُبقي الأرض دافئة بما يكفي ليبقى الماء سائلاً.',
        'سطح الأرض يتحرك ببطء: القشرة متكسرة إلى صفائح، وحين تندفع هذه الصفائح أو تنفصل أو تنزلق تتكوّن الجبال والخنادق العميقة والزلازل.'] },
      moon: { n: 'القمر', tag: 'الرفيق', f: [
        'القمر قمر الأرض، يسبح على بعد 384 ألف كيلومتر.',
        'على القمر لا هواء ولا ماء. النهار حارّ والليل بارد.',
        'القمر يُرانا دائماً بوجهه نفسه.'], d: [
        'تكوّن القمر قبل نحو 4.5 مليار سنة: يعتقد العلماء أن جسماً بحجم المريخ اصطدم بالأرض الفتية، فتجمّعت الشظايا لتكوّن القمر.',
        'على سطحه «بحار» داكنة تُسمى البحار القمرية، ومرتفعات مضيئة، وفوهات كثيرة. والبحار ليست ماءً، بل سهول ضخمة غمرتها الحمم قديماً.',
        'بلا هواء، تتقلب حرارة القمر من نحو 120 °C نهاراً إلى −130 °C ليلاً. وقد ترك روّاد الفضاء هناك آثار أقدام وأجهزة علمية.'] },
      mars: { n: 'المريخ', tag: 'الكوكب الأحمر', f: [
        'المريخ أحمر: بسبب رمال صدئة.',
        'جبل أوليمبوس يعلو 22 كم، وهو أعلى بركان في المجموعة الشمسية.',
        'للمريخ قمران صغيران: فوبوس وديموس.'], d: [
        'عرض المريخ نحو نصف عرض الأرض. هواؤه رقيق جداً ومعظمه ثاني أكسيد الكربون، لذلك قد تصل الحرارة عند الظهر أحياناً إلى نحو 20 °C، مع أنه أبعد عن الشمس من الأرض.',
        'جبل أوليمبوس يرتفع نحو 22 كم وعرضه 600 كم، وهو أكبر بكثير من قمة إيفرست. وبالقرب منه يمتد وادي مارينر أكثر من 4,000 كم، وهو من أكبر الأودية في المجموعة الشمسية.',
        'للمريخ قمّتان جليديتان عند القطبين، وفي باطن أرضه جليد ماء. ويبحث العلماء عن آثار لحياة ربما وُجدت هناك يوماً.',
        'تستكشف سطحه مركبات مثل «كيوريوسيتي» و«بيرسيفيرانس»، كما وصلت إليه مهمة «تيانوين-1» الصينية.'] },
      phobos: { n: 'فوبوس', generic: 'moon' },
      deimos: { n: 'ديموس', generic: 'moon' },
      jupiter: { n: 'المشتري', tag: 'أكبر الكواكب', f: [
        'المشتري عملاق غازي، أثقل من جميع الكواكب الأخرى مجتمعة.',
        'البقعة الحمراء الكبرى عاصفة أكبر من الأرض.',
        'للمشتري أكثر من 90 قمراً. غانيميد أكبر من عطارد.'], d: [
        'المشتري عملاق غازي يتكوّن معظمه من الهيدروجين والهيليوم، وليس له سطح صلب. سحب جليد الأمونيا تصنع خطوطه الفاتحة والداكنة.',
        'جاذبيته القوية تعمل كمكنسة ضخمة، فتلتقط كثيراً من المذنبات والكويكبات، وربما تحمي الحياة على الأرض.',
        'للمشتري أكثر من 90 قمراً. أكبر أربعة منها هي آيو وأوروبا وغانيميد وكاليستو، وقد اكتشفها غاليليو بالتلسكوب سنة 1610.',
        'مجال المشتري المغناطيسي قوي جداً، وتلمع حول قطبيه أضواء شفقية أكبر بكثير من شفق الأرض.'] },
      io: { n: 'آيو', tag: 'أكثر الأجرام براكين', f: [
        'لآيو براكين أكثر من أي عالم آخر في المجموعة الشمسية. فالكبريت يلوّن سطحها بالأصفر والبرتقالي.'], d: [
        'لآيو أكثر من 400 بركان نشط، وهو أكثر الأجرام نشاطاً بركانياً في المجموعة الشمسية. بعض ثوراناته تقذف الغاز مئات الكيلومترات في السماء.',
        'تأتي الحرارة من جاذبية المشتري التي تشدّ آيو وتعصرها وهي تدور مع الأقمار الأخرى. هذا الاحتكاك الداخلي يُبقي باطنها منصهراً.',
        'آيو تقارب قمرنا في الحجم.'] },
      europa: { n: 'أوروبا', tag: 'محيط تحت الجليد', f: [
        'تحت قشرة أوروبا الجليدية يختبئ محيط عميق. ويعتقد كثير من العلماء أن الحياة قد توجد هناك.'], d: [
        'تغطي أوروبا قشرة جليدية ناعمة. وتحتها قد يمتد محيط مالح يبلغ عمقه حتى 100 كم، ويحمل ماءً أكثر من كل محيطات الأرض مجتمعة.',
        'يعتقد العلماء أن في أوروبا ماءً وحرارة، وهما المكوّنان اللذان قد يدعمان الحياة.',
        'مركبة «أوروبا كليبر» التابعة لناسا في طريقها لدراسة جليدها ومحيطها الخفي عن قرب.'] },
      ganymede: { n: 'غانيميد', tag: 'أكبر الأقمار', f: [
        'غانيميد أكبر قمر في المجموعة الشمسية. وهو أكبر من كوكب عطارد.'], d: [
        'غانيميد أكبر قمر في المجموعة الشمسية، ويبلغ قطره نحو 5,268 كم، فهو أكبر من كوكب عطارد، وأكبر بكثير من بلوتو.',
        'هو القمر الوحيد المعروف الذي يملك مجالاً مغناطيسياً خاصاً به، لذلك توجد أضواء شفقية عند قطبيه أيضاً.',
        'على سطح غانيميد مناطق داكنة قديمة وأراضٍ أفتح ذات أخاديد، من الصخر والجليد. وفي سنة 1996 وجد تلسكوب هابل آثار غلاف جوي رقيق جداً.'] },
      callisto: { n: 'كاليستو', tag: 'مغطّى بالفوهات', f: [
        'كاليستو مغطّى بالفوهات. وهو من أكثر العوالم التي نعرفها اكتظاظاً بالفوهات.'], d: [
        'سطح كاليستو مغطّى بالفوهات كلّه تقريباً. وهو قديم جداً، ويبدو كأنه خليط من مرتفعات القمر ونواة مذنب داكنة.',
        'قد يوجد محيط تحت قشرته الجليدية. ولأن كاليستو يدور بعيداً عن المشتري، يصله إشعاع أقل، وهذا يجعله مكاناً محتملاً للاستكشاف مستقبلاً.',
        'يبلغ قطره نحو 4,821 كم، وهو ثالث أكبر قمر في المجموعة الشمسية.'] },
      saturn: { n: 'زحل', tag: 'كوكب الحلقات', f: [
        'زحل مشهور بحلقاته الجميلة.',
        'الحلقات قطع لا تُحصى من الجليد والصخر: من حبة رمل إلى حجم بيت.',
        'زحل هائل لكنه خفيف: أقل كثافة من الماء. لديه أكثر من 270 قمراً.'], d: [
        'تمتد حلقات زحل نحو 280,000 كم، لكن سمكها غالباً بضع عشرات من الأمتار إلى كيلومتر واحد فقط، كأنها ورقة ضخمة.',
        'زحل عملاق غازي فيه خطوط وعواصف ضخمة. وعند قطبه الشمالي عاصفة غريبة سداسية الشكل تدوم سنوات.',
        'أكبر أقماره تيتان له غلاف جوي سميك، وقمره الجليدي إنسيلادوس يقذف أعمدة مائية من محيط تحت جليده.',
        'في سنة 2017 أنهت مركبة «كاسيني» مهمتها بالغوص في الغلاف الجوي لزحل.'] },
      titan: { n: 'تيتان', tag: 'القمر ذو البحيرات', f: [
        'لتيتان غلاف جوي سميك، وفيه بحيرات وأنهار من الميثان السائل.'], d: [
        'تيتان ثاني أكبر قمر في المجموعة الشمسية، وهو أكبر من عطارد، وهو القمر الوحيد ذو الغلاف الجوي السميك. هواؤه معظمه نيتروجين ولونه برتقالي.',
        'السطح هناك بارد جداً، نحو −180 °C. والميثان والإيثان السائلان يكوّنان بحيرات وأنهاراً، حتى إن الميثان يمطر هناك.',
        'في سنة 2005 هبطت مركبة «هويغنز» على تيتان وأرسلت أول الصور من سطحه.'] },
      enceladus: { n: 'إنسيلادوس', generic: 'moon' },
      mimas: { n: 'ميماس', generic: 'moon' },
      tethys: { n: 'تثيس', generic: 'moon' },
      dione: { n: 'ديوني', generic: 'moon' },
      rhea: { n: 'ريا', generic: 'moon' },
      iapetus: { n: 'إيابيتوس', tag: 'القمر ذو الوجهين', f: [
        'وجه من إيابيتوس مضيء والآخر داكن، كقناع يغطي نصف الوجه. ويحتاج إلى 79 يوماً ليدور حول زحل.'], d: [
        'وجه من إيابيتوس داكن كالفحم، والآخر مضيء بالجليد. والحد الفاصل بين النور والظلمة حادّ.',
        'يمتد على معظم خط استوائه نتوء يرتفع نحو 13 كم، كأنه خطّ في جوزة.',
        'يبلغ قطر إيابيتوس نحو 1,470 كم، ويحتاج إلى 79 يوماً ليلفّ حول زحل.'] },
      uranus: { n: 'أورانوس', tag: 'الكوكب المستلقي', f: [
        'أورانوس عملاق جليدي أزرق مائل إلى الأخضر. فالميثان في هوائه يعطيه لونه الأزرق.',
        'يتدحرج أورانوس على جانبه: محوره مائل نحو 98°، وربما لأن شيئاً اصطدم به قديماً.',
        'كان أول كوكب يُكتشف بالتلسكوب، سنة 1781.',
        'السنة على أورانوس تدوم 84 سنة أرضية.'], d: [
        'أورانوس عملاق جليدي يتكوّن معظمه من جليد الماء والأمونيا والميثان. وهو بعيد جداً عن الشمس، وتبلغ حرارة سطحه نحو −200 °C.',
        'محوره مائل نحو 98°، لذلك يتدحرج حول الشمس على جانبه. ويواجه كل قطب الشمس 42 سنة من النهار، ثم 42 سنة من الليل.',
        'لأورانوس 28 قمراً معروفاً و13 حلقة خافتة. وأسماء أقماره مأخوذة من شخصيات في أعمال شكسبير وألكسندر بوب.',
        'اكتشف ويليام هرشل هذا الكوكب سنة 1781.'] },
      titania: { n: 'تيتانيا', generic: 'moon' },
      oberon: { n: 'أوبيرون', generic: 'moon' },
      ariel: { n: 'أرييل', generic: 'moon' },
      umbriel: { n: 'أومبريل', generic: 'moon' },
      miranda: { n: 'ميراندا', tag: 'القمر ذو أعلى جرف', f: [
        'على ميراندا جرف يبلغ ارتفاعه نحو 20 كم، وهو أعلى جرف معروف في المجموعة الشمسية.'], d: [
        'قطر ميراندا نحو 470 كم فقط، ومع ذلك فسطحه كأحجية من الأخاديد والصدوع والهضاب العالية.',
        'ويبلغ ارتفاع جرف «فيرونا روبس» فيها نحو 20 كم، أي أكثر من ضعف ارتفاع قمة إيفرست، وهو أعلى جرف معروف في المجموعة الشمسية.',
        'ميراندا قمر من أقمار أورانوس، وقد رآه عن قرب مسبار «فوياجر 2» حين مرّ به سنة 1986.'] },
      neptune: { n: 'نبتون', tag: 'أبعد الكواكب', f: [
        'نبتون أبعد الكواكب عن الشمس. والميثان في هوائه يمنحه لوناً أزرق عميقاً.',
        'لنبتون أسرع رياح في المجموعة الشمسية: أكثر من 2,000 كم في الساعة.',
        'اكتُشف نبتون بالرياضيات. ففي سنة 1846 عرف الفلكيون أين ينظرون بفضل حساب.',
        'السنة على نبتون تدوم 165 سنة أرضية. ومنذ اكتشافه لم يُكمل إلا دورة واحدة.'], d: [
        'نبتون عملاق جليدي، يقارب أورانوس في الحجم لكنه أثقل. والميثان في هوائه يمنحه لوناً أزرق عميقاً.',
        'يمكن أن تهبّ رياحه أسرع من 2,000 كم في الساعة، وهي الأسرع في المجموعة الشمسية. وقد حدثت عليه عاصفة ضخمة اسمها «البقعة المظلمة الكبرى».',
        'لنبتون 16 قمراً معروفاً. وأكبرها تريتون بارد جداً ومتجمّد، ومع ذلك تنفجر فيه نوافير نيتروجين.',
        'في سنة 1846 حسب كل من لوفيرييه وآدامز مكان نبتون من اضطرابات مدار أورانوس، ثم وُجد هناك.'] },
      triton: { n: 'تريتون', tag: 'القمر الذي يدور بالعكس', f: [
        'تريتون أكبر أقمار نبتون. ويدور حول نبتون في الاتجاه المعاكس لمعظم الأقمار.'], d: [
        'تريتون سابع أكبر قمر في المجموعة الشمسية، وهو أصغر قليلاً من قمرنا. وسطحه مغطّى بجليد نيتروجين وميثان لامع.',
        'يدور حول نبتون في الاتجاه المعاكس لمعظم الأقمار. ويعتقد العلماء أنه قد يكون جسماً من حزام كايبر أسره نبتون قديماً.',
        'حرارة سطحه نحو −235 °C، وهي من أبرد ما قيس في المجموعة الشمسية، ومع ذلك تنفجر فيه نوافير نيتروجين نشطة.',
        'لنبتون 16 قمراً معروفاً، وتريتون أكبرها.'] },
      proteus: { n: 'بروتيوس', generic: 'moon' },
      pluto: { n: 'بلوتو', tag: 'كوكب قزم في حزام كايبر', f: [
        'يسكن بلوتو في حزام كايبر عند حافة المجموعة الشمسية. وهو كوكب قزم.',
        'فيه منطقة ضخمة على شكل قلب مصنوعة من الجليد.',
        'بلوتو أصغر من قمرنا، ومع ذلك له 5 أقمار. وأكبر أقماره شارون يبلغ نصف حجم بلوتو.',
        'في سنة 2006 أعاد الفلكيون تصنيف بلوتو من «كوكب» إلى «كوكب قزم».',
        'في سنة 2015 مرّ مسبار «نيو هورايزنز» ببلوتو والتقط صورته.'], d: [
        'بلوتو بعيد جداً عن الشمس، ويبعد عنها في المتوسط نحو 5.9 مليار كم. ويحتاج ضوء الشمس إلى نحو خمس ساعات ونصف ليصل إليه.',
        'سطحه بارد جداً، نحو −230 °C، ومغطّى بجليد النيتروجين والميثان وأول أكسيد الكربون. وتبرز فيه منطقة «تومبو» القلبية الشكل.',
        'يحتاج بلوتو إلى 248 سنة ليلفّ حول الشمس، ومداره مائل وممدود، حتى إنه يقترب من الشمس أحياناً أكثر من نبتون.',
        'يكوّن بلوتو وشارون زوجاً يقع مركز ثقلهما خارج بلوتو نفسه.'] },
      charon: { n: 'شارون', tag: 'قمر بلوتو', f: [
        'شارون أكبر أقمار بلوتو، وهو بحجم نصف بلوتو. والاثنان يُظهران لبعضهما الوجه نفسه دائماً.'], d: [
        'شارون أكبر أقمار بلوتو، ويبلغ قطره نحو 1,212 كم، أي أكثر من نصف قطر بلوتو نفسه.',
        'يدور شارون وبلوتو حول بعضهما، ويبقيان دائماً الوجه نفسه تجاه الآخر، كراقصَين يمسكان بيدَي بعضهما.',
        'عند قطبه الشمالي منطقة حمراء اسمها «موردور»، مصنوعة من الميثان المتجمّد.'] },
      ceres: { n: 'سيريس', tag: 'ملك حزام الكويكبات', f: [
        'سيريس أكبر جسم في حزام الكويكبات، وأقرب كوكب قزم إلى الشمس.'], d: [
        'يبلغ قطر سيريس نحو 940 كم، وهو أكبر جسم في حزام الكويكبات، وتبلغ كتلته نحو ثلث كتلة الحزام كله.',
        'يتكوّن من الصخر والجليد، وقد يوجد محيط تحت سطحه.',
        'مركبة «فجر» التابعة لناسا، التي أُطلقت سنة 2007، وصلت إلى مدار سيريس سنة 2015 ووجدت رواسب ملح لامعة وبراكين جليدية.'] },
      asteroids: { n: 'حزام الكويكبات', tag: 'بين المريخ والمشتري', f: [
        'يقع حزام الكويكبات بين المريخ والمشتري، وفيه ملايين من الصخور.',
        'مع أننا نسميه حزاماً، فهو فارغ في معظمه. فالصخور المتجاورة تفصل بينها مئات الآلاف من الكيلومترات.',
        'كل ما في الحزام مجتمعاً أخفّ بكثير من القمر.'], d: [
        'أكبر جسم في الحزام هو سيريس، وقطره نحو 940 كم، ويُصنّف كوكباً قزماً. وبعده يأتي فيستا وبالاس.',
        'هذه الصخور بقايا من المجموعة الشمسية المبكرة. وقد أزعجتها جاذبية المشتري القوية فلم تتجمع يوماً لتكوّن كوكباً.',
        'بعض الكويكبات يقترب مدارها من الأرض. ويراقبها العلماء ويدرسون كيف يحمون كوكبنا.'] },
      kuiper: { n: 'حزام كايبر', tag: 'بعد نبتون', f: [
        'يقع حزام كايبر بعد نبتون، وهو أبعد عن الشمس من الأرض بنحو 30 إلى 50 مرة.',
        'إنه مليء بعوالم صغيرة جليدية. والكوكب القزم بلوتو يعيش هنا.',
        'كثير من المذنبات تبدأ هنا، ثم تنطلق نحو الشمس.'], d: [
        'حزام كايبر هو حزام جليدي ثانٍ بعد حزام الكويكبات، ويقع وراء مدار نبتون.',
        'فيه كواكب قزمة مثل بلوتو وهاوميا وماكيماكي وإيريس، إضافة إلى صخور جليدية لا تُحصى.',
        'أجرام حزام كايبر أشبه بأحافير من المجموعة الشمسية المبكرة؛ ودراستها تساعدنا على فهم كيف تشكّلت المجموعة الشمسية.',
        'مرّ مسبار «نيو هورايزنز» ببلوتو سنة 2015، ثم مرّ لاحقاً بجسم من حزام كايبر اسمه «أروكوت».'] },
      halley: { n: 'مذنب هالي', tag: 'يعود كل 76 سنة', f: [
        'يزور مذنب هالي الأرض كل 76 سنة تقريباً.',
        'آخر زيارة له كانت سنة 1986، وستكون زيارته القادمة سنة 2061.',
        'للمذنب ذيل طويل، وذيله يشير دائماً بعيداً عن الشمس.'], d: [
        'مذنب هالي «كرة ثلج قذرة» من الجليد والغبار والصخر، شكله كحبة فول سوداني، وطوله نحو 15 كم.',
        'هو مذنب قصير الدورة، ومداره شديد الاستطالة: في أبعد نقطة يذهب إلى ما وراء نبتون، وفي أقرب نقطة يدخل داخل مدار الأرض.',
        'حسب الفلكي البريطاني إدموند هالي سنة 1705 أنه سيعود سنة 1758. لم يعش ليراه، لكن المذنب عاد كما تنبأ، فسُمّي باسمه.',
        'زيارته القادمة سنة 2061، فلا تنسَ أن تنظر إلى الأعلى!'] },
      milkyway: { n: 'درب التبانة', tag: 'مدينتنا من النجوم', f: [
        'درب التبانة مجرتنا: مئات المليارات من النجوم في حلزونات.',
        'عرضها نحو 100 ألف سنة ضوئية؛ والشمس تجلس 26 ألف سنة ضوئية عن المركز.',
        'الشريط في سماء الليل هو الحلزون من الداخل.'], d: [
        'تنتمي درب التبانة إلى عائلة صغيرة تُسمى المجموعة المحلية، معها مجرة أندروميدا ومجرة المثلث وعشرات المجرات القزمة.',
        'النجوم الفتية في القرص تتوهج بالأزرق والأبيض، والسحب المضيئة من الغاز التي تُسمى السدم في الأذرع الحلزونية هي حيث تولد النجوم الجديدة.',
        'في المركز ثقب أسود اسمه «القوس A*»، كتلته نحو 4 ملايين مرة كتلة الشمس. ونُشرت أول صورة له سنة 2022.',
        'يتوقع العلماء أن تلتقي درب التبانة وأندروميدا وتندمجا بعد نحو 4.5 مليار سنة.'] },
      sol: { n: 'الشمس', tag: 'نجم بين نجوم كثيرة', f: [
        'من بعيد، الشمس مجرد نجم أصفر عادي.',
        'أقرب نجم إلى الشمس هو قنطورس الأقرب، على بعد نحو 4.24 سنة ضوئية.',
        'لو ضُغّرت الشمس وقنطورس الأقرب إلى كرتي تنس طاولة، لبعدت الواحدة عن الأخرى نحو 1,100 كم.'], d: [
        'تبدو الشمس صفراء، لكن ضوءها يكاد يكون أبيض؛ وهواء الأرض هو ما يجعلها تبدو أكثر صفرة ونحن نراها من الأسفل.',
        'قطر الشمس نحو 1.4 مليون كم، أي 109 كرات أرضية متجاورة، وتحتوي على أكثر من 99.8% من كتلة المجموعة الشمسية.',
        'بين نحو 200 مليار نجم في درب التبانة، الشمس نجم عادي متوسط الحجم، عمره نحو 4.6 مليار سنة.'] },
      proxima: { n: 'قنطورس الأقرب', tag: 'أقرب النجوم إلينا', f: [
        'أقرب نجم إلى الشمس هو قنطورس الأقرب، على بعد 4.24 سنة ضوئية تقريباً.',
        'لديه كوكب، قنطورس ب، قد تكون الحياة فيه ممكنة.',
        'حتى أسرع مركبة فضائية تحتاج عشرات آلاف السنين لتصل.'], d: [
        'قنطورس الأقرب نجم قزم أحمر، وعرضه نحو سُبع عرض الشمس فقط. وتبلغ حرارة سطحه نحو 3,000 °C، وهي أقل بكثير من حرارة الشمس.',
        'يبعد عنا نحو 4.24 سنة ضوئية، أي نحو 40 تريليون كم. وحتى الضوء يحتاج أكثر من أربع سنوات ليصل إلينا.',
        'يقع قنطورس ب في المنطقة الصالحة للسكن حول نجمه، ويدور حوله في نحو 11 يوماً. وقد يكون أثقل من الأرض قليلاً. أما هل يمكن أن توجد فيه حياة، فذلك يحتاج إلى دراسات أكثر.',
        'قنطورس الأقرب جزء من نظام ألفا قنطور، وهو العضو الأقرب إلينا فيه.'] },
      alphacen: { n: 'ألفا قنطور', tag: 'أقرب نظام نجمي', f: [
        'ألفا قنطور أقرب نظام نجمي إلى الشمس، ويقع في كوكبة قنطورس.',
        'يضم ثلاثة نجوم: نجمين شبيهين بالشمس، والقزم الأحمر قنطورس الأقرب.'], d: [
        'يبعد ألفا قنطور نحو 4.37 سنة ضوئية. ونجماه الرئيسيان، ألفا قنطور A وB، يدوران حول بعضهما مرة كل 79 سنة.',
        'القزم الأحمر قنطورس الأقرب بعيد عن النجمين، لكن الجاذبية ما زالت تربطه بهما.',
        'ألفا قنطور ثالث ألمع نجم في سماء الليل، ولا يُرى إلا من نصف الكرة الجنوبي.'] },
      sirius: { n: 'الشعرى اليمانية', tag: 'ألمع نجم في سماء الليل', f: [
        'الشعرى اليمانية ألمع نجم في سماء الليل، وتقع في كوكبة الكلب الأكبر.',
        'تبعد 8.6 سنة ضوئية.',
        'الشعرى اليمانية في الحقيقة نجمان: نجم كبير لامع، وقزم أبيض صغير.'], d: [
        'تبعد الشعرى اليمانية نحو 8.6 سنة ضوئية، وهي ألمع نجم في سماء الليل. تبدو شديدة اللمعان لأنها مضيئة وقريبة نسبياً.',
        'رفيقها «الشعرى اليمانية B» قزم أبيض: قطره يقارب قطر الأرض، لكن كتلته تكاد تساوي كتلة الشمس.',
        'لاحظ المصريون القدماء أن الشعرى اليمانية حين تشرق قبل الفجر قليلاً، يكون فيضان النيل على وشك البدء.'] },
      betelgeuse: { n: 'منكب الجوزاء', tag: 'عملاق أحمر فائق', f: [
        'منكب الجوزاء عملاق أحمر فائق: هو النجم الأحمر على «الكتف اليسرى» في كوكبة الجبار.',
        'إنه ضخم جداً، لدرجة أنه لو أخذ مكان الشمس لابتلع عطارد والزهرة والأرض والمريخ.',
        'قد ينفجر يوماً ما مستعراً أعظم. وحينها سيلمع كلمعان البدر.'], d: [
        'عرض منكب الجوزاء نحو 700 مرة عرض الشمس. ولو وُضع مكان الشمس لوصلت حافته إلى قرب مدار المشتري.',
        'هو عملاق فائق قرب نهاية حياته. تتحرك على سطحه فقاعات هائلة تجعل لمعانه يتغير. وقد خفت ضوؤه فجأة بين 2019 و2020، ويُعتقد أن الغبار كان سبباً في ذلك جزئياً.',
        'يتوقع الفلكيون أن ينفجر يوماً ما مستعراً أعظم، لكن ربما ليس قبل 100,000 سنة على الأقل، فلا داعي للقلق الآن.'] },
      polaris: { n: 'النجم القطبي', tag: 'يدل على الشمال', f: [
        'يقع النجم القطبي فوق القطب الشمالي للأرض مباشرة تقريباً.',
        'جده في الليل تهتدِ: فهو يدل على اتجاه الشمال.',
        'يبعد النجم القطبي نحو 433 سنة ضوئية.'], d: [
        'النجم القطبي في الحقيقة نظام من ثلاثة نجوم. ونجمه الرئيسي عملاق فائق أصفر يبعد عنا نحو 433 سنة ضوئية.',
        'يتأرجح محور الأرض ببطء على مدى نحو 26,000 سنة، لذلك ليس النجم القطبي نجم القطب إلى الأبد. وبعد نحو 12,000 سنة ستأخذ النسر الواقع مكانه.',
        'لأنه يقع فوق القطب الشمالي مباشرة تقريباً، يبدو النجم القطبي ثابتاً بينما تدور النجوم الأخرى حوله.'] },
      vega: { n: 'النسر الواقع', tag: 'نجمة الحائكة', f: [
        'النسر الواقع ألمع نجم في كوكبة القيثارة. وفي أسطورة صينية هي الفتاة الحائكة.',
        'هي ونجم الراعي يقفان على جانبين متقابلين من درب التبانة.',
        'النسر الواقع أحد ألمع نجوم سماء الصيف، ويبعد 25 سنة ضوئية.'], d: [
        'يبعد النسر الواقع نحو 25 سنة ضوئية، وعرضه نحو 2.5 مرة عرض الشمس، وحرارة سطحه نحو 9,600 °C.',
        'يدور بسرعة كبيرة، فخط استوائه يكمل دورة في نحو 12.5 ساعة، مما يجعل النجم منتفخاً عند الوسط.',
        'تحيط بالنسر الواقع حلقة من الغبار، ويعتقد الفلكيون أن كواكب قد تتكوّن هناك.'] },
      altair: { n: 'النسر الطائر', tag: 'نجم الراعي', f: [
        'النسر الطائر ألمع نجم في كوكبة العقاب. وفي الصين يُعرف بنجم الراعي.',
        'يواجه النسر الواقع عبر درب التبانة.',
        'يبعد النسر الطائر نحو 16.7 سنة ضوئية. ويدور بسرعة كبيرة حتى إنه يكمل دورة في أقل من 10 ساعات.'], d: [
        'يبعد النسر الطائر نحو 16.7 سنة ضوئية، وعرضه نحو 1.8 مرة عرض الشمس.',
        'يدور بسرعة فائقة: دورة واحدة في أقل من 10 ساعات، لذلك ينتفخ خط استوائه إلى الخارج، ويبدو قطباه أكثر تفلطحاً وحرارة.',
        'للنسر الطائر نجمان مرافقان أخفت، وهو ألمع نجم في كوكبة العقاب.'] },
      arcturus: { n: 'السماك الرامح', tag: 'ألمع نجوم النصف الشمالي', f: [
        'السماك الرامح ألمع نجم في النصف الشمالي من سماء الليل، ويبعد نحو 37 سنة ضوئية. وهو عملاق برتقالي.'], d: [
        'السماك الرامح عملاق برتقالي يبلغ عرضه نحو 25 مرة عرض الشمس، وسطحه أبرد منها.',
        'لقد استنفد الهيدروجين في قلبه، وهو الآن يتضخم ويزداد لمعاناً قرب نهاية حياته.',
        'يبعد نحو 37 سنة ضوئية، وهو ألمع نجم في النصف الشمالي من سماء الليل. وفي الربيع اتبع انحناء مقبض المغرفة الكبرى (الدب الأكبر) لتجده.'] },
      rigel: { n: 'رجل الجوزاء', tag: 'عملاق أزرق فائق', f: [
        'رجل الجوزاء هو النجم الأزرق المائل إلى البياض على «القدم اليمنى» في كوكبة الجبار. وهو يلمع نحو 120,000 مرة أكثر من الشمس.'], d: [
        'يبعد رجل الجوزاء نحو 860 سنة ضوئية: وهو عملاق أزرق فائق يزيد عرضه على 70 مرة عرض الشمس.',
        'إنه شاب جداً، عمره نحو 8 ملايين سنة فقط، لكنه وصل بالفعل إلى قرب نهاية حياته. ضوؤه أزرق مائل إلى البياض، من سطح حرارته نحو 12,000 °C.',
        'رجل الجوزاء نظام نجمي متعدد فيه على الأقل نجمان مرافقان أخفت.'] },
      aldebaran: { n: 'الدبران', tag: 'عين الثور', f: [
        'الدبران نجم برتقالي محمر في كوكبة الثور. يبدو كعين الثور الحمراء المتوهجة.'], d: [
        'يبعد الدبران نحو 65 سنة ضوئية، وعرضه 44 مرة عرض الشمس، وهو عملاق برتقالي.',
        'هو ألمع نجم في كوكبة الثور. ومعنى اسمه «التابع»، لأنه يشرق بعد عنقود الثريا.',
        'لم تُكتشف كواكب حول الدبران، لكن غلافه الجوي يتحرك ببطء وبطريقة غير معتادة بالنسبة لعملاق.'] },
      antares: { n: 'قلب العقرب', tag: 'منافس المريخ', f: [
        'قلب العقرب عملاق أحمر فائق في كوكبة العقرب. ومعنى اسمه «منافس المريخ»، لأن لهما اللون الأحمر نفسه.'], d: [
        'يبعد قلب العقرب نحو 550 سنة ضوئية: وهو عملاق أحمر فائق يبلغ عرضه نحو 700 مرة عرض الشمس.',
        'مثل منكب الجوزاء، هو قريب من نهاية حياته، وسينفجر يوماً ما مستعراً أعظم.',
        'لقلب العقرب نجم مرافق أزرق يُرى بالتلسكوب، كجوهرة زرقاء بجانب لهب أحمر.'] },
      canopus: { n: 'سهيل', tag: 'نجم جنوبي لامع', f: [
        'سهيل ثاني ألمع نجم في سماء الليل. ويصعب رؤيته من نصف الكرة الشمالي.'], d: [
        'يبعد سهيل نحو 310 سنة ضوئية: وهو عملاق فائق أبيض ساطع يبلغ عرضه نحو 70 مرة عرض الشمس.',
        'إنه أبعد بكثير من الشعرى اليمانية، ومع ذلك ما زال لامعاً جداً، وهذا يعني أنه يشع نحو 10,000 مرة ضوء الشمس.',
        'في الصين القديمة كان سهيل رمزاً لطول العمر، ولا يُرى إلا من خطوط العرض المنخفضة في نصف الكرة الشمالي.'] },
      capella: { n: 'العيوق', tag: 'نجم لامع في ممسك الأعنة', f: [
        'العيوق ألمع نجم في كوكبة ممسك الأعنة. وهو في الحقيقة أربعة نجوم متقاربة.'], d: [
        'يبعد العيوق نحو 43 سنة ضوئية، وهو في الحقيقة نظام من أربعة نجوم في زوجين.',
        'أكبر عملاقيه الأصفرين متشابهان جداً ويدوران حول بعضهما كل 104 أيام.',
        'لون العيوق مصفر مائل إلى البياض، وهو ألمع نجم في كوكبة ممسك الأعنة، ويبرز في سماء الشتاء.'] },
      spica: { n: 'السماك الأعزل', tag: 'نجم لامع في العذراء', f: [
        'السماك الأعزل ألمع نجم في كوكبة العذراء: نجمان أزرقان يدوران حول بعضهما بسرعة.'], d: [
        'يبعد السماك الأعزل نحو 250 سنة ضوئية: زوج من النجوم الزرقاء يدور حول بعضه في نحو 4 أيام فقط.',
        'النجمان قريبان جداً من بعضهما، حتى إن جاذبيتهما تشدّ كلاً منهما قليلاً إلى شكل بيضة.',
        'السماك الأعزل ألمع نجم في كوكبة العذراء، وفي اليونان القديمة استخدم الناس لونه لتوقع المحصول.'] },
      pollux: { n: 'بولوكس', tag: 'أحد التوأمين', f: [
        'بولوكس يعلّم رأس أحد التوأمين في كوكبة التوأمان. وهو عملاق برتقالي.'], d: [
        'يبعد بولوكس نحو 34 سنة ضوئية: وهو عملاق برتقالي يبلغ عرضه نحو تسعة أضعاف عرض الشمس.',
        'له كوكب واحد على الأقل، اسمه بولوكس ب، وكتلته نحو ثلاثة أمثال كتلة المشتري.',
        'في كوكبة التوأمان يبدو بولوكس وقاستور كتوأمين، وبولوكس ألمع قليلاً.'] },
      regulus: { n: 'قلب الأسد', tag: 'الملك الصغير', f: [
        'قلب الأسد ألمع نجم في كوكبة الأسد. ومعنى اسمه «الملك الصغير».'], d: [
        'يبعد قلب الأسد نحو 79 سنة ضوئية، ويدور بسرعة كبيرة حتى إنه يكمل دورة في أقل من 16 ساعة، مما يجعله مفلطحاً بوضوح.',
        'هو نجم شاب أزرق مائل إلى البياض، وحرارة سطحه نحو 12,000 °C.',
        'لقلب الأسد نجم مرافق خافت قد يكون قزماً أبيض.'] },
      fomalhaut: { n: 'فم الحوت', tag: 'نجم الخريف الوحيد', f: [
        'فم الحوت أحد النجوم القليلة اللامعة في سماء الجنوب في الخريف. ويحيط به قرص من الغبار.'], d: [
        'يبعد فم الحوت نحو 25 سنة ضوئية، وتحيط به حلقة واسعة من الغبار تشبه عيناً ضخمة.',
        'وفي القرص حلقة حادة لامعة قد تتصادم فيها أجسام صغيرة كالكويكبات والمذنبات.',
        'فم الحوت نجم شاب أزرق مائل إلى البياض، عمره نحو 400 مليون سنة فقط.'] },
      deneb: { n: 'ذنب الدجاجة', tag: 'بعيد ومع ذلك لامع', f: [
        'ذنب الدجاجة هو «ذيل» كوكبة الدجاجة (البجعة). يبعد أكثر من 2,500 سنة ضوئية، ومع ذلك هو بهذا اللمعان، فلا بد أنه ضخم للغاية.'], d: [
        'يبعد ذنب الدجاجة نحو 2,600 سنة ضوئية، وهو من أبعد النجوم التي يمكن رؤيتها بالعين المجردة.',
        'هو عملاق فائق أزرق مائل إلى البياض، عرضه نحو 200 مرة عرض الشمس، ويلمع نحو 100,000 مرة أكثر منها.',
        'في مثلث الصيف، ذنب الدجاجة هو أبعد نجم، وهو ذيل كوكبة الدجاجة (البجعة).'] },
      barnard: { n: 'نجم بارنارد', tag: 'أسرع النجوم حركة', f: [
        'يبعد نجم بارنارد نحو 6 سنوات ضوئية. وهو قزم أحمر خافت، ويتحرك في السماء أسرع من أي نجم آخر.'], d: [
        'يبعد نجم بارنارد نحو 6 سنوات ضوئية، وهو ثاني أقرب نظام نجمي إلى الشمس بعد ألفا قنطور.',
        'هو قزم أحمر، أصغر بكثير من الشمس وأخفت، وحرارة سطحه نحو 3,000 °C.',
        'يتحرك في السماء نحو 10.3 ثانية قوسية كل سنة، أسرع من أي نجم آخر.'] },
      andromeda: { n: 'مجرة أندروميدا', tag: 'أقرب مجرة كبيرة', f: [
        'مجرة أندروميدا أقرب مجرة كبيرة إلى درب التبانة.',
        'تبعد نحو 2.5 مليون سنة ضوئية. والضوء الذي تراه انطلق قبل أن يوجد البشر.',
        'إنها بعيدة جداً، ومع ذلك يمكنك رؤيتها بالعين المجردة في ليلة بلا قمر، كلطخة خافتة.',
        'بعد نحو 4.5 مليار سنة، ستتصادم أندروميدا ودرب التبانة وتندمجان في مجرة واحدة أكبر.'], d: [
        'أندروميدا مجرة حلزونية ضخمة يبلغ عرضها نحو 200,000 سنة ضوئية، وهي أكبر من درب التبانة، وفيها نحو تريليون نجم.',
        'تتحرك نحو درب التبانة بسرعة نحو 110 كم في الثانية، وتحيط بهما عشرات المجرات القزمة.',
        'في السماء تبدو أندروميدا أعرض بكثير من البدر، لكنها خافتة، والمنظار أو صورة طويلة التعريض تُظهرها أفضل.'] },
      triangulum: { n: 'مجرة المثلث', tag: 'عضو في مجموعتنا المحلية', f: [
        'مجرة المثلث ثالث أكبر مجرة في مجموعتنا المحلية، وتبعد نحو 2.7 مليون سنة ضوئية.'], d: [
        'تبعد مجرة المثلث نحو 2.7 مليون سنة ضوئية، وعرضها 60,000 سنة ضوئية، وهي ثالث أكبر مجرة في مجموعتنا المحلية.',
        'هي مجرة حلزونية في وسطها قضيب صغير، وتُعرف أيضاً باسم M33.',
        'هي عضو بعيد نسبياً في المجموعة المحلية، وبالكاد تُرى بالعين المجردة من سماء شديدة الظلام.'] },
      lmc: { n: 'سحابة ماجلان الكبرى', tag: 'رفيقة درب التبانة', f: [
        'سحابة ماجلان الكبرى مجرة قزمة تابعة لدرب التبانة، تبعد نحو 160,000 سنة ضوئية. وأفضل مكان لرؤيتها هو نصف الكرة الجنوبي.'], d: [
        'سحابة ماجلان الكبرى مجرة قزمة غير منتظمة، عرضها نحو 14,000 سنة ضوئية، وتبعد عن درب التبانة نحو 160,000 سنة ضوئية.',
        'هي إحدى أكبر المجرات التابعة لدرب التبانة. وفي سنة 1987 انفجر فيها مستعر أعظم كان يمكن رؤيته بالعين المجردة.',
        'تقع في سماء الجنوب قرب كوكبتي أبي سيف والمنضدة، ولا تُرى إلا من نصف الكرة الجنوبي.'] },
      smc: { n: 'سحابة ماجلان الصغرى', tag: 'رفيقة درب التبانة', f: [
        'سحابة ماجلان الصغرى مجرة قزمة تابعة لدرب التبانة، تبعد نحو 200,000 سنة ضوئية.'], d: [
        'سحابة ماجلان الصغرى مجرة قزمة غير منتظمة، عرضها نحو 7,000 سنة ضوئية، وتبعد نحو 200,000 سنة ضوئية.',
        'يربطها بسحابة ماجلان الكبرى جسر رقيق من الغاز، وقد تدور كلتاهما حول الأخرى.',
        'في سحابة ماجلان الصغرى نجوم زرقاء شابة كثيرة، مما يدل على أن نجوماً جديدة ما زالت تتكوّن هناك.'] },
      m51: { n: 'مجرة الدوامة', tag: 'حلزون جميل', f: [
        'لمجرة الدوامة أذرع حلزونية جميلة ومكتملة. وتبعد نحو 23 مليون سنة ضوئية.'], d: [
        'تبعد مجرة الدوامة نحو 23 مليون سنة ضوئية، وعرضها 76,000 سنة ضوئية، وهي مجرة حلزونية نراها شبه مواجهة.',
        'لها مجرة مرافقة أصغر، هي NGC 5195، وجاذبيتها تحرّك أذرعها الحلزونية.',
        'كانت أول مجرة يُعرف أن لها شكلاً حلزونياً، وقد رآها اللورد روس عبر تلسكوبه سنة 1845.'] },
      m81: { n: 'مجرة بودي', tag: 'مجرة كبيرة لامعة', f: [
        'مجرة بودي مجرة حلزونية كبيرة ولامعة، تبعد نحو 12 مليون سنة ضوئية.'], d: [
        'تبعد مجرة بودي نحو 12 مليون سنة ضوئية، وعرضها 90,000 سنة ضوئية، وهي مجرة حلزونية كبيرة ولامعة.',
        'هي ومجرة السيجار القريبة (M82) تشدّ كل منهما الأخرى بالجاذبية، ويحيط بهما تيار خافت من الغاز.',
        'مجرة بودي إحدى ألمع المجرات في السماء الشمالية، ويمكن رؤيتها بالمنظار.'] },
      m87: { n: 'مسييه 87', tag: 'أول صورة لثقب أسود', f: [
        'هذه المجرة الإهليلجية الضخمة تبعد نحو 53 مليون سنة ضوئية. وأول صورة على الإطلاق لثقب أسود، نُشرت سنة 2019، تُظهر الثقب الأسود في مركزها.'], d: [
        'تبعد مسييه 87 نحو 53 مليون سنة ضوئية، وعرضها 120,000 سنة ضوئية، وهي إحدى أكبر المجرات في عنقود العذراء.',
        'في مركزها ثقب أسود هائل الكتلة تبلغ كتلته نحو 6.5 مليار مرة كتلة الشمس، يقذف نفاثة طولها آلاف السنين الضوئية.',
        'أول صورة على الإطلاق لثقب أسود، نُشرت سنة 2019، أظهرت الحلقة المتوهجة حول هذا الثقب الأسود بالذات.'] },
      m104: { n: 'مجرة القبعة', tag: 'ترتدي قبعة', f: [
        'مجرة القبعة مجرة حلزونية نراها من الحافة. تبدو كأنها ترتدي حافة قبعة عريضة.'], d: [
        'تبعد مجرة القبعة نحو 30 مليون سنة ضوئية، وعرضها 50,000 سنة ضوئية، وهي مجرة حلزونية نراها من الحافة.',
        'في وسطها انتفاخ مركزي لامع يقطعه خط داكن من الغبار، مما يجعلها تشبه قبعة سومبريرو المكسيكية.',
        'فيها كثير من العناقيد الكروية، ويحيط بها تيار مدّي خافت من النجوم.'] },
      universe: { n: 'الكون', tag: 'حيث يوجد كل شيء', f: [
        'الكون المرصود هو كل ما نستطيع رؤيته: نحو تريليونين مجرة.',
        'بدأ قبل نحو 13.8 مليار سنة ولم يتوقف عن الاتساع.',
        'ضوء أبعد الأماكن سافر 13.8 مليار سنة. نحن نرى كوناً صغير السن.'], d: [
        'عمر الكون نحو 13.8 مليار سنة. بدأ يتمدد من حالة ساخنة كثيفة، وهذا هو الانفجار العظيم.',
        'لم يكن الانفجار العظيم انفجاراً في الفضاء، بل الفضاء نفسه كان يتمدد، حاملاً المجرات أبعد فأبعد عن بعضها.',
        'المادة العادية لا تشكّل إلا نحو 5% من الكون. ومعظمه يبدو مادة مظلمة وطاقة مظلمة ما زلنا لا نفهمهما.',
        'مجموعتنا الشمسية جزء صغير جداً من درب التبانة، ودرب التبانة مجرد واحدة من نحو تريليوني مجرة.'] },
    },
  },
};

// The languages the site speaks, in the order the language button offers them.
export const LANGS = ['zh', 'en', 'ja', 'de', 'es', 'fr', 'ar'];
export const LANG_LABEL = { zh: '中文', en: 'EN', ja: '日本語', de: 'DE', es: 'ES', fr: 'FR', ar: 'AR' };
// Each language's name in its own writing, for the open menu.
export const LANG_NAME = { zh: '中文', en: 'English', ja: '日本語', de: 'Deutsch', es: 'Español', fr: 'Français', ar: 'العربية' };

// A language may describe fewer things than Chinese and English do; anything still missing
// falls back to English, so a growing translation never leaves a hole on the screen.
export function textFor(lang) {
  const t = T[lang] || T.en, en = T.en;
  if (lang === 'en' || t === en) return en;
  const merged = { bodies: { ...en.bodies } };
  for (const k of Object.keys(en)) {
    if (k === 'bodies') {
      for (const id of Object.keys(en.bodies)) if (t.bodies && t.bodies[id]) merged.bodies[id] = { ...en.bodies[id], ...t.bodies[id] };
    } else merged[k] = t[k] !== undefined ? t[k] : en[k];
  }
  return merged;
}

// Facts for named stars and galaxies that have no entry of their own.
export function genericText(id, lang, name, extra) {
  const t = textFor(lang);
  if (id.startsWith('g')) return t.genericGalaxy;
  if (id.startsWith('s')) {
    const dist = extra ? `${t.distLead}${extra}${t.distLY}` : '';
    return [`${name} ${t.genericStar}`, dist].filter(Boolean);
  }
  return [`${name} ${t.genericMoon}`];
}
