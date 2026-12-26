/**
 * 数据契约测试（v1.2 自动收录 + 站内播放版）
 * 守住：真实 B 站数据、三栏分类、分 P 与临时播放地址、非官方声明、邮箱占位提示。
 * 自动抓取由离线爬虫完成；本测试只读本地 data.js，不联网。
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const data = require('../data.js');
const { isPlaceholderText } = require('../utils/links.js');

test('data.js 导出页面所需的全部数据集合，且已移除入坑指南数据', () => {
  const expected = [
    'site',
    'profile',
    'announcement',
    'stats',
    'replayTypes',
    'replays',
    'videoTypes',
    'videos',
    'creationTypes',
    'creations',
    'fanarts',
    'about'
  ];
  for (const key of expected) {
    assert.ok(key in data, `缺少导出字段 ${key}`);
  }
  for (const key of ['replays', 'videos', 'creations', 'fanarts']) {
    assert.ok(Array.isArray(data[key]), `${key} 应为数组`);
  }
  assert.equal('guideSteps' in data, false, '入坑指南已按需求移除');
  assert.equal('faqs' in data, false, '入坑指南 FAQ 已按需求移除');
  assert.equal('guideQuote' in data, false, '入坑指南页尾已按需求移除');
});

test('自动收录数量与统计一致：三类真实作品，id 全部唯一', () => {
  assert.ok(data.replays.length > 0 && data.videos.length > 0 && data.creations.length > 0);
  assert.equal(data.stats.replays, data.replays.length);
  assert.equal(data.stats.videos, data.videos.length);
  assert.equal(data.stats.creations, data.creations.length);
  assert.equal(data.stats.total, data.replays.length + data.videos.length + data.creations.length);
  assert.equal(data.stats.parts, [...data.replays, ...data.videos, ...data.creations].reduce((sum, item) => sum + item.partCount, 0));
  assert.ok(data.stats.parts > data.stats.total, '应包含多 P 长档回放等额外分 P');

  for (const [name, list] of Object.entries({ replays: data.replays, videos: data.videos, creations: data.creations, fanarts: data.fanarts })) {
    const ids = list.map((item) => item.id);
    assert.equal(new Set(ids).size, ids.length, `${name} 中存在重复 id`);
    ids.forEach((id) => assert.ok(id && typeof id === 'string', `${name} 的 id 必须是非空字符串`));
  }
  const allIds = [...data.replays, ...data.videos, ...data.creations].map((item) => item.id);
  assert.equal(new Set(allIds).size, allIds.length, '三类作品的 id 也不能互相重复');
});

test('首页资料：真实 UP 主头像、昵称、UID、直播间与最新公告', () => {
  assert.equal(data.site.upName, '布团卷');
  assert.equal(data.site.fanName, '被窝卷');
  assert.equal(data.profile.name, 'お布団巻き');
  assert.equal(data.profile.alias, '布团卷');
  assert.ok(data.profile.fanName && data.profile.intro);
  assert.ok(Array.isArray(data.profile.tags) && data.profile.tags.length >= 2);
  assert.equal(data.profile.uid, '19206492');
  assert.equal(data.profile.roomId, '2136976');
  assert.equal(data.profile.bilibiliUrl, 'https://space.bilibili.com/19206492');
  assert.equal(data.profile.liveUrl, 'https://live.bilibili.com/2136976');
  assert.match(data.profile.avatarUrl, /^https:\/\/i\d\.hdslb\.com\/bfs\/face\/[0-9a-f]+\.(?:jpg|png|webp)$/);
  assert.ok(data.announcement.title && data.announcement.date && data.announcement.content);
  assert.match(data.announcement.content, /\{total\}/, '公告应在页面加载时用真实统计替换花括号占位');
  assert.equal(isPlaceholderText(data.profile.bilibiliUrl), false);
  assert.equal(isPlaceholderText(data.profile.liveUrl), false);
  assert.equal(isPlaceholderText(data.profile.avatarUrl), false);
  assert.equal(isPlaceholderText(data.announcement.title), false);
});

test('直播回放：真实作品，类型、封面、日期与多 P 分档齐全', () => {
  assert.deepEqual(data.replayTypes, ['全部', '常规回放', '长档回放']);
  for (const item of data.replays) {
    assert.ok(item.id && item.title && item.date && item.type && item.author && item.summary);
    assert.match(item.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(item.bvid, /^BV[0-9A-Za-z]{10}$/, `${item.id} 的 bvid 格式不正确`);
    assert.equal(item.id, `replay-${item.bvid}`);
    assert.match(item.duration, /^\d{1,3}:\d{2}(?::\d{2})?$/);
    assert.ok(data.replayTypes.slice(1).includes(item.type), `回放类型 ${item.type} 未出现在 replayTypes`);
    assert.equal(item.url, `https://www.bilibili.com/video/${item.bvid}`);
    assert.match(item.cover, /^https:\/\/i\d\.hdslb\.com\/bfs\/archive\/[0-9a-f]+\.(?:jpg|png|webp)$/);
    assert.equal(isPlaceholderText(item.url), false);
    assert.equal(isPlaceholderText(item.title), false);
    assert.match(item.streamUrl, /^https:\/\//, `${item.id} 缺少 HTTPS 临时播放地址`);
    assert.ok(['360P', '480P', '720P'].includes(item.streamQuality), `${item.id} 的画质标记异常`);
    assert.ok(item.streamExpireAt > 0, `${item.id} 缺少直链过期时间`);
  }
  for (const type of data.replayTypes.slice(1)) {
    assert.ok(data.replays.some((item) => item.type === type), `replayTypes 中的 ${type} 没有对应回放`);
  }
  assert.ok(data.replays.filter((item) => item.partCount > 1).length >= 10, '应包含多 P 直播留档');
});

test('投稿视频：真实作品，覆盖翻唱、翻唱 MV 与投稿', () => {
  assert.deepEqual(data.videoTypes, ['全部', '翻唱', '翻唱 MV', '投稿']);
  for (const item of data.videos) {
    assert.ok(item.id && item.title && item.date && item.type && item.author && item.summary);
    assert.equal(item.id, `video-${item.bvid}`);
    assert.match(item.bvid, /^BV[0-9A-Za-z]{10}$/);
    assert.match(item.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(item.duration, /^\d{1,3}:\d{2}(?::\d{2})?$/);
    assert.ok(data.videoTypes.slice(1).includes(item.type), `投稿类型 ${item.type} 未出现在 videoTypes`);
    assert.equal(item.url, `https://www.bilibili.com/video/${item.bvid}`);
    assert.match(item.cover, /^https:\/\/i\d\.hdslb\.com\/bfs\/archive\//);
    assert.match(item.streamUrl, /^https:\/\//);
    assert.ok(['360P', '480P', '720P', '1080P'].includes(item.streamQuality), `${item.id} 的画质标记异常`);
    assert.ok(item.streamExpireAt > 0);
  }
  for (const type of data.videoTypes.slice(1)) {
    assert.ok(data.videos.some((item) => item.type === type), `videoTypes 中的 ${type} 没有对应视频`);
  }
});

test('歌切 / 二创：真实作品，覆盖歌切、二创与合集，不再限制为手选 6 条', () => {
  assert.deepEqual(data.creationTypes, ['全部', '歌切', '二创', '合集']);
  for (const item of data.creations) {
    assert.ok(item.id && item.title && item.note && item.author && item.date);
    assert.equal(item.id, `creation-${item.bvid}`);
    assert.match(item.bvid, /^BV[0-9A-Za-z]{10}$/);
    assert.match(item.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(item.duration, /^\d{1,3}:\d{2}(?::\d{2})?$/);
    assert.ok(['歌切', '二创', '合集'].includes(item.category));
    assert.ok(item.glyph && item.tone);
    assert.equal(item.url, `https://www.bilibili.com/video/${item.bvid}`);
    assert.match(item.cover, /^https:\/\/i\d\.hdslb\.com\/bfs\/archive\//);
    assert.match(item.streamUrl, /^https:\/\//);
    assert.ok(['360P', '480P', '720P', '1080P'].includes(item.streamQuality), `${item.id} 的画质标记异常`);
    assert.ok(item.streamExpireAt > 0);
    assert.equal(isPlaceholderText(item.title), false);
    assert.equal(isPlaceholderText(item.url), false);
  }
  for (const type of data.creationTypes.slice(1)) {
    assert.ok(data.creations.some((item) => item.category === type), `creationTypes 中的 ${type} 没有对应作品`);
  }
  assert.notEqual(data.replays.length + data.creations.length, 6, '总数应已超过最初手选的 6 条');
});

test('分 P 数据自洽：每条作品至少有 1 P，分 P cid 与主 cid 对应', () => {
  const all = [...data.replays, ...data.videos, ...data.creations];
  for (const item of all) {
    assert.ok(Number.isInteger(item.partCount) && item.partCount >= 1, `${item.id} 的 partCount 非法`);
    assert.ok(Array.isArray(item.parts) && item.parts.length === item.partCount, `${item.id} 的 parts 数量与 partCount 不一致`);
    assert.ok(item.cid, `${item.id} 缺少主 cid`);
    assert.equal(item.parts[0].page, 1);
    assert.equal(String(item.parts[0].cid), String(item.cid));
    item.parts.forEach((part, index) => {
      assert.equal(part.page, index + 1, `${item.id} 的分 P 序号应从 1 连续递增`);
      assert.ok(part.cid, `${item.id} 第 ${part.page} P 缺少 cid`);
    });
    for (const key of ['streamUrl', 'cover']) {
      assert.equal(/^https:\/\//.test(item[key]), true, `${item.id} 的 ${key} 必须是 HTTPS 地址`);
    }
  }
});

test('粉丝约稿展示位：默认全是纯色块，允许配置外链或本地图片', () => {
  assert.equal(data.fanarts.length, 6);
  for (const item of data.fanarts) {
    assert.ok(item.id && item.title && item.caption && item.tone);
    assert.equal(typeof item.image, 'string');
    if (item.image) {
      assert.ok(
        item.image.startsWith('/assets/fanarts/') || /^https:\/\//i.test(item.image),
        '约稿图应为本地 assets 路径或 HTTPS 外链'
      );
    }
  }
  assert.equal(data.fanarts.filter((item) => !item.image).length, data.fanarts.length, '默认交付应全部为占位色块');
});

test('关于本站：非官方声明、B 站来源、爬虫与站内播放说明、示例邮箱齐全', () => {
  assert.match(data.about.disclaimer.body, /非官方/);
  assert.match(data.about.disclaimer.body, /不是.*官方网站/);
  assert.match(data.about.source.body, /B\s*站/);
  assert.match(data.about.source.body, /爬虫/, '关于页应说明数据由爬虫抓取');
  assert.match(data.about.source.body, /播放/, '关于页应说明站内播放与临时地址');
  assert.equal(data.about.contact.email, 'weiwowo@example.com');
  assert.ok(isPlaceholderText(data.about.contact.email));
  assert.ok(Array.isArray(data.about.credits) && data.about.credits.length >= 2);
  assert.equal(data.about.updateLog.version, 'v1.2.0');
  assert.match(data.about.updateLog.text, /移除入坑指南/);
  assert.ok(data.about.footer.includes('非官方'));
});
