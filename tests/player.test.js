/**
 * 站内播放测试：播放地址工具（纯函数）+ 播放页的缓存/刷新/分 P/错误处理逻辑。
 * 用 wx.request 替身模拟 B 站接口返回；测试本身不联网。
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const data = require('../data.js');
const {
  PLAYURL_PROXY_BASE,
  PLAYURL_PROXY_PATH,
  toHttpsUrl,
  parseDeadline,
  streamFromWork,
  isStreamUsable,
  buildPlayurlRequest,
  parsePlayurlPayload,
  formatExpireTime,
  FRESH_MARGIN_SECONDS
} = require('../utils/playurl.js');
const { getAllWorks, findWorkById, getWorkKind, buildPartLink, buildPlayerUrl } = require('../utils/works.js');
const { createPage, withWx } = require('./helpers.js');

function nowSeconds() {
  return Math.floor(Date.now() / 1000);
}

/** 造一条与 B 站 playurl 返回结构一致的测试响应（不是真实抓取数据） */
function playurlPayload(url) {
  return {
    code: 0,
    message: '0',
    data: {
      quality: 64,
      durl: [{ url, size: 123456, length: 60000, backup_url: null }]
    }
  };
}

/** 临时把作品快照的过期时间改掉，测试结束恢复，避免依赖抓取时刻 */
async function withWorkExpiry(work, expireAt, fn) {
  const oldExpire = work.streamExpireAt;
  work.streamExpireAt = expireAt;
  try {
    return await fn();
  } finally {
    work.streamExpireAt = oldExpire;
  }
}

// ---------------- utils/playurl.js ----------------
test('playurl 工具：协议相对与 http 地址统一成 https，解析 deadline', () => {
  assert.equal(toHttpsUrl('//cdn.example.com/a.mp4'), 'https://cdn.example.com/a.mp4');
  assert.equal(toHttpsUrl('http://cdn.example.com/a.mp4'), 'https://cdn.example.com/a.mp4');
  assert.equal(toHttpsUrl('https://cdn.example.com/a.mp4'), 'https://cdn.example.com/a.mp4');
  assert.equal(toHttpsUrl(''), '');
  assert.equal(parseDeadline('https://cdn.example.com/a.mp4?foo=1&deadline=1798108445&bar=2'), 1798108445);
  assert.equal(parseDeadline('https://cdn.example.com/a.mp4'), 0);
});

test('playurl 工具：直链是否可用会留出过期安全余量', () => {
  const stream = { url: 'https://cdn.example.com/a.mp4', expireAt: 10000 };
  assert.equal(isStreamUsable(stream, 10000 - FRESH_MARGIN_SECONDS - 1), true);
  assert.equal(isStreamUsable(stream, 10000 - FRESH_MARGIN_SECONDS), false);
  assert.equal(isStreamUsable(stream, 10000), false);
  assert.equal(isStreamUsable({ url: '', expireAt: 99999 }, 1), false);
  assert.equal(isStreamUsable({ url: 'https://cdn.example.com/a.mp4', expireAt: 0 }, 1), true, '缺少过期信息时先尝试播放');
  assert.equal(isStreamUsable(null, 1), false);
});

test('playurl 工具：从作品字段生成直链对象，并组装指向小代理的刷新请求', () => {
  const work = data.replays[0];
  const stream = streamFromWork(work);
  assert.deepEqual(stream, {
    url: work.streamUrl,
    qualityLabel: '720P',
    expireAt: work.streamExpireAt,
    source: 'snapshot'
  });

  const request = buildPlayurlRequest(work, work.parts[0].cid);
  assert.equal(request.url, PLAYURL_PROXY_BASE + PLAYURL_PROXY_PATH);
  assert.equal(request.method, 'GET');
  assert.equal(request.timeout, 15000);
  assert.deepEqual(request.data, { bvid: work.bvid, cid: String(work.parts[0].cid) }, '只把 bvid/cid 交给代理，B 站参数由代理固定');
  assert.equal('cookie' in request.data, false, '不得携带登录 Cookie');
  assert.equal('qn' in request.data, false, '客户端不能自带 B 站查询参数');
  const customBase = buildPlayurlRequest(work, work.parts[0].cid, 'https://proxy.example.com///');
  assert.equal(customBase.url, 'https://proxy.example.com/playurl');
  assert.throws(() => buildPlayurlRequest(work, work.parts[0].cid, '   '), /还没有配置播放地址代理/);
  assert.throws(() => buildPlayurlRequest({}, '123'), /缺少 BV 号或分 P/);
  assert.throws(() => buildPlayurlRequest(work, ''), /缺少 BV 号或分 P/);
});

