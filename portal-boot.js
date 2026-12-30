(function () {
  'use strict';

  const CACHE_KEY = 'wm_portal_bundle_v52';
  const account = (sessionStorage.getItem('wm_portal_account') || '学生账号')
    .replace(/[<>&"']/g, '');
  const directoryGroups = [
    { id: 'composition', order: '01', title: '作文题材与素材', accent: '#555', soft: '#f0f0f0', items: [['essay-bank.html', '题', '作文题总库', '']] },
    { id: 'exam', order: '02', title: '三加证书作文真题', accent: '#555', soft: '#f0f0f0', items: [['shenzhen-exam.html', '真', '真题总览', '']] },
    { id: 'news', order: '03', title: '实时资讯与本周热榜', direct: 'hotspots.html' },
    { id: 'rhetoric', order: '04', title: '独立修辞库', accent: '#555', soft: '#f0f0f0', items: [['rhetoric.html', '辞', '修辞总览', '']] },
    { id: 'workshop', order: '05', title: '写作工坊与例文', accent: '#555', soft: '#f0f0f0', items: [['writing.html', '写', '例文总览', ''], ['guide.html', '导', '写作指导', '']] },
    { id: 'figures', order: '06', title: '电商风云人物', accent: '#555', soft: '#f0f0f0', items: [['entrepreneurs.html', '企', '人物总览', '']] },
    { id: 'classics', order: '07', title: '古诗词', accent: '#555', soft: '#f0f0f0', items: [['poetry.html', '诗', '古诗词总览', '']] },
    { id: 'quotes', order: '08', title: '优美词句', accent: '#555', soft: '#f0f0f0', items: [['quotes.html', '句', '词句总览', '']] }
  ];

  function paintShell() {
    const topbar = document.getElementById('topbar');
    const bottomNav = document.getElementById('bottomNav');
    if (topbar) {
      topbar.innerHTML = `
        <button class="top-mobile-menu" type="button" data-mobile-menu aria-label="打开导航">☰</button>
        <a class="topbar-brand" href="home.html">
          <span class="topbar-mark">文</span>
          <span><strong>语文 × 电商跨学科语料库</strong></span>
        </a>
        <button class="top-search-trigger" type="button" data-global-search aria-label="打开全库搜索">
          <i>⌕</i>
          <span><b>搜索全库内容</b></span>
          <kbd>/</kbd>
        </button>
        <div class="topbar-actions">
          <span class="top-account"><i></i>${account}</span>
        </div>
      `;
    }
    if (bottomNav) {
      bottomNav.innerHTML = `
        <div class="side-mobile-brand"><span class="topbar-mark">文</span><div><b>文脉商声</b><small>为您提供素材与指导的庞大素材库</small></div></div>
        <nav class="left-main-nav">
          <a href="home.html"><i>首</i><span>首页</span><em>→</em></a>
          <a href="search.html"><i>搜</i><span>全库搜索</span><em>→</em></a>
          <a href="ai-assistant.html"><i>智</i><span>AI 写作助教</span><em>→</em></a>
        </nav>
        <div class="side-library-head"><span>内容分类</span></div>
        <nav class="side-library">
          ${directoryGroups.map((group) => group.direct ? `
            <a class="side-library-trigger side-direct-group" href="${group.direct}">
              <span class="directory-order">${group.order}</span>
              <span class="directory-trigger-copy"><b>${group.title}</b></span>
              <i aria-hidden="true">→</i>
            </a>
          ` : `
            <section class="side-library-group" data-directory-group="${group.id}">
              <button class="side-library-trigger" type="button" data-directory-toggle="${group.id}" aria-expanded="false">
                <span class="directory-order">${group.order}</span>
                <span class="directory-trigger-copy"><b>${group.title}</b></span>
                <i aria-hidden="true">⌄</i>
              </button>
              <div class="side-library-submenu" hidden>
                <div class="directory-popover-title"><span>${group.title}</span></div>
                ${group.items.map((item, itemIndex) => `
                  <a href="${item[0]}" class="side-directory-item">
                    <span class="directory-item-copy"><b>${item[2]}</b></span>
                    <em>→</em>
                  </a>
                `).join('')}
              </div>
            </section>
          `).join('')}
        </nav>
        <div class="left-personal-nav">
          <a href="favorites.html"><i>我</i><span>我的</span><b>0</b></a>
          <a href="about.html" class="left-aux-link"><i>源</i><span>资源资料源与使用说明</span></a>
        </div>
        <div class="side-extras">
          <div class="side-account-card"><div><i></i><span>${account}</span></div><a href="favorites.html">学习中心</a></div>
        </div>
      `;
    }
  }

  async function load() {
    paintShell();
    let source = '';
    try {
      source = sessionStorage.getItem(CACHE_KEY) || '';
    } catch {
      source = '';
    }

    const persistentCacheName = 'wm-portal-runtime';
    const persistentCacheUrl = new URL(`__cache__/${CACHE_KEY}`, location.origin).href;
    if (!source && 'caches' in window) {
      try {
        const cache = await caches.open(persistentCacheName);
        const cached = await cache.match(persistentCacheUrl);
        if (cached) source = await cached.text();
      } catch {
        source = '';
      }
    }

    if (!source) {
      const response = await fetch('portal-bundle.js?v=20261223-32', {
        credentials: 'include'
      });
      if (!response.ok) throw new Error('资料包加载失败');
      source = await response.text();
      try {
        sessionStorage.setItem(CACHE_KEY, source);
      } catch {
        // 存储空间不足时仍可正常执行。
      }
      if ('caches' in window) {
        try {
          const cache = await caches.open(persistentCacheName);
          const oldKeys = await cache.keys();
          await Promise.all(
            oldKeys
              .filter((request) => request.url !== persistentCacheUrl)
              .map((request) => cache.delete(request))
          );
          await cache.put(
            persistentCacheUrl,
            new Response(source, { headers: { 'Content-Type': 'application/javascript' } })
          );
        } catch {
          // 缓存增强失败不影响页面运行。
        }
      }
    }

    (0, eval)(source);
  }

  load().catch((error) => {
    console.error(error);
    const app = document.getElementById('app');
    if (app) {
      app.innerHTML = `
        <div class="empty-box">
          <i>!</i>
          <h3>资料加载失败</h3>
          <p>请检查网络后刷新页面重试。</p>
        </div>
      `;
    }
  });
})();
