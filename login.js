(function () {
  'use strict';

  const form = document.getElementById('loginForm');
  const accountInput = document.getElementById('accountInput');
  const passwordInput = document.getElementById('passwordInput');
  const errorNode = document.getElementById('loginError');
  const submit = document.getElementById('loginSubmit');
  const toggle = document.getElementById('passwordToggle');
  const cacheKey = 'wm_portal_bundle_v45';

  async function jsonRequest(url, options = {}) {
    if (window.WM_CLOUD && typeof window.WM_CLOUD.api === 'function') {
      return window.WM_CLOUD.api(url, options);
    }
    const response = await fetch(url, {
      credentials: 'include',
      headers: options.body ? { 'Content-Type': 'application/json' } : {},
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

  async function preloadBundle() {
    try {
      if (sessionStorage.getItem(cacheKey)) return;
      const response = await fetch('portal-bundle.js?v=20261223-25');
      if (!response.ok) return;
      const source = await response.text();
      sessionStorage.setItem(cacheKey, source);
      if ('caches' in window) {
        const cache = await caches.open('wm-portal-runtime');
        const cacheUrl = new URL(`__cache__/${cacheKey}`, location.origin).href;
        const keys = await cache.keys();
        await Promise.all(
          keys.filter((request) => request.url !== cacheUrl).map((request) => cache.delete(request))
        );
        await cache.put(
          cacheUrl,
          new Response(source, { headers: { 'Content-Type': 'application/javascript' } })
        );
      }
    } catch {
      // 预取失败时，登录后的页面仍会正常重新加载资料包。
    }
  }

  const bundlePromise = preloadBundle();

  jsonRequest('/api/session').then(async ({ response, data }) => {
    if (response.ok && data?.ok) {
      await bundlePromise;
      location.replace('home.html');
    }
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
      const { response, data } = await jsonRequest('/api/login', {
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
        await bundlePromise;
        location.replace('home.html');
    } catch {
      errorNode.textContent = '网络连接失败，请稍后重试';
      errorNode.hidden = false;
    } finally {
      submit.disabled = false;
      submit.querySelector('span').textContent = '登录';
    }
  });
})();