test('playurl 工具：解析 720P 响应、backup_url 与过期时间；异常响应给出可读错误', () => {
  const now = 1800000000;
  const url = 'http://cdn.example.com/v.mp4?deadline=1800003600&x=1';
  const stream = parsePlayurlPayload(playurlPayload(url), now);
  assert.equal(stream.url, 'https://cdn.example.com/v.mp4?deadline=1800003600&x=1');
  assert.equal(stream.quality, 64);
  assert.equal(stream.qualityLabel, '720P');
  assert.equal(stream.expireAt, 1800003600);
  assert.equal(stream.source, 'runtime');
  assert.equal(stream.size, 123456);
  assert.equal(stream.length, 60000);
  assert.equal(stream.segmentCount, 1);

  const backup = parsePlayurlPayload({ code: 0, data: { quality: 32, durl: [{ backup_url: '//cdn.example.com/b.mp4' }] } }, now);
  assert.equal(backup.url, 'https://cdn.example.com/b.mp4');
  assert.equal(backup.qualityLabel, '480P');
  assert.equal(backup.expireAt, now + 7200, '缺少 deadline 时按 2 小时兜底');

  assert.throws(() => parsePlayurlPayload(null), /返回为空/);
  assert.throws(() => parsePlayurlPayload({ code: -403, message: '访问权限不足' }), /访问权限不足/);
  assert.throws(() => parsePlayurlPayload({ code: 0, data: { durl: [] } }), /没有可用的匿名 MP4/);
  assert.throws(() => parsePlayurlPayload({ code: 0, data: { durl: [{}] } }), /播放地址为空/);
});

test('playurl 工具：过期时间按北京时间 HH:mm 显示', () => {
  // 2026-12-24 16:00:00 +08:00 = 2026-12-24 08:00:00 UTC
  const ts = Date.UTC(2026, 11, 24, 8, 0, 0) / 1000;
  assert.equal(formatExpireTime(ts), '16:00');
  assert.equal(formatExpireTime(ts + 65 * 60), '17:05');
  assert.equal(formatExpireTime(0), '');
});

// ---------------- utils/works.js ----------------
test('works 工具：三类作品合并查找、来源判断、分 P 链接与播放页地址', () => {
  const all = getAllWorks();
  assert.equal(all.length, data.replays.length + data.videos.length + data.creations.length);
  for (const sample of [data.replays[0], data.videos[0], data.creations[0]]) {
    assert.equal(findWorkById(sample.id), sample);
    assert.equal(getWorkKind(sample), sample.id.split('-')[0] + 's');
    assert.equal(buildPlayerUrl(sample, getWorkKind(sample)).includes(`id=${encodeURIComponent(sample.id)}`), true);
  }
  assert.equal(findWorkById(''), null);
  assert.equal(findWorkById('replay-not-exist'), null);
  assert.equal(getWorkKind('video-BV1234567890'), 'videos');
  assert.equal(getWorkKind('creation-BV1234567890'), 'creations');
  assert.equal(getWorkKind('replay-BV1234567890'), 'replays');

  const multi = data.replays.find((item) => item.partCount > 1);
  assert.equal(buildPartLink(multi, 1), multi.url);
  assert.equal(buildPartLink(multi, 3), `${multi.url}?p=3`);
  assert.equal(buildPartLink({ url: 'https://www.bilibili.com/video/BV1xx411c7mD?x=1' }, 2), 'https://www.bilibili.com/video/BV1xx411c7mD?x=1&p=2');
  assert.equal(buildPartLink(null, 2), '');
  assert.equal(buildPlayerUrl(null), '/pages/home/index');
  assert.equal(buildPlayerUrl({ id: 'video-x' }, 'videos'), '/pages/player/index?id=video-x&from=videos');
});

