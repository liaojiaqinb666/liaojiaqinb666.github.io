(function () {
  'use strict';

  const CACHE_KEY = 'wm_portal_bundle_v30';
  const account = (sessionStorage.getItem('wm_portal_account') || '学生账号')
    .replace(/[<>&"']/g, '');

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
            <section class="side-library-group">
              <h4>读写与真题</h4>
              <a href="shenzhen-exam.html"><i>真</i><span>深圳3+证书作文真题</span></a>
              <a href="monthly.html"><i>月</i><span>每月热点作文素材</span></a>
              <a href="writing.html"><i>写</i><span>写作工坊与例文</span></a>
              <a href="rhetoric.html"><i>辞</i><span>独立修辞库</span></a>
            </section>
            <section class="side-library-group">
              <h4>文学与表达</h4>
              <a href="quotes.html"><i>句</i><span>优美句子摘抄</span></a>
              <a href="discover.html?cat=classics"><i>典</i><span>古典诗学与诗话</span></a>
              <a href="guide.html"><i>导</i><span>议论文指导</span></a>
            </section>
            <section class="side-library-group">
              <h4>人物与商业</h4>
              <a href="people.html"><i>人</i><span>人物通讯</span></a>
              <a href="entrepreneurs.html"><i>企</i><span>600 位企业家</span></a>
              <a href="discover.html?cat=ecommerce"><i>商</i><span>电商与品牌</span></a>
            </section>
            <section class="side-library-group">
              <h4>科技与资讯</h4>
              <a href="discover.html?cat=tech"><i>科</i><span>科技公司与 AI</span></a>
              <a href="hotspots.html"><i>闻</i><span>权威实时资讯</span></a>
              <a href="discover.html?q=%E4%BA%B2%E6%83%85"><i>情</i><span>亲情友情专题</span></a>
            </section>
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

  async function decompress(response) {
    if (!('DecompressionStream' in window)) {
      return response.text();
    }
    return new Response(
      response.body.pipeThrough(new DecompressionStream('gzip'))
    ).text();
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
      const response = await fetch('portal-bundle-data.js?v=20261223-10', {
        credentials: 'include'
      });
      if (!response.ok) throw new Error('资料包加载失败');
      source = await decompress(response);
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
