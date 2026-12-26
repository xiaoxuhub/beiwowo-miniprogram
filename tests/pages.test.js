/**
 * 页面交互逻辑测试（v1.2）
 * 在 Node 中用 Page / Component 替身直接调用页面方法；不依赖微信开发者工具。
 * 播放地址刷新与视频加载失败重试在 tests/player.test.js 中单独测试。
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const data = require('../data.js');
const { MINI_ROOT, createPage, createComponent, tapEvent, withWx } = require('./helpers.js');

// ---------------- 首页 ----------------
test('首页：真实简介/公告加载，公告里的数量占位会替换成自动收录统计', async () => {
  const page = createPage('pages/home/index.js');
  assert.equal(page.data.profile.name, 'お布団巻き');
  assert.equal(page.data.profile.alias, '布团卷');
  assert.equal(page.data.profile.fanName, '被窝卷');
  assert.ok(page.data.announcement.title);
  assert.ok(page.data.stats && page.data.stats.total === data.replays.length + data.videos.length + data.creations.length);
  assert.equal(page.data.stats.total, data.stats.total);
  assert.ok(!/\{[a-z]+\}/.test(page.data.announcement.content), '公告里不应残留 {total} 之类的占位符');
  assert.ok(page.data.announcement.content.includes(`${data.stats.replays} 条直播回放`));
  assert.ok(page.data.announcement.content.includes(`${data.stats.videos} 条投稿视频`));
  assert.ok(page.data.announcement.content.includes(`${data.stats.creations} 条歌切与二创`));

  await withWx(async (calls) => {
    page.handleCopyLink(tapEvent({ url: page.data.profile.bilibiliUrl }));
    assert.equal(calls.clipboard[0], page.data.profile.bilibiliUrl);
    assert.equal(calls.toasts.at(-1), '链接已复制，去 B 站看看吧');

    page.handleCopyLink(tapEvent({ url: page.data.profile.liveUrl }));
    assert.equal(calls.clipboard[1], page.data.profile.liveUrl);
    assert.equal(calls.toasts.at(-1), '链接已复制，去 B 站看看吧');
  });
});

// ---------------- 直播回放 ----------------
test('直播回放：类型筛选、数量统计、恢复全部与链接复制', async () => {
  const page = createPage('pages/replays/index.js');
  assert.equal(page.data.activeType, '全部');
  assert.equal(page.data.filteredReplays.length, data.replays.length);
  assert.equal(page.data.filters[0].count, data.replays.length);
  assert.equal(page.data.filters.length, data.replayTypes.length);
  assert.equal(page.data.total, data.replays.length);

  const type = data.replayTypes.find((item) => item !== '全部');
  page.handleFilter(tapEvent({ type }));
  assert.equal(page.data.activeType, type);
  assert.ok(page.data.filteredReplays.length > 0);
  assert.ok(page.data.filteredReplays.every((item) => item.type === type));
  assert.ok(page.data.filteredReplays.length < data.replays.length);

  // 重复点击当前类型不产生额外变化
  const snapshot = page.data.filteredReplays;
  page.handleFilter(tapEvent({ type }));
  assert.equal(page.data.filteredReplays, snapshot);

  page.handleResetFilter();
  assert.equal(page.data.activeType, '全部');
  assert.equal(page.data.filteredReplays.length, data.replays.length);

  await withWx(async (calls) => {
    page.handleCopyLink(tapEvent({ url: page.data.filteredReplays[0].url }));
    assert.equal(calls.clipboard[0], page.data.filteredReplays[0].url);
    assert.match(calls.clipboard[0], /^https:\/\/www\.bilibili\.com\/video\/BV[0-9A-Za-z]{10}$/);
    assert.equal(calls.toasts.at(-1), '链接已复制，去 B 站看看吧');
  });
});

test('直播回放：每条回放都有已计算好的月.日与星期，并按投稿日期倒序', () => {
  const page = createPage('pages/replays/index.js');
  let previous = '';
  for (const item of page.data.filteredReplays) {
    assert.match(item.monthDay, /^\d{2}\.\d{2}$/);
    assert.match(item.weekday, /^周[一二三四五六日]$/);
    assert.equal(item.year, item.date.slice(0, 4));
    assert.ok(item.date <= previous || !previous, '回放列表应按日期从新到旧');
    previous = item.date;
  }
});

test('直播回放：点封面或「站内播放」进入播放页，带上来源栏目', async () => {
  const page = createPage('pages/replays/index.js');
  const target = page.data.filteredReplays[0];
  await withWx(async (calls) => {
    page.handlePlay(tapEvent({ id: target.id }));
    assert.deepEqual(calls.navigate, [`/pages/player/index?id=${encodeURIComponent(target.id)}&from=replays`]);
    page.handlePlay(tapEvent({}));
    assert.equal(calls.navigate.length, 1, '没有 id 的点击不应跳转');
  });
});

// ---------------- 投稿视频 ----------------
test('投稿视频：按类型筛选、统计数量、恢复全部与复制原链接', async () => {
  const page = createPage('pages/videos/index.js');
  assert.equal(page.data.activeType, '全部');
  assert.equal(page.data.filteredVideos.length, data.videos.length);
  assert.equal(page.data.filters.length, data.videoTypes.length);
  assert.equal(page.data.filters[0].count, data.videos.length);

  for (const type of data.videoTypes.slice(1)) {
    page.handleFilter(tapEvent({ type }));
    assert.equal(page.data.activeType, type);
    const count = data.videos.filter((item) => item.type === type).length;
    assert.equal(page.data.filteredVideos.length, count);
    assert.ok(page.data.filteredVideos.every((item) => item.type === type));
    assert.equal(page.data.filters.find((item) => item.label === type).count, count);
  }

  page.handleResetFilter();
  assert.equal(page.data.activeType, '全部');
  assert.equal(page.data.filteredVideos.length, data.videos.length);

  await withWx(async (calls) => {
    page.handleCopyLink(tapEvent({ url: page.data.filteredVideos[0].url }));
    assert.equal(calls.clipboard[0], page.data.filteredVideos[0].url);
    assert.match(calls.clipboard[0], /^https:\/\/www\.bilibili\.com\/video\/BV[0-9A-Za-z]{10}$/);
    assert.equal(calls.toasts.at(-1), '链接已复制，去 B 站看看吧');
  });
});

test('投稿视频：点封面或「站内播放」进入播放页，底部导航来源为投稿', async () => {
  const page = createPage('pages/videos/index.js');
  const target = data.videos[0];
  await withWx(async (calls) => {
    page.handlePlay(tapEvent({ id: target.id }));
    assert.deepEqual(calls.navigate, [`/pages/player/index?id=${encodeURIComponent(target.id)}&from=videos`]);
  });
});

// ---------------- 歌切 / 二创 ----------------
test('歌切/二创：首次进入不自动推荐；作品齐全，点击后随机且不连续重复', () => {
  const page = createPage('pages/creations/index.js');
  assert.equal(page.data.randomPick, null);
  assert.equal(page.data.creations.length, data.creations.length);
  assert.equal(page.data.creations[0].no, '01');
  assert.equal(page.data.creations.at(-1).no, String(data.creations.length));

  let lastId = '';
  const seen = new Set();
  for (let i = 0; i < 30; i++) {
    page.handleRandom();
    const pick = page.data.randomPick;
    assert.ok(pick, '点击后应有推荐结果');
    assert.ok(page.data.creations.some((item) => item.id === pick.id));
    if (lastId) {
      assert.notEqual(pick.id, lastId, '连续两次不应推荐同一条');
    }
    lastId = pick.id;
    seen.add(pick.id);
  }
  assert.ok(seen.size >= 5, '多次随机应能覆盖多条作品');
});

test('歌切/二创：没有可推荐内容时给出提示且不崩溃', async () => {
  const page = createPage('pages/creations/index.js');
  page.data.creations = [];
  await withWx(async (calls) => {
    page.handleRandom();
    assert.equal(page.data.randomPick, null);
    assert.ok(calls.toasts.at(-1).includes('还没有歌切或二创'));
  });
});

test('歌切/二创：复制按钮复制 B 站原视频链接，点推荐卡/按钮进入播放页', async () => {
  const page = createPage('pages/creations/index.js');
  page.handleRandom();
  await withWx(async (calls) => {
    page.handleCopyLink(tapEvent({ url: page.data.randomPick.url }));
    assert.equal(calls.clipboard[0], page.data.randomPick.url);
    assert.match(calls.clipboard[0], /^https:\/\/www\.bilibili\.com\/video\/BV[0-9A-Za-z]{10}$/);
    assert.equal(calls.toasts.at(-1), '链接已复制，去 B 站看看吧');

    page.handlePlay(tapEvent({ id: page.data.randomPick.id }));
    assert.deepEqual(calls.navigate, [`/pages/player/index?id=${encodeURIComponent(page.data.randomPick.id)}&from=creations`]);
    page.handlePlay(tapEvent({}));
    assert.equal(calls.navigate.length, 1);
  });
});

test('粉丝约稿位：未配置图片时提示待补充；配置外链图片后调用 previewImage', async () => {
  const page = createPage('pages/creations/index.js');
  assert.ok(page.data.fanarts.length >= 4);

  await withWx(async (calls) => {
    page.handleFanartTap(tapEvent({ index: 0 }));
    assert.equal(calls.preview.length, 0);
    assert.equal(calls.toasts.at(-1), '约稿位待补充：在 data.js 填写图片外链即可点亮');

    // 模拟站长填入了一张已获授权的公开外链图片
    page.data.fanarts[0].image = 'https://i0.hdslb.com/bfs/face/8e3603dce4caa1dba2aea948c9faf323623175ea.jpg';
    page.handleFanartTap(tapEvent({ index: 0 }));
    assert.equal(calls.preview.length, 1);
    assert.equal(calls.preview[0].current, page.data.fanarts[0].image);
    assert.deepEqual(calls.preview[0].urls, [page.data.fanarts[0].image]);
  });
});

// ---------------- 关于本站 ----------------
test('关于本站：识别示例邮箱，复制邮箱并提示替换；非官方声明仍在', async () => {
  const page = createPage('pages/about/index.js');
  assert.equal(page.data.emailIsPlaceholder, true);
  assert.match(page.data.about.disclaimer.body, /非官方/);
  assert.match(page.data.about.source.body, /自动搜索/);

  await withWx(async (calls) => {
    page.handleCopyEmail();
    assert.equal(calls.clipboard[0], 'weiwowo@example.com');
    assert.equal(calls.toasts.at(-1), '已复制示例邮箱，记得替换');
  });
});

// ---------------- 自定义底部导航 ----------------
test('自定义底部导航：5 个入口、已无入坑指南，点击切换并使用 reLaunch', async () => {
  const { instance } = createComponent('components/warm-tabbar/index.js');
  assert.equal(instance.data.items.length, 5);
  assert.deepEqual(
    instance.data.items.map((item) => item.key),
    ['home', 'replays', 'videos', 'creations', 'about']
  );
  assert.deepEqual(
    instance.data.items.map((item) => item.label),
    ['首页', '回放', '投稿', '歌切', '关于']
  );
  assert.ok(!instance.data.items.some((item) => /guide|指南/.test(item.key + item.label)));

  const appJson = JSON.parse(fs.readFileSync(path.join(MINI_ROOT, 'app.json'), 'utf8'));
  const registered = new Set(appJson.pages.map((page) => '/' + page));
  for (const item of instance.data.items) {
    assert.ok(registered.has(item.url), `tabBar 入口 ${item.url} 未在 app.json 注册`);
    assert.ok(item.glyph && item.label);
  }
  assert.ok(!appJson.pages.includes('pages/guide/index'), 'app.json 不应再注册入坑指南');

  instance.data.current = 'home';
  await withWx(async (calls) => {
    // 点击当前页：不重启页面
    instance.handleTap(tapEvent({ key: 'home', url: '/pages/home/index' }));
    assert.equal(calls.relaunch.length, 0);

    // 点击其他页：reLaunch 到目标页
    const target = instance.data.items.find((item) => item.key === 'about');
    instance.handleTap(tapEvent({ key: target.key, url: target.url }));
    assert.deepEqual(calls.relaunch, ['/pages/about/index']);

    // 缺少 url 的异常数据：不触发跳转
    instance.handleTap(tapEvent({ key: 'replays' }));
    assert.equal(calls.relaunch.length, 1);
  });
});
