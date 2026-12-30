# 文脉商声 AI 写作助教服务端

该 Worker 为网站提供：

- 每个账号每天 10 次深度 AI 额度
- 相同问题 7 天缓存，缓存命中不扣次数
- 站内检索结果优先
- Cloudflare Workers AI 或 OpenAI 兼容模型代理
- API Key 仅保存在服务端

## 部署

```powershell
npm install -g wrangler
wrangler login
wrangler kv namespace create AI_KV
```

把返回的 KV id 填入 `wrangler.toml`，然后：

```powershell
wrangler deploy
```

将部署得到的 Worker 地址写入网站 `ai-config.js`：

```js
window.WM_AI_CONFIG = {
  endpoint: 'https://你的-worker地址.workers.dev',
  dailyLimit: 10,
  requestTimeoutMs: 45000
};
```

如不使用 Workers AI，可改用 OpenAI 兼容接口：

```powershell
wrangler secret put AI_PROVIDER_KEY
```

并在 `wrangler.toml` 增加：

```toml
AI_PROVIDER_URL = "https://服务商接口地址"
AI_MODEL = "@cf/deepseek-ai/deepseek-v4.1-flash-1214"
```
