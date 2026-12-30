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

/*
 * 文脉商声 · 学生门户扩展资料
 * 与 data.js 中的诗学、修辞、电商场景和写作方法共同组成课程资料库。
 * 核验日期：2026-12-22
 */
window.WENMAI_CONTENT = {
  meta: {
    title: '语文 × 电商跨学科语料库',
    subtitle: '阅读 · 写作 · 人物 · AI · 电商',
    accountCount: 80,
    updatedAt: '2026-12-22',
    schedule: '每日自动检索更新'
  },

  categories: [
    { id: 'featured', label: '精选', icon: '精' },
    { id: 'people', label: '人物', icon: '人' },
    { id: 'ai', label: 'AI', icon: '智' },
    { id: 'ecommerce', label: '电商', icon: '商' },
    { id: 'rhetoric', label: '修辞', icon: '辞' },
    { id: 'quotes', label: '句子', icon: '句' },
    { id: 'writing', label: '范文', icon: '写' },
    { id: 'current', label: '时事', icon: '时' },
    { id: 'classics', label: '古典', icon: '古' },
    { id: 'tech', label: '科技', icon: '科' }
  ],

  materials: [
    /* -------------------- 电商企业家 -------------------- */
    {
      id: 'person-jack-ma',
      type: 'person',
      title: '马云：把“相信”翻译成平台规则',
      subtitle: '阿里巴巴创始人 · 电商人物',
      categories: ['featured', 'people', 'ecommerce'],
      tags: ['阿里巴巴', '平台', '创业', '演讲'],
      summary: '从英语教师到平台创业者，马云最值得分析的并非传奇叙事，而是他如何用“让天下没有难做的生意”凝聚组织，并把愿景转成平台、支付与信用基础设施。',
      cover: { glyph: '马', accent: '#c4553f', soft: '#faebe7' },
      readTime: 6,
      facts: [
        '1964 年出生于浙江杭州，早年曾任英语教师。',
        '1999 年与团队创办阿里巴巴，随后发展淘宝、支付宝等业务。',
        '2019 年卸任阿里巴巴集团董事局主席。'
      ],
      sections: [
        { heading: '人物起点', text: '公开经历中，马云多次强调语言、沟通与跨文化理解的重要性。英语并非只让他“会说”，也让他较早接触不同市场中的信任与交易方式。' },
        { heading: '关键选择', text: '阿里巴巴早期面对的是中国中小企业难以被海外买家看见的问题。平台叙事之所以有效，在于它没有只谈技术，而是把抽象网络转成“生意能不能更容易做成”的具体承诺。' },
        { heading: '写作切口', text: '写马云时，可以避开“成功学”套话，选择一个具体矛盾：如何让陌生人愿意先付款、如何让商家相信评价体系、愿景口号怎样落到规则和产品。人物弧光来自选择与代价，而不是财富数字。' }
      ],
      model: '真正有说服力的愿景，不是声音最大的一句话，而是能让交易双方都愿意迈出第一步的规则。',
      prompt: '以“一句愿景如何变成一套规则”为中心，写一则 300 字人物通讯短评。',
      sourceIds: ['src-alibaba-history', 'src-west-entrepreneurship'],
      related: ['person-colin-huang', 'topic-platform', 'guide-feature']
    },
    {
      id: 'person-richard-liu',
      type: 'person',
      title: '刘强东：重资产选择怎样形成京东的差异',
      subtitle: '京东创始人 · 供应链与人物评传',
      categories: ['people', 'ecommerce'],
      tags: ['京东', '供应链', '长期主义', '重资产'],
      summary: '京东从线下柜台转向线上零售后，自建物流与供应链成为其鲜明选择。它带来体验优势，也带来长期成本压力，是练习“优点—代价”双面分析的典型人物。',
      cover: { glyph: '刘', accent: '#b85742', soft: '#fae9e5' },
      readTime: 5,
      facts: [
        '1974 年出生于江苏宿迁。',
        '1998 年创办京东，2004 年前后转向电子商务。',
        '京东逐步发展自营零售、仓储配送与供应链服务。'
      ],
      sections: [
        { heading: '关键矛盾', text: '轻资产平台强调扩张速度，自建物流则要先承担仓储、人力和网络建设成本。刘强东的创业叙事常围绕“配送体验是否值得重投入”展开。' },
        { heading: '人物写法', text: '不要只把“自建物流”写成正确答案。应写出它解决的配送、破损和时效问题，也写出长期亏损、规模管理与效率约束。' },
        { heading: '表达转译', text: '电商文案中常把“重投入”包装成“品质保障”。文字应继续追问：投入具体落在哪一环？消费者如何感知？成本最终由谁承担？' }
      ],
      model: '重资产不是一句“有底气”，而是把未来多年利润押在一个尚未被证明的体验判断上。',
      prompt: '对比平台模式与自营模式，各写一条优势、一条代价和一条适用商品类型。',
      sourceIds: ['src-jd-rural', 'src-live-review'],
      related: ['person-wang-xing', 'topic-platform', 'guide-feature']
    },
    {
      id: 'person-colin-huang',
      type: 'person',
      title: '黄峥：拼多多如何重组“人、货、场”',
      subtitle: '拼多多创始人 · 社交电商',
      categories: ['people', 'ecommerce'],
      tags: ['拼多多', '社交电商', '农业', '需求聚合'],
      summary: '拼多多把社交关系、拼团与推荐机制引入电商，降低部分商品触达用户的成本，也引发关于低价、质量与平台责任的持续讨论。',
      cover: { glyph: '黄', accent: '#d45b46', soft: '#fbe8e3' },
      readTime: 5,
      facts: [
        '1980 年出生于浙江杭州，毕业于浙江大学。',
        '2015 年创办拼多多，平台以拼团和社交传播迅速增长。',
        '2021 年卸任拼多多董事长，研究方向转向农业科技与食品科学。'
      ],
      sections: [
        { heading: '模式创新', text: '传统货架电商常从搜索开始，拼团则把需求聚合与社交分享前置。它改变了流量入口，也改变了商家与用户之间的表达方式。' },
        { heading: '争议意识', text: '低价和高效并不自动意味着优质。写平台创新时，应同时考察商家利润、商品质量、售后成本与消费者权益。' },
        { heading: '人物切口', text: '黄峥的路径提醒写作者：企业家不是在“商业”与“技术”之间二选一，而是把农产品流通、需求预测和社会关系同时放进系统设计。' }
      ],
      model: '当入口从搜索框变成关系链，被重写的不只是流量，还有谁有资格被看见。',
      prompt: '用“用户—商家—平台—农户”四方视角，为社交电商写一段 200 字利弊评析。',
      sourceIds: ['src-peng-2021', 'src-west-entrepreneurship'],
      related: ['person-yu-minhong', 'topic-platform', 'topic-live']
    },
    {
      id: 'person-zhang-yiming',
      type: 'person',
      title: '张一鸣：推荐算法如何成为新的内容编辑',
      subtitle: '字节跳动创始人 · 内容平台',
      categories: ['people', 'ai', 'ecommerce'],
      tags: ['字节跳动', '算法推荐', '短视频', '内容'],
      summary: '从今日头条到抖音，张一鸣所代表的平台路径把信息分发从人工编辑部分转向算法推荐，也带来内容质量、信息茧房与平台治理议题。',
      cover: { glyph: '张', accent: '#4e6791', soft: '#e9eef6' },
      readTime: 5,
      facts: [
        '1983 年出生于福建龙岩。',
        '2012 年创办字节跳动，推出今日头条等产品。',
        '2021 年卸任字节跳动首席执行官。'
      ],
      sections: [
        { heading: '平台变化', text: '编辑决定什么上头条，算法则根据行为信号不断调整分发。效率提高的同时，反馈回路也可能放大情绪和偏好。' },
        { heading: '议论文切口', text: '“算法懂我”与“算法限制我”可以同时成立。高质量讨论应说明指标目标、用户选择权、内容多样性与外部监督。' },
        { heading: '与语文的连接', text: '标题、封面和前三秒画面都在向算法与用户同时发信号。写作需要理解平台机制，但不能把迎合指标当作唯一标准。' }
      ],
      model: '算法能估计一次停留，却无法自动判断什么内容值得一个人长期记住。',
      prompt: '围绕“推荐算法是否让选择更多”写一段让步反驳，必须包含一个反例和一个限定条件。',
      sourceIds: ['src-kuaishou-platform', 'src-chen-2021'],
      related: ['topic-algorithm', 'person-hinton', 'topic-ai-writing']
    },
    {
      id: 'person-dong-mingzhu',
      type: 'person',
      title: '董明珠：企业家走进直播间之后',
      subtitle: '格力电器 · 企业家 IP 与直播电商',
      categories: ['featured', 'people', 'ecommerce'],
      tags: ['董明珠', '格力', '企业家IP', '直播'],
      summary: '董明珠长期为格力品牌发声，并亲自参与直播与新零售尝试。她是观察“企业家个人形象如何与产品证据绑定”的典型样本。',
      cover: { glyph: '董', accent: '#be5d45', soft: '#fae9e4' },
      readTime: 5,
      facts: [
        '1954 年出生，长期在格力电器工作，后担任董事长兼总裁。',
        '格力以空调制造和渠道体系为人熟知。',
        '2020 年前后，董明珠多次参与线上直播与渠道新零售探索。'
      ],
      sections: [
        { heading: '人物标签之外', text: '“强势”“直率”只是表面印象。更有价值的问题是：制造商负责人为什么要亲自出镜？渠道变化、品牌信任与用户沟通之间有什么关系？' },
        { heading: '直播中的说服', text: '企业家出镜能提供身份背书，但身份不能替代参数与体验。镜头前真正有效的表达，是把材料、工艺、能耗、售后等事实讲清。' },
        { heading: '写作提示', text: '评论企业家 IP 时，既写它缩短了品牌与用户距离，也写个人声誉可能遮蔽组织问题，避免把创始人变成品牌唯一证据。' }
      ],
      model: '企业家可以为企业打开镜头，但不能替产品完成验证。',
      prompt: '为董明珠直播写一则 200 字人物简报，至少包含一次渠道变化、一项产品事实和一项风险。',
      sourceIds: ['src-live-review', 'src-ceo-persona'],
      related: ['person-li-jiaqi', 'guide-live', 'news-dong']
    },
    {
      id: 'person-lei-jun',
      type: 'person',
      title: '雷军：发布会语言怎样把参数变成故事',
      subtitle: '小米创始人 · 产品叙事',
      categories: ['people', 'ecommerce', 'rhetoric'],
      tags: ['雷军', '小米', '发布会', '产品叙事'],
      summary: '雷军与小米的发布会、社交媒体表达具有鲜明个人风格。分析重点应是“对比参照、参数翻译、用户关系”如何共同服务于产品叙事。',
      cover: { glyph: '雷', accent: '#c86b2d', soft: '#fbede2' },
      readTime: 4,
      facts: [
        '1969 年出生于湖北仙桃。',
        '2010 年创办小米，强调高性价比与用户参与。',
        '小米逐步从手机扩展到智能硬件与生态链产品。',
        '2021 年小米宣布进入智能电动汽车领域，2024 年发布首款汽车产品。'
      ],
      sections: [
        { heading: '叙事方法', text: '发布会常把新参数放进旧参照：与上一代比、与行业平均比、与用户熟悉场景比。比较越清楚，参数越容易被理解。' },
        { heading: '发布会叙事链', text: '一场有效的产品发布并不是参数表朗读。它通常先指出一个具体使用困境，再建立用户熟悉的参照，随后用实验、场景或数据把参数翻译成结果，最后才给出价格、适用对象和限制条件。学习者应拆解这条信息链，而不是只模仿口头禅。' },
        { heading: '创始人出镜的双重效应', text: '创始人亲自讲述产品，可以缩短品牌与用户之间的距离，也能让技术选择带上个人信誉。但个人表达越鲜明，责任绑定越强：产品表现、售后兑现和公开承诺都会回到讲述者本人。魅力带来注意力，制度与履约才形成长期信任。' },
        { heading: '风险边界', text: '对比必须同口径，语言幽默不能遮盖限制条件。“遥遥领先”式绝对化表达若缺少测试说明，容易引发误导。' },
        { heading: '模仿练习', text: '学习的是信息组织，而不是复制口吻：先找到用户痛点，再给参照，再上证据，最后交代价格和适用对象。' },
        { heading: '一材多用的论证方向', text: '同一人物材料可用于“表达与受众”“创新与证据”“企业家责任”“个人品牌与组织信用”。使用时要根据题目改变论据重心，不能把所有题目都写成“他很努力所以成功”。' }
      ],
      model: '好参数不是说出来，而是让听众在心里找到一个可以安放它的参照物。',
      prompt: '选择一件普通商品，模仿发布会结构写 4 句话：痛点、参照、证据、边界。',
      sourceIds: ['src-live-review', 'src-rhetoric-advertising'],
      related: ['guide-live', 'rhetoric-contrast', 'topic-live']
    },
    {
      id: 'person-yu-minhong',
      type: 'person',
      title: '俞敏洪：在行业转折中重新学习表达',
      subtitle: '新东方、东方甄选 · 转型与助农',
      categories: ['featured', 'people', 'ecommerce'],
      tags: ['俞敏洪', '东方甄选', '转型', '助农'],
      summary: '新东方业务调整后，俞敏洪与团队转向直播电商，东方甄选以知识型直播和农产品为特色。这个案例适合讨论个人韧性、组织转型与内容能力迁移。',
      cover: { glyph: '俞', accent: '#a75d38', soft: '#f7eae3' },
      readTime: 6,
      facts: [
        '1962 年出生于江苏江阴。',
        '1993 年创办新东方，长期从事教育与英语教学。',
        '2021 年后，新东方探索直播电商，东方甄选以农产品和知识型讲解受到关注。'
      ],
      sections: [
        { heading: '能力迁移', text: '教师的核心能力并不只属于教室：解释复杂概念、控制节奏、建立信任，在直播中也能转化为内容能力。' },
        { heading: '助农议题', text: '农产品直播不只是“文化+带货”。还应考察供应链、品控、价格、农户收益与消费者预期，避免把人文表达当作交易问题的替代品。' },
        { heading: '人物弧线', text: '人物通讯不必写成励志神话。转折的张力来自不确定性：旧能力是否仍有效？新行业是否真正需要这些能力？代价是什么？' }
      ],
      model: '转型不是把过去清零，而是重新回答：我曾经擅长的东西，还能为谁解决什么问题？',
      prompt: '以“一个英语老师为什么能在直播间讲产品”为题，写一则 300 字人物通讯。',
      sourceIds: ['src-live-review', 'src-peng-2021'],
      related: ['news-yu', 'guide-feature', 'topic-live']
    },
    {
      id: 'person-ding-lei',
      type: 'person',
      title: '丁磊：从门户到严选，编辑眼光如何进入电商',
      subtitle: '网易创始人 · 精品电商',
      categories: ['people', 'ecommerce'],
      tags: ['丁磊', '网易', '严选', '选品'],
      summary: '网易从门户、游戏扩展到电商与音乐。网易严选的“精选”思路把编辑式选品引入零售：先替用户减少选择，再用品牌与供应链回应质量期待。',
      cover: { glyph: '丁', accent: '#b14737', soft: '#f8e8e4' },
      readTime: 4,
      facts: [
        '1971 年出生于浙江宁波。',
        '1997 年创办网易，业务覆盖门户、游戏、音乐等领域。',
        '2016 年推出网易严选，采用精选商品与自有品牌模式。'
      ],
      sections: [
        { heading: '编辑思维', text: '货架电商让用户自己搜索，精选电商则先由平台做一轮筛选。它降低了决策负担，也把更大责任交给选品者。' },
        { heading: '商业写作', text: '“严选”不是形容词，而是可检验的流程：供应商标准、检测、定价、售后与迭代机制。' },
        { heading: '思辨问题', text: '平台替用户选择，是提供专业服务，还是限制比较？答案取决于信息透明度与用户能否退出。' }
      ],
      model: '“精选”的价值不在于替用户决定，而在于让被选中的理由公开可见。',
      prompt: '为一家“精选型”商店设计 3 条选品标准，并说明每条标准可能牺牲什么。',
      sourceIds: ['src-platform-entrepreneurship', 'src-rhetoric-advertising'],
      related: ['person-colin-huang', 'topic-platform', 'guide-product']
    },
    {
      id: 'person-wang-xing',
      type: 'person',
      title: '王兴：本地生活平台如何连接“每一次出门”',
      subtitle: '美团创始人 · 服务零售',
      categories: ['people', 'ecommerce'],
      tags: ['王兴', '美团', '本地生活', '平台'],
      summary: '美团从团购扩展到外卖、到店与即时零售。王兴的创业路径适合分析“高频需求、双边网络和履约系统”如何共同构成服务电商。',
      cover: { glyph: '王', accent: '#356e67', soft: '#e6f1ee' },
      readTime: 5,
      facts: [
        '1979 年出生于福建龙岩，毕业于清华大学。',
        '2010 年创办美团，最初切入本地生活团购。',
        '美团后来扩展到外卖、到店、酒旅与即时零售等业务。'
      ],
      sections: [
        { heading: '平台结构', text: '服务电商同时连接消费者、商家和骑手。任何一项体验失衡，都可能让“便利”转嫁为另一方的成本。' },
        { heading: '写作视角', text: '人物评传不仅要写平台规模，也要写城市密度、履约时间、算法调度与劳动保障之间的关系。' },
        { heading: '多主体训练', text: '同一份外卖订单，消费者看速度，商家看抽成与流量，骑手看时间与路线，平台看履约效率。多视角能让评论摆脱单一赞歌。' }
      ],
      model: '本地生活平台的边界，不在屏幕里，而在每一单能否准时抵达的街巷中。',
      prompt: '围绕“30 分钟送达”写出消费者、商家、骑手、平台四方的收益与压力，每方 40 字。',
      sourceIds: ['src-platform-entrepreneurship', 'src-live-review'],
      related: ['person-richard-liu', 'topic-platform', 'guide-feature']
    },
    {
      id: 'person-li-jiaqi',
      type: 'person',
      title: '李佳琦：直播话术的说服力与边界',
      subtitle: '美妆主播 · 口语传播与职业伦理',
      categories: ['people', 'ecommerce', 'rhetoric'],
      tags: ['李佳琦', '直播', '口语传播', '信任'],
      summary: '李佳琦是直播电商发展的标志性主播之一。其快速建立场景、演示产品和使用口号的能力值得研究，但职业表达也必须接受真实性、尊重与消费者权益的检验。',
      cover: { glyph: '李', accent: '#b24e62', soft: '#f8e7ec' },
      readTime: 5,
      facts: [
        '从线下美妆销售逐步进入直播电商行业。',
        '以高密度讲解、试色演示和情绪节奏形成鲜明直播风格。',
        '行业争议表明，主播影响力越大，真实性、尊重和专业核验责任越重。'
      ],
      sections: [
        { heading: '口语方法', text: '优秀主播会把抽象妆效转成可观察细节：质地、颜色、上脸动作、适用肤色与光线条件，再用短句和重复巩固重点。' },
        { heading: '传播风险', text: '速度、情绪与稀缺感会压缩观众判断时间。绝对化效果、贬低性表达、虚构优惠和隐瞒限制都会破坏信任。' },
        { heading: '评论立场', text: '分析主播时，既不因影响力大而全盘否定，也不因销售成绩高就忽略职业责任。评价的是可核验行为和改进机制。' }
      ],
      model: '直播间里最有力量的重复，不是“快买”，而是把同一条真实依据讲得足够清楚。',
      prompt: '把一段夸张美妆话术改成“有说服力但不越界”的 80 字直播文案。',
      sourceIds: ['src-chen-2021', 'src-live-review'],
      related: ['guide-live', 'rhetoric-ethic', 'topic-live']
    },

    /* -------------------- AI 人物 -------------------- */
    {
      id: 'person-alan-turing',
      type: 'person',
      title: '艾伦·图灵：在机器尚未出现前追问“会思考”',
      subtitle: '计算机科学先驱 · AI 思想源头',
      categories: ['people', 'ai'],
      tags: ['图灵', '图灵机', '图灵测试', '计算'],
      summary: '图灵用数学模型定义“可计算”，又在 1950 年提出以对话行为判断机器智能的思想实验，为人工智能提供了最初的问题框架。',
      cover: { glyph: '图', accent: '#486987', soft: '#e7eef5' },
      readTime: 5,
      facts: [
        '1912 年出生于伦敦，1954 年逝世。',
        '1936 年提出图灵机模型，为现代计算理论奠基。',
        '1950 年发表《计算机器与智能》，提出著名的“模仿游戏”。'
      ],
      sections: [
        { heading: '问题意识', text: '图灵没有先问“机器有没有灵魂”，而是把问题改写为可观察的行为：如果机器能让人无法分辨其是否为机器，我们应当如何定义智能？' },
        { heading: '概念辨析', text: '“会聊天”并不等于“理解一切”。图灵测试考察语言行为，不能单独证明意识、常识、因果理解或道德责任。' },
        { heading: '写作应用', text: '在 AI 时评中借用图灵，可以把空泛的“机器像人”改成更精确的问题：像在哪一层？行为、能力、理解还是责任？' }
      ],
      model: '定义清楚一个问题，往往比仓促给出答案更接近智能。',
      prompt: '为“AI 能通过图灵测试是否就能代替写作者”写一段 120 字概念辨析。',
      sourceIds: ['src-turing-mind', 'src-turing-profile'],
      related: ['person-john-mccarthy', 'topic-ai-writing', 'news-lifei']
    },
    {
      id: 'person-john-mccarthy',
      type: 'person',
      title: '约翰·麦卡锡：为“人工智能”命名的人',
      subtitle: '人工智能先驱 · 达特茅斯会议',
      categories: ['people', 'ai'],
      tags: ['麦卡锡', '人工智能', '达特茅斯', 'Lisp'],
      summary: '麦卡锡在 1950 年代推动“人工智能”成为独立研究领域，并创造 Lisp 语言，把符号推理、逻辑与程序设计带进 AI。',
      cover: { glyph: '麦', accent: '#51687c', soft: '#e9eef2' },
      readTime: 4,
      facts: [
        '1927 年出生，2011 年逝世。',
        '1955 年提出“人工智能”术语，推动 1956 年达特茅斯夏季研究项目。',
        '1958 年发明 Lisp 编程语言，对 AI 与计算机语言影响深远。'
      ],
      sections: [
        { heading: '学科起点', text: '达特茅斯会议的意义在于把分散的控制论、逻辑、语言与计算研究汇聚成一个共同愿景：让机器执行通常需要人类智能的任务。' },
        { heading: '概念边界', text: '“人工智能”从诞生之初就是一个跨学科词。它既涉及数学和工程，也涉及语言、心理与哲学，因而不能只被写成模型竞赛。' },
        { heading: '写作提示', text: '介绍 AI 历史时，用“命名、会议、工具、社区”四个关键词，比简单罗列“某年某人发明”更有解释力。' }
      ],
      model: '一个新领域的诞生，始于一群人决定给尚未解决的问题一个新名字。',
      prompt: '以“AI 为什么从诞生起就需要跨学科”为中心，列出三个学科并各写一句作用。',
      sourceIds: ['src-mccarthy-ai', 'src-mccarthy-profile'],
      related: ['person-alan-turing', 'topic-ai-writing', 'news-lifei']
    },
    {
      id: 'person-geoffrey-hinton',
      type: 'person',
      title: '杰弗里·辛顿：在冷门时坚持神经网络的人',
      subtitle: '深度学习先驱 · 图灵奖与诺贝尔物理学奖',
      categories: ['featured', 'people', 'ai'],
      tags: ['辛顿', '深度学习', '神经网络', '图灵奖'],
      summary: '辛顿长期研究神经网络，与同伴推动深度学习复兴。他的经历既说明坚持的价值，也提醒人们关注 AI 风险与科学家的公共责任。',
      cover: { glyph: '辛', accent: '#3e69a0', soft: '#e5edf7' },
      readTime: 6,
      facts: [
        '1947 年出生于英国。',
        '与 Alex Krizhevsky、Ilya Sutskever 在 ImageNet 竞赛中展示深度卷积网络的突破。',
        '2018 年获图灵奖，2024 年与 John Hopfield 共获诺贝尔物理学奖。'
      ],
      sections: [
        { heading: '低谷与坚持', text: '神经网络曾在相当长时期内不被主流看好。辛顿的路径适合训练人物通讯中的“困境—选择—证据”结构，但不应简化成“天才终于被认可”。' },
        { heading: '团队协作', text: 'AlexNet 的成功来自算法、算力与大规模数据的共同条件。写科技创新，要看见合作者与基础设施，避免把成果全部归于单一英雄。' },
        { heading: '公共责任', text: '辛顿后来多次公开讨论 AI 风险。人物弧线由此更完整：创造者不仅展示能力，也参与对后果的讨论。' }
      ],
      model: '坚持不是永远认为自己正确，而是在证据尚未到来时保留继续验证的勇气。',
      prompt: '围绕“个人坚持与团队条件哪个更重要”写一段辩证分析，要求同时使用 AlexNet 案例。',
      sourceIds: ['src-hinton-nobel', 'src-deep-learning-nature'],
      related: ['person-yann-lecun', 'person-yoshua-bengio', 'topic-ai-writing']
    },
    {
      id: 'person-yann-lecun',
      type: 'person',
      title: '杨立昆：让机器学会从世界中学习',
      subtitle: '卷积神经网络 · Meta 首席 AI 科学家',
      categories: ['people', 'ai'],
      tags: ['杨立昆', 'CNN', '深度学习', 'Meta'],
      summary: '杨立昆以卷积神经网络研究闻名，长期主张机器需要通过观察与交互形成世界模型，而非只依赖文本预测。',
      cover: { glyph: '杨', accent: '#4b6790', soft: '#e7edf5' },
      readTime: 5,
      facts: [
        '出生于法国，后在多国从事 AI 研究。',
        '卷积神经网络在图像识别中的奠基性研究者之一。',
        '2018 年与辛顿、本吉奥共获图灵奖，后任 Meta 首席 AI 科学家。'
      ],
      sections: [
        { heading: '技术思想', text: '卷积网络通过局部感受、权重共享与层级结构处理图像，比逐像素记忆更接近视觉系统对边缘、纹理与形状的提取。' },
        { heading: '争议焦点', text: '围绕大语言模型是否能通向通用智能存在不同判断。杨立昆强调世界模型、持续学习与感知交互，适合训练学生比较不同技术路线。' },
        { heading: '议论文用法', text: '不要用“谁对谁错”概览争论，而应写清双方对“智能”的定义、所重证据和可能预测，让论证回到概念本身。' }
      ],
      model: '语言可以描述世界，但真正理解世界，还需要知道一个动作会带来什么变化。',
      prompt: '比较“文本预测”和“世界模型”两种路径，各写一个优势、一个未知问题。',
      sourceIds: ['src-deep-learning-nature', 'src-turing-ai-pioneers'],
      related: ['person-geoffrey-hinton', 'person-yoshua-bengio', 'topic-ai-writing']
    },
    {
      id: 'person-yoshua-bengio',
      type: 'person',
      title: '约书亚·本吉奥：从神经网络到 AI 安全',
      subtitle: 'Mila 科学总监 · 深度学习先驱',
      categories: ['people', 'ai'],
      tags: ['本吉奥', '深度学习', 'AI安全', 'Mila'],
      summary: '本吉奥是深度学习奠基者之一，近年持续呼吁关注 AI 的社会影响与安全治理，体现了科学家从技术突破走向公共责任的角色变化。',
      cover: { glyph: '本', accent: '#4b6f94', soft: '#e7eef5' },
      readTime: 4,
      facts: [
        '加拿大计算机科学家，Mila 联合创始人。',
        '在神经语言模型、注意力机制与深度学习理论方面贡献突出。',
        '2018 年与辛顿、杨立昆共获图灵奖，后持续参与 AI 安全讨论。'
      ],
      sections: [
        { heading: '贡献线索', text: '从早期神经网络到现代生成模型，本吉奥的研究跨越多个阶段。高维表示、注意力与序列建模，使机器能更好处理语言与复杂结构。' },
        { heading: '公共转向', text: '科学家的责任不止于发表成果，也包括解释风险、参与标准讨论和提醒社会关注弱势群体。' },
        { heading: '写作启发', text: '写人物时可设置“研究目标的变化”：从让机器更聪明，到让系统更可靠、更可治理，人物思想因此而成长。' }
      ],
      model: '技术成熟之后，真正困难的问题从“能不能做到”转向“应不应该这样做”。',
      prompt: '为本吉奥写一则 150 字人物简讯，必须包含一项学术贡献和一项公共行动。',
      sourceIds: ['src-deep-learning-nature', 'src-turing-ai-pioneers'],
      related: ['person-geoffrey-hinton', 'person-yann-lecun', 'topic-ai-writing']
    },
    {
      id: 'person-fei-fei-li',
      type: 'person',
      title: '李飞飞：把 ImageNet 做成共同基础设施',
      subtitle: '斯坦福教授 · 以人为本的 AI',
      categories: ['featured', 'people', 'ai'],
      tags: ['李飞飞', 'ImageNet', '计算机视觉', '以人为本'],
      summary: '李飞飞领导构建大规模图像数据集 ImageNet，推动视觉识别研究发展；她又持续倡导“以人为本的 AI”，强调技术应回应人的尊严、创造与教育。',
      cover: { glyph: '李', accent: '#3b7a75', soft: '#e3f0ed' },
      readTime: 6,
      facts: [
        '斯坦福大学计算机科学教授，斯坦福以人为本人工智能研究院联合院长。',
        '领导 ImageNet 项目，为大尺度视觉识别研究提供关键数据基础。',
        '著有多部面向公众的 AI 作品，长期参与 AI 伦理与公共讨论。'
      ],
      sections: [
        { heading: '数据的力量', text: 'ImageNet 不是单一算法，而是集体标注、分类体系和长期协作形成的基础设施。它让全球研究者能在同一尺度上比较模型。' },
        { heading: '从技术到人', text: '李飞飞强调 AI 不只是效率工具，也关乎医疗、教育、照护和人的尊严。这个视角可以与“AI 是否会写作”形成对照：工具价值最终要回到人的发展。' },
        { heading: '写作方法', text: '写基础工程人物，重点不在“一夜成名”，而在如何调动跨机构协作、如何保证数据标准、如何让成果被更多团队使用。' }
      ],
      model: '有些贡献不站在舞台中央，却为后来所有登上舞台的人铺好地面。',
      prompt: '写一则“ImageNet 如何改变研究协作方式”的人物简讯，300 字以内，不虚构人物对话。',
      sourceIds: ['src-imagenet-paper', 'src-lifei-stanford'],
      related: ['news-lifei', 'person-andrew-ng', 'topic-ai-writing']
    },
    {
      id: 'person-andrew-ng',
      type: 'person',
      title: '吴恩达：把 AI 教育做成开放课堂',
      subtitle: 'Coursera 联合创始人 · AI 教育',
      categories: ['people', 'ai', 'writing'],
      tags: ['吴恩达', '机器学习', '在线教育', 'AI素养'],
      summary: '吴恩达既是机器学习研究者，也是 AI 教育推广者。他通过在线课程和开放学习资源，让原本门槛较高的机器学习进入更多学习者视野。',
      cover: { glyph: '吴', accent: '#527897', soft: '#e8eff5' },
      readTime: 5,
      facts: [
        '斯坦福大学兼职教授，Coursera 联合创始人。',
        '曾领导 Google Brain 项目，并参与创办 deeplearning.ai。',
        '长期通过在线课程普及机器学习与生成式 AI 知识。'
      ],
      sections: [
        { heading: '教育创新', text: '在线课程把名师讲解、练习和同伴学习带上网络，但也对自律、设备和反馈质量提出新要求。技术扩大机会的同时，也会复制新的差距。' },
        { heading: '人物价值', text: '吴恩达的公共形象连接“研究者”和“老师”两种角色。将艰深概念拆成可掌握步骤，是一种与写作相通的结构能力。' },
        { heading: '课堂连接', text: '学生可以把吴恩达作为“如何把复杂知识讲清楚”的案例：先给直观问题，再给术语，再示范步骤，最后说明限制。' }
      ],
      model: '知识的门槛，有时不是内容太深，而是没有人愿意从学习者真正不懂的地方讲起。',
      prompt: '把一个 AI 术语改写成面向初中生的三句话解释，并说明你省去了什么、保留了什么。',
      sourceIds: ['src-andrew-ng-coursera', 'src-ai-literacy-students'],
      related: ['topic-ai-writing', 'guide-feature', 'news-lifei']
    },
    {
      id: 'person-liang-wenfeng',
      type: 'person',
      title: '梁文锋与 DeepSeek：少露面，用产品说话',
      subtitle: '深度求索创始人 · 大模型',
      categories: ['featured', 'people', 'ai'],
      tags: ['梁文锋', 'DeepSeek', '大模型', '开源'],
      summary: '在公开资料较少的条件下，DeepSeek 因模型与产品受到广泛关注。关于梁文锋的可靠叙事应回归公开经历、团队路径、模型能力与开放策略，避免虚构“神隐天才”细节。',
      cover: { glyph: '梁', accent: '#526ca5', soft: '#e8ecf6' },
      readTime: 5,
      facts: [
        '公开资料显示，梁文锋具有计算机与量化投资相关经历。',
        '深度求索（DeepSeek）成立于 2023 年，持续发布大模型研究成果。',
        'DeepSeek-V3、R1 等模型在 2024—2025 年获得广泛技术讨论。'
      ],
      sections: [
        { heading: '可靠叙事', text: '与曝光度很高的企业家不同，梁文锋的公开访谈和可核验个人材料有限。人物写作应明确证据边界，把“低调”“天才”等评价与事实分开。' },
        { heading: '团队路径', text: 'DeepSeek 受关注的原因包括模型性能、工程优化、研究论文与开放策略讨论。与其孤立地写创始人，不如写团队如何把有限工程资源集中到模型效率。' },
        { heading: '时事评论', text: 'AI 竞争不应只用“赢了谁”“超过谁”描述。更有价值的讨论是：算力效率、开放共享、推理成本、安全治理与普通用户的使用方式。' }
      ],
      model: '当公开信息很少时，严谨写作的第一步不是补想象，而是标明未知。',
      prompt: '以“当人物很少公开发声，写作者如何保持真实”为题，列出 5 条采写与引用规范。',
      sourceIds: ['src-deepseek-official', 'src-deepseek-r1'],
      related: ['news-liang', 'person-wang-xingxing', 'topic-ai-writing']
    },
    {
      id: 'person-wang-xingxing',
      type: 'person',
      title: '王兴兴：从实验室样机到机器人产品',
      subtitle: '宇树科技创始人 · 具身智能',
      categories: ['people', 'ai'],
      tags: ['王兴兴', '宇树科技', '机器人', '具身智能'],
      summary: '王兴兴创办宇树科技，把四足机器人和人形机器人从实验室样机推进到更易获得的产品形态。适合讨论工程迭代、成本控制与科技创业。',
      cover: { glyph: '王', accent: '#3d706b', soft: '#e4f0ee' },
      readTime: 5,
      facts: [
        '王兴兴毕业于浙江理工大学，并具有机器人相关研究经历。',
        '2016 年创办宇树科技，发展四足机器人产品。',
        '近年来，公司持续推进人形机器人产品与运动控制研究。'
      ],
      sections: [
        { heading: '工程与表达', text: '机器人视频中的一次稳定行走，背后包含电机、控制、感知、材料与测试。好的人物通讯应把“惊艳画面”拆解为可理解的工程问题。' },
        { heading: '创新路径', text: '科技产品不仅追求最高性能，也要面对成本、可靠性、安全与维护。低成本迭代让技术走出实验室，也可能带来新的使用风险。' },
        { heading: '与 AI 的连接', text: '大模型负责理解和规划，机器人需要把决定转成物理动作。具身智能的关键在于“想得对”与“做得稳”能否同时成立。' }
      ],
      model: '机器人每一次稳稳迈出的步伐，都是算法、硬件和无数次失败测试共同完成的句子。',
      prompt: '为一段机器人行走视频写一则“画面—原理—意义—风险”四段式简讯，200 字。',
      sourceIds: ['src-unitree-official', 'src-ai-literacy-context'],
      related: ['news-wang', 'person-liang-wenfeng', 'topic-platform']
    },
    {
      id: 'person-jensen-huang',
      type: 'person',
      title: '黄仁勋：GPU 如何成为 AI 时代的“基础设施”',
      subtitle: '英伟达创始人 · 加速计算',
      categories: ['people', 'ai'],
      tags: ['黄仁勋', '英伟达', 'GPU', '算力'],
      summary: '黄仁勋领导英伟达从图形芯片走向并行计算平台。CUDA、GPU 与大模型训练需求相互推动，使算力成为理解 AI 产业的重要入口。',
      cover: { glyph: '黄', accent: '#4d7040', soft: '#e9f0e5' },
      readTime: 6,
      facts: [
        '1963 年出生于中国台湾，后移居美国。',
        '1993 年参与创办英伟达并长期担任首席执行官。',
        '推动 GPU 从图形渲染扩展到通用并行计算，服务科学计算与 AI。'
      ],
      sections: [
        { heading: '长期押注', text: 'GPU 最初服务游戏图形，随后被用于并行计算。黄仁勋常强调，真正难以复制的不只是芯片，还有开发者生态和软件工具。' },
        { heading: '人物弧线', text: '英伟达也曾面对市场波动和技术路线质疑。人物评传应从长期研发、开发者关系和生态建设展开，而不是只写股价与发布会皮衣。' },
        { heading: '时事辩论', text: '算力竞争带来创新，也带来能耗、供应集中和地缘风险。评价人物时，可以同时讨论技术贡献、商业垄断与公共治理。' }
      ],
      model: '基础设施真正的力量，是让后来者无需重复修路，就能开始创造。',
      prompt: '以“芯片、软件、开发者”为关键词，写一段 150 字“英伟达为何不只是卖芯片”的说明。',
      sourceIds: ['src-nvidia-official', 'src-nvidia-profile'],
      related: ['news-jensen', 'person-geoffrey-hinton', 'topic-platform']
    },
    {
      id: 'person-demis-hassabis',
      type: 'person',
      title: '德米斯·哈萨比斯：从游戏智能到科学发现',
      subtitle: 'Google DeepMind 联合创始人 · 2024 诺贝尔化学奖',
      categories: ['people', 'ai'],
      tags: ['哈萨比斯', 'DeepMind', 'AlphaFold', '科学AI'],
      summary: '哈萨比斯带领团队从游戏智能研究走向蛋白质结构预测。AlphaFold 与 2024 年诺贝尔化学奖，让“AI 辅助科学发现”成为公共讨论焦点。',
      cover: { glyph: '哈', accent: '#536f91', soft: '#e8eef4' },
      readTime: 5,
      facts: [
        '1976 年出生于英国伦敦。',
        '2010 年参与创办 DeepMind，后任 Google DeepMind 首席执行官。',
        '因 AlphaFold 蛋白质结构预测相关工作，与 John Jumper、David Baker 共获 2024 年诺贝尔化学奖。'
      ],
      sections: [
        { heading: '从游戏到科学', text: 'AlphaGo 让大众看到 AI 在规则游戏中的学习能力，AlphaFold 则把问题推向真实科学：如何从氨基酸序列预测蛋白质三维结构。' },
        { heading: '团队与工具', text: '诺贝尔奖肯定的是成果，不是“机器独立完成科学”。研究者提出问题、设计模型、验证结果，并把预测开放给科学社区。' },
        { heading: '时评写法', text: '评论 AI 科研时，应避免“机器取代科学家”的简单结论。更准确的表达是：AI 改变了假设生成、实验筛选和协作分工。' }
      ],
      model: '科学发现不是答案从天而降，而是更好的工具让人的问题走得更远。',
      prompt: '写一段“AI 在科研中做了什么、没有做什么”的对比说明，各列两项。',
      sourceIds: ['src-hassabis-nobel', 'src-ai-research-review'],
      related: ['person-geoffrey-hinton', 'topic-ai-writing', 'news-lifei']
    },
    {
      id: 'person-sam-altman',
      type: 'person',
      title: '萨姆·奥特曼：生成式 AI 的产品化与争议',
      subtitle: 'OpenAI 首席执行官 · 生成式 AI',
      categories: ['people', 'ai'],
      tags: ['奥特曼', 'OpenAI', 'ChatGPT', 'AI治理'],
      summary: '奥特曼带领 OpenAI 将大语言模型推向大众产品。他的经历适合讨论技术产品化、商业融资、开放与安全，但人物评价必须包含争议与治理，而非塑造个人神话。',
      cover: { glyph: '奥', accent: '#4b7181', soft: '#e6eff2' },
      readTime: 5,
      facts: [
        '1985 年出生，曾参与创办 Loopt，并领导 Y Combinator。',
        '2015 年参与创办 OpenAI，后推动 ChatGPT 等生成式 AI 产品面向公众。',
        '2023 年 OpenAI 董事会人事变动引发广泛关注，随后奥特曼回归。'
      ],
      sections: [
        { heading: '产品转折', text: 'ChatGPT 把复杂模型封装成自然语言界面，普通用户无需学习代码即可调用。它降低使用门槛，也放大了事实错误、版权与责任问题。' },
        { heading: '人物争议', text: '奥特曼的故事不能只有“创业成功”。公司治理冲突、技术开放路线与安全承诺，都是理解人物影响力的关键材料。' },
        { heading: '写作立场', text: '评价生成式 AI 企业家，应同时看产品扩大的能力与新增的风险；对所有“造福人类”式口号，都追问指标、监督和问责机制。' }
      ],
      model: '让所有人都能使用强大工具，并不自动回答谁为错误结果负责。',
      prompt: '围绕“生成式 AI 产品化是普及还是放大风险”写一则 250 字时评，须有一段让步。',
      sourceIds: ['src-chatgpt-study', 'src-ai-literacy-k12'],
      related: ['person-liang-wenfeng', 'topic-ai-writing', 'guide-commentary']
    },

    /* -------------------- 人物通讯与主题素材 -------------------- */
    {
      id: 'news-liang',
      type: 'newsletter',
      title: '人物通讯简报｜梁文锋与 DeepSeek：把未知留白写出来',
      subtitle: '人物通讯 · 事实边界 · AI 创业',
      categories: ['featured', 'people', 'ai', 'writing'],
      tags: ['人物通讯', '梁文锋', 'DeepSeek', '简报'],
      summary: '示范如何在公开材料有限时写人物：用可靠事实、团队行为和产品节点搭建叙事，不用“神秘天才”填补空白。',
      cover: { glyph: '讯', accent: '#506aa3', soft: '#e8ecf6' },
      readTime: 5,
      facts: [
        '梁文锋的公开个人访谈较少，应避免无来源心理描写。',
        'DeepSeek 的公开节点包括公司成立、模型发布与技术论文。',
        '人物通讯可以以“公开记录中的沉默”作为结构主题。'
      ],
      sections: [
        { heading: '导语示范', text: '2025 年，DeepSeek-R1 的论文和产品让一家成立不久的中国 AI 公司进入全球讨论。与热度形成反差的是，围绕创始人梁文锋的个人公开材料依然有限。' },
        { heading: '事实层', text: '报道可确认的是公司成立时间、模型名称、论文与团队行动；不能确认的是未公开的内心想法、私人关系和未经证实的“传奇经历”。' },
        { heading: '结构模板', text: '一个公开事件 → 可核验背景 → 团队解决了什么技术问题 → 外界为何关注 → 仍有哪些未知 → 由此反思人物报道的边界。' },
        { heading: '可写主题', text: '低调与表达无关，沉默也是一种需要被准确描述的公共形象；技术人物的价值可以由作品和团队行动呈现。' }
      ],
      model: '人物写作的诚实，不仅在于写出已知，也在于承认哪些问题还没有答案。',
      prompt: '把“他从小就对人工智能充满热爱”改成两条可核验事实，若无法核实则改为“公开资料未提供”。',
      sourceIds: ['src-deepseek-official', 'src-deepseek-r1'],
      related: ['person-liang-wenfeng', 'guide-feature', 'rhetoric-ethic']
    },
    {
      id: 'news-lifei',
      type: 'newsletter',
      title: '人物通讯简报｜李飞飞：一项基础设施背后的人',
      subtitle: '人物通讯 · ImageNet · 团队协作',
      categories: ['people', 'ai', 'writing'],
      tags: ['人物通讯', '李飞飞', 'ImageNet', '团队'],
      summary: '以 ImageNet 为核心事件，练习把“个人贡献”放进大规模协作、数据标注与技术条件中，避免个人英雄主义。',
      cover: { glyph: '讯', accent: '#3f7d77', soft: '#e4f0ed' },
      readTime: 5,
      facts: [
        'ImageNet 需要分类体系、海量图像与大规模人工标注。',
        '数据基础设施使不同研究团队可以在统一基准上比较模型。',
        '李飞飞同时推动以人为本的 AI 与公共教育讨论。'
      ],
      sections: [
        { heading: '导语示范', text: '让机器识别一只猫，曾不只需要更好的算法，还需要数百万张被准确标注的图像。李飞飞和团队选择先搭建一座当时看不见回报的“数据基础设施”。' },
        { heading: '冲突与选择', text: '研究团队面临标注规模、质量控制和资金人力的多重难题。选择数据集路线，意味着把时间投入到未必能立刻发表突破结果的公共工程。' },
        { heading: '结构模板', text: '一个困难 → 为什么现有数据不够 → 团队如何建立分类和标注流程 → 对行业的长期影响 → 回到人物“以人为本”的主张。' },
        { heading: '写作边界', text: '不把数万标注者写成背景板，交代集体劳动，人物形象反而更可信。' }
      ],
      model: '真正的基础设施，往往在成功以后才显出名字；建设它的人，必须先忍受长期的不可见。',
      prompt: '为 ImageNet 写一条 80 字图注，要求写出“谁参与、做了什么、为何重要”。',
      sourceIds: ['src-imagenet-paper', 'src-lifei-stanford'],
      related: ['person-fei-fei-li', 'guide-feature', 'person-andrew-ng']
    },
    {
      id: 'news-wang',
      type: 'newsletter',
      title: '人物通讯简报｜王兴兴：让机器人真正迈出一步',
      subtitle: '人物通讯 · 机器人创业 · 工程细节',
      categories: ['people', 'ai', 'writing'],
      tags: ['人物通讯', '王兴兴', '宇树科技', '工程'],
      summary: '用“样机—测试—产品”的工程节奏代替传奇化叙述，示范科技创业人物通讯。',
      cover: { glyph: '讯', accent: '#3e716d', soft: '#e3efed' },
      readTime: 5,
      facts: [
        '机器人产品要同时满足运动控制、可靠性与成本约束。',
        '一次公开演示背后是大量硬件调试与失败测试。',
        '科技创业报道应区分实验室指标和量产使用条件。'
      ],
      sections: [
        { heading: '导语示范', text: '镜头里，四足机器人跨过台阶只用了几秒；镜头外，团队要反复处理电机发热、传感器漂移和落地姿态。王兴兴的创业故事，更接近一部关于测试的纪录。' },
        { heading: '关键选择', text: '继续追求实验室极限性能，还是压缩成本、提高稳定性并形成可购买的产品？不同选择决定技术会停留在展示，还是进入真实场景。' },
        { heading: '结构模板', text: '一个动作特写 → 背后的工程难题 → 产品化取舍 → 典型应用与边界 → 对“具身智能”热度的冷静判断。' },
        { heading: '采访问题', text: '样机到产品遇到的最大失败是什么？哪些指标在演示中看不到？用户最常见的不当使用是什么？' }
      ],
      model: '所谓“丝滑”，对工程团队而言，通常意味着把无数不丝滑提前处理掉。',
      prompt: '选取一项校园科技作品，模仿“动作特写—工程难题—取舍”写 200 字开头。',
      sourceIds: ['src-unitree-official', 'src-ai-literacy-context'],
      related: ['person-wang-xingxing', 'guide-feature', 'news-jensen']
    },
    {
      id: 'news-dong',
      type: 'newsletter',
      title: '人物通讯简报｜董明珠：企业家的镜头与制造现场',
      subtitle: '人物通讯 · 企业家直播 · 证据意识',
      categories: ['people', 'ecommerce', 'writing'],
      tags: ['人物通讯', '董明珠', '直播', '制造'],
      summary: '把企业家直播从“流量事件”写回制造现场，展示渠道变化、产品证据和个人表达之间的关系。',
      cover: { glyph: '讯', accent: '#bd5a43', soft: '#fae8e2' },
      readTime: 5,
      facts: [
        '董明珠长期参与格力经营与品牌传播。',
        '直播电商改变企业触达消费者和经销商的方式。',
        '企业家个人背书必须与产品参数、检测和售后共同出现。'
      ],
      sections: [
        { heading: '导语示范', text: '灯光亮起，站在镜头前的不是年轻主播，而是一位制造业负责人。董明珠走进直播间，改变的不只是销售渠道，也改变了企业由谁直接面对消费者。' },
        { heading: '核心问题', text: '企业家直播能缩短决策链，却也可能让个人魅力盖过产品验证。镜头越近，越需要把材料、工艺、能耗和售后讲清。' },
        { heading: '结构模板', text: '镜头场景 → 传统渠道变化 → 企业家为何出镜 → 产品事实如何被演示 → 个人 IP 的机会与风险。' },
        { heading: '练习题', text: '把“老板亲自推荐，肯定靠谱”改写成包含身份、证据、限制和售后四要素的句子。' }
      ],
      model: '镜头可以让企业离用户更近，但只有事实能让信任留得更久。',
      prompt: '写一则 200 字企业家直播简讯，要求出现一个产品事实和一个可能的风险。',
      sourceIds: ['src-ceo-persona', 'src-live-review'],
      related: ['person-dong-mingzhu', 'guide-live', 'person-li-jiaqi']
    },
    {
      id: 'news-yu',
      type: 'newsletter',
      title: '人物通讯简报｜俞敏洪：讲台之外，重新开始',
      subtitle: '人物通讯 · 转型 · 知识型直播',
      categories: ['people', 'ecommerce', 'writing'],
      tags: ['人物通讯', '俞敏洪', '东方甄选', '转型'],
      summary: '把“老师转型主播”写成能力迁移与组织重组的真实难题，而非简单励志故事。',
      cover: { glyph: '讯', accent: '#aa623d', soft: '#f7eae2' },
      readTime: 5,
      facts: [
        '新东方在 2021 年后探索直播电商业务。',
        '东方甄选以农产品、知识讲解和教师主播受到关注。',
        '直播助农仍需回到品控、物流、价格与农户收益。'
      ],
      sections: [
        { heading: '导语示范', text: '过去，他站在讲台上解释单词；后来，他坐在镜头前介绍一袋大米。俞敏洪的转型之所以引发关注，并非因为身份反差，而是因为一个组织必须验证：旧能力能否在新行业继续创造价值。' },
        { heading: '矛盾推进', text: '知识型讲解能提高内容吸引力，却不会自动解决生鲜损耗、供应链和价格争议。转型故事越动人，越需要交易事实落地。' },
        { heading: '结构模板', text: '旧身份与新场景 → 行业变化 → 能力迁移 → 直播中的真实难题 → 转型给普通人的启示与边界。' },
        { heading: '评论提醒', text: '不要把行业调整写成个人失败的终点，也不要只写“坚持就会成功”，应呈现组织、时机、团队与风险。' }
      ],
      model: '所谓重新开始，常常不是忘记过去，而是把过去的能力带到陌生问题前重新检验。',
      prompt: '采访一位转专业的学长或学姐，列出 5 个问题，写成 250 字人物通讯。',
      sourceIds: ['src-live-review', 'src-peng-2021'],
      related: ['person-yu-minhong', 'guide-feature', 'topic-live']
    },
    {
      id: 'news-jensen',
      type: 'newsletter',
      title: '人物通讯简报｜黄仁勋：把冷门技术熬成基础设施',
      subtitle: '人物通讯 · 长期研发 · 算力生态',
      categories: ['people', 'ai', 'writing'],
      tags: ['人物通讯', '黄仁勋', '英伟达', 'GPU'],
      summary: '用“长期研发—开发者生态—产业变化”三层结构写科技企业家，减少股价与发布会奇观。',
      cover: { glyph: '讯', accent: '#517344', soft: '#e9f0e5' },
      readTime: 5,
      facts: [
        '英伟达成立于 1993 年，早期核心业务为图形处理器。',
        'CUDA 等软件工具让 GPU 可用于通用并行计算。',
        '深度学习兴起使 GPU 成为 AI 训练的重要基础设施。'
      ],
      sections: [
        { heading: '导语示范', text: '十多年前，为游戏画面服务的显卡被用来训练神经网络，听上去并不自然。让这种用途成为行业常识的，不只是芯片性能，还有一整套漫长的开发者工具和应用生态。' },
        { heading: '人物方法', text: '写黄仁勋，可围绕“在需求出现之前投入”的决策：公司如何承受研发不确定性？生态为什么比单颗芯片更难复制？' },
        { heading: '结构模板', text: '旧用途 → 新问题 → 长期研发与工具 → 外部需求爆发 → 基础设施价值与产业风险。' },
        { heading: '思辨落点', text: '技术领先带来创新，也可能导致供应与议价权集中。人物评价应同时容纳贡献与治理问题。' }
      ],
      model: '看见未来并不够，真正的长期主义还要愿意为尚未到来的需求提前修路。',
      prompt: '围绕“为什么软件生态也是技术壁垒”写一段 180 字说明，可结合手机、相机或校园平台类比。',
      sourceIds: ['src-nvidia-official', 'src-nvidia-profile'],
      related: ['person-jensen-huang', 'guide-feature', 'topic-platform']
    },

    /* -------------------- 写作方法 -------------------- */
    {
      id: 'guide-feature',
      type: 'guide',
      title: '人物通讯结构：用一个选择撑起人物弧光',
      subtitle: '写作方法 · 人物通讯',
      categories: ['featured', 'writing'],
      tags: ['人物通讯', '结构', '采访', '细节'],
      summary: '掌握“场景开头—矛盾推进—关键选择—环境回声—价值收束”的五段结构，避免人物稿变成简历和赞美词拼贴。',
      cover: { glyph: '写', accent: '#8c5b9a', soft: '#f0e8f3' },
      readTime: 4,
      facts: [
        '人物弧光来自行动与选择，不来自形容词堆叠。',
        '至少需要现场细节、直接引语、关键事实与背景证据。',
        '结尾回到开头场景，但意义应因中间选择而改变。'
      ],
      sections: [
        { heading: '结构公式', text: '1. 一个具体场景；2. 人物面对的真实难题；3. 两次关键选择；4. 用数据或事实验证；5. 回到场景，形成成长或反思。' },
        { heading: '细节标准', text: '把“非常努力”改成一个可拍摄动作：反复校准、手写批注、凌晨重发、推倒重做。没有动作，人物就没有画面。' },
        { heading: '采访问题', text: '最困难的一次失败是什么？当时有哪些选项？为什么选这一条？付出了什么代价？如果重来会改变什么？' },
        { heading: '常见误区', text: '首段急着给“伟大、坚韧、创新”等标签；全篇只有二手材料；直接引语像宣传语；为了感动虚构心理活动。' }
      ],
      model: '人物不是由他获得了什么定义的，而是由他在岔路口放弃了什么定义的。',
      prompt: '选一位校园人物，只采访 20 分钟，但写满四个要素：场景、原话、选择、代价。',
      sourceIds: ['src-moe-2022', 'src-ai-literacy-context'],
      related: ['news-dong', 'news-lifei', 'writing-feature']
    },
    {
      id: 'guide-commentary',
      type: 'guide',
      title: 'AI 时评结构：从热度走向可验证判断',
      subtitle: '写作方法 · 议论文与时评',
      categories: ['writing', 'ai', 'current'],
      tags: ['时评', 'AI写作', '议论文', '让步反驳'],
      summary: '面对 AI 新闻，不跟着口号奔跑：先还原事件，再定义问题，给证据与反例，最后提出责任主体和行动方案。',
      cover: { glyph: '论', accent: '#4f6f99', soft: '#e8eef6' },
      readTime: 4,
      facts: [
        '观点应回答一个具体争议，而非只表示“AI 很重要”。',
        '技术效果、伦理风险和责任分配需要分开论证。',
        '结尾建议必须指出谁来做、做什么、如何检查。'
      ],
      sections: [
        { heading: '四步结构', text: '还原：用 80 字交代事件；追问：提出真正的问题；论证：给机制、案例和反方；落点：明确个人、学校、平台或监管者的责任。' },
        { heading: '万能但不空洞的开头', text: '“当一项技术开始替我们完成 X，真正需要重新回答的，也许不是机器能走多远，而是人应当保留什么能力、承担什么责任。”' },
        { heading: '结尾升级', text: '从“我们要合理使用 AI”升级为“提交前保留三项核验：事实来源、个人观点、责任署名”。' },
        { heading: '避免绝对化', text: '少用“完全取代、必将毁灭、毫无疑问”；多用“在……条件下、如果缺少……、目前证据显示……”。' }
      ],
      model: '技术越容易给出答案，教育越要教人辨认问题、证据与责任。',
      prompt: '用“还原—追问—论证—落点”四步，写一篇 500 字 AI 写作时评。',
      sourceIds: ['src-ai-writing-ethics', 'src-ai-literacy-humanities'],
      related: ['topic-ai-writing', 'person-sam-altman', 'writing-commentary']
    },
    {
      id: 'guide-live',
      type: 'guide',
      title: '直播脚本模板：90 秒讲清一件商品',
      subtitle: '写作方法 · 口语与电商',
      categories: ['writing', 'ecommerce'],
      tags: ['直播', '脚本', '口语', '商品'],
      summary: '把详情页长句改写成可开口的 90 秒节拍：问题、演示、证据、限制、互动、收束。',
      cover: { glyph: '播', accent: '#b05e47', soft: '#f9e9e4' },
      readTime: 3,
      facts: [
        '每段只承担一个信息任务。',
        '关键卖点必须配动作或证据。',
        '限制、售后和价格应与卖点同样清楚。'
      ],
      sections: [
        { heading: '0—10 秒', text: '叫出具体人群和问题，不说“家人们今天福利来了”。例：“通勤要带电脑的人，先看折叠后能不能放进包。”' },
        { heading: '10—55 秒', text: '镜头给实物动作，再给三项证据：尺寸、重量、使用结果。主播短句，助播补充数字。' },
        { heading: '55—75 秒', text: '主动说明不适合人群、发货时间、退换和限制，减少冲动与售后。' },
        { heading: '75—90 秒', text: '回答一个高频问题，完整复述价格、规格、赠品和售后后收束。' }
      ],
      model: '直播不是把音量调大，而是把信息按观众的疑问顺序重新排列。',
      prompt: '选一件学习用品，写 90 秒脚本，栏目标明“画面、主播口语、证据、限制”。',
      sourceIds: ['src-live-review', 'src-yang-2024'],
      related: ['person-li-jiaqi', 'person-lei-jun', 'writing-live']
    },
    {
      id: 'guide-product',
      type: 'guide',
      title: '商品文案改写：把形容词换成决策信息',
      subtitle: '写作方法 · 说明与修辞',
      categories: ['writing', 'ecommerce', 'rhetoric'],
      tags: ['商品文案', '说明文', '细节', '用户'],
      summary: '把“高级、便捷、舒适”等空词拆成用户可看见、可理解、可核验的事实。',
      cover: { glyph: '改', accent: '#9a6a2b', soft: '#f6eddf' },
      readTime: 3,
      facts: [
        '形容词只说明态度，细节才说明依据。',
        '按读者决策顺序写：适合谁、解决什么、证据、限制、售后。',
        '修辞可增强理解，不能越过事实边界。'
      ],
      sections: [
        { heading: '改写四问', text: '“高级”具体是材质、比例还是工艺？“便捷”减少哪个动作？“舒适”作用于哪一处？“耐用”经过什么测试？' },
        { heading: '四栏训练', text: '原词 → 用户处境 → 可观察细节 → 可核验证据。例：“轻便”适用于通勤 → 单手提袋不坠肩 → 净重 420 克。' },
        { heading: '高级句不等于长句', text: '把最关键的动词、名词和数字放前面；限制信息用正常字号，不用浅灰小字隐藏。' },
        { heading: '审稿清单', text: '删空词、补证据、标限制、说适用人群、保留人味。' }
      ],
      model: '好文案不替用户赞叹，而是给用户足够清楚的事实，让他自己作出判断。',
      prompt: '找一条真实商品宣传语，删除全部形容词，重写成“人群—场景—证据—限制”四句。',
      sourceIds: ['src-rhetoric-advertising', 'src-moe-2022'],
      related: ['rhetoric-concise', 'writing-detail', 'guide-live']
    },
    {
      id: 'guide-ending',
      type: 'guide',
      title: '议论文结尾升级：从口号回到行动与边界',
      subtitle: '写作方法 · 高分结尾',
      categories: ['writing', 'featured'],
      tags: ['议论文', '结尾', '升格', '行动'],
      summary: '结尾不必喊口号。用“回到问题—承认复杂—提出行动—留下余味”四步，让文章从正确走向深刻。',
      cover: { glyph: '结', accent: '#7b5791', soft: '#eee7f3' },
      readTime: 3,
      facts: [
        '结尾要回收中心论点，而不是突然引入新论点。',
        '行动必须具体到责任主体。',
        '一句有余味的意象或判断胜过空泛口号。'
      ],
      sections: [
        { heading: '原句', text: '“总之，我们应该正确使用 AI，让它为学习服务，而不能被它控制。”——正确但空泛，谁都没有被要求行动。' },
        { heading: '升级版', text: '“AI 可以让答案更快抵达，但学习仍发生在人的追问里。提交一份 AI 辅助的作业前，不妨保留三项记录：哪些事实经过核对，哪些观点由自己形成，哪些责任由自己署名。”' },
        { heading: '结尾公式', text: '一句回扣中心 + 一句承认条件 + 三个具体动作 + 一个有画面感的短句。' },
        { heading: '避免', text: '“让我们携起手来”“作为新时代青年一定要”等无对象、无行动、只抬音量的句子。' }
      ],
      model: '深刻的结尾不替读者喊出答案，而是让他在合上试卷以后，仍知道下一步该做什么。',
      prompt: '把“我们要珍惜时间”改写成包含“对象、动作、限制、余味”的 80 字结尾。',
      sourceIds: ['src-ai-writing-ethics', 'src-moe-2022'],
      related: ['guide-commentary', 'writing-commentary', 'quote-sushi-win']
    },
    {
      id: 'guide-xhs',
      type: 'guide',
      title: '学习笔记模板：把“收藏”变成可复习结构',
      subtitle: '写作方法 · 小红书式笔记',
      categories: ['writing', 'featured'],
      tags: ['学习笔记', '标题', '清单', '复习'],
      summary: '参考内容平台的卡片结构，用“钩子—解释—例子—清单—标签”写出可保存、可复用的学习笔记。',
      cover: { glyph: '记', accent: '#bd5c43', soft: '#f9e9e4' },
      readTime: 3,
      facts: [
        '标题要有明确对象和收益，不能只制造焦虑。',
        '正文必须兑现标题承诺。',
        '清单是为了复习，不是把同义句排列三遍。'
      ],
      sections: [
        { heading: '标题公式', text: '“一个具体对象 + 一个常见困难 + 一个可保存结果”。例：“写人物通讯总像简历？用 5 个镜头把人物立起来”。' },
        { heading: '正文结构', text: '第一段承认问题；第二段给核心方法；中间解释原理；后半给正反例；最后列 3—5 条复习清单。' },
        { heading: '排版', text: '每段只讲一件事；关键词加粗；例子上行；不堆 emoji；不虚标“必看、封神、天花板”。' },
        { heading: '保存价值', text: '读者下次能否只看清单就完成一次写作？这才是“干货”的检验标准。' }
      ],
      model: '真正值得收藏的笔记，不是让人以为自己学会了，而是让人下一次真的能动手。',
      prompt: '把本页“人物通讯四问”改写成一篇 250 字学习笔记，要求包含标题、步骤、示例和清单。',
      sourceIds: ['src-rhetoric-advertising', 'src-moe-2022'],
      related: ['writing-xhs', 'guide-feature', 'quote-bogu']
    },
    {
      id: 'guide-brief',
      type: 'guide',
      title: '人物简讯模板：300 字写清一个人物与一件事',
      subtitle: '写作方法 · 校园与新闻简报',
      categories: ['writing', 'featured'],
      tags: ['人物简讯', '新闻', '简报', '模板'],
      summary: '适用于课堂人物简讯、科技人物卡片和校园新闻：一个中心事件，三层背景，两处细节，一句冷静判断。',
      cover: { glyph: '简', accent: '#51735a', soft: '#e7f0e9' },
      readTime: 3,
      facts: [
        '简讯不等于简历，要围绕一个中心事件组织。',
        '首次出现的人名、身份和时间要完整。',
        '评价放到事实之后。'
      ],
      sections: [
        { heading: '标题', text: '人物 + 动作 + 关键事件。避免只写“某某：时代先锋”，要有可理解的动作或问题。' },
        { heading: '第一段', text: '一句话交代“谁在何时因何事被关注”，不超过 80 字。' },
        { heading: '第二段', text: '交代人物与事件的背景，说明它与他长期研究、职业选择或团队行动的关系。' },
        { heading: '第三段', text: '给一个可观察细节与一项证据；最后用一句克制判断说明意义，不拔高成口号。' }
      ],
      model: '三百字写人物，删去所有“自幼热爱”的传闻，只留下能解释这件事的选择。',
      prompt: '从本周新闻中任选一位科技人物，核对两个来源，写一则不超过 300 字的人物简讯。',
      sourceIds: ['src-moe-2022', 'src-lifei-stanford'],
      related: ['news-lifei', 'guide-feature', 'thinking-source']
    },
    {
      id: 'guide-material',
      type: 'guide',
      title: '一材多用：一个人物素材怎样进入不同作文题',
      subtitle: '写作方法 · 素材迁移',
      categories: ['writing', 'featured'],
      tags: ['一材多用', '素材', '主题', '迁移'],
      summary: '不要背孤立金句，而要拆出人物素材中的“选择、困境、行动、代价、意义”，再根据作文题重新组织。',
      cover: { glyph: '材', accent: '#86612d', soft: '#f5ecdf' },
      readTime: 4,
      facts: [
        '素材迁移改变的是论证角度，不是捏造事实。',
        '同一人物不能在任何主题下都使用同一结论。',
        '先审题，再选择材料中相应的一面。'
      ],
      sections: [
        { heading: '五格素材卡', text: '困境：人物面对什么限制；选择：做了什么决定；行动：有哪些细节；代价：承受了什么；意义：回应了什么公共问题。' },
        { heading: '示例：李飞飞', text: '谈团队协作，取 ImageNet 标注协作；谈创新，取建设数据基础设施；谈个人价值，取从技术走向以人为本；谈长期主义，取成果的延迟显现。' },
        { heading: '适配步骤', text: '圈出题目关键词 → 从五格卡中选对应格 → 用一句概括事实 → 解释因果 → 回扣题目，不把素材贴成万能标签。' },
        { heading: '反例', text: '无论题目是“坚持”还是“选择”，都照抄同一段人物故事，会造成论据与论点错位。' }
      ],
      model: '素材不是一把万能钥匙，它更像一组零件，要看面前究竟是哪一道门。',
      prompt: '用人物的“困境—选择—行动—代价—意义”制作一张素材卡，并分别适配“选择、创新、责任”三个题目。',
      sourceIds: ['src-ai-literacy-context', 'src-moe-2022'],
      related: ['news-lifei', 'thinking-map', 'writing-commentary']
    },

    /* -------------------- AI 与平台时事 -------------------- */
    {
      id: 'topic-ai-writing',
      type: 'topic',
      title: 'AI 写作：工具、诚信与人的责任',
      subtitle: '时事专题 · AI 与语文学习',
      categories: ['featured', 'ai', 'current', 'writing'],
      tags: ['AI写作', '学术诚信', '生成式AI', '责任'],
      summary: 'AI 可以辅助构思、改错与拓展视角，但“生成”不等于“署名”。核心争议在于透明度、事实核验、作者贡献与评价方式。',
      cover: { glyph: '智', accent: '#4e6d9d', soft: '#e8edf6' },
      readTime: 6,
      facts: [
        '研究显示，AI 辅助写作效果与学习者的 AI 素养、自我调节和任务设计密切相关。',
        '学术诚信的关键不只是“是否用了 AI”，还包括是否核验、披露和形成自己的判断。',
        '写作教育应评价过程证据，例如提纲迭代、来源记录和修改说明。'
      ],
      sections: [
        { heading: '支持理由', text: 'AI 可降低启动难度，提供即时反馈与多角度提示，帮助基础薄弱者理解结构。' },
        { heading: '风险判断', text: '错误事实、虚假引用、同质化表达和“只交结果不留过程”会削弱学习。学生若无法解释自己的文章，就尚未真正掌握。' },
        { heading: '可行规则', text: '允许 AI 做“提问者、校对者、反方”，要求保留事实来源和修改痕迹；核心观点、材料核验与最终表达由作者负责。' },
        { heading: '作文立意', text: 'AI 让写作更容易开始，却让“为什么写、为谁写、由谁负责”变得更加重要。' }
      ],
      model: 'AI 能替你生成一段流畅的话，却不能替你经历一次真实的观察。',
      prompt: '制定一份“本班 AI 写作使用公约”，包含允许事项、禁止事项、披露方式和核验步骤。',
      sourceIds: ['src-ai-writing-ethics', 'src-human-ai-writing'],
      related: ['person-sam-altman', 'guide-commentary', 'guide-ending']
    },
    {
      id: 'topic-live',
      type: 'topic',
      title: '直播电商：即时互动怎样改变购买判断',
      subtitle: '时事专题 · 消费与传播',
      categories: ['featured', 'ecommerce', 'current'],
      tags: ['直播电商', '消费', '冲动购买', '信任'],
      summary: '直播把展示、问答、价格和稀缺信息压缩在同一时刻，提升信息效率，也增加冲动购买与话术操控风险。',
      cover: { glyph: '播', accent: '#bd5e46', soft: '#f9e9e4' },
      readTime: 5,
      facts: [
        '直播电商研究关注主播互动、信任、感知价值与购买意愿。',
        '限时、稀缺和群体氛围可能压缩消费者比较时间。',
        '长期信任依赖商品质量、履约、售后与透明披露。'
      ],
      sections: [
        { heading: '积极面', text: '实时演示让复杂信息更直观，主播能即时回应疑问；农产品、非遗和中小企业也可获得新展示窗口。' },
        { heading: '风险面', text: '情绪节奏、虚假稀缺、绝对化效果与售后不清会损害判断。主播越依赖个人信任，越需要专业核验。' },
        { heading: '多方责任', text: '主播负责真实讲解，商家负责产品与履约，平台负责规则和治理，消费者保留比较与退出权利。' },
        { heading: '写作命题', text: '“直播间里的信任，应该由谁来守？”请从四方责任展开。' }
      ],
      model: '成交只需要一个瞬间，信任却要经历许多次如实交付。',
      prompt: '统计一场直播中的“证据型语句”和“情绪型语句”，分析二者比例是否合理。',
      sourceIds: ['src-live-review', 'src-yang-2024'],
      related: ['person-li-jiaqi', 'guide-live', 'news-dong']
    },
    {
      id: 'topic-platform',
      type: 'topic',
      title: '平台创业：技术公司怎样改变普通人的生意',
      subtitle: '时事专题 · 平台经济',
      categories: ['ecommerce', 'current'],
      tags: ['平台经济', '创业', '中小企业', '数字劳动'],
      summary: '平台降低开店与传播门槛，也重新分配流量、数据与议价权。评价平台，不能只看交易效率，还要看机会是否更公平。',
      cover: { glyph: '台', accent: '#39736c', soft: '#e4f0ed' },
      readTime: 5,
      facts: [
        '电商和短视频平台为个体经营者提供了低门槛渠道。',
        '流量规则、佣金、排名与数据控制影响商户经营自主性。',
        '平台研究需要同时看创业机会、劳动条件和治理责任。'
      ],
      sections: [
        { heading: '机会', text: '小商户可直接触达用户，农产品和偏远地区获得跨地域市场，内容能力成为新的经营资本。' },
        { heading: '代价', text: '流量成本、规则变化、价格竞争和算法不确定性，会形成新的经营压力。' },
        { heading: '思辨角度', text: '平台不是单纯的“工具”或“主宰”，它同时制定规则、提供基础设施并参与分配。' },
        { heading: '行动建议', text: '规则变化应提前说明，申诉渠道可理解，数据边界与费用清晰，并为中小经营者保留多种渠道。' }
      ],
      model: '平台真正的公共性，不只在于连接了多少人，也在于被连接的人是否拥有选择。',
      prompt: '采访一家校园周边小店，列出它使用平台获得的 2 项收益与面对的 2 项压力。',
      sourceIds: ['src-kuaishou-platform', 'src-peng-2021'],
      related: ['person-colin-huang', 'person-wang-xing', 'topic-live']
    },
    {
      id: 'topic-algorithm',
      type: 'topic',
      title: '算法推荐：更懂你，还是更限制你？',
      subtitle: '时事专题 · 信息选择',
      categories: ['ai', 'current', 'ecommerce'],
      tags: ['算法', '信息茧房', '选择权', '短视频'],
      summary: '推荐算法降低信息寻找成本，也可能通过反馈回路放大偏好与情绪。讨论焦点应落在目标函数、透明度和用户控制权。',
      cover: { glyph: '算', accent: '#526a91', soft: '#e8edf4' },
      readTime: 5,
      facts: [
        '平台目标通常同时包含停留、互动、留存或成交等指标。',
        '用户行为信号并不等于用户的长期利益。',
        '关闭个性化、重置推荐、限制时长和外部监督都是治理入口。'
      ],
      sections: [
        { heading: '效率价值', text: '在海量内容中，推荐可减少搜索成本，让小众知识、商品和服务更精准地被发现。' },
        { heading: '潜在风险', text: '高频情绪内容可能获得更多反馈，用户兴趣也会在重复曝光中收窄。' },
        { heading: '写作避免误区', text: '不要把用户写成完全被动的“信息茧房受害者”，也不要把算法描绘成全知全能。人与系统会相互塑造。' },
        { heading: '建议写法', text: '从一次真实使用日志出发，记录点击、停留、推荐变化和自我感受，再讨论平台责任。' }
      ],
      model: '算法决定内容先来到眼前，人的判断决定它最终留在心里。',
      prompt: '记录自己一天的推荐内容，标出“我主动选择”和“系统推荐”，写一份 200 字发现报告。',
      sourceIds: ['src-kuaishou-platform', 'src-ai-literacy-k12'],
      related: ['person-zhang-yiming', 'topic-ai-writing', 'thinking-causal']
    },
    {
      id: 'topic-platform-labor',
      type: 'topic',
      title: '平台劳动：效率指标背后的骑手、主播与客服',
      subtitle: '时事专题 · 数字劳动',
      categories: ['ecommerce', 'current'],
      tags: ['骑手', '主播', '客服', '平台劳动'],
      summary: '平台用实时指标连接供需，也让劳动过程更可量化。评价数字劳动，应同时看灵活性、收入、风险与保障。',
      cover: { glyph: '劳', accent: '#76617e', soft: '#eee9f1' },
      readTime: 5,
      facts: [
        '平台劳动者常同时面对时间、评分和收入的不确定性。',
        '灵活进入并不意味着风险自动消失。',
        '算法调度、申诉机制和社保安排是平台治理的重要议题。'
      ],
      sections: [
        { heading: '技术价值', text: '即时匹配提高服务效率，也为部分人提供灵活就业入口。' },
        { heading: '现实压力', text: '超时惩罚、差评、流量波动与设备成本，会由劳动者个人承担。' },
        { heading: '多主体视角', text: '消费者希望快、商家希望准时、平台追求效率，劳动者则需要安全、合理收入和可解释规则。' },
        { heading: '评论落点', text: '平台效率应以“能否持续保障服务者”为边界，而非把所有风险外包给个体。' }
      ],
      model: '一项效率指标如果只能靠某个人的超负荷才能成立，它就不是完整的系统效率。',
      prompt: '围绕“30 分钟送达”设计一份兼顾消费者、骑手、商家与平台的四条规则。',
      sourceIds: ['src-live-review', 'src-platform-entrepreneurship'],
      related: ['person-wang-xing', 'topic-live', 'guide-feature']
    },
    {
      id: 'topic-rural',
      type: 'topic',
      title: '电商助农：流量之后，农户真正得到什么？',
      subtitle: '时事专题 · 乡村与消费',
      categories: ['ecommerce', 'current'],
      tags: ['助农', '乡村', '供应链', '公益'],
      summary: '电商能拓展农产品销路，但流量并非全部。分拣、包装、冷链、定价、售后与收益分配决定助农能否持续。',
      cover: { glyph: '农', accent: '#4f7a5d', soft: '#e8f1eb' },
      readTime: 5,
      facts: [
        '农村电商研究强调参与机制、物流基础设施与政策协同。',
        '公益直播若隐瞒坏果率、发货期和售后规则，会消耗长期信任。',
        '农户主体性和收益分配比悲情叙事更值得追问。'
      ],
      sections: [
        { heading: '机会', text: '平台让地方产品被更广泛看见，内容讲解可呈现产地、工艺与劳动。' },
        { heading: '成本', text: '产地分散、标准不齐、包装损耗和履约成本会限制规模。' },
        { heading: '好报道标准', text: '写农户姓名与决策、写具体工序、写价格构成、写风险与售后，不把人物只当悲情背景。' },
        { heading: '写作命题', text: '“善意如何变成长期生意？”从品质、履约和收益三个维度展开。' }
      ],
      model: '让产地被看见只是开始，让劳动在每一笔订单中被公平计算，才是更长的路。',
      prompt: '为一场柑橘直播写“产地事实卡”：品种、采收、分级、运输、损耗、售后六项。',
      sourceIds: ['src-peng-2021', 'src-jd-rural'],
      related: ['scene-agri', 'person-yu-minhong', 'writing-public']
    },
    {
      id: 'topic-ceo',
      type: 'topic',
      title: '企业家 IP：个人出镜如何成为品牌语言',
      subtitle: '时事专题 · 个人品牌与传播',
      categories: ['ecommerce', 'current', 'rhetoric'],
      tags: ['企业家IP', '直播', '个人品牌', '传播'],
      summary: '企业家走到台前，能带来信任与流量，也会将个人表达、公司责任和产品风险绑定在一起。',
      cover: { glyph: '企', accent: '#b65c45', soft: '#f9e8e3' },
      readTime: 4,
      facts: [
        '创始人出镜可降低品牌冷启动成本并形成鲜明记忆点。',
        '个人权威不能替代产品测试与售后保障。',
        '个人形象与公司治理高度绑定会带来额外声誉风险。'
      ],
      sections: [
        { heading: '优势', text: '真实身份、创业经历和现场表达可让用户感到直接沟通。' },
        { heading: '风险', text: '一旦表达失误或产品翻车，个人声誉会放大危机；组织也可能过度依赖单一形象。' },
        { heading: '评价标准', text: '看出镜是否提供新信息、是否诚实交代限制、是否尊重用户，以及是否建立制度而非只靠魅力。' },
        { heading: '代表案例', text: '董明珠、雷军、俞敏洪、李佳琦分别呈现企业家、产品负责人、转型组织者与职业主播的不同镜头角色。' }
      ],
      model: '企业家可以成为品牌的第一张脸，却不能成为产品唯一的一份证明。',
      prompt: '比较两位出镜者：谁在讲身份，谁在讲证据？各指出一个优点和一个风险。',
      sourceIds: ['src-ceo-persona', 'src-chen-2021'],
      related: ['person-dong-mingzhu', 'person-lei-jun', 'news-dong']
    },
    {
      id: 'topic-ai-service',
      type: 'topic',
      title: 'AI 客服：效率提升之后，信任从哪里来？',
      subtitle: '时事专题 · AI 与电商服务',
      categories: ['ai', 'ecommerce', 'current'],
      tags: ['AI客服', '信任', '服务', '人机协作'],
      summary: 'AI 客服能快速回答标准问题，却可能在复杂售后、情绪安抚和责任解释前失效。好服务的关键是清楚分工、顺畅转人工和保留解释依据。',
      cover: { glyph: '服', accent: '#4b7590', soft: '#e7f0f4' },
      readTime: 4,
      facts: [
        '消费者对 AI 服务的接受度受公司信任、透明度和实际解决问题的能力影响。',
        '复杂纠纷需要人工判断与可追溯处理记录。',
        '客服语言的目标是形成共同问题定义和行动方案。'
      ],
      sections: [
        { heading: '适用场景', text: '查物流、改地址、解释常见规则等标准任务适合 AI 快速响应。' },
        { heading: '不适用场景', text: '安全投诉、情绪冲突、责任认定、特殊情况协商不应只靠自动话术。' },
        { heading: '信任设计', text: '明确告知 AI 身份，说明何时与如何转人工，提供人工承诺时限和记录。' },
        { heading: '写作训练', text: '把“系统规定”改成“目前我能确认的事实、可选方案和后续负责人”。' }
      ],
      model: '客服效率不是让问题消失得更快，而是让下一步变得清楚、可信且有人负责。',
      prompt: '为一次破损商品售后设计“AI 首轮回复—转人工条件—人工处理清单”三段流程。',
      sourceIds: ['src-ai-service-trust', 'src-live-review'],
      related: ['scene-detail', 'guide-commentary', 'topic-live']
    },
    {
      id: 'topic-sibling-closeness',
      type: 'topic',
      title: '手足关系｜冲突之后，亲密如何重新建立？',
      subtitle: '亲情专题 · 姐弟与兄妹',
      categories: ['writing', 'current', 'featured'],
      tags: ['姐弟', '兄妹', '手足', '冲突', '亲密', '亲情'],
      summary: '手足关系并非只有照顾或争吵一种模样。研究提示，冲突与亲近可以同时存在，真正的手足之情是在差异中反复协商、道歉并重新靠近。',
      cover: { glyph: '手', accent: '#17191b', soft: '#eef0f1' },
      readTime: 5,
      facts: [
        '手足关系可以同时包含竞争、冲突与支持，不能用“懂事”或“让着点”概括。',
        '出生顺序、年龄差、父母期待和家庭资源都会影响一个人在关系中的角色。',
        '冲突后的解释、分担和道歉，往往比“从不吵架”更能说明关系的质量。'
      ],
      sections: [
        { heading: '关系误区', text: '很多作文把姐姐写成天生懂事、把弟弟写成永远幼稚，或者把哥哥写成保护者、妹妹写成被保护者。这样的角色分工省力，却看不见真实的人。' },
        { heading: '真实冲突', text: '共用书桌、争抢照顾时间、父母偏心或成绩比较，都可能制造矛盾。冲突并不意味着感情破裂，它暴露出双方尚未说出口的需要。' },
        { heading: '转折细节', text: '写和解不要只写一句“我们还是好姐弟”。可以写谁先把伞偏向对方、谁第一次承认害怕、谁主动重新分工，让关系在具体动作中发生变化。' },
        { heading: '思辨提升', text: '健康的手足情不是年长者无限让步，也不是把家庭责任压在一个人身上，而是每个成员都能表达需求、承担部分责任并拥有独立空间。' }
      ],
      model: '真正的亲密，不是从未发生争执，而是在争执之后仍愿意放下“谁应该懂事”的成见，重新看见对方的处境。',
      modelFrom: '文脉商声亲情专题材料卡 · 手足关系',
      prompt: '以“那次争吵之后”为题写一篇 700 字记叙文，不得把姐姐或哥哥写成完美照顾者，要呈现双方的变化。',
      sourceIds: ['src-sibling-conflict'],
      related: ['emotion-04-1', 'guide-material']
    },
    {
      id: 'topic-friendship-maintenance',
      type: 'topic',
      title: '友情维系｜熟悉不是无需沟通的理由',
      subtitle: '友情专题 · 沟通、界限与陪伴',
      categories: ['writing', 'current', 'featured'],
      tags: ['友情', '朋友', '沟通', '界限', '同窗', '陪伴'],
      summary: '友情并不会因为曾经熟悉就自动长久。关系中的不确定、误解和界限需要持续沟通；高质量友情既包括分享，也包括敢于诚实表达。',
      cover: { glyph: '友', accent: '#705486', soft: '#eee8f2' },
      readTime: 5,
      facts: [
        '友情维系与关系中的不确定感、自我与他人界限以及沟通满意度有关。',
        '一次误解如果长期不解释，可能让人用猜测代替事实。',
        '健康友情允许拒绝、分歧与不同节奏，而不是要求对方随时满足自己。'
      ],
      sections: [
        { heading: '常见误解', text: '“好朋友就应该懂我”听起来浪漫，实际却容易把沟通责任推给对方。越亲近的人，越容易因为省略解释、过度期待而受伤。' },
        { heading: '高质量沟通', text: '有效沟通不是争出输赢，而是分别说清事实、感受与请求。例如把“你根本不在乎我”改成“今天等不到回复时，我很担心，下次能否提前告诉我”。' },
        { heading: '界限与尊重', text: '朋友可以拒绝借抄作业、可以不同意某个选择，也可以拥有新的朋友圈。界限不是疏远，而是让双方都能以真实状态留在关系中。' },
        { heading: '写作落点', text: '写友情不要只写一起欢笑。可以选择一次误会、一次拒绝或一次道歉，分析“理解”怎样从想当然走向认真倾听。' }
      ],
      model: '友情不是永不误会的默契，而是在误会发生后，双方仍愿意把猜测换成问题，把指责换成清楚的表达。',
      modelFrom: '文脉商声友情专题材料卡 · 关系维系',
      prompt: '写一段 250 字议论文，论证“真正的朋友是否需要把话说清楚”，必须包含一次让步反驳。',
      sourceIds: ['src-friendship-communication'],
      related: ['emotion-15-1', 'guide-material']
    },
    {
      id: 'topic-online-friendship',
      type: 'topic',
      title: '线上友情｜屏幕连接的陪伴与孤独',
      subtitle: '数字生活 · 在线关系',
      categories: ['current', 'ai', 'featured'],
      tags: ['在线友谊', '社交媒体', '孤独', '青年', '网络社交', '陪伴'],
      summary: '网络让相隔遥远的人保持联系，也可能用“随时在线”的错觉替代真实交流。判断线上关系是否有益，不能只看联系频率，还要看安全感、双向支持与现实行动。',
      cover: { glyph: '联', accent: '#456f99', soft: '#e8eff6' },
      readTime: 5,
      facts: [
        '在线友谊可以为青年提供联系与支持，但孤独感与线上关系质量并非简单的一一对应。',
        '社交媒体使用、社交焦虑与孤独之间存在复杂关联，使用方式比单纯时长更值得关注。',
        '被动刷屏、持续比较与睡前沉浸，可能挤占睡眠、现实互动和专注时间。'
      ],
      sections: [
        { heading: '先承认价值', text: '对异地亲友、兴趣社群和内向者来说，网络可能提供现实中暂时缺少的理解与表达空间。不能把线上友谊一律等同于虚假关系。' },
        { heading: '指出机制', text: '点赞和连续聊天能带来即时回应，却不等于被真正理解。长时间浏览他人的高光片段，也可能放大比较、焦虑与错失感。' },
        { heading: '建立边界', text: '更健康的在线关系需要有隐私意识、可拒绝的联系节奏、公开事实核验和转入现实支持的通道。重要情绪不能只交给陌生人或算法。' },
        { heading: '论点表达', text: '技术并没有自动让人更亲近，它只是改变了连接方式；关系的质量仍取决于真实表达、相互尊重与持续投入。' }
      ],
      model: '屏幕可以缩短距离，却无法替我们完成理解；真正的陪伴不在于消息出现得多快，而在于彼此是否愿意诚实回应，并在需要时走到现实里。',
      modelFrom: '文脉商声数字生活材料卡 · 在线友情',
      prompt: '围绕“为什么联系人越来越多，我们仍可能感到孤独”写一篇 300 字时评，提出一条青年可执行建议。',
      sourceIds: ['src-online-friendship', 'src-social-media-loneliness'],
      related: ['guide-commentary', 'topic-ai-service']
    },
    {
      id: 'topic-empathy-action',
      type: 'topic',
      title: '共情不是替别人难过，而是把理解变成行动',
      subtitle: '人物与写作 · 共情能力',
      categories: ['writing', 'people', 'featured'],
      tags: ['共情', '同理心', '善意', '亲社会行为', '陌生人善意', '行动'],
      summary: '共情若只停留在情绪感受，可能很快消散；把对方的处境与需要转化为尊重边界的帮助，才会成为稳定的亲社会行动。',
      cover: { glyph: '共', accent: '#4e766e', soft: '#e7f0ed' },
      readTime: 5,
      facts: [
        '共情与亲社会行为存在联系，但情绪共鸣仍需认知判断和实际行动来承接。',
        '帮助别人前先询问需要，能够减少居高临下的“替对方决定”。',
        '可持续的善意要兼顾他人尊严、自身边界与长期支持。'
      ],
      sections: [
        { heading: '概念区分', text: '“我看见你很难过”是情绪感受，“你觉得我现在能怎样帮助你”是尊重，“我陪你完成下一步”才是行动。三者并不自动发生。' },
        { heading: '避免施舍姿态', text: '把别人写成等待拯救的对象，容易让帮助变成展示自己善良的舞台。人物写作应保留受助者的判断、选择和尊严。' },
        { heading: '公共行动', text: '校园中的共情可以是阻止嘲笑、为行动不便者留出通道、给转学生介绍规则；公共生活中的共情则是无障碍设计、合理规则和可靠的求助渠道。' },
        { heading: '写作训练', text: '选择一个校园瞬间，删去“他很感动”等评价，只写观察到的处境、你采取的动作、对方是否愿意接受以及后续结果。' }
      ],
      model: '善良如果不肯停下来询问，就可能变成另一种傲慢；真正的共情，是看见他人的需要，也尊重他选择怎样被帮助。',
      modelFrom: '文脉商声人物与写作材料卡 · 共情行动',
      prompt: '以“帮他把事做完”和“陪他学会面对”为两个角度，写一段 220 字对比式议论文。',
      sourceIds: ['src-empathy-prosocial'],
      related: ['emotion-20-4', 'guide-material']
    },
    {
      id: 'topic-family-meaning',
      type: 'topic',
      title: '家庭功能｜安全感如何影响一个人的意义感',
      subtitle: '亲情专题 · 家庭与成长',
      categories: ['writing', 'current', 'featured'],
      tags: ['家庭', '亲情', '家庭功能', '亲子沟通', '成长', '安全感'],
      summary: '家庭对青少年的影响不只在物质条件，更在稳定支持、成员沟通、规则边界与共同参与。家庭并不完美，但可调整的沟通方式会给成长带来支点。',
      cover: { glyph: '家', accent: '#a36b35', soft: '#f5eadc' },
      readTime: 5,
      facts: [
        '家庭功能包括成员关系、沟通、规则、问题解决和情感支持等多个方面。',
        '有关中国青少年的纵向研究把家庭功能与生命意义感联系起来，提示稳定支持的重要性。',
        '改善家庭关系不等于要求孩子单方面体谅，而需要家庭成员共同调整表达与分工。'
      ],
      sections: [
        { heading: '从细节看家庭', text: '安全感可能来自一句“可以慢慢说”、一张写清分工的家务轮值表，或者犯错之后仍能讨论规则，而不是只写“父母很爱我”。' },
        { heading: '不回避矛盾', text: '家庭也会疲惫、争吵和偏心。作文如果只写温暖而没有冲突，容易失真；看到矛盾，才有机会讨论如何修复。' },
        { heading: '共同改变', text: '家庭功能不是谁永远付出。孩子可以表达感受，父母需要倾听；谁负责什么、哪些边界不能被玩笑越过，都应被协商。' },
        { heading: '思辨方向', text: '家庭不是决定命运的唯一变量。学校、同伴、社区与个人能动性同样重要；写家庭的影响，要避免把所有问题简单归因于“原生家庭”。' }
      ],
      model: '一个家庭最可贵的，不是从未发生冲突，而是允许脆弱被说出来，让规则可以商量，让每个成员都学会承担与重新靠近。',
      modelFrom: '文脉商声亲情专题材料卡 · 家庭功能',
      prompt: '以“餐桌上的那次谈话”为场景，写一段 350 字散文，呈现家庭从回避问题到开始沟通的变化。',
      sourceIds: ['src-family-functioning'],
      related: ['emotion-09-1', 'guide-material']
    },
    {
      id: 'method-expressive-writing',
      type: 'topic',
      title: '表达性写作｜把模糊情绪写成可读的细节',
      subtitle: '写作方法 · 情感表达',
      categories: ['writing', 'rhetoric', 'featured'],
      tags: ['表达性写作', '情感表达', '记叙文', '细节', '亲情', '友情'],
      summary: '表达性写作强调用语言整理经验与情绪。对高中生而言，它不是发泄或堆砌抒情，而是把“我很乱”拆成事实、感受、需要和新的理解。',
      cover: { glyph: '写', accent: '#a94f3c', soft: '#f9e9e4' },
      readTime: 5,
      facts: [
        '表达性写作通过书写帮助写作者组织情绪与经验，并理解事件背后的意义。',
        '具体事实、身体感觉与个人联想，比“非常难受”“无比感动”更能唤起读者感受。',
        '书写情感也需要保护隐私和边界，不必把所有私人信息公开给读者。'
      ],
      sections: [
        { heading: '四步写法', text: '第一步只写事实：谁在何时做了什么；第二步写身体与情绪：我当时怎样反应；第三步追问需要：我真正希望被理解的是什么；第四步重新命名：这段经历让我改变什么看法。' },
        { heading: '把评价改成细节', text: '删掉“妈妈很关心我”，改成“她把已经放凉的饭又热了一遍，自己却只喝了半碗汤”。不是直接宣布情感，而是让动作承担表达。' },
        { heading: '避免表演式煽情', text: '不必每两句就出现泪水、暴雨和长叹。克制的语气、短暂停顿和一个没有说完的动作，往往更接近真实生活。' },
        { heading: '隐私与虚构边界', text: '写作允许删改与重组，但涉及真实人物隐私时，应改变可识别信息；非虚构也不等于把所有私事交给公众阅读。' }
      ],
      model: '书写不是为了把情绪写得更响，而是为了把一团模糊的疼，慢慢整理成自己能够理解、也愿意继续生活的事实。',
      modelFrom: '文脉商声写作方法卡 · 表达性写作',
      prompt: '按“事实—感受—需要—新理解”四步，把最近一次与家人或朋友的误会写成一则 300 字写作笔记。',
      sourceIds: ['src-expressive-writing'],
      related: ['guide-material', 'emotion-01-3']
    },
    {
      id: 'topic-care-dignity',
      type: 'topic',
      title: '照护长辈｜孝顺不是包办，而是看见尊严与选择',
      subtitle: '家庭与责任 · 照护伦理',
      categories: ['people', 'writing', 'current', 'featured'],
      tags: ['照顾长辈', '孝亲', '照护', '尊严', '家庭责任', '自主'],
      summary: '照护长辈需要时间、耐心和资源，也要尊重老人的意愿、隐私与决定权。真正的孝亲不能只强调子女牺牲，还应建立家庭分工与可持续的社会支持。',
      cover: { glyph: '照', accent: '#17191b', soft: '#eef0f1' },
      readTime: 5,
      facts: [
        '家庭照护会影响照料者的时间、工作、经济与关系选择，责任往往分配不均。',
        '老人即使需要帮助，也仍保有对生活方式、医疗沟通和日常安排的选择需要。',
        '照护不仅是子女的道德义务，也需要社区、医疗、保险与公共服务共同支持。'
      ],
      sections: [
        { heading: '区分照顾与控制', text: '帮长辈调大手机字号是照顾，未经同意翻看聊天记录就是越界；代挂号是支持，替老人决定一切治疗选择则忽视了本人的意愿。' },
        { heading: '看见照料者', text: '长期照护者可能同时承受工作、睡眠和情绪压力。家庭不能把责任默认交给“最懂事”或收入最低的成员，应公开分工、承认疲惫并寻求外部帮助。' },
        { heading: '人物通讯切口', text: '采访一位照顾长辈的普通人，重点问：一天怎样分配时间？哪件小事最耗力？老人最希望保留什么决定？哪个社会服务减轻了负担？' },
        { heading: '议论文论点', text: '孝顺不应被理解为无限牺牲，而应让老人保有尊严、让照料者获得支持、让责任在家庭与社会之间形成可持续的分担。' }
      ],
      model: '真正的照护不是以爱为名替一个人做完所有决定，而是在他需要时扶住手臂，在他还能选择时把决定权留在他的手里。',
      modelFrom: '文脉商声家庭责任材料卡 · 照护与尊严',
      prompt: '写一则 350 字人物通讯，记录一名家庭照料者的一天；至少引用一句本人原话，并写出一个照护与尊重自主之间的两难。',
      sourceIds: ['src-family-caregiving'],
      related: ['emotion-23-4', 'guide-material']
    },
    {
      id: 'topic-social-media-relief',
      type: 'topic',
      title: '网络情绪出口｜倾诉为何有时更孤独？',
      subtitle: '数字社会 · 情绪与媒介',
      categories: ['current', 'ai', 'writing', 'featured'],
      tags: ['社交媒体', '孤独', '倾诉', '情绪', '青年', '网络关系'],
      summary: '社交平台提供即时倾诉与同类支持，也可能用流量逻辑、比较和碎片回应放大焦虑。网络不是原罪，关键是让技术承担连接功能而不替代真实关系。',
      cover: { glyph: '屏', accent: '#4b7590', soft: '#e7f0f4' },
      readTime: 5,
      facts: [
        '社交焦虑、社交媒体使用方式与孤独感之间可能存在双向影响。',
        '高频率点赞或浏览不必然带来被理解感，互动内容与关系深度同样重要。',
        '学校与家庭需要提供可接近的心理支持，而不是把所有情绪问题交给学生自行消化。'
      ],
      sections: [
        { heading: '现象入口', text: '把一条情绪发出去，有人点赞却没人询问，有人留言却只给结论。越是期待回应，越可能因为碎片互动而感到落空。' },
        { heading: '分析双重机制', text: '平台能降低说出口的门槛，也能用公开比较、持续在线和即时反馈制造压力。写作应具体区分主动表达、被动浏览、匿名倾诉与现实支持。' },
        { heading: '责任边界', text: '平台应提供隐私保护、适度提醒和求助入口；学校应减少污名化；同学更应学会先倾听再建议，不用“想开点”结束对话。' },
        { heading: '结尾行动', text: '一个可执行的行动是：当重要情绪持续出现时，把“发出去”改成明确地向一位可信赖的人发出邀请，并约定具体时间和谈话方式。' }
      ],
      model: '网络可以接住一句没有地方说的话，却不能替代一次真正被听见的对话；技术应当把人送回现实支持，而不是让情绪停在无休止滑动的屏幕里。',
      modelFrom: '文脉商声数字社会材料卡 · 网络情绪出口',
      prompt: '以“为什么越在线，有时越孤独”为题写一段 260 字议论文，包含平台、学校和同学三个主体责任。',
      sourceIds: ['src-social-media-loneliness', 'src-online-friendship'],
      related: ['guide-commentary', 'topic-online-friendship']
    }
  ],

  quotes: [
    { id: 'quote-guanju-love', text: '关关雎鸠，在河之洲。窈窕淑女，君子好逑。', author: '《诗经》', source: '《关雎》', themes: ['爱情', '情感', '美好', '追求'], use: '写真诚爱慕、美好情感与含蓄表达。' },
    { id: 'quote-lishangyin-love', text: '身无彩凤双飞翼，心有灵犀一点通。', author: '李商隐', source: '《无题》', themes: ['爱情', '心灵相通', '思念', '情感'], use: '写默契、理解与超越外表的深层沟通。' },
    { id: 'quote-qinguan-love', text: '两情若是久长时，又岂在朝朝暮暮。', author: '秦观', source: '《鹊桥仙》', themes: ['爱情', '距离', '长久', '情感'], use: '写成熟情感不依赖时刻相伴，而重真诚与坚守。' },
    { id: 'quote-nalan-love', text: '人生若只如初见，何事秋风悲画扇。', author: '纳兰性德', source: '《木兰花·拟古决绝词柬友》', themes: ['爱情', '变化', '珍惜', '初见'], use: '写关系变化、珍惜初心与时间考验。' },
    { id: 'quote-bogu', text: '博观而约取，厚积而薄发。', author: '苏轼', source: '《稼说送张琥》', themes: ['积累', '阅读', '写作'], use: '写长期积累、读书方法与素材沉淀。' },
    { id: 'quote-sushi-win', text: '胜固欣然，败亦可喜。', author: '苏轼', source: '《观棋》', themes: ['成败', '心态', '成长'], use: '写正确看待输赢、复盘与成长。' },
    { id: 'quote-libai-wind', text: '长风破浪会有时，直挂云帆济沧海。', author: '李白', source: '《行路难·其一》', themes: ['信念', '理想', '困境'], use: '写逆境中的自信与行动。' },
    { id: 'quote-wangwei-cloud', text: '行到水穷处，坐看云起时。', author: '王维', source: '《终南别业》', themes: ['转机', '从容', '观察'], use: '写困境转念、发现新路。' },
    { id: 'quote-liuyuxi-gold', text: '千淘万漉虽辛苦，吹尽狂沙始到金。', author: '刘禹锡', source: '《浪淘沙·其八》', themes: ['磨砺', '筛选', '坚持'], use: '写证据筛选、长期打磨。' },
    { id: 'quote-luyou-practice', text: '纸上得来终觉浅，绝知此事要躬行。', author: '陆游', source: '《冬夜读书示子聿》', themes: ['实践', '调查', '写作'], use: '写采访、实地观察与知行合一。' },
    { id: 'quote-zhuxi-source', text: '问渠那得清如许？为有源头活水来。', author: '朱熹', source: '《观书有感·其一》', themes: ['阅读', '更新', '思考'], use: '写持续输入与新知识。' },
    { id: 'quote-wanganshi-view', text: '不畏浮云遮望眼，自缘身在最高层。', author: '王安石', source: '《登飞来峰》', themes: ['视野', '判断', '格局'], use: '写不被短期流量和噪声影响。' },
    { id: 'quote-zhengbanqiao-simple', text: '删繁就简三秋树，领异标新二月花。', author: '郑燮', source: '题书斋联', themes: ['删改', '创新', '简洁'], use: '写写作删改与表达创新。' },
    { id: 'quote-liuxie-know', text: '操千曲而后晓声，观千剑而后识器。', author: '刘勰', source: '《文心雕龙·知音》', themes: ['积累', '鉴赏', '训练'], use: '写广泛阅读、比较与判断力。' },
    { id: 'quote-liuxie-feel', text: '登山则情满于山，观海则意溢于海。', author: '刘勰', source: '《文心雕龙·神思》', themes: ['想象', '情感', '构思'], use: '写移情、场景与创作想象。' },
    { id: 'quote-wangguowei-inside', text: '入乎其内，故能写之；出乎其外，故能观之。', author: '王国维', source: '《人间词话》', themes: ['体验', '反思', '写作'], use: '写体验与观察的双重视角。' },
    { id: 'quote-dufu-master', text: '别裁伪体亲风雅，转益多师是汝师。', author: '杜甫', source: '《戏为六绝句·其六》', themes: ['创新', '学习', '判断'], use: '写继承创新与多源学习。' },
    { id: 'quote-yuan-natural', text: '一语天然万古新，豪华落尽见真淳。', author: '元好问', source: '《论诗三十首·其四》', themes: ['真实', '简洁', '表达'], use: '写真实内容与去伪饰。' },
    { id: 'quote-bai-time', text: '文章合为时而著，歌诗合为事而作。', author: '白居易', source: '《与元九书》', themes: ['现实', '责任', '写作'], use: '写写作回应时代与现实问题。' },
    { id: 'quote-confucius-teach', text: '不愤不启，不悱不发。', author: '孔子', source: '《论语·述而》', themes: ['教育', '思考', '提问'], use: '写问题驱动与主动学习。' },
    { id: 'quote-quyuan-seek', text: '路漫漫其修远兮，吾将上下而求索。', author: '屈原', source: '《离骚》', themes: ['探索', '理想', '坚持'], use: '写科技探索、理想与现实。' },
    { id: 'quote-xunzi-steps', text: '不积跬步，无以至千里；不积小流，无以成江海。', author: '荀子', source: '《劝学》', themes: ['积累', '行动', '成长'], use: '写长期训练与微小行动。' },
    { id: 'quote-liji-learning', text: '博学之，审问之，慎思之，明辨之，笃行之。', author: '《礼记》', source: '《中庸》', themes: ['学习', '求证', '行动'], use: '写完整学习链与证据意识。' },
    { id: 'quote-sushi-mountain', text: '不识庐山真面目，只缘身在此山中。', author: '苏轼', source: '《题西林壁》', themes: ['视角', '局限', '反思'], use: '写多角度观察与跳出自身立场。' },
    { id: 'quote-wanganshi-hard', text: '看似寻常最奇崛，成如容易却艰辛。', author: '王安石', source: '《题张司业诗》', themes: ['匠心', '努力', '表里'], use: '写“台上轻松”背后的长期付出。' },
    { id: 'quote-yuanmei-revise', text: '爱好由来落笔难，一诗千改始心安。', author: '袁枚', source: '《遣兴》', themes: ['修改', '写作', '精益'], use: '写写作修改与打磨过程。' },
    { id: 'quote-taoyuanming-time', text: '盛年不重来，一日难再晨。及时当勉励，岁月不待人。', author: '陶渊明', source: '《杂诗·其一》', themes: ['时间', '珍惜', '行动'], use: '写青春、时间与主动行动。' },
    { id: 'quote-zhuxi-time', text: '少年易老学难成，一寸光阴不可轻。', author: '朱熹', source: '《劝学诗》', themes: ['学习', '时间', '成长'], use: '写珍惜时间与持续学习。' },
    { id: 'quote-original-1', text: '技术把答案推到眼前，语文让我们继续追问：依据是什么，代价由谁承担。', author: '文脉商声原创', source: 'AI 与语文主题句', themes: ['AI', '语文', '责任'], use: '写技术与人文的价值。' },
    { id: 'quote-original-2', text: '数据的背后是具体的人：每一次点击，都值得被准确描述、被认真理解。', author: '文脉商声原创', source: '电商与数据主题句', themes: ['电商', '数据', '人'], use: '写数据背后的人与温度。' },
    { id: 'quote-original-3', text: '商品详情页的第一句话，不是形容词的盛宴，而是用户问题的入口。', author: '文脉商声原创', source: '电商写作主题句', themes: ['文案', '用户', '写作'], use: '写读者意识与商品表达。' },
    { id: 'quote-original-4', text: 'AI 可以生成流畅，但观察、核实和负责，仍然要由人完成。', author: '文脉商声原创', source: 'AI 素养主题句', themes: ['AI', '核实', '责任'], use: '写 AI 写作与人的能力。' },
    { id: 'quote-original-5', text: '修辞的力量，不在把话说得更满，而在把事实说得更准。', author: '文脉商声原创', source: '修辞伦理主题句', themes: ['修辞', '真实', '表达'], use: '写修辞的边界。' },
    { id: 'quote-original-6', text: '算法决定先看见什么，判断决定最终相信什么。', author: '文脉商声原创', source: '平台与媒介主题句', themes: ['算法', '判断', '媒介'], use: '写信息选择与独立思考。' },
    { id: 'quote-original-7', text: '人物通讯的起点，不是“他成功了”，而是“他在哪一个具体时刻作了选择”。', author: '文脉商声原创', source: '人物写作主题句', themes: ['人物', '选择', '通讯'], use: '写人物通讯与新闻写作。' },
    { id: 'quote-original-8', text: '商业的速度越快，写作越要替事实保留位置。', author: '文脉商声原创', source: '电商伦理主题句', themes: ['电商', '事实', '速度'], use: '写直播、文案与事实核验。' }
  ],

  sources: [
    { id: 'src-deepseek-official', type: '官方网站', title: 'DeepSeek 官方网站', author: 'DeepSeek', year: '2023—2026', url: 'https://www.deepseek.com/', note: '用于核对公司产品与模型公开信息。', accessed: '2026-12-21' },
    { id: 'src-deepseek-r1', type: '研究论文', title: 'DeepSeek-R1: Incentivizing Reasoning Capability in LLMs via Reinforcement Learning', author: 'DeepSeek-AI', year: '2025', url: 'https://arxiv.org/abs/2501.12948', note: 'DeepSeek 公开技术报告；人物写作只使用公开可核验成果。', accessed: '2026-12-21' },
    { id: 'src-unitree-official', type: '官方网站', title: 'Unitree Robotics 官方网站', author: '宇树科技', year: '2016—2026', url: 'https://www.unitree.com/', note: '用于核对四足与人形机器人产品公开资料。', accessed: '2026-12-21' },
    { id: 'src-lifei-stanford', type: '大学主页', title: "Fei-Fei Li's Profile", author: 'Stanford Profiles', year: '2026', url: 'https://profiles.stanford.edu/fei-fei-li', note: '李飞飞斯坦福官方主页，用于核对职位与研究领域。', accessed: '2026-12-21' },
    { id: 'src-nvidia-official', type: '官方网站', title: 'NVIDIA 官方网站', author: 'NVIDIA', year: '1993—2026', url: 'https://www.nvidia.com/en-us/', note: '用于核对 GPU、CUDA 与公司公开资料。', accessed: '2026-12-21' },
    { id: 'src-nvidia-profile', type: '机构资料', title: 'Jensen Huang leadership profile', author: 'NVIDIA', year: '2026', url: 'https://www.nvidia.com/en-us/about-nvidia/leadership/', note: '英伟达领导层公开介绍。', accessed: '2026-12-21' },
    { id: 'src-hinton-nobel', type: '官方资料', title: 'Geoffrey Hinton – Nobel Prize in Physics 2024', author: 'The Nobel Prize', year: '2024', url: 'https://www.nobelprize.org/prizes/physics/2024/hinton/facts/', note: '诺贝尔奖官网，用于核对 2024 年物理学奖信息。', accessed: '2026-12-21' },
    { id: 'src-hassabis-nobel', type: '官方资料', title: 'Demis Hassabis – Nobel Prize in Chemistry 2024', author: 'The Nobel Prize', year: '2024', url: 'https://www.nobelprize.org/prizes/chemistry/2024/hassabis/facts/', note: '诺贝尔奖官网，用于核对 AlphaFold 与 2024 年化学奖信息。', accessed: '2026-12-21' },
    { id: 'src-andrew-ng-coursera', type: '课程平台', title: 'Andrew Ng, Instructor', author: 'Coursera', year: '2026', url: 'https://www.coursera.org/instructor/andrewng', note: '吴恩达在 Coursera 的公开讲师资料。', accessed: '2026-12-21' },
    { id: 'src-turing-profile', type: '百科与机构资料', title: 'Alan Turing: The Enigma of Intelligence', author: 'Encyclopaedia Britannica', year: '2026', url: 'https://www.britannica.com/biography/Alan-Turing', note: '用于核对图灵公开生平。', accessed: '2026-12-21' },
    { id: 'src-turing-mind', type: '经典论文', title: 'Computing Machinery and Intelligence', author: 'Alan M. Turing', year: '1950', url: 'https://doi.org/10.1093/mind/LIX.236.433', note: '图灵测试与机器智能讨论的经典原文。', accessed: '2026-12-21' },
    { id: 'src-mccarthy-profile', type: '机构资料', title: 'John McCarthy', author: 'Stanford University', year: '2026', url: 'https://www-formal.stanford.edu/jmc/', note: '麦卡锡斯坦福个人主页存档。', accessed: '2026-12-21' },
    { id: 'src-mccarthy-ai', type: '历史文献', title: 'A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence', author: 'John McCarthy et al.', year: '1955', url: 'http://jmc.stanford.edu/articles/dartmouth/dartmouth.pdf', note: '“人工智能”命名与达特茅斯项目的重要原始文献。', accessed: '2026-12-21' },
    { id: 'src-turing-ai-pioneers', type: '机构资料', title: 'Turing Award: AI pioneers', author: 'Association for Computing Machinery', year: '2018', url: 'https://amturing.acm.org/', note: '图灵奖官网，用于核对辛顿、杨立昆、本吉奥的 2018 年获奖信息。', accessed: '2026-12-21' },
    { id: 'src-imagenet-paper', type: '研究论文', title: 'ImageNet: A large-scale hierarchical image database', author: 'Jia Deng et al.', year: '2009', url: 'https://doi.org/10.1109/CVPR.2009.5206848', note: 'ImageNet 数据集代表论文。', accessed: '2026-12-21' },
    { id: 'src-deep-learning-nature', type: '研究论文', title: 'Deep learning', author: 'Yann LeCun, Yoshua Bengio, Geoffrey Hinton', year: '2015', url: 'https://doi.org/10.1038/nature14539', note: '深度学习综述，梳理 CNN、循环网络与表示学习。', accessed: '2026-12-21' },
    { id: 'src-ai-writing-ethics', type: '研究论文', title: 'Student Perceptions of AI-Assisted Writing and Academic Integrity', author: 'Brady Lund et al.', year: '2025', url: 'https://doi.org/10.3390/aieduc1010002', note: '研究学生对 AI 辅助写作、学术诚信与不端风险的看法。', accessed: '2026-12-21' },
    { id: 'src-human-ai-writing', type: '研究论文', title: 'Human-AI collaboration patterns in AI-assisted academic writing', author: 'Andy Nguyen et al.', year: '2024', url: 'https://doi.org/10.1080/03075079.2024.2323593', note: '讨论 AI 辅助学术写作中的人机协作模式。', accessed: '2026-12-21' },
    { id: 'src-ai-literacy-k12', type: '研究论文', title: 'K-12 Education in the Age of AI: A Call to Action for K-12 AI Literacy', author: 'Ning Wang, James C. Lester', year: '2023', url: 'https://doi.org/10.1007/s40593-023-00358-x', note: 'K-12 AI 素养教育倡议。', accessed: '2026-12-21' },
    { id: 'src-ai-literacy-humanities', type: '研究论文', title: 'Building AI literacy for humanities students: teaching beyond generative AI', author: 'Bruno Galmar', year: '2024', url: 'https://doi.org/10.1007/s00146-024-02091-y', note: '讨论人文学科学生的 AI 素养应超越生成工具操作。', accessed: '2026-12-21' },
    { id: 'src-ai-service-trust', type: '研究论文', title: 'In companies we trust: consumer adoption of artificial intelligence services and the role of trust', author: 'Darius-Aurel Frank et al.', year: '2023', url: 'https://doi.org/10.1108/ITP-09-2022-0721', note: '研究消费者采用 AI 服务时对企业和系统的信任。', accessed: '2026-12-21' },
    { id: 'src-live-review', type: '研究论文', title: 'Live Streaming Commerce: A Review and Research Agenda', author: 'Xi Luo et al.', year: '2023', url: 'https://doi.org/10.1080/08874417.2023.2290574', note: '直播电商研究综述。', accessed: '2026-12-21' },
    { id: 'src-kuaishou-platform', type: '研究论文', title: 'Platformization of the Unlikely Creative Class: Kuaishou and Chinese Digital Cultural Production', author: 'Jian Lin, Jeroen de Kloet', year: '2019', url: 'https://doi.org/10.1177/2056305119883430', note: '平台如何塑造中国数字内容生产者。', accessed: '2026-12-21' },
    { id: 'src-peng-2021', type: '研究论文', title: 'Poverty alleviation through e-commerce: Village involvement and demonstration policies in rural China', author: 'Chao Peng, Biao Ma, Chen Zhang', year: '2021', url: 'https://doi.org/10.1016/S2095-3119(20)63422-0', note: '中国农村电商与减贫机制研究。', accessed: '2026-12-21' },
    { id: 'src-jd-rural', type: '研究专章', title: 'JD.com: Using E-commerce to Alleviate Rural Poverty in China', author: 'Lydia J. Price, Xiaowen Liu, Ni Jing Hua', year: '2021', url: 'https://doi.org/10.1093/oso/9780198870708.003.0030', note: '京东农村电商案例，适合与自营物流人物素材互证。', accessed: '2026-12-21' },
    { id: 'src-ceo-persona', type: '研究论文', title: 'The Platformized Commercial Persona: CEO Visibility, Fan Labor, and Consumer Engagement in Short-Video Social Commerce', author: 'Hongbo Liao, Jiangmin Ding', year: '2026', url: 'https://doi.org/10.3390/bs16091607', note: '研究短视频社交电商中的 CEO 可见度与消费者参与。', accessed: '2026-12-21' },
    { id: 'src-chatgpt-study', type: '研究论文', title: 'Future research recommendations for transforming higher education with generative AI', author: 'Thomas K. F. Chiu', year: '2024', url: 'https://doi.org/10.1016/j.caeai.2023.100197', note: '生成式 AI 改变高等教育的未来研究建议。', accessed: '2026-12-21' },
    { id: 'src-ai-research-review', type: '研究论文', title: 'AI for scientific discovery: opportunities and challenges', author: 'Nature Machine Intelligence (参考专题)', year: '2024—2026', url: 'https://www.nature.com/natmachintell/', note: 'AI 辅助科学发现主题入口，用于延伸检索；具体事实以原始论文为准。', accessed: '2026-12-21' },
    { id: 'src-rhetoric-advertising', type: '研究论文', title: 'Analysis of Rhetoric Examples in Chinese and English Advertising Languages', author: 'Shen Zhang-rong', year: '2003', url: 'https://openalex.org/W2376097830', note: '中英广告修辞案例研究入口。', accessed: '2026-12-21' },
    { id: 'src-platform-entrepreneurship', type: '研究论文', title: 'Digital platforms and entrepreneurship: a review', author: '平台创业研究专题', year: '2020—2026', url: 'https://openalex.org/', note: '平台经济与创业研究检索入口。', accessed: '2026-12-21' },
    { id: 'src-west-entrepreneurship', type: '公开资料', title: 'Encyclopaedia Britannica: Business and Entrepreneurship', author: 'Encyclopaedia Britannica', year: '2026', url: 'https://www.britannica.com/money', note: '企业家公开传记检索入口；具体条目请在站内搜索姓名。', accessed: '2026-12-21' },
    { id: 'src-alibaba-history', type: '企业公开资料', title: 'Alibaba Group: Our history and business', author: 'Alibaba Group', year: '1999—2026', url: 'https://www.alibabagroup.com/', note: '阿里巴巴官方资料入口，用于核对企业公开历史。', accessed: '2026-12-21' },
    { id: 'src-sibling-conflict', type: '研究论文', title: 'Sibling Conflict and Closeness: The Effects of Sex, Number of Siblings, Relatedness, and Parental Resemblance', author: 'Jessica A. Hehman, Rebecca L. Burch', year: '2023', url: 'https://doi.org/10.1007/s40806-022-00353-w', note: '从冲突与亲近两个维度理解手足关系，可支持“姐弟/兄妹不只是年龄角色”的写作观点。', accessed: '2026-12-22' },
    { id: 'src-friendship-communication', type: '研究论文', title: 'Relational Uncertainty, Self-Other Inclusion, and Communication Satisfaction as Predictors of Friendship Maintenance', author: 'Katherine E. Forsythe, Andrew M. Ledbetter', year: '2015', url: 'https://doi.org/10.1080/10510974.2015.1018444', note: '友情需要沟通、确认与持续维护，而非只依靠熟悉。', accessed: '2026-12-22' },
    { id: 'src-online-friendship', type: '研究论文', title: 'Loneliness and online friendships in emerging adults', author: 'Michelle Hood, Peter A. Creed', year: '2017', url: 'https://doi.org/10.1016/j.paid.2017.03.045', note: '研究青年在线友谊与孤独感，可用于网络社交和真实陪伴的辩证讨论。', accessed: '2026-12-22' },
    { id: 'src-social-media-loneliness', type: '研究论文', title: 'Social media use, social anxiety, and loneliness: A systematic review', author: 'Emily B. O’Day, Richard G. Heimberg', year: '2021', url: 'https://doi.org/10.1016/j.chbr.2021.100070', note: '系统梳理社交媒体使用、社交焦虑与孤独的关系。', accessed: '2026-12-22' },
    { id: 'src-empathy-prosocial', type: '研究论文', title: 'The Influence of College Students’ Empathy on Prosocial Behavior in the COVID-19 Pandemic', author: 'Yanfei Jiang, Youjuan Yao', year: '2021', url: 'https://doi.org/10.3389/fpsyt.2021.782246', note: '研究共情与亲社会行为之间的联系，可用于陌生人善意与陪伴主题。', accessed: '2026-12-22' },
    { id: 'src-family-functioning', type: '研究论文', title: 'Family Functioning and Meaning in Life among Chinese Pre-adolescents and Adolescents: A 4-wave Longitudinal Study', author: 'Daniel T. L. Shek, Yi-Ting Tang', year: '2025', url: 'https://doi.org/10.1007/s12187-025-10238-6', note: '中国青少年家庭功能与生命意义的追踪研究。', accessed: '2026-12-22' },
    { id: 'src-expressive-writing', type: '研究论文', title: 'The Effects of Expressive Writing on the Cultural-Emotional Expression of Filipino Adolescents', author: 'Emma Flor Ubalde', year: '2026', url: 'https://doi.org/10.70838/pemj.630806', note: '表达性写作与青少年文化情感表达研究，为情感记叙文教学提供依据。', accessed: '2026-12-22' },
    { id: 'src-family-caregiving', type: '研究论文', title: 'Older adults on the dating market: The role of family caregiving responsibilities', author: 'Lauren E. Harris', year: '2023', url: 'https://doi.org/10.1111/jomf.12904', note: '家庭照护责任如何影响关系选择，可支持照顾长辈与家庭责任的边界讨论。', accessed: '2026-12-22' },
    { id: 'src-kingsoft-history', type: '企业公开资料', title: '金山软件官方资料与公司发展介绍', author: '金山软件', year: '1988—2026', url: 'https://www.kingsoft.com/', note: '用于核对金山软件与 WPS 等公开业务资料；具体年份与职务变化仍应结合港交所公告和公司年报。', accessed: '2026-12-23' },
    { id: 'src-xiaomi-history', type: '企业公开资料', title: '小米集团官方资料与公开发展信息', author: '小米集团', year: '2010—2026', url: 'https://www.mi.com/global/about/', note: '用于核对小米成立、产品发布和业务布局等公开资料；具体经营数据以公司公告与年报为准。', accessed: '2026-12-23' },
    { id: 'src-huawei-history', type: '企业公开资料', title: '华为官方网站：关于华为', author: '华为', year: '1987—2026', url: 'https://www.huawei.com/cn/about-huawei', note: '用于核对华为公开发展历程、业务与组织资料；人物写作应进一步核对公开采访和年报。', accessed: '2026-12-23' },
    { id: 'src-gree-history', type: '企业公开资料', title: '格力电器官方网站与公开企业资料', author: '格力电器', year: '1991—2026', url: 'https://www.gree.com/', note: '用于核对格力公开业务与多元化方向；涉及具体年份、职务和经营结果时应查阅公司公告。', accessed: '2026-12-23' },
    { id: 'src-fuyao-history', type: '企业公开资料', title: '福耀集团官方网站与企业介绍', author: '福耀集团', year: '1987—2026', url: 'https://www.fuyaogroup.com/', note: '用于核对福耀发展、汽车玻璃业务和全球化公开资料；具体经营与公益数据以公司及基金会公告为准。', accessed: '2026-12-23' },
    { id: 'src-neworiental-history', type: '企业公开资料', title: '新东方官方网站与公开企业资料', author: '新东方', year: '1993—2026', url: 'https://www.neworiental.org/', note: '用于核对新东方发展与教育业务公开资料；转型期数据以公司公告、财报和公开报道为准。', accessed: '2026-12-23' },
    { id: 'src-bytedance-history', type: '企业公开资料', title: '字节跳动官方网站与公开企业资料', author: '字节跳动', year: '2012—2026', url: 'https://www.bytedance.com/', note: '用于核对字节跳动公开产品与公司介绍；算法治理和全球监管议题需结合各国官方文件与原始报道。', accessed: '2026-12-23' },
    { id: 'src-cas', type: '科研机构', title: '中国科学院官方网站', author: '中国科学院', year: '1949—2026', url: 'https://www.cas.cn/', note: '用于检索中国科学家、科研进展与机构公开资料；具体人物事实与数据以论文、机构公告及权威传记为准。', accessed: '2026-12-23' },
    { id: 'src-cnsa', type: '官方机构', title: '国家航天局官方网站', author: '国家航天局', year: '1993—2026', url: 'https://www.cnsa.gov.cn/', note: '用于核对长征火箭、探月、火星、北斗和空间站等公开任务信息。', accessed: '2026-12-23' },
    { id: 'src-huawei-harmonyos', type: '企业官方资料', title: 'HarmonyOS 官方网站', author: '华为', year: '2019—2026', url: 'https://www.harmonyos.com/', note: '用于核对鸿蒙系统公开产品与开发者信息；具体版本和装机数据以华为公告为准。', accessed: '2026-12-23' },
    { id: 'src-openharmony', type: '开源项目', title: 'OpenHarmony 官方网站', author: 'OpenHarmony 开源项目', year: '2020—2026', url: 'https://www.openharmony.cn/', note: '用于核对开源鸿蒙生态、开发文档与社区公开资料。', accessed: '2026-12-23' },
    { id: 'src-anthropic-claude', type: '企业官方资料', title: 'Claude by Anthropic', author: 'Anthropic', year: '2021—2026', url: 'https://www.anthropic.com/claude', note: '用于核对 Claude 产品与 Anthropic 安全研究公开信息；模型能力和测试结果以官方报告为准。', accessed: '2026-12-23' },
    { id: 'src-openai-codex', type: '企业官方资料', title: 'OpenAI Codex', author: 'OpenAI', year: '2021—2026', url: 'https://openai.com/codex/', note: '用于核对 Codex 产品与编程协作能力公开资料；技术细节应结合官方文档和开发者测试。', accessed: '2026-12-23' },
    { id: 'src-openai-chatgpt', type: '企业官方资料', title: 'ChatGPT by OpenAI', author: 'OpenAI', year: '2022—2026', url: 'https://openai.com/chatgpt/overview/', note: '用于核对 ChatGPT 产品公开介绍与使用边界。', accessed: '2026-12-23' },
    { id: 'src-spacex-starship', type: '企业官方资料', title: 'SpaceX Starship', author: 'SpaceX', year: '2019—2026', url: 'https://www.spacex.com/vehicles/starship/', note: '用于核对 Starship 与 Super Heavy 的公开设计、任务和试验信息。', accessed: '2026-12-23' },
    { id: 'src-tesla-about', type: '企业官方资料', title: 'Tesla: About Us', author: 'Tesla', year: '2003—2026', url: 'https://www.tesla.com/about', note: '用于核对 Tesla 公开使命、产品与公司信息。', accessed: '2026-12-23' },
    { id: 'src-gates-foundation', type: '机构官方资料', title: 'Bill & Melinda Gates Foundation: About', author: 'Gates Foundation', year: '2000—2026', url: 'https://www.gatesfoundation.org/about', note: '用于核对基金会公开使命、项目与年度报告。', accessed: '2026-12-23' },
    { id: 'src-linux-foundation', type: '开源机构', title: 'The Linux Foundation', author: 'Linux Foundation', year: '1991—2026', url: 'https://www.linuxfoundation.org/', note: '用于核对 Linux、Git 与开源协作生态的公开机构资料。', accessed: '2026-12-23' },
    { id: 'src-tech-companies', type: '公开企业资料', title: '国内外科技公司官方网站、年报与公开公告', author: '相关企业官方渠道', year: '1990年代—2026', url: 'https://www.sec.gov/edgar/search/', note: '用于检索上市公司年报、招股书和公开公告；非上市公司与国内企业信息应同时核对官方网站、监管公告和权威媒体。', accessed: '2026-12-23' },
    { id: 'src-ai-safety-report', type: '研究机构资料', title: 'Anthropic Safety and Research', author: 'Anthropic', year: '2021—2026', url: 'https://www.anthropic.com/research', note: '用于核对 Anthropic 安全研究、模型行为与对齐方法公开资料；具体技术结论以论文和系统卡为准。', accessed: '2026-12-23' }
  ]
};

/*
 * 文脉商声 · 人物时期档案
 * 同一人物拆分为不同阶段，每个阶段具有独立处境、事实、矛盾、判断与例段，供学生比较使用。
 */
window.DEEP_MATERIALS = [
  {
    id: 'period-lei-jun-kingsoft',
    type: 'person-period',
    title: '雷军早期｜1992—1998：从一线程序员到软件产品负责人',
    subtitle: '雷军时期档案 01 · 金山软件',
    categories: ['people', 'writing', 'current'],
    tags: ['雷军', '金山软件', 'WPS', '程序员', '早期经历'],
    summary: '这一阶段的雷军面对的不是“创业神话”，而是国产软件如何在技术积累、盗版环境与国外产品竞争中长期生存。他从具体代码和产品打磨进入管理，形成了后来反复强调的“把产品做到极致”的意识。',
    cover: { glyph: '早', accent: '#8f5b2d', soft: '#f7eadb' },
    readTime: 6,
    facts: [
      '雷军于 1992 年加入金山软件，早期参与并推动 WPS 等国产软件研发。',
      '20 世纪 90 年代，国产软件面临国外巨头、盗版传播和盈利模式不清等多重压力。',
      '他从研发一线逐步承担产品与管理职责，后来出任金山软件首席执行官。'
    ],
    sections: [
      { heading: '时代背景', text: '90 年代的中国软件业尚未形成成熟的付费与生态体系。金山既要与国际软件竞争，又要面对盗版带来的收入流失，技术理想必须同时回答“企业怎样活下去”。' },
      { heading: '关键选择', text: '雷军并没有只停留在写代码，而是进入产品定义、版本迭代与组织管理。这个转向意味着他必须从“我把程序写对”变成“团队能否持续做出用户愿意使用的产品”。' },
      { heading: '状态与矛盾', text: '早期的理想主义与商业化压力并存：一方面希望做出国产软件的代表产品，另一方面又要处理销售、渠道、资金和人才问题。坚持并不浪漫，它常常表现为反复改版、压缩成本与重新寻找市场。' },
      { heading: '可直接使用的例段', text: '评价雷军早期经历，不能只写“他努力写代码”。更值得分析的是，他从技术岗位走向管理岗位时完成了一次能力重构：既要保留对产品细节的判断，又要学会组织团队、承担现金流和市场后果。真正的成长不是把长处不断重复，而是愿意补上让自己走得更远的能力。' }
    ],
    model: '技术理想只有穿过产品、组织和市场，才可能从一行代码变成一项可持续的事业。',
    modelFrom: '文脉商声人物时期档案 · 雷军早期',
    prompt: '以“从把代码写对到把产品做成”为中心，写一则 300 字人物评论。',
    sourceIds: ['src-kingsoft-history', 'src-xiaomi-history'],
    related: ['deep-lei-jun-kingsoft-ceo', 'person-lei-jun']
  },
  {
    id: 'period-lei-jun-kingsoft-ceo',
    type: 'person-period',
    title: '雷军转型｜1998—2007：经营国产软件企业的压力与上市',
    subtitle: '雷军时期档案 02 · 管理者转型',
    categories: ['people', 'writing', 'ecommerce'],
    tags: ['雷军', '金山', '管理转型', '上市', '长期主义'],
    summary: '成为管理者后的雷军，要同时面对互联网崛起、软件商业模式变化和资本市场要求。2007 年金山软件在香港上市，是长期坚持的结果，也暴露出传统软件企业在互联网时代的增长焦虑。',
    cover: { glyph: '管', accent: '#426d82', soft: '#e7f0f4' },
    readTime: 6,
    facts: [
      '雷军后来出任金山软件首席执行官，承担公司经营与战略责任。',
      '2007 年金山软件在香港联交所上市。',
      '上市并不意味着竞争结束，互联网服务、游戏和移动化继续改变软件行业。'
    ],
    sections: [
      { heading: '时代背景', text: '进入 21 世纪，软件行业从卖光盘和授权逐步转向互联网服务。企业如果只守着过去的成功产品，就可能被新的分发方式和用户习惯绕开。' },
      { heading: '关键选择', text: '作为管理者，雷军需要平衡研发投入、收入增长与资本市场期待。上市提供了资金和治理要求，也把短期业绩压力带进组织。' },
      { heading: '状态与矛盾', text: '长期坚持与增长焦虑并不矛盾。一个企业能够靠韧性活下来，并不代表它已经找到下一轮增长；过去的成功经验有时反而会成为转型的包袱。' },
      { heading: '可直接使用的例段', text: '2007 年金山上市，看似为多年奋斗画上句号，实际上只是新的竞争起点。资本市场认可企业的过去，却不会替企业保证未来。雷军这段经历最有价值的地方，不是“坚持终于成功”，而是让人看到：真正的长期主义既要在低谷中不放弃，也要在阶段性成功后保持警惕。' }
    ],
    model: '上市是对过去的检验，不是给未来签发的保证书。',
    modelFrom: '文脉商声人物时期档案 · 雷军管理者阶段',
    prompt: '围绕“阶段性成功为何仍可能成为危机”写一段 220 字议论。',
    sourceIds: ['src-kingsoft-history'],
    related: ['deep-lei-jun-kingsoft', 'deep-lei-jun-xiaomi']
  },
  {
    id: 'period-lei-jun-investor',
    type: 'person-period',
    title: '雷军观察期｜2007—2010：离开一线后重新理解移动互联网',
    subtitle: '雷军时期档案 03 · 投资与再观察',
    categories: ['people', 'writing', 'current'],
    tags: ['雷军', '移动互联网', '投资', '观察', '再出发'],
    summary: '离开金山经营一线后，雷军以投资人与行业观察者身份接触互联网、移动工具和创业团队。这段“暂时离开中心”的经历，让他看到智能手机与移动互联网的结构性机会。',
    cover: { glyph: '观', accent: '#6d5a8e', soft: '#eee9f5' },
    readTime: 5,
    facts: [
      '2007 年金山上市后，雷军逐步从日常经营一线转向投资与行业观察。',
      '他参与投资或关注多家互联网与移动领域企业，接触不同创业团队的商业模式。',
      '2010 年前后，智能手机、移动操作系统与应用生态快速变化。'
    ],
    sections: [
      { heading: '时代背景', text: '功能手机向智能手机迁移，移动互联网第一次把软件、硬件、内容和用户社区放在同一条产业链上。机会不只属于硬件公司，也属于理解用户与开发者关系的人。' },
      { heading: '关键选择', text: '雷军没有简单复制金山时期的软件路径，而是把投资中观察到的团队组织、用户体验与生态思维带到新的创业方向。' },
      { heading: '状态与矛盾', text: '离开熟悉的舞台会带来失落，也带来重新观察的尺度。过去的经验既可能帮助判断，也可能让人高估自己已经知道的答案。' },
      { heading: '可直接使用的例段', text: '有时，重新出发不是立刻跑得更快，而是先停到远处看清赛道。雷军在金山之后接触大量创业者和新业务，这段经历让他看到：智能手机不是多了一块屏幕，而是软件服务、硬件体验和用户社群重新组合的入口。所谓转型，往往始于一个人愿意承认旧地图已经不足以解释新世界。' }
    ],
    model: '离开熟悉的位置，不只是放下过去，也可能获得重新看见时代的机会。',
    modelFrom: '文脉商声人物时期档案 · 雷军观察期',
    prompt: '以“暂时离开中心的人为何可能看得更清楚”为题写一段 200 字议论文。',
    sourceIds: ['src-xiaomi-history'],
    related: ['deep-lei-jun-kingsoft-ceo', 'deep-lei-jun-xiaomi']
  },
  {
    id: 'period-lei-jun-xiaomi',
    type: 'person-period',
    title: '雷军再创业｜2010：小米从 MIUI 社区开始，而不是先造硬件',
    subtitle: '雷军时期档案 04 · 小米创立',
    categories: ['people', 'ecommerce', 'writing', 'current'],
    tags: ['雷军', '小米', 'MIUI', '用户参与', '再创业'],
    summary: '2010 年创立小米后，团队先通过 MIUI 与用户共同迭代系统，再进入手机。这个顺序体现了“软件先行、用户参与、口碑扩散”的新路径，也改变了传统手机厂商“先造产品再找用户”的逻辑。',
    cover: { glyph: '创', accent: '#b45a37', soft: '#f9e9e1' },
    readTime: 6,
    facts: [
      '小米于 2010 年 4 月成立。',
      'MIUI 在 2010 年推出，通过论坛收集用户反馈并持续更新。',
      '小米在手机发布前，先积累了一批愿意测试、讨论和传播系统的早期用户。'
    ],
    sections: [
      { heading: '时代背景', text: '安卓系统快速普及，但早期界面体验并不统一。大量用户愿意折腾系统、提交反馈，移动互联网让开发者可以直接触达使用者。' },
      { heading: '关键选择', text: '小米先做系统社区，通过每周更新和公开讨论建立参与感，再推出手机。这使硬件尚未出现时，品牌与用户关系已经形成。' },
      { heading: '状态与矛盾', text: '用户参与既是优势，也会形成高期待。反馈越多，迭代责任越重；早期社区的热情能否转化为长期产品质量，是后续必须回答的问题。' },
      { heading: '可直接使用的例段', text: '小米的起点不是一部横空出世的手机，而是一群愿意每周试用、吐槽和提出建议的用户。先通过 MIUI 建立反馈网络，再进入硬件，让企业不必只依靠广告寻找第一批支持者。它说明，创新的顺序本身也是战略：先建立关系，再交付产品，往往比先制造产品再寻找用户更能降低不确定性。' }
    ],
    model: '用户不是产品完成后的终点，而可能成为产品形成过程中的共同作者。',
    modelFrom: '文脉商声人物时期档案 · 小米创立',
    prompt: '比较“先造产品再找用户”和“先建社区再交付产品”的利弊，写一段 250 字分析。',
    sourceIds: ['src-xiaomi-history'],
    related: ['deep-lei-jun-xiaomi-phone', 'person-lei-jun']
  },
  {
    id: 'period-lei-jun-xiaomi-phone',
    type: 'person-period',
    title: '雷军破局｜2011：小米手机发布与 1999 元定价参照',
    subtitle: '雷军时期档案 05 · 首代小米手机',
    categories: ['people', 'ecommerce', 'writing', 'current'],
    tags: ['雷军', '小米手机', '1999', '定价', '发布会'],
    summary: '2011 年首代小米手机以 1999 元价格进入市场。它不只是“便宜”，而是把旗舰配置、互联网销售和被广泛感知的价格锚点组合起来，冲击了当时智能手机的定价认知。',
    cover: { glyph: '机', accent: '#2f6d78', soft: '#e4f0f2' },
    readTime: 5,
    facts: [
      '小米手机于 2011 年 8 月发布。',
      '首代小米手机公布价格为 1999 元。',
      '小米主要通过线上销售、社区传播与配置对比建立早期影响。'
    ],
    sections: [
      { heading: '时代背景', text: '2011 年智能手机进入快速增长期，主流国际品牌价格较高，国产品牌仍常被与低端、山寨联系在一起。消费者既想获得新体验，又缺少可靠的价格参照。' },
      { heading: '关键选择', text: '发布会没有只强调零件，而是把处理器、屏幕和系统体验放在同价位产品中比较，用一个清晰数字建立“高性能也可以更低价格”的判断。' },
      { heading: '状态与矛盾', text: '低价带来关注，也带来供货、品控和盈利压力。线上抢购能降低渠道成本，却容易让买不到的用户产生不满；高配置吸引极客，售后能力却决定普通用户是否留下。' },
      { heading: '可直接使用的例段', text: '1999 元并不只是一个价格数字，而是小米为消费者建立的参照物。它让用户第一次能够用“同样的预算还能获得什么”重新衡量市场。然而，价格锚点越鲜明，企业越要承受交付考验：供货是否稳定、质量是否可靠、售后是否跟得上。好的定价可以打开市场，只有履约能力才能守住市场。' }
    ],
    model: '价格可以制造第一次选择，可靠交付才能换来下一次信任。',
    modelFrom: '文脉商声人物时期档案 · 首代小米手机',
    prompt: '以“价格锚点与长期信任”为中心，写一则 280 字产品评论。',
    sourceIds: ['src-xiaomi-history'],
    related: ['deep-lei-jun-xiaomi', 'deep-lei-jun-ecosystem']
  },
  {
    id: 'period-lei-jun-ecosystem',
    type: 'person-period',
    title: '雷军扩张｜2013—2017：生态链如何从单品走向系统',
    subtitle: '雷军时期档案 06 · 生态链与智能硬件',
    categories: ['people', 'ecommerce', 'writing', 'current'],
    tags: ['雷军', '小米', '生态链', '智能硬件', '合作'],
    summary: '小米从手机扩展到移动电源、手环、家电等生态链产品，通过投资与合作形成产品网络。扩张的关键不是“什么都自己做”，而是能否把用户、渠道、设计标准与供应链能力共享给伙伴。',
    cover: { glyph: '链', accent: '#5b6d9a', soft: '#e9edf7' },
    readTime: 5,
    facts: [
      '2013 年后，小米以投资、孵化与合作方式扩展智能硬件生态链。',
      '移动电源、手环、空气净化器等产品借助统一品牌与渠道进入更多生活场景。',
      '生态链模式强调资源协同，也要求合作伙伴具备独立研发和交付能力。'
    ],
    sections: [
      { heading: '时代背景', text: '智能手机成为连接中心，蓝牙、传感器和移动支付让更多硬件设备获得联网价值。单一手机企业的增长空间有限，但生活场景可以不断延伸。' },
      { heading: '关键选择', text: '小米没有把所有品类都纳入内部研发，而是通过投资、渠道和品牌合作扶持生态链企业，以较低组织成本探索大量产品。' },
      { heading: '状态与矛盾', text: '扩张能形成产品矩阵，也会扩散品牌风险。一个产品质量或售后出现问题，消费者往往不会只责备合作伙伴，而会归因到整个品牌。' },
      { heading: '可直接使用的例段', text: '生态链不是把标志贴到更多商品上，而是让研发、设计、供应链和用户渠道在多个团队之间流动。它使企业能更快探索生活场景，也把质量责任扩展到每一位伙伴。真正的协同不是“我的品牌很大，所以你来加入”，而是双方能否在标准和能力上共同成长。' }
    ],
    model: '生态的价值不在品类数量，而在伙伴之间是否形成可持续的能力互补。',
    modelFrom: '文脉商声人物时期档案 · 小米生态链',
    prompt: '围绕“品牌扩张与责任边界”写一段 220 字议论文。',
    sourceIds: ['src-xiaomi-history'],
    related: ['deep-lei-jun-xiaomi-phone', 'deep-lei-jun-ipo']
  },
  {
    id: 'period-lei-jun-ipo',
    type: 'person-period',
    title: '雷军上市｜2018：高增长企业进入资本市场后的新考题',
    subtitle: '雷军时期档案 07 · 香港上市',
    categories: ['people', 'ecommerce', 'writing', 'current'],
    tags: ['雷军', '小米', '上市', '公司治理', '增长'],
    summary: '2018 年小米在香港上市，企业发展进入资本市场阶段。上市带来资金与透明度，也把增长预期、组织治理和投资者关系变成管理者必须长期回答的问题。',
    cover: { glyph: '市', accent: '#7a5a3e', soft: '#f3eadd' },
    readTime: 5,
    facts: [
      '小米集团于 2018 年 7 月在香港联交所上市。',
      '上市后，小米需要面对公开市场对收入、利润、业务结构和管理透明度的持续审视。',
      '硬件利润率、互联网服务与生态链之间的关系成为外界理解小米模式的重要问题。'
    ],
    sections: [
      { heading: '时代背景', text: '互联网企业高速成长后通常进入资本市场。公开上市不仅是融资事件，也意味着企业从创业组织转向更复杂的治理结构。' },
      { heading: '关键选择', text: '小米需要在规模扩张与商业质量之间寻找平衡：继续提高硬件销量，还是增强服务收入和生态协同？资本市场往往希望两者同时成立，但现实存在资源排序。' },
      { heading: '状态与矛盾', text: '创业叙事擅长讲增长，上市后的企业还必须解释波动。股价、利润和外界预期可能让组织更关注短期数字，管理者则要守住长期能力。' },
      { heading: '可直接使用的例段', text: '上市为企业打开资金通道，也把每一个战略选择放到更透明的聚光灯下。雷军和小米此时面对的，不再只是消费者是否愿意购买，还包括投资者如何理解商业模式、组织能否承受增长波动。成长到一定阶段，企业必须从“证明自己很快”转向“证明自己能够走多久”。' }
    ],
    model: '资本市场可以加速企业前进，也会把长期能力与短期焦虑同时放大。',
    modelFrom: '文脉商声人物时期档案 · 小米上市',
    prompt: '以“创业者与上市公司管理者有何不同”为题，写一段 240 字分析。',
    sourceIds: ['src-xiaomi-history'],
    related: ['deep-lei-jun-ecosystem', 'deep-lei-jun-dual-brand']
  },
  {
    id: 'period-lei-jun-dual-brand',
    type: 'person-period',
    title: '雷军分轨｜2019—2020：Redmi 独立、双品牌与全球化',
    subtitle: '雷军时期档案 08 · 双品牌与海外市场',
    categories: ['people', 'ecommerce', 'writing', 'current'],
    tags: ['雷军', '小米', 'Redmi', '双品牌', '全球化'],
    summary: 'Redmi 独立后，小米尝试用双品牌区分不同用户需求：一个承担更鲜明性价比，另一个走向高端与科技形象。全球化则把渠道、专利、本地化和合规问题一并带到企业面前。',
    cover: { glyph: '双', accent: '#3b7a69', soft: '#e5f2ee' },
    readTime: 5,
    facts: [
      '2019 年初，Redmi 作为独立品牌发布，小米与 Redmi 开始采用更清晰的双品牌策略。',
      '小米同时加大海外市场布局，业务覆盖手机、可穿戴设备和智能家居等品类。',
      '不同市场价格敏感度、渠道结构、专利环境和数据法规存在差异。'
    ],
    sections: [
      { heading: '时代背景', text: '国内手机市场竞争趋于饱和，单一低价标签又限制品牌进入高端市场。企业需要通过品牌分轨，同时保住规模用户和向上突破的空间。' },
      { heading: '关键选择', text: 'Redmi 独立让小米主品牌有机会摆脱固定价格形象，但双品牌也可能造成内部重叠、渠道冲突和传播信息混乱，必须靠产品与价格边界清晰区分。' },
      { heading: '状态与矛盾', text: '全球化不是把国内产品原样卖到海外。语言、渠道、售后、专利与本地法规都要求企业改变组织方式；扩张越快，管理复杂度越高。' },
      { heading: '可直接使用的例段', text: '同一个企业为什么要建立两个品牌？雷军面对的难题是：低价策略曾帮助小米迅速赢得用户，也可能遮住它向高端成长的空间。Redmi 独立并不是简单增加一个名字，而是重新分配用户、价格和产品责任。品牌可以分轨，能力却不能分裂；如果两个品牌没有真正的产品差异，分轨只会变成内部消耗。' }
    ],
    model: '品牌分轨的目的不是制造更多名字，而是让不同用户需求获得更清楚的回应。',
    modelFrom: '文脉商声人物时期档案 · 双品牌与全球化',
    prompt: '围绕“双品牌是增长策略还是定位风险”写一段让步反驳。',
    sourceIds: ['src-xiaomi-history'],
    related: ['deep-lei-jun-ipo', 'deep-lei-jun-ev']
  },
  {
    id: 'period-lei-jun-ev',
    type: 'person-period',
    title: '雷军造车｜2021：进入智能电动汽车的长期重投入',
    subtitle: '雷军时期档案 09 · 智能电动汽车决策',
    categories: ['people', 'ecommerce', 'writing', 'current'],
    tags: ['雷军', '小米汽车', '智能电动汽车', '长期主义', '风险'],
    summary: '2021 年小米宣布进入智能电动汽车领域，宣布长期投入。造车改变了小米原有的资本强度、供应链复杂度、安全责任和人才结构，这不是手机行业的简单放大版。',
    cover: { glyph: '车', accent: '#356c86', soft: '#e5f0f5' },
    readTime: 6,
    facts: [
      '小米于 2021 年 3 月宣布进入智能电动汽车业务。',
      '雷军将造车称为人生中一次重要的创业决定，并承诺长期投入。',
      '汽车业务涉及研发、制造、供应链、安全测试、销售和售后，资金与管理门槛高于消费电子。'
    ],
    sections: [
      { heading: '时代背景', text: '汽车产业正在向电动化、智能化和软件定义方向变化。科技企业看到汽车成为新的智能终端，但汽车同时具有高安全门槛和长研发周期。' },
      { heading: '关键选择', text: '手机企业进入汽车行业，意味着把用户品牌、软件能力和生态协同带入一个更复杂的产业。优势可以复用，短板也会被放大。' },
      { heading: '状态与矛盾', text: '雷军既是创始人品牌，也是汽车业务的信任承受者。长期投入需要耐心，市场却可能用交付时间和销量持续施压；高调表达能够聚拢关注，也会提高外界对兑现程度的期待。' },
      { heading: '可直接使用的例段', text: '从手机进入汽车，不是把屏幕做大、把电池换重，而是进入一条安全责任更深、资金周期更长的产业链。雷军的个人承诺可以带来关注，却无法代替工厂、测试和供应链能力。评价一次重大转型，既要看它敢于进入什么新赛道，也要看企业是否愿意为不熟悉的基本功重新学习。' }
    ],
    model: '跨行业不是优势自动复制，而是把过去的优势重新放进更高门槛的责任体系。',
    modelFrom: '文脉商声人物时期档案 · 小米造车',
    prompt: '以“长期投入与外界耐心”为矛盾，写一段 260 字评论。',
    sourceIds: ['src-xiaomi-history'],
    related: ['deep-lei-jun-dual-brand', 'deep-lei-jun-high-end']
  },
  {
    id: 'period-lei-jun-high-end',
    type: 'person-period',
    title: '雷军高端化｜2022—2024：影像合作、汽车发布与“人车家”生态',
    subtitle: '雷军时期档案 10 · 高端化与汽车落地',
    categories: ['people', 'ecommerce', 'writing', 'current'],
    tags: ['雷军', '小米', '高端化', '徕卡', 'SU7', '人车家生态'],
    summary: '小米通过影像合作推进手机高端化，并在 2024 年发布首款汽车 SU7，尝试把手机、汽车与智能家居连接为“人车家全生态”。这时雷军面对的挑战从“能否做出来”转向“能否稳定交付并形成长期信任”。',
    cover: { glyph: '高', accent: '#8d5c45', soft: '#f6e9e2' },
    readTime: 6,
    facts: [
      '2022 年小米与徕卡建立影像合作，推动高端手机影像表达。',
      '2024 年 3 月，小米发布首款汽车 Xiaomi SU7。',
      '小米提出“人车家全生态”方向，尝试连接手机、汽车与智能家居设备。'
    ],
    sections: [
      { heading: '时代背景', text: '消费电子竞争从参数转向体验与品牌。高端化不仅意味着更高价格，还要求影像、系统、服务、设计和售后形成一致体验。' },
      { heading: '关键选择', text: '小米一面借助影像合作提升高端识别度，一面把汽车纳入生态。多个业务共享品牌，也共享风险：任何一环的失误都可能影响用户对整体的信任。' },
      { heading: '状态与矛盾', text: '“性价比”曾是优势，也可能成为高端化的阻力。小米必须证明价格上升来自真实技术、品质和服务提升，而不是仅凭发布会语言重塑形象。' },
      { heading: '可直接使用的例段', text: '高端化最难的不是定一个更高价格，而是让用户在长期使用后认为这个价格合理。雷军把影像合作、汽车发布与智能生态放在同一条叙事线上，试图让小米从“买到划算”走向“愿意信赖”。两者能否真正统一，取决于产品是否稳定、服务是否可靠，以及品牌承诺是否经得起时间复核。' }
    ],
    model: '高端不是把价格抬高，而是让技术、体验、服务与信任共同支撑新的价格。',
    modelFrom: '文脉商声人物时期档案 · 小米高端化',
    prompt: '结合雷军 2022—2024 年材料，写一段“性价比与高端化能否共存”的议论。',
    sourceIds: ['src-xiaomi-history'],
    related: ['deep-lei-jun-ev', 'person-lei-jun']
  },
  {
    id: 'period-ren-zhengfei-startup',
    type: 'person-period',
    title: '任正非早期｜1987—1990年代：从代理产品到自主研发',
    subtitle: '任正非时期档案 01 · 华为创业',
    categories: ['people', 'writing', 'current'],
    tags: ['任正非', '华为', '创业', '自主研发', '通信'],
    summary: '华为早期从通信设备代理与销售起步，随后转向自主研发。这个转变的核心，是企业在缺少技术和品牌积累时，必须回答“只做渠道能否长期生存”。',
    cover: { glyph: '研', accent: '#8f4c3b', soft: '#f7e8e4' },
    readTime: 5,
    facts: [
      '华为于 1987 年在深圳成立，早期业务与通信设备销售、代理有关。',
      '在代理业务中，企业开始认识到核心技术和产品能力受制于外部供应。',
      '华为随后加大自主研发投入，逐步进入运营商通信设备市场。'
    ],
    sections: [
      { heading: '时代背景', text: '中国通信市场快速增长，但核心设备多由国际企业掌握。渠道可以带来早期收入，却难以形成稳定技术壁垒。' },
      { heading: '关键选择', text: '从代理转向研发，意味着更长的回收周期和更高的失败风险，也意味着企业开始为未来积累自主能力。' },
      { heading: '状态与矛盾', text: '生存压力迫使人先做能赚钱的业务，长期竞争力又要求投入暂时看不到回报的研发。真正的战略选择，常常是在“现在需要活下去”与“未来不能受制于人”之间寻找平衡。' },
      { heading: '可直接使用的例段', text: '代理可以让企业迅速进入市场，却不能自动带来技术能力。任正非早期最关键的转向，是不满足于做渠道，而愿意把有限资源投入研发。这个过程并不浪漫，它意味着更慢的现金回收、更大的失败概率和更严格的组织学习。敢于走远路，不是轻视眼前的生存，而是在生存中为未来留下能力。' }
    ],
    model: '渠道能带来订单，只有核心能力才能决定企业在产业链中的位置。',
    modelFrom: '文脉商声人物时期档案 · 任正非早期',
    prompt: '以“先活下去与走远路”为关系，写一段 220 字议论。',
    sourceIds: ['src-huawei-history'],
    related: ['deep-ren-zhengfei-global']
  },
  {
    id: 'period-ren-zhengfei-global',
    type: 'person-period',
    title: '任正非危机观｜2000年代：国际化扩张与“冬天”意识',
    subtitle: '任正非时期档案 02 · 危机意识与全球化',
    categories: ['people', 'writing', 'current'],
    tags: ['任正非', '华为', '危机意识', '国际化', '组织'],
    summary: '在海外扩张与快速增长时期，任正非不断强调危机意识。成功时讨论失败，并不是故作清醒，而是试图阻止组织把阶段性业绩误认为永久能力。',
    cover: { glyph: '危', accent: '#3f6f79', soft: '#e5f0f2' },
    readTime: 5,
    facts: [
      '华为在 2000 年代持续推进海外市场，面对不同国家的运营商、法规与文化环境。',
      '任正非以“冬天”等表述提醒员工关注周期、现金流和组织惰性。',
      '国际化要求企业在研发、交付、本地化和合规上建立更复杂的能力。'
    ],
    sections: [
      { heading: '时代背景', text: '通信行业具有技术周期长、资本投入大和国际竞争激烈的特点。一个项目或一代产品的成功，并不能保证下一轮仍然领先。' },
      { heading: '关键选择', text: '任正非把危机意识变成管理语言，促使组织在业绩增长时仍关注现金、客户价值和研发节奏。' },
      { heading: '状态与矛盾', text: '过度乐观会让企业忽视风险，过度焦虑也可能压抑创新。危机意识的真正价值，不是制造恐惧，而是把注意力拉回那些“成功时最容易忽略”的基本问题。' },
      { heading: '可直接使用的例段', text: '企业最容易在顺境中形成错觉：把时代红利当成个人能力，把一次成功当成永久方法。任正非反复谈“冬天”，意义不在于预言困难，而在于提醒组织保持对现金流、技术和客户的敬畏。真正的自信不是拒绝坏消息，而是允许坏消息尽早进入决策。' }
    ],
    model: '危机意识不是提前悲观，而是防止成功把组织变得迟钝。',
    modelFrom: '文脉商声人物时期档案 · 任正非危机观',
    prompt: '以“顺境为何更需要危机意识”为题写一段 220 字议论。',
    sourceIds: ['src-huawei-history'],
    related: ['deep-ren-zhengfei-startup']
  },
  {
    id: 'period-dong-mingzhu-sales',
    type: 'person-period',
    title: '董明珠早期｜1990年代：销售一线与区域市场突破',
    subtitle: '董明珠时期档案 01 · 从销售到管理',
    categories: ['people', 'ecommerce', 'writing'],
    tags: ['董明珠', '格力', '销售', '渠道', '早期经历'],
    summary: '董明珠进入格力后从销售一线做起，在区域市场、经销商体系和回款管理中形成强势风格。她早期的能力不是“天生领导者”，而是在具体市场约束中解决回款、库存和渠道秩序问题。',
    cover: { glyph: '销', accent: '#a6543c', soft: '#f9e8e3' },
    readTime: 5,
    facts: [
      '董明珠于 1990 年进入格力，早期从事销售工作。',
      '在区域市场工作中，她面对经销商管理、货款回收和市场价格秩序等问题。',
      '她后来逐步从一线销售走向格力经营与管理岗位。'
    ],
    sections: [
      { heading: '时代背景', text: '90 年代家电市场快速扩张，渠道层级复杂，应收账款和经销商关系直接影响企业现金流。' },
      { heading: '关键选择', text: '在追求销量的同时坚持规则和回款，短期可能得罪渠道，长期却为企业减少坏账和价格混乱。' },
      { heading: '状态与矛盾', text: '强势执行力能够解决混乱，也可能在组织扩大后挤压协商空间。一个人的性格优势，必须随岗位变化转化为制度能力。' },
      { heading: '可直接使用的例段', text: '销售业绩不是把货压给经销商就结束，回款、价格和售后服务才决定交易是否真正完成。董明珠早期在区域市场坚持规则，价值不只在于“敢说敢做”，更在于她把短期销量与长期信用分开判断。好的执行力并不是把声音提高，而是让每一个参与者知道边界在哪里。' }
    ],
    model: '销售的完成不在一纸订单，而在回款、履约和长期信用真正闭环。',
    modelFrom: '文脉商声人物时期档案 · 董明珠早期',
    prompt: '以“强势管理与规则意识”为话题写一段带有辩证分析的短文。',
    sourceIds: ['src-gree-history'],
    related: ['deep-dong-mingzhu-diversify']
  },
  {
    id: 'period-dong-mingzhu-diversify',
    type: 'person-period',
    title: '董明珠转型｜2010年代：格力多元化与企业家出镜',
    subtitle: '董明珠时期档案 02 · 多元化与个人品牌',
    categories: ['people', 'ecommerce', 'writing', 'current'],
    tags: ['董明珠', '格力', '多元化', '企业家IP', '直播'],
    summary: '格力在空调主业之外尝试手机、智能装备和新能源等领域，董明珠也频繁走向镜头。多元化与个人 IP 能吸引关注，却也要求组织回答：个人影响力能否转化为技术、产品和渠道能力。',
    cover: { glyph: '多', accent: '#496c96', soft: '#e8eff7' },
    readTime: 5,
    facts: [
      '格力在空调主业之外探索手机、智能装备、新能源等多个方向。',
      '董明珠多次以企业家身份公开表达、出镜传播并参与直播活动。',
      '多元化业务需要面对研发周期、渠道适配和消费者品牌认知差异。'
    ],
    sections: [
      { heading: '时代背景', text: '制造业企业希望寻找新的增长曲线，直播和短视频又把企业家直接推到消费者面前。' },
      { heading: '关键选择', text: '董明珠以个人信誉为企业新业务背书，可以降低传播门槛，也把个人表达与公司结果绑定得更紧。' },
      { heading: '状态与矛盾', text: '多元化的价值取决于是否形成新的核心能力，而不是增加多少品类。个人 IP 可以带来流量，但如果产品体验、渠道和售后不匹配，关注也可能快速转为质疑。' },
      { heading: '可直接使用的例段', text: '企业家走到镜头前，能让消费者更快记住品牌，却不能替代产品完成自我证明。董明珠的个人表达为格力带来鲜明辨识度，也让每一次新业务尝试承受更高关注。真正需要检验的是：多元化是否形成技术协同，直播是否提高服务效率，而不是只看镜头前出现了多少掌声。' }
    ],
    model: '个人影响力可以打开注意力入口，但企业最终仍要用产品和制度完成信用。',
    modelFrom: '文脉商声人物时期档案 · 董明珠转型',
    prompt: '围绕“企业家个人 IP 是资产还是风险”写一段 240 字评论。',
    sourceIds: ['src-gree-history'],
    related: ['deep-dong-mingzhu-sales']
  },
  {
    id: 'period-ma-yun-platform',
    type: 'person-period',
    title: '马云早期｜1999—2004：从阿里巴巴到淘宝、支付宝',
    subtitle: '马云时期档案 01 · 平台基础设施形成',
    categories: ['people', 'ecommerce', 'writing', 'current'],
    tags: ['马云', '阿里巴巴', '淘宝', '支付宝', '平台'],
    summary: '阿里巴巴、淘宝与支付宝在五年间相继出现，反映的不是单一产品成功，而是面向中小企业、个人卖家和陌生人交易的信任基础设施逐步形成。',
    cover: { glyph: '台', accent: '#b45a3b', soft: '#f9e8e1' },
    readTime: 5,
    facts: [
      '阿里巴巴于 1999 年成立，早期面向中小企业提供交易与信息连接。',
      '淘宝网于 2003 年上线，进入面向个人消费者的网络购物市场。',
      '支付宝于 2004 年独立发展，围绕网络交易中的支付与信任问题建立服务。'
    ],
    sections: [
      { heading: '时代背景', text: '早期中国互联网用户规模增长，但线上交易缺少信任、支付和物流协同，陌生买卖双方都担心受骗。' },
      { heading: '关键选择', text: '平台没有只做信息展示，而是逐步进入支付、评价和交易保障。这些机制把一次线上点击变成可追踪的交易关系。' },
      { heading: '状态与矛盾', text: '平台增长依赖买卖双方规模，但规模越大，假货、纠纷与规则成本越高。解决一个交易障碍，往往又制造新的治理责任。' },
      { heading: '可直接使用的例段', text: '淘宝和支付宝的价值，不只是让商品上网，而是为陌生人交易补上信任环节。卖家担心收不到钱，买家担心收不到货，平台若能提供担保、评价和申诉，交易才可能发生。这也说明，平台企业真正的能力不是把页面做得更热闹，而是能否建立让参与者愿意持续交换的规则。' }
    ],
    model: '平台最深的护城河，不只是用户数量，而是它能否让陌生人放心完成交易。',
    modelFrom: '文脉商声人物时期档案 · 马云早期',
    prompt: '围绕“平台如何解决陌生人交易中的信任问题”写一段 240 字分析。',
    sourceIds: ['src-alibaba-history'],
    related: ['period-ma-yun-governance']
  },
  {
    id: 'period-ma-yun-governance',
    type: 'person-period',
    title: '马云中后期｜2013—2019：平台治理、组织交接与公共责任',
    subtitle: '马云时期档案 02 · 从企业家到公共表达者',
    categories: ['people', 'ecommerce', 'writing', 'current'],
    tags: ['马云', '阿里巴巴', '平台治理', '组织交接', '企业家责任'],
    summary: '2013 年卸任阿里巴巴 CEO、2019 年卸任董事局主席，马云的公开角色从日常经营逐步转向战略、公益与公共表达。平台规模扩大后，社会责任和治理争议也随之增加。',
    cover: { glyph: '交', accent: '#6c588b', soft: '#eee9f4' },
    readTime: 5,
    facts: [
      '马云于 2013 年卸任阿里巴巴集团首席执行官。',
      '2019 年，马云卸任阿里巴巴集团董事局主席。',
      '平台规模扩大后，假货治理、商家规则、数据责任与平台公共性成为持续议题。'
    ],
    sections: [
      { heading: '时代背景', text: '超级平台连接大量消费者、商家和就业者，已经不只是普通企业。它制定的流量、排名和费用规则，会直接影响许多小商家的机会。' },
      { heading: '关键选择', text: '创始人逐步退出日常管理，是一次组织制度化的尝试。企业能否从依赖个人判断转向依靠治理结构，决定其能否跨越创始人的周期。' },
      { heading: '状态与矛盾', text: '企业家的个人表达可以带来关注，也可能把公司推入公共争议。平台既要追求商业增长，也必须回应公平竞争、劳动者权益与消费者保护。' },
      { heading: '可直接使用的例段', text: '当创始人从经营一线退出，企业真正接受检验的时刻才开始：没有个人光环，组织是否仍能做出清晰判断？当平台成为公共交易基础设施，它也必须承担超出普通公司的规则责任。马云后期角色的变化提示我们，企业家的成功不只在于把公司做大，更在于能否让制度和责任跟得上规模。' }
    ],
    model: '平台越大，创始人越需要让制度接替个人魅力，让公共责任约束商业效率。',
    modelFrom: '文脉商声人物时期档案 · 马云中后期',
    prompt: '以“企业做大之后为何必须讨论治理”为中心写一段 240 字评论。',
    sourceIds: ['src-alibaba-history'],
    related: ['period-ma-yun-platform']
  },
  {
    id: 'period-cao-dewang-startup',
    type: 'person-period',
    title: '曹德旺创业｜1980年代末—1990年代：从乡镇工厂到汽车玻璃',
    subtitle: '曹德旺时期档案 01 · 福耀早期',
    categories: ['people', 'writing', 'current'],
    tags: ['曹德旺', '福耀玻璃', '制造业', '汽车玻璃', '创业'],
    summary: '福耀早期选择聚焦汽车玻璃这一细分制造领域，在技术、设备和质量标准都受制于国外厂商的条件下逐步建立自主能力。',
    cover: { glyph: '玻', accent: '#8a642f', soft: '#f5ecdd' },
    readTime: 5,
    facts: [
      '福耀集团创立于 1987 年，长期聚焦汽车玻璃领域。',
      '早期中国汽车玻璃市场在技术、设备和标准方面与国外企业存在差距。',
      '福耀通过持续投入制造工艺与质量体系，逐步进入国内外整车配套体系。'
    ],
    sections: [
      { heading: '时代背景', text: '中国汽车工业正在发展，但关键零部件仍依赖进口。汽车玻璃看似传统，却对安全、精度和一致性有严格要求。' },
      { heading: '关键选择', text: '福耀没有追逐大量热门行业，而是把资源集中在一个细分领域，长期改进工艺、设备与检测能力。' },
      { heading: '状态与矛盾', text: '专注能积累深度，也会面对产品周期与客户集中压力。进入国际供应链，意味着要用标准和交付证明能力，而不是只靠低价。' },
      { heading: '可直接使用的例段', text: '汽车玻璃并不是一块普通透明材料，它要满足结构、安全和耐候等多项要求。曹德旺创业的价值，在于愿意从一个看似传统的细分产品进入，把工艺、设备和质量做到可被国际客户接受。制造业的突破常常没有炫目的故事，它藏在一批批产品的一致性里：能把简单材料长期做稳定，本身就是高门槛能力。' }
    ],
    model: '制造业的技术高度，常常不是概念更新，而是一次次把一致性做到更高标准。',
    modelFrom: '文脉商声人物时期档案 · 曹德旺创业',
    prompt: '以“把传统产品做到高质量为何并不传统”为话题写一段 220 字议论。',
    sourceIds: ['src-fuyao-history'],
    related: ['period-cao-dewang-global']
  },
  {
    id: 'period-cao-dewang-global',
    type: 'person-period',
    title: '曹德旺全球化｜2011—2016：公益捐赠、海外建厂与跨文化管理',
    subtitle: '曹德旺时期档案 02 · 财富责任与海外制造',
    categories: ['people', 'writing', 'current'],
    tags: ['曹德旺', '福耀', '公益', '海外建厂', '制造业'],
    summary: '福耀在海外建设汽车玻璃工厂，同时曹德旺通过基金会开展公益捐赠。这个阶段展示了企业家面对财富、产业转移和跨文化管理时的多重责任。',
    cover: { glyph: '责', accent: '#3d716c', soft: '#e5f1ee' },
    readTime: 5,
    facts: [
      '2011 年，曹德旺发起河仁慈善基金会，探索以股权捐赠支持公益。',
      '福耀在美国投资建设汽车玻璃工厂，2016 年前后进入运营阶段。',
      '海外工厂需要处理用工文化、制度差异、环保标准与社区关系。'
    ],
    sections: [
      { heading: '时代背景', text: '中国企业从产品出口走向海外制造，必须面对当地法规、劳工文化、供应链与社区期待。' },
      { heading: '关键选择', text: '福耀把制造能力带到客户附近，以缩短供应链；曹德旺则通过基金会探索财富回馈社会。这两种选择共同说明，企业家责任既有产业维度，也有公共维度。' },
      { heading: '状态与矛盾', text: '公益捐赠需要透明与专业治理，海外建厂也需要尊重文化差异。善意本身不够，行动必须接受效果、成本与利益相关者的检验。' },
      { heading: '可直接使用的例段', text: '把工厂建到海外，考验的不只是资本，更是企业能否在不同制度与文化中保持安全、质量和尊重。曹德旺的公益探索也说明，财富责任不能停留在捐出多少，还要看基金会能否专业、透明地产生长期影响。企业家承担社会责任，最终要落到组织流程与可验证结果，而不是停留在个人声望。' }
    ],
    model: '财富责任和产业责任都需要制度承接，善意只有变成透明、专业与可持续的行动才有长期价值。',
    modelFrom: '文脉商声人物时期档案 · 曹德旺全球化',
    prompt: '围绕“企业公益为何需要透明与专业”写一段 220 字议论。',
    sourceIds: ['src-fuyao-history'],
    related: ['period-cao-dewang-startup']
  },
  {
    id: 'period-yu-minhong-classroom',
    type: 'person-period',
    title: '俞敏洪创业｜1993—2006：从英语课堂到新东方上市',
    subtitle: '俞敏洪时期档案 01 · 民办教育的课堂能力',
    categories: ['people', 'writing', 'current'],
    tags: ['俞敏洪', '新东方', '教育', '创业', '上市'],
    summary: '新东方从英语培训课堂起步，把个人讲课能力逐步转化为课程体系、教师培养与品牌信任，并于 2006 年在纽交所上市。',
    cover: { glyph: '课', accent: '#8f5d37', soft: '#f6ebdf' },
    readTime: 5,
    facts: [
      '新东方于 1993 年成立，早期以英语培训为主。',
      '新东方在发展中把个人课堂能力扩展为教师团队、课程产品和校区管理。',
      '2006 年，新东方在美国纽约证券交易所上市，成为中国民办教育企业走向资本市场的代表案例。'
    ],
    sections: [
      { heading: '时代背景', text: '出国留学和英语学习需求增长，优质课堂供给不足。个人名师的表达能力可以快速吸引学生，但要形成稳定品牌，必须解决教师复制与质量一致性问题。' },
      { heading: '关键选择', text: '俞敏洪将个人魅力转化为课程研发、教师培训和学员反馈体系，使组织能力逐渐超过个人单点能力。' },
      { heading: '状态与矛盾', text: '教育需要理想与耐心，资本又要求增长与回报。规模扩张可能带来质量稀释，教师品牌化也可能造成组织对个人过度依赖。' },
      { heading: '可直接使用的例段', text: '一位老师课讲得好，只能证明个人能力；能让一批老师持续讲出稳定质量的课程，才是组织能力。俞敏洪从课堂走向公司，最关键的跨越不是把学生人数做大，而是把表达、知识和激励方法转化为可培训、可评估的体系。教育企业的规模必须由质量承载，否则增长越快，反噬也可能越大。' }
    ],
    model: '个人才华只有转化为可传承的课程与组织，才可能从一间教室走向一所学校。',
    modelFrom: '文脉商声人物时期档案 · 俞敏洪创业',
    prompt: '以“个人能力如何转化为组织能力”为中心写一段 220 字分析。',
    sourceIds: ['src-neworiental-history'],
    related: ['period-yu-minhong-transition']
  },
  {
    id: 'period-yu-minhong-transition',
    type: 'person-period',
    title: '俞敏洪转型｜2021—2023：行业变化后转向东方甄选',
    subtitle: '俞敏洪时期档案 02 · 能力迁移与直播电商',
    categories: ['people', 'ecommerce', 'writing', 'current'],
    tags: ['俞敏洪', '东方甄选', '转型', '直播电商', '助农'],
    summary: '教培行业调整后，俞敏洪与新东方转向直播电商，东方甄选以知识讲解、农产品和文化表达形成差异。转型的核心问题是旧能力能否在新场景重新创造价值。',
    cover: { glyph: '转', accent: '#526f99', soft: '#e8eff8' },
    readTime: 6,
    facts: [
      '2021 年教培行业政策与市场环境发生重大变化，新东方寻找新的业务方向。',
      '东方甄选逐步通过直播带货、农产品和文化型讲解受到关注。',
      '直播电商不仅需要表达能力，还需要选品、供应链、品控、物流和售后体系。'
    ],
    sections: [
      { heading: '时代背景', text: '直播电商从低价叫卖走向内容化，消费者开始关注知识、产地和品牌故事，但流量也迅速放大品质与售后问题。' },
      { heading: '关键选择', text: '新东方把教师的知识表达迁移到直播，但没有停留在“会讲”，而是继续建设农产品供应链和自营商品体系。' },
      { heading: '状态与矛盾', text: '文化表达能提升识别度，却不能让消费者忽略坏果、发货慢和售后难。过去的课堂信任能否转化为电商信任，取决于新的履约能力，而不是旧品牌光环。' },
      { heading: '可直接使用的例段', text: '俞敏洪的转型说明，经验迁移不是把原来的话换个地方说。教师擅长解释和建立信任，但直播电商还要求选品、品控、物流与售后。真正有效的转型，是把旧能力带进新行业后，继续学习自己不懂的部分。只靠情怀可以吸引第一次观看，只有稳定履约才能换来第二次购买。' }
    ],
    model: '转型不是把旧能力原样搬走，而是让旧能力在新场景中重新接受完整规则的检验。',
    modelFrom: '文脉商声人物时期档案 · 俞敏洪转型',
    prompt: '比较“课堂信任”和“电商信任”的异同，写一段 240 字分析。',
    sourceIds: ['src-neworiental-history', 'src-live-review'],
    related: ['period-yu-minhong-classroom']
  },
  {
    id: 'period-huang-gpu',
    type: 'person-period',
    title: '黄仁勋创业｜1993—2006：GPU 与 CUDA 的长期技术押注',
    subtitle: '黄仁勋时期档案 01 · NVIDIA 早期技术积累',
    categories: ['people', 'writing', 'current'],
    tags: ['黄仁勋', 'NVIDIA', 'GPU', 'CUDA', '长期研发'],
    summary: '英伟达早期围绕图形处理器发展，随后以 CUDA 推动通用并行计算。技术路线的形成经历了长期研发、开发者生态和高风险投入，绝不是人工智能热潮到来后的临时选择。',
    cover: { glyph: '芯', accent: '#3d7162', soft: '#e5f2ed' },
    readTime: 5,
    facts: [
      '英伟达于 1993 年成立，早期聚焦图形计算芯片。',
      '1999 年前后，英伟达推出 GeForce 系列图形处理器，推动 GPU 概念普及。',
      '2006 年 CUDA 平台推出，使 GPU 的并行计算能力能够服务更广泛的科学计算与开发者。'
    ],
    sections: [
      { heading: '时代背景', text: '计算机图形需求快速增长，游戏和三维图像推动芯片性能提升。GPU 原本主要服务图形渲染，却具备大量并行计算单元。' },
      { heading: '关键选择', text: '英伟达没有只把 GPU 当作游戏硬件，而是持续投入 CUDA 软件生态，让开发者能够使用并行算力。' },
      { heading: '状态与矛盾', text: '生态投入周期长、短期回报不确定。若开发者不使用，平台价值无法形成；一旦形成，又会成为后来竞争者难以复制的壁垒。' },
      { heading: '可直接使用的例段', text: 'GPU 的机会最初藏在图形渲染中，真正把它推向更广阔计算的，是硬件能力与开发者生态的长期结合。黄仁勋早期投入 CUDA，并不是看到多年后的人工智能热潮才临时转向，而是在一项技术尚未成为风口时持续建设使用门槛。前沿领先往往来自长期准备：风口只能放大能力，不能凭空创造一个从未积累的体系。' }
    ],
    model: '风口带来加速，只有提前多年建设的硬件与生态，才能接住突然到来的时代需求。',
    modelFrom: '文脉商声人物时期档案 · 黄仁勋早期',
    prompt: '以“风口与长期准备”为关系写一段 220 字议论。',
    sourceIds: ['src-nvidia-official', 'src-nvidia-profile'],
    related: ['period-huang-ai']
  },
  {
    id: 'period-huang-ai',
    type: 'person-period',
    title: '黄仁勋转向｜2012—2024：从图形计算到人工智能基础设施',
    subtitle: '黄仁勋时期档案 02 · AI 算力与平台责任',
    categories: ['people', 'ai', 'writing', 'current'],
    tags: ['黄仁勋', 'NVIDIA', '人工智能', '算力', '产业基础设施'],
    summary: '深度学习突破后，GPU 并行算力从图形领域进入人工智能训练。英伟达从芯片公司转变为算力平台，其影响也扩展到能源消耗、供应链和人工智能治理。',
    cover: { glyph: '算', accent: '#6a578e', soft: '#eee9f5' },
    readTime: 5,
    facts: [
      '2012 年 AlexNet 在 ImageNet 竞赛中使用 GPU 训练深度神经网络并取得突破。',
      '此后 GPU 成为深度学习训练与推理的重要计算资源。',
      '人工智能算力需求快速增长，也带来能耗、供应链集中和产业依赖等问题。'
    ],
    sections: [
      { heading: '时代背景', text: '人工智能从专用算法走向大规模模型，计算能力成为模型性能、研发速度和产业竞争的关键条件。' },
      { heading: '关键选择', text: '英伟达持续把芯片、软件平台和开发者工具结合，使自身从硬件供应商变成人工智能基础设施提供者。' },
      { heading: '状态与矛盾', text: '算力越集中，产业越依赖少数供应商；性能越强，能源与硬件成本也越突出。技术领先需要与开放竞争、供应安全和公共责任共同讨论。' },
      { heading: '可直接使用的例段', text: '人工智能每次生成答案的背后，都有芯片、数据中心和能源系统在持续工作。黄仁勋和英伟达抓住了深度学习对并行计算的需求，也让我们看到技术力量的另一面：算力越关键，产业对少数平台的依赖和资源消耗越需要被审视。真正的科技竞争力不仅是谁跑得更快，也包括能否建立更开放、更可持续的基础设施。' }
    ],
    model: '算力让人工智能加速，也提醒我们：技术基础设施越关键，越不能回避依赖与代价。',
    modelFrom: '文脉商声人物时期档案 · 黄仁勋与 AI 算力',
    prompt: '围绕“人工智能算力竞争的机会与风险”写一段 260 字时评。',
    sourceIds: ['src-nvidia-official', 'src-deep-learning-nature'],
    related: ['period-huang-gpu', 'period-lifeifei-hai']
  },
  {
    id: 'period-zhang-yiming-algorithm',
    type: 'person-period',
    title: '张一鸣创业｜2012—2017：算法推荐如何重塑信息分发',
    subtitle: '张一鸣时期档案 01 · 字节跳动与信息平台',
    categories: ['people', 'ai', 'writing', 'current'],
    tags: ['张一鸣', '字节跳动', '算法推荐', '信息分发', '平台'],
    summary: '字节跳动以推荐算法连接内容与用户，改变传统媒体“编辑决定读者看什么”的模式。效率提升的同时，信息茧房、低质内容和注意力争夺成为新问题。',
    cover: { glyph: '荐', accent: '#456c98', soft: '#e7eff8' },
    readTime: 5,
    facts: [
      '字节跳动于 2012 年成立，今日头条等产品通过算法推荐组织信息流。',
      '2016—2017 年，短视频产品抖音、TikTok 相继发展，推荐技术进入视频内容领域。',
      '算法推荐通过用户行为反馈不断调整内容分发，改变传统编辑排序方式。'
    ],
    sections: [
      { heading: '时代背景', text: '移动互联网让信息供给急剧增加，用户面对海量内容，传统人工编辑难以完成个性化匹配。' },
      { heading: '关键选择', text: '字节跳动把推荐系统放在产品核心，用点击、停留和反馈不断优化分发效率，使内容生产与用户需求更快速连接。' },
      { heading: '状态与矛盾', text: '推荐越精准，也可能越强化偏好；平台越追求停留时长，越需要防止低质、成瘾和情绪化内容获得过量传播。' },
      { heading: '可直接使用的例段', text: '算法推荐让每个人看到不同的信息流，它提高了匹配效率，也悄悄改变了我们理解世界的边界。张一鸣和字节跳动的经验说明，技术平台不能只回答“用户喜欢什么”，还要回答“这种喜欢是否被过度利用”。当推荐决定注意力流向，平台就必须承担透明度、内容治理和青少年保护等公共责任。' }
    ],
    model: '算法可以提高匹配效率，但平台不能把“用户停留更久”当作唯一价值尺度。',
    modelFrom: '文脉商声人物时期档案 · 张一鸣与算法分发',
    prompt: '以“算法推荐的效率与边界”为题写一段 240 字评论。',
    sourceIds: ['src-bytedance-history'],
    related: ['period-zhang-yiming-global']
  },
  {
    id: 'period-zhang-yiming-global',
    type: 'person-period',
    title: '张一鸣全球化｜2018—2021：TikTok 扩张、监管压力与卸任',
    subtitle: '张一鸣时期档案 02 · 全球平台治理',
    categories: ['people', 'ai', 'writing', 'current'],
    tags: ['张一鸣', '字节跳动', 'TikTok', '全球化', '平台治理'],
    summary: 'TikTok 在全球快速发展后，数据安全、内容治理、青少年保护和地缘政治压力集中出现。张一鸣于 2021 年卸任 CEO，平台进入更复杂的全球治理阶段。',
    cover: { glyph: '球', accent: '#8e5948', soft: '#f6e9e4' },
    readTime: 5,
    facts: [
      'TikTok 在海外市场快速扩张，成为具有全球影响力的短视频平台。',
      '平台面临不同国家对数据、内容、未成年人保护和市场准入的监管要求。',
      '张一鸣于 2021 年卸任字节跳动首席执行官。'
    ],
    sections: [
      { heading: '时代背景', text: '数字平台跨越国界，但法律、文化与政治环境仍由不同国家分别制定。全球化产品必须面对彼此并不一致的规则。' },
      { heading: '关键选择', text: '平台需要在增长、合规与本地治理之间建立新的组织结构。创始人从日常管理退出，也使组织制度化议题更加突出。' },
      { heading: '状态与矛盾', text: '技术和产品可以在全球快速复制，信任却不能自动复制。数据存放在哪里、由谁审核内容、如何保护未成年人，都会决定平台能否在不同社会长期经营。' },
      { heading: '可直接使用的例段', text: 'TikTok 的全球化表明，一个应用可以迅速跨越国界，但责任不会因此消失。不同国家对数据、内容与未成年人保护的要求，迫使平台重新思考技术中立是否可能。张一鸣后期面对的已不只是增长问题，而是全球平台如何在多重制度之间建立可信治理。走得越远，企业越需要理解：规模本身就是一种责任。' }
    ],
    model: '技术产品可以快速全球化，但信任必须一项一项在不同制度和文化中重新建立。',
    modelFrom: '文脉商声人物时期档案 · 张一鸣与全球平台',
    prompt: '围绕“全球平台的增长与治理责任”写一段 260 字时评。',
    sourceIds: ['src-bytedance-history'],
    related: ['period-zhang-yiming-algorithm']
  },
  {
    id: 'period-lifeifei-imagenet',
    type: 'person-period',
    title: '李飞飞早期｜2007—2012：用 ImageNet 推动机器看懂世界',
    subtitle: '李飞飞时期档案 01 · 数据与视觉智能',
    categories: ['people', 'ai', 'writing', 'current'],
    tags: ['李飞飞', 'ImageNet', '计算机视觉', '数据集', '科研'],
    summary: '当视觉研究更多关注算法时，李飞飞团队投入大量精力建设 ImageNet 大规模图像数据集。这个“笨重”的基础工程，后来成为深度学习突破的重要条件。',
    cover: { glyph: '图', accent: '#4f6b9d', soft: '#e8eef7' },
    readTime: 5,
    facts: [
      'ImageNet 相关论文发表于 2009 年，提供大规模层次化图像数据库。',
      '李飞飞长期从事计算机视觉与人工智能研究，重视数据与 benchmark 对领域发展的作用。',
      '2012 年 AlexNet 在 ImageNet 竞赛中取得突破，显示大规模数据与深度模型的结合潜力。'
    ],
    sections: [
      { heading: '时代背景', text: '早期计算机视觉依赖人工特征和小规模数据，模型难以处理现实世界中复杂多变的对象与场景。' },
      { heading: '关键选择', text: '团队没有只追逐更精巧的算法，而是先建设覆盖大量类别、经过标注的数据基础设施，让研究者能在统一基准上比较模型。' },
      { heading: '状态与矛盾', text: '数据工程耗时、成本高，短期论文影响不如新算法显眼；但没有共享数据与评价标准，突破就难以被验证和积累。' },
      { heading: '可直接使用的例段', text: 'ImageNet 提醒我们，科研突破不只来自灵光一现的模型，也来自漫长、重复、容易被低估的基础工作。没有足够丰富而规范的数据，再复杂的算法也难以理解真实世界。李飞飞团队选择的是一条“慢路”：先搭建领域共同使用的基础设施，再等待新的方法在它上面生长。真正的基础创新，常常是在别人争着向前冲时，耐心把地面铺平。' }
    ],
    model: '算法决定机器怎样学习，数据决定机器能够从怎样的世界经验中学习。',
    modelFrom: '文脉商声人物时期档案 · 李飞飞与 ImageNet',
    prompt: '以“基础工程的长期价值”为主题写一段 220 字议论文。',
    sourceIds: ['src-imagenet-paper', 'src-lifei-stanford'],
    related: ['period-lifeifei-hai']
  },
  {
    id: 'period-lifeifei-hai',
    type: 'person-period',
    title: '李飞飞后期｜2017—2024：从技术进步走向“以人为本的人工智能”',
    subtitle: '李飞飞时期档案 02 · 人文与 AI',
    categories: ['people', 'ai', 'writing', 'current'],
    tags: ['李飞飞', '以人为本', '人工智能', '伦理', '跨学科'],
    summary: '随着人工智能进入医疗、教育和日常生活，李飞飞持续呼吁把人的尊严、公平与跨学科合作放入技术设计。她关注的问题从“机器能否识别”扩展到“技术究竟服务谁”。',
    cover: { glyph: '人', accent: '#3e776c', soft: '#e5f2ee' },
    readTime: 5,
    facts: [
      '斯坦福以人为本人工智能研究院（HAI）于 2019 年成立，李飞飞是重要推动者之一。',
      '人工智能研究逐渐从单一技术指标扩展到医疗、教育、社会公平与人类福祉。',
      '跨学科合作强调工程师、医生、教育者、政策研究者与公众共同参与技术治理。'
    ],
    sections: [
      { heading: '时代背景', text: '人工智能走出实验室后，诊断、招聘、内容分发与教育评估等场景都涉及真实人的机会与权利。' },
      { heading: '关键选择', text: '李飞飞推动人工智能研究与人文学科、医学、社会科学合作，让技术目标不只由准确率和效率定义。' },
      { heading: '状态与矛盾', text: '跨学科合作速度更慢、沟通成本更高，却能把伦理讨论前置到设计阶段。等产品完成后再补救，往往成本更大。' },
      { heading: '可直接使用的例段', text: '如果一项人工智能能在几秒内识别病灶，它是否已经完成了全部任务？李飞飞的后期研究提醒我们，还要追问医生是否理解系统依据，患者能否知情，错误由谁负责。把“以人为本”写进人工智能，不是给技术添加一句温和口号，而是改变问题顺序：先问谁可能受益、谁可能受损，再决定模型怎样设计和部署。' }
    ],
    model: '人工智能的关键问题不只是机器能否做到，更是它服务谁、由谁负责、如何让人保有选择。',
    modelFrom: '文脉商声人物时期档案 · 李飞飞与以人为本 AI',
    prompt: '围绕“人工智能为什么需要跨学科合作”写一段 240 字议论。',
    sourceIds: ['src-lifei-stanford', 'src-ai-literacy-humanities'],
    related: ['period-lifeifei-imagenet', 'period-huang-ai']
  }
];

/*
 * 文脉商声 · 补充人物、产品与科技公司档案
 * 聚焦可核验的公开经历、产品机制、平台责任与高中作文写作角度。
 */
window.EXPANDED_MATERIALS = [
  {
    id: 'expand-yu-chengdong',
    type: 'person',
    title: '余承东：终端业务、鸿蒙生态与智能汽车的执行型管理者',
    subtitle: '科技企业人物 · 华为终端与智能汽车',
    categories: ['people', 'tech', 'current', 'writing'],
    tags: ['余承东', '华为终端', '鸿蒙', 'HarmonyOS', '鸿蒙智行', '智能汽车', '企业管理'],
    summary: '余承东长期在华为从事无线网络、终端与消费者业务，是华为手机、鸿蒙生态和智能汽车合作业务的重要执行者。他的经历可用于讨论战略执行、品牌转型、技术生态与组织协作。',
    cover: { glyph: '余', accent: '#4f6d8d', soft: '#e8eff6' },
    readTime: 6,
    facts: [
      '余承东出生于 1969 年，1993 年加入华为，长期从事通信与终端相关业务。',
      '他曾负责华为无线业务，后进入终端与消费者业务体系，推动手机品牌和生态建设。',
      '在外部技术约束与市场竞争加剧后，华为终端加快鸿蒙操作系统和本地生态建设；余承东是相关业务的公开代表人物之一。'
    ],
    sections: [
      { heading: '人物处境', text: '终端行业竞争激烈，技术迭代快，供应链、品牌、渠道和软件生态相互牵制。管理者既要提出目标，也要把研发、营销、渠道和服务组织到同一条执行链上。' },
      { heading: '关键选择', text: '余承东的公共形象强调直接表达和强执行，但真正值得分析的不是“敢说”，而是表达背后是否有产品、组织和长期投入承接。鸿蒙生态和智能汽车合作也说明，单点产品优势必须变成跨企业协作能力。' },
      { heading: '可直接使用的例段', text: '评价余承东，不能只停留在他鲜明的发布会语言。一个管理者真正面对的考题，是能否在供应链变化、品牌升级和生态竞争中，把研发、产品、渠道与服务组织成可交付的能力。鸿蒙生态和智能汽车合作表明，技术企业从单一产品走向系统生态后，竞争就不再只是某一项参数的领先，而是规则、伙伴、软件与用户体验能否长期协同。表达可以制造关注，只有执行才能留下结果。' }
    ],
    model: '发布会上的声音只能赢得一时注意，持续执行才能让系统生态真正站住。',
    modelFrom: '文脉商声人物档案 · 余承东',
    prompt: '以“管理者的强执行与长期主义”为中心，写一段 240 字人物评论。',
    sourceIds: ['src-tech-companies', 'src-huawei-history'],
    related: ['tech-huawei-harmonyos', 'company-huawei']
  },
  {
    id: 'expand-douyin',
    type: 'company-profile',
    title: '抖音：短视频推荐机制如何重塑内容、消费与注意力',
    subtitle: '中国互联网产品 · 短视频与内容平台',
    categories: ['tech', 'ecommerce', 'current', 'writing'],
    tags: ['抖音', 'Douyin', '字节跳动', '短视频', '推荐算法', '直播电商', '信息茧房', '未成年人'],
    summary: '抖音于 2016 年上线，以短视频和智能推荐连接内容创作者与用户，后续拓展直播、电商和本地生活。它提升了表达与交易效率，也持续面对内容真实性、未成年人保护、算法推荐和商家责任问题。',
    cover: { glyph: '抖', accent: '#3d596f', soft: '#e7eef4' },
    readTime: 6,
    facts: [
      '抖音是字节跳动旗下的短视频平台，于 2016 年上线。',
      '推荐算法根据用户行为和内容特征进行分发，降低普通创作者被看见的门槛。',
      '短视频平台逐步发展出直播、知识传播、电商和本地生活等使用场景，同时需要处理低俗内容、虚假宣传、未成年人保护与信息茧房等问题。'
    ],
    sections: [
      { heading: '技术机制', text: '短视频平台通过内容标签、用户反馈和排序模型提高匹配效率。算法能帮助人与信息相遇，但“更可能停留”并不自动等于“更有价值”。' },
      { heading: '商业与责任', text: '创作者用内容获得收入，商家通过直播连接消费者，平台则掌握分发规则和流量入口。当商业交易进入内容场，产品说明、广告标识、售后责任和未成年人保护必须同步建立。' },
      { heading: '可直接使用的例段', text: '抖音让普通人获得被看见的机会，也让“被推荐”成为一种新的稀缺资源。算法把匹配效率推向更高，但如果平台只以停留时长和成交量衡量价值，夸张标题、冲动消费与低质复制就会得到奖励。成熟的内容平台不能只回答“用户喜欢什么”，还要回答“什么内容真实可信、对成长有益、由谁承担责任”。技术可以分配注意力，规则必须守住注意力的边界。' }
    ],
    model: '推荐算法分配的不只是流量，更是一个社会如何安排注意力。',
    modelFrom: '文脉商声科技产品档案 · 抖音',
    prompt: '围绕“短视频平台应如何平衡流量与公共责任”写一段 240 字评论。',
    sourceIds: ['src-bytedance-history', 'src-tech-companies'],
    related: ['company-bytedance', 'expand-hongmeng-smart-mobility']
  },
  {
    id: 'expand-hongmeng-smart-mobility',
    type: 'tech-topic',
    title: '鸿蒙智行：技术企业如何通过合作进入智能汽车',
    subtitle: '中国科技产业 · 智能汽车生态',
    categories: ['tech', 'people', 'current', 'writing'],
    tags: ['鸿蒙智行', '华为', '智能汽车', '余承东', '汽车合作', '软件定义汽车', '产业生态'],
    summary: '鸿蒙智行是华为与汽车企业共同构建的智能汽车合作体系，连接智能座舱、辅助驾驶、渠道与品牌服务。它体现了软件与电子能力向传统制造业渗透，也引出合作边界、安全责任与长期竞争问题。',
    cover: { glyph: '智', accent: '#526c86', soft: '#e9eff5' },
    readTime: 5,
    facts: [
      '鸿蒙智行由华为与多家汽车企业合作推进，重点涉及智能座舱、辅助驾驶、产品定义和渠道服务。',
      '汽车产业需要机械制造、软件系统、安全验证和售后体系共同配合，任何单一技术都不能独立完成整车交付。',
      '智能汽车功能越复杂，对安全冗余、数据合规、事故责任和软件更新透明度的要求越高。'
    ],
    sections: [
      { heading: '产业逻辑', text: '传统汽车竞争重点是发动机、底盘和制造工艺，智能汽车进一步叠加芯片、操作系统、传感器和软件服务。技术企业不必独自完成全部制造，也能通过平台能力参与产业链分工。' },
      { heading: '关键边界', text: '跨界合作能提高效率，也会带来品牌、技术、数据和责任边界问题。消费者看到的是一个产品，背后却有多个主体，因此宣传口径、质量控制和售后责任必须明确。' },
      { heading: '可直接使用的例段', text: '鸿蒙智行展示了软件企业进入制造业的一种现实路径：不把所有环节重新做一遍，而是用自己的系统能力连接制造企业、渠道和用户。但智能汽车不是放大版手机，一次系统失误可能直接关系生命安全。因此，跨界创新的成熟标志，不是功能听起来多么先进，而是安全验证、责任划分和数据规则能否跟上速度。真正的产业升级，既要让技术进入制造，也要让制造业的严谨反过来约束技术。' }
    ],
    model: '智能汽车的竞争不是“软件加汽车”的简单叠加，而是技术速度与制造安全相互校准。',
    modelFrom: '文脉商声科技专题 · 鸿蒙智行',
    prompt: '以“跨界合作为什么需要责任边界”为中心写一段 220 字议论。',
    sourceIds: ['src-tech-companies', 'src-huawei-history'],
    related: ['expand-yu-chengdong', 'company-huawei']
  },
  {
    id: 'expand-xiaohongshu',
    type: 'company-profile',
    title: '小红书：社区“种草”如何连接真实体验与消费决策',
    subtitle: '中国互联网企业 · 内容社区与生活方式',
    categories: ['ecommerce', 'tech', 'current', 'writing'],
    tags: ['小红书', '种草', '内容社区', '消费者', '真实体验', '品牌营销', '社区治理'],
    summary: '小红书以图文笔记和社区分享连接生活方式内容、品牌与消费者。“种草”依赖真实体验和信任，也必须防范虚假营销、隐性广告、焦虑制造和社区同质化。',
    cover: { glyph: '红', accent: '#a05254', soft: '#f7e8e8' },
    readTime: 5,
    facts: [
      '小红书成立于 2013 年，核心形态是用户发布的生活方式笔记与社区互动。',
      '平台内容覆盖美妆、旅行、学习、家居、消费体验等领域，对消费决策具有较强影响。',
      '商业合作、软性广告、真实体验与社区信任之间的边界，是平台治理的重要问题。'
    ],
    sections: [
      { heading: '信任机制', text: '用户阅读笔记，不只是看商品，也是在看一个普通人在具体场景中的选择。信任一旦建立，社区具有较高决策价值；信任一旦被虚假种草的收益透支，平台内容也会失去基础。' },
      { heading: '内容责任', text: '品牌合作本身并不天然错误，关键在于是否显著披露、是否真实试用、是否夸大效果。平台还需要防止把单一审美、身材标准或消费方式包装成唯一正确答案。' },
      { heading: '可直接使用的例段', text: '“种草”真正售卖的不是一段文案，而是人与人之间的信任。小红书的价值在于让普通人的真实体验进入消费决策，但当广告伪装成日常分享、滤镜掩盖真实效果、焦虑被包装成生活方式时，社区最珍贵的可信度就会流失。平台不能一边依靠用户真实性建立影响力，一边又让虚假内容稀释真实性。清晰的商业披露、稳定的质量标准和可申诉治理，才是内容社区长期发展的底线。' }
    ],
    model: '社区以真实体验积累信任，也必须用透明规则保护这份信任。',
    modelFrom: '文脉商声企业档案 · 小红书',
    prompt: '围绕“种草内容怎样守住真实边界”写一段 220 字议论。',
    sourceIds: ['src-tech-companies'],
    related: ['company-alibaba', 'expand-douyin']
  },
  {
    id: 'expand-pinduoduo',
    type: 'company-profile',
    title: '拼多多：社交拼团、农产品上行与低价供应链',
    subtitle: '中国电商平台 · 社交零售与产业带',
    categories: ['ecommerce', 'tech', 'current', 'writing'],
    tags: ['拼多多', '社交电商', '拼团', '农产品上行', '供应链', '低价', '消费者'],
    summary: '拼多多通过社交拼团、产业带连接和农产品上行形成差异化电商模式。低价提高可及性，也需要持续讨论质量、售后、商家利润和平台规则。',
    cover: { glyph: '拼', accent: '#a85643', soft: '#f8e9e4' },
    readTime: 5,
    facts: [
      '拼多多成立于 2015 年，以拼团和社交传播降低获客与交易成本。',
      '平台通过连接产业带和农产品产区，把分散供给与大规模消费需求对接。',
      '低价策略需要与商品质量、商家合理利润、售后服务和消费者知情权共同平衡。'
    ],
    sections: [
      { heading: '模式逻辑', text: '拼团把消费者的分散需求聚合起来，使产地和工厂能够获得更确定的订单。减少中间环节理论上可以提高效率，但效率收益怎样在平台、商家与消费者之间分配，仍需透明规则。' },
      { heading: '低价两面', text: '低价能扩大消费可及性，也可能挤压质量投入和商家空间。真正的竞争力不能只靠压价，还要靠稳定质量、可靠履约与持续改进供应链。' },
      { heading: '可直接使用的例段', text: '拼多多的价值在于让更多产地、工厂和普通消费者被连接起来，但“低价”从来不是没有成本的魔法。订单集中可以降低流通费用，也可能把压力传向商家、劳动者和质量投入。平台真正负责任的做法，不是把便宜当作唯一目标，而是让价格、品质、利润和售后形成可持续关系。消费者获得实惠，生产者拥有合理回报，效率才不会变成单方面的成本转移。' }
    ],
    model: '效率创造空间，公平分配才能让低价模式长期成立。',
    modelFrom: '文脉商声企业档案 · 拼多多',
    prompt: '以“低价与质量能否兼得”为中心写一段 220 字议论。',
    sourceIds: ['src-tech-companies'],
    related: ['company-alibaba', 'expand-douyin']
  },
  {
    id: 'expand-meituan',
    type: 'company-profile',
    title: '美团：本地生活平台、即时配送与骑手治理',
    subtitle: '中国互联网企业 · 本地生活与即时零售',
    categories: ['ecommerce', 'tech', 'current', 'writing'],
    tags: ['美团', '本地生活', '即时配送', '骑手', '外卖', '平台治理', '算法'],
    summary: '美团把餐饮、零售和本地服务连接起来，即时配送提高城市生活效率，也让骑手安全、算法时限、商家佣金和消费者体验成为平台治理焦点。',
    cover: { glyph: '美', accent: '#886329', soft: '#f5eddd' },
    readTime: 5,
    facts: [
      '美团成立于 2010 年，业务从团购逐步扩展到外卖、到店服务、零售和即时配送。',
      '即时配送依靠骑手、商家、用户和算法调度共同完成，任何环节的延误都会影响体验。',
      '平台需要平衡配送效率、劳动安全、商家经营空间、消费者权益和城市公共秩序。'
    ],
    sections: [
      { heading: '平台角色', text: '平台连接的不只是买卖双方，还包括数百万劳动者。算法给出预计送达时间，也会改变骑手的路线、节奏和风险判断。' },
      { heading: '效率与安全', text: '缩短配送时间能提升体验，但时间指标不能脱离天气、路况和劳动安全。平台应提供合理时限、异常申诉、保险保障和透明规则，让效率接受现实条件约束。' },
      { heading: '可直接使用的例段', text: '一键下单带来的是便利，骑手面对的却是一段真实道路。美团的算法可以在几秒内分配订单，但无论技术多精密，都不能把风雨、拥堵和人的安全从现实中删除。平台掌握规则，就应当承担规则设计的责任：时限要合理，申诉要真正可用，收入与风险要同步考虑。衡量即时配送是否进步，不只看送达有多快，还要看每一份便利背后，劳动者是否被当作有安全与尊严的人。' }
    ],
    model: '平台效率的最后边界，不是算法能算多快，而是现实中的权利能否被保住。',
    modelFrom: '文脉商声企业档案 · 美团',
    prompt: '以“算法配送不能只追求更快”为中心写一段 220 字评论。',
    sourceIds: ['src-tech-companies'],
    related: ['expand-douyin', 'company-tencent']
  },
  {
    id: 'expand-jd',
    type: 'company-profile',
    title: '京东：自营零售和物流体系怎样建立履约能力',
    subtitle: '中国电商企业 · 自营零售与供应链',
    categories: ['ecommerce', 'tech', 'current', 'writing'],
    tags: ['京东', '自营', '物流', '供应链', '履约', '刘强东', '消费者信任'],
    summary: '京东以自营零售和物流体系建设形成差异化。稳定履约依赖长期基础设施投入，也提出成本、效率、劳动者保障和消费者信任之间的平衡问题。',
    cover: { glyph: '京', accent: '#a34545', soft: '#f6e6e6' },
    readTime: 5,
    facts: [
      '京东从线下零售起步，后发展为自营电商平台，并长期投入仓储、配送和供应链基础设施。',
      '自营体系有助于统一商品、库存和服务标准，也意味着更重的资产与管理责任。',
      '物流效率不仅来自算法，还依赖仓储规划、交通运输、基层劳动者与服务网络。'
    ],
    sections: [
      { heading: '长期投入', text: '物流基础设施在建成之前往往只有成本、没有即时回报。企业愿意建设长期能力，才可能在高峰期保持稳定，而不是只在流量增长时扩张。' },
      { heading: '服务与责任', text: '自营意味着消费者更容易找到明确责任主体，企业也需要同时保障正品、履约、隐私与一线劳动者权益。' },
      { heading: '可直接使用的例段', text: '京东模式说明，速度并不是按下加速键就能获得的结果，它背后是仓库选址、库存预测、运输网络和基层劳动共同构成的系统。自营体系增加了成本，也换来了更清晰的服务责任。对企业而言，真正的长期主义不是只在顺风时讲愿景，而是在很长时间里为看不见的基础设施持续投入；对消费者而言，判断平台价值也不能只比补贴，更要看商品真实、履约可靠和责任是否有人承担。' }
    ],
    model: '可靠的服务不是一句承诺，而是长期基础设施和清晰责任共同兑现。',
    modelFrom: '文脉商声企业档案 · 京东',
    prompt: '围绕“电商竞争为什么最终是供应链竞争”写一段 220 字议论。',
    sourceIds: ['src-tech-companies'],
    related: ['expand-pinduoduo', 'company-alibaba']
  },
  {
    id: 'expand-bilibili',
    type: 'company-profile',
    title: '哔哩哔哩：视频社区、知识传播与创作者生态',
    subtitle: '中国内容平台 · 视频社区与知识内容',
    categories: ['tech', 'ecommerce', 'current', 'writing'],
    tags: ['哔哩哔哩', 'B站', '视频社区', '弹幕', '知识区', '创作者', '青年', '平台治理'],
    summary: '哔哩哔哩以视频社区、弹幕互动和兴趣分区形成青年内容生态，知识、科技与文化内容拓展了平台价值，也面对流量考核、商业化、版权和未成年人保护问题。',
    cover: { glyph: '哔', accent: '#4f79a0', soft: '#e8f0f7' },
    readTime: 5,
    facts: [
      '哔哩哔哩以视频内容、弹幕互动和兴趣社区为主要形态，在青年用户中具有影响力。',
      '平台内容从动画、游戏扩展到知识、科技、纪录片、生活和创作领域。',
      '社区氛围需要共同规则维护，同时要防范网络攻击、侵权搬运、低质诱导和未成年人沉迷。'
    ],
    sections: [
      { heading: '社区机制', text: '弹幕把评论嵌入观看过程，用户不只是消费者，也参与内容意义的共同生产。社区感能形成归属，也可能形成排他和从众。' },
      { heading: '知识与流量', text: '知识视频降低了专业内容的进入门槛，但可视化表达不能替代事实核查。创作者需要在趣味性、准确性和使用边界之间负责。' },
      { heading: '可直接使用的例段', text: '哔哩哔哩让学习不再只发生在课堂：一个复杂实验、一段历史或一种技术，都可能通过影像与讲述被更多青年理解。但平台越有社区感，越要警惕把小圈子的默契当成公共标准。知识内容需要严谨，弹幕互动需要边界，创作者也需要尊重版权与受众。真正的社区价值不是让所有人说同样的话，而是在共同规则中，让不同经验被看见、被讨论、被修正。' }
    ],
    model: '社区让表达产生回应，规则让回应不至于变成围攻。',
    modelFrom: '文脉商声企业档案 · 哔哩哔哩',
    prompt: '以“知识视频为什么既要有趣又要可信”为中心写一段 220 字议论。',
    sourceIds: ['src-tech-companies'],
    related: ['expand-xiaohongshu', 'expand-douyin']
  },
  {
    id: 'expand-netease',
    type: 'company-profile',
    title: '网易：游戏研发、音乐社区与长期产品运营',
    subtitle: '中国互联网企业 · 内容产品与研发',
    categories: ['tech', 'ecommerce', 'current', 'writing'],
    tags: ['网易', '游戏', '研发', '音乐', '丁磊', '长期运营', '内容产业'],
    summary: '网易业务覆盖游戏、音乐、教育与内容服务。游戏研发依赖长期团队和产品迭代，也要求企业面对未成年人保护、消费机制与文化责任。',
    cover: { glyph: '网', accent: '#9b4e49', soft: '#f7e7e5' },
    readTime: 5,
    facts: [
      '网易成立于 1997 年，业务从互联网门户逐步扩展到游戏、音乐、教育和企业服务。',
      '大型游戏产品通常需要策划、美术、程序、测试和运营长期协作。',
      '游戏产业需要同时讨论文化创新、未成年人保护、消费透明和劳动权益。'
    ],
    sections: [
      { heading: '研发周期', text: '成功的游戏产品并非一次灵感的结果。世界观、玩法、美术、程序性能和长期更新都依赖组织化研发。' },
      { heading: '文化双面', text: '游戏可以成为文化表达与科技体验的媒介，也可能因诱导消费和沉迷机制伤害未成年人。产业价值与公共责任必须同时被评价。' },
      { heading: '可直接使用的例段', text: '游戏产业的竞争常被简化为爆款，但爆款背后是成百上千人的长期协作。网易的发展说明，内容企业既要拥有创造力，也要建立稳定的研发与运营体系。同时，游戏越深入日常生活，越不能回避未成年人保护、抽奖透明与消费边界。文化产品可以追求商业成功，却不能把商业成功当作唯一尺度；真正长久的作品，要在技术、审美和责任之间找到平衡。' }
    ],
    model: '文化产品的生命力，既来自创意，也来自对使用者边界的尊重。',
    modelFrom: '文脉商声企业档案 · 网易',
    prompt: '围绕“游戏企业如何平衡文化创造与公共责任”写一段 220 字议论。',
    sourceIds: ['src-tech-companies'],
    related: ['expand-bilibili', 'expand-game-science']
  },
  {
    id: 'expand-deepseek-liang',
    type: 'tech-topic',
    title: 'DeepSeek 与开源大模型：技术效率、开放共享和风险边界',
    subtitle: '中国 AI · DeepSeek 与模型生态',
    categories: ['tech', 'ai', 'current', 'writing'],
    tags: ['DeepSeek', '深度求索', '梁文锋', '开源大模型', '模型效率', '人工智能', 'AI安全'],
    summary: 'DeepSeek 通过模型训练与开放发布获得广泛关注，其讨论重点包括训练效率、开源协作、技术普惠与安全治理。评价大模型不能只看演示效果，还要看可靠性、成本和责任。',
    cover: { glyph: '深', accent: '#416d7f', soft: '#e5eff3' },
    readTime: 5,
    facts: [
      'DeepSeek 是深度求索发布的大模型系列，因模型效率、开放发布与推理能力受到行业关注。',
      '大模型的价值不只在参数规模，还包括数据质量、训练成本、部署效率、使用门槛与可靠性。',
      '开源能够促进研究与使用扩散，也可能增加滥用、错误信息与安全治理难度。'
    ],
    sections: [
      { heading: '效率路径', text: '更强的模型不一定只能依靠无限增加资源。算法、数据、训练流程和工程优化都可能提高单位投入产出。' },
      { heading: '开放边界', text: '开放模型有利于学习和研究，但能力越容易获得，越需要配套评测、使用规范与责任说明。' },
      { heading: '可直接使用的例段', text: 'DeepSeek 引发的关注说明，大模型竞争并非只有“堆资源”一条路。训练效率与开放共享让更多研究者能够理解和使用模型，也降低了技术进入产业的门槛。然而，开放并不等于没有责任。模型越容易被调用，越需要清楚说明能力边界、数据来源与错误风险。真正有价值的 AI 创新，不仅要把能力做强，也要让社会知道怎样理解、检验和约束它。' }
    ],
    model: '技术普惠的价值，取决于能力能否被广泛使用，也取决于风险能否被共同约束。',
    modelFrom: '文脉商声科技档案 · DeepSeek',
    prompt: '以“开源大模型的机会与风险”为中心写一段 220 字议论。',
    sourceIds: ['src-ai-safety-report', 'src-cas'],
    related: ['expand-kimi', 'expand-zhipu']
  },
  {
    id: 'expand-kimi',
    type: 'tech-topic',
    title: 'Kimi 与长文本信息处理：AI 怎样帮助人阅读复杂材料',
    subtitle: '中国 AI 产品 · 月之暗面 Kimi',
    categories: ['tech', 'ai', 'current', 'writing'],
    tags: ['Kimi', '月之暗面', '长文本', 'AI阅读', '信息处理', '人工智能', '事实核验'],
    summary: 'Kimi 是月之暗面推出的智能助手产品，长文本阅读与信息整理是其受到关注的能力方向。工具能提高阅读效率，也可能遗漏语境、生成错误总结，使用者仍需回看原文。',
    cover: { glyph: 'K', accent: '#5a638a', soft: '#ebedf6' },
    readTime: 5,
    facts: [
      '月之暗面是人工智能公司，Kimi 是其面向用户的智能助手产品。',
      '长上下文和信息整理能够帮助用户快速定位报告、论文或长文章中的内容。',
      '自动摘要可能遗漏限定条件与上下文，涉及事实、数据和法律医疗内容时必须回到原始材料核对。'
    ],
    sections: [
      { heading: '效率变化', text: 'AI 可以把“找一段话”的时间缩短，但阅读的核心任务从摘取信息进一步转向提问、比较和判断。' },
      { heading: '核验责任', text: '总结越流畅，越容易让人误以为它天然准确。引用前应核对原文、日期与出处，不能把模型转述当作证据本身。' },
      { heading: '可直接使用的例段', text: 'Kimi 一类的长文本工具改变了阅读的第一道工序：过去需要逐页寻找信息，如今可以先让工具定位线索。但“更快找到”不等于“真正读懂”。模型可能压缩掉条件、冲突和反方证据，也会生成看似合理的错误连接。因此，人使用 AI 阅读时最重要的能力不是省掉阅读，而是提出更好的问题、回到原文核验，并对最后判断负责。工具可以加速信息处理，不能替代人的理解与署名。' }
    ],
    model: 'AI 能缩短查找的路程，却不能替我们走完理解与判断。',
    modelFrom: '文脉商声科技档案 · Kimi',
    prompt: '围绕“AI 摘要为什么不能替代原文阅读”写一段 220 字议论。',
    sourceIds: ['src-ai-safety-report'],
    related: ['expand-deepseek-liang', 'tech-anthropic-claude']
  },
  {
    id: 'expand-zhipu',
    type: 'tech-topic',
    title: '智谱 AI 与 GLM：大模型怎样从科研走向产业',
    subtitle: '中国 AI 企业 · 智谱与通用语言模型',
    categories: ['tech', 'ai', 'current', 'writing'],
    tags: ['智谱AI', 'GLM', 'ChatGLM', '大模型', '科研成果转化', '产业应用', '人工智能'],
    summary: '智谱 AI 源自高校科研成果转化，围绕 GLM 系列模型推进研究与产业应用。其路径展示了基础研究、开源生态和商业落地之间的衔接，也考验可靠性与行业适配能力。',
    cover: { glyph: '智', accent: '#4b7180', soft: '#e6eff2' },
    readTime: 5,
    facts: [
      '智谱 AI 与清华大学相关科研成果和团队有深厚渊源，持续推进大模型研究。',
      'GLM 系列是智谱的大语言模型体系，并面向开发者和行业场景提供能力。',
      '大模型进入产业需要解决数据安全、专业准确性、部署成本、评测与持续维护问题。'
    ],
    sections: [
      { heading: '科研转化', text: '实验室模型证明技术可能，产业系统还要解决稳定性、成本、接口和真实流程。科研成果跨越到产品，需要工程团队与行业知识共同参与。' },
      { heading: '通用与专业', text: '通用模型覆盖面广，但医疗、制造、政务等场景对错误容忍度低。行业应用需要专业数据、人工复核和清晰责任边界。' },
      { heading: '可直接使用的例段', text: '智谱 AI 的路径说明，大模型创新不仅发生在论文里，也发生在从实验室走向真实业务的过程中。科研关注“能否做到”，产业还要回答“是否稳定、成本多少、错误谁负责”。一个模型只有经过场景检验、持续评测和人工复核，才可能成为可靠工具。技术与产业之间并不是一条自动传送带，而是一段需要工程师、行业专家和使用者共同建设的桥。' }
    ],
    model: '科研成果只有经过真实场景的反复检验，才能转化为可靠生产力。',
    modelFrom: '文脉商声科技档案 · 智谱 AI',
    prompt: '以“实验室技术走向产业为什么不能跳过检验”为中心写一段 220 字议论。',
    sourceIds: ['src-ai-safety-report', 'src-cas'],
    related: ['expand-kimi', 'expand-qwen']
  },
  {
    id: 'expand-qwen',
    type: 'tech-topic',
    title: '通义千问与 Qwen：开源模型怎样形成开发者生态',
    subtitle: '中国 AI · 阿里云模型与开源生态',
    categories: ['tech', 'ai', 'ecommerce', 'writing'],
    tags: ['通义千问', 'Qwen', '阿里云', '开源模型', '开发者生态', '人工智能', '云计算'],
    summary: '通义千问 Qwen 是阿里云推出的大模型系列，通过多种参数规模和开源版本服务开发者与企业。开源扩大使用范围，也让模型评测、许可协议和安全使用成为生态规则的一部分。',
    cover: { glyph: '千', accent: '#665d91', soft: '#ece9f5' },
    readTime: 5,
    facts: [
      '通义千问 Qwen 是阿里云推出的大语言模型系列，提供多种尺寸和用途的模型。',
      '开源发布降低了开发者和研究人员使用、部署与二次开发的门槛。',
      '模型生态需要关注评测透明、开源许可、数据合规、内容安全和企业部署责任。'
    ],
    sections: [
      { heading: '生态逻辑', text: '模型能力只是起点，真正的生态还包括工具链、文档、部署平台和开发者反馈。开放越充分，改进越快，治理也越复杂。' },
      { heading: '商业关系', text: '免费开源与云服务可以相互促进：用户扩大使用后，企业会购买算力、部署和行业服务，但商业收益不能替代透明规则。' },
      { heading: '可直接使用的例段', text: 'Qwen 的多种开源版本让开发者不必从零训练模型，也能在本地和服务中完成二次开发。这说明人工智能的竞争已经从单个模型性能，延伸到工具、社区与产业基础设施。开放能带来更多测试和创新，也会放大滥用与标准不统一的风险。因此，开源生态真正需要的不只是下载量，还包括清楚许可、开放评测和可持续维护。模型被更多人使用之前，规则必须先被更多人理解。' }
    ],
    model: '开源不是把代码放出去就结束，而是让更多人参与，同时让规则更清楚。',
    modelFrom: '文脉商声科技档案 · 通义千问 Qwen',
    prompt: '围绕“开源模型为什么需要评测与使用规则”写一段 220 字议论。',
    sourceIds: ['src-ai-safety-report'],
    related: ['expand-zhipu', 'expand-deepseek-liang']
  },
  {
    id: 'expand-doubao',
    type: 'tech-topic',
    title: '豆包 AI：通用助手进入学习与创作场景后的责任',
    subtitle: '中国 AI 产品 · 字节跳动智能助手',
    categories: ['tech', 'ai', 'current', 'writing'],
    tags: ['豆包', '字节跳动', 'AI助手', '学习工具', '内容生成', '人工智能', '核验'],
    summary: '豆包是字节跳动推出的 AI 助手产品，可用于问答、写作和信息整理。它提高内容生产与学习效率，也需要避免把生成答案误作知识，把辅助创作误作独立思考。',
    cover: { glyph: '豆', accent: '#4c7288', soft: '#e7eff4' },
    readTime: 5,
    facts: [
      '豆包是字节跳动推出的 AI 助手产品，提供对话、问答和内容辅助等能力。',
      '生成式 AI 能降低创作与整理成本，但输出可能包含事实错误、偏见与不完整信息。',
      '在学习场景中，AI 适合辅助提问、对比和反馈，最终理解、核验与表达责任仍属于使用者。'
    ],
    sections: [
      { heading: '学习边界', text: '直接索要答案会跳过审题、推理和修正。更有效的用法是让 AI 提供反方观点、检查遗漏和追问依据，再由自己回到材料核对。' },
      { heading: '创作边界', text: '辅助生成可以提高效率，但作品不能只追求像人写的。真实经历、准确事实与作者判断才是不可替代的部分。' },
      { heading: '可直接使用的例段', text: '豆包这样的通用 AI 助手，让每个学生都能很快得到一个回答，但“有回答”与“学会回答”之间仍隔着理解。把题目交给工具，换来的可能是一篇完整却空洞的文字；把工具当作提问伙伴，才能得到反方观点、遗漏提醒和修改方向。AI 的价值不在于替人思考，而在于帮助人看见自己思考中的缺口。谁提出问题、谁核对证据、谁完成表达，谁就必须承担最后的责任。' }
    ],
    model: 'AI 最容易给出一条答案，教育最需要保留提出问题的过程。',
    modelFrom: '文脉商声科技档案 · 豆包 AI',
    prompt: '以“学生使用 AI 助手的第一条规则”为中心写一段 220 字议论。',
    sourceIds: ['src-ai-safety-report', 'src-bytedance-history'],
    related: ['expand-kimi', 'expand-douyin']
  },
  {
    id: 'expand-wenxin',
    type: 'tech-topic',
    title: '文心一言与百度：搜索、知识和大模型怎样结合',
    subtitle: '中国 AI · 百度大模型与知识服务',
    categories: ['tech', 'ai', 'current', 'writing'],
    tags: ['文心一言', 'ERNIE', '百度', '大模型', '搜索', '知识服务', '人工智能'],
    summary: '文心一言是百度推出的大语言模型产品，体现了搜索、知识图谱与生成能力结合的路径。生成式答案提升信息获取效率，也要求提供可核验来源并区分事实与推断。',
    cover: { glyph: '文', accent: '#526b99', soft: '#e8edf7' },
    readTime: 5,
    facts: [
      '文心一言是百度推出的大语言模型产品，基于文心 ERNIE 等技术。',
      '搜索场景与大模型结合后，用户可以直接获得整理后的答案，而不必逐条浏览链接。',
      '生成式答案必须区分事实、观点和不确定内容，并为关键信息提供可追溯来源。'
    ],
    sections: [
      { heading: '答案形态', text: '传统搜索给出一组链接，由用户比较；生成式搜索先给答案，再由用户判断。效率提高的同时，来源透明度变得更重要。' },
      { heading: '知识边界', text: '语言流畅不代表证据充分。健康、法律、历史和科学问题尤其需要权威来源，不能让模型自信掩盖证据不足。' },
      { heading: '可直接使用的例段', text: '搜索与大模型结合后，用户得到的不再只是十条链接，而是一段经过组织的回答。这种变化提高了效率，也把新的责任推到台前：答案从哪里来，哪些内容是事实，哪些只是推断？如果生成系统只说结论却不交代来源，流畅反而可能降低警惕。真正可靠的知识服务，应当让答案与证据同行，让不同来源可以被比较和追溯。技术可以替人整理信息，不能替人取消核验。' }
    ],
    model: '生成式搜索越方便，答案的来源和边界就越不能隐身。',
    modelFrom: '文脉商声科技档案 · 文心一言',
    prompt: '以“生成式答案为什么要保留来源”为中心写一段 220 字议论。',
    sourceIds: ['src-ai-safety-report'],
    related: ['expand-doubao', 'expand-kimi']
  },
  {
    id: 'expand-kling',
    type: 'tech-topic',
    title: '可灵 AI：视频生成技术带来的创作自由与真实边界',
    subtitle: '中国 AI · 快手视频生成模型',
    categories: ['tech', 'ai', 'ecommerce', 'writing'],
    tags: ['可灵AI', '快手', '视频生成', 'AIGC', '深度伪造', '版权', '创作'],
    summary: '可灵 AI 是快手推出的视频生成产品，降低视觉内容制作门槛。视频生成越逼真，越需要明确 AI 标识、肖像同意、版权来源和虚假信息责任。',
    cover: { glyph: '灵', accent: '#7c557f', soft: '#f0e8f2' },
    readTime: 5,
    facts: [
      '可灵 AI 是快手推出的视频生成模型与产品，支持依据文本或图像生成视频内容。',
      '生成式视频能降低广告、短片和视觉创意的制作成本，也可能被用于深度伪造和误导传播。',
      '使用生成内容时需要尊重肖像权、版权与人格权益，并在公共传播中清晰标识 AI 生成属性。'
    ],
    sections: [
      { heading: '创作变化', text: '过去需要摄影、布景、演员和后期协作的画面，如今可能由一段提示词快速生成。创作门槛下降后，审美判断与内容责任反而更重要。' },
      { heading: '真实风险', text: '逼真影像可能让观众把合成内容当作现实记录。真实人物、新闻事件和公共声明尤其不能随意模拟。' },
      { heading: '可直接使用的例段', text: '可灵 AI 让没有摄影团队的人也能制作复杂画面，技术把视觉表达权交到更多创作者手中。但视频越逼真，真假边界就越需要被主动标明。未经许可模拟真实人物、把合成画面包装成新闻现场，受到伤害的首先是公众的知情权。因此，AI 视频创作的底线不只是“做得像”，而是清楚标识、取得授权、尊重事实。技术可以扩展想象，不能让虚构冒充现实。' }
    ],
    model: '生成影像的能力越强，标明虚构就越是一种基本诚实。',
    modelFrom: '文脉商声科技档案 · 可灵 AI',
    prompt: '围绕“AI 视频为什么必须清晰标识”写一段 220 字评论。',
    sourceIds: ['src-ai-safety-report', 'src-tech-companies'],
    related: ['expand-douyin', 'expand-ascend']
  },
  {
    id: 'expand-ascend',
    type: 'tech-topic',
    title: '华为昇腾与 AI 算力：芯片、框架和生态为何必须一起发展',
    subtitle: '中国科技产业 · AI 算力与基础软硬件',
    categories: ['tech', 'ai', 'current', 'writing'],
    tags: ['昇腾', '华为', 'AI算力', '芯片', 'CANN', 'MindSpore', '基础软件', '技术生态'],
    summary: '华为昇腾覆盖 AI 芯片、计算架构与开发工具，配套 MindSpore 等软件生态。算力竞争不是单一芯片数字，而是硬件、框架、开发者迁移和行业应用的系统工程。',
    cover: { glyph: '算', accent: '#496b89', soft: '#e7eef5' },
    readTime: 5,
    facts: [
      '昇腾是华为面向人工智能计算的芯片与产业生态体系，涵盖硬件、软件工具和开发者支持。',
      'AI 基础设施不仅需要芯片，还需要框架、编译器、模型迁移和行业应用共同配套。',
      '算力建设必须同时考虑能源消耗、使用效率、供应安全和开发者生态的长期投入。'
    ],
    sections: [
      { heading: '系统竞争', text: '一颗芯片的峰值性能不能自动转化为可用算力。开发者是否容易迁移、软件是否稳定、集群能否协同，同样决定效率。' },
      { heading: '生态耐心', text: '基础软硬件生态需要长期积累。只有越来越多开发者使用、反馈和优化，技术才会从“能用”走向“好用”。' },
      { heading: '可直接使用的例段', text: '华为昇腾的意义不只是一枚 AI 芯片，而是一条从硬件、软件框架到开发者应用的长链条。芯片可以在一张参数表上比较，生态却需要开发者一年又一年地使用、纠错和优化。基础技术突破之所以困难，是因为它不可能靠一次发布完成，而要让接口、工具和人才队伍共同成长。算力竞争最终比拼的不是最响亮的数字，而是能否形成稳定、开放并持续迭代的系统能力。' }
    ],
    model: '芯片决定一个起点，软件与开发者生态决定它能走多远。',
    modelFrom: '文脉商声科技专题 · 华为昇腾',
    prompt: '以“基础技术为什么不能只追求单点突破”为中心写一段 220 字议论。',
    sourceIds: ['src-tech-companies', 'src-huawei-history'],
    related: ['tech-huawei-harmonyos', 'expand-yu-chengdong']
  }
];

/*
 * 文脉商声 · 科技人物与产业档案
 * 覆盖中国科学家、航天与深空深海工程、华为鸿蒙，以及海外人工智能与科技人物、星舰和开源互联网。
 */
window.TECH_MATERIALS = [
  {
    id: 'tech-qian-xuesen',
    type: 'tech-profile',
    title: '钱学森：把系统工程带回中国航天',
    subtitle: '中国科学家 · 航天与系统工程',
    categories: ['tech', 'people', 'current', 'writing'],
    tags: ['钱学森', '中国航天', '系统工程', '科学家', '两弹一星'],
    summary: '钱学森的价值不仅在于个人科研能力，更在于把系统工程、组织协作和长期规划带入中国航天事业，使复杂工程能够依靠体系持续推进。',
    cover: { glyph: '钱', accent: '#4f6f8f', soft: '#e8eff6' },
    readTime: 5,
    facts: [
      '钱学森长期从事力学、火箭与航天研究，1955 年回到中国。',
      '他参与推动中国导弹与航天事业建立，被视为中国航天的重要奠基人之一。',
      '系统工程强调总体设计、分工协同与全生命周期管理，是复杂工程的重要方法。'
    ],
    sections: [
      { heading: '时代背景', text: '新中国航天事业起步时，工业基础、人才队伍和试验条件都十分有限，单点技术突破无法自动变成可靠工程。' },
      { heading: '关键选择', text: '钱学森不仅研究具体技术，也推动总体设计部、系统工程与跨部门协作，让不同单位围绕同一目标形成接口清晰的体系。' },
      { heading: '可直接使用的例段', text: '一枚火箭的成功，从来不只是某位科学家写出一个公式。钱学森把系统工程带入中国航天，让材料、动力、控制、测控和组织管理围绕总体目标协同。他提醒我们，面对复杂问题，既要尊重专业深度，也要建立连接不同专业的共同语言；真正的创新，往往发生在知识与知识之间。' }
    ],
    model: '复杂工程的突破，不仅靠单点领先，更靠把无数专业连接成可靠系统。',
    modelFrom: '文脉商声科技档案 · 钱学森',
    prompt: '围绕“系统工程为什么需要总体设计”写一段 220 字议论。',
    sourceIds: ['src-cas', 'src-cnsa'],
    related: ['tech-long-march']
  },
  {
    id: 'tech-deng-jiaxian',
    type: 'tech-profile',
    title: '邓稼先：隐姓埋名背后的科研责任',
    subtitle: '中国科学家 · 核事业',
    categories: ['tech', 'people', 'current', 'writing'],
    tags: ['邓稼先', '核科学', '两弹一星', '科学家', '责任'],
    summary: '邓稼先长期参与中国核武器研究，在公开姓名与个人荣誉长期被隐去的条件下工作。他的选择把科学能力、国家需要与个人牺牲放在同一个坐标中。',
    cover: { glyph: '邓', accent: '#8d5b48', soft: '#f5e9e4' },
    readTime: 5,
    facts: [
      '邓稼先长期从事核物理研究，并参与中国核武器研制。',
      '“两弹一星”事业中的许多科研人员长期隐姓埋名，个人成果不能即时公开。',
      '核武器研究涉及高强度计算、试验安全与多学科协作。'
    ],
    sections: [
      { heading: '时代背景', text: '在外部技术封锁和国际安全压力下，中国必须建立自主核科技能力，而科研条件与计算工具都十分有限。' },
      { heading: '关键选择', text: '邓稼先选择进入长期保密、风险高且难以获得即时个人声誉的工作。他的责任不是抽象口号，而是把计算结果、试验方案和团队安全承担到底。' },
      { heading: '可直接使用的例段', text: '邓稼先的贡献很长一段时间不能写进公开简历，但历史并没有因此忘记他。科学家的责任不只是追求论文与荣誉，也包括在关键时刻回答社会最迫切的问题。隐姓埋名不是抹去个人，而是把个人价值放进更长期、更艰难的共同事业中。这样的选择提醒我们，真正的担当常常意味着延迟被看见。' }
    ],
    model: '有些贡献不靠姓名被记住，却会以一个国家更安全、更有底气的未来被看见。',
    modelFrom: '文脉商声科技档案 · 邓稼先',
    prompt: '以“个人署名与公共责任”为关系写一段 220 字议论。',
    sourceIds: ['src-cas'],
    related: ['tech-yu-min']
  },
  {
    id: 'tech-yu-min',
    type: 'tech-profile',
    title: '于敏：在理论计算中寻找氢弹突破',
    subtitle: '中国科学家 · 理论物理与核事业',
    categories: ['tech', 'people', 'current', 'writing'],
    tags: ['于敏', '氢弹', '理论物理', '两弹一星', '科学家'],
    summary: '于敏在核武器理论研究中承担关键任务。面对计算资源有限、理论路径不明的困境，团队需要在大量推演、质疑与验证中寻找可靠方案。',
    cover: { glyph: '于', accent: '#637083', soft: '#e9eef2' },
    readTime: 5,
    facts: [
      '于敏长期从事理论物理和核武器理论研究。',
      '他被视为中国氢弹研制的关键科学家之一，并长期隐姓埋名。',
      '核武器理论研究需要严密计算、相互验证，并对任何细小误差保持警惕。'
    ],
    sections: [
      { heading: '时代背景', text: '当时中国缺少先进计算设备和成熟资料，理论设计必须在有限条件下独立完成。' },
      { heading: '关键选择', text: '研究者不能把猜测当成结论，也不能因资源有限降低验证标准。真正困难之处，是在无数可能路径中坚持可重复、可检验的判断。' },
      { heading: '可直接使用的例段', text: '于敏的工作并不来自突然出现的灵感，而是长期理论推演、相互质询与一次次排除错误。科学精神也包括在没有掌声的时间里保持怀疑和耐心。一个关键方案能够成立，不仅因为有人足够聪明，更因为团队愿意让每个数字接受检查。创新需要勇气，也同样需要把结论放进证据中反复校准。' }
    ],
    model: '理论突破不是让猜想听起来动人，而是让每一步推演经得起重复检验。',
    modelFrom: '文脉商声科技档案 · 于敏',
    prompt: '以“科研中的怀疑与验证”为中心写一段 220 字议论。',
    sourceIds: ['src-cas'],
    related: ['tech-deng-jiaxian']
  },
  {
    id: 'tech-huang-xuhua',
    type: 'tech-profile',
    title: '黄旭华：核潜艇研制中的长期隐身与协作',
    subtitle: '中国科学家 · 核潜艇与系统工程',
    categories: ['tech', 'people', 'current', 'writing'],
    tags: ['黄旭华', '核潜艇', '系统工程', '科学家', '长期主义'],
    summary: '黄旭华投身中国核潜艇研制，长期处于保密状态。与公开成名的科学家形象不同，他的贡献显示复杂装备研制需要总体设计、极限试验和几十年持续负责。',
    cover: { glyph: '潜', accent: '#3e7180', soft: '#e4f0f3' },
    readTime: 5,
    facts: [
      '黄旭华是中国核潜艇研制的重要科学家和总设计师之一。',
      '核潜艇研制涉及核动力、水下结构、控制、通信和安全试验等复杂系统。',
      '为保守国家秘密，他长期未能公开自己的工作内容。'
    ],
    sections: [
      { heading: '时代背景', text: '核潜艇技术门槛高、保密性强，中国在缺少外部经验条件下需要建立独立研发体系。' },
      { heading: '关键选择', text: '黄旭华从总体设计入手，协调多个专业共同解决质量问题，并在关键试验中承担责任。系统越复杂，领导者越不能只做某个局部专家。' },
      { heading: '可直接使用的例段', text: '核潜艇不是某一项技术的放大，而是材料、动力、控制、安全与人员训练共同构成的极限系统。黄旭华长期隐姓埋名，说明重大工程中的贡献常常不能由个人署名完整呈现。真正可靠的创新，需要有人在看不见的地方反复计算，也需要有人对最终安全后果负责。' }
    ],
    model: '重大工程的安全底线，来自无数看不见的验证，而不是一次公开亮相。',
    modelFrom: '文脉商声科技档案 · 黄旭华',
    prompt: '围绕“复杂工程的沉默责任”写一段 220 字议论。',
    sourceIds: ['src-cas'],
    related: ['tech-fendouzhe']
  },
  {
    id: 'tech-yuan-longping',
    type: 'tech-profile',
    title: '袁隆平：把论文写在稻田里的科学家',
    subtitle: '中国科学家 · 杂交水稻与粮食安全',
    categories: ['tech', 'people', 'current', 'writing'],
    tags: ['袁隆平', '杂交水稻', '粮食安全', '科学家', '田野实践'],
    summary: '袁隆平长期扎根田间，把遗传理论与水稻实验结合，推动杂交水稻研究与应用。他的科研道路说明，实验室与真实土地之间必须持续往返。',
    cover: { glyph: '稻', accent: '#71804c', soft: '#eef2e3' },
    readTime: 5,
    facts: [
      '袁隆平长期从事杂交水稻研究，并推动成果推广应用。',
      '杂交水稻研究需要田间观察、遗传实验、制种技术与推广体系共同支持。',
      '粮食安全既依赖单产，也涉及耕地、气候、种业与农民收益。'
    ],
    sections: [
      { heading: '时代背景', text: '人口增长与粮食供给压力，使提高水稻产量成为关系国计民生的重要问题。' },
      { heading: '关键选择', text: '袁隆平没有把科研局限在实验报告里，而是长期下田寻找样本、验证遗传规律，并推动制种和推广解决“实验室成功却难以种田”的问题。' },
      { heading: '可直接使用的例段', text: '袁隆平的论文不只写在期刊上，也写在一季又一季稻田里。实验数据只有经过制种、栽培和推广，才能真正变成餐桌上的粮食。这提醒我们，科技创新的终点不是展示技术有多先进，而是它能否穿过现实条件，进入普通人的生活。越是关系民生的技术，越需要科研人员理解土地、劳动者和使用者。' }
    ],
    model: '一项农业科技的价值，不只在于实验成功，更在于它能否在千万亩土地上稳定生长。',
    modelFrom: '文脉商声科技档案 · 袁隆平',
    prompt: '以“实验室成果如何走向田野”为题写一段 220 字议论。',
    sourceIds: ['src-cas'],
    related: ['tech-tu-youyou']
  },
  {
    id: 'tech-tu-youyou',
    type: 'tech-profile',
    title: '屠呦呦：从古代文献到青蒿素的实验验证',
    subtitle: '中国科学家 · 医药与抗疟研究',
    categories: ['tech', 'people', 'current', 'writing'],
    tags: ['屠呦呦', '青蒿素', '医药', '传统文化', '诺贝尔奖'],
    summary: '屠呦呦团队从传统医药文献获得线索，经过大量筛选、提取和临床验证，发现青蒿素。这个案例展示传统文化如何进入现代实验，也提醒我们古籍线索必须经过验证。',
    cover: { glyph: '药', accent: '#4c7a6a', soft: '#e5f2ed' },
    readTime: 5,
    facts: [
      '屠呦呦长期从事中医药与抗疟药物研究。',
      '团队在传统医药文献中获得启发，并通过实验筛选与提取研究青蒿素。',
      '屠呦呦因发现青蒿素及其治疗疟疾的贡献获得 2015 年诺贝尔生理学或医学奖。'
    ],
    sections: [
      { heading: '时代背景', text: '疟疾对全球公共健康造成严重威胁，研究者需要找到有效、可推广的治疗方案。' },
      { heading: '关键选择', text: '团队没有把古籍说法直接当成结论，而是把文献线索转化为提取、动物实验和临床验证。传统知识因此进入现代科学证据链。' },
      { heading: '可直接使用的例段', text: '青蒿素不是把古书中的一句话直接搬进药瓶，而是从文献线索出发，经历筛选、失败、改进和验证。屠呦呦的经历说明，传统文化与现代科学并非只能二选一：前者提供经验入口，后者负责检验与解释。尊重传统不等于停止追问，真正的传承是让古老经验接受新的证据检验。' }
    ],
    model: '传统经验提供线索，现代科学负责让线索经过证据检验。',
    modelFrom: '文脉商声科技档案 · 屠呦呦',
    prompt: '结合屠呦呦材料，谈“传统知识的现代转化”应坚持什么原则。',
    sourceIds: ['src-cas'],
    related: ['tech-yuan-longping']
  },
  {
    id: 'tech-nan-rendong',
    type: 'tech-profile',
    title: '南仁东：二十多年寻找一只能“望天”的眼睛',
    subtitle: '中国科学家 · FAST 射电望远镜',
    categories: ['tech', 'people', 'current', 'writing'],
    tags: ['南仁东', 'FAST', '天眼', '天文学', '长期主义'],
    summary: '南仁东推动 500 米口径球面射电望远镜 FAST 建设，从选址、论证到工程落地持续二十多年。大型科研装置的价值不仅在技术指标，更在长期协同与公共科学能力。',
    cover: { glyph: '天', accent: '#536b98', soft: '#e8edf6' },
    readTime: 5,
    facts: [
      '南仁东长期从事天文学研究，是 FAST 工程的重要发起者和推动者。',
      'FAST 建设需要解决地形、结构、测量、材料、抗风与信号处理等复杂问题。',
      'FAST 于 2016 年落成启用，为中国天文学提供大型观测平台。'
    ],
    sections: [
      { heading: '时代背景', text: '中国天文学需要更强的自主观测能力，而建设超大口径射电望远镜需要跨越多个学科与长期资金投入。' },
      { heading: '关键选择', text: '南仁东从选址开始反复踏勘，把科学目标与工程可实现性结合。大型科研项目不能只靠一个宏大想法，还要让每一根钢索、每一块反射面和每一套测量系统共同工作。' },
      { heading: '可直接使用的例段', text: 'FAST 的建成，不是二十多年里每天都激动人心的过程，而是大量踏勘、争论、修改与工程协调。南仁东的价值在于为一个尚未存在的科研平台持续奔走。真正的长期主义不是等待宏大时刻，而是在目标遥远时仍愿意完成今天的选址、评审和细节。科研基础设施往往不会立刻给出耀眼成果，却决定一个领域未来能走多远。' }
    ],
    model: '大型科研工程的意义，是为未来几代研究者留下看见更远世界的能力。',
    modelFrom: '文脉商声科技档案 · 南仁东',
    prompt: '以“基础科研平台的长期价值”写一段 240 字议论。',
    sourceIds: ['src-cas'],
    related: ['tech-chang-e', 'tech-tianwen']
  },
  {
    id: 'tech-sun-jiadong',
    type: 'tech-profile',
    title: '孙家栋：从东方红一号到北斗与探月',
    subtitle: '中国科学家 · 卫星与航天工程',
    categories: ['tech', 'people', 'current', 'writing'],
    tags: ['孙家栋', '东方红一号', '北斗', '探月工程', '航天'],
    summary: '孙家栋参与中国多代卫星与航天工程，其经历跨越东方红一号、北斗导航和探月工程，展示了中国航天从单项突破走向体系化发展的过程。',
    cover: { glyph: '星', accent: '#486b91', soft: '#e7eff7' },
    readTime: 5,
    facts: [
      '孙家栋长期从事人造卫星和航天工程总体设计。',
      '他参与东方红一号、北斗导航与探月工程等多个重要任务。',
      '航天工程总体设计要求不同系统接口清晰、进度协同并保证全局可靠。'
    ],
    sections: [
      { heading: '时代背景', text: '中国航天从试验卫星起步，逐步进入通信、导航、遥感与深空探测阶段，任务复杂度持续提高。' },
      { heading: '关键选择', text: '从单个卫星到大型工程，科学家不仅需要解决技术问题，还要把目标分解为可执行节点，让不同团队在共同约束下协同。' },
      { heading: '可直接使用的例段', text: '从东方红一号到北斗与探月，中国航天并非依靠一次跨越完成升级，而是在每一代任务中积累材料、测控、轨道与组织经验。孙家栋的长期参与说明，系统工程的能力具有复利：今天解决接口和可靠性问题，明天才有能力承担更远的目标。真正的进步不是不断更换口号，而是让每一代成果成为下一代的基础。' }
    ],
    model: '航天能力的积累具有复利，每一次可靠交付都在拓展下一代任务的边界。',
    modelFrom: '文脉商声科技档案 · 孙家栋',
    prompt: '以“从单点突破到体系能力”写一段 220 字议论。',
    sourceIds: ['src-cnsa'],
    related: ['tech-beidou', 'tech-chang-e']
  },
  {
    id: 'tech-qi-fafang',
    type: 'tech-profile',
    title: '戚发轫：载人航天首先要回答“人能否安全回来”',
    subtitle: '中国科学家 · 神舟飞船',
    categories: ['tech', 'people', 'current', 'writing'],
    tags: ['戚发轫', '神舟飞船', '载人航天', '安全', '科学家'],
    summary: '戚发轫参与中国航天与神舟飞船研制。载人航天与一般卫星任务最大的区别，是所有技术选择都必须把人的生命安全放在中心。',
    cover: { glyph: '舟', accent: '#3f7280', soft: '#e5f0f2' },
    readTime: 5,
    facts: [
      '戚发轫是中国航天领域科学家，参与多型卫星与载人飞船研制。',
      '神舟飞船需要解决生命保障、返回控制、结构安全与应急救生等问题。',
      '载人航天强调高可靠性、冗余设计和严格试验。'
    ],
    sections: [
      { heading: '时代背景', text: '无人卫星允许更高试验风险，而载人航天必须先证明航天员能够安全进入太空并返回。' },
      { heading: '关键选择', text: '研发团队把安全放在指标排序最前，通过冗余、地面试验和故障预案减少单点失效。' },
      { heading: '可直接使用的例段', text: '载人航天最核心的问题不只是“能不能飞上去”，而是“能不能把人安全带回来”。戚发轫和团队面对神舟飞船时，任何一个细小部件都可能成为责任链上的关键。高可靠性不是保守，而是对生命保持敬畏；真正先进的技术，不是忽略风险地向前冲，而是在充分准备后仍然选择负责。' }
    ],
    model: '载人航天的先进性，首先体现在它能否让每一个风险都有预案、每一份生命都有保障。',
    modelFrom: '文脉商声科技档案 · 戚发轫',
    prompt: '围绕“技术创新与安全底线”写一段 220 字议论。',
    sourceIds: ['src-cnsa'],
    related: ['tech-yang-liwei', 'tech-space-station']
  },
  {
    id: 'tech-yang-liwei',
    type: 'tech-profile',
    title: '杨利伟：神舟五号首飞与未知风险的承担',
    subtitle: '中国航天员 · 首次载人飞行',
    categories: ['tech', 'people', 'current', 'writing'],
    tags: ['杨利伟', '神舟五号', '航天员', '载人航天', '勇气'],
    summary: '2003 年神舟五号任务使中国成为独立掌握载人航天技术的国家之一。作为首飞航天员，杨利伟面对的不只是训练成果，也包括真实飞行中的未知。',
    cover: { glyph: '航', accent: '#586d96', soft: '#e9eef7' },
    readTime: 5,
    facts: [
      '2003 年 10 月，杨利伟执行神舟五号载人飞行任务。',
      '神舟五号是中国首次载人航天飞行任务。',
      '航天员需要长期接受失重、过载、应急与心理训练。'
    ],
    sections: [
      { heading: '时代背景', text: '首次载人飞行意味着许多现象无法完全由地面模拟，航天员必须同时承担验证系统和应对异常的任务。' },
      { heading: '关键选择', text: '勇气不是没有恐惧，而是在充分训练后仍愿意在未知中保持操作和判断。' },
      { heading: '可直接使用的例段', text: '首飞航天员面对的不只是掌声，更是无法完全预演的真实风险。杨利伟的勇气并非盲目冒险，它建立在长期训练、严密系统和团队保障之上。一个社会需要怎样的探索者？既要有走向未知的胆量，也要有尊重规律的克制。真正的勇敢不是忽视危险，而是明知危险仍认真准备、完成任务。' }
    ],
    model: '探索未知需要的不是对风险的轻视，而是带着充分准备仍然向前的勇气。',
    modelFrom: '文脉商声科技档案 · 杨利伟',
    prompt: '以“勇气与充分准备是否矛盾”为话题写一段 220 字议论。',
    sourceIds: ['src-cnsa'],
    related: ['tech-qi-fafang', 'tech-wang-yaping']
  },
  {
    id: 'tech-pan-jianwei',
    type: 'tech-profile',
    title: '潘建伟：量子通信从实验室走向天地一体',
    subtitle: '中国科学家 · 量子信息',
    categories: ['tech', 'people', 'ai', 'current', 'writing'],
    tags: ['潘建伟', '量子通信', '墨子号', '量子信息', '科学家'],
    summary: '潘建伟团队推动量子信息研究，从基础物理实验走向卫星量子实验和通信网络。其意义在于把前沿理论、精密实验与工程系统连接起来。',
    cover: { glyph: '量', accent: '#66588e', soft: '#ede8f5' },
    readTime: 5,
    facts: [
      '潘建伟长期从事量子物理与量子信息研究。',
      '中国“墨子号”量子科学实验卫星于 2016 年发射，开展空间量子实验。',
      '量子通信研究涉及物理理论、光学器件、卫星平台与地面测控等多学科协作。'
    ],
    sections: [
      { heading: '时代背景', text: '量子技术长期处于基础研究前沿，要走出实验室，必须解决环境干扰、精度控制和工程稳定性问题。' },
      { heading: '关键选择', text: '团队既推进理论突破，也建设卫星与地面平台，让极端条件下的物理实验成为可重复的工程任务。' },
      { heading: '可直接使用的例段', text: '量子通信最吸引人的地方是前沿理论，但真正走到天地一体，需要光学、材料、卫星与测控团队共同解决稳定性问题。潘建伟的经历提醒我们，基础研究与应用之间不是一条自动传送带，而是需要反复搭桥。科学突破只有经过工程化、标准化和可靠验证，才可能从实验室概念变成更广泛的技术能力。' }
    ],
    model: '前沿科技的价值不只在提出新原理，更在能否让它穿过工程化门槛，稳定运行。',
    modelFrom: '文脉商声科技档案 · 潘建伟',
    prompt: '以“基础研究如何走向工程应用”为题写一段 240 字议论。',
    sourceIds: ['src-cas'],
    related: ['tech-nan-rendong', 'tech-qian-xuesen']
  },
  {
    id: 'tech-wang-yaping',
    type: 'tech-profile',
    title: '王亚平：太空授课如何把科学带进课堂',
    subtitle: '中国航天员 · 太空教育与女性航天',
    categories: ['tech', 'people', 'current', 'writing'],
    tags: ['王亚平', '航天员', '太空授课', '女性', '科学传播'],
    summary: '王亚平参与神舟十号、神舟十三号任务，并通过太空授课把失重实验呈现给青少年。航天技术的公共价值，也在于让科学成为更多孩子可以想象和参与的未来。',
    cover: { glyph: '讲', accent: '#8b5d7e', soft: '#f4e9f1' },
    readTime: 5,
    facts: [
      '王亚平参加神舟十号和神舟十三号载人飞行任务。',
      '她参与太空授课，通过失重实验向青少年展示物理现象。',
      '太空教育和航天传播需要把专业实验转化为清晰、安全、可理解的教学内容。'
    ],
    sections: [
      { heading: '时代背景', text: '航天工程容易被理解为遥远的国家项目，科学传播则把技术能力转化为公众理解和青年兴趣。' },
      { heading: '关键选择', text: '太空授课不是把复杂内容简单化，而是用可见实验建立问题意识，让科学精神进入更多人的生活。' },
      { heading: '可直接使用的例段', text: '一滴水在太空中不会像地面那样落下，它会以新的形态悬浮、旋转。王亚平的太空课堂把这种“不符合日常经验”的现象带到学生眼前，让抽象物理变得可以提问。科学传播的意义不只是科普知识，更是让青少年知道：探索太空并不只属于遥远的人，它也可以从一次好奇、一道问题和一次实验开始。' }
    ],
    model: '把前沿科学讲给下一代听懂，本身就是在为未来培养能够继续探索的人。',
    modelFrom: '文脉商声科技档案 · 王亚平',
    prompt: '以“科学传播为何也是科技能力的一部分”写一段 220 字议论。',
    sourceIds: ['src-cnsa'],
    related: ['tech-space-station', 'tech-yang-liwei']
  },
  {
    id: 'tech-huawei-harmonyos',
    type: 'tech-profile',
    title: '华为与鸿蒙：操作系统生态为何难在“从零到一”之后',
    subtitle: '中国科技企业 · 操作系统与生态',
    categories: ['tech', 'people', 'ecommerce', 'ai', 'current'],
    tags: ['华为', '鸿蒙', 'HarmonyOS', '操作系统', '生态', '国产科技'],
    summary: '华为在复杂外部环境下推进鸿蒙生态。操作系统的难点不仅是写出系统，更是让开发者和设备愿意共同加入，形成可持续的应用生态。',
    cover: { glyph: '鸿', accent: '#4d6f91', soft: '#e8eff7' },
    readTime: 6,
    facts: [
      '华为于 2019 年发布 HarmonyOS，随后持续推进系统在手机、平板、穿戴与IoT设备上的应用。',
      'OpenHarmony 于 2020 年开源，面向行业与开发者建设开放生态。',
      '操作系统成功依赖系统能力、开发者工具、应用数量、设备覆盖和用户迁移成本共同改善。'
    ],
    sections: [
      { heading: '时代背景', text: '移动操作系统长期由少数生态主导，后来者面对的不只是技术问题，还有应用适配、开发者习惯和用户迁移成本。' },
      { heading: '关键选择', text: '华为不仅推动自有产品升级，也通过开源、开发者工具与多设备协同吸引伙伴。生态不能只靠一家企业完成。' },
      { heading: '可直接使用的例段', text: '操作系统最难的不是发布一个名字，而是让开发者愿意适配、让设备愿意加入、让用户愿意改变习惯。华为与鸿蒙面临的挑战说明，自主创新不能只比较单点参数，还要回答生态如何形成。真正的“从零到一”之后，往往还有更漫长的“从一到众”：技术只有被别人使用、开发和共同建设，才会成为有生命的平台。' }
    ],
    model: '操作系统的成功不只在系统本身，更在它能否让无数开发者和设备愿意共同建设生态。',
    modelFrom: '文脉商声科技档案 · 华为与鸿蒙',
    prompt: '围绕“自主操作系统为何必须同时建设生态”写一段 260 字评论。',
    sourceIds: ['src-huawei-harmonyos', 'src-openharmony'],
    related: ['tech-open-source']
  },
  {
    id: 'tech-space-station',
    type: 'tech-topic',
    title: '中国空间站：一项长期实验平台如何形成',
    subtitle: '中国航天 · 载人航天与空间科学',
    categories: ['tech', 'current', 'writing'],
    tags: ['中国空间站', '天宫', '载人航天', '空间实验', '系统工程'],
    summary: '中国空间站由多个舱段、货运飞船、载人飞船和地面系统共同构成。它的价值不只是一项工程成就，更是为微重力实验、空间生命科学与国际合作提供长期平台。',
    cover: { glyph: '站', accent: '#426f8c', soft: '#e5eff5' },
    readTime: 5,
    facts: [
      '中国空间站采取模块化建设，通过多个舱段在轨对接形成组合体。',
      '空间站需要生命保障、能源、热控、测控和航天员长期驻留系统协同运行。',
      '空间站为微重力物理、生命科学、材料与地球观测等研究提供实验环境。'
    ],
    sections: [
      { heading: '时代背景', text: '太空实验长期受任务时间和返回能力限制，空间站让科研工作从短期飞行转向持续驻留与重复实验。' },
      { heading: '关键选择', text: '模块化建设让不同舱段分步发射、在轨组合，同时保留后续扩展和维护能力。' },
      { heading: '可直接使用的例段', text: '空间站不是一次发射的“大房子”，而是一套需要能源、热控、通信和生命保障持续协同的太空系统。它把航天能力从“能把人送上去”推进到“能让科学长期在那里发生”。评价重大工程，不应只看首次亮相，也要看它能否持续产出知识、形成维护能力，并为未来任务留下接口。' }
    ],
    model: '空间站的真正价值，不只在建成的那一刻，更在未来持续产生科学知识与技术经验的能力。',
    modelFrom: '文脉商声科技档案 · 中国空间站',
    prompt: '从“建设能力”与“长期运营能力”两方面评价空间站。',
    sourceIds: ['src-cnsa'],
    related: ['tech-qi-fafang', 'tech-wang-yaping']
  },
  {
    id: 'tech-long-march',
    type: 'tech-topic',
    title: '长征火箭：可靠性是一次次系统工程的结果',
    subtitle: '中国航天 · 运载火箭',
    categories: ['tech', 'current', 'writing'],
    tags: ['长征火箭', '运载火箭', '可靠性', '航天', '系统工程'],
    summary: '长征系列运载火箭承担多种轨道与深空发射任务。型号不断拓展的背后，是动力、结构、控制、材料和测试体系长期积累的可靠性能力。',
    cover: { glyph: '箭', accent: '#55708f', soft: '#e9eff6' },
    readTime: 5,
    facts: [
      '长征系列运载火箭承担通信、导航、遥感、载人航天与深空探测等发射任务。',
      '火箭发射需要动力、结构、控制、测量和地面系统在极短时间内可靠协同。',
      '型号迭代既追求运载能力，也必须持续完善质量与可靠性管理。'
    ],
    sections: [
      { heading: '时代背景', text: '不同任务对轨道、载荷质量和发射窗口要求不同，单一种火箭无法覆盖全部需求。' },
      { heading: '关键选择', text: '长征系列通过型号谱系与持续迭代满足多种任务，同时把质量追溯和故障复盘嵌入研制过程。' },
      { heading: '可直接使用的例段', text: '一枚火箭的点火只有几秒准备，可靠性却来自此前成千上万次计算、试验与复盘。长征系列的发展说明，航天能力不是某一次成功积累出来的，而是把每次任务中的经验、失误和改进写进下一轮系统。真正的创新既要敢于采用新技术，也要建立让错误不会重复发生的制度记忆。' }
    ],
    model: '火箭升空只需几分钟，托举它的可靠性却来自多年可追溯的工程积累。',
    modelFrom: '文脉商声科技档案 · 长征火箭',
    prompt: '以“可靠性来自制度与复盘”写一段 220 字议论。',
    sourceIds: ['src-cnsa'],
    related: ['tech-qian-xuesen', 'tech-space-station']
  },
  {
    id: 'tech-chang-e',
    type: 'tech-topic',
    title: '嫦娥探月：“绕、落、回”为什么必须分步走',
    subtitle: '中国航天 · 月球探测',
    categories: ['tech', 'current', 'writing'],
    tags: ['嫦娥', '探月工程', '月球探测', '绕落回', '深空探测'],
    summary: '中国探月工程按照“绕、落、回”逐步推进，从环月探测到月面软着陆，再到采样返回。分步策略降低了未知风险，也让每一步成为下一步的基础。',
    cover: { glyph: '月', accent: '#6a668d', soft: '#eeedf6' },
    readTime: 5,
    facts: [
      '中国探月工程采用“绕、落、回”三步走规划。',
      '嫦娥四号于 2019 年实现人类探测器首次月球背面软着陆。',
      '嫦娥五号于 2020 年完成月球采样返回，嫦娥六号于 2024 年完成月球背面采样返回。'
    ],
    sections: [
      { heading: '时代背景', text: '深空探测距离远、通信时延大、着陆与返回风险高，任何一步都涉及全新环境。' },
      { heading: '关键选择', text: '工程没有一开始就追求最复杂目标，而是按轨道、着陆、返回逐步验证，使失败风险可分解、技术能力可积累。' },
      { heading: '可直接使用的例段', text: '“绕、落、回”不是保守的慢，而是面对高未知任务时的分步验证。先学会环绕月球，再解决软着陆，最后实现采样返回，每一次成功都为下一步提供轨道、测控和工程经验。探索精神并不排斥谨慎，越远的目标越需要清晰路径；真正的雄心，不是跳过台阶，而是把每一步走成下一步可靠的基础。' }
    ],
    model: '越宏大的探索目标，越需要把未知拆成可以验证的台阶。',
    modelFrom: '文脉商声科技档案 · 嫦娥探月',
    prompt: '以“分步推进是不是缺乏创新勇气”为反方，写一段反驳式议论。',
    sourceIds: ['src-cnsa'],
    related: ['tech-tianwen', 'tech-long-march']
  },
  {
    id: 'tech-tianwen',
    type: 'tech-topic',
    title: '天问一号：一次任务如何完成“绕、着、巡”',
    subtitle: '中国航天 · 火星探测',
    categories: ['tech', 'current', 'writing'],
    tags: ['天问一号', '祝融号', '火星探测', '深空探测', '系统工程'],
    summary: '天问一号通过一次任务实现火星环绕、着陆与巡视探测，背后是轨道设计、深空通信、热控、自主导航和地面协同的高度集成。',
    cover: { glyph: '火', accent: '#a85843', soft: '#f7e9e4' },
    readTime: 5,
    facts: [
      '天问一号于 2020 年发射，2021 年进入火星轨道并实施着陆与巡视。',
      '“绕、着、巡”涉及环绕器、着陆平台与祝融号火星车。',
      '火星距离远、通信时延大，探测器需要较强自主管理与安全控制能力。'
    ],
    sections: [
      { heading: '时代背景', text: '火星窗口每约两年出现一次，远距离通信和陌生地形使任务组织难度远高于近地轨道。' },
      { heading: '关键选择', text: '一次任务完成三个目标可以节省窗口和时间，却显著提高系统集成与风险控制难度，需要各分系统提前进行接口验证。' },
      { heading: '可直接使用的例段', text: '天问一号的难度不只在“飞得远”，更在到达之后还要环绕、着陆并释放火星车。一项任务同时完成多个目标，意味着任何局部延误都可能影响整体。它展示了系统集成的力量，也提醒我们：效率越高，接口和责任就越要清晰。真正的突破不是把目标喊大，而是让无数小目标在同一时间线上可靠会合。' }
    ],
    model: '深空任务的集成能力，体现在无数系统能否在遥远距离外仍按照同一张时间表可靠工作。',
    modelFrom: '文脉商声科技档案 · 天问一号',
    prompt: '围绕“一次任务多目标”的效率与风险写一段 240 字议论。',
    sourceIds: ['src-cnsa'],
    related: ['tech-chang-e']
  },
  {
    id: 'tech-beidou',
    type: 'tech-topic',
    title: '北斗系统：导航能力如何从天空进入日常生活',
    subtitle: '中国科技 · 卫星导航',
    categories: ['tech', 'current', 'ecommerce', 'writing'],
    tags: ['北斗', '卫星导航', '定位', '授时', '基础设施'],
    summary: '北斗系统从区域服务发展到全球组网，应用进入交通、农业、应急、物流和手机定位等场景。它既是航天工程，也是日常基础设施。',
    cover: { glyph: '北', accent: '#456f99', soft: '#e7eff8' },
    readTime: 5,
    facts: [
      '北斗卫星导航系统采取分步建设，2020 年北斗三号全球卫星导航系统建成开通。',
      '北斗提供定位、导航、授时及短报文通信等服务能力。',
      '导航系统服务交通、农业、应急、测绘与消费电子等多个领域。'
    ],
    sections: [
      { heading: '时代背景', text: '现代社会依赖精确时间和位置，交通调度、电网同步、物流追踪与手机导航都离不开卫星导航基础设施。' },
      { heading: '关键选择', text: '北斗不仅建设卫星，也建设地面监测、终端芯片和应用服务，让系统能力进入真实产业。' },
      { heading: '可直接使用的例段', text: '人们打开地图时看到的是一个箭头，背后却运行着卫星、地面站、芯片和算法共同构成的授时定位系统。北斗从组网走向生活，说明基础设施的价值不在于“高冷”，而在于能否被普通行业稳定使用。科技自立也不是把成果锁在实验室，而是让关键技术进入交通、农业和公共安全，并接受复杂场景的长期检验。' }
    ],
    model: '真正的科技基础设施，不是只在成果发布时出现，而是成为社会每天稳定运行的一部分。',
    modelFrom: '文脉商声科技档案 · 北斗系统',
    prompt: '以“科技基础设施如何进入日常生活”写一段 220 字议论。',
    sourceIds: ['src-cnsa'],
    related: ['tech-sun-jiadong', 'tech-long-march']
  },
  {
    id: 'tech-fendouzhe',
    type: 'tech-topic',
    title: '奋斗者号：万米深海中的材料、压力与生命保障',
    subtitle: '中国科技 · 深海装备',
    categories: ['tech', 'current', 'writing'],
    tags: ['奋斗者号', '深海', '载人潜水器', '材料', '工程'],
    summary: '奋斗者号实现万米级海试，展示了中国在深海材料、结构、通信与载人安全领域的综合能力。深海探索同样是一项高度系统工程。',
    cover: { glyph: '深', accent: '#356e7a', soft: '#e3f0f2' },
    readTime: 5,
    facts: [
      '奋斗者号全海深载人潜水器于 2020 年完成万米级海试。',
      '深海高压环境对载人舱材料、焊接、密封和结构设计提出极高要求。',
      '深海探测依靠声学通信、定位、能源、推进和母船协同。'
    ],
    sections: [
      { heading: '时代背景', text: '深海资源、地质与生命研究都需要能够到达极端环境的装备，而每增加一千米深度，压力、温度与通信困难都会上升。' },
      { heading: '关键选择', text: '团队把材料、结构、生命保障和应急系统整体设计，确保潜水器在极端环境中有稳定可靠的返回能力。' },
      { heading: '可直接使用的例段', text: '在万米海底，普通光线、通信和材料都会遇到全新限制。奋斗者号的意义不只是刷新深度，而是证明中国能够把材料、声学、能源和生命安全系统整合成一个可靠装备。探索极端环境，不能只凭探险精神，还要把每一次“不可能”转化为可测试的数据和结构。勇气让人出发，工程让探索能够安全回来。' }
    ],
    model: '极地、深海和太空探索都需要两样东西：敢于抵达的勇气，以及保证安全返回的系统能力。',
    modelFrom: '文脉商声科技档案 · 奋斗者号',
    prompt: '以“探索勇气与工程安全”写一段 220 字议论。',
    sourceIds: ['src-cas'],
    related: ['tech-huang-xuhua']
  },
  {
    id: 'tech-anthropic-claude',
    type: 'tech-ai',
    title: 'Anthropic 与 Claude：把“有用”和“可靠”一起训练',
    subtitle: '海外 AI · Claude 与安全对齐',
    categories: ['tech', 'ai', 'current', 'writing'],
    tags: ['Claude', 'Anthropic', 'AI安全', '对齐', '大模型'],
    summary: 'Anthropic 推出 Claude 系列大模型，将安全研究、宪法式人工智能和可控性作为产品能力的一部分。前沿模型竞争不仅是参数规模，也包括谁能让系统更可靠、更可解释。',
    cover: { glyph: 'C', accent: '#8b684a', soft: '#f5ece3' },
    readTime: 5,
    facts: [
      'Anthropic 成立于 2021 年，专注于大模型与人工智能安全研究。',
      'Claude 是 Anthropic 推出的大模型系列，强调对话、写作、编程与分析等能力。',
      '宪法式人工智能等方法尝试通过原则与反馈减少有害输出并提升行为一致性。'
    ],
    sections: [
      { heading: '时代背景', text: '大模型进入写作、编程和知识工作后，帮助用户完成任务与防止误导、滥用之间的平衡越来越重要。' },
      { heading: '关键选择', text: 'Anthropic 把安全研究与企业级产品同时推进，试图让可靠性不只是出事后的过滤，而进入训练和产品规则。' },
      { heading: '可直接使用的例段', text: 'Claude 的竞争重点不只是“回答得多流畅”，还包括回答能否遵守边界、承认不确定并拒绝危险请求。这说明人工智能进入第二阶段竞争后，能力与治理不再是两张互不相关的成绩单。一个模型越能替人写、查、算和决定，越需要清楚说明它可能错在哪里、由谁复核。可靠的人工智能，不是永远自信，而是知道何时应当停下来。' }
    ],
    model: '人工智能的可信度不取决于它是否总显得自信，而取决于它能否承认边界并接受人类监督。',
    modelFrom: '文脉商声科技档案 · Anthropic 与 Claude',
    prompt: '围绕“AI 能力与可靠性哪个更重要”写一段让步反驳。',
    sourceIds: ['src-anthropic-claude'],
    related: ['tech-openai-codex']
  },
  {
    id: 'tech-openai-codex',
    type: 'tech-ai',
    title: 'OpenAI Codex：从代码补全走向编程智能体',
    subtitle: '海外 AI · Codex 与编程协作',
    categories: ['tech', 'ai', 'current', 'writing', 'ecommerce'],
    tags: ['Codex', 'OpenAI', '编程', '智能体', '人机协作'],
    summary: 'Codex 最初以代码生成模型进入开发者工具，随后编程辅助逐渐从补全代码发展为能理解任务、修改文件并接受测试的协作智能体。',
    cover: { glyph: 'X', accent: '#3f7269', soft: '#e5f1ee' },
    readTime: 5,
    facts: [
      'OpenAI 在 2021 年提出 Codex 代码模型，并推动编程辅助工具发展。',
      'Codex 相关能力逐渐从函数补全扩展到代码解释、重构、测试和任务执行。',
      '编程智能体仍需要开发者提供目标、约束、测试和最终审查。'
    ],
    sections: [
      { heading: '时代背景', text: '软件开发包含大量结构重复但逻辑严谨的工作，代码模型可以加速样板代码和学习陌生项目，却容易生成看似合理却无法运行的方案。' },
      { heading: '关键选择', text: 'Codex 的价值方向从“替人敲代码”走向“理解任务并接受测试”，但权限、依赖和结果责任仍必须由开发者控制。' },
      { heading: '可直接使用的例段', text: 'Codex 可以帮助程序员阅读旧项目、生成测试和修改重复代码，但一段代码能否使用，最终仍要经过编译、测试和安全审查。编程智能体越强，人越需要明确任务、控制权限并理解结果。未来的竞争不是“谁完全不用写代码”，而是谁能把人的判断与机器的执行速度组成更可靠的协作流程。' }
    ],
    model: '编程智能体可以加速写代码，却不能替代对需求、安全和最终结果负责的人。',
    modelFrom: '文脉商声科技档案 · OpenAI Codex',
    prompt: '围绕“AI 编程助手会取代程序员还是改变程序员”写一段 220 字议论。',
    sourceIds: ['src-openai-codex'],
    related: ['tech-chatgpt']
  },
  {
    id: 'tech-chatgpt',
    type: 'tech-ai',
    title: 'ChatGPT：生成式 AI 如何进入普通人的工作与学习',
    subtitle: '海外 AI · 对话式生成模型',
    categories: ['tech', 'ai', 'current', 'writing'],
    tags: ['ChatGPT', 'OpenAI', '生成式AI', '对话', '教育'],
    summary: 'ChatGPT 于 2022 年底发布，以自然语言对话降低生成式 AI 使用门槛。它改变写作、学习和信息处理方式，也把事实核验、版权与学术诚信推到前台。',
    cover: { glyph: 'G', accent: '#4d746b', soft: '#e6f1ee' },
    readTime: 5,
    facts: [
      'OpenAI 于 2022 年 11 月发布 ChatGPT。',
      'ChatGPT 通过对话界面提供写作、解释、总结和编程辅助等能力。',
      '生成内容可能出现事实错误、来源缺失与偏见，需要用户核验。'
    ],
    sections: [
      { heading: '时代背景', text: '生成式模型降低了人与机器交互门槛，普通用户不必掌握专业指令，也能用自然语言要求系统完成任务。' },
      { heading: '关键选择', text: '如何在学习中使用 AI，决定它是替代思考的捷径还是帮助提问、比较与修改的工具。' },
      { heading: '可直接使用的例段', text: 'ChatGPT 让每个人都能快速得到一份答案，但答案的诞生不等于理解的完成。学生可以用它寻找思路、提出反方观点和检查表达，也必须保留原始阅读、事实核验与最终判断。技术把答案推到眼前，教育真正要追问的是：依据是什么，是否准确，代价由谁承担。工具越方便，独立判断越不能缺席。' }
    ],
    model: '当答案越来越容易获得，提出好问题、核验依据并承担判断责任就更显珍贵。',
    modelFrom: '文脉商声科技档案 · ChatGPT',
    prompt: '以“AI 让学习更容易还是更危险”为题写一段 240 字议论。',
    sourceIds: ['src-openai-chatgpt'],
    related: ['tech-openai-codex']
  },
  {
    id: 'tech-spacex-starship',
    type: 'tech-ai',
    title: '星舰 Starship：可重复使用火箭为什么难',
    subtitle: '海外航天 · SpaceX 与重型运载',
    categories: ['tech', 'current', 'writing'],
    tags: ['星舰', 'Starship', 'SpaceX', '可重复使用', '重型火箭'],
    summary: '星舰由超级重型助推器与上级飞船组成，目标是形成大运力、可重复使用的太空运输系统。它的技术难点包括发动机集群、热防护、快速复用和发射回收。',
    cover: { glyph: '星', accent: '#56658c', soft: '#e9edf4' },
    readTime: 5,
    facts: [
      'SpaceX 推进 Starship 与 Super Heavy 重型运载系统研制。',
      '星舰采用多台发动机并联、不锈钢结构和热防护等设计。',
      '2023 年以来系统进行多次综合飞行试验，迭代验证结构、控制和回收能力。'
    ],
    sections: [
      { heading: '时代背景', text: '传统火箭往往一次性使用，发射成本高。若重型火箭能高频复用，大规模卫星部署与深空运输的经济性可能改变。' },
      { heading: '关键选择', text: 'SpaceX 通过原型试验快速暴露问题，再用每次失败改进设计。高频试验提高学习速度，也带来安全和环境争议。' },
      { heading: '可直接使用的例段', text: '星舰追求的不是把火箭造得更复杂，而是让巨大运载器能够像运输工具一样反复使用。每台发动机、每块隔热瓦和控制算法都必须经受真实飞行检验。快速迭代可以提高学习速度，但试验场、公众安全和环境监管不能被一句“创新”忽略。探索未来的能力，既包括敢于试错，也包括为试错建立透明边界。' }
    ],
    model: '可重复使用火箭竞争的不只是推力，更是每次试验、失败和改进之间的学习效率。',
    modelFrom: '文脉商声科技档案 · Starship',
    prompt: '围绕“快速迭代与安全边界”写一段 240 字时评。',
    sourceIds: ['src-spacex-starship'],
    related: ['tech-elon-musk']
  },
  {
    id: 'tech-elon-musk',
    type: 'tech-ai',
    title: '马斯克：多公司创业者如何分配注意力与风险',
    subtitle: '海外科技人物 · 新能源、航天与社交平台',
    categories: ['tech', 'people', 'current', 'writing'],
    tags: ['马斯克', 'Elon Musk', 'SpaceX', 'Tesla', '创业'],
    summary: '马斯克同时经营或推动 Tesla、SpaceX 等企业，其优势是跨领域工程推进能力，争议则来自高承诺、强个人影响力和多组织管理风险。',
    cover: { glyph: 'M', accent: '#526a91', soft: '#e8eef6' },
    readTime: 5,
    facts: [
      '马斯克是 Tesla、SpaceX 等企业的重要领导者。',
      'SpaceX 推动可重复使用火箭与 Starship 项目，Tesla 推动电动汽车规模化。',
      '多公司同时推进需要大量资金、工程人才与注意力分配，并伴随高波动风险。'
    ],
    sections: [
      { heading: '时代背景', text: '新能源、航天和人工智能成为全球科技竞争焦点，企业家个人影响力也能直接影响资本市场与公众注意力。' },
      { heading: '关键选择', text: '马斯克擅长用宏大目标吸引人才与资本，但高承诺也提高兑现压力，个人表达常常与企业声誉绑定。' },
      { heading: '可直接使用的例段', text: '马斯克最鲜明的特点不是只创办了一家公司，而是同时把电动汽车、可重复火箭和卫星网络推向规模应用。这种跨领域推进能力可以加速技术变革，也把资金、管理和安全风险集中到同一组组织。评价科技企业家，不能只看宏伟愿景，还要看承诺是否兑现、风险由谁承担、个人影响力是否受到治理约束。' }
    ],
    model: '个人愿景可以点燃组织，但技术与治理决定这种热情最终会成为基础设施，还是新的风险源。',
    modelFrom: '文脉商声科技档案 · 马斯克',
    prompt: '以“科技企业家的个人影响力是资产还是风险”写一段 240 字评论。',
    sourceIds: ['src-spacex-starship', 'src-tesla-about'],
    related: ['tech-spacex-starship', 'tech-bill-gates']
  },
  {
    id: 'tech-bill-gates',
    type: 'tech-ai',
    title: '比尔·盖茨：从软件普及到慈善与公共健康',
    subtitle: '海外科技人物 · 微软与盖茨基金会',
    categories: ['tech', 'people', 'ai', 'current', 'writing'],
    tags: ['比尔·盖茨', 'Microsoft', 'Windows', '慈善', '公共健康'],
    summary: '比尔·盖茨参与创办微软，推动个人计算机软件普及；后期通过盖茨基金会投入公共健康与发展议题。其经历可用于讨论技术普及、财富责任与全球不平等。',
    cover: { glyph: 'B', accent: '#4d7187', soft: '#e7f0f4' },
    readTime: 5,
    facts: [
      '比尔·盖茨与保罗·艾伦于 1975 年创办微软。',
      '微软推动 Windows、Office 等软件成为个人计算机的重要工具。',
      '比尔及梅琳达·盖茨基金会长期关注全球健康、教育与贫困问题。'
    ],
    sections: [
      { heading: '时代背景', text: '个人计算机从专业设备走向普通家庭与办公室，软件生态和标准化操作界面迅速普及。' },
      { heading: '关键选择', text: '比尔·盖茨从技术创业者转向软件平台领导者，后期又把大量财富投入公共健康和数据驱动的慈善项目。' },
      { heading: '可直接使用的例段', text: '软件让个人计算机从专业工具变成普通人的工作平台，而公共健康又把技术视角带到疫苗、疾病数据和基础医疗。比尔·盖茨的经历说明，科技企业家的影响可以超越产品周期，延伸到教育、健康与全球不平等。但慈善不能自动替代公共制度，技术也不能单独解决结构问题；评价财富责任，仍要看透明、效率和长期结果。' }
    ],
    model: '技术改变工具，公共责任决定这种改变能否惠及更多尚未进入技术中心的人。',
    modelFrom: '文脉商声科技档案 · 比尔·盖茨',
    prompt: '以“科技企业家如何承担公共责任”为题写一段 240 字议论。',
    sourceIds: ['src-gates-foundation'],
    related: ['tech-open-source']
  },
  {
    id: 'tech-demis-hassabis',
    type: 'tech-ai',
    title: '德米斯·哈萨比斯与 AlphaFold：AI 为什么能帮助科学发现',
    subtitle: '海外 AI · DeepMind 与蛋白质结构',
    categories: ['tech', 'ai', 'people', 'current', 'writing'],
    tags: ['Demis Hassabis', 'DeepMind', 'AlphaFold', 'AI科学', '诺贝尔化学奖'],
    summary: 'DeepMind 的 AlphaFold 在蛋白质三维结构预测上取得突破，降低生命科学研究成本。哈萨比斯的经历展示了人工智能如何从游戏和算法研究进入基础科学。',
    cover: { glyph: 'A', accent: '#48756f', soft: '#e5f2ee' },
    readTime: 5,
    facts: [
      '德米斯·哈萨比斯共同创办 DeepMind，推进强化学习与人工智能研究。',
      'AlphaFold 对蛋白质结构预测产生重要影响，并向科研人员开放部分结构预测资源。',
      '哈萨比斯因蛋白质结构预测相关工作获得 2024 年诺贝尔化学奖。'
    ],
    sections: [
      { heading: '时代背景', text: '蛋白质结构预测曾长期依赖昂贵实验，模型有望帮助药物研发与基础生物学研究。' },
      { heading: '关键选择', text: 'DeepMind 把通用算法能力与生物实验数据结合，并通过开放部分预测结果扩大科研使用范围。' },
      { heading: '可直接使用的例段', text: 'AlphaFold 的意义不是 AI 替代科学家，而是让科学家把更多时间用于问题设计和实验验证。模型可以快速预测结构，却仍需生命科学团队判断结果、解释机制并开展实验。人工智能进入科学，最重要的变化可能是改变研究分工：机器负责搜索和计算，人负责提出真正重要的问题，并对答案承担责任。' }
    ],
    model: 'AI 最有价值的科学角色，不是替科学家宣布结论，而是缩短从问题到可验证假设的距离。',
    modelFrom: '文脉商声科技档案 · AlphaFold',
    prompt: '围绕“AI 与科学家的关系是替代还是协作”写一段 240 字议论。',
    sourceIds: ['src-hassabis-nobel'],
    related: ['tech-hinton']
  },
  {
    id: 'tech-hinton',
    type: 'tech-ai',
    title: '杰弗里·辛顿：推动深度学习，也公开警告 AI 风险',
    subtitle: '海外 AI · 深度学习与风险治理',
    categories: ['tech', 'ai', 'people', 'current', 'writing'],
    tags: ['辛顿', 'Geoffrey Hinton', '深度学习', '人工智能', 'AI风险'],
    summary: '辛顿长期推动神经网络与深度学习研究，后来公开表达对人工智能风险、滥用和人类控制的担忧。科学与技术贡献者同时成为风险提醒者，形成复杂张力。',
    cover: { glyph: 'H', accent: '#685b8a', soft: '#eeeaf5' },
    readTime: 5,
    facts: [
      '杰弗里·辛顿是神经网络与深度学习领域的重要研究者。',
      '他与其他深度学习研究者共同获得 2018 年图灵奖，并因相关贡献获得 2024 年诺贝尔物理学奖。',
      '近年来，他多次公开提醒人工智能可能带来的控制、滥用与社会风险。'
    ],
    sections: [
      { heading: '时代背景', text: '神经网络研究曾长期不被主流重视，数据和算力提升后才进入快速发展阶段。' },
      { heading: '关键选择', text: '辛顿既推动技术边界，也在生成式 AI 快速扩散后公开讨论风险。承认自己参与创造的技术可能有危险，比单纯欢呼或否定都更复杂。' },
      { heading: '可直接使用的例段', text: '同一位科学家可以既推动深度学习突破，又对技术后果保持警惕。辛顿的提醒说明，科研责任不应在论文发表时结束。工具越强大，研究者越需要参与公共讨论，解释能力的边界和可能风险。科学精神包括探索未知，也包括在成果离开实验室后，继续追问它能怎样被使用、由谁控制、失败会造成什么后果。' }
    ],
    model: '对技术风险保持警惕，并不是否定创新，而是让创新者不把责任停在实验室门口。',
    modelFrom: '文脉商声科技档案 · 杰弗里·辛顿',
    prompt: '围绕“技术创造者是否需要讨论技术风险”写一段 220 字议论。',
    sourceIds: ['src-hinton-nobel', 'src-deep-learning-nature'],
    related: ['tech-demis-hassabis', 'tech-anthropic-claude']
  },
  {
    id: 'tech-open-source',
    type: 'tech-topic',
    title: '林纳斯与开源：Linux、Git如何让陌生人协作',
    subtitle: '海外科技 · 开源协作',
    categories: ['tech', 'ai', 'people', 'current', 'writing'],
    tags: ['林纳斯', 'Linux', 'Git', '开源', '协作'],
    summary: '林纳斯·托瓦兹发起 Linux 内核，并创建 Git 版本控制系统。开源协作通过许可协议、版本管理、代码审查和分布式贡献，让大量陌生人共同建设复杂软件。',
    cover: { glyph: 'O', accent: '#766044', soft: '#f3ece1' },
    readTime: 5,
    facts: [
      '林纳斯·托瓦兹于 1991 年开始发布 Linux 内核早期版本。',
      'Linux 采用开放协作方式发展，成为服务器、云计算与嵌入式系统的重要基础。',
      'Git 由托瓦兹于 2005 年创建，用于分布式版本控制和复杂项目协作。'
    ],
    sections: [
      { heading: '时代背景', text: '大型软件需要成千上万处修改，传统集中管理容易产生冲突，开放协作需要能追踪每次变化和责任的工具。' },
      { heading: '关键选择', text: '开源不是把代码公开后任其散乱，而是通过许可证、维护者、审查和版本记录建立秩序。' },
      { heading: '可直接使用的例段', text: 'Linux 的特别之处，不是一个人写完了庞大系统，而是建立了让世界各地的陌生人可以持续提交、审查与修正的协作规则。Git 又把复杂修改整理成可追踪的历史。开源精神并非“免费拿走”，而是公开、署名、改进和回馈。它说明真正强大的协作，不靠所有人认识，而靠共同遵守透明规则。' }
    ],
    model: '开源的力量不在代码可以被复制，而在陌生人能依靠透明规则共同改进复杂系统。',
    modelFrom: '文脉商声科技档案 · 林纳斯与开源',
    prompt: '以“开源是免费还是协作制度”为题写一段 220 字议论。',
    sourceIds: ['src-linux-foundation'],
    related: ['tech-huawei-harmonyos']
  }
];

/*
 * 文脉商声 · 科技公司与企业人物档案
 * 聚焦公司发展阶段、商业模式、技术路线、社会责任与写作角度。
 */
window.COMPANY_MATERIALS = [
  {
    id: 'company-huawei',
    type: 'company-profile',
    title: '华为：通信设备、终端与研发体系如何协同',
    subtitle: '中国科技企业 · 通信与终端',
    categories: ['tech', 'people', 'ecommerce', 'current'],
    tags: ['华为', '通信', '研发', '终端', '企业'],
    summary: '华为从通信设备业务扩展到终端、云计算与数字能源，其长期研发、全球化经营和组织管理体系是理解中国科技企业的重要样本。',
    cover: { glyph: '华', accent: '#486f91', soft: '#e7eff6' },
    readTime: 5,
    facts: ['华为成立于 1987 年，长期服务通信运营商与企业客户。', '业务覆盖运营商网络、企业业务、终端和云计算等领域。', '公司长期保持较高研发投入，并建立全球化研发与市场体系。'],
    sections: [
      { heading: '发展阶段', text: '华为从代理与通信设备起步，逐步转向自主研发，并把技术能力扩展到消费者终端和企业数字化。' },
      { heading: '关键矛盾', text: '规模扩张与核心技术依赖之间存在张力；全球化经营也必须同时处理合规、供应安全与本地化责任。' },
      { heading: '可直接使用的例段', text: '华为的发展提醒我们，科技企业不能只满足于把产品销售出去，还要回答核心技术、组织能力和长期研发由谁掌握。终端业务让品牌走近消费者，通信设备则体现长期工程积累。两种能力相互支撑，说明企业真正的竞争力往往来自看不见的底层体系。' }
    ],
    model: '科技企业的规模可以来自市场，长期位置却必须由底层能力和责任体系支撑。',
    modelFrom: '文脉商声企业档案 · 华为',
    prompt: '从研发、全球化与供应安全三个角度写一段 240 字评论。',
    sourceIds: ['src-tech-companies', 'src-huawei-history'],
    related: ['tech-huawei-harmonyos']
  },
  {
    id: 'company-tencent',
    type: 'company-profile',
    title: '腾讯：社交平台如何连接内容、服务与产业互联网',
    subtitle: '中国互联网企业 · 社交与产业数字化',
    categories: ['tech', 'ecommerce', 'current', 'writing'],
    tags: ['腾讯', '微信', '社交平台', '游戏', '产业互联网'],
    summary: '腾讯以即时通信和社交平台建立用户连接，并扩展至内容、游戏、金融科技与企业服务。“连接”既是产品逻辑，也带来平台治理责任。',
    cover: { glyph: '腾', accent: '#486f9b', soft: '#e8eff8' },
    readTime: 5,
    facts: ['腾讯成立于 1998 年，早期以即时通信产品进入互联网市场。', '微信于 2011 年推出，逐步成为社交、内容与小程序服务的综合平台。', '腾讯业务涵盖社交、游戏、广告、金融科技与企业服务。'],
    sections: [
      { heading: '平台逻辑', text: '社交产品通过用户关系形成网络效应，再连接内容、支付和小程序服务。连接越丰富，规则与隐私责任越复杂。' },
      { heading: '关键矛盾', text: '平台既需要开放生态，也要治理内容、保护未成年人并避免流量过度集中；商业效率不能替代公共规则。' },
      { heading: '可直接使用的例段', text: '腾讯的核心能力不是单独某一款产品，而是把人与信息、服务连接起来。微信从聊天工具扩展为小程序和支付入口后，它已经成为数字公共空间的一部分。平台越接近基础设施，越不能只回答“怎样增加使用时长”，还要回答隐私、未成年人保护和公平规则由谁负责。' }
    ],
    model: '连接创造价值，但真正成熟的平台必须为连接建立规则与边界。',
    modelFrom: '文脉商声企业档案 · 腾讯',
    prompt: '以“社交平台的便利与责任”为题写一段 220 字议论。',
    sourceIds: ['src-tech-companies'],
    related: ['company-alibaba', 'company-meta']
  },
  {
    id: 'company-alibaba',
    type: 'company-profile',
    title: '阿里巴巴：从电商平台到支付、物流与云计算',
    subtitle: '中国互联网企业 · 电商与数字基础设施',
    categories: ['tech', 'ecommerce', 'current', 'writing'],
    tags: ['阿里巴巴', '淘宝', '支付宝', '云计算', '平台'],
    summary: '阿里巴巴以电商连接买卖双方，并逐步进入支付、物流、云服务与本地生活。平台型企业的成长伴随交易规则、数据责任与公平竞争问题。',
    cover: { glyph: '阿', accent: '#b45a3e', soft: '#f8e9e3' },
    readTime: 5,
    facts: ['阿里巴巴成立于 1999 年，早期服务中小企业交易。', '淘宝于 2003 年上线，支付宝于 2004 年独立发展。', '阿里云等业务把平台技术能力扩展到企业数字化基础设施。'],
    sections: [
      { heading: '平台形成', text: '平台先解决商品信息，再通过支付担保、评价和物流改善完成交易闭环。' },
      { heading: '治理挑战', text: '规模扩大后，流量分配、商家费用、数据使用与公平竞争成为不可回避的公共议题。' },
      { heading: '可直接使用的例段', text: '电商平台的价值不只是把商品放到网上，而是降低陌生人交易的成本。支付宝、评价和物流让买卖双方更愿意成交，也让平台掌握更多规则权力。能力越大，责任越重：流量如何分配、商家能否申诉、消费者数据怎样使用，不能只由商业效率决定。' }
    ],
    model: '平台连接交易，也制定交易规则；规则是否透明，决定它能否获得长期信任。',
    modelFrom: '文脉商声企业档案 · 阿里巴巴',
    prompt: '围绕“平台企业的规则责任”写一段 240 字评论。',
    sourceIds: ['src-tech-companies', 'src-alibaba-history'],
    related: ['period-ma-yun-platform']
  },
  {
    id: 'company-bytedance',
    type: 'company-profile',
    title: '字节跳动：算法分发、内容平台与全球化治理',
    subtitle: '中国互联网企业 · 内容与推荐系统',
    categories: ['tech', 'ai', 'current', 'writing'],
    tags: ['字节跳动', '抖音', 'TikTok', '算法', '内容平台'],
    summary: '字节跳动通过推荐算法连接内容与用户，产品覆盖资讯、短视频、教育与办公协作。算法效率与内容治理、数据安全和未成年人保护始终同时存在。',
    cover: { glyph: '字', accent: '#3f7181', soft: '#e4f0f3' },
    readTime: 5,
    facts: ['字节跳动成立于 2012 年，今日头条等产品以算法推荐分发信息。', '抖音与 TikTok 把推荐机制扩展到短视频领域。', '全球化平台需要面对不同国家的数据、内容与未成年人监管。'],
    sections: [
      { heading: '技术机制', text: '推荐系统通过用户行为和内容特征不断匹配信息，提高分发效率，也会影响什么内容被更多人看见。' },
      { heading: '责任边界', text: '平台不能只以用户停留时长评价成功，还要治理低质、成瘾、虚假和情绪化内容。' },
      { heading: '可直接使用的例段', text: '推荐算法让每个人拥有不同的信息流，它提高了匹配效率，也悄悄塑造我们的注意力。字节跳动的产品说明，技术平台必须承担内容分发者的责任：为什么这条内容被推荐，用户能否关闭个性化，未成年人如何受到保护。算法没有价值观，但设计算法的人必须有。' }
    ],
    model: '平台决定什么被看见，就同时承担了注意力分配带来的公共责任。',
    modelFrom: '文脉商声企业档案 · 字节跳动',
    prompt: '以“算法推荐的效率与责任”写一段 220 字议论。',
    sourceIds: ['src-tech-companies', 'src-bytedance-history'],
    related: ['period-zhang-yiming-algorithm']
  },
  {
    id: 'company-byd',
    type: 'company-profile',
    title: '比亚迪：电池、汽车与垂直整合制造',
    subtitle: '中国制造企业 · 新能源汽车',
    categories: ['tech', 'ecommerce', 'current', 'writing'],
    tags: ['比亚迪', '新能源汽车', '电池', '制造', '垂直整合'],
    summary: '比亚迪从电池制造进入汽车产业，形成电池、电机、电控和整车协同的制造体系。垂直整合提高协同效率，也要求企业同时管理多个复杂环节。',
    cover: { glyph: '迪', accent: '#3f7568', soft: '#e5f2ed' },
    readTime: 5,
    facts: ['比亚迪早期以二次充电电池业务起家。', '公司后来进入汽车制造，并发展电池、电机、电控等新能源汽车技术。', '垂直整合让多个关键环节能够协同，也增加组织管理复杂度。'],
    sections: [
      { heading: '制造路径', text: '在关键零部件外部供应不稳定时，企业通过自研与自制提升协同能力，但必须承受更重的资本与管理投入。' },
      { heading: '产业意义', text: '新能源汽车竞争不只比较车型，还比较电池成本、供应链、充电基础设施和售后体系。' },
      { heading: '可直接使用的例段', text: '比亚迪的竞争力来自多个环节共同配合：电池技术影响整车成本，制造能力影响交付速度，供应链又决定品质和规模。垂直整合不是把所有事情都揽在自己手里，而是在关键节点建立可控能力。制造业创新很少是单一奇招，它更像一张长期协作网，任何环节失衡都会影响最终产品。' }
    ],
    model: '制造创新的优势，不只在单项技术领先，更在多环节能否稳定协同。',
    modelFrom: '文脉商声企业档案 · 比亚迪',
    prompt: '围绕“垂直整合的优势与代价”写一段 220 字议论。',
    sourceIds: ['src-tech-companies'],
    related: ['company-catl']
  },
  {
    id: 'company-catl',
    type: 'company-profile',
    title: '宁德时代：动力电池竞争与全球供应链',
    subtitle: '中国科技企业 · 新能源电池',
    categories: ['tech', 'ecommerce', 'current', 'writing'],
    tags: ['宁德时代', '动力电池', '新能源', '供应链', '储能'],
    summary: '宁德时代聚焦动力电池与储能系统，连接材料、电芯、电池包、车企和能源系统。电池产业的竞争涉及技术迭代、材料成本、安全与回收责任。',
    cover: { glyph: '宁', accent: '#4e6d8f', soft: '#e8eff6' },
    readTime: 5,
    facts: ['宁德时代专注于动力电池与储能电池系统。', '电池性能受到材料体系、制造工艺、安全管理和温度控制共同影响。', '新能源汽车与储能产业增长，也带来关键矿产、供应链和电池回收问题。'],
    sections: [
      { heading: '产业位置', text: '电池企业处在材料、汽车与能源系统之间，既要满足车企成本和性能要求，也要承担安全与全生命周期责任。' },
      { heading: '长期挑战', text: '技术迭代速度快，产能扩张必须与需求、回收体系和环境成本匹配。' },
      { heading: '可直接使用的例段', text: '一块动力电池连接着矿产、材料、制造、汽车、充电和回收等多个环节。宁德时代面对的竞争不只是提高能量密度，也包括安全、成本与回收责任。新能源产业的“绿色”不能只看使用阶段，还要计算资源开采和生产过程。真正的技术进步，应当让整个生命周期都更可持续。' }
    ],
    model: '新能源产业的竞争力，要由性能、成本、安全和全生命周期责任共同定义。',
    modelFrom: '文脉商声企业档案 · 宁德时代',
    prompt: '以“新能源也要计算全生命周期成本”写一段 220 字议论。',
    sourceIds: ['src-tech-companies'],
    related: ['company-byd']
  },
  {
    id: 'company-dji',
    type: 'company-profile',
    title: '大疆创新：无人机、影像系统与全球市场',
    subtitle: '中国科技企业 · 智能硬件与机器人',
    categories: ['tech', 'ecommerce', 'current', 'writing'],
    tags: ['大疆', '无人机', '影像', '机器人', '科技公司'],
    summary: '大疆把飞控、云台、相机和软件整合为易用无人机系统，拓展航拍、农业与行业应用。产品创新的同时，也涉及空域安全、隐私和使用规则。',
    cover: { glyph: '疆', accent: '#526c86', soft: '#e9eff5' },
    readTime: 5,
    facts: ['大疆创新成立于 2006 年，长期专注无人机与影像系统。', '消费级航拍产品把复杂飞控、云台与图传技术整合到易用设备中。', '无人机应用扩展到农业、测绘、巡检等领域，也带来空域与隐私问题。'],
    sections: [
      { heading: '产品突破', text: '大疆的优势在于把复杂技术转成可操作产品，让普通用户也能完成稳定拍摄。' },
      { heading: '公共边界', text: '无人机越普及，空域管理、隐私保护、数据安全和飞行责任越不能只靠用户自觉。' },
      { heading: '可直接使用的例段', text: '大疆把飞控、相机和云台结合，让原本需要专业团队完成的任务变成普通人也能操作的设备。这是典型的系统整合创新。但它也说明，技术越容易使用，公共规则越要跟上：哪里可以飞、能拍什么、数据如何保存，都需要清晰边界。好产品不仅要有能力，也要帮助用户以负责任的方式使用能力。' }
    ],
    model: '优秀硬件创新既要降低使用门槛，也要明确技术进入公共空间后的边界。',
    modelFrom: '文脉商声企业档案 · 大疆创新',
    prompt: '以“技术易用性与公共规则”为题写一段 220 字议论。',
    sourceIds: ['src-tech-companies'],
    related: ['tech-low-altitude']
  },
  {
    id: 'company-iflytek',
    type: 'company-profile',
    title: '科大讯飞：语音识别如何进入教育与医疗场景',
    subtitle: '中国 AI 企业 · 语音与行业人工智能',
    categories: ['tech', 'ai', 'current', 'writing'],
    tags: ['科大讯飞', '语音识别', '人工智能', '教育', '医疗'],
    summary: '科大讯飞长期从事智能语音与人工智能研究，并把技术应用于教育、医疗、办公和公共服务。行业 AI 的关键不是单点识别率，而是准确性、责任与数据边界。',
    cover: { glyph: '讯', accent: '#476f91', soft: '#e7eff7' },
    readTime: 5,
    facts: ['科大讯飞专注于智能语音、自然语言理解和人工智能应用。', '语音技术应用于会议记录、教育评测、医疗辅助和智能终端等场景。', '行业应用需要处理方言、噪音、专业术语、隐私和责任边界。'],
    sections: [
      { heading: '应用逻辑', text: '语音识别从技术指标走向行业，需要理解真实环境中的方言、噪声、专业知识和使用者能力差异。' },
      { heading: '责任边界', text: '医疗与教育结果影响真实的人，AI 输出只能辅助，必须有专业人员复核与申诉渠道。' },
      { heading: '可直接使用的例段', text: '一段会议录音转成文字并不等于问题已经解决。科大讯飞的技术进入医疗、教育和办公场景后，必须回答识别错误谁负责、数据怎样保护、医生和教师能否复核。人工智能在行业里真正有用的标志，不是演示时多准确，而是能否在复杂现实中承认限制，并成为专业人员可靠的助手。' }
    ],
    model: '行业人工智能的关键，不是替代专业判断，而是在明确边界内提升效率与准确性。',
    modelFrom: '文脉商声企业档案 · 科大讯飞',
    prompt: '以“AI 进入行业场景后的责任”写一段 220 字议论。',
    sourceIds: ['src-tech-companies'],
    related: ['tech-chatgpt']
  },
  {
    id: 'company-smic',
    type: 'company-profile',
    title: '中芯国际：晶圆制造与半导体产业分工',
    subtitle: '中国科技企业 · 集成电路制造',
    categories: ['tech', 'current', 'writing'],
    tags: ['中芯国际', '半导体', '芯片', '晶圆代工', '制造'],
    summary: '半导体产业链高度分工，中芯国际处于晶圆制造环节。芯片制造需要长期设备、材料、工艺与人才积累，不能只看单一制程节点。',
    cover: { glyph: '芯', accent: '#5b648b', soft: '#e9ebf5' },
    readTime: 5,
    facts: ['中芯国际长期从事集成电路晶圆代工业务。', '芯片制造依赖光刻、刻蚀、薄膜、检测等复杂工艺及高纯度材料。', '半导体产业链高度全球化，设备、材料、设计与制造相互依赖。'],
    sections: [
      { heading: '产业位置', text: '设计公司画出电路，晶圆厂负责把设计转成可靠芯片。制造环节需要长期良率积累和持续设备维护。' },
      { heading: '竞争特点', text: '制程节点不是唯一指标，特色工艺、稳定性、产能和客户协同同样重要。' },
      { heading: '可直接使用的例段', text: '一枚芯片从设计到量产，要穿过材料、设备、工艺、封装与测试多个环节。中芯国际所处的晶圆制造环节，难点不是一次做出样品，而是让成千上万片产品保持稳定良率。科技自立不能只谈论最先进的数字，也要建设每一个看似普通却难以替代的基础环节。' }
    ],
    model: '产业链的强度不由最亮眼的节点决定，而常由最薄弱、最难替代的环节决定。',
    modelFrom: '文脉商声企业档案 · 中芯国际',
    prompt: '围绕“半导体制造为何需要长期积累”写一段 220 字议论。',
    sourceIds: ['src-tech-companies'],
    related: ['tech-pan-jianwei']
  },
  {
    id: 'company-unitree',
    type: 'company-profile',
    title: '宇树科技：机器人为什么要先学会稳定运动',
    subtitle: '中国科技企业 · 机器人与具身智能',
    categories: ['tech', 'ai', 'current', 'writing'],
    tags: ['宇树科技', '机器人', '四足机器人', '人形机器人', '具身智能'],
    summary: '宇树科技以四足和人形机器人产品进入公众视野。机器人从演示走向应用，必须解决运动稳定、成本、安全、任务理解与人机协作问题。',
    cover: { glyph: '机', accent: '#536f90', soft: '#e8eff6' },
    readTime: 5,
    facts: ['宇树科技研发四足机器人与通用人形机器人。', '机器人运动依赖电机、关节、传感器、控制算法与结构设计协同。', '具身智能尝试让机器人在真实物理环境中感知、决策和执行任务。'],
    sections: [
      { heading: '技术难点', text: '机器人跑跳演示容易吸引关注，但在真实环境中稳定行走、避障和完成任务更难。' },
      { heading: '应用边界', text: '成本、安全、续航和人机协同比单一动作难度更能决定机器人能否进入产业与家庭。' },
      { heading: '可直接使用的例段', text: '机器人后空翻看起来像一次精彩表演，真正进入工厂或家庭却需要长时间稳定工作，并能识别意外和停止危险动作。宇树科技所代表的具身智能，不只是让算法控制关节，还要让机器人在重力、摩擦和复杂空间中理解自身。技术从舞台走向生活，最难的常常是从一次成功变成千万次安全。' }
    ],
    model: '机器人能力的真正门槛，不在一次高难动作，而在真实世界中的长期稳定与安全。',
    modelFrom: '文脉商声企业档案 · 宇树科技',
    prompt: '以“机器人演示与现实应用的距离”写一段 220 字议论。',
    sourceIds: ['src-tech-companies'],
    related: ['tech-ai-company']
  },
  {
    id: 'company-deepseek',
    type: 'company-profile',
    title: 'DeepSeek：大模型竞争中的成本、效率与开放',
    subtitle: '中国 AI 企业 · 大语言模型',
    categories: ['tech', 'ai', 'current', 'writing'],
    tags: ['DeepSeek', '深度求索', '大模型', '开源', '人工智能'],
    summary: 'DeepSeek 通过推理模型和开放模型引发对训练效率、算力成本与模型开放的讨论。大模型竞争不仅是参数规模，也涉及架构效率、应用成本和安全边界。',
    cover: { glyph: 'D', accent: '#4d6f91', soft: '#e8eff7' },
    readTime: 5,
    facts: ['DeepSeek 是专注于大语言模型与推理技术的中国人工智能公司。', 'DeepSeek 发布推理模型与开放模型，强调推理能力与训练效率。', '大模型应用需要考虑算力成本、数据来源、模型安全和本地部署条件。'],
    sections: [
      { heading: '竞争焦点', text: '模型能力不仅取决于参数规模，也取决于架构、数据质量、训练效率和推理成本。' },
      { heading: '开放意义', text: '开放模型降低研究与部署门槛，也带来滥用、安全评估和责任边界问题。' },
      { heading: '可直接使用的例段', text: '大模型竞争常被简化成参数数量，但 DeepSeek 引发的讨论说明，单位算力能产生多少有效能力、模型能否被更多研究者使用同样重要。效率提升让技术更可及，开放也扩大应用空间，但能力越普及，伪造、偏见和安全风险越需要治理。人工智能的进步不能只看“更强”，还要看“更省、更透明、更可控”。' }
    ],
    model: '人工智能的竞争力不只看模型多大，也看单位资源能创造多少可验证价值。',
    modelFrom: '文脉商声企业档案 · DeepSeek',
    prompt: '围绕“大模型竞争中的效率与开放”写一段 240 字评论。',
    sourceIds: ['src-tech-companies', 'src-deepseek-r1'],
    related: ['tech-openai-codex']
  },
  {
    id: 'company-game-science',
    type: 'company-profile',
    title: '游戏科学：国产游戏工业化与传统文化表达',
    subtitle: '中国文化科技企业 · 游戏与数字内容',
    categories: ['tech', 'current', 'ecommerce', 'writing'],
    tags: ['游戏科学', '黑神话悟空', '游戏', '传统文化', '数字内容'],
    summary: '游戏科学因《黑神话：悟空》受到关注。高质量游戏不只是代码与画面，还需要叙事、美术、动作、关卡、声音和项目管理共同形成工业化能力。',
    cover: { glyph: '游', accent: '#7d5a45', soft: '#f3e9e2' },
    readTime: 5,
    facts: ['游戏科学是中国游戏开发团队。', '《黑神话：悟空》以《西游记》文化元素为基础，展示动作游戏技术与叙事表达。', '大型游戏开发需要策划、程序、美术、动画、音频、测试与项目管理协同。'],
    sections: [
      { heading: '文化转化', text: '传统文化进入游戏，不能只复制人物名称，还要理解建筑、音乐、叙事和价值语境并进行当代转译。' },
      { heading: '工业化能力', text: '几段宣传片可以靠亮点，完整产品必须靠长期管线、质量控制和团队协作。' },
      { heading: '可直接使用的例段', text: '传统文化“出圈”不等于把经典人物换个造型。游戏科学的价值在于让《西游记》的文化想象进入可交互的数字世界，并用完整产品证明国产团队具备长周期开发能力。文化创新需要两层功夫：一层理解传统，一层掌握现代媒介技术。只有符号没有体验，传播很快会耗尽；只有技术没有文化，作品也很难留下记忆。' }
    ],
    model: '传统文化的现代传播，不是复制符号，而是用当代技术重新组织体验与叙事。',
    modelFrom: '文脉商声企业档案 · 游戏科学',
    prompt: '以“传统文化如何通过数字媒介重新表达”写一段 240 字议论。',
    sourceIds: ['src-tech-companies'],
    related: ['company-tencent']
  },
  {
    id: 'company-microsoft',
    type: 'company-profile',
    title: '微软：软件平台、云计算与 AI 转型',
    subtitle: '海外科技企业 · Microsoft',
    categories: ['tech', 'ai', 'ecommerce', 'current', 'writing'],
    tags: ['微软', 'Microsoft', 'Windows', 'Azure', '云计算'],
    summary: '微软从个人计算机软件扩展到云计算、开发工具和人工智能服务。其转型说明，平台企业需要不断把旧优势迁移到新计算环境。',
    cover: { glyph: 'M', accent: '#48718b', soft: '#e7f0f4' },
    readTime: 5,
    facts: ['微软由比尔·盖茨与保罗·艾伦于 1975 年创办。', 'Windows、Office 等软件推动个人计算机普及。', '微软后来重点发展 Azure 云计算、开发者工具与人工智能服务。'],
    sections: [
      { heading: '平台转型', text: '从卖软件许可证到云计算订阅，企业收入模式、技术架构和客户关系都发生变化。' },
      { heading: '关键矛盾', text: '旧软件优势可以帮助进入新市场，也可能让组织忽略移动互联网和云计算的早期变化。' },
      { heading: '可直接使用的例段', text: '微软的经历说明，曾经成功的平台也可能错过新计算周期。云服务让软件从装在电脑里的产品变成持续运行的基础设施，企业也随之从“交付版本”转向“长期运营”。技术公司想跨越周期，不能只守着过去的用户，而要敢于重做技术架构、商业模式和组织能力。' }
    ],
    model: '平台企业的长期竞争力，不在于守住旧入口，而在于能否重做自己进入新计算周期。',
    modelFrom: '文脉商声企业档案 · 微软',
    prompt: '以“企业如何跨越技术周期”写一段 240 字议论。',
    sourceIds: ['src-tech-companies'],
    related: ['tech-bill-gates']
  },
  {
    id: 'company-apple',
    type: 'company-profile',
    title: '苹果：硬件、软件与服务如何组成封闭生态',
    subtitle: '海外科技企业 · Apple',
    categories: ['tech', 'ecommerce', 'writing'],
    tags: ['苹果', 'Apple', 'iPhone', '生态', '设计'],
    summary: '苹果通过自研硬件、操作系统与应用服务形成一体化体验。生态带来流畅体验，也带来平台封闭、竞争和创新边界的讨论。',
    cover: { glyph: 'A', accent: '#60666d', soft: '#eef0f2' },
    readTime: 5,
    facts: ['苹果成立于 1976 年，长期推动个人计算机与消费电子设计。', 'iPhone 于 2007 年发布，推动智能手机进入触屏与应用生态阶段。', '苹果通过硬件、操作系统、应用商店和服务形成一体化产品体系。'],
    sections: [
      { heading: '体验逻辑', text: '硬件、软件和服务由同一体系设计，可以减少兼容问题并形成一致体验。' },
      { heading: '生态争议', text: '封闭生态有利于安全和体验，也可能提高切换成本并限制第三方竞争。' },
      { heading: '可直接使用的例段', text: '苹果的优势来自把芯片、系统、应用商店和设计语言放进同一体系，用户因此获得连贯体验。但一体化并不只有优点：当应用分发和服务规则集中在平台手中，开发者是否有公平入口、消费者是否有更多选择，就必须接受竞争政策检验。好的生态既要让体验顺畅，也要给外部创新留下空间。' }
    ],
    model: '生态整合能够提升体验，但也必须接受开放、竞争与用户选择权的检验。',
    modelFrom: '文脉商声企业档案 · 苹果',
    prompt: '围绕“封闭生态的效率与代价”写一段 220 字议论。',
    sourceIds: ['src-tech-companies'],
    related: ['company-google']
  },
  {
    id: 'company-google',
    type: 'company-profile',
    title: '谷歌与 DeepMind：搜索、安卓与人工智能研究',
    subtitle: '海外科技企业 · Google',
    categories: ['tech', 'ai', 'current', 'writing'],
    tags: ['谷歌', 'Google', 'DeepMind', '安卓', '搜索'],
    summary: '谷歌通过搜索与广告建立商业模式，安卓扩大移动生态，DeepMind 推进人工智能基础研究。搜索、平台与 AI 竞争也引发信息公平、隐私和市场支配讨论。',
    cover: { glyph: 'G', accent: '#4b6e99', soft: '#e8eff8' },
    readTime: 5,
    facts: ['谷歌长期提供搜索、广告、地图、云端与移动服务。', '安卓系统成为全球重要移动操作系统生态。', 'DeepMind 在强化学习、蛋白质结构预测等方向取得研究影响。'],
    sections: [
      { heading: '搜索逻辑', text: '搜索引擎连接信息供给与需求，排序规则决定哪些网站得到注意力与商业机会。' },
      { heading: 'AI 双重性', text: '生成式人工智能提高信息处理效率，也可能影响搜索流量、内容原创和事实核验。' },
      { heading: '可直接使用的例段', text: '搜索引擎让人们更容易找到信息，同时也决定什么信息更容易被看见。谷歌在搜索、安卓和人工智能上的影响，说明平台能力越基础，越需要接受反垄断、隐私和内容公平的追问。AI 可以生成答案，但它引用了谁、遗漏了什么、错误由谁负责，不能只交给排序算法。' }
    ],
    model: '信息入口越集中，透明度、公平竞争与事实责任就越不能缺位。',
    modelFrom: '文脉商声企业档案 · 谷歌',
    prompt: '以“搜索平台如何影响信息可见性”写一段 220 字议论。',
    sourceIds: ['src-tech-companies', 'src-hassabis-nobel'],
    related: ['tech-demis-hassabis']
  },
  {
    id: 'company-nvidia',
    type: 'company-profile',
    title: '英伟达：GPU、CUDA 与人工智能算力平台',
    subtitle: '海外科技企业 · NVIDIA',
    categories: ['tech', 'ai', 'current', 'writing'],
    tags: ['英伟达', 'NVIDIA', 'GPU', 'CUDA', '算力'],
    summary: '英伟达以 GPU 起家，并通过 CUDA 软件生态把并行算力带入科学计算与人工智能。其领先来自长期软硬件协同，也带来供应和能耗问题。',
    cover: { glyph: 'N', accent: '#4b7364', soft: '#e6f1ec' },
    readTime: 5,
    facts: ['英伟达成立于 1993 年，早期聚焦图形处理器。', 'CUDA 平台让 GPU 的并行计算能力服务更多开发者。', '深度学习发展后，GPU 成为模型训练与推理的重要基础设施。'],
    sections: [
      { heading: '软硬件协同', text: '芯片性能只有通过编程工具、框架和开发者生态，才能被更多行业使用。' },
      { heading: '产业风险', text: '算力需求增长带来高性能与高能耗、供应商集中和产业依赖等新问题。' },
      { heading: '可直接使用的例段', text: '英伟达的竞争力不只是芯片速度，而是芯片、CUDA、开发者和数据中心共同组成的平台。人们看到的是模型更聪明，背后却是长期硬件与软件积累。算力越成为人工智能基础设施，越需要讨论能源消耗、供应安全和是否存在更开放的替代生态。真正的基础设施竞争，最终会回到效率、可靠性与公共成本。' }
    ],
    model: '算力平台的护城河不只是一颗芯片，而是硬件、软件与开发者共同形成的生态。',
    modelFrom: '文脉商声企业档案 · 英伟达',
    prompt: '围绕“AI 算力平台的竞争与代价”写一段 240 字评论。',
    sourceIds: ['src-tech-companies', 'src-nvidia-profile'],
    related: ['period-huang-gpu', 'period-huang-ai']
  },
  {
    id: 'company-tesla',
    type: 'company-profile',
    title: '特斯拉：电动汽车、软件更新与能源系统',
    subtitle: '海外科技企业 · Tesla',
    categories: ['tech', 'ecommerce', 'current', 'writing'],
    tags: ['特斯拉', 'Tesla', '电动汽车', '自动驾驶', '能源'],
    summary: '特斯拉推动电动汽车规模化，并把软件更新、直营销售与充电网络引入汽车产业。自动驾驶承诺与安全责任始终是公众关注重点。',
    cover: { glyph: 'T', accent: '#8b5347', soft: '#f5e9e5' },
    readTime: 5,
    facts: ['特斯拉成立于 2003 年，专注电动汽车、储能与能源产品。', '特斯拉采用直销、线上配置和软件更新等方式改变汽车销售与使用体验。', '辅助驾驶与自动驾驶技术需要面对安全验证、法规和责任边界。'],
    sections: [
      { heading: '产品逻辑', text: '汽车从一次性硬件逐步变成可以持续更新的软件平台，但安全责任不能因更新而模糊。' },
      { heading: '产业影响', text: '电动车竞争推动电池、充电网络、电子电气架构和直销模式变化。' },
      { heading: '可直接使用的例段', text: '特斯拉把汽车变成可以软件更新的智能终端，也推动了电动车与充电网络发展。但“自动”一词并不意味着责任自动消失。辅助驾驶需要清楚告知能力边界，事故需要可追溯数据，营销承诺必须与实际功能一致。技术创新可以大胆，涉及生命安全的功能却必须用更严肃的证据和规则约束。' }
    ],
    model: '智能汽车可以持续更新，但安全责任不能通过软件版本被稀释。',
    modelFrom: '文脉商声企业档案 · 特斯拉',
    prompt: '以“智能汽车创新与安全责任”为题写一段 220 字议论。',
    sourceIds: ['src-tech-companies', 'src-tesla-about'],
    related: ['tech-elon-musk']
  },
  {
    id: 'company-openai',
    type: 'company-profile',
    title: 'OpenAI：从研究机构到生成式 AI 产品平台',
    subtitle: '海外 AI 企业 · OpenAI',
    categories: ['tech', 'ai', 'current', 'writing'],
    tags: ['OpenAI', 'ChatGPT', 'Codex', '生成式AI', '大模型'],
    summary: 'OpenAI 从人工智能研究走向 ChatGPT、Codex 与开发者平台。商业化速度提升技术普及，也带来安全、版权、市场集中和治理结构的持续争议。',
    cover: { glyph: 'O', accent: '#426f68', soft: '#e5f1ee' },
    readTime: 5,
    facts: ['OpenAI 成立于 2015 年，早期以人工智能安全研究为重要目标。', '2022 年发布 ChatGPT，使生成式 AI 以对话方式进入大众使用场景。', 'Codex 与 API 平台推动代码生成、知识工作和开发者应用。'],
    sections: [
      { heading: '组织变化', text: '从研究机构到产品平台，OpenAI 需要同时协调研究、安全、商业客户和公众责任。' },
      { heading: '核心矛盾', text: '能力越强、用户越多，模型错误、版权、隐私、竞争和治理问题越难由单个企业独立解决。' },
      { heading: '可直接使用的例段', text: 'OpenAI 让生成式 AI 从研究论文变成日常工具，也让全世界更直接地面对一个问题：强大模型由谁训练、按什么目标优化、错误怎样处理？商业化能带来资金和算力，却不能自动回答公共责任。人工智能企业越接近基础设施，越需要透明评估、外部监督和清晰的使用边界。' }
    ],
    model: '生成式 AI 越普及，模型能力、商业利益与公共责任之间的平衡就越重要。',
    modelFrom: '文脉商声企业档案 · OpenAI',
    prompt: '围绕“AI 企业如何同时追求能力、商业与安全”写一段 240 字评论。',
    sourceIds: ['src-tech-companies', 'src-openai-chatgpt'],
    related: ['tech-openai-codex', 'company-anthropic']
  },
  {
    id: 'company-anthropic',
    type: 'company-profile',
    title: 'Anthropic：AI 安全研究与 Claude 产品化',
    subtitle: '海外 AI 企业 · Anthropic',
    categories: ['tech', 'ai', 'current', 'writing'],
    tags: ['Anthropic', 'Claude', 'AI安全', '对齐', '大模型'],
    summary: 'Anthropic 以人工智能安全研究为核心定位，并推出 Claude 模型。其挑战在于如何把安全原则、模型能力和企业客户需求同时落到产品中。',
    cover: { glyph: 'A', accent: '#8a6748', soft: '#f4ece4' },
    readTime: 5,
    facts: ['Anthropic 成立于 2021 年，专注大模型与人工智能安全研究。', 'Claude 是 Anthropic 推出的大模型产品系列。', '宪法式人工智能等方法尝试用原则和反馈提升模型行为一致性。'],
    sections: [
      { heading: '研究定位', text: 'Anthropic 试图把安全研究作为产品差异化，而不是等问题发生后仅靠外部过滤。' },
      { heading: '现实挑战', text: '安全原则需要转成可测试指标，否则“可靠”可能只停留在宣传语言。' },
      { heading: '可直接使用的例段', text: 'Claude 的竞争叙事不只是模型能写多长、答多快，而是能否在复杂任务中遵守规则、承认不确定并拒绝危险请求。Anthropic 把安全作为定位，也意味着它必须接受更严格的外部检验：安全评测是否公开，误判如何处理，商业客户压力是否会改变边界。AI 的可信度最终要靠行为记录，而不是自我描述。' }
    ],
    model: '人工智能安全不能只是一句企业愿景，而必须成为可测试、可复现、可追责的产品行为。',
    modelFrom: '文脉商声企业档案 · Anthropic',
    prompt: '以“AI 安全如何从原则变成产品能力”写一段 220 字议论。',
    sourceIds: ['src-tech-companies', 'src-ai-safety-report'],
    related: ['tech-anthropic-claude', 'company-openai']
  },
  {
    id: 'company-amazon',
    type: 'company-profile',
    title: '亚马逊：电商、云计算与平台基础设施',
    subtitle: '海外科技企业 · Amazon',
    categories: ['tech', 'ecommerce', 'current', 'writing'],
    tags: ['亚马逊', 'Amazon', 'AWS', '电商', '云计算'],
    summary: '亚马逊从网络书店扩展到综合电商与云计算，AWS 把内部技术能力变成企业服务。平台规模也带来劳动、反垄断与数据责任问题。',
    cover: { glyph: 'A', accent: '#566a7c', soft: '#e9eef2' },
    readTime: 5,
    facts: ['亚马逊成立于 1994 年，从网络书店起步。', '亚马逊扩展为综合电商平台，并发展物流与会员服务。', 'AWS 提供云计算基础设施，成为许多互联网与企业系统的技术底座。'],
    sections: [
      { heading: '平台演进', text: '电商业务积累的仓储、计算和支付能力，可以转化为对外服务，形成第二增长曲线。' },
      { heading: '责任问题', text: '平台既经营自营商品，也为第三方商家提供市场，规则是否公平会影响竞争。' },
      { heading: '可直接使用的例段', text: '亚马逊把内部使用的计算能力开放为 AWS，说明企业长期积累的基础设施本身也能成为产品。但平台既是市场经营者，又为其他商家制定规则，就必须接受公平竞争审查。电商效率、仓储劳动和商家费用不能被隐藏在一键下单的便利背后。平台的真正能力，不只是让购买更快，也包括让规则更透明。' }
    ],
    model: '平台把技术能力变成基础设施后，也必须把公平与透明变成基础规则。',
    modelFrom: '文脉商声企业档案 · 亚马逊',
    prompt: '围绕“平台自营与第三方市场的公平性”写一段 220 字议论。',
    sourceIds: ['src-tech-companies'],
    related: ['company-alibaba']
  },
  {
    id: 'company-meta',
    type: 'company-profile',
    title: 'Meta：社交网络、广告与开源人工智能',
    subtitle: '海外科技企业 · Meta AI',
    categories: ['tech', 'ai', 'ecommerce', 'current', 'writing'],
    tags: ['Meta', 'Facebook', 'Instagram', '开源AI', '社交平台'],
    summary: 'Meta 通过社交产品连接用户与广告市场，后期加大人工智能与开源模型投入。社交平台的内容治理、隐私和青少年保护始终是核心争议。',
    cover: { glyph: 'M', accent: '#4d6e9a', soft: '#e8eff8' },
    readTime: 5,
    facts: ['Meta 旗下拥有 Facebook、Instagram 等社交平台。', '广告是 Meta 的重要收入来源，推荐系统持续优化用户内容分发。', 'Meta 发布并开放部分人工智能模型，参与基础模型生态竞争。'],
    sections: [
      { heading: '商业模式', text: '社交平台通过推荐内容和广告匹配连接注意力与商业需求，用户停留时长成为关键指标。' },
      { heading: '公共责任', text: '信息真实性、青少年心理健康、数据使用与平台成瘾问题需要产品目标和治理机制共同回应。' },
      { heading: '可直接使用的例段', text: '社交媒体让人更容易连接朋友，也让平台更了解用户的偏好与情绪。Meta 的人工智能和广告系统越精准，越需要回答它是在帮助交流，还是利用脆弱心理延长停留。技术可以优化推荐，却不能替代伦理判断。平台不应只问“怎样让用户多停留一分钟”，也要问这一分钟是否尊重人的选择与福祉。' }
    ],
    model: '推荐效率越高，平台越不能把注意力增长当作唯一目标。',
    modelFrom: '文脉商声企业档案 · Meta',
    prompt: '以“社交平台如何平衡广告、注意力与青少年保护”写一段 240 字评论。',
    sourceIds: ['src-tech-companies'],
    related: ['company-tencent', 'company-bytedance']
  }
];

/*
 * 文脉商声 · 每月热点作文素材
 * 2026 年 12 个月档案。当前月额外联网读取国内公开资讯；往月按月份切换。
 * 写作观点为本库原创教学例段，引用具体事件前请回到权威来源核验。
 */
window.MONTHLY_HOTSPOTS = [
  {
    month: '2026-12',
    label: '2026年12月',
    title: '12月热点作文素材',
    note: '本月材料重点训练科技人文、文化传承、坚守与长期主义；具体事件、时间与人物表述，请通过央视新闻、澎湃新闻、中国新闻网权威原始报道核验。',
    items: [
      {
        id: 'monthly-202612-01',
        no: 1,
        title: 'AI声音克隆与网络“神曲”——技术能复刻声音，不能复制人生',
        themes: ['科技与人文', '真实与虚拟', '创新与版权', '拒绝焦虑'],
        visual: 'assets/chip.svg',
        material: 'AI声音克隆和生成音乐不断降低创作门槛。网络上一段模仿赵本山口音的歌曲引发传播，也让声音授权、版权边界和真实情感价值进入讨论。这条网络线索尚未替代正式报道，写作时应把它作为技术伦理议题，而不是未经核验的事实结论。',
        paragraph: '算法能够模仿音色、节奏和口音，却无法自动拥有一个人的生活史、判断与情感重量。技术可以成为创作工具，却不能越过授权与署名边界。当“像不像”越来越容易，人更需要回答“真不真、是否同意、由谁负责”。',
        prompt: '围绕“AI可以复制声音，但不能复制什么”写一段 220 字议论。'
      },
      {
        id: 'monthly-202612-02',
        no: 2,
        title: '中国载人航天任务接续——经验怎样托举下一次出发',
        themes: ['国际合作', '薪火相传', '团队协作', '科技与人文'],
        visual: 'assets/space.svg',
        material: '中国载人航天通过持续任务检验航天员梯队、地面测控、空间站运营和科研实验体系。新老航天员的经验传递与多岗位协作，是理解大型科技工程的一个可靠切入口。',
        paragraph: '航天事业从来不是某一个人的高光时刻。指令长经验、年轻航天员成长、科研人员实验和地面团队保障，在同一条责任链上运行。真正可靠的探索能力，既要有向未知出发的勇气，也要让经验、标准和责任在新老队伍之间持续传递。',
        prompt: '以“经验传承如何托举下一次出发”为中心写一段 240 字评论。'
      },
      {
        id: 'monthly-202612-03',
        no: 3,
        title: '李雪健表演艺术讨论——热爱、尊严与公共表达',
        themes: ['德艺双馨', '初心坚守', '平凡与伟大', '人民文艺'],
        visual: 'assets/people.svg',
        material: '围绕演员李雪健表演片段与职业经历的公开素材讨论，让观众重新关注表演的克制、准确与生命经验。写作时应避免对个人健康状况作未经证实的推断，把重点放在职业精神与表达尊严。',
        paragraph: '真正的坚守不靠反复宣布“我热爱”，而靠一次次仍愿意站到镜头前、把角色交给观众。声音不再清亮，人物却没有因此失去力量，因为表演的核心不是展示技巧，而是理解人、尊重人。坚持也不应被浪漫化为透支健康，专业与尊严需要环境和制度共同守护。',
        prompt: '以“声音受限，为什么人物仍然有力量”写一段 220 字人物评论。'
      },
      {
        id: 'monthly-202612-04',
        no: 4,
        title: '中餐文化走向世界——四方食事，人间烟火',
        themes: ['地域文化', '文化认同', '文化传承', '文明互鉴'],
        visual: 'assets/company.svg',
        material: '中餐文化走出去与传统饮食技艺传播持续成为公共讨论话题。从鲁菜的火候到粤菜的本味，不同饮食承载不同自然条件与生活经验。具体申遗信息应以联合国教科文组织及权威媒体发布为准。',
        paragraph: '饮食文化的多样性不是一张统一菜单，而是一方水土、一代代家庭生活和劳动经验形成的记忆。文化走出去也不能只剩符号和猎奇，还要讲清食材、工艺、礼俗与人的故事。真正的文化自信不是要求别人复制我们的味道，而是在交流中既珍惜自己，也理解他者。',
        prompt: '以“一盘菜为什么能成为文化材料”写一段 220 字议论。'
      },
      {
        id: 'monthly-202612-05',
        no: 5,
        title: '纪念先贤的网络讨论——以理解延续敬意',
        themes: ['敬畏先贤', '文化共情', '传承精神', '历史温度'],
        visual: 'assets/classics.svg',
        material: '网络上关于于谦墓前祭扫的图片与讨论引发传播。具体行为细节仍需以权威报道核验，但话题背后体现了年轻人尝试理解历史人物的处境，并思考如何用当代方式表达敬意。',
        paragraph: '历史若只留下年份和结论，就会变得冰冷；理解一个人所处的压力、疾病、选择和代价，才能让敬仰变成真正的共情。纪念先贤不需要神化，也不能滑向娱乐化。最好的传承，是从理解他的处境开始，再把他坚守的价值转化为今天面对现实时的行动。',
        prompt: '围绕“年轻人应该如何纪念历史人物”写一段带有辩证分析的短文。'
      },
      {
        id: 'monthly-202612-06',
        no: 6,
        title: '长期主义与理性边界——在喧嚣中守住价值尺度',
        themes: ['长期坚守', '理性自持', '取舍智慧', '财富观', '价值回馈'],
        visual: 'assets/company.svg',
        material: '围绕沃伦·巴菲特的长期投资、复利、慈善与能力边界理念，公共讨论持续推进。投资不是追逐每一次热度，而是在理解风险后长期等待；涉及人物近况与财富安排的消息，必须以权威媒体最新报道为准。',
        paragraph: '长期主义不是把“坚持”当成拒绝变化的借口，而是在能力范围内做判断、在诱惑面前守纪律，并接受时间检验。财富的价值也不只在积累规模，更在如何透明、负责地回馈社会。青年可以从中获得的启示，是少一点急于求成，多一点对规律、风险和责任的尊重。',
        prompt: '以“真正的长期主义不是固执”为题写一段让步反驳。'
      }
    ]
  },
  {
    month: '2026-11',
    label: '2026年11月',
    title: '11月热点作文素材',
    note: '围绕数字治理、公共安全、开放合作与青年技能建立月度材料。',
    items: [
      { id: 'monthly-202611-01', no: 1, title: '数字合作与网络空间治理——连接之后如何建立规则', themes: ['数字文明', '合作', '安全', '规则'], visual: 'assets/chip.svg', material: '互联网大会及相关数字合作议题持续关注数据安全、人工智能治理和数字鸿沟。', paragraph: '数字技术让信息、商品与服务跨越距离，但连接越广泛，越需要共同规则。技术合作不能只谈速度和便利，还要回答数据如何保护、算法如何监督、不同地区如何共享数字红利。', prompt: '围绕“数字合作为什么需要边界”写一段 220 字议论。' },
      { id: 'monthly-202611-02', no: 2, title: '消防宣传月——安全来自日常中的每一次认真', themes: ['公共安全', '责任', '细节', '生命教育'], visual: 'assets/science.svg', material: '119消防宣传月强调逃生通道、电器使用、易燃物管理和应急演练。', paragraph: '安全事故往往不是来自一个巨大错误，而是多个被忽略的小问题叠加：插线板过载、通道堆物、警报器失灵。公共安全既需要制度检查，也需要每个人不把“小概率”当作与自己无关。', prompt: '以“隐患排查是一种现代责任”写一段 180 字短文。' },
      { id: 'monthly-202611-03', no: 3, title: '开放合作与共享市场——进博会里的全球连接', themes: ['开放', '合作共赢', '供应链', '消费'], visual: 'assets/company.svg', material: '国际采购、投资促进与人文交流等活动展示全球市场连接，也考验供应链稳定和普惠程度。', paragraph: '开放不是简单把商品搬来搬去，而是让不同地区的技术、标准、文化和需求彼此理解。真正的合作共赢，应让小企业和普通消费者也能分享市场扩大带来的机会。', prompt: '以“开放为什么需要信任支撑”写一段 220 字议论。' },
      { id: 'monthly-202611-04', no: 4, title: '青年技能与就业——从“学历标签”走向“真实能力”', themes: ['青年', '技能', '就业', '终身学习'], visual: 'assets/people.svg', material: '产业升级与人工智能应用改变岗位结构，沟通、协作、数字工具和实践解决问题的能力更加重要。', paragraph: '学历证明学习经历，却不能完整证明一个人能否完成任务。青年既需要基础知识，也需要项目实践、沟通协作和持续学习能力。企业与社会同样应提供培训和公平机会，不能把结构变化的风险全部交给个人。', prompt: '围绕“青年就业中最重要的一种能力”写一段 220 字议论。' }
    ]
  },
  {
    month: '2026-10',
    label: '2026年10月',
    title: '10月热点作文素材',
    note: '聚焦重要会议、消费活力、粮食安全与敬老文化。',
    items: [
      { id: 'monthly-202610-01', no: 1, title: '二十届五中全会——面向未来的规划与实干', themes: ['规划', '高质量发展', '责任', '实干'], visual: 'assets/current.svg', material: '会议围绕未来五年发展作出部署，涉及科技、产业、民生、生态与安全等多个领域。', paragraph: '规划的意义不是写得宏大，而是把目标、路径、资源和责任对应起来。一个社会面向未来，既需要判断方向，也需要执行制度、专业能力和对民生需求的持续回应。', prompt: '以“规划如何变成真实改变”写一段 220 字议论。' },
      { id: 'monthly-202610-02', no: 2, title: '国庆文旅消费——流量如何变成城市的长期口碑', themes: ['文旅', '消费', '公共服务', '城市治理'], visual: 'assets/ecommerce.svg', material: '假期文旅热度带来消费，也考验预约、交通、住宿价格、安全保障和承载能力。', paragraph: '一座城市吸引游客可以靠一次热点，留住口碑却要靠交通、服务、价格诚信和公共空间。文旅不能只追求拍照人数，还要保护居民生活、文化真实性与长期体验。', prompt: '围绕“网红城市如何避免昙花一现”写一段 220 字评论。' },
      { id: 'monthly-202610-03', no: 3, title: '世界粮食日——一粒粮食连接土地、科技与餐桌', themes: ['粮食安全', '节约', '科技', '劳动'], visual: 'assets/science.svg', material: '种业、耕地、气候、仓储、运输和消费习惯共同影响粮食安全。', paragraph: '粮食安全不仅是“够不够吃”，还包括种子和耕地、农民收益、储存损耗、营养结构与节约习惯。餐桌上的选择连接着遥远土地，科技提高了效率，节约和责任同样不能缺席。', prompt: '以“一粒米背后有多少社会经济链条”为材料写 220 字议论。' },
      { id: 'monthly-202610-04', no: 4, title: '重阳敬老——陪伴不是替长辈做完所有决定', themes: ['孝亲', '陪伴', '尊严', '数字适老'], visual: 'assets/people.svg', material: '老龄化与数字化并行，老年人既需要照顾，也需要保留自主选择、社会参与和数字使用通道。', paragraph: '真正的敬老不是用“为你好”替代沟通，而是耐心解释、尊重选择、提供帮助又保留决定权。智能设备要适老，医院、银行和公共服务也应保留人工渠道，让老人不被时代轻易排除。', prompt: '围绕“数字时代如何让老人更有尊严”写一段 220 字议论。' }
    ]
  },
  {
    month: '2026-09',
    label: '2026年9月',
    title: '9月热点作文素材',
    note: '围绕教师、科学素养、网络安全与丰收劳动展开。',
    items: [
      { id: 'monthly-202609-01', no: 1, title: '教师节——好的教育不是把答案讲完', themes: ['教育', '师者', '启发', '成长'], visual: 'assets/people.svg', material: '教师节讨论再次关注教师待遇、教育方式和人工智能时代的知识学习。', paragraph: '好的教师不只是传递标准答案，而是帮助学生提出问题、辨别证据并形成判断。人工智能时代，重复讲解可以被工具分担，教师更重要的是理解差异、激发动机和守护学习共同体。', prompt: '以“AI时代教师最不可替代的价值”写一段 220 字议论。' },
      { id: 'monthly-202609-02', no: 2, title: '全国科普日——把科学从结论带回过程', themes: ['科学精神', '怀疑', '证据', '科普'], visual: 'assets/science.svg', material: '科普活动让公众接触实验、科学家故事和创新成果，重点是理解科学方法与证据意识。', paragraph: '科学不是记住几个结论，而是遇到现象时愿意提问、设计检验并承认未知。科普也不是用“神奇”制造惊叹，而是让公众知道结论如何产生、哪些条件会改变结果。', prompt: '围绕“科普为什么要讲方法而不只讲结论”写一段 220 字议论。' },
      { id: 'monthly-202609-03', no: 3, title: '国家网络安全宣传周——个人信息不是免费资源', themes: ['网络安全', '隐私', '法治', '平台责任'], visual: 'assets/chip.svg', material: '网络安全宣传聚焦数据保护、诈骗识别、青少年上网和平台责任。', paragraph: '个人信息保护不能只要求用户“提高警惕”。平台应坚持最小必要、明确授权和便利退出，监管应让违规有成本，用户也需要理解点击、授权和转发背后的真实风险。', prompt: '以“个人信息保护是个人、平台和监管的共同责任”写一段 220 字议论。' },
      { id: 'monthly-202609-04', no: 4, title: '农民丰收节——丰收不只在产量数字里', themes: ['劳动', '乡村振兴', '农业科技', '农民收益'], visual: 'assets/science.svg', material: '丰收节既展示农业成果，也关注种业、农机、物流、品牌和农民收入。', paragraph: '丰收如果只计算产量，可能忽略价格、损耗、劳动力成本与销售渠道。农业科技和电商助农应让劳动者获得合理收益，让消费者得到可靠品质，而不是把乡村只当作传播背景。', prompt: '围绕“怎样让丰收真正变成农民收益”写一段 220 字议论。' }
    ]
  },
  {
    month: '2026-08',
    label: '2026年8月',
    title: '8月热点作文素材',
    note: '聚焦生态文明、暑期网络保护、科学教育与文旅消费。',
    items: [
      { id: 'monthly-202608-01', no: 1, title: '全国生态日——绿色不是颜色，而是可验证的行动', themes: ['生态', '可持续', '双碳', '责任'], visual: 'assets/science.svg', material: '生态日关注低碳生活、绿色产业、生物多样性和生态保护修复。', paragraph: '绿色不能只靠宣传口号，而要能被指标、行动和长期结果检验。个人节水节电重要，企业也应披露排放与供应链责任，政府需要让保护成本与收益分配更加透明。', prompt: '以“真正的绿色需要怎样被验证”写一段 220 字议论。' },
      { id: 'monthly-202608-02', no: 2, title: '暑期文旅——拥挤流量背后的服务能力', themes: ['消费', '文旅', '服务', '公共管理'], visual: 'assets/current.svg', material: '暑期旅游出行增加，景区承载、交通秩序、住宿价格和消费者权益成为热点。', paragraph: '热门景点可以短时间聚集注意力，却不能无限压低公共服务成本。预约、限流、价格公开和投诉处理不是限制消费，而是让游客体验与居民生活都得到尊重。', prompt: '围绕“文旅热度如何转化为服务升级”写一段 220 字议论。' },
      { id: 'monthly-202608-03', no: 3, title: '未成年人网络保护——平台不能让风险只留给家庭', themes: ['青少年', '平台责任', '隐私', '网络素养'], visual: 'assets/chip.svg', material: '暑期未成年人更频繁使用视频、游戏和社交产品，防沉迷、内容分级与隐私保护需要多方协作。', paragraph: '网络不是未成年人的敌人，放任风险也不是保护。平台应提供透明时间和内容工具，学校需要开展数字素养教育，家庭需要沟通而非只没收设备，监管则要追究诱导沉迷与侵害隐私的行为。', prompt: '以“保护未成年人上网不能只靠没收手机”写一段 220 字议论。' },
      { id: 'monthly-202608-04', no: 4, title: '暑期科学教育——让孩子亲手验证一次问题', themes: ['科学教育', '实践', '好奇心', '创新'], visual: 'assets/space.svg', material: '科技馆、夏令营和校园实验为青少年提供观察与动手机会，家长和社会更关注科学素养培养。', paragraph: '科学教育不是提前背完更多结论，而是允许孩子提出一个问题、设计一次实验、接受失败并重新修改。真正能被长期保留的好奇心，需要现实材料、专业指导和允许犯错的探索空间。', prompt: '以“一次失败实验为什么可能比标准答案更有价值”写一段 220 字记叙文。' }
    ]
  },
  {
    month: '2026-07',
    label: '2026年7月',
    title: '7月热点作文素材',
    note: '围绕建党纪念、暑期安全、人工智能教育与文化遗产展开。',
    items: [
      { id: 'monthly-202607-01', no: 1, title: '建党105周年——历史记忆如何转化为现实行动', themes: ['历史', '初心', '担当', '奋斗'], visual: 'assets/classics.svg', material: '纪念活动回顾百年历程，也关注青年如何理解理想、组织与公共责任。', paragraph: '纪念历史不是重复口号，而是理解不同时代的人如何面对真实困难、作出选择和承担后果。对青年而言，传承精神应落到认真学习、诚实判断和解决具体问题上。', prompt: '以“纪念历史最好的方式是什么”写一段 220 字议论。' },
      { id: 'monthly-202607-02', no: 2, title: '暑期安全——风险教育需要真实场景', themes: ['生命教育', '安全', '家庭', '责任'], visual: 'assets/current.svg', material: '防溺水、交通安全、极端天气和独自在家安全成为暑期教育重点。', paragraph: '安全提醒如果只说“不要”，很难进入真实处境。理解危险如何发生、识别异常天气、知道向谁求助并提前演练，才能让规则变成能力。安全不是束缚自由，而是保护探索的前提。', prompt: '为社区设计一份 150 字暑期安全提示，不能只列禁令，要给具体行动。' },
      { id: 'monthly-202607-03', no: 3, title: '人工智能教育——工具进入课堂后先教什么', themes: ['AI素养', '教育', '诚信', '责任'], visual: 'assets/chip.svg', material: '暑期人工智能学习工具和课程增多，如何避免把答案生成当成真正学习成为讨论焦点。', paragraph: 'AI进入学习场景，第一课不应只是工具操作，而是理解它可能出错、需要核验，并明确哪些任务可以使用、哪些思考必须自己完成。会用工具是能力，能判断何时不用工具也是能力。', prompt: '围绕“学生使用AI工具的第一条规则”写一段 220 字议论。' },
      { id: 'monthly-202607-04', no: 4, title: '文化遗产保护——让古老技艺继续被使用', themes: ['非遗', '传承', '文化创新', '青年'], visual: 'assets/classics.svg', material: '研学、短视频和文创让非遗被更多年轻人看见，也带来过度娱乐化和技艺浅表化的担忧。', paragraph: '非遗保护不能只留下“好看”，还要让技艺有学习者、使用场景和合理收入。创新可以改变表达方式，却必须尊重技艺规律与文化语境，否则“传播”可能只剩外壳。', prompt: '为一项传统技艺设计 150 字青年传播方案，说明如何避免只做表面打卡。' }
    ]
  },
  {
    month: '2026-06',
    label: '2026年6月',
    title: '6月热点作文素材',
    note: '聚焦高考、文化遗产、毕业就业与安全生产。',
    items: [
      { id: 'monthly-202606-01', no: 1, title: '高考与成长——分数之外仍在发生的教育', themes: ['教育', '成长', '公平', '选择'], visual: 'assets/writing.svg', material: '高考承载家庭期待，也让人们讨论人才评价、专业选择和长期能力培养。', paragraph: '分数能够反映一个阶段的知识掌握，却不能完整定义一个人的能力与未来。成长既需要面对规则的认真，也需要在分数之外发展表达、合作、实践与自我认识。', prompt: '以“高考之后还应继续追问什么”写一段 220 字议论。' },
      { id: 'monthly-202606-02', no: 2, title: '文化和自然遗产日——保护不是把生活封存', themes: ['文化遗产', '传承', '公共空间', '生活'], visual: 'assets/classics.svg', material: '遗产日活动关注古建筑、传统村落、非遗技艺和公众参与。', paragraph: '遗产不是只能隔着玻璃观看的旧物，它包含仍在被使用的生活方式。保护需要尊重原真性，也要改善消防、居住与公共设施；让居民继续生活，让青年真正理解，才是更长久的传承。', prompt: '围绕“古街保护应该保留什么”写一段 220 字议论。' },
      { id: 'monthly-202606-03', no: 3, title: '毕业季与就业选择——去大城市还是回家乡', themes: ['选择', '青年', '职业', '价值'], visual: 'assets/people.svg', material: '毕业生面对城市、行业、兴趣、收入与家庭期待等多重选择。', paragraph: '选择没有统一答案，重要的是区分外界评价与真实需要。大城市有机会和压力，家乡也有资源与局限；理性选择应建立在持续探索、清楚能力和愿意承担代价上，而不是被单一成功模板推着走。', prompt: '以“一次职业选择中最重要的判断标准”写一段 220 字议论。' },
      { id: 'monthly-202606-04', no: 4, title: '全国安全生产月——效率不能越过生命底线', themes: ['安全', '规则', '生命', '企业责任'], visual: 'assets/company.svg', material: '企业安全检查、应急预案和风险教育成为安全生产月重点。', paragraph: '检查设备只是第一步，真正有效的安全制度需要每个岗位敢于报告问题、有权拒绝危险指令，并让隐患整改形成闭环。效率若靠侥幸维持，最终付出的代价往往更大。', prompt: '以“安全生产为什么需要一线员工敢说不”写一段 180 字议论。' }
    ]
  },
  {
    month: '2026-05',
    label: '2026年5月',
    title: '5月热点作文素材',
    note: '围绕劳动教育、青年责任、防灾减灾与科技活动。',
    items: [
      { id: 'monthly-202605-01', no: 1, title: '劳动教育——真正的劳动不只是体验拍照', themes: ['劳动', '实践', '尊重', '成长'], visual: 'assets/people.svg', material: '校园劳动、社区服务和职业体验重视动手能力，也容易流于一次打卡。', paragraph: '劳动教育的价值不只在完成一件作品，而在理解时间、工具、分工、质量与劳动者。学生体验劳动，更要学会尊重每一种职业，不因工作普通就忽略它的专业性和社会价值。', prompt: '写一次让“我”改变对劳动理解的经历，突出一个具体工序。' },
      { id: 'monthly-202605-02', no: 2, title: '五四青年——青年担当先要有面对真实问题的能力', themes: ['青年', '担当', '理想', '行动'], visual: 'assets/people.svg', material: '青年发展议题关注理想、学习、就业和社会参与。', paragraph: '担当不是把口号喊得更响，而是在自己有能力的范围内承担具体责任：认真完成小组任务、核验一条信息、帮助一个同类，并把个人理想与社会真实需要连接。', prompt: '以“青年担当从一件小事开始”写一段 220 字议论。' },
      { id: 'monthly-202605-03', no: 3, title: '防灾减灾日——敬畏自然，也要提高自救能力', themes: ['灾害教育', '生命', '应急', '规则'], visual: 'assets/science.svg', material: '地震、暴雨、火灾等应急演练推动公众学习预警和避险。', paragraph: '对自然保持敬畏，不是只能恐惧，而是理解规律并提前准备。熟悉逃生路线、准备基本物资、辨别谣言、服从现场指挥，每项小能力都可能在关键时刻保护自己和别人。', prompt: '以“规则为什么在危险中最有价值”写一段 180 字议论。' },
      { id: 'monthly-202605-04', no: 4, title: '科技活动周——创新从问题开始，而不是从热词开始', themes: ['科技', '创新', '科普', '真实问题'], visual: 'assets/space.svg', material: '科技活动周展示实验室、企业和科研成果，也提醒公众理解技术边界。', paragraph: '真正的创新不是追逐最新名词，而是发现一个问题并寻找更可靠的方法。技术展示之外，还应公开限制、成本和风险，让公众知道创新如何改变生活，也由谁承担代价。', prompt: '围绕“科技热如何避免变成名词热”写一段 220 字评论。' }
    ]
  },
  {
    month: '2026-04',
    label: '2026年4月',
    title: '4月热点作文素材',
    note: '聚焦清明、航天日、读书日与爱国主义。',
    items: [
      { id: 'monthly-202604-01', no: 1, title: '清明祭扫——纪念先人的方式是理解与传承', themes: ['传统节日', '生命教育', '家国', '记忆'], visual: 'assets/classics.svg', material: '清明祭扫与纪念活动连接家族记忆、英烈精神和生态文明。', paragraph: '纪念不是形式越热闹越真诚，而在是否理解逝者的选择与品格。网络祭扫和鲜花祭扫可以减少风险，但家庭口述史、人生故事和真实行动同样重要。', prompt: '以“真正的纪念不在形式多少”写一段 220 字议论。' },
      { id: 'monthly-202604-02', no: 2, title: '中国航天日——问天需要怎样的科学耐心', themes: ['航天', '科学精神', '团队协作', '探索'], visual: 'assets/space.svg', material: '航天日展示深空探测、卫星应用和科研精神，强调长期积累与工程协同。', paragraph: '火箭升空只有短短几分钟，可靠能力却来自成千上万次计算、试验和复盘。好奇让我们抬头，专业和团队让探索安全走远。对待其他领域也是如此。', prompt: '以“长期准备如何支撑一次突破”写一段 220 字议论。' },
      { id: 'monthly-202604-03', no: 3, title: '世界读书日——阅读不是收获金句的速度比赛', themes: ['阅读', '思考', '专注', '数字生活'], visual: 'assets/research.svg', material: '阅读推广关注深度阅读、公共图书馆和碎片化阅读。', paragraph: '阅读的价值不是读完多少页，而是能否从他人的经历中校正自己的偏见。慢读一段、提出一个问题、联系现实、写下不同意见，比收藏一百条摘抄更能形成思考。', prompt: '以“为什么收藏不等于理解”写一段 220 字议论。' },
      { id: 'monthly-202604-04', no: 4, title: '爱国卫生运动——公共卫生来自日常习惯', themes: ['健康', '公共卫生', '习惯', '责任'], visual: 'assets/science.svg', material: '爱国卫生月倡导环境整治、健康生活方式和科学防护。', paragraph: '公共健康不是医院单独解决的事情。垃圾分类、通风清洁、科学锻炼、心理健康和及时就医，都是普通人可以参与的健康行动。', prompt: '为校园设计两条可执行的健康行动，并说明如何避免形式化。' }
    ]
  },
  {
    month: '2026-03',
    label: '2026年3月',
    title: '3月热点作文素材',
    note: '围绕全国两会、志愿服务、诚信消费与生态文明展开。',
    items: [
      { id: 'monthly-202603-01', no: 1, title: '全国两会——发展成果要让人民生活更有质感', themes: ['民生', '高质量发展', '教育', '医疗'], visual: 'assets/current.svg', material: '两会讨论经济、就业、教育、医疗、养老和数字经济等领域，强调政策落实。', paragraph: '发展的尺度不只是数字增长，还包括普通人生活是否方便、安全、有尊严。政策目标越宏大，越需要具体流程、资源保障和可反馈机制，才能进入每个人的真实体验。', prompt: '以“高质量发展如何体现在民生细节里”写一段 220 字议论。' },
      { id: 'monthly-202603-02', no: 2, title: '学雷锋志愿服务——善意需要专业与长期', themes: ['志愿', '善意', '责任', '尊重'], visual: 'assets/people.svg', material: '社区服务、环保行动、应急救援等志愿活动强调奉献与协作。', paragraph: '善意如果只有一时热情，可能给被帮助者带来新的负担。真正的志愿服务需要先询问需求、尊重边界、接受培训，并能长期坚持。帮助不是给自己拍照，而是让对方拥有更好的处境。', prompt: '以“为什么不问需求的帮助可能变成负担”写一段 220 字议论。' },
      { id: 'monthly-202603-03', no: 3, title: '消费者权益日——套路消费伤害的是长期信任', themes: ['消费者', '诚信', '法治', '平台责任'], visual: 'assets/ecommerce.svg', material: '预付卡、虚假折扣、自动续费、直播夸大等问题引发消费维权讨论。', paragraph: '消费者权益不是只有315才需要关注。明码标价、方便退出、真实宣传和可申诉规则，应该成为企业日常经营底线。用信息差收割信任，短期利润越高，长期市场越脆弱。', prompt: '围绕“自动续费为什么必须在显著位置说明”写一段 180 字评论。' },
      { id: 'monthly-202603-04', no: 4, title: '植树节——种下一棵树只是开始', themes: ['生态', '长期主义', '责任', '科学绿化'], visual: 'assets/science.svg', material: '义务植树带来公众参与，也提醒关注树种适配、后期养护和生物多样性。', paragraph: '种树不能只追求数量和照片，是否适合当地气候、后期由谁养护、会不会挤占本地生态更为重要。绿色行动需要科学，也需要更长的责任周期。', prompt: '以“种树之后还要回答哪些问题”写一段 180 字议论。' }
    ]
  },
  {
    month: '2026-02',
    label: '2026年2月',
    title: '2月热点作文素材',
    note: '围绕春节团圆、春运服务、冰雪运动和民俗文化展开。',
    items: [
      { id: 'monthly-202602-01', no: 1, title: '春节团圆——年俗传承不只是一种热闹', themes: ['团圆', '家庭', '传统文化', '陪伴'], visual: 'assets/classics.svg', material: '春节团聚、年夜饭、春联和守岁承载家庭记忆，也面对家庭成员分散与生活方式变化。', paragraph: '团圆的珍贵不在餐桌必须完美，而在家人能否放下匆忙、重新倾听。传统仪式可以与现代生活结合，但尊老、分享和共同承担仍让节日拥有温度。', prompt: '以“年味为什么来自人与人的重新靠近”写一段 220 字记叙文。' },
      { id: 'monthly-202602-02', no: 2, title: '春运返程——一张车票背后的服务系统', themes: ['春运', '交通', '公共服务', '效率'], visual: 'assets/current.svg', material: '春运返程考验铁路、公路、民航、志愿服务和应急调度。', paragraph: '高效不是把人快速送走，而是让老人、儿童、行动不便者和务工人员都能顺利出行。春运里的秩序由无数岗位共同维持，也让我们理解基础设施背后的劳动者。', prompt: '以“春运的效率不应落下任何一个人”写一段 220 字议论。' },
      { id: 'monthly-202602-03', no: 3, title: '冰雪运动——热潮之后留下什么', themes: ['体育', '健康', '产业', '参与'], visual: 'assets/people.svg', material: '冰雪运动带动旅游、装备和全民健身，也面临场地成本、安全指导和季节性经营问题。', paragraph: '体育热不应只追求游客数字和流量打卡。让更多人形成稳定运动习惯，需要合理价格、专业指导、安全设施和社区参与。', prompt: '以“体育热潮如何变成健康习惯”写一段 200 字议论。' },
      { id: 'monthly-202602-04', no: 4, title: '元宵民俗——传统节日的现代表达', themes: ['民俗', '文化创新', '非遗', '城市生活'], visual: 'assets/classics.svg', material: '灯会、灯谜、非遗展演走入城市公共空间和网络平台。', paragraph: '传统节日可以创新表达，但不能只剩消费和拍照。灯谜中的语文、花灯里的手艺、社区里的共同参与，才让民俗成为连接代际的生活经验。', prompt: '为社区元宵灯会设计一个既传统又适合年轻人的活动，并说明意义。' }
    ]
  },
  {
    month: '2026-01',
    label: '2026年1月',
    title: '1月热点作文素材',
    note: '围绕新年、春运、春节年俗和冬季安全展开。',
    items: [
      { id: 'monthly-202601-01', no: 1, title: '新年愿望——目标不是写得更满，而是做得更清楚', themes: ['时间', '成长', '目标', '行动'], visual: 'assets/writing.svg', material: '元旦前后，人们制定学习、健康和职业计划，也容易很快放弃。', paragraph: '计划失败常因为目标只有愿望，没有时间、步骤和反馈。真正有效的改变应从小行动开始，并允许根据结果调整。新年的意义不是清零人生，而是重新安排注意力与行动。', prompt: '写一个“看似很小但能坚持”的新年计划，并分析它为什么可执行。' },
      { id: 'monthly-202601-02', no: 2, title: '春运启程——回家是情感，也是公共治理', themes: ['春运', '回家', '家庭', '公共服务'], visual: 'assets/current.svg', material: '春运期间铁路、公路、民航和城市交通高负荷运行，抢票与返程考验服务。', paragraph: '回家让无数人愿意等待，也让基础设施必须在高峰中保持安全。交通效率、票务规则、特殊群体服务和应急保障，共同托住一场大规模流动。', prompt: '以“一张车票连接着多少社会系统”写一段 220 字议论。' },
      { id: 'monthly-202601-03', no: 3, title: '春节申遗后的年俗——文化自信不是要求别人复制', themes: ['春节', '非遗', '文化认同', '文明互鉴'], visual: 'assets/classics.svg', material: '春节文化走向世界，海外庆祝与本土年俗呈现不同面貌。', paragraph: '文化传播不是把节日做成统一模板，而是让不同地方的人理解它背后的家庭、团圆和希望。保持自身特色与愿意交流并不矛盾，真正的文化自信可以开放而温和。', prompt: '围绕“春节文化如何向世界讲述”写一段 220 字议论。' },
      { id: 'monthly-202601-04', no: 4, title: '冬季安全与保暖——极端天气考验城市韧性', themes: ['天气', '城市', '安全', '互助'], visual: 'assets/science.svg', material: '寒潮、道路结冰和供暖问题影响交通、电力与居民生活。', paragraph: '城市韧性不只在基础设施是否坚固，还在于预警能否抵达老人、外卖骑手和户外劳动者，社区能否及时互助。面对极端天气，效率与关怀需要同时到位。', prompt: '以“城市在寒潮中如何体现温度”写一段 200 字议论。' }
    ]
  }
];

/*
 * 文脉商声 · 深圳考生参加的广东“3+证书”高职高考作文档案
 * 深圳考生参加广东省统一组织的考试，并非深圳单独命题。
 * 2020—2025 按公开教育资讯整理的试卷内容收录；2026 仅收录公开回忆主题，明确标注待原卷核验。
 */
window.SHENZHEN_EXAM_META = {
  title: '深圳3+证书高职高考作文真题精解',
  scope: '深圳考生参加广东省统一组织的普通高等学校招收中等职业学校毕业生统一考试（俗称“3+证书”高职高考），语文作文采用省级统一命题，不存在独立的“深圳卷”。',
  verifiedAt: '2026-12-23',
  sources: [
    {
      title: '广东3+证书高职高考语文科目最近5年的作文考题',
      url: 'https://www.gzxlzk.com/kaoshiziliaodagang/681.html',
      note: '公开教育资讯网站对 2020—2025 年作文材料的整理，已与 2025 年媒体采访报道交叉核对。'
    },
    {
      title: '羊城晚报：2025年广东“3+证书”考试开考',
      url: 'https://news.qq.com/rain/a/20250111A066A700',
      note: '记者采访考生确认 2025 年作文围绕技能人才与“技行天下”主题。'
    },
    {
      title: '广东省教育考试院',
      url: 'https://eea.gd.gov.cn/',
      note: '考试政策、报名与官方通知的核验入口。'
    },
    {
      title: '深圳市招生考试办公室',
      url: 'https://szeb.sz.gov.cn/szzkw/',
      note: '深圳考区考试组织与政策发布的官方入口。'
    }
  ]
};

window.SHENZHEN_EXAM_ESSAYS = [
  {
    id: 'sz-exam-2026',
    year: 2026,
    status: 'recalled-theme',
    statusLabel: '考生回忆主题 · 非原卷全文',
    title: '2026｜科技向善与技术使用的边界',
    prompt: '公开考生回忆显示，作文围绕“科技使人向善”“科技发展”与人工智能使用边界展开。当前尚未取得经官方或原卷扫描交叉核验的完整材料，因此本页不编造原题原文。',
    requirements: '正式写作时以考场原卷为准。本题拆解针对公开回忆主题：技术怎样帮助人，人又应怎样规定技术的目的与边界。',
    source: {
      title: '公开考后回忆线索（待原卷核验）',
      url: 'https://eea.gd.gov.cn/',
      note: '仅作主题训练，不作为完整原题引用。'
    },
    keywords: ['科技向善', '技术边界', '人的主体性', 'AI责任', '创新与安全'],
    analysis: [
      { label: '材料指向', text: '核心不是简单赞美科技，而是讨论技术从“能做到”走向“应当怎样做”。科技改善效率、医疗、通信和教育，也可能造成隐私泄露、算法偏见与虚假内容。' },
      { label: '核心矛盾', text: '技术能力增长快于规则更新。效率与安全、创新与隐私、便利与自主之间并不总能自动兼得。' },
      { label: '高分立意', text: '科技向善不是让技术自己选择善恶，而是让设计者、使用者、平台和监管者共同把人的福祉放在效率之前。' }
    ],
    directions: [
      { title: '方向一：技术由人赋能', thesis: '科技的价值不在速度本身，而在是否解决真实困难、是否让更多人获得能力。', logic: '以通信、医疗、无障碍和教育说明技术的公共价值，再转入责任。' },
      { title: '方向二：创新必须有刹车', thesis: '真正成熟的创新既追求“能够”，也回答“是否安全、是否公平、由谁负责”。', logic: '从生成式 AI 的错误信息、深度伪造和算法偏见切入，落到透明、核验与申诉。' },
      { title: '方向三：人的判断不能外包', thesis: 'AI 可以提供答案，却不能替代人的提问、核验和伦理选择。', logic: '联系学习、创作与新闻阅读，强调人的主体性。' }
    ],
    outline: {
      central: '科技向善不是技术的自动属性，而是人的价值选择经过制度、设计与行动不断实现的过程。',
      parts: ['技术能力改变生活边界', '偏离目标的效率会制造新风险', '向善需要透明、核验和责任机制', '青年先学会正确使用工具'],
      counter: '有人担心强调边界会阻碍创新。但规则限制的是伤害，不是创造。'
    },
    paragraphs: [
      { label: '开头例段', text: '从一句语音指令到一次影像生成，科技一次次把昔日想象变成现实。但技术越强大，“它能否带来善”就越不能只由速度回答。真正值得追问的是：谁设定目标，谁承担风险，人是否仍保有判断与退出的权利。' },
      { label: '主体例段', text: '生成式人工智能可以迅速写出一篇文章，却可能把错误数据写得理直气壮；推荐算法能精准投送内容，也可能让人被同一种观点反复包围。技术并非天然作恶，但效率如果失去透明和核验，就会把人的注意力变成最容易被收割的资源。' },
      { label: '辩证例段', text: '强调科技向善并不意味着给创新套上枷锁。相反，清楚的数据规范、公开的评测标准和畅通的申诉渠道，能减少社会对技术的不信任，让创新走得更稳。边界不是对未来的否定，而是让未来不被少数失控的收益目标绑架。' }
    ],
    essay: {
      title: '让科技在人的尺度上向前',
      paragraphs: [
        '人类从不害怕工具变得更聪明，真正需要警惕的是人在工具面前放弃判断。当算法替我们选择信息、消费与路线，当生成式模型替我们写作、绘图与回答问题，科技带来的已经不只是效率提升，而是生活方式的重新安排。因此，“科技向善”不是一句给新技术加上的美好祝词，而是每一代使用者都必须回答的责任题。',
        '技术的价值首先体现在它能否扩展人的能力。通信网络让相隔千里的亲人随时相见，无障碍设备帮助行动不便者重新参与社会，人工智能为基层医疗提供影像筛查线索。当技术指向真实困难，它就不再是实验室里冷冰冰的参数，而成为普通人生活中的光。评价一项技术，不能只看演示时有多惊艳，更要看它是否让更多人以合理成本获得帮助。',
        '然而，技术并不天然通往良善。视频生成可以记录想象，也可能伪造新闻；算法推荐可以提高匹配效率，也可能让偏见被不断放大；AI 助手可以整理知识，也可能用流畅表达掩盖事实错误。能力越强，错误的后果越大。若平台只以使用时长和利润衡量成功，若开发者把风险全部推给用户，所谓便利就可能变成新的不公平。',
        '让科技向善，需要把人的价值写进技术运行的规则。数据采集应坚持最小必要，生成内容应当允许核验，算法结果应当提供解释和申诉，涉及生命与重要权益的场景必须保留人工复核。规则看似降低速度，实际上是在为创新积蓄信任。没有信任的技术普及，规模越大，反噬越深。',
        '对青年而言，科技向善也不只是对企业和政府的期待。学会识别错误答案、不传播未经核验的影像、使用 AI 时标明辅助边界、在便利面前保留自己的选择，都是人在数字时代的日常责任。科技可以替我们处理信息，却不能替我们承担责任。只有始终把人放在目的而不是手段的位置，科技才会沿着人的尺度向前，而不会把人类落在自己的速度后面。'
      ]
    },
    sentenceBank: [
      { text: '技术的速度决定它能走多快，价值的尺度决定它能走多远。', use: '开头或中心论点' },
      { text: '科技向善不是算法自动生成的属性，而是人通过选择、规则与监督共同写下的答案。', use: '主体分析' },
      { text: '真正的创新既敢回答“能不能”，也愿意回答“应不应该”。', use: '辩证段' }
    ],
    mistakes: ['把科技向善写成全部科技成果的赞美', '只谈 AI 风险，不说明责任如何落实', '把“依法监管”理解成阻止创新']
  },
  {
    id: 'sz-exam-2025',
    year: 2025,
    status: 'verified',
    statusLabel: '公开原题整理 · 已交叉核对',
    title: '2025｜技能人才与“技行天下”',
    prompt: '广东卫视大型技能人才成长纪实节目《2024技行天下》围绕“新职业、新培养、新工匠”的理念，展现技能人才风采，彰显广东在高技能人才培养方面的决心与成效，并为技能人才提供广阔的就业通道。近年来，不少优秀的职业技术学子成为深受行业企业欢迎的技能精英，他们为企业提高生产效率、降低成本，用技能点亮乡村振兴之路……他们以一技之长回馈社会，成就了自己的精彩人生。上述材料引发了你怎样的感触与思考？请写一篇700字以上的文章。要求：自选角度，自拟标题，自选文体（诗歌除外），不要套作，不得抄袭，不得泄露个人信息。',
    requirements: '阅读材料，围绕技能、职业成长和社会价值写一篇不少于700字文章，诗歌除外。',
    source: {
      title: '广东3+证书高职高考语文科目最近5年的作文考题（公开整理）',
      url: 'https://www.gzxlzk.com/kaoshiziliaodagang/681.html',
      note: '2025年主题另与羊城晚报采访报道交叉核对。'
    },
    keywords: ['技能人才', '技行天下', '职业教育', '工匠精神', '乡村振兴', '劳动价值'],
    analysis: [
      { label: '材料结构', text: '材料先写节目展示技能人才，再写职业技术学子进入行业、服务企业、助力乡村振兴，形成“成长—就业—回馈社会”的完整链条。' },
      { label: '概念辨析', text: '“技能”不等于简单重复操作，而是知识、经验、标准和创新能力形成的专业本领；“成才”也不只有分数和学历一种尺度。' },
      { label: '高分立意', text: '真正的技能成才，是个人专长、职业尊严和社会价值相互成就。技能人才不是发展的配角，而是产业升级和美好生活的直接建设者。' }
    ],
    directions: [
      { title: '方向一：一技之长托举人生', thesis: '技能让劳动者拥有稳定能力，也让青年在真实生产中确立价值。', logic: '从专业训练、岗位实践到职业成长。' },
      { title: '方向二：技能赋能产业与乡村', thesis: '技能把个人成长连接到企业效率和乡村振兴。', logic: '举例数控、无人机、护理、电商、现代农业等一般职业场景。' },
      { title: '方向三：尊重每一种成才', thesis: '社会需要科学家，也需要能解决现场问题的高技能人才。', logic: '打破唯学历论，强调能力评价、劳动尊严与终身学习。' }
    ],
    outline: {
      central: '技能不仅是一种谋生本领，更是青年连接时代、服务社会并获得尊严的可靠道路。',
      parts: ['技能来自长期训练', '技能在真实产业中创造价值', '技能需要持续学习与创新', '社会应建立多元成才评价'],
      counter: '人工智能会改变岗位，但复杂现场、服务温度和工艺判断仍需要人的技能与责任。'
    },
    paragraphs: [
      { label: '开头例段', text: '一台设备能否稳定运转，一道工序能否减少误差，一片农田能否因新技术而增产，答案往往不在纸面上的漂亮口号里，而在技能人才一次次准确的判断和操作中。所谓“技行天下”，不是技能可以包打天下，而是一个社会真正尊重那些把知识变成可靠行动的人。' },
      { label: '主体例段', text: '技能人才的价值，在于把原理转化为现实成果。程序要能稳定运行，护理要能回应病人细微变化，无人机要能在复杂地形完成作业，这些都要求知识、工具、安全和经验共同配合。一技之长不是机械重复，而是在长期训练中形成的专业判断。' },
      { label: '结尾例段', text: '通往成才的道路从来不止一条。读书深造值得尊重，选择技能同样能够抵达广阔天地。当更多青年愿意把一件事练到熟练、做进现场、做到有用，当社会愿意为技能成长提供公平回报和继续学习的通道，“技能在手、人生出彩”就不再只是口号。' }
    ],
    essay: {
      title: '一技在手，如何“行天下”',
      paragraphs: [
        '如果把社会发展比作一座精密运转的工厂，科学家设计方向，工程师搭建系统，而把方案变成合格产品、把标准变成可靠服务的，正是无数技能人才。广东“3+证书”作文材料以《技行天下》为切入点，提醒我们重新理解“成才”：它不是只有分数与学历构成的单行道，也可以是热爱、训练与责任铺成的专业之路。',
        '技能首先意味着把知识落在真实问题上。一个优秀的数控工人，不仅会按键操作，还要读懂图纸、判断误差、维护设备；一名现代农业技术人员，不仅知道新的种植方法，还要根据气候、土壤和成本作出调整。所谓“一技之长”，从不只是一项动作熟练，而是知识、经验、安全和现场判断形成的综合能力。',
        '技能的价值还在它与社会的连接。职业技术学子进入企业，可以提高生产效率、降低损耗；走向乡村，可以把电商、物流、设计和新技术带到基层；服务社区，可以用细致专业改善普通人的生活。个人因为技能获得收入和自信，社会因为技能获得产品与服务，二者在同一条链条上彼此成就。这也说明，职业教育不是低一等的教育，而是面向真实生活、连接个人发展与公共需要的重要道路。',
        '当然，今天的技能不能停在一次学会。人工智能、自动化和产业升级不断改变岗位，如果只守旧流程，熟悉也可能变成脆弱。真正的匠人既尊重既有标准，也愿意学习新工具、复盘新问题。学校和企业应当提供持续培训与公平晋升，让劳动者拥有适应变化的机会；社会也应减少对职业教育的偏见，用实际待遇和职业尊严而不是口号来肯定技能人才。',
        '“技行天下”的“行”，既是走遍天下的本领，也是走到社会需要之处的责任。让一个青年通过一技之长创造价值，既需要个人肯下长期功夫，也需要社会提供清晰、公平的成长通道。当我们不再只用一种标签衡量人才，每一双手、每一种专长都可能找到属于自己的坐标，共同托举一个更有韧性的中国。'
      ]
    },
    sentenceBank: [
      { text: '技能不是退而求其次的选择，而是把知识变成现实力量的重要方式。', use: '中心论点' },
      { text: '一技之长真正的“长”，不在重复的速度，而在专业判断和持续更新。', use: '主体段' },
      { text: '一个尊重技能的社会，才能让每一种认真都被看见。', use: '结尾升华' }
    ],
    mistakes: ['把技能简单等同于“熟能生巧”', '只写个人找工作，不写社会价值', '用“成绩不好才学技能”作隐含前提']
  },
  {
    id: 'sz-exam-2024',
    year: 2024,
    status: 'verified',
    statusLabel: '公开原题整理',
    title: '2024｜青年专业特长如何赋能传统职业',
    prompt: '近年来，一大批青年人利用专业特长赋能传统职业。张柏铭将自己的编程技术用在养殖业中，实现了自动化养殖；莫丽贤采用“互联网+农场+旅游”的新形式，带动了农场周边旅游的发展及其他农产品的产业链的形成；杨成兰以“非遗+生活美学”为理念，以侗布织染技艺保护与传承为使命，创立梦想工坊……他们让传统职业焕发了新的生机，唱响了一首首壮丽的“青春之歌”。上面材料引发了你怎样的感触与思考？请写一篇700字以上的文章。要求：自选角度，自拟标题，自选文体（诗歌除外），不要套作，不得抄袭。',
    requirements: '围绕青年、专业特长与传统职业更新写一篇不少于700字文章，自选角度，诗歌除外。',
    source: {
      title: '广东3+证书高职高考语文科目最近5年的作文考题（公开整理）',
      url: 'https://www.gzxlzk.com/kaoshiziliaodagang/681.html',
      note: '材料中的姓名与技术方向按公开整理原文呈现。'
    },
    keywords: ['青年担当', '专业技能', '传统职业', '创新传承', '数字技术', '乡村振兴'],
    analysis: [
      { label: '材料结构', text: '三则材料分别对应编程与养殖、互联网与农场文旅、非遗与生活美学，共同点是青年把新知识带入传统行业。' },
      { label: '核心关系', text: '青年不是脱离传统的旁观者，传统职业也不是需要被封存的旧物。创新不是推翻经验，传承也不是机械复制。' },
      { label: '高分立意', text: '真正的青春力量，是用专业能力理解现实、改造行业，让传统在现代生活中重新产生价值。' }
    ],
    directions: [
      { title: '方向一：以新知激活旧业', thesis: '技术进入传统行业，关键是解决成本、效率和体验中的真实问题。', logic: '先写传统职业的困境，再写专业工具怎样改进流程。' },
      { title: '方向二：传承需要当代转化', thesis: '非遗的生命在于被使用、被理解，而不是只被拍照留恋。', logic: '从技艺、审美、市场和年轻人的重新参与展开。' },
      { title: '方向三：青春与乡土相互成就', thesis: '青年把知识带到基层，基层也为青年提供真实舞台。', logic: '强调双向成长，避免把青年写成单方面“拯救者”。' }
    ],
    outline: {
      central: '青年专业特长的价值，不在制造全新名词，而在让传统行业解决旧问题、获得新表达、打开新空间。',
      parts: ['专业知识提供新工具', '传统行业提供真问题', '创新要尊重经验与规律', '青年在服务基层中成长'],
      counter: '技术并非万能，自动化不能替代对动物和土地的责任，流量不能替代技艺质量。'
    },
    paragraphs: [
      { label: '开头例段', text: '传统职业并不缺少价值，缺的有时是一种通向今天的方式。当编程进入养殖场、互联网连接农场与游客、生活美学走进侗布织染，青年带去的不是对传统的轻率否定，而是让旧经验重新回答新问题的能力。' },
      { label: '主体例段', text: '专业特长只有进入具体生产，才会产生真正力量。自动化养殖要先理解畜禽生长和管理流程，农场文旅要兼顾农民收益、游客体验和生态承载，非遗创新也要尊重材质、工序与文化语境。新工具可以提高效率，却不能替代对行业规律和劳动者的尊重。' },
      { label: '辩证例段', text: '赋能传统职业不等于用流量替代质量。如果镜头里只有包装后的“乡村感”，摊位后却没有稳定的产品；如果非遗只剩视觉符号，技艺仍然无人学习，那么热度来得快，也会散得快。青年真正的专业，是既能带来新方法，也愿意沉到现场补上经验。' }
    ],
    essay: {
      title: '让青春的专业，落在传统的根上',
      paragraphs: [
        '青年人如何证明自己的专业价值？答案不只在高楼里的岗位，也在养殖场、农田与传承千百年的手艺中。编程技术让养殖更精准，互联网把农场与游客连接，生活美学让传统织染进入当代空间。这些实践共同说明：青春的力量，不是与传统切割，而是用新的知识帮助传统职业重新生长。',
        '专业特长之所以能够赋能，首先因为它带来了解决问题的工具。传统行业面对的环境正在改变：单靠经验难以处理更大规模的数据，分散的农产品难以连接市场，古老技艺也容易被年轻一代误解为过时。青年把数字技术、设计思维和传播能力带入现场，能够减少重复劳动、拓宽销路、提升体验，让多年积累的经验获得新的表达方式。',
        '但赋能并不意味着青年站得更高、传统被动等待改变。养殖需要懂动物，农业需要懂土地，非遗需要懂工序和文化。技术若离开现场，就会变成漂亮但无效的方案；流量若绕过质量，也会把真实生产简化成布景。因此，青年首先要学习行业规律，尊重劳动者长期积累的判断，再让专业能力与实际需求准确对接。',
        '这种双向过程也塑造青年自身。基层没有标准答案，失败、成本、气候和人与人之间的差异都会迫使年轻人修正来自书本的想象。当一项技术真正让农户少受累、让消费者更放心、让手艺人获得合理收入，青年也在服务社会中理解了专业的边界和意义。',
        '传统需要青年，青年同样需要真实的土地与行业。让专业不只停留在展示页，而落进一条生产线、一片农田、一道老工序，青春才不会只停留在口号里。新时代的“青春之歌”，应当由知识与经验共同谱写，由创新与敬畏相互校准。'
      ]
    },
    sentenceBank: [
      { text: '真正的青春担当，不是把传统留在身后，而是让传统拥有走向未来。', use: '开头' },
      { text: '技术只有理解现实规律，才不会在真实生产面前失去力量。', use: '析例' },
      { text: '青年与基层不是单向给予，而是在解决问题中彼此成就。', use: '辩证段' }
    ],
    mistakes: ['只罗列科技工具，忽略传统行业的真实需求', '把非遗创新写成随意改造', '只赞扬青年，不讨论试错、成本和长期投入']
  },
  {
    id: 'sz-exam-2023',
    year: 2023,
    status: 'verified',
    statusLabel: '公开原题整理',
    title: '2023｜邢小颖的职业教育与“大国工匠”',
    prompt: '2014年，陕西工业职业技术学院的高职毕业生邢小颖以专业综合排名第一的成绩被推荐到清华大学基础工业训练中心任教。邢小颖进入清华后，她抓住一切学习的机会，连续七年荣获清华大学基础工业训练中心实践教学特等奖和一等奖。邢小颖深耕专业，不断学习。她着力将专业领域“大国工匠”元素融入课堂，用“工匠精神”感染学生，让他们体悟中国从制造大国迈向制造强国的自豪。请结合上述材料写一篇文章，体现你的感悟与思考。要求：请写一篇不少于700字的文章，诗歌除外。',
    requirements: '围绕职业成长、深耕技能与工匠精神写一篇不少于700字文章，诗歌除外。',
    source: {
      title: '广东3+证书高职高考语文科目最近5年的作文考题（公开整理）',
      url: 'https://www.gzxlzk.com/kaoshiziliaodagang/681.html',
      note: '公开材料中个别表述为教育资讯网整理；本页引用时保留核心事实与题意。'
    },
    keywords: ['工匠精神', '职业教育', '终身学习', '精益求精', '制造强国', '教育传承'],
    analysis: [
      { label: '材料结构', text: '材料先写高职毕业生的专业成绩，再写进入清华后的继续学习与教学成绩，最后上升到工匠精神和制造强国。' },
      { label: '关键概念', text: '工匠精神不是机械重复，而是在标准面前不满足于“差不多”，持续学习、反复检验并追求更好。' },
      { label: '高分立意', text: '职业教育同样能够成就高远价值；真正的专业成长，是把个人深耕、教学传承和国家需要连成一体。' }
    ],
    directions: [
      { title: '方向一：精益求精是专业尊严', thesis: '把一件事做到可靠，需要时间、标准和持续纠错。', logic: '从操作细节、失败复盘、质量意识展开。' },
      { title: '方向二：职业教育的多元价值', thesis: '衡量成才不能只看学历层级，更要看能力、贡献与成长空间。', logic: '联系技能成才和终身学习。' },
      { title: '方向三：小岗位连接大制造', thesis: '制造强国不是宏大口号，而由无数精确工序、敬业劳动者和专业教学共同组成。', logic: '从个体工种回到产业质量。' }
    ],
    outline: {
      central: '工匠精神不在远处的称号里，而在一个人愿意把专业标准落实到每一次教学、操作与自我更新中。',
      parts: ['职业教育能够培养高技能人才', '深耕专业需要持续学习', '教学传承把个人技艺变成公共价值', '制造强国需要千万个可靠岗位'],
      counter: '重复劳动不天然等于工匠精神；缺乏思考、标准与改进的重复只会形成消耗。'
    },
    paragraphs: [
      { label: '开头例段', text: '从高职课堂走向清华大学的基础工业训练中心，邢小颖的路径改变了人们对“成才”的狭窄想象。学历只是某一段学习的记录，真正拉开距离的，是面对专业时是否愿意长期训练、不断更新，并把可贵的标准传递给更多人。' },
      { label: '主体例段', text: '工匠精神首先体现在对“差不多”的拒绝。一个参数、一道工序、一次示范中的细小误差，放在大批量生产中可能被放大为质量问题。深耕专业不是重复旧动作，而是在每一次实践中发现问题、校准方法、形成更高标准。' },
      { label: '辩证例段', text: '工匠精神也不等于只会埋头苦干。邢小颖进入新平台后抓住机会学习，把实践经验和课堂表达结合，说明专业技能需要持续学习才能保持生命力。尊重劳动者，不仅要称赞吃苦，也要为其成长和传承提供平台。' }
    ],
    essay: {
      title: '把“做到的”变成“做好的”',
      paragraphs: [
        '在许多人的旧观念里，分数、学校层次似乎决定了一个人的高度。邢小颖的经历提供了另一种回答：一位高职毕业生依靠扎实专业进入清华大学基础工业训练中心，并多年获得实践教学肯定。真正决定她能走多远的，不是标签本身，而是她能否把“做到”不断提升为“做好”，再转化为“教会别人做好”。',
        '“做好”首先是一种对标准的敬畏。工业训练中的安全、尺寸、流程和结果都容不得含糊，课堂上的一次错误示范，可能被学生带入未来岗位。工匠精神并非一个宏大口号，它常常表现为多检查一次、多修正一处、多追问一步。对细节负责，就是对使用者负责，也是对社会质量负责。',
        '工匠精神还需要开放的学习姿态。时代变化会让设备更新、工艺升级，过去的熟练有可能被新工具替代。如果只守旧习惯，今天的技术也可能成为明天的局限。邢小颖进入新环境后继续学习，说明深耕专业不是封闭重复，而是把经验变成可以更新、可以交流、可以传承的能力。',
        '当一双经验丰富的手走上讲台，个人技艺不再只服务于自己，也在塑造下一批劳动者。教学具有放大的价值：一次认真示范，会影响无数学生怎样看待质量；一种尊重标准的态度，会进入无数车间与工地。制造大国迈向制造强国，既需要实验室中的突破，也需要千万个岗位把设计准确做出来、把产品可靠交出去。',
        '职业教育不是教育中的“将就”，高技能人才也不是发展的配角。让每一种教育都能通向专业成长，让每一位劳动者都有学习与上升的空间，才能真正形成尊重技能、重视质量的社会风气。把一件事做到最好，并让这种认真被传承，这就是工匠精神最朴素也最有力量的模样。'
      ]
    },
    sentenceBank: [
      { text: '把“做到”变成“做好”，把“做好”变成长期标准，工匠精神才有真实重量。', use: '开头' },
      { text: '学历只记录一段路，持续学习才决定一个人能否不断抵达新的高度。', use: '析例' },
      { text: '一个岗位的精度，连接着整个国家制造的质量。', use: '结尾升华' }
    ],
    mistakes: ['把工匠精神写成“吃苦重复”', '忽视职业教育背景，只泛谈努力', '不结合实际过程与标准']
  },
  {
    id: 'sz-exam-2022',
    year: 2022,
    status: 'verified',
    statusLabel: '公开原题整理',
    title: '2022｜谁更值得被关注：明星流量与劳动者价值',
    prompt: '在网络平台上，娱乐明星上传一张照片或发一条信息，立刻引来大量网友围观，关注度非常高。近年来，科学家、医务工作者、大国工匠、人民子弟兵、快递小哥等在各行各业作出突出贡献的劳动者，也越来越受到关注和推崇。对以上现象，你有什么感触和思考？请写一篇不少于700字的文章。要求：自选角度，立意自定，题目自拟，文体不限（诗歌除外）。',
    requirements: '围绕网络关注、明星与劳动者价值写一篇不少于700字文章，自选角度，诗歌除外。',
    source: {
      title: '广东3+证书高职高考语文科目最近5年的作文考题（公开整理）',
      url: 'https://www.gzxlzk.com/kaoshiziliaodagang/681.html',
      note: '公开整理文本中“人民子弟兵”在个别转载中误作“人民弟子兵”，本页按正确表述呈现。'
    },
    keywords: ['流量与价值', '劳动尊严', '社会关注', '偶像选择', '公共传播', '青年价值'],
    analysis: [
      { label: '材料关系', text: '材料不是简单否定明星，而是把“容易获得关注的人”和“默默贡献的劳动者”放在一起，讨论社会注意力和价值评价。' },
      { label: '核心辨析', text: '关注明星属于正常文化消费，问题在于注意力是否被流量垄断，贡献是否因缺少镜头而被忽视。' },
      { label: '高分立意', text: '一个成熟社会既允许多元娱乐，也应让真实贡献获得与其价值相称的尊重，让注意力不被热度单一支配。' }
    ],
    directions: [
      { title: '方向一：流量不是价值尺', thesis: '关注度高只说明传播广，不等于贡献大或品格高。', logic: '区分热度、知名度和社会价值。' },
      { title: '方向二：让劳动者被看见', thesis: '尊重劳动者，不只在节日赞美，也要在制度、待遇与日常传播中体现。', logic: '从科学家、医务工作者、工匠、军人、快递骑手展开。' },
      { title: '方向三：青年如何选择偶像', thesis: '偶像可以多元，但青年应学会看见真实能力、责任与长期贡献。', logic: '把审美喜好与价值判断分开，避免非黑即白。' }
    ],
    outline: {
      central: '关注谁，体现一个社会在珍视什么；健康的价值生态不是取消娱乐，而是不让流量遮蔽真实贡献。',
      parts: ['娱乐内容满足合理文化需求', '流量机制容易放大可见度差距', '普通劳动者构成社会运行的基础', '平台与公众应共同改善价值排序'],
      counter: '反对唯流量不是排斥明星，而是反对把流量当作唯一标准。'
    },
    paragraphs: [
      { label: '开头例段', text: '一张自拍可以迅速占据热搜，一颗卫星升空、一场手术成功、一辆快递车穿过暴雨，却未必获得同样的目光。材料提醒我们：网络让所有人都拥有被看见的机会，但“被看见”并不自动等于“更重要”。一个社会的注意力，应当能容纳娱乐，也应当给真实贡献留出位置。' },
      { label: '主体例段', text: '劳动者受到越来越多关注，是价值认知的一次回归。科学家的长期实验、医生的专业守护、工匠对精度的坚持、军人的守边、快递员的日常奔波，共同构成社会正常运转的基础。他们的贡献不一定即时可见，却常在关键时刻显现出不可替代的分量。' },
      { label: '辩证例段', text: '尊重劳动者并不意味着把娱乐明星天然放在对立面。好的影视、音乐和舞台同样能够丰富精神生活，个人选择喜欢的公众人物也是自由。真正需要警惕的是流量垄断价值判断，让一部分人因掌握传播技巧而被无限放大，另一部分人的长期贡献却无人知晓。' }
    ],
    essay: {
      title: '让目光回到真实的价值',
      paragraphs: [
        '网络时代，关注是一种资源。一次转发、一个热搜、一段视频，都在告诉社会“什么值得被看见”。明星发布生活动态获得大量围观，本身并不可怕；真正值得思考的是，当娱乐性内容几乎占满注意力时，我们是否还能看见那些托举日常生活的人。',
        '科学家、医务工作者、大国工匠、人民子弟兵和快递小哥被更多关注，说明公众正在重新认识“价值”的来源。热度常来自瞬间的新鲜感，价值却往往产生于长时间的专业积累和默默承担。一项技术可能经历数年试验，一名医生需要日夜面对不确定，一名工匠要把误差控制到极小，一位快递员要在风雨中完成最后一公里。这些工作不总有戏剧性，却支撑着社会每一个普通日子的稳定。',
        '当然，批判唯流量，不意味着取消正常的文化娱乐。明星通过作品提供美感与陪伴，粉丝表达喜爱也没有天然错误。成熟的态度不是把世界分成“追星”和“奉献”两个高低阵营，而是建立多元尺度：我们可以欣赏一个人的才艺，也应当知道表演光环不等于公共贡献；可以关注一段轻松内容，也不应让注意力被商业算法完全接管。',
        '平台的推荐规则在其中负有重要责任。如果系统只奖励情绪刺激与商业转化，认真、专业、温暖的内容就容易被挤出视线。平台应在推荐之外提供可信榜单、公共议题入口和知识内容扶持，让不同领域都有获得关注的机会。学校和家庭也需要帮助青年提高媒介素养，学会追问：这条内容为什么被推给我？它真的重要吗？谁在默默工作却没有镜头？',
        '一个健康的社会，不是要所有人都成为同一种偶像，而是让不同价值得到公平表达。我们可以喜欢星光，也应学会为实验室的灯、深夜的诊室、车间里的灯光和雨中的配送车停留目光。当社会的关注不再只追逐喧闹，而是能承认沉默的贡献，流量才会从刺激走向连接，成为推动公共进步的力量。'
      ]
    },
    sentenceBank: [
      { text: '流量记录被看见的次数，却不能自动衡量贡献的分量。', use: '中心句' },
      { text: '尊重劳动者，不是把他们临时请上热搜，而是让他们的价值进入日常评价。', use: '深化句' },
      { text: '一个社会关注什么，终将影响它培养什么样的青年。', use: '结尾' }
    ],
    mistakes: ['全盘否定明星与娱乐', '只写劳动者伟大，不回应“关注度”机制', '把热爱偶像等同于错误价值观']
  },
  {
    id: 'sz-exam-2021',
    year: 2021,
    status: 'verified',
    statusLabel: '公开原题整理',
    title: '2021｜女排精神：团队协作与永不放弃',
    prompt: '中国女排2019年，女排世界杯比赛中，以11连胜夺冠，给新中国成立70周年庆典献上了一份厚礼，女排精神再次受到追捧。主教练郎平曾说：“我当主教练对自己的要求是首先要把女排精神传承下去，女排精神，就是团队精神，大家永不放弃的精神。”你对以上材料有怎样的感触和思考？要求自选角度，立意自定，请写一篇不少于700字的文章。',
    requirements: '围绕女排精神、团队协作与永不放弃写一篇不少于700字文章，自选角度。',
    source: {
      title: '广东3+证书高职高考语文科目最近5年的作文考题（公开整理）',
      url: 'https://www.gzxlzk.com/kaoshiziliaodagang/681.html',
      note: '公开整理文本存在少量错字，本页依据通行语句校正。'
    },
    keywords: ['女排精神', '团队精神', '永不放弃', '拼搏', '协作', '胜负观'],
    analysis: [
      { label: '材料结构', text: '11连胜夺冠是结果，郎平对团队和永不放弃的概括是精神内核。写作不能只写赢，要解释团队为何能够持续坚持。' },
      { label: '概念辨析', text: '永不放弃不是拒绝调整，而是方向明确后不断复盘、修正和承担；团队精神不是抹去个人，而是让每个角色彼此托举。' },
      { label: '高分立意', text: '真正的团队精神，是把个人能力融入共同目标，并在低谷时仍以行动补位、以复盘坚持。' }
    ],
    directions: [
      { title: '方向一：协作让个体能力放大', thesis: '共同目标需要分工、信任和补位，个人价值在协作中更完整。', logic: '从训练、比赛到校园小组和社会合作。' },
      { title: '方向二：永不放弃包含理性调整', thesis: '坚持不是盲目重复，而是在困难中复盘方法、继续行动。', logic: '“不放弃目标”与“会调整方法”结合。' },
      { title: '方向三：胜负之外的精神财富', thesis: '女排精神不只属于冠军时刻，也属于失败后的训练和普通人面对挫折的选择。', logic: '超越唯成绩论。' }
    ],
    outline: {
      central: '女排精神的重量不只在冠军奖杯，而在共同目标、彼此信任与持续修正构成的长期能力。',
      parts: ['团队协作整合不同能力', '永不放弃需要理性复盘', '团队并不抹去个人', '普通人的日常也需要女排精神'],
      counter: '强调精神不能忽视科学训练、伤病保护和保障体系，不能把困难浪漫化。'
    },
    paragraphs: [
      { label: '开头例段', text: '赛场上最后一分的掌声很响，但女排精神真正形成于此前无数次传球、失误、复盘和重新站定。它不只属于十一连胜的冠军瞬间，更属于众人在压力中仍相信彼此、在困难后仍愿意调整和继续的共同选择。' },
      { label: '主体例段', text: '团队精神不是每个人做相同的事，而是不同位置都承担不可替代的责任。主攻要果断，二传要判断，防守要补位，教练要规划。真正成熟的合作不是没有失误，而是有人失误时，其他人愿意用行动把缺口补上，而不是把责任推给一个人。' },
      { label: '辩证例段', text: '永不放弃也不等于咬牙重复错误方法。反复训练若缺少复盘，只会消耗身体和信心。女排精神的完整含义，是目标坚定、方法科学、彼此信任。尊重运动员的伤病和成长规律，比把“苦”本身当成美德更重要。' }
    ],
    essay: {
      title: '赢了之外：女排精神如何走出赛场',
      paragraphs: [
        '中国女排在世界杯上以11连胜夺冠，令人看到竞技体育的高光。但郎平对女排精神的解释格外朴素：团队精神，大家永不放弃。真正值得学习的，不只是怎样赢得比赛，更是怎样让一群人面对压力仍然成为一个整体。',
        '团队的价值在于让不同能力形成合力。一个球队不可能只有得分的人，还需要传球、防守、分析和保障；一个社会也不可能只靠少数高光角色运转。当每个人清楚共同目标，又尊重自己的职责，个体不必样样完美，却能在合作中形成超出个人的力量。信任不是相信别人永远不犯错，而是愿意在失误发生后共同承担、寻找修正办法。',
        '永不放弃同样需要理性。胜利不会因为喊口号自动到来，长期训练、科学方法和不断复盘才是坚持的内容。当一条路径已经证明无效，调整并不是放弃目标；承认疲惫和伤病，也不是软弱。真正有韧性的团队，既能在低谷中不散，也敢于承认问题、改变自己。',
        '女排精神之所以能走出赛场，是因为普通人也会面对自己的“关键分”：一次考试失利、一次实验失败、一个团队陷入争执。此时，与其等待奇迹，不如把目标拆小，把责任做好，把下一次行动落到今天。个人无法决定所有结果，却可以选择不在困难面前否定自己，也不在失败后否定同伴。',
        '冠军会被刷新，时代也会变化，但协作、反思和坚持不会失去价值。我们向女排学习，不是要求每个人成为运动员，而是学会在共同任务中相互托举，在面对压力时保持清醒和行动。比分记录一场比赛，精神却影响一代人如何面对人生的漫长赛程。'
      ]
    },
    sentenceBank: [
      { text: '团队不是人数相加，而是每个人愿意在关键时刻为共同目标补位。', use: '主体' },
      { text: '真正的永不放弃，不是拒绝改变，而是不放弃目标、不拒绝修正。', use: '辩证' },
      { text: '冠军终会成为历史，精神却可以在普通生活里继续上场。', use: '结尾' }
    ],
    mistakes: ['把永不放弃等同于硬扛', '只写比赛，不联系现实', '把团队精神写成取消个人差异']
  },
  {
    id: 'sz-exam-2020',
    year: 2020,
    status: 'verified',
    statusLabel: '公开原题整理',
    title: '2020｜传统手艺人的坚守与文化传承',
    prompt: '捏面人、做糖人、雕刻、剪纸，传统手工人赚钱不多，在这充满诱惑的世界上，他们依然在坚守，唯恐这门手艺失传。尽管生活清苦，但是他们却说：“手艺传到我这里不能断”“我也想过转行，但是舍不得这种文化和历史味道”“我这辈子，就做这一件事，我的心就跟它连在一起了”。你对以上材料有怎样的感触和思考？请写一篇不少于700字的文章。要求：自选角度，立意自定，题目自拟，文体不限（诗歌除外）。',
    requirements: '围绕传统手艺人的坚守、文化传承与现实处境写一篇不少于700字文章，自选角度，诗歌除外。',
    source: {
      title: '广东3+证书高职高考语文科目最近5年的作文考题（公开整理）',
      url: 'https://www.gzxlzk.com/kaoshiziliaodagang/681.html',
      note: '公开整理文本保留了手艺人的口述片段。'
    },
    keywords: ['传统手艺', '文化传承', '坚守', '匠心', '现实困境', '创新发展'],
    analysis: [
      { label: '材料结构', text: '材料既写手艺人的清苦与坚守，也写他们舍不得的“文化和历史味道”。矛盾在于现实收益与文化价值的落差。' },
      { label: '核心辨析', text: '传承不能只靠个人清贫奉献，也不能把传统变成脱离生活的表演。真正保护既要尊重技艺，也要让手艺人获得体面收入。' },
      { label: '高分立意', text: '文化传承需要个人的长期坚守，更需要市场、教育、制度和创新共同托举，让手艺在生活中继续被使用。' }
    ],
    directions: [
      { title: '方向一：守住文化根脉', thesis: '手艺承载地方记忆、审美和生活方式，技艺消失也意味着文化经验消失。', logic: '从具体工序、地方材料和代际记忆展开。' },
      { title: '方向二：让坚守不再孤独', thesis: '保护传统不能只歌颂清贫，应当改善传承人的收入、教育和社会支持。', logic: '从市场、版权、展演、校园和数字记录展开。' },
      { title: '方向三：创新而非猎奇', thesis: '传统需要进入当代生活，但创新必须尊重工艺规律与文化语境。', logic: '把创新与娱乐化、符号堆砌作对比。' }
    ],
    outline: {
      central: '传统手艺的未来，不能只靠一双手在清贫中坚持，而要让技艺在使用、尊重和合理回报中获得新生。',
      parts: ['手艺保存独特文化经验', '手艺人的坚守是传承起点', '单靠个人牺牲难以持续', '教育、市场与创新形成共同支持'],
      counter: '创新不是把非遗换成流量标签；若技艺消失，剩下的符号也没有生命力。'
    },
    paragraphs: [
      { label: '开头例段', text: '一双手、一把刀、一块面或一张红纸，看似简单的手艺背后，是一个地方理解世界的方式。传统手艺人守着的不只是一门谋生技术，更是祖辈留下的审美、记忆与生活温度。正因如此，传承不能只用一句“向他们致敬”结束。' },
      { label: '主体例段', text: '手艺人的坚守让文化没有在时间中中断，但传承不能长期建立在个人清苦之上。如果年轻人学会一门技艺后无法获得稳定收入，再庄严的责任也难以持续。社会应帮助手艺进入课堂、展馆、文创、旅游与数字记录，同时保障原创者署名、版权和合理收益。' },
      { label: '辩证例段', text: '创新能让传统与今天相遇，却不能只保留漂亮外壳。把传统图案贴上潮流商品，却忽略材料、工艺和文化含义，看似热闹，实则可能削弱技艺；只有既尊重工序，又理解当代使用需求，创新才会成为传承的延伸。' }
    ],
    essay: {
      title: '别让文化只靠清贫来坚守',
      paragraphs: [
        '捏面人、做糖人、雕刻与剪纸，许多传统手艺并不起眼，却把普通人的生活智慧、地方审美和代际记忆留在了一双手上。手艺人说“手艺传到我这里不能断”，这份责任感令人动容。但如果我们只把他们的坚守写成感人事迹，却不改变他们面临的现实处境，文化传承仍然会越来越轻。',
        '传统手艺的价值，首先在于它不可替代的文化经验。机器能复制形状，却未必能替代对手感、材料和时间的理解；网络能传播图像，却不一定能让观众知道一件作品经历多少次失败。技艺中保存着人与土地、节庆、家庭生活之间的关系，这种关系一旦消失，仅凭几张图片和标签很难复原。',
        '然而，传承不能只依靠个人不计回报。手艺人生活在现实市场中，需要收入、医疗和生活保障。如果社会一边赞美其清贫，一边又不给作品合理价格，年轻人自然难以进入。政府可以通过公共服务、知识产权和传承人支持减轻压力，学校可以让学生真正动手而非只在节日拍照，平台也应帮助手艺人讲清工艺、获得公平分成。',
        '让传统进入现代生活也要有分寸。创新可以改变包装、使用场景与传播方式，却不能把复杂技艺简化为消费符号。设计者先要理解材料与工序，创新者也要尊重手艺人作为创作主体的尊严。只有“老手艺”能够在现代生活中继续被使用、被理解、被合理购买，传承才不是陈列柜里的静态标本。',
        '文化不是只能靠回忆保存的过去，它需要今天的人继续选择。我们尊重手艺人，不应只感动于“一辈子就做这一件事”，还要为他们创造不必以清贫为代价的未来。当坚守获得现实支持，当传统在创新中保留根脉，一门手艺才可能真正传到更远的地方。'
      ]
    },
    sentenceBank: [
      { text: '手艺人的坚守值得敬重，但文化传承不能永远建立在个人清贫之上。', use: '中心论点' },
      { text: '传统进入现代生活不是变成符号，而是让技艺继续被理解和使用。', use: '创新段' },
      { text: '让一门手艺有未来，就要让守护它的人有尊严。', use: '结尾' }
    ],
    mistakes: ['只赞美坚守，不分析现实困境', '把所有创新都等同于传承成功', '将传统手艺描述为完全脱离当代生活']
  }
];

/*
 * 文脉商声 · 独立修辞库
 * 每个修辞条目均包含定义、表达效果、典型例句、例句解释、直接可用例段、使用边界与仿写题。
 */
window.RHETORIC_BANK = [
  {
    id: 'metaphor',
    name: '比喻',
    group: '形象类',
    glyph: '喻',
    cue: '用熟悉事物照亮陌生特征',
    definition: '抓住两种事物的相似点，用具体、熟悉的喻体说明抽象或陌生的本体，使读者迅速形成画面。',
    effect: '化抽象为具体、化陌生为熟悉，同时把作者对事物的理解方式带进语言。',
    example: '问君能有几多愁？恰似一江春水向东流。',
    source: '李煜《虞美人》',
    analysis: '“愁”本是抽象情绪，词人以“一江春水”作喻，把愁的深长、连绵与难尽同时写出来。',
    paragraph: '真正持久的创新，不是夜空里转瞬即逝的烟花，而更像一条穿过山谷的溪流：它不靠一时喧响证明自己，却在漫长岁月里不断改变土地的形状。',
    use: '适合放在开头、概念解释或抽象观点之后，用具体意象帮助读者理解。',
    caution: '喻体和本体必须确有共同点；比喻之后最好补事实或机制，避免只留下漂亮修辞。',
    prompt: '为“长期主义”写一个比喻，并续写两句解释它为什么不是“短期冲刺”。',
    accent: '#356f67',
    soft: '#e4f1ed'
  },
  {
    id: 'personification',
    name: '拟人',
    group: '形象类',
    glyph: '拟',
    cue: '让景物拥有人的动作和情态',
    definition: '把非人事物当作具有思想、感情或动作的人来写，使景物与作者情感发生联系。',
    effect: '增强亲切感与画面感，让静物、环境或抽象概念活动起来。',
    example: '感时花溅泪，恨别鸟惊心。',
    source: '杜甫《春望》',
    analysis: '花鸟本无人的情绪，诗人却写它们“溅泪”“惊心”，把家国之痛投射到眼前景物。',
    paragraph: '图书馆闭馆前，最后一排灯还醒着。它们把影子轻轻按在书页上，像在替白天来不及读完的人，多守一会儿安静。',
    use: '常用于场景开头、散文细节和品牌故事，用动作代替直接抒情。',
    caution: '拟人的动作要与事物原本特征相通；不要把无生命对象写得过度幼态化。',
    prompt: '写一个“旧书桌或台灯仍醒着”的拟人片段，不出现“温暖”“感动”等直接评价词。',
    accent: '#8a5d2c',
    soft: '#f7ecdd'
  },
  {
    id: 'hyperbole',
    name: '夸张',
    group: '形象类',
    glyph: '夸',
    cue: '有意超越现实尺度以强化感受',
    definition: '故意扩大或缩小事物的数量、程度、速度或空间，用超出日常经验的尺度表达强烈感受。',
    effect: '制造鲜明印象、强化情感和画面张力，常与比喻、想象结合。',
    example: '飞流直下三千尺，疑是银河落九天。',
    source: '李白《望庐山瀑布》',
    analysis: '“三千尺”与“银河落九天”并非测量数据，而是用超越现实的尺度写瀑布的高险与壮阔。',
    paragraph: '下课铃响后，整栋教学楼像突然松了一口气：楼梯上的人潮一分钟内漫到操场，笑声把午后的困倦推到九霄云外。',
    use: '适合写感受、场面和人物心理，用来增强节奏和画面冲击。',
    caution: '新闻、科普、商品说明中的数量不可夸张；事实信息必须回到真实数据。',
    prompt: '把“今天食堂排队的人很多”改写成夸张句，再补一句真实原因，避免失真。',
    accent: '#b25a3f',
    soft: '#fae9e1'
  },
  {
    id: 'synesthesia',
    name: '通感',
    group: '形象类',
    glyph: '通',
    cue: '让五种感官彼此借用',
    definition: '把视觉、听觉、嗅觉、味觉、触觉等不同感官体验打通，用一种感官词描写另一种感官。',
    effect: '创造新鲜感受，使抽象情绪或细微氛围变得可触、可听、可见。',
    example: '微风过处，送来缕缕清香，仿佛远处高楼上渺茫的歌声似的。',
    source: '朱自清《荷塘月色》',
    analysis: '清香本属于嗅觉，作者却用“渺茫的歌声”写它，让若断若续、若有若无的感受变得可听。',
    paragraph: '老屋午后的光是有声音的：它从木窗斜进来，落在茶杯边缘，发出细而慢的金色回响。',
    use: '适合写音乐、气味、光线、季节和细腻情绪，能迅速提升语言质感。',
    caution: '通感要基于真实体验，不能为了新奇随意拼接感官词语。',
    prompt: '分别用听觉写“甜”、用触觉写“月光”，各写一句，并说明联想依据。',
    accent: '#6c5b8b',
    soft: '#eee9f5'
  },
  {
    id: 'parallelism',
    name: '排比',
    group: '结构类',
    glyph: '排',
    cue: '三个以上相近句式形成推进',
    definition: '把三个或三个以上结构相近、语气一致、意义相关的短语或句子排列起来，形成层层推进。',
    effect: '增强语势、节奏和层次感，适合概括并列角度或反复强化中心论点。',
    example: '少年智则国智，少年富则国富，少年强则国强。',
    source: '梁启超《少年中国说》',
    analysis: '三个句子结构相同而中心词逐层展开，把少年与国家的关系写得铿锵有力。',
    paragraph: '读书让我们看见他人的生活，写作让我们整理自己的判断，实践让我们检验纸上的答案；三者相连，知识才不会停在笔记本里。',
    use: '适合开头并列设问、主体段分角度、结尾提出行动，但每句都要有实际内容。',
    caution: '排比不是同义词重复；三条之间应有层次或角度差异，不能只换几个说法。',
    prompt: '围绕“人与人之间的理解”，写一组三条排比，分别落到“听、问、做”。',
    accent: '#456d99',
    soft: '#e7eff8'
  },
  {
    id: 'antithesis',
    name: '对偶',
    group: '结构类',
    glyph: '偶',
    cue: '对称结构形成凝练张力',
    definition: '把字数相等、结构相似、意义相联的两个短语或句子成对排列，形成均衡凝练的表达。',
    effect: '整齐匀称、节奏鲜明，在对称中呈现关联、映照或反差。',
    example: '两个黄鹂鸣翠柳，一行白鹭上青天。',
    source: '杜甫《绝句》',
    analysis: '上下句数量、动作、颜色与空间相互对应，画面明净而富有层次。',
    paragraph: '规则让陌生人敢于合作，信誉让合作者愿意再来；前者划清底线，后者延伸远方。',
    use: '适合观点对照、标题拟写、议论文分论点和结尾概括。',
    caution: '现代议论不必追求古诗般严苛对仗，但结构要相应，不能为了对称扭曲事实。',
    prompt: '以“速度与质量”为主题写一组对偶句，要求上下句各有独立判断。',
    accent: '#39747a',
    soft: '#e3f1f2'
  },
  {
    id: 'repetition',
    name: '反复',
    group: '结构类',
    glyph: '反',
    cue: '有意重复词语或句子强化情绪',
    definition: '为了突出某种情感或意义，有意让同一词语、短句或段落反复出现。',
    effect: '加强语势、制造回环节奏，让读者注意核心情绪或关键问题。',
    example: '沉默呵，沉默呵！不在沉默中爆发，就在沉默中灭亡。',
    source: '鲁迅《记念刘和珍君》',
    analysis: '“沉默呵”反复出现，既写出压抑与愤怒，也为后文“爆发/灭亡”的选择蓄势。',
    paragraph: '我们总说要看见具体的人：看见他加班后的疲惫，看见她转身前的不舍，看见一次选择背后难以言说的代价。',
    use: '适合情感高潮、段首强调、演讲式结尾和议论中的关键词回扣。',
    caution: '重复次数不是越多越好；每次出现应推动情绪或论证前进。',
    prompt: '围绕“别让口号遮住事实”写三句递进式反复，不得连续使用三个相同形容词。',
    accent: '#8b554d',
    soft: '#f7e8e5'
  },
  {
    id: 'contrast',
    name: '对比',
    group: '结构类',
    glyph: '比',
    cue: '把相反或相异的两面并列呈现',
    definition: '把两个相反、相对或差异明显的事物放在一起比较，使特征与价值更鲜明。',
    effect: '突出矛盾、说明变化、形成判断，适合直接组织议论文论证。',
    example: '朱门酒肉臭，路有冻死骨。',
    source: '杜甫《自京赴奉先县咏怀五百字》',
    analysis: '一墙之隔的两幅生活图景形成强烈反差，无须评论，社会不公已清晰显现。',
    paragraph: '热搜不断缩短我们的注意力，一本好书却要求人安静坐上一个下午；前者用速度制造兴奋，后者用时间留下变化。',
    use: '适合写“流量与价值”“效率与公平”“短期收益与长期责任”等关系型议题。',
    caution: '对比要建立在同一维度；把不同条件的事物强行比较，会制造虚假反差。',
    prompt: '用对比手法写一段 150 字短文，比较“即时满足”与“长期积累”。',
    accent: '#a45c49',
    soft: '#fae9e3'
  },
  {
    id: 'foil',
    name: '衬托',
    group: '结构类',
    glyph: '衬',
    cue: '以次写主或以反写正',
    definition: '用次要事物描写主要对象，或用相反情景强化主体特征，分为正衬与反衬。',
    effect: '不直接下结论，却能突出主体的品格、气氛或变化。',
    example: '蝉噪林逾静，鸟鸣山更幽。',
    source: '王籍《入若耶溪》',
    analysis: '蝉鸣与鸟叫本是有声，诗人却借声音写“逾静”“更幽”，以动衬静。',
    paragraph: '车站里，广播声、行李箱的滚轮声和告别声交织在一起，她却只听见父亲那句轻轻的“到了发消息”。周围的嘈杂，反而让这句叮嘱格外清楚。',
    use: '适合人物出场、场景渲染、情感细节和议论文以反例衬正面观点。',
    caution: '陪衬材料不能喧宾夺主；写完后要检查读者是否能明确感到主体。',
    prompt: '写一个“以喧闹衬安静”的校园片段，最后用人物动作收束。',
    accent: '#5d7485',
    soft: '#e9f0f4'
  },
  {
    id: 'rhetorical-question',
    name: '设问',
    group: '语气类',
    glyph: '问',
    cue: '自问自答，引导读者进入问题',
    definition: '先提出问题，再给出答案或展开分析，以问题带动内容和思考。',
    effect: '制造悬念、突出论点、梳理层次，使议论过程更有推进感。',
    example: '问渠那得清如许？为有源头活水来。',
    source: '朱熹《观书有感·其一》',
    analysis: '先问塘水为何清澈，再回答因为有活水不断流入，借景说明学习需要持续输入。',
    paragraph: '真正的独立思考从哪里开始？不是从急着说“我不同意”开始，而是从分清事实、判断和情绪开始。只有先知道自己在回答什么问题，观点才不是情绪的回声。',
    use: '适合议论文开头、分论点引入、段落转折和课堂演讲。',
    caution: '问题必须真实、具体，答案要回应问题，不能“问一套、答一套”。',
    prompt: '以“为什么熟悉不等于理解”为设问开头，写一段 180 字议论。',
    accent: '#426f98',
    soft: '#e6eff8'
  },
  {
    id: 'rhetorical-question-negative',
    name: '反问',
    group: '语气类',
    glyph: '诘',
    cue: '用问句表达更坚定的判断',
    definition: '只提出问句而不直接作答，答案已包含在问句之中，用来加强语气。',
    effect: '比直接陈述更有力量，常用于强调不容回避的事实、责任或结论。',
    example: '人非生而知之者，孰能无惑？',
    source: '韩愈《师说》',
    analysis: '“孰能无惑”表面是问，实际强调人人都会有疑惑，从而引出从师学习的必要。',
    paragraph: '当一条未经核实的消息被转发上千次，我们还能只把它当作“随手一点”吗？每一次转发都在为它增加可信度，也在放大可能造成的伤害。',
    use: '适合议论文结尾、批驳错误观点、演讲中强化公共责任。',
    caution: '反问不能替代证据；连续使用过多会显得咄咄逼人，需与事实分析配合。',
    prompt: '围绕“转发前先核验”写一个反问句，并在前文补两条事实依据。',
    accent: '#76558d',
    soft: '#eee8f4'
  },
  {
    id: 'metonymy',
    name: '借代',
    group: '形象类',
    glyph: '代',
    cue: '借相关事物代替本体',
    definition: '不直接说出人或事物名称，而借与其密切相关、具有代表性的另一名称代替。',
    effect: '使表达简洁、形象，突出事物特征，也能形成文化意味。',
    example: '谈笑间，樯橹灰飞烟灭。',
    source: '苏轼《念奴娇·赤壁怀古》',
    analysis: '“樯橹”本指船桅与船桨，这里代指曹操水军战船，以局部代整体。',
    paragraph: '操场边，红马甲正在为新生指路；教学楼里，白大褂式的志愿者袖标穿梭不停。那一片忙碌的颜色，让初来乍到的人不再慌张。',
    use: '适合写人物群像、城市生活、校园场景和品牌视觉表达。',
    caution: '借代关系必须读者能懂；正式说明和专业文本中仍应给出准确名称。',
    prompt: '用“粉笔灰”或“蓝灯牌”写一个借代句，说明所代对象与表达效果。',
    accent: '#9a6b32',
    soft: '#f7eddf'
  },
  {
    id: 'quotation',
    name: '引用',
    group: '材料类',
    glyph: '引',
    cue: '借经典、事实或他人原话增加依据',
    definition: '在表达中引用名言、诗文、数据、法规、访谈或研究原文，为观点增加证据或文化厚度。',
    effect: '提高可信度与论证分量，也能让古人与今人的思想发生对话。',
    example: '天行健，君子以自强不息。',
    source: '《周易》',
    analysis: '引用传统经典解释奋斗精神时，还要写清它如何落到当代学习、科研或职业选择中，不能只摆名句。',
    paragraph: '“天行健，君子以自强不息”并不是要求人永不疲惫地奔跑。对今天的青年而言，自强既包含遇到失败后重新出发，也包含承认能力边界、寻找方法并持续更新自己。',
    use: '适合议论文开头、分论点支撑、文化类作文和人物评论。',
    caution: '引用必须核准作者、出处和原文语境；不能把网络误传句子当作名人名言。',
    prompt: '引用一条与“学习”有关的经典原句，写一段 200 字议论，必须包含自己的解释。',
    accent: '#83623b',
    soft: '#f5ecdf'
  },
  {
    id: 'pun',
    name: '双关',
    group: '含蓄类',
    glyph: '双',
    cue: '一词兼顾两层含义',
    definition: '借助语音或语义条件，让同一词语在同一语境中同时关涉两种意思。',
    effect: '含蓄机智、耐人寻味，能增强标题、广告语和文学语句的趣味。',
    example: '东边日出西边雨，道是无晴却有晴。',
    source: '刘禹锡《竹枝词》',
    analysis: '“晴”既指天气晴朗，又谐音“情”指感情，表面写天气，内里写若有若无的情意。',
    paragraph: '这家社区书店把“旧书流通计划”取名为“让知识有回音”。回音既是书重新被翻开时的声响，也是一个人读过后把理解传给下一个人的回应。',
    use: '适合拟标题、品牌口号、叙事伏笔和需要余味的结尾。',
    caution: '双关不能靠生硬谐音；两层意思都要自然成立，公共信息中应避免造成误解。',
    prompt: '为校园“旧书交换”活动拟一个双关标题，并写出两层含义。',
    accent: '#6b648c',
    soft: '#eeedf6'
  },
  {
    id: 'symbolism',
    name: '象征',
    group: '含蓄类',
    glyph: '象',
    cue: '以具体物象承载抽象精神',
    definition: '借助具体事物或形象，寄托某种抽象思想、品格、情感或文化观念。',
    effect: '把抽象价值转化为可感形象，使主题含蓄而深远。',
    example: '已是悬崖百丈冰，犹有花枝俏。',
    source: '毛泽东《卜算子·咏梅》',
    analysis: '梅花在冰雪中开放，象征面对困境仍保持坚韧、乐观与担当的品格。',
    paragraph: '校史馆门前那棵老槐树，每年春天都比周围晚几天抽芽。它从不争最早的一片绿，却总能把浓荫留到六月。许多老师和学生把毕业前的合影选在树下，仿佛也在和一种慢一点、稳一点的力量告别。',
    use: '适合散文意象、品牌故事、人物精神提炼和结尾升华。',
    caution: '象征意义应在前后文中获得支撑，不能只贴一枚“象征成功”的标签。',
    prompt: '选择一个校园物件，写 180 字片段，让它象征“陪伴”或“坚持”。',
    accent: '#557665',
    soft: '#e8f1eb'
  },
  {
    id: 'intertextual-parallel',
    name: '互文',
    group: '结构类',
    glyph: '互',
    cue: '上下文相互补充见义',
    definition: '相邻语句中的词语彼此呼应、互相补充，意义要合起来理解，而不是逐词分写。',
    effect: '语言凝练、结构紧凑，能扩大画面容量并形成文化韵味。',
    example: '秦时明月汉时关，万里长征人未还。',
    source: '王昌龄《出塞》',
    analysis: '“秦时明月汉时关”不能理解成秦朝月亮照汉朝关口，而是秦汉以来的明月与边关共同构成漫长边塞历史。',
    paragraph: '老街的砖瓦与河岸的灯火彼此映照：砖瓦记得明清商旅的脚步声，灯火记录今天游客与居民的晚归。历史并未远去，它就在一砖一瓦、一明一暗之间继续生长。',
    use: '适合文化散文、传统建筑、双线叙事和具有历史纵深的议论。',
    caution: '互文必须让上下文真正互补；普通并列句不能随意冠以互文之名。',
    prompt: '写两句具有互补关系的校园画面，一句写时间，一句写空间。',
    accent: '#5d728d',
    soft: '#e9eff6'
  },
  {
    id: 'anadiplosis',
    name: '顶真',
    group: '结构类',
    glyph: '顶',
    cue: '上句结尾成为下句开头',
    definition: '用前一句结尾的词语作后一句开头，使句子首尾蝉联、层层相接。',
    effect: '形成流畅、明快的连锁节奏，适合表现因果传递和持续推进。',
    example: '归来见天子，天子坐明堂。',
    source: '《木兰诗》',
    analysis: '“天子”既是上一句的宾语，又成为下一句的主语，叙述顺畅而节奏紧凑。',
    paragraph: '阅读让一个人看见更广阔的世界，世界又让他产生新的问题，问题推动他继续寻找证据，证据最终改变他理解世界的方式。',
    use: '适合过程说明、议论推动、演讲结尾和需要连锁感的段落。',
    caution: '顶真不能为了形式绕圈；每一次衔接都应让内容前进。',
    prompt: '以“行动—结果—责任”为链条写一段顶真句，不少于三层。',
    accent: '#397777',
    soft: '#e3f2f1'
  },
  {
    id: 'chiasmus',
    name: '回环',
    group: '结构类',
    glyph: '环',
    cue: '词语顺序往返形成回环',
    definition: '让前一句的结尾成为后一句的开头，或让词语按相反顺序重复，形成往返照应。',
    effect: '句式精巧、富有哲思，适合表达相互依存或辩证关系。',
    example: '信言不美，美言不信。',
    source: '《老子》第八十一章',
    analysis: '“信言”和“美言”位置反转，形成简洁有力的判断：真实的话未必动听，动听的话未必真实。',
    paragraph: '规则守护信任，信任也让规则获得生命。人们遵守规则，不只是因为害怕惩罚，更是因为相信守规则会让彼此的生活更可预期。',
    use: '适合金句写作、辩证议论、品牌宣言和标题拟写。',
    caution: '回环要服务于思想对照，不能沦为文字游戏。',
    prompt: '为“科技与人文”写一组回环句，表达二者互相校正。',
    accent: '#6f5f86',
    soft: '#eeeaf4'
  },
  {
    id: 'increment',
    name: '层递',
    group: '结构类',
    glyph: '层',
    cue: '按程度、范围或逻辑逐级推进',
    definition: '按照由小到大、由浅入深、由轻到重或相反的顺序排列内容，使意义逐层加深。',
    effect: '逻辑清楚、气势渐强，适合论证从现象走向本质、从个人走向社会。',
    example: '不积跬步，无以至千里；不积小流，无以成江海。',
    source: '荀子《劝学》',
    analysis: '从“跬步”到“千里”、从“小流”到“江海”，范围逐层扩大，说明积累的重要。',
    paragraph: '一次核验，可以纠正自己的一条误判；十次核验，可以让一个班级少一些谣言；当核验成为共同习惯，网络公共空间才会多一点可依靠的秩序。',
    use: '适合议论段落“个人—学校—社会”的递进结构、演讲结尾和方案设计。',
    caution: '层级必须符合逻辑，前后顺序不能随意打乱。',
    prompt: '围绕“理性消费”，按个人、家庭、平台三层写一段层递式议论。',
    accent: '#4c6f91',
    soft: '#e7eff6'
  },
  {
    id: 'irony',
    name: '反语',
    group: '语气类',
    glyph: '讽',
    cue: '褒贬倒用，形成含蓄讽刺',
    definition: '用与本意相反的词语表达真实态度，多见于讽刺、批判或亲昵语气。',
    effect: '含蓄有力，能揭示表面说法与真实问题之间的矛盾。',
    example: '实在标致极了。',
    source: '鲁迅《藤野先生》',
    analysis: '“标致”原为赞美，在具体语境中却写成反语，表达对清国留学生丑态的不满与讽刺。',
    paragraph: '把复杂规则藏进十几页协议，再宣称“用户已充分知情”，这样的“透明”确实高明：它让每一个想退出的人，都先完成一次阅读耐力测试。',
    use: '适合时评批驳、杂文和需要克制的公共批评。',
    caution: '反语必须让读者清楚识别语境与对象，不能造成事实误解或人身攻击。',
    prompt: '针对“自动续费提示藏在角落”写一句克制的反语，再补一句直接批评。',
    accent: '#8a504e',
    soft: '#f8e8e6'
  },
  {
    id: 'euphemism',
    name: '婉曲',
    group: '含蓄类',
    glyph: '婉',
    cue: '不直说而委婉表达',
    definition: '对本可直接说出的事物，故意用含蓄、委婉或侧面的说法表达，以顾及情感或语境。',
    effect: '使语言克制、含蓄，常用于涉及死亡、疾病、拒绝或敏感情感的表达。',
    example: '大约大去之期不远矣。',
    source: '朱自清《背影》引父亲来信',
    analysis: '父亲没有直接说“死亡”，而用“大去之期”委婉表达，既写出身体衰弱，也显出对生死的克制态度。',
    paragraph: '那盏亮了十几年的窗灯，在一个普通的清晨安静下来。邻居没有多问，只把门口那盆花搬到了阳光更足的地方，像是替一位远行的老人继续照看春天。',
    use: '适合写离别、病痛、遗憾、尊重与克制的情感场景。',
    caution: '公共安全、医疗和规则信息应明确直说；婉曲不能用来模糊责任。',
    prompt: '用不直接出现“告别”的方式，写 120 字祖孙分别片段。',
    accent: '#866450',
    soft: '#f4ebe4'
  },
  {
    id: 'apostrophe',
    name: '呼告',
    group: '语气类',
    glyph: '呼',
    cue: '直接呼唤对象形成强烈对话',
    definition: '在叙述或抒情中突然直接呼唤人、物、神或抽象概念，把普通陈述转成面对面的倾诉。',
    effect: '增强现场感、抒情性和鼓动性，常用于高潮段落。',
    example: '风！你咆哮吧！咆哮吧！',
    source: '郭沫若《屈原》',
    analysis: '人物直接向风呼告，把内心愤怒与时代情绪投射到自然景物上，形成强烈舞台效果。',
    paragraph: '时间啊，你从不回答我们的挽留，却把每一次认真写进年轮；校园里的那棵老树，你见过一届届少年奔跑，也请替我们记住他们离开时的眼睛。',
    use: '适合演讲、抒情散文、诗歌和情绪高潮段落。',
    caution: '议论文正文少用；若使用，必须与真实情感强度匹配，避免空泛煽情。',
    prompt: '以“时间”为呼告对象，写一段 100 字演讲稿结尾。',
    accent: '#715589',
    soft: '#efe8f5'
  },
  {
    id: 'multiple-similes',
    name: '博喻',
    group: '形象类',
    glyph: '博',
    cue: '连续使用多个喻体写同一本体',
    definition: '对同一本体连续使用多个比喻，从不同侧面展开其特征、气势或变化。',
    effect: '形成铺陈、强化气势，适合描写复杂、迅速或壮阔的形象。',
    example: '有如兔走鹰隼落，骏马下注千丈坡。断弦离柱箭脱手，飞电过隙珠翻荷。',
    source: '苏轼《百步洪》',
    analysis: '诗人连续以奔兔、猛鹰、骏马、断弦、飞箭、闪电等喻水流与舟行，多角度写其迅疾。',
    paragraph: '一场好讲座，应当像一盏灯照亮盲区，像一张地图标出路径，也像一块磨刀石，让旧问题在追问中变得锋利。',
    use: '适合概念解释、场景描写、演讲排比式开头和品牌价值表达。',
    caution: '每个喻体都应带来不同侧面；若只重复同一意思，会显得堆砌。',
    prompt: '用三个不同喻体写“一本真正有用的工具书”，说明每个喻体对应的特征。',
    accent: '#9b6236',
    soft: '#f8ebdc'
  },
  {
    id: 'allusion',
    name: '用典',
    group: '材料类',
    glyph: '典',
    cue: '化用故事、诗句与历史人物',
    definition: '在诗文中引用古代故事、历史人物、神话传说或前人语句，以有限文字唤起更丰富的文化背景。',
    effect: '让表达含蓄凝练，增加历史纵深，也能借古人处境关照当下问题。',
    example: '闲来垂钓碧溪上，忽复乘舟梦日边。',
    source: '李白《行路难·其一》',
    analysis: '吕尚垂钓与伊尹梦日的典故，表达诗人虽遭困顿仍期待得到任用、实现理想的愿望。',
    paragraph: '从司马迁忍辱著书到苏轼黄州写赤壁，古人的逆境并未自动变成作品；真正让困境获得意义的，是他们在有限条件中持续思考、记录和创造。',
    use: '适合议论文人物论证、文化散文、演讲稿和历史主题写作。',
    caution: '用典必须准确、适度；引例后要讲清与当代议题的关系，不能只做知识展示。',
    prompt: '使用一个历史典故论证“困境与创造”，并在例后写不少于两分析句。',
    accent: '#7d623f',
    soft: '#f4ecdf'
  },
  {
    id: 'association',
    name: '联想',
    group: '想象类',
    glyph: '联',
    cue: '由当前事物想到相关经验',
    definition: '由眼前的人、事、景、物想到与之相关的人、事、情或道理，使表达由此及彼。',
    effect: '拓展内容空间，建立经验与主题之间的联系，使叙述或议论更丰富。',
    example: '举头望明月，低头思故乡。',
    source: '李白《静夜思》',
    analysis: '诗人由高悬的明月联想到故乡，自然完成由景到情的转换。',
    paragraph: '听到校门外修车的敲击声，他忽然想起父亲在楼下补轮子的夏天：扳手一下一下落在车轴上，夕阳把两个影子拉得很长。原本普通的声响，一下子把城市傍晚敲开了。',
    use: '适合记叙文由景入情、散文细节和议论文由个人经验进入公共议题。',
    caution: '联想必须有自然触发点；不能突然跳跃到毫无关联的材料。',
    prompt: '由“粉笔灰”联想到一个具体人物或经历，写 150 字片段。',
    accent: '#4d7480',
    soft: '#e7f0f3'
  },
  {
    id: 'imagination',
    name: '想象',
    group: '想象类',
    glyph: '想',
    cue: '突破眼前现实创造可能图景',
    definition: '在真实观察基础上创造并不直接呈现在眼前的人物、场景、未来或可能性，使表达获得创造空间。',
    effect: '拓展意境、增强画面与趋势判断能力，帮助写作者提出新的可能性。',
    example: '日月之行，若出其中；星汉灿烂，若出其里。',
    source: '曹操《观沧海》',
    analysis: '诗人以宏大想象写沧海包孕日月星河，从眼前海景扩展到胸中宇宙。',
    paragraph: '如果十年后的社区仍保留这间小小的阅览室，我希望它不再只是放书的地方：老人能在这里学会视频通话，孩子能把本地老故事录成声音，傍晚的窗户会把每一盏灯借给路过的人。',
    use: '适合未来想象、理想愿景、科技伦理和方案类作文。',
    caution: '想象要从现实条件出发，尤其不能把未发生的事写成已发生的事实。',
    prompt: '以“十年后的校园一角”为题写 180 字想象片段，至少包含两项现实细节。',
    accent: '#5f6096',
    soft: '#ececf7'
  }
];

/*
 * 文脉商声 · 直接可读例文
 * 每篇均包含完整正文、对应作文题、适用主题与可直接迁移的结构。
 */
window.EXAMPLE_ESSAYS = [
  {
    id: 'flow-back-to-truth',
    title: '让流量回到真实之后',
    type: '议论文范文',
    prompt: '阅读直播电商与平台消费材料，围绕“流量与信任”写一篇文章。',
    themes: ['流量', '诚信', '电商', '责任', '消费者'],
    paragraphs: [
      '镜头打开，商品被摆到光下，主播用越来越快的语速报出折扣、库存和倒计时。流量让许多好产品被看见，也让表达越来越像一场竞速。然而，当“最后三分钟”反复出现，当商品证据被情绪口号盖过，我们不得不追问：人们点下的究竟是信任，还是一时被制造出来的冲动？',
      '流量本身并不天然肤浅。它降低了信息抵达用户的成本，让偏远地区的农产品、小众手艺和认真经营的小店有机会进入更大的市场。问题不在“被看见”，而在被看见之后呈现了什么。如果镜头只展示热闹，不说明产地、规格、损耗与售后；只渲染善意，不公开价格构成与收益去向，那么流量越汹涌，误解与失望也可能越深。',
      '真正的商业信任，来自一连串可以被核验的事实。消费者需要知道产品解决了什么具体问题，也需要知道它有哪些限制；平台需要让排名、抽成、评价和申诉规则更加透明；主播则应分清讲解与夸大，不能用“全网最低”“绝对有效”替代证据。责任一旦模糊，风险就会沿着交易链向下转移，最后落在最缺少议价能力的普通人和劳动者身上。',
      '当然，要求事实与边界，并不是给创新泼冷水。恰恰相反，清晰的规则能够保护认真做事的人。一个商家如果必须依靠虚假稀缺才能成交，诚实经营就会在竞争中吃亏；一个平台如果只奖励即时转化，耐心打磨品质的内容就会被边缘化。治理流量，不是拒绝效率，而是让效率不再以透支信任为代价。',
      '所以，监督流量不能只靠消费者“擦亮眼睛”。个人应养成下单前核对规格、评价与售后规则的习惯，但把全部责任交给个人并不公平。平台须完善商品抽检、内容复核与便捷申诉，企业应把承诺写进履约流程，监管则要让违法成本足以形成约束。每一个主体都承担一部分责任，信任才不是一句空泛口号。',
      '流量可以带来一次相遇，只有真实才能换来长久同行。当镜头从喧闹回到产品，当表达从催促回到事实，当平台从追逐数字回到保护每一次交易，流量才真正成为连接价值的桥梁。让流量回到真实之后，留下的不只是更高的成交额，更是人与人在数字市场中重新建立的信任。'
    ]
  },
  {
    id: 'umbrella-tilted-to-brother',
    title: '那把伞偏向谁',
    type: '记叙文范文',
    prompt: '以“成长中的一次误会”为材料，写一篇记叙文，要求有细节和情感变化。',
    themes: ['姐弟', '亲情', '理解', '成长', '陪伴'],
    paragraphs: [
      '雨是在放学铃响后突然落下来的。校门口挤满撑伞的家长，我站在传达室檐下，看见弟弟背着书包从人群里挤出来，校服裤脚已经湿了一截。他抬头找我，眼睛亮了一下，又很快低头，像做错了什么事。',
      '前一天晚上，我们刚为一张书桌吵过架。他把水杯碰倒，弄湿了我整理好的错题本。我冲他喊：“你都上初中了，能不能别总让人替你收拾？”他没有辩解，只把抹布攥得很紧。母亲赶来时，他先开口说：“是我弄的，不怪姐姐。”我明明赢了道理，心里却并不轻松。',
      '回家路上，我撑开那把旧蓝伞，故意走快半步。弟弟安静地跟在右侧，书包带一滑一滑。我想起小时候，也是这条街，我总把伞柄往他那边斜，因为他个子矮，抬头总能露出圆圆的脸。后来我升入高中，作业越来越多，他也开始有自己的秘密，我们之间仿佛隔了一堵越来越高的墙。',
      '走到拐角，一辆电动车从水洼边冲过去。我还没来得及反应，弟弟忽然伸手拉住我，把我们俩一起往后退。水花还是溅到他的鞋上，他却先低头看我的裤脚：“没湿吧？”那一刻我才发现，他一直走在我右边，不是在躲我，而是怕我靠近车流。',
      '我说：“你靠过来一点，伞里还有位置。”他愣了一下，慢慢挪近。我顺手把伞往他那边斜过去。雨点落在伞面上，密密地响。我们都没有提昨晚的争吵。过了一会儿，他小声说：“错题本我帮你重新抄了，字有点丑。”我说：“没关系，明天一起重新整理。”',
      '走到楼下，我才发现自己的右肩已经湿了，弟弟的头发却一点没湿。原来一把伞偏不偏向谁，从来不是错觉。以前是他心安理得地躲在我的伞下，现在是我终于明白，成长并不是学会证明自己更有道理，而是在误会之后，仍愿意把伞向对方那边挪一点。'
    ]
  },
  {
    id: 'technology-forward-judgment',
    title: '技术向前，判断不能后退',
    type: '时评范文',
    prompt: '面对生成式人工智能进入写作、教育与就业场景，以“效率与责任”为话题写一篇时评。',
    themes: ['AI', '技术', '责任', '诚信', '青年', '伦理'],
    paragraphs: [
      '输入几个关键词，几秒钟就能得到提纲、文案甚至一整篇文章。生成式人工智能正在把许多原本需要数小时完成的文字工作压缩到瞬间。技术带来的效率值得肯定，但如果人们只看见“更快”，却不再追问“结果是否真实、由谁负责”，效率就可能成为新的风险来源。',
      '人工智能的优势在于处理大量信息、模仿结构与提供备选方案。对学习者而言，它可以帮忙梳理思路、检查病句、提出反方观点，让重复劳动减少。然而，流畅并不等于正确。模型可能把不存在的事实写得像真的，也可能在看似完整的论证中隐藏跳跃与偏见。一句听起来顺理成章的话，仍需要回到原始资料中核对。',
      '更大的问题在责任。学生能否把生成内容直接署上自己的名字？平台是否说明哪些内容由机器生成？专业工作者在使用辅助工具后，谁来对最终判断负责？这些问题不能靠一句“技术中立”带过。技术只提供能力，使用技术的人却要决定目标、边界与后果。越是容易生成，越不能省略核实与署名责任。',
      '因此，面对人工智能，教育不应简单地把工具赶出课堂，也不能放任学生把思考全部外包。课堂真正需要训练的是提问、比较、核验与修改：让模型提出不同角度的方案，再由人选择证据、检查逻辑、补入真实观察。这样的人机协作，重点不是“机器替我写完”，而是“我是否比原来更会判断”。',
      '技术向前，判断不能后退。我们需要的不是拒绝新工具的姿态，而是建立与之匹配的能力与规则：明确标注、保护隐私、保留人工复核、对结果负责。只有这样，人工智能才能成为扩展人的助手，而不是替人思考的捷径。'
    ]
  },
  {
    id: 'innovation-starts-with-real-question',
    title: '创新，先回答真实的问题',
    type: '议论文范文',
    prompt: '结合人物材料，围绕“创新与真实需求”写一篇议论文。',
    themes: ['创新', '企业家', '真实需求', '责任', '长期主义'],
    paragraphs: [
      '人们谈创新时，常想到耀眼的新概念、巨大的研发投入和一夜成名的产品。但如果把目光从聚光灯移开，会发现真正改变生活的创新，往往从一个朴素的问题开始：人们究竟在哪一步遇到了困难，现有方法为什么不够好？',
      '袁隆平研究杂交水稻，面对的是粮食安全这一现实压力；屠呦呦团队寻找抗疟新药，面对的是大量患者的生命需要。他们的工作并非因为名称“新颖”才有价值，而是在长期实验中回应了一个真实而紧迫的问题。问题越具体，创新的方向越清楚，技术也越不容易停留在展示层面。',
      '今天，人工智能、低空经济、直播电商等领域不断出现新机会，但新名词并不自动等于新价值。企业若只追逐热点，把尚未成熟的技术匆忙包装成产品，最终往往由消费者承担试错成本；平台若把算法只用于制造停留和冲动消费，流量增长也可能侵蚀长期信任。',
      '真实需求还要求创新者看见“效果之外”的条件。一项技术能否被老人轻松使用？一项服务能否让劳动者获得合理收入？一次模式升级是否带来隐私、安全与环境代价？把这些边界纳入设计，并不妨碍突破；相反，它决定了创新能否长期运行，能否从少数人的成功变成多数人的生活改善。',
      '创新不是把一个新词喊得更响，而是把一个问题解得更好。愿意走进真实场景、长期投入、对风险负责的人，才可能把灵感变成产品，把产品变成福祉。先回答真实的问题，创新才有真正出发的地方。'
    ]
  }
];

(function () {
  'use strict';

  const CATEGORY_DEFS = [
    {
      id: 'family',
      label: '亲情',
      glyph: '亲',
      accent: '#9b5148',
      soft: '#f7e9e6',
      keywords: ['亲情', '家庭', '陪伴', '理解', '感恩', '代际', '姐弟', '手足', '父母', '祖辈'],
      core: '亲情并不只是血缘带来的天然联系，更是在日复一日的照顾、等待、体谅与适度放手中形成的相互理解。它常藏在一盏灯、一顿饭、一次沉默的护送和一个没有说出口的歉意里。',
      conflict: '亲情中的矛盾，往往不是爱与不爱，而是关心的方法与独立的需要没有对齐。真正的孝顺既包含感恩，也包含边界；真正的爱护既包含守护，也包含放手。',
      social: '家庭是社会的第一个课堂。一个人怎样理解照顾、责任与沟通，会影响他如何面对同学、邻里和陌生人，也会影响公共生活能否多一点耐心与温度。',
      practice: '表达亲情不能只停留在节日祝福，而应落到主动倾听、分担家务、及时回应和承担责任的日常行动中。',
      motifs: ['晚归时仍亮着的那盏灯', '餐桌上被反复热过的饭菜', '雨天向一侧倾斜的伞', '手机里没有删掉的叮嘱', '门口那道渐渐变矮的身影'],
      quotes: [
        ['谁言寸草心，报得三春晖。', '孟郊《游子吟》'],
        ['父母之爱子，则为之计深远。', '《战国策》']
      ],
      subthemes: [
        '灯下等候', '一顿家常饭', '姐弟之间', '手足陪伴', '祖辈的背影', '父亲的沉默', '母亲的唠叨', '代际理解',
        '异地牵挂', '病房守候', '雨天送伞', '离家之后', '压岁钱里的心意', '老屋团圆', '亲情的表达', '陪伴与放手',
        '家的味道', '误会之后', '成长中的告别', '孝与独立'
      ]
    },
    {
      id: 'friendship',
      label: '友情',
      glyph: '友',
      accent: '#86623b',
      soft: '#f5eee2',
      keywords: ['友情', '朋友', '同桌', '同伴', '知己', '信任', '陪伴', '和解', '分寸', '合作'],
      core: '友情不是无原则地站队，也不是用高频联系证明亲密。可靠的友谊建立在真诚、尊重边界和彼此成就之上：顺境时不盲目吹捧，困境中愿意倾听，意见不同也能保留对方表达的空间。',
      conflict: '朋友关系最容易出现两种偏差：一种是为维持关系而放弃判断，另一种是把坦率当成伤害的借口。成熟友情需要真实，也需要分寸；需要靠近，也需要边界。',
      social: '学会与朋友相处，是学习公共生活的起点。一个社会若能容纳差异、尊重承诺、允许理性争论，人与人之间就更容易形成稳定而健康的信任。',
      practice: '维护友情应从小事做起：守时守约，认真倾听，不传播隐私，在朋友犯错时善意提醒，在发生误会时把事实说清、把感受讲明。',
      motifs: ['课桌中间那道浅浅的线', '雨中共撑的一把旧伞', '深夜屏幕里简短的一句“我在”', '操场边递出的半瓶水', '分别时写满字的同学录'],
      quotes: [
        ['君子之交淡若水，小人之交甘若醴。', '《庄子·山木》'],
        ['海内存知己，天涯若比邻。', '王勃《送杜少府之任蜀州》']
      ],
      subthemes: [
        '雨中共伞', '误解与和解', '竞争中的朋友', '转学后的新同桌', '深夜一条消息', '志同道合', '远距离友谊', '朋友圈点赞',
        '真诚赞美', '守住秘密', '不盲从朋友', '朋友犯错', '陪伴低谷', '共同完成比赛', '童年伙伴', '网络友谊',
        '朋友的边界', '知己与同路人', '友情中的分寸', '君子之交'
      ]
    },
    {
      id: 'growth',
      label: '成长与自我',
      glyph: '我',
      accent: '#4d6887',
      soft: '#eaf0f7',
      keywords: ['成长', '自我', '青春', '选择', '迷茫', '接纳', '勇气', '独立', '自省', '45°人生', '前额叶友好'],
      core: '成长不是把所有答案提前准备好，而是在不确定中学习判断，在失败后修正方向，在与他人的比较中重新认识自己。真正的成熟既不是一味强硬，也不是轻易放弃，而是能够诚实地面对局限并继续行动。',
      conflict: '成长需要目标和纪律，也需要容纳情绪与失误。对自己过分苛刻，会把生活压成永无止境的考核；完全放任，又会失去改变现实的力量。健康的成长是在自省与自我接纳之间找到支点。',
      social: '青年怎样看待自己，最终会影响他们怎样参与社会。一个允许试错、鼓励负责、尊重差异的成长环境，比单一的成功模板更能培养出有判断、有韧性的人。',
      practice: '面对焦虑和迷茫，可以先分清可控与不可控，再把宏大目标拆成今天能完成的小事，并在行动后及时复盘。',
      motifs: ['写满又划掉的计划表', '凌晨仍亮着的台灯', '成绩单旁的那支红笔', '跑道上喘不过气的最后一圈', '镜子里重新抬起的眼睛'],
      quotes: [
        ['路漫漫其修远兮，吾将上下而求索。', '屈原《离骚》'],
        ['不积跬步，无以至千里；不积小流，无以成江海。', '荀子《劝学》']
      ],
      subthemes: [
        '45°人生', '前额叶友好', '一次失败', '自我接纳', '拖延之后', '选择焦虑', '被误解', '情绪管理',
        '独处', '不完美', '第一次独立', '规则意识', '目标与行动', '坚持与放弃', '青春迷茫', '自信与自省',
        '放下比较', '走出舒适区', '勇于道歉', '成长不设标准答案'
      ]
    },
    {
      id: 'relationships',
      label: '师生与人际',
      glyph: '人',
      accent: '#745983',
      soft: '#f0eaf3',
      keywords: ['老师', '同学', '人际', '沟通', '倾听', '尊重', '团队', '合作', '边界', '同理心'],
      core: '人与人之间的理解很少自动发生，它需要表达、倾听、核对与回应。良好的人际关系不是没有分歧，而是在分歧中仍尊重事实、感受与边界，不以沉默逃避，也不用情绪替代理性。',
      conflict: '人际交往既需要同理心，也需要原则；既不能因为害怕冲突而讨好所有人，也不能以“真性情”为名伤害他人。分寸感不是圆滑，而是对表达后果的清醒负责。',
      social: '课堂、宿舍和团队都是微型社会。能否认真听别人说完，能否承认自己的错误，能否在合作中完成分内责任，决定了一个群体能否产生真正的信任。',
      practice: '改善沟通可以从三件事开始：先复述事实再表达感受，批评具体行为而不贴标签，在拒绝不合理要求时保持清楚而温和。',
      motifs: ['办公室里那盏很晚才熄的灯', '一次没有听见的课堂提问', '团队白板上被擦去的旧方案', '宿舍门后轻轻的敲门声', '争吵后重新递过来的那支笔'],
      quotes: [
        ['不患人之不己知，患不知人也。', '《论语》'],
        ['爱人者，人恒爱之；敬人者，人恒敬之。', '《孟子》']
      ],
      subthemes: [
        '课堂提问', '严厉的老师', '一次家访', '同学互助', '宿舍相处', '校园误会', '尊重差异', '倾听他人',
        '表达边界', '拒绝讨好', '团队分工', '公共场合', '陌生人的善意', '代沟', '网络交流', '合作与竞争',
        '幽默的分寸', '道歉与原谅', '同理心', '规则与温度'
      ]
    },
    {
      id: 'innovation',
      label: '科技创新',
      glyph: '创',
      accent: '#3d6f69',
      soft: '#e8f2ef',
      keywords: ['科技', '创新', '芯片', '航天', '鸿蒙', '机器人', '新能源', '科学家', '研发', '突破', '技术'],
      core: '科技创新的价值不在于概念多新，而在于它能否回应真实问题、经受长期验证并改善多数人的生活。从基础研究到工程应用，每一次可靠突破都离不开耐心、协作、试错与责任。',
      conflict: '创新需要速度和想象力，但不能脱离证据、伦理与安全边界。技术越接近广泛应用，越需要追问：谁从中受益？谁承担风险？出现错误时由谁负责？',
      social: '科技自立自强关系产业安全和国家竞争力，也关乎普通人的医疗、教育、交通与环境。把创新成果转化为可负担、可信赖的公共服务，比单纯追逐热度更有长远意义。',
      practice: '培养创新能力，应当保持问题意识，重视基础知识，学会记录与复盘，并愿意通过实验或调查验证自己的想法。',
      motifs: ['实验室里反复校准的仪器', '凌晨仍未结束的试验记录', '发射塔下越来越远的火焰', '一行行被修改过的代码', '生产线上一枚微小的零件'],
      quotes: [
        ['苟日新，日日新，又日新。', '《礼记·大学》'],
        ['合抱之木，生于毫末；九层之台，起于累土。', '《老子》']
      ],
      subthemes: [
        '芯片自立', '鸿蒙生态', '人工智能大模型', '机器人', '载人航天', '深海探测', '高铁', '无人机',
        '新能源汽车', '量子通信', '生物医药', '农业科技', '低空经济', '开源协作', '科技伦理', '核心技术',
        '从实验室到生活', '青年工程师', '科学家精神', '创新与试错'
      ]
    },
    {
      id: 'ai',
      label: 'AI与人文',
      glyph: '智',
      accent: '#4b638c',
      soft: '#eaf0f7',
      keywords: ['AI', '人工智能', '大模型', '算法', '人机协作', '隐私', '教育', '创造力', '责任', '技术向善'],
      core: '人工智能扩展了检索、表达和创造的可能，却不能自动承担事实核验、价值判断与责任。人与机器的关系应是协作：机器提高效率，人负责提出问题、检验证据、保护隐私并对结果负责。',
      conflict: '越容易获得答案，越需要警惕停止思考；越强大的生成能力，越需要诚实署名、尊重版权和核查风险。技术限制不是拒绝进步，而是为了让人始终拥有选择权与控制权。',
      social: '人工智能进入教育、医疗、就业与公共服务后，效率差距可能转化为机会差距。我们需要的不只是更强模型，也包括无障碍设计、数据保护、人工复核与公平可及的制度保障。',
      practice: '使用AI时可以采用“先独立思考、再让AI补充、最后人工核验”的流程，并把生成内容当作草稿，而不是免除责任的理由。',
      motifs: ['对话框里不断跳出的光标', '一行迅速生成的代码', '推荐页面里越来越相似的内容', '被反复标记的隐私条款', '模型给出的看似完整的答案'],
      quotes: [
        ['工欲善其事，必先利其器。', '《论语》'],
        ['善学者尽其理，善行者究其难。', '荀子《大略》']
      ],
      subthemes: [
        '人机协作', '人工智能写作', '算法推荐', '数据隐私', '深度伪造', '数字陪伴', 'AI教育', '创造力',
        '版权与署名', '模型幻觉', '技术向善', 'AI与就业', '提示词思维', '智能客服', '自动驾驶', '科技无障碍',
        '情感计算', '青年数字素养', '机器与人', '技术边界'
      ]
    },
    {
      id: 'country',
      label: '家国与时代',
      glyph: '国',
      accent: '#8b4e43',
      soft: '#f6eae7',
      keywords: ['家国', '时代', '青年', '担当', '奋斗', '中国制造', '乡村振兴', '航天精神', '使命', '人民'],
      core: '家国情怀不是抽象口号，而是把个人理想放进国家发展与人民需要之中。在宏大时代里，真正可靠的担当往往体现为普通岗位上的专业、坚守与持续改进。',
      conflict: '谈论时代责任，既不能只赞美宏大成就，也不能把个人价值简单等同于牺牲。健康的家国情怀应尊重个人成长，同时鼓励每个人用专业能力回应真实问题。',
      social: '国家进步由无数具体的人共同完成：工程师、农民、教师、医护、工人、基层干部与青年志愿者。当个人努力与社会需要形成连接，平凡劳动也能拥有长久意义。',
      practice: '把家国情怀落在当下，就是认真学习、诚实做事、守规则、有能力帮助他人，并在未来职业选择中思考自己能为社会解决什么问题。',
      motifs: ['发射场清晨的第一束光', '田埂上被露水打湿的鞋', '桥墩下延伸向远方的钢轨', '社区窗口前耐心解答的声音', '工厂里校准到毫米的双手'],
      quotes: [
        ['苟利国家生死以，岂因祸福避趋之。', '林则徐'],
        ['先天下之忧而忧，后天下之乐而乐。', '范仲淹《岳阳楼记》']
      ],
      subthemes: [
        '乡村振兴', '大国工匠', '航天精神', '文化自信', '共同富裕', '基层治理', '交通强国', '绿色中国',
        '网络强国', '人才强国', '青年担当', '中国制造', '和平发展', '家国情怀', '时代使命', '长征精神',
        '科学家报国', '普通人的奋斗', '国家记忆', '个人理想'
      ]
    },
    {
      id: 'culture',
      label: '文化传承',
      glyph: '文',
      accent: '#8a6338',
      soft: '#f6efe3',
      keywords: ['文化', '传统', '非遗', '古典', '诗词', '博物馆', '文脉', '传承', '创新', '戏曲'],
      core: '文化传承不是把传统封存在玻璃柜中，而是在理解其精神内核的基础上，让它在当代生活里继续被使用、讨论和创造。守正不是守旧，创新也不能只停留在外在符号。',
      conflict: '文化若只追求原样保存，可能失去与年轻一代对话的机会；若只追逐流量与形式新奇，又可能把深厚内容削成浅薄标签。传承的难点是既尊重传统，又创造新的表达。',
      social: '博物馆、非遗工坊、戏曲舞台、古籍修复和校园经典阅读，共同连接起过去与今天。文化自信来自真正理解，而不是对差异的排斥。',
      practice: '亲近传统文化，可以从认真读完一部经典、走进一次博物馆、理解一项手艺的工序开始，再用写作、设计和数字技术做出有依据的新表达。',
      motifs: ['修复台上细如发丝的纸纤维', '戏台侧幕间一声清亮的唱腔', '展厅玻璃里沉睡千年的纹样', '旧书页边一行细小的批注', '节气簿上刚刚落下的新墨'],
      quotes: [
        ['观乎人文，以化成天下。', '《周易·贲卦》'],
        ['问渠那得清如许？为有源头活水来。', '朱熹《观书有感》']
      ],
      subthemes: [
        '非遗活化', '博物馆热', '古籍修复', '方言保护', '戏曲进校园', '传统节日', '书法之美', '汉服新潮',
        '诗词诵读', '二十四节气', '古籍数字化', '文博文创', '戏曲创新', '非遗直播', '历史街区', '传统工艺',
        '经典阅读', '文化出海', '守正创新', '中华文脉'
      ]
    },
    {
      id: 'ecology',
      label: '生态与自然',
      glyph: '绿',
      accent: '#3f7258',
      soft: '#e8f3ed',
      keywords: ['生态', '自然', '环保', '森林', '湿地', '低碳', '绿色', '生物多样性', '人与自然', '可持续'],
      core: '人与自然不是征服与被征服的关系，而是彼此依存的共同体。生态文明的尺度不只在眼前收益，更在于能否为后来者留下清洁的空气、稳定的气候与丰富的生命。',
      conflict: '发展不能以透支环境为代价，环保也不能脱离现实生产与民生需求。真正的绿色转型需要用技术创新、制度约束和生活方式改变，寻找发展与保护的长期平衡。',
      social: '垃圾如何分类、能源怎样生产、城市怎样留出绿地、企业如何减排，都与每个人的健康有关。生态保护既是宏大制度工程，也是具体生活习惯。',
      practice: '保护自然应体现在可核验的小事上：节水节电、减少一次性用品、按规则分类、绿色出行，并对破坏环境的行为依法反映。',
      motifs: ['清晨芦苇间掠过的白鹭', '山坡上新栽下的第一排树苗', '河岸监测表上稳定的数字', '城市楼顶一小片绿色菜园', '分类垃圾桶前认真思考的手'],
      quotes: [
        ['天地与我并生，而万物与我为一。', '《庄子·齐物论》'],
        ['取之有度，用之有节，则常足。', '《资治通鉴》']
      ],
      subthemes: [
        '湿地保护', '森林修复', '垃圾分类', '低碳生活', '绿色出行', '节约粮食', '生物多样性', '长江保护',
        '黄河治理', '污染防治', '新能源发展', '城市绿地', '野生动物保护', '海洋生态', '气候变化', '生态旅游',
        '人与自然', '环保责任', '无废生活', '美丽中国'
      ]
    },
    {
      id: 'law',
      label: '法治与规则',
      glyph: '法',
      accent: '#486579',
      soft: '#e9eff4',
      keywords: ['法治', '规则', '公平', '权利', '义务', '网络诚信', '责任', '消费者', '安全', '秩序'],
      core: '规则的意义不是限制自由，而是让不同的人能够在可预期的边界内共同生活。法治既保护权利，也要求每个人承担与权利相对应的义务。',
      conflict: '规则需要刚性，执法与治理也需要温度。若只有冷冰冰的惩罚，容易忽视困境中的具体人；若以同情为由随意突破底线，又会伤害公平与公信。',
      social: '从校园规则到网络言行，从消费者权益到数据安全，法治与日常生活紧密相连。每个主体的责任越清楚，社会合作的成本就越低。',
      practice: '遵守规则应从无人监督的小事开始；遇到侵权时应保留证据、依法反映，面对争议时尊重程序，不夸大事实，不以网络情绪代替判断。',
      motifs: ['合同末尾一行清楚的小字', '路口亮起又熄灭的信号灯', '法庭记录里准确到分的时间', '申诉页面旁保存好的凭证', '网络发言前短暂停顿的光标'],
      quotes: [
        ['不以规矩，不能成方圆。', '《孟子》'],
        ['法者，天下之程式也，万事之仪表也。', '《管子》']
      ],
      subthemes: [
        '网络诚信', '消费者权益', '食品安全', '校园规则', '交通文明', '知识产权', '数据安全', '网络暴力',
        '公共秩序', '权利与义务', '见义勇为', '法律温度', '规则意识与公共生活', '平台责任', '未成年人保护', '反诈防骗',
        '公平竞争', '依法维权', '社会信用', '法治精神'
      ]
    },
    {
      id: 'labor',
      label: '劳动与社会',
      glyph: '劳',
      accent: '#825f3c',
      soft: '#f4eee5',
      keywords: ['劳动', '职业', '工匠', '志愿服务', '普通劳动者', '基层', '劳动教育', '实干', '技能', '就业'],
      core: '劳动不仅创造物质财富，也塑造一个人对生活、他人和社会的理解。任何值得信赖的成就，都离不开认真、耐心与对细节负责的专业精神。',
      conflict: '社会既需要杰出人才，也需要千万普通劳动者；既应追求效率，也应保障安全、尊重与合理回报。真正尊重劳动，不是赞美辛苦本身，而是改善造成不必要辛苦的条件。',
      social: '快递、环卫、医护、农业、制造、教育与基层治理共同维持着社会运转。职业没有天然高低，专业、诚信和服务他人的价值才值得被看见。',
      practice: '参与劳动应从不轻视具体工作开始：认真完成值日，尊重服务人员，遵守安全规范，并在实践中学习协作、技能与责任。',
      motifs: ['清晨第一班公交上的地拖痕', '装货车上反复核对的清单', '田垄间沉甸甸的稻穗', '维修台上排列整齐的工具', '社区服务点写满记录的登记簿'],
      quotes: [
        ['民生在勤，勤则不匮。', '《左传》'],
        ['纸上得来终觉浅，绝知此事要躬行。', '陆游《冬夜读书示子聿》']
      ],
      subthemes: [
        '工匠精神', '劳动教育', '志愿服务', '社区治理', '职业尊重', '快递员', '环卫工人', '农民丰收',
        '医护工作者', '消防员', '科研人员', '教师', '基层干部', '电商助农', '直播带货', '供应链',
        '就业选择', '劳动创造', '平凡岗位', '技能人才'
      ]
    },
    {
      id: 'reading',
      label: '阅读与语言',
      glyph: '读',
      accent: '#5a5f86',
      soft: '#ecebf4',
      keywords: ['阅读', '写作', '语言', '表达', '经典', '媒介', '思辨', '信息', '网络热词', '真诚'],
      core: '阅读与写作的核心不是堆砌辞藻，而是通过准确的语言理解世界、检验判断并建立与他人沟通的桥梁。真正有力量表达，既有情感，也有事实、逻辑与分寸。',
      conflict: '信息越来越多，注意力却越来越碎；表达越来越快，核实与思考却容易缺席。深阅读并非拒绝新媒介，而是在快速浏览之外保留追问、比较和形成完整观点的能力。',
      social: '语言塑造公共讨论的质量。认真倾听、区分事实与观点、拒绝标签和谣言，是数字时代每个公民都应具备的媒介素养。',
      practice: '提升读写能力可以从每天做一次摘录、写一段有证据的评论、核对一个来源开始；表达时少用一个空泛形容词，多补充一个具体细节。',
      motifs: ['书页边缘一行发旧的铅笔字', '作文本上被反复修改的开头', '评论区里等待核实的消息', '朗读声里停顿最久的那一句', '词典页面上被折起的角'],
      quotes: [
        ['读书破万卷，下笔如有神。', '杜甫《奉赠韦左丞丈二十二韵》'],
        ['博学之，审问之，慎思之，明辨之，笃行之。', '《礼记·中庸》']
      ],
      subthemes: [
        '深阅读', '碎片化阅读', '经典重读', '读书笔记', '网络热词', '汉语之美', '方言与普通话', '信息辨析',
        '媒介素养', '故事的力量', '把书读薄', '阅读与行走', '写作与思考', '演讲表达', '与经典对话', '语言边界',
        '修辞表达', '古籍语言', '青年话语', '文风与真诚'
      ]
    }
  ];

  const ANGLES = [
    {
      id: 'choice',
      label: '冲突与选择',
      question: '当两种同样重要的价值发生拉扯时，人应当依据什么作出选择？',
      lens: '选择的价值不在于表面姿态，而在于是否看清代价、守住底线并用行动承担后果。',
      turn: '承认现实中的复杂与代价，并不是削弱立场，而是让判断避免落入简单化的赞颂或指责。',
      focus: '选择的重量',
      action: '把原则写进具体选择',
      title: '在拉扯中作出清醒选择'
    },
    {
      id: 'detail',
      label: '小处与大局',
      question: '宏大主题怎样才能落到可感、可信并能够被检验的日常细节？',
      lens: '真正有力量的宏大观念，总要经过具体的人、具体的场景和具体的责任，才能从口号变成现实。',
      turn: '只有细节而缺少整体视野，容易停留在个人感动；只有宏大口号而缺少真实细节，又会失去说服力。',
      focus: '细节的力量',
      action: '从身边小事建立长期习惯',
      title: '让宏大主题落进真实细节'
    },
    {
      id: 'time',
      label: '传统与当代',
      question: '面对变化迅速的时代，传统经验如何获得新的生命，当代实践又怎样回应历史？',
      lens: '传统不是与今天无关的答案，而是帮助现代人辨认方向的思想资源；当代创新也只有理解来路，才不会变成无根的追逐。',
      turn: '继承并不等于照搬，创新也不等于切断。真正的活力来自批判性理解之后的再创造。',
      focus: '古今之间的尺度',
      action: '在理解来路的基础上创造新表达',
      title: '在古今之间寻找生长点'
    },
    {
      id: 'self',
      label: '个人与时代',
      question: '个人理想怎样与家庭、社群和时代需要形成真实连接？',
      lens: '个人不是孤立的原子，时代也不是压在个人头顶的抽象词汇。二者相遇之处，正是每个人可以承担的责任。',
      turn: '强调责任不能抹去个体差异，强调个性也不能成为逃避公共责任的理由。',
      focus: '自我与世界的连接',
      action: '用可迁移的能力回应真实需要',
      title: '让个人理想与真实需要相遇'
    },
    {
      id: 'action',
      label: '理想与行动',
      question: '一个正确观点为什么必须经由长期行动才能被证明？',
      lens: '观点只有进入时间，才会显出诚意；行动只有经过反思，才不至于变成盲目重复。',
      turn: '行动不等于蛮干，等待也不等于审慎。真正有效的实践既需要方向，也需要方法、耐心与反馈。',
      focus: '从认识走向持续行动',
      action: '把目标拆成今天可以完成的一步',
      title: '用持续行动证明真正的相信'
    }
  ];

  const STYLES = [
    {
      id: 'standard',
      label: '标准议论文',
      brief: '明确中心论点，以事实、道理论证和对比论证展开',
      title: '把道理写到深处',
      opening: '面对题目中的关键词，我们很容易给出一个响亮结论，却不一定真正理解它对现实生活意味着什么。',
      closing: '当认识进入细节、进入边界、进入行动，结论才不再悬浮于纸面，而成为可以选择的道路。',
      task: '写一篇结构完整、论证清晰的标准议论文'
    },
    {
      id: 'relation',
      label: '二元关系议论文',
      brief: '辨析两个相关概念，在张力中建立有条件的中心论点',
      title: '在张力中建立平衡',
      opening: '一个值得思考的问题，往往不是简单地在两种价值中选边，而是看清它们为何相互拉扯、又如何在更高层次统一。',
      closing: '成熟的判断不是取消张力，而是在理解张力之后找到有边界、有条件的平衡。',
      task: '围绕两个核心概念的关系展开思辨，避免绝对化结论'
    },
    {
      id: 'commentary',
      label: '青年时评',
      brief: '从公共现象切入，提出青年可参与、可承担的现实判断',
      title: '以青年眼光审视现实',
      opening: '公共讨论中，一个热点会迅速出现，也会迅速被下一个热点覆盖；真正值得留下的不是情绪回声，而是对事实与责任的追问。',
      closing: '青年关心时代，不应止于转发观点，更应把分析力、专业能力与日常行动结合起来。',
      task: '写一篇有现实意识的青年时评，既有公共视野，也避免空喊口号'
    },
    {
      id: 'prose',
      label: '思辨散文',
      brief: '从具体画面切入，在叙述、议论与抒情中完成思想推进',
      title: '从画面抵达思想',
      opening: '许多道理并不以概念的形式出现，它先藏在一个画面里，等我们停下脚步，才慢慢显出分量。',
      closing: '当我们再次回到画面，眼前的事物没有改变，理解却已经不同；思想的生长，正发生在这小小的回望中。',
      task: '写一篇兼顾画面、情感与思辨的议论性散文，主题集中'
    },
    {
      id: 'task',
      label: '材料任务型议论文',
      brief: '扣住材料情境与任务要求，完成表明立场、比较权衡和提出方案',
      title: '在任务情境中完成论证',
      opening: '材料给出的不是一个等待复述的故事，而是一组需要在现实中回应的关系与选择。',
      closing: '回应材料，不只是得出一个结论，更要把立场、条件与具体路径连成可以检验的论证。',
      task: '紧扣材料情境，明确身份和对象意识，完成一篇不少于800字的任务型议论文'
    }
  ];

  const VARIANT_LINES = [
    ['这种变化并不是突然发生的，它早已藏在每一次看似普通的选择里。', '细节不会替人说话，却能让抽象判断显出真实的温度。', '当我们沿着线索继续追问，问题的边界也随之变得清晰。'],
    ['需要看到，正确方向并不保证过程永远顺利，真正的考验往往来自长期坚持。', '现实从不只给一个标准答案，但每个答案都必须接受事实和后果的检验。', '表面热闹容易制造结论，缓慢而准确的判断却需要更多耐心。'],
    ['这一点提醒我们，不能把复杂问题压缩成一句口号，也不能因困难而放弃改变。', '与其急着站队，不如先弄清楚目标、条件以及可能的代价。', '评判一种做法，既要看它带来的结果，也要看结果由谁承担。'],
    ['从更长的时间尺度看，真正有价值的选择往往会留下可重复、可学习的经验。', '当个人把认识转化为行动，价值观便不再只是纸面上的词语。', '每一次认真行动都在积累信任，也在为下一次改进提供依据。'],
    ['因此，问题的关键不是要不要重视，而是怎样在具体情境中把重视变成方法。', '有原则的人并非没有犹豫，而是能够在犹豫之后选择更负责任的道路。', '这正是思辨的意义：既不被情绪推着走，也不因复杂而停止判断。'],
    ['真正可持续的改变，通常来自规则、能力与意愿的共同作用。', '只有让不同主体各自承担分内责任，良好目标才不会沦为空谈。', '当制度给出边界、个人保持自觉，公共生活才能形成稳定的善意。']
  ];

  function normalizeText(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/[°º]/g, '度')
      .replace(/[’‘“”"'，。；：、！？,.!?;:\-—–_/\\()（）【】[\]《》〈〉·\s]+/g, '');
  }

  function countChineseChars(value) {
    return Array.from(String(value || '').replace(/\s/g, '')).length;
  }

  const itemIndex = new Map();
  const items = [];

  CATEGORY_DEFS.forEach((category, categoryIndex) => {
    category.subthemes.forEach((subtheme, subthemeIndex) => {
      ANGLES.forEach((angle, angleIndex) => {
        STYLES.forEach((style, styleIndex) => {
          const id = `essay-${category.id}-${String(subthemeIndex + 1).padStart(2, '0')}-${angle.id}-${style.id}`;
          const motif = category.motifs[(subthemeIndex + angleIndex + styleIndex) % category.motifs.length];
          const quote = category.quotes[(subthemeIndex + angleIndex + styleIndex) % category.quotes.length];
          const titleFactories = {
            standard: () => `${subtheme}：从${angle.focus}看真切的选择`,
            relation: () => `${subtheme}的两难：${angle.label}如何兼顾`,
            commentary: () => `${subtheme}，今天怎样回应“${angle.label}”`,
            prose: () => `${subtheme}里的光：${angle.focus}`,
            task: () => `在${subtheme}中完成一次${angle.label}论证`
          };
          const shortTitle = (titleFactories[style.id] || titleFactories.standard)();
          const title = `${shortTitle}｜${style.title}`;
          const prompt = `围绕“${subtheme}”展开思考。有人关注${angle.focus}，认为${category.core}也有人追问：${angle.question}请结合你的生活经验、人物观察与现实判断，${style.task}。不要套作，不得抄袭，不少于800字。`;
          const keywords = [...new Set([
            subtheme,
            category.label,
            angle.label,
            style.label,
            ...category.keywords
          ])];
          const item = {
            id,
            title,
            shortTitle,
            prompt,
            categoryId: category.id,
            categoryLabel: category.label,
            categoryIndex,
            subtheme,
            subthemeIndex,
            angleId: angle.id,
            angleLabel: angle.label,
            angleIndex,
            styleId: style.id,
            styleLabel: style.label,
            styleIndex,
            motif,
            quoteText: quote[0],
            quoteSource: quote[1],
            keywords,
            brief: `以“${subtheme}”为思考切口，围绕${angle.focus}辨析不同选择，配套提纲与800字以上${style.label}。`,
            searchText: normalizeText([
              title,
              subtheme,
              category.label,
              ...category.keywords,
              angle.label,
              style.label
            ].join(' '))
          };
          items.push(item);
          itemIndex.set(id, item);
        });
      });
    });
  });

  function buildMaterial(item) {
    const category = CATEGORY_DEFS[item.categoryIndex];
    const angle = ANGLES[item.angleIndex];
    const style = STYLES[item.styleIndex];
    return `真正的思考往往从一个人、一个瞬间或一次选择开始：${item.motif}。沿着“${item.subtheme}”继续追问：${angle.question}${category.core}${category.conflict}写作时不必把“材料”放在最前面，而应先写出人物在处境中的判断：他为什么这样选择，得到了什么，又是否忽视了另一面。把事实转化为自己的观点，再用具体行动与代价支撑，${angle.focus}才会显得可信。`;
  }

  function buildOutline(item) {
    const category = CATEGORY_DEFS[item.categoryIndex];
    const angle = ANGLES[item.angleIndex];
    return [
      { heading: '起：由具体画面入题', text: `从“${item.motif}”切入，引出“${item.subtheme}”，避免空泛议论。` },
      { heading: '承：界定核心与价值', text: `说明“${item.subtheme}”为何值得重视，把${category.core}转化为中心论点。` },
      { heading: '转：正面论证与例证', text: `围绕“${angle.label}”安排一个现实材料和一个文化材料，解释行动、条件与结果之间的逻辑。` },
      { heading: '合：辨析边界与反方', text: `回应“${category.conflict}”，指出只看一端会造成什么后果，并给出限定条件。` },
      { heading: '落：提出可执行路径', text: `回到青年身份，落实“${angle.action}”，以“${category.practice}”收束全文。` }
    ];
  }

  function buildEssay(item) {
    const category = CATEGORY_DEFS[item.categoryIndex];
    const angle = ANGLES[item.angleIndex];
    const style = STYLES[item.styleIndex];
    const variantIndex = (item.subthemeIndex * 2 + item.angleIndex * 3 + item.styleIndex * 5) % VARIANT_LINES.length;
    const variant = VARIANT_LINES[variantIndex];
    const reverseVariant = VARIANT_LINES[(variantIndex + 2) % VARIANT_LINES.length];
    const paragraphs = [
      `${style.opening}把目光移向“${item.subtheme}”，最先浮现的也许不是宏大的概念，而是${item.motif}。它看似平常，却把人与人、人与社会、当下与未来连接在一起。围绕${angle.focus}，我们需要回答的不是一个可以匆匆填写的结论，而是一个必须由事实、边界和行动共同支撑的问题。`,
      `理解“${item.subtheme}”，首先要说明它究竟指向什么。${category.core}由此看，${angle.lens}这一判断之所以成立，在于它把价值从抽象赞美拉回到真实生活：一种观念若不能解释犹豫、代价与限制，便很难指导人的选择。${item.quoteText}——${item.quoteSource}。这句古语提示我们，价值的生命力从来不只停留在被引用的一刻，而在于后来的人能否在新的处境中继续回答它。`,
      `进一步说，${angle.label}并不是把问题人为复杂化。${angle.focus}之所以值得讨论，是因为现实中的条件往往互相牵引。${variant[0]}${angle.turn}${variant[1]}以“${item.subtheme}”为例，若只追求表面效果，忽略长期责任，原本积极的目标也可能偏离方向；反之，若因风险而拒绝尝试，同样会失去改进的机会。清楚辨析两种偏差，才能让观点拥有可信的边界。`,
      `放到更大的社会尺度中，${category.social}${variant[2]}这要求不同主体共同承担分内责任，而不是把全部问题推给某一个人，也不能用一句“形势复杂”代替具体分析。家庭、学校、平台、企业、社会组织与个人都有各自的角色：有人需要提供规则和保障，有人需要提升能力与自觉。只有责任相互衔接，目标才可能从个别行动扩展为稳定秩序。`,
      `当然，作出判断还需要方法。${category.practice}${reverseVariant[0]}对于青年而言，“${item.subtheme}”不应只是作文里的高频词，而应成为观察生活的一副眼镜。我们既要保持理想，也要承认能力、时间和资源的有限；既要敢于表达，也要用资料、实验、观察和他人的反馈修正自己。把“${angle.action}”拆成今天可以做的一步，比笼统地等待一个完美时机更接近真正的责任。`,
      `还需警惕一种看似深刻的偷换：把说得多当成想得深，把姿态高当成行动强。${reverseVariant[1]}任何价值一旦缺少可检验的行动，就可能变成自我感动；任何行动若缺少反思与约束，也可能制造新的问题。因此，我们需要在“为什么”与“怎么办”之间保持来回往返，让原则进入流程，让善意接受结果检验。${reverseVariant[2]}这也是本题要求形成完整论证的意义：既表明立场，也解释条件，还提出能够落实的路径。`,
      `${style.closing}在“${item.subtheme}”中，那种值得坚持的力量，正是愿意从小处做起、在矛盾中保持清醒、把个人成长汇入真实需要的力量。${angle.action}，让每一次选择都对事实负责、对他人负责、对未来负责；当认识不再止于纸面，我们便真正拥有了回应时代的能力。`
    ];
    return paragraphs;
  }

  function build(id) {
    const item = itemIndex.get(id);
    if (!item) return null;
    const paragraphs = buildEssay(item);
    const essay = paragraphs.join('\n\n');
    const category = CATEGORY_DEFS[item.categoryIndex];
    const angle = ANGLES[item.angleIndex];
    const style = STYLES[item.styleIndex];
    return {
      ...item,
      material: buildMaterial(item),
      task: `结合材料，围绕“${item.subtheme}”，完成一篇不少于800字的${style.label}。`,
      outline: buildOutline(item),
      paragraphs,
      essay,
      charCount: countChineseChars(essay),
      thesis: `${angle.lens}在“${item.subtheme}”中，应${angle.action}。`,
      highlights: [
        `从“${item.motif}”这一具体画面切入，避免空泛。`,
        `引用“${item.quoteText}”，并完成由古语到现实问题的转译。`,
        `围绕“${category.conflict}”进行让步与反驳，使论证有边界。`
      ],
      finalTip: `可将第五、六段中的方法句替换为自己身边的真实观察，但不能改变中心论点，也不要编造数据。`,
      sourceNote: `原创变式题，参考普通高中语文课程标准中的文学阅读与写作、思辨性阅读与表达任务群，以及近年高考语文作文常见的材料思辨与社会生活方向。`
    };
  }

  function search(query, limit = 30) {
    const rawQuery = String(query || '').trim();
    if (!rawQuery) return [];
    const normalized = normalizeText(rawQuery);
    const aliasMap = {
      '45度人生': ['45度人生', '成长', '青春'],
      '四十五度人生': ['45度人生', '成长', '青春'],
      '前额叶': ['前额叶友好', '成长', '情绪'],
      'ai写作': ['人工智能写作', 'ai教育', '人机协作'],
      'ai': ['人工智能', 'ai教育', '人机协作', '算法推荐'],
      '亲情': ['亲情', '家庭', '陪伴'],
      '友情': ['友情', '朋友', '友谊'],
      '科技': ['科技创新', '人工智能', '芯片', '航天']
    };
    const aliases = aliasMap[normalized] || [];
    const terms = (aliases.length ? aliases : [rawQuery])
      .map(normalizeText)
      .filter(Boolean);
    const scored = items
      .map((item) => {
        let score = 0;
        terms.forEach((term) => {
          if (item.searchText.includes(term)) score += term.length * 3;
          if (normalizeText(item.subtheme).includes(term)) score += 30;
          if (normalizeText(item.categoryLabel).includes(term)) score += 18;
          if (normalizeText(item.angleLabel).includes(term)) score += 12;
        });
        return { item, score };
      })
      .filter((entry) => entry.score > 0)
      .sort((left, right) => right.score - left.score || left.item.categoryIndex - right.item.categoryIndex);
    const topScore = scored[0]?.score || 0;
    const minimumScore = topScore >= 35 ? topScore * 0.68 : 1;
    const ranked = scored
      .filter((entry) => entry.score >= minimumScore)
      .slice(0, limit)
      .map((entry) => entry.item);
    return ranked;
  }

  window.ESSAY_BANK = {
    version: '1.0',
    total: items.length,
    categories: CATEGORY_DEFS.map((category, index) => ({
      id: category.id,
      label: category.label,
      glyph: category.glyph,
      accent: category.accent,
      soft: category.soft,
      count: category.subthemes.length * ANGLES.length * STYLES.length,
      subthemeCount: category.subthemes.length,
      index
    })),
    angles: ANGLES,
    styles: STYLES,
    items,
    get: (id) => itemIndex.get(id) || null,
    build,
    search,
    normalizeText,
    countChineseChars
  };
})();

(function () {
  'use strict';

  window.WM_AI_CONFIG = {
    endpoint: 'https://wm-ai-assistant.pages.dev/api/ai',
    endpoints: [
      'https://wm-ai-assistant.pages.dev/api/ai',
      'https://wm-ai-assistant-backup.pages.dev/api/ai',
      'https://wm-ai-assistant.sent-note.workers.dev'
    ],
    dailyLimit: 10,
    requestTimeoutMs: 120000
  };
})();

(function () {
  'use strict';

  let PAGE = document.body.dataset.page || '';
  const content = window.WENMAI_CONTENT || {};
  const legacy = window.LIBRARY_DATA || {};
  const state = {
    account: null,
    favorites: [],
    favoriteIds: new Set(),
    collectionIds: new Set(),
    myTab: 'read_later',
    updates: [],
    updatesAt: null,
    catalog: [],
    catalogMap: new Map(),
    entrepreneurs: [],
    entrepreneurMap: new Map(),
    sources: [],
    sourceMap: new Map(),
    quotes: [],
    visibleCount: 12,
    discoverCategory: 'all',
    discoverQuery: '',
    peopleFilter: 'all',
    writingVisible: 12,
    entrepreneurQuery: '',
    entrepreneurField: 'all',
    entrepreneurVisible: 24,
    quoteIndex: 0,
    rhetoricQuery: '',
    rhetoricGroup: '全部',
    rhetoricVisible: 12,
    liveNews: [],
    liveNewsAt: null,
    liveNewsError: '',
    liveNewsCategory: 'all',
    liveNewsHot: [],
    essayBankCategory: 'all',
    essayBankSubtheme: 'all',
    essayBankAngle: 'all',
    essayBankStyle: 'all',
    essayBankQuery: '',
    essayBankVisible: 48,
    poetryVisible: 48,
    poetrySection: '',
    aiTab: 'free',
    aiFreeMode: 'search',
    aiQuota: null,
    showSupportCards: false,
    directoryOpen: '',
    toastTimer: null
  };

  const PAGE_META = {
    search: { title: '全库搜索' },
    home: { title: '首页' },
    discover: { title: '发现' },
    people: { title: '人物' },
    writing: { title: '写作工坊' },
    rhetoric: { title: '独立修辞库' },
    favorites: { title: '我的稍后再读' },
    detail: { title: '资料详情' },
    about: { title: '资料源与更新' },
    entrepreneurs: { title: '企业家素材库' },
    entrepreneur: { title: '企业家档案' },
    guide: { title: '高中议论文写作指导' },
    hotspots: { title: '时政与科技热点' },
    monthly: { title: '每月热点作文素材' },
    shenzhenExam: { title: '深圳3+证书作文真题' },
    essayBank: { title: '6000篇作文题材库' },
    essayBankDetail: { title: '作文题材详情' },
    poetry: { title: '古诗词' },
    aiAssistant: { title: 'AI 写作助教' }
  };

  let routeProgress = null;
  let routeHideTimer = null;
  let entrepreneurScriptPromise = null;
  let aiReconnectTimer = null;

  function safeExternalUrl(value) {
    try {
      const url = new URL(String(value || ''), location.href);
      return ['http:', 'https:'].includes(url.protocol) ? url.href : '#';
    } catch {
      return '#';
    }
  }

  function pageFromUrl(url) {
    const filename = url.pathname.split('/').pop() || '';
    if (!filename.endsWith('.html')) return '';
    const rawPage = filename.slice(0, -5);
    const page = rawPage === 'shenzhen-exam'
      ? 'shenzhenExam'
      : rawPage === 'essay-bank'
        ? 'essayBank'
      : rawPage === 'essay-bank-detail'
        ? 'essayBankDetail'
        : rawPage === 'ai-assistant'
          ? 'aiAssistant'
          : rawPage;
    return PAGE_META[page] ? page : '';
  }

  function isRoutableUrl(url) {
    return url.origin === location.origin && Boolean(pageFromUrl(url));
  }

  function loadScriptOnce(src, globalName) {
    if (window[globalName]) return Promise.resolve();
    if (globalName === 'ENTREPRENEURS' && entrepreneurScriptPromise) {
      return entrepreneurScriptPromise;
    }
    const promise = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error(`dependency-load-failed:${src}`));
      document.head.appendChild(script);
    });
    if (globalName === 'ENTREPRENEURS') entrepreneurScriptPromise = promise;
    return promise;
  }

  async function ensureRouteDependencies(page) {
    if (['favorites', 'entrepreneurs', 'entrepreneur'].includes(page)) {
      await loadScriptOnce('entrepreneurs-data.js?v=20261223-34', 'ENTREPRENEURS');
      if (Array.isArray(window.ENTREPRENEURS)) {
        state.entrepreneurs = window.ENTREPRENEURS;
        state.entrepreneurMap = new Map(
          state.entrepreneurs.map((entrepreneur) => [entrepreneur.id, entrepreneur])
        );
      }
    }
  }

  function showRouteProgress() {
    if (!routeProgress) {
      routeProgress = document.createElement('div');
      routeProgress.id = 'routeProgress';
      routeProgress.setAttribute('aria-hidden', 'true');
      document.body.appendChild(routeProgress);
    }
    window.clearTimeout(routeHideTimer);
    requestAnimationFrame(() => routeProgress.classList.add('active'));
  }

  function hideRouteProgress() {
    window.clearTimeout(routeHideTimer);
    routeHideTimer = window.setTimeout(() => {
      routeProgress?.classList.remove('active');
    }, 0);
  }

  async function navigatePage(href, options = {}) {
    let url;
    try {
      url = new URL(href, location.href);
    } catch {
      return false;
    }
    if (!isRoutableUrl(url)) return false;
    const page = pageFromUrl(url);
    const push = options.push !== false;
    const target = `${url.pathname}${url.search}${url.hash}`;

    if (push && url.pathname === location.pathname && url.search === location.search) {
      if (url.hash) {
        document.getElementById(decodeURIComponent(url.hash.slice(1)))?.scrollIntoView({ behavior: 'auto' });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
      return true;
    }

    showRouteProgress();
    try {
      await ensureRouteDependencies(page);
    } catch {
      hideRouteProgress();
      return false;
    }
    if (push) history.pushState({ page }, '', target);

    PAGE = page;
    document.body.dataset.page = page;
    document.body.dataset.title = PAGE_META[page].title;
    document.title = `${PAGE_META[page].title}｜语文 × 电商跨学科语料库`;
    setupShell();
    renderCurrentPage();
    updateFavoriteButtons();
    if (!options.restoreScroll) window.scrollTo({ top: 0, behavior: 'auto' });
    if (url.hash) {
      try {
        const targetId = decodeURIComponent(url.hash.slice(1));
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'auto', block: 'start' });
      } catch {
        // 无效锚点不影响页面切换。
      }
    }
    if (typeof options.onCommit === 'function') options.onCommit();
    hideRouteProgress();
    return true;
  }

  function openSearchTransition(trigger) {
    if (PAGE === 'search') {
      document.getElementById('searchPageInput')?.focus();
      return;
    }
    if (document.body.classList.contains('search-opening')) return;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !trigger?.animate) {
      navigatePage('search.html', {
        skipViewTransition: true,
        onCommit: () => document.getElementById('searchPageInput')?.focus()
      });
      return;
    }

    const rect = trigger.getBoundingClientRect();
    const desktop = window.innerWidth >= 1040;
    const targetLeft = desktop ? 320 : 14;
    const targetTop = desktop ? 88 : 78;
    const targetWidth = Math.max(280, window.innerWidth - targetLeft - (desktop ? 28 : 14));
    const targetHeight = window.innerWidth >= 760 ? 66 : 56;
    const dx = rect.left - targetLeft;
    const dy = rect.top - targetTop;
    const sx = Math.max(0.22, rect.width / targetWidth);
    const sy = Math.max(0.42, rect.height / targetHeight);
    const backdrop = document.createElement('div');
    backdrop.className = 'search-morph-backdrop';
    const proxy = document.createElement('div');
    proxy.className = 'search-morph-proxy';
    proxy.innerHTML = `
      <span class="morph-search-icon">⌕</span>
      <span class="morph-search-copy">搜索人物、公司、同义词、真题与例文…</span>
      <span class="morph-search-key">${(SEARCH_QUERY_UNIVERSE.length + (window.ESSAY_BANK?.total || 0)).toLocaleString('zh-CN')}+</span>
    `;
    Object.assign(proxy.style, {
      left: `${targetLeft}px`,
      top: `${targetTop}px`,
      width: `${targetWidth}px`,
      height: `${targetHeight}px`,
      transformOrigin: 'top left'
    });
    document.body.append(backdrop, proxy);
    document.body.classList.add('search-opening');

    const backdropAnimation = backdrop.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      { duration: 320, easing: 'linear', fill: 'forwards' }
    );
    const animation = proxy.animate(
      [
        {
          transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`,
          opacity: 0.82
        },
        {
          transform: 'translate(0, 0)',
          opacity: 1
        }
      ],
      {
        duration: 320,
        easing: 'linear',
        fill: 'forwards'
      }
    );

    const cleanup = () => {
      animation.cancel();
      backdropAnimation.cancel();
      proxy.remove();
      backdrop.remove();
      document.body.classList.remove('search-opening');
    };
    animation.finished
      .then(() =>
        navigatePage('search.html', {
          skipViewTransition: true,
          onCommit: () => document.getElementById('searchPageInput')?.focus()
        })
      )
      .then(cleanup)
      .catch(cleanup);
  }

  function escapeHTML(value) {
    return String(value ?? '')
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function coverVars(cover) {
    return `--cover-accent:${cover?.accent || '#0b6657'};--cover-soft:${cover?.soft || '#e6f2ee'}`;
  }

  function stringHash(value) {
    let hash = 0;
    for (const char of String(value || '')) {
      hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
    }
    return hash;
  }

  function illustrationFor(item) {
    const categories = item.categories || [];
    const pick = (pool) => pool[stringHash(item.id || item.title) % pool.length];
    if (item.visual) return item.visual;
    if (item.type === 'company-profile') return 'assets/company.svg';
    if (item.type === 'person-period') return 'assets/timeline.svg';
    if (['tech-profile', 'tech-topic', 'tech-ai'].includes(item.type)) {
      const context = `${item.id || ''} ${item.title || ''} ${item.subtitle || ''} ${(item.tags || []).join(' ')}`;
      if (/航天|火箭|空间站|嫦娥|天问|北斗|星舰|卫星|深空/.test(context)) return 'assets/space.svg';
      if (/AI|人工智能|芯片|鸿蒙|操作系统|Codex|Claude|ChatGPT|机器人|算力|大模型|半导体/.test(context)) return 'assets/chip.svg';
      return 'assets/science.svg';
    }
    if (item.type === 'person') {
      if (categories.includes('ai')) return 'assets/ai.svg';
      if (categories.includes('ecommerce')) return 'assets/people.svg';
      return 'assets/people.svg';
    }
    if (categories.includes('ai')) return item.generated ? pick(['assets/ai.svg', 'assets/research.svg', 'assets/current.svg']) : 'assets/ai.svg';
    if (categories.includes('ecommerce')) return item.generated ? pick(['assets/ecommerce.svg', 'assets/people.svg', 'assets/research.svg']) : 'assets/ecommerce.svg';
    if (categories.includes('quotes')) return item.generated ? pick(['assets/quotes.svg', 'assets/research.svg', 'assets/classics.svg']) : 'assets/quotes.svg';
    if (categories.includes('writing')) return item.generated ? pick(['assets/writing.svg', 'assets/quotes.svg', 'assets/people.svg']) : 'assets/writing.svg';
    if (categories.includes('rhetoric')) return item.generated ? pick(['assets/rhetoric.svg', 'assets/research.svg', 'assets/writing.svg']) : 'assets/rhetoric.svg';
    if (categories.includes('current')) return item.generated ? pick(['assets/current.svg', 'assets/research.svg', 'assets/classics.svg']) : 'assets/current.svg';
    if (categories.includes('classics')) return item.generated ? pick(['assets/classics.svg', 'assets/research.svg', 'assets/rhetoric.svg']) : 'assets/classics.svg';
    if (categories.includes('people')) return item.generated ? pick(['assets/people.svg', 'assets/research.svg', 'assets/writing.svg']) : 'assets/people.svg';
    return 'assets/research.svg';
  }

  function coverArt(item, extraClass = '') {
    return `
      <div class="cover-art ${extraClass}" style="${coverVars(item.cover)}">
        <img class="cover-illustration" src="${illustrationFor(item)}" alt="" loading="lazy" decoding="async">
        <span class="cover-glyph">${escapeHTML(item.cover?.glyph || '文')}</span>
      </div>
    `;
  }

  function favoriteButton(itemId, extraClass = '') {
    const saved = state.favoriteIds.has(itemId);
    return `<button class="fav-btn ${saved ? 'saved' : ''} ${extraClass}" type="button"
      data-favorite="${escapeHTML(itemId)}" aria-label="${saved ? '移出稍后再读' : '加入稍后再读'}"
      aria-pressed="${saved}" title="${saved ? '移出稍后再读' : '加入稍后再读'}"></button>`;
  }

  function readLaterButton(itemId, extraClass = '') {
    const saved = state.favoriteIds.has(itemId);
    return `<button class="read-later-btn ${saved ? 'saved' : ''} ${extraClass}" type="button"
      data-favorite="${escapeHTML(itemId)}" data-read-later
      aria-label="${saved ? '移出稍后再读' : '加入稍后再读'}"
      aria-pressed="${saved}">
      <span class="rl-star" aria-hidden="true">${saved ? '★' : '☆'}</span>
      <span class="rl-text">${saved ? '已加入稍后再读' : '稍后再读'}</span>
    </button>`;
  }

  function collectionButton(itemId, extraClass = '') {
    const saved = state.collectionIds.has(itemId);
    return `<button class="collection-btn ${saved ? 'saved' : ''} ${extraClass}" type="button"
      data-collection="${escapeHTML(itemId)}"
      aria-label="${saved ? '取消个人收藏' : '加入个人收藏'}"
      aria-pressed="${saved}">
      <span aria-hidden="true">${saved ? '◆' : '◇'}</span>
      <b>${saved ? '已收藏' : '个人收藏'}</b>
    </button>`;
  }

  function cardTone(item) {
    const tones = ['sage', 'sky', 'peach', 'lilac', 'butter', 'mint', 'rose', 'sand'];
    return tones[stringHash(`${item.id}|${(item.categories || []).join('|')}`) % tones.length];
  }

  function splitCardTitle(item) {
    const raw = String(item.title || '').trim();
    if (item.type === 'quote') {
      if (item.generated) {
        return {
          prefix: '句子迁移专项',
          title: `${item.tags?.[0] || '主题'}·${item.tags?.[1] || '表达'}｜${item.quoteText || raw}`
        };
      }
      return { prefix: '句子迁移', title: item.quoteText || raw };
    }
    const parts = raw.split('｜');
    if (parts.length > 1) {
      const rest = parts.slice(1).join('｜');
      if (item.type === 'generated') {
        return {
          prefix: parts[0],
          title: `${parts[0]}：围绕“${rest}”的专项训练`
        };
      }
      return { prefix: parts[0], title: rest };
    }
    if (item.type === 'rhetoric-tool') return { prefix: `修辞库 · ${item.themeWord || '表达'}`, title: raw };
    return { prefix: item.generated ? '写作指导卡' : '专题精读', title: raw };
  }

  function instructionFor(item) {
    const category = (item.categories || []).find((entry) =>
      ['writing', 'rhetoric', 'people', 'ai', 'ecommerce', 'current', 'quotes', 'classics', 'tech'].includes(entry)
    );
    return {
      writing: '先圈出中心句，再把叙例压成两句，用“让步—反驳—回扣”完成一段可直接仿写的议论。',
      rhetoric: '先判断表达效果，再仿写一句；最后补一句使用边界，避免修辞遮住事实。',
      people: '按“处境—选择—行动—代价—意义”抓人物，不写空泛的“成功学”。',
      ai: '同时写清技术价值、风险边界和责任主体，至少补一条可核验事实。',
      ecommerce: '按“使用场景—真实需求—证据—限制条件—售后责任”组织表达。',
      current: '先核对来源和日期，再写中心论点、反方质疑与一条可执行建议。',
      quotes: '保留原句，解释关键词，再连接一个人物或现实材料，不能只堆金句。',
      classics: '先解释原句，再提炼古今相通的问题，最后落到当代事例。',
      tech: '按“技术难题—关键选择—工程验证—社会边界”分析，既写突破，也写代价与责任。'
    }[category] || item.prompt || '先概括材料，再提出判断，并用事实、机制与边界完成论证。';
  }

  function shortenText(value, limit = 148) {
    const text = String(value || '').replace(/\s+/g, ' ').trim();
    return text.length > limit ? `${text.slice(0, limit)}…` : text;
  }

  function showToast(message) {
    let toast = document.getElementById('portalToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'portalToast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  async function api(path, options = {}) {
    if (window.WM_CLOUD && typeof window.WM_CLOUD.api === 'function') {
      return window.WM_CLOUD.api(path, options);
    }
    const response = await fetch(path, {
      credentials: 'include',
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(options.headers || {})
      },
      ...options
    });
    let data = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }
    return { response, data };
  }

  function normalizeLegacyData() {
    if (!Array.isArray(legacy.items)) return [];
    const sectionMap = Object.fromEntries((legacy.sections || []).map((section) => [section.id, section]));
    const categoryMap = {
      poetics: ['classics', 'featured'],
      rhetoric: ['rhetoric', 'writing'],
      scene: ['ecommerce', 'featured'],
      thinking: ['current', 'writing'],
      writing: ['writing', 'featured'],
      bridge: ['ai', 'writing']
    };
    return legacy.items.map((item) => {
      const section = sectionMap[item.section] || {};
      return {
        id: item.id,
        type: 'legacy',
        title: item.title,
        subtitle: item.subtitle || `${section.label || '综合'} · 语文资料`,
        categories: categoryMap[item.section] || ['featured'],
        tags: item.tags || [],
        summary: item.summary || '',
        cover: {
          glyph: section.icon || '文',
          accent: section.color || '#0b6657',
          soft: section.soft || '#e6f2ee'
        },
        readTime: 4,
        facts: item.principles || [],
        sections: (item.body || []).map((block) => ({
          heading: block.label,
          text: block.text
        })),
        model: item.quote || '',
        modelFrom: item.quoteFrom || '',
        prompt: item.prompt || '',
        sourceIds: item.sourceIds || [],
        related: (item.links || []).map((link) => link.id)
      };
    });
  }

  function normalizeQuotes() {
    const newQuotes = (content.quotes || []).map((quote) => ({
      id: quote.id,
      type: 'quote',
      title: quote.text,
      subtitle: `${quote.author} · ${quote.source}`,
      categories: ['quotes', 'featured'],
      tags: quote.themes || [],
      summary: quote.use || '可用于议论文、记叙文与时评写作。',
      cover: { glyph: '句', accent: '#0b6657', soft: '#e6f2ee' },
      readTime: 1,
      facts: [],
      sections: [
        { heading: '适用主题', text: (quote.themes || []).join('、') },
        { heading: '写作运用', text: quote.use || '结合具体人物、事件与论点使用。' }
      ],
      model: quote.text,
      modelFrom: `${quote.author} · ${quote.source}`,
      prompt: `围绕“${(quote.themes || ['成长'])[0]}”写一段 120 字示例，并自然引用这句话。`,
      sourceIds: [],
      related: [],
      quoteText: quote.text,
      author: quote.author,
      source: quote.source,
      use: quote.use
    }));
    const legacyQuotes = (legacy.quotes || []).map((quote, index) => ({
      id: `legacy-quote-${index + 1}`,
      type: 'quote',
      title: quote.text,
      subtitle: `${quote.author} · ${quote.source}`,
      categories: ['quotes'],
      tags: ['古诗文', '写作'],
      summary: quote.use || '可用于议论文与记叙文写作。',
      cover: { glyph: '古', accent: '#6a5a8a', soft: '#eee9f3' },
      readTime: 1,
      facts: [],
      sections: [
        { heading: '适用方向', text: quote.use || '结合具体主题迁移使用。' }
      ],
      model: quote.text,
      modelFrom: `${quote.author} · ${quote.source}`,
      prompt: `将这句话用于一个现实人物或校园事件，写一段不超过 150 字的论证。`,
      sourceIds: [],
      related: quote.itemId ? [quote.itemId] : [],
      quoteText: quote.text,
      author: quote.author,
      source: quote.source,
      use: quote.use
    }));
    return [...newQuotes, ...legacyQuotes].filter(
      (quote, index, array) => array.findIndex((entry) => entry.id === quote.id) === index
    );
  }

  const THEME_BANK = [
    { w: '爱情', a: '恋爱 情感 婚姻 亲密关系', q: '两情若是久长时，又岂在朝朝暮暮。', s: '秦观《鹊桥仙》', d: '亲密关系中的吸引、尊重、承诺与边界', e: '情侣礼赠、陪伴服务与节日营销', ai: 'AI 情感陪伴不能替代真实沟通与责任', c: '只谈浪漫冲动，忽略尊重、独立与长期承担' },
    { w: '青春', a: '青年 少年 成长阶段 朝气', q: '盛年不重来，一日难再晨。', s: '陶渊明《杂诗》', d: '青春不是年龄标签，而是探索、试错与责任意识的形成', e: '青年消费、校园品牌与成长型内容', ai: '青年学习 AI 工具时应保留判断与原创', c: '把青春只写成热血口号，忽略方向与自律' },
    { w: '成长', a: '成熟 蜕变 进步 历练', q: '千淘万漉虽辛苦，吹尽狂沙始到金。', s: '刘禹锡《浪淘沙》', d: '成长来自经历、反思与修正，而非一次成功', e: '新手到熟手的真实使用过程与前后对比', ai: 'AI 反馈可以辅助成长，但不能代替自主练习', c: '把成长写成直线上升，忽略反复与代价' },
    { w: '奋斗', a: '拼搏 努力 进取 追梦', q: '路漫漫其修远兮，吾将上下而求索。', s: '屈原《离骚》', d: '奋斗需要目标、方法、长期投入与合理边界', e: '创业故事、研发过程与普通劳动者', ai: '技术提升效率后，人的创造与判断仍不可缺席', c: '把奋斗等同于透支身体或只讲吃苦不谈方向' },
    { w: '坚持', a: '坚守 毅力 恒心 不放弃', q: '锲而不舍，金石可镂。', s: '荀子《劝学》', d: '坚持不是拒绝改变，而是在反馈中持续接近目标', e: '长期品牌、产品迭代与用户服务', ai: '模型迭代需要长期实验、评估与纠错', c: '把坚持写成盲目重复，忽略方法调整与止损' },
    { w: '选择', a: '抉择 取舍 决定 方向', q: '鱼，我所欲也；熊掌，亦我所欲也。', s: '孟子《鱼我所欲也》', d: '选择的价值在于明确标准并承担机会成本', e: '选品、套餐设计与消费者决策', ai: 'AI 可以提供选项，但价值排序应由人负责', c: '只写选了哪条路，不写放弃、代价与判断标准' },
    { w: '责任', a: '担当 使命 义务 负责', q: '先天下之忧而忧，后天下之乐而乐。', s: '范仲淹《岳阳楼记》', d: '责任是把影响力、能力与可能的后果联系起来', e: '产品安全、售后履约与平台治理', ai: 'AI 生成内容的核验与最终署名责任仍属于人', c: '只喊“要有责任感”，不写谁负责、如何负责' },
    { w: '担当', a: '挺身而出 使命感 作为 勇气', q: '士不可以不弘毅，任重而道远。', s: '《论语·泰伯》', d: '担当不是替所有人做主，而是在关键时刻采取可行行动', e: '危机公关、助农履约与服务承诺', ai: '面对技术风险，开发者与使用者都应承担说明和纠错责任', c: '把担当写成悲壮表态，缺少具体行动与制度保障' },
    { w: '创新', a: '创造 突破 革新 原创', q: '问渠那得清如许？为有源头活水来。', s: '朱熹《观书有感》', d: '创新需要持续输入、真实问题、试错与责任边界', e: '产品迭代、国潮设计与品牌联名', ai: '生成式 AI 降低内容生产门槛，原创判断更显重要', c: '把新奇当创新，忽略用户价值与可靠性' },
    { w: '科技', a: '技术 科学 研发 工程', q: '苟日新，日日新，又日新。', s: '《礼记·大学》', d: '科技改变能力边界，也生成新的伦理与治理问题', e: '智能客服、物流算法与消费体验', ai: '技术能力越强，越需要透明、核验与责任设计', c: '只赞叹技术强大，不讨论成本、风险与公平' },
    { w: 'AI', a: '人工智能 大模型 智能 算法模型', q: '工欲善其事，必先利其器。', s: '《论语·卫灵公》', d: 'AI 是工具与协作系统，其价值取决于目标、数据与责任', e: '智能推荐、客服、内容生成与供应链预测', ai: '人机协作应保留观察、核验、署名与退出权', c: '把 AI 神化或妖魔化，忽略具体场景与证据' },
    { w: '诚信', a: '真诚 守信 信誉 诚实', q: '人而无信，不知其可也。', s: '《论语·为政》', d: '诚信是长期合作的底层规则，需要事实透明与一致行动', e: '商品描述、评价体系、直播承诺与售后', ai: 'AI 内容应标明来源与生成边界，不能伪造证据', c: '把诚信只当道德口号，忽略制度、成本与监督' },
    { w: '亲情', a: '父母 家庭 陪伴 代际', q: '慈母手中线，游子身上衣。', s: '孟郊《游子吟》', d: '亲情不只在于付出，也在于理解、沟通与适度边界', e: '适老产品、家庭场景与节日表达', ai: 'AI 陪伴可提供提醒，却不能取代家人真实关注', c: '只写牺牲与感动，忽略沟通和彼此独立' },
    { w: '友情', a: '朋友 友谊 同伴 同行', q: '海内存知己，天涯若比邻。', s: '王勃《送杜少府之任蜀州》', d: '真正的友谊建立在尊重、信任和共同成长上', e: '社群运营、用户共创与同伴学习', ai: '算法可以推荐同好，不能自动建立真实信任', c: '把朋友等同于点赞或热闹，不讨论分歧与边界' },
    { w: '家国', a: '国家 家国情怀 社会责任 民族', q: '位卑未敢忘忧国。', s: '陆游《病起书怀》', d: '家国情怀应落实为真实责任、专业行动与理性表达', e: '国货出海、乡村振兴与公共品牌', ai: '技术自主与开放合作需要同时讨论安全与共享', c: '把爱国写成口号或盲目排他，忽略事实与责任' },
    { w: '教育', a: '学习 教学 教师 培养', q: '不愤不启，不悱不发。', s: '《论语·述而》', d: '教育的价值在于激发主动思考、迁移能力与完整人格', e: '知识型直播、课程设计与学习产品', ai: 'AI 可提供反馈，教育者仍需设计问题与评价过程', c: '用分数和效率替代学习本身，忽略个体差异' },
    { w: '时间', a: '光阴 效率 珍惜 时代', q: '逝者如斯夫，不舍昼夜。', s: '《论语·子罕》', d: '时间管理的核心不是塞满任务，而是选择值得投入的事', e: '即时零售、限时活动与效率工具', ai: '算法争夺注意力，人更需要设定使用边界', c: '只写“珍惜时间”，不讨论方向、节奏与休息' },
    { w: '合作', a: '协作 团队 共赢 伙伴', q: '二人同心，其利断金。', s: '《周易·系辞上》', d: '合作并非消除差异，而是以规则整合不同能力', e: '供应链协同、联名与开放平台', ai: '人机协作要明确谁提问、谁核验、谁负责', c: '只谈维持和谐，不敢指出分歧、分工与责任' },
    { w: '挫折', a: '失败 困境 逆境 试错', q: '胜固欣然，败亦可喜。', s: '苏轼《观棋》', d: '失败的教育价值来自复盘与修正，而非自动带来成功', e: '产品迭代、创业转折与用户反馈', ai: '模型试错需要测试集和边界，个人成长也需要反馈', c: '把苦难直接美化为成功资本，忽略支持与代价' },
    { w: '理想', a: '梦想 目标 信念 远方', q: '长风破浪会有时，直挂云帆济沧海。', s: '李白《行路难》', d: '理想需要现实路径、阶段行动与持续校正', e: '创业愿景、品牌使命与产品路线', ai: '技术愿景必须接受风险、伦理与公共利益检验', c: '只写宏伟愿望，不写条件、步骤与现实约束' },
    { w: '自由', a: '自主 选择权 独立 解放', q: '从心所欲，不逾矩。', s: '《论语·为政》', d: '自由包含选择、能力与不伤害他人的边界', e: '用户退出权、算法关闭与消费自主', ai: '技术应增加人的选择，而非用依赖替代自主', c: '把自由等同于随心所欲，忽略责任与规则' },
    { w: '规则', a: '制度 规范 法治 秩序', q: '不以规矩，不能成方圆。', s: '《孟子·离娄上》', d: '规则为合作提供稳定预期，也应能解释、申诉与改进', e: '直播规范、平台治理与售后条款', ai: '算法规则需要透明、可解释与人工复核', c: '把规则只写成约束，不讨论程序公平与改进机制' },
    { w: '文化', a: '文明 人文 精神 价值', q: '观乎人文，以化成天下。', s: '《周易·贲卦》', d: '文化既是传统积累，也是当代人的生活方式与意义选择', e: '国潮联名、内容创作与地方文旅', ai: '生成内容应尊重文化语境与来源，不制造刻板符号', c: '只堆传统元素，不解释真实生活与价值' },
    { w: '传统', a: '传承 经典 历史 文脉', q: '温故而知新，可以为师矣。', s: '《论语·为政》', d: '传统不是静止复制，而是在理解基础上持续转化', e: '非遗工艺、节气营销与老字号创新', ai: '数字化保护便于传播，但不能替代真实传承人', c: '把复古当传承，忽略当代使用与创新发展' },
    { w: '环保', a: '生态 绿色 低碳 可持续', q: '取之有度，用之有节，则常足。', s: '《资治通鉴》', d: '环保需要个人选择、企业设计与制度约束共同推进', e: '绿色包装、循环包装与低碳商品', ai: '智能调度可减少浪费，也需评估算力能耗', c: '把环保写成口号，忽略全生命周期成本与便利性' },
    { w: '消费', a: '购物 购买 消费者 欲望', q: '俭，德之共也；侈，恶之大也。', s: '《左传·庄公二十四年》', d: '消费既是需求满足，也是价值判断与身份表达', e: '直播促单、价格策略、品质与售后', ai: '推荐算法帮助选择，也可能制造冲动与信息茧房', c: '只批评消费欲望，不讨论品质、价格与消费者权利' },
    { w: '平台', a: '互联网平台 规则 生态 连接', q: '君子生非异也，善假于物也。', s: '荀子《劝学》', d: '平台连接多方并制定规则，必须平衡效率、公平与责任', e: '电商平台、评价体系与商家治理', ai: '平台算法决定可见度，需要透明与申诉渠道', c: '把平台只当工具或主宰，忽略多方权利' },
    { w: '劳动', a: '工作 奋斗者 劳动者 职业', q: '民生在勤，勤则不匮。', s: '《左传·宣公十二年》', d: '劳动创造价值，也需要尊严、安全与合理回报', e: '主播、客服、配送与内容创作者', ai: '算法管理提高效率，也要保障节奏与申诉权', c: '赞美劳动却忽略劳动条件与分配公平' },
    { w: '匠心', a: '工匠精神 专注 手工 精细', q: '如切如磋，如琢如磨。', s: '《诗经·卫风·淇奥》', d: '匠心是对细节、材料、时间与使用者负责的长期实践', e: '非遗手作、产品测试与制造品质', ai: '机器提高精度，人的审美与责任仍决定标准', c: '只写缓慢重复，不讨论标准、创新与使用价值' },
    { w: '勇气', a: '勇敢 胆识 直面 风险', q: '知者不惑，仁者不忧，勇者不惧。', s: '《论语·子罕》', d: '勇气不是没有恐惧，而是在理解风险后仍选择行动', e: '创业者转型、品牌道歉与危机回应', ai: '面对技术风险，公开限制与纠错同样需要勇气', c: '把勇气写成鲁莽冒险，不看证据与代价' },
    { w: '自律', a: '克制 自省 习惯 管理', q: '吾日三省吾身。', s: '《论语·学而》', d: '自律不是压抑一切欲望，而是让长期目标参与当下选择', e: '理性消费、使用时长与内容发布', ai: '工具提醒只能辅助，自主管理无法外包', c: '把自律写成单纯意志力，忽略环境与工具设计' },
    { w: '善良', a: '善意 同情 同理心 助人', q: '己所不欲，勿施于人。', s: '《论语·卫灵公》', d: '善良既需要同理心，也需要尊重、能力与边界', e: '助农传播、公益营销与客服沟通', ai: '技术服务应特别保护缺少退出能力的人', c: '只讲好心，不看行动效果与受助者尊严' },
    { w: '生命', a: '人生 存在 健康 意义', q: '人生天地之间，若白驹之过隙，忽然而已。', s: '《庄子·知北游》', d: '生命有限，因选择与关系而获得重量', e: '健康消费、适老服务与安全设计', ai: '技术应服务生命质量，不把效率置于安全之上', c: '只谈宏大意义，忽略具体的人与真实处境' },
    { w: '故乡', a: '家乡 乡土 乡愁 归乡', q: '露从今夜白，月是故乡明。', s: '杜甫《月夜忆舍弟》', d: '故乡既是一处地方，也是人与记忆、身份的联系', e: '地方特产、文旅品牌与返乡创业', ai: '数字技术可以传播乡土，但不能把地方简化成标签', c: '只堆乡愁意象，不写真实产业与生活' },
    { w: '阅读', a: '读书 书籍 经典 深度阅读', q: '操千曲而后晓声，观千剑而后识器。', s: '刘勰《文心雕龙·知音》', d: '阅读不是信息堆积，而是理解、比较与形成判断', e: '知识型内容、书单与阅读产品', ai: 'AI 摘要提高效率，也需回到原文核对语境', c: '只统计阅读数量，不讨论思考与迁移' },
    { w: '写作', a: '作文 表达 文章 议论文', q: '文章合为时而著，歌诗合为事而作。', s: '白居易《与元九书》', d: '写作是发现问题、组织证据与承担表达责任的过程', e: '详情页、直播脚本、品牌故事与客服', ai: 'AI 可辅助生成，真实观察、事实核验与署名属于作者', c: '把写作当辞藻堆砌，忽略对象、目的与证据' },
    { w: '直播', a: '直播电商 带货 主播 互动', q: '修辞立其诚。', s: '《周易·乾·文言》', d: '直播在即时互动中建立信任，也必须守住真实与透明', e: '讲品、演示、答疑、售后与促单', ai: 'AI 数字人直播需标识身份并承担同样责任', c: '只看到成交和流量，忽略冲动、误导与售后' },
    { w: '品牌', a: '企业品牌 品牌故事 形象 信任', q: '诚者，天之道也；思诚者，人之道也。', s: '《孟子·离娄上》', d: '品牌是长期一致的价值承诺与真实体验', e: '品牌故事、视觉表达、产品差异化', ai: '智能内容可提高效率，品牌仍要回答真实价值问题', c: '只做口号包装，不提供产品证据与长期履约' },
    { w: '流量', a: '热度 关注 短视频 爆款', q: '不畏浮云遮望眼，自缘身在最高层。', s: '王安石《登飞来峰》', d: '流量放大声音，却不自动等于质量、价值与信任', e: '标题、短视频、直播与内容分发', ai: '推荐算法追逐互动，创作者仍需守住事实与长期价值', c: '把流量直接等同于成功，忽略受众与公共影响' },
    { w: '信任', a: '信赖 信誉 可信度 口碑', q: '民无信不立。', s: '《论语·颜渊》', d: '信任来自透明、一致、可验证和出错后的负责', e: '评价、履约、客服与商品说明', ai: 'AI 推荐与客服需解释依据、保留转人工和申诉', c: '只要感动或权威背书，不看证据与长期行为' },
    { w: '服务', a: '客服 售后 用户体验 沟通', q: '己欲立而立人，己欲达而达人。', s: '《论语·雍也》', d: '服务的核心是理解处境、解决问题并尊重选择', e: '售前答疑、物流、退换与投诉', ai: 'AI 客服适合标准问题，复杂纠纷应顺畅转人工', c: '只追求速度和好评，不解决真实问题与责任' },
    { w: '品质', a: '质量 匠心 标准 耐用', q: '如切如磋，如琢如磨。', s: '《诗经·卫风·淇奥》', d: '品质是稳定满足真实使用要求，而非形容词堆砌', e: '材料、工艺、检测、耐用与真实体验', ai: '智能质检提高一致性，用户反馈仍帮助发现盲点', c: '把高价或高端感等同于品质，缺少标准与证据' },
    { w: '国潮', a: '国货 新国潮 东方美学 传统文化', q: '周虽旧邦，其命维新。', s: '《诗经·大雅·文王》', d: '国潮应把文化理解、当代设计和真实产品结合', e: '联名、东方美学与年轻消费', ai: '生成设计需尊重文化来源，避免符号堆砌', c: '只贴祥云仙鹤等图案，不理解文化与产品' },
    { w: '非遗', a: '传统技艺 传承人 手工艺 文化遗产', q: '礼失而求诸野。', s: '《汉书·艺文志》', d: '非遗保护应尊重技艺、传承人、真实使用与收益', e: '非遗文创、地方特产与文旅', ai: '数字记录便于保存，不能替代真实传承实践', c: '把非遗当流量标签，忽略传承人和工序成本' },
    { w: '助农', a: '乡村振兴 农产品 公益 农户', q: '民为邦本，本固邦宁。', s: '《尚书·五子之歌》', d: '助农要让品质、物流、价格、售后与收益分配透明', e: '产地直播、农产品品牌与冷链', ai: '智能分拣和预测可降损耗，不能遮蔽真实成本', c: '用悲情动员代替交易信息，把农户当情绪道具' },
    { w: '创业', a: '创业者 公司 商业 创新项目', q: '天行健，君子以自强不息。', s: '《周易·乾卦》', d: '创业是在不确定中识别需求、整合资源并承担风险', e: '平台商家、品牌创立与产品开发', ai: 'AI 降低工具门槛，人仍需判断问题与责任', c: '把创业写成暴富神话，忽略能力、团队与失败' },
    { w: '女性', a: '女性力量 性别 女企业家 女性成长', q: '志之所趋，无远弗届。', s: '《格言联璧》', d: '女性成长既要看见个体选择，也要讨论结构性机会与公平', e: '女性消费、女性创业与品牌表达', ai: '算法可能复制偏见，需要数据和评估中的性别视角', c: '只包装“独立女性”口号，不讨论真实困境与支持' },
    { w: '算法', a: '推荐算法 信息分发 数据 模型', q: '君子役物，小人役于物。', s: '《荀子·修身》', d: '算法提升匹配效率，也可能放大偏见、成瘾与责任模糊', e: '推荐、定价、内容分发与用户画像', ai: '算法不是天然客观，数据与目标决定其价值取向', c: '把算法当黑箱宿命，忽略设计者与平台责任' },
    { w: '信息', a: '媒介 资讯 真假 新闻 传播', q: '兼听则明，偏信则暗。', s: '《资治通鉴》', d: '信息越丰富，越需要来源核验、交叉验证与语境意识', e: '评价、广告、数据报告与社交内容', ai: '生成内容提高信息噪声，核验链比速度更重要', c: '把转发量当真实性，忽略来源和利益关系' },
    { w: '数据', a: '统计 数字 指标 证据', q: '察己则可以知人，察今则可以知古。', s: '《吕氏春秋》', d: '数据不是结论本身，必须查看口径、样本与遗漏', e: '转化率、用户评价与销量分析', ai: '模型依赖数据，偏差与隐私会进入生成结果', c: '只看一个百分比，不追问分母、时间与来源' },
    { w: '隐私', a: '个人信息 数据安全 授权 边界', q: '非礼勿视，非礼勿听，非礼勿言，非礼勿动。', s: '《论语·颜渊》', d: '隐私是人的边界与自主，不是技术发展的阻力', e: '个性化推荐、用户画像与客服录音', ai: '模型采集与训练需最小必要、知情同意和退出机制', c: '只讲便利，不说明收集范围和二次使用' },
    { w: '版权', a: '原创 抄袭 授权 知识产权', q: '君子爱财，取之有道。', s: '《增广贤文》', d: '版权保护创作者权益，也为文化创新提供长期激励', e: '图片文案、品牌联名与短视频配乐', ai: '模型训练与生成内容需要来源、授权和合理使用讨论', c: '把“网上能找到”当作可以免费使用' }
  ];

  const HOTSPOT_BANK = [
    { w: '人工智能+', field: '科技与产业', issue: '人工智能与实体经济、教育、医疗和公共服务深度融合，同时需要处理就业、偏见、版权与责任问题。', themes: ['创新', '就业', '伦理', '高质量发展'], angle: '技术赋能必须以真实需求、透明治理和人的能力提升为边界。', example: '在制造、客服、教育和电商场景中，AI 可以承担重复劳动与数据分析，但关键判断、事实核验和公共责任不能外包。' },
    { w: '新质生产力', field: '经济与发展', issue: '以科技创新推动产业升级，同时避免概念化、重复建设与脱离实际需求。', themes: ['科技创新', '产业升级', '人才', '实干'], angle: '新质生产力的关键不在新名词，而在技术、人才、制度与真实产业问题能否形成闭环。', example: '企业引入自动化设备并不自动等于新质生产力，还需要员工技能、数据系统、质量管理和市场需求共同升级。' },
    { w: '全国统一大市场', field: '市场与治理', issue: '打破地方保护和市场分割，降低制度性交易成本，让商品、要素和人才更顺畅流动。', themes: ['公平竞争', '规则', '流通', '开放'], angle: '统一大市场不是取消地方特色，而是用一致规则降低壁垒，让不同地区依靠真实优势参与竞争。', example: '跨区域物流、电商平台和农产品流通都需要清晰标准、互认规则与公平监管。' },
    { w: '提振消费', field: '民生与经济', issue: '扩大消费不能只靠促销，还要提高收入预期、完善社会保障、改善产品品质与消费环境。', themes: ['消费', '信心', '品质', '民生'], angle: '让人们愿消费、敢消费、能消费，需要收入、保障、供给质量与消费者权益共同支撑。', example: '首店经济、文旅消费、以旧换新和县域商业建设都应回到真实需求与长期服务。' },
    { w: '银发经济', field: '人口与社会', issue: '老龄化带来养老、医疗、适老产品与陪伴服务需求，也要防止借关爱之名收割老年人。', themes: ['养老', '科技适老', '尊严', '服务'], angle: '银发经济的核心是让老年人保有选择权、安全感和尊严，而非把他们当成单向营销对象。', example: '大字版应用、线下人工窗口、健康监测和社区助餐应兼顾便利、隐私与易用性。' },
    { w: '低空经济', field: '科技与产业', issue: '无人机、通航和低空物流拓展新场景，同时带来空域安全、隐私、噪音和监管协调问题。', themes: ['创新', '安全', '规则', '基础设施'], angle: '新产业飞得更高，前提是安全边界、技术标准和公共治理先落到地面。', example: '无人机配送适合偏远地区或应急场景，但航线、隐私保护、责任归属和社区接受度需要同步评估。' },
    { w: '绿色低碳', field: '生态与产业', issue: '绿色转型既包括能源结构调整，也包括生产、物流、包装和消费方式的全生命周期改变。', themes: ['环保', '可持续', '责任', '创新'], angle: '真正的绿色不是一句宣传标签，而是可测量、可比较、可追踪的减排与循环实践。', example: '绿色包装应同时评估材料来源、回收体系、运输损耗与成本，不能只把颜色换成绿色。' },
    { w: '乡村振兴', field: '城乡与民生', issue: '产业、人才、文化、生态和组织振兴需要协同，不能只依赖短期流量和外部捐助。', themes: ['乡村', '产业', '人才', '共同富裕'], angle: '乡村振兴要让本地人拥有技能、渠道和议价能力，而不是只成为他人故事里的背景。', example: '电商助农要同时解决品控、冷链、品牌、价格和售后，让收益更公平地回到生产者。' },
    { w: '数字经济', field: '经济与治理', issue: '数据成为生产要素后，平台、企业、个人与政府之间需要重新划分权利、责任与收益。', themes: ['数据', '平台', '创新', '治理'], angle: '数字经济的价值既看效率增长，也看数据收益能否被更广泛地共享。', example: '中小企业数字化不能只购买软件，还要改变流程、培训员工并建立数据安全规则。' },
    { w: '平台经济规范', field: '平台与治理', issue: '平台连接供需并制定规则，需要防止垄断、流量不公、数据壁垒和劳动风险转嫁。', themes: ['平台', '公平', '规则', '责任'], angle: '平台治理的目标不是压制平台，而是让创新、竞争与多方权利保持平衡。', example: '商家抽成、排名规则、评价申诉和骑手算法都应可理解、可申诉、可改进。' },
    { w: '数据安全与隐私', field: '数字社会', issue: '个性化服务依赖数据，但过度收集、二次利用和模型训练可能突破个人边界。', themes: ['隐私', '安全', '授权', '法治'], angle: '数据利用应以最小必要、知情同意、明确退出与安全责任为底线。', example: '学生使用学习平台时，应能知道自己提交了哪些数据、保存多久、能否删除。' },
    { w: '直播电商治理', field: '消费与媒介', issue: '直播降低展示门槛，也放大虚假宣传、冲动消费、假货与售后责任模糊。', themes: ['直播', '诚信', '消费者', '平台责任'], angle: '直播间越强调即时成交，越要把商品证据、限制条件和售后规则说得清楚。', example: '主播、商家、平台分别承担真实性、产品履约和规则治理责任，不能互相推诿。' },
    { w: '国货出海', field: '开放与品牌', issue: '国货走向全球需要解决文化转译、本地化、知识产权、供应链与合规问题。', themes: ['品牌', '文化', '开放', '质量'], angle: '出海不是把中文广告逐字翻译，而是重新理解当地用户并保持品牌可信度。', example: '中国茶饮、家电和数字产品出海时，需要讲清使用场景、标准认证与售后服务。' },
    { w: '文旅融合', field: '文化与消费', issue: '文旅热带来流量，也考验文化真实性、公共服务和避免同质化复制。', themes: ['文化', '旅游', '体验', '保护'], angle: '文化旅游应让地方被理解，而不只是被拍照打卡；真正竞争力来自独特生活与公共服务。', example: '古城、博物馆和乡村文旅应控制承载量，尊重居民生活，避免把文化只变成商业布景。' },
    { w: '县域经济', field: '区域发展', issue: '县域连接城市与乡村，产业基础、青年人才、公共服务和物流成本决定发展韧性。', themes: ['县域', '就业', '产业', '公共服务'], angle: '县域发展不能照搬大城市模板，应依托本地资源形成稳定就业与完整产业链。', example: '特色制造、农产品加工和文旅产业需要电商渠道，也需要质量、人才与物流支撑。' },
    { w: '青年就业与技能', field: '教育与社会', issue: '技术变革和产业升级改变岗位需求，青年需要可迁移能力、实践经验和持续学习。', themes: ['青年', '就业', '技能', '成长'], angle: '面对就业变化，学历、技能、实践与适应力应形成互补，而非简单对立。', example: 'AI 工具、数字运营和跨学科表达进入更多岗位，学生需要在真实任务中练习协作与解决问题。' },
    { w: '质量强国与匠心', field: '制造与质量', issue: '高质量发展需要标准、创新、可靠性与耐心，不能只追求速度和低成本。', themes: ['质量', '匠心', '创新', '标准'], angle: '匠心不是拒绝机器，而是对材料、工艺、标准与用户安全保持长期负责。', example: '一件产品的可靠性来自研发、检测、供应链和售后共同形成的质量体系。' },
    { w: '消费者权益保护', field: '法治与民生', issue: '预付消费、自动续费、虚假折扣和个人信息问题，考验平台透明度与规则执行。', themes: ['消费者', '诚信', '法治', '公平'], angle: '保护消费者不是削弱市场，而是用透明、选择和可追责建立长期信任。', example: '“先用后付”与自动续费应明确费用、退出方式和风险提示，不能利用界面设计诱导。' },
    { w: '算法治理', field: '科技与治理', issue: '推荐、定价、招聘和内容分发算法影响机会与认知，需要透明度、审计与人工复核。', themes: ['算法', '公平', '透明', '责任'], angle: '算法不会天然客观，设计目标、数据来源和申诉机制决定它服务谁。', example: '外卖调度、内容推荐和信用评分都需要说明规则、保留人工渠道并接受外部监督。' },
    { w: '文化数字化', field: '文化与科技', issue: '数字技术让文物、非遗和经典更容易传播，也要防止过度娱乐化和文化浅表化。', themes: ['文化', '科技', '传承', '创新'], angle: '数字化的价值不在“扫成模型”，而在让更多人理解、研究和参与文化实践。', example: '数字博物馆应服务学习和研究，既呈现高清资料，也说明文物背景与使用语境。' }
  ];

  const EMOTION_BANK = [
    { w: '亲情', a: '家人 血缘 陪伴 家庭', scene: '一顿晚饭、一次接送或一个久未拨通的电话', conflict: '亲近的人常常把关心说成责备，把需要藏在沉默里', detail: '留一盏灯、重复一句叮嘱、把水果削好', value: '亲情不是天然完美的情感，而是在理解差异、承担日常与学会表达中逐渐成熟。' },
    { w: '父爱', a: '父亲 父子 父女 沉默的爱', scene: '车站入口、修好的自行车或深夜留着的门', conflict: '父亲不善表达，孩子却把沉默误读成不关心', detail: '反复检查行李、站在远处不离开、嘴上说随便却提前准备', value: '父爱常以行动出现，但爱也需要被说出来，沉默不应成为彼此误解的借口。' },
    { w: '母爱', a: '母亲 母女 母子 温柔 牵挂', scene: '厨房蒸汽、换季衣柜或远行前塞满的行囊', conflict: '母亲的照顾可能变成过度保护，孩子渴望独立又依恋温暖', detail: '把菜热了两遍、记住一句随口说过的话、站在窗边目送', value: '母爱值得感恩，也需要边界；真正的理解是看见母亲的付出与作为一个独立的人的需要。' },
    { w: '姐弟', a: '姐姐 弟弟 手足 相伴成长', scene: '共用一张书桌、为一块蛋糕争吵或放学路上等待', conflict: '姐姐被要求懂事，弟弟被期待依赖，年龄角色未必等于真实性格', detail: '姐姐嘴硬却把伞偏向弟弟、弟弟偷偷把零食留到姐姐回来', value: '姐弟关系并非固定模板，而是在争抢、照顾、道歉与重新靠近中建立平等而深厚的陪伴。' },
    { w: '兄妹', a: '哥哥 妹妹 手足 保护', scene: '雨天校门、游乐场或一起藏起来的童年秘密', conflict: '“保护”有时变成控制，渴望被照顾又不愿失去自主', detail: '哥哥放慢脚步、妹妹替哥哥保守一个并不勇敢的秘密', value: '手足情不是永远让步，而是学会尊重对方的成长，并在关键时刻站在一起。' },
    { w: '姐弟情深', a: '姐弟 手足情 陪伴 照顾', scene: '父母忙碌时共同整理家务、一起完成一次远行', conflict: '家庭责任过早落在年长孩子身上，照顾与被照顾并不对等', detail: '两个人轮流提重物、姐姐第一次承认自己也会害怕', value: '深厚的手足情来自相互支持，而不是把“懂事”当成某一个孩子必须永久承担的标签。' },
    { w: '兄妹情深', a: '兄妹 手足 陪伴 童年', scene: '老屋、夏天或一段共同保存的旧视频', conflict: '长大后的选择和距离让曾经无话不谈的两个人变得客气', detail: '一句只有两人懂的暗号、一只保存多年的旧玩具', value: '成长会让兄妹拥有不同生活，但共同记忆仍能成为重新理解彼此的入口。' },
    { w: '祖孙', a: '爷爷 奶奶 外公 外婆 隔代亲情', scene: '院子里的藤椅、灶台或放学路的等待', conflict: '老人用经验表达爱，孩子却觉得观念落后；陪伴时间在不断减少', detail: '把糖果藏在口袋、学会使用视频通话、耐心重复一个故事', value: '隔代亲情连接不同时间，感恩不仅是接受照顾，也包括主动理解老人的孤独与尊严。' },
    { w: '家庭', a: '家 家人 家庭关系 家风', scene: '搬家、过年、一次家庭会议或共同面对的困难', conflict: '家庭提供安全感，也可能存在代沟、分工不公和未说出口的期待', detail: '一张便条、一次轮流做饭、每个人写下的一条家庭约定', value: '家庭不是没有冲突的避风港，而是通过沟通、责任与规则让人共同成长的地方。' },
    { w: '陪伴', a: '陪在身边 倾听 守护 相处', scene: '医院走廊、晚自习回家路或安静的周末', conflict: '有时我们急着给建议，却忘了对方真正需要的是被听见', detail: '不催促、不打断、安静坐在旁边、记住对方喜欢的饮品', value: '高质量陪伴不是无时无刻，而是把注意力暂时完整地交给另一个人。' },
    { w: '团圆', a: '回家 团聚 年夜饭 重逢', scene: '除夕餐桌、车站出口或久别后的视频通话', conflict: '团圆被期待为完美时刻，现实却有缺席、疲惫和意见冲突', detail: '多摆的一副碗筷、提前亮起的灯、谁都不愿先挂断的通话', value: '团圆的意义不在人数齐全的仪式，而在每个人是否愿意重新连接并接受彼此的不完美。' },
    { w: '离别', a: '分别 远行 毕业 再见', scene: '站台、校门口、搬空的书桌或最后一班车', conflict: '我们想留住关系，也必须尊重各自向前的方向', detail: '没有说出口的再见、反复确认的车票、离开后仍亮着的房间', value: '离别不是关系的终点，它提醒我们把共同经历过的时光保存为继续前行的力量。' },
    { w: '思念', a: '想念 怀念 牵挂 回忆', scene: '闻到熟悉气味、翻开旧物或走过一段熟悉街道', conflict: '思念让过去变得清晰，也可能让人停留在无法重来的想象里', detail: '一件旧毛衣、一条没有删除的语音、某个习惯性动作', value: '思念证明关系曾真实发生，而成熟的怀念是接受时间变化，并把爱转入新的行动。' },
    { w: '代际沟通', a: '父母 孩子 代沟 理解', scene: '一次关于手机、专业或职业选择的餐桌争论', conflict: '父母担心风险，孩子渴望自主；双方都用“为你好”关上对话', detail: '双方各写一条最担心的事、第一次认真听完对方三十秒', value: '代际沟通不是谁说服谁，而是承认经验不同，再用事实、感受和边界建立新的理解。' },
    { w: '友情', a: '朋友 友谊 挚友 陪伴成长', scene: '同桌、宿舍、操场或一次失败后的沉默', conflict: '朋友之间也会有嫉妒、竞争和界限，友谊需要经营而非只靠熟悉', detail: '一张递过来的纸巾、一句只有彼此懂的玩笑、敢于指出错误的直言', value: '真正的友情既能分享快乐，也能在分歧中尊重事实，在需要时给予诚实支持。' },
    { w: '知己', a: '懂你的人 默契 朋友 信任', scene: '长时间未见却在相遇后依然自然的对话', conflict: '被理解值得珍惜，但知己不必在所有问题上完全一致', detail: '记住对方未完成的愿望、察觉一句“我没事”背后的停顿', value: '知己不是复制自己的回声，而是愿意认真理解并允许彼此成为不同的人。' },
    { w: '同窗', a: '同学 同桌 校园 青春友情', scene: '晚自习、运动会或毕业前互写同学录', conflict: '成绩竞争和青春期自尊让友情变得敏感，分别后联系逐渐减少', detail: '共用一块橡皮、帮对方补课件、为一次失利默默陪跑', value: '同窗情是共同成长的见证，最珍贵的不只是怀念，更是彼此成就而不互相消耗。' },
    { w: '师生', a: '老师 学生 教导 感恩', scene: '办公室谈心、一次提问或毕业后的重逢', conflict: '老师希望学生进步，学生却可能把严格要求理解为否定', detail: '写满批注的作业、一句精准的鼓励、毕业后仍然想到的提问方式', value: '好的师生关系不是权威服从，而是在尊重中传授方法、点燃问题意识并鼓励独立思考。' },
    { w: '邻里', a: '邻居 社区 互助 陌生人', scene: '楼道、社区群、雨天收衣服或临时照看家门', conflict: '现代生活让人彼此熟悉又陌生，互助也需要边界与隐私意识', detail: '留一把备用钥匙、共享一份工具、给晚归的人留一盏走廊灯', value: '邻里关系让城市不只是一组地址，礼貌、互助与适度边界可以共同构成安全感。' },
    { w: '陌生人善意', a: '善意 互助 温暖 陌生人', scene: '雨中的一把伞、迷路时的指路或公交车上的让座', conflict: '善意值得珍惜，接受帮助也需要安全意识与清晰边界', detail: '递来的纸巾、帮忙扶住的门、没有留下名字的一次转身', value: '陌生人的善意让公共生活更有温度，它不应被消费为短视频素材，而应在日常中被真实传递。' },
    { w: '宠物陪伴', a: '宠物 陪伴 责任 生命教育', scene: '每天傍晚的散步、门口的等待或生病时的守护', conflict: '宠物的陪伴治愈孤独，但养育也意味着疾病、时间和责任的长期投入', detail: '听见钥匙声就起身、把玩具叼到床边、安静守在门外', value: '宠物不是情绪玩具，而是需要被尊重的生命；真正的爱既是陪伴，也是承担。' },
    { w: '故乡亲情', a: '家乡 亲人 返乡 老家', scene: '春节回家的路、老宅的院门或车站接人的身影', conflict: '故乡承载思念，但现实生活与记忆中的家乡不再完全相同', detail: '晒在院里的被子、塞满的后备箱、奶奶送到村口仍不肯回', value: '故乡亲情让人记得从哪里出发，也提醒我们尊重家乡的变化，而不只索取想象中的旧日图景。' },
    { w: '照顾长辈', a: '老人 照护 孝亲 尊敬', scene: '医院陪诊、教父母用手机或注意一顿饭的吞咽', conflict: '照顾不等于包办，长辈仍需要被询问意愿、保有尊严和自主', detail: '把药按日期分好、调大手机字号、在决定前先问一句“你怎么想”', value: '照顾长辈不仅是付出劳动，更要看见老人的选择权、情感需求和社会参与愿望。' },
    { w: '留守儿童', a: '乡村儿童 父母外出 陪伴 家庭', scene: '视频通话结束后安静的房间、村口期待或替祖辈做事', conflict: '距离让父母的爱需要通过屏幕传递，物质供给不能替代情感陪伴', detail: '保存好的语音、日历上圈出的回家日期、替父母照顾弟妹的动作', value: '关注留守儿童应尊重其主体性，既看见情感缺口，也看见他们的能力，并发展长期稳定的社会支持。' }
  ];

  function expandLibrary(materials, quotes) {
    const target = 200;
    const expanded = [...materials];
    const categoryRules = [
      {
        category: 'people',
        label: '人物写作',
        variants: [
          ['人物通讯开头', '从一个具体时刻切入，而不是先给人物贴标签。'],
          ['议论文人物素材', '提取人物面对困境时的选择、行动与代价。'],
          ['人物事迹简卡', '用时间、身份、关键行动和影响建立可核验档案。'],
          ['关键选择分析', '把人物弧光落在岔路口：有哪些选项，为什么这样选？'],
          ['一材多用角度', '同一人物可适配坚持、创新、责任、合作等多个题目。'],
          ['事实核验与引用', '区分公开事实、机构信息和写作者推论，避免虚构细节。'],
          ['时事评论角度', '把个人经历放回产业、技术与社会背景中讨论。'],
          ['演讲与口播素材', '把人物故事改成 90 秒可开口的叙事片段。']
        ]
      },
      {
        category: 'ai',
        label: 'AI 专题',
        variants: [
          ['概念解释卡', '先用一句生活化定义说明核心概念，再补充技术边界。'],
          ['议论文论据卡', '把技术事件转化为论点、证据、机制与结论。'],
          ['让步与反驳卡', '承认技术价值，同时讨论隐私、责任与公平。'],
          ['AI 写作训练', '让 AI 做提问者与校对者，保留人的观察和署名责任。'],
          ['事实核验卡', '核对产品、模型、论文与时间，不把宣传语当事实。'],
          ['时评标题库', '用矛盾或问题组织标题，避免“震惊体”和绝对化。'],
          ['跨学科连接卡', '连接语文、信息科技、伦理、商业与社会生活。'],
          ['课堂讨论卡', '设计正反立场、证据清单和追问，让讨论走向深入。']
        ]
      },
      {
        category: 'ecommerce',
        label: '电商写作',
        variants: [
          ['商品详情页改写', '把抽象形容词改成用户处境、证据、限制与售后。'],
          ['短视频脚本卡', '按“问题—动作—证据—结果”拆成 5 个镜头。'],
          ['直播讲品卡', '写清实物演示、关键规格、适用边界和互动问题。'],
          ['品牌故事卡', '从具体时刻、难题、选择与代价建立叙事弧线。'],
          ['客服沟通卡', '先复述问题，再给可选方案、时限与责任主体。'],
          ['用户评价分析卡', '区分事实、情绪、样本与复购场景。'],
          ['助农与公益传播卡', '让善意回到品质、履约、收益与透明信息。'],
          ['电商伦理审查卡', '排查虚假稀缺、绝对化承诺、价格误导与责任转嫁。']
        ]
      },
      {
        category: 'rhetoric',
        label: '修辞训练',
        variants: [
          ['原句赏析', '指出关键词、意象和结构如何产生表达效果。'],
          ['表达效果卡', '把“生动形象”拆成画面、节奏、情感和读者感受。'],
          ['电商改写卡', '把诗性表达转化为克制、可核验的商业语言。'],
          ['仿写训练卡', '保留句式骨架，替换意象与语境，完成原创仿写。'],
          ['病句诊断卡', '检查堆砌、失焦、逻辑跳跃和被夸张遮盖的事实。'],
          ['课堂提问卡', '从“写了什么—怎样写—为何这样写”三层追问。'],
          ['议论文升格卡', '把修辞转化为论点推进和段落节奏，而非装饰。'],
          ['一分钟讲解卡', '用定义、例句、作用、边界四步完成口头讲解。']
        ]
      },
      {
        category: 'writing',
        label: '写作方法',
        variants: [
          ['开头训练卡', '用场景、冲突、问题或材料反差进入主题。'],
          ['结构提纲卡', '把材料整理为并列、递进、对照或因果结构。'],
          ['例证升级卡', '把空泛人物故事改成含选择、行动与结果的论据。'],
          ['段落推进卡', '每段承担观点、解释、证据、分析、回扣中的一个核心任务。'],
          ['结尾升格卡', '从口号回到具体行动、边界与余味。'],
          ['修改清单卡', '检查离题、堆砌、证据不足、因果跳跃和语言失焦。'],
          ['标题拟写卡', '在准确、简洁、鲜明之间寻找平衡。'],
          ['限时训练卡', '用 10 分钟列提纲、20 分钟写作、5 分钟核验。']
        ]
      },
      {
        category: 'current',
        label: '时事思辨',
        variants: [
          ['争议焦点卡', '用一句话写出各方真正冲突的利益或价值。'],
          ['正反论据卡', '分别列出支持与质疑，并标注证据来源。'],
          ['因果链分析卡', '列出机制、反例和可能的混杂因素。'],
          ['多主体责任卡', '说明个人、平台、企业、学校与监管者各应做什么。'],
          ['概念定义卡', '先界定关键词，再讨论边界情形。'],
          ['评论提纲卡', '按“现象—问题—分析—反方—方案”形成时评结构。'],
          ['公共表达边界卡', '区分事实、推测、价值判断与情绪表达。'],
          ['议案建议卡', '把抽象倡议改成可执行、可检查、有时限的行动。']
        ]
      },
      {
        category: 'classics',
        label: '古典诗学',
        variants: [
          ['原典背景卡', '说明作品时代、作者处境与核心问题。'],
          ['句意细读卡', '解释关键词、典故和句间结构。'],
          ['文学观念卡', '提炼作品提出的审美标准与批评方法。'],
          ['论证转译卡', '把古典观念转译为现代议论文分论点。'],
          ['当代语境卡', '连接到电商、AI、平台、写作或校园生活。'],
          ['比较阅读卡', '与另一部诗学文本建立相同点与差异。'],
          ['课堂追问卡', '设计由文本理解到迁移表达的三层问题。'],
          ['限时训练卡', '根据原典完成引文、分析和现实应用。']
        ]
      }
    ];

    const variantFillers = [
      ['核心材料', '围绕原始资料提炼事实、观点与可用细节。'],
      ['写作方法', '把材料组织成可迁移的段落或脚本。'],
      ['边界提醒', '使用时须补充语境、出处、适用条件与反例。']
    ];

    // 不再为凑数量批量复制同一人物的派生卡。质量与差异优先于重复扩展；
    // 真正独立的人物时期档案来自 deep-materials-data.js。

    // 句子板块：在不编造名人名言的前提下，为真实句子生成不同的写作情境卡。
    const quoteTarget = 200;
    const quoteThemes = ['成长', '责任', '创新', '选择', '合作', '时间', '真实', '技术', '文化', '学习'];
    const quoteForms = ['议论文开头', '议论文结尾', '人物素材串联', '时评升华', '演讲开场', '记叙文点题'];
    const quoteSeeds = [...quotes];
    let qIndex = 0;
    while (quotes.length < quoteTarget) {
      const seed = quoteSeeds[qIndex % Math.max(1, quoteSeeds.length)] || quoteSeeds[0];
      if (!seed) break;
      const theme = quoteThemes[Math.floor(qIndex / 46) % quoteThemes.length];
      const form = quoteForms[qIndex % quoteForms.length];
      quotes.push({
        ...seed,
        id: `generated-quote-${String(qIndex + 1).padStart(3, '0')}`,
        generated: true,
        title: `${seed.quoteText}｜${theme}·${form}`,
        tags: [theme, form, ...(seed.tags || []).slice(0, 1)],
        summary: `将“${seed.quoteText}”用于“${theme}”主题的${form}，注意释义准确并与现实材料结合。`,
        quoteUse: `${form}：围绕“${theme}”先解释句子，再连接一个具体人物或事件。`,
        sections: [
          { heading: '适用主题', text: `可用于“${theme}”主题的${form}，也可与人物通讯、电商责任或 AI 时代材料联读。` },
          { heading: '引用方法', text: `先保留原句，再用一句自己的话解释关键词，最后补一个具体材料，避免只堆金句。` },
          { heading: '写作示例结构', text: `提出“${theme}”问题 → 引出句子 → 解释句子 → 联系材料 → 回扣行动。` }
        ],
        prompt: `以“${theme}”为主题，写一段 160 字${form}，自然引用“${seed.quoteText}”。`
      });
      qIndex += 1;
    }

    // 高频作文主题词跨板块扩展：每个词同时覆盖古典、人物、AI、电商、修辞、范文、时事。
    const themeBoards = [
      {
        category: 'classics',
        label: '古典诗学',
        glyph: '古',
        accent: '#0b6657',
        soft: '#e6f2ec',
        title: (seed) => `古典主题课｜${seed.w}：从“${seed.q}”读出思辨`,
        summary: (seed) => `围绕“${seed.w}”回看原典，提炼“${seed.d}”这一核心问题，并转成现代语境中的判断。`,
        body: (seed) => [
          `原典引句为“${seed.q}”，出自${seed.s}。阅读时不能只积累名句，应解释它把“${seed.w}”放在怎样的关系、处境与情感之中。`,
          `本主题的核心不是背诵结论，而是辨析“${seed.d}”。古典材料提供审美感受与传统观念，现代写作还要补充现实证据与边界。`,
          `可连接的写作方向包括${seed.a.split(' ').slice(0, 3).join('、')}；表达时先解释原句，再联系当代生活，避免生硬贴标签。`
        ],
        prompt: (seed) => `解释“${seed.q}”中体现的“${seed.w}”观，再联系一个校园或社会案例写 180 字分析。`
      },
      {
        category: 'people',
        label: '人物素材',
        glyph: '人',
        accent: '#a94f3c',
        soft: '#f9e9e4',
        title: (seed) => `人物思辨｜${seed.w}：从具体选择写出人物弧光`,
        summary: (seed) => `把“${seed.w}”落到可观察的人物处境、选择、行动与代价，避免只贴“伟大、感人”等标签。`,
        body: (seed) => [
          `写“${seed.w}”人物时，先选择一个具体时刻：人物面对什么约束，掌握哪些信息，又必须在哪些选项中作出决定？`,
          `人物素材的价值在于呈现“${seed.d}”。至少要写清一个行动和一个代价，再解释它为何回应了${seed.a.split(' ').slice(0, 3).join('、')}。`,
          `避免无来源心理描写。没有可核验事迹时，可把它设计成采访提纲或校园人物写作任务，而不是虚构名人故事。`
        ],
        prompt: (seed) => `围绕“${seed.w}”列出 5 个采访问题，并写一则 260 字人物通讯开头。`
      },
      {
        category: 'ai',
        label: 'AI 视角',
        glyph: '智',
        accent: '#4e6d9d',
        soft: '#e8eef6',
        title: (seed) => `AI 思辨｜${seed.w}：技术能力与人的边界`,
        summary: (seed) => `从 AI 与数字技术角度重看“${seed.w}”，重点讨论${seed.ai}。`,
        body: (seed) => [
          `当 AI 进入“${seed.w}”相关场景，效率提高并不自动解决价值问题。核心争议在于：${seed.ai}。`,
          `支持者强调个性化、低成本与可及性；质疑者担心数据偏差、情感替代、责任模糊以及对真实关系的削弱。`,
          `较稳妥的立论应写明“${seed.d}”，并提出透明披露、人工复核、退出机制或责任署名等具体边界。`
        ],
        prompt: (seed) => `以“${seed.w}可以由 AI 辅助，但不能由 AI 替代什么”为题，写一段 220 字让步反驳。`
      },
      {
        category: 'ecommerce',
        label: '电商语境',
        glyph: '商',
        accent: '#b65d42',
        soft: '#fae9e3',
        title: (seed) => `电商写作｜${seed.w}：从情绪卖点到真实价值`,
        summary: (seed) => `把“${seed.w}”放入${seed.e}等场景，练习有感染力又不失事实边界的表达。`,
        body: (seed) => [
          `在电商语境中，${seed.e}都可能借用“${seed.w}”建立情绪连接。但情绪词只能打开阅读兴趣，不能替代产品、服务与履约证据。`,
          `可使用的表达结构是：具体场景 → 用户真实需求 → 可验证细节 → 适用边界 → 售后或行动承诺。`,
          `必须避免的误区是：${seed.c}。尤其不能用浪漫化、悲情化或道德绑架的话术遮盖价格、规格、风险与责任。`
        ],
        prompt: (seed) => `为与“${seed.w}”相关的产品或公益传播写 120 字文案，并补两条事实锚点和一条限制说明。`
      },
      {
        category: 'rhetoric',
        label: '修辞训练',
        glyph: '辞',
        accent: '#a56a25',
        soft: '#f6eddf',
        title: (seed) => `修辞训练｜${seed.w}：让抽象主题变成可感画面`,
        summary: (seed) => `围绕“${seed.w}”训练比喻、对照、设问与细节，让表达不空泛、不煽情。`,
        body: (seed) => [
          `“${seed.w}”属于抽象主题，直接堆形容词容易空洞。先寻找一个可观察动作、物件或场景，再用修辞把意义带出来。`,
          `可组合三种方法：设问引出核心矛盾“${seed.d}”；对照呈现不同选择；细节或通感让读者“看见”而非只听结论。`,
          `修辞之后要回到论证。每个比喻都应能说明理由或事实，避免用漂亮句子遮住逻辑跳跃。`
        ],
        prompt: (seed) => `以“${seed.w}”为主题写 3 种开头：设问式、场景式、对照式，各不超过 60 字。`
      },
      {
        category: 'writing',
        label: '范文例段',
        glyph: '写',
        accent: '#705486',
        soft: '#eee8f2',
        title: (seed) => `议论文例段｜${seed.w}：叙例、议例与回扣`,
        summary: (seed) => `为“${seed.w}”提供可直接仿写的高中议论文中心论点、叙例与议例结构。`,
        body: (seed) => [
          `中心论点可写：围绕“${seed.w}”，真正值得讨论的不是表面态度，而是“${seed.d}”。`,
          `叙例要简短，只保留处境、选择、行动与代价；议例则解释原因、价值与边界。不要把人物故事写满整段，却只留一句口号。`,
          `高分关键在于辩证：${seed.c}。先承认一种常见理解，再指出其缺口，最后提出个人、学校、平台或社会的具体行动。`
        ],
        prompt: (seed) => `以“${seed.w}”为主题完成 250 字例段，要求叙例不超过 70 字，议例不少于 120 字。`
      },
      {
        category: 'current',
        label: '时事思辨',
        glyph: '时',
        accent: '#456f99',
        soft: '#e8eff6',
        title: (seed) => `时事思辨｜${seed.w}：争议、边界与行动方案`,
        summary: (seed) => `把“${seed.w}”转化为可讨论的公共议题，练习事实、因果、反方与责任分析。`,
        body: (seed) => [
          `围绕“${seed.w}”的讨论，应从情绪表态转向问题定义：当前发生了什么，涉及哪些主体，争议的核心是否为“${seed.d}”？`,
          `支持一方可能强调效率、自由、选择或情感价值；质疑一方则指出成本、风险、公平与责任。写作时必须区分事实证据、价值判断与个人偏好。`,
          `评论结尾要落到可执行方案，同时避免${seed.c}。责任应说明到具体主体，并列出可核验的行动与边界。`
        ],
        prompt: (seed) => `围绕“${seed.w}”写一则 200 字时评提纲，包含中心论点、正反证据、反方让步和一条具体建议。`
      }
    ];

    THEME_BANK.forEach((seed, seedIndex) => {
      themeBoards.forEach((board, boardIndex) => {
        const facts = [
          `核心词汇：${seed.w}`,
          `关联检索词：${seed.a}`,
          `原典引句：${seed.q}（${seed.s}）`,
          `核心议题：${seed.d}`
        ];
        expanded.push({
          id: `theme-${String(seedIndex + 1).padStart(2, '0')}-${board.category}`,
          type: 'theme-pack',
          generated: true,
          generatedFor: board.category,
          themeWord: seed.w,
          title: board.title(seed),
          subtitle: `${board.label} · 高频作文主题扩展`,
          categories: [board.category, 'featured'],
          tags: [seed.w, ...seed.a.split(' ').slice(0, 4), board.label],
          summary: board.summary(seed),
          cover: { glyph: board.glyph, accent: board.accent, soft: board.soft },
          readTime: 4,
          facts,
          sections: [
            ...board.body(seed).map((text, index) => ({
              heading: ['核心理解', '思辨推进', '写作落点'][index] || '迁移训练',
              text
            })),
            { heading: '表达边界', text: `要特别注意：${seed.c}。` }
          ],
          model: `${seed.w}不是一句现成口号，它要求写作者回答：${seed.d}。`,
          modelFrom: `文脉商声“高频主题 × 跨学科板块”教学卡`,
          prompt: board.prompt(seed),
          sourceIds: [],
          related: []
        });
      });
    });

    HOTSPOT_BANK.forEach((hotspot, index) => {
      expanded.push({
        id: `hotspot-${String(index + 1).padStart(2, '0')}`,
        type: 'hotspot',
        generated: false,
        themeWord: hotspot.w,
        title: `时政热点｜${hotspot.w}：从政策信号到议论文论点`,
        subtitle: `${hotspot.field} · 每日时政素材`,
        categories: ['current', 'featured'],
        tags: [hotspot.w, hotspot.field, ...hotspot.themes],
        summary: `${hotspot.issue} 写作时应把政策概念、现实案例、争议边界与青年行动连接起来。`,
        cover: { glyph: '时', accent: '#17191b', soft: '#eef0f1' },
        readTime: 5,
        facts: [
          `热点主题：${hotspot.w}`,
          `所属领域：${hotspot.field}`,
          `适用主题：${hotspot.themes.join('、')}`,
          `核心议点：${hotspot.issue}`
        ],
        sections: [
          { heading: '时政坐标', text: `${hotspot.w}属于${hotspot.field}领域的重要议题。${hotspot.issue}` },
          { heading: '中心论点', text: hotspot.angle },
          { heading: '现实素材', text: hotspot.example },
          { heading: '思辨推进', text: `支持者通常强调效率、发展、便利与机会；质疑者则关注公平、成本、隐私、风险和谁承担后果。写作中既要承认积极价值，也要回答边界与治理责任。` },
          { heading: '青年行动', text: `学生可以从信息核验、理性消费、数字素养、环保实践、社区观察或职业能力准备等角度，把宏大热点写成可执行的小行动。` },
          { heading: '更新提醒', text: '时政政策和数据可能持续调整。正式写作前，应核对最新政府文件、权威媒体和原始数据，不把旧日期信息当作当前事实。' }
        ],
        model: hotspot.angle,
        modelFrom: `文脉商声时政热点素材卡 · ${hotspot.w}`,
        prompt: `围绕“${hotspot.w}”写一篇 300 字时评提纲，包含政策背景、现实价值、潜在风险、反方质疑和一条具体建议。`,
        sourceIds: [],
        related: ['guide-commentary', 'guide-material']
      });
    });

    EMOTION_BANK.forEach((seed, seedIndex) => {
      const emotionForms = [
        {
          suffix: '记叙文范文',
          category: 'writing',
          glyph: '记',
          accent: '#b65a4a',
          soft: '#f9e7e2',
          title: `亲情记叙文｜${seed.w}：${seed.scene}`,
          summary: `围绕“${seed.w}”，用一处场景、一个矛盾和一个动作细节写成有层次的记叙文。`,
          sections: [
            { heading: '场景开头', text: `故事从${seed.scene}开始。不要先写“我很感动”，先写声音、光线、动作和人物表情，让读者自己进入情境。` },
            { heading: '矛盾推进', text: `${seed.conflict}。记叙文需要冲突推动：一句没说完的话、一次误解或一次没有回应的等待，都可以成为转折入口。` },
            { heading: '细节高潮', text: `把高潮落在一个小动作上：${seed.detail}。细节要能被看见，而不是替人物解释所有心理。` },
            { heading: '结尾升华', text: `${seed.value} 结尾回到开头场景，但“我”的理解已经发生变化。` }
          ],
          model: seed.value,
          prompt: `以“${seed.scene}”为开头写一篇 800 字记叙文，必须包含一个误会、一处细节和一次理解的变化。`
        },
        {
          suffix: '议论文例段',
          category: 'writing',
          glyph: '议',
          accent: '#705486',
          soft: '#eee8f2',
          title: `情感议论文｜${seed.w}：从个人体验走向公共表达`,
          summary: `把“${seed.w}”从私人感动提升为关于理解、责任和边界的思辨论证。`,
          sections: [
            { heading: '中心论点', text: `${seed.value} 写作时不能只证明“它很重要”，还应解释它为何会产生误解、冲突以及如何改进。` },
            { heading: '叙例', text: `可用“${seed.scene}”作为引入材料，再写清人物在“${seed.conflict}”中的选择。叙例控制在两句以内。` },
            { heading: '议例', text: `分析时要指出：${seed.detail}这样的动作为何胜过空泛宣言？它体现了怎样的情感能力与责任？` },
            { heading: '辩证提升', text: `也要承认另一面：强调${seed.w}并不意味着无限牺牲或取消个人边界。健康关系需要双向表达。` }
          ],
          model: seed.value,
          prompt: `围绕“${seed.w}是否需要说出口”写一段 220 字议论文，必须包含让步反驳。`
        },
        {
          suffix: '学生散文',
          category: 'writing',
          glyph: '散',
          accent: '#a36b35',
          soft: '#f5eadc',
          title: `情感散文｜${seed.w}：让一件小事留下余味`,
          summary: `从“${seed.detail}”这一细节展开，用克制语言写出${seed.w}中的温度与变化。`,
          sections: [
            { heading: '意象选择', text: `${seed.scene}是这篇散文的中心意象。全文只围绕一个物件或一处场景展开，避免材料散乱。` },
            { heading: '情绪推进', text: `先是“我以为”，再写冲突：${seed.conflict}；随后通过${seed.detail}改变理解。情绪要有变化，而不是从头到尾一个语气。` },
            { heading: '语言风格', text: `多用动词和名词，少用“非常感动”“无比伟大”。让短句与长句交替，结尾留一句没有说满的话。` },
            { heading: '主题落点', text: `${seed.value} 散文不必给出大道理，可以让读者从细节中自己感到意义。` }
          ],
          model: `有些关心没有响亮的名字，只在“${seed.detail}”里安静地发生。`,
          prompt: `以“${seed.detail}”为题写一篇 600 字散文，不出现“伟大”“感动”等直接评价词。`
        },
        {
          suffix: '人物故事',
          category: 'people',
          glyph: '人',
          accent: '#a94f3c',
          soft: '#f9e9e4',
          title: `人物故事｜${seed.w}：一个动作背后的人`,
          summary: `通过采访或观察，把${seed.w}中的普通人写成立体的人，而不是情感符号。`,
          sections: [
            { heading: '观察对象', text: `把目光放在${seed.scene}中的普通人：他正在做什么，为什么这样做，是否也有疲惫和自己的需要？` },
            { heading: '关键矛盾', text: `${seed.conflict}。不要用“无私奉献”掩盖矛盾，要写出人物怎样在有限时间里作出选择。` },
            { heading: '直接细节', text: `记录${seed.detail}。采访问题可包括：“当时你为什么这样做？”“你最希望对方知道什么？”“有没有被误解的时刻？”` },
            { heading: '写作立场', text: `${seed.value} 人物写作要尊重主体，不把对方写成表达主题的工具。` }
          ],
          model: `真正的关系，不靠宏大的表白维持，而靠一个个具体动作被重新理解。`,
          prompt: `采访家人或同学，围绕“${seed.w}”收集一个动作、一句原话和一次冲突，写成 350 字人物故事。`
        },
        {
          suffix: '例句素材',
          category: 'quotes',
          glyph: '句',
          accent: '#4e766e',
          soft: '#e7f0ed',
          title: `情感例句｜${seed.w}：用于开头、细节与结尾`,
          summary: `围绕“${seed.w}”提供可改写、可仿写的句子材料和运用位置。`,
          sections: [
            { heading: '开头句', text: `${seed.scene}，后来成了我理解“${seed.w}”的起点。` },
            { heading: '细节句', text: `我记住的不是惊天动地的一句话，而是${seed.detail}。` },
            { heading: '矛盾句', text: `${seed.conflict}。那一刻我才发现，亲近也会产生误解，理解需要重新开始。` },
            { heading: '升华句', text: `${seed.value} 请把句子放回具体故事中使用，不要连续堆叠抒情句。` }
          ],
          model: `我把“${seed.detail}”记了很久，因为那一刻，语言没有到达的地方，行动先到了。`,
          prompt: `仿照四类句式，为“${seed.w}”补写两条属于自己生活的原创句子。`
        },
        {
          suffix: '思辨主题',
          category: 'current',
          glyph: '思',
          accent: '#456f99',
          soft: '#e8eff6',
          title: `情感思辨｜${seed.w}：爱与边界如何同时成立`,
          summary: `从${seed.w}出发讨论关心、理解、边界、表达与责任之间的关系。`,
          sections: [
            { heading: '问题提出', text: `${seed.w}常被视为天然美好的情感，但现实中的关系会出现${seed.conflict}。因此需要讨论：关心如何避免控制，付出如何避免失衡？` },
            { heading: '概念辨析', text: `区分“替对方决定”与“帮助对方拥有选择”。${seed.detail}体现了关心，但不能自动代替沟通与同意。` },
            { heading: '多方视角', text: `被照顾者需要尊重与自主，照顾者也需要表达疲惫和被理解。家庭、学校、社区与平台应为情感支持提供空间。` },
            { heading: '行动方案', text: `${seed.value} 具体做法包括：直接表达感受、询问对方需要、轮流承担责任、为照护者提供支持。` }
          ],
          model: `爱不是替一个人做完所有决定，而是在尊重中陪他拥有选择。`,
          prompt: `围绕“${seed.w}中的关心与边界”写 250 字时评，必须给出对照顾者和被照顾者双方的建议。`
        }
      ];

      emotionForms.forEach((form, formIndex) => {
        expanded.push({
          id: `emotion-${String(seedIndex + 1).padStart(2, '0')}-${formIndex + 1}`,
          type: 'emotion',
          generated: true,
          generatedFor: form.category,
          themeWord: seed.w,
          title: form.title,
          subtitle: `${form.suffix} · 亲情友情情感专题`,
          categories: [form.category, 'featured'],
          tags: [seed.w, ...seed.a.split(' ').slice(0, 4), form.suffix],
          summary: form.summary,
          cover: { glyph: form.glyph, accent: form.accent, soft: form.soft },
          readTime: 5,
          facts: [
            `主题：${seed.w}`,
            `关联词：${seed.a}`,
            `场景：${seed.scene}`,
            `核心矛盾：${seed.conflict}`,
            `关键细节：${seed.detail}`
          ],
          sections: form.sections,
          model: form.model,
          modelFrom: `文脉商声情感主题写作卡 · ${seed.w}`,
          prompt: form.prompt,
          sourceIds: formIndex === 1
            ? ['src-family-functioning']
            : formIndex === 3
              ? ['src-sibling-conflict', 'src-friendship-communication']
              : formIndex === 5
                ? ['src-family-caregiving', 'src-empathy-prosocial']
                : ['src-expressive-writing'],
          related: ['guide-material']
        });
      });
    });

    return { materials: expanded, quotes };
  }

  function buildRhetoricCatalog() {
    return (window.RHETORIC_BANK || []).map((tool) => ({
      id: `rhetoric-guide-${tool.id}`,
      type: 'rhetoric-tool',
      generated: false,
      themeWord: tool.name,
      title: `修辞库｜${tool.name}：${tool.cue}`,
      subtitle: `${tool.group} · 定义、例句、解释与直接例段`,
      categories: ['rhetoric', 'writing', 'featured'],
      tags: [tool.name, tool.group, tool.cue, '修辞', '例句', '例段'],
      summary: tool.definition,
      cover: {
        glyph: tool.glyph,
        accent: tool.accent,
        soft: tool.soft
      },
      readTime: 4,
      facts: [
        `所属类别：${tool.group}`,
        `核心作用：${tool.effect}`,
        `典型例句：${tool.example}（${tool.source}）`,
        `使用边界：${tool.caution}`
      ],
      sections: [
        { heading: '定义与效果', text: `${tool.definition}${tool.effect}` },
        { heading: '典型例句', text: `${tool.example}——${tool.source}` },
        { heading: '例句解释', text: tool.analysis },
        { heading: '直接例段', text: tool.paragraph },
        { heading: '写作运用', text: tool.use },
        { heading: '使用边界', text: tool.caution }
      ],
      model: tool.paragraph,
      modelFrom: `文脉商声独立修辞库 · ${tool.name}`,
      prompt: tool.prompt,
      sourceIds: [],
      related: tool.id === 'metaphor' || tool.id === 'personification' || tool.id === 'parallelism' || tool.id === 'antithesis'
        ? [`rhetoric-${tool.id}`]
        : []
    }));
  }

  function buildEssayCatalog() {
    const covers = [
      { glyph: '论', accent: '#426f9b', soft: '#e8eff7' },
      { glyph: '记', accent: '#a9563f', soft: '#faebe5' },
      { glyph: '时', accent: '#357a75', soft: '#e5f2ef' },
      { glyph: '创', accent: '#705486', soft: '#eee8f3' }
    ];
    return (window.EXAMPLE_ESSAYS || []).map((essay, index) => ({
      id: `essay-${essay.id}`,
      type: 'model-essay',
      generated: false,
      title: `例文｜${essay.title}`,
      subtitle: `${essay.type} · 完整正文`,
      categories: ['writing', 'featured'],
      tags: [essay.type, '例文', ...(essay.themes || [])],
      summary: `${essay.type}：${essay.prompt}`,
      cover: covers[index % covers.length],
      readTime: 7,
      facts: [
        `文体：${essay.type}`,
        `对应作文题：${essay.prompt}`,
        `适用主题：${(essay.themes || []).join('、')}`
      ],
      sections: essay.paragraphs.map((text, paragraphIndex) => ({
        heading: `正文第 ${paragraphIndex + 1} 段`,
        text
      })),
      model: essay.paragraphs[essay.paragraphs.length - 1],
      modelFrom: `文脉商声完整例文 · ${essay.title}`,
      prompt: essay.prompt,
      sourceIds: [],
      related: ['guide-material', 'guide-feature']
    }));
  }

  function buildMonthlyCatalog() {
    return (window.MONTHLY_HOTSPOTS || []).flatMap((month) =>
      (month.items || []).map((item, index) => ({
        id: item.id,
        type: 'monthly-hotspot',
        generated: false,
        title: `每月热点｜${item.title}`,
        subtitle: `${month.label} · 热点作文素材`,
        categories: ['current', 'writing'],
        tags: [
          ...(item.themes || []),
          item.no ? `月度素材${item.no}` : '每月热点',
          '每月热点',
          '热点作文素材',
          month.title,
          month.label,
          `${Number(String(month.month).slice(5))}月热点作文素材`
        ],
        summary: item.material,
        cover: {
          glyph: item.no ? String(item.no) : '月',
          accent: '#8f3e38',
          soft: index % 2 ? '#f7ece8' : '#f5efea'
        },
        visual: item.visual,
        readTime: 4,
        facts: [
          `所属月份：${month.label}`,
          `适用主题：${(item.themes || []).join('、')}`,
          `热点事实：${item.material}`
        ],
        sections: [
          { heading: '热点事实', text: item.material },
          { heading: '可直接使用的例段', text: item.paragraph },
          { heading: '适用作文题', text: item.prompt }
        ],
        model: item.paragraph,
        modelFrom: `文脉商声每月热点作文素材 · ${month.label}`,
        prompt: item.prompt,
        sourceIds: [],
        related: ['hotspot-01', 'guide-material']
      }))
    );
  }

  function buildShenzhenExamCatalog() {
    const covers = [
      { glyph: '真', accent: '#7d4d3c', soft: '#f5e8e1' },
      { glyph: '技', accent: '#376b70', soft: '#e4f0ef' },
      { glyph: '青', accent: '#4f6f96', soft: '#e7eef6' },
      { glyph: '匠', accent: '#7f5a37', soft: '#f3eadf' },
      { glyph: '评', accent: '#665982', soft: '#ece8f3' }
    ];
    return (window.SHENZHEN_EXAM_ESSAYS || []).map((exam, index) => ({
      id: exam.id,
      type: 'exam-essay',
      generated: false,
      examYear: exam.year,
      title: `深圳3+证书｜${exam.title}`,
      subtitle: `${exam.statusLabel} · 原题拆解、例段与完整例文`,
      categories: ['writing', 'exam', 'featured'],
      tags: [
        ...(exam.keywords || []),
        '深圳',
        '广东',
        '3+证书',
        '三加证书',
        '高职高考',
        '作文真题',
        `${exam.year}年作文`
      ],
      summary: exam.status === 'verified'
        ? `收录${exam.year}年作文材料，配套审题拆解、立意方向、提纲、可迁移例段与原创完整例文。`
        : `公开考生回忆主题，待原卷核验；配套主题分析、立意方向、例段与原创例文，不作为完整原题引用。`,
      cover: covers[index % covers.length],
      visual: index % 2 ? 'assets/writing.svg' : 'assets/classics.svg',
      readTime: 8,
      facts: [
        `考试年份：${exam.year}年`,
        `材料状态：${exam.statusLabel}`,
        `适用主题：${(exam.keywords || []).join('、')}`
      ],
      sections: [
        { heading: exam.status === 'verified' ? '作文原题' : '原题核验说明', text: exam.prompt },
        { heading: '写作要求', text: exam.requirements },
        ...(exam.analysis || []).map((part) => ({
          heading: part.label,
          text: part.text
        })),
        ...(exam.paragraphs || []).map((part) => ({
          heading: part.label,
          text: part.text
        }))
      ],
      model: exam.essay?.paragraphs?.[0] || exam.paragraphs?.[0]?.text || exam.prompt,
      modelFrom: `文脉商声深圳3+证书作文真题 · ${exam.year}`,
      prompt: `根据${exam.year}年材料，自主选择一个清晰角度完成不少于700字文章。`,
      sourceIds: [],
      related: (window.SHENZHEN_EXAM_ESSAYS || [])
        .filter((entry) => entry.id !== exam.id)
        .slice(0, 2)
        .map((entry) => entry.id)
    }));
  }

  function buildCatalog() {
    const legacyItems = normalizeLegacyData();
    const expanded = expandLibrary(
      [
        ...(window.DEEP_MATERIALS || []),
        ...(window.EXPANDED_MATERIALS || []),
        ...(content.materials || []),
        ...(window.TECH_MATERIALS || []),
        ...(window.COMPANY_MATERIALS || []),
        ...legacyItems
      ],
      normalizeQuotes()
    );
    const materials = expanded.materials;
    const quotes = expanded.quotes;
    const rhetoricItems = buildRhetoricCatalog();
    const essayItems = buildEssayCatalog();
    const monthlyItems = buildMonthlyCatalog();
    const examItems = buildShenzhenExamCatalog();
    state.quotes = quotes;
    state.catalog = [...materials, ...rhetoricItems, ...essayItems, ...monthlyItems, ...examItems, ...quotes];
    state.catalogMap = new Map(state.catalog.map((item) => [item.id, item]));

    const legacySources = (legacy.sources || []).map((source) => ({
      ...source,
      sourceSet: '诗学与电商研究'
    }));
    state.sources = [...(content.sources || []), ...legacySources].filter(
      (source, index, array) => array.findIndex((entry) => entry.id === source.id) === index
    );
    state.sourceMap = new Map(state.sources.map((source) => [source.id, source]));
    state.entrepreneurs = Array.isArray(window.ENTREPRENEURS) ? window.ENTREPRENEURS : [];
    state.entrepreneurMap = new Map(
      state.entrepreneurs.map((entrepreneur) => [entrepreneur.id, entrepreneur])
    );
  }

  function getItemsByCategory(category, limit = Infinity) {
    const items = state.catalog
      .filter((item) => item.type !== 'quote' && (item.categories || []).includes(category))
      .slice(0, limit);
    return items.length ? items : state.catalog.slice(0, limit);
  }

  function topbarMarkup() {
    return `
      <button class="top-mobile-menu" type="button" data-mobile-menu aria-label="打开导航">☰</button>
      <a class="topbar-brand" href="home.html" aria-label="返回首页">
        <span class="topbar-mark">文</span>
        <span>
          <strong>语文 × 电商跨学科语料库</strong>
        </span>
      </a>
      <button class="top-search-trigger" type="button" data-global-search aria-label="打开全库搜索">
        <i>⌕</i>
        <span><b>搜索全库 ${(SEARCH_QUERY_UNIVERSE.length + (window.ESSAY_BANK?.total || 0)).toLocaleString('zh-CN')}+ 内容</b></span>
        <kbd>/</kbd>
      </button>
      <div class="topbar-actions">
        <span class="top-account" title="当前登录账号"><i></i>${escapeHTML(state.account || '')}</span>
        <button class="top-action" id="logoutBtn" type="button" title="退出登录" aria-label="退出登录">退出</button>
      </div>
    `;
  }

  const DIRECTORY_GROUPS = [
    {
      id: 'composition',
      order: '01',
      title: '作文题材与素材',
      items: [
        { href: 'essay-bank.html', icon: '题', label: '作文题总库' },
        { href: 'essay-bank.html?category=family', icon: '亲', label: '亲情素材' },
        { href: 'essay-bank.html?category=friendship', icon: '友', label: '友情素材' },
        { href: 'essay-bank.html?q=科技', icon: '科', label: '科技人物素材' },
        { href: 'essay-bank.html?q=AI', icon: '智', label: 'AI人物素材' },
        { href: 'essay-bank.html?q=科学家', icon: '研', label: '科学家素材' }
      ]
    },
    {
      id: 'exam',
      order: '02',
      title: '三加证书作文真题',
      items: [
        { href: 'shenzhen-exam.html', icon: '真', label: '真题总览' },
        { href: 'shenzhen-exam.html?year=2025', icon: '25', label: '2025真题' },
        { href: 'shenzhen-exam.html?year=2024', icon: '24', label: '2024真题' },
        { href: 'shenzhen-exam.html?year=2023', icon: '23', label: '2023真题' },
        { href: 'shenzhen-exam.html?year=2022', icon: '22', label: '2022真题' },
        { href: 'shenzhen-exam.html?year=2021', icon: '21', label: '2021真题' }
      ]
    },
    {
      id: 'news',
      order: '03',
      title: '实时资讯与本周热榜',
      direct: 'hotspots.html'
    },
    {
      id: 'rhetoric',
      order: '04',
      title: '独立修辞库',
      items: [
        { href: 'rhetoric.html', icon: '辞', label: '修辞总览' },
        { href: 'rhetoric.html?group=%E5%BD%A2%E8%B1%A1%E7%B1%BB', icon: '形', label: '形象类' },
        { href: 'rhetoric.html?group=%E7%BB%93%E6%9E%84%E7%B1%BB', icon: '构', label: '结构类' },
        { href: 'rhetoric.html?group=%E8%AF%AD%E6%B0%94%E7%B1%BB', icon: '气', label: '语气类' },
        { href: 'rhetoric.html?group=%E6%83%B3%E8%B1%A1%E7%B1%BB', icon: '想', label: '想象类' }
      ]
    },
    {
      id: 'workshop',
      order: '05',
      title: '写作工坊与例文',
      items: [
        { href: 'writing.html', icon: '写', label: '例文总览' },
        { href: 'guide.html', icon: '导', label: '写作指导' },
        { href: 'guide.html#guide-topic', icon: '审', label: '审题立意' },
        { href: 'guide.html#guide-thinking', icon: '思', label: '思维展开' },
        { href: 'guide.html#guide-material', icon: '材', label: '选材用材' },
        { href: 'guide.html#guide-practice', icon: '练', label: '迁移训练' },
        { href: 'discover.html?cat=writing&q=%E8%AE%AE%E8%AE%BA', icon: '议', label: '议论文范例' },
        { href: 'discover.html?cat=writing&q=%E8%AE%B0%E5%8F%99', icon: '记', label: '记叙文范例' },
        { href: 'discover.html?cat=writing&q=%E6%97%B6%E8%AF%84', icon: '评', label: '时评范例' }
      ]
    },
    {
      id: 'figures',
      order: '06',
      title: '电商风云人物',
      items: [
        { href: 'entrepreneurs.html', icon: '企', label: '人物总览' },
        { href: 'entrepreneurs.html?q=%E7%94%B5%E5%95%86', icon: '商', label: '电商人物' },
        { href: 'entrepreneurs.html?q=%E4%B8%AD%E5%9B%BD', icon: '中', label: '中国企业家' },
        { href: 'entrepreneurs.html?q=%E7%A7%91%E6%8A%80', icon: '科', label: '科技创业者' },
        { href: 'entrepreneurs.html?q=%E5%85%A8%E7%90%83', icon: '球', label: '全球人物' }
      ]
    },
    {
      id: 'classics',
      order: '07',
      title: '古诗词',
      items: [
        { href: 'poetry.html', icon: '诗', label: '古诗词总览' },
        { href: 'poetry.html?section=preqin', icon: '经', label: '先秦诗骚' },
        { href: 'poetry.html?section=tang', icon: '唐', label: '唐诗' },
        { href: 'poetry.html?section=song', icon: '宋', label: '宋词' },
        { href: 'poetry.html?section=shihua', icon: '话', label: '诗话文论' }
      ]
    },
    {
      id: 'quotes',
      order: '08',
      title: '优美词句',
      items: [
        { href: 'quotes.html', icon: '句', label: '词句总览' },
        { href: 'discover.html?cat=quotes&q=%E4%BA%B2%E6%83%85', icon: '亲', label: '亲情' },
        { href: 'discover.html?cat=quotes&q=%E5%8F%8B%E6%83%85', icon: '友', label: '友情' },
        { href: 'discover.html?cat=quotes&q=%E6%88%90%E9%95%BF', icon: '长', label: '成长' },
        { href: 'discover.html?cat=quotes&q=%E5%AE%B6%E5%9B%BD', icon: '国', label: '家国' }
      ]
    }
  ];

  function directoryItemIsActive(item) {
    const target = new URL(item.href, location.href);
    const current = new URL(location.href);
    target.hash = '';
    current.hash = '';
    if (PAGE === 'essayBankDetail' && target.pathname.endsWith('/essay-bank.html')) return true;
    if (PAGE === 'entrepreneur' && target.pathname.endsWith('/entrepreneurs.html')) return true;
    return target.pathname === current.pathname && target.search === current.search;
  }

  function closeDirectoryMenu() {
    state.directoryOpen = '';
    document.querySelectorAll('[data-directory-group]').forEach((section) => {
      section.classList.remove('open');
      const trigger = section.querySelector('[data-directory-toggle]');
      const submenu = section.querySelector('.side-library-submenu');
      trigger?.setAttribute('aria-expanded', 'false');
      if (submenu) submenu.hidden = true;
    });
  }

  function toggleDirectoryMenu(groupId) {
    const next = state.directoryOpen === groupId ? '' : groupId;
    state.directoryOpen = next;
    document.querySelectorAll('[data-directory-group]').forEach((section) => {
      const open = section.dataset.directoryGroup === next;
      section.classList.toggle('open', open);
      const trigger = section.querySelector('[data-directory-toggle]');
      const submenu = section.querySelector('.side-library-submenu');
      trigger?.setAttribute('aria-expanded', String(open));
      if (!submenu) return;
      submenu.hidden = !open;
      if (open) {
        requestAnimationFrame(() => {
          const triggerRect = trigger.getBoundingClientRect();
          const menuHeight = Math.min(submenu.scrollHeight || 180, window.innerHeight - 32);
          const top = Math.max(16, Math.min(triggerRect.bottom + 8, window.innerHeight - menuHeight - 12));
          const anchorLeft = Math.max(30, Math.min(triggerRect.left + triggerRect.width / 2 - 18, window.innerWidth - 48));
          submenu.style.setProperty('--directory-top', `${top}px`);
          submenu.style.setProperty('--directory-anchor-left', `${anchorLeft}px`);
        });
      }
    });
  }

  function bottomNavMarkup() {
    return `
      <div class="side-mobile-brand">
        <span class="topbar-mark">文</span>
        <div><b>文脉商声</b><small>为您提供素材与指导的庞大素材库</small></div>
        <button class="side-mobile-close" type="button" data-mobile-close aria-label="关闭导航">×</button>
      </div>
      <nav class="left-main-nav" aria-label="主要导航">
        <a href="home.html" class="${PAGE === 'home' ? 'active' : ''}" ${PAGE === 'home' ? 'aria-current="page"' : ''}>
          <i>首</i><span>首页</span><em>→</em>
        </a>
        <a href="search.html" class="${PAGE === 'search' ? 'active' : ''}" ${PAGE === 'search' ? 'aria-current="page"' : ''}>
          <i>搜</i><span>全库搜索</span><em>→</em>
        </a>
        <a href="ai-assistant.html" class="${PAGE === 'aiAssistant' ? 'active' : ''}" ${PAGE === 'aiAssistant' ? 'aria-current="page"' : ''}>
          <i>智</i><span>AI 写作助教</span><em>→</em>
        </a>
      </nav>
      <div class="side-library-head"><span>内容分类</span></div>
      <nav class="side-library" aria-label="内容分类">
        ${DIRECTORY_GROUPS.map((group) => {
          if (group.direct) {
            const directActive = directoryItemIsActive({ href: group.direct });
            return `
              <a class="side-library-trigger side-direct-group ${directActive ? 'has-active active' : ''}" href="${group.direct}">
                <span class="directory-order">${group.order}</span>
                <span class="directory-trigger-copy"><b>${escapeHTML(group.title)}</b></span>
                <i aria-hidden="true">→</i>
              </a>
            `;
          }
          const groupActive = group.items.some(directoryItemIsActive);
          const isOpen = state.directoryOpen === group.id;
          return `
            <section class="side-library-group ${groupActive ? 'has-active' : ''} ${isOpen ? 'open' : ''}" data-directory-group="${group.id}">
              <button class="side-library-trigger" type="button" data-directory-toggle="${group.id}" aria-expanded="${isOpen}">
                <span class="directory-order">${group.order}</span>
                <span class="directory-trigger-copy"><b>${escapeHTML(group.title)}</b></span>
                <i aria-hidden="true">⌄</i>
              </button>
              <div class="side-library-submenu" ${isOpen ? '' : 'hidden'}>
                <div class="directory-popover-title"><span>${escapeHTML(group.title)}</span></div>
                ${group.items.map((item, itemIndex) => `
                  <a href="${item.href}" class="side-directory-item ${directoryItemIsActive(item) ? 'active' : ''}" title="${escapeHTML(item.label)}">
                    <span class="directory-item-copy"><b>${escapeHTML(item.label)}</b></span>
                    <em>→</em>
                  </a>
                `).join('')}
              </div>
            </section>
          `;
        }).join('')}
      </nav>
      <div class="left-personal-nav">
        <a href="favorites.html" class="${PAGE === 'favorites' ? 'active' : ''}" ${PAGE === 'favorites' ? 'aria-current="page"' : ''}>
          <i>我</i><span>我的</span><b data-favorite-count>${state.favoriteIds.size}</b>
        </a>
        <a href="about.html" class="left-aux-link ${PAGE === 'about' ? 'active' : ''}">
          <i>源</i><span>资源资料源与使用说明</span>
        </a>
      </div>
      <div class="side-extras">
        <div class="side-account-card">
          <div><i></i><span>${escapeHTML(state.account || '')}</span></div>
          <a href="favorites.html">学习中心</a>
        </div>
      </div>
    `;
  }

  function setupShell() {
    const topbar = document.getElementById('topbar');
    const bottomNav = document.getElementById('bottomNav');
    if (state.directoryOpen && !DIRECTORY_GROUPS.some((group) => group.id === state.directoryOpen && !group.direct)) {
      state.directoryOpen = '';
    }
    document.body.classList.remove('mobile-nav-open');
    if (topbar && topbar.dataset.shellReady !== '1') {
      topbar.innerHTML = topbarMarkup();
      topbar.dataset.shellReady = '1';
      document.getElementById('logoutBtn')?.addEventListener('click', async () => {
        sessionStorage.removeItem('wm_portal_account');
        await api('/api/logout', { method: 'POST' });
        location.replace('/');
      });
    }
    if (!bottomNav) return;
    if (bottomNav.dataset.shellReady !== '1') {
      bottomNav.innerHTML = bottomNavMarkup();
      bottomNav.dataset.shellReady = '1';
      return;
    }

    const currentUrl = new URL(location.href);
    const setActive = (link, active) => {
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    };
    bottomNav.querySelectorAll('.left-main-nav a').forEach((link) => {
      const target = new URL(link.href, location.href);
      setActive(link, target.pathname === currentUrl.pathname);
    });
    bottomNav.querySelectorAll('.left-personal-nav a').forEach((link) => {
      const target = new URL(link.href, location.href);
      setActive(link, target.pathname === currentUrl.pathname);
    });
    bottomNav.querySelectorAll('.side-direct-group').forEach((link) => {
      const target = new URL(link.href, location.href);
      setActive(link, target.pathname === currentUrl.pathname);
    });
    DIRECTORY_GROUPS.filter((group) => !group.direct).forEach((group) => {
      const section = bottomNav.querySelector(`[data-directory-group="${group.id}"]`);
      if (!section) return;
      const open = state.directoryOpen === group.id;
      section.classList.toggle('open', open);
      section.classList.toggle('has-active', group.items.some(directoryItemIsActive));
      const trigger = section.querySelector('[data-directory-toggle]');
      const submenu = section.querySelector('.side-library-submenu');
      trigger?.setAttribute('aria-expanded', String(open));
      if (submenu) submenu.hidden = !open;
    });
    bottomNav.querySelectorAll('.side-directory-item').forEach((link) => {
      setActive(link, directoryItemIsActive({ href: link.getAttribute('href') }));
    });
    bottomNav.querySelectorAll('[data-favorite-count]').forEach((node) => {
      node.textContent = state.favoriteIds.size;
    });
  }

  function syncFavoriteState(entries) {
    state.favorites = Array.isArray(entries) ? entries : [];
    state.favoriteIds = new Set(
      state.favorites
        .filter((entry) => (entry.kind || 'read_later') === 'read_later')
        .map((entry) => entry.id)
    );
    state.collectionIds = new Set(
      state.favorites
        .filter((entry) => entry.kind === 'collection')
        .map((entry) => entry.id)
    );
  }

  async function toggleFavorite(itemId, kind = 'read_later') {
    const item = state.catalogMap.get(itemId);
    const entrepreneur = itemId.startsWith('entrepreneur-')
      ? state.entrepreneurMap.get(itemId.slice('entrepreneur-'.length))
      : null;
    const essayBankItem = itemId.startsWith('essay-bank:')
      ? window.ESSAY_BANK?.get(itemId.slice('essay-bank:'.length))
      : null;
    if (!item && !entrepreneur && !essayBankItem) return;
    const sourceIds = kind === 'collection' ? state.collectionIds : state.favoriteIds;
    const saved = sourceIds.has(itemId);
    const method = saved ? 'DELETE' : 'POST';
    const result = await api('/api/favorites', {
      method,
      body: JSON.stringify({ itemId, kind, action: saved ? 'remove' : 'add' })
    });
    if (!result.response.ok || !result.data?.ok) {
      if (result.response.status === 401) location.replace('/');
      else showToast(result.data?.message || '个人学习资料同步失败');
      return;
    }
    syncFavoriteState(result.data.favorites || []);
    updateFavoriteButtons();
    showToast(
      kind === 'collection'
        ? (saved ? '已取消个人收藏' : '已加入个人收藏')
        : (saved ? '已移出稍后再读' : '已加入稍后再读')
    );
    if (PAGE === 'favorites') renderCurrentPage();
  }

  function recordRecent(itemId) {
    if (!itemId || !state.account) return;
    const schedule = () => {
      const existing = state.favorites.find(
        (entry) => entry.id === itemId && entry.kind === 'recent'
      );
      if (existing && Date.now() - new Date(existing.savedAt || 0).getTime() < 30 * 60 * 1000) return;
      api('/api/favorites', {
        method: 'POST',
        body: JSON.stringify({ itemId, kind: 'recent', action: 'add' })
      }).then((result) => {
        if (result.response.ok && result.data?.ok) {
          syncFavoriteState(result.data.favorites || []);
        }
      }).catch(() => {});
    };
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(schedule, { timeout: 1800 });
    } else {
      window.setTimeout(schedule, 900);
    }
  }

  function updateFavoriteButtons() {
    document.querySelectorAll('[data-favorite]').forEach((button) => {
      const saved = state.favoriteIds.has(button.dataset.favorite);
      button.classList.toggle('saved', saved);
      button.setAttribute('aria-pressed', String(saved));
      button.setAttribute('aria-label', saved ? '移出稍后再读' : '加入稍后再读');
      button.title = saved ? '移出稍后再读' : '加入稍后再读';
      const star = button.querySelector('.rl-star');
      const text = button.querySelector('.rl-text');
      if (star) star.textContent = saved ? '★' : '☆';
      if (text) text.textContent = saved ? '已加入稍后再读' : '稍后再读';
    });
    document.querySelectorAll('[data-detail-favorite]').forEach((button) => {
      const id = button.dataset.detailFavorite;
      const saved = state.favoriteIds.has(id);
      button.classList.toggle('saved', saved);
      button.textContent = saved ? '★ 已加入稍后再读' : '☆ 加入稍后再读';
    });
    document.querySelectorAll('[data-collection]').forEach((button) => {
      const saved = state.collectionIds.has(button.dataset.collection);
      button.classList.toggle('saved', saved);
      button.setAttribute('aria-pressed', String(saved));
      button.setAttribute('aria-label', saved ? '取消个人收藏' : '加入个人收藏');
      const mark = button.querySelector('span');
      const text = button.querySelector('b');
      if (mark) mark.textContent = saved ? '◆' : '◇';
      if (text) text.textContent = saved ? '已收藏' : '个人收藏';
    });
    document.querySelectorAll('[data-favorite-count]').forEach((node) => {
      node.textContent = state.favoriteIds.size;
    });
  }

  function bindGlobalFavoriteClicks() {
    document.addEventListener('click', (event) => {
      const mobileMenu = event.target.closest('[data-mobile-menu]');
      if (mobileMenu) {
        event.preventDefault();
        document.body.classList.toggle('mobile-nav-open');
        return;
      }
      const mobileClose = event.target.closest('[data-mobile-close]');
      if (mobileClose) {
        event.preventDefault();
        document.body.classList.remove('mobile-nav-open');
        return;
      }
      if (
        document.body.classList.contains('mobile-nav-open') &&
        !event.target.closest('.bottom-nav') &&
        !event.target.closest('[data-mobile-menu]')
      ) {
        document.body.classList.remove('mobile-nav-open');
      }
      const directoryToggle = event.target.closest('[data-directory-toggle]');
      if (directoryToggle) {
        event.preventDefault();
        event.stopPropagation();
        toggleDirectoryMenu(directoryToggle.dataset.directoryToggle);
        return;
      }
      if (state.directoryOpen && !event.target.closest('[data-directory-group]')) {
        closeDirectoryMenu();
      }
      const searchTrigger = event.target.closest('[data-global-search]');
      if (searchTrigger) {
        event.preventDefault();
        openSearchTransition(searchTrigger);
        return;
      }
      const fav = event.target.closest('[data-favorite]');
      if (fav) {
        event.stopPropagation();
        toggleFavorite(fav.dataset.favorite);
        return;
      }
      const detailFav = event.target.closest('[data-detail-favorite]');
      if (detailFav) {
        toggleFavorite(detailFav.dataset.detailFavorite);
        return;
      }
      const collection = event.target.closest('[data-collection]');
      if (collection) {
        event.stopPropagation();
        toggleFavorite(collection.dataset.collection, 'collection');
        return;
      }
      if (event.target.closest('[data-no-open]')) return;
      const open = event.target.closest('[data-open]');
      if (open) {
        navigateDetail(open.dataset.open);
        return;
      }
      const direct = event.target.closest('[data-href]');
      if (direct) {
        navigatePage(direct.dataset.href).then((handled) => {
          if (!handled) location.href = direct.dataset.href;
        });
        return;
      }
      const link = event.target.closest('a[href]');
      if (
        link &&
        !link.target &&
        !link.hasAttribute('download') &&
        event.button === 0 &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.shiftKey &&
        !event.altKey
      ) {
        let url;
        try {
          url = new URL(link.href, location.href);
        } catch {
          return;
        }
        if (isRoutableUrl(url)) {
          event.preventDefault();
          navigatePage(url.href);
        }
      }
    });
    window.addEventListener('popstate', () => {
      const url = new URL(location.href);
      if (pageFromUrl(url)) {
        navigatePage(location.href, { push: false, restoreScroll: true });
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && state.directoryOpen) {
        closeDirectoryMenu();
        return;
      }
      const target = event.target;
      const typing = target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
      const shortcut = (event.key === '/' && !typing) ||
        ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k');
      if (!shortcut) return;
      event.preventDefault();
      openSearchTransition(document.querySelector('[data-global-search]'));
    });
    window.addEventListener('resize', closeDirectoryMenu);
    document.addEventListener('pointerover', (event) => {
      const link = event.target.closest('a[href]');
      if (!link || event.pointerType === 'touch') return;
      try {
        const url = new URL(link.href, location.href);
        const page = pageFromUrl(url);
        if (
          ['favorites', 'entrepreneurs', 'entrepreneur'].includes(page) &&
          !Array.isArray(window.ENTREPRENEURS)
        ) {
          loadScriptOnce('entrepreneurs-data.js?v=20261223-34', 'ENTREPRENEURS').catch(() => {});
        }
      } catch {
        // 忽略异常链接。
      }
    });
    const prefetchEntrepreneurs = () => {
      if (!Array.isArray(window.ENTREPRENEURS)) {
        loadScriptOnce('entrepreneurs-data.js?v=20261223-34', 'ENTREPRENEURS').catch(() => {});
      }
    };
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(prefetchEntrepreneurs, { timeout: 2200 });
    } else {
      window.setTimeout(prefetchEntrepreneurs, 1200);
    }
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  }

  function navigateDetail(itemId) {
    navigatePage(`detail.html?id=${encodeURIComponent(itemId)}`).then((handled) => {
      if (!handled) location.href = `detail.html?id=${encodeURIComponent(itemId)}`;
    });
  }

  function renderCurrentPage() {
    if (PAGE === 'search') renderSearchPage();
    if (PAGE === 'home') renderHome();
    if (PAGE === 'discover') renderDiscover();
    if (PAGE === 'people') renderPeople();
    if (PAGE === 'writing') renderWriting();
    if (PAGE === 'rhetoric') renderRhetoric();
    if (PAGE === 'quotes') renderQuotes();
    if (PAGE === 'favorites') renderFavorites();
    if (PAGE === 'detail') renderDetail();
    if (PAGE === 'about') renderAbout();
    if (PAGE === 'entrepreneurs') renderEntrepreneurs();
    if (PAGE === 'entrepreneur') renderEntrepreneurDetail();
    if (PAGE === 'guide') renderGuide();
    if (PAGE === 'hotspots') renderHotspots();
    if (PAGE === 'monthly') renderMonthly();
    if (PAGE === 'shenzhenExam') renderShenzhenExam();
    if (PAGE === 'essayBank') renderEssayBank();
    if (PAGE === 'essayBankDetail') renderEssayBankDetail();
    if (PAGE === 'poetry') renderPoetry();
    if (PAGE === 'aiAssistant') renderAiAssistant();
    animatePageSwitch();
  }

  function animatePageSwitch() {
    const app = document.getElementById('app');
    if (!app || !app.animate) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    app.animate(
      [
        { opacity: .62, transform: 'translate3d(10px, 0, 0)' },
        { opacity: 1, transform: 'translate3d(0, 0, 0)' }
      ],
      {
        duration: 140,
        easing: 'linear'
      }
    );
  }

  function featureCard(item, badgeLabel = '', index = 0) {
    const split = splitCardTitle(item);
    const tagLabels = [];
    if (badgeLabel) tagLabels.push(badgeLabel);
    (item.categories || []).forEach((cat) => {
      if (cat === 'featured') return;
      const label = categoryLabel(cat);
      if (!tagLabels.includes(label)) tagLabels.push(label);
    });
    return `
      <article class="home-story-row tone-${cardTone(item)}" data-open="${escapeHTML(item.id)}">
        <span class="home-story-number">${String(index + 1).padStart(2, '0')}</span>
        ${coverArt(item, 'home-story-art')}
        <div class="home-story-copy">
          <div class="feature-tags">${tagLabels.slice(0, 2).map((label) => `<span class="feature-tag">${escapeHTML(label)}</span>`).join('')}</div>
          <span class="card-kicker">${escapeHTML(split.prefix)}</span>
          <h3>${escapeHTML(split.title)}</h3>
          <p>${escapeHTML(item.summary)}</p>
          <div class="home-story-foot card-action-row">
            <span>${item.readTime || 4} 分钟阅读</span>
            ${readLaterButton(item.id)}
          </div>
        </div>
      </article>
    `;
  }

  function categoryLabel(id) {
    return (content.categories || []).find((category) => category.id === id)?.label || {
      featured: '精选',
      people: '人物',
      ai: 'AI',
      ecommerce: '电商',
      rhetoric: '修辞',
      quotes: '句子',
      writing: '写作',
      current: '时事',
      classics: '古典',
      tech: '科技',
      exam: '真题'
    }[id] || '资料';
  }

  const SEARCH_GROUPS = [
    ['创业', '企业家', '商人', '创始人', '老板', 'ceo'],
    ['人工智能', 'ai', '大模型', '生成式人工智能', '算力', '机器人', '具身智能', 'deepseek', 'chatgpt', '人机协作'],
    ['科技', '科技人物', '科学家', '中国科学家', '科技档案', '技术突破'],
    ['华为', '鸿蒙', 'HarmonyOS', 'OpenHarmony', '操作系统', '国产系统'],
    ['航天', '火箭', '长征', '空间站', '嫦娥', '天问', '北斗', '深空探测'],
    ['星舰', 'Starship', 'SpaceX', '马斯克', '可重复使用火箭'],
    ['Claude', 'Anthropic', '克劳德'],
    ['Codex', 'OpenAI', '编程智能体', '代码模型'],
    ['ChatGPT', 'OpenAI', '聊天机器人', '对话模型'],
    ['余承东', '华为终端', '鸿蒙智行', '终端业务'],
    ['抖音', 'Douyin', '字节跳动', '短视频平台'],
    ['小红书', '种草', '生活方式社区', '内容笔记'],
    ['Kimi', '月之暗面', '长文本助手'],
    ['智谱AI', '智谱', 'GLM', 'ChatGLM'],
    ['通义千问', 'Qwen', '通义'],
    ['豆包', '字节AI', '通用AI助手'],
    ['文心一言', '文心', 'ERNIE', '百度大模型'],
    ['可灵AI', '可灵', '视频生成', '快手AI'],
    ['昇腾', 'AI算力', 'MindSpore', '基础软硬件'],
    ['比尔·盖茨', 'Gates', '微软', 'Windows', '盖茨基金会'],
    ['直播', '直播电商', '带货', '主播', '口播', '讲品', '短视频'],
    ['电商', '网店', '网购', '零售', '商品', '供应链', '详情页', '客服'],
    ['平台', '平台经济', '平台治理', '算法', '算法治理', '流量', '抽成', '排名'],
    ['品牌', '国货', '国潮', '品牌故事', '产品品牌', '企业品牌'],
    ['作文', '议论文', '记叙文', '写作', '文章'],
    ['开头', '开篇', '起始', '首段', '引论', '破题', '起笔'],
    ['结尾', '收尾', '收束', '结尾段', '升华', '卒章显志', '豹尾'],
    ['范文', '例文', '完整作文', '下水文', '优秀作文'],
    ['例段', '直接例段', '语段', '段落写法', '素材段'],
    ['3+证书', '三加证书', '三加一证书', '高职高考', '深圳高职高考', '广东高职高考', '中职高考'],
    ['责任', '担当', '使命', '价值', '公益', '诚信', '伦理'],
    ['创新', '创造', '突破', '科技', '研发', '变革', '长期主义'],
    ['坚持', '奋斗', '成长', '挫折', '选择'],
    ['人物', '事迹', '通讯', '传记', '故事', '生平'],
    ['句子', '金句', '名言', '摘抄', '好句', '优美句子'],
    ['修辞', '修辞库', '修辞手法', '表达技巧', '表达效果'],
    ['比喻', '明喻', '暗喻', '博喻', '喻体'],
    ['拟人', '比拟', '移情'],
    ['夸张', '夸大', '缩小'],
    ['通感', '移觉', '感官互通'],
    ['排比', '反复', '层递'],
    ['对偶', '对仗', '互文', '回环', '顶真'],
    ['设问', '反问', '反语', '呼告'],
    ['对比', '衬托', '映衬'],
    ['借代', '引用', '用典'],
    ['双关', '象征', '婉曲', '含蓄'],
    ['联想', '想象', '虚实'],
    ['文化', '传统', '古典', '诗词', '非遗'],
    ['信任', '消费者', '消费者权益', '售后', '口碑', '自动续费', '虚假宣传'],
    ['时政', '政策', '热点', '新闻', '资讯', '公开资讯'],
    ['新质生产力', '产业升级', '高质量发展', '实体经济'],
    ['全国统一大市场', '统一大市场', '公平竞争', '市场流通'],
    ['银发经济', '养老', '适老化', '老龄化'],
    ['低空经济', '无人机', '低空物流', '通航'],
    ['绿色低碳', '环保', '可持续', '双碳', '循环经济'],
    ['乡村振兴', '乡村', '助农', '农产品', '县域经济'],
    ['数字经济', '数据', '数据安全', '隐私', '个人信息'],
    ['消费者权益', '自动续费', '预付消费', '售后', '平台责任'],
    ['文化数字化', '数字文博', '非遗数字化', '文化传承'],
    ['亲情', '家人', '家庭', '父母', '父爱', '母爱', '陪伴', '团圆', '故乡'],
    ['友情', '朋友', '友谊', '知己', '同窗', '同学', '社交', '孤独'],
    ['姐弟', '兄妹', '手足', '手足情', '姐姐', '弟弟', '哥哥', '妹妹', '同胞'],
    ['共情', '同理心', '理解', '倾听', '善意', '助人', '照护'],
    ['家国', '爱国', '国家', '青年', '时代', '公共责任', '公民'],
    ['古诗词', '唐诗', '宋词', '诗经', '楚辞', '诗话', '李白', '杜甫', '苏轼', '辛弃疾', '李清照'],
  ];

  const SEARCH_QUERY_FORMS = [
    '', '人物事迹', '主要经历', '不同时期', '写作素材', '议论文例段', '作文题', '范文',
    '开头结尾', '名言金句', '创新之处', '争议与风险', '社会影响', '人物对比', '成长启示',
    '关键词解释', '事件背景', '原因分析', '正反论据', '现实意义', '青年行动', '科技原理',
    '企业发展', '商业模式', '社会责任', '如何写', '高考考点'
  ];

  const SEARCH_SEED_TERMS = [
    '雷军', '任正非', '董明珠', '马云', '曹德旺', '俞敏洪', '黄仁勋', '张一鸣', '李飞飞',
    '钱学森', '邓稼先', '于敏', '黄旭华', '袁隆平', '屠呦呦', '南仁东', '孙家栋', '戚发轫',
    '杨利伟', '王亚平', '潘建伟', '马斯克', '比尔·盖茨', '德米斯·哈萨比斯', '杰弗里·辛顿',
    '华为', '鸿蒙', '小米', '腾讯', '阿里巴巴', '字节跳动', '比亚迪', '宁德时代', '大疆创新',
    '科大讯飞', '中芯国际', '宇树科技', 'DeepSeek', 'OpenAI', 'Anthropic', 'Claude', 'Codex',
    'ChatGPT', '星舰', 'Starship', '长征火箭', '中国空间站', '嫦娥探月', '天问一号', '北斗系统',
    '奋斗者号', '微软', '苹果公司', '谷歌', 'DeepMind', '英伟达', '特斯拉', 'SpaceX', '亚马逊',
    'Meta', '台积电', 'Linux', '游戏科学', '人工智能', '新质生产力', '低空经济', '乡村振兴',
    '银发经济', '绿色低碳', '数字经济', '直播电商', '平台治理', '消费者权益', '算法治理',
    '品牌故事', '供应链', '智能汽车', '新能源', '机器人', '芯片产业', '量子通信', '亲情', '友情',
    '姐弟', '家庭陪伴', '成长', '责任', '创新', '长期主义', '诚信', '传统文化', '修辞', '通感',
    '比喻', '排比', '象征', '设问', '议论文', '记叙文', '作文开头', '作文结尾', '范文', '例段',
    '优美句子', '高考作文', '每月热点', '12月热点作文素材', '月度时政', '2026热点',
    '余承东', '抖音', '克劳德', '鸿蒙智行', '小红书', 'Kimi', '智谱AI', '豆包',
    '可灵AI', '昇腾', '3+证书', '三加证书', '深圳高职高考', '高职高考作文真题',
    '45°人生', '前额叶友好', '作文题材库', 'AI写作', '科技创新', '家国情怀', '文化传承', '生态保护', '法治精神',
    '古诗词', '唐诗', '宋词', '诗经', '诗话'
  ];

  const SEARCH_QUERY_UNIVERSE = Array.from(
    new Set(
      SEARCH_SEED_TERMS.flatMap((seed) =>
        SEARCH_QUERY_FORMS.map((form) => `${seed}${form}`)
      )
    )
  );

  const SEARCH_INTENT_RULES = [
    {
      id: 'person',
      label: '人物深读',
      pattern: /人物|事迹|经历|时期|选择|雷军|任正非|董明珠|马云|曹德旺|俞敏洪|黄仁勋|钱学森|邓稼先|袁隆平|屠呦呦|南仁东|杨利伟|马斯克|比尔·盖茨|李飞飞|张一鸣|余承东/,
      lead: '先给人物主卡与不同时期的独立事实，再给关键选择、代价、对比材料和例段。',
      plan: ['人物主卡', '时期与事实', '选择与代价', '议论文例段', '适用作文题']
    },
    {
      id: 'tech',
      label: '科技与公司',
      pattern: /科技|公司|AI|人工智能|芯片|鸿蒙|华为|小米|腾讯|阿里|字节|抖音|小红书|美团|拼多多|京东|B站|哔哩哔哩|比亚迪|宁德|大疆|讯飞|中芯|宇树|昇腾|DeepSeek|Kimi|智谱|GLM|通义|Qwen|豆包|文心|可灵|OpenAI|Anthropic|Claude|Codex|ChatGPT|星舰|火箭|航天|空间站|嫦娥|天问|北斗|微软|苹果|谷歌|英伟达|特斯拉|SpaceX|亚马逊|Meta|台积电|Linux|科学/,
      lead: '先给技术或公司原理，再按阶段给事实、产业影响、风险边界和可用于作文的例段。',
      plan: ['核心原理', '发展阶段', '关键事实', '争议与责任', '议论文例段']
    },
    {
      id: 'rhetoric',
      label: '修辞表达',
      pattern: /修辞|比喻|拟人|夸张|通感|排比|对偶|反复|设问|反问|借代|双关|象征|互文|顶真|层递|反语|婉曲|联想|想象/,
      lead: '先给定义与典型例句，再给逐句解释、直接例段、使用边界和仿写题。',
      plan: ['定义与效果', '典型例句', '例句解释', '直接例段', '仿写训练']
    },
    {
      id: 'emotion',
      label: '情感与成长',
      pattern: /亲情|父爱|母爱|姐弟|兄妹|祖孙|家庭|陪伴|团圆|离别|友情|朋友|知己|同窗|成长|善/,
      lead: '先给真实场景与关系矛盾，再给记叙文范文、议论文例段、可直接改写句子和训练题。',
      plan: ['关系场景', '矛盾细节', '记叙文例段', '议论文深化', '作文题']
    },
    {
      id: 'ecommerce',
      label: '电商与商业',
      pattern: /电商|直播|带货|品牌|供应链|消费者|客服|文案|平台|商业|创业|企业/,
      lead: '先给使用场景与商业模式，再给事实证据、风险边界、消费者责任和可仿写文案。',
      plan: ['场景与用户', '商业模式', '事实证据', '风险边界', '写作例段']
    },
    {
      id: 'current',
      label: '时政与公共议题',
      pattern: /时政|政策|热点|乡村|绿色|低碳|消费|新质|低空|银发|算法|治理|数字|公共/,
      lead: '先核对来源与时间，再给背景、争议焦点、正反论据、责任主体和青年行动。',
      plan: ['事实与来源', '政策背景', '正反争议', '责任主体', '青年行动']
    },
    {
      id: 'exam',
      label: '深圳3+证书作文真题',
      pattern: /3\+证书|三加证书|三加一证书|高职高考|深圳高职高考|作文真题/,
      lead: '先核对年份与真题状态，再给材料拆解、立意方向、提纲、直接例段和完整例文。',
      plan: ['原题与来源', '材料拆解', '立意方向', '例段与例文', '迁移训练']
    },
    {
      id: 'writing',
      label: '写作与范文',
      pattern: /作文|议论文|记叙文|范文|例文|例段|开头|结尾|标题|立意|提纲|优美句子|高考/,
      lead: '先给可直接阅读的完整例文与例段，再给结构和适用题目，方便比较后自主选用。',
      plan: ['完整例文', '段落拆解', '结构方法', '不同风格对比', '作文题']
    }
  ];

  const DEFAULT_SEARCH_INTENT = {
    id: 'general',
    label: '综合检索',
    lead: '按“核心主资料 → 专题深化 → 直接例段 → 作文训练”返回，避免同标题重复卡。',
    plan: ['核心主资料', '专题深化', '直接例段', '作文训练', '稍后再读']
  };

  function normalizedQuery(value) {
    return String(value || '').trim().toLowerCase().replace(/\s+/g, '');
  }

  function detectSearchIntent(query) {
    return SEARCH_INTENT_RULES.find((rule) => rule.pattern.test(String(query || ''))) || DEFAULT_SEARCH_INTENT;
  }

  function searchUniverseSuggestions(query, limit = 10) {
    const q = normalizedQuery(query);
    const bank = window.ESSAY_BANK;
    const bankSuggestions = bank
      ? (q
          ? bank.search(query, 4).map((item) => item.subtheme)
          : ['45°人生', '前额叶友好', '亲情', '友情', '科技创新'])
      : [];
    if (!q) return [...new Set([...bankSuggestions, ...SEARCH_SEED_TERMS])].slice(0, limit);
    const directSeeds = SEARCH_SEED_TERMS.filter((term) =>
      normalizedQuery(term).includes(q)
    ).slice(0, Math.min(4, limit));
    const matchedUniverse = SEARCH_QUERY_UNIVERSE.filter((term) => {
      const normalized = normalizedQuery(term);
      return normalized.includes(q) && normalized !== q;
    }).slice(0, limit);
    return [...new Set([...bankSuggestions, ...directSeeds, ...matchedUniverse])].slice(0, limit);
  }

  function normalizeSearch(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/[\s，。！？、；：,.!?;:"'“”‘’（）()【】[\]《》<>·—_-]+/g, '');
  }

  function expandSearchGroups(query) {
    const normalized = normalizeSearch(query);
    const entityTerms = SEARCH_SEED_TERMS
      .filter((term) => normalized.includes(normalizeSearch(term)))
      .sort((a, b) => b.length - a.length);
    const groups = SEARCH_GROUPS.filter((group) =>
      group.some((term) => normalized.includes(normalizeSearch(term)))
    );
    return [
      ...new Set([
        normalized,
        ...entityTerms.map(normalizeSearch),
        ...groups.flat().map(normalizeSearch)
      ])
    ].filter(Boolean);
  }

  function itemSearchText(item) {
    return normalizeSearch([
      categoryLabel((item.categories || [])[0]),
      item.title,
      item.subtitle,
      item.summary,
      item.quoteText || '',
      item.author || '',
      item.source || '',
      item.use || '',
      item.model || '',
      item.prompt || '',
      (item.tags || []).join(' '),
      (item.categories || []).map(categoryLabel).join(' '),
      (item.facts || []).join(' '),
      (item.sections || []).map((section) => `${section.heading} ${section.text}`).join(' ')
    ].join(' '));
  }

  function contentMatchScore(item, query) {
    const normalized = normalizeSearch(query);
    if (!normalized) return 1;
    const normalizedTitle = normalizeSearch(item.title);
    const aliases = expandSearchGroups(query);
    const text = itemSearchText(item);
    let score = 0;
    if (normalizedTitle.includes(normalized)) score += 50;
    aliases.forEach((term, index) => {
      if (!term || !text.includes(term)) return;
      const weight = index === 0 ? 12 : 3;
      if (normalizedTitle.includes(term)) score += weight * 2;
      else if (normalizeSearch((item.tags || []).join(' ')).includes(term)) score += weight + 3;
      else score += weight;
    });
    if (score > 0) {
      score += {
        person: 24,
        'person-period': 18,
        'tech-profile': 20,
        'tech-topic': 14,
        'company-profile': 19,
        'monthly-hotspot': 13,
        'exam-essay': 22,
        newsletter: 15,
        'rhetoric-tool': 18,
        'model-essay': 15,
        topic: 11,
        hotspot: 9,
        legacy: 7
      }[item.type] || 0;
    }
    return score;
  }

  function rankedSearchItems(query) {
    const normalized = normalizedQuery(query);
    if (!normalized) return [];
    const ranked = state.catalog
      .map((item) => ({ item, score: contentMatchScore(item, query) }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.item);
    const familyCounts = new Map();
    return dedupeBySearchTitle(ranked).filter((item) => {
      if (!item.generated) return true;
      const title = String(item.title || '');
      const family = title.includes('：')
        ? title.split('：').slice(1).join('：')
        : title.replace(/^.*?｜/, '');
      const count = (familyCounts.get(family) || 0) + 1;
      familyCounts.set(family, count);
      return count <= 4;
    });
  }

  function searchResultGroups(items) {
    const supportRaw = items.filter(isSupportCard);
    return {
      core: dedupeBySearchTitle(items.filter((item) => !item.generated)),
      enrichment: dedupeBySearchTitle(
        items.filter((item) => item.generated && !isSupportCard(item))
      ),
      supportCount: supportRaw.length
    };
  }

  function renderSearchPage() {
    const app = document.getElementById('app');
    const params = new URLSearchParams(location.search);
    const initialQuery = params.get('q') || '';
    const exampleGroups = [
      ['人物', ['雷军', '余承东', '任正非', '钱学森', '袁隆平', '马斯克']],
      ['科技与 AI', ['华为鸿蒙', 'DeepSeek', 'Claude', 'Codex', '航天精神', '人工智能']],
      ['作文与修辞', ['亲情', '友情', '45°人生', '前额叶友好', '比喻', '例段']],
      ['热点与真题', ['社会民生', '科技教育', '3+证书', '2025作文', '工匠精神', '技能人才']]
    ];
    const hotSearches = [
      '45°人生', '前额叶友好', '亲情', '友情', '科技创新', 'AI写作',
      '雷军', '余承东', '航天精神', '社会民生', '文化传承', '生态保护'
    ];
    document.title = '全库搜索｜语文 × 电商跨学科语料库';
    app.innerHTML = `
      <section class="search-command-page">
        <header class="search-command-head">
          <span class="hero-kicker">SEARCH · 全库搜索</span>
          <h1>搜索</h1>
        </header>
        <form class="search-page-command" id="searchPageForm">
          <i>⌕</i>
          <input id="searchPageInput" type="search" value="${escapeHTML(initialQuery)}" autocomplete="off"
            placeholder="输入人物、公司、科学家、修辞、作文主题，或完整问题…">
          <button class="search-clear-btn" id="searchClearBtn" type="button" ${initialQuery ? '' : 'hidden'}>清空</button>
          <kbd>Enter</kbd>
          <button class="search-submit-btn" type="submit">搜索</button>
        </form>
        <div class="search-suggestions" id="searchSuggestions"></div>
        <section class="search-preview-section" id="searchPreviewSection"></section>
      </section>
    `;

    const input = document.getElementById('searchPageInput');
    const suggestions = document.getElementById('searchSuggestions');
    const previewSection = document.getElementById('searchPreviewSection');
    const clearButton = document.getElementById('searchClearBtn');
    let debounceTimer = null;
    let currentQuery = initialQuery;

    const renderExperience = () => {
      const query = currentQuery;
      const suggestionList = query ? searchUniverseSuggestions(query, 8) : [];
      suggestions.innerHTML = suggestionList.length
        ? `<span>${query ? '相关词' : '常用词'}</span>${suggestionList.map((item) =>
            `<button type="button" data-query-suggest="${escapeHTML(item)}">${escapeHTML(item)}</button>`
          ).join('')}`
        : '';

      if (!query) {
        previewSection.innerHTML = `
          <section class="search-home-panel">
            <header><span>01</span><h2>高频搜索</h2></header>
            <div class="search-hot-grid">
              ${hotSearches.map((item, index) => `
                <button type="button" data-search-example="${escapeHTML(item)}">
                  <small>${String(index + 1).padStart(2, '0')}</small>
                  <b>${escapeHTML(item)}</b>
                  <i>→</i>
                </button>
              `).join('')}
            </div>
          </section>
          <section class="search-home-panel">
            <header><span>02</span><h2>推荐搜索</h2></header>
            <div class="search-start-groups">
              ${exampleGroups.map(([title, items]) => `
                <section>
                  <h2>${escapeHTML(title)}</h2>
                  <div>${items.map((item) => `<button type="button" data-search-example="${escapeHTML(item)}">${escapeHTML(item)}</button>`).join('')}</div>
                </section>
              `).join('')}
            </div>
          </section>
        `;
        return;
      }

      const results = dedupeBySearchTitle(rankedSearchItems(query));
      const essayBankResults = window.ESSAY_BANK
        ? window.ESSAY_BANK.search(query, 24)
        : [];
      const catalogNames = new Set(results.map((item) => normalizeSearch(item.title.split('｜').pop())));
      const entrepreneurResults = state.entrepreneurs.length
        ? state.entrepreneurs
          .map((entry) => ({ entry, score: entrepreneurScore(entry, query) }))
          .filter(({ entry, score }) => score > 0 && !catalogNames.has(normalizeSearch(entry.name)))
          .sort((a, b) => b.score - a.score)
          .slice(0, 80)
          .map(({ entry }) => entry)
        : [];
      const total = results.length + essayBankResults.length + entrepreneurResults.length;
      previewSection.innerHTML = total
        ? `
          <div class="search-results-heading">
            <h2>“${escapeHTML(query)}”</h2>
            <b>${total} 条结果</b>
          </div>
          <section class="explore-list search-preview-grid">
            ${results.map(compactResultCard).join('')}
            ${essayBankResults.map((item, index) => compactEssayBankResult(item, results.length + index)).join('')}
            ${entrepreneurResults.map((entry, index) => compactEntrepreneurResult(entry, results.length + essayBankResults.length + index)).join('')}
          </section>
        `
        : `
          <div class="empty-box">
            <i>搜</i><h3>没有找到相关内容</h3>
            <p>可尝试上方相关词或更换关键词。</p>
          </div>
        `;
      updateFavoriteButtons();
    };

    const applyQuery = (value, updateUrl = true) => {
      currentQuery = String(value || '').trim();
      input.value = currentQuery;
      clearButton.hidden = !currentQuery;
      if (updateUrl) {
        const next = currentQuery
          ? `search.html?q=${encodeURIComponent(currentQuery)}`
          : 'search.html';
        history.replaceState({ page: 'search' }, '', next);
      }
      renderExperience();
    };

    input.addEventListener('input', () => {
      window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(() => applyQuery(input.value), 45);
    });
    document.getElementById('searchPageForm').addEventListener('submit', (event) => {
      event.preventDefault();
      applyQuery(input.value);
    });
    clearButton.addEventListener('click', () => {
      applyQuery('');
      input.focus();
    });
    app.querySelector('.search-command-page').addEventListener('click', (event) => {
      const example = event.target.closest('[data-search-example], [data-query-suggest]');
      if (example) {
        applyQuery(example.dataset.searchExample || example.dataset.querySuggest);
        input.focus();
        return;
      }
    });
    renderExperience();
    if (!state.entrepreneurs.length) {
      window.setTimeout(() => {
        loadScriptOnce('entrepreneurs-data.js?v=20261223-34', 'ENTREPRENEURS')
          .then(() => {
            state.entrepreneurs = Array.isArray(window.ENTREPRENEURS) ? window.ENTREPRENEURS : [];
            state.entrepreneurMap = new Map(state.entrepreneurs.map((entry) => [entry.id, entry]));
            if (PAGE === 'search') renderExperience();
          })
          .catch(() => {});
      }, 180);
    }
  }

  function renderHome() {
    const app = document.getElementById('app');
    const months = window.MONTHLY_HOTSPOTS || [];
    const thisMonth = currentMonthKey();
    const activeMonth = months.find((month) => month.month === thisMonth) || months[0] || null;
    const activeItems = activeMonth?.items || [];
    const archiveMonth = months.find((month) => month.month !== activeMonth?.month) || null;
    const examData = window.SHENZHEN_EXAM_ESSAYS || [];
    const examSample = examData.find((exam) => exam.year === 2025) || examData[0] || null;
    const verifiedExamYears = examData.filter((exam) => exam.status === 'verified');
    const curatedPool = state.catalog.filter((item) =>
      item &&
      !item.generated &&
      item.type !== 'quote' &&
      !['monthly-hotspot', 'exam-essay'].includes(item.type)
    );
    const rankedFeaturedPool = [
      ...curatedPool.filter((item) => (item.categories || []).includes('featured')),
      ...curatedPool
    ];
    const usedFeaturedIds = new Set();
    const usedFeaturedTitles = new Set();
    const pickHomeFeature = (matcher) => {
      const matched = rankedFeaturedPool.find((item) =>
        !usedFeaturedIds.has(item.id) &&
        !usedFeaturedTitles.has(item.title) &&
        matcher(item)
      );
      if (!matched) return null;
      usedFeaturedIds.add(matched.id);
      usedFeaturedTitles.add(matched.title);
      return matched;
    };
    const hasCategory = (item, category) => (item.categories || []).includes(category);
    const homeFeaturedSlots = [
      {
        label: '人物',
        match: (item) => hasCategory(item, 'people') && hasCategory(item, 'ecommerce'),
        fallback: (item) => hasCategory(item, 'people')
      },
      {
        label: 'AI',
        match: (item) => hasCategory(item, 'ai'),
        fallback: (item) => hasCategory(item, 'ai')
      },
      {
        label: '科技',
        match: (item) => hasCategory(item, 'tech') && !hasCategory(item, 'ai'),
        fallback: (item) => hasCategory(item, 'tech')
      },
      {
        label: '时政',
        match: (item) => hasCategory(item, 'current') && !hasCategory(item, 'people') && !hasCategory(item, 'tech'),
        fallback: (item) => hasCategory(item, 'current')
      }
    ];
    const homeFeaturedCards = homeFeaturedSlots
      .map((slot) => {
        const item = pickHomeFeature(slot.match) || (slot.fallback ? pickHomeFeature(slot.fallback) : null);
        return item ? { item, label: slot.label } : null;
      })
      .filter(Boolean);
    const dateSeed = new Date().getDate();
    const dailyQuote = state.quotes[dateSeed % state.quotes.length];
    const dateLabel = new Intl.DateTimeFormat('zh-CN', {
      month: 'long',
      day: 'numeric',
      weekday: 'short'
    }).format(new Date());
    app.innerHTML = `
      <div class="home-stage-grid">
      <section class="home-editorial" aria-labelledby="homeEditorialTitle">
        <header class="home-editorial-head">
          <div class="home-editorial-title">
            <span>${escapeHTML(dateLabel)}</span>
            <h1 id="homeEditorialTitle">今日精选</h1>
          </div>
          <div class="home-editorial-tools">
            <a class="home-editorial-all" href="discover.html">全部内容 <b>→</b></a>
          </div>
        </header>

        <div class="home-editorial-quote daily-quote-card">
          <div>
            <span class="quote-label">今日一句</span>
            <blockquote>${escapeHTML(dailyQuote.quoteText)}</blockquote>
            <cite>—— ${escapeHTML(dailyQuote.author)} · ${escapeHTML(dailyQuote.source)}</cite>
          </div>
          <div class="quote-side-actions">
            ${favoriteButton(dailyQuote.id)}
            <button class="round-action" id="homeQuoteNext" type="button" title="换一句">↻</button>
          </div>
        </div>

        <div class="home-editorial-list-head">
          <span>今日阅读清单</span>
        </div>
        <div class="home-editorial-grid feature-grid">
          ${homeFeaturedCards.map(({ item, label }, index) => featureCard(item, label, index)).join('')}
        </div>
      </section>

      ${activeMonth ? `
        <section class="home-monthly-feature" aria-labelledby="homeMonthlyTitle">
          <div class="home-monthly-copy">
            <div class="home-monthly-eyebrow">
              <span>${escapeHTML(activeMonth.label)}</span>
            </div>
            <h1 id="homeMonthlyTitle">${escapeHTML(activeMonth.title)}</h1>
            <div class="home-monthly-actions">
              <a class="home-monthly-primary" href="monthly.html?month=${encodeURIComponent(activeMonth.month)}">
                进入本月热点库 <b>→</b>
              </a>
              ${archiveMonth ? `<a href="monthly.html?month=${encodeURIComponent(archiveMonth.month)}">翻阅往月素材</a>` : ''}
            </div>
          </div>
          <div class="home-monthly-preview" aria-label="本月热点预览">
            <div class="home-monthly-preview-head">
              <span>本期目录</span>
            </div>
            ${activeItems.slice(0, 4).map((item, index) => `
              <a href="monthly.html?month=${encodeURIComponent(activeMonth.month)}#${encodeURIComponent(item.id)}">
                <span>${String(index + 1).padStart(2, '0')}</span>
                <div>
                  <b>${escapeHTML(item.title.split('——')[0])}</b>
                  <small>${escapeHTML((item.themes || []).slice(0, 3).join(' · '))}</small>
                </div>
                <i>↗</i>
              </a>
            `).join('')}
          </div>
        </section>
      ` : ''}
      </div>

      <section class="home-exam-board">
        <header class="home-block-head">
          <h2>近 6 年真题精解</h2>
          <a href="shenzhen-exam.html">进入三加证书真题库 →</a>
        </header>
        <div class="home-exam-year-grid">
          ${verifiedExamYears.slice().sort((left, right) => right.year - left.year).slice(0, 6).map((exam) => `
            <a class="home-exam-year-card" href="shenzhen-exam.html?year=${exam.year}">
              <span>${exam.year}</span>
              <h3>${escapeHTML(exam.title.replace(/^\d{4}｜/, ''))}</h3>
              <b>原题 · 拆解 · 例段 · 范文 →</b>
            </a>
          `).join('')}
        </div>
      </section>

      <section class="home-block">
        <div class="home-block-head">
          <h2>核心学习模块</h2>
          <a href="search.html">全库搜索 →</a>
        </div>
        <div class="home-module-grid">
          ${[
            ['题', '作文题材库', 'essay-bank.html'],
            ['真', '三加证书真题', 'shenzhen-exam.html'],
            ['闻', '实时资讯与本周热榜', 'hotspots.html'],
            ['辞', '独立修辞库', 'rhetoric.html'],
            ['写', '写作工坊', 'writing.html'],
            ['企', '电商风云人物', 'entrepreneurs.html'],
            ['诗', '古诗词', 'poetry.html'],
            ['句', '优美词句', 'quotes.html']
          ].map(([icon, title, href], index) => `
            <a class="home-module-card" href="${href}">
              <span>${String(index + 1).padStart(2, '0')}</span>
              <i>${icon}</i>
              <div><h3>${title}</h3><b>进入 →</b></div>
            </a>
          `).join('')}
        </div>
      </section>

      <section class="home-block home-learning-path">
        <div class="home-block-head">
          <h2>中职生写作学习路径</h2>
          <a href="favorites.html">我的学习中心 →</a>
        </div>
        <div class="home-path-grid">
          ${[
            ['01', '审清真题', 'shenzhen-exam.html'],
            ['02', '选择素材', 'essay-bank.html'],
            ['03', '搭建结构', 'guide.html#guide-topic'],
            ['04', '阅读范文', 'writing.html'],
            ['05', '仿写例段', 'guide.html#guide-paragraph'],
            ['06', '完成成文', 'essay-bank.html']
          ].map(([index, title, href]) => `
            <a href="${href}" class="home-path-card">
              <span>${index}</span><h3>${title}</h3><b>开始 →</b>
            </a>
          `).join('')}
        </div>
      </section>
    `;

    document.getElementById('homeQuoteNext').addEventListener('click', () => {
      state.quoteIndex = (state.quoteIndex + 1) % state.quotes.length;
      navigatePage(`quotes.html?index=${state.quoteIndex}`);
    });
    document.querySelector('.daily-quote-card blockquote').addEventListener('click', () => {
      navigatePage('quotes.html');
    });
  }

  function materialCard(item) {
    const split = splitCardTitle(item);
    const enrichment = buildDetailEnrichment(item);
    const authoredExample = (item.sections || [])
      .find((section) => /可直接使用的例段|例段/.test(section.heading || ''))?.text;
    const example = item.type === 'rhetoric-tool'
      ? item.model
      : item.type === 'generated'
        ? `${item.sections?.[0]?.text || ''} ${item.sections?.[1]?.text || ''}`.trim()
        : authoredExample || enrichment.examples[1]?.text || item.model || item.summary;
    const guide = instructionFor(item);
    const why = item.type === 'rhetoric-tool'
      ? `${item.themeWord || item.title}：${item.subtitle || ''}`
      : item.type === 'person-period'
        ? item.subtitle || '人物时期档案'
        : (item.generated ? '把材料转成可仿写的例段、结构与训练题' : '读事实、抓选择、练迁移与思辨');
    return `
      <article class="material-card tone-${cardTone(item)} card-type-${escapeHTML(item.type || 'material')} ${item.generated ? 'is-generated' : 'is-curated'} ${isSupportCard(item) ? 'is-support-card' : ''}" data-open="${escapeHTML(item.id)}">
        ${coverArt(item)}
        ${readLaterButton(item.id, 'card-read-later-top')}
        <span class="card-cover-label">${escapeHTML(why)}</span>
        <div class="material-card-body">
          <div class="card-kicker-row">
            <span class="card-kicker">${escapeHTML(split.prefix)}</span>
            <span class="card-category">${escapeHTML(categoryLabel((item.categories || [])[0]))}</span>
          </div>
          <h3>${escapeHTML(split.title)}</h3>
          <p class="card-summary">${escapeHTML(item.summary)}</p>
          <details class="card-inside-details" data-no-open>
            <summary><span>展开例段与写法</span><b>直接例段＋怎么用</b></summary>
            <div class="card-inside-content">
              <div class="card-direct-example">
                <b>直接例段</b>
                <p>${escapeHTML(shortenText(example, 240))}</p>
              </div>
              <div class="card-guidance">
                <b>怎么用</b>
                <span>${escapeHTML(guide)}</span>
              </div>
            </div>
          </details>
          <div class="material-meta card-action-row">
            <span>${item.readTime || 4} 分钟</span>
            <span>点击进入完整详情 →</span>
          </div>
        </div>
      </article>
    `;
  }

  function isSupportCard(item) {
    return item.type === 'generated' || (item.type === 'quote' && item.generated);
  }

  function dedupeBySearchTitle(items) {
    const seen = new Set();
    return items.filter((item) => {
      const displayTitle = item.type === 'quote' ? item.quoteText : item.title;
      const title = normalizeSearch(
        String(displayTitle || item.title || item.quoteText || '')
          .replace(/（进阶\s*\d+）/g, '')
          .replace(/专项训练/g, '')
      );
      if (!title || seen.has(title)) return false;
      seen.add(title);
      return true;
    });
  }

  function supportSeedKey(item) {
    if (item.type === 'generated') {
      const seed = (item.related || []).find((id) => !String(id).startsWith('generated-'));
      if (seed) return seed;
      const base = String(item.title || '').split('｜').slice(1).join('｜');
      return normalizeSearch(base.replace(/（进阶\s*\d+）/g, ''));
    }
    if (item.type === 'quote') return `quote:${normalizeSearch(item.quoteText)}`;
    return normalizeSearch(item.title);
  }

  function limitSupportCards(items, limitPerSeed = 6) {
    const counts = new Map();
    return dedupeBySearchTitle(items).filter((item) => {
      const key = supportSeedKey(item);
      const count = (counts.get(key) || 0) + 1;
      counts.set(key, count);
      return count <= limitPerSeed;
    });
  }

  function resultTypeLabel(item) {
    return {
      person: '人物档案',
      'person-period': '时期档案',
      'company-profile': '企业档案',
      'tech-profile': '科技人物',
      'tech-topic': '科技专题',
      'tech-ai': 'AI 专题',
      'monthly-hotspot': '月度热点',
      'rhetoric-tool': '修辞工具',
      'model-essay': '完整例文',
      'exam-essay': '作文真题',
      'essay-bank': '作文题材库',
      newsletter: '通讯简报',
      hotspot: '时政专题',
      topic: '专题资料',
      quote: '句子素材'
    }[item.type] || (item.generated ? '例段训练' : '学习资料');
  }

  function compactExample(item) {
    if (item.type === 'quote') return item.quoteText || item.summary || '';
    const authored = (item.sections || [])
      .find((section) => /直接使用的例段|例段|完整例文|范文/.test(section.heading || ''))?.text;
    return authored || item.model || (item.sections || [])[1]?.text || item.summary || '';
  }

  function compactResultCard(item, index = 0) {
    const split = splitCardTitle(item);
    const title = item.type === 'quote'
      ? item.quoteText
      : item.type === 'exam-essay'
        ? item.title.replace('｜', ' · ')
        : split.title;
    const meta = item.subtitle || item.modelFrom || categoryLabel((item.categories || [])[0]);
    const example = compactExample(item);
    const action = item.type === 'exam-essay'
      ? `data-href="shenzhen-exam.html?year=${encodeURIComponent(item.examYear)}"`
      : `data-open="${escapeHTML(item.id)}"`;
    return `
      <article class="explore-result-card tone-${cardTone(item)} card-type-${escapeHTML(item.type || 'material')}" ${action}>
        <div class="explore-result-art" style="${coverVars(item.cover)}">
          <img src="${illustrationFor(item)}" alt="" loading="lazy" decoding="async">
          <span>${escapeHTML(item.cover?.glyph || '文')}</span>
        </div>
        <div class="explore-result-copy">
          <div class="explore-result-meta">
            <span>${escapeHTML(resultTypeLabel(item))}</span>
            <small>${escapeHTML(meta)}</small>
          </div>
          <h3>${escapeHTML(title)}</h3>
          <p>${escapeHTML(item.summary || item.subtitle || '')}</p>
          <div class="explore-result-example"><b>直接例段</b><span>${escapeHTML(shortenText(example, 230))}</span></div>
        </div>
        <div class="explore-result-side">
          <span class="explore-result-index">${String(index + 1).padStart(2, '0')}</span>
          ${readLaterButton(item.id)}
          <span class="explore-open">打开 →</span>
        </div>
      </article>
    `;
  }

  function compactEssayBankResult(item, index = 0) {
    const category = essayBankCategory(item.categoryId);
    const favoriteId = essayBankFavoriteId(item.id);
    return `
      <article class="explore-result-card tone-sand card-type-essay-bank" data-href="essay-bank-detail.html?id=${encodeURIComponent(item.id)}">
        <div class="explore-result-art" style="--cover-accent:${category?.accent || '#4f5e68'};--cover-soft:${category?.soft || '#eef1f3'}">
          <img src="${category?.id === 'family' || category?.id === 'friendship' ? 'assets/people.svg' : category?.id === 'innovation' || category?.id === 'ai' ? 'assets/ai.svg' : 'assets/writing.svg'}" alt="" loading="lazy" decoding="async">
          <span>${escapeHTML(category?.glyph || '题')}</span>
        </div>
        <div class="explore-result-copy">
          <div class="explore-result-meta"><span>作文题材库</span><small>${escapeHTML(`${item.categoryLabel} · ${item.angleLabel} · ${item.styleLabel}`)}</small></div>
          <h3>${escapeHTML(item.shortTitle)}</h3>
          <p>${escapeHTML(item.brief)}</p>
          <div class="explore-result-example"><b>配套内容</b><span>原创材料、审题提纲、800 字以上范文与迁移提醒</span></div>
        </div>
        <div class="explore-result-side">
          <span class="explore-result-index">${String(index + 1).padStart(2, '0')}</span>
          ${readLaterButton(favoriteId)}
          <span class="explore-open">打开 →</span>
        </div>
      </article>
    `;
  }

  function compactEntrepreneurResult(entrepreneur, index = 0) {
    const profile = entrepreneurProfile(entrepreneur);
    const favoriteId = `entrepreneur-${entrepreneur.id}`;
    return `
      <article class="explore-result-card tone-sand" data-href="entrepreneur.html?id=${encodeURIComponent(entrepreneur.id)}">
        <div class="explore-result-art" style="--cover-accent:#17191b;--cover-soft:#eef0f1">
          <img src="${entrepreneurIllustration(entrepreneur)}" alt="" loading="lazy" decoding="async">
          <span>企</span>
        </div>
        <div class="explore-result-copy">
          <div class="explore-result-meta"><span>企业家档案</span><small>${escapeHTML(`${entrepreneur.field || '综合经营'} · ${entrepreneur.country || '公开资料'}`)}</small></div>
          <h3>${escapeHTML(entrepreneur.name)}</h3>
          <p>${escapeHTML(profile.thesis)}</p>
          <div class="explore-result-example"><b>例段</b><span>${escapeHTML(shortenText(profile.analyze, 230))}</span></div>
        </div>
        <div class="explore-result-side">
          <span class="explore-result-index">${String(index + 1).padStart(2, '0')}</span>
          ${readLaterButton(favoriteId)}
          <span class="explore-open">打开 →</span>
        </div>
      </article>
    `;
  }

  const DISCOVER_CHANNELS = {
    all: { kicker: 'LEARNING LIBRARY', title: '发现', description: '按清晰的主题频道查找人物、案例、修辞、真题与完整例文。' },
    writing: { kicker: 'WRITING', title: '范文与写作', description: '聚焦议论文、记叙文、时评、例段与可直接仿写的写作方法。' },
    people: { kicker: 'PEOPLE', title: '人物与故事', description: '从人物处境、关键选择与实际行动中提炼可用于作文的论证材料。' },
    tech: { kicker: 'TECHNOLOGY', title: '科技与公司', description: '查看科技企业、产业路径、研发体系及其社会责任与风险边界。' },
    ai: { kicker: 'ARTIFICIAL INTELLIGENCE', title: '人工智能与未来', description: '比较国内外 AI 人物、模型产品、技术路线与治理议题。' },
    ecommerce: { kicker: 'ECOMMERCE', title: '电商与品牌', description: '围绕消费者、平台规则、供应链、品牌表达与商业伦理组织材料。' },
    current: { kicker: 'CURRENT AFFAIRS', title: '时事与公共议题', description: '从公开事实出发，理解政策、科技、消费与社会治理之间的关系。' },
    classics: { kicker: 'CLASSICS', title: '古典诗学与文脉', description: '阅读诗话、文论与原典，把古典判断转化为现代写作方法。' },
    quotes: { kicker: 'QUOTES', title: '优美句子与摘抄', description: '按主题查找原句、出处、适用方向与可以直接使用的例段。' },
    rhetoric: { kicker: 'RHETORIC', title: '修辞与表达', description: '从定义、例句、解释与使用边界出发，理解修辞怎样改变表达效果。' },
    exam: { kicker: 'EXAM ARCHIVE', title: '深圳3+证书作文真题', description: '集中查看近六年作文真题、材料拆解、写作方向、例段与完整例文。' }
  };

  function renderDiscover() {
    const app = document.getElementById('app');
    const params = new URLSearchParams(location.search);
    state.discoverQuery = params.get('q') || '';
    state.discoverCategory = params.get('cat') || 'all';
    state.visibleCount = 24;
    const categoryIds = ['writing', 'people', 'tech', 'ai', 'ecommerce', 'current', 'classics', 'quotes', 'rhetoric'];
    if (state.catalog.some((item) => item.type === 'exam-essay')) categoryIds.push('exam');
    const categories = [
      { id: 'all', label: '全部' },
      ...categoryIds.map((id) => ({ id, label: categoryLabel(id) }))
    ];
    const requestedQuery = state.discoverQuery.trim();
    const activeChannel = requestedQuery
      ? {
          kicker: 'TOPIC COLLECTION',
          title: `“${requestedQuery}”专题`,
          description: '围绕当前关键词汇总主资料、例段、真题与延伸阅读，结果直接展开。'
        }
      : (DISCOVER_CHANNELS[state.discoverCategory] || DISCOVER_CHANNELS.all);
    document.body.dataset.channel = requestedQuery ? 'topic' : state.discoverCategory;

    app.innerHTML = `
      <section class="explore-masthead">
        <div class="explore-title-block">
          <span id="discoverKicker">${escapeHTML(activeChannel.kicker)}</span>
          <h1 id="discoverTitle">${escapeHTML(activeChannel.title)}</h1>
          <p id="discoverDescription">${escapeHTML(activeChannel.description)}</p>
        </div>
        <div class="explore-overview">
          <div><b id="discoverTotal">—</b><span>当前资料</span></div>
          <div><b>${categories.length - 1}</b><span>主题频道</span></div>
        </div>
      </section>
      <nav class="explore-channel-grid" id="discoverCategoryTabs" aria-label="资料频道">
        ${categories.map((cat, index) => `
          <button class="explore-channel ${cat.id === state.discoverCategory ? 'active' : ''}" type="button" data-discover-cat="${cat.id}">
            <small>${String(index + 1).padStart(2, '0')}</small>
            <b>${escapeHTML(cat.label)}</b>
            <span>进入频道 →</span>
          </button>
        `).join('')}
      </nav>
      <div class="explore-list-head">
        <div><span>CONTENT LIST</span><h2 id="discoverListTitle">${escapeHTML(activeChannel.title)}</h2></div>
        <b id="discoverCount">正在整理资料…</b>
      </div>
      <section class="explore-list" id="discoverGrid"></section>
      <div class="load-row"><button class="soft-btn" id="discoverMore" type="button">加载更多</button></div>
    `;

    const renderGrid = () => {
      let items = state.catalog;
      if (state.discoverCategory !== 'all') {
        items = items.filter((item) => (item.categories || []).includes(state.discoverCategory));
      }
      const query = state.discoverQuery.trim();
      if (query) {
        items = items
          .map((item) => ({ item, score: contentMatchScore(item, query) }))
          .filter((entry) => entry.score > 0)
          .sort((a, b) => b.score - a.score)
          .map((entry) => entry.item);
      }
      const allItems = dedupeBySearchTitle(items);
      const shownItems = query ? allItems : allItems.slice(0, state.visibleCount);
      const activeLabel = state.discoverCategory === 'all'
        ? '全部资料'
        : categoryLabel(state.discoverCategory);
      document.getElementById('discoverCount').textContent = query
        ? `“${query}” · ${allItems.length} 条结果`
        : `${activeLabel} · ${allItems.length} 条`;
      document.getElementById('discoverTotal').textContent = String(allItems.length);
      document.getElementById('discoverListTitle').textContent = activeLabel;
      document.getElementById('discoverGrid').innerHTML = shownItems.length
        ? shownItems.map(compactResultCard).join('')
        : '<div class="empty-box"><i>空</i><h3>没有找到相关资料</h3><p>可使用顶部搜索，或切换分类查看。</p></div>';
      document.getElementById('discoverMore').hidden = Boolean(query) || allItems.length <= state.visibleCount;
      document.querySelectorAll('[data-discover-cat]').forEach((button) => {
        button.classList.toggle('active', button.dataset.discoverCat === state.discoverCategory);
      });
      updateFavoriteButtons();
    };

    document.getElementById('discoverCategoryTabs').addEventListener('click', (event) => {
      const button = event.target.closest('[data-discover-cat]');
      if (!button) return;
      state.discoverCategory = button.dataset.discoverCat;
      state.visibleCount = 24;
      const channel = DISCOVER_CHANNELS[state.discoverCategory] || DISCOVER_CHANNELS.all;
      document.body.dataset.channel = state.discoverQuery ? 'topic' : state.discoverCategory;
      document.getElementById('discoverKicker').textContent = channel.kicker;
      document.getElementById('discoverTitle').textContent = channel.title;
      document.getElementById('discoverDescription').textContent = channel.description;
      const next = new URLSearchParams();
      if (state.discoverQuery) next.set('q', state.discoverQuery);
      if (state.discoverCategory !== 'all') next.set('cat', state.discoverCategory);
      history.replaceState({ page: 'discover' }, '', `discover.html${next.toString() ? `?${next}` : ''}`);
      renderGrid();
    });
    document.getElementById('discoverMore').addEventListener('click', () => {
      state.visibleCount += 24;
      renderGrid();
    });
    renderGrid();
  }

  function personCard(item) {
    return `
      <article class="person-card" data-open="${escapeHTML(item.id)}">
        <div class="portrait" style="--portrait-accent:${item.cover.accent};--portrait-soft:${item.cover.soft}">
          <img class="portrait-img" src="${illustrationFor(item)}" alt="" loading="lazy" decoding="async">
          <span class="portrait-glyph">${escapeHTML(item.cover.glyph)}</span>
        </div>
        <div class="person-info">
          <span class="person-role">${escapeHTML(item.subtitle)}</span>
          <h3>${escapeHTML(item.title.split('：')[0])}</h3>
          <p>${escapeHTML(item.summary)}</p>
        </div>
        ${favoriteButton(item.id)}
      </article>
    `;
  }

  function renderPeople() {
    const app = document.getElementById('app');
    const people = state.catalog.filter(
      (item) =>
        item.type === 'person' ||
        item.type === 'newsletter' ||
        item.generatedFor === 'people'
    );
    app.innerHTML = `
      <section class="people-hero">
        <div>
          <h1>人物不是标签，<br>是关键时刻的选择。</h1>
          <p>聚焦电商企业家与 AI 人物，同时提供可直接模仿的人物通讯、素材卡与写作切口。</p>
        </div>
        <div class="people-hero-badge">${people.length} 位<br>人物档案</div>
      </section>
      <div class="section-head">
        <div><h2>人物资料库</h2><p>按领域筛选，点击进入独立人物页面</p></div>
      </div>
      <div class="pill-row" id="peopleFilters">
        <button class="pill active" type="button" data-people-filter="all">全部人物</button>
        <button class="pill" type="button" data-people-filter="entrepreneur">电商企业家</button>
        <button class="pill" type="button" data-people-filter="ai">AI 人物</button>
        <button class="pill" type="button" data-people-filter="newsletter">人物通讯简报</button>
      </div>
      <div class="section-head">
        <div><h2 id="peopleCount">全部人物</h2><p>人物事迹、写作角度与事实边界一并呈现</p></div>
      </div>
      <section class="people-grid" id="peopleGrid"></section>
    `;

    const renderPeopleGrid = () => {
      let items = [];
      if (state.peopleFilter === 'newsletter') {
        items = state.catalog.filter((item) => item.type === 'newsletter');
      } else {
        items = people.filter((item) => {
          if (state.peopleFilter === 'all') return true;
          if (state.peopleFilter === 'ai') return (item.categories || []).includes('ai');
          return (item.categories || []).includes('ecommerce') && !(item.categories || []).includes('ai');
        });
      }
      document.getElementById('peopleCount').textContent = {
        all: `全部人物 · ${items.length}`,
        entrepreneur: `电商企业家 · ${items.length}`,
        ai: `AI 人物 · ${items.length}`,
        newsletter: `人物通讯简报 · ${items.length}`
      }[state.peopleFilter];
      document.getElementById('peopleGrid').innerHTML = items.map((item) => (
        item.type === 'newsletter' ? materialCard(item) : personCard(item)
      )).join('');
    };
    document.getElementById('peopleFilters').addEventListener('click', (event) => {
      const button = event.target.closest('[data-people-filter]');
      if (!button) return;
      state.peopleFilter = button.dataset.peopleFilter;
      document.querySelectorAll('[data-people-filter]').forEach((node) => {
        node.classList.toggle('active', node === button);
      });
      renderPeopleGrid();
    });
    renderPeopleGrid();
  }

  function modelEssayCard(essay, index) {
    const itemId = `essay-${essay.id}`;
    const item = state.catalogMap.get(itemId) || {};
    return `
      <article class="model-essay-card tone-${cardTone(item)}" data-open="${escapeHTML(itemId)}">
        <header>
          <div>
            <span>${escapeHTML(essay.type)} · 完整例文 ${String(index + 1).padStart(2, '0')}</span>
            <h3>${escapeHTML(essay.title)}</h3>
          </div>
          ${readLaterButton(itemId, 'model-essay-read-later-top')}
        </header>
        <div class="model-essay-prompt"><b>对应作文题</b><p>${escapeHTML(essay.prompt)}</p></div>
        <div class="model-essay-full">
          ${essay.paragraphs.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}
        </div>
        <footer>
          <div class="model-essay-themes">${(essay.themes || []).map((theme) => `<span>${escapeHTML(theme)}</span>`).join('')}</div>
          ${readLaterButton(itemId)}
        </footer>
      </article>
    `;
  }

  function renderWriting() {
    const app = document.getElementById('app');
    const guides = state.catalog.filter(
      (item) =>
        (item.categories || []).includes('writing') &&
        !['model-essay', 'rhetoric-tool'].includes(item.type)
    );
    const essays = window.EXAMPLE_ESSAYS || [];
    const shownGuides = guides.slice(0, state.writingVisible || 12);
    app.innerHTML = `
      <section class="writing-hero">
        <span>WRITING STUDIO · 语文写作工坊</span>
        <h1>先看清结构，<br>再写出自己的句子。</h1>
        <p>人物通讯、AI 时评、直播脚本、议论文结尾、商品文案与一材多用，全部配有公式、示例和练习。</p>
      </section>
      <section class="writing-steps">
        <div class="writing-step"><b>读</b><small>抓住材料</small></div>
        <div class="writing-step"><b>辨</b><small>明确问题</small></div>
        <div class="writing-step"><b>搭</b><small>组织结构</small></div>
        <div class="writing-step"><b>改</b><small>核实语言</small></div>
      </section>
      <div class="section-head">
        <div><h2>完整例文：直接阅读与仿写</h2><p>${essays.length} 篇完整正文，覆盖议论文、记叙文与时评；每篇都附对应作文题与适用主题</p></div>
      </div>
      <section class="model-essay-grid">
        ${essays.map(modelEssayCard).join('')}
      </section>
      <div class="section-head">
        <div><h2>写作方法与范文素材</h2><p>${guides.length} 套可直接用于课堂、改写与自主练习的写作支架</p></div>
      </div>
      <section class="guide-grid">
        ${shownGuides.map((item) => `
          <article class="guide-card" data-open="${escapeHTML(item.id)}">
            <div class="guide-icon" style="--guide-accent:${item.cover.accent};--guide-soft:${item.cover.soft}">${escapeHTML(item.cover.glyph)}</div>
            <h3>${escapeHTML(item.title)}</h3>
            <p>${escapeHTML(item.summary)}</p>
            <div class="guide-card-foot">
              <span>${escapeHTML(item.subtitle)}</span>
              <div class="guide-card-actions">
                <span>进入模板 →</span>
                ${readLaterButton(item.id)}
              </div>
            </div>
          </article>
        `).join('')}
      </section>
      <div class="load-row">
        <button class="soft-btn" id="writingMore" type="button" ${guides.length <= shownGuides.length ? 'hidden' : ''}>
          加载更多写作素材（剩余 ${Math.max(0, guides.length - shownGuides.length)} 条）
        </button>
      </div>
    `;
    document.getElementById('writingMore')?.addEventListener('click', () => {
      state.writingVisible = (state.writingVisible || 12) + 12;
      renderWriting();
    });
  }

  function rhetoricCard(tool, index) {
    const itemId = `rhetoric-guide-${tool.id}`;
    const item = state.catalogMap.get(itemId) || {};
    return `
      <article class="rhetoric-card tone-${cardTone(item)}" data-open="${escapeHTML(itemId)}">
        <div class="rhetoric-card-head">
          <span class="rhetoric-index">${String(index + 1).padStart(2, '0')}</span>
          <div>
            <small>${escapeHTML(tool.group)} · ${escapeHTML(tool.cue)}</small>
            <h3>${escapeHTML(tool.name)}</h3>
          </div>
          ${readLaterButton(itemId, 'rhetoric-read-later-top')}
        </div>
        <div class="rhetoric-definition">
          <b>定义与作用</b>
          <p>${escapeHTML(tool.definition)}${escapeHTML(tool.effect)}</p>
        </div>
        <div class="rhetoric-example">
          <b>典型例句</b>
          <blockquote>${escapeHTML(tool.example)}</blockquote>
          <cite>—— ${escapeHTML(tool.source)}</cite>
          <p>${escapeHTML(tool.analysis)}</p>
        </div>
        <div class="rhetoric-model">
          <b>直接例段</b>
          <p>${escapeHTML(tool.paragraph)}</p>
        </div>
        <div class="rhetoric-boundary">
          <b>使用边界</b>
          <span>${escapeHTML(tool.caution)}</span>
        </div>
        <div class="rhetoric-card-foot">
          <span>点击卡片进入完整讲解与仿写题 →</span>
          ${readLaterButton(itemId)}
        </div>
      </article>
    `;
  }

  function renderRhetoric() {
    const app = document.getElementById('app');
    const bank = window.RHETORIC_BANK || [];
    const params = new URLSearchParams(location.search);
    state.rhetoricQuery = params.get('q') || '';
    state.rhetoricGroup = params.get('group') || '全部';
    state.rhetoricVisible = 12;
    const groups = ['全部', ...new Set(bank.map((tool) => tool.group))];
    document.title = '独立修辞库｜定义、例句、解释与直接例段';
    app.innerHTML = `
      <section class="rhetoric-hero">
        <div>
          <span class="hero-kicker">RHETORIC LIBRARY · 独立修辞库</span>
          <h1>独立修辞库</h1>
          <p>${bank.length} 种修辞 · 定义、例句、解释与例段</p>
          <div class="rhetoric-hero-actions">
            <a href="discover.html?cat=rhetoric">在总检索中查看 →</a>
            <a href="writing.html">进入作文例段库 →</a>
          </div>
        </div>
        <div class="rhetoric-hero-stats">
          <strong>${bank.length}</strong><span>种修辞</span>
          <strong>${groups.length - 1}</strong><span>个表达类别</span>
        </div>
      </section>
      <div class="rhetoric-groups" id="rhetoricGroups">
        ${groups.map((group) => `<button class="${group === state.rhetoricGroup ? 'active' : ''}" type="button" data-rhetoric-group="${escapeHTML(group)}">${escapeHTML(group)}</button>`).join('')}
      </div>
      <div class="section-head">
        <div><h2 id="rhetoricCount">全部修辞</h2></div>
      </div>
      <section class="rhetoric-grid" id="rhetoricGrid"></section>
      <div class="load-row"><button class="soft-btn" id="rhetoricMore" type="button">加载更多修辞</button></div>
    `;

    const renderGrid = () => {
      let tools = bank.filter((tool) => state.rhetoricGroup === '全部' || tool.group === state.rhetoricGroup);
      const shown = tools.slice(0, state.rhetoricVisible);
      document.getElementById('rhetoricCount').textContent = `${state.rhetoricGroup} · ${tools.length} 种修辞`;
      document.getElementById('rhetoricGrid').innerHTML = shown.length
        ? shown.map((tool) => rhetoricCard(tool, bank.indexOf(tool))).join('')
        : '<div class="empty-box" style="grid-column:1/-1"><i>空</i><h3>没有找到相关修辞</h3><p>试试“比喻、排比、通感、反问、借代、双关、象征”等词。</p></div>';
      document.getElementById('rhetoricMore').hidden = tools.length <= state.rhetoricVisible;
      document.querySelectorAll('[data-rhetoric-group]').forEach((button) => {
        button.classList.toggle('active', button.dataset.rhetoricGroup === state.rhetoricGroup);
      });
    };

    document.getElementById('rhetoricGroups').addEventListener('click', (event) => {
      const button = event.target.closest('[data-rhetoric-group]');
      if (!button) return;
      state.rhetoricGroup = button.dataset.rhetoricGroup;
      state.rhetoricVisible = 12;
      renderGrid();
    });
    document.getElementById('rhetoricMore').addEventListener('click', () => {
      state.rhetoricVisible += 8;
      renderGrid();
    });
    renderGrid();
  }

  function quoteCard(item) {
    return `
      <article class="quote-card tone-${cardTone(item)}" data-open="${escapeHTML(item.id)}">
        ${readLaterButton(item.id, 'quote-read-later-top')}
        <blockquote>${escapeHTML(item.quoteText)}</blockquote>
        <cite>—— ${escapeHTML(item.author)} · ${escapeHTML(item.source)}</cite>
        <div class="quote-model-block">
          <b>直接例段</b>
          <p>${escapeHTML(quoteExampleText(item))}</p>
        </div>
        <div class="quote-tags">${(item.tags || []).slice(0, 3).map((tag) => `<span class="quote-tag">${escapeHTML(tag)}</span>`).join('')}</div>
        ${readLaterButton(item.id)}
      </article>
    `;
  }

  function quoteExampleText(item) {
    const theme = (item.tags || [])[0] || '成长';
    const meanings = {
      成长: '成长不是突然变得无所不能，而是在一次次失败中学会承担、修正与重新出发。',
      责任: '责任不是站在远处表达态度，而是在与自己有关的利益面前，仍愿意做应当做的事。',
      创新: '创新不只是一时的新鲜想法，它更需要长期训练、质疑常识和反复验证。',
      选择: '选择的价值不在于看上去最安全，而在于我们能否看清代价并愿意承担结果。',
      合作: '合作不是把任务平均分完，而是让不同能力在共同目标下彼此补位。',
      时间: '时间不会替任何人完成改变，它只会把持续行动与轻易放弃的结果慢慢拉开。',
      真实: '真实并不等于把一切原样倾倒，而是在复杂信息中保留事实、承认未知并拒绝自欺。',
      技术: '技术可以放大效率，也必须接受人的价值、公共责任与风险边界的检验。',
      文化: '文化传承不是复制旧物，而是理解其中的精神，再让它在当代生活中重新生长。',
      学习: '学习不是把答案搬进记忆，而是学会提出问题、寻找证据并修正自己的判断。'
    };
    const meaning = meanings[theme] || '一个主题真正的力量，不在于口号有多响，而在于它能否进入具体判断和长期行动。';
    return `${meaning}${item.author}${item.source}中写道：“${item.quoteText}”这句话提醒我们，把目光从表面的态度移向具体的方法与责任；当理解落到行动，句子才真正成为自己的表达。`;
  }

  function renderQuotes() {
    const app = document.getElementById('app');
    const params = new URLSearchParams(location.search);
    const requested = Number(params.get('index'));
    if (Number.isFinite(requested) && requested >= 0) {
      state.quoteIndex = requested % state.quotes.length;
    } else {
      state.quoteIndex = new Date().getDate() % state.quotes.length;
    }

    app.innerHTML = `
      <header class="people-hero quote-bank-hero">
        <div><h1>优美词句</h1></div>
        <div class="people-hero-badge">${state.quotes.length} 条<br>词句摘抄</div>
      </header>
      <section class="quote-intro-card">
        <div><b>01 读原句</b><span>先圈出反复出现的关键词与意象</span></div>
        <div><b>02 看例段</b><span>直接学习这句话怎样进入完整论证</span></div>
        <div><b>03 换材料</b><span>保留句式骨架，替换成自己的观察</span></div>
      </section>
      <section class="quote-hero-card" id="quoteHero"></section>
      <div class="section-head">
        <div><h2>例段化优美句子</h2><p>每张卡片直接给出原句、使用方向和可仿写例段</p></div>
      </div>
      <section class="quote-grid" id="quoteGrid"></section>
    `;
    renderQuoteHero();
    document.getElementById('quoteGrid').innerHTML = state.quotes.map(quoteCard).join('');
    bindOpenClicks();
  }

  function renderQuoteHero() {
    const quote = state.quotes[state.quoteIndex % state.quotes.length];
    const relatedQuotes = Array.from({ length: 4 }, (_, offset) => {
      const index = (state.quoteIndex + offset + 1) % state.quotes.length;
      return { quote: state.quotes[index], index };
    });
    document.getElementById('quoteHero').innerHTML = `
      <div class="quote-hero-layout">
        <div class="quote-hero-main">
          <div class="quote-mark">“</div>
          <blockquote>${escapeHTML(quote.quoteText)}</blockquote>
          <cite>—— ${escapeHTML(quote.author)} · ${escapeHTML(quote.source)}</cite>
          <div class="quote-use">适用方向：${escapeHTML(quote.use)}</div>
          <div class="quote-hero-actions">
            <button class="soft-btn" id="nextQuoteBtn" type="button">换一则摘抄 ↻</button>
            <div style="display:flex;gap:7px">
              <button class="soft-btn" id="copyQuoteBtn" type="button">复制句子</button>
              ${readLaterButton(quote.id)}
            </div>
          </div>
        </div>
        <aside class="quote-hero-side">
          <div class="quote-hero-model"><b>直接例段</b><p>${escapeHTML(shortenText(quoteExampleText(quote), 130))}</p></div>
          <div class="quote-mini-head"><b>接着读</b><span>点击切换下一则</span></div>
          <div class="quote-mini-list">
            ${relatedQuotes.map(({ quote: item, index }) => `
              <button class="quote-mini-card" type="button" data-quote-jump="${index}">
                <small>${escapeHTML((item.tags || [])[0] || '摘抄')}</small>
                <span>${escapeHTML(shortenText(item.quoteText, 40))}</span>
              </button>
            `).join('')}
          </div>
        </aside>
      </div>
    `;
    document.getElementById('nextQuoteBtn')?.addEventListener('click', () => {
      state.quoteIndex = (state.quoteIndex + 1) % state.quotes.length;
      renderQuoteHero();
      updateFavoriteButtons();
    });
    document.getElementById('copyQuoteBtn')?.addEventListener('click', async () => {
      const text = `${quote.quoteText}——${quote.author}《${quote.source.replace(/[《》]/g, '')}》`;
      try {
        await navigator.clipboard.writeText(text);
        showToast('句子已复制');
      } catch {
        showToast('复制失败，请手动选择文本');
      }
    });
    document.querySelectorAll('[data-quote-jump]').forEach((button) => {
      button.addEventListener('click', () => {
        state.quoteIndex = Number(button.dataset.quoteJump) % state.quotes.length;
        renderQuoteHero();
        updateFavoriteButtons();
      });
    });
  }

  function favoriteExample(item) {
    if (item.type === 'quote') return quoteExampleText(item);
    if (item.type === 'rhetoric-tool') return item.model || item.summary;
    if (item.type === 'essay-bank') {
      return window.ESSAY_BANK?.build(item.essayBankId)?.paragraphs?.[0] || item.summary;
    }
    return buildDetailEnrichment(item).examples[1]?.text || item.summary;
  }

  function renderFavorites() {
    const app = document.getElementById('app');
    const resolveEntry = (entry) => {
      const catalogItem = state.catalogMap.get(entry.id);
      if (catalogItem) {
        return {
          ...entry,
          item: catalogItem,
          href: catalogItem.type === 'exam-essay'
            ? `shenzhen-exam.html?year=${encodeURIComponent(catalogItem.examYear)}`
            : `detail.html?id=${encodeURIComponent(catalogItem.id)}`
        };
      }
      if (entry.id.startsWith('entrepreneur-')) {
        const entrepreneur = state.entrepreneurMap.get(entry.id.slice('entrepreneur-'.length));
        if (entrepreneur) {
          return {
            ...entry,
            href: `entrepreneur.html?id=${encodeURIComponent(entrepreneur.id)}`,
            item: {
              id: entry.id,
              type: 'entrepreneur',
              title: entrepreneur.name,
              summary: `${entrepreneur.field || '企业家'} · ${entrepreneur.country || '公开资料'}`,
              categories: ['people'],
              cover: { glyph: '企', accent: '#252a2e', soft: '#eef0f1' }
            }
          };
        }
      }
      if (entry.id.startsWith('essay-bank:')) {
        const bankItem = window.ESSAY_BANK?.get(entry.id.slice('essay-bank:'.length));
        if (bankItem) {
          const category = essayBankCategory(bankItem.categoryId);
          return {
            ...entry,
            href: `essay-bank-detail.html?id=${encodeURIComponent(bankItem.id)}`,
            item: {
              id: entry.id,
              essayBankId: bankItem.id,
              type: 'essay-bank',
              title: bankItem.shortTitle,
              summary: bankItem.brief,
              categories: ['writing'],
              cover: {
                glyph: category?.glyph || '题',
                accent: category?.accent || '#4f5e68',
                soft: category?.soft || '#eef1f3'
              }
            }
          };
        }
      }
      return null;
    };
    const resolved = state.favorites
      .map((entry) => {
        const resolvedEntry = resolveEntry(entry);
        return resolvedEntry
          ? { ...resolvedEntry, kind: entry.kind || 'read_later' }
          : null;
      })
      .filter(Boolean);
    const tabs = [
      { id: 'read_later', label: '稍后再读', icon: '⏱' },
      { id: 'collection', label: '个人收藏', icon: '◆' },
      { id: 'recent', label: '最近阅读', icon: '◷' }
    ];
    const counts = new Map(tabs.map((tab) => [tab.id, resolved.filter((entry) => entry.kind === tab.id).length]));
    if (!tabs.some((tab) => tab.id === state.myTab)) state.myTab = 'read_later';
    const activeEntries = resolved.filter((entry) => entry.kind === state.myTab);
    const activeTab = tabs.find((tab) => tab.id === state.myTab);
    app.innerHTML = `
      <section class="my-center-head">
        <div class="my-identity">
          <span class="my-avatar">${escapeHTML((state.account || '学').slice(-2))}</span>
          <div>
            <span>MY LEARNING</span>
            <h1>我的学习中心</h1>
            <p>账号：${escapeHTML(state.account || '')}</p>
          </div>
        </div>
        <div class="my-overview-grid">
          ${tabs.map((tab) => `
            <button class="${tab.id === state.myTab ? 'active' : ''}" type="button" data-my-tab="${tab.id}">
              <i>${tab.icon}</i>
              <strong>${counts.get(tab.id) || 0}</strong>
              <span>${tab.label}</span>
            </button>
          `).join('')}
        </div>
      </section>
      <nav class="my-center-tabs" aria-label="个人学习分类">
        ${tabs.map((tab, index) => `
          <button class="${tab.id === state.myTab ? 'active' : ''}" type="button" data-my-tab="${tab.id}">
            <small>${String(index + 1).padStart(2, '0')}</small>
            <b>${tab.label}</b>
            <span>${counts.get(tab.id) || 0}</span>
          </button>
        `).join('')}
      </nav>
      <div class="my-list-head">
        <h2>${activeTab.label}</h2>
        <span>${activeEntries.length} 条</span>
      </div>
      ${activeEntries.length ? `
        <section class="my-favorites-list">
          ${activeEntries.map(({ item, href, kind }, index) => `
            <article class="my-favorite-card personal-entry tone-${cardTone(item)}">
              <div class="my-favorite-art" style="${coverVars(item.cover)}" data-href="${escapeHTML(href)}">
                <img src="${illustrationFor(item)}" alt="" loading="lazy" decoding="async">
                <span>${escapeHTML(item.cover?.glyph || '文')}</span>
              </div>
              <div class="my-favorite-main" data-href="${escapeHTML(href)}">
                <small>${escapeHTML(resultTypeLabel(item))} · ${String(index + 1).padStart(2, '0')}</small>
                <h3>${escapeHTML(item.type === 'quote' ? item.quoteText : item.title)}</h3>
                <p>${escapeHTML(item.type === 'quote' ? `${item.author} · ${item.source}` : item.summary)}</p>
                <div class="favorite-example"><b>直接例段</b><span>${escapeHTML(shortenText(favoriteExample(item), 150))}</span></div>
              </div>
              <div class="my-favorite-side">
                ${kind === 'collection' ? collectionButton(item.id) : readLaterButton(item.id)}
                ${kind !== 'collection' && kind !== 'read_later' ? collectionButton(item.id) : ''}
                <a href="${escapeHTML(href)}">打开 →</a>
              </div>
            </article>
          `).join('')}
        </section>
      ` : `
        <section class="my-empty">
          <span>${activeTab.icon}</span>
          <h2>暂无${activeTab.label}</h2>
          <div><a href="essay-bank.html">作文题材库</a><a href="search.html">全库搜索</a></div>
        </section>
      `}
    `;
    app.querySelectorAll('[data-my-tab]').forEach((button) => {
      button.addEventListener('click', () => {
        state.myTab = button.dataset.myTab;
        renderFavorites();
        updateFavoriteButtons();
      });
    });
    bindOpenClicks();
  }

  function sourceMarkup(source) {
    return `
      <div class="source-row">
        <b>${escapeHTML(source.title)}</b>
        <small>${escapeHTML(source.author)} · ${escapeHTML(source.year)} · ${escapeHTML(source.type || '资料')}</small>
        ${source.note ? `<p>${escapeHTML(source.note)}</p>` : ''}
        ${source.url ? `<a href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer">打开来源 ↗</a>` : ''}
      </div>
    `;
  }

  function buildDetailEnrichment(item) {
    const primaryTag = item.themeWord || (item.tags || [])[0] || categoryLabel((item.categories || [])[0]);
    const secondTag = (item.tags || [])[1] || (item.categories || [])[1] || '现实生活';
    const core = item.summary || item.quoteText || item.title;
    const model = item.model || item.quoteText || core;
    const category = categoryLabel((item.categories || [])[0]);
    const title = item.type === 'quote' ? `“${item.quoteText}”` : item.title;
    const evidence = (item.facts || []).slice(0, 3).join('；') || item.summary;
    const bodyText = (item.sections || []).slice(0, 2).map((section) => section.text).join(' ');
    const shortTitle = title.length > 28 ? `${title.slice(0, 28)}…` : title;
    return {
      guides: [
        {
          title: '审题定位',
          text: `先判断这个问题属于“${category}”学习板块，核心词是“${primaryTag}”和“${secondTag}”。思考重点不是复述事实，而是：${core}`
        },
        {
          title: '提炼论点',
          text: `把人物处境与自己的判断合成中心句：${model} 写作时还要说明选择条件、可能代价与适用边界。`
        },
        {
          title: '组织论据',
          text: `用一两句话交代人物或事件，把主要篇幅用于分析他的思考、选择和价值冲突。可核验事实包括：${evidence} 引用人物、数据或原文时必须回到可靠来源核对。`
        },
        {
          title: '推进结构',
          text: `推荐采用“人物处境—关键选择—原因分析—价值判断—让步反驳—行动方案—回扣中心”的七步结构。事实负责支撑，思考负责推进。`
        },
        {
          title: '语言表达',
          text: `保留人物与问题的关键词，删去空泛感叹。把“非常重要”改写成具体作用，把“我们应该”改写成明确主体、行动、时限与核验方式。`
        },
        {
          title: '检查边界',
          text: `写完后检查三点：是否有可核验事实？是否处理了反方或例外？是否回答了“${primaryTag}”与“${secondTag}”之间的关系？`
        }
      ],
      thinking: [
        `如果把“${primaryTag}”推到极端，会出现什么新的问题？`,
        `人物作出这一选择时，是否依赖制度、技术或他人的支持？`,
        `反方最有力的质疑是什么？应当承认其中哪一部分？`,
        `回到校园生活，学生今天可以完成哪一项具体行动？`,
        `如何区分“${primaryTag}”的口号、愿望与实际结果？`,
        `如果说“${secondTag}”也很重要，二者应当怎样排序或兼顾？`
      ],
      examples: [
        {
          label: '引论例段',
          text: `从“${core}”出发，真正值得追问的不是态度是否响亮，而是人在现实处境中怎样思考、怎样选择，以及是否愿意承担后果。由此，我们可以把中心论点确定为：${model}`
        },
        {
          label: '析例例段',
          text: `以${shortTitle}为例，人物首先面对的是“${bodyText || core}”这一问题。他没有停留在旁观与评价，而是把认识变成选择。看见行动之外，还要理解他为何这样判断、放弃了什么、又承担了哪些代价。只有把人的思考讲清，“${primaryTag}”才会成为推动论证的力量。`
        },
        {
          label: '辩证例段',
          text: `当然，强调“${primaryTag}”并不意味着忽略“${secondTag}”。现实中，目标与条件、效率与公平、个人选择与公共责任常常同时存在。因此，更稳妥的立场不是二选一，而是在承认反方合理处之后，为行动划定边界：哪些底线不能退让，哪些成本必须被看见，哪些主体应当承担改进责任。`
        },
        {
          label: '结尾例段',
          text: `回到这个人物与问题，我们最终要回答的不是“口号是否动人”，而是“行动能否持续”。让“${primaryTag}”真正进入生活，需要把思考落实为方法，把方法落实为责任，再用事实不断校正。唯其如此，人物选择中的启示才不会停留在纸面。`
        }
      ],
      sentences: [
        {
          text: `“${primaryTag}”最怕只被写在墙上，却从未进入一次真实的判断与行动。`,
          use: '用于开头或中心论点'
        },
        {
          text: `人物选择带给我们的不是一个非黑即白的答案，而是一条需要证据、边界与责任共同支撑的推理链。`,
          use: '用于人物分析'
        },
        {
          text: `当“${primaryTag}”与“${secondTag}”相遇，成熟的选择不是喊出更高音量，而是说清排序的依据。`,
          use: '用于让步与辩证'
        },
        {
          text: `真正的改变，往往从一句更准确的问题开始：谁受益，谁承担代价，又如何被检验？`,
          use: '用于时评或结尾'
        }
      ],
      topics: [
        `由${shortTitle}谈“${primaryTag}”`,
        `“${primaryTag}”与“${secondTag}”能否兼顾？`,
        `从人物的关键选择看青年成长中的责任`,
        `流量与价值之间，我们应当如何判断？`,
        `结合现实生活，谈“${primaryTag}”的边界与方法`,
        `如果反方提出质疑，你会如何回应？`
      ]
    };
  }

  function renderDetail() {
    const app = document.getElementById('app');
    const id = new URLSearchParams(location.search).get('id');
    const item = state.catalogMap.get(id);
    if (!item) {
      app.innerHTML = `
        <div class="empty-box">
          <i>空</i><h3>没有找到这条资料</h3><p>它可能已移动，或链接不完整。</p>
          <a class="soft-btn" href="discover.html">返回资料库</a>
        </div>
      `;
      return;
    }
    document.title = `${item.type === 'quote' ? item.quoteText.slice(0, 26) : item.title}｜文脉商声`;
    const saved = state.favoriteIds.has(item.id);
    const sources = (item.sourceIds || []).map((sourceId) => state.sourceMap.get(sourceId)).filter(Boolean);
    const related = (item.related || [])
      .map((relatedId) => state.catalogMap.get(relatedId))
      .filter(Boolean)
      .slice(0, 6);
    const title = item.type === 'quote' ? '每日摘抄与写作运用' : item.title;
    const subtitle = item.type === 'quote' ? `${item.author} · ${item.source}` : item.subtitle;
    const summary = item.type === 'quote'
      ? `${item.summary}。这句话适合用于 ${(item.tags || []).join('、')} 等主题。`
      : item.summary;
    const sections = item.sections || [];
    const facts = item.facts || [];
    const enrichment = buildDetailEnrichment(item);

    app.innerHTML = `
      <article class="detail-article">
        <header class="detail-cover" style="--detail-accent:${item.cover?.accent || '#0b6657'}">
          <div>
            <span class="detail-cover-kicker">${escapeHTML((item.categories || []).map(categoryLabel).join(' · '))}</span>
            <h1>${escapeHTML(title)}</h1>
            <p>${escapeHTML(subtitle || '')}</p>
            <div class="detail-cover-actions">
              <button class="${saved ? 'saved' : ''}" type="button" data-detail-favorite="${escapeHTML(item.id)}">${saved ? '★ 已加入稍后再读' : '☆ 加入稍后再读'}</button>
              ${collectionButton(item.id)}
              <a class="top-action" href="discover.html" style="color:#fff;border-color:rgba(255,255,255,.3);background:rgba(255,255,255,.09)">返回资料库</a>
            </div>
          </div>
          <div class="detail-glyph detail-illustration">
            <img src="${illustrationFor(item)}" alt="" loading="lazy" decoding="async">
            <b>${escapeHTML(item.cover?.glyph || '文')}</b>
          </div>
        </header>
        <div class="detail-body" style="--detail-accent:${item.cover?.accent || '#0b6657'}">
          <p class="detail-lead">${escapeHTML(summary)}</p>
          ${facts.length ? `
            <section class="article-section">
              <h2>关键事实</h2>
              <ul class="fact-list">${facts.map((fact) => `<li>${escapeHTML(fact)}</li>`).join('')}</ul>
            </section>
          ` : ''}
          ${sections.map((section) => `
            <section class="article-section">
              <h2>${escapeHTML(section.heading)}</h2>
              <p>${escapeHTML(section.text)}</p>
            </section>
          `).join('')}
          ${item.model ? `
            <blockquote class="article-model">
              “${escapeHTML(item.model)}”
              ${item.modelFrom ? `<small style="display:block;margin-top:7px;font-family:var(--sans);font-size:10px;font-weight:700;opacity:.65">—— ${escapeHTML(item.modelFrom)}</small>` : ''}
            </blockquote>
          ` : ''}
          ${item.prompt ? `<div class="article-prompt"><span>WRITING TASK · 写作练习</span>${escapeHTML(item.prompt)}</div>` : ''}
          <section class="article-section">
            <h2>写作指导：把人物与问题写成议论文</h2>
            <div class="detail-guide-grid">
              ${enrichment.guides.map((guide, index) => `
                <div class="detail-guide-card">
                  <span>${String(index + 1).padStart(2, '0')}</span>
                  <h3>${escapeHTML(guide.title)}</h3>
                  <p>${escapeHTML(guide.text)}</p>
                </div>
              `).join('')}
            </div>
          </section>
          <section class="article-section">
            <h2>思维开导：用问题推动论证</h2>
            <div class="thinking-question-grid">
              ${enrichment.thinking.map((question) => `<div>${escapeHTML(question)}</div>`).join('')}
            </div>
          </section>
          <section class="article-section">
            <h2>范文与例段：可以直接仿写的四步表达</h2>
            ${enrichment.examples.map((example) => `
              <div class="detail-example-block">
                <span>${escapeHTML(example.label.slice(0, 2))}</span>
                <p>${escapeHTML(example.text)}</p>
              </div>
            `).join('')}
          </section>
          <section class="article-section">
            <h2>例句素材：开头、分析与升华</h2>
            <div class="example-sentence-list">
              ${enrichment.sentences.map((sentence) => `
                <div class="example-sentence-card">
                  <p>“${escapeHTML(sentence.text)}”</p>
                  <small>${escapeHTML(sentence.use)}</small>
                </div>
              `).join('')}
            </div>
          </section>
          <section class="article-section">
            <h2>适用作文题与迁移训练</h2>
            <ol class="topic-list">${enrichment.topics.map((topic) => `<li>${escapeHTML(topic)}</li>`).join('')}</ol>
            <div class="guide-links-row">
              <a href="guide.html"><b>高中议论文指导</b><span>审题 · 思维 · 五步法 →</span></a>
              <a href="entrepreneurs.html"><b>600 位企业家素材</b><span>人物 · 主题 · 例段 →</span></a>
            </div>
          </section>
          <div class="tag-cloud">${(item.tags || []).map((tag) => `<span>#${escapeHTML(tag)}</span>`).join('')}</div>
          ${related.length ? `
            <section class="article-section">
              <h2>继续联读</h2>
              <div class="related-grid">
                ${related.map((rel) => `
                  <a class="related-card" href="detail.html?id=${encodeURIComponent(rel.id)}">
                    <small>${escapeHTML(categoryLabel((rel.categories || [])[0]))}</small>
                    <b>${escapeHTML(rel.type === 'quote' ? rel.quoteText : rel.title)}</b>
                  </a>
                `).join('')}
              </div>
            </section>
          ` : ''}
          ${sources.length ? `
            <section class="article-section">
              <h2>资料出处</h2>
              <div class="source-list">${sources.map(sourceMarkup).join('')}</div>
            </section>
          ` : ''}
        </div>
      </article>
    `;
    recordRecent(item.id);
  }

  function entrepreneurIllustration(entrepreneur) {
    const field = entrepreneur.field || '';
    if (field.includes('科技')) return 'assets/ai.svg';
    if (field.includes('零售')) return 'assets/ecommerce.svg';
    if (field.includes('传媒') || field.includes('文化')) return 'assets/writing.svg';
    if (field.includes('金融')) return 'assets/current.svg';
    if (field.includes('工业') || field.includes('能源')) return 'assets/classics.svg';
    return 'assets/people.svg';
  }

  function entrepreneurProfile(entrepreneur) {
    const fieldGuides = {
      科技与互联网: {
        themes: ['创新', '长期研发', '技术向善', '数字时代', '风险与责任'],
        value: '技术创新不是追逐热点，而是把长期投入、用户价值与风险约束放进同一个选择。',
        thinking: ['技术解决了什么真实问题？', '突破依赖哪些长期条件？', '效率提升是否带来新的责任？']
      },
      零售与电商: {
        themes: ['消费者', '供应链', '诚信', '服务', '长期主义'],
        value: '商业效率只有建立在真实产品、履约能力与消费者信任之上，才能从流量变成长期价值。',
        thinking: ['平台缩短了哪一段距离？', '低价的代价由谁承担？', '信任如何被规则和履约建立？']
      },
      金融与投资: {
        themes: ['资源配置', '风险意识', '长期价值', '理性', '责任'],
        value: '资本的意义不只是放大规模，更在于识别长期价值，并为不确定性保留边界。',
        thinking: ['资本流向哪里？', '收益与风险是否匹配？', '短期数字能否代表长期价值？']
      },
      地产与建设: {
        themes: ['城市生活', '品质', '长期工程', '责任', '可持续'],
        value: '建筑与空间改变人的生活方式，商业选择必须回应安全、品质与城市长期发展。',
        thinking: ['项目改变了谁的生活？', '速度与品质如何平衡？', '建设成本是否被完整计算？']
      },
      传媒与文化: {
        themes: ['内容价值', '文化传播', '用户注意力', '审美', '伦理'],
        value: '内容产业连接注意力与价值观，真正长久的竞争力来自可信表达与持续创造。',
        thinking: ['内容为谁提供价值？', '流量与质量是否冲突？', '创作者应承担什么责任？']
      },
      食品与农业: {
        themes: ['品质', '乡土', '劳动者', '供应链', '共同富裕'],
        value: '从田间到餐桌的每一步都连接劳动与信任，商业模式应让价值回到产品与生产者。',
        thinking: ['产品从哪里来？', '谁承担运输与损耗？', '消费者如何获得透明信息？']
      },
      时尚与消费: {
        themes: ['审美', '个性', '品质', '消费观', '可持续'],
        value: '时尚通过符号表达个性，但真正的品牌价值仍要回到设计、材料与使用体验。',
        thinking: ['潮流满足什么需求？', '符号背后有什么代价？', '审美与可持续能否兼顾？']
      },
      工业与能源: {
        themes: ['制造', '匠心', '能源转型', '安全', '长期主义'],
        value: '实体经济的力量来自长期制造能力，它既需要技术突破，也需要安全、质量与耐心。',
        thinking: ['核心技术难在哪里？', '升级需要付出什么？', '产业效率如何兼顾环境？']
      },
      医疗健康: {
        themes: ['生命', '创新', '可及性', '诚信', '社会责任'],
        value: '健康领域的创新不仅追求技术领先，更要回应生命尊严、可及性与真实疗效。',
        thinking: ['技术为谁服务？', '创新成本如何分担？', '证据与承诺是否一致？']
      },
      交通与物流: {
        themes: ['连接', '效率', '安全', '基础设施', '服务'],
        value: '交通与物流把距离变成时间，也把效率责任分配给每一个参与者和每一次交付。',
        thinking: ['效率提升了多少？', '谁在维持系统运转？', '速度与安全如何平衡？']
      },
      综合经营: {
        themes: ['创业', '选择', '责任', '管理', '长期主义'],
        value: '创业不是简单追求成功，而是在资源有限时不断判断：为谁创造价值，又愿意承担什么责任。',
        thinking: ['人物面对什么约束？', '哪一个选择最关键？', '成功背后有哪些条件与代价？']
      }
    };
    const guide = fieldGuides[entrepreneur.field] || fieldGuides.综合经营;
    const country = entrepreneur.country || '公开资料未注明';
    const birth = entrepreneur.birth ? `${entrepreneur.birth} 年出生` : '出生年份未在所选公开数据中注明';
    const note = entrepreneur.curated
      ? entrepreneur.note
      : `公开知识库将该人物归入“${entrepreneur.field}”商业人物类别。可用于议论文人物素材训练；涉及具体公司、职务与成就时，应继续查阅权威传记与原始资料。`;
    return {
      ...guide,
      country,
      birth,
      note,
      intro: [
        `${entrepreneur.name}（${country}，${birth}）是高中议论文中可用于讨论“${guide.themes.slice(0, 3).join('、')}”等主题的企业家素材。${note}`,
        `使用这一人物时，不建议只写“他很成功”。更有效的方法是围绕一个具体选择立论：他面对什么约束，采取了什么行动，付出什么代价，又如何回应${guide.themes[0]}与${guide.themes[1]}。`
      ],
      thesis: `以${entrepreneur.name}为材料，可以论证：${guide.value}`,
      narrate: `在${entrepreneur.field}领域，${entrepreneur.name}的经历提醒我们：真正值得讨论的并非成功光环，而是人在现实约束下作出的选择。材料越具体，论证越不能停留在“努力就会成功”，还应继续追问方法、条件与代价。`,
      analyze: `由此可见，${guide.value} 对个人成长而言，这意味着把目标拆成行动、把热爱落实为长期训练；对行业与社会而言，则意味着效率之外仍需保留诚信、规则与公共责任。`,
      questions: [
        `从${entrepreneur.name}的选择看“${guide.themes[0]}”`,
        `${guide.themes[1]}比成功更重要吗？`,
        `由${entrepreneur.name}的事迹谈“选择与代价”`,
        `流量时代，企业家最应守住什么？`,
        `结合${entrepreneur.name}谈创新与责任`
      ]
    };
  }

  function entrepreneurSearchText(entrepreneur) {
    const profile = entrepreneurProfile(entrepreneur);
    return normalizeSearch([
      entrepreneur.name,
      entrepreneur.sourceName,
      entrepreneur.country,
      entrepreneur.birth,
      entrepreneur.field,
      entrepreneur.note,
      ...(entrepreneur.categories || []),
      ...profile.themes,
      ...profile.thinking,
      profile.value,
      profile.intro.join(' '),
      profile.thesis,
      profile.narrate,
      profile.analyze
    ].join(' '));
  }

  function entrepreneurScore(entrepreneur, query) {
    const normalized = normalizeSearch(query);
    if (!normalized) return 1;
    const aliases = expandSearchGroups(query);
    const text = entrepreneurSearchText(entrepreneur);
    let score = 0;
    aliases.forEach((term, index) => {
      if (!term || !text.includes(term)) return;
      const weight = index === 0 ? 10 : 3;
      if (normalizeSearch(entrepreneur.name).includes(term)) score += weight * 3;
      else if (normalizeSearch(entrepreneur.field).includes(term)) score += weight * 2;
      else score += weight;
    });
    if (score > 0 && entrepreneur.curated) score += 1;
    return score;
  }

  function entrepreneurCard(entrepreneur) {
    const profile = entrepreneurProfile(entrepreneur);
    const favoriteId = `entrepreneur-${entrepreneur.id}`;
    return `
      <article class="material-card entrepreneur-card" data-href="entrepreneur.html?id=${encodeURIComponent(entrepreneur.id)}">
        <div class="cover-art entrepreneur-cover" style="--cover-accent:#17191b;--cover-soft:#eef0f1">
          <img class="cover-illustration" src="${entrepreneurIllustration(entrepreneur)}" alt="" loading="lazy" decoding="async">
          <span class="cover-glyph">企</span>
        </div>
        ${favoriteButton(favoriteId)}
        <div class="material-card-body">
          <div class="entrepreneur-meta">
            <span>${escapeHTML(entrepreneur.field || '综合经营')}</span>
            <span>${escapeHTML(entrepreneur.country || '资料待补')}</span>
          </div>
          <h3>${escapeHTML(entrepreneur.name)}</h3>
          <p>${escapeHTML(profile.thesis)}</p>
          <div class="entrepreneur-themes">${profile.themes.slice(0, 3).map((theme) => `<span>${escapeHTML(theme)}</span>`).join('')}</div>
          <div class="material-meta">
            <span>${entrepreneur.birth ? `${escapeHTML(entrepreneur.birth)} 年生` : '生平待核'}</span>
            <span>作文档案 →</span>
          </div>
        </div>
      </article>
    `;
  }

  function renderEntrepreneurs() {
    const app = document.getElementById('app');
    state.entrepreneurQuery = new URLSearchParams(location.search).get('q') || '';
    const fields = [...new Set(state.entrepreneurs.map((entry) => entry.field).filter(Boolean))];
    app.innerHTML = `
      <section class="people-hero entrepreneur-hero">
        <div>
          <span class="hero-kicker">HIGH SCHOOL ARGUMENTATIVE WRITING</span>
          <h1>${state.entrepreneurs.length} 位企业家素材库</h1>
          <p>姓名、行业、中心论点与可直接使用的议论文例段</p>
        </div>
        <div class="people-hero-badge">${state.entrepreneurs.length} 位<br>人物档案</div>
      </section>
      <div class="pill-row entrepreneur-fields" id="entrepreneurFields">
        <button class="pill active" type="button" data-entrepreneur-field="all">全部行业</button>
        ${fields.map((field) => `<button class="pill" type="button" data-entrepreneur-field="${escapeHTML(field)}">${escapeHTML(field)}</button>`).join('')}
      </div>
      <div class="section-head">
        <div><h2 id="entrepreneurCount">企业家素材</h2></div>
      </div>
      <section class="material-grid entrepreneur-grid" id="entrepreneurGrid"></section>
      <div class="load-row"><button class="soft-btn" id="entrepreneurMore" type="button">加载更多企业家</button></div>
    `;
    const renderGrid = () => {
      let items = state.entrepreneurs;
      if (state.entrepreneurQuery) {
        items = items
          .map((entry) => ({ entry, score: entrepreneurScore(entry, state.entrepreneurQuery) }))
          .filter(({ score }) => score > 0)
          .sort((left, right) => right.score - left.score)
          .map(({ entry }) => entry);
      }
      if (state.entrepreneurField !== 'all') {
        items = items.filter((entry) => entry.field === state.entrepreneurField);
      }
      const shown = items.slice(0, state.entrepreneurVisible);
      document.getElementById('entrepreneurCount').textContent =
        `${state.entrepreneurQuery ? `“${state.entrepreneurQuery}”` : (state.entrepreneurField === 'all' ? '全部企业家' : state.entrepreneurField)} · ${items.length} 位`;
      document.getElementById('entrepreneurGrid').innerHTML = shown.length
        ? shown.map(entrepreneurCard).join('')
        : '<div class="empty-box" style="grid-column:1/-1"><i>空</i><h3>没有匹配的企业家档案</h3><p>可以尝试“创新”“责任”“零售”“女性”“科技”等主题词。</p></div>';
      document.getElementById('entrepreneurMore').hidden = items.length <= state.entrepreneurVisible;
    };
    document.getElementById('entrepreneurFields').addEventListener('click', (event) => {
      const button = event.target.closest('[data-entrepreneur-field]');
      if (!button) return;
      state.entrepreneurField = button.dataset.entrepreneurField;
      state.entrepreneurVisible = 24;
      document.querySelectorAll('[data-entrepreneur-field]').forEach((item) => {
        item.classList.toggle('active', item === button);
      });
      renderGrid();
    });
    document.getElementById('entrepreneurMore').addEventListener('click', () => {
      state.entrepreneurVisible += 24;
      renderGrid();
    });
    renderGrid();
  }

  function renderEntrepreneurDetail() {
    const app = document.getElementById('app');
    const id = new URLSearchParams(location.search).get('id');
    const entrepreneur = state.entrepreneurMap.get(id);
    if (!entrepreneur) {
      app.innerHTML = '<div class="empty-box"><i>空</i><h3>没有找到这位企业家</h3><p>请返回企业家素材库重新选择。</p><a class="soft-btn" href="entrepreneurs.html">返回素材库</a></div>';
      return;
    }
    const profile = entrepreneurProfile(entrepreneur);
    const favoriteId = `entrepreneur-${entrepreneur.id}`;
    const saved = state.favoriteIds.has(favoriteId);
    document.title = `${entrepreneur.name}｜高中议论文企业家素材`;
    app.innerHTML = `
      <article class="detail-article entrepreneur-article">
        <header class="detail-cover entrepreneur-detail-cover">
          <div>
            <span class="detail-cover-kicker">企业家素材 · ${escapeHTML(entrepreneur.field)}</span>
            <h1 id="entrepreneurDetailTitle">${escapeHTML(entrepreneur.name)}</h1>
            <p>${escapeHTML(profile.country)} · ${escapeHTML(profile.birth)} · 高中议论文人物档案</p>
            <div class="detail-cover-actions">
              <button class="${saved ? 'saved' : ''}" type="button" data-detail-favorite="${favoriteId}">${saved ? '★ 已加入稍后再读' : '☆ 加入稍后再读'}</button>
              ${collectionButton(favoriteId)}
              <a class="top-action" href="entrepreneurs.html" style="color:#fff;border-color:rgba(255,255,255,.3);background:rgba(255,255,255,.09)">返回 600 人素材库</a>
            </div>
          </div>
          <div class="entrepreneur-portrait-large">
            <img src="${entrepreneurIllustration(entrepreneur)}" alt="" loading="lazy">
            <b>企</b>
          </div>
        </header>
        <div class="detail-body">
          <p class="detail-lead">${escapeHTML(profile.thesis)}</p>
          <section class="article-section">
            <h2>人物详细介绍</h2>
            ${profile.intro.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}
            <ul class="fact-list">
              <li>姓名：${escapeHTML(entrepreneur.name)}</li>
              <li>国家/地区：${escapeHTML(profile.country)}</li>
              <li>出生信息：${escapeHTML(profile.birth)}</li>
              <li>主要领域：${escapeHTML(entrepreneur.field)}</li>
            </ul>
          </section>
          <section class="article-section thinking-guide-section">
            <h2>思维开导：不要停在“成功”两个字</h2>
            <div class="thinking-step-grid">
              <div><b>01 看见约束</b><p>人物当时面对怎样的资源、技术、市场或时代限制？</p></div>
              <div><b>02 找到选择</b><p>他做了什么关键决定？这个决定放弃了什么？</p></div>
              <div><b>03 分析结果</b><p>结果由哪些个人行动与外部条件共同造成？</p></div>
              <div><b>04 回到现实</b><p>这个道理如何帮助今天的个人、企业或社会？</p></div>
            </div>
            <ul class="fact-list">${profile.thinking.map((question) => `<li>${escapeHTML(question)}</li>`).join('')}</ul>
          </section>
          <section class="article-section">
            <h2>适用主题</h2>
            <div class="tag-cloud">${profile.themes.map((theme) => `<span>#${escapeHTML(theme)}</span>`).join('')}</div>
          </section>
          <blockquote class="article-model">中心论点：${escapeHTML(profile.thesis)}</blockquote>
          <section class="article-section essay-example-section">
            <h2>高分作文例段</h2>
            <div class="essay-example-block">
              <span>叙例</span>
              <p>${escapeHTML(profile.narrate)}</p>
            </div>
            <div class="essay-example-block analysis">
              <span>议例</span>
              <p>${escapeHTML(profile.analyze)}</p>
            </div>
            <p class="model-note">使用提醒：正式写作前，请补充至少一项可核验事实或公开引语，避免只写泛化评价。</p>
          </section>
          <section class="article-section">
            <h2>可训练作文题</h2>
            <ol class="topic-list">${profile.questions.map((question) => `<li>${escapeHTML(question)}</li>`).join('')}</ol>
          </section>
          <section class="article-section">
            <h2>继续跳转</h2>
            <div class="related-grid">
              <a class="related-card" href="guide.html"><small>写作指导</small><b>人物素材如何写成高分例段</b></a>
              <a class="related-card" href="quotes.html"><small>句子素材</small><b>寻找可用于开头与升华的优美句子</b></a>
              <a class="related-card" href="discover.html?cat=writing"><small>范文素材</small><b>查看更多高中议论文写作模板</b></a>
            </div>
          </section>
          <section class="article-section">
            <h2>资料来源与核验边界</h2>
            <div class="source-list">
              <div class="source-row">
                <b>${entrepreneur.curated ? '文脉商声精选人物档案' : 'DBpedia / Wikipedia 公开商业人物分类'}</b>
                <small>检索日期：2026-12-21 · 字段：姓名、国家、出生年份、商业人物分类</small>
                <p>${escapeHTML(entrepreneur.curated ? entrepreneur.note : '本页用于作文思维训练，不把数据库字段自动当作完整传记。涉及具体公司、职务、成就与引语时，请以权威传记和原始资料继续核验。')}</p>
                ${entrepreneur.dbpedia ? `<a href="${escapeHTML(entrepreneur.dbpedia)}" target="_blank" rel="noopener noreferrer">打开公开知识库来源 ↗</a>` : ''}
              </div>
            </div>
          </section>
        </div>
      </article>
    `;
    recordRecent(favoriteId);
  }

  const LIVE_NEWS_FEEDS = [
    { source: '中国新闻网', topic: '时政', url: 'https://www.chinanews.com.cn/rss/china.xml' },
    { source: '中国新闻网', topic: '财经产业', url: 'https://www.chinanews.com.cn/rss/finance.xml' },
    { source: '中国新闻网', topic: '社会民生', url: 'https://www.chinanews.com.cn/rss/society.xml' }
  ];

  const CCTV_LIVE_CHANNELS = [
    { callback: 'china', topic: '时政要闻', url: 'https://news.cctv.com/2019/07/gaiban/cmsdatainterface/page/china_1.jsonp' },
    { callback: 'tech', topic: '科技产业', url: 'https://news.cctv.com/2019/07/gaiban/cmsdatainterface/page/tech_1.jsonp' },
    { callback: 'society', topic: '社会民生', url: 'https://news.cctv.com/2019/07/gaiban/cmsdatainterface/page/society_1.jsonp' },
    { callback: 'world', topic: '国际观察', url: 'https://news.cctv.com/2019/07/gaiban/cmsdatainterface/page/world_1.jsonp' }
  ];

  const LIVE_NEWS_CATEGORIES = [
    { id: 'livelihood', label: '社会民生' },
    { id: 'politics', label: '时政要闻' },
    { id: 'economy', label: '经济发展' },
    { id: 'tech', label: '科技教育' },
    { id: 'culture', label: '文化体育' },
    { id: 'eco', label: '生态法治' },
    { id: 'world', label: '国际观察' }
  ];

  function classifyLiveNews(item) {
    const topic = String(item.topic || '');
    if (topic.includes('社会民生')) return 'livelihood';
    if (topic.includes('财经') || topic.includes('产业经济')) return 'economy';
    if (topic.includes('科技')) return 'tech';
    if (topic.includes('国际')) return 'world';
    if (topic.includes('时政')) return 'politics';

    const text = `${item.title || ''} ${item.summary || ''}`;
    if (/国际|全球|世界|联合国|海外|外国|欧盟|美国|英国|法国|德国|日本|韩国|俄罗斯|乌克兰|中东|欧洲|非洲|亚洲|双边|外交/.test(text)) return 'world';
    if (/体育|赛事|奥运|全运|亚运|足球|篮球|乒乓|羽毛球|网球|游泳|田径|运动员|冠军|文化|博物馆|非遗|戏剧|戏曲|电影|图书|文学|艺术|文旅|展览|演出/.test(text)) return 'culture';
    if (/科技|人工智能|AI|大模型|机器人|芯片|半导体|航天|火箭|卫星|空间站|深空|互联网|数据|算力|教育|学校|大学|课堂|教师|考试|科研|创新/.test(text)) return 'tech';
    if (/法院|检察|公安|执法|法治|法律|司法|条例|立法|生态|环境|环保|污染|碳达峰|碳中和|森林|林场|湿地|野生动物|护林/.test(text)) return 'eco';
    if (/社会|民生|医疗|医院|养老|托育|住房|保障|救助|慈善|社区|街道|居民|天气|灾害|应急|救援|安全|消防|食品|药品|物价|供水|供电|燃气|出行|旅客|人口/.test(text)) return 'livelihood';
    if (/经济|财经|金融|银行|证券|股市|消费|市场|产业|制造|工业|企业|公司|投资|外贸|进出口|就业|创业|商业|平台|电商|物流|交通|能源|农业|粮食|乡村|旅游/.test(text)) return 'economy';
    if (/时政|要闻|主席|总理|总统|会见|会谈|政策|会议|国务院|人大|政协|政府|部门|发布|通知/.test(text)) return 'politics';
    return 'politics';
  }

  function liveNewsCategoryLabel(categoryId) {
    return LIVE_NEWS_CATEGORIES.find((category) => category.id === categoryId)?.label || '综合资讯';
  }

  function formatNewsDate(value) {
    if (!value) return '时间待核';
    const parsed = new Date(String(value).replace(' ', 'T'));
    if (Number.isNaN(parsed.getTime())) return String(value);
    return parsed.toLocaleString('zh-CN', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  function stripHTML(value) {
    return String(value || '')
      .replace(/<[^>]*>/g, ' ')
      .replace(/&nbsp;/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function loadCctvJsonp(url, callbackName) {
    return new Promise((resolve, reject) => {
      const previous = window[callbackName];
      const script = document.createElement('script');
      let settled = false;
      const cleanup = () => {
        window.clearTimeout(timer);
        script.remove();
        if (typeof previous === 'undefined') {
          try {
            delete window[callbackName];
          } catch {
            window[callbackName] = undefined;
          }
        } else {
          window[callbackName] = previous;
        }
      };
      const timer = window.setTimeout(() => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error('cctv-jsonp-timeout'));
      }, 15000);
      window[callbackName] = (payload) => {
        if (settled) return;
        settled = true;
        cleanup();
        resolve(payload);
      };
      script.onerror = () => {
        if (settled) return;
        settled = true;
        cleanup();
        reject(new Error('cctv-jsonp-error'));
      };
      script.src = `${url}${url.includes('?') ? '&' : '?'}_=${Date.now()}`;
      script.async = true;
      document.head.appendChild(script);
    });
  }

  async function fetchCctvFeed(channel) {
    const payload = await loadCctvJsonp(channel.url, channel.callback);
    return (payload?.data?.list || []).slice(0, 6).map((item) => ({
      title: stripHTML(item.title),
      link: item.url,
      pubDate: item.focus_date || item.publishTime,
      source: '央视新闻',
      topic: channel.topic,
      summary: stripHTML(item.brief || item.summary || '')
    }));
  }

  async function fetchThePaperFeed() {
    const response = await fetch('https://api.thepaper.cn/contentapi/wwwIndex/recommendNews', {
      method: 'POST',
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
        'Client-Type': '1'
      },
      body: '{}'
    });
    if (!response.ok) throw new Error(`thepaper-${response.status}`);
    const payload = await response.json();
    const raw = [];
    for (const key of ['recommendTxt', 'recommendImg']) {
      const group = payload?.data?.[key];
      if (!Array.isArray(group)) continue;
      for (const entry of group) {
        if (Array.isArray(entry)) raw.push(...entry);
        else if (entry && typeof entry === 'object') raw.push(entry);
      }
    }
    return raw
      .filter((item) => {
        const author = String(item.trackAuthor || '');
        const link = String(item.link || '');
        return item.name && (
          item.trackOriginality === '是' ||
          author.includes('澎湃') ||
          link.includes('thepaper.cn/newsDetail')
        );
      })
      .slice(0, 8)
      .map((item) => ({
        title: stripHTML(item.name),
        link: item.link || `https://www.thepaper.cn/newsDetail_forward_${item.contId}`,
        pubDate: item.publishTime || item.pubTime,
        source: '澎湃新闻',
        topic: '要闻深度',
        summary: `${stripHTML(item.trackAuthor || '澎湃新闻')} · 澎湃新闻原创报道`
      }));
  }

  async function fetchLiveFeed(feed) {
    const params = new URLSearchParams({
      rss_url: feed.url,
      count: '6'
    });
    const response = await fetch(`https://api.rss2json.com/v1/api.json?${params}`, {
      cache: 'no-store'
    });
    if (!response.ok) throw new Error(`news-${response.status}`);
    const data = await response.json();
    if (data.status !== 'ok') throw new Error(data.message || 'news-feed-error');
    return (data.items || []).map((item) => ({
      title: stripHTML(item.title),
      link: item.link,
      pubDate: item.pubDate,
      source: feed.source,
      topic: feed.topic,
      summary: stripHTML(item.description || item.content || '')
    }));
  }

  function liveNewsCard(item) {
    return `
      <a class="live-news-card" href="${escapeHTML(safeExternalUrl(item.link))}" target="_blank" rel="noopener noreferrer">
        <div class="live-news-meta">
          <span class="live-news-topic">${escapeHTML(liveNewsCategoryLabel(item.category))}</span>
          <span>${escapeHTML(item.source)} · ${escapeHTML(formatNewsDate(item.pubDate))}</span>
        </div>
        <h3>${escapeHTML(item.title)}</h3>
        <p>${escapeHTML(shortenText(item.summary || '点击打开原始媒体查看完整内容。', 110))}</p>
        <b>打开原始资讯 ↗</b>
      </a>
    `;
  }

  function rankWeeklyHot(items) {
    const now = Date.now();
    const sourceWeight = { '央视新闻': 16, '澎湃新闻': 13, '中国新闻网': 11 };
    return items
      .map((item, index) => {
        const published = new Date(String(item.pubDate || '').replace(' ', 'T')).getTime();
        const ageHours = published ? Math.max(0, (now - published) / 3600000) : 48;
        const recency = Math.max(4, 42 - ageHours * .55);
        const text = `${item.title || ''} ${item.summary || ''}`;
        const keywordHits = (text.match(/民生|教育|科技|人工智能|AI|经济|消费|就业|医疗|养老|航天|乡村|文化|生态|政策|安全|创新|青年|考试|产业/g) || []).length;
        const topicWeight = item.category === 'livelihood' ? 9 : item.category === 'tech' ? 8 : item.category === 'politics' ? 7 : 5;
        const source = sourceWeight[item.source] || 8;
        const score = Math.min(100, Math.round(recency + source + topicWeight + Math.min(18, keywordHits * 5) + Math.max(0, 4 - index * .08)));
        return { ...item, heatScore: score, heatIndex: index };
      })
      .sort((left, right) => right.heatScore - left.heatScore || right.heatIndex - left.heatIndex)
      .slice(0, 20);
  }

  function fallbackWeeklyHot() {
    const months = window.MONTHLY_HOTSPOTS || [];
    const thisMonth = currentMonthKey();
    const month = months.find((entry) => entry.month === thisMonth) || months[0];
    return (month?.items || []).slice(0, 20).map((item, index) => ({
      title: item.title,
      link: `monthly.html#${encodeURIComponent(item.id)}`,
      pubDate: '',
      source: '本月热点素材',
      category: 'politics',
      heatScore: 100 - index * 2,
      heatIndex: index
    }));
  }

  function renderWeeklyHot() {
    const list = document.getElementById('weeklyHotList');
    if (!list) return;
    const items = state.liveNewsHot.length ? state.liveNewsHot : fallbackWeeklyHot();
    list.innerHTML = items.map((item, index) => `
      <li class="${index < 3 ? 'is-top' : ''}">
        <a href="${escapeHTML(safeExternalUrl(item.link))}" target="_blank" rel="noopener noreferrer">
          <span>${String(index + 1).padStart(2, '0')}</span>
          <div>
            <b>${escapeHTML(item.title)}</b>
            <small>${escapeHTML(liveNewsCategoryLabel(item.category))} · ${escapeHTML(item.source)}</small>
          </div>
          <em>${item.heatScore}</em>
        </a>
      </li>
    `).join('');
  }

  function renderLiveNews() {
    const list = document.getElementById('liveNewsList');
    const status = document.getElementById('liveNewsStatus');
    if (!list || !status) return;
    if (state.liveNewsError && !state.liveNews.length) {
      status.textContent = '本次联网检索失败，请稍后点击刷新或直接访问原始媒体。';
      list.innerHTML = `<div class="guide-callout"><b>暂时无法取得公开资讯</b><p>${escapeHTML(state.liveNewsError)}。下方静态时政专题与写作卡仍可正常使用。</p></div>`;
      renderWeeklyHot();
      return;
    }

    const categorized = state.liveNews.map((item) => ({
      ...item,
      category: item.category || classifyLiveNews(item)
    }));
    state.liveNewsHot = rankWeeklyHot(categorized);
    renderWeeklyHot();
    const counts = new Map([['all', categorized.length]]);
    LIVE_NEWS_CATEGORIES.forEach((category) => {
      counts.set(category.id, categorized.filter((item) => item.category === category.id).length);
    });
    if (state.liveNews.length && state.liveNewsCategory !== 'all' && !counts.get(state.liveNewsCategory)) {
      state.liveNewsCategory = 'all';
    }
    document.querySelectorAll('[data-news-category]').forEach((button) => {
      const key = button.dataset.newsCategory;
      const count = counts.get(key) || 0;
      button.classList.toggle('active', key === state.liveNewsCategory);
      button.setAttribute('aria-pressed', String(key === state.liveNewsCategory));
      const counter = button.querySelector('small');
      if (counter) counter.textContent = String(count);
      button.disabled = state.liveNews.length > 0 && key !== 'all' && count === 0;
    });

    status.textContent = state.liveNewsAt
      ? `最近联网检索：${new Date(state.liveNewsAt).toLocaleString('zh-CN')} · 共 ${state.liveNews.length} 条，已按主题分类`
      : '正在联网读取央视新闻、澎湃新闻与中国新闻网公开资讯…';

    if (!categorized.length) {
      list.innerHTML = '<div class="guide-callout"><b>正在检索</b><p>系统正在连接央视新闻、澎湃新闻与中国新闻网公开接口，请稍候。</p></div>';
      return;
    }

    const visibleCategories = state.liveNewsCategory === 'all'
      ? LIVE_NEWS_CATEGORIES
      : LIVE_NEWS_CATEGORIES.filter((category) => category.id === state.liveNewsCategory);
    list.innerHTML = visibleCategories
      .map((category) => {
        const items = categorized.filter((item) => item.category === category.id);
        if (!items.length) return '';
        return `
          <section class="live-news-group" data-news-group="${category.id}">
            <header class="live-news-group-head">
              <div>
                <span>NEWS CATEGORY</span>
                <h3>${escapeHTML(category.label)}</h3>
              </div>
              <small>${items.length} 条资讯</small>
            </header>
            <div class="live-news-group-grid">${items.map(liveNewsCard).join('')}</div>
          </section>
        `;
      })
      .join('');
  }

  async function loadLiveNews(force = false) {
    const cacheKey = 'wm_live_news_v4';
    if (!force) {
      try {
        const cached = JSON.parse(localStorage.getItem(cacheKey) || 'null');
        if (cached?.items?.length && Date.now() - Number(cached.savedAt || 0) < 30 * 60 * 1000) {
          state.liveNews = cached.items;
          state.liveNewsAt = cached.savedAt;
          state.liveNewsError = '';
          renderLiveNews();
          return;
        }
      } catch {
        // 缓存失败时直接联网刷新。
      }
    }

    state.liveNewsError = '';
    renderLiveNews();
    const results = await Promise.allSettled([
      ...LIVE_NEWS_FEEDS.map(fetchLiveFeed),
      ...CCTV_LIVE_CHANNELS.map(fetchCctvFeed),
      fetchThePaperFeed()
    ]);
    const items = results
      .filter((result) => result.status === 'fulfilled')
      .flatMap((result) => result.value);
    const unique = [];
    const seen = new Set();
    for (const item of items) {
      const key = normalizeSearch(item.title);
      if (!item.title || !item.link || safeExternalUrl(item.link) === '#' || seen.has(key)) continue;
      seen.add(key);
      unique.push({
        ...item,
        category: classifyLiveNews(item)
      });
    }
    unique.sort((a, b) => {
      const left = new Date(String(a.pubDate || '').replace(' ', 'T')).getTime() || 0;
      const right = new Date(String(b.pubDate || '').replace(' ', 'T')).getTime() || 0;
      return right - left;
    });

    if (!unique.length) {
      const failures = results.filter((result) => result.status === 'rejected');
      state.liveNewsError = failures[0]?.reason?.message || '公开 RSS 暂不可用';
    } else {
      state.liveNews = unique.slice(0, 30);
      state.liveNewsAt = Date.now();
      try {
        localStorage.setItem(cacheKey, JSON.stringify({
          savedAt: state.liveNewsAt,
          items: state.liveNews
        }));
      } catch {
        // 缓存不可用不影响联网结果。
      }
    }
    renderLiveNews();
  }

  function currentMonthKey() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
  }

  function monthlyMaterialCard(month, item) {
    return `
      <article class="monthly-material-card" id="${escapeHTML(item.id)}">
        <header class="monthly-material-head">
          <span>${String(item.no).padStart(2, '0')}</span>
          <h2>${escapeHTML(item.title)}</h2>
        </header>
        <div class="monthly-theme-line">
          <b>适用主题</b>
          <div>${(item.themes || []).map((theme) => `<span>${escapeHTML(theme)}</span>`).join('')}</div>
        </div>
        <div class="monthly-material-body">
          <figure class="monthly-material-visual">
            <img src="${escapeHTML(item.visual)}" alt="" loading="lazy" decoding="async">
            <figcaption>${escapeHTML(month.label)} · 热点写作素材</figcaption>
          </figure>
          <div class="monthly-material-copy">
            <div class="monthly-fact-block">
              <b>热点材料</b>
              <p>${escapeHTML(item.material)}</p>
            </div>
            <div class="monthly-model-block">
              <b>可直接使用的论点例段</b>
              <p>${escapeHTML(item.paragraph)}</p>
            </div>
            <div class="monthly-prompt-block">
              <b>作文题</b>
              <p>${escapeHTML(item.prompt)}</p>
            </div>
            <div class="monthly-card-actions">
              ${readLaterButton(item.id)}
              <span>点击“稍后再读”可保存到个人档案</span>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderMonthly() {
    const app = document.getElementById('app');
    const months = window.MONTHLY_HOTSPOTS || [];
    if (!months.length) return;
    const params = new URLSearchParams(location.search);
    const thisMonth = currentMonthKey();
    const requested = params.get('month') || thisMonth;
    const archiveIndex = params.get('archive') === '1' && months.length > 1 ? 1 : 0;
    const selectedIndex = Math.max(archiveIndex, months.findIndex((month) => month.month === requested));
    const selected = months[selectedIndex] || months[0];
    document.title = `${selected.title}｜每月热点作文素材`;
    app.innerHTML = `
      <section class="monthly-hero">
        <span class="hero-kicker">MONTHLY HOT WRITING · 每月热点作文素材</span>
        <h1>${escapeHTML(selected.title)}</h1>
        <p>${escapeHTML(selected.note)}</p>
        <div class="monthly-archive-bar">
          <label for="monthSelect">翻阅往月素材</label>
          <select id="monthSelect">
            ${months.map((month) => `<option value="${month.month}" ${month.month === selected.month ? 'selected' : ''}>${escapeHTML(month.label)}</option>`).join('')}
          </select>
          <button type="button" id="monthNewer" ${selectedIndex === 0 ? 'disabled' : ''}>← 更新月份</button>
          <button type="button" id="monthOlder" ${selectedIndex >= months.length - 1 ? 'disabled' : ''}>更早月份 →</button>
        </div>
        <div class="monthly-month-tabs">
          ${months.map((month) => `<button type="button" class="${month.month === selected.month ? 'active' : ''}" data-month-tab="${month.month}">${escapeHTML(month.label.replace('2026年', ''))}</button>`).join('')}
        </div>
      </section>
      <div class="section-head monthly-list-head">
        <div><h2>${escapeHTML(selected.label)} · ${selected.items.length} 则</h2></div>
      </div>
      <section class="monthly-editorial-list">
        ${selected.items.map((item) => monthlyMaterialCard(selected, item)).join('')}
      </section>
    `;

    const goMonth = (month) => navigatePage(`monthly.html?month=${encodeURIComponent(month)}`);
    document.getElementById('monthSelect').addEventListener('change', (event) => goMonth(event.target.value));
    document.getElementById('monthNewer').addEventListener('click', () => {
      if (selectedIndex > 0) goMonth(months[selectedIndex - 1].month);
    });
    document.getElementById('monthOlder').addEventListener('click', () => {
      if (selectedIndex < months.length - 1) goMonth(months[selectedIndex + 1].month);
    });
    document.querySelector('.monthly-month-tabs').addEventListener('click', (event) => {
      const button = event.target.closest('[data-month-tab]');
      if (button) goMonth(button.dataset.monthTab);
    });
    updateFavoriteButtons();
  }

  function renderShenzhenExam() {
    const app = document.getElementById('app');
    const exams = window.SHENZHEN_EXAM_ESSAYS || [];
    const meta = window.SHENZHEN_EXAM_META || {};
    if (!exams.length) {
      app.innerHTML = '<div class="empty-box"><h3>暂未载入真题资料</h3></div>';
      return;
    }
    const params = new URLSearchParams(location.search);
    const requestedYear = Number(params.get('year'));
    const selected = exams.find((exam) => exam.year === requestedYear)
      || exams.find((exam) => exam.status === 'verified')
      || exams[0];
    document.title = `${selected.year}年深圳3+证书高职高考作文｜真题拆解与例文`;
    app.innerHTML = `
      <section class="exam-hero">
        <span class="hero-kicker">SHENZHEN · 3+ CERTIFICATE · 高考作文档案</span>
        <h1>深圳3+证书<br><em>高职高考作文真题精解</em></h1>
        <p>${escapeHTML(meta.scope || '')}</p>
        <div class="exam-hero-meta">
          <span>完整原题 2020—2025</span>
          <span>2026 公开回忆主题</span>
          <span>来源核验 ${escapeHTML(meta.verifiedAt || '')}</span>
        </div>
      </section>

      <nav class="exam-year-tabs" aria-label="选择作文年份">
        ${exams.map((exam) => `
          <button type="button" class="${exam.year === selected.year ? 'active' : ''}" data-exam-year="${exam.year}">
            <b>${exam.year}</b><small>${exam.status === 'verified' ? '真题' : '回忆主题'}</small>
          </button>
        `).join('')}
      </nav>

      <article class="exam-sheet">
        <header class="exam-sheet-head">
          <div>
            <span class="exam-status ${selected.status === 'verified' ? 'verified' : 'recalled'}">${escapeHTML(selected.statusLabel)}</span>
            <h2>${escapeHTML(selected.title.replace(/^\d{4}｜/, ''))}</h2>
            <p>${escapeHTML(selected.requirements)}</p>
          </div>
          ${readLaterButton(selected.id, 'exam-read-later')}
        </header>

        <section class="exam-section exam-source-material" id="exam-prompt">
          <div class="exam-section-label">01 · ${selected.status === 'verified' ? '作文原题' : '原题核验说明'}</div>
          <blockquote>${escapeHTML(selected.prompt)}</blockquote>
          <a class="exam-source-link" href="${escapeHTML(safeExternalUrl(selected.source?.url || '#'))}" target="_blank" rel="noopener noreferrer">
            ${escapeHTML(selected.source?.title || '来源')} ↗
          </a>
          <small>${escapeHTML(selected.source?.note || '')}</small>
        </section>

        <section class="exam-section" id="exam-analysis">
          <div class="exam-section-label">02 · 材料详细拆解</div>
          <div class="exam-analysis-grid">
            ${(selected.analysis || []).map((part, index) => `
              <div><span>${String(index + 1).padStart(2, '0')}</span><h3>${escapeHTML(part.label)}</h3><p>${escapeHTML(part.text)}</p></div>
            `).join('')}
          </div>
        </section>

        <section class="exam-section" id="exam-directions">
          <div class="exam-section-label">03 · 写作方向</div>
          <div class="exam-direction-grid">
            ${(selected.directions || []).map((direction, index) => `
              <article>
                <span>立意 ${String(index + 1).padStart(2, '0')}</span>
                <h3>${escapeHTML(direction.title)}</h3>
                <blockquote>${escapeHTML(direction.thesis)}</blockquote>
                <p>${escapeHTML(direction.logic)}</p>
              </article>
            `).join('')}
          </div>
        </section>

        <section class="exam-section exam-outline" id="exam-outline">
          <div class="exam-section-label">04 · 高分提纲</div>
          <h3>${escapeHTML(selected.outline?.central || '')}</h3>
          <ol>${(selected.outline?.parts || []).map((part) => `<li>${escapeHTML(part)}</li>`).join('')}</ol>
          <p><b>让步反驳：</b>${escapeHTML(selected.outline?.counter || '')}</p>
        </section>

        <section class="exam-section" id="exam-paragraphs">
          <div class="exam-section-label">05 · 可直接使用的例段</div>
          <div class="exam-paragraph-grid">
            ${(selected.paragraphs || []).map((part) => `
              <article><b>${escapeHTML(part.label)}</b><p>${escapeHTML(part.text)}</p></article>
            `).join('')}
          </div>
        </section>

        <section class="exam-section exam-model-essay" id="exam-essay">
          <div class="exam-section-label">06 · 完整例文</div>
          <h3>${escapeHTML(selected.essay?.title || '')}</h3>
          <div>${(selected.essay?.paragraphs || []).map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}</div>
        </section>

        <section class="exam-section exam-sentence-section" id="exam-sentences">
          <div class="exam-section-label">07 · 可迁移句段</div>
          <div class="exam-sentence-grid">
            ${(selected.sentenceBank || []).map((sentence) => `
              <blockquote><p>“${escapeHTML(sentence.text)}”</p><small>${escapeHTML(sentence.use)}</small></blockquote>
            `).join('')}
          </div>
        </section>

        <section class="exam-section exam-mistake-list" id="exam-mistakes">
          <div class="exam-section-label">08 · 常见失分点</div>
          <ul>${(selected.mistakes || []).map((mistake) => `<li>${escapeHTML(mistake)}</li>`).join('')}</ul>
        </section>
      </article>

      <section class="exam-source-footer">
        <h2>核验来源</h2>
        <div>
          ${(meta.sources || []).map((source) => `
            <a href="${escapeHTML(safeExternalUrl(source.url))}" target="_blank" rel="noopener noreferrer">
              <b>${escapeHTML(source.title)} ↗</b><span>${escapeHTML(source.note || '')}</span>
            </a>
          `).join('')}
        </div>
      </section>
    `;

    document.querySelector('.exam-year-tabs').addEventListener('click', (event) => {
      const button = event.target.closest('[data-exam-year]');
      if (!button) return;
      navigatePage(`shenzhen-exam.html?year=${encodeURIComponent(button.dataset.examYear)}`);
    });
    updateFavoriteButtons();
  }

  function essayBankFavoriteId(itemId) {
    return `essay-bank:${itemId}`;
  }

  function essayBankCategory(categoryId) {
    return window.ESSAY_BANK?.categories.find((category) => category.id === categoryId) || null;
  }

  function essayBankCard(item, index) {
    const category = essayBankCategory(item.categoryId);
    return `
      <article class="essay-bank-card" style="--bank-accent:${category?.accent || '#4f5e68'};--bank-soft:${category?.soft || '#eef1f3'}" data-href="essay-bank-detail.html?id=${encodeURIComponent(item.id)}">
        <span class="essay-bank-card-index">${String(index + 1).padStart(4, '0')}</span>
        <div class="essay-bank-card-main">
          <div class="essay-bank-card-meta">
            <span>${escapeHTML(item.categoryLabel)}</span>
            <small>${escapeHTML(item.angleLabel)} · ${escapeHTML(item.styleLabel)}</small>
          </div>
          <h3>${escapeHTML(item.shortTitle)}</h3>
          <p>${escapeHTML(item.brief)}</p>
          <div class="essay-bank-card-tags">
            <i>800+ 字原创范文</i>
            <i>配套素材与提纲</i>
          </div>
        </div>
        <div class="essay-bank-card-side">
          ${readLaterButton(essayBankFavoriteId(item.id))}
          <b>查看详情 →</b>
        </div>
      </article>
    `;
  }

  function renderEssayBank() {
    const app = document.getElementById('app');
    const bank = window.ESSAY_BANK;
    if (!bank) {
      app.innerHTML = '<div class="empty-box"><i>!</i><h3>作文题材库未加载</h3><p>请刷新页面重试。</p></div>';
      return;
    }
    const params = new URLSearchParams(location.search);
    state.essayBankCategory = params.get('category') || 'all';
    state.essayBankSubtheme = params.get('subtheme') || 'all';
    state.essayBankAngle = params.get('angle') || 'all';
    state.essayBankStyle = params.get('style') || 'all';
    state.essayBankQuery = params.get('q') || '';
    state.essayBankVisible = 48;
    document.title = '6000篇作文题材库｜亲情、友情、科技创新分类素材与范文';

    app.innerHTML = `
      <section class="essay-bank-hero">
        <div>
          <span class="hero-kicker">HIGH SCHOOL WRITING BANK · 原创变式题库</span>
          <h1>高中作文题材库</h1>
          <p>按主题层级整理 6000 个题目，每题配套写作材料、审题判断、结构提纲与 800 字以上原创范文。</p>
        </div>
        <div class="essay-bank-stats" aria-label="题库统计">
          <div><b>${bank.total.toLocaleString('zh-CN')}</b><span>个不同题目</span></div>
          <div><b>${bank.categories.length}</b><span>个大类</span></div>
          <div><b>800+</b><span>字原创范文</span></div>
        </div>
      </section>

      <section class="essay-bank-controls" aria-label="题库筛选">
        <div class="essay-bank-section-head">
          <div><h2>筛选题目</h2></div>
        </div>
        <form class="essay-bank-filter-form" id="essayBankFilterForm">
          <label class="essay-bank-search">
            <i>⌕</i>
            <input id="essayBankQuery" type="search" value="${escapeHTML(state.essayBankQuery)}" autocomplete="off" placeholder="搜索：45°人生、前额叶友好、姐姐、友情、AI写作、航天精神…">
            <button type="button" id="essayBankClear" ${state.essayBankQuery ? '' : 'hidden'}>清空</button>
          </label>
          <label><span>大主题</span><select id="essayBankCategory"><option value="all">全部主题</option>${bank.categories.map((category) => `<option value="${category.id}" ${category.id === state.essayBankCategory ? 'selected' : ''}>${escapeHTML(category.label)}</option>`).join('')}</select></label>
          <label><span>小题型</span><select id="essayBankSubtheme"></select></label>
          <label><span>写作角度</span><select id="essayBankAngle"><option value="all">全部角度</option>${bank.angles.map((angle) => `<option value="${angle.id}">${escapeHTML(angle.label)}</option>`).join('')}</select></label>
          <label><span>范文文体</span><select id="essayBankStyle"><option value="all">全部文体</option>${bank.styles.map((style) => `<option value="${style.id}">${escapeHTML(style.label)}</option>`).join('')}</select></label>
        </form>
      </section>

      <div class="essay-bank-results-head">
        <div><h2 id="essayBankResultTitle">题目清单</h2></div>
        <b id="essayBankCount">正在整理…</b>
      </div>
      <section class="essay-bank-list" id="essayBankList"></section>
      <div class="essay-bank-load-row">
        <button class="soft-btn" id="essayBankMore" type="button">加载更多题目</button>
      </div>
    `;

    const categorySelect = document.getElementById('essayBankCategory');
    const subthemeSelect = document.getElementById('essayBankSubtheme');
    const angleSelect = document.getElementById('essayBankAngle');
    const styleSelect = document.getElementById('essayBankStyle');
    const queryInput = document.getElementById('essayBankQuery');
    const clearButton = document.getElementById('essayBankClear');
    const resultTitle = document.getElementById('essayBankResultTitle');
    const countNode = document.getElementById('essayBankCount');
    const listNode = document.getElementById('essayBankList');
    const moreButton = document.getElementById('essayBankMore');
    let debounceTimer = null;

    const currentCategory = () => bank.categories.find((category) => category.id === state.essayBankCategory);
    const updateUrl = () => {
      const next = new URLSearchParams();
      if (state.essayBankQuery) next.set('q', state.essayBankQuery);
      if (state.essayBankCategory !== 'all') next.set('category', state.essayBankCategory);
      if (state.essayBankSubtheme !== 'all') next.set('subtheme', state.essayBankSubtheme);
      if (state.essayBankAngle !== 'all') next.set('angle', state.essayBankAngle);
      if (state.essayBankStyle !== 'all') next.set('style', state.essayBankStyle);
      const suffix = next.toString() ? `?${next.toString()}` : '';
      history.replaceState({ page: 'essayBank' }, '', `essay-bank.html${suffix}`);
    };
    const fillSubthemes = () => {
      const category = currentCategory();
      const items = category
        ? bank.items.filter((item) => item.categoryId === category.id)
        : bank.items;
      const subthemes = Array.from(new Set(items.map((item) => item.subtheme)));
      if (state.essayBankSubtheme !== 'all' && !subthemes.includes(state.essayBankSubtheme)) {
        state.essayBankSubtheme = 'all';
      }
      subthemeSelect.innerHTML = `<option value="all">全部小题型</option>${subthemes.map((subtheme) => `<option value="${escapeHTML(subtheme)}">${escapeHTML(subtheme)}</option>`).join('')}`;
      subthemeSelect.value = state.essayBankSubtheme;
    };
    const filteredItems = () => {
      let items;
      if (state.essayBankQuery.trim()) {
        items = bank.search(state.essayBankQuery, bank.total);
      } else {
        const variants = bank.styles.length;
        items = bank.items.slice().sort((left, right) => {
          const leftVariant = left.angleIndex * variants + left.styleIndex;
          const rightVariant = right.angleIndex * variants + right.styleIndex;
          if (leftVariant !== rightVariant) return leftVariant - rightVariant;
          const leftSeed = left.subthemeIndex * bank.categories.length + left.categoryIndex;
          const rightSeed = right.subthemeIndex * bank.categories.length + right.categoryIndex;
          return leftSeed - rightSeed;
        });
      }
      if (state.essayBankCategory !== 'all') items = items.filter((item) => item.categoryId === state.essayBankCategory);
      if (state.essayBankSubtheme !== 'all') items = items.filter((item) => item.subtheme === state.essayBankSubtheme);
      if (state.essayBankAngle !== 'all') items = items.filter((item) => item.angleId === state.essayBankAngle);
      if (state.essayBankStyle !== 'all') items = items.filter((item) => item.styleId === state.essayBankStyle);
      return items;
    };
    const renderResults = () => {
      const items = filteredItems();
      const visible = items.slice(0, state.essayBankVisible);
      const category = currentCategory();
      const titleParts = [category?.label || '全部主题'];
      if (state.essayBankSubtheme !== 'all') titleParts.push(state.essayBankSubtheme);
      if (state.essayBankQuery.trim()) titleParts.push(`搜索“${state.essayBankQuery.trim()}”`);
      resultTitle.textContent = titleParts.join(' · ');
      countNode.textContent = `${items.length.toLocaleString('zh-CN')} 个题目`;
      listNode.innerHTML = visible.length
        ? visible.map(essayBankCard).join('')
        : `<div class="empty-box"><i>题</i><h3>当前条件下没有题目</h3><p>减少一个筛选条件，或换一个主题词再试。</p></div>`;
      moreButton.hidden = visible.length >= items.length;
      moreButton.textContent = `继续加载 · 还有 ${Math.max(0, items.length - visible.length).toLocaleString('zh-CN')} 题`;
      updateFavoriteButtons();
    };
    const applyFilterChange = () => {
      state.essayBankVisible = 48;
      updateUrl();
      renderResults();
    };

    fillSubthemes();
    angleSelect.value = state.essayBankAngle;
    styleSelect.value = state.essayBankStyle;
    renderResults();

    categorySelect.addEventListener('change', () => {
      state.essayBankCategory = categorySelect.value || 'all';
      state.essayBankSubtheme = 'all';
      fillSubthemes();
      applyFilterChange();
    });
    subthemeSelect.addEventListener('change', () => {
      state.essayBankSubtheme = subthemeSelect.value;
      applyFilterChange();
    });
    angleSelect.addEventListener('change', () => {
      state.essayBankAngle = angleSelect.value;
      applyFilterChange();
    });
    styleSelect.addEventListener('change', () => {
      state.essayBankStyle = styleSelect.value;
      applyFilterChange();
    });
    queryInput.addEventListener('input', () => {
      clearButton.hidden = !queryInput.value.trim();
      window.clearTimeout(debounceTimer);
      debounceTimer = window.setTimeout(() => {
        state.essayBankQuery = queryInput.value.trim();
        applyFilterChange();
      }, 55);
    });
    document.getElementById('essayBankFilterForm').addEventListener('submit', (event) => {
      event.preventDefault();
      state.essayBankQuery = queryInput.value.trim();
      applyFilterChange();
    });
    clearButton.addEventListener('click', () => {
      queryInput.value = '';
      state.essayBankQuery = '';
      clearButton.hidden = true;
      applyFilterChange();
      queryInput.focus();
    });
    moreButton.addEventListener('click', () => {
      state.essayBankVisible += 48;
      renderResults();
    });
  }

  function renderEssayBankDetail() {
    const app = document.getElementById('app');
    const bank = window.ESSAY_BANK;
    const id = new URLSearchParams(location.search).get('id') || '';
    const full = bank?.build(id);
    if (!full) {
      app.innerHTML = '<div class="empty-box"><i>!</i><h3>没有找到这道作文题</h3><p><a href="essay-bank.html">返回作文题材库 →</a></p></div>';
      return;
    }
    const category = essayBankCategory(full.categoryId);
    const favoriteId = essayBankFavoriteId(full.id);
    const related = bank.items
      .filter((item) => item.id !== full.id && (item.subtheme === full.subtheme || (item.categoryId === full.categoryId && item.subthemeIndex === full.subthemeIndex)))
      .slice(0, 4);
    document.title = `${full.shortTitle}｜作文题材库`;
    app.innerHTML = `
      <article class="essay-bank-detail" style="--bank-accent:${category?.accent || '#4f5e68'};--bank-soft:${category?.soft || '#eef1f3'}">
        <header class="essay-bank-detail-hero">
          <div class="essay-bank-detail-crumb">
            <a href="essay-bank.html">作文题材库</a><span>→</span>
            <a href="essay-bank.html?category=${encodeURIComponent(full.categoryId)}">${escapeHTML(full.categoryLabel)}</a>
            <span>→</span><b>${escapeHTML(full.subtheme)}</b>
          </div>
          <div class="essay-bank-detail-title">
            <div>
              <span>${escapeHTML(full.categoryLabel)} · ${escapeHTML(full.angleLabel)} · ${escapeHTML(full.styleLabel)}</span>
              <h1>${escapeHTML(full.shortTitle)}</h1>
              <p>${escapeHTML(full.thesis)}</p>
            </div>
            <div class="essay-bank-detail-actions">
              ${readLaterButton(favoriteId)}
              ${collectionButton(favoriteId)}
              <button type="button" id="copyEssayBankText">复制完整范文</button>
            </div>
          </div>
          <div class="essay-bank-detail-meta">
            <span><b>${full.charCount}</b> 字原创范文</span>
            <span><b>${full.outline.length}</b> 层结构提纲</span>
            <span><b>${full.highlights.length}</b> 条写作亮点</span>
            <span>题库编号：${escapeHTML(full.id)}</span>
          </div>
        </header>

        <div class="essay-bank-detail-layout">
          <aside class="essay-bank-detail-toc">
            <b>本页内容</b>
            <a href="#bankPrompt">01 作文原题</a>
            <a href="#bankMaterial">02 素材与审题</a>
            <a href="#bankOutline">03 结构提纲</a>
            <a href="#bankEssay">04 完整范文</a>
            <a href="#bankGuide">05 写法提炼</a>
            <a href="#bankRelated">06 相关变式</a>
          </aside>

          <div class="essay-bank-detail-body">
            <section class="essay-bank-detail-section" id="bankPrompt">
              <span class="essay-bank-section-kicker">01 · PROMPT</span>
              <h2>作文原题</h2>
              <div class="essay-bank-prompt-box">
                <p>${escapeHTML(full.prompt)}</p>
                <div><span>不少于 800 字</span><span>${escapeHTML(full.styleLabel)}</span><span>${escapeHTML(full.categoryLabel)}</span></div>
              </div>
            </section>

            <section class="essay-bank-detail-section" id="bankMaterial">
              <span class="essay-bank-section-kicker">02 · MATERIAL &amp; THINKING</span>
              <h2>思考与审题</h2>
              <div class="essay-bank-material-box">
                <small>思考起点</small>
                <p>${escapeHTML(full.material)}</p>
              </div>
              <div class="essay-bank-thinking-grid">
                <article><b>中心论述方向</b><p>${escapeHTML(full.thesis)}</p></article>
                <article><b>核心写作对象</b><p>围绕“${escapeHTML(full.subtheme)}”，从“${escapeHTML(full.motif)}”切入，连接个人经验与社会现实。</p></article>
                <article><b>引用与转译</b><p>${escapeHTML(full.quoteText)}——${escapeHTML(full.quoteSource)}。引用后必须解释它如何回应本题，不能只作装饰。</p></article>
                <article><b>避免空洞</b><p>至少写清一个具体场景、一层关系矛盾和一条行动路径，不用“非常重要”“意义重大”代替论证。</p></article>
              </div>
            </section>

            <section class="essay-bank-detail-section" id="bankOutline">
              <span class="essay-bank-section-kicker">03 · OUTLINE</span>
              <h2>结构提纲</h2>
              <ol class="essay-bank-outline">
                ${full.outline.map((part) => `<li><b>${escapeHTML(part.heading)}</b><p>${escapeHTML(part.text)}</p></li>`).join('')}
              </ol>
            </section>

            <section class="essay-bank-detail-section essay-bank-model" id="bankEssay">
              <div class="essay-bank-model-head">
                <div><span class="essay-bank-section-kicker">04 · MODEL ESSAY</span><h2>${escapeHTML(full.styleLabel)}范文</h2></div>
                <b>${full.charCount} 字 · 原创</b>
              </div>
              <div class="essay-bank-essay-body">
                ${full.paragraphs.map((paragraph) => `<p>${escapeHTML(paragraph)}</p>`).join('')}
              </div>
            </section>

            <section class="essay-bank-detail-section" id="bankGuide">
              <span class="essay-bank-section-kicker">05 · WRITING GUIDE</span>
              <h2>写法提炼与迁移提醒</h2>
              <ul class="essay-bank-highlights">
                ${full.highlights.map((highlight) => `<li>${escapeHTML(highlight)}</li>`).join('')}
              </ul>
              <p class="essay-bank-final-tip">${escapeHTML(full.finalTip)}</p>
              <p class="essay-bank-source-note">${escapeHTML(full.sourceNote)}</p>
            </section>

            <section class="essay-bank-detail-section" id="bankRelated">
              <span class="essay-bank-section-kicker">06 · RELATED</span>
              <h2>同题变式与延伸训练</h2>
              <div class="essay-bank-related-grid">
                ${related.map((item) => `
                  <a href="essay-bank-detail.html?id=${encodeURIComponent(item.id)}">
                    <small>${escapeHTML(item.angleLabel)} · ${escapeHTML(item.styleLabel)}</small>
                    <b>${escapeHTML(item.shortTitle)}</b>
                    <span>打开范文 →</span>
                  </a>
                `).join('')}
              </div>
            </section>
          </div>
        </div>
      </article>
    `;
    document.getElementById('copyEssayBankText')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(`${full.shortTitle}\n\n${full.essay}`);
        showToast('完整范文已复制');
      } catch {
        showToast('复制失败，请手动选择正文');
      }
    });
    recordRecent(favoriteId);
    updateFavoriteButtons();
  }

  function localAssistantResults(query, limit = 8) {
    const raw = String(query || '').trim();
    if (!raw) return [];
    const results = [];
    const seen = new Set();
    const add = (entry) => {
      const key = `${entry.href}|${normalizeSearch(entry.title)}`;
      if (!entry.title || seen.has(key)) return;
      seen.add(key);
      results.push(entry);
    };

    (window.ESSAY_BANK?.search(raw, Math.min(8, limit)) || []).forEach((item) => {
      add({
        badge: `作文题 · ${item.categoryLabel}`,
        title: item.shortTitle,
        snippet: item.brief,
        href: `essay-bank-detail.html?id=${encodeURIComponent(item.id)}`
      });
    });
    rankedSearchItems(raw).slice(0, 8).forEach((item) => {
      const split = splitCardTitle(item);
      add({
        badge: resultTypeLabel(item),
        title: item.type === 'quote' ? item.quoteText : split.title,
        snippet: item.summary || item.subtitle || item.model || '',
        href: item.type === 'exam-essay'
          ? `shenzhen-exam.html?year=${encodeURIComponent(item.examYear)}`
          : `detail.html?id=${encodeURIComponent(item.id)}`
      });
    });
    state.entrepreneurs
      .map((entry) => ({ entry, score: entrepreneurScore(entry, raw) }))
      .filter(({ score }) => score > 0)
      .sort((left, right) => right.score - left.score)
      .slice(0, 4)
      .forEach(({ entry }) => {
        const profile = entrepreneurProfile(entry);
        add({
          badge: '人物素材',
          title: entry.name,
          snippet: profile.thesis,
          href: `entrepreneur.html?id=${encodeURIComponent(entry.id)}`
        });
      });
    (window.RHETORIC_BANK || [])
      .filter((tool) => normalizeSearch([
        tool.name,
        tool.group,
        tool.cue,
        tool.example,
        tool.definition
      ].join(' ')).includes(normalizeSearch(raw)))
      .slice(0, 4)
      .forEach((tool) => {
        add({
          badge: '修辞例句',
          title: `${tool.name}：${tool.cue}`,
          snippet: `${tool.example}——${tool.source}`,
          href: `detail.html?id=${encodeURIComponent(`rhetoric-guide-${tool.id}`)}`
        });
      });
    return results.slice(0, limit);
  }

  function buildFreeAssistantAnswer(mode, query) {
    const results = localAssistantResults(query, 7);
    const first = results[0];
    const topic = query || '所给主题';
    if (mode === 'outline') {
      const evidence = results.slice(0, 3).map((item) => item.title).join('、') || topic;
      return {
        title: `“${topic}”审题与提纲`,
        sections: [
          { label: '中心论点', text: `围绕“${topic}”，真正的关键不只是表达态度，而是在具体处境中作出有代价、有边界的判断。` },
          { label: '开头方向', text: `从“${evidence}”中的一个具体人物、选择或现实现象切入，先提出问题，再亮出中心论点。` },
          { label: '分论点一', text: '从个人选择写起：人在现实压力中如何判断，又如何承担选择带来的结果。' },
          { label: '分论点二', text: '放到他人与社会层面：个人行为怎样影响信任、规则和公共责任。' },
          { label: '反方与边界', text: `承认“${topic}”可能受到环境、资源和制度限制，避免把所有结果简单归结为个人态度。` },
          { label: '结尾落点', text: `回到中职生的学习、劳动、职业选择与网络表达，提出今天能够完成的一步行动。` }
        ],
        results
      };
    }
    if (mode === 'structure') {
      return {
        title: `“${topic}”议论文结构模板`,
        sections: [
          { label: '一、起', text: `用一个人物瞬间或现实矛盾引出“${topic}”，在 80 字内提出中心问题。` },
          { label: '二、释', text: '界定核心概念，说明它包含什么、不包含什么，避免口号化。' },
          { label: '三、证', text: '写两个层次不同的事例：一个来自人物选择，一个来自现实生活或公共议题。' },
          { label: '四、辨', text: '主动写出反方最有力的质疑，承认合理处，再说明条件和边界。' },
          { label: '五、联', text: '联系青年、中职学习、劳动实践或职业责任，作出具体而不空泛的迁移。' },
          { label: '六、结', text: '回扣开头画面和中心论点，用行动方向收束全文。' }
        ],
        results
      };
    }
    if (mode === 'paragraph') {
      const anchor = first?.title || topic;
      return {
        title: `“${topic}”可直接仿写的例段`,
        sections: [
          { label: '叙例', text: `谈到${anchor}，人们容易只看见结果，却忽略他在关键处境中怎样作出选择。真正值得分析的，不是标签化的赞美，而是他看清了什么条件，又承担了哪些代价。` },
          { label: '议例', text: `由此可见，“${topic}”从来不是一句轻飘飘的态度。它要求人在现实压力面前保持判断，用行动把观点兑现，并为自己的选择负责。` },
          { label: '联系青年', text: `对中职生而言，这种思考也可以落在技能训练、团队合作、劳动实践和未来岗位选择中：先把一件具体的事做扎实，再谈责任与理想。` }
        ],
        results
      };
    }
    if (mode === 'path') {
      return {
        title: `围绕“${topic}”的六步学习路径`,
        sections: [
          { label: '第 1 步 · 看真题', text: '进入三加证书真题，观察题目要求与评分方向。', href: 'shenzhen-exam.html' },
          { label: '第 2 步 · 选题材', text: `从作文题材库筛选“${topic}”相关题目和人物。`, href: `essay-bank.html${query ? `?q=${encodeURIComponent(query)}` : ''}` },
          { label: '第 3 步 · 搭结构', text: '使用写作指导中的审题与结构模板。', href: 'guide.html' },
          { label: '第 4 步 · 读范文', text: '阅读写作工坊中的完整例文，比较不同写法。', href: 'writing.html' },
          { label: '第 5 步 · 仿例段', text: '仿照例段结构完成一段 180—220 字的论证。', href: 'writing.html' },
          { label: '第 6 步 · 再修改', text: '保存到稍后再读，回到本题库做同题变式。', href: 'favorites.html' }
        ],
        results
      };
    }
    return {
      title: results.length ? `“${topic}”站内检索结果` : `没有找到“${topic}”的直接结果`,
      sections: results.length
        ? [{ label: '检索结果', text: `站内找到 ${results.length} 条相关内容，已优先列出作文题、人物、企业、修辞和详情页。` }]
        : [{ label: '建议', text: '换用更短的关键词，或前往全库搜索尝试近义词。' }],
      results
    };
  }

  function aiEndpoints(path) {
    const config = window.WM_AI_CONFIG || {};
    const bases = Array.isArray(config.endpoints) && config.endpoints.length
      ? config.endpoints
      : [config.endpoint];
    return bases
      .map((endpoint) => String(endpoint || '').trim().replace(/\/+$/, ''))
      .filter(Boolean)
      .map((endpoint) => `${endpoint}${path}`);
  }

  async function fetchAiQuota() {
    const endpoints = aiEndpoints('/status');
    const baseFallback = {
      available: false,
      degraded: false,
      dailyLimit: window.WM_AI_CONFIG?.dailyLimit || 10,
      used: 0,
      remaining: window.WM_AI_CONFIG?.dailyLimit || 10,
      cacheHit: false
    };
    const cacheKey = `wm_ai_quota_v1_${state.account || ''}`;
    let lastKnown = null;
    try {
      lastKnown = JSON.parse(localStorage.getItem(cacheKey) || 'null');
    } catch {
      lastKnown = null;
    }
    if (!endpoints.length || !state.account) return baseFallback;
    for (const endpoint of endpoints) {
      for (let attempt = 0; attempt < 2; attempt += 1) {
        const controller = new AbortController();
        const timer = window.setTimeout(() => controller.abort(), 6000);
        try {
          const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: controller.signal,
            body: JSON.stringify({ account: state.account })
          });
          const data = await response.json();
          if (response.ok && data?.ok) {
            const quota = { ...baseFallback, ...data, available: true, degraded: false, endpoint };
            try {
              localStorage.setItem(cacheKey, JSON.stringify({ ...quota, savedAt: Date.now() }));
            } catch {
              // 本地状态不可用时仍以云端状态为准。
            }
            return quota;
          }
        } catch {
          // 自动尝试下一个接口。
        } finally {
          window.clearTimeout(timer);
        }
      }
    }
    return lastKnown
      ? { ...baseFallback, ...lastKnown, available: true, degraded: true }
      : { ...baseFallback, degraded: true };
  }

  async function requestDeepAi(mode, question, context, minChars) {
    const endpoints = aiEndpoints('/chat');
    if (!endpoints.length) {
      return {
        ok: false,
        code: 'not_configured',
        message: '深度 AI 服务尚未连接，当前可使用免费不限量功能。'
      };
    }
    const payload = JSON.stringify({
      account: state.account,
      mode,
      question,
      minChars,
      context: context.map((item) => ({
        title: item.title,
        snippet: String(item.snippet || '').slice(0, 220),
        href: item.href,
        badge: item.badge
      }))
    });
    const totalTimeout = window.WM_AI_CONFIG?.requestTimeoutMs || 150000;
    const attemptTimeout = Math.max(45000, Math.min(75000, Math.floor(totalTimeout / endpoints.length)));
    let lastResult = null;
    for (const endpoint of endpoints) {
      for (let attempt = 0; attempt < 2; attempt += 1) {
        const controller = new AbortController();
        const timer = window.setTimeout(() => controller.abort(), attemptTimeout);
        try {
          const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: controller.signal,
            body: payload
          });
          const data = await response.json();
          if (response.ok && data?.ok) return data;
          lastResult = {
            ok: false,
            code: data?.code || '',
            message: data?.message || 'AI 服务暂时不可用'
          };
          if (response.status === 429 || data?.code === 'daily_limit_reached') return lastResult;
        } catch (error) {
          lastResult = {
            ok: false,
            message: error.name === 'AbortError'
              ? 'AI 响应超时，系统正在自动重连，请稍后重试'
              : '网络连接波动，系统正在切换备用接口'
          };
        } finally {
          window.clearTimeout(timer);
        }
      }
    }
    return lastResult || {
      ok: false,
      message: 'AI 服务正在自动重连，请稍后重试'
    };
  }

  function renderAiAssistant() {
    const app = document.getElementById('app');
    const dailyLimit = window.WM_AI_CONFIG?.dailyLimit || 10;
    document.title = 'AI 写作助教｜免费学习工具与深度问答';
    app.innerHTML = `
      <header class="people-hero ai-hero">
        <div><h1>AI 写作助教</h1></div>
        <div class="people-hero-badge">${dailyLimit} 次<br>每日额度</div>
      </header>
      <nav class="ai-layer-tabs" aria-label="AI 功能层级">
        <button type="button" class="active" data-ai-tab="free">
          <span>01</span><b>免费不限量</b><small>站内检索与写作模板</small>
        </button>
        <button type="button" data-ai-tab="deep">
          <span>02</span><b>大模型深度服务</b><small>问答 · 批改 · 人物分析</small>
        </button>
      </nav>
      <section class="ai-panel" id="aiFreePanel">
        <div class="ai-panel-head">
          <div><h2>免费不限量工具</h2></div>
          <span class="ai-free-chip">永久免费 · 不计额度</span>
        </div>
        <div class="ai-free-tools">
          <a href="search.html"><i>搜</i><b>全库搜索</b></a>
          <a href="essay-bank.html"><i>题</i><b>作文题筛选</b></a>
          <a href="rhetoric.html"><i>辞</i><b>修辞例句检索</b></a>
          <a href="poetry.html"><i>诗</i><b>古诗词分类检索</b></a>
          <a href="guide.html"><i>导</i><b>写作模板</b></a>
          <a href="favorites.html"><i>藏</i><b>稍后再读与收藏</b></a>
        </div>
        <form class="ai-free-form" id="aiFreeForm">
          <label><span>选择功能</span>
            <select id="aiFreeMode">
              <option value="search">素材与知识检索</option>
              <option value="outline">审题与提纲模板</option>
              <option value="structure">议论文结构模板</option>
              <option value="paragraph">例段写作模板</option>
              <option value="path">学习路径推荐</option>
            </select>
          </label>
          <label class="ai-question-field"><span>输入主题或问题</span>
            <input id="aiFreeQuery" type="search" autocomplete="off" placeholder="例如：科技创新、亲情与成长、雷军的关键选择、45°人生">
          </label>
          <button type="submit">立即生成 <b>→</b></button>
        </form>
        <div class="ai-quick-words">
          ${['科技创新', '亲情与成长', '45°人生', '前额叶友好', '雷军', '古诗词'].map((word) => `<button type="button" data-ai-word="${word}">${word}</button>`).join('')}
        </div>
        <div class="ai-answer" id="aiFreeAnswer">
          <div class="ai-answer-empty"><b>免费助手已就绪</b><span>输入一个主题，直接获得站内结果或写作模板。</span></div>
        </div>
      </section>
      <section class="ai-panel" id="aiDeepPanel" hidden>
        <div class="ai-panel-head">
          <div><h2>大模型深度服务</h2></div>
          <span class="ai-quota-chip" id="aiQuotaChip">正在检测连接…</span>
        </div>
        <div class="ai-quota-board">
          <div><b id="aiQuotaRemaining">${dailyLimit}</b><span>今日剩余</span></div>
          <div><b id="aiQuotaUsed">0</b><span>今日已用</span></div>
          <div><b>${dailyLimit}</b><span>每日额度</span></div>
          <div><b>0 次</b><span>缓存命中扣除</span></div>
        </div>
        <div class="ai-service-state" id="aiServiceState">正在检测 AI 服务连接…</div>
        <form class="ai-deep-form" id="aiDeepForm">
          <div class="ai-deep-options">
            <label><span>功能类型</span>
              <select id="aiDeepMode">
                <option value="qa">自由问答</option>
                <option value="review">作文智能批改</option>
                <option value="person">深度人物分析</option>
              </select>
            </label>
            <label><span>目标字数</span>
              <input id="aiMinChars" type="number" min="100" max="3000" step="100" value="800" inputmode="numeric">
            </label>
            <span class="ai-char-count" id="aiDeepCount">0 / 3000</span>
          </div>
          <label><span>输入问题或粘贴作文</span>
            <textarea id="aiDeepQuestion" maxlength="3000" rows="8" placeholder="自由问答：输入一个具体问题；作文批改：粘贴完整作文；人物分析：输入人物和写作方向。"></textarea>
          </label>
          <button type="submit" id="aiDeepSubmit">提交深度 AI <b>→</b></button>
        </form>
        <div class="ai-answer" id="aiDeepAnswer">
          <div class="ai-answer-empty"><b>站内检索优先</b><span>系统会先查找站内素材；复杂问题才调用大模型。</span></div>
        </div>
      </section>
      <section class="ai-usage-card">
        <h2>额度与使用说明</h2>
        <div class="ai-usage-grid">
          <article><b>免费层</b><p>搜索、筛选、关联跳转、修辞与古诗词检索、审题与结构模板、例段模板、学习路径、收藏全部不限次数。</p></article>
          <article><b>字数保证</b><p>可设置 100—3000 字目标；系统会实际计数，不足时自动续写，达标后才扣额度并返回。</p></article>
          <article><b>站内优先</b><p>提问后先检索站内题库、人物、修辞、诗词和热点，只有站内结果不足时才调用大模型。</p></article>
          <article><b>使用建议</b><p>作文批改一次粘贴完整作文；自由问答尽量包含人物、主题和具体写作任务，回答会更准确。</p></article>
        </div>
      </section>
    `;

    const freePanel = document.getElementById('aiFreePanel');
    const deepPanel = document.getElementById('aiDeepPanel');
    const freeAnswer = document.getElementById('aiFreeAnswer');
    const freeMode = document.getElementById('aiFreeMode');
    const freeQuery = document.getElementById('aiFreeQuery');
    const deepAnswer = document.getElementById('aiDeepAnswer');
    const deepQuestion = document.getElementById('aiDeepQuestion');
    const deepMode = document.getElementById('aiDeepMode');
    const deepMinChars = document.getElementById('aiMinChars');
    const deepSubmit = document.getElementById('aiDeepSubmit');
    const deepCount = document.getElementById('aiDeepCount');

    const renderFreeAnswer = (mode, query) => {
      const answer = buildFreeAssistantAnswer(mode, query);
      freeAnswer.innerHTML = `
        <div class="ai-answer-head"><span>免费不限量</span><h3>${escapeHTML(answer.title)}</h3></div>
        <div class="ai-template-grid">
          ${answer.sections.map((section) => `
            ${section.href ? `<a href="${section.href}">` : '<article>'}
              <b>${escapeHTML(section.label)}</b>
              <p>${escapeHTML(section.text)}</p>
            ${section.href ? '</a>' : '</article>'}
          `).join('')}
        </div>
        ${answer.results.length ? `
          <div class="ai-result-list">
            ${answer.results.map((item) => `
              <a href="${escapeHTML(item.href)}">
                <small>${escapeHTML(item.badge)}</small>
                <b>${escapeHTML(item.title)}</b>
                <span>${escapeHTML(shortenText(item.snippet, 120))}</span>
              </a>
            `).join('')}
          </div>
        ` : ''}
      `;
    };

    const updateQuota = (quota) => {
      window.clearTimeout(aiReconnectTimer);
      const limit = quota?.dailyLimit || dailyLimit;
      const used = quota?.used || 0;
      const remaining = quota?.remaining ?? Math.max(0, limit - used);
      document.getElementById('aiQuotaChip').textContent = quota?.available && !quota?.degraded
        ? `今日剩余 ${remaining} / ${limit}`
        : quota?.available
          ? `今日剩余 ${remaining} / ${limit} · 自动重连中`
          : `每日 ${limit} 次 · 自动检测中`;
      document.getElementById('aiQuotaRemaining').textContent = remaining;
      document.getElementById('aiQuotaUsed').textContent = used;
      document.getElementById('aiServiceState').textContent = quota?.available && !quota?.degraded
        ? '深度 AI 服务已连接，站内检索优先'
        : quota?.available
          ? '主接口连接波动，已切换备用线路并自动重连'
          : '网络连接波动，系统每 8 秒自动重连；免费不限量功能可正常使用';
      if (!quota?.available || quota?.degraded) {
        aiReconnectTimer = window.setTimeout(async () => {
          if (PAGE !== 'aiAssistant') return;
          const nextQuota = await fetchAiQuota();
          if (nextQuota.available && !nextQuota.degraded) state.aiQuota = nextQuota;
          updateQuota(nextQuota);
        }, 8000);
      }
    };

    const switchTab = (tab) => {
      state.aiTab = tab;
      app.querySelectorAll('[data-ai-tab]').forEach((button) => {
        button.classList.toggle('active', button.dataset.aiTab === tab);
      });
      freePanel.hidden = tab !== 'free';
      deepPanel.hidden = tab !== 'deep';
    };
    app.querySelectorAll('[data-ai-tab]').forEach((button) => {
      button.addEventListener('click', () => switchTab(button.dataset.aiTab));
    });
    app.querySelectorAll('[data-ai-word]').forEach((button) => {
      button.addEventListener('click', () => {
        freeQuery.value = button.dataset.aiWord;
        freeQuery.focus();
      });
    });
    document.getElementById('aiFreeForm').addEventListener('submit', (event) => {
      event.preventDefault();
      const query = freeQuery.value.trim();
      if (!query) {
        freeQuery.focus();
        return;
      }
      state.aiFreeMode = freeMode.value;
      renderFreeAnswer(freeMode.value, query);
    });
    freeMode.addEventListener('change', () => {
      if (freeQuery.value.trim()) renderFreeAnswer(freeMode.value, freeQuery.value.trim());
    });
    deepQuestion.addEventListener('input', () => {
      deepCount.textContent = `${deepQuestion.value.length} / 3000`;
    });
    document.getElementById('aiDeepForm').addEventListener('submit', async (event) => {
      event.preventDefault();
      const question = deepQuestion.value.trim();
      if (!question) {
        deepQuestion.focus();
        return;
      }
      deepSubmit.disabled = true;
      deepSubmit.textContent = '正在处理…';
      const context = localAssistantResults(question, 3);
      const questionCount = [...question.matchAll(/(\d{2,4})\s*(?:字|个汉字)/g)]
        .map((match) => Number(match[1]))
        .filter((value) => value >= 100);
      const minChars = questionCount.length
        ? Math.min(3000, Math.max(...questionCount))
        : Math.max(100, Math.min(3000, Number(deepMinChars.value || 800)));
      deepAnswer.innerHTML = `
        <div class="ai-answer-head"><span>站内检索优先 · 目标不少于 ${minChars} 字</span><h3>正在整理相关内容</h3></div>
        ${context.length ? `<div class="ai-result-list">${context.slice(0, 3).map((item) => `<a href="${escapeHTML(item.href)}"><small>${escapeHTML(item.badge)}</small><b>${escapeHTML(item.title)}</b></a>`).join('')}</div>` : ''}
      `;
      const result = await requestDeepAi(deepMode.value, question, context, minChars);
      if (!result.ok) {
        deepAnswer.innerHTML = `
          <div class="ai-answer-head"><span>当前状态</span><h3>${escapeHTML(result.message || 'AI 服务暂时不可用')}</h3></div>
          ${context.length ? `
            <div class="ai-result-list">
              ${context.map((item) => `<a href="${escapeHTML(item.href)}"><small>${escapeHTML(item.badge)}</small><b>${escapeHTML(item.title)}</b><span>${escapeHTML(shortenText(item.snippet, 120))}</span></a>`).join('')}
            </div>
          ` : ''}
        `;
      } else {
        updateQuota(result.quota || state.aiQuota);
        deepAnswer.innerHTML = `
          <div class="ai-answer-head">
            <span>${result.cached ? '缓存直接返回 · 不扣次数' : '大模型深度回答'}${result.charCount ? ` · 实际 ${result.charCount} 字` : ''}${result.minChars ? ` · 要求不少于 ${result.minChars} 字` : ''}</span>
            <h3>${escapeHTML(result.title || 'AI 写作建议')}</h3>
          </div>
          <pre class="ai-deep-response">${escapeHTML(result.answer || '')}</pre>
          ${(result.sources || context).length ? `
            <div class="ai-result-list">
              ${(result.sources || context).map((item) => `<a href="${escapeHTML(item.href)}"><small>${escapeHTML(item.badge || '站内资料')}</small><b>${escapeHTML(item.title)}</b></a>`).join('')}
            </div>
          ` : ''}
        `;
      }
      deepSubmit.disabled = false;
      deepSubmit.innerHTML = '提交深度 AI <b>→</b>';
    });

    fetchAiQuota().then((quota) => {
      state.aiQuota = quota;
      updateQuota(quota);
    });
    if (!Array.isArray(window.ENTREPRENEURS) || !state.entrepreneurs.length) {
      loadScriptOnce('entrepreneurs-data.js?v=20261223-34', 'ENTREPRENEURS')
        .then(() => {
          state.entrepreneurs = Array.isArray(window.ENTREPRENEURS) ? window.ENTREPRENEURS : [];
          state.entrepreneurMap = new Map(state.entrepreneurs.map((entry) => [entry.id, entry]));
        })
        .catch(() => {});
    }
    updateFavoriteButtons();
  }

  function renderPoetry() {
    const app = document.getElementById('app');
    const params = new URLSearchParams(location.search);
    const section = params.get('section') || 'all';
    if (state.poetrySection !== section) {
      state.poetrySection = section;
      state.poetryVisible = 48;
    }
    const sectionTitles = {
      all: '古诗词总览',
      preqin: '先秦诗骚',
      tang: '唐诗',
      song: '宋词',
      shihua: '诗话文论'
    };
    const sectionMatchers = {
      preqin: /诗经|楚辞|屈原|先秦|古诗十九首|乐府/,
      tang: /唐诗|李白|杜甫|王维|白居易|杜牧|李商隐|张若虚|王勃|孟浩然/,
      song: /宋词|苏轼|辛弃疾|李清照|陆游|柳永|欧阳修|晏殊|秦观/,
      shihua: /诗话|文论|诗品|人间词话|王国维|严羽|司空图|沧浪诗话/
    };
    const classics = state.catalog
      .filter((item) => (item.categories || []).includes('classics'))
      .filter((item) => {
        if (section === 'all' || !sectionMatchers[section]) return true;
        return sectionMatchers[section].test(`${item.title} ${item.subtitle || ''} ${(item.tags || []).join(' ')}`);
      });
    const shown = classics.slice(0, state.poetryVisible);
    document.title = `${sectionTitles[section] || '古诗词'}｜古诗词资料`;
    app.innerHTML = `
      <header class="people-hero poetry-hero">
        <div><h1>${escapeHTML(sectionTitles[section] || '古诗词总览')}</h1></div>
        <div class="people-hero-badge">${classics.length} 篇<br>诗词资料</div>
      </header>
      <div class="section-head"><div><h2>${escapeHTML(sectionTitles[section] || '古诗词总览')}</h2></div></div>
      <section class="material-grid poetry-grid">${shown.map(materialCard).join('')}</section>
      <div class="load-row"><button class="soft-btn" id="poetryMore" type="button" ${shown.length >= classics.length ? 'hidden' : ''}>加载更多古诗词</button></div>
    `;
    document.getElementById('poetryMore')?.addEventListener('click', () => {
      state.poetryVisible += 48;
      renderPoetry();
    });
    updateFavoriteButtons();
  }

  function renderHotspots() {
    const app = document.getElementById('app');
    const hotspots = state.catalog.filter((item) => item.type === 'hotspot');
    const requestedCategory = new URLSearchParams(location.search).get('category');
    state.liveNewsCategory = LIVE_NEWS_CATEGORIES.some((category) => category.id === requestedCategory)
      ? requestedCategory
      : 'all';
    document.title = '每日时政热点素材库｜实时公开资讯与高中议论文写作';
    app.innerHTML = `
      <section class="people-hero hotspot-hero">
        <div>
          <span class="hero-kicker">AUTHORITATIVE NEWS · 权威媒体资讯</span>
          <h1>实时资讯与本周热榜</h1>
          <p>资讯直接来自上述三家媒体，每条保留原始报道链接。</p>
        </div>
        <div class="people-hero-badge">本周<br>TOP 20</div>
      </section>
      <section class="weekly-hot-board">
        <header><h2>本周热榜</h2><a href="monthly.html">本月热点库 →</a></header>
        <ol id="weeklyHotList"></ol>
      </section>
      <div class="section-head news-heading">
        <div>
          <h2>最新资讯</h2>
          <p id="liveNewsStatus">正在联网读取国内公开资讯…</p>
        </div>
        <button class="soft-btn" id="refreshLiveNews" type="button">刷新 ↻</button>
      </div>
      <nav class="live-news-category-bar" id="liveNewsCategories" aria-label="资讯内容分类">
        <button class="active" type="button" data-news-category="all" aria-pressed="true">
          <span>全部</span><small>0</small>
        </button>
        ${LIVE_NEWS_CATEGORIES.map((category) => `
          <button type="button" data-news-category="${category.id}" aria-pressed="false">
            <span>${escapeHTML(category.label)}</span><small>0</small>
          </button>
        `).join('')}
      </nav>
      <section class="live-news-list" id="liveNewsList"></section>
      <div class="section-head">
        <div><h2>时政写作素材</h2></div>
        <a href="discover.html?cat=current">查看全部 →</a>
      </div>
      <section class="material-grid hotspot-grid">${hotspots.map(materialCard).join('')}</section>
    `;
    document.getElementById('liveNewsCategories').addEventListener('click', (event) => {
      const button = event.target.closest('[data-news-category]');
      if (!button || button.disabled) return;
      state.liveNewsCategory = button.dataset.newsCategory || 'all';
      renderLiveNews();
    });
    document.getElementById('refreshLiveNews').addEventListener('click', () => loadLiveNews(true));
    renderWeeklyHot();
    renderLiveNews();
    loadLiveNews(false);
  }

  function renderGuide() {
    const app = document.getElementById('app');
    document.title = '高中议论文写作指导｜从人物素材到高分例段';
    app.innerHTML = `
      <article class="guide-article">
        <header class="guide-article-hero">
          <span class="hero-kicker">WRITING GUIDE · 高中议论文</span>
          <h1>从人物素材到高分例段：<br>一篇真正能带着学生写的指导</h1>
          <p>先审题，再找人物中的矛盾；先有思维，再组织语言。下方目录均可直接跳转到对应训练。</p>
          <div class="guide-hero-actions">
            <a class="soft-btn" href="entrepreneurs.html">进入 600 位企业家素材库</a>
            <a class="soft-btn" href="discover.html?cat=writing">打开写作范文库</a>
          </div>
        </header>

        <div class="guide-layout">
          <aside class="guide-toc">
            <b>本篇目录</b>
            <a href="#guide-topic">01 审题与立意</a>
            <a href="#guide-thinking">02 思维开导</a>
            <a href="#guide-material">03 人物素材五步法</a>
            <a href="#guide-paragraph">04 例段拆解</a>
            <a href="#guide-errors">05 常见误区</a>
            <a href="#guide-practice">06 迁移训练与跳转</a>
          </aside>
          <div class="guide-content">
            <section id="guide-topic" class="guide-section">
              <span class="guide-number">01</span>
              <h2>先审题：把大主题拆成可论证的问题</h2>
              <p>看到“创新、责任、坚持、选择”等主题，不要立刻背人物。先圈出题目中的对象、情境、矛盾和任务，再把宽泛主题改写成一个可以回答的问题。</p>
              <div class="guide-three-grid">
                <div><b>是什么</b><p>界定关键词：题目说的“创新”是技术突破、方法改良还是观念更新？</p></div>
                <div><b>为什么</b><p>说明价值与机制：它解决什么问题，又依赖哪些条件？</p></div>
                <div><b>怎么办</b><p>提出行动：个人、学校、企业或平台分别应承担什么？</p></div>
              </div>
              <div class="guide-callout"><b>示例改写</b><p>原题：“论创新。” → 可论证问题：“真正的创新为什么既需要突破，也需要长期积累与责任边界？”</p></div>
            </section>

            <section id="guide-thinking" class="guide-section">
              <span class="guide-number">02</span>
              <h2>思维开导：让文章从“正确”走向“深刻”</h2>
              <div class="guide-thinking-list">
                <div><b>向深处问一层</b><p>不满足“他很努力”，继续追问：他为什么这样选择？这个选择解决了什么别人没有解决的问题？</p></div>
                <div><b>向反面问一句</b><p>如果努力方向错了怎么办？如果技术效率伤害了公平怎么办？承认反方合理处，再限定自己的观点。</p></div>
                <div><b>向现实落一步</b><p>把人物故事带回校园、平台、消费或 AI 时代：我们今天能采取什么具体行动？</p></div>
                <div><b>向概念辨一次</b><p>区分“出名与成功”“速度与效率”“流量与价值”“自由与责任”，定义越清楚，议论越准确。</p></div>
              </div>
              <div class="guide-links-row">
                <a href="detail.html?id=topic-ai-writing"><b>AI 写作专题</b><span>工具、诚信与人的责任 →</span></a>
                <a href="discover.html?cat=thinking"><b>思辨方法</b><span>因果、证据、让步反驳 →</span></a>
              </div>
            </section>

            <section id="guide-material" class="guide-section">
              <span class="guide-number">03</span>
              <h2>人物素材五步法：把“生平”改造成“论据”</h2>
              <div class="five-step">
                <div><b>1. 背景</b><span>人物面对什么限制？</span></div>
                <div><b>2. 选择</b><span>哪一个决定最关键？</span></div>
                <div><b>3. 行动</b><span>做了什么可观察的事？</span></div>
                <div><b>4. 代价</b><span>放弃或承担了什么？</span></div>
                <div><b>5. 意义</b><span>回应了什么公共问题？</span></div>
              </div>
              <p>同一人物可以适配不同题目，但必须重新选择材料侧面。以“科技企业家”为例：谈创新时写长期研发，谈责任时写技术边界，谈选择时写关键时刻放弃了什么。</p>
              <div class="guide-callout"><b>素材卡入口</b><p><a href="entrepreneurs.html">企业家素材库</a>中的 600 位人物都配有主题、思维问题、中心论点与例段；可按“创新、责任、诚信、女性、供应链”等主题搜索。</p></div>
            </section>

            <section id="guide-paragraph" class="guide-section">
              <span class="guide-number">04</span>
              <h2>例段拆解：叙例 + 议例，避免“故事讲完就结束”</h2>
              <div class="essay-demo">
                <div class="essay-example-block"><span>叙例</span><p>面对技术路线长期不被看好的处境，真正的创新者并没有只凭一时热情坚持，而是把判断拆成可验证的实验，在一次次失败中修正方法。他们承担的并非只有时间成本，还有外界质疑与方向选择的压力。</p></div>
                <div class="essay-example-block analysis"><span>议例</span><p>由此可见，坚持从来不是拒绝改变。没有反思的重复只是消耗，只有把信念转化为证据、把失败转化为下一次行动的边界，长期主义才可能成为创新的土壤。对青年而言，这意味着既要敢于选择，也要愿意用行动为自己的选择负责。</p></div>
              </div>
              <div class="guide-three-grid compact">
                <div><b>叙例四要素</b><p>人物、处境、选择、行动。控制在 1—2 句，不做流水账。</p></div>
                <div><b>议例四步</b><p>解释原因、揭示价值、承认边界、回扣论点。</p></div>
                <div><b>联系青年</b><p>把宏大材料落到学习、合作、网络使用与人生选择。</p></div>
              </div>
            </section>

            <section id="guide-errors" class="guide-section">
              <span class="guide-number">05</span>
              <h2>五类常见误区：阅卷老师最想看到的是判断</h2>
              <div class="mistake-grid">
                <div><b>只写事迹</b><span>故事很长，却没有解释它证明什么。</span></div>
                <div><b>标签堆砌</b><span>“坚韧、创新、奉献”全写上，却找不到证据。</span></div>
                <div><b>绝对化结论</b><span>把努力说成成功的唯一条件，忽略环境与方法。</span></div>
                <div><b>素材贴错题</b><span>同一段话套所有作文题，论点与材料脱节。</span></div>
                <div><b>口号式结尾</b><span>只喊“青年要努力”，没有具体行动和责任主体。</span></div>
                <div><b>事实未核验</b><span>引用错误名言或虚构人物细节，削弱可信度。</span></div>
              </div>
            </section>

            <section id="guide-practice" class="guide-section">
              <span class="guide-number">06</span>
              <h2>迁移训练：从一个素材走向一整类作文</h2>
              <ol class="topic-list">
                <li>从企业家素材库任选一位人物，完成“背景—选择—行动—代价—意义”五格卡。</li>
                <li>把同一人物分别用于“创新、责任、选择”三个题目，比较材料侧面的变化。</li>
                <li>写一个 220 字例段，要求叙例不超过 70 字，分析不少于 100 字。</li>
                <li>给例段补一个反方观点，再写 80 字让步反驳。</li>
                <li>检查文章是否有一个明确中心论点、两个以上证据层面和具体行动落点。</li>
              </ol>
              <div class="guide-links-row four">
                <a href="entrepreneurs.html"><b>600 位企业家</b><span>人物、主题、例段 →</span></a>
                <a href="writing.html"><b>写作范文库</b><span>模板、结构与练习 →</span></a>
                <a href="quotes.html"><b>优美句子</b><span>开头、升华、点题 →</span></a>
                <a href="discover.html?cat=current"><b>时事思辨</b><span>平台、AI、消费议题 →</span></a>
              </div>
            </section>
          </div>
        </div>
      </article>
    `;
  }

  function renderAbout() {
    const app = document.getElementById('app');
    const baseUpdate = {
      topic: '资料库',
      title: '2026-12-22：新增独立修辞库、实时公开 RSS 资讯、浅色分类卡片与“稍后再读”独立收藏夹。',
      pubDate: '2026-12-22'
    };
    const updates = state.updates.length ? state.updates : [baseUpdate];
    app.innerHTML = `
      <section class="people-hero">
        <div>
          <h1>内容在云端，<br>每个账号都有自己的稍后再读。</h1>
          <p>页面由全球 CDN 托管；登录后，收藏按学生账号独立保存。时政页每次打开都会联网读取公开 RSS，而不是展示预写假新闻。</p>
        </div>
        <div class="people-hero-badge">${state.sources.length} 项<br>资料源</div>
      </section>
      <section class="about-stats">
        <div class="about-stat"><strong>${state.catalog.filter((item) => item.type !== 'quote').length}</strong><span>学习资料</span></div>
        <div class="about-stat"><strong>${state.quotes.length}</strong><span>优美句子</span></div>
        <div class="about-stat"><strong>${escapeHTML(window.WM_CLOUD?.accounts?.length || content.meta?.accountCount || 80)}</strong><span>学生账号</span></div>
      </section>
      <div class="about-grid" style="margin-top:12px">
        <article class="about-card">
          <h2>个人稍后再读机制</h2>
          <p>80 个账号各自拥有独立的稍后再读夹。收藏按账号分片写入云端键值存储；换设备或重新登录后，只恢复当前账号自己的记录。</p>
        </article>
        <article class="about-card">
          <h2>实时公开资讯机制</h2>
          <p>“时政热点”页打开时实时请求央视新闻、澎湃新闻与中国新闻网公开接口，并保留原始媒体链接。浏览器缓存 30 分钟，点击刷新即可重新联网获取；引用前仍应核对完整报道。</p>
        </article>
      </div>
      <div class="section-head">
        <div><h2>版本记录</h2><p>${state.updatesAt ? `最近同步：${escapeHTML(new Date(state.updatesAt).toLocaleString('zh-CN'))}` : '当前显示最近一次人工版本更新'}</p></div>
      </div>
      <section class="update-list">
        ${updates.map((update) => update.link ? `
          <a class="update-row" href="${escapeHTML(update.link)}" target="_blank" rel="noopener noreferrer">
            <span class="update-topic">${escapeHTML(update.topic)}</span>
            <span><strong>${escapeHTML(update.title)}</strong><small>${escapeHTML(update.pubDate || '')}</small></span>
          </a>
        ` : `
          <div class="update-row">
            <span class="update-topic">${escapeHTML(update.topic)}</span>
            <span><strong>${escapeHTML(update.title)}</strong><small>${escapeHTML(update.pubDate || '')}</small></span>
          </div>
        `).join('')}
      </section>
      <div class="section-head">
        <div><h2>资料源总表</h2><p>古典原典、学术论文、官方资料与教学材料共 ${state.sources.length} 项</p></div>
      </div>
      <section class="source-accordion">
        ${state.sources.map((source) => `
          <details class="source-item">
            <summary><b>${escapeHTML(source.title)}</b> <small>· ${escapeHTML(source.author)}</small></summary>
            <p>${escapeHTML(source.note || '')} · ${escapeHTML(source.publisher || source.type || '')} · ${escapeHTML(source.year || '')}</p>
            ${source.url ? `<a href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer">打开来源 ↗</a>` : ''}
          </details>
        `).join('')}
      </section>
    `;
  }

  function bindOpenClicks() {
    // 点击事件由全局委托处理，分类筛选或加载更多后无需重新绑定。
  }

  async function initProtectedPage() {
    const cachedAccount = sessionStorage.getItem('wm_portal_account');
    if (cachedAccount) {
      state.account = cachedAccount;
      buildCatalog();
      setupShell();
      bindGlobalFavoriteClicks();
      renderCurrentPage();
      updateFavoriteButtons();
      bindOpenClicks();
    }

    const sessionResult = await api('/api/session');
    if (!sessionResult.response.ok || !sessionResult.data?.ok) {
      sessionStorage.removeItem('wm_portal_account');
      location.replace('/');
      return;
    }
    state.account = sessionResult.data.account;
    sessionStorage.setItem('wm_portal_account', state.account);

    if (!state.catalog.length) {
      buildCatalog();
      setupShell();
      bindGlobalFavoriteClicks();
      renderCurrentPage();
      updateFavoriteButtons();
      bindOpenClicks();
    } else if (cachedAccount !== state.account) {
      setupShell();
      renderCurrentPage();
    }

    const [favoritesResult, updatesResult] = await Promise.allSettled([
      api('/api/favorites'),
      api('/api/updates')
    ]);

    if (favoritesResult.status === 'fulfilled') {
      const { response, data } = favoritesResult.value;
      if (response.status === 401) {
        location.replace('/');
        return;
      }
      if (response.ok && data?.ok) {
        syncFavoriteState(data.favorites || []);
        updateFavoriteButtons();
        if (PAGE === 'favorites') renderCurrentPage();
      }
    }

    if (updatesResult.status === 'fulfilled') {
      const { response, data } = updatesResult.value;
      if (response.ok && data?.ok) {
        state.updates = data.updates || [];
        state.updatesAt = data.updatedAt || null;
        if (PAGE === 'home' || PAGE === 'about') renderCurrentPage();
      }
    }
  }

  function initLoginPage() {
    const form = document.getElementById('loginForm');
    const accountInput = document.getElementById('accountInput');
    const passwordInput = document.getElementById('passwordInput');
    const errorNode = document.getElementById('loginError');
    const submit = document.getElementById('loginSubmit');
    const toggle = document.getElementById('passwordToggle');

    // 封面出现后即在后台预取学习资料包，学生输入账号密码期间完成下载与解压。
    const preloadProtectedBundle = async () => {
      const cacheKey = 'wm_portal_bundle_v54';
      try {
        if (sessionStorage.getItem(cacheKey)) return;
        const response = await fetch('portal-bundle.js?v=20261223-34');
        if (!response.ok) return;
        const source = await response.text();
        sessionStorage.setItem(cacheKey, source);
      } catch {
        // 预取失败不影响正常登录后的再次加载。
      }
    };
    setTimeout(preloadProtectedBundle, 60);

    api('/api/session').then(({ response, data }) => {
      if (response.ok && data?.ok) location.replace('home.html');
    });

    toggle.addEventListener('click', () => {
      const show = passwordInput.type === 'password';
      passwordInput.type = show ? 'text' : 'password';
      toggle.textContent = show ? '隐藏' : '显示';
      toggle.setAttribute('aria-label', show ? '隐藏密码' : '显示密码');
    });

    [accountInput, passwordInput].forEach((input) => {
      input.addEventListener('input', () => {
        errorNode.hidden = true;
        input.closest('.input-shell')?.style.removeProperty('border-color');
      });
    });

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const account = accountInput.value.trim();
      const password = passwordInput.value;
      if (!account || !password) {
        errorNode.textContent = '请输入学生账号和密码';
        errorNode.hidden = false;
        return;
      }
      errorNode.hidden = true;
      submit.disabled = true;
      submit.querySelector('span').textContent = '正在验证云端账号…';
      try {
        const { response, data } = await api('/api/login', {
          method: 'POST',
          body: JSON.stringify({ account, password })
        });
        if (!response.ok || !data?.ok) {
          errorNode.textContent = data?.message || '账号或密码错误';
          errorNode.hidden = false;
          passwordInput.select();
          return;
        }
        sessionStorage.setItem('wm_portal_account', data.account || account);
        submit.querySelector('span').textContent = '登录成功，正在进入…';
        location.replace('home.html');
      } catch {
        errorNode.textContent = '网络连接失败，请稍后重试';
        errorNode.hidden = false;
      } finally {
        submit.disabled = false;
        submit.querySelector('span').textContent = '登录';
      }
    });
  }

  if (PAGE === 'login') {
    initLoginPage();
  } else {
    initProtectedPage().catch((error) => {
      console.error(error);
      const app = document.getElementById('app');
      if (app) {
        app.innerHTML = '<div class="empty-box"><i>!</i><h3>页面载入失败</h3><p>请刷新页面重试。</p></div>';
      }
    });
  }
})();
