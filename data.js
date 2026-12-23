/*
 * 文脉商声 · 本地结构化资料库
 * 所有教学语料、交叉关系、来源元数据均内嵌，不依赖远程接口。
 * 资料核验日期：2026-12-21
 */
window.LIBRARY_DATA = {
  meta: {
    name: '文脉商声',
    kicker: '语文 × 电商 · 跨学科教学语料库',
    edition: '离线典藏版 1.0',
    verifiedAt: '2026-12-21',
    statement: '以古典诗学为根，以当代电商语境为场，以可追溯资料与可迁移思维为桥。'
  },

  sections: [
    {
      id: 'poetics',
      order: '01',
      label: '诗学原典',
      en: 'POETICS',
      icon: '卷',
      color: '#176b5b',
      soft: '#dcefe7',
      description: '从历代诗话、诗品与文论中提炼审美判断，建立表达与批评的源头坐标。',
      promise: '读出标准 · 建立眼光'
    },
    {
      id: 'rhetoric',
      order: '02',
      label: '修辞技法',
      en: 'RHETORIC',
      icon: '辞',
      color: '#9b6b22',
      soft: '#f6ead1',
      description: '把比喻、通感、留白、对偶等技法放回使用场景，理解其功能与边界。',
      promise: '看见形式 · 理解效果'
    },
    {
      id: 'scene',
      order: '03',
      label: '电商场景',
      en: 'SCENARIOS',
      icon: '场',
      color: '#bd5a43',
      soft: '#f7e2da',
      description: '覆盖详情页、短视频、直播、种草、客服、助农、非遗与国货出海等语境。',
      promise: '进入真实 · 明确读者'
    },
    {
      id: 'thinking',
      order: '04',
      label: '思辨训练',
      en: 'THINKING',
      icon: '辨',
      color: '#3c648d',
      soft: '#dfeaf5',
      description: '练习事实与观点、因果链、证据分级、让步反驳、定义边界和伦理判断。',
      promise: '推进一步 · 说清理由'
    },
    {
      id: 'writing',
      order: '05',
      label: '写作工坊',
      en: 'WRITING',
      icon: '写',
      color: '#73558a',
      soft: '#ebe2f2',
      description: '把原典、修辞、场景与思维重新装配成人物通讯、直播脚本、品牌故事与时评。',
      promise: '搭好结构 · 完成迁移'
    },
    {
      id: 'bridge',
      order: '06',
      label: '素养映射',
      en: 'BRIDGES',
      icon: '桥',
      color: '#336d70',
      soft: '#dcecee',
      description: '将语文核心素养与商业表达、数字媒介、数据意识、审美创意等能力相连。',
      promise: '看见能力 · 设计评价'
    }
  ],

  items: [
    /* ---------- 诗学原典 ---------- */
    {
      id: 'poetics-dufu',
      section: 'poetics',
      code: '原典 · 01',
      title: '杜甫《戏为六绝句》',
      subtitle: '以诗论诗 · 唐代',
      summary: '把批评写成诗：既不迷信古人与名家，也不轻率否定今人，主张在多师承中形成真正的判断。',
      quote: '别裁伪体亲风雅，转益多师是汝师。',
      quoteFrom: '《戏为六绝句·其六》',
      tags: ['继承创新', '批评方法', '风雅', '多师'],
      ecommerce: ['品牌迭代', '联名开发', '竞品分析'],
      body: [
        { label: '原典坐标', text: '组诗评骘庾信、初唐四杰等作家，以诗体展开文学批评，兼具锋芒与分寸。' },
        { label: '核心方法', text: '先辨真伪与价值，再广泛取法；“转益多师”不是拼贴，而是形成可解释的选择标准。' },
        { label: '电商转译', text: '品牌谈年轻化、联名或升级时，可借用“别裁—多师—成己”的三步逻辑，避免把跟风误作创新。' }
      ],
      principles: [
        '评价作品先给标准，再下判断。',
        '吸收多种经验，不等于取消自己的主线。',
        '批评要具体到文本、结构与效果。'
      ],
      prompt: '为一个准备焕新的地方品牌写 120 字策划说明：它向谁学习、舍弃什么、最终保留哪一种自我。',
      sourceIds: ['src-dufu'],
      links: [
        { id: 'poetics-wenxin', label: '《文心雕龙·通变》', relation: '共同回答继承与创新' },
        { id: 'rhetoric-allusion', label: '用典与互文', relation: '把传统转化为当下表达' },
        { id: 'thinking-multi', label: '多主体视角', relation: '避免单一立场' }
      ]
    },
    {
      id: 'poetics-yuanhaowen',
      section: 'poetics',
      code: '原典 · 02',
      title: '元好问《论诗三十首》',
      subtitle: '以诗存真 · 金代',
      summary: '以七绝评诗，推崇天然真淳、刚健有骨，反对雕琢模拟，为内容评价提供了“真、淳、劲”的尺度。',
      quote: '一语天然万古新，豪华落尽见真淳。',
      quoteFrom: '《论诗三十首·其四》',
      tags: ['真淳', '天然', '批评诗', '去雕饰'],
      ecommerce: ['真实种草', '品牌叙事', '内容去伪饰'],
      body: [
        { label: '原典坐标', text: '组诗纵论汉魏至北宋诗风，既评作家，也辨诗史流变。' },
        { label: '核心方法', text: '“天然”并非不加工，而是让形式退到内容之后；“豪华落尽”强调的是有效信息而非装饰密度。' },
        { label: '电商转译', text: '种草内容若只剩空泛形容词，便失去“真淳”。可把产品体验拆成使用时刻、具体动作和可验证细节。' }
      ],
      principles: [
        '形容词之后必须有细节。',
        '真实不等于无结构的流水账。',
        '评价内容时追问：读者记住了什么事实？'
      ],
      prompt: '把“这款茶叶非常好喝”改写为 80 字种草片段，至少包含一个动作、一个感受和一个可核验细节。',
      sourceIds: ['src-yuanhaowen', 'src-cao-2010'],
      links: [
        { id: 'rhetoric-concise', label: '含蓄与炼字', relation: '减去无效修饰' },
        { id: 'writing-xhs', label: '小红书诗人笔记', relation: '把真淳转成可读经验' },
        { id: 'scene-xhs', label: '小红书图文', relation: '具体场景胜过空泛赞词' }
      ]
    },
    {
      id: 'poetics-canglang',
      section: 'poetics',
      code: '原典 · 03',
      title: '严羽《沧浪诗话》',
      subtitle: '妙悟与别材 · 南宋',
      summary: '以禅喻诗，强调“妙悟”“别材别趣”和“入神”，把诗歌从知识堆砌拉回真切感受与审美直觉。',
      quote: '诗者，吟咏情性也。',
      quoteFrom: '《沧浪诗话·诗辨》',
      tags: ['妙悟', '别材别趣', '情性', '入神'],
      ecommerce: ['用户洞察', '体验设计', '内容审美'],
      body: [
        { label: '原典坐标', text: '《诗辨》《诗体》《诗法》《诗评》《考证》构成系统诗论，以盛唐为宗。' },
        { label: '核心方法', text: '“妙悟”不是神秘灵感，而是长期涵泳之后对分寸、气象与意味的整体把握。' },
        { label: '电商转译', text: '详情页不是参数搬运。真正有效的表达要从用户处境出发，让功能、场景与情绪一次贯通。' }
      ],
      principles: [
        '先理解用户处境，再组织参数。',
        '好内容既要有信息，也要有分寸。',
        '审美判断来自反复比较，而非套模板。'
      ],
      prompt: '选择一件日用品，分别写“参数版”和“妙悟版”开头。后者不得堆砌形容词，须让读者看见使用时刻。',
      sourceIds: ['src-canglang', 'src-lynn-2000'],
      links: [
        { id: 'poetics-yuanhaowen', label: '《论诗三十首》', relation: '都以真情反对空饰' },
        { id: 'rhetoric-suggestion', label: '留白与言外之意', relation: '把意味交给读者完成' },
        { id: 'thinking-definition', label: '定义边界', relation: '先辨“是什么”，再谈“好不好”' }
      ]
    },
    {
      id: 'poetics-liuyi',
      section: 'poetics',
      code: '原典 · 04',
      title: '欧阳修《六一诗话》',
      subtitle: '随笔论诗 · 北宋',
      summary: '以闲谈笔法记录诗坛故事、炼字得失与作品品评，示范了“从具体一句看整体效果”的细读方式。',
      quote: '状难写之景，如在目前；含不尽之意，见于言外。',
      quoteFrom: '《六一诗话》引梅尧臣语',
      tags: ['诗话', '细读', '炼字', '言外之意'],
      ecommerce: ['卖点提炼', '标题打磨', '客服说明'],
      body: [
        { label: '原典坐标', text: '开宋代诗话随笔传统，材料短小，却常以一则轶事点出表达难点。' },
        { label: '核心方法', text: '把“如在目前”与“见于言外”并置：既要具体可感，也要保留余味。' },
        { label: '电商转译', text: '主图标题和详情页首屏尤其需要这一平衡：一句说清亮点，同时留下继续阅读的理由。' }
      ],
      principles: [
        '先问这句话让读者看见了什么。',
        '把最关键的动词和名词放在前景。',
        '说明越精确，越能减少售后误解。'
      ],
      prompt: '为一个保温杯主图写 3 条不超过 12 字的标题，分别突出“具体景物”“动作结果”“言外余味”。',
      sourceIds: ['src-liuyi'],
      links: [
        { id: 'rhetoric-concise', label: '含蓄与炼字', relation: '一句之工，关乎全篇' },
        { id: 'writing-detail', label: '商品说明与细节描写', relation: '把难写之景落在细节' },
        { id: 'thinking-source', label: '证据分层与来源核验', relation: '引语须回到原始上下文' }
      ]
    },
    {
      id: 'poetics-wenxin',
      section: 'poetics',
      code: '原典 · 05',
      title: '刘勰《文心雕龙》',
      subtitle: '文章枢纽 · 南朝梁',
      summary: '从构思、风格、修辞到批评，搭建完整的文章学系统；“神思”“风骨”“通变”“知音”至今仍是创作与评审的通用坐标。',
      quote: '操千曲而后晓声，观千剑而后识器。',
      quoteFrom: '《文心雕龙·知音》',
      tags: ['神思', '风骨', '通变', '知音'],
      ecommerce: ['内容策划', '品牌体系', '评审标准'],
      body: [
        { label: '原典坐标', text: '全书五十篇，讨论文体、创作心理、修辞方法、时代风格与鉴赏批评。' },
        { label: '核心方法', text: '“知音”难，难在评价者带着偏好入场；“操千曲、观千剑”提倡以大量比较形成专业判断。' },
        { label: '电商转译', text: '建立内容评审表时，应同时看用户是否读懂、事实是否可靠、表达是否有骨、形式是否适切。' }
      ],
      principles: [
        '先理解对象与文体，再选择形式。',
        '好内容有清楚骨架，也有可感气息。',
        '评审意见必须指出证据与修改方向。'
      ],
      prompt: '用“神思—风骨—通变—知音”四个词制作一张直播复盘清单，每项写一个可观察指标。',
      sourceIds: ['src-wenxin', 'src-luca-2010'],
      links: [
        { id: 'poetics-shipin', label: '钟嵘《诗品》', relation: '同为早期系统文艺批评' },
        { id: 'rhetoric-parallel', label: '对偶与排比', relation: '以结构生成气势' },
        { id: 'thinking-multi', label: '多主体视角', relation: '知音需跨越自我偏好' }
      ]
    },
    {
      id: 'poetics-shipin',
      section: 'poetics',
      code: '原典 · 06',
      title: '钟嵘《诗品》',
      subtitle: '滋味与直寻 · 南朝梁',
      summary: '以三品评汉魏至齐梁五言诗，强调“滋味”“直寻”和真情发露，是中国诗歌风格批评的重要源头。',
      quote: '使味之者无极，闻之者动心，是诗之至也。',
      quoteFrom: '《诗品序》',
      tags: ['滋味', '直寻', '品第', '五言诗'],
      ecommerce: ['体验描述', '品牌调性', '口碑品评'],
      body: [
        { label: '原典坐标', text: '《诗品》分上中下三品，品评一百余位诗人，以源流与风格辨析见长。' },
        { label: '核心方法', text: '“直寻”主张即目所见、即事所感，不靠典故与辞藻遮盖经验的稀薄。' },
        { label: '电商转译', text: '描述产品体验时，先把“入口、触感、声音、气味、余韵”写清，比抽象宣称“高级”更有效。' }
      ],
      principles: [
        '让感官细节承担评价。',
        '风格不是标签，是反复出现的选择。',
        '比较作品时同时说长处与局限。'
      ],
      prompt: '为“雨夜读书灯”写 60 字体验文案，至少调动视觉、听觉与触觉，不使用“高级”“氛围感”。',
      sourceIds: ['src-shipin', 'src-zhang-1996'],
      links: [
        { id: 'rhetoric-synesthesia', label: '通感', relation: '感官互通形成滋味' },
        { id: 'writing-feature', label: '人物通讯', relation: '人物细节应可感而非贴标签' },
        { id: 'scene-detail', label: '客服沟通与详情解释', relation: '把体验翻译成具体事实' }
      ]
    },
    {
      id: 'poetics-renjian',
      section: 'poetics',
      code: '原典 · 07',
      title: '王国维《人间词话》',
      subtitle: '境界说 · 清末民初',
      summary: '以“境界”为核心，区分造境与写境、有我之境与无我之境，并讨论“入乎其内”与“出乎其外”的观察位置。',
      quote: '入乎其内，故能写之；出乎其外，故能观之。',
      quoteFrom: '《人间词话》',
      tags: ['境界', '造境写境', '有我无我', '出入'],
      ecommerce: ['场景叙事', '品牌洞察', '用户体验'],
      body: [
        { label: '原典坐标', text: '《人间词话》以词为主要对象，兼融中西哲思，提出有影响力的境界论。' },
        { label: '核心方法', text: '“入乎其内”是获得真实体验，“出乎其外”是获得观察距离；二者缺一，表达不是失真便是无感。' },
        { label: '电商转译', text: '品牌故事不能只沉浸于自我表达，还要退后一步解释：这个故事与消费者的何种处境有关？' }
      ],
      principles: [
        '先进入体验，再描述体验。',
        '真情要经由结构被人理解。',
        '有“我”的感受，也要有“他者”的位置。'
      ],
      prompt: '为一家社区小书店写“造境版”和“写境版”各一则 80 字推文，对比想象与事实各自的力度。',
      sourceIds: ['src-renjian', 'src-yeh-2018'],
      links: [
        { id: 'poetics-zhuguangqian', label: '朱光潜《诗论》', relation: '从境界延伸到情趣与意象' },
        { id: 'rhetoric-suggestion', label: '留白与言外之意', relation: '让读者进入场景并补全意义' },
        { id: 'writing-brand', label: '品牌故事', relation: '在“入乎其内”与“出乎其外”之间立意' }
      ]
    },
    {
      id: 'poetics-bai',
      section: 'poetics',
      code: '原典 · 08',
      title: '白居易《与元九书》',
      subtitle: '为时为事 · 唐代',
      summary: '明确提出文章应回应时代与现实：“文章合为时而著，歌诗合为事而作”，把写作的有用性放在核心位置。',
      quote: '文章合为时而著，歌诗合为事而作。',
      quoteFrom: '《与元九书》',
      tags: ['讽谕', '现实关怀', '为时', '为事'],
      ecommerce: ['品牌责任', '助农传播', '公共议题'],
      body: [
        { label: '原典坐标', text: '白居易在给元稹的长信中回顾创作道路，阐明讽谕诗观与文学社会功能。' },
        { label: '核心方法', text: '“为时”“为事”要求写作者回答：此刻有什么真实问题？这段表达能为谁提供理解或行动？' },
        { label: '电商转译', text: '助农、环保或公益传播最怕只借议题做装饰，应交代真实困境、行动成本与可验证结果。' }
      ],
      principles: [
        '公共表达必须对应真实议题。',
        '不把弱势者仅当作煽情材料。',
        '承诺之后要有可核验的行动。'
      ],
      prompt: '为一次“旧衣循环”活动写 100 字导语，说明为何现在做、具体怎么做、参与者能核查什么。',
      sourceIds: ['src-bai'],
      links: [
        { id: 'scene-agri', label: '助农直播', relation: '让表达回应真实的产销问题' },
        { id: 'thinking-ethics', label: '价值冲突与伦理', relation: '追问传播行为对谁负责' },
        { id: 'writing-public', label: '公益倡议与活动文案', relation: '把议题转为可执行行动' }
      ]
    },
    {
      id: 'poetics-talk',
      section: 'poetics',
      code: '原典 · 09',
      title: '钱钟书《谈艺录》',
      subtitle: '打通比较 · 现代',
      summary: '在中外文学与古今诗论之间往返互证，以细密比较揭示风格、修辞与思想结构，示范“打通”的研究眼光。',
      quote: '唐诗多以丰神情韵擅长，宋诗多以筋骨思理见胜。',
      quoteFrom: '《谈艺录》',
      tags: ['比较诗学', '唐宋诗', '细读', '打通'],
      ecommerce: ['竞品比较', '内容风格矩阵', '品牌定位'],
      body: [
        { label: '原典坐标', text: '《谈艺录》以札记体展开，兼涉中国传统诗学、西方文论与哲学观念。' },
        { label: '核心方法', text: '比较不是为了排出唯一高低，而是发现不同系统各自解决的问题与代价。' },
        { label: '电商转译', text: '比较两个品牌或两种内容风格时，可建立“感受力—结构力—证据力”三维坐标，而非只比声量。' }
      ],
      principles: [
        '比较先统一维度。',
        '差异既可能意味着高下，也可能意味着适用场景不同。',
        '引用中西材料必须回到原义。'
      ],
      prompt: '选取两个同类产品的详情页，用“情境—结构—证据”三列做比较，最后给出各自最适合的人群。',
      sourceIds: ['src-qian'],
      links: [
        { id: 'thinking-definition', label: '定义边界', relation: '先统一概念再比较' },
        { id: 'writing-comparison', label: '对比评论', relation: '把差异写成判断而非站队' },
        { id: 'writing-brand', label: '品牌故事', relation: '在风格差异中找到定位' }
      ]
    },
    {
      id: 'poetics-zhuguangqian',
      section: 'poetics',
      code: '原典 · 10',
      title: '朱光潜《诗论》',
      subtitle: '情趣与意象 · 现代',
      summary: '从诗与散文、音乐、绘画的关系讨论诗的节奏、意象与情趣，主张情感须经意象化与形式化。',
      quote: '诗的境界是情趣与意象的融合。',
      quoteFrom: '《诗论》',
      tags: ['情趣', '意象', '节奏', '诗与乐'],
      ecommerce: ['视觉叙事', '图文节奏', '内容审美'],
      body: [
        { label: '原典坐标', text: '朱光潜以现代美学方法分析诗的起源、表现、节奏、声律与格律。' },
        { label: '核心方法', text: '抽象情绪不能自动成为诗；它需要一个可感意象，并在声音、停顿与排列中获得节奏。' },
        { label: '电商转译', text: '短视频与图文笔记同样需要“意象 + 节奏”：先给观众一个可记住的画面，再安排信息出现的快慢。' }
      ],
      principles: [
        '给情绪找到一个可见载体。',
        '分段、停顿和镜头长度都参与表意。',
        '图文不是互为重复，而是互为补充。'
      ],
      prompt: '把“想家了”改写成 5 个分镜：不出现“想念”二字，用意象与节奏传达情绪。',
      sourceIds: ['src-zhu'],
      links: [
        { id: 'poetics-renjian', label: '《人间词话》', relation: '情趣与意象共同构成境界' },
        { id: 'rhetoric-synesthesia', label: '通感', relation: '让感官与情绪彼此照亮' },
        { id: 'bridge-art', label: '视觉与跨媒介叙事', relation: '把节奏落实到画面组织' }
      ]
    },

    /* ---------- 修辞技法 ---------- */
    {
      id: 'rhetoric-metaphor',
      section: 'rhetoric',
      code: '技法 · 01',
      title: '比喻：把陌生变成可感',
      subtitle: '相似性 · 意象迁移',
      summary: '用熟悉经验解释陌生特征。有效比喻不仅“像”，还要让读者看见产品的新关系或新用途。',
      quote: '忽如一夜春风来，千树万树梨花开。',
      quoteFrom: '岑参《白雪歌送武判官归京》',
      tags: ['比喻', '意象', '相似性', '具象化'],
      ecommerce: ['详情页', '直播开场', '短视频'],
      body: [
        { label: '古典镜头', text: '以春日梨花写边塞急雪，视觉明丽，又与苦寒环境形成反差。' },
        { label: '结构公式', text: '本体 + 喻体 + 共同特征 + 预期效果；共同特征越具体，比喻越不容易空转。' },
        { label: '电商转译', text: '“像云朵一样轻”若无法验证，容易滑向夸张；可改成“单手拎起，通勤包不坠肩”，让比喻与证据同行。' }
      ],
      principles: [
        '比喻之后补一条可验证信息。',
        '避免用另一个抽象词解释抽象词。',
        '喻体要贴合目标用户的共同经验。'
      ],
      prompt: '为一个便携折叠椅写一句比喻文案，再补一句结构或重量证据，证明比喻并非夸大。',
      sourceIds: ['src-metaphor-practice'],
      links: [
        { id: 'scene-detail', label: '客服沟通与详情解释', relation: '把陌生机制说明白' },
        { id: 'writing-live', label: '直播脚本与语境改写', relation: '三秒内建立画面' },
        { id: 'thinking-source', label: '证据分层与来源核验', relation: '比喻不得越过事实边界' }
      ]
    },
    {
      id: 'rhetoric-personification',
      section: 'rhetoric',
      code: '技法 · 02',
      title: '比拟：让万物拥有动作',
      subtitle: '移情 · 生命感',
      summary: '把物当人写，或把人当物写，用动作与情态激活画面；关键是让拟人服务于观察，而非制造廉价萌感。',
      quote: '感时花溅泪，恨别鸟惊心。',
      quoteFrom: '杜甫《春望》',
      tags: ['拟人', '移情', '动作', '画面感'],
      ecommerce: ['小红书笔记', '节气海报', '场景短视频'],
      body: [
        { label: '古典镜头', text: '花鸟本无情，诗人以自身情感观照万物，使家国之痛投射于眼前景物。' },
        { label: '结构公式', text: '主体 + 人的动作/情态 + 与原物属性相通的细节。' },
        { label: '电商转译', text: '“茶叶在杯中舒展腰身”比“茶叶很好”更有画面；若要走向转化，还应补上叶形、汤色或冲泡时间。' }
      ],
      principles: [
        '拟人的动作要与物的特征相容。',
        '一篇文案不堆叠多个拟人主角。',
        '让移情自然发生，少用命令式煽情。'
      ],
      prompt: '为一只粗陶杯写 50 字拟人片段，让一个动作同时表现材质、温度与陪伴感。',
      sourceIds: ['src-personification-practice'],
      links: [
        { id: 'scene-brand', label: '品牌故事', relation: '借物候与景物建立情绪入口' },
        { id: 'writing-xhs', label: '小红书诗人笔记', relation: '用轻量拟人建立亲近感' },
        { id: 'poetics-shipin', label: '钟嵘《诗品》', relation: '物象承载真实滋味' }
      ]
    },
    {
      id: 'rhetoric-parallel',
      section: 'rhetoric',
      code: '技法 · 03',
      title: '对偶与排比：让结构产生力量',
      subtitle: '均衡 · 复沓 · 节奏',
      summary: '对偶重在成对均衡，排比重在三项以上同构复沓。二者都以结构制造节奏，适合提炼卖点、口号与层次。',
      quote: '两个黄鹂鸣翠柳，一行白鹭上青天。',
      quoteFrom: '杜甫《绝句》',
      tags: ['对偶', '排比', '节奏', '并列'],
      ecommerce: ['主图卖点', '活动主题', '产品三栏'],
      body: [
        { label: '古典镜头', text: '数量、颜色、动作和空间彼此成对，两句既独立又有完整画面。' },
        { label: '结构公式', text: '对偶：同词性相对、意义相成或相反；排比：三项以上同构，每项推进一个新层次。' },
        { label: '电商转译', text: '把“好看、好用、好省”改成三个不同维度：一看见材质，二看懂使用，三看见结果，避免伪排比。' }
      ],
      principles: [
        '并列项必须处在同一逻辑层级。',
        '排比不是把同义词换三遍。',
        '长文案排比后要收束成一句判断。'
      ],
      prompt: '把一个商品的三个卖点改写成结构一致的排比句，要求每句都增加新信息而非更换形容词。',
      sourceIds: ['src-parallel-practice'],
      links: [
        { id: 'writing-commentary', label: '思辨作文/时评', relation: '用复沓强化论证层次' },
        { id: 'scene-feature', label: '商品详情页', relation: '建立可扫读的信息结构' },
        { id: 'poetics-wenxin', label: '《文心雕龙》', relation: '形式须与情理相称' }
      ]
    },
    {
      id: 'rhetoric-concise',
      section: 'rhetoric',
      code: '技法 · 04',
      title: '含蓄与炼字：少一字则意失',
      subtitle: '密度 · 选择 · 分寸',
      summary: '炼字不是古怪生僻，而是找到最准确、最有张力的词；含蓄不是隐瞒信息，而是把已知信息压进最有意味的入口。',
      quote: '春风又绿江南岸。',
      quoteFrom: '王安石《泊船瓜洲》',
      tags: ['炼字', '含蓄', '动词', '信息密度'],
      ecommerce: ['标题', '主图文案', '客服话术'],
      body: [
        { label: '古典镜头', text: '“绿”字把颜色变化写成春风带来的动作，一字兼有过程、色彩与空间。' },
        { label: '结构公式', text: '删去可被上下文替代的修饰 → 换准确动词 → 检查读者是否仍能获得关键信息。' },
        { label: '电商转译', text: '在标题中保留能改变判断的词。例如“可折叠”比“设计精美”更能帮助用户理解价值。' }
      ],
      principles: [
        '先删形容词，再找准确动词。',
        '关键规格、限制和费用不可为“含蓄”而删。',
        '短句应经得起脱离上下文阅读。'
      ],
      prompt: '把一条 49 字商品标题压到 20 字以内，至少保留用途、关键差异和适用对象。',
      sourceIds: ['src-concise-practice'],
      links: [
        { id: 'writing-detail', label: '商品说明与细节描写', relation: '精炼不等于省略风险信息' },
        { id: 'poetics-liuyi', label: '《六一诗话》', relation: '从炼字进入细读' },
        { id: 'poetics-yuanhaowen', label: '《论诗三十首》', relation: '去无效雕饰，留真淳' }
      ]
    },
    {
      id: 'rhetoric-suggestion',
      section: 'rhetoric',
      code: '技法 · 05',
      title: '留白与言外之意',
      subtitle: '未定性 · 参与感',
      summary: '不把所有信息一次说尽，让读者依据细节完成画面与意味。适合情绪、氛围与品牌叙事，不适合替代必要告知。',
      quote: '孤帆远影碧空尽，唯见长江天际流。',
      quoteFrom: '李白《黄鹤楼送孟浩然之广陵》',
      tags: ['留白', '余味', '读者参与', '意境'],
      ecommerce: ['品牌短片', '节气海报', '故事开头'],
      body: [
        { label: '古典镜头', text: '帆影消失之后只剩江流，送别之情不在直说，而在目光停留之处。' },
        { label: '结构公式', text: '给出一个动作或物象 → 留出解释空位 → 用结尾意象回收情绪。' },
        { label: '电商转译', text: '品牌短片可留情绪余味，但价格、规格、售后等决策信息应在下一屏补足，不能借“意境”藏规则。' }
      ],
      principles: [
        '情绪可以留白，交易信息不可留白。',
        '留白前必须有足够具体细节支撑。',
        '结尾不急着总结主题。'
      ],
      prompt: '为一家深夜营业的修表店写 70 字短片旁白：不出现“坚守”“匠心”，只用一个动作和一处声音。',
      sourceIds: ['src-suggestion-practice'],
      links: [
        { id: 'poetics-canglang', label: '《沧浪诗话》', relation: '言有尽而意无穷' },
        { id: 'writing-brand', label: '品牌故事', relation: '用意象留出理解空间' },
        { id: 'scene-brand', label: '品牌故事', relation: '情绪叙事与事实信息分层' }
      ]
    },
    {
      id: 'rhetoric-synesthesia',
      section: 'rhetoric',
      code: '技法 · 06',
      title: '通感：让一种感官说出另一种感官',
      subtitle: '感官迁移 · 体验',
      summary: '把声音写成形状、颜色写成温度，能够快速传达复杂体验；但必须基于共同感受，避免玄虚和失焦。',
      quote: '嘈嘈切切错杂弹，大珠小珠落玉盘。',
      quoteFrom: '白居易《琵琶行》',
      tags: ['通感', '感官', '体验', '联觉'],
      ecommerce: ['食品文案', '香氛描述', '助眠产品'],
      body: [
        { label: '古典镜头', text: '以珠落玉盘的视觉与触觉质感写琵琶声，声音变得可见、可触、可量。' },
        { label: '结构公式', text: '源感官细节 + 迁移到另一感官的质感 + 使用场景中的结果。' },
        { label: '电商转译', text: '描述香氛时，不只说“木质调”，可写“像拉开旧书柜，第一阵带暖意的干燥木香”。' }
      ],
      principles: [
        '通感要锚定至少一个真实感官线索。',
        '一次只迁移一个主要感官。',
        '食品与化妆品表达不得暗示医疗功效。'
      ],
      prompt: '为无糖乌龙茶写 40 字通感文案，把“清爽”转成触觉、声音或温度，但不得使用“清爽”二字。',
      sourceIds: ['src-synesthesia-practice'],
      links: [
        { id: 'poetics-shipin', label: '钟嵘《诗品》', relation: '以感官滋味传情' },
        { id: 'poetics-zhuguangqian', label: '朱光潜《诗论》', relation: '情趣与意象的融合' },
        { id: 'bridge-art', label: '视觉与跨媒介叙事', relation: '把感官词转成镜头与色彩' }
      ]
    },
    {
      id: 'rhetoric-allusion',
      section: 'rhetoric',
      code: '技法 · 07',
      title: '用典与互文：与旧文本对话',
      subtitle: '文化回声 · 重写',
      summary: '用典把历史、故事或经典文本压缩成新的意义层；互文则让新作与前文本互相照亮。前提是读者能听懂回声。',
      quote: '庄生晓梦迷蝴蝶，望帝春心托杜鹃。',
      quoteFrom: '李商隐《锦瑟》',
      tags: ['用典', '互文', '文化记忆', '改写'],
      ecommerce: ['国潮文案', '非遗传播', '节气联名'],
      body: [
        { label: '古典镜头', text: '庄周梦蝶与望帝化鹃并置，典故不止装饰情绪，也扩大“追忆与迷惘”的意义空间。' },
        { label: '结构公式', text: '触发词/意象 + 原作情境 + 今天的新关系；必须避免生僻典故堆叠。' },
        { label: '电商转译', text: '国潮联名若只贴祥云、仙鹤，便停在纹样；应说明传统工艺、人物故事与今天生活方式的真实连接。' }
      ],
      principles: [
        '只使用与当下主题真正有关的典故。',
        '对典故含义保持准确，不随意改写成伪传统。',
        '必要时应给普通读者留下理解线索。'
      ],
      prompt: '为一个香囊设计“互文型”标题：化用一句古诗，但用副标题说明香材、工艺与现代使用场景。',
      sourceIds: ['src-allusion-practice'],
      links: [
        { id: 'poetics-dufu', label: '杜甫《戏为六绝句》', relation: '传统如何在选择中继续生长' },
        { id: 'scene-intangible', label: '非遗与国潮', relation: '把文化符号还原为人与技艺' },
        { id: 'thinking-source', label: '证据分层与来源核验', relation: '典故出处必须可追溯' }
      ]
    },
    {
      id: 'rhetoric-question',
      section: 'rhetoric',
      code: '技法 · 08',
      title: '设问与反问：制造停顿与立场',
      subtitle: '提问 · 推进 · 立场',
      summary: '设问自问自答，用于引出信息；反问答案已在问句中，用于强化态度。二者能迅速建立对话感，但滥用会显得逼迫。',
      quote: '问君能有几多愁？恰似一江春水向东流。',
      quoteFrom: '李煜《虞美人》',
      tags: ['设问', '反问', '对话感', '立场'],
      ecommerce: ['直播互动', '标题钩子', '时评结尾'],
      body: [
        { label: '古典镜头', text: '先问后答，把抽象愁绪引向奔流不息的江水，形成时间与空间双重延展。' },
        { label: '结构公式', text: '设问：问题 + 新信息回答；反问：强立场 + 明确语境，不能让读者猜答案。' },
        { label: '电商转译', text: '直播可问“通勤包里最占地方的是什么？”再展示折叠结构；避免“难道你还不买吗？”式逼单。' }
      ],
      principles: [
        '问题最好指向一个具体困惑。',
        '设问之后必须真正回答。',
        '反问不得制造羞辱、焦虑或虚假两难。'
      ],
      prompt: '为保温杯直播写一组 3 轮问答，第一问提出现场痛点，第二问给证据，第三问让观众自测需求。',
      sourceIds: ['src-question-practice'],
      links: [
        { id: 'writing-live', label: '直播脚本与语境改写', relation: '用问答组织信息节奏' },
        { id: 'thinking-fact', label: '事实/观点分离', relation: '先问“依据是什么”' },
        { id: 'scene-feature', label: '商品详情页', relation: '标题问题须由页面信息回答' }
      ]
    },
    {
      id: 'rhetoric-contrast',
      section: 'rhetoric',
      code: '技法 · 09',
      title: '对照与反衬：在差异中看清重点',
      subtitle: '张力 · 参照系',
      summary: '把相对、相反或不同量级的对象并置，使差异更加鲜明。对照应基于同一评价维度，否则只是错位比较。',
      quote: '朱门酒肉臭，路有冻死骨。',
      quoteFrom: '杜甫《自京赴奉先县咏怀五百字》',
      tags: ['对照', '反衬', '张力', '参照'],
      ecommerce: ['前后对比', '产品迭代', '用户评价'],
      body: [
        { label: '古典镜头', text: '“朱门”与“路”两种空间并置，奢侈与饥寒形成强烈社会批判。' },
        { label: '结构公式', text: '同一维度 A/B → 具体差异 → 说明差异为何影响判断。' },
        { label: '电商转译', text: '“升级前后”对比应说明测试条件、尺寸比例和场景一致，避免用滤镜或不同条件制造虚假优势。' }
      ],
      principles: [
        '对照项必须可比。',
        '图片对比要标注条件，不制造视觉误导。',
        '反衬后要回到核心观点。'
      ],
      prompt: '为降噪耳机设计一组“地铁—安静”反衬文案，并补充测试环境或数据限制，避免绝对化承诺。',
      sourceIds: ['src-contrast-practice'],
      links: [
        { id: 'thinking-rebuttal', label: '让步与反驳', relation: '先呈现差异，再处理反方' },
        { id: 'writing-comparison', label: '对比评论', relation: '比较必须统一尺度' },
        { id: 'scene-review', label: '用户评价与口碑', relation: '从正反体验定位问题' }
      ]
    },
    {
      id: 'rhetoric-ethic',
      section: 'rhetoric',
      code: '技法 · 10',
      title: '修辞的边界：从打动到误导',
      subtitle: '责任 · 证据 · 透明',
      summary: '修辞放大真实体验，也可能遮蔽限制、制造焦虑或转移责任。成熟的表达要能区分“有感染力”和“经得起核对”。',
      quote: '修辞立其诚。',
      quoteFrom: '《周易·乾·文言》',
      tags: ['修辞伦理', '透明', '证据', '消费保护'],
      ecommerce: ['直播合规', '广告文案', '用户评价'],
      body: [
        { label: '原典坐标', text: '“修辞立其诚”提示表达技巧最终受真实性约束，语言不能与事实和意图分离。' },
        { label: '风险清单', text: '绝对化承诺、伪造稀缺、情感绑架、隐瞒适用条件、伪装素人、暗示医疗功效，都是以修辞掩盖事实缺口。' },
        { label: '电商转译', text: '发布前做“反误导四问”：有证据吗？有例外吗？读者会误解吗？不利信息是否同样清晰？' }
      ],
      principles: [
        '效果不能替代证据。',
        '限制条件与卖点使用同等可读的字号。',
        '不要把受众困境当作操控按钮。'
      ],
      prompt: '找一条“限时秒杀”文案，标出可能制造紧迫感的词，并补充至少两条核验信息。',
      sourceIds: ['src-ethics-practice', 'src-li-peng-2021'],
      links: [
        { id: 'thinking-ethics', label: '价值冲突与伦理', relation: '识别传播中的利益与责任' },
        { id: 'scene-live', label: '直播讲解', relation: '即时互动放大了说服与误导风险' },
        { id: 'bridge-media', label: '数字媒介与传播伦理', relation: '媒介能力须与责任同步' }
      ]
    },

    /* ---------- 电商场景 ---------- */
    {
      id: 'scene-feature',
      section: 'scene',
      code: '场景 · 01',
      title: '商品详情页：把参数译成处境',
      subtitle: '首屏价值 · 证据链 · 降低犹豫',
      summary: '详情页不是信息越多越好，而是按用户决策顺序组织：先看见问题，再看见方案、证据、差异与保障。',
      tags: ['详情页', '信息架构', '决策', '可扫读'],
      ecommerce: ['主图', '卖点模块', '参数表'],
      body: [
        { label: '读者处境', text: '用户往往只知道“不舒服/不方便”，还没有学会用商品参数描述问题。' },
        { label: '推荐结构', text: '场景首屏 → 一句核心价值 → 三项关键证据 → 对比/适用对象 → 参数与售后说明。' },
        { label: '语文学科连接', text: '把技术语言转换为处境语言，同时保留参数表的精确性；本质是读者意识与说明文结构。' }
      ],
      principles: [
        '首屏只回答一个核心问题。',
        '每个形容词后面尽量有名词和数字承接。',
        '先写适用人群与限制，再写购买理由。'
      ],
      prompt: '把“316L 不锈钢、容量 420ml、净重 230g”改写成一位通勤者的三项决策理由。',
      sourceIds: ['src-li-peng-2021', 'src-huang-2021'],
      links: [
        { id: 'writing-detail', label: '商品说明与细节描写', relation: '形成完整详情页模板' },
        { id: 'rhetoric-question', label: '设问与反问', relation: '用问题打开需求' },
        { id: 'bridge-business', label: '商业表达与用户洞察', relation: '参数必须服务于真实决策' }
      ]
    },
    {
      id: 'scene-shortvideo',
      section: 'scene',
      code: '场景 · 02',
      title: '短视频脚本：三秒画面，一个转折',
      subtitle: '钩子 · 证据 · 记忆点',
      summary: '短视频依靠“画面行动”推进，而非旁白把详情页念一遍。开头给异常或问题，中段给演示，结尾留一个可记住的动作。',
      tags: ['短视频', '分镜', '黄金三秒', '演示'],
      ecommerce: ['开箱', '使用教程', '场景短剧'],
      body: [
        { label: '读者处境', text: '观众在滑动中判断是否停留，注意力不是承诺，而是需要被内容即时争取。' },
        { label: '推荐结构', text: '0—3 秒：动作/问题；3—12 秒：真实使用；12—25 秒：对比或证据；最后 3 秒：结果与条件。' },
        { label: '语文学科连接', text: '镜头是句子，转场是衔接，字幕是节奏；讲故事不能牺牲事实清晰度。' }
      ],
      principles: [
        '每个镜头只承担一个信息任务。',
        '用动作证明，不靠旁白自证。',
        '结尾给出真实使用结果，而非空洞口号。'
      ],
      prompt: '为一把晴雨两用伞写 5 个分镜，不能出现“超级好用”，但必须让观众看懂抗风结构和使用动作。',
      sourceIds: ['src-li-peng-2021', 'src-chen-2021'],
      links: [
        { id: 'writing-live', label: '直播脚本与语境改写', relation: '同样重现场景与证据' },
        { id: 'bridge-art', label: '视觉与跨媒介叙事', relation: '把声音、画面与文字协同' },
        { id: 'rhetoric-metaphor', label: '比喻', relation: '用一个画面缩短理解距离' }
      ]
    },
    {
      id: 'scene-xhs',
      section: 'scene',
      code: '场景 · 03',
      title: '小红书图文：像分享，而非贴广告',
      subtitle: '标题 · 经验 · 可保存',
      summary: '把内容做成一段真实可复用的经验：明确对象、交代过程、呈现取舍，并让读者知道“我为什么收藏”。',
      tags: ['种草', '标题', '经验笔记', '收藏价值'],
      ecommerce: ['测评笔记', '清单', '避坑指南'],
      body: [
        { label: '读者处境', text: '用户先判断“这是不是和我相似的人”，再判断产品和信息是否值得相信。' },
        { label: '推荐结构', text: '具体标题 → 身份/场景 → 真实过程 → 好与不好 → 适合谁 → 可保存清单。' },
        { label: '语文学科连接', text: '标题是概括与悬念，正文是叙述与说明，标签是分类意识；个人体验不能被写成普遍真理。' }
      ],
      principles: [
        '明确体验周期和使用前提。',
        '同时说优点与局限。',
        '“亲测”必须对应可说明的测试过程。'
      ],
      prompt: '写一篇“通勤包一周实测”笔记，包含容量、重量、磨损和两个不适合的人群，标题不超过 20 字。',
      sourceIds: ['src-yu-2024', 'src-mikalef-2020'],
      links: [
        { id: 'writing-xhs', label: '小红书诗人笔记', relation: '同一媒介的文体练习' },
        { id: 'poetics-yuanhaowen', label: '《论诗三十首》', relation: '具体真淳胜过空洞赞词' },
        { id: 'thinking-source', label: '证据分层与来源核验', relation: '个人经验也要交代边界' }
      ]
    },
    {
      id: 'scene-live',
      section: 'scene',
      code: '场景 · 04',
      title: '直播讲解：在即时互动中建立信任',
      subtitle: '节奏 · 重复 · 问答 · 透明',
      summary: '直播不是持续喊卖点，而是在“展示—解释—回应—确认”中降低不确定性。互动越即时，越需要留出核对事实的时间。',
      tags: ['直播', '互动', '信任', '促单边界'],
      ecommerce: ['开场', '讲品', '答疑', '复盘'],
      body: [
        { label: '读者处境', text: '直播用户同时处理价格、规格、主播可信度与时间压力，信息过载容易造成冲动或退出。' },
        { label: '推荐结构', text: '需求提问 → 实物动作 → 三项证据 → 公开限制 → 评论答疑 → 清楚收束。' },
        { label: '语文学科连接', text: '口语表达需要短句、复现与倾听；“有说服力”不等于“不许对方思考”。' }
      ],
      principles: [
        '把关键规格重复一次，并同步展示。',
        '不制造虚假稀缺和价格焦虑。',
        '不删负面评论，回应可验证的问题。'
      ],
      prompt: '给一款小家电写 2 分钟讲品脚本，必须包含一次实物演示、一次适用边界、一次观众答疑。',
      sourceIds: ['src-yang-2024', 'src-huang-2021'],
      links: [
        { id: 'writing-live', label: '直播脚本与语境改写', relation: '获得完整可填式脚本' },
        { id: 'rhetoric-ethic', label: '修辞的边界', relation: '识别逼单与误导' },
        { id: 'rhetoric-question', label: '设问与反问', relation: '以问答组织直播节奏' }
      ]
    },
    {
      id: 'scene-brand',
      section: 'scene',
      code: '场景 · 05',
      title: '品牌故事：从“我们是谁”到“与你何关”',
      subtitle: '起点 · 选择 · 转折 · 价值',
      summary: '品牌故事不是编年史。它要呈现一个真实选择：面对什么约束、做了什么取舍、为何坚持，以及这如何影响用户。',
      tags: ['品牌故事', '选择', '真实性', '价值观'],
      ecommerce: ['创始故事', '工艺故事', '周年叙事'],
      body: [
        { label: '读者处境', text: '用户不天然关心企业内部历史，只关心故事能否解释产品差异与信任理由。' },
        { label: '推荐结构', text: '具体时刻 → 困境或分歧 → 关键选择 → 代价与行动 → 今天的用户价值。' },
        { label: '语文学科连接', text: '人物、冲突、细节与主题共同构成叙事；人物弧光必须来自行动，而非自我赞美。' }
      ],
      principles: [
        '用一个具体时刻开头。',
        '写选择带来的代价，故事才有重量。',
        '不冒用工匠、弱势群体或历史记忆替品牌背书。'
      ],
      prompt: '为一个只做可替换笔芯的文具品牌写 150 字品牌故事，必须包含一次利益取舍与一个可核验事实。',
      sourceIds: ['src-li-peng-2021', 'src-chen-2021'],
      links: [
        { id: 'writing-brand', label: '品牌故事', relation: '从场景进入完整写作' },
        { id: 'rhetoric-suggestion', label: '留白与言外之意', relation: '让主题从行动中浮现' },
        { id: 'poetics-bai', label: '《与元九书》', relation: '品牌表达也应回应真实时代问题' }
      ]
    },
    {
      id: 'scene-detail',
      section: 'scene',
      code: '场景 · 06',
      title: '客服沟通：把冲突改写成共同问题',
      subtitle: '确认事实 · 共情 · 方案 · 留痕',
      summary: '客服语言的目标不是赢了对话，而是让双方对事实、责任和下一步形成一致理解。',
      tags: ['客服', '沟通', '事实确认', '解决方案'],
      ecommerce: ['售前', '售后', '投诉处理'],
      body: [
        { label: '读者处境', text: '用户情绪往往来自不确定与失控感；先确认发生了什么，比立即套用道歉模板更有效。' },
        { label: '推荐结构', text: '复述问题 → 确认关键事实 → 表达理解 → 提供可选方案 → 写入记录和时限。' },
        { label: '语文学科连接', text: '听、复述、提问是口语交际的核心；清晰句式能减少责任模糊与二次冲突。' }
      ],
      principles: [
        '先复述再解释。',
        '不把“系统规定”当唯一答案。',
        '承诺需要时间点、责任人和凭据。'
      ],
      prompt: '把“这是快递问题，不归我们管”改写为包含确认、共情、两个方案和时限的 100 字回复。',
      sourceIds: ['src-li-peng-2021'],
      links: [
        { id: 'writing-detail', label: '商品说明与细节描写', relation: '说明清晰能减少售后冲突' },
        { id: 'rhetoric-concise', label: '含蓄与炼字', relation: '减少模糊措辞' },
        { id: 'poetics-shipin', label: '钟嵘《诗品》', relation: '具体感受比空泛态度更可信' }
      ]
    },
    {
      id: 'scene-review',
      section: 'scene',
      code: '场景 · 07',
      title: '用户评价：从情绪中提取可验证信息',
      subtitle: '样本 · 维度 · 反例',
      summary: '评价既包含事实，也包含期待与情绪。阅读评价要分清个体体验、重复问题与表达夸张，再决定是否形成判断。',
      tags: ['评价', '证据', '样本偏差', '口碑'],
      ecommerce: ['好评分析', '差评复盘', '问答选品'],
      body: [
        { label: '读者处境', text: '高分可能来自赠品激励，差评也可能源于使用不当；单条评价不能代表全部。' },
        { label: '推荐结构', text: '统一使用场景 → 归类高频词 → 区分事实/情绪 → 查看反例 → 标注样本与不确定性。' },
        { label: '语文学科连接', text: '材料分析须区分概括与个例，引用时保留语境；这是议论文证据意识的基础。' }
      ],
      principles: [
        '至少比较多个评价，不只挑支持己见的一条。',
        '把“质量差”拆成材质、寿命、尺寸或服务。',
        '引用评价时说明样本量与购买/使用条件。'
      ],
      prompt: '给出 6 条混合评价（好、中、差各 2 条），制作证据表并写出一项确定判断、一项待验证判断。',
      sourceIds: ['src-mikalef-2020', 'src-source-practice'],
      links: [
        { id: 'thinking-fact', label: '事实/观点分离', relation: '先剥离评价中的可核验内容' },
        { id: 'thinking-causal', label: '因果链与相关区别', relation: '高频共现不等于原因' },
        { id: 'writing-comparison', label: '对比评论', relation: '将正反评价写进论证' }
      ]
    },
    {
      id: 'scene-agri',
      section: 'scene',
      code: '场景 · 08',
      title: '助农直播：让“被看见”不止于感动',
      subtitle: '产地 · 劳动 · 价格 · 售后',
      summary: '好的助农表达既要让人看见真实劳动，也要把品种、采收、运输、损耗和价格讲清楚，避免把农户变成情绪道具。',
      tags: ['助农', '产地', '劳动', '真实叙事'],
      ecommerce: ['产地介绍', '农户访谈', '生鲜履约'],
      body: [
        { label: '读者处境', text: '支持善意之外，消费者还要判断是否新鲜、如何保存、何时发货、坏果怎么办。' },
        { label: '推荐结构', text: '产地一天 → 一个劳动动作 → 产品差异 → 完整交易信息 → 风险与售后。' },
        { label: '语文学科连接', text: '人物通讯要尊重被采访者的主体性；一个动作和原话比“纯朴善良”的标签更有力量。' }
      ],
      principles: [
        '先给农户姓名、角色与真实行动。',
        '不夸大收益，不隐去运输与损耗风险。',
        '产地把关与平台责任均写清楚。'
      ],
      prompt: '为一次山区柑橘预售写采访提纲：5 个问题分别问生产、价格、运送、损耗和期望，不能使用诱导性问法。',
      sourceIds: ['src-moe-2022', 'src-li-peng-2021'],
      links: [
        { id: 'writing-feature', label: '人物通讯', relation: '以主体视角而非悲情标签写作' },
        { id: 'poetics-bai', label: '《与元九书》', relation: '写作为时为事，回应真实问题' },
        { id: 'thinking-multi', label: '多主体视角', relation: '农户、消费者与平台均有诉求' }
      ]
    },
    {
      id: 'scene-intangible',
      section: 'scene',
      code: '场景 · 09',
      title: '非遗与国潮：让传统回到今天的生活',
      subtitle: '技艺 · 使用 · 授权 · 传承',
      summary: '非遗传播的核心不是仿古滤镜，而是把材料、工序、人的选择与现代使用场景准确连接，并尊重传承群体。',
      tags: ['非遗', '国潮', '工艺', '文化转译'],
      ecommerce: ['联名', '非遗工坊', '文旅文创'],
      body: [
        { label: '读者处境', text: '年轻消费者既能被文化吸引，也会追问它是否好用、谁制作、收益如何回到传承人。' },
        { label: '推荐结构', text: '今天的使用问题 → 传统技艺如何回应 → 工序关键点 → 当代改良 → 传承与收益机制。' },
        { label: '语文学科连接', text: '文化传承要辨“符号”与“实践”；说明文训练让复杂工序可理解，叙事让技艺背后的人被看见。' }
      ],
      principles: [
        '核对项目名称、流布地区与传承谱系。',
        '明确哪些部分是传统工序，哪些是当代设计。',
        '给传承人署名，并区分“致敬”与“官方联名”。'
      ],
      prompt: '为一款竹编灯写页面框架：说明一个现代痛点、两道关键工序、一位匠人的选择和一项售后限制。',
      sourceIds: ['src-moe-2022', 'src-creator-economy'],
      links: [
        { id: 'rhetoric-allusion', label: '用典与互文', relation: '传统不是纹样堆叠，而是可解释的对话' },
        { id: 'bridge-culture', label: '文化传承与理解', relation: '将文化认同落到准确知识与尊重' },
        { id: 'bridge-art', label: '视觉与跨媒介叙事', relation: '材料与工序需要可视化表达' }
      ]
    },
    {
      id: 'scene-global',
      section: 'scene',
      code: '场景 · 10',
      title: '国货出海：把文化差异说成选择理由',
      subtitle: '翻译 · 本土语境 · 禁区',
      summary: '出海不是把中文文案逐字翻译，而是重写读者、场景与证据。文化意象能创造差异，也最容易被误读或变成刻板印象。',
      tags: ['出海', '跨文化', '翻译', '品牌定位'],
      ecommerce: ['独立站', '海外社媒', '产品包装'],
      body: [
        { label: '读者处境', text: '海外用户可能不熟悉中国节日、材料或养生语境，需要先理解“这和我有什么关系”。' },
        { label: '推荐结构', text: '本地使用痛点 → 熟悉的比较参照 → 中国设计差异 → 证据与合规 → 品牌文化解释。' },
        { label: '语文学科连接', text: '翻译是语境再造；文化词需要区分直译、意译、音译加注，并警惕东方主义式奇观化。' }
      ],
      principles: [
        '先服务当地使用场景，再解释文化来历。',
        '产品名、材质、禁忌与认证必须准确。',
        '不把单一审美当作整个中国文化。'
      ],
      prompt: '为一款中文节气茶礼盒写英文首屏和中文注释，解释“谷雨”但不要假定读者知道二十四节气。',
      sourceIds: ['src-moe-2022', 'src-creator-economy'],
      links: [
        { id: 'bridge-media', label: '数字媒介与传播伦理', relation: '不同平台与地区的传播规范不同' },
        { id: 'thinking-definition', label: '定义边界', relation: '先厘清文化词的含义与译法' },
        { id: 'thinking-ethics', label: '价值冲突与伦理', relation: '避免刻板化与不当挪用' }
      ]
    },

    /* ---------- 思辨训练 ---------- */
    {
      id: 'thinking-fact',
      section: 'thinking',
      code: '思辨 · 01',
      title: '事实 / 观点分离',
      subtitle: '可核验陈述 · 评价判断',
      summary: '事实可以被证据核对，观点包含立场、标准与判断。先标记句子类型，才能知道该找数据、定义，还是回应对立价值。',
      tags: ['事实', '观点', '证据', '判断'],
      ecommerce: ['评价分析', '广告审查', '数据分析'],
      body: [
        { label: '操作步骤', text: '圈出可核验词 → 改写为测量问题 → 标出评价词与隐含标准 → 补充证据或限定。' },
        { label: '教学案例', text: '“这款鞋很轻”是评价；“单只 240 克，比同尺码对照款轻 45 克”是可核验陈述，但仍需说明测试方法。' },
        { label: '常见误区', text: '用大量数据包装主观评价，或把个人体验直接写成普遍事实。' }
      ],
      principles: [
        '事实句回答“如何知道”，观点句回答“依据什么标准”。',
        '数据不自动等于事实，要看口径。',
        '评价可以有立场，但要公开标准。'
      ],
      prompt: '把一条电商文案拆成三栏：可核验陈述、评价性主张、尚缺证据。',
      sourceIds: ['src-source-practice'],
      links: [
        { id: 'scene-review', label: '用户评价与口碑', relation: '拆分体验事实与情绪判断' },
        { id: 'rhetoric-question', label: '设问与反问', relation: '用问题定位论证缺口' },
        { id: 'writing-commentary', label: '思辨作文/时评', relation: '论点必须由事实承担' }
      ]
    },
    {
      id: 'thinking-causal',
      section: 'thinking',
      code: '思辨 · 02',
      title: '因果链与相关区别',
      subtitle: '机制 · 混杂变量 · 反事实',
      summary: '两件事一起变化，不代表其中一个造成另一个。因果判断要说明机制，寻找对照，并排除同时影响二者的混杂因素。',
      tags: ['因果', '相关', '机制', '混杂因素'],
      ecommerce: ['销量归因', '直播复盘', 'A/B 测试'],
      body: [
        { label: '操作步骤', text: '提出可能机制 → 找时间顺序 → 找共同原因 → 比较未采用方案的反事实 → 给出置信程度。' },
        { label: '教学案例', text: '“请头部主播后销量上升”可能同时受到大促、降价和平台流量影响，不能只归因于主播。' },
        { label: '异常检查', text: '数据是否漏掉退款、刷单、自然流量或口径变化？' }
      ],
      principles: [
        '先问“有没有第三个变量”。',
        '机制解释不能替代对照证据。',
        '结论应与证据强度相称。'
      ],
      prompt: '某短视频播放量翻倍但成交下降，列出 4 种可能原因，并为每种原因设计一项验证动作。',
      sourceIds: ['src-source-practice', 'src-creator-economy'],
      links: [
        { id: 'bridge-data', label: '数据素养与证据意识', relation: '从相关性走向可解释证据' },
        { id: 'scene-review', label: '用户评价与口碑', relation: '高频问题可能只是结果' },
        { id: 'writing-commentary', label: '思辨作文/时评', relation: '因果链构成论证骨架' }
      ]
    },
    {
      id: 'thinking-multi',
      section: 'thinking',
      code: '思辨 · 03',
      title: '多主体视角',
      subtitle: '立场 · 利益 · 责任',
      summary: '同一事件在消费者、商家、平台、劳动者、社区与监管者眼中，信息与风险不同。换位不是各打五十大板，而是看见结构和责任。',
      tags: ['多角度', '立场', '利益相关者', '责任'],
      ecommerce: ['平台治理', '助农传播', '舆情分析'],
      body: [
        { label: '操作步骤', text: '列出相关方 → 写出各自目标与约束 → 区分事实分歧与价值冲突 → 找可协商的公共底线。' },
        { label: '教学案例', text: '低价包邮并不只有“消费者得利”：农户利润、包装成本、快递劳动与退货损耗都在其中。' },
        { label: '写作落点', text: '不要简单写“各有利弊”，要说明制度或行动应如何分配风险与责任。' }
      ],
      principles: [
        '每一方都问“他掌握了什么信息，承担什么代价”。',
        '不以弱者身份替代事实证据。',
        '最终要给出可执行的平衡方案。'
      ],
      prompt: '围绕“一键仅退款”，分别写消费者、商家、平台、监管者和骑手的一分钟陈述，再提炼共同争议。',
      sourceIds: ['src-creator-economy', 'src-moe-2022'],
      links: [
        { id: 'poetics-dufu', label: '杜甫《戏为六绝句》', relation: '批评应超越门户之见' },
        { id: 'scene-agri', label: '助农直播', relation: '理解各方诉求与代价' },
        { id: 'writing-commentary', label: '思辨作文/时评', relation: '多角度最终收束为判断' }
      ]
    },
    {
      id: 'thinking-rebuttal',
      section: 'thinking',
      code: '思辨 · 04',
      title: '让步与反驳',
      subtitle: '承认合理处 · 限定条件 · 推进主张',
      summary: '有力量的论证会先准确呈现最强反方，再指出其适用边界或证据缺口。让步不是示弱，而是提高论证精度。',
      tags: ['让步', '反驳', '限定', '论证'],
      ecommerce: ['品牌争论', '评论回应', '时评写作'],
      body: [
        { label: '操作步骤', text: '准确复述反方 → 承认其中成立的部分 → 指出遗漏条件 → 给新证据 → 推进或修正中心论点。' },
        { label: '教学案例', text: '“直播能缩短信息距离”成立；但若用倒计时制造冲动，信息效率可能变成决策干扰。' },
        { label: '常见误区', text: '稻草人反驳、偷换概念、以个案否定整体趋势。' }
      ],
      principles: [
        '先把对方观点写到对方愿意点头。',
        '反驳针对证据或推理，不攻击动机。',
        '让步之后应更精确，而非回到原话。'
      ],
      prompt: '以“算法推荐让消费更高效”为题，先写 60 字让步，再写 100 字限定与反驳。',
      sourceIds: ['src-moe-2022', 'src-source-practice'],
      links: [
        { id: 'rhetoric-contrast', label: '对照与反衬', relation: '呈现正反边界' },
        { id: 'scene-live', label: '直播讲解', relation: '即时说服最需允许反方条件' },
        { id: 'writing-commentary', label: '思辨作文/时评', relation: '形成完整论证段落' }
      ]
    },
    {
      id: 'thinking-definition',
      section: 'thinking',
      code: '思辨 · 05',
      title: '定义边界',
      subtitle: '是什么 · 不是什么 · 到哪为止',
      summary: '争论常因同名异义。先给关键词下操作性定义，说明典型情形、边界情形与排除项，才能判断证据是否相关。',
      tags: ['定义', '概念', '边界情形', '操作性定义'],
      ecommerce: ['品牌定位', '出海翻译', '概念营销'],
      body: [
        { label: '操作步骤', text: '写必要特征 → 排除相邻概念 → 给正例和反例 → 说明判断标准与限制。' },
        { label: '教学案例', text: '“国潮”不等于任何带中国图案的商品；若只消费符号，没有当代表达或文化实践，可能只是视觉贴皮。' },
        { label: '写作落点', text: '好定义不是为了封闭讨论，而是让双方在同一问题上继续争论。' }
      ],
      principles: [
        '定义要可操作，避免同义反复。',
        '主动讨论一个边界案例。',
        '概念被营销使用时尤其要核对实际含义。'
      ],
      prompt: '分别给“内容种草”“广告”“用户分享”下操作性定义，并用三个边界案例检验。',
      sourceIds: ['src-source-practice', 'src-moe-2022'],
      links: [
        { id: 'poetics-canglang', label: '《沧浪诗话》', relation: '辨体先于评判' },
        { id: 'scene-global', label: '国货出海', relation: '文化概念需要跨语境定义' },
        { id: 'writing-comparison', label: '对比评论', relation: '统一概念后才能比较' }
      ]
    },
    {
      id: 'thinking-ethics',
      section: 'thinking',
      code: '思辨 · 06',
      title: '价值冲突与伦理',
      subtitle: '利益 · 权利 · 程序 · 后果',
      summary: '伦理判断不止比较效率，还要看谁承担风险、是否尊重知情与自主、程序是否公平、是否损害第三者。',
      tags: ['伦理', '知情同意', '公平', '责任'],
      ecommerce: ['算法推荐', '助农叙事', '直播促单'],
      body: [
        { label: '操作步骤', text: '识别受影响者 → 找到相冲突价值 → 检查权利与程序 → 比较短期和长期后果 → 给最低责任底线。' },
        { label: '教学案例', text: '“先用后付”提高便利，也可能弱化支付感知；平台应确保费用透明、退出容易、未成年人保护到位。' },
        { label: '写作落点', text: '避免把复杂伦理问题写成“只要合法就没有问题”，合法只是底线之一。' }
      ],
      principles: [
        '效率不能自动压倒知情与自主。',
        '特别关注最缺少退出能力的人。',
        '提出具体责任，不只呼吁“加强监管”。'
      ],
      prompt: '为“个性化推荐”设计一张伦理影响矩阵：列出用户、商家、平台、社会四方的收益、风险与责任。',
      sourceIds: ['src-creator-economy', 'src-moe-2022'],
      links: [
        { id: 'rhetoric-ethic', label: '修辞的边界', relation: '表达技巧须接受伦理约束' },
        { id: 'scene-live', label: '直播讲解', relation: '识别即时说服中的自主性风险' },
        { id: 'bridge-media', label: '数字媒介与传播伦理', relation: '形成媒介责任框架' }
      ]
    },
    {
      id: 'thinking-source',
      section: 'thinking',
      code: '思辨 · 07',
      title: '证据分层与来源核验',
      subtitle: '一手/二手 · 可靠度 · 时效性',
      summary: '不是所有“查到了”都一样。来源要按原始程度、方法透明度、利益关系、时效性和可交叉验证性分层使用。',
      tags: ['来源', '证据等级', '交叉验证', '时效'],
      ecommerce: ['文献引用', '数据核验', '事实查证'],
      body: [
        { label: '操作步骤', text: '找原始来源 → 记录作者、日期、方法 → 寻找独立第二来源 → 区分事实与作者推论 → 注明不确定。' },
        { label: '证据层次', text: '原典/法规/公开数据 > 同行评议研究/官方说明 > 专业报道 > 聚合转载；营销稿与匿名截图需额外核验。' },
        { label: '数字素养', text: '检查图表口径、样本量、时间范围与利益披露，不截取脱离上下文的句子。' }
      ],
      principles: [
        '尽量回到一手来源。',
        '引用不等于认可，仍需评价方法与口径。',
        '不把未找到证据写成“证明不存在”。'
      ],
      prompt: '给定“某成分让效率提升 30%”的营销截图，列出 6 项必查信息并判断它目前属于何级证据。',
      sourceIds: ['src-source-practice', 'src-moe-2022'],
      links: [
        { id: 'poetics-liuyi', label: '《六一诗话》', relation: '语句优劣也要回到原作语境' },
        { id: 'scene-review', label: '用户评价与口碑', relation: '识别样本与利益偏差' },
        { id: 'bridge-media', label: '数字媒介与传播伦理', relation: '核验与透明是媒介素养核心' }
      ]
    },
    {
      id: 'thinking-map',
      section: 'thinking',
      code: '思辨 · 08',
      title: '概念映射与跨域迁移',
      subtitle: '提取结构 · 保持差异 · 检验迁移',
      summary: '跨学科不是把两个领域的词硬拼在一起，而是识别相似关系结构，同时说明转译中改变了什么、不能照搬什么。',
      tags: ['概念映射', '迁移', '类比', '结构'],
      ecommerce: ['课程设计', '内容方法论', '品牌咨询'],
      body: [
        { label: '操作步骤', text: '找源域核心关系 → 找目标域相似关系 → 逐项对应 → 标出失配点 → 用新情境验证。' },
        { label: '教学案例', text: '“诗眼”可映射为详情页的关键动词，但诗眼追求多义余味，交易文案还承担准确告知，迁移时须补足限制。' },
        { label: '评价标准', text: '映射是否解释了新问题？是否保留两边差异？是否能产生可检验的新行动？' }
      ],
      principles: [
        '映射关系，不机械映射词。',
        '同时写出“不适用之处”。',
        '跨域结论要接受目标域证据检验。'
      ],
      prompt: '把“起承转合”映射到一条 30 秒短视频，写出四段功能、对应镜头以及至少一处不能照搬的原因。',
      sourceIds: ['src-moe-2022', 'src-interdisciplinary-2025'],
      links: [
        { id: 'poetics-dufu', label: '杜甫《戏为六绝句》', relation: '多师取法后形成自己的结构' },
        { id: 'bridge-art', label: '视觉与跨媒介叙事', relation: '从诗学结构走向镜头结构' },
        { id: 'bridge-data', label: '数据素养与证据意识', relation: '用证据检验迁移是否有效' }
      ]
    },

    /* ---------- 写作工坊 ---------- */
    {
      id: 'writing-feature',
      section: 'writing',
      code: '写作 · 01',
      title: '人物通讯：写选择，不写人物标签',
      subtitle: '标题 · 导语 · 场景 · 原话 · 转折',
      summary: '以真实人物和事件为基础，用一个关键时刻组织材料。人物不是“返乡青年”“匠人”等标签，而是在具体约束中作出选择的人。',
      tags: ['人物通讯', '采访', '细节', '真实性'],
      ecommerce: ['电商人物', '返乡创业', '商家访谈'],
      body: [
        { label: '结构骨架', text: '标题（人物+动作/矛盾）→ 导语（一个正在发生的场景）→ 背景（问题与目标）→ 2—3 个关键选择 → 原话与数据 → 结尾回到最初场景。' },
        { label: '材料要求', text: '至少一次现场观察、一段直接引语、一个可靠数据；区分记者结论与人物自述。' },
        { label: '采写示范', text: '不要写“她靠着不懈努力把山货卖向全国”；可写清晨分拣、反复修改标题、第一场直播只有两位观众，以及后来如何处理差评。' }
      ],
      principles: [
        '用一个动作代替一串形容词。',
        '直接引语必须保留原意，不替人物拔高。',
        '冲突来自真实约束，不制造苦情。'
      ],
      prompt: '采访一位校园二手书摊主：列出 8 个开放问题，选出一个关键时刻写成 300 字开头。',
      sourceIds: ['src-moe-2022', 'src-chen-2021'],
      links: [
        { id: 'scene-agri', label: '助农直播', relation: '形成人物通讯的典型场景' },
        { id: 'poetics-shipin', label: '钟嵘《诗品》', relation: '用可感细节取代概念标签' },
        { id: 'rhetoric-concise', label: '含蓄与炼字', relation: '一句动作使人物立住' }
      ]
    },
    {
      id: 'writing-xhs',
      section: 'writing',
      code: '写作 · 02',
      title: '小红书诗人笔记：让古人进入今天的问题',
      subtitle: '诗人 + 场景 + 当代共鸣 + 出处',
      summary: '不是把诗人生平改写成网感段子，而是选择一个与当代生活真正相通的问题，用准确材料建立古今连接。',
      tags: ['诗人笔记', '新媒体', '古今转译', '标签'],
      ecommerce: ['知识分享', '文化内容', '图文卡片'],
      body: [
        { label: '结构骨架', text: '标题（具体问题/反差）→ 三句话情境 → 诗人经历或文本细节 → 一句原诗 → 今天的启示 → 话题标签与出处。' },
        { label: '材料要求', text: '至少给出原诗、时间或处境；不杜撰对话与心理活动，不用“封神”“天花板”代替分析。' },
        { label: '教学示范', text: '白居易不是天生“乐观”，而是在贬谪、疾病与政治失意中持续写作；“文章合为时而著”因此不是口号，而是一种承担。' }
      ],
      principles: [
        '先准确，再有趣。',
        '标题有钩子，正文必须兑现。',
        '标签用于分类，不替代论证。'
      ],
      prompt: '以“被否定以后，杜甫怎样面对前辈？”为题写一篇 250 字诗人笔记，必须引用《戏为六绝句》并标明出处。',
      sourceIds: ['src-dufu', 'src-yeh-2018'],
      links: [
        { id: 'scene-xhs', label: '小红书图文', relation: '将文体练习放回平台场景' },
        { id: 'poetics-zhuguangqian', label: '朱光潜《诗论》', relation: '以意象和节奏组织笔记' },
        { id: 'rhetoric-personification', label: '比拟', relation: '谨慎使用轻量拟人，不损准确性' }
      ]
    },
    {
      id: 'writing-live',
      section: 'writing',
      code: '写作 · 03',
      title: '直播脚本：把散文改成可开口的语言',
      subtitle: '开场 · 讲品 · 演示 · 答疑 · 收束',
      summary: '直播脚本不是逐字稿，而是可执行的口语节拍表。每段写明动作、信息、证据、观众互动与合规提醒。',
      tags: ['直播脚本', '口语', '节奏', '转化'],
      ecommerce: ['主播', '助播', '场控'],
      body: [
        { label: '结构骨架', text: '开场：叫出具体人群 → 讲品：痛点+方案+证据 → 演示：近景动作 → 答疑：限制与反例 → 收束：价格、赠品、售后一次讲清。' },
        { label: '语言改造', text: '把书面长句改为“短句 + 动词 + 停顿”；把“性价比高”改为可比事实，把“最后几单”改为真实库存。' },
        { label: '风险提醒', text: '禁用“全网最低”“绝对有效”等无法证明的绝对化话术；限时、赠品、退换与适用条件同步展示。' }
      ],
      principles: [
        '一段只推进一个信息目标。',
        '每个核心卖点至少有一次实物证据。',
        '促单前完整说明限制与售后。'
      ],
      prompt: '把一段 200 字商品详情改成 90 秒直播脚本，标出主播动作、助播补充、互动问题与合规提示。',
      sourceIds: ['src-yang-2024', 'src-li-peng-2021'],
      links: [
        { id: 'scene-live', label: '直播讲解', relation: '理解即时场景特征' },
        { id: 'scene-shortvideo', label: '短视频脚本', relation: '共享镜头与行动思维' },
        { id: 'rhetoric-question', label: '设问与反问', relation: '设计有效互动而非逼单' }
      ]
    },
    {
      id: 'writing-brand',
      section: 'writing',
      code: '写作 · 04',
      title: '品牌故事：用一篇叙事解释一个差异',
      subtitle: '时刻 · 问题 · 转折 · 选择 · 影响',
      summary: '从产品真正解决的那个问题倒推故事。先确认事实，再选择叙事弧线；故事不能替代产品证据，也不应虚构苦难。',
      tags: ['品牌故事', '叙事弧', '取舍', '真实'],
      ecommerce: ['创始人', '产品研发', '供应链'],
      body: [
        { label: '结构骨架', text: '一个具体时刻 → 旧方案为何不够 → 发现的矛盾 → 付出的代价与选择 → 今天用户的具体变化。' },
        { label: '常见变体', text: '研发型：从失败记录讲；地域型：从一天的工作讲；文化型：从一门技艺的当代难题讲。' },
        { label: '审稿清单', text: '删去自我赞颂；所有因果都有事实；不借用不属于品牌的历史；用户得到的价值可核验。' }
      ],
      principles: [
        '故事的开头是一个时刻，不是“成立于某年”。',
        '转折必须有代价与选择。',
        '结尾回到用户，不回到品牌口号。'
      ],
      prompt: '把一段产品研发时间线改写成 300 字品牌故事，标出哪些句子是事实、哪些是价值判断。',
      sourceIds: ['src-creator-economy', 'src-chen-2021'],
      links: [
        { id: 'poetics-renjian', label: '《人间词话》', relation: '在入内体验与外向观照之间构思' },
        { id: 'poetics-bai', label: '《与元九书》', relation: '让品牌回应真实时代问题' },
        { id: 'scene-brand', label: '品牌故事', relation: '回到读者处检验相关性' }
      ]
    },
    {
      id: 'writing-commentary',
      section: 'writing',
      code: '写作 · 05',
      title: '思辨作文 / 时评：从现象到可行动判断',
      subtitle: '引 · 议 · 联 · 结',
      summary: '以真实而复杂的现象为起点，明确概念，建立因果与多方证据，处理反方，最终提出有边界、有行动主体的判断。',
      tags: ['时评', '议论文', '论证', '行动'],
      ecommerce: ['平台现象', '消费议题', '数字社会'],
      body: [
        { label: '结构骨架', text: '引：压缩一个具体冲突 → 议：下定义并给中心判断 → 联：机制、例证、反方与让步 → 结：写清谁应做什么及边界。' },
        { label: '论据升级', text: '把“网上有人说”升级为可追溯报道/研究/公开数据；把泛泛个例升级为有代表性的比较材料。' },
        { label: '标题方式', text: '矛盾式、判断式、核心意象式；标题可有个性，但必须与中心论点一致。' }
      ],
      principles: [
        '中心论点必须回答“怎么办/为什么”。',
        '每段只承担一个推进任务。',
        '结尾提出责任主体与可执行方案。'
      ],
      prompt: '以“仅退款让消费更安心了吗？”写一篇 600 字时评，必须包含一次让步反驳和四方责任分配。',
      sourceIds: ['src-moe-2022', 'src-source-practice'],
      links: [
        { id: 'thinking-rebuttal', label: '让步与反驳', relation: '完成论证核心段' },
        { id: 'thinking-fact', label: '事实/观点分离', relation: '防止论据与论点错位' },
        { id: 'poetics-bai', label: '《与元九书》', relation: '让写作回应现实而非悬浮' }
      ]
    },
    {
      id: 'writing-detail',
      section: 'writing',
      code: '写作 · 06',
      title: '商品说明与细节描写：清楚、可查、不过度',
      subtitle: '读者任务 · 分块说明 · 限制前置',
      summary: '把说明文的准确性、细节描写的可感性与界面信息的可扫读性结合，让用户能快速判断“是否适合我”。',
      tags: ['说明文', '细节', '信息透明', '可扫读'],
      ecommerce: ['商品页', '说明书', '包装标签'],
      body: [
        { label: '结构骨架', text: '一句话定位 → 谁适合/谁不适合 → 核心功能 → 使用步骤 → 规格参数 → 限制提醒 → 售后与联系。' },
        { label: '语言原则', text: '短句、实词、准确量词；技术词首次出现时解释；最重要的限制不使用浅灰小字。' },
        { label: '对照检查', text: '把“轻巧便携”改成“净重、折叠尺寸、装入常用包后的空间占用”，让读者自行判断。' }
      ],
      principles: [
        '信息要对应用户的下一步决策。',
        '可感知细节与可核验参数并置。',
        '风险与限制必须和卖点同样清楚。'
      ],
      prompt: '为一件需要组装的小家具写页面：6 个模块标题、3 条风险提醒、一张参数表和一段细节描写。',
      sourceIds: ['src-moe-2022', 'src-li-peng-2021'],
      links: [
        { id: 'scene-feature', label: '商品详情页', relation: '提供具体场景与决策顺序' },
        { id: 'rhetoric-concise', label: '含蓄与炼字', relation: '压缩语言，不压缩必要信息' },
        { id: 'poetics-liuyi', label: '《六一诗话》', relation: '具体使事物“如在目前”' }
      ]
    },
    {
      id: 'writing-comparison',
      section: 'writing',
      code: '写作 · 07',
      title: '对比评论：既不拉踩，也不和稀泥',
      subtitle: '统一维度 · 分场景判断 · 明示代价',
      summary: '比较的目的不是制造唯一赢家，而是在明确需求和评价维度后，说明各自优势、代价与适用边界。',
      tags: ['对比评论', '评价维度', '场景', '边界'],
      ecommerce: ['选品指南', '竞品测评', '横评'],
      body: [
        { label: '结构骨架', text: '说明比较对象与条件 → 列出统一维度 → 逐项给证据 → 分人群给判断 → 公开未测项目与局限。' },
        { label: '语言原则', text: '用“在……条件下，更适合……”替代“碾压”“吊打”；把价格、重量、耗材等代价同时写出。' },
        { label: '结论写法', text: '给出 2—3 个场景结论，不迎合“必须选出一个冠军”的冲动。' }
      ],
      principles: [
        '比较前先统一条件。',
        '优点的另一面是代价。',
        '没测过的项目不凭印象排名。'
      ],
      prompt: '选择三款同类文具，用“价格—耐用—手感—售后”四维横评，并为两类不同用户给出推荐。',
      sourceIds: ['src-moe-2022', 'src-mikalef-2020'],
      links: [
        { id: 'thinking-definition', label: '定义边界', relation: '评价维度必须可操作' },
        { id: 'scene-review', label: '用户评价与口碑', relation: '让真实体验进入比较' },
        { id: 'poetics-talk', label: '钱钟书《谈艺录》', relation: '比较为了看见各自系统，而非简单排名' }
      ]
    },
    {
      id: 'writing-public',
      section: 'writing',
      code: '写作 · 08',
      title: '公益倡议与活动文案：从感动到行动',
      subtitle: '议题 · 行动 · 成本 · 可核查',
      summary: '把公共关怀转成清楚、可行、尊重对象的行动邀请。避免苦情动员、道德绑架和无法兑现的空泛承诺。',
      tags: ['公益文案', '倡议', '行动设计', '传播伦理'],
      ecommerce: ['环保', '助农', '社区活动'],
      body: [
        { label: '结构骨架', text: '一个具体问题 → 为何与你相关 → 可执行行动 → 时间/地点/成本 → 结果如何被核查 → 尊重性的结尾。' },
        { label: '语言原则', text: '少用“只需一杯奶茶钱”，多写实际成本、去向与限制；让参与者知道善意会产生什么真实结果。' },
        { label: '审稿清单', text: '是否取得受助者同意？是否保护隐私？是否夸大影响？退款或退出机制是否清楚？' }
      ],
      principles: [
        '调用善意但保留理性。',
        '行动建议要具体到“现在可以做什么”。',
        '公开善款或物资流向的最低信息。'
      ],
      prompt: '为校园旧书循环活动写 200 字倡议书，包含参与步骤、时间地点、不能回收的书种和结果公示方式。',
      sourceIds: ['src-moe-2022', 'src-creator-economy'],
      links: [
        { id: 'scene-agri', label: '助农直播', relation: '公共议题不能吞没个体主体性' },
        { id: 'thinking-ethics', label: '价值冲突与伦理', relation: '检查善意行动的风险分配' },
        { id: 'rhetoric-parallel', label: '对偶与排比', relation: '用清晰排比组织行动步骤' }
      ]
    },

    /* ---------- 素养映射 ---------- */
    {
      id: 'bridge-language',
      section: 'bridge',
      code: '桥梁 · 01',
      title: '语言建构与运用 × 商业表达',
      subtitle: '准确 · 连贯 · 得体',
      summary: '在真实语境中积累语料、选择句式、组织篇章，并根据读者、目的和媒介调整表达；这正对应详情页、客服与直播的语言任务。',
      tags: ['语言建构', '语体', '语境', '读者意识'],
      ecommerce: ['客服话术', '商品说明', '直播口语'],
      body: [
        { label: '素养内涵', text: '积累与梳理语言材料，在具体交际任务中准确、连贯、得体地表达。' },
        { label: '专业映射', text: '商业表达并非越华丽越好，而是能在有限注意力中准确传递价值、条件与情绪。' },
        { label: '评价证据', text: '能否根据同一产品写出详情页、客服回复和直播口语三种不同语体，并说明调整依据。' }
      ],
      principles: [
        '同一信息面对不同读者应改变结构，而非改变事实。',
        '语体选择服务于场景。',
        '准确、清楚、得体是共同底线。'
      ],
      prompt: '把同一段退货规则分别改写为详情页说明、客服一句回复和直播口播。',
      sourceIds: ['src-moe-2022'],
      links: [
        { id: 'rhetoric-concise', label: '含蓄与炼字', relation: '在有限字数内保持准确' },
        { id: 'writing-feature', label: '人物通讯', relation: '在叙事中组织语言材料' },
        { id: 'scene-detail', label: '客服沟通', relation: '在冲突中检验得体与清晰' }
      ]
    },
    {
      id: 'bridge-thinking',
      section: 'bridge',
      code: '桥梁 · 02',
      title: '思维发展与提升 × 决策判断',
      subtitle: '分析 · 比较 · 推断 · 反思',
      summary: '把直觉判断变成可检验的推理链：识别概念，区分材料，建立因果，处理反例，并对自己的结论作限定。',
      tags: ['逻辑思维', '批判性思维', '决策', '元认知'],
      ecommerce: ['选品', '复盘', '评论辨析'],
      body: [
        { label: '素养内涵', text: '发展形象思维、逻辑思维和辩证思维，提升思维的深刻性、敏捷性、灵活性与批判性。' },
        { label: '专业映射', text: '电商决策充满不确定信息，真正稀缺的不是“观点快”，而是能说明证据、机制与边界。' },
        { label: '评价证据', text: '面对销量数据或用户评论，能否提出替代解释、设计验证步骤并修正初始判断。' }
      ],
      principles: [
        '证据强度决定结论力度。',
        '反方观点是最强论证的压力测试。',
        '复盘要修正下一次行动，而非只追责。'
      ],
      prompt: '选择一个“爆款原因”解释，写出三个替代假说和各自验证方法。',
      sourceIds: ['src-moe-2022'],
      links: [
        { id: 'thinking-causal', label: '因果链与相关区别', relation: '识别销量归因中的混杂变量' },
        { id: 'thinking-rebuttal', label: '让步与反驳', relation: '用反方压力测试结论' },
        { id: 'writing-commentary', label: '思辨作文/时评', relation: '把思维过程外化为论证' }
      ]
    },
    {
      id: 'bridge-aesthetic',
      section: 'bridge',
      code: '桥梁 · 03',
      title: '审美鉴赏与创造 × 体验设计',
      subtitle: '感受 · 比较 · 想象 · 表达',
      summary: '审美不是给商品贴“高级感”标签，而是能解释形式如何引发感受，并把材质、节奏、色彩与语言组织成一致体验。',
      tags: ['审美', '创造', '体验', '形式感'],
      ecommerce: ['品牌视觉', '内容节奏', '包装体验'],
      body: [
        { label: '素养内涵', text: '感受、体验、欣赏与评价美，并在表达中创造形象和意境。' },
        { label: '专业映射', text: '页面留白、镜头停留、包装触感与文案停顿都在塑造体验；审美判断要能说出形式和感受之间的证据。' },
        { label: '评价证据', text: '能否用“形式—感受—意义”三栏评析一个页面，并提出不破坏功能的修改建议。' }
      ],
      principles: [
        '审美评价要落到可见形式。',
        '风格一致不等于每个元素都相同。',
        '删去与任务无关的装饰。'
      ],
      prompt: '选一张电商海报，分别指出字体、留白、色彩和文案怎样引导注意，再删掉一个无效元素。',
      sourceIds: ['src-moe-2022', 'src-zhu'],
      links: [
        { id: 'poetics-renjian', label: '《人间词话》', relation: '从境界理解情景与观察位置' },
        { id: 'rhetoric-synesthesia', label: '通感', relation: '让感官体验相互照亮' },
        { id: 'scene-intangible', label: '非遗与国潮', relation: '审美创造须尊重文化来源' }
      ]
    },
    {
      id: 'bridge-culture',
      section: 'bridge',
      code: '桥梁 · 04',
      title: '文化传承与理解 × 品牌叙事',
      subtitle: '溯源 · 辨析 · 尊重 · 转化',
      summary: '理解传统文本、工艺与价值观的历史语境，在当代传播中不照搬符号、不扭曲原意，让传统成为可对话的活资源。',
      tags: ['文化传承', '文化理解', '传统转译', '尊重'],
      ecommerce: ['国潮', '非遗', '节气营销'],
      body: [
        { label: '素养内涵', text: '理解中华文化的多样形态、历史脉络与当代价值，形成文化自觉与尊重差异的态度。' },
        { label: '专业映射', text: '文化商业化的难点在授权、解释与收益分配；“看起来古”不等于传承，“有传统元素”不等于文化解释。' },
        { label: '评价证据', text: '能否核对一个文化符号的来源、地方差异和传承主体，并说明商业使用如何避免误读。' }
      ],
      principles: [
        '先理解原型，再谈现代转化。',
        '区分尊重性借鉴与符号挪用。',
        '让文化解释经得起专业核对。'
      ],
      prompt: '选择一种节气、纹样或地方工艺，完成“来源核验—原义—当代使用—需避免的误读”四栏资料卡。',
      sourceIds: ['src-moe-2022', 'src-wenxin'],
      links: [
        { id: 'poetics-wenxin', label: '《文心雕龙》', relation: '通古今之变而又知其体' },
        { id: 'poetics-dufu', label: '杜甫《戏为六绝句》', relation: '继承传统需有辨别与选择' },
        { id: 'scene-global', label: '国货出海', relation: '跨文化传播尤其需要语境解释' }
      ]
    },
    {
      id: 'bridge-business',
      section: 'bridge',
      code: '桥梁 · 05',
      title: '真实语境写作 × 用户洞察',
      subtitle: '目的 · 对象 · 证据 · 转化',
      summary: '把“完成一篇文章”升级为“解决一次沟通”：谁在什么处境阅读、已有何种误解、需要下一项信息是什么。',
      tags: ['情境写作', '读者意识', '洞察', '任务驱动'],
      ecommerce: ['内容策划', '详情页面', '客户沟通'],
      body: [
        { label: '素养内涵', text: '根据写作目的、对象、媒介和场合组织材料，并在交流中根据反馈调整。' },
        { label: '专业映射', text: '用户洞察不是替用户说出品牌想听的话，而是识别行动障碍：不懂、不信、不需要或不适合。' },
        { label: '评价证据', text: '能否画出读者决策路径，并为每一步配置对应内容与证据。' }
      ],
      principles: [
        '先写阅读任务，再写文案。',
        '每个模块解决一个具体犹豫。',
        '用真实读者理解测试替代团队自嗨。'
      ],
      prompt: '为“第一次买手冲咖啡”的用户画出 5 个决策问题，每个问题匹配一个页面模块。',
      sourceIds: ['src-moe-2022', 'src-mikalef-2020'],
      links: [
        { id: 'scene-feature', label: '商品详情页', relation: '按决策顺序组织信息' },
        { id: 'thinking-multi', label: '多主体视角', relation: '理解用户与商家目标差异' },
        { id: 'writing-live', label: '直播脚本', relation: '把洞察转成即时回应' }
      ]
    },
    {
      id: 'bridge-media',
      section: 'bridge',
      code: '桥梁 · 06',
      title: '数字媒介素养 × 传播伦理',
      subtitle: '来源 · 平台机制 · 影响 · 责任',
      summary: '理解推荐、流量、种草与直播如何改变内容生产，并能核验信息、保护隐私、识别商业关系与操控性设计。',
      tags: ['媒介素养', '平台机制', '信息核验', '传播伦理'],
      ecommerce: ['种草标识', '算法推荐', '评论治理'],
      body: [
        { label: '素养内涵', text: '在数字环境中获取、辨析、创造与传播信息，理解媒介对个人和社会的影响。' },
        { label: '专业映射', text: '平台即时反馈会放大情绪与从众；创作者应清楚标注商业合作、测试条件与利益关系。' },
        { label: '评价证据', text: '能否识别隐性广告、深伪、虚假稀缺与数据误导，并写出证据充分的回应。' }
      ],
      principles: [
        '商业关系应清楚披露。',
        '分享个人体验要说明利益与样本。',
        '平台指标服务于人，不应反过来操控人。'
      ],
      prompt: '分析一篇未标“合作”的种草笔记，列出 5 个可能的商业线索，并设计一条透明披露句。',
      sourceIds: ['src-creator-economy', 'src-moe-2022'],
      links: [
        { id: 'scene-xhs', label: '小红书图文', relation: '识别种草内容的利益关系' },
        { id: 'thinking-source', label: '证据分层与来源核验', relation: '形成信息核验工作流' },
        { id: 'rhetoric-ethic', label: '修辞的边界', relation: '让说服接受透明原则约束' }
      ]
    },
    {
      id: 'bridge-data',
      section: 'bridge',
      code: '桥梁 · 07',
      title: '数据素养 × 证据意识',
      subtitle: '口径 · 样本 · 可视化 · 不确定性',
      summary: '数字不是结论本身。读数据要问谁统计、怎样抽样、比较对象是谁、遗漏了什么，以及图表如何引导感受。',
      tags: ['数据素养', '指标', '样本', '可视化'],
      ecommerce: ['转化率', '复盘', '评价统计'],
      body: [
        { label: '素养内涵', text: '带着问题读取数据，理解统计口径、证据链和不确定性，并能用清晰表达支持判断。' },
        { label: '专业映射', text: '转化率上升可能伴随客单价或复购下降；PV、UV、GMV、退款率必须放进同一时间与口径框架。' },
        { label: '评价证据', text: '能否读懂一张指标表，发现分母变化与幸存者偏差，并把结论写成有条件的建议。' }
      ],
      principles: [
        '先看分母，再看比例。',
        '指标变化要问“和谁比、比多久”。',
        '图表必须保留尺度与限制说明。'
      ],
      prompt: '给一组“播放量增长但成交下降”的数据，列出缺失指标并写三个有条件的判断。',
      sourceIds: ['src-moe-2022', 'src-source-practice'],
      links: [
        { id: 'thinking-causal', label: '因果链与相关区别', relation: '用机制检验指标变化' },
        { id: 'thinking-source', label: '证据分层与来源核验', relation: '数据也有来源可靠度' },
        { id: 'scene-review', label: '用户评价与口碑', relation: '将定量与定性证据互证' }
      ]
    },
    {
      id: 'bridge-art',
      section: 'bridge',
      code: '桥梁 · 08',
      title: '视觉叙事 × 跨媒介表达',
      subtitle: '镜头 · 色彩 · 版式 · 声音',
      summary: '把语言结构转换成画面、版式与声音结构。跨媒介不是把文字贴到图上，而是让每种符号承担擅长的表意任务。',
      tags: ['视觉素养', '分镜', '版式', '跨媒介'],
      ecommerce: ['短视频', '图文卡片', '直播间视觉'],
      body: [
        { label: '素养内涵', text: '综合运用文字、图像、声音与动态影像组织意义并完成表达。' },
        { label: '专业映射', text: '字幕负责精确，画面负责证据，声音负责节奏，色彩负责情绪；重复不是冗余，分工才形成层次。' },
        { label: '评价证据', text: '能否把一段文字做成分镜或信息图，并说明每次转译为何改变、补充或舍弃信息。' }
      ],
      principles: [
        '先列信息任务，再选媒介。',
        '一个画面最好只有一个视觉中心。',
        '字幕与旁白不逐字重复长信息。'
      ],
      prompt: '把《诗品》中“味之者无极，闻之者动心”做成 4 张竖版知识卡片，写出画面、文字与节奏。',
      sourceIds: ['src-moe-2022', 'src-zhu'],
      links: [
        { id: 'scene-shortvideo', label: '短视频脚本', relation: '把叙事结构化为镜头' },
        { id: 'scene-intangible', label: '非遗与国潮', relation: '视觉化必须呈现真实工艺' },
        { id: 'poetics-zhuguangqian', label: '朱光潜《诗论》', relation: '声音节奏与审美形式' }
      ]
    }
  ],

  quotes: [
    { text: '别裁伪体亲风雅，转益多师是汝师。', author: '杜甫', source: '《戏为六绝句·其六》', use: '谈继承创新、品牌迭代与多源学习', itemId: 'poetics-dufu' },
    { text: '一语天然万古新，豪华落尽见真淳。', author: '元好问', source: '《论诗三十首·其四》', use: '谈真实内容、去伪饰与细节', itemId: 'poetics-yuanhaowen' },
    { text: '状难写之景，如在目前；含不尽之意，见于言外。', author: '欧阳修引梅尧臣语', source: '《六一诗话》', use: '谈具体描写与留白', itemId: 'poetics-liuyi' },
    { text: '操千曲而后晓声，观千剑而后识器。', author: '刘勰', source: '《文心雕龙·知音》', use: '谈比较阅读、专业判断与训练', itemId: 'poetics-wenxin' },
    { text: '登山则情满于山，观海则意溢于海。', author: '刘勰', source: '《文心雕龙·神思》', use: '谈移情、构思与场景体验', itemId: 'poetics-wenxin' },
    { text: '入乎其内，故能写之；出乎其外，故能观之。', author: '王国维', source: '《人间词话》', use: '谈体验与反思的双重视角', itemId: 'poetics-renjian' },
    { text: '文章合为时而著，歌诗合为事而作。', author: '白居易', source: '《与元九书》', use: '谈写作的现实关怀与公共责任', itemId: 'poetics-bai' },
    { text: '修辞立其诚。', author: '《周易》', source: '《乾·文言》', use: '谈广告表达、证据与伦理边界', itemId: 'rhetoric-ethic' },
    { text: '问渠那得清如许？为有源头活水来。', author: '朱熹', source: '《观书有感·其一》', use: '谈持续阅读、素材更新与开放学习', itemId: 'bridge-media' },
    { text: '纸上得来终觉浅，绝知此事要躬行。', author: '陆游', source: '《冬夜读书示子聿》', use: '谈真实场景、实践与知行合一', itemId: 'writing-feature' },
    { text: '删繁就简三秋树，领异标新二月花。', author: '郑板桥', source: '题书斋联', use: '谈信息取舍与原创表达', itemId: 'rhetoric-concise' },
    { text: '不畏浮云遮望眼，自缘身在最高层。', author: '王安石', source: '《登飞来峰》', use: '谈超越流量与短期噪声的判断', itemId: 'thinking-multi' },
    { text: '千淘万漉虽辛苦，吹尽狂沙始到金。', author: '刘禹锡', source: '《浪淘沙·其八》', use: '谈证据筛选与长期打磨', itemId: 'thinking-source' },
    { text: '不愤不启，不悱不发。', author: '孔子', source: '《论语·述而》', use: '谈问题驱动教学与互动设计', itemId: 'bridge-business' }
  ],

  timeline: [
    { year: '约 501—？', title: '《文心雕龙》成书', text: '刘勰以五十篇建立文章学与批评体系。', itemId: 'poetics-wenxin' },
    { year: '约 513', title: '钟嵘《诗品》成书', text: '以滋味、直寻与三品论诗，评论五言诗源流。', itemId: 'poetics-shipin' },
    { year: '1070 前后', title: '《六一诗话》流传', text: '欧阳修以随笔谈诗，开启宋代诗话传统。', itemId: 'poetics-liuyi' },
    { year: '1229 前后', title: '《沧浪诗话》成书', text: '严羽以禅喻诗，提出妙悟与别材别趣。', itemId: 'poetics-canglang' },
    { year: '1217—1255 间', title: '《论诗三十首》成篇', text: '元好问以七绝评历代诗风，推崇真淳刚健。', itemId: 'poetics-yuanhaowen' },
    { year: '815', title: '白居易作《与元九书》', text: '系统阐明“文章合为时而著”。', itemId: 'poetics-bai' },
    { year: '1908—1909', title: '《人间词话》刊出', text: '王国维提出境界说与造境、写境等命题。', itemId: 'poetics-renjian' },
    { year: '1943', title: '朱光潜《诗论》出版', text: '以现代美学讨论诗的情趣、意象与节奏。', itemId: 'poetics-zhuguangqian' },
    { year: '1996', title: '跨学科语文研究拓展', text: '进入数字与媒介时代后，语文任务不断与真实生活语境连接。' },
    { year: '2022', title: '义务教育课程方案和新课标发布', text: '强调核心素养、真实情境、跨学科学习与综合实践。', itemId: 'bridge-business' },
    { year: '2021—2024', title: '直播电商与创作者经济研究增长', text: '信任、互动、冲动购买、平台角色与传播伦理成为研究焦点。', itemId: 'scene-live' },
    { year: '今日', title: '本地语料库持续生长', text: '通过统一 ID 与来源表，可按课程主题继续增补、修订与重组。', itemId: 'thinking-map' }
  ],

  quiz: [
    {
      id: 'q1',
      question: '“别裁伪体亲风雅，转益多师是汝师”最适合概括下面哪一种创新观？',
      options: ['完全复制成功品牌', '先建立标准，再广泛取法并形成自我', '拒绝一切传统', '只要流量高就值得学习'],
      answer: 1,
      explain: '“别裁”是辨别取舍，“多师”是广泛学习；两者合起来是有判断的继承与转化。',
      itemId: 'poetics-dufu'
    },
    {
      id: 'q2',
      question: '“一语天然万古新，豪华落尽见真淳”与哪条电商文案原则最相通？',
      options: ['形容词越多越显高级', '用具体动作、体验与可核验细节替代空泛夸赞', '只写价格不写产品', '尽量模仿热门句式'],
      answer: 1,
      explain: '真淳要求去掉无效装饰，让经验与事实本身被看见。',
      itemId: 'poetics-yuanhaowen'
    },
    {
      id: 'q3',
      question: '“状难写之景，如在目前；含不尽之意，见于言外”强调什么？',
      options: ['只说抽象概念', '既具体可感，又留有余味', '必须写满所有信息', '使用越生僻越好'],
      answer: 1,
      explain: '上半句要求具体，下半句要求含蓄，两者共同构成有效表达。',
      itemId: 'poetics-liuyi'
    },
    {
      id: 'q4',
      question: '直播后销量上升，你判断“主播是唯一原因”。最需要补上哪项核查？',
      options: ['换一个更响的背景音乐', '检查大促、降价、自然流量等混杂变量', '只看单个好评', '把文案再写得煽情'],
      answer: 1,
      explain: '多个因素可能同时影响销量，因果判断必须排除混杂变量。',
      itemId: 'thinking-causal'
    },
    {
      id: 'q5',
      question: '处理“一键仅退款”争议时，最符合多主体思辨的做法是？',
      options: ['替消费者单方下结论', '只统计商家损失', '比较消费者、商家、平台、物流与监管者的信息、风险和责任', '简单写“各有利弊”'],
      answer: 2,
      explain: '多主体视角要求具体列出各方处境、代价与责任，最后仍需形成公共判断。',
      itemId: 'thinking-multi'
    },
    {
      id: 'q6',
      question: '写出“像云朵一样轻”后，最负责任的下一步是？',
      options: ['再加三个夸张形容词', '补充重量、测试条件或透明说明，防止比喻越过事实', '把它改成“全网最轻”', '把风险说明放进浅灰小字'],
      answer: 1,
      explain: '修辞可以降低理解成本，但不能替代证据或制造虚假承诺。',
      itemId: 'rhetoric-metaphor'
    },
    {
      id: 'q7',
      question: '一篇合格的人物通讯最需要避免哪种写法？',
      options: ['记录一个正在发生的动作', '保留人物直接引语', '用“善良匠人”等标签替代行动与冲突', '交代人物面对的约束'],
      answer: 2,
      explain: '人物不是标签。真实细节、行动与选择才能建立可信的人物弧。',
      itemId: 'writing-feature'
    },
    {
      id: 'q8',
      question: '“诗眼”映射到商品详情页时，哪句话最准确？',
      options: ['所有文案都必须多义', '诗学方法可以无限照搬', '关键动词可帮助聚焦，但交易文案还要承担精确告知，不能只追求余味', '详情页不需要任何结构'],
      answer: 2,
      explain: '跨域迁移既要看见相似结构，也要说明目标域新增的约束。',
      itemId: 'thinking-map'
    },
    {
      id: 'q9',
      question: '非遗联名文案中，“传统”与“现代设计”怎样标明最合适？',
      options: ['全部称为古法原创', '混淆传统工序与现代改良', '分别说明传统工序、当代设计、传承人与授权关系', '只要使用祥云图案即可'],
      answer: 2,
      explain: '准确区分和署名既保护文化真实，也保护消费者判断权。',
      itemId: 'scene-intangible'
    },
    {
      id: 'q10',
      question: '看到“某成分使效率提升 30%”的营销截图，第一步最合理的是？',
      options: ['立即转发', '寻找原始研究并核对样本、方法、比较对象与利益关系', '只看评论区', '把 30% 再放大写成 50%'],
      answer: 1,
      explain: '来源核验要先回到一手材料，并评价方法与口径，而不是被数字本身说服。',
      itemId: 'thinking-source'
    }
  ],

  lab: {
    devices: [
      {
        id: 'metaphor',
        name: '比喻',
        formula: '本体 + 共同特征 + 熟悉喻体 + 证据',
        example: '像云朵一样轻，单手也能稳稳提起。',
        caution: '比喻之后要补一项可核验信息。'
      },
      {
        id: 'synesthesia',
        name: '通感',
        formula: '感官线索 + 跨感官质感 + 使用结果',
        example: '一口像清晨薄雾，先凉，再慢慢回甘。',
        caution: '不要写食品无法核验的医疗或保健功效。'
      },
      {
        id: 'question',
        name: '设问',
        formula: '具体困惑 + 新信息回答 + 下一步动作',
        example: '通勤包里最占地方的是什么？先把折叠后的尺寸看清楚。',
        caution: '问题必须由后文真正回答。'
      },
      {
        id: 'parallel',
        name: '排比',
        formula: '三个同构短句 + 三个不同证据层次 + 收束',
        example: '看得到材质，看得懂用法，看得到结果。',
        caution: '三项不能只替换同义词。'
      },
      {
        id: 'suggestion',
        name: '留白',
        formula: '一个动作 + 一个声音/物象 + 留下解释空间',
        example: '灯亮起时，雨还在檐角慢慢滴。',
        caution: '情绪可留白，价格、规格与限制不可留白。'
      }
    ],
    products: [
      { id: 'tea', name: '高山乌龙茶', fact: '冷泡 6 小时，汤色清亮，果香明显' },
      { id: 'chair', name: '折叠露营椅', fact: '整椅 2.8 千克，单手可提，收纳长 52 厘米' },
      { id: 'book', name: '独立书店夜读会', fact: '周五 20:00—22:00，限 20 人，可自带书' },
      { id: 'bamboo', name: '竹编台灯', fact: '手工编面，可调暖光，每盏纹路略有差异' },
      { id: 'bag', name: '通勤帆布包', fact: '可放 14 英寸电脑，底部加固，净重 420 克' }
    ],
    tones: [
      { id: 'clean', name: '克制', opening: '先把事实说清：', closing: '只把适合的场景与一处限制说在前。' },
      { id: 'story', name: '故事', opening: '从一天里最小的动作开始：', closing: '用一个动作收尾，把判断留给读者。' },
      { id: 'live', name: '直播', opening: '家人们先别急着下单，先看这一个细节：', closing: '规格、限制和售后，我一次讲完。' },
      { id: 'guofeng', name: '国风', opening: '若借一点古意，也应落在实物上：', closing: '传统不是滤镜，而是一道今天仍能说明白的工艺。' }
    ],
    blends: {
      'tea:taste': '像清晨薄雾，先凉，再慢慢回甘。',
      'tea:shape': '茶叶在水中慢慢舒展，像把山间的清晨重新打开。',
      'tea:fact': '冷泡 6 小时，汤色清亮，果香明显。',
      'tea:sense': '冷泡 6 小时后的第一口，像风掠过湿润的树叶。',
      'chair:shape': '椅布被风轻轻托住，像一片停在草地上的云。',
      'chair:fact': '整椅 2.8 千克，单手可提，收纳长 52 厘米。',
      'chair:sense': '从后备箱到草地，一只手，一次展开。',
      'book:shape': '书页在灯下翻动，像为夜晚留出一条安静的小路。',
      'book:fact': '周五 20:00—22:00，限 20 人，可自带书。',
      'book:sense': '把手机调成静音，留给一本书两个小时。',
      'bamboo:shape': '竹篾交错成光，每盏都留下手作的细微偏差。',
      'bamboo:fact': '手工编面，可调暖光，每盏纹路略有差异。',
      'bamboo:sense': '开灯以后，墙面多出一层温润的竹影。',
      'bag:shape': '把一天需要的重量，交给两条加固的肩带。',
      'bag:fact': '可放 14 英寸电脑，底部加固，净重 420 克。',
      'bag:sense': '电脑、书和水杯各就其位，地铁进站时仍能一手稳握。'
    }
  },

  sources: [
    { id: 'src-dufu', type: '古典原典', title: '杜甫《戏为六绝句》', author: '杜甫', year: '唐代', publisher: '传世文本', url: 'https://zh.wikisource.org/wiki/戲為六絕句', note: '以诗论诗；重点使用第六首“别裁伪体亲风雅，转益多师是汝师”。', accessed: '2026-12-21' },
    { id: 'src-yuanhaowen', type: '古典原典', title: '元好问《论诗三十首》', author: '元好问', year: '金代', publisher: '传世文本', url: 'https://zh.wikisource.org/wiki/論詩三十首', note: '绝句体文学批评组诗；重点使用“真淳”“天然”等观念。', accessed: '2026-12-21' },
    { id: 'src-canglang', type: '古典原典', title: '严羽《沧浪诗话》', author: '严羽', year: '南宋', publisher: '传世文本', url: 'https://zh.wikisource.org/wiki/滄浪詩話', note: '含《诗辨》《诗体》《诗法》《诗评》《考证》等部分。', accessed: '2026-12-21' },
    { id: 'src-liuyi', type: '古典原典', title: '欧阳修《六一诗话》', author: '欧阳修', year: '北宋', publisher: '传世文本', url: 'https://zh.wikisource.org/wiki/六一詩話', note: '宋代诗话随笔代表；“状难写之景”条原引梅尧臣语。', accessed: '2026-12-21' },
    { id: 'src-wenxin', type: '古典原典', title: '刘勰《文心雕龙》', author: '刘勰', year: '南朝梁', publisher: '传世文本', url: 'https://zh.wikisource.org/wiki/文心雕龍', note: '涉及神思、风骨、通变、知音等篇章。', accessed: '2026-12-21' },
    { id: 'src-shipin', type: '古典原典', title: '钟嵘《诗品》', author: '钟嵘', year: '南朝梁', publisher: '传世文本', url: 'https://zh.wikisource.org/wiki/詩品', note: '以三品品评五言诗，强调滋味、直寻、情性。', accessed: '2026-12-21' },
    { id: 'src-renjian', type: '古典原典', title: '王国维《人间词话》', author: '王国维', year: '清末民初', publisher: '传世文本', url: 'https://zh.wikisource.org/wiki/人間詞話', note: '境界说、造境与写境、有我之境与无我之境。', accessed: '2026-12-21' },
    { id: 'src-bai', type: '古典原典', title: '白居易《与元九书》', author: '白居易', year: '唐代', publisher: '传世文本', url: 'https://zh.wikisource.org/wiki/與元九書', note: '文学社会功能与讽谕诗观的重要文献。', accessed: '2026-12-21' },
    { id: 'src-qian', type: '现代专著', title: '钱钟书《谈艺录》', author: '钱钟书', year: '1948 初版；后续多次修订', publisher: '中华书局等版本', url: 'https://search.worldcat.org/search?q=谈艺录', note: '札记体诗学与比较文学名著；网站仅作观点提炼与书目指引。', accessed: '2026-12-21' },
    { id: 'src-zhu', type: '现代专著', title: '朱光潜《诗论》', author: '朱光潜', year: '1943 初版', publisher: '三联书店等版本', url: 'https://search.worldcat.org/search?q=诗论+朱光潜', note: '讨论诗的情趣、意象、节奏、声律及与乐画关系。', accessed: '2026-12-21' },
    { id: 'src-lynn-2000', type: '研究论文', title: 'Yan Yu’s Canglang shihua and the Chan – Poetry Analogy', author: 'Richard John Lynn', year: '2000', publisher: 'Comparative Literature: East & West', url: 'https://doi.org/10.1080/25723618.2000.12015282', note: '讨论严羽以禅喻诗及其理论结构。', accessed: '2026-12-21' },
    { id: 'src-luca-2010', type: '研究论文', title: 'Re-figuring Liu Xie’s Carpet: on the Rhetoric of the Wenxin diaolong', author: 'Dinu Luca', year: '2010', publisher: 'Asian Studies', url: 'https://doi.org/10.4312/as.2010.14.3.3-18', note: '对《文心雕龙》修辞与结构的研究。', accessed: '2026-12-21' },
    { id: 'src-yeh-2018', type: '研究专著', title: 'Seven Lectures on Wang Guowei’s Renjian Cihua', author: 'Florence Chia-ying Yeh', year: '2018', publisher: 'Routledge', url: 'https://doi.org/10.4324/9781315108803', note: '叶嘉莹关于《人间词话》的七讲研究。', accessed: '2026-12-21' },
    { id: 'src-cao-2010', type: '研究论文', title: 'Annotations of Yuan Haowen’s Poetry Review 30', author: 'Cao Qian-li', year: '2010', publisher: 'Journal of Jinling Institute of Technology', url: 'https://openalex.org/W2352387485', note: '《论诗三十首》笺注研究；OpenAlex 元数据记录。', accessed: '2026-12-21' },
    { id: 'src-zhang-1996', type: '学位论文', title: 'Zhong Rong’s Shipin and the aesthetic awareness of the Six Dynasties', author: 'Zhang Ai-dong', year: '1996', publisher: 'University of Toronto', url: 'https://openalex.org/W2609623561', note: '从六朝审美意识讨论《诗品》。', accessed: '2026-12-21' },
    { id: 'src-chen-2021', type: '研究论文', title: 'Influencer marketing in China: The roles of parasocial identification, consumer engagement, and inferences of manipulative intent', author: 'Kuan-Ju Chen, Jhih-Syuan (Elaine) Lin, Yan Shan', year: '2021', publisher: 'Journal of Consumer Behaviour', url: 'https://doi.org/10.1002/cb.1945', note: '与直播/种草中的拟社会关系、参与和操控意图有关。', accessed: '2026-12-21' },
    { id: 'src-li-peng-2021', type: '研究论文', title: 'Influencer marketing: purchase intention and its antecedents', author: 'Yi Li, Yangying Peng', year: '2021', publisher: 'Marketing Intelligence & Planning', url: 'https://doi.org/10.1108/mip-04-2021-0104', note: '讨论创作者营销影响购买意愿的前因。', accessed: '2026-12-21' },
    { id: 'src-creator-economy', type: '研究论文', title: 'On the role of social media platforms in the creator economy', author: 'Alexander Bleier, Beth L. Fossen, Michal Shapira', year: '2024', publisher: 'International Journal of Research in Marketing', url: 'https://doi.org/10.1016/j.ijresmar.2024.06.006', note: '平台、创作者与商业生态之间的关系。', accessed: '2026-12-21' },
    { id: 'src-yang-2024', type: '研究论文', title: 'Exploring the influence of live streaming on consumer purchase intention: A structural equation modeling approach in the Chinese E-commerce sector', author: 'Gu Yang, Wornchanok Chaiyasoonthorn, Singha Chaveesuk', year: '2024', publisher: 'Acta Psychologica', url: 'https://doi.org/10.1016/j.actpsy.2024.104415', note: '以结构方程模型研究中国直播电商对购买意愿的影响。', accessed: '2026-12-21' },
    { id: 'src-huang-2021', type: '研究论文', title: 'Factors Affecting Chinese Consumers’ Impulse Buying Decision of Live Streaming E-Commerce', author: 'Yue Huang, Lu Suo', year: '2021', publisher: 'Asian Social Science', url: 'https://doi.org/10.5539/ass.v17n5p16', note: '中国消费者直播电商冲动购买影响因素研究。', accessed: '2026-12-21' },
    { id: 'src-mikalef-2020', type: '研究论文', title: 'Seeking Information on Social Commerce: An Examination of the Impact of User- and Marketer-generated Content Through an Eye-tracking Study', author: 'Patrick Mikalef, Kshitij Sharma, Ilias O. Pappas, Michail Giannakos', year: '2020', publisher: 'Information Systems Frontiers', url: 'https://doi.org/10.1007/s10796-020-10034-3', note: '研究社交电商中用户生成内容与商家生成内容。', accessed: '2026-12-21' },
    { id: 'src-yu-2024', type: '研究专章', title: 'Xiaohongshu: Modernizing Social Commerce in China’s Digital Landscape', author: 'Zhixuan Yu', year: '2024', publisher: 'IGI Global', url: 'https://doi.org/10.4018/979-8-3693-2921-4.ch019', note: '小红书与社交电商语境研究。', accessed: '2026-12-21' },
    { id: 'src-interdisciplinary-2025', type: '研究论文', title: 'The Design and Evaluation of Interdisciplinary Assignments in Middle School Chinese Language Education', author: 'Wu Wenting', year: '2025', publisher: 'Journal of Chinese Language Education and Evaluation', url: 'https://doi.org/10.64058/jclee.25.2.09', note: '初中语文跨学科作业设计与评价研究。', accessed: '2026-12-21' },
    { id: 'src-moe-2022', type: '课程文件', title: '教育部关于印发义务教育课程方案和课程标准（2022年版）的通知', author: '中华人民共和国教育部', year: '2022', publisher: '教育部政府门户网站', url: 'http://www.moe.gov.cn/srcsite/A26/s8001/202204/t20220420_619921.html', note: '核心素养导向、真实情境与跨学科学习的重要政策依据。', accessed: '2026-12-21' },
    { id: 'src-metaphor-practice', type: '教学材料', title: '比喻：相似性、喻体与证据边界', author: '文脉商声编写组', year: '2026', publisher: '本库原创教学卡', url: '', note: '古典例句取自岑参《白雪歌送武判官归京》；电商转译为原创教学示例。', accessed: '2026-12-21' },
    { id: 'src-personification-practice', type: '教学材料', title: '比拟：移情与动作观察', author: '文脉商声编写组', year: '2026', publisher: '本库原创教学卡', url: '', note: '古典例句取自杜甫《春望》；电商转译为原创教学示例。', accessed: '2026-12-21' },
    { id: 'src-parallel-practice', type: '教学材料', title: '对偶与排比：结构与信息层级', author: '文脉商声编写组', year: '2026', publisher: '本库原创教学卡', url: '', note: '古典例句取自杜甫《绝句》；电商转译为原创教学示例。', accessed: '2026-12-21' },
    { id: 'src-concise-practice', type: '教学材料', title: '炼字与含蓄：信息密度训练', author: '文脉商声编写组', year: '2026', publisher: '本库原创教学卡', url: '', note: '古典例句取自王安石《泊船瓜洲》；电商转译为原创教学示例。', accessed: '2026-12-21' },
    { id: 'src-suggestion-practice', type: '教学材料', title: '留白与言外之意', author: '文脉商声编写组', year: '2026', publisher: '本库原创教学卡', url: '', note: '古典例句取自李白《黄鹤楼送孟浩然之广陵》。', accessed: '2026-12-21' },
    { id: 'src-synesthesia-practice', type: '教学材料', title: '通感：感官迁移与体验', author: '文脉商声编写组', year: '2026', publisher: '本库原创教学卡', url: '', note: '古典例句取自白居易《琵琶行》。', accessed: '2026-12-21' },
    { id: 'src-allusion-practice', type: '教学材料', title: '用典与互文', author: '文脉商声编写组', year: '2026', publisher: '本库原创教学卡', url: '', note: '古典例句取自李商隐《锦瑟》。', accessed: '2026-12-21' },
    { id: 'src-question-practice', type: '教学材料', title: '设问与反问', author: '文脉商声编写组', year: '2026', publisher: '本库原创教学卡', url: '', note: '古典例句取自李煜《虞美人》。', accessed: '2026-12-21' },
    { id: 'src-contrast-practice', type: '教学材料', title: '对照与反衬', author: '文脉商声编写组', year: '2026', publisher: '本库原创教学卡', url: '', note: '古典例句取自杜甫《自京赴奉先县咏怀五百字》。', accessed: '2026-12-21' },
    { id: 'src-ethics-practice', type: '教学材料', title: '修辞边界与反误导清单', author: '文脉商声编写组', year: '2026', publisher: '本库原创教学卡', url: '', note: '为教学目的编写的合规与伦理检查清单，不构成法律意见。', accessed: '2026-12-21' },
    { id: 'src-source-practice', type: '教学材料', title: '来源核验与证据分层工作流', author: '文脉商声编写组', year: '2026', publisher: '本库原创教学卡', url: '', note: '为跨学科资料检索、引用和事实核验编写的通用方法卡。', accessed: '2026-12-21' }
  ]
};