// ---------------- pages/player/index.js ----------------
test('播放页：快照直链未过期时直接播放，不发网络请求', async () => {
  const work = data.replays[0];
  const fresh = nowSeconds() + 3600;
  await withWorkExpiry(work, fresh, async () => {
    await withWx(async (calls) => {
      const page = createPage('pages/player/index.js');
      page.onLoad({ id: work.id, from: 'replays' });
      assert.equal(calls.requests.length, 0, '未过期不应再请求 B 站');
      assert.equal(page.data.work.id, work.id);
      assert.equal(page.data.fromTab, 'replays');
      assert.equal(page.data.videoUrl, work.streamUrl);
      assert.equal(page.data.showVideo, true);
      assert.equal(page.data.isLoading, false);
      assert.equal(page.data.poster, work.cover);
      assert.equal(page.data.currentPage, 1);
      assert.equal(page.data.totalParts, work.partCount);
      assert.equal(page.data.isMulti, work.partCount > 1);
      assert.equal(page.data.streamMeta.sourceLabel, '爬虫缓存直链');
      assert.match(page.data.streamMeta.metaText, /720P/);
      assert.match(page.data.streamMeta.expireText, /^\d{2}:\d{2}$/);
    });
  });
});

test('播放页：快照过期时经小代理刷新，成功后可播放', async () => {
  const work = data.videos[0];
  const future = nowSeconds() + 3600;
  const refreshed = `https://cdn.example.com/refreshed-${work.bvid}.mp4?deadline=${future}`;
  await withWorkExpiry(work, 1, async () => {
    await withWx(async (calls, wx) => {
      wx._onRequest = (options) => options.success({ data: playurlPayload(refreshed) });
      const page = createPage('pages/player/index.js');
      page.onLoad({ id: work.id, from: 'videos' });
      assert.equal(calls.requests.length, 1);
      const req = calls.requests[0];
      assert.equal(req.url, PLAYURL_PROXY_BASE + PLAYURL_PROXY_PATH);
      assert.equal(req.method, 'GET');
      assert.deepEqual(req.data, { bvid: work.bvid, cid: String(work.cid) });
      assert.equal(page.data.videoUrl, refreshed);
      assert.equal(page.data.showVideo, true);
      assert.equal(page.data.isLoading, false);
      assert.equal(page.data.streamMeta.sourceLabel, '刚刚经代理刷新');
      assert.match(page.data.streamMeta.metaText, /720P/);
    });
  });
});

test('播放页：没有 id 或 id 不存在时展示友好的空状态', async () => {
  await withWx(async (calls) => {
    const page = createPage('pages/player/index.js');
    page.onLoad({ id: 'replay-不存在', from: 'replays' });
    assert.equal(page.data.notFound, true);
    assert.equal(page.data.isLoading, false);
    assert.match(page.data.loadError, /没有找到这条作品/);
    assert.equal(calls.requests.length, 0);
    assert.equal(page.data.showVideo, false);
  });
});

test('播放页：多 P 作品切到第 2 P 时用新的 cid 刷新地址，复制链接带 ?p=2', async () => {
  const work = data.replays.find((item) => item.partCount > 1);
  assert.ok(work, '测试需要一条多 P 回放');
  const future = nowSeconds() + 3600;
  const refreshed = `https://cdn.example.com/part2-${work.bvid}.mp4?deadline=${future}`;
  await withWorkExpiry(work, future, async () => {
    await withWx(async (calls, wx) => {
      wx._onRequest = (options) => options.success({ data: playurlPayload(refreshed) });
      const page = createPage('pages/player/index.js');
      page.onLoad({ id: work.id, from: 'replays' });
      assert.equal(page.data.videoUrl, work.streamUrl);
      assert.equal(page.data.isMulti, true);

      // 点当前 P 或越界 P 不应触发请求
      page.handleSwitchPart({ currentTarget: { dataset: { page: 1 } } });
      page.handleSwitchPart({ currentTarget: { dataset: { page: 999 } } });
      page.handleSwitchPart({ currentTarget: { dataset: {} } });
      assert.equal(calls.requests.length, 0);

      page.handleSwitchPart({ currentTarget: { dataset: { page: 2 } } });
      assert.equal(calls.requests.length, 1, '第 2 P 没有缓存直链，应请求刷新');
      assert.equal(calls.requests[0].data.bvid, work.bvid);
      assert.equal(calls.requests[0].data.cid, String(work.parts[1].cid));
      assert.equal(calls.requests[0].data.cid === String(work.parts[0].cid), false, '必须使用第 2 P 自己的 cid');
      assert.equal(page.data.currentPage, 2);
      assert.equal(page.data.videoUrl, refreshed);
      assert.equal(page.data.currentPartTitle, work.parts[1].title);

      page.handleCopyLink();
      assert.equal(calls.clipboard.at(-1), `${work.url}?p=2`);
      assert.equal(calls.toasts.at(-1), '链接已复制，去 B 站看看吧');
    });
  });
});

