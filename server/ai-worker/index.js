const ALLOWED_ORIGINS = new Set([
  'https://liaojiaqinb666.github.io',
  'http://127.0.0.1:8765',
  'http://localhost:8765'
]);

const RANGE_ACCOUNTS = [
  ...Array.from({ length: 39 }, (_, index) => String(202524101 + index)),
  ...Array.from({ length: 40 }, (_, index) => String(202525101 + index))
];
const ACCOUNT_SET = new Set([...RANGE_ACCOUNTS, '123456']);

function corsHeaders(request) {
  const origin = request.headers.get('Origin') || '';
  return {
    'Access-Control-Allow-Origin': ALLOWED_ORIGINS.has(origin)
      ? origin
      : 'https://liaojiaqinb666.github.io',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Content-Type': 'application/json; charset=utf-8',
    'Vary': 'Origin'
  };
}

function json(data, status, request) {
  return new Response(JSON.stringify(data), {
    status,
    headers: corsHeaders(request)
  });
}

function shanghaiDate() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date());
}

function quotaKey(account) {
  return `quota:${shanghaiDate()}:${account}`;
}

async function readQuota(env, account) {
  const limit = Math.max(1, Number(env.DAILY_LIMIT || 10));
  const raw = await env.AI_KV.get(quotaKey(account));
  const used = Math.max(0, Number(raw || 0));
  return {
    dailyLimit: limit,
    used,
    remaining: Math.max(0, limit - used),
    resetAt: '北京时间次日 00:00'
  };
}

async function writeQuota(env, account, used) {
  await env.AI_KV.put(quotaKey(account), String(used), {
    expirationTtl: 172800
  });
  return {
    dailyLimit: Math.max(1, Number(env.DAILY_LIMIT || 10)),
    used,
    remaining: Math.max(0, Math.max(1, Number(env.DAILY_LIMIT || 10)) - used),
    resetAt: '北京时间次日 00:00'
  };
}

function normalizeQuestion(value) {
  return String(value || '').trim().replace(/\s+/g, ' ');
}

async function hashText(text) {
  const bytes = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('');
}

function sanitizeContext(value) {
  if (!Array.isArray(value)) return [];
  return value.slice(0, 6).map((entry) => ({
    title: String(entry?.title || '').slice(0, 100),
    snippet: String(entry?.snippet || '').slice(0, 300),
    href: String(entry?.href || '').slice(0, 200),
    badge: String(entry?.badge || '').slice(0, 40)
  })).filter((entry) => entry.title);
}

function countTextChars(value) {
  return Array.from(String(value || '').replace(/\s+/g, '')).length;
}

function requestedMinChars(body, question) {
  const explicit = Number(body?.minChars || 0);
  if (Number.isFinite(explicit) && explicit >= 100) {
    return Math.min(3000, Math.floor(explicit));
  }
  const matches = [...String(question || '').matchAll(/(\d{2,4})\s*(?:字|个汉字)/g)]
    .map((match) => Number(match[1]))
    .filter((value) => Number.isFinite(value) && value >= 100);
  return matches.length ? Math.min(3000, Math.max(...matches)) : 0;
}

function systemPrompt(mode, context, minChars = 0) {
  const contextText = context.length
    ? context.map((entry, index) => `${index + 1}. ${entry.badge}｜${entry.title}：${entry.snippet}`).join('\n')
    : '站内没有检索到直接相关内容。';
  const modeRule = {
    qa: '回答具体问题。使用“## 结论、## 分析层次、## 写作建议、## 可模仿示例”的清晰层次；若用户要求写作文或范文，必须输出标题、开头、若干正文段和结尾，不得只给提纲。',
    review: '严格按“## 总分、## 立意分析、## 结构与段落、## 论据与论证、## 语言表达、## 逐条修改建议、## 修改示例”七部分批改，保留学生原意。',
    person: '按“## 核心判断、## 可核验事实、## 关键选择与代价、## 争议边界、## 可迁移写作角度、## 例段”分析人物，不得编造经历或引语。'
  }[mode] || '提供清晰、具体、适合中职生理解的中文回答。';
  const lengthRule = minChars
    ? `硬性字数要求：回答去除空白后的字符数不得少于 ${minChars} 字。必须完整展开所有要点，禁止写“自行补充”“由于篇幅限制省略”等语句。`
    : '回答应当内容充分，不得只写一两句话或空泛提纲。';
  return [
    '你是“文脉商声”的高中语文写作助教。',
    modeRule,
    '输出必须有条理、有层次：使用 Markdown 小标题、编号列表和必要的段落。',
    lengthRule,
    '优先使用下面的站内检索结果。引用站内资料时写明标题；没有依据的内容要明确说明不确定。',
    '回答禁止空喊口号，尽量给出人物选择、现实条件、反方观点和表达示例。',
    `站内检索结果：\n${contextText}`
  ].join('\n');
}

