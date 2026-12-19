import type { Bi } from './data/types'

function bi(zh: string, en: string): Bi {
  return { zh, en }
}

function same(s: string): Bi {
  return { zh: s, en: s }
}

export const copy = {
  /** 浏览器标签。页面打开后会换成当前语言。 */
  document: {
    title: bi('CATS · 猫咪人类观察档案', 'CATS · Cat Chronicle'),
    description: bi(
      'CATS · 猫咪人类观察档案。你以为是你在养猫？',
      'CATS · Cat Chronicle. You think you are the one keeping the cat?',
    ),
  },

  brand: 'CATS',
  /** 语言按钮上看得见的两个字 */
  langFace: { zh: '中', en: 'EN' },
  /** 结果卡上的印章 */
  stamp: '印',
  /** 多条来源编号之间的分隔 */
  listSep: bi('、', ', '),

  /** 章节角标。两种语言目前都显示这句英文。 */
  kickers: {
    history: '01 · History',
    archive: '02 · Archive',
    experiment: '03 · Experiment',
    sources: 'Sources',
  },

  /** 首屏大字。中间的 mark 会涂上金色。 */
  eyebrow: { lead: 'How', mark: 'cats', tail: 'train us?' },

  hero: {
    title: bi('你以为是你在养猫？', 'You think you are the one keeping the cat?'),
    subtitle: bi(
      '也许，从一万年前开始，是猫选择了人类。',
      'Perhaps the cats have been choosing humans for ten thousand years.',
    ),
    scrollHint: bi('向下翻阅', 'Scroll down'),
  },

  cards: {
    history: {
      name: bi('猫史纪', 'Cat Chronicle'),
      line: bi('按时间看猫怎样进入人的生活', 'How cats entered human life, in time order'),
    },
    archive: {
      name: bi('科学解码', 'The Evidence'),
      line: bi('把六种常见说法拿出来核对', 'Six familiar claims, checked one by one'),
    },
    experiment: {
      name: bi('互动实验', 'Field Test'),
      line: bi('用五个日常选择测你的猫奴等级', 'Five everyday choices that score your rank'),
    },
  },

  manifestos: [
    {
      claim: bi('第一块领地，是人类留下的一个空位。', 'The first territory was a vacancy the humans left open.'),
      note: bi(
        '约 9500 年前，塞浦路斯已有猫被埋在人类墓旁。早期聚落里的鼠类也给野猫提供了靠近人类的理由；那只猫的来意，至今无人作证。〔R03〕',
        'About 9,500 years ago on Cyprus, a cat was buried beside a human. Rodents around early settlements also gave wildcats a reason to come close. No one can testify why that cat arrived. 〔R03〕',
      ),
      media: bi('谷粒旁的一只脚印／翻纸', 'A paw print beside the grain / a page turns'),
    },
    {
      claim: bi('它只发出一点声音，你已经回头了。', 'It makes one small sound, and you have already turned around.'),
      note: bi(
        '人们在实验中觉得某些索食呼噜声更急切；慢眨眼也会改变一些猫与人的互动。含幼态特征的脸还会影响可爱感判断。这是三种不同的线索。〔R07、R10、R11〕',
        'In experiments, some food-soliciting purrs sound more urgent, and a slow blink can change how cats and people interact. Faces with infantile features also shift judgments of cuteness. These are three different cues. 〔R07、R10、R11〕',
      ),
      media: bi('瞳孔、声纹和圆脸依次出现／短呼噜', 'A pupil, a voiceprint, then a round face / a short purr'),
    },
    {
      claim: bi('一只猫没有钱包，却拥有一整套城市服务。', 'A cat has no wallet, and still has a full set of city services.'),
      note: bi(
        '一只家猫的日常可以连接食物、医疗与内容平台；社区猫则让人们重新协商公共空间由谁照料、如何使用。〔R13、R14〕',
        'A house cat’s day can connect food, medicine, and content platforms. Community cats make people renegotiate who tends a public space, and how it is used. 〔R13、R14〕',
      ),
      media: bi('一根线连接食盆、窗台与手机／纸面扫描', 'A line tying the bowl, the sill, and the phone / a scan of the page'),
    },
  ],

  history: {
    intro: bi(
      '地图上没有猫画的国界。我们只找得到它们留下的几处痕迹。',
      'The map has no borders drawn by cats. We only find a few traces they left.',
    ),
    seeSource: bi('看出处', 'See the source'),
    seeSources: bi('看出处', 'See sources'),
    cyprus: {
      timeLabel: bi('约公元前 7500 年', 'c. 7500 BCE'),
      placeLabel: bi('塞浦路斯 · Shillourokambos 遗址', 'Cyprus · Shillourokambos'),
      title: bi('岛上的邻居', 'A neighbor on the island'),
      body: bi(
        '塞浦路斯的考古现场，一只幼猫被仔细安放在人类墓旁。有人把猫带过了海，也有人决定把它葬在这里。至于它平时睡在谁家，墓葬没有留下答案。',
        'At a site on Cyprus, a kitten was laid carefully beside a human grave. Someone brought a cat across the sea, and someone chose to bury it here. The grave does not say whose house it slept in.',
      ),
      catNote: bi('渡船记录遗失。乘客已经上岸。', 'The ferry log is missing. The passenger is ashore.'),
    },
    egypt: {
      timeLabel: bi('公元前 664–332 年', '664–332 BCE'),
      placeLabel: bi('埃及', 'Egypt'),
      title: bi('猫有了自己的供像', 'The cat acquired a votive figure'),
      body: bi(
        '一尊古埃及猫形小像端坐着，双耳竖起。这样的供物与女神芭丝特的崇拜有关。人们把猫熟悉的姿态铸成了能够留存几千年的形象。',
        'A small ancient Egyptian cat sits upright, ears raised. Figures like this belong to the cult of the goddess Bastet. People cast a familiar feline pose into an image that could last for thousands of years.',
      ),
      catNote: bi('供奉姿势，沿用至今。', 'The offering pose is still in use.'),
    },
    mediterranean: {
      timeLabel: bi('约 2000 年前', 'About 2,000 years ago'),
      placeLabel: bi('北非 → 欧洲南部', 'North Africa → southern Europe'),
      title: bi('地中海的乘客', 'A passenger on the Mediterranean'),
      body: bi(
        '古基因组研究提示，家猫大约在这一时期进入欧洲，来源很可能在北非。船运与贸易提供了一种解释；今天能读到的是骨骼里的线索。',
        'Ancient genomes suggest that domestic cats entered Europe around this time, most likely from North Africa. Shipping and trade offer one explanation. What can be read today is the clue in the bones.',
      ),
      catNote: bi('行李很少，目的地很多。', 'Little luggage. Many destinations.'),
    },
    eurasia: {
      timeLabel: bi('约公元 730 年', 'c. 730 CE'),
      placeLabel: bi('中国 · 陕西', 'China · Shaanxi'),
      title: bi('唐代的一只浅色猫', 'A pale cat of the Tang'),
      body: bi(
        '陕西一份唐代样本留下了家猫的遗传证据，研究者推测它全身或部分为白色。更早在中国聚落附近活动的豹猫，是另一个物种。',
        'A Tang-dynasty sample from Shaanxi preserves genetic evidence of a domestic cat. Researchers infer that it was wholly or partly white. The leopard cats active earlier near settlements in China are another species.',
      ),
      catNote: bi('这次换了件浅色外套。', 'This time it changed into a pale coat.'),
    },
    street: {
      timeLabel: bi('当代', 'Now'),
      placeLabel: bi('当代场景示意', 'A present-day scene'),
      title: bi('窗台通向另一块领地', 'The sill opens onto another territory'),
      body: bi(
        '一只猫在窗前打哈欠，有人上传了十五秒视频。镜头外，它的食物、医疗和住处分属不同的人照料；镜头里，人们反复看它打同一个哈欠。',
        'A cat yawns at a window, and someone uploads fifteen seconds of it. Off camera, its food, medicine, and housing are tended by different people. On camera, people watch the same yawn again.',
      ),
      catNote: bi('今日巡视范围：两扇窗，和无数块屏幕。', 'Today’s patrol: two windows, and countless screens.'),
    },
  },

  maps: {
    cyprusSite: 'Shillourokambos',
    cyprusPlace: bi('塞浦路斯', 'Cyprus'),
    cyprusGraves: bi('人墓与幼猫 · 相邻', 'Adjacent graves'),
    egyptPlace: bi('埃及', 'Egypt'),
    egyptCaption: bi('猫形供像 · 场景想象', 'Feline votive · imagined'),
    medDirection: bi('扩散方向推测', 'Inferred direction'),
    medEurope: bi('欧洲南部', 'Southern Europe'),
    medAfrica: bi('北非', 'North Africa'),
    silkRoad: bi('可能经丝绸之路传播', 'Possibly along the Silk Road'),
    westAsia: bi('西亚', 'West Asia'),
    shaanxi: bi('陕西', 'Shaanxi'),
    paleCat: bi('一只浅色猫', 'A pale cat'),
    streetCaption: bi('当代场景示意 · 窗台通向城市网络', 'Now · a sill opening onto the city'),
    sheetTitle: bi('痕迹', 'Traces'),
    sheetNote: bi('示意，不是比例尺', 'Schematic, not to scale'),
    hoverHint: bi('悬停展开地图，再指向节点查看这一站。', 'Hover to unfold the map, then point at a mark.'),
    medPin: bi('地中海', 'Mediterranean'),
    nowPin: bi('当代', 'Now'),
  },

  archive: {
    intro: bi(
      '本馆收到六份关于猫的举报。你可以检查证物，也可以听听猫方怎么说。',
      'This archive holds six reports about cats. You can inspect the evidence, or hear what the cat has to say.',
    ),
    groups: {
      bio: bi('生物学', 'Biology'),
      psy: bi('心理学', 'Psychology'),
      culture: bi('神秘学与文化想象', 'Folklore and imagination'),
      city: bi('生物政治学', 'Biopolitics'),
    },
    files: {
      purr: {
        title: bi('猫咕噜声真的有“治愈”效果吗？', 'Does a purr really “heal”?'),
        observation: bi(
          '家猫咕噜声的基频常在约 25–30 Hz。手机上让你认出呼噜的，还包括更容易听见的高频成分。〔R08〕你也许会想起一只睡在腿上的猫。这份放松有自己的情境；仅凭基频，推不出某种声音能够治病。同样是呼噜，猫在讨食时发出的声音可能更让人觉得急切。你听出了安抚，别的听众也许听见了催促。〔R07〕',
          'The fundamental frequency of a domestic purr is often about 25–30 Hz. What lets you recognize a purr on a phone also includes higher frequencies that are easier to hear. 〔R08〕 You may think of a cat asleep on your lap. That ease belongs to a situation; a fundamental frequency alone does not show that a sound can cure anything. The same purr, made while soliciting food, can sound more urgent. You heard comfort. Another listener may have heard a prompt. 〔R07〕',
        ),
        catNote: bi(
          '猫咪统治技术 · 声波安抚。我才呼噜两声，你就把原本要站起来的腿放平了。',
          'Feline technique · sonic soothing. Two purrs, and the leg you meant to stand on stays flat.',
        ),
      },
      skull: {
        title: bi('家猫和野猫，头骨里能装下多少？', 'House cat and wildcat: how much fits in the skull?'),
        observation: bi(
          '研究者比较猫科标本的颅腔容积。在这批样本中，家猫的颅腔容积总体小于非洲野猫。颅腔容积可间接反映脑大小，单凭这项测量无法判断一只猫有多聪明。〔R09〕如果有了固定饭点，先改变的可能是觅食时间。要证明脑结构为什么变化，还需要其他证据。',
          'Researchers compared the cranial volume of felid specimens. In this sample, domestic cats had a smaller cranial volume overall than African wildcats. Cranial volume can hint at brain size. This measurement alone cannot say how clever a cat is. 〔R09〕 A fixed mealtime may change foraging time first. Other evidence is needed to show why a brain structure changed.',
        ),
        catNote: bi(
          '猫咪统治技术 · 外包。当你负责房租、猫粮和医疗，它负责检查今天的阳光有没有铺好。',
          'Feline technique · outsourcing. You handle rent, food, and medicine. It checks whether today’s sunlight has been properly laid out.',
        ),
      },
      blink: {
        title: bi('它刚才，是只对我慢眨眼吗？', 'Was that slow blink only for me?'),
        observation: bi(
          '一项实验中，主人向猫慢眨眼后，猫更常收窄眼睛。另一项实验里，陌生实验者先做慢眨，猫随后更愿意接近对方伸出的手。你得到的回应或许很珍贵，陌生人也有机会得到。〔R10〕',
          'In one experiment, cats narrowed their eyes more often after their person slow-blinked. In another, an unfamiliar experimenter slow-blinked first, and cats were then more willing to approach an offered hand. The reply you receive may be precious. A stranger can receive one too. 〔R10〕',
        ),
        catNote: bi(
          '猫咪统治技术 · 最小反馈。它只动了一下眼皮，你已经开始讲述你们的关系。',
          'Feline technique · minimal feedback. It moved an eyelid. You have already begun narrating the relationship.',
        ),
      },
      flip: {
        title: bi('猫真的“养不熟”吗？', 'Is a cat really impossible to bond with?'),
        observation: bi(
          '研究者观察照护者离开再返回时，猫如何靠近、探索或寻求安定，发现猫与照护者之间可以形成依恋。读懂一只猫，要结合当时的环境和它平时的行为。〔R12〕',
          'Researchers watched how cats approached, explored, or sought comfort when a caretaker left and returned, and found that cats can form attachments to their caretakers. Reading a cat means combining the moment with its usual behavior. 〔R12〕',
        ),
        catNote: bi(
          '猫咪统治技术 · 若即若离。你们同屋坐了十分钟，它一句话没说，你替它写了三份口供。',
          'Feline technique · near and far. You sat in the same room for ten minutes. It said nothing. You wrote three statements for it.',
        ),
      },
      folklore: {
        title: bi('黑猫的不吉利，是谁写进档案的？', 'Who filed the black cat as unlucky?'),
        observation: bi('刚才变的是讲故事的人。猫只走了一次路。', 'What changed was the storyteller. The cat only crossed once.'),
        catNote: bi(
          '猫咪统治技术 · 借用人类的想象。它经过门口，你负责决定今天的运气。',
          'Feline technique · borrowing a human imagination. It passed the door. You decide what the day means.',
        ),
      },
      network: {
        title: bi('一只猫如何获得资源、空间和身份？', 'How does a cat acquire resources, space, and a status?'),
        observation: bi(
          '同一只猫，在家里是成员，在诊室是患者，在社区公告里又成了待协商的问题。谁能替它决定住在哪里？〔R13、R14〕如果只把食盆画进地图，哪一方的劳动会消失？',
          'The same cat is a member at home, a patient in the clinic, and an item still to be negotiated on a community notice. Who gets to decide where it lives? 〔R13、R14〕 If the map shows only the food bowl, whose labor disappears?',
        ),
        catNote: bi(
          '猫咪统治技术 · 后勤系统。一只猫在午睡，八个部门仍在运转。',
          'Feline technique · logistics. One cat is napping. Eight departments are still running.',
        ),
      },
    },
    skullRows: [
      {
        angle: bi('警觉的对象', 'What puts it on alert'),
        wild: bi('隐蔽处、猎物、邻近动物', 'Cover, prey, nearby animals'),
        home: bi('门铃、陌生访客、环境变化', 'The doorbell, a stranger, a change in the room'),
      },
      {
        angle: bi('捕猎与能量', 'Hunting and energy'),
        wild: bi('觅食的成败影响下一顿', 'A hunt decides the next meal'),
        home: bi('食物可以准时送达，仍可能追逐玩具', 'Food can arrive on time, and a toy may still be chased'),
      },
      {
        angle: bi('对人的依赖', 'Reliance on people'),
        wild: bi('主要自行寻找资源', 'Resources are mostly found alone'),
        home: bi('食物、住所和医疗多由人安排', 'Food, shelter, and medicine are mostly arranged by people'),
      },
      {
        angle: bi('社交容忍度', 'Social tolerance'),
        wild: bi('是否接近取决于对象和处境', 'Approach depends on who is there, and on the situation'),
        home: bi('是否愿意被接触也取决于个体与经验', 'Being touched also depends on the individual and on experience'),
      },
      {
        angle: bi('生存压力', 'Pressure'),
        wild: bi('天气、食物波动和竞争', 'Weather, uneven food, and competition'),
        home: bi('资源稳定仍可能有拥挤、惊扰和压力', 'Stable resources can still come with crowding, disturbance, and stress'),
      },
    ],
    flip: {
      ignore: {
        human: bi('它不理我，是不是不爱我？', 'It ignores me. Does that mean it doesn’t love me?'),
        confession: bi('我挑了你在的这间屋子，今天就坐这里。', 'I chose the room you are in. Today I am sitting here.'),
        hint: bi('留意它能自由离开时，愿意在哪里休息。', 'Notice where it rests when it is free to leave.'),
      },
      food: {
        human: bi('它只爱猫粮吧？', 'It only loves the food, doesn’t it?'),
        confession: bi('碗都空了半天，我还在蹭你的裤脚。', 'The bowl has been empty for a while. I am still against your ankle.'),
        hint: bi('观察饭点之外，它是否也主动接近、摩擦或停留。', 'Outside mealtimes, see whether it still approaches, rubs, or stays.'),
      },
      obey: {
        human: bi('它为什么不听话？', 'Why won’t it do as it’s told?'),
        confession: bi('我听见了。窗台这边的事也很重要。', 'I heard you. The business on the windowsill also matters.'),
        hint: bi(
          '看看它是否注意到提示、是否愿意参与，给它离开的空间。',
          'See whether it noticed the cue and whether it wants to join, and leave it room to go.',
        ),
      },
    },
    folklore: {
      europe: {
        place: bi('欧洲中世纪的一类宗教叙事', 'A kind of medieval European religious narrative'),
        body: bi(
          '在部分关于异端和魔鬼的叙述里，黑猫被赋予可疑的身份。夜色、宗教恐惧与后来的巫术想象，给同一身黑毛附上了不同含义。〔R15〕',
          'In some accounts of heresy and devils, the black cat was given a suspect identity. Night, religious fear, and later witchcraft stories attached different meanings to the same black coat. 〔R15〕',
        ),
      },
      cambridge: {
        place: bi('英格兰剑桥郡的一则地方民俗', 'A piece of local folklore from Cambridgeshire'),
        body: bi(
          '换一份地方记录：在历史上的剑桥郡，遇见一只横穿道路的黑猫也可以被视为好运。连“从门前走过去”这样简单的动作，人类都写出了两套判词。〔R16〕',
          'Change the local record: in historic Cambridgeshire, meeting a black cat that crossed the road could also count as good luck. Humans wrote two verdicts for something as simple as passing the door. 〔R16〕',
        ),
      },
    },
    city: {
      owner: {
        label: bi('铲屎官', 'Keeper'),
        rel: bi('资源／照护', 'Resources / care'),
        text: bi(
          '人选择食物、清理猫砂、支付账单；猫在家中能去哪里，也由门、窗和人的日程决定。',
          'A person chooses the food, cleans the litter, and pays the bills. Doors, windows, and that person’s schedule also decide where the cat can go.',
        ),
      },
      vet: {
        label: bi('宠物医院', 'Clinic'),
        rel: bi('照护', 'Care'),
        text: bi(
          '同一只猫到了诊室，会拥有病历、体重记录和复诊日期；决定如何照料它的人也变多了。',
          'In the clinic the same cat acquires a chart, a weight record, and a return date. More people now take part in deciding its care.',
        ),
      },
      brand: {
        label: bi('猫粮品牌', 'Brand'),
        rel: bi('资源', 'Resources'),
        text: bi(
          '按年龄和需求划分的食物摆上货架，包装对着主人说话，最后试吃的是猫。',
          'Food sorted by age and need is set on a shelf. The package addresses the owner. The cat is the one that tastes it.',
        ),
      },
      community: {
        label: bi('社区', 'Block'),
        rel: bi('规则', 'Rules'),
        text: bi(
          '楼下的纸箱可以是临时猫窝，也可能占用公共通道。谁负责收拾，谁有机会提出异议？',
          'A carton downstairs can be a temporary nest, or it can block a shared passage. Who clears it away, and who gets to object?',
        ),
      },
      rescue: {
        label: bi('救助组织', 'Rescue'),
        rel: bi('照护', 'Care'),
        text: bi(
          '一次救助可能连接临时安置、医疗与领养，照护能否持续取决于空间、人手和资源。',
          'One rescue may connect temporary housing, medicine, and adoption. Whether the care continues depends on space, people, and resources.',
        ),
      },
      social: {
        label: bi('社交媒体', 'Feed'),
        rel: bi('注意力', 'Attention'),
        text: bi(
          '一次打哈欠被剪成循环视频。流量属于账号，猫需要休息时，谁来关掉镜头？',
          'One yawn is cut into a loop. The traffic belongs to an account. When the cat needs rest, who turns the camera off?',
        ),
      },
      cafe: {
        label: bi('猫咖', 'Café'),
        rel: bi('资源／规则', 'Resources / rules'),
        text: bi(
          '顾客为亲近付费，猫也需要可以躲开的休息区。营业空间怎样给动物留下退出的位置？',
          'Customers pay for closeness, and the cat still needs a place to get away. How does a business leave an animal a way out?',
        ),
      },
      city: {
        label: bi('城市管理', 'City'),
        rel: bi('规则', 'Rules'),
        text: bi(
          '管理者要协调环境卫生、动物福利、居民诉求及野生动物保护。不同城市有各自的条件与做法。',
          'Administrators coordinate sanitation, animal welfare, residents’ demands, and wildlife protection. Cities differ in their conditions and their methods.',
        ),
      },
    },
    bowl: {
      dinner: bi('铲屎官→猫：送来晚饭', 'Keeper → cat: dinner arrives'),
      hall: bi('社区→猫：楼道也有人通行', 'Block → cat: the stairwell is shared'),
      deal: bi('救助组织↔社区：约定清理和后续照护', 'Rescue ↔ block: cleanup and continued care'),
    },
  },

  quiz: {
    /** 场景里，画面变化和回执中间的间隔 */
    sceneJoin: bi(' · ', ' · '),
    /** 得分最高的那一幕，把选项和回执接成一句证据 */
    evidenceJoin: bi('。', '. '),
    intro: bi(
      '假如这只猫在你家住一天。下面五次决定，都归你做。至少档案上是这么写的。',
      'Suppose this cat spends a day in your home. The five decisions below are yours. That is what the file says, at least.',
    ),
    q1: {
      time: '07:10',
      scene: bi('闹钟响了。一只猫压住了你要穿的那件毛衣。', 'The alarm goes off. A cat is lying on the sweater you meant to wear.'),
      dimension: bi('日程', 'Schedule'),
      q1a: {
        action: bi('拿旁边那件', 'Take the one beside it'),
        visual: bi('衣架亮起', 'The hanger lights up'),
        receipt: bi('今日穿搭已换色。', 'Today’s outfit has changed color.'),
      },
      q1b: {
        action: bi('把毛衣轻轻抽出来', 'Slide the sweater out gently'),
        visual: bi('袖口滑出', 'A cuff slips free'),
        receipt: bi('你守住了早晨的安排。', 'You kept the morning’s plan.'),
      },
      q1c: {
        action: bi('拍照请示朋友，等它睡醒', 'Photograph it, ask a friend, and wait for it to wake'),
        visual: bi('闹钟多走一格', 'The clock moves on one mark'),
        receipt: bi('毛衣开始按猫的时区工作。', 'The sweater now keeps cat time.'),
      },
    },
    q2: {
      time: '10:35',
      scene: bi('视频会议即将开始。猫坐在镜头正中央。', 'A video meeting is about to start. The cat is sitting in the middle of the frame.'),
      dimension: bi('注意力', 'Attention'),
      q2a: {
        action: bi('把镜头偏向自己', 'Aim the camera at yourself'),
        visual: bi('取景框平移', 'The frame pans'),
        receipt: bi('主持权归位。', 'The chair is back in place.'),
      },
      q2b: {
        action: bi('给猫留出半个画面', 'Leave the cat half the frame'),
        visual: bi('双人构图', 'A two-shot'),
        receipt: bi('会议增加一席旁听。', 'The meeting has gained an observer.'),
      },
      q2c: {
        action: bi('把它介绍为今天的主持', 'Introduce it as today’s host'),
        visual: bi('猫前出现桌牌', 'A nameplate appears'),
        receipt: bi('会议纪要已有署名。', 'The minutes already have a signature.'),
      },
    },
    q3: {
      time: '14:20',
      scene: bi('快递盒拆开了。猫已经进去，你原打算回收纸盒。', 'The parcel is open. The cat is already inside the box you meant to recycle.'),
      dimension: bi('空间', 'Space'),
      q3a: {
        action: bi('剪扇小窗，正式挂牌', 'Cut a little window and hang a sign'),
        visual: bi('小窗亮起', 'A small window lights up'),
        receipt: bi('客厅新增一处猫名下房产。', 'The living room has a new property in the cat’s name.'),
      },
      q3b: {
        action: bi('等它离开后收好', 'Put it away once the cat leaves'),
        visual: bi('箱旁出现回收标记', 'A recycling mark appears'),
        receipt: bi('纸盒保留原定去向。', 'The box keeps its original destination.'),
      },
      q3c: {
        action: bi('批一天临时居住权', 'Grant one day of temporary residence'),
        visual: bi('盒沿多张便签', 'A note appears on the rim'),
        receipt: bi('纸箱租约明日到期。', 'The carton lease expires tomorrow.'),
      },
    },
    q4: {
      time: '18:40',
      scene: bi('你在网上挑自己的杯子，旁边出现一只猫脸浅碟。', 'You are choosing a cup for yourself. A shallow dish with a cat face appears beside it.'),
      dimension: bi('消费', 'Spending'),
      q4a: {
        action: bi('顺手收藏浅碟', 'Save the dish for later'),
        visual: bi('出现书签', 'A bookmark appears'),
        receipt: bi('采购名单已有候补项目。', 'The shopping list has a reserve item.'),
      },
      q4b: {
        action: bi('给浅碟下单，把杯子留到下次', 'Order the dish, and leave the cup for next time'),
        visual: bi('包裹换标签', 'The parcel changes labels'),
        receipt: bi('采购优先级已被改写。', 'The shopping priority has been rewritten.'),
      },
      q4c: {
        action: bi('结算自己的杯子', 'Check out your own cup'),
        visual: bi('杯口亮起', 'The rim of the cup lights up'),
        receipt: bi('这次收件人确实是你。', 'This time the recipient really is you.'),
      },
    },
    q5: {
      time: '23:15',
      scene: bi('猫隔着房间对你慢眨了一下。你正在给朋友回消息。', 'From across the room, the cat slow-blinks at you. You are replying to a friend.'),
      dimension: bi('情感解释', 'Interpretation'),
      q5a: {
        action: bi('回眨一下，继续打字', 'Blink back, and keep typing'),
        visual: bi('两道眼弧亮起', 'Two eye-arcs light up'),
        receipt: bi('双方完成简短会晤。', 'A short meeting has been held.'),
      },
      q5b: {
        action: bi('把这一下记进今天的猫咪日记', 'Enter the blink in today’s cat diary'),
        visual: bi('日记多一行', 'The diary gains a line'),
        receipt: bi('一次眨眼取得了书面记录。', 'One blink has acquired a written record.'),
      },
      q5c: {
        action: bi('看它一眼，先把消息发完', 'Glance over, and finish the message first'),
        visual: bi('信封封口', 'The envelope seals'),
        receipt: bi('你保留了本次事件的解释权。', 'You kept the right to interpret this event.'),
      },
    },
    levels: {
      l1: {
        name: bi('自由人类', 'A free human'),
        body: bi('你还保留着相当程度的自主意识，但猫咪已经注意到你了。', 'You still keep a fair amount of your own will. The cat, however, has noticed you.'),
      },
      l2: {
        name: bi('潜在铲屎官', 'A potential keeper'),
        body: bi('你嘴上说自己理性，身体已经开始自动靠近猫。', 'You describe yourself as rational. Your body has already started moving toward the cat.'),
      },
      l3: {
        name: bi('正式猫奴', 'A registered subject'),
        body: bi('你的生活节奏、消费结构和情绪波动已明显受猫影响。', 'Your hours, your spending, and your moods already shift with the cat.'),
      },
      l4: {
        name: bi('高级供奉者', 'A senior offerant'),
        body: bi('你已经不再问“猫爱不爱我”，你只关心“今天它是否满意”。', 'You no longer ask whether the cat loves you. You only ask whether today was satisfactory.'),
      },
      l5: {
        name: bi('猫咪帝国荣誉公民', 'Honorary citizen of the cat empire'),
        body: bi('恭喜，你已完全接受猫咪统治，并主动维护猫咪权威。', 'Congratulations. You have accepted feline rule, and you maintain it yourself.'),
      },
    },
  },

  sources: {
    R01: {
      title: same('Sleep Well Creatives'),
      author: same('Sleep Well Creatives'),
      use: bi('分章节滚动叙事与读者操作的参考。', 'A reference for chaptered scrolling narrative and for what the reader operates.'),
    },
    R02: {
      title: same('Dominik Scholz · Open Bot Avatar'),
      author: same('Dominik Scholz'),
      use: bi('项目 README、SVG 规范与 MIT 许可入口。', 'The project README, the SVG specification, and the MIT license.'),
    },
    R03: {
      title: same('Early taming of the cat in Cyprus'),
      author: bi('Vigne 等', 'Vigne et al.'),
      year: '2004',
      use: bi('塞浦路斯早期人猫关系。', 'Early human–cat relations on Cyprus.'),
    },
    R04: {
      title: same('Statuette of a cat'),
      author: same('The Metropolitan Museum of Art'),
      use: bi('猫形供像年代及文化背景。', 'The date and cultural setting of a feline votive figure.'),
    },
    R05: {
      title: same('The dispersal of domestic cats from North Africa to Europe around 2000 years ago'),
      year: '2025',
      use: bi('欧洲扩散年代与推测来源。', 'The timing of the spread into Europe, and an inferred origin.'),
    },
    R06: {
      title: bi('家猫进入中国的古基因组研究', 'Ancient genomes and the arrival of domestic cats in China'),
      author: bi('北京大学生命科学学院', 'School of Life Sciences, Peking University'),
      use: bi('唐代陕西样本、毛色推测与豹猫的区别。', 'A Tang-dynasty Shaanxi sample, an inference about coat color, and the distinction from leopard cats.'),
    },
    R07: {
      title: same('The cry embedded within the purr'),
      author: bi('McComb 等', 'McComb et al.'),
      year: '2009',
      use: bi('索食呼噜的感知实验。', 'A perception experiment on food-soliciting purrs.'),
    },
    R08: {
      title: same('How cats purr'),
      author: bi('Frazer Sissom 等', 'Frazer Sissom et al.'),
      year: '1991',
      use: bi('咕噜频率实测。', 'Measured purr frequencies.'),
    },
    R09: {
      title: same('Cranial volume and palate length of cats under domestication'),
      year: '2022',
      use: bi('家猫和野猫颅腔容积比较。', 'A comparison of cranial volume in domestic cats and wildcats.'),
    },
    R10: {
      title: same('The role of cat eye narrowing movements in cat–human communication'),
      author: bi('Humphrey 等', 'Humphrey et al.'),
      year: '2020',
      use: bi('慢眨眼实验。', 'Slow-blink experiments.'),
    },
    R11: {
      title: same('Baby schema in human and animal faces'),
      author: bi('Borgi 等', 'Borgi et al.'),
      year: '2014',
      use: bi('幼态面孔、儿童可爱感判断与视觉注意。', 'Infantile faces, children’s cuteness judgments, and visual attention.'),
    },
    R12: {
      title: same('Attachment bonds between domestic cats and humans'),
      author: bi('Vitale 等', 'Vitale et al.'),
      year: '2019',
      use: bi('家猫与照料者的依恋。', 'Attachment between domestic cats and their caretakers.'),
    },
    R13: {
      title: same('Change the Humans First: Principles for Improving the Management of Free-Roaming Cats'),
      year: '2019',
      use: bi('社区猫议题中的利益相关者。', 'Stakeholders in questions about community cats.'),
    },
    R14: {
      title: same('Why Do People Watch Cat Videos on the Internet?'),
      author: same('Indiana University'),
      use: bi('网络猫影像与观看行为。', 'Cat videos online, and the act of watching them.'),
    },
    R15: {
      title: same('Don’t be scaredy of black cats'),
      author: same('Natural History Museum of Los Angeles County'),
      use: bi('欧洲部分黑猫传说。', 'Some European stories about black cats.'),
    },
    R16: {
      title: same('Folklore in Cambridgeshire: Black Cats'),
      author: same('Museum of Cambridge'),
      use: bi('地方好运说法。', 'A local account of good luck.'),
    },
    R17: {
      title: same('MDN · Navigator.canShare'),
      author: same('MDN'),
      use: bi('文件分享的能力检测与运行条件。', 'How file sharing is detected, and the conditions it needs.'),
    },
  },

  /** 按钮、导航、无障碍名称，以及各栏的固定小标题 */
  ui: {
    skip: bi('跳到正文', 'Skip to content'),
    langGroup: bi('语言', 'Language'),
    langZh: bi('切换到中文', 'Switch to Chinese'),
    langEn: bi('切换到英文', 'Switch to English'),
    navLabel: bi('章节导航', 'Sections'),
    brandHome: bi('CATS 回到顶部', 'CATS, back to top'),
    soundOn: bi('关闭声音', 'Turn sound off'),
    soundOff: bi('开启声音', 'Turn sound on'),
    menu: bi('目录', 'Menu'),
    openMenu: bi('打开目录', 'Open the menu'),
    menuDialog: bi('章节目录', 'Section menu'),
    links: [
      { href: '#history', label: bi('猫史纪', 'History') },
      { href: '#archive', label: bi('科学解码', 'Archive') },
      { href: '#experiment', label: bi('互动实验', 'Experiment') },
    ] as { href: string; label: Bi }[],

    heroLabel: bi('首屏', 'Opening'),
    entriesLabel: bi('章节目录', 'Contents'),
    manifestosLabel: bi('猫统治事实', 'Three cat facts'),
    notesLabel: bi('观察记录', 'Field notes'),

    historyLabel: bi('01 猫史纪', '01 Cat Chronicle'),
    historyTitle: bi('猫史纪', 'Cat Chronicle'),
    catNote: bi('猫方批注', 'Cat’s note'),
    legendLabel: bi('图例', 'Legend'),
    findspot: bi('发现地', 'Findspot'),
    inferred: bi('推测方向', 'Inferred route'),
    schematic: bi('示意场景', 'Schematic'),

    archiveLabel: bi('02 科学解码', '02 The Evidence'),
    archiveTitle: bi('科学解码', 'The Evidence'),
    archiveIndex: bi('档案索引', 'File index'),
    sources: bi('资料来源', 'Sources'),
    purrIdle: bi('喉部声纹 · 静止', 'Throat print · still'),
    purrSynth: bi('喉部声纹 · 合成声音／波形示意', 'Throat print · synthesized tone / waveform'),
    purrUnavailable: bi('喉部声纹 · 声音暂不可用，可查看波形', 'Throat print · sound unavailable; the waveform remains'),
    listenPurr: bi('试听咕噜声 · 6 秒', 'Play a purr · 6 seconds'),
    waveOnly: bi('只看波形', 'Waveform only'),
    stop: bi('停止', 'Stop'),
    purrAsk: bi('你听见的是陪伴，还是开饭提醒？', 'Did you hear company, or a call for dinner?'),
    skullWild: bi('非洲野猫 Felis lybica', 'African wildcat, Felis lybica'),
    skullHome: bi('家猫 Felis catus', 'Domestic cat, Felis catus'),
    skullLifeTitle: bi('如果住进有人照料的家', 'If it moved into a cared-for home'),
    skullLifeNote: bi('个体及环境有差异', 'Individuals and settings differ'),
    skullAngle: bi('观察角度', 'What we watch'),
    skullWildCol: bi('自行觅食的野外个体', 'A free-ranging animal finding its own food'),
    skullHomeCol: bi('有稳定照料的室内家猫', 'An indoor cat with steady care'),
    skullSection: bi('现生比较样本／剖面示意', 'Living comparison / a section, schematic'),
    skullOutline: bi('现生比较样本／轮廓示意', 'Living comparison / an outline, schematic'),
    skullMeasure: bi('看研究怎么量', 'How the study measured'),
    skullLife: bi('切换生活场景', 'Switch to daily life'),
    eyesOpen: bi('睁眼', 'Eyes open'),
    eyesHalf: bi('半闭', 'Half closed'),
    slowBlink: bi('向它慢眨一次', 'Offer one slow blink'),
    blinkBack: bi('它回了你一个慢眨。', 'It returned a slow blink.'),
    blinkDemo: bi('互动演示', 'A demonstration'),
    flipHuman: bi('人类想法', 'What the human thinks'),
    flipCat: bi('猫方口供 · 拟人', 'The cat’s statement · imagined'),
    flipToCat: bi('翻到猫方口供', 'Turn to the cat’s statement'),
    flipToHuman: bi('翻回人类想法', 'Turn back to the human'),
    folkScene: bi('场景想象', 'An imagined scene'),
    folkSwap: bi('换一份地方记录', 'Swap the local record'),
    netResources: bi('资源', 'Resources'),
    netCare: bi('照护', 'Care'),
    netRules: bi('规则', 'Rules'),
    netAttention: bi('注意力', 'Attention'),
    netTagNote: bi('标签随所选关系变化', 'The tag follows the link you select'),
    netTrack: bi('追踪楼下的一只食盆', 'Follow one bowl downstairs'),
    netNext: bi('下一步', 'Next'),
    netReset: bi('重新查看', 'Look again'),

    experimentLabel: bi('03 互动实验', '03 Field Test'),
    experimentTitle: bi('互动实验', 'Field Test'),
    openFirst: bi('打开第一份笔录', 'Open the first note'),
    prevScene: bi('上一幕', 'Previous scene'),
    fileNote: bi('收好笔录', 'File this note'),
    collectRecord: bi('领取观察记录', 'Collect the record'),
    observationRecord: bi('人类观察记录', 'A human observation record'),
    indexLabel: bi('趣味观察指数', 'Curiosity index'),
    evidenceLabel: bi('证据摘录', 'Excerpted evidence'),
    recorder: bi('记录员：那只一直看着你的猫', 'Recorder: the cat that kept watching you'),
    amusement: bi('本记录仅供娱乐', 'For amusement only'),
    makingCard: bi('正在制卡', 'Making the card'),
    saveCard: bi('保存观察卡', 'Save the card'),
    share: bi('分享', 'Share'),
    copyLink: bi('复制测试链接', 'Copy the test link'),
    retryQuiz: bi('再测一次', 'Try again'),
    cardFailed: bi('制卡失败，可重试或截取上方卡片。', 'The card failed. Try again, or screenshot the card above.'),
    retry: bi('重试', 'Retry'),
    copied: bi('链接已复制', 'Link copied'),
    copyManual: bi('请选中并复制这个网址', 'Select this address and copy it'),
    cardAlt: bi('观察卡图片，可长按保存', 'Observation card. Press and hold to save.'),
    holdSave: bi('长按图片即可保存', 'Press and hold the image to save it'),

    sourcesLabel: bi('资料索引', 'Source index'),
    sourcesTitle: bi('资料索引', 'Source index'),
    sourcesLead: bi(
      '猫方批注、五幕虚构情境和测试等级是本作品的创作内容。研究结论请按下列出处自行查阅。',
      'The cat’s notes, the five fictional scenes, and the test ranks are written for this piece. Look up the research in the sources below.',
    ),
    backTop: bi('回到顶部', 'Back to top'),
    backHome: bi('回到首页', 'Back to the opening'),
    backHistory: bi('回到猫史纪', 'Back to Cat Chronicle'),
    backArchive: bi('回到科学解码', 'Back to the Evidence'),
    backExperiment: bi('回到互动实验', 'Back to the Field Test'),
    credit: bi(
      '首页猫咪使用 Dominik Scholz 的 Open Bot Avatar（MIT）。版权与许可全文见项目中的 THIRD_PARTY_LICENSES_open-bot-avatar.txt。',
      'The cat on the opening screen uses Dominik Scholz’s Open Bot Avatar (MIT). The copyright and license text is in THIRD_PARTY_LICENSES_open-bot-avatar.txt.',
    ),
    catLabel: bi('一只黑猫，会随你的指针转头注视、偶尔眨眼', 'A black cat that follows your pointer and blinks'),
    sourceRef: bi('查看来源', 'See source'),
  },
}

export const ui = copy.ui
