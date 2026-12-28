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
    title: bi('CATS · 你以为是你在养猫？', 'CATS · And you thought the cat was yours?'),
    description: bi(
      '从塞浦路斯的一座墓，到你舍不得扔的那个纸箱。一份关于猫和人的观察档案，末页有你的记录。',
      'From a grave in Cyprus to the cardboard box you couldn’t throw away. A field guide to cats and people, with an entry about you on the last page.',
    ),
  },

  brand: 'CATS',
  archiveName: bi('猫咪人类观察档案', 'The Cat’s Field Guide to Humans'),
  /** 语言按钮上看得见的两个字 */
  langFace: { zh: '中', en: 'En' },
  /** 结果卡上的印章 */
  stamp: '印',
  /** 多条来源编号之间的分隔 */
  listSep: bi('、', ', '),

  /** 章节角标。两种语言目前都显示这句英文。 */
  kickers: {
    history: '01 · A History of Cats',
    archive: '02 · The Cat Lab',
    experiment: '03 · The Experiment',
    sources: 'Sources and credits',
  },

  /** 首屏刊头。中间的 mark 会涂上金色。 */
  eyebrow: { lead: 'How', mark: 'Cats', tail: 'Train Us' },

  hero: {
    title: bi('你以为是你在养猫？', 'And you thought the cat was yours?'),
    subtitle: bi(
      '也许，从一万年前开始，是猫咪选择了人类。',
      'Maybe cats chose humans ten thousand years ago.',
    ),
    scrollHint: bi('向下翻阅', 'Scroll to read'),
    gaze: bi('和猫对视', 'Meet the cat’s gaze'),
  },

  cards: {
    history: {
      name: bi('被载入人类文明的猫', 'Cats written into human civilisation'),
      line: bi('从海岛上的一座墓，到世界的角角落落', 'From a grave on an island to every corner of the world'),
    },
    archive: {
      name: bi('猫如何操控你的大脑', 'How cats get inside your head'),
      line: bi('听听猫咪的呼噜，看你能否理解它们的想法', 'Listen to a cat’s purr, and see if you can follow its thinking'),
    },
    experiment: {
      name: bi('测测你的猫奴等级', 'How well has your cat trained you?'),
      line: bi('猫咪是如何在潜移默化中改变你的日常生活的', 'How cats quietly change your daily life'),
    },
  },

  manifestos: [
    {
      claim: bi('咪是什么时候走进人类生活的？', 'When did the cat move in?'),
      note: bi(
        '在约 9500 年前的塞浦路斯，有人把一只猫葬在人的墓旁。我们知道他们曾这样安葬它。至于生前谁先走近谁，墓里没有写。〔R01〕',
        'About 9,500 years ago in Cyprus, someone buried a cat beside a human grave. We know they laid it to rest that way. Who first approached whom in life is not written in the grave. 〔R01〕',
      ),
    },
    {
      claim: bi('你能听懂咪的意思吗？', 'Can you tell what the cat means?'),
      note: bi(
        '在听辨实验中，人们觉得猫讨食时的呼噜更急切。另有研究发现，人慢眨眼会影响一些猫的回应，而面部的幼态特征会影响人对可爱程度的判断。〔R05、R08、R09〕',
        'In a listening test, people found a cat’s food-seeking purr more urgent. Other studies found that a slow blink from a person can affect how some cats respond, and that infant-like facial features affect how cute people judge a face to be. 〔R05、R08、R09〕',
      ),
    },
    {
      claim: bi('咪和铲屎官', 'The cat and its human'),
      note: bi(
        '家猫的食物、住所和医疗往往由主人安排。而在学校、社区、景点等公共空间，一只猫由谁照料、在哪里进食，可能需要集体的商量与安排。〔R11、R12〕',
        'A pet cat’s food, home and medical care are usually arranged by its owner. In shared spaces such as schools, neighbourhoods and visitor sites, who looks after a cat, and where it eats, may need a group decision. 〔R11、R12〕',
      ),
    },
  ],

  history: {
    intro: bi(
      '猫咪没有留下史纪，但人类总能从一座墓、一尊小像，以及带有DNA信息的骨头中找到蛛丝马迹。',
      'Cats left no chronicle of their own, yet people keep finding traces in a grave, a small statue, and bones that still carry DNA.',
    ),
    seeSource: bi('查看出处', 'View source'),
    seeSources: bi('查看出处', 'View source'),
    pickHint: bi('点击地图上的点，阅读这一站。', 'Tap a mark on the map to read that stop.'),
    cyprus: {
      timeLabel: bi('约公元前 7500 年', 'Around 7500 BCE'),
      placeLabel: bi('塞浦路斯 · 希卢罗坎博斯遗址', 'Shillourokambos, Cyprus'),
      title: bi('岛上的邻居', 'The island neighbour'),
      body: bi(
        '考古学家在一座墓旁发现了一只被仔细安放的幼猫的骨架，两者年份相近。这是人类与猫咪早期交往的重要线索，至于今天的家猫何时、何地开始被人类驯化，我们还无法从这座墓中找到确切的答案。',
        'Archaeologists found the carefully placed skeleton of a kitten beside a grave of similar date. It is an important clue to early contact between people and cats. This grave still cannot tell us when or where today’s domestic cat was first tamed.',
      ),
    },
    egypt: {
      timeLabel: bi('公元前 664–332 年', '664–332 BCE'),
      placeLabel: bi('埃及 · 猫形供像', 'Egypt · Votive cat statuette'),
      title: bi('一只端坐了两千多年的猫', 'A cat that’s been sitting for over two thousand years'),
      body: bi(
        '在埃及，女神芭丝特最初以狮头形象出现以象征力量与王室的庇护。随着时间的流逝，她的形象逐渐柔和，转变为猫咪的形象，强调其在分娩和哺育中的母性特质，成为了家庭和生育的守护神。大英博物馆就藏有一座来自2600年前的古埃及猫咪铜像，它端坐的姿势优雅又神秘，佩戴着金耳环和鼻环，胸前的银质护身饰上刻着象征保护与疗愈的荷鲁斯之眼。',
        'In Egypt, the goddess Bastet first appeared with a lion’s head, a sign of power and royal protection. Over time her image softened into that of a cat, stressing her maternal role in birth and nursing, and she became a guardian of the home and of fertility. The British Museum holds a bronze cat from ancient Egypt, about 2,600 years old. It sits with quiet grace, wearing gold earrings and a nose ring. A silver amulet on its chest is engraved with the Eye of Horus, a symbol of protection and healing.',
      ),
    },
    mediterranean: {
      timeLabel: bi('约 2000 年前', 'About 2,000 years ago'),
      placeLabel: bi('北非至欧洲南部 · 推测方向', 'North Africa to southern Europe · Likely direction'),
      title: bi('地中海上的乘客', 'A passenger on the Mediterranean'),
      body: bi(
        '古基因组研究表明，家猫大约在这一时期进入欧洲，来源很可能是北非。地中海贸易为这段旅程提供了一种解释。虚线标出大致方向，具体航线仍难以确定。',
        'Ancient genomes suggest domestic cats reached Europe around this time, probably from North Africa. Mediterranean trade offers a possible explanation. The dotted line shows the likely direction of travel. The exact route is unknown.',
      ),
    },
    medieval: {
      timeLabel: bi('中世纪', 'Medieval'),
      placeLabel: bi('欧洲', 'Europe'),
      title: bi('不详的象征', 'An ominous symbol'),
      body: bi(
        '在中世纪的欧洲，猫凭借出色的捕鼠能力活跃于粮仓、住宅与修道院，既保护着人类的财产，也陪伴着人类的日常生活。然而，它们独立的性格、夜间活动的习性和神秘的眼睛，也激发了人类对未知力量的想象。\n\n随着部分宗教观念与民间迷信的传播，黑猫逐渐与异端、巫术和厄运联系起来。到了中世纪晚期及近代早期，猫更成为女巫传说中的经典形象。\n\n但猫从未真正拥有超自然力量。那些关于它们的神秘传说，更多反映的是人类自身的恐惧、偏见与想象。',
        'In medieval Europe, cats hunted well and lived in granaries, homes and monasteries. They protected people’s stores and shared daily life. Their independence, night habits and mysterious eyes also fed ideas of unseen powers.\n\nAs some religious views and folk superstitions spread, black cats became linked with heresy, witchcraft and misfortune. By the late Middle Ages and the early modern period, the cat was a classic figure in tales of witches.\n\nCats never held supernatural power. Those mysterious stories say more about human fear, prejudice and imagination.',
      ),
    },
    eurasia: {
      timeLabel: bi('约公元 730 年', 'Around 730 CE'),
      placeLabel: bi('中国 · 陕西', 'Shaanxi, China'),
      title: bi('唐代的一只浅色猫', 'A pale-coated cat in Tang China'),
      body: bi(
        '陕西出土的一份唐代样本，经古 DNA 分析确认为家猫，且研究者推测它身上至少有一部分白毛。而更早在中国聚落附近生活的豹猫则属于另一个物种。',
        'Ancient DNA identified a Tang-period specimen from Shaanxi as a domestic cat. Researchers inferred that its coat was at least partly white. The leopard cats that lived near earlier settlements in China belonged to a different species.',
      ),
    },
  },

  maps: {
    cyprusSite: 'Shillourokambos',
    cyprusPlace: bi('塞浦路斯', 'Cyprus'),
    cyprusGraves: bi('人墓与幼猫 · 相邻', 'Adjacent graves'),
    egyptPlace: bi('埃及', 'Egypt'),
    egyptCaption: bi('猫形供像 · 场景想象', 'Feline votive · imagined'),
    medDirection: bi('推测的扩散方向', 'Likely direction of dispersal'),
    medEurope: bi('欧洲南部', 'Southern Europe'),
    medAfrica: bi('北非', 'North Africa'),
    silkRoad: bi('西亚至中国 · 可能经丝绸之路', 'West Asia to China · Possibly via the Silk Road'),
    westAsia: bi('西亚', 'West Asia'),
    shaanxi: bi('陕西', 'Shaanxi'),
    paleCat: bi('一只浅色猫', 'A pale cat'),
    europePlace: bi('欧洲', 'Europe'),
    sheetTitle: bi('地图', 'Map'),
    sheetNote: bi('Natural Earth 底图，风格化绘制', 'Natural Earth basemap, drawn in this site’s style'),
    hoverHint: bi('悬停展开地图，再点一个地点，下方会出现这一站的介绍。', 'Hover to unfold the map, then tap a mark to read that stop below.'),
    medPin: bi('地中海', 'Mediterranean'),
    timeline: bi('年代', 'Timeline'),
  },

  archive: {
    intro: bi(
      '四只猫在这儿等你。点一只，它就开口讲自己那一门：身体、心思、楼下那只猫归谁管，还有传说。',
      'Four cats are waiting. Pick one, and it will tell you its subject: bodies, minds, who gets a say about the cat downstairs, and stories.',
    ),
    groups: {
      bio: bi('生物学', 'Biology'),
      psy: bi('心理学', 'Psychology'),
      culture: bi('神秘学', 'Occult'),
      city: bi('生物政治学', 'Biopolitics'),
    },
    files: {
      purr: {
        title: bi('猫的呼噜声，真的能“治愈”人吗？', 'Can a cat’s purr really heal you?'),
        observation: bi(
          '我呼噜的时候，基频大约是每秒 26 次。有一项声学研究量过这个数，还讨论过它和某些治疗用振动频率的重合，并提出呼噜也许有生理作用。〔R06〕\n\n同一只猫讨食时的呼噜，听起来会比平常更急。有些讨食呼噜里还夹着较高、近似哭声的声音，人会觉得更着急。〔R05〕\n\n熟悉的猫趴在膝上，你也许会放松下来。可这些探索性研究都不能直接说明，呼噜能治病、修骨头，或让伤口愈合。',
          'When I purr, the fundamental frequency is about 26 times a second. An acoustic study measured that, discussed how it overlaps some therapeutic vibration frequencies, and proposed that purring may have a physiological role. 〔R06〕\n\nThe same cat’s food-seeking purr sounds more urgent than its ordinary one. Some of those purrs also carry a higher, cry-like note, and people feel a greater sense of urgency. 〔R05〕\n\nA familiar cat on your lap may help you relax. These exploratory studies still do not show that a purr can treat illness, mend bone or heal a wound.',
        ),
      },
      skull: {
        title: bi('家猫和野猫的脑容量差异', 'Brain size in domestic cats and wildcats'),
        observation: bi(
          '你要是问家猫和野猫谁的脑子更大，研究者量的是头骨里装脑的空间，叫颅腔容积。在这批标本中，家猫的颅腔容积整体小于非洲野猫。这项测量能帮助估计脑容量，但不能拿来给猫的智力排名。〔R07〕',
          'If you ask whether a house cat or a wildcat has the bigger brain, researchers measured the space inside the skull that holds the brain, called cranial volume. In this sample, domestic cats generally had smaller cranial volumes than African wildcats. That helps estimate brain size. It does not rank how intelligent a cat is. 〔R07〕',
        ),
        catNote: bi('猫咪统治技术 · 生存外包', 'How cats train us · Room and board'),
      },
      blink: {
        title: bi('猫咪的慢眨眼是什么意思？', 'What does a cat’s slow blink mean?'),
        observation: bi(
          '你对我慢眨一下，我更常把眼睛眯起来。一项实验里，主人这样做时，猫眯眼的概率更大。另一项实验发现，陌生人先慢眨，猫也更愿意靠近对方伸出的手。〔R08〕',
          'Slow-blink at me, and I am more likely to narrow my eyes. In one experiment, cats did that more often when their owner slow-blinked. Another found that if a stranger slow-blinked first, cats were more willing to approach the stranger’s outstretched hand. 〔R08〕',
        ),
      },
      flip: {
        title: bi('猫真的“养不熟”吗？', 'Do cats get attached to us?'),
        observation: bi(
          '有人让照护者离开一会儿再回来，看猫会不会主动靠近，又怎样重新去探索屋子。结果是，猫也能和照护者建立依恋，只是亲密的样子跟狗不太一样。我偶尔没跑来迎接你，也不等于我不在乎。〔R10〕',
          'Researchers had a caregiver leave briefly and then return, and watched whether the cat sought contact and how it settled back into exploring. Cats can form attachments to their caregivers, though they show closeness in their own way. If I do not always run to greet you, that does not mean I do not care. 〔R10〕',
        ),
      },
      folklore: {
        title: bi('一只黑猫走过，算好运还是坏运？', 'A black cat crosses your path. Good luck or bad?'),
        observation: bi('刚才变的是讲故事的人。我只是从门口走过去。', 'Only the storyteller changed. I just walked past the door.'),
      },
      network: {
        title: bi('楼下这只猫，谁说了算？', 'Who gets a say about the cat downstairs?'),
        observation: bi(
          '同一只猫，在家里是家庭成员，进了医院是患者，出现在社区公告里，又成了邻里共同面对的问题。谁能决定我在哪里吃饭、在哪里过夜？〔R11〕',
          'The same cat can be family at home, a patient at the vet’s and the subject of a notice in the hallway. Who decides where I eat and where I spend the night? 〔R11〕',
        ),
      },
    },
    skullRows: [
      {
        angle: bi('警觉对象', 'What draws attention'),
        wild: bi('附近的动物、猎物', 'Nearby animals and prey'),
        home: bi('门铃、访客、突然挪动的家具', 'Doorbells, visitors and furniture that’s moved'),
      },
      {
        angle: bi('捕猎', 'Hunting'),
        wild: bi('下一顿取决于捕猎结果', 'The next meal depends on the hunt'),
        home: bi('饭点固定，仍可能追逐玩具', 'Meals arrive on time, and toys may still be worth chasing'),
      },
      {
        angle: bi('日常所需', 'Daily needs'),
        wild: bi('自行寻找食物和藏身处', 'Finds food and shelter'),
        home: bi('人提供食物、住所和医疗', 'People provide food, shelter and veterinary care'),
      },
      {
        angle: bi('与谁亲近', 'Social contact'),
        wild: bi('取决于对象与当时的环境', 'Depends on the other animal and the setting'),
        home: bi('也受个体性格与过往经验影响', 'Also shaped by temperament and past experience'),
      },
      {
        angle: bi('环境压力', 'Pressures'),
        wild: bi('天气、竞争、食物短缺', 'Weather, competition and scarce prey'),
        home: bi('拥挤、噪声、缺少可躲藏的地方', 'Crowding, noise and too few hiding places'),
      },
    ],
    skullFind: bi(
      '饭点固定，觅食方式自然会变。要解释颅腔容积的差异，还得有别的证据。',
      'Regular meals change how a cat gets its food. Explaining the difference in cranial volume takes other evidence.',
    ),
    flip: {
      ignore: {
        human: bi('它都不理我，是不是不喜欢我？', 'It hasn’t even looked at me. Does it like me at all?'),
        confession: bi('家里这么多房间，我挑了你这间。', 'Of all the rooms in the house, I picked yours.'),
        hint: bi('门开着的时候，它喜欢在哪儿待着？', 'When the door is open, where does it choose to stay?'),
      },
      food: {
        human: bi('它喜欢的其实是猫粮吧？', 'Is it just here for the food?'),
        confession: bi('都吃完了。你裤脚上的猫毛是刚蹭的。', 'Dinner’s long gone. The fur on your trousers is fresh.'),
        hint: bi('饭点之外，它会不会也走过来，蹭一蹭，再坐一会儿？', 'Between meals, does it come over, rub against you or settle nearby?'),
      },
      obey: {
        human: bi('叫它半天，怎么没反应？', 'How many times do I have to call?'),
        confession: bi('听见了。窗外那只鸟还没走。', 'I heard you. The bird’s still there.'),
        hint: bi(
          '它的耳朵有没有转向你？注意到声音和愿意走过来，是两件事。',
          'Did an ear turn your way? Hearing you and choosing to come over are two different things.',
        ),
      },
    },
    folklore: {
      europe: {
        place: bi('中世纪欧洲 · 宗教叙事', 'Medieval Europe · Religious accounts'),
        photo: './folk/europe.jpg',
        record: bi('黑猫照片记录', 'Photographic record of a black cat'),
        body: bi(
          '中世纪的人让我在粮仓、住宅和修道院里抓老鼠，也让我待在他们身边。可我夜里才出来，眼睛发亮，又不总听话，他们就开始编故事。后来有人把黑猫跟异端、巫术和坏运气绑在一起。到了中世纪晚期和近代早期，猫还成了女巫传说里的常客。〔R13〕',
          'In medieval Europe, people kept me in granaries, homes and monasteries to hunt. I also lived beside them. My night habits, bright eyes and independence fed stories of unseen powers.\n\nLater, some religious views and folk superstitions tied black cats to heresy, witchcraft and misfortune. By the late Middle Ages and the early modern period, the cat was a regular figure in tales of witches. 〔R13〕',
        ),
      },
      cambridge: {
        place: bi('英格兰剑桥郡 · 地方民俗', 'Cambridgeshire, England · Local folklore'),
        photo: './folk/cambridge.jpg',
        record: bi('卢特雷尔诗篇抄本细部 · 约 1325–1335 年', 'Detail from the Luttrell Psalter, c. 1325–1335'),
        body: bi(
          '剑桥郡流传过另一种说法：黑猫从你面前走过，是好兆头。我走同一条路，换个地方，故事就反过来了。〔R14〕',
          'Cambridgeshire had another saying: a black cat crossing in front of you was a good omen. I walk the same path, and in another place the story flips. 〔R14〕',
        ),
      },
    },
    city: {
      owner: {
        label: bi('铲屎官', 'The cat’s human'),
        rel: bi('资源／照护', 'Resources / Care'),
        text: bi(
          '谁买猫粮、铲猫砂、半夜开门？通常是那个在病历上被登记为“主人”的人。',
          'Who buys the food, scoops the litter and opens the door at midnight? Usually the person listed as “owner” at the vet’s.',
        ),
      },
      vet: {
        label: bi('宠物医院', 'Veterinary clinic'),
        rel: bi('照护', 'Care'),
        text: bi(
          '一到诊室，猫就有了体重记录、病历和下次复诊的日期。照护也从家里延伸到了医院。',
          'At the clinic, the cat gets weighed, its medical history goes on file and someone books the next visit. Its care now reaches beyond the home.',
        ),
      },
      brand: {
        label: bi('猫粮品牌', 'Cat food brands'),
        rel: bi('资源', 'Resources'),
        text: bi(
          '货架按年龄和饮食需要分区，主人们往往需要根据自家猫咪的饮食习惯购买猫粮。',
          'Shelves are sorted by age and dietary need. Owners often choose food to suit their own cat’s eating habits.',
        ),
      },
      community: {
        label: bi('社区', 'Neighbours'),
        rel: bi('规则', 'Rules'),
        text: bi(
          '一个纸箱能给猫挡风，也可能堵住邻居放婴儿车的地方。怎么挪、谁来收拾，都要有人商量。',
          'A box can shelter a cat from the wind. It might also be where a neighbour parks a pushchair. Someone has to work out where it goes and who cleans up.',
        ),
      },
      rescue: {
        label: bi('救助组织', 'Rescue groups'),
        rel: bi('照护', 'Care'),
        text: bi(
          '把猫带离危险只是第一步。往后的就诊、临时寄养和领养，都需要人手和地方。',
          'Getting a cat out of danger is a first step. Vet visits, foster care and adoption all take people, time and space.',
        ),
      },
      social: {
        label: bi('社交媒体', 'Social media'),
        rel: bi('注意力', 'Attention'),
        text: bi(
          '镜头拍摄并记录猫咪，但是账号是由人经营的。〔R12〕',
          'The camera films and records the cat, but a person runs the account. 〔R12〕',
        ),
      },
      cafe: {
        label: bi('猫咖', 'Cat cafés'),
        rel: bi('资源／规则', 'Resources / Rules'),
        text: bi(
          '客人花钱来见猫。但如果猫咪也想独处时，店里有没有一扇只有它能过去的小门？',
          'Customers pay to meet the cats. When a cat wants time alone, is there a door only it can fit through?',
        ),
      },
      city: {
        label: bi('城市管理', 'City authorities'),
        rel: bi('规则', 'Rules'),
        text: bi(
          '公共空间里的猫，同时牵涉动物福利、卫生、居民生活和野生动物保护。各地作决定时要面对的条件并不相同。',
          'Cats in shared spaces raise questions about animal welfare, sanitation, residents’ needs and wildlife. Local conditions shape how those decisions are made.',
        ),
      },
    },
    bowl: {
      dinner: bi('傍晚，有人把饭送到楼梯口。', 'In the evening, someone leaves a bowl of food by the stairs.'),
      hall: bi('邻居推车回来，得先弯腰把碗挪开。', 'A neighbour comes home with a pushchair and has to bend down to move the bowl.'),
      deal: bi(
        '喂猫的人、邻居和救助志愿者商量了一个新位置，也约好了饭后谁来收碗。',
        'The feeder, the neighbour and a rescue volunteer agree on another spot and on who will clear the bowl away.',
      ),
    },
    netTitle: bi('城市猫关系图', 'A cat’s city connections'),
    netCenter: bi('猫', 'Cat'),
    netHint: bi('点一个名字，看看谁管哪件事。', 'Pick a name to see who does what.'),
    netCase: bi('邻里协商 · 虚构案例', 'A neighbourhood discussion · Imagined case'),
    netEnd: bi('如果图上只画猫和食盆，你会漏掉谁？', 'If the map showed only the cat and its bowl, who would be missing?'),
  },

  quiz: {
    /** 场景里，画面变化和回执中间的间隔 */
    sceneJoin: bi(' · ', ' · '),
    /** 得分最高的那一幕，把选项和回执接成一句证据 */
    evidenceJoin: bi('。', '. '),
    intro: bi(
      '假设这只猫来你家住一天。下面五件事，都由你决定。至少表格上是这么写的。',
      'A cat is staying at your place for the day. You get to make all five decisions. It says so right here on the form.',
    ),
    progress: bi('第 {n} 幕，共 5 幕', 'Scene {n} of 5'),
    needChoice: bi('先选一个你会做的动作。', 'Choose what you’d do first.'),
    q1: {
      time: '07:10',
      scene: bi(
        '闹钟响了。猫睡在你今天要穿的毛衣上，身下只露出一截袖口。',
        'The alarm goes off. You can see one cuff of the jumper you were going to wear. The rest is under the cat.',
      ),
      q1a: {
        action: bi('拿旁边那件。', 'Wear the one next to it.'),
        receipt: bi('今天穿什么，猫替你排除了一个选项。', 'The cat has narrowed down your outfit choices by one.'),
      },
      q1b: {
        action: bi('把毛衣轻轻抽出来。', 'Gently ease the jumper out.'),
        receipt: bi('你穿上毛衣。猫换了个姿势，接着睡。', 'You get dressed. The cat rolls over and goes back to sleep.'),
      },
      q1c: {
        action: bi('拍张照问朋友怎么办，等它睡醒。', 'Text a friend for advice and wait for the cat to wake up.'),
        receipt: bi('朋友回了三个爱心。毛衣还在原地。', 'Your friend sends three hearts. The jumper hasn’t moved.'),
      },
    },
    q2: {
      time: '10:35',
      scene: bi(
        '视频会议快开始了。你刚调好镜头，猫坐进了画面正中央。',
        'Your video call is about to start. You’ve just lined up the shot when the cat sits right in the middle of it.',
      ),
      q2a: {
        action: bi('把镜头转回自己。', 'Point the camera back at yourself.'),
        receipt: bi('同事看见了你，还有半截尾巴。', 'Your colleagues can see you and half a tail.'),
      },
      q2b: {
        action: bi('给它留半个画面。', 'Give the cat half the frame.'),
        receipt: bi('今天多了一位旁听。', 'The meeting has an extra observer.'),
      },
      q2c: {
        action: bi('给大家介绍一下今天的主持。', 'Introduce the cat as today’s chair.'),
        receipt: bi('主持人舔了舔前爪。会议开始。', 'The chair licks a paw. The meeting begins.'),
      },
    },
    q3: {
      time: '14:20',
      scene: bi(
        '快递刚拆完，猫就进了纸箱。你原本打算今天把箱子送去回收。',
        'You’ve barely unpacked the delivery before the cat climbs into the box. You were going to put it out for recycling today.',
      ),
      q3a: {
        action: bi('剪扇小窗，挂上门牌。', 'Cut a window and put up a nameplate.'),
        receipt: bi('客厅里多了一户。', 'Your living room now has a second address.'),
      },
      q3b: {
        action: bi('等它出来，把纸箱收走。', 'Wait for the cat to get out, then recycle the box.'),
        receipt: bi('猫去喝水了。纸箱赶上了回收。', 'The cat goes for a drink. The box makes it to recycling.'),
      },
      q3c: {
        action: bi('留一天，明天再收。', 'Leave it there until tomorrow.'),
        receipt: bi('纸箱获准短租一晚。', 'The box has a tenant for one night.'),
      },
    },
    q4: {
      time: '18:40',
      scene: bi(
        '你上网挑杯子。结账前，旁边跳出来一只画着猫脸的小浅碟。',
        'You’re shopping for a mug. Just before checkout, you spot a little saucer with a cat’s face on it.',
      ),
      q4a: {
        action: bi('先把浅碟放进收藏夹。', 'Save the saucer for later.'),
        receipt: bi('今天没买。下次已经能找到了。', 'You haven’t bought it. You know where to find it, though.'),
      },
      q4b: {
        action: bi('买浅碟，杯子下次再说。', 'Buy the saucer. The mug can wait.'),
        receipt: bi('你还是没有新杯子。猫有新碟子了。', 'You still need a mug. The cat has a new dish.'),
      },
      q4c: {
        action: bi('结算自己的杯子。', 'Check out with the mug.'),
        receipt: bi('这回买的东西，你自己用得上。', 'This parcel is actually for you.'),
      },
    },
    q5: {
      time: '23:15',
      scene: bi(
        '你正给朋友回消息。房间另一头，那只猫看着你，慢慢眨了一下眼。',
        'You’re replying to a friend. Across the room, the cat looks at you and slowly blinks.',
      ),
      q5a: {
        action: bi('回眨一下，接着打字。', 'Blink back and keep typing.'),
        receipt: bi('你们打了个招呼。消息也发出去了。', 'A greeting exchanged, a message sent.'),
      },
      q5b: {
        action: bi('把这一下写进猫咪日记。', 'Put the blink in the cat diary.'),
        receipt: bi('它动了一下眼皮。你写了三行。', 'One blink from the cat. Three lines from you.'),
      },
      q5c: {
        action: bi('看它一眼，先把消息发完。', 'Glance over and finish the message.'),
        receipt: bi('朋友收到回复时，猫还在原地。', 'Your friend gets a reply. The cat’s still there.'),
      },
    },
    levels: {
      l1: {
        name: bi('自由人类', 'Independent Human'),
        body: bi(
          '想穿的毛衣照穿，该发的消息照发。猫已经注意到你了，暂时还没想好从哪儿下手。',
          'You still get dressed and send your messages on your own terms. The cat has noticed you. It’s considering where to start.',
        ),
      },
      l2: {
        name: bi('潜在铲屎官', 'Cat Person in the Making'),
        body: bi('你说只是顺便看看。回过神来，已经蹲下了。', 'You said you were only stopping for a look. Somehow you’ve ended up crouching at cat level.'),
      },
      l3: {
        name: bi('正式猫奴', 'Official Cat Staff'),
        body: bi(
          '你的一天还是你安排的，只是做决定的时候，已经习惯给猫留一票。',
          'You still plan your own day. You’ve just got into the habit of giving the cat a vote.',
        ),
      },
      l4: {
        name: bi('高级供奉者', 'Keeper of the Good Bowls'),
        body: bi(
          '以前你问“它喜欢我吗？”现在你端详着刚摆好的碟子，想的是“放这儿它顺手吗？”',
          'You used to wonder whether the cat liked you. Now you’re standing over a freshly placed dish, wondering whether the angle suits it.',
        ),
      },
      l5: {
        name: bi('猫咪帝国荣誉公民', 'Honorary Citizen of the Feline Empire'),
        body: bi(
          '客人想坐下，你先说：“那把椅子是它的。”猫甚至没来上班，你已经把事情办妥了。',
          'A guest goes to sit down and you say, “That’s the cat’s chair.” The cat hasn’t even clocked in. You’ve handled everything.',
        ),
      },
    },
  },

  sources: {
    R01: {
      title: bi('塞浦路斯早期人猫关系的墓葬证据（2004）', 'Early evidence of cat taming in Cyprus (2004)'),
      author: bi('Vigne 等', 'Vigne et al.'),
      year: '2004',
      use: bi('塞浦路斯早期人猫关系。', 'Early human–cat relations in Cyprus.'),
    },
    R02: {
      title: bi('大都会艺术博物馆 · 古埃及猫形小像', 'The Metropolitan Museum of Art · Statuette of a cat'),
      author: same('The Metropolitan Museum of Art'),
      use: bi('猫形供像年代及文化背景。', 'The date and cultural setting of a feline votive figure.'),
    },
    R03: {
      title: bi('古基因组与家猫从北非向欧洲的传播（2025）', 'Ancient genomes and the spread of domestic cats from North Africa to Europe (2025)'),
      year: '2025',
      use: bi('欧洲扩散年代与推测来源。', 'The timing of the spread into Europe, and an inferred origin.'),
    },
    R04: {
      title: bi('北京大学生命科学学院 · 家猫何时来到中国？', 'Peking University School of Life Sciences · When did domestic cats reach China?'),
      author: bi('北京大学生命科学学院', 'Peking University School of Life Sciences'),
      use: bi('唐代陕西样本、毛色推测与豹猫的区别。', 'A Tang-dynasty Shaanxi sample, an inference about coat colour, and the distinction from leopard cats.'),
    },
    R05: {
      title: bi('索食呼噜里近似哭声的成分（2009）', 'The cry-like sound in a food-seeking purr (2009)'),
      author: bi('McComb 等', 'McComb et al.'),
      year: '2009',
      use: bi('索食呼噜的感知实验。', 'A perception experiment on food-seeking purrs.'),
    },
    R06: {
      title: bi('家猫呼噜声的声学测量（1991）', 'Acoustic measurements of the domestic cat’s purr (1991)'),
      author: bi('Frazer Sissom 等', 'Frazer Sissom et al.'),
      year: '1991',
      use: bi('咕噜频率实测。', 'Measured purr frequencies.'),
    },
    R07: {
      title: bi('家猫、野猫与杂交个体的颅腔容积比较（2022）', 'Cranial volume in domestic cats, wildcats and their hybrids (2022)'),
      year: '2022',
      use: bi('家猫和野猫颅腔容积比较。', 'A comparison of cranial volume in domestic cats and wildcats.'),
    },
    R08: {
      title: bi('猫与人互动时的慢眨眼实验（2020）', 'Slow-blink experiments in cat–human communication (2020)'),
      author: bi('Humphrey 等', 'Humphrey et al.'),
      year: '2020',
      use: bi('慢眨眼实验。', 'Slow-blink experiments.'),
    },
    R09: {
      title: bi('幼态面部特征、可爱感与儿童的视觉注意（2014）', 'Infant-like facial features, cuteness and children’s visual attention (2014)'),
      author: bi('Borgi 等', 'Borgi et al.'),
      year: '2014',
      use: bi('幼态面孔、儿童可爱感判断与视觉注意。', 'Infant-like faces, children’s cuteness judgments, and visual attention.'),
    },
    R10: {
      title: bi('家猫与照护者之间的依恋（2019）', 'Attachment bonds between cats and their caregivers (2019)'),
      author: bi('Vitale 等', 'Vitale et al.'),
      year: '2019',
      use: bi('家猫与照料者的依恋。', 'Attachment between domestic cats and their caregivers.'),
    },
    R11: {
      title: bi('自由活动猫的管理与人的行为（2019）', 'Human behaviour and the management of free-roaming cats (2019)'),
      year: '2019',
      use: bi('社区猫议题中的利益相关者。', 'Stakeholders in questions about community cats.'),
    },
    R12: {
      title: bi('印第安纳大学 · 人为什么爱看猫视频？', 'Indiana University · Why do people watch cat videos online?'),
      author: same('Indiana University'),
      use: bi('网络猫影像与观看行为。', 'Cat videos online, and the act of watching them.'),
    },
    R13: {
      title: bi('洛杉矶县自然历史博物馆 · 黑猫传说', 'Natural History Museum of Los Angeles County · Black cat folklore'),
      author: same('Natural History Museum of Los Angeles County'),
      use: bi('欧洲部分黑猫传说。', 'Some European stories about black cats.'),
    },
    R14: {
      title: bi('剑桥博物馆 · 剑桥郡的黑猫民俗', 'Museum of Cambridge · Black cats in Cambridgeshire folklore'),
      author: same('Museum of Cambridge'),
      use: bi('地方好运说法。', 'A local account of good luck.'),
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
    menu: bi('目录', 'Contents'),
    closeMenu: bi('收起目录', 'Close contents'),
    openMenu: bi('打开目录', 'Open contents'),
    menuDialog: bi('章节目录', 'Contents'),
    links: [
      { href: '#history', label: bi('猫史纪', 'A History of Cats') },
      { href: '#archive', label: bi('科学解码', 'The Cat Lab') },
      { href: '#experiment', label: bi('互动实验', 'The Experiment') },
    ] as { href: string; label: Bi }[],

    heroLabel: bi('首屏', 'Opening'),
    entriesLabel: bi('章节目录', 'Contents'),
    manifestosLabel: bi('卷首观察卡', 'Opening field notes'),
    notesLabel: bi('观察记录', 'Field notes'),

    historyLabel: bi('01 猫史纪', '01 A History of Cats'),
    historyTitle: bi('猫史纪', 'A History of Cats'),
    catNote: bi('猫咪的批注', 'A note from the cat'),
    legendLabel: bi('图例', 'Legend'),
    findspot: bi('发现地', 'Findspot'),
    area: bi('大致区域', 'Approximate area'),
    inferred: bi('推测的扩散方向', 'Likely direction of dispersal'),
    schematic: bi('当代场景示意', 'Present-day illustration'),

    archiveLabel: bi('02 科学解码', '02 The Cat Lab'),
    archiveTitle: bi('科学解码 · 猫咪研究所', 'The Cat Lab'),
    archiveIndex: bi('选一只猫来听', 'Pick a cat to hear'),
    fieldNotes: bi('它接着说', 'The cat goes on'),
    talkPick: bi('点一只猫，听它讲这一门。', 'Pick a cat and hear its subject.'),
    talkAsk: bi('再问我一件', 'Ask me another'),
    purrListen: bi('猫咪的呼噜声（点击播放）', 'A cat’s purr (click to play)'),
    purrPlayFail: bi('这段呼噜暂时无法播放。', 'This purr cannot be played right now.'),
    talkCats: {
      calico: bi('三花', 'Calico'),
      fluff: bi('绒毛', 'Fluff'),
      snow: bi('白猫', 'Snow'),
      slate: bi('灰猫', 'Slate'),
    },
    sources: bi('资料来源', 'Sources'),
    openFile: bi('展开档案', 'Open file'),
    closeFile: bi('收起档案', 'Close file'),
    purrIdle: bi('合成呼噜声 · 波形示意', 'Synthesised purr · Illustrative waveform'),
    purrSynth: bi('合成呼噜声 · 波形示意', 'Synthesised purr · Illustrative waveform'),
    purrUnavailable: bi('声音暂时无法播放。仍可查看波形。', 'Audio is unavailable. You can still view the waveform.'),
    listenPurr: bi('试听呼噜声 · 6 秒', 'Play the purr · 6 sec'),
    listenAgain: bi('再听一次', 'Listen again'),
    waveOnly: bi('只看波形', 'Watch without sound'),
    stop: bi('停止', 'Stop'),
    purrAsk: bi(
      '闭上眼听，你想到的是一只快睡着的猫，还是一只等开饭的猫？',
      'Close your eyes. Do you picture a cat drifting off, or one waiting for dinner?',
    ),
    skullWild: bi('非洲野猫 · Felis lybica', 'African wildcat · Felis lybica'),
    skullHome: bi('家猫 · Felis catus', 'Domestic cat · Felis catus'),
    skullLifeTitle: bi('如果晚饭有人准备', 'When somebody else makes dinner'),
    skullLifeNote: bi('两种生活环境的例子。个体经历各有不同。', 'Two examples of living conditions. Individual experience varies.'),
    skullAngle: bi('', ''),
    skullWildCol: bi('自行觅食的野猫', 'A wildcat that hunts for food'),
    skullHomeCol: bi('有固定照料的室内家猫', 'An indoor cat with regular care'),
    skullSection: bi('现生物种比较 · 头骨轮廓示意', 'Comparison of living species · Schematic skull outlines'),
    skullOutline: bi('现生物种比较 · 头骨轮廓示意', 'Comparison of living species · Schematic skull outlines'),
    skullCavity: bi('颅腔', 'Cranial cavity'),
    skullMeasure: bi('测量', 'See how it was measured'),
    skullLife: bi('看看它们的一天', 'Compare daily life'),
    eyesOpen: bi('睁眼', 'Eyes open'),
    eyesHalf: bi('眼睛半闭', 'Eyes half-closed'),
    slowBlink: bi('向它慢眨眼一次', 'Give the cat a slow blink'),
    blinkBack: bi('它也慢慢眨了一下。', 'One slow blink back.'),
    blinkDemo: bi('慢眨眼 · 互动演示', 'The slow blink · Interactive demonstration'),
    flipHuman: bi('人的猜想', 'The human’s guess'),
    flipCat: bi('猫方口供（拟人）', 'The cat’s side (imagined)'),
    flipHint: bi('可以留意', 'What to watch for'),
    flipToCat: bi('翻过来看看', 'Turn the card over'),
    flipToHuman: bi('翻回正面', 'Turn it back'),
    folkScene: bi('照片记录', 'A photographic record'),
    folkSwap: bi('换一份地方记录', 'Read the other account'),
    netResources: bi('资源', 'Resources'),
    netCare: bi('照护', 'Care'),
    netRules: bi('规则', 'Rules'),
    netAttention: bi('注意力', 'Attention'),
    netTagNote: bi('点一个名字，看看谁管哪件事。', 'Pick a name to see who does what.'),
    netTrack: bi('追踪楼下的一只食盆', 'Follow a food bowl downstairs'),
    netNext: bi('下一步', 'Next step'),
    netReset: bi('从头再看', 'Start again'),

    experimentLabel: bi('03 互动实验', '03 The Experiment'),
    experimentTitle: bi('测测你的猫奴等级', 'How well has your cat trained you?'),
    openFirst: bi('打开第一份笔录', 'Open the first entry'),
    prevScene: bi('上一幕', 'Previous scene'),
    fileNote: bi('收好笔录，继续', 'File this and continue'),
    collectRecord: bi('领取观察记录', 'Get my field report'),
    observationRecord: bi('人类观察记录', 'Field Report on a Human'),
    levelLabel: bi('等级 {level}', 'Level {level}'),
    indexLabel: bi('猫咪支配指数', 'Feline Influence Score'),
    evidenceLabel: bi('现场证据', 'From the field notes'),
    recorder: bi('记录员：那只一直看着你的猫', 'Filed by the cat who’s been watching you'),
    amusement: bi('本记录仅供娱乐。', 'A field report, just for fun.'),
    shareTitle: bi('我的猫咪人类观察记录', 'My Feline Field Report'),
    shareText: bi('我的档案写着「{title}」。轮到你了。', 'The cat filed me under “{title}”. Your turn.'),
    makingCard: bi('正在生成观察卡…', 'Preparing your field report…'),
    saveCard: bi('保存观察卡', 'Save my field report'),
    flipCard: bi('点击卡片翻面', 'Tap the card to flip it'),
    cardFront: bi('观察卡正面', 'Front of the field card'),
    cardBack: bi('观察卡背面', 'Back of the field card'),
    share: bi('分享', 'Share'),
    copyLink: bi('复制测试链接', 'Copy quiz link'),
    retryQuiz: bi('再测一次', 'Take it again'),
    cardFailed: bi(
      '图片暂时没生成。可以再试一次，或直接截取这张记录。',
      'The image couldn’t be created. Try again, or take a screenshot of your report.',
    ),
    retry: bi('再试一次', 'Try again'),
    copied: bi('测试链接已复制。', 'Quiz link copied.'),
    copyManual: bi('选中下方链接，手动复制。', 'Select the link below and copy it.'),
    cardAlt: bi('观察卡预览', 'Field report preview'),
    holdSave: bi('长按图片，保存观察卡。', 'Press and hold the image to save your report.'),
    rightClickSave: bi('右键点击图片即可保存。', 'Right-click the image to save it.'),
    downloadImage: bi('下载图片', 'Download image'),
    downloadStarted: bi('已开始下载。', 'Download started.'),
    shareUnavailable: bi(
      '可以保存这张卡，也可以把测试链接发给朋友。',
      'Save the card or send a friend the quiz link.',
    ),
    closePreview: bi('关闭预览', 'Close preview'),
    previewTitle: bi('观察卡预览', 'Field report preview'),

    sourcesLabel: bi('资料与署名', 'Sources and credits'),
    sourcesTitle: bi('资料与署名', 'Sources and credits'),
    sourcesLead: bi(
      '年代、标本和实验结果，都可以在这里查到出处。页边那些批注归猫负责。',
      'Here’s where the dates, specimens and studies come from. The cat takes responsibility for the marginal notes.',
    ),
    researchGroup: bi('研究与馆藏', 'Research and collections'),
    designGroup: bi('设计与技术参考', 'Design and technical references'),
    readSource: bi('阅读原文', 'Read source'),
    viewLicence: bi('查看许可', 'View licence'),
    designCredit: bi(
      '滚动叙事参考：Victor Costa 的 Sleep Well Creatives。',
      'Scroll narrative reference: Sleep Well Creatives by Victor Costa.',
    ),
    eyeCredit: bi(
      '猫眼交互参考：Dominik Scholz 的 Open Bot Avatar。',
      'Eye interaction reference: Open Bot Avatar by Dominik Scholz.',
    ),
    mapCredit: bi(
      '猫史纪地图底图：Natural Earth。',
      'History map basemap: Natural Earth.',
    ),
    purrCredit: bi(
      '呼噜录音：Mysid，《Purring cat》，公有领域，来自 Wikimedia Commons。',
      'Purr recording: Mysid, “Purring cat”, public domain, via Wikimedia Commons.',
    ),
    folkCredit: bi(
      '神秘学场景图像：X737257，《Black cat looking down from a white wall》，CC BY-SA 4.0；卢特雷尔诗篇猫细部，约 1325–1335 年，公有领域，来自 Wikimedia Commons。',
      'Occult-scene images: X737257, “Black cat looking down from a white wall”, CC BY-SA 4.0; cat detail from the Luttrell Psalter, c. 1325–1335, public domain, via Wikimedia Commons.',
    ),
    photoCredit: bi(
      '卷首观察卡照片来自 Wikimedia Commons：ksphotofive，《A seemingly innocent kitten》，CC0；Albert Jankowski，《Animals 001》，公有领域；Rosendahl，《Cute kitten》，公有领域；Kiwiev，《Green-eyed white cat looking at camera》，CC0；gayulo，《Grey Domestic Cat》，CC0；Khamaileon，《Sleeping cat》，公有领域；AdinaVoicu，《Tabby cat with blue eyes》，CC0；epSos.de，《Cute Cat Sleeping with Kitten》，CC BY 2.0；Chi King，《Cute cat》，CC BY 3.0；Syed Ali，《Siamese Kitten, Cute Kitty》，CC BY 2.0；Trish Hamme，《My “Cute as a Kitten” Look》，CC BY 2.0。',
      'Opening-card photos via Wikimedia Commons: ksphotofive, “A seemingly innocent kitten”, CC0; Albert Jankowski, “Animals 001”, public domain; Rosendahl, “Cute kitten”, public domain; Kiwiev, “Green-eyed white cat looking at camera”, CC0; gayulo, “Grey Domestic Cat”, CC0; Khamaileon, “Sleeping cat”, public domain; AdinaVoicu, “Tabby cat with blue eyes”, CC0; epSos.de, “Cute Cat Sleeping with Kitten”, CC BY 2.0; Chi King, “Cute cat”, CC BY 3.0; Syed Ali, “Siamese Kitten, Cute Kitty”, CC BY 2.0; Trish Hamme, “My ‘Cute as a Kitten’ Look”, CC BY 2.0.',
    ),
    backTop: bi('回到顶部', 'Back to top'),
    backFile: bi('返回刚才的档案', 'Back to the file'),
    backHome: bi('回到首页', 'Back to the opening'),
    backHistory: bi('回到猫史纪', 'Back to A History of Cats'),
    backArchive: bi('回到科学解码', 'Back to The Cat Lab'),
    backExperiment: bi('回到互动实验', 'Back to The Experiment'),
    credit: bi(
      '本站使用了 Dominik Scholz 的 Open Bot Avatar 代码，按 MIT 许可提供。',
      'This site uses code from Dominik Scholz’s Open Bot Avatar, available under the MIT License.',
    ),
    catLabel: bi('和猫对视', 'Meet the cat’s gaze'),
    sourceRef: bi('查看出处', 'View source'),
  },
}

export const ui = copy.ui
