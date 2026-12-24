(function () {
  'use strict';

  const CACHE_KEY = 'wm_portal_bundle_v40';
  const account = (sessionStorage.getItem('wm_portal_account') || '学生账号')
    .replace(/[<>&"']/g, '');
  const directoryGroups = [
    {
      id: 'reading',
      order: '01',
      title: '读写与真题',
      accent: '#8d443d',
      soft: '#f6eae7',
      items: [
        ['essay-bank.html', '题', '6000篇作文题材库', '12大主题、素材、提纲与范文'],
        ['shenzhen-exam.html', '真', '深圳3+证书作文真题', '最近6年真题与完整例文'],
        ['monthly.html', '月', '每月热点作文素材', '12个月归档与写作训练'],
        ['writing.html', '写', '写作工坊与例文', '写作方法、范文与例段'],
        ['rhetoric.html', '辞', '独立修辞库', '定义、例句、解释与例段']
      ]
    },
    {
      id: 'literature',
      order: '02',
      title: '文学与表达',
      accent: '#826235',
      soft: '#f7f0e4',
      items: [
        ['quotes.html', '句', '优美句子摘抄', '原句、出处、主题与例段'],
        ['discover.html?cat=classics', '典', '古典诗学与诗话', '原典观点与古今转译'],
        ['guide.html', '导', '议论文写作指导', '审题、立意与论证训练']
      ]
    },
    {
      id: 'people-business',
      order: '03',
      title: '人物与商业',
      accent: '#4c6686',
      soft: '#edf1f7',
      items: [
        ['people.html', '人', '人物通讯', '人物事迹、选择与写作角度'],
        ['entrepreneurs.html', '企', '600位企业家', '企业家档案与议论文素材'],
        ['discover.html?cat=ecommerce', '商', '电商与品牌', '消费、平台与品牌案例']
      ]
    },
    {
      id: 'technology',
      order: '04',
      title: '科技与资讯',
      accent: '#3e7166',
      soft: '#e8f2ef',
      items: [
        ['discover.html?cat=tech', '科', '科技公司与 AI', '科学家、企业与技术议题'],
        ['hotspots.html', '闻', '权威实时资讯', '央视新闻、澎湃、中国新闻网'],
        ['discover.html?q=%E4%BA%B2%E6%83%85', '情', '亲情友情专题', '亲情、友情与成长材料']
      ]
    }
  ];

  function paintShell() {
    const topbar = document.getElementById('topbar');
    const bottomNav = document.getElementById('bottomNav');
    if (topbar) {
      topbar.innerHTML = `
        <a class="topbar-brand" href="home.html">
          <span class="topbar-mark">文</span>
          <span><strong>语文 × 电商跨学科语料库</strong><small>阅读 · 写作 · 人物 · AI</small></span>
        </a>
        <button class="top-search-trigger" type="button" data-global-search aria-label="打开全库搜索">
          <i>⌕</i>
          <span><b>搜索 1000+ 检索场景</b><small>科学家 · 企业家 · 修辞 · 范文 · 时政</small></span>
          <kbd>/</kbd>
        </button>
        <div class="topbar-actions">
          <span class="top-account"><i></i>${account}</span>
        </div>
      `;
    }
    if (bottomNav) {
      bottomNav.innerHTML = `
        <div class="side-mobile-brand"><span class="topbar-mark">文</span><div><b>文脉商声</b><small>语文学习资料库</small></div></div>
        <div class="side-main-links side-mobile-main-links">
          <a href="home.html"><i>首</i><span>首页</span></a>
          <a href="discover.html"><i>发</i><span>发现</span></a>
          <a href="people.html"><i>人</i><span>人物</span></a>
          <a href="writing.html"><i>写</i><span>写作</span></a>
          <a href="rhetoric.html"><i>辞</i><span>修辞</span></a>
          <a href="favorites.html"><i>藏</i><span>我的</span></a>
        </div>
        <div class="side-unified-nav">
          <div class="side-quick-links">
            <a href="home.html"><i>首</i><span>首页</span></a>
            <a href="discover.html"><i>发</i><span>发现</span></a>
          </div>
          <nav class="side-library" aria-label="素材目录">
            <div class="side-library-head"><span>素材目录</span><small>DIRECTORY</small></div>
            ${directoryGroups.map((group) => `
              <section class="side-library-group" data-directory-group="${group.id}" style="--directory-accent:${group.accent};--directory-soft:${group.soft}">
                <button class="side-library-trigger" type="button" data-directory-toggle="${group.id}" aria-expanded="false">
                  <span class="directory-order">${group.order}</span>
                  <span class="directory-trigger-copy"><b>${group.title}</b><small>${group.items.length} 个独立页面</small></span>
                  <i aria-hidden="true">⌄</i>
                </button>
                <div class="side-library-submenu" hidden>
                  <div class="directory-popover-title"><span><i>${group.order}</i>${group.title}</span><small>一级目录 · 正在载入目录…</small></div>
                  ${group.items.map((item, itemIndex) => `
                    <a href="${item[0]}" class="side-directory-item">
                      <span class="directory-item-icon"><small>${group.order}.${itemIndex + 1}</small>${item[1]}</span>
                      <span class="directory-item-copy"><b>${item[2]}</b><small>${item[3]}</small></span>
                      <em>进入 →</em>
                    </a>
                  `).join('')}
                </div>
              </section>
            `).join('')}
          </nav>
          <div class="side-favorite-link">
            <a href="favorites.html"><i>藏</i><span>我的稍后再读</span><b>0</b></a>
          </div>
        </div>
        <div class="side-extras">
          <div class="side-account-card"><div><i></i><span>${account}</span></div><a href="favorites.html"><b>0</b> 条收藏</a></div>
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

    if (!source) {
      const response = await fetch('portal-bundle.js?v=20261223-20', {
        credentials: 'include'
      });
      if (!response.ok) throw new Error('资料包加载失败');
      source = await response.text();
      try {
        // 资料包约 240KB，缓存压缩文本可让同一标签页内后续跳转几乎即时完成。
        sessionStorage.setItem(CACHE_KEY, source);
      } catch {
        // 存储空间不足时仍可正常执行。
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