test('播放页：视频加载失败时自动刷新一次；再次失败停下来并给出错误提示', async () => {
  const work = data.creations[0];
  const future = nowSeconds() + 3600;
  const refreshed = `https://cdn.example.com/retry-${work.bvid}.mp4?deadline=${future}`;
  await withWorkExpiry(work, future, async () => {
    await withWx(async (calls, wx) => {
      wx._onRequest = (options) => options.success({ data: playurlPayload(refreshed) });
      const page = createPage('pages/player/index.js');
      page.onLoad({ id: work.id, from: 'creations' });
      assert.equal(calls.requests.length, 0);
      assert.equal(page.data.videoUrl, work.streamUrl);

      // 第一次播放报错：自动强制刷新一次，重新拿地址
      page.handleVideoError();
      assert.equal(calls.requests.length, 1);
      assert.equal(page.data.videoUrl, refreshed);
      assert.equal(page.data.showVideo, true);

      // 刷新后的地址仍加载失败：不再循环请求，展示错误卡片
      page.handleVideoError();
      assert.equal(calls.requests.length, 1, '同一次加载不应无限自动重试');
      assert.equal(page.data.showVideo, false);
      assert.match(page.data.loadError, /视频没有成功加载/);
    });
  });
});

test('播放页：刷新请求失败时给出可读错误；点「再试一次」可恢复', async () => {
  const work = data.creations[1];
  const future = nowSeconds() + 3600;
  await withWorkExpiry(work, 1, async () => {
    await withWx(async (calls, wx) => {
      wx._onRequest = (options) => options.fail({ errMsg: 'request:fail timeout' });
      const page = createPage('pages/player/index.js');
      page.onLoad({ id: work.id, from: 'creations' });
      assert.equal(calls.requests.length, 1);
      assert.equal(page.data.showVideo, false);
      assert.equal(page.data.isLoading, false);
      assert.match(page.data.loadError, /超时/);

      // 网络恢复后点重试
      wx._onRequest = (options) => options.success({ data: playurlPayload(`https://cdn.example.com/retry-ok.mp4?deadline=${future}`) });
      page.handleRetry();
      assert.equal(calls.requests.length, 2);
      assert.equal(page.data.showVideo, true);
      assert.equal(page.data.loadError, '');
      assert.equal(page.data.videoUrl, 'https://cdn.example.com/retry-ok.mp4?deadline=' + future);
    });
  });
});

test('播放页：未放行接口域名 / 接口返回错误码时给出对应提示', async () => {
  const work = data.videos[1];
  await withWorkExpiry(work, 1, async () => {
    await withWx(async (calls, wx) => {
      wx._onRequest = (options) => options.fail({ errMsg: 'request:fail url not in domain list' });
      let page = createPage('pages/player/index.js');
      page.onLoad({ id: work.id, from: 'videos' });
      assert.match(page.data.loadError, /没有放行播放地址代理/);

      wx._onRequest = (options) => options.success({ data: { code: -404, message: '啥都木有' } });
      page = createPage('pages/player/index.js');
      page.onLoad({ id: work.id, from: 'videos' });
      assert.equal(calls.requests.length, 2);
      assert.match(page.data.loadError, /B 站没有返回播放地址：啥都木有/);
      assert.equal(page.data.showVideo, false);
    });
  });
});
