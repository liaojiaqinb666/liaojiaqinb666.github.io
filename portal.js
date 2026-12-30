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
      await loadScriptOnce('entrepreneurs-data.js?v=20261223-33', 'ENTREPRENEURS');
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
          loadScriptOnce('entrepreneurs-data.js?v=20261223-33', 'ENTREPRENEURS').catch(() => {});
        }
      } catch {
        // 忽略异常链接。
      }
    });
    const prefetchEntrepreneurs = () => {
      if (!Array.isArray(window.ENTREPRENEURS)) {
        loadScriptOnce('entrepreneurs-data.js?v=20261223-33', 'ENTREPRENEURS').catch(() => {});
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
        loadScriptOnce('entrepreneurs-data.js?v=20261223-33', 'ENTREPRENEURS')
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
      loadScriptOnce('entrepreneurs-data.js?v=20261223-33', 'ENTREPRENEURS')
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
      const cacheKey = 'wm_portal_bundle_v53';
      try {
        if (sessionStorage.getItem(cacheKey)) return;
        const response = await fetch('portal-bundle.js?v=20261223-33');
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
