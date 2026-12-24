(function () {
  'use strict';

  const PASSWORD = '123456';
  const SESSION_KEY = 'wm_portal_session_v2';
  const SESSION_DAYS = 7;
  const KV_APP_KEY = 'dj5pdoah';
  const KV_BASE = 'https://keyvalue.immanuel.co/api/KeyVal';
  const CACHE_TTL = 5 * 60 * 1000;
  const MAX_FAVORITES = 300;

  function sequence(start, count) {
    return Array.from({ length: count }, (_, index) => String(start + index));
  }

  const ACCOUNTS = [
    ...sequence(202524101, 39),
    ...sequence(202525101, 40),
    '123456'
  ];
  const ACCOUNT_SET = new Set(ACCOUNTS);

  function response(data, status) {
    return {
      ok: status >= 200 && status < 300,
      status,
      json: async () => data,
      text: async () => JSON.stringify(data)
    };
  }

  function result(data, status) {
    const httpStatus = status || 200;
    return {
      response: response(data, httpStatus),
      data
    };
  }

  function readJsonStorage(storage, key) {
    try {
      return JSON.parse(storage.getItem(key) || 'null');
    } catch {
      return null;
    }
  }

  function getAccount() {
    const shortAccount = sessionStorage.getItem('wm_portal_account') || '';
    if (ACCOUNT_SET.has(shortAccount)) return shortAccount;

    const stored = readJsonStorage(localStorage, SESSION_KEY);
    if (
      stored &&
      ACCOUNT_SET.has(String(stored.account || '')) &&
      Number(stored.expiresAt || 0) > Date.now()
    ) {
      sessionStorage.setItem('wm_portal_account', stored.account);
      return stored.account;
    }
    localStorage.removeItem(SESSION_KEY);
    return '';
  }

  function setAccount(account) {
    sessionStorage.setItem('wm_portal_account', account);
    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify({
        account,
        expiresAt: Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000
      })
    );
    localStorage.removeItem(cacheKey(account));
  }

  function clearAccount() {
    sessionStorage.removeItem('wm_portal_account');
    localStorage.removeItem(SESSION_KEY);
  }

  function cacheKey(account) {
    return `wm_cloud_favorites_v1_${account}`;
  }

  function readCache(account) {
    const cached = readJsonStorage(localStorage, cacheKey(account));
    if (
      cached &&
      Array.isArray(cached.favorites) &&
      Date.now() - Number(cached.savedAt || 0) < CACHE_TTL
    ) {
      return cached.favorites;
    }
    return null;
  }

  function writeCache(account, favorites) {
    try {
      localStorage.setItem(
        cacheKey(account),
        JSON.stringify({ favorites, savedAt: Date.now() })
      );
    } catch {
      // 本地缓存不可用时仍保留云端读写。
    }
  }

  function encodeBase64Url(value) {
    const bytes = new TextEncoder().encode(value);
    let binary = '';
    for (const byte of bytes) binary += String.fromCharCode(byte);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  }

  function decodeBase64Url(value) {
    if (!value) return [];
    const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
    const padded = normalized + '='.repeat((4 - normalized.length % 4) % 4);
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  }

  function encodeChunks(favorites) {
    const chunks = [];
    let current = [];
    for (const favorite of favorites.slice(0, MAX_FAVORITES)) {
      const candidate = [...current, favorite];
      if (current.length && encodeBase64Url(JSON.stringify(candidate)).length > 220) {
        chunks.push(current);
        current = [favorite];
      } else {
        current = candidate;
      }
    }
    if (current.length) chunks.push(current);
    return chunks.map((chunk) => encodeBase64Url(JSON.stringify(chunk)));
  }

  function cloudKey(account) {
    return `ywds_${account}`;
  }

  function chunkKey(account, index) {
    return `ywds_${account}_${index}`;
  }

  function wait(milliseconds) {
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
  }

  async function fetchWithRetry(url, options) {
    let lastError;
    for (let attempt = 1; attempt <= 6; attempt += 1) {
      try {
        const request = await fetch(url, { cache: 'no-store', ...(options || {}) });
        if (request.status < 500) return request;
        lastError = new Error(`cloud-${request.status}`);
      } catch (error) {
        lastError = error;
      }
      if (attempt < 6) await wait(280 * attempt);
    }
    throw lastError || new Error('cloud-unavailable');
  }

  async function kvGet(key) {
    const url = `${KV_BASE}/GetValue/${KV_APP_KEY}/${encodeURIComponent(key)}`;
    const request = await fetchWithRetry(url);
    if (!request.ok) throw new Error(`cloud-read-${request.status}`);
    const raw = await request.text();
    if (!raw) return '';
    try {
      const parsed = JSON.parse(raw);
      return typeof parsed === 'string' ? parsed : '';
    } catch {
      return '';
    }
  }

  async function kvSet(key, value) {
    const url =
      `${KV_BASE}/UpdateValue/${KV_APP_KEY}/` +
      `${encodeURIComponent(key)}/${encodeURIComponent(value)}`;
    const request = await fetchWithRetry(url, { method: 'POST' });
    if (!request.ok) throw new Error(`cloud-write-${request.status}`);
  }

  async function runLimited(items, limit, worker) {
    let cursor = 0;
    async function runner() {
      while (cursor < items.length) {
        const index = cursor;
        cursor += 1;
        await worker(items[index], index);
      }
    }
    await Promise.all(
      Array.from({ length: Math.min(limit, items.length) }, () => runner())
    );
  }

  async function readCloudFavorites(account) {
    const indexValue = await kvGet(cloudKey(account));
    const match = /^f1_(\d+)$/.exec(indexValue || '');
    const count = match ? Math.min(Number(match[1]), 120) : 0;
    if (!count) return [];

    const encodedChunks = new Array(count);
    await runLimited(
      Array.from({ length: count }, (_, index) => index),
      6,
      async (index) => {
        encodedChunks[index] = await kvGet(chunkKey(account, index));
      }
    );

    return encodedChunks
      .flatMap((encoded) => {
        try {
          return decodeBase64Url(encoded);
        } catch {
          return [];
        }
      })
      .filter((entry) => entry && typeof entry.id === 'string')
      .slice(0, MAX_FAVORITES);
  }

  async function writeCloudFavorites(account, favorites) {
    const normalized = favorites
      .filter((entry) => entry && typeof entry.id === 'string')
      .slice(0, MAX_FAVORITES);
    const chunks = encodeChunks(normalized);

    await runLimited(chunks, 6, async (encoded, index) => {
      await kvSet(chunkKey(account, index), encoded);
    });
    await kvSet(cloudKey(account), `f1_${chunks.length}`);
    writeCache(account, normalized);
    return normalized;
  }

  async function getFavorites(account, force) {
    if (!force) {
      const cached = readCache(account);
      if (cached) return cached;
    }
    const favorites = await readCloudFavorites(account);
    writeCache(account, favorites);
    return favorites;
  }

  function parseBody(options) {
    if (!options.body) return {};
    if (typeof options.body !== 'string') return options.body;
    try {
      return JSON.parse(options.body);
    } catch {
      return {};
    }
  }

  async function api(path, options) {
    const requestOptions = options || {};
    const method = String(requestOptions.method || 'GET').toUpperCase();

    if (path === '/api/session') {
      const account = getAccount();
      if (!account) return result({ ok: false, message: '未登录或登录已过期' }, 401);
      return result({ ok: true, account });
    }

    if (path === '/api/login') {
      if (method !== 'POST') return result({ ok: false, message: '仅支持 POST 请求' }, 405);
      const body = parseBody(requestOptions);
      const account = String(body.account || '').trim();
      const password = String(body.password || '');
      if (!ACCOUNT_SET.has(account) || password !== PASSWORD) {
        return result({ ok: false, message: '账号或密码错误，请核对后重试' }, 401);
      }
      setAccount(account);
      return result({ ok: true, account, expiresInDays: SESSION_DAYS, message: '登录成功' });
    }

    if (path === '/api/logout') {
      clearAccount();
      return result({ ok: true });
    }

    if (path === '/api/updates') {
      return result({
        ok: true,
        updates: [],
        updatedAt: new Date().toISOString()
      });
    }

    if (path === '/api/favorites') {
      const account = getAccount();
      if (!account) return result({ ok: false, message: '请先登录' }, 401);

      try {
        if (method === 'GET') {
          const favorites = await getFavorites(account, false);
          return result({
            ok: true,
            account,
            favorites,
            updatedAt: new Date().toISOString()
          });
        }

        if (method === 'POST' || method === 'DELETE') {
          const body = parseBody(requestOptions);
          const itemId = String(body.itemId || '').trim();
          if (!itemId) return result({ ok: false, message: '缺少资料编号' }, 400);
          const requestedKind = String(body.kind || 'read_later');
          const kind = ['read_later', 'collection', 'recent'].includes(requestedKind)
            ? requestedKind
            : 'read_later';

          const favorites = await getFavorites(account, true);
          const existingIndex = favorites.findIndex(
            (entry) => entry.id === itemId && (entry.kind || 'read_later') === kind
          );
          const shouldRemove = method === 'DELETE' || body.action === 'remove';
          if (shouldRemove) {
            if (existingIndex >= 0) favorites.splice(existingIndex, 1);
          } else {
            if (existingIndex >= 0) favorites.splice(existingIndex, 1);
            favorites.unshift({ id: itemId, kind, savedAt: new Date().toISOString() });
          }

          const saved = await writeCloudFavorites(account, favorites);
          return result({
            ok: true,
            account,
            favorites: saved,
            updatedAt: new Date().toISOString()
          });
        }
      } catch {
        return result({ ok: false, message: '云端收藏同步失败，请稍后重试' }, 503);
      }
      return result({ ok: false, message: '不支持的请求方式' }, 405);
    }

    return result({ ok: false, message: '接口不存在' }, 404);
  }

  window.WM_CLOUD = {
    accounts: ACCOUNTS,
    api,
    getAccount,
    getFavorites
  };
})();
