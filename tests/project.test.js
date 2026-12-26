/**
 * 工程结构与约束测试（v1.2 自动收录 + 站内播放版）
 * 页面文件完整性、事件绑定、自定义导航、真实外链图片、rpx、WXML 标签闭合、
 * 以及「只有播放页可以发 wx.request；爬虫只存在于 tools/ 离线工具目录」的边界。
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { MINI_ROOT, loadDefinition } = require('./helpers.js');
const data = require('../data.js');

const app = JSON.parse(fs.readFileSync(path.join(MINI_ROOT, 'app.json'), 'utf8'));
const projectConfig = JSON.parse(fs.readFileSync(path.join(MINI_ROOT, 'project.config.json'), 'utf8'));

const PAGES = [
  { key: 'home', path: 'pages/home/index', title: '被窝卷的小窝', isTab: true },
  { key: 'replays', path: 'pages/replays/index', title: '直播回放', isTab: true },
  { key: 'videos', path: 'pages/videos/index', title: '投稿视频', isTab: true },
  { key: 'creations', path: 'pages/creations/index', title: '歌切 · 二创', isTab: true },
  { key: 'about', path: 'pages/about/index', title: '关于本站', isTab: true },
  { key: 'player', path: 'pages/player/index', title: '正在播放', isTab: false }
];

function read(relPath) {
  return fs.readFileSync(path.join(MINI_ROOT, relPath), 'utf8');
}

test('app.json 注册 6 个页面（5 个栏目 + 播放页），入坑指南已移除，project.config.json 可直接导入', () => {
  assert.deepEqual(app.pages, PAGES.map((page) => page.path));
  assert.equal(app.pages.includes('pages/guide/index'), false);
  assert.equal(fs.existsSync(path.join(MINI_ROOT, 'pages/guide')), false, '入坑指南目录应已删除');
  assert.equal(app.window.navigationBarBackgroundColor, '#FAF3E7');
  assert.equal(app.style, 'v2');
  assert.equal(projectConfig.compileType, 'miniprogram');
  assert.ok(projectConfig.appid, '应提供 appid（默认 touristappid）');
  assert.ok(projectConfig.setting.es6);
  assert.ok(projectConfig.setting.minified);
  const ignores = projectConfig.packOptions.ignore.map((item) => item.value);
  assert.ok(ignores.includes('tests'));
  assert.ok(ignores.includes('docs'));
  assert.ok(ignores.includes('tools'), '离线爬虫目录不应打包进小程序');
});

test('6 个页面四件套齐全，标题与 usingComponents 正确', () => {
  for (const page of PAGES) {
    for (const ext of ['js', 'json', 'wxml', 'wxss']) {
      assert.ok(fs.existsSync(path.join(MINI_ROOT, page.path + '.' + ext)), `缺少 ${page.path}.${ext}`);
    }
    const pageJson = JSON.parse(read(page.path + '.json'));
    assert.equal(pageJson.navigationBarTitleText, page.title);
    const componentPath = pageJson.usingComponents['warm-tabbar'];
    assert.equal(componentPath, '/components/warm-tabbar/index');
    for (const ext of ['js', 'json', 'wxml', 'wxss']) {
      assert.ok(
        fs.existsSync(path.join(MINI_ROOT, 'components', 'warm-tabbar', 'index.' + ext)),
        `自定义底部导航缺少 index.${ext}`
      );
    }
    const wxml = read(page.path + '.wxml');
    if (page.isTab) {
      assert.ok(wxml.includes(`<warm-tabbar current="${page.key}" />`), `${page.path} 未绑定正确的底部导航状态`);
    } else {
      assert.ok(
        wxml.includes('<warm-tabbar') && wxml.includes('current="{{fromTab}}"'),
        '播放页底部导航应跟随来源栏目'
      );
    }
    assert.ok(read(page.path + '.js').includes('Page({'), `${page.path}.js 应使用原生 Page()`);
  }
});

test('使用自定义底部导航承载 5 个入口，不配置原生 tabBar，也不再有指南入口', () => {
  assert.equal(app.tabBar, undefined);
  const componentConfig = loadDefinition(
    path.join(MINI_ROOT, 'components/warm-tabbar/index.js'),
    'component'
  );
  assert.equal(componentConfig.properties.current.type, String);
  assert.equal(componentConfig.data.items.length, 5);
  assert.deepEqual(
    componentConfig.data.items.map((item) => item.key),
    ['home', 'replays', 'videos', 'creations', 'about']
  );
  const componentSource = read('components/warm-tabbar/index.js');
  assert.match(componentSource, /5 个页面/);
  assert.match(componentSource, /自定义组件/);
  assert.match(read('components/warm-tabbar/index.wxml'), /wx:for="\{\{items\}\}"/);
});

test('WXML 中 bindtap / binderror 等事件都有对应的 JS 处理方法', () => {
  for (const page of PAGES) {
    const wxml = read(page.path + '.wxml');
    const config = loadDefinition(path.join(MINI_ROOT, page.path + '.js'), 'page');
    const handlers = [...wxml.matchAll(/\b(?:bind|catch)[a-z]+="([A-Za-z_$][\w$]*)"/g)].map((match) => match[1]);
    assert.ok(handlers.length > 0, `${page.path} 至少应有一个交互事件`);
    for (const handler of new Set(handlers)) {
      assert.equal(typeof config[handler], 'function', `${page.path}.js 缺少事件处理方法 ${handler}`);
    }
  }

  const compWxml = read('components/warm-tabbar/index.wxml');
  const compConfig = loadDefinition(path.join(MINI_ROOT, 'components/warm-tabbar/index.js'), 'component');
  const compHandlers = [...compWxml.matchAll(/\bbindtap="([A-Za-z_$][\w$]*)"/g)].map((match) => match[1]);
  assert.ok(compHandlers.includes('handleTap'));
  assert.equal(typeof compConfig.methods.handleTap, 'function');
});

test('网络边界：只有播放页调用 wx.request；没有登录/云开发/文件上传；爬虫只存在于 tools/ 离线目录', () => {
  const sourceFiles = [];
  function walk(dir) {
    for (const entry of fs.readdirSync(path.join(MINI_ROOT, dir), { withFileTypes: true })) {
      if (['tests', 'scripts', 'docs', 'node_modules', 'tools'].includes(entry.name)) {
        continue;
      }
      const rel = path.posix.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(rel);
      } else if (/\.(js|wxml|wxss|json)$/.test(entry.name)) {
        sourceFiles.push(rel);
      }
    }
  }
  walk('.');

  const neverAllowed = [
    'wx.login',
    'wx.cloud',
    'wx.uploadFile',
    'wx.downloadFile',
    'wx.getUserProfile',
    'wx.connectSocket',
    'XMLHttpRequest',
    'fetch(',
    'require("axios")',
    "require('axios')"
  ];
  for (const file of sourceFiles) {
    const text = read(file);
    for (const token of neverAllowed) {
      assert.ok(!text.includes(token), `${file} 不应包含 ${token}`);
    }
    const countRequestCalls = (text.match(/\bwx\.request\s*\(/g) || []).length;
    if (file === 'pages/player/index.js') {
      assert.equal(countRequestCalls, 1, '只有播放页应调用 wx.request，且只保留一个刷新地址的调用点');
    } else {
      assert.equal(countRequestCalls, 0, `${file} 不应在运行时发起 wx.request`);
    }
  }
  assert.ok(!sourceFiles.includes('tools/bilibili-crawler/crawl.py'), 'Python 爬虫不应在运行时源码扫描范围内');

  // 真实抓取由电脑上的 Python 爬虫完成，小程序运行时只读 data.js；点开播放时才刷新临时地址
  const crawler = read('tools/bilibili-crawler/crawl.py');
  assert.match(crawler, /^\s*import requests\b/m, '爬虫应基于 GitHub 开源项目常用的 requests 实现');
  assert.ok(crawler.includes('https://api.bilibili.com/x/web-interface/search/type'), '爬虫应调用 B 站搜索接口自动发现作品');
  assert.ok(crawler.includes('https://api.bilibili.com/x/web-interface/view'));
  assert.ok(crawler.includes('https://api.bilibili.com/x/web-interface/card'));
  assert.ok(crawler.includes('https://api.bilibili.com/x/player/playurl'), '爬虫应抓取第 1 P 的临时播放地址');
  assert.ok(crawler.includes('def discover'), '爬虫应有关键词搜索与相关性筛选函数');
  assert.ok(crawler.includes('def fetch_view'));
  assert.ok(crawler.includes('def fetch_playurl'));
  assert.ok(crawler.includes('--offline'), '爬虫应支持用已保存快照离线重建 data.js');
  assert.ok(crawler.includes('User-Agent'));
  assert.ok(crawler.includes('data.js'), '爬虫应把真实数据写回 data.js');

  const crawlerRoot = path.join(MINI_ROOT, 'tools/bilibili-crawler');
  assert.ok(fs.existsSync(path.join(crawlerRoot, 'works.json')));
  assert.ok(fs.existsSync(path.join(crawlerRoot, 'UPSTREAM.md')));
  assert.ok(fs.existsSync(path.join(crawlerRoot, 'snapshots/account.json')));
  assert.ok(fs.existsSync(path.join(crawlerRoot, 'snapshots/works.latest.json')));
  const viewCount = fs.readdirSync(path.join(crawlerRoot, 'snapshots/views')).filter((name) => name.endsWith('.json')).length;
  const streamCount = fs.readdirSync(path.join(crawlerRoot, 'snapshots/streams')).filter((name) => name.endsWith('.json')).length;
  const workCount = data.replays.length + data.videos.length + data.creations.length;
  assert.equal(viewCount, workCount, '详情快照数量应与 data.js 当前收录数一致');
  assert.equal(streamCount, workCount, '播放地址快照数量应与 data.js 当前收录数一致');
});

test('真实头像背景 + B 站外链封面；约稿位允许外链或本地图片，缺图时仍有色块回退', () => {
  const homeWxml = read('pages/home/index.wxml');
  assert.ok(homeWxml.includes('home-avatar-bg'), '首页缺少头像背景层');
  assert.ok(homeWxml.includes('src="{{profile.avatarUrl}}"'), '首页背景应使用 data.js 的真实头像地址');
  assert.ok(homeWxml.includes('class="avatar__img"'), '资料卡应展示真实头像照片');

  for (const key of ['replays', 'videos', 'creations']) {
    const wxml = read(`pages/${key}/index.wxml`);
    assert.ok(wxml.includes('src="{{item.cover}}"'), `${key} 卡片应展示 B 站真实封面`);
  }
  const creationsWxml = read('pages/creations/index.wxml');
  assert.ok(creationsWxml.includes('wx:if="{{item.cover}}"'), '真实封面应按条件渲染');
  assert.ok(creationsWxml.includes('creation-cover--photo'), '真实封面应使用浅色浮层样式');
  assert.ok(creationsWxml.includes('src="{{item.image}}"'), '约稿位应支持外链或本地图片');
  assert.ok(creationsWxml.includes('wx:if="{{!item.image}}"'), '未配置约稿图时应显示色块占位');
  assert.ok(creationsWxml.includes('fanart-placeholder'), '缺少约稿位纯色块回退');

  for (const page of PAGES) {
    const wxml = read(page.path + '.wxml');
    assert.ok(!/<image[^>]+src="https?:/i.test(wxml), `${page.path} 不应在 WXML 里写死外链图片`);
    assert.ok(!/https?:\/\/[^"'\s]+\.(?:png|jpe?g|webp|gif|svg)/i.test(wxml), `${page.path} 不应写死图片 URL`);
  }
  const dataModule = require('../data.js');
  assert.match(dataModule.profile.avatarUrl, /^https:\/\/i\d\.hdslb\.com\//);
});

test('站内播放页：使用原生 video 组件，带 poster、自动刷新、错误兜底与多 P 切换', () => {
  const wxml = read('pages/player/index.wxml');
  const js = read('pages/player/index.js');
  assert.match(wxml, /<video\b/);
  assert.match(wxml, /src="\{\{videoUrl\}\}"/);
  assert.match(wxml, /poster="\{\{poster\}\}"/);
  assert.match(wxml, /binderror="handleVideoError"/);
  assert.ok(wxml.includes('handleSwitchPart'), '多 P 作品应可切换分 P');
  assert.ok(wxml.includes('handleRefreshStream'), '应提供手动刷新播放地址');
  assert.ok(wxml.includes('handleCopyLink'), '失败时仍可复制链接去 B 站');
  assert.ok(js.includes('buildPlayurlRequest'));
  assert.ok(js.includes('parsePlayurlPayload'));
  assert.ok(js.includes('isStreamUsable'));
  for (const key of ['replays', 'videos', 'creations']) {
    assert.ok(read(`pages/${key}/index.wxml`).includes('handlePlay'), `${key} 页应可点进站内播放`);
    assert.ok(read(`pages/${key}/index.js`).includes('navigateTo'), `${key} 页应跳转播放页`);
  }
});

test('响应式单位 rpx 与暖色设计变量贯穿各页', () => {
  assert.match(read('app.wxss'), /background-color:\s*#FAF3E7/i);
  assert.match(read('app.wxss'), /rpx/);
  for (const page of PAGES) {
    assert.match(read(page.path + '.wxss'), /rpx/, `${page.path}.wxss 应使用 rpx`);
  }
  assert.match(read('components/warm-tabbar/index.wxss'), /rpx/);
  assert.match(read('components/warm-tabbar/index.wxss'), /env\(safe-area-inset-bottom\)/);
});

test('WXML 标签闭合正确、wx:for 绑定具备 wx:key', () => {
  const allWxml = [
    ...PAGES.map((page) => read(page.path + '.wxml')),
    read('components/warm-tabbar/index.wxml')
  ];

  for (const source of allWxml) {
    const withoutComments = source.replace(/<!--[\s\S]*?-->/g, '');
    const stack = [];
    const tagRe = /<(\/)?([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g;
    let match;
    let count = 0;
    while ((match = tagRe.exec(withoutComments)) !== null) {
      count += 1;
      const closing = Boolean(match[1]);
      const tag = match[2];
      const attrs = match[3] || '';
      const selfClosing = /\/\s*$/.test(attrs);
      if (closing) {
        const opened = stack.pop();
        assert.equal(opened, tag, `WXML 标签不匹配：期望 </${opened}>，实际 </${tag}>`);
      } else if (!selfClosing) {
        stack.push(tag);
      }
    }
    assert.ok(count > 10, 'WXML 标签扫描异常');
    assert.deepEqual(stack, [], `WXML 存在未闭合标签：${stack.join(', ')}`);
    for (const tagMatch of withoutComments.matchAll(/<([a-zA-Z][\w-]*)((?:"[^"]*"|'[^']*'|[^'">])*)>/g)) {
      if (/\bwx:for=/.test(tagMatch[2])) {
        assert.match(tagMatch[2], /\bwx:key=/, `wx:for 缺少 wx:key：${tagMatch[0].slice(0, 80)}`);
      }
    }
  }
});

test('提供自动发现与站内播放的说明文档，便于复现与交接', () => {
  const readme = read('README.md');
  assert.match(readme, /data\.js/);
  assert.match(readme, /自动发现|自动搜索/);
  assert.match(readme, /站内播放/);
  assert.match(readme, /微信开发者工具/);
  assert.match(readme, /node --test/);
  assert.match(readme, /非官方/);
  assert.match(readme, /tools\/bilibili-crawler/);
  assert.match(readme, /入坑指南.*(移除|删)|移除.*入坑指南/);
  assert.ok(fs.existsSync(path.join(MINI_ROOT, 'docs/AI协作记录.md')));
});
