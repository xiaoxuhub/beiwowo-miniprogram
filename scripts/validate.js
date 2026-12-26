#!/usr/bin/env node
/**
 * 被窝卷的小窝 · v1.2 自动收录 + 站内播放版结构与体检脚本
 * 运行：node scripts/validate.js
 * 只读取本地文件与快照，不联网、不修改任何内容。
 */
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const exists = (rel) => fs.existsSync(path.join(ROOT, rel));

const checks = [];
function check(name, fn) {
  try {
    const detail = fn();
    checks.push({ name, ok: true, detail: detail || '' });
  } catch (error) {
    checks.push({ name, ok: false, detail: error.message });
  }
}
function expect(condition, message) {
  if (!condition) throw new Error(message);
}

const data = require(path.join(ROOT, 'data.js'));
const app = JSON.parse(read('app.json'));
const project = JSON.parse(read('project.config.json'));

const pageKeys = ['home', 'replays', 'videos', 'creations', 'about'];
const playerKey = 'player';
const pages = app.pages || [];
const allWorks = [...data.replays, ...data.videos, ...data.creations];
const crawlerRoot = 'tools/bilibili-crawler';
const snapshotRoot = crawlerRoot + '/snapshots';
const listJson = (dir) => (exists(dir) ? fs.readdirSync(path.join(ROOT, dir)).filter((name) => name.endsWith('.json')) : []);

check('app.json 注册 6 个页面：5 个栏目 + 1 个站内播放页，入坑指南已移除', () => {
  expect(pages.length === 6, `实际 ${pages.length} 个`);
  expect(pageKeys.every((key) => pages.includes(`pages/${key}/index`)), '缺少栏目页面');
  expect(pages.includes('pages/player/index'), '缺少 pages/player/index');
  expect(!pages.includes('pages/guide/index'), '入坑指南页面仍在 app.json 中');
  expect(!exists('pages/guide'), 'pages/guide 目录仍存在');
  return pages.join(' / ');
});

check('每个页面四件套齐全（5 栏目 + 播放页 + 底部导航组件）', () => {
  for (const page of pages) {
    for (const ext of ['js', 'json', 'wxml', 'wxss']) {
      expect(exists(page + '.' + ext), `缺少 ${page}.${ext}`);
    }
  }
  for (const ext of ['js', 'json', 'wxml', 'wxss']) {
    expect(exists('components/warm-tabbar/index.' + ext), `缺少底部导航组件 index.${ext}`);
  }
  return `${pages.length} × 4 = ${pages.length * 4} 个页面文件 + 4 个组件文件`;
});

check('自定义底部导航只含 5 个栏目：首页 / 回放 / 投稿 / 歌切 / 关于', () => {
  expect(app.tabBar === undefined, '本项目使用自定义底部导航，不使用原生 tabBar');
  const component = read('components/warm-tabbar/index.js');
  const keys = [...component.matchAll(/key:\s*'([^']+)'/g)].map((match) => match[1]);
  expect(JSON.stringify(keys) === JSON.stringify(pageKeys), `入口实际为：${keys.join(', ')}`);
  expect(!keys.includes('guide'), '底部导航仍保留指南入口');
  return `warm-tabbar · ${keys.join(' / ')}`;
});

check('data.js 的自动收录数量、分类与分 P 总数一致', () => {
  for (const key of ['replays', 'videos', 'creations']) {
    expect(Array.isArray(data[key]) && data[key].length > 0, `${key} 为空`);
  }
  const total = allWorks.length;
  const parts = allWorks.reduce((sum, item) => sum + (Array.isArray(item.parts) ? item.parts.length : 0), 0);
  expect(total === data.stats.total, `作品总数 ${total} 与 stats.total ${data.stats.total} 不一致`);
  expect(data.replays.length === data.stats.replays, '回放数量与 stats.replays 不一致');
  expect(data.videos.length === data.stats.videos, '投稿数量与 stats.videos 不一致');
  expect(data.creations.length === data.stats.creations, '歌切二创数量与 stats.creations 不一致');
  expect(parts === data.stats.parts, `分 P 合计 ${parts} 与 stats.parts ${data.stats.parts} 不一致`);
  expect(total >= 300, `自动收录数量偏少（${total} 条），请检查发现逻辑`);
  return `回放 ${data.replays.length} / 投稿 ${data.videos.length} / 歌切二创 ${data.creations.length} = ${total} 条；分 P 合计 ${parts}`;
});

