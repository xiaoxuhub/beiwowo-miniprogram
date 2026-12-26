/**
 * 站内播放地址工具
 * ------------------------------------------------------------
 * 爬虫抓到的 MP4 直链来自 B 站 CDN，带有 deadline 签名，通常约 2 小时后过期。
 * 播放页先用 data.js 里尚未过期的地址；过期或切分 P 时，经 tools/playurl-proxy/
 * 的无状态代理重新取一次当前分 P 的地址。
 *
 * 为什么不能直接 wx.request B 站：微信会把 Referer 固定成 servicewechat.com，
 * B 站对这类请求返回 403；小代理会带正确的 B 站官方 Referer 去取地址。
 *
 * 本文件里的函数都是纯函数（不直接调用 wx.*），方便 Node 单测。
 */

const { PLAYURL_PROXY_BASE } = require('./playurl-config.js');

const PLAYURL_PROXY_PATH = '/playurl';
const QUALITY_LABELS = {
  16: '360P',
  32: '480P',
  64: '720P',
  80: '1080P',
  112: '1080P+',
  120: '4K'
};
// 直链过期前留出的安全余量（秒）
const FRESH_MARGIN_SECONDS = 120;

/**
 * 把 http / 协议相对地址统一成 https
 * @param {string} value
 * @returns {string}
 */
function toHttpsUrl(value) {
  const url = String(value == null ? '' : value).trim();
  if (url.indexOf('//') === 0) {
    return 'https:' + url;
  }
  if (url.indexOf('http://') === 0) {
    return 'https://' + url.slice('http://'.length);
  }
  return url;
}

/**
 * 从 CDN 直链里读取 deadline（Unix 秒）
 * @param {string} url
 * @returns {number} 没有时返回 0
 */
function parseDeadline(url) {
  const matched = /[?&]deadline=(\d+)/.exec(String(url || ''));
  return matched ? Number(matched[1]) : 0;
}

/**
 * 把 data.js 里的 stream* 字段包装成统一的直链对象
 * @param {object} work
 * @returns {{url: string, qualityLabel: string, expireAt: number, source: string}}
 */
function streamFromWork(work) {
  const item = work || {};
  return {
    url: toHttpsUrl(item.streamUrl),
    qualityLabel: String(item.streamQuality || ''),
    expireAt: Number(item.streamExpireAt || 0),
    source: 'snapshot'
  };
}

/**
 * 判断一个直链是否还值得直接交给 <video>
 * @param {object} stream { url, expireAt }
 * @param {number} [nowSeconds] 当前 Unix 秒，默认取系统时间
 * @returns {boolean}
 */
function isStreamUsable(stream, nowSeconds) {
  if (!stream || !stream.url) {
    return false;
  }
  const expireAt = Number(stream.expireAt || 0);
  if (!expireAt) {
    // 没有过期信息时先尝试播放，失败了再刷新
    return true;
  }
  const now = nowSeconds == null ? Math.floor(Date.now() / 1000) : Number(nowSeconds);
  return expireAt > now + FRESH_MARGIN_SECONDS;
}

/**
 * 组装 wx.request 的参数：经自建小代理取某个分 P 的匿名 MP4 直链。
 * 这里只传 bvid / cid，不携带 Cookie / 登录态；B 站接口参数由代理固定。
 * @param {object} work data.js 里的作品对象（需要 bvid）
 * @param {string|number} cid 分 P 的 cid
 * @param {string} [proxyBase] 可选，覆盖配置里的代理根地址（方便测试）
 * @returns {{url: string, data: object, method: string, timeout: number}}
 */
function buildPlayurlRequest(work, cid, proxyBase) {
  if (!work || !work.bvid || !cid) {
    throw new Error('缺少 BV 号或分 P 信息，无法刷新播放地址');
  }
  const base = String(proxyBase == null ? PLAYURL_PROXY_BASE : proxyBase)
    .trim()
    .replace(/\/+$/, '');
  if (!base) {
    throw new Error('还没有配置播放地址代理，请先部署并在 utils/playurl-config.js 里填写根地址');
  }
  return {
    url: base + PLAYURL_PROXY_PATH,
    data: {
      bvid: String(work.bvid),
      cid: String(cid)
    },
    method: 'GET',
    timeout: 15000
  };
}

/**
 * 解析 B 站 playurl 接口响应（兼容 wx.request 的 res.data 与 Node 请求结果）
 * @param {object} payload 接口 JSON
 * @param {number} [nowSeconds] 当前 Unix 秒，便于测试
 * @returns {{url: string, quality: number, qualityLabel: string, size: number, length: number, segmentCount: number, expireAt: number, source: string}}
 * @throws {Error} 接口返回失败或没有匿名 MP4 地址时抛出可读错误
 */
function parsePlayurlPayload(payload, nowSeconds) {
  if (!payload || typeof payload !== 'object') {
    throw new Error('播放地址接口返回为空');
  }
  if (Number(payload.code) !== 0) {
    const message = payload.message || payload.msg || '未知错误';
    throw new Error('B 站没有返回播放地址：' + message);
  }
  const data = payload.data || {};
  const list = Array.isArray(data.durl) ? data.durl : [];
  if (!list.length) {
    throw new Error('这个分 P 暂时没有可用的匿名 MP4 地址，可以复制链接去 B 站看。');
  }
  const first = list[0] || {};
  const rawUrl = first.url || first.backup_url || '';
  if (!rawUrl) {
    throw new Error('播放地址为空，可以复制链接去 B 站看。');
  }
  const url = toHttpsUrl(rawUrl);
  const now = nowSeconds == null ? Math.floor(Date.now() / 1000) : Number(nowSeconds);
  const quality = Number(data.quality || 0);
  return {
    url: url,
    quality: quality,
    qualityLabel: QUALITY_LABELS[quality] || (quality ? quality + 'P' : ''),
    size: Number(first.size || 0),
    length: Number(first.length || 0),
    segmentCount: list.length,
    expireAt: parseDeadline(url) || now + 7200,
    source: 'runtime'
  };
}

/**
 * 把过期时间戳转成北京时间 HH:mm，供页面提示「直链约几点到期」
 * @param {number} expireAt Unix 秒
 * @returns {string}
 */
function formatExpireTime(expireAt) {
  const seconds = Number(expireAt || 0);
  if (!seconds) {
    return '';
  }
  // 不依赖运行环境的时区：手动加 8 小时再取 UTC 小时 / 分钟
  const date = new Date((seconds + 8 * 3600) * 1000);
  const hh = date.getUTCHours();
  const mm = date.getUTCMinutes();
  return (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
}

module.exports = {
  PLAYURL_PROXY_BASE,
  PLAYURL_PROXY_PATH,
  QUALITY_LABELS,
  FRESH_MARGIN_SECONDS,
  toHttpsUrl,
  parseDeadline,
  streamFromWork,
  isStreamUsable,
  buildPlayurlRequest,
  parsePlayurlPayload,
  formatExpireTime
};
