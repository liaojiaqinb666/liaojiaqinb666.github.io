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