check('作品 id / BV 号唯一，分类、日期、封面、播放地址字段完整', () => {
  const typeRules = [
    ['replays', 'replayTypes', 'type'],
    ['videos', 'videoTypes', 'type'],
    ['creations', 'creationTypes', 'category']
  ];
  for (const [collection, typesKey, field] of typeRules) {
    const allowed = (data[typesKey] || []).filter((item) => item !== '全部');
    for (const item of data[collection]) {
      expect(/^BV[0-9A-Za-z]{10}$/.test(item.bvid || ''), `${item.id} 的 BV 号不合法`);
      expect(allowed.includes(item[field]), `${item.id} 的分类 ${item[field]} 不在 ${typesKey}`);
      expect(/^\d{4}-\d{2}-\d{2}$/.test(item.date || ''), `${item.id} 缺少 YYYY-MM-DD 日期`);
      expect(/^https:\/\/i\d\.hdslb\.com\/bfs\/archive\//.test(item.cover || ''), `${item.id} 缺少 B 站真实封面外链`);
      expect(item.url === `https://www.bilibili.com/video/${item.bvid}`, `${item.id} 的链接与 BV 号不一致`);
      expect(Array.isArray(item.parts) && item.parts.length >= 1, `${item.id} 缺少分 P 信息`);
      expect(item.parts.some((part) => String(part.cid) === String(item.cid)), `${item.id} 的 cid 不在 parts 中`);
      expect(/^https:\/\//.test(item.streamUrl || ''), `${item.id} 缺少匿名 MP4 播放地址（请重新运行爬虫）`);
      expect(Number.isFinite(item.streamExpireAt) && item.streamExpireAt > 0, `${item.id} 缺少播放地址截止时间`);
    }
  }
  const ids = allWorks.map((item) => item.id);
  const bvids = allWorks.map((item) => item.bvid);
  expect(new Set(ids).size === ids.length, '作品 id 存在重复');
  expect(new Set(bvids).size === bvids.length, '作品 BV 号存在重复');
  return `${allWorks.length} 条作品字段完整，id / BV 号无重复`;
});

check('资料与链接可追溯：真实头像、B 站主页、直播间、UID、邮箱仍为示例占位', () => {
  const { isPlaceholderText } = require(path.join(ROOT, 'utils/links.js'));
  const urls = [data.profile.bilibiliUrl, data.profile.liveUrl, ...allWorks.filter((item) => !item.parts || item.parts.length === 1).map((item) => item.url)];
  expect(urls.every((url) => !isPlaceholderText(url)), '仍有作品链接像占位地址');
  expect(data.profile.bilibiliUrl === 'https://space.bilibili.com/19206492', 'B 站主页 UID 不是 19206492');
  expect(data.profile.liveUrl === 'https://live.bilibili.com/2136976', '直播间号不是 2136976');
  expect(/^https:\/\/i\d\.hdslb\.com\/bfs\/face\//.test(data.profile.avatarUrl), '头像不是 B 站真实头像地址');
  expect(isPlaceholderText(data.about.contact.email), '站长邮箱可能已不是示例邮箱');
  return `${allWorks.length} 条作品链接为真实 B 站地址 + 规则示例邮箱（待站长替换）`;
});

check('首页使用真实头像照片作背景与资料卡头像，三类列表渲染真实封面；约稿位可外链且缺图回退色块', () => {
  const home = read('pages/home/index.wxml');
  expect(home.includes('home-avatar-bg') && home.includes('src="{{profile.avatarUrl}}"'), '首页缺少真实头像背景');
  expect(home.includes('class="avatar__img"'), '首页资料卡缺少真实头像照片');
  for (const key of ['replays', 'videos', 'creations']) {
    expect(read(`pages/${key}/index.wxml`).includes('src="{{item.cover}}"'), `${key} 页未渲染真实封面`);
  }
  const creations = read('pages/creations/index.wxml');
  expect(creations.includes('wx:if="{{item.image}}"') && creations.includes('src="{{item.image}}"'), '约稿位未绑定图片字段');
  expect(creations.includes('wx:if="{{!item.image}}"') && creations.includes('fanart-placeholder'), '约稿位缺少缺图色块回退');
  for (const item of data.fanarts) {
    expect(!item.image || item.image.startsWith('/assets/fanarts/') || /^https:\/\//i.test(item.image), `${item.id} 的 image 应为本地路径或 HTTPS 外链`);
  }
  return `头像背景 1 张 + 作品封面 ${allWorks.length} 张；约稿位 ${data.fanarts.filter((x) => !x.image).length}/${data.fanarts.length} 默认色块占位（支持外链）`;
});

check('关于页保留非官方声明、B 站来源、爬虫离线采集说明与站长联系方式', () => {
  const about = data.about;
  expect(/非官方/.test(about.disclaimer.title + about.disclaimer.body), '缺少「非官方」声明');
  expect(/B\s*站/.test(about.source.body + about.source.rules.join('')), '缺少 B 站数据来源说明');
  expect(/爬虫/.test(about.source.body + about.source.rules.join('')), '关于页未说明爬虫与离线采集边界');
  expect(/站内播放/.test(about.source.body + about.source.rules.join('')), '关于页未说明站内播放与地址时效');
  expect(Boolean(about.contact.email), '缺少站长邮箱');
  expect(/非官方/.test(read('pages/about/index.wxml') + read('pages/about/index.js')), '关于页模板缺少非官方声明');
  return '非官方声明 / B 站公开来源 / 离线爬虫 / 站内播放 / 示例邮箱';
});

function walkSource(dir, files = []) {
  for (const entry of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
    if (['tests', 'scripts', 'docs', 'node_modules', '.git', 'tools'].includes(entry.name)) continue;
    const rel = (dir === '.' ? '' : dir + '/') + entry.name;
    if (entry.isDirectory()) walkSource(rel, files);
    else if (/\.(js|wxml|wxss|json)$/.test(entry.name)) files.push(rel);
  }
  return files;
}

check('运行时代码只有播放页允许一次 wx.request；无登录/云开发/上传；爬虫只在 tools/ 离线目录', () => {
  const files = walkSource('.');
  const never = ['wx.login', 'wx.cloud', 'wx.uploadFile', 'wx.downloadFile', 'wx.getUserProfile', 'wx.connectSocket', 'XMLHttpRequest', 'fetch('];
  let playerRequestCalls = 0;
  for (const file of files) {
    const text = read(file);
    for (const token of never) expect(!text.includes(token), `${file} 出现了 ${token}`);
    const calls = (text.match(/\bwx\.request\s*\(/g) || []).length;
    if (file === 'pages/player/index.js') playerRequestCalls = calls;
    else expect(calls === 0, `${file} 不应在运行时发起 wx.request（发现 ${calls} 处）`);
  }
  expect(playerRequestCalls === 1, `播放页应只有 1 处 wx.request，实际 ${playerRequestCalls} 处`);
  const crawler = read(crawlerRoot + '/crawl.py');
  expect(/^\s*import requests\b/m.test(crawler), '爬虫缺少 requests');
  for (const endpoint of ['search/type', 'web-interface/view', 'web-interface/card', 'player/playurl']) {
    expect(crawler.includes(endpoint), `爬虫未调用 ${endpoint}`);
  }
  for (const fn of ['def discover', 'def fetch_view', 'def fetch_playurl', 'def build_records']) {
    expect(crawler.includes(fn), `爬虫缺少 ${fn}`);
  }
  expect(crawler.includes('--offline') && crawler.includes('User-Agent'), '爬虫缺少离线重建参数或 UA');
  return `${files.length} 个运行时源码文件扫描通过；仅播放页 1 处 wx.request；Python 爬虫位于 tools/（不打包）`;
});

check('WXML 不写死任何外链图片；封面/头像/约稿位全部由 data.js 驱动', () => {
  for (const key of [...pageKeys, playerKey]) {
    const wxml = read(`pages/${key}/index.wxml`);
    expect(!/<image[^>]+src="https?:/i.test(wxml), `${key} 在 WXML 中写死了外链图片`);
    expect(!/https?:\/\/[^"'\s]+\.(?:png|jpe?g|webp|gif|svg)/i.test(wxml), `${key} 含写死的图片 URL`);
  }
  expect(/<image[^>]+src="\{\{profile\.avatarUrl\}\}"/.test(read('pages/home/index.wxml')), '首页未绑定真实头像');
  expect(/<image[^>]+src="\{\{item\.cover\}\}"/.test(read('pages/videos/index.wxml')), '投稿页未绑定真实封面');
  return '5 个栏目 + 播放页均无硬编码图片 URL';
});

check('各页面 WXML 的 bind*/catch* 事件在 JS 中都有对应方法（含视频报错与底栏）', () => {
  let total = 0;
  for (const key of [...pageKeys, playerKey]) {
    const wxml = read(`pages/${key}/index.wxml`);
    const js = read(`pages/${key}/index.js`);
    const handlers = [...wxml.matchAll(/\b(?:bind|catch)[a-z]+="([A-Za-z_$][\w$]*)"/g)].map((match) => match[1]);
    expect(handlers.length > 0, `${key} 没有任何事件`);
    for (const handler of new Set(handlers)) {
      expect(new RegExp('\\b' + handler + '\\s*\\(').test(js), `${key} 缺少方法 ${handler}`);
      total += 1;
    }
  }
  const componentTree = read('components/warm-tabbar/index.wxml');
  const componentJs = read('components/warm-tabbar/index.js');
  for (const handler of new Set([...componentTree.matchAll(/\bbindtap="([A-Za-z_$][\w$]*)"/g)].map((match) => match[1]))) {
    expect(new RegExp('\\b' + handler + '\\s*\\(').test(componentJs), `底部导航缺少方法 ${handler}`);
  }
  return `6 个页面共 ${total} 个事件绑定全部有实现；组件 handleTap 存在`;
});

check('页面使用 rpx 响应式单位，底部导航适配安全区且保留 5 个入口，播放页含 video 与错误兜底', () => {
  for (const key of [...pageKeys, playerKey]) {
    expect(/rpx/.test(read(`pages/${key}/index.wxss`)), `${key} 未使用 rpx`);
  }
  expect(/env\(safe-area-inset-bottom\)/.test(read('components/warm-tabbar/index.wxss')), '底部导航未适配安全区');
  const playerWxml = read('pages/player/index.wxml');
  for (const pattern of [/<video\b/, /src="\{\{videoUrl\}\}"/, /poster="\{\{poster\}\}"/, /binderror="handleVideoError"/, /handleRefreshStream/]) {
    expect(pattern.test(playerWxml), `播放页缺少 ${pattern}`);
  }
  const playerJs = read('pages/player/index.js');
  expect(playerJs.includes('buildPlayurlRequest') && playerJs.includes('parsePlayurlPayload'), '播放页缺少运行期 playurl 刷新逻辑');
  for (const key of pageKeys) {
    expect(/handlePlay/.test(read(`pages/${key}/index.js`)) || key === 'about' || key === 'home', `${key} 页缺少站内播放入口`);
  }
  return '750rpx 布局 + safe-area + 原生 video（自动刷新 / 手动重试 / 复制兜底）';
});

check('project.config.json 可直接导入，关闭本地域名校验并忽略 tests / docs / tools', () => {
  expect(project.compileType === 'miniprogram', 'compileType 应为 miniprogram');
  expect(Boolean(project.appid), '缺少 appid');
  const ignored = (project.packOptions.ignore || []).map((item) => item.value);
  for (const name of ['tests', 'scripts', 'docs', 'tools']) expect(ignored.includes(name), `打包忽略项缺少 ${name}`);
  expect(project.setting.urlCheck === false, '本地预览需关闭 urlCheck 才能加载 B 站外链图片');
  expect(project.setting.es6 === true, '应启用 ES6 转 ES5');
  return `appid=${project.appid} · libVersion=${project.libVersion} · 忽略 ${ignored.length} 项`;
});

check('真实快照可追溯：详情 / 播放快照 / index.json，与 data.js、README、AI 协作记录一致', () => {
  for (const rel of ['README.md', 'docs/AI协作记录.md', 'tools/bilibili-crawler/UPSTREAM.md', 'tools/bilibili-crawler/works.json', snapshotRoot + '/account.json', snapshotRoot + '/index.json', snapshotRoot + '/works.latest.json']) {
    expect(exists(rel), `缺少 ${rel}`);
  }
  const index = JSON.parse(read(snapshotRoot + '/index.json'));
  const viewFiles = listJson(snapshotRoot + '/views');
  const streamFiles = listJson(snapshotRoot + '/streams');
  const worksLatest = JSON.parse(read(snapshotRoot + '/works.latest.json'));
  expect(Array.isArray(index.bvids) && index.bvids.length === allWorks.length, `index.json 收录 ${index.bvids?.length ?? 0} 条，与 data.js ${allWorks.length} 条不一致`);
  expect(viewFiles.length === allWorks.length, `views 快照 ${viewFiles.length} 个，应为 ${allWorks.length}`);
  expect(streamFiles.length === allWorks.length, `streams 快照 ${streamFiles.length} 个，应为 ${allWorks.length}`);
  expect(worksLatest.stats && worksLatest.stats.total === allWorks.length, 'works.latest.json 的 stats 与 data.js 不一致');
  expect(Array.isArray(worksLatest.replays) && worksLatest.replays.length === data.replays.length, 'works.latest.json 的回放列表未同步');
  for (const item of allWorks) {
    expect(exists(`${snapshotRoot}/views/${item.bvid}.json`), `缺少详情快照 ${item.bvid}`);
    expect(exists(`${snapshotRoot}/streams/${item.bvid}.json`), `缺少播放快照 ${item.bvid}`);
  }
  const readme = read('README.md');
  for (const keyword of ['自动发现', '站内播放', 'tools/bilibili-crawler', '微信开发者工具', 'node --test', '非官方', '入坑指南']) {
    expect(readme.includes(keyword), `README 缺少关键字：${keyword}`);
  }
  expect(/guide|入坑指南/.test(readme), 'README 应说明入坑指南已移除');
  return `index ${index.count} 条 / views ${viewFiles.length} / streams ${streamFiles.length} / works.latest ${worksLatest.stats.total} 条；README、AI 记录、UPSTREAM 均存在`;
});

const passed = checks.filter((item) => item.ok).length;
const failed = checks.length - passed;

console.log('\n被窝卷的小窝 · v1.2 结构与数据体检');
console.log('='.repeat(56));
for (const [i, item] of checks.entries()) {
  console.log(`${String(i + 1).padStart(2, '0')}. ${item.ok ? '[PASS]' : '[FAIL]'} ${item.name}`);
  if (item.detail) console.log(`    ${item.detail}`);
}
console.log('='.repeat(56));
console.log(`共 ${checks.length} 项：通过 ${passed}，失败 ${failed}`);
console.log('提示：本脚本只检查静态结构、数据契约与快照追溯；交互逻辑与播放页刷新请运行 node --test tests/*.test.js。\n');
process.exitCode = failed === 0 ? 0 : 1;
