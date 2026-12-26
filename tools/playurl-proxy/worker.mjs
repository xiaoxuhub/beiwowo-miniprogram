/**
 * 被窝卷的小窝 · 播放地址代理（只有这一个接口，无状态、无数据库、无登录）
 * ------------------------------------------------------------
 * 为什么需要它：微信 wx.request 的 Referer 固定为 servicewechat.com，且不能改；
 * B 站 playurl 对这类 Referer 返回 403。这个 Worker 用固定的 B 站官方站点
 * Referer 请求公开 playurl，再把匿名 MP4 地址交给小程序。
 *
 * 边界：
 *   - 只允许 GET /playurl?bvid=BV...&cid=... 和 GET /health；
 *   - bvid / cid 严格校验，不接收自由 URL，不转发 Cookie、Authorization；
 *   - 不保存任何数据，不代理视频流，返回的仍是 B 站 CDN 临时直链；
 *   - 上游参数固定为匿名 720P（qn=64&fnval=0&platform=html5&high_quality=1）。
 *
 * 同一份代码既可被 Cloudflare Worker 作为默认导出运行，也可被 local.mjs
 * 在 Node.js 20+ 里通过 handlePlayurlRequest 运行。
 */

export const UPSTREAM_PLAYURL_API = 'https://api.bilibili.com/x/player/playurl';
export const UPSTREAM_TIMEOUT_MS = 15000;

const UPSTREAM_HEADERS = {
  Accept: 'application/json, text/plain, */*',
  Referer: 'https://www.bilibili.com/',
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
};

const RESPONSE_HEADERS = {
  'content-type': 'application/json; charset=utf-8',
  'cache-control': 'no-store',
  'access-control-allow-origin': '*',
  'access-control-allow-methods': 'GET, OPTIONS',
  'access-control-allow-headers': 'content-type'
};

function jsonResponse(payload, status) {
  return new Response(JSON.stringify(payload), {
    status: status || 200,
    headers: RESPONSE_HEADERS
  });
}

function errorResponse(code, message, status) {
  return jsonResponse({ code: code, message: message }, status || 200);
}

function pickText(value, maxLength) {
  return String(value == null ? '' : value).trim().slice(0, maxLength || 200);
}

/**
 * 只保留小程序需要的字段，避免把上游多余的响应原样透传出去。
 * @param {any} raw B 站 playurl 的 JSON
 * @returns {object}
 */
export function slimPlayurlPayload(raw) {
  const data = raw && raw.data && typeof raw.data === 'object' ? raw.data : {};
  const list = Array.isArray(data.durl) ? data.durl : [];
  const durl = [];
  for (const item of list.slice(0, 20)) {
    if (!item || typeof item !== 'object') {
      continue;
    }
    const url = typeof item.url === 'string' ? item.url : '';
    let backup = '';
    if (Array.isArray(item.backup_url)) {
      backup = item.backup_url.find((value) => typeof value === 'string' && value) || '';
    } else if (typeof item.backup_url === 'string') {
      backup = item.backup_url;
    }
    if (!url && !backup) {
      continue;
    }
    durl.push({
      url: url,
      backup_url: backup || null,
      size: Number(item.size) || 0,
      length: Number(item.length) || 0
    });
  }
  return {
    code: 0,
    message: pickText(raw && raw.message, 120) || '0',
    data: {
      quality: Number(data.quality) || 0,
      durl: durl
    }
  };
}

/**
 * 处理一次代理请求。
 * @param {Request} request
 * @param {{ fetchImpl?: typeof fetch, timeoutMs?: number }} [options]
 * @returns {Promise<Response>}
 */
export async function handlePlayurlRequest(request, options) {
  const opts = options || {};
  const fetchImpl = opts.fetchImpl || fetch;
  const timeoutMs = Number(opts.timeoutMs) > 0 ? Number(opts.timeoutMs) : UPSTREAM_TIMEOUT_MS;
  const method = String((request && request.method) || 'GET').toUpperCase();

  if (method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: RESPONSE_HEADERS });
  }

  let url;
  try {
    url = new URL(request.url);
  } catch (error) {
    return errorResponse(-400, '请求地址不合法', 400);
  }

  if (url.pathname === '/health') {
    if (method !== 'GET') {
      return errorResponse(-405, '只支持 GET 请求', 405);
    }
    return jsonResponse({ ok: true, service: 'beiwowo-playurl-proxy' }, 200);
  }

  if (url.pathname !== '/playurl') {
    return errorResponse(-404, '接口不存在，只提供 /playurl 和 /health', 404);
  }
  if (method !== 'GET') {
    return errorResponse(-405, '只支持 GET 请求', 405);
  }

  // 这两个值只用于拼 B 站官方 playurl 的查询参数，不接受完整 URL / 其他参数。
  const bvids = url.searchParams.getAll('bvid');
  const cids = url.searchParams.getAll('cid');
  const bvid = bvids.length === 1 ? pickText(bvids[0], 24) : '';
  const cid = cids.length === 1 ? pickText(cids[0], 24) : '';
  if (!/^BV[0-9A-Za-z]{10}$/.test(bvid) || !/^\d{1,20}$/.test(cid)) {
    return errorResponse(-400, '缺少或不合法的 bvid / cid', 400);
  }

  const upstream = new URL(UPSTREAM_PLAYURL_API);
  upstream.searchParams.set('bvid', bvid);
  upstream.searchParams.set('cid', cid);
  upstream.searchParams.set('qn', '64');
  upstream.searchParams.set('fnval', '0');
  upstream.searchParams.set('platform', 'html5');
  upstream.searchParams.set('high_quality', '1');

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  let upstreamResponse;
  try {
    upstreamResponse = await fetchImpl(upstream.toString(), {
      method: 'GET',
      headers: UPSTREAM_HEADERS,
      signal: controller.signal
    });
  } catch (error) {
    const aborted = Boolean(error && error.name === 'AbortError');
    return errorResponse(
      aborted ? -504 : -502,
      aborted ? '播放地址代理请求 B 站超时' : '播放地址代理暂时连不上 B 站',
      502
    );
  } finally {
    clearTimeout(timer);
  }

  if (!upstreamResponse.ok) {
    return errorResponse(
      -502,
      'B 站播放地址接口暂时不可用（HTTP ' + upstreamResponse.status + '）',
      502
    );
  }

  let raw;
  try {
    raw = await upstreamResponse.json();
  } catch (error) {
    return errorResponse(-502, 'B 站播放地址接口返回了无法解析的内容', 502);
  }

  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return errorResponse(-502, 'B 站播放地址接口返回格式异常', 502);
  }
  if (Number(raw.code) !== 0) {
    const numericCode = Number(raw.code);
    return errorResponse(
      Number.isFinite(numericCode) ? numericCode : -502,
      pickText(raw.message || raw.msg, 200) || '未知错误',
      200
    );
  }
  return jsonResponse(slimPlayurlPayload(raw), 200);
}

export default {
  async fetch(request) {
    return handlePlayurlRequest(request);
  }
};