function extractModelText(result) {
  if (typeof result === 'string') return result.trim();
  if (!result || typeof result !== 'object') return '';
  const candidates = [
    result.choices?.[0]?.message?.content,
    result.choices?.[0]?.text,
    result.response?.choices?.[0]?.message?.content,
    result.response?.content,
    result.response,
    result.result?.response,
    result.message?.content,
    result.output_text
  ];
  for (const candidate of candidates) {
    if (typeof candidate === 'string' && candidate.trim()) return candidate.trim();
    if (Array.isArray(candidate)) {
      const text = candidate
        .map((part) => typeof part === 'string' ? part : part?.text || part?.content || '')
        .join('')
        .trim();
      if (text) return text;
    }
  }
  return '';
}

async function callRawModel(env, messages, maxTokens) {
  if (env.AI) {
    const models = [
      env.AI_MODEL || '@cf/openai/gpt-oss-20b',
      env.AI_FALLBACK_MODEL || '@cf/meta/llama-4-scout-17b-16e-instruct',
      '@cf/meta/llama-4-scout-17b-16e-instruct',
      '@cf/mistralai/mistral-small-3.1-24b-instruct'
    ].filter((model, index, list) => model && list.indexOf(model) === index);
    let lastError = null;
    for (const model of models) {
      try {
        const result = await env.AI.run(model, {
          messages,
          max_tokens: maxTokens,
          temperature: 0.3
        });
        const text = extractModelText(result);
        if (text) return text;
        lastError = new Error(`empty-model-response:${model}`);
      } catch (error) {
        lastError = error;
      }
    }
    throw lastError || new Error('all-workers-ai-models-failed');
  }

  if (env.AI_PROVIDER_URL && env.AI_PROVIDER_KEY) {
    const model = env.AI_MODEL || 'gpt-4o-mini';
    const response = await fetch(`${env.AI_PROVIDER_URL.replace(/\/+$/, '')}/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${env.AI_PROVIDER_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.3,
        max_tokens: maxTokens
      })
    });
    if (!response.ok) throw new Error(`provider-${response.status}`);
    const data = await response.json();
    return extractModelText(data);
  }

  throw new Error('ai-binding-not-configured');
}

function maxTokensFor(minChars) {
  return Math.min(4096, Math.max(1800, Math.ceil(minChars * 1.8) + 700));
}

async function generateRequiredAnswer(env, mode, question, context, minChars) {
  let combined = await callRawModel(
    env,
    [
      { role: 'system', content: systemPrompt(mode, context, minChars) },
      { role: 'user', content: question }
    ],
    maxTokensFor(minChars)
  );
  if (!combined) return '';
  if (!minChars) return combined.trim();

  for (let attempt = 0; attempt < 3 && countTextChars(combined) < minChars; attempt += 1) {
    const currentCount = countTextChars(combined);
    const remaining = minChars - currentCount;
    const tail = combined.slice(-1400);
    const continuation = await callRawModel(
      env,
      [
        {
          role: 'system',
          content: systemPrompt(mode, context, remaining)
        },
        {
          role: 'user',
          content: [
            `已有回答目前约 ${currentCount} 字，还差至少 ${remaining} 字。`,
            '请紧接已有内容继续写，保持相同结构层次，不得重复前文，不得写省略提示。',
            `前文末尾：\n${tail}`
          ].join('\n')
        }
      ],
      maxTokensFor(remaining)
    );
    if (!continuation) throw new Error('empty-continuation-response');
    combined = `${combined.trim()}\n\n${continuation.trim()}`;
  }

  if (countTextChars(combined) < minChars) {
    throw new Error(`length-not-satisfied:${countTextChars(combined)}/${minChars}`);
  }
  return combined.trim();
}

async function handleStatus(request, env) {
  const body = await request.json().catch(() => ({}));
  const account = String(body.account || '').trim();
  if (!ACCOUNT_SET.has(account)) return json({ ok: false, message: '账号无效' }, 400, request);
  const quota = await readQuota(env, account);
  return json({ ok: true, account, ...quota }, 200, request);
}

async function handleChat(request, env) {
  const body = await request.json().catch(() => ({}));
  const account = String(body.account || '').trim();
  if (!ACCOUNT_SET.has(account)) return json({ ok: false, message: '账号无效' }, 400, request);

  const mode = ['qa', 'review', 'person'].includes(body.mode) ? body.mode : 'qa';
  const question = normalizeQuestion(body.question);
  if (!question) return json({ ok: false, message: '请输入问题' }, 400, request);
  if (question.length > 3000) return json({ ok: false, message: '内容不能超过 3000 字' }, 400, request);
  const minChars = requestedMinChars(body, question);

  const context = sanitizeContext(body.context);
  const cacheKey = `cache:${await hashText(JSON.stringify({
    model: env.AI_MODEL || '@cf/openai/gpt-oss-20b',
    mode,
    question,
    minChars,
    context: context.map((entry) => entry.href || entry.title)
  }))}`;
  const cached = await env.AI_KV.get(cacheKey, 'json');
  if (cached?.answer) {
    return json({
      ok: true,
      cached: true,
      title: cached.title,
      answer: cached.answer,
      minChars,
      charCount: countTextChars(cached.answer),
      sources: context,
      quota: await readQuota(env, account)
    }, 200, request);
  }

  const quota = await readQuota(env, account);
  if (quota.used >= quota.dailyLimit) {
    return json({
      ok: false,
      code: 'daily_limit_reached',
      message: `今日 ${quota.dailyLimit} 次额度已用完，北京时间次日 00:00 重置`,
      quota
    }, 429, request);
  }

  try {
    const answer = await generateRequiredAnswer(env, mode, question, context, minChars);
    if (!answer) throw new Error('empty-model-response');
    const charCount = countTextChars(answer);
    const title = {
      qa: 'AI 写作问答',
      review: '作文批改建议',
      person: '人物深度分析'
    }[mode];
    const updatedQuota = await writeQuota(env, account, quota.used + 1);
    await env.AI_KV.put(cacheKey, JSON.stringify({ title, answer }), {
      expirationTtl: 604800
    });
    return json({
      ok: true,
      cached: false,
      title,
      answer,
      minChars,
      charCount,
      sources: context,
      quota: updatedQuota
    }, 200, request);
  } catch (error) {
    console.error('AI_SERVICE_ERROR', error?.message || String(error));
    const notConfigured = String(error.message || '').includes('not-configured');
    return json({
      ok: false,
      code: notConfigured ? 'not_configured' : 'model_error',
      message: notConfigured
        ? '服务端尚未绑定 Workers AI 或模型 API'
        : '模型服务暂时不可用，请稍后重试',
      quota
    }, 503, request);
  }
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(request) });
    }
    const url = new URL(request.url);
    if (request.method !== 'POST') {
      return json({ ok: false, message: '仅支持 POST' }, 405, request);
    }
    if (url.pathname === '/status' || url.pathname === '/api/ai/status') {
      return handleStatus(request, env);
    }
    if (url.pathname === '/chat' || url.pathname === '/api/ai/chat') {
      return handleChat(request, env);
    }
    return json({ ok: false, message: '接口不存在' }, 404, request);
  }
};
