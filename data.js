/**
 * 被窝卷的小窝 · 本地数据
 * ============================================================
 * 【可替换数据区】页面展示的文字、链接和封面都来自这份文件。
 *
 * 1. 站点信息、UP 主资料、公告、约稿位和关于本站：可以直接改下面的文字与链接；
 * 2. 回放、投稿视频、歌切与二创：由 tools/bilibili-crawler/crawl.py 自动发现并抓取，
 *    在电脑上手动运行 `python crawl.py`，或由定时任务运行 `python scheduled_update.py`
 *    脚本会搜索 B 站公开视频、筛选与布团卷相关的内容、读取真实标题 / 作者 / 日期 /
 *    时长 / 封面 / 分 P 与临时播放地址，并只替换下方 <works:auto:start> ... <works:auto:end>
 *    之间的内容；不要手动改那段生成的 JS。分类与说明可在 works.json 的 overrides 里调整；
 * 3. 小程序没有自建数据库、登录或访客数据采集；作品列表直接读取本文件。
 *    点开作品播放时，会先尝试用爬虫写进来的 B 站 CDN 临时地址；若地址已过期，
 *    播放器会通过一个小代理向 B 站公开的播放地址接口刷新（详见 pages/player/index.js）；
 * 4. 封面与头像使用 B 站公开的图片外链；约稿位也支持外链或本地图片：
 *        image: 'https://...'  或  image: '/assets/fanarts/xxx.jpg'
 *    使用前请确认图片授权；没填 image 时仍显示纯色块 + 文字；
 * 5. 作品和封面的版权归原作者及 UP 主所有，本站为非官方粉丝索引，不下载、不保存音视频文件。
 * ============================================================
 */

// ==================== 1. 站点信息【可替换数据区】 ====================
const site = {
  name: '被窝卷的小窝',
  englishName: "WEIWOJUAN'S LITTLE CORNER",
  slogan: '把喜欢，盖成一条软乎乎的小被子。',
  upName: '布团卷',
  jpName: 'お布団巻き',
  fanName: '被窝卷',
  version: '1.2.0',
  updatedAt: '2026-12-26',
  demoNotice: '真实数据 · 自动收录 · 站内播放'
};

// ==================== 2. 首页 · UP 主简介卡片【可替换数据区】 ====================
// 头像、昵称与签名来自 B 站公开账号名片（UID 19206492）。
const profile = {
  name: 'お布団巻き',
  alias: '布团卷',
  role: 'B站UP主 · 被窝卷的大家长',
  fanName: '被窝卷',
  uid: '19206492',
  roomId: '2136976',
  avatarUrl: 'https://i0.hdslb.com/bfs/face/8e3603dce4caa1dba2aea948c9faf323623175ea.jpg',
  avatarTag: '真实头像',
  intro: '「我是卷。一般夜行動物，謝謝你發現我。」TA 还说，想成为某个人心里温暖的居所。这里收着布团卷的歌回、直播留档与歌切，愿你在深夜也能找到舒服的一角。',
  tags: ['夜行动物', '歌回', '温柔陪伴'],
  bilibiliLabel: 'B站主页',
  bilibiliUrl: 'https://space.bilibili.com/19206492',
  liveLabel: '直播间',
  liveUrl: 'https://live.bilibili.com/2136976',
  linkNote: '真实链接 · 点击复制到浏览器打开，或直接在 B 站搜索 UID 19206492',
  bioNote: '资料整理自 B 站公开主页 · 以 TA 的最新动态为准'
};

// ==================== 3. 首页 · 最新公告【可替换数据区】 ====================
const announcement = {
  id: 'notice-03',
  title: '更多歌声与留档，自动搬进小窝啦',
  date: '2026.12.24',
  // 花括号占位会在首页加载时替换成真实数量，例如 {total} → 当前作品总数。
  content: '小窝的自动爬虫搜罗了与布团卷相关的公开作品：{replays} 条直播回放、{videos} 条投稿视频、{creations} 条歌切与二创，共 {total} 条。现在可以直接在小窝里点开播放，也可以复制链接去 B 站看原视频。愿这些深夜里的歌声，陪你过个暖冬。',
  footnote: 'B 站公开数据自动整理 · 站内可直接播放'
};

// ==================== 4. 作品数据【爬虫自动生成区】 ====================
// 以下标记之间由 tools/bilibili-crawler/crawl.py 自动生成，请勿手动编辑。
// 要调整自动发现的关键词、分类或中文说明：编辑 tools/bilibili-crawler/works.json，再运行
//   python crawl.py
// 真实标题 / 作者 / 日期 / 时长 / 封面来自 B 站公开视频详情接口；请以原页面为准。
// <works:auto:start>
// ==================== 8. 作品数据 · 爬虫自动生成区【请勿手改】 ====================
// 以下内容由 tools/bilibili-crawler/crawl.py 自动写入；要改分类 / 说明请编辑
// tools/bilibili-crawler/works.json 的 overrides，然后重新运行爬虫。
// 生成时间：2026-12-26T19:20:47+0800 · 数据源：B 站公开搜索 / 视频详情 / 播放地址接口

const stats = {"total": 407, "replays": 152, "videos": 107, "creations": 148, "parts": 1096};

const replayTypes = ["全部", "常规回放", "长档回放"];

const replays = [
  {
    "id": "replay-BV1ggSGzZEwo",
    "bvid": "BV1ggSGzZEwo",
    "title": "小卷录播2026-12-25 メリークリスマス。",
    "type": "长档回放",
    "date": "2026-12-26",
    "duration": "05:03:50",
    "tone": "peach",
    "author": "陽だまりにて和む猫_",
    "summary": "主播：お布団巻き 备用直播录像_征得同意 天下第一可爱的卷卷",
    "cover": "https://i1.hdslb.com/bfs/archive/155454d32ebe5d529a46d3eac9e9a22e4db253c3.jpg",
    "url": "https://www.bilibili.com/video/BV1ggSGzZEwo",
    "cid": "44780489844",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "44780489844",
        "title": "小卷录播2026-12-25T23_17_52_720p",
        "duration": 18230
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/44/98/44780489844/44780489844-1-192.mp4?e=ig8euxZM2rNcNbRVhzdVhwdlhWdzhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&os=bcache&og=cos&mid=0&deadline=1798291238&trid=00001b527726557e45e381f7d173ffa66b9h&uipk=5&oi=0x200102503029003200000000c0a87eaf&nbs=1&platform=html5&upsig=01ecfa2adacfc3e3ce2058d148011ab7&uparams=e,gen,os,og,mid,deadline,trid,uipk,oi,nbs,platform&cdnid=3802&bvc=vod&nettype=0&bw=824541&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798291238
  },
  {
    "id": "replay-BV1feSGz3EXw",
    "bvid": "BV1feSGz3EXw",
    "title": "【お布団巻き】メリークリスマス。-2026.12.25",
    "type": "长档回放",
    "date": "2026-12-26",
    "duration": "10:05:04",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 6 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/fdf227513aeff4d8c3795f3045f47f93770a854e.jpg",
    "url": "https://www.bilibili.com/video/BV1feSGz3EXw",
    "cid": "44780687270",
    "partCount": 6,
    "parts": [
      {
        "page": 1,
        "cid": "44780687270",
        "title": "1_弹幕版_1225_2318メリークリスマス。",
        "duration": 3139
      },
      {
        "page": 2,
        "cid": "44780749931",
        "title": "2_弹幕版_1226_0011メリークリスマス。",
        "duration": 8071
      },
      {
        "page": 3,
        "cid": "44780750268",
        "title": "3_弹幕版_1226_0226メリークリスマス。",
        "duration": 6942
      },
      {
        "page": 4,
        "cid": "44780685680",
        "title": "1_纯享版_1225_2318メリークリスマス。",
        "duration": 3139
      },
      {
        "page": 5,
        "cid": "44780814798",
        "title": "2_纯享版_1226_0011メリークリスマス。",
        "duration": 8071
      },
      {
        "page": 6,
        "cid": "44780814608",
        "title": "3_纯享版_1226_0226メリークリスマス。",
        "duration": 6942
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/70/72/44780687270/44780687270-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&og=hw&deadline=1798291239&oi=0x200102503029003200000000c0a87eaf&platform=html5&gen=playurlv3&mid=0&nbs=1&uipk=5&trid=0000b4a5db5108724498b54dc809b3fba68h&os=bcache&upsig=a1f3a1f847fcca455b67c97167af281b&uparams=e,og,deadline,oi,platform,gen,mid,nbs,uipk,trid,os&cdnid=3808&bvc=vod&nettype=0&bw=798598&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798291239
  },
  {
    "id": "replay-BV1S3SWzdEoM",
    "bvid": "BV1S3SWzdEoM",
    "title": "【お布団巻き】晚安前的片刻。-2026.12.24",
    "type": "长档回放",
    "date": "2026-12-24",
    "duration": "05:34:34",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/fdf227513aeff4d8c3795f3045f47f93770a854e.jpg",
    "url": "https://www.bilibili.com/video/BV1S3SWzdEoM",
    "cid": "44717575494",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "44717575494",
        "title": "1_弹幕版_1224_0120晚安前的片刻。",
        "duration": 10037
      },
      {
        "page": 2,
        "cid": "44717572636",
        "title": "1_纯享版_1224_0120晚安前的片刻。",
        "duration": 10037
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/94/54/44717575494/44717575494-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&oi=0x200102503029003200000000c0a87eaf&os=bcache&og=cos&uipk=5&trid=0000f5d5365fc2034546b8ed1bee05a6daeh&platform=html5&nbs=1&gen=playurlv3&deadline=1798289926&upsig=63bbdfad61aa4e3220e390706226b9d0&uparams=e,mid,oi,os,og,uipk,trid,platform,nbs,gen,deadline&cdnid=3805&bvc=vod&nettype=0&bw=465339&lrs=0&V=v3.1.8&buvid=&build=0&np=151371867&dl=0&f=h_0_0&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289926
  },
  {
    "id": "replay-BV1PvSnzCEdB",
    "bvid": "BV1PvSnzCEdB",
    "title": "小卷录播2026-12-24 晚安前的片刻。",
    "type": "常规回放",
    "date": "2026-12-24",
    "duration": "02:48:15",
    "tone": "peach",
    "author": "陽だまりにて和む猫_",
    "summary": "主播：お布団巻き 备用直播录像_征得同意 天下第一可爱的卷卷",
    "cover": "https://i1.hdslb.com/bfs/archive/c3ab7061de92966c61f6b502ff7d9a02e52e07db.jpg",
    "url": "https://www.bilibili.com/video/BV1PvSnzCEdB",
    "cid": "44716982548",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "44716982548",
        "title": "小卷录播2026-12-24T01_19_54_720p",
        "duration": 10095
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/48/25/44716982548/44716982548-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=0000ce663f05dae643fe9e3ce65a8abb721h&oi=0x200102503029003200000000c0a87eaf&uipk=5&gen=playurlv3&mid=0&os=bcache&og=hw&deadline=1798289950&nbs=1&platform=html5&upsig=076827e072e86fc9cd9826475ba77b09&uparams=e,trid,oi,uipk,gen,mid,os,og,deadline,nbs,platform&cdnid=3802&bvc=vod&nettype=0&bw=304328&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289950
  },
  {
    "id": "replay-BV1SPUmzREUr",
    "bvid": "BV1SPUmzREUr",
    "title": "oftmk录播2026-12-23",
    "type": "长档回放",
    "date": "2026-12-23",
    "duration": "05:12:24",
    "tone": "peach",
    "author": "陽だまりにて和む猫_",
    "summary": "主播：お布団巻き 备用直播录像_征得同意 天下第一可爱的卷卷",
    "cover": "https://i1.hdslb.com/bfs/archive/2724887bef54e933b2423601ddf0cbe887c8cb19.jpg",
    "url": "https://www.bilibili.com/video/BV1SPUmzREUr",
    "cid": "44685066477",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "44685066477",
        "title": "小卷录播2026-12-22T22_57_29_720p",
        "duration": 18744
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/77/64/44685066477/44685066477-1-192.mp4?e=ig8euxZM2rNcNbR1hwdVhwdlhWRVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&os=bcache&og=cos&trid=000037f3260f36bd417299c6c9a187c7e27h&deadline=1798289947&mid=0&nbs=1&gen=playurlv3&uipk=5&platform=html5&upsig=8b74736b6c4b853979ad7af3683846a7&uparams=e,oi,os,og,trid,deadline,mid,nbs,gen,uipk,platform&cdnid=34902&bvc=vod&nettype=0&bw=881818&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289947
  },
  {
    "id": "replay-BV1veU1z4Ejc",
    "bvid": "BV1veU1z4Ejc",
    "title": "【お布団巻き】屬於夜晚柔軟的時間。-2026.12.22",
    "type": "长档回放",
    "date": "2026-12-23",
    "duration": "10:16:18",
    "tone": "rose",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 4 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/fdf227513aeff4d8c3795f3045f47f93770a854e.jpg",
    "url": "https://www.bilibili.com/video/BV1veU1z4Ejc",
    "cid": "44684021734",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "44684021734",
        "title": "1_弹幕版_1222_2301屬於夜晚柔軟的時間。",
        "duration": 10939
      },
      {
        "page": 2,
        "cid": "44684083358",
        "title": "2_弹幕版_1223_0204屬於夜晚柔軟的時間。",
        "duration": 7550
      },
      {
        "page": 3,
        "cid": "44684017757",
        "title": "1_纯享版_1222_2301屬於夜晚柔軟的時間。",
        "duration": 10939
      },
      {
        "page": 4,
        "cid": "44684085594",
        "title": "2_纯享版_1223_0204屬於夜晚柔軟的時間。",
        "duration": 7550
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/34/17/44684021734/44684021734-1-192.mp4?e=ig8euxZM2rNcNbRghzdVhwdlhWNzhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&platform=html5&deadline=1798289937&uipk=5&gen=playurlv3&os=bcache&trid=0000af9c5acc4fc143c99bf6eb27976e4f0h&og=ali&oi=0x200102503029003200000000c0a87eaf&mid=0&upsig=0fede0ca9c694d9c4d6f51f5acab62fa&uparams=e,nbs,platform,deadline,uipk,gen,os,trid,og,oi,mid&cdnid=34902&bvc=vod&nettype=0&bw=988556&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289937
  },
  {
    "id": "replay-BV1pEUozTERG",
    "bvid": "BV1pEUozTERG",
    "title": "【お布団巻き】云-2026.12.20",
    "type": "长档回放",
    "date": "2026-12-21",
    "duration": "06:16:48",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 6 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/fdf227513aeff4d8c3795f3045f47f93770a854e.jpg",
    "url": "https://www.bilibili.com/video/BV1pEUozTERG",
    "cid": "44626477846",
    "partCount": 6,
    "parts": [
      {
        "page": 1,
        "cid": "44626477846",
        "title": "1_弹幕版_1220_2127云",
        "duration": 10231
      },
      {
        "page": 2,
        "cid": "44626478839",
        "title": "2_弹幕版_1221_0018云",
        "duration": 890
      },
      {
        "page": 3,
        "cid": "44626479122",
        "title": "3_弹幕版_1221_0033云",
        "duration": 183
      },
      {
        "page": 4,
        "cid": "44626413421",
        "title": "1_纯享版_1220_2127云",
        "duration": 10231
      },
      {
        "page": 5,
        "cid": "44626479198",
        "title": "2_纯享版_1221_0018云",
        "duration": 890
      },
      {
        "page": 6,
        "cid": "44626479579",
        "title": "3_纯享版_1221_0033云",
        "duration": 183
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/46/78/44626477846/44626477846-1-192.mp4?e=ig8euxZM2rNcNbRM7bdVhwdlhWKjhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&mid=0&deadline=1798289937&gen=playurlv3&og=ali&trid=000064c388c245e54872b7daeabd1d91c3dh&uipk=5&os=bcache&platform=html5&oi=0x200102503029003200000000c0a87eaf&upsig=39063e78fc6af6c2190d79a864c8dc99&uparams=e,nbs,mid,deadline,gen,og,trid,uipk,os,platform,oi&cdnid=3805&bvc=vod&nettype=0&bw=1168846&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289937
  },
  {
    "id": "replay-BV1eSU9zEEzq",
    "bvid": "BV1eSU9zEEzq",
    "title": "oftmk录播2026-12-21",
    "type": "常规回放",
    "date": "2026-12-21",
    "duration": "03:12:26",
    "tone": "sage",
    "author": "陽だまりにて和む猫_",
    "summary": "主播：お布団巻き 备用直播录像_征得同意 天下第一可爱的卷卷",
    "cover": "https://i2.hdslb.com/bfs/archive/92872e47dd25d94f89708ad8233ab4f52a47dc20.jpg",
    "url": "https://www.bilibili.com/video/BV1eSU9zEEzq",
    "cid": "44625036597",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "44625036597",
        "title": "小卷录播2026-12-20T21_23_50_720p",
        "duration": 11546
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/97/65/44625036597/44625036597-1-192.mp4?e=ig8euxZM2rNcNbRg7zdVhwdlhWNahwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&platform=html5&oi=0x200102503029003200000000c0a87eaf&trid=0000e59fc338c3004595a97efb90e0c04f5h&gen=playurlv3&os=bcache&mid=0&deadline=1798290117&nbs=1&og=cos&upsig=58d3f0af0bac6f004254488991f8ad56&uparams=e,uipk,platform,oi,trid,gen,os,mid,deadline,nbs,og&cdnid=42415&bvc=vod&nettype=0&bw=1016308&lrs=0&V=v3.1.8&np=151371867&f=h_0_0&agrr=0&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290117
  },
  {
    "id": "replay-BV1xwUEzeEvm",
    "bvid": "BV1xwUEzeEvm",
    "title": "【お布団巻き】在夜晚結束之前。-2026.12.20",
    "type": "长档回放",
    "date": "2026-12-20",
    "duration": "07:20:38",
    "tone": "peach",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 4 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/fdf227513aeff4d8c3795f3045f47f93770a854e.jpg",
    "url": "https://www.bilibili.com/video/BV1xwUEzeEvm",
    "cid": "44598888099",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "44598888099",
        "title": "1_弹幕版_1220_0003在夜晚結束之前。",
        "duration": 12553
      },
      {
        "page": 2,
        "cid": "44598888319",
        "title": "2_弹幕版_1220_0332在夜晚結束之前。",
        "duration": 666
      },
      {
        "page": 3,
        "cid": "44598824803",
        "title": "1_纯享版_1220_0003在夜晚結束之前。",
        "duration": 12553
      },
      {
        "page": 4,
        "cid": "44598888342",
        "title": "2_纯享版_1220_0332在夜晚結束之前。",
        "duration": 666
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/99/80/44598888099/44598888099-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&trid=000042bc5144677045b682252aa49bae8b2h&deadline=1798289938&mid=0&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&og=cos&platform=html5&nbs=1&os=bcache&upsig=358fc9780fb4094267fa103f5e0fe1fe&uparams=e,uipk,trid,deadline,mid,oi,gen,og,platform,nbs,os&cdnid=3807&bvc=vod&nettype=0&bw=462943&lrs=0&V=v3.1.8&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289938
  },
  {
    "id": "replay-BV1hQU7z3EMD",
    "bvid": "BV1hQU7z3EMD",
    "title": "小卷录播2026-12-20 在夜晚結束之前。",
    "type": "常规回放",
    "date": "2026-12-20",
    "duration": "03:41:40",
    "tone": "rose",
    "author": "陽だまりにて和む猫_",
    "summary": "主播：お布団巻き 备用直播录像_征得同意 天下第一可爱的卷卷",
    "cover": "https://i2.hdslb.com/bfs/archive/100f5bb9d5bd93d19c40c73b155858c178b9cc4d.jpg",
    "url": "https://www.bilibili.com/video/BV1hQU7z3EMD",
    "cid": "44598233162",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "44598233162",
        "title": "小卷录播2026-12-20T00_02_12_720p",
        "duration": 13300
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/62/31/44598233162/44598233162-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&platform=html5&trid=0000fda4a799e2e141b18e354950e32c5b5h&gen=playurlv3&uipk=5&mid=0&deadline=1798289949&nbs=1&os=bcache&og=hw&upsig=be0f80b380abeca6d68f354e6b71a1ad&uparams=e,oi,platform,trid,gen,uipk,mid,deadline,nbs,os,og&cdnid=3801&bvc=vod&nettype=0&bw=333098&lrs=0&V=v3.1.8&dl=0&f=h_0_0&agrr=1&np=151371867&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289949
  },
  {
    "id": "replay-BV1HmUzzWEgn",
    "bvid": "BV1HmUzzWEgn",
    "title": "小卷录播2026-12-19 早安今天也好冷",
    "type": "常规回放",
    "date": "2026-12-19",
    "duration": "57:32",
    "tone": "butter",
    "author": "陽だまりにて和む猫_",
    "summary": "主播：お布団巻き 备用直播录像_征得同意 天下第一可爱的卷卷",
    "cover": "https://i0.hdslb.com/bfs/archive/ff19ea6fac38b16a39f5e6b7fd31c6a44b1478a1.jpg",
    "url": "https://www.bilibili.com/video/BV1HmUzzWEgn",
    "cid": "44570969559",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "44570969559",
        "title": "小卷录播2026-12-19T06_57_14_720p",
        "duration": 3452
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/59/95/44570969559/44570969559-1-160.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&og=hw&nbs=1&oi=0x200102503029003200000000c0a87eaf&platform=html5&deadline=1798290116&trid=00003e59d4952fa04e8ea8842bfcc5b3c19h&uipk=5&mid=0&gen=playurlv3&os=bcache&upsig=adc01b1bfccdc2aea38dd2b9c39871d8&uparams=e,og,nbs,oi,platform,deadline,trid,uipk,mid,gen,os&cdnid=3806&bvc=vod&nettype=0&bw=229498&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "480P",
    "streamExpireAt": 1798290116
  },
  {
    "id": "replay-BV1tqUzzcE5q",
    "bvid": "BV1tqUzzcE5q",
    "title": "【お布団巻き】早安今天也好冷-2026.12.19",
    "type": "常规回放",
    "date": "2026-12-19",
    "duration": "01:48:04",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/fdf227513aeff4d8c3795f3045f47f93770a854e.jpg",
    "url": "https://www.bilibili.com/video/BV1tqUzzcE5q",
    "cid": "44570970464",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "44570970464",
        "title": "1_弹幕版_1219_0700早安今天也好冷",
        "duration": 3242
      },
      {
        "page": 2,
        "cid": "44570968889",
        "title": "1_纯享版_1219_0700早安今天也好冷",
        "duration": 3242
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/64/04/44570970464/44570970464-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&mid=0&deadline=1798289952&nbs=1&gen=playurlv3&os=bcache&og=ali&oi=0x200102503029003200000000c0a87eaf&trid=0000bb02af7c1d4349be828c9ef33d61312h&platform=html5&upsig=4adf855b1e815fdd47caec65fe5762ba&uparams=e,uipk,mid,deadline,nbs,gen,os,og,oi,trid,platform&cdnid=3806&bvc=vod&nettype=0&bw=485925&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&agrr=1&np=151371867&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289952
  },
  {
    "id": "replay-BV1xRmXzAEUT",
    "bvid": "BV1xRmXzAEUT",
    "title": "小卷录播2026-12-17 純白色的吐息與世界。",
    "type": "常规回放",
    "date": "2026-12-17",
    "duration": "03:59:58",
    "tone": "peach",
    "author": "陽だまりにて和む猫_",
    "summary": "主播：お布団巻き 备用直播录像_征得同意 天下第一可爱的卷卷",
    "cover": "https://i2.hdslb.com/bfs/archive/f340721a9ab5747673e498c2f41ac786f19bd8d5.jpg",
    "url": "https://www.bilibili.com/video/BV1xRmXzAEUT",
    "cid": "44514411867",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "44514411867",
        "title": "小卷录播2026-12-17T02_27_48_720p",
        "duration": 14398
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/67/18/44514411867/44514411867-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&os=bcache&mid=0&deadline=1798289948&oi=0x200102503029003200000000c0a87eaf&nbs=1&og=cos&trid=0000b7e814aa4dce44f980c9c2a0d5e118eh&uipk=5&platform=html5&upsig=f012312c2541385d24a985f07bddb61f&uparams=e,gen,os,mid,deadline,oi,nbs,og,trid,uipk,platform&cdnid=34902&bvc=vod&nettype=0&bw=342998&lrs=0&V=v3.1.8.0&np=151371867&build=0&dl=0&f=h_0_0&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289948
  },
  {
    "id": "replay-BV1SYm9zKEAU",
    "bvid": "BV1SYm9zKEAU",
    "title": "【お布団巻き】純白色的吐息與世界。-2026.12.17",
    "type": "长档回放",
    "date": "2026-12-17",
    "duration": "08:28:40",
    "tone": "peach",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 6 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/fdf227513aeff4d8c3795f3045f47f93770a854e.jpg",
    "url": "https://www.bilibili.com/video/BV1SYm9zKEAU",
    "cid": "44513757230",
    "partCount": 6,
    "parts": [
      {
        "page": 1,
        "cid": "44513757230",
        "title": "1_纯享版_1217_0208純白色的吐息與世界。",
        "duration": 1081
      },
      {
        "page": 2,
        "cid": "44513757977",
        "title": "2_纯享版_1217_0229純白色的吐息與世界。",
        "duration": 7767
      },
      {
        "page": 3,
        "cid": "44514151807",
        "title": "3_纯享版_1217_0444純白色的吐息與世界。",
        "duration": 6412
      },
      {
        "page": 4,
        "cid": "44513757506",
        "title": "1_纯享版_1217_0208純白色的吐息與世界。",
        "duration": 1081
      },
      {
        "page": 5,
        "cid": "44513758703",
        "title": "2_纯享版_1217_0229純白色的吐息與世界。",
        "duration": 7767
      },
      {
        "page": 6,
        "cid": "44514151806",
        "title": "3_纯享版_1217_0444純白色的吐息與世界。",
        "duration": 6412
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/30/72/44513757230/44513757230-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&uipk=5&os=bcache&platform=html5&mid=0&deadline=1798289938&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&og=cos&trid=000079744c433654424dafda358e8832786h&upsig=705a10648db2e9a0886747224f0ea61c&uparams=e,nbs,uipk,os,platform,mid,deadline,oi,gen,og,trid&cdnid=42416&bvc=vod&nettype=0&bw=394116&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&agrr=1&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289938
  },
  {
    "id": "replay-BV1YYUuzHEzg",
    "bvid": "BV1YYUuzHEzg",
    "title": "【お布団巻き】窩在被窩裡說一會會話吧。-2026.12.16",
    "type": "常规回放",
    "date": "2026-12-16",
    "duration": "03:36:24",
    "tone": "rose",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/fdf227513aeff4d8c3795f3045f47f93770a854e.jpg",
    "url": "https://www.bilibili.com/video/BV1YYUuzHEzg",
    "cid": "44485773626",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "44485773626",
        "title": "1_纯享版_1216_0248窩在被窩裡說一會會話吧。",
        "duration": 6492
      },
      {
        "page": 2,
        "cid": "44485774401",
        "title": "1_纯享版_1216_0248窩在被窩裡說一會會話吧。",
        "duration": 6492
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/26/36/44485773626/44485773626-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&oi=0x200102503029003200000000c0a87eaf&os=bcache&trid=00004f1b447935c74404b43fcb680ad47a4h&mid=0&deadline=1798289942&nbs=1&gen=playurlv3&og=cos&platform=html5&upsig=6bd0d5adb4a42308c6460a1f2de9efb7&uparams=e,uipk,oi,os,trid,mid,deadline,nbs,gen,og,platform&cdnid=3804&bvc=vod&nettype=0&bw=286643&lrs=0&V=v3.1.8&f=h_0_0&agrr=1&buvid=&build=0&np=151371867&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289942
  },
  {
    "id": "replay-BV135UgzWEok",
    "bvid": "BV135UgzWEok",
    "title": "小卷录播2026-12-16 窩在被窩裡說一會會話吧。",
    "type": "常规回放",
    "date": "2026-12-16",
    "duration": "01:51:33",
    "tone": "rose",
    "author": "陽だまりにて和む猫_",
    "summary": "主播：お布団巻き 备用直播录像_征得同意 天下第一可爱的卷卷",
    "cover": "https://i0.hdslb.com/bfs/archive/5ceedbfbbb0fca17df8bb89cb9e8067fa1831e16.jpg",
    "url": "https://www.bilibili.com/video/BV135UgzWEok",
    "cid": "44485444041",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "44485444041",
        "title": "小卷录播2026-12-16T02_44_45_720p",
        "duration": 6693
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/41/40/44485444041/44485444041-1-160.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&deadline=1798289951&nbs=1&uipk=5&platform=html5&trid=000049fb5fd278b944a4ae6b819f4d45e75h&gen=playurlv3&os=bcache&og=cos&mid=0&upsig=59cb2024031b187ceaf2ccc2cf0c85fc&uparams=e,oi,deadline,nbs,uipk,platform,trid,gen,os,og,mid&cdnid=34901&bvc=vod&nettype=0&bw=184911&lrs=0&V=v3.1.8&f=h_0_0&agrr=1&np=151371867&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "480P",
    "streamExpireAt": 1798289951
  },
  {
    "id": "replay-BV1moCDzEEYY",
    "bvid": "BV1moCDzEEYY",
    "title": "【お布団巻き】在夜晚結束之前。-2026.12.14",
    "type": "常规回放",
    "date": "2026-12-14",
    "duration": "03:38:56",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/fdf227513aeff4d8c3795f3045f47f93770a854e.jpg",
    "url": "https://www.bilibili.com/video/BV1moCDzEEYY",
    "cid": "44437081192",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "44437081192",
        "title": "1_纯享版_1214_0055在夜晚結束之前。",
        "duration": 6568
      },
      {
        "page": 2,
        "cid": "44437081344",
        "title": "1_纯享版_1214_0055在夜晚結束之前。",
        "duration": 6568
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/92/11/44437081192/44437081192-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=00006c75dcc9da514932908ad8ea5dd2d3dh&deadline=1798289952&nbs=1&mid=0&uipk=5&oi=0x200102503029003200000000c0a87eaf&platform=html5&gen=playurlv3&os=bcache&og=hw&upsig=ee1684b66bf66e295da94abc5fce04f0&uparams=e,trid,deadline,nbs,mid,uipk,oi,platform,gen,os,og&cdnid=3806&bvc=vod&nettype=0&bw=385289&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289952
  },
  {
    "id": "replay-BV1JsCZzWE7P",
    "bvid": "BV1JsCZzWE7P",
    "title": "【お布団巻き】玩一下「酒鬼女神的酒詭」-2026.12.11",
    "type": "长档回放",
    "date": "2026-12-12",
    "duration": "05:18:23",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 3 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/fdf227513aeff4d8c3795f3045f47f93770a854e.jpg",
    "url": "https://www.bilibili.com/video/BV1JsCZzWE7P",
    "cid": "44376917039",
    "partCount": 3,
    "parts": [
      {
        "page": 1,
        "cid": "44376917039",
        "title": "1_纯享版_1211_2202玩一下「酒鬼女神的酒詭」",
        "duration": 2191
      },
      {
        "page": 2,
        "cid": "44376919829",
        "title": "2_纯享版_1211_2238玩一下「酒鬼女神的酒詭」",
        "duration": 8456
      },
      {
        "page": 3,
        "cid": "44376919743",
        "title": "2_纯享版_1211_2238玩一下「酒鬼女神的酒詭」",
        "duration": 8456
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/39/70/44376917039/44376917039-1-192.mp4?e=ig8euxZM2rNcNbRVnWdVhwdlhWdHhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&mid=0&deadline=1798289953&uipk=5&nbs=1&gen=playurlv3&os=bcache&og=hw&platform=html5&trid=000019235461fb56422eb3d1faf26580886h&upsig=a470fb0f223c9330db906815416eb8fe&uparams=e,oi,mid,deadline,uipk,nbs,gen,os,og,platform,trid&cdnid=34901&bvc=vod&nettype=0&bw=872864&lrs=0&V=v3.1.8.0&f=h_0_0&agrr=1&buvid=&build=0&np=151371867&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289953
  },
  {
    "id": "replay-BV1TGCjzHEzw",
    "bvid": "BV1TGCjzHEzw",
    "title": "oftmk录播2026-12-10 初期測試",
    "type": "常规回放",
    "date": "2026-12-10",
    "duration": "03:07:21",
    "tone": "butter",
    "author": "陽だまりにて和む猫_",
    "summary": "stream_title 主播：お布団巻き 备用直播录像_征得同意 天下第一可爱的卷卷",
    "cover": "https://i0.hdslb.com/bfs/archive/f9014bb4ab12e931bda20b690b05ece6e4824207.jpg",
    "url": "https://www.bilibili.com/video/BV1TGCjzHEzw",
    "cid": "44320885084",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "44320885084",
        "title": "卷录播2026-12-10T00_14_48",
        "duration": 9889
      },
      {
        "page": 2,
        "cid": "44322455705",
        "title": "卷录播2026-12-10T02_59_38",
        "duration": 1352
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/84/50/44320885084/44320885084-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&trid=00009bc8bd768b944fcb8e4aa9f4001e81fh&mid=0&oi=0x200102503029003200000000c0a87eaf&deadline=1798290118&gen=playurlv3&os=bcache&uipk=5&nbs=1&og=cos&upsig=c19515374345d0af9e4a52a4a706bfa8&uparams=e,platform,trid,mid,oi,deadline,gen,os,uipk,nbs,og&cdnid=3801&bvc=vod&nettype=0&bw=594284&lrs=0&V=v3.1.8.0&buvid=&np=151371867&build=0&dl=0&f=h_0_0&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290118
  },
  {
    "id": "replay-BV1MFCkzxEnd",
    "bvid": "BV1MFCkzxEnd",
    "title": "【お布団巻き】晚安前的一會會。-2026.12.10",
    "type": "长档回放",
    "date": "2026-12-10",
    "duration": "06:23:56",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/fdf227513aeff4d8c3795f3045f47f93770a854e.jpg",
    "url": "https://www.bilibili.com/video/BV1MFCkzxEnd",
    "cid": "44320360906",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "44320360906",
        "title": "1_纯享版_1210_0010晚安前的一會會。",
        "duration": 11518
      },
      {
        "page": 2,
        "cid": "44320361641",
        "title": "1_纯享版_1210_0010晚安前的一會會。",
        "duration": 11518
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/06/09/44320360906/44320360906-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=0000fa4abfdc0bdb44b39a457368d2453ddh&deadline=1798289954&platform=html5&nbs=1&os=bcache&og=cos&oi=0x200102503029003200000000c0a87eaf&mid=0&uipk=5&gen=playurlv3&upsig=9081e6f2327db69e8756ca45a369f991&uparams=e,trid,deadline,platform,nbs,os,og,oi,mid,uipk,gen&cdnid=3806&bvc=vod&nettype=0&bw=597080&lrs=0&V=v3.1.8&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289954
  },
  {
    "id": "replay-BV1ykkRznEwK",
    "bvid": "BV1ykkRznEwK",
    "title": "【お布団巻き】晚安前的一會會。-2026.12.08",
    "type": "长档回放",
    "date": "2026-12-08",
    "duration": "06:19:48",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/fdf227513aeff4d8c3795f3045f47f93770a854e.jpg",
    "url": "https://www.bilibili.com/video/BV1ykkRznEwK",
    "cid": "44264587848",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "44264587848",
        "title": "1_弹幕版_1208_0005晚安前的一會會。",
        "duration": 11394
      },
      {
        "page": 2,
        "cid": "44264523058",
        "title": "1_纯享版_1208_0005晚安前的一會會。",
        "duration": 11394
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/48/78/44264587848/44264587848-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&os=bcache&trid=00009302ca74718b4014a122a1bd9d4f634h&mid=0&deadline=1798289955&og=hw&uipk=5&nbs=1&oi=0x200102503029003200000000c0a87eaf&platform=html5&upsig=11cd1be8c01645abfdd53393cd95e120&uparams=e,gen,os,trid,mid,deadline,og,uipk,nbs,oi,platform&cdnid=3801&bvc=vod&nettype=0&bw=657196&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&np=151371867&f=h_0_0&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289955
  },
  {
    "id": "replay-BV1SKC5z2ENT",
    "bvid": "BV1SKC5z2ENT",
    "title": "【お布団巻き】僕の歌笑わないで-2026.12.06",
    "type": "长档回放",
    "date": "2026-12-07",
    "duration": "08:32:08",
    "tone": "peach",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/fdf227513aeff4d8c3795f3045f47f93770a854e.jpg",
    "url": "https://www.bilibili.com/video/BV1SKC5z2ENT",
    "cid": "44236867747",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "44236867747",
        "title": "1_弹幕版_1206_2357僕の歌笑わないで",
        "duration": 15364
      },
      {
        "page": 2,
        "cid": "44236800003",
        "title": "1_纯享版_1206_2357僕の歌笑わないで",
        "duration": 15364
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/47/77/44236867747/44236867747-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&deadline=1798289939&nbs=1&platform=html5&uipk=5&mid=0&trid=000094f21491911945eeba015dad85b22d2h&gen=playurlv3&os=bcache&og=cos&upsig=11cea472646044549dfd59e0da5d301a&uparams=e,oi,deadline,nbs,platform,uipk,mid,trid,gen,os,og&cdnid=3805&bvc=vod&nettype=0&bw=458363&lrs=0&V=v3.1.8&buvid=&build=0&np=151371867&dl=0&f=h_0_0&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289939
  },
  {
    "id": "replay-BV1R71zzAEJ7",
    "bvid": "BV1R71zzAEJ7",
    "title": "【お布団巻き】·o·-2026.12.02",
    "type": "常规回放",
    "date": "2026-12-02",
    "duration": "02:58:57",
    "tone": "peach",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，时长 02:58:57。",
    "cover": "https://i2.hdslb.com/bfs/archive/fdf227513aeff4d8c3795f3045f47f93770a854e.jpg",
    "url": "https://www.bilibili.com/video/BV1R71zzAEJ7",
    "cid": "44091180739",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "44091180739",
        "title": "1_纯享版_1202_0026·o·",
        "duration": 10737
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/39/07/44091180739/44091180739-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&oi=0x200102503029003200000000c0a87eaf&trid=00001d053d9f567747bbbb1e9ce7f2fd50fh&deadline=1798289957&nbs=1&os=bcache&og=cos&uipk=5&platform=html5&gen=playurlv3&upsig=225c2f7c7a499cb87775cf38e3b43607&uparams=e,mid,oi,trid,deadline,nbs,os,og,uipk,platform,gen&cdnid=3803&bvc=vod&nettype=0&bw=718427&lrs=0&V=v3.1.8.0&np=151371867&agrr=1&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289957
  },
  {
    "id": "replay-BV1XQ1Yz1EKU",
    "bvid": "BV1XQ1Yz1EKU",
    "title": "【お布団巻き】.-2026.11.30",
    "type": "长档回放",
    "date": "2026-12-01",
    "duration": "07:38:14",
    "tone": "peach",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 4 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/fdf227513aeff4d8c3795f3045f47f93770a854e.jpg",
    "url": "https://www.bilibili.com/video/BV1XQ1Yz1EKU",
    "cid": "44067589756",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "44067589756",
        "title": "1_弹幕版_1130_2344.",
        "duration": 12200
      },
      {
        "page": 2,
        "cid": "44067589662",
        "title": "2_弹幕版_1201_0307.",
        "duration": 1547
      },
      {
        "page": 3,
        "cid": "44067063196",
        "title": "1_纯享版_1130_2344.",
        "duration": 12200
      },
      {
        "page": 4,
        "cid": "44067589655",
        "title": "2_纯享版_1201_0307.",
        "duration": 1547
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/56/97/44067589756/44067589756-1-192.mp4?e=ig8euxZM2rNcNbNV7wdVhwdlhbdMhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&platform=html5&mid=0&nbs=1&uipk=5&gen=playurlv3&os=bcache&og=hw&deadline=1798289957&trid=0000fe91a3d71d61434abf1d5a2b1bd6c06h&upsig=a12716f2b0287da1590867ca16a892d9&uparams=e,oi,platform,mid,nbs,uipk,gen,os,og,deadline,trid&cdnid=3801&bvc=vod&nettype=0&bw=1635555&lrs=0&V=v3.1.8.0&f=h_0_0&agrr=1&buvid=&build=0&dl=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289957
  },
  {
    "id": "replay-BV14n1gzBEjV",
    "bvid": "BV14n1gzBEjV",
    "title": "【お布団巻き】夜晚也不再寂寞的魔法。-2026.11.29",
    "type": "长档回放",
    "date": "2026-11-29",
    "duration": "09:43:18",
    "tone": "peach",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 4 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/fdf227513aeff4d8c3795f3045f47f93770a854e.jpg",
    "url": "https://www.bilibili.com/video/BV14n1gzBEjV",
    "cid": "44007885810",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "44007885810",
        "title": "1_纯享版_1129_0019",
        "duration": 14123
      },
      {
        "page": 2,
        "cid": "44049762426",
        "title": "1_11260135",
        "duration": 5769
      },
      {
        "page": 3,
        "cid": "44049762477",
        "title": "2_11260314",
        "duration": 3787
      },
      {
        "page": 4,
        "cid": "44049763552",
        "title": "3_11300047",
        "duration": 11319
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/10/58/44007885810/44007885810-1-192.mp4?e=ig8euxZM2rNcNbR1nwdVhwdlhWR3hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&nbs=1&deadline=1798289942&uipk=5&gen=playurlv3&os=bcache&og=hw&trid=0000a620708fbb1b499f97a5deec93c5b96h&mid=0&platform=html5&upsig=aa8791128c54b8493d3e0ddd24b1d7a7&uparams=e,oi,nbs,deadline,uipk,gen,os,og,trid,mid,platform&cdnid=3807&bvc=vod&nettype=0&bw=946101&lrs=0&V=v3.1.8.0&np=151371867&agrr=1&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289942
  },
  {
    "id": "replay-BV1MSsK6hEek",
    "bvid": "BV1MSsK6hEek",
    "title": "【お布団巻き】祝你今夜好夢。-2026.11.17",
    "type": "长档回放",
    "date": "2026-11-17",
    "duration": "15:00:41",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 4 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV1MSsK6hEek",
    "cid": "43666964726",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "43666964726",
        "title": "1_弹幕版_1117_0103",
        "duration": 11576
      },
      {
        "page": 2,
        "cid": "43666507889",
        "title": "1_纯享版_1117_0103",
        "duration": 11576
      },
      {
        "page": 3,
        "cid": "43910169075",
        "title": "1_11242304",
        "duration": 13111
      },
      {
        "page": 4,
        "cid": "43910168810",
        "title": "1_11232326",
        "duration": 17778
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/26/47/43666964726/43666964726-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798289940&platform=html5&trid=0000a4e8220ac4194fb3a2aaa5c31a4f9dch&mid=0&gen=playurlv3&os=bcache&nbs=1&oi=0x200102503029003200000000c0a87eaf&uipk=5&og=cos&upsig=2ae7dd602445bf44f1dba69d80701bbd&uparams=e,deadline,platform,trid,mid,gen,os,nbs,oi,uipk,og&cdnid=3803&bvc=vod&nettype=0&bw=465080&lrs=0&V=v3.1.8&dl=0&np=151371867&f=h_0_0&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289940
  },
  {
    "id": "replay-BV1UsWk6bEyi",
    "bvid": "BV1UsWk6bEyi",
    "title": "【お布団巻き】やわらかなじかん。-2026.11.14",
    "type": "长档回放",
    "date": "2026-11-14",
    "duration": "09:12:46",
    "tone": "rose",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 4 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV1UsWk6bEyi",
    "cid": "43583866129",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "43583866129",
        "title": "1_弹幕版_1114_0025",
        "duration": 12602
      },
      {
        "page": 2,
        "cid": "43583934268",
        "title": "2_弹幕版_1114_0355",
        "duration": 3981
      },
      {
        "page": 3,
        "cid": "43583539643",
        "title": "1_纯享版_1114_0025",
        "duration": 12602
      },
      {
        "page": 4,
        "cid": "43583799962",
        "title": "2_纯享版_1114_0355",
        "duration": 3981
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/29/61/43583866129/43583866129-1-192.mp4?e=ig8euxZM2rNcNbRghbdVhwdlhWNghwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798289959&nbs=1&uipk=5&oi=0x200102503029003200000000c0a87eaf&platform=html5&mid=0&trid=000019f0a32ce3f34895bd7aca23caa5dd5h&gen=playurlv3&os=bcache&og=hw&upsig=f562c2ec9f3a5f36106d2b49ee6d72f5&uparams=e,deadline,nbs,uipk,oi,platform,mid,trid,gen,os,og&cdnid=34902&bvc=vod&nettype=0&bw=979985&lrs=0&V=v3.1.8&dl=0&np=151371867&f=h_0_0&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289959
  },
  {
    "id": "replay-BV1QzWa6uESW",
    "bvid": "BV1QzWa6uESW",
    "title": "【お布団巻き】做測試!然後小小玩一下:P-2026.11.12",
    "type": "长档回放",
    "date": "2026-11-13",
    "duration": "08:49:34",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 4 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV1QzWa6uESW",
    "cid": "43554705054",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "43554705054",
        "title": "1_弹幕版_1112_2111",
        "duration": 12601
      },
      {
        "page": 2,
        "cid": "43555032518",
        "title": "2_弹幕版_1113_0041",
        "duration": 3286
      },
      {
        "page": 3,
        "cid": "43553851346",
        "title": "1_纯享版_1112_2111",
        "duration": 12601
      },
      {
        "page": 4,
        "cid": "43554767307",
        "title": "2_纯享版_1113_0041",
        "duration": 3286
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/54/50/43554705054/43554705054-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&deadline=1798289960&oi=0x200102503029003200000000c0a87eaf&mid=0&trid=00007b9d2d7c3c5a48368099164d97c18a0h&os=bcache&og=hw&nbs=1&uipk=5&platform=html5&upsig=b6c9c68788ae0df46b313a2359249dfa&uparams=e,gen,deadline,oi,mid,trid,os,og,nbs,uipk,platform&cdnid=42416&bvc=vod&nettype=0&bw=722883&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&agrr=1&buvid=&build=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289960
  },
  {
    "id": "replay-BV13xWG67EWB",
    "bvid": "BV13xWG67EWB",
    "title": "【お布団巻き】ボクノコエヲ-2026.11.10",
    "type": "长档回放",
    "date": "2026-11-11",
    "duration": "06:58:26",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV13xWG67EWB",
    "cid": "43500439318",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "43500439318",
        "title": "1_弹幕版_1110_2216",
        "duration": 12553
      },
      {
        "page": 2,
        "cid": "43499390478",
        "title": "1_纯享版_1110_2216",
        "duration": 12553
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/18/93/43500439318/43500439318-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&trid=0000bf0436bb4e714b5785a5c20b2be15ddh&uipk=5&mid=0&gen=playurlv3&os=bcache&og=hw&oi=0x200102503029003200000000c0a87eaf&deadline=1798289961&nbs=1&upsig=d1429f5bcf20129e8a3448204888275b&uparams=e,platform,trid,uipk,mid,gen,os,og,oi,deadline,nbs&cdnid=3808&bvc=vod&nettype=0&bw=447783&lrs=0&V=v3.1.8&build=0&dl=0&np=151371867&f=h_0_0&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289961
  },
  {
    "id": "replay-BV1fWWn6SEvB",
    "bvid": "BV1fWWn6SEvB",
    "title": "【お布団巻き】說一小會話-2026.11.08",
    "type": "长档回放",
    "date": "2026-11-09",
    "duration": "04:49:52",
    "tone": "peach",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV1fWWn6SEvB",
    "cid": "43446111300",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "43446111300",
        "title": "1_弹幕版_1108_2234",
        "duration": 8696
      },
      {
        "page": 2,
        "cid": "43445387540",
        "title": "1_纯享版_1108_2234",
        "duration": 8696
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/00/13/43446111300/43446111300-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=000026fd7a876ca7428e8855c06174c4608h&uipk=5&gen=playurlv3&nbs=1&platform=html5&deadline=1798289961&oi=0x200102503029003200000000c0a87eaf&os=bcache&og=hw&mid=0&upsig=93477b0634dc382855fc13abc7ca8c3a&uparams=e,trid,uipk,gen,nbs,platform,deadline,oi,os,og,mid&cdnid=34901&bvc=vod&nettype=0&bw=651586&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&agrr=1&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289961
  },
  {
    "id": "replay-BV1ZV4Y6dEZE",
    "bvid": "BV1ZV4Y6dEZE",
    "title": "【お布団巻き】おやすみ-2026.11.05",
    "type": "长档回放",
    "date": "2026-11-06",
    "duration": "08:25:06",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 4 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV1ZV4Y6dEZE",
    "cid": "43363796519",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "43363796519",
        "title": "1_弹幕版_1105_2219",
        "duration": 12602
      },
      {
        "page": 2,
        "cid": "43363797715",
        "title": "2_弹幕版_1106_0149",
        "duration": 2551
      },
      {
        "page": 3,
        "cid": "43362943405",
        "title": "1_纯享版_1105_2219",
        "duration": 12602
      },
      {
        "page": 4,
        "cid": "43363798097",
        "title": "2_纯享版_1106_0149",
        "duration": 2551
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/19/65/43363796519/43363796519-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&trid=0000eef03d084fee4ee7a8e1230ae6650f8h&deadline=1798289962&mid=0&nbs=1&uipk=5&gen=playurlv3&os=bcache&oi=0x200102503029003200000000c0a87eaf&og=cos&upsig=721c28adc7b322420352cbc96a446302&uparams=e,platform,trid,deadline,mid,nbs,uipk,gen,os,oi,og&cdnid=3802&bvc=vod&nettype=0&bw=365704&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289962
  },
  {
    "id": "replay-BV18Vxt6tEVP",
    "bvid": "BV18Vxt6tEVP",
    "title": "【お布団巻き】...-2026.11.01",
    "type": "常规回放",
    "date": "2026-11-02",
    "duration": "02:42:02",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV18Vxt6tEVP",
    "cid": "43247862315",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "43247862315",
        "title": "1_弹幕版_1101_2305",
        "duration": 4861
      },
      {
        "page": 2,
        "cid": "43246816492",
        "title": "1_纯享版_1101_2305",
        "duration": 4861
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/15/23/43247862315/43247862315-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=00003c41a93f62004954b1cce2d3ca10ecch&nbs=1&uipk=5&os=bcache&oi=0x200102503029003200000000c0a87eaf&platform=html5&mid=0&deadline=1798289962&gen=playurlv3&og=cos&upsig=d42e6d6d26d76106183f3f0266ec68e5&uparams=e,trid,nbs,uipk,os,oi,platform,mid,deadline,gen,og&cdnid=3802&bvc=vod&nettype=0&bw=649758&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289962
  },
  {
    "id": "replay-BV174xH6sEve",
    "bvid": "BV174xH6sEve",
    "title": "【お布団巻き】...-2026.10.31",
    "type": "长档回放",
    "date": "2026-11-01",
    "duration": "08:03:52",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 4 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV174xH6sEve",
    "cid": "43221716743",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "43221716743",
        "title": "1_弹幕版_1031_2248",
        "duration": 12601
      },
      {
        "page": 2,
        "cid": "43221780035",
        "title": "2_弹幕版_1101_0218",
        "duration": 1915
      },
      {
        "page": 3,
        "cid": "43220992401",
        "title": "1_纯享版_1031_2248",
        "duration": 12601
      },
      {
        "page": 4,
        "cid": "43221780155",
        "title": "2_纯享版_1101_0218",
        "duration": 1915
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/43/67/43221716743/43221716743-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&trid=0000543c1539da0a418084da886b6a66387h&deadline=1798289963&nbs=1&oi=0x200102503029003200000000c0a87eaf&os=bcache&og=cos&uipk=5&gen=playurlv3&mid=0&upsig=d87d915d3e5f2d813a387f835dec64c3&uparams=e,platform,trid,deadline,nbs,oi,os,og,uipk,gen,mid&cdnid=3805&bvc=vod&nettype=0&bw=389604&lrs=0&V=v3.1.8&dl=0&f=h_0_0&agrr=1&buvid=&build=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289963
  },
  {
    "id": "replay-BV1gDs96NEZ8",
    "bvid": "BV1gDs96NEZ8",
    "title": "【お布団巻き】安眠藥。-2026.10.29",
    "type": "长档回放",
    "date": "2026-10-29",
    "duration": "06:51:00",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 4 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV1gDs96NEZ8",
    "cid": "43137436893",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "43137436893",
        "title": "1_弹幕版_1029_0023",
        "duration": 10802
      },
      {
        "page": 2,
        "cid": "43137698849",
        "title": "2_弹幕版_1029_0323",
        "duration": 1528
      },
      {
        "page": 3,
        "cid": "43136584463",
        "title": "1_纯享版_1029_0023",
        "duration": 10802
      },
      {
        "page": 4,
        "cid": "43137109754",
        "title": "2_纯享版_1029_0323",
        "duration": 1528
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/93/68/43137436893/43137436893-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&mid=0&uipk=5&deadline=1798289964&nbs=1&og=cos&oi=0x200102503029003200000000c0a87eaf&trid=000001f83954f8e44484b4ed282c0a5d910h&gen=playurlv3&os=bcache&upsig=4c410eb0463af067717e19a4b98e9133&uparams=e,platform,mid,uipk,deadline,nbs,og,oi,trid,gen,os&cdnid=34901&bvc=vod&nettype=0&bw=437774&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289964
  },
  {
    "id": "replay-BV18enD6yEwM",
    "bvid": "BV18enD6yEwM",
    "title": "【お布団巻き】安眠藥。-2026.10.26",
    "type": "长档回放",
    "date": "2026-10-26",
    "duration": "04:33:14",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV18enD6yEwM",
    "cid": "43054204317",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "43054204317",
        "title": "1_弹幕版_1026_0033",
        "duration": 8197
      },
      {
        "page": 2,
        "cid": "43053744754",
        "title": "1_纯享版_1026_0033",
        "duration": 8197
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/17/43/43054204317/43054204317-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&deadline=1798289965&gen=playurlv3&os=bcache&platform=html5&nbs=1&oi=0x200102503029003200000000c0a87eaf&uipk=5&og=hw&trid=0000143df8b46fbe4b4c9908338b40198c5h&upsig=ae5a2ca6a5d3aed51331749c93ef649d&uparams=e,mid,deadline,gen,os,platform,nbs,oi,uipk,og,trid&cdnid=3801&bvc=vod&nettype=0&bw=468743&lrs=0&V=v3.1.8.0&build=0&np=151371867&dl=0&f=h_0_0&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289965
  },
  {
    "id": "replay-BV1KuHM6RERF",
    "bvid": "BV1KuHM6RERF",
    "title": "【お布団巻き】和大家一起玩:3-2026.10.24",
    "type": "长档回放",
    "date": "2026-10-25",
    "duration": "10:37:38",
    "tone": "peach",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 6 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV1KuHM6RERF",
    "cid": "43026088185",
    "partCount": 6,
    "parts": [
      {
        "page": 1,
        "cid": "43026088185",
        "title": "1_弹幕版_1024_2057",
        "duration": 7007
      },
      {
        "page": 2,
        "cid": "43028384104",
        "title": "2_弹幕版_1024_2254",
        "duration": 12003
      },
      {
        "page": 3,
        "cid": "43028450757",
        "title": "3_弹幕版_1025_0214",
        "duration": 119
      },
      {
        "page": 4,
        "cid": "43022880701",
        "title": "1_纯享版_1024_2057",
        "duration": 7007
      },
      {
        "page": 5,
        "cid": "43027074488",
        "title": "2_纯享版_1024_2254",
        "duration": 12003
      },
      {
        "page": 6,
        "cid": "43027139617",
        "title": "3_纯享版_1025_0214",
        "duration": 119
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/85/81/43026088185/43026088185-1-192.mp4?e=ig8euxZM2rNcNbRBhbdVhwdlhWUghwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&nbs=1&gen=playurlv3&deadline=1798289965&uipk=5&trid=000038a13375535941c79bc08f09ab479d0h&mid=0&os=bcache&og=ali&oi=0x200102503029003200000000c0a87eaf&upsig=53bf141b959bfa3e62f20c812ca7e661&uparams=e,platform,nbs,gen,deadline,uipk,trid,mid,os,og,oi&cdnid=34902&bvc=vod&nettype=0&bw=1221929&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289965
  },
  {
    "id": "replay-BV1Mcna6sE2F",
    "bvid": "BV1Mcna6sE2F",
    "title": "【お布団巻き】安眠藥。-2026.10.23",
    "type": "长档回放",
    "date": "2026-10-24",
    "duration": "07:25:36",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 4 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV1Mcna6sE2F",
    "cid": "42998432626",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "42998432626",
        "title": "1_弹幕版_1023_2317",
        "duration": 12001
      },
      {
        "page": 2,
        "cid": "42998433570",
        "title": "2_弹幕版_1024_0237",
        "duration": 1367
      },
      {
        "page": 3,
        "cid": "42997121949",
        "title": "1_纯享版_1023_2317",
        "duration": 12001
      },
      {
        "page": 4,
        "cid": "42997974818",
        "title": "2_纯享版_1024_0237",
        "duration": 1367
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/26/26/42998432626/42998432626-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&nbs=1&gen=playurlv3&os=bcache&og=cos&deadline=1798289966&uipk=5&platform=html5&trid=00002b1042acc6664565a3e776048dc1609h&oi=0x200102503029003200000000c0a87eaf&upsig=db748585848e25419dc207041a3aaad8&uparams=e,mid,nbs,gen,os,og,deadline,uipk,platform,trid,oi&cdnid=3807&bvc=vod&nettype=0&bw=478497&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&np=151371867&f=h_0_0&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289966
  },
  {
    "id": "replay-BV1GLny6YEWo",
    "bvid": "BV1GLny6YEWo",
    "title": "【お布団巻き】安眠藥。-2026.10.21",
    "type": "常规回放",
    "date": "2026-10-22",
    "duration": "03:39:24",
    "tone": "rose",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i0.hdslb.com/bfs/archive/a3a5f96456afca398cfd7514f0d93c61dab5039e.jpg",
    "url": "https://www.bilibili.com/video/BV1GLny6YEWo",
    "cid": "42940633068",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "42940633068",
        "title": "1_10212334",
        "duration": 12002
      },
      {
        "page": 2,
        "cid": "42940761431",
        "title": "1_10220254",
        "duration": 1162
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/68/30/42940633068/42940633068-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&oi=0x200102503029003200000000c0a87eaf&deadline=1798289967&gen=playurlv3&og=hw&uipk=5&platform=html5&mid=0&trid=0000f4305e4de10f489088ac3be03af9127h&os=bcache&upsig=8e52cbe4e6faacf6b6e69a9c2a030eed&uparams=e,nbs,oi,deadline,gen,og,uipk,platform,mid,trid,os&cdnid=3806&bvc=vod&nettype=0&bw=399797&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289967
  },
  {
    "id": "replay-BV1hrJz6jEyV",
    "bvid": "BV1hrJz6jEyV",
    "title": "【お布団巻き】説話吃飯唱歌:3-2026.10.18",
    "type": "长档回放",
    "date": "2026-10-18",
    "duration": "06:44:58",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 4 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV1hrJz6jEyV",
    "cid": "42831776334",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "42831776334",
        "title": "1_弹幕版_1018_0024",
        "duration": 12002
      },
      {
        "page": 2,
        "cid": "42831839750",
        "title": "2_弹幕版_1018_0344",
        "duration": 147
      },
      {
        "page": 3,
        "cid": "42831383802",
        "title": "1_纯享版_1018_0024",
        "duration": 12002
      },
      {
        "page": 4,
        "cid": "42831711471",
        "title": "2_纯享版_1018_0344",
        "duration": 147
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/34/63/42831776334/42831776334-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&os=bcache&og=cos&deadline=1798289969&gen=playurlv3&platform=html5&trid=00009ff0538600c1452abfa459ab9fdf106h&mid=0&oi=0x200102503029003200000000c0a87eaf&nbs=1&uipk=5&upsig=769e969f51e1f8837d53fd8b1fe654de&uparams=e,os,og,deadline,gen,platform,trid,mid,oi,nbs,uipk&cdnid=34901&bvc=vod&nettype=0&bw=616016&lrs=0&V=v3.1.8&f=h_0_0&agrr=1&buvid=&build=0&dl=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289969
  },
  {
    "id": "replay-BV19uJm6gEq4",
    "bvid": "BV19uJm6gEq4",
    "title": "【お布団巻き】看會視頻o.O-2026.10.15",
    "type": "长档回放",
    "date": "2026-10-16",
    "duration": "06:38:38",
    "tone": "rose",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV19uJm6gEq4",
    "cid": "42777642604",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "42777642604",
        "title": "1_弹幕版_1015_2350",
        "duration": 11959
      },
      {
        "page": 2,
        "cid": "42776264968",
        "title": "1_纯享版_1015_2350",
        "duration": 11959
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/04/26/42777642604/42777642604-1-192.mp4?e=ig8euxZM2rNcNbRV7zdVhwdlhWdahwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&platform=html5&mid=0&deadline=1798289969&oi=0x200102503029003200000000c0a87eaf&trid=0000145291ce29084a3b9bcbb0c86a2637eh&nbs=1&gen=playurlv3&os=bcache&og=ali&upsig=36efda553b4a072571e3d93b54bfbfb3&uparams=e,uipk,platform,mid,deadline,oi,trid,nbs,gen,os,og&cdnid=3804&bvc=vod&nettype=0&bw=863136&lrs=0&V=v3.1.8.0&dl=0&np=151371867&f=h_0_0&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289969
  },
  {
    "id": "replay-BV1XnpB6QEa4",
    "bvid": "BV1XnpB6QEa4",
    "title": "【お布団巻き】貼貼爬塔-2026.10.13",
    "type": "长档回放",
    "date": "2026-10-14",
    "duration": "08:04:14",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 4 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV1XnpB6QEa4",
    "cid": "42719578787",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "42719578787",
        "title": "1_弹幕版_1013_2306",
        "duration": 5899
      },
      {
        "page": 2,
        "cid": "42720363257",
        "title": "2_弹幕版_1014_0045",
        "duration": 8628
      },
      {
        "page": 3,
        "cid": "42718726793",
        "title": "1_纯享版_1013_2306",
        "duration": 5899
      },
      {
        "page": 4,
        "cid": "42720166752",
        "title": "2_纯享版_1014_0045",
        "duration": 8628
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/87/87/42719578787/42719578787-1-192.mp4?e=ig8euxZM2rNcNbRV7zdVhwdlhWdahwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&deadline=1798289970&uipk=5&oi=0x200102503029003200000000c0a87eaf&platform=html5&trid=0000eccff4b9e0a34fc0a263fb59018d3b2h&gen=playurlv3&og=hw&nbs=1&os=bcache&upsig=9ac70de1b6f6b1b7adce20415c082538&uparams=e,mid,deadline,uipk,oi,platform,trid,gen,og,nbs,os&cdnid=3801&bvc=vod&nettype=0&bw=862856&lrs=0&V=v3.1.8&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289970
  },
  {
    "id": "replay-BV1rzpo6pEuq",
    "bvid": "BV1rzpo6pEuq",
    "title": "【お布団巻き】祝你度過溫暖的時間。-2026.10.13",
    "type": "长档回放",
    "date": "2026-10-13",
    "duration": "07:47:32",
    "tone": "peach",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 4 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV1rzpo6pEuq",
    "cid": "42691528247",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "42691528247",
        "title": "1_弹幕版_1013_0017",
        "duration": 12001
      },
      {
        "page": 2,
        "cid": "42691595829",
        "title": "2_弹幕版_1013_0337",
        "duration": 2025
      },
      {
        "page": 3,
        "cid": "42690873557",
        "title": "1_纯享版_1013_0017",
        "duration": 12001
      },
      {
        "page": 4,
        "cid": "42691200826",
        "title": "2_纯享版_1013_0337",
        "duration": 2025
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/47/82/42691528247/42691528247-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&deadline=1798289970&uipk=5&gen=playurlv3&os=bcache&oi=0x200102503029003200000000c0a87eaf&nbs=1&platform=html5&trid=000078c730dadf644943800a8db8b3ab2f7h&og=hw&upsig=bea779096e70dc6a819817842d80253f&uparams=e,mid,deadline,uipk,gen,os,oi,nbs,platform,trid,og&cdnid=3806&bvc=vod&nettype=0&bw=489182&lrs=0&V=v3.1.8.0&dl=0&np=151371867&f=h_0_0&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289970
  },
  {
    "id": "replay-BV1mwpY68Ecn",
    "bvid": "BV1mwpY68Ecn",
    "title": "【お布団巻き】テレパス-2026.10.10",
    "type": "长档回放",
    "date": "2026-10-10",
    "duration": "06:53:40",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 4 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV1mwpY68Ecn",
    "cid": "42607247441",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "42607247441",
        "title": "1_弹幕版_1010_0058",
        "duration": 8762
      },
      {
        "page": 2,
        "cid": "42610134084",
        "title": "2_弹幕版_1010_0326",
        "duration": 3648
      },
      {
        "page": 3,
        "cid": "42606788957",
        "title": "1_纯享版_1010_0058",
        "duration": 8762
      },
      {
        "page": 4,
        "cid": "42607248489",
        "title": "2_纯享版_1010_0326",
        "duration": 3648
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/41/74/42607247441/42607247441-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&platform=html5&trid=00002d6ac5132d25432e99e7af01b57c5b9h&gen=playurlv3&os=bcache&mid=0&deadline=1798289971&nbs=1&og=cos&uipk=5&upsig=a2eb69a67540bae5e85d9b844b2704db&uparams=e,oi,platform,trid,gen,os,mid,deadline,nbs,og,uipk&cdnid=3805&bvc=vod&nettype=0&bw=488210&lrs=0&V=v3.1.8&np=151371867&buvid=&build=0&dl=0&f=h_0_0&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289971
  },
  {
    "id": "replay-BV1LAH26VEN1",
    "bvid": "BV1LAH26VEN1",
    "title": "【お布団巻き】睏睏，看會視頻-2026.10.07",
    "type": "常规回放",
    "date": "2026-10-08",
    "duration": "03:05:11",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，时长 03:05:11。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV1LAH26VEN1",
    "cid": "42550559403",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "42550559403",
        "title": "1_纯享版_1007_2206",
        "duration": 11111
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/03/94/42550559403/42550559403-1-192.mp4?e=ig8euxZM2rNcNbRghWdVhwdlhWN1hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&deadline=1798289972&nbs=1&oi=0x200102503029003200000000c0a87eaf&uipk=5&gen=playurlv3&os=bcache&mid=0&trid=000076f6842deeff4bfc9a53d4e0795ebc7h&og=cos&upsig=d169a30e0be00d1935d9498b0855b643&uparams=e,platform,deadline,nbs,oi,uipk,gen,os,mid,trid,og&cdnid=3804&bvc=vod&nettype=0&bw=974976&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289972
  },
  {
    "id": "replay-BV1TCH465ESD",
    "bvid": "BV1TCH465ESD",
    "title": "【お布団巻き】これからもよろしく-2026.10.05",
    "type": "长档回放",
    "date": "2026-10-06",
    "duration": "07:34:30",
    "tone": "peach",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV1TCH465ESD",
    "cid": "42496297550",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "42496297550",
        "title": "1_弹幕版_1005_2123",
        "duration": 13635
      },
      {
        "page": 2,
        "cid": "42495246964",
        "title": "1_纯享版_1005_2123",
        "duration": 13635
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/50/75/42496297550/42496297550-1-192.mp4?e=ig8euxZM2rNcNbR1hWdVhwdlhWR1hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&platform=html5&deadline=1798289973&gen=playurlv3&og=hw&trid=00003f48d5c8ec8f462f8b3560d9166d5e0h&mid=0&oi=0x200102503029003200000000c0a87eaf&os=bcache&nbs=1&upsig=5fc547ad8811f2e45faf4d3b006e8d15&uparams=e,uipk,platform,deadline,gen,og,trid,mid,oi,os,nbs&cdnid=3804&bvc=vod&nettype=0&bw=889657&lrs=0&V=v3.1.8&np=151371867&build=0&dl=0&f=h_0_0&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289973
  },
  {
    "id": "replay-BV1FsHJ65E2j",
    "bvid": "BV1FsHJ65E2j",
    "title": "【お布団巻き】好睏好睏-2026.10.04",
    "type": "常规回放",
    "date": "2026-10-05",
    "duration": "02:11:12",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV1FsHJ65E2j",
    "cid": "42467725119",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "42467725119",
        "title": "1_弹幕版_1004_2320",
        "duration": 3936
      },
      {
        "page": 2,
        "cid": "42466347520",
        "title": "1_纯享版_1004_2320",
        "duration": 3936
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/19/51/42467725119/42467725119-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=00004a9369f5e7074c12a825f180a9bcba7h&mid=0&nbs=1&gen=playurlv3&oi=0x200102503029003200000000c0a87eaf&deadline=1798289974&os=bcache&og=hw&uipk=5&platform=html5&upsig=70afd90b2607b55b804bc386ed6c8c8d&uparams=e,trid,mid,nbs,gen,oi,deadline,os,og,uipk,platform&cdnid=3804&bvc=vod&nettype=0&bw=329418&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&np=151371867&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289974
  },
  {
    "id": "replay-BV1TAHB63EvA",
    "bvid": "BV1TAHB63EvA",
    "title": "【お布団巻き】亂糟糟-2026.10.03",
    "type": "长档回放",
    "date": "2026-10-04",
    "duration": "08:15:20",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV1TAHB63EvA",
    "cid": "42451208490",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "42451208490",
        "title": "1_弹幕版_1003_2256",
        "duration": 14860
      },
      {
        "page": 2,
        "cid": "42439280378",
        "title": "1_纯享版_1003_2256",
        "duration": 14860
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/90/84/42451208490/42451208490-1-192.mp4?e=ig8euxZM2rNcNbR3hbdVhwdlhW4ghwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&og=hw&nbs=1&deadline=1798289974&mid=0&gen=playurlv3&os=bcache&trid=0000042e1ce0ef0b4470b446f51df3a315ch&uipk=5&oi=0x200102503029003200000000c0a87eaf&platform=html5&upsig=b4c5aeae50e54a2b01329f88f9ea0783&uparams=e,og,nbs,deadline,mid,gen,os,trid,uipk,oi,platform&cdnid=3804&bvc=vod&nettype=0&bw=1461460&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289974
  },
  {
    "id": "replay-BV1JBa261Ego",
    "bvid": "BV1JBa261Ego",
    "title": "【お布団巻き】まるつけ-2026.10.02",
    "type": "长档回放",
    "date": "2026-10-02",
    "duration": "05:38:00",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV1JBa261Ego",
    "cid": "42397076776",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "42397076776",
        "title": "1_弹幕版_1002_1459",
        "duration": 10140
      },
      {
        "page": 2,
        "cid": "42395241857",
        "title": "1_纯享版_1002_1459",
        "duration": 10140
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/76/67/42397076776/42397076776-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=000018452143e8cb42c5a0ee6ad09a2d42eh&nbs=1&platform=html5&oi=0x200102503029003200000000c0a87eaf&mid=0&gen=playurlv3&os=bcache&og=hw&uipk=5&deadline=1798289975&upsig=b5f6cfd91808658cfded0390e8b97921&uparams=e,trid,nbs,platform,oi,mid,gen,os,og,uipk,deadline&cdnid=3803&bvc=vod&nettype=0&bw=554085&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289975
  },
  {
    "id": "replay-BV13Nak6QEHV",
    "bvid": "BV13Nak6QEHV",
    "title": "【お布団巻き】まるつけ-2026.10.02",
    "type": "常规回放",
    "date": "2026-10-02",
    "duration": "03:07:42",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV13Nak6QEHV",
    "cid": "42379839166",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "42379839166",
        "title": "1_弹幕版_1002_0115",
        "duration": 5631
      },
      {
        "page": 2,
        "cid": "42379379560",
        "title": "1_纯享版_1002_0115",
        "duration": 5631
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/66/91/42379839166/42379839166-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&trid=00008a79d61d25b645f897358ae08a65b43h&deadline=1798289975&uipk=5&platform=html5&gen=playurlv3&os=bcache&mid=0&oi=0x200102503029003200000000c0a87eaf&og=cos&upsig=4293c4a28e8313c34b13651863f11f6e&uparams=e,nbs,trid,deadline,uipk,platform,gen,os,mid,oi,og&cdnid=34902&bvc=vod&nettype=0&bw=697181&lrs=0&V=v3.1.8&agrr=1&buvid=&np=151371867&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289975
  },
  {
    "id": "replay-BV1kKaR6zE64",
    "bvid": "BV1kKaR6zE64",
    "title": "【お布団巻き】2026-09-30-02-14-27 。",
    "type": "长档回放",
    "date": "2026-09-30",
    "duration": "04:47:48",
    "tone": "sage",
    "author": "bronya-official",
    "summary": "来自「bronya-official」的直播留档，时长 04:47:48。",
    "cover": "https://i1.hdslb.com/bfs/archive/dea247d4be87b11f5279470ebae8419f44de264a.jpg",
    "url": "https://www.bilibili.com/video/BV1kKaR6zE64",
    "cid": "42321971318",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "42321971318",
        "title": "【お布団巻き】2026-09-30-02-14-27 。",
        "duration": 17268
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/18/13/42321971318/42321971318-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&oi=0x200102503029003200000000c0a87eaf&nbs=1&gen=playurlv3&mid=0&deadline=1798289926&platform=html5&trid=00005c0405cbdded45d39d0f8c172065130h&os=bcache&og=ali&upsig=d34ed9a3848cd066403e54eb893b7a4b&uparams=e,uipk,oi,nbs,gen,mid,deadline,platform,trid,os,og&cdnid=3805&bvc=vod&nettype=0&bw=324991&lrs=0&V=v3.1.8&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289926
  },
  {
    "id": "replay-BV1S2aQ6yEUS",
    "bvid": "BV1S2aQ6yEUS",
    "title": "【お布団巻き】。-2026.09.30",
    "type": "长档回放",
    "date": "2026-09-30",
    "duration": "09:28:26",
    "tone": "rose",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 4 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV1S2aQ6yEUS",
    "cid": "42320200045",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "42320200045",
        "title": "1_弹幕版_0930_0211",
        "duration": 9483
      },
      {
        "page": 2,
        "cid": "42320987572",
        "title": "2_弹幕版_0930_0451",
        "duration": 7570
      },
      {
        "page": 3,
        "cid": "42320005368",
        "title": "1_纯享版_0930_0211",
        "duration": 9483
      },
      {
        "page": 4,
        "cid": "42320986398",
        "title": "2_纯享版_0930_0451",
        "duration": 7570
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/45/00/42320200045/42320200045-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=000019f97d1e3c984b758664c4dd2667f63h&mid=0&oi=0x200102503029003200000000c0a87eaf&platform=html5&gen=playurlv3&og=ali&uipk=5&deadline=1798289934&nbs=1&os=bcache&upsig=2e3036ec51866456a6b4e8bb2b60636f&uparams=e,trid,mid,oi,platform,gen,og,uipk,deadline,nbs,os&cdnid=3804&bvc=vod&nettype=0&bw=363191&lrs=0&V=v3.1.8.0&f=h_0_0&agrr=1&np=151371867&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289934
  },
  {
    "id": "replay-BV13dav6eEFo",
    "bvid": "BV13dav6eEFo",
    "title": "【お布団巻き】穏やかな時間。-2026.09.28",
    "type": "长档回放",
    "date": "2026-09-28",
    "duration": "14:11:04",
    "tone": "rose",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 4 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/77f55401cddc29c04db997ee42693beacf93f418.jpg",
    "url": "https://www.bilibili.com/video/BV13dav6eEFo",
    "cid": "42259579463",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "42259579463",
        "title": "1_弹幕版_0928_0051",
        "duration": 18002
      },
      {
        "page": 2,
        "cid": "42260563074",
        "title": "2_弹幕版_0928_0551",
        "duration": 7530
      },
      {
        "page": 3,
        "cid": "42259451084",
        "title": "1_纯享版_0928_0051",
        "duration": 18002
      },
      {
        "page": 4,
        "cid": "42260498348",
        "title": "2_纯享版_0928_0551",
        "duration": 7530
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/63/94/42259579463/42259579463-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&platform=html5&trid=00001e0dd7f2cb5c4711b83309ffc8350b6h&deadline=1798289977&uipk=5&og=cos&nbs=1&upsig=041975de87f22fc4c49471c48851a4e2&uparams=e,mid,oi,gen,os,platform,trid,deadline,uipk,og,nbs&cdnid=3801&bvc=vod&nettype=0&bw=492222&lrs=0&V=v3.1.8&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289977
  },
  {
    "id": "replay-BV1BCax6DEHG",
    "bvid": "BV1BCax6DEHG",
    "title": "【お布団巻き】一會會-2026.09.27",
    "type": "长档回放",
    "date": "2026-09-27",
    "duration": "07:14:48",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 10 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/f7a8994b48f70bd0aadacd5fba6bf6e90b74fb0d.jpg",
    "url": "https://www.bilibili.com/video/BV1BCax6DEHG",
    "cid": "42230549330",
    "partCount": 10,
    "parts": [
      {
        "page": 1,
        "cid": "42230549330",
        "title": "1_弹幕版_0927_0031",
        "duration": 1955
      },
      {
        "page": 2,
        "cid": "42230614744",
        "title": "2_弹幕版_0927_0105",
        "duration": 103
      },
      {
        "page": 3,
        "cid": "42230939699",
        "title": "3_弹幕版_0927_0109",
        "duration": 5867
      },
      {
        "page": 4,
        "cid": "42231006417",
        "title": "4_弹幕版_0927_0248",
        "duration": 548
      },
      {
        "page": 5,
        "cid": "42231926246",
        "title": "5_弹幕版_0927_0258",
        "duration": 4571
      },
      {
        "page": 6,
        "cid": "42230222247",
        "title": "1_纯享版_0927_0031",
        "duration": 1955
      },
      {
        "page": 7,
        "cid": "42230614783",
        "title": "2_纯享版_0927_0105",
        "duration": 103
      },
      {
        "page": 8,
        "cid": "42230745875",
        "title": "3_纯享版_0927_0109",
        "duration": 5867
      },
      {
        "page": 9,
        "cid": "42230876824",
        "title": "4_纯享版_0927_0248",
        "duration": 548
      },
      {
        "page": 10,
        "cid": "42231859109",
        "title": "5_纯享版_0927_0258",
        "duration": 4571
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/30/93/42230549330/42230549330-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798289978&nbs=1&trid=0000adb3171ce15f4395a9455b2d50c5641h&os=bcache&og=ali&oi=0x200102503029003200000000c0a87eaf&mid=0&platform=html5&uipk=5&gen=playurlv3&upsig=0c2cfc8b8a95a0a7f232d875761dd561&uparams=e,deadline,nbs,trid,os,og,oi,mid,platform,uipk,gen&cdnid=42416&bvc=vod&nettype=0&bw=454309&lrs=0&V=v3.1.8.0&buvid=&build=0&np=151371867&dl=0&f=h_0_0&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289978
  },
  {
    "id": "replay-BV1qzhS6mEQD",
    "bvid": "BV1qzhS6mEQD",
    "title": "【お布団巻き】つぶやき-2026.09.26",
    "type": "长档回放",
    "date": "2026-09-26",
    "duration": "04:39:06",
    "tone": "rose",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/f7a8994b48f70bd0aadacd5fba6bf6e90b74fb0d.jpg",
    "url": "https://www.bilibili.com/video/BV1qzhS6mEQD",
    "cid": "42204729058",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "42204729058",
        "title": "1_弹幕版_0926_0035",
        "duration": 8373
      },
      {
        "page": 2,
        "cid": "42204201025",
        "title": "1_纯享版_0926_0035",
        "duration": 8373
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/58/90/42204729058/42204729058-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798289978&uipk=5&oi=0x200102503029003200000000c0a87eaf&platform=html5&og=ali&mid=0&trid=00003fed78ddcd1c4c479354c55e6e0e8a6h&nbs=1&gen=playurlv3&os=bcache&upsig=dbeeee99f9091bf291cc42870bff828f&uparams=e,deadline,uipk,oi,platform,og,mid,trid,nbs,gen,os&cdnid=42416&bvc=vod&nettype=0&bw=399500&lrs=0&V=v3.1.8&f=h_0_0&agrr=1&buvid=&build=0&dl=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289978
  },
  {
    "id": "replay-BV1JjhD6pEpx",
    "bvid": "BV1JjhD6pEpx",
    "title": "【录播】【oftmk】20260926-00时34分场-つぶやき",
    "type": "常规回放",
    "date": "2026-09-26",
    "duration": "02:22:29",
    "tone": "rose",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i2.hdslb.com/bfs/archive/654655c63fb77af03aaf22e76974486f53bd206a.jpg",
    "url": "https://www.bilibili.com/video/BV1JjhD6pEpx",
    "cid": "42203742317",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "42203742317",
        "title": "【录播】【oftmk】20260926-00时34分场-つぶやき",
        "duration": 8549
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/17/23/42203742317/42203742317-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=00007aa540aa7c6a4ef899482002f1cdecah&nbs=1&platform=html5&deadline=1798290118&gen=playurlv3&oi=0x200102503029003200000000c0a87eaf&uipk=5&mid=0&os=bcache&og=hw&upsig=e6e295d9be9b68287126c105617535c3&uparams=e,trid,nbs,platform,deadline,gen,oi,uipk,mid,os,og&cdnid=34902&bvc=vod&nettype=0&bw=395024&lrs=0&V=v3.1.8&agrr=0&buvid=&build=0&dl=0&np=151371867&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290118
  },
  {
    "id": "replay-BV1y2ht6YEL4",
    "bvid": "BV1y2ht6YEL4",
    "title": "【录播】【oftmk】20260922-23时12分场-となりに",
    "type": "常规回放",
    "date": "2026-09-23",
    "duration": "03:15:23",
    "tone": "peach",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i1.hdslb.com/bfs/archive/63f5058f0c275937711097cfc2efaec9bb1da7d7.jpg",
    "url": "https://www.bilibili.com/video/BV1y2ht6YEL4",
    "cid": "42128049943",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "42128049943",
        "title": "录制-2136976-20260922-231225-362-となりに",
        "duration": 2866
      },
      {
        "page": 2,
        "cid": "42128051762",
        "title": "录制-2136976-20260923-000004-451-となりに",
        "duration": 8857
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/43/99/42128049943/42128049943-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&os=bcache&og=cos&uipk=5&platform=html5&trid=0000df312cc97e6749898a1b542b76d73f6h&mid=0&oi=0x200102503029003200000000c0a87eaf&deadline=1798290119&nbs=1&gen=playurlv3&upsig=5510329eb9d14ffc51a0c66edcd5900c&uparams=e,os,og,uipk,platform,trid,mid,oi,deadline,nbs,gen&cdnid=42415&bvc=vod&nettype=0&bw=403787&lrs=0&V=v3.1.8&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290119
  },
  {
    "id": "replay-BV1FKhW6LE2o",
    "bvid": "BV1FKhW6LE2o",
    "title": "【お布団巻き】となりに-2026.09.22",
    "type": "长档回放",
    "date": "2026-09-23",
    "duration": "06:30:30",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/f7a8994b48f70bd0aadacd5fba6bf6e90b74fb0d.jpg",
    "url": "https://www.bilibili.com/video/BV1FKhW6LE2o",
    "cid": "42119924544",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "42119924544",
        "title": "1_弹幕版_0922_2310",
        "duration": 11715
      },
      {
        "page": 2,
        "cid": "42119857491",
        "title": "1_纯享版_0922_2310",
        "duration": 11715
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/44/45/42119924544/42119924544-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&platform=html5&mid=0&os=bcache&uipk=5&oi=0x200102503029003200000000c0a87eaf&trid=0000be0f74f57ac34c26b2d3f99e8f6fa61h&deadline=1798289979&gen=playurlv3&og=cos&upsig=1281d14a28363a87ad6a6929fde3ba30&uparams=e,nbs,platform,mid,os,uipk,oi,trid,deadline,gen,og&cdnid=3802&bvc=vod&nettype=0&bw=490203&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289979
  },
  {
    "id": "replay-BV1tBhz6BECx",
    "bvid": "BV1tBhz6BECx",
    "title": "【お布団巻き】..-2026.09.21",
    "type": "长档回放",
    "date": "2026-09-22",
    "duration": "05:04:37",
    "tone": "rose",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/f7a8994b48f70bd0aadacd5fba6bf6e90b74fb0d.jpg",
    "url": "https://www.bilibili.com/video/BV1tBhz6BECx",
    "cid": "42092857502",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "42092857502",
        "title": "1_弹幕版_0921_2222",
        "duration": 9138
      },
      {
        "page": 2,
        "cid": "42092266502",
        "title": "1_纯享版_0921_2222",
        "duration": 9139
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/02/75/42092857502/42092857502-1-192.mp4?e=ig8euxZM2rNcNbRjhwdVhwdlhWTVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&trid=000029b2c376cd6042738c76bb4449dd061h&mid=0&deadline=1798289980&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&og=hw&nbs=1&uipk=5&upsig=efdd63c9010a8b3c19946778a75366d5&uparams=e,platform,trid,mid,deadline,oi,gen,os,og,nbs,uipk&cdnid=3807&bvc=vod&nettype=0&bw=1285978&lrs=0&V=v3.1.8&np=151371867&build=0&dl=0&f=h_0_0&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289980
  },
  {
    "id": "replay-BV1iphz6UEnu",
    "bvid": "BV1iphz6UEnu",
    "title": "【录播】【oftmk】20260921-22时23分场-..",
    "type": "常规回放",
    "date": "2026-09-22",
    "duration": "02:33:52",
    "tone": "butter",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i0.hdslb.com/bfs/archive/c37f22a4c31b18a2dc6e2ac7fd7dbd3c94d704c5.jpg",
    "url": "https://www.bilibili.com/video/BV1iphz6UEnu",
    "cid": "42091414904",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "42091414904",
        "title": "【录播】【oftmk】20260921-22时23分场-..",
        "duration": 9232
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/04/49/42091414904/42091414904-1-192.mp4?e=ig8euxZM2rNcNbRjhWdVhwdlhWT1hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&trid=00009deffbf6bab0480499df4e9df3bf9f0h&mid=0&gen=playurlv3&platform=html5&oi=0x200102503029003200000000c0a87eaf&nbs=1&os=bcache&og=cos&deadline=1798290119&upsig=1ed495a70885ccac2abe4929eec325bc&uparams=e,uipk,trid,mid,gen,platform,oi,nbs,os,og,deadline&cdnid=42415&bvc=vod&nettype=0&bw=1292090&lrs=0&V=v3.1.8.0&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290119
  },
  {
    "id": "replay-BV1Cehh6uEq5",
    "bvid": "BV1Cehh6uEq5",
    "title": "【录播】【oftmk】20260920-22时17分场-眠たい夜。",
    "type": "常规回放",
    "date": "2026-09-21",
    "duration": "03:03:25",
    "tone": "butter",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i1.hdslb.com/bfs/archive/c23ec8bda63e7a8abfb2a85c8d057635da3188bb.jpg",
    "url": "https://www.bilibili.com/video/BV1Cehh6uEq5",
    "cid": "42063891183",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "42063891183",
        "title": "【录播】【oftmk】20260920-22时17分场-眠たい夜。",
        "duration": 11005
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/83/11/42063891183/42063891183-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&platform=html5&deadline=1798290120&trid=0000a489fc45ec4645cd83a5075304b3674h&nbs=1&os=bcache&og=hw&mid=0&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&upsig=295e8fb4e7ec21858d8c3d10815928b4&uparams=e,uipk,platform,deadline,trid,nbs,os,og,mid,oi,gen&cdnid=3808&bvc=vod&nettype=0&bw=394456&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290120
  },
  {
    "id": "replay-BV1jmhh68EdH",
    "bvid": "BV1jmhh68EdH",
    "title": "【お布団巻き】眠たい夜。-2026.09.20",
    "type": "长档回放",
    "date": "2026-09-21",
    "duration": "06:06:50",
    "tone": "rose",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/f7a8994b48f70bd0aadacd5fba6bf6e90b74fb0d.jpg",
    "url": "https://www.bilibili.com/video/BV1jmhh68EdH",
    "cid": "42063495311",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "42063495311",
        "title": "1_弹幕版_0920_2215",
        "duration": 11005
      },
      {
        "page": 2,
        "cid": "42063300143",
        "title": "1_纯享版_0920_2215",
        "duration": 11005
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/11/53/42063495311/42063495311-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798289980&uipk=5&oi=0x200102503029003200000000c0a87eaf&platform=html5&trid=00001a3536c47c1549ab99c6e69a1370fe3h&mid=0&gen=playurlv3&og=cos&nbs=1&os=bcache&upsig=d22ed67ff7a13d3602937fcb12868e52&uparams=e,deadline,uipk,oi,platform,trid,mid,gen,og,nbs,os&cdnid=3805&bvc=vod&nettype=0&bw=482758&lrs=0&V=v3.1.8&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289980
  },
  {
    "id": "replay-BV1Fze46cE8Y",
    "bvid": "BV1Fze46cE8Y",
    "title": "【录播】【oftmk】20260919-00时27分场-眠たい夜。",
    "type": "常规回放",
    "date": "2026-09-19",
    "duration": "02:51:47",
    "tone": "sage",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i2.hdslb.com/bfs/archive/a5f7fb48e7b2a9e45cda9f28a8d958ddc95b564d.jpg",
    "url": "https://www.bilibili.com/video/BV1Fze46cE8Y",
    "cid": "42014672348",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "42014672348",
        "title": "【录播】【oftmk】20260919-00时27分场-眠たい夜。",
        "duration": 10307
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/48/23/42014672348/42014672348-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&platform=html5&trid=00000f00ef3424f34cefbdad759dd60061ch&mid=0&os=bcache&og=cos&uipk=5&oi=0x200102503029003200000000c0a87eaf&deadline=1798290120&gen=playurlv3&upsig=526c211d48ec535b73e079661edfaf15&uparams=e,nbs,platform,trid,mid,os,og,uipk,oi,deadline,gen&cdnid=3801&bvc=vod&nettype=0&bw=587963&lrs=0&V=v3.1.8.0&f=h_0_0&agrr=0&buvid=&np=151371867&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290120
  },
  {
    "id": "replay-BV1QqeD6UEFW",
    "bvid": "BV1QqeD6UEFW",
    "title": "【お布団巻き】眠たい夜。-2026.09.19",
    "type": "长档回放",
    "date": "2026-09-19",
    "duration": "05:43:46",
    "tone": "rose",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/f7a8994b48f70bd0aadacd5fba6bf6e90b74fb0d.jpg",
    "url": "https://www.bilibili.com/video/BV1QqeD6UEFW",
    "cid": "42012445748",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "42012445748",
        "title": "1_弹幕版_0919_0025",
        "duration": 10313
      },
      {
        "page": 2,
        "cid": "42012313585",
        "title": "1_纯享版_0919_0025",
        "duration": 10313
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/48/57/42012445748/42012445748-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&os=bcache&uipk=5&oi=0x200102503029003200000000c0a87eaf&platform=html5&gen=playurlv3&og=ali&trid=0000e5e41189bf9e40188a9659ca15a40dfh&mid=0&deadline=1798289981&upsig=4e7c784fb46c03249a96ec2bad87bdc4&uparams=e,nbs,os,uipk,oi,platform,gen,og,trid,mid,deadline&cdnid=3804&bvc=vod&nettype=0&bw=589094&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289981
  },
  {
    "id": "replay-BV1HKey62EMi",
    "bvid": "BV1HKey62EMi",
    "title": "【录播】【oftmk】20260917-23时23分场-睏睏玩一會",
    "type": "常规回放",
    "date": "2026-09-18",
    "duration": "03:06:13",
    "tone": "sage",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i0.hdslb.com/bfs/archive/4ec9b6cbf4c9818ea6b05444e0a61884d1c595f4.jpg",
    "url": "https://www.bilibili.com/video/BV1HKey62EMi",
    "cid": "41987211840",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41987211840",
        "title": "【录播】【oftmk】20260917-23时23分场-睏睏玩一會",
        "duration": 11173
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/40/18/41987211840/41987211840-1-192.mp4?e=ig8euxZM2rNcNbNV7wdVhwdlhbdMhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&os=bcache&og=hw&nbs=1&uipk=5&oi=0x200102503029003200000000c0a87eaf&platform=html5&trid=0000ef9c7170308d4a31a4fcca13c4cde68h&mid=0&deadline=1798290121&gen=playurlv3&upsig=c70c9c00a797af171f37db5a5521360f&uparams=e,os,og,nbs,uipk,oi,platform,trid,mid,deadline,gen&cdnid=3805&bvc=vod&nettype=0&bw=1638663&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290121
  },
  {
    "id": "replay-BV1qTe668Ekj",
    "bvid": "BV1qTe668Ekj",
    "title": "【お布団巻き】睏睏玩一會-2026.09.17",
    "type": "长档回放",
    "date": "2026-09-18",
    "duration": "06:12:12",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 4 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/f7a8994b48f70bd0aadacd5fba6bf6e90b74fb0d.jpg",
    "url": "https://www.bilibili.com/video/BV1qTe668Ekj",
    "cid": "41983607865",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "41983607865",
        "title": "1_弹幕版_0917_2321",
        "duration": 5461
      },
      {
        "page": 2,
        "cid": "41983807467",
        "title": "2_弹幕版_0918_0052",
        "duration": 5705
      },
      {
        "page": 3,
        "cid": "41983279935",
        "title": "1_纯享版_0917_2321",
        "duration": 5461
      },
      {
        "page": 4,
        "cid": "41983872822",
        "title": "2_纯享版_0918_0052",
        "duration": 5705
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/65/78/41983607865/41983607865-1-192.mp4?e=ig8euxZM2rNcNbN1hwdVhwdlhbRVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&og=hw&deadline=1798289982&nbs=1&platform=html5&trid=00009326384a856c40689723024e7c27853h&mid=0&uipk=5&upsig=a808c93512a32211447fb5acf5e60a36&uparams=e,oi,gen,os,og,deadline,nbs,platform,trid,mid,uipk&cdnid=3801&bvc=vod&nettype=0&bw=1683061&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289982
  },
  {
    "id": "replay-BV133es6rEjt",
    "bvid": "BV133es6rEjt",
    "title": "【お布団巻き】きかせたいのは-2026.09.15",
    "type": "长档回放",
    "date": "2026-09-16",
    "duration": "06:13:40",
    "tone": "peach",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/f7a8994b48f70bd0aadacd5fba6bf6e90b74fb0d.jpg",
    "url": "https://www.bilibili.com/video/BV133es6rEjt",
    "cid": "41927575578",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "41927575578",
        "title": "1_弹幕版_0915_2158",
        "duration": 11210
      },
      {
        "page": 2,
        "cid": "41927181290",
        "title": "1_纯享版_0915_2158",
        "duration": 11210
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/78/55/41927575578/41927575578-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&nbs=1&uipk=5&mid=0&trid=000094985171f3cc49f18a75d8dd98c6fb7h&os=bcache&og=hw&oi=0x200102503029003200000000c0a87eaf&platform=html5&deadline=1798289983&upsig=66e33c0c1939a8c29c36a329868b2aae&uparams=e,gen,nbs,uipk,mid,trid,os,og,oi,platform,deadline&cdnid=3801&bvc=vod&nettype=0&bw=584442&lrs=0&V=v3.1.8.0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289983
  },
  {
    "id": "replay-BV1zReW6pE6M",
    "bvid": "BV1zReW6pE6M",
    "title": "【录播】【oftmk】20260915-21时59分场-きかせたいのは",
    "type": "常规回放",
    "date": "2026-09-16",
    "duration": "03:08:02",
    "tone": "sage",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i1.hdslb.com/bfs/archive/ee3578da105c739e7d43f87617a99a1164491c40.jpg",
    "url": "https://www.bilibili.com/video/BV1zReW6pE6M",
    "cid": "41927116197",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41927116197",
        "title": "【录播】【oftmk】20260915-21时59分场-きかせたいのは",
        "duration": 11282
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/97/61/41927116197/41927116197-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&mid=0&os=bcache&uipk=5&trid=00008a37c380d067432787aefb8f75875c8h&oi=0x200102503029003200000000c0a87eaf&deadline=1798290121&nbs=1&gen=playurlv3&og=cos&upsig=b4c2ea2a0b5612620c2d989e2d0f5263&uparams=e,platform,mid,os,uipk,trid,oi,deadline,nbs,gen,og&cdnid=3804&bvc=vod&nettype=0&bw=576799&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&agrr=0&np=151371867&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290121
  },
  {
    "id": "replay-BV12hY16sEAJ",
    "bvid": "BV12hY16sEAJ",
    "title": "【录播】【oftmk】20260914-15时51分场-_$#__!%~",
    "type": "常规回放",
    "date": "2026-09-14",
    "duration": "02:32:26",
    "tone": "sage",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i0.hdslb.com/bfs/archive/1b7e350ee52efe73eae65e8df65b953177982823.jpg",
    "url": "https://www.bilibili.com/video/BV12hY16sEAJ",
    "cid": "41888319384",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41888319384",
        "title": "【录播】【oftmk】20260914-15时51分场-_$#__!%~",
        "duration": 9146
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/84/93/41888319384/41888319384-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&os=bcache&mid=0&uipk=5&deadline=1798290122&nbs=1&og=hw&platform=html5&trid=0000365722e7d3cb498a888ed800aa6612ah&oi=0x200102503029003200000000c0a87eaf&upsig=e06b65099f1571e2e2da8aa02275c26e&uparams=e,gen,os,mid,uipk,deadline,nbs,og,platform,trid,oi&cdnid=42415&bvc=vod&nettype=0&bw=380888&lrs=0&V=v3.1.8.0&np=151371867&agrr=0&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290122
  },
  {
    "id": "replay-BV1WqY16nEKq",
    "bvid": "BV1WqY16nEKq",
    "title": "【お布団巻き】*$#?/!%~-2026.09.14",
    "type": "长档回放",
    "date": "2026-09-14",
    "duration": "05:04:56",
    "tone": "rose",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 4 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/f7a8994b48f70bd0aadacd5fba6bf6e90b74fb0d.jpg",
    "url": "https://www.bilibili.com/video/BV1WqY16nEKq",
    "cid": "41888057901",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "41888057901",
        "title": "1_弹幕版_0914_1549",
        "duration": 8573
      },
      {
        "page": 2,
        "cid": "41888254957",
        "title": "2_弹幕版_0914_1812",
        "duration": 575
      },
      {
        "page": 3,
        "cid": "41887859663",
        "title": "1_纯享版_0914_1549",
        "duration": 8573
      },
      {
        "page": 4,
        "cid": "41888254955",
        "title": "2_纯享版_0914_1812",
        "duration": 575
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/01/79/41888057901/41888057901-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&uipk=5&gen=playurlv3&og=cos&trid=000041c5f6e9605d4cc59ce7bb82e3412a8h&deadline=1798289983&os=bcache&oi=0x200102503029003200000000c0a87eaf&platform=html5&mid=0&upsig=fd6b53db65a701faa66929977e839b87&uparams=e,nbs,uipk,gen,og,trid,deadline,os,oi,platform,mid&cdnid=3805&bvc=vod&nettype=0&bw=395129&lrs=0&V=v3.1.8.0&f=h_0_0&agrr=1&buvid=&build=0&dl=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289983
  },
  {
    "id": "replay-BV184Yf6vERe",
    "bvid": "BV184Yf6vERe",
    "title": "【录播】【oftmk】20260913-00时50分场-祝你今天也開心。",
    "type": "常规回放",
    "date": "2026-09-13",
    "duration": "03:59:48",
    "tone": "sage",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i2.hdslb.com/bfs/archive/6db9a4e26fc34da8ae162279d1376f7537236184.jpg",
    "url": "https://www.bilibili.com/video/BV184Yf6vERe",
    "cid": "41839427958",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "41839427958",
        "title": "录制-2136976-20260913-005005-696-祝你今天也開心。",
        "duration": 14026
      },
      {
        "page": 2,
        "cid": "41839559580",
        "title": "录制-2136976-20260913-044537-384-祝你今天也開心。",
        "duration": 362
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/58/79/41839427958/41839427958-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&deadline=1798290122&platform=html5&oi=0x200102503029003200000000c0a87eaf&nbs=1&gen=playurlv3&og=cos&trid=0000648b6027faf64f0492555d4c58f4634h&uipk=5&os=bcache&upsig=bb81e2e05c964e11cd5ba62c75de128d&uparams=e,mid,deadline,platform,oi,nbs,gen,og,trid,uipk,os&cdnid=3804&bvc=vod&nettype=0&bw=588776&lrs=0&V=v3.1.8&np=151371867&agrr=0&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290122
  },
  {
    "id": "replay-BV1byYd6xEDW",
    "bvid": "BV1byYd6xEDW",
    "title": "【お布団巻き】祝你今天也開心。-2026.09.13",
    "type": "长档回放",
    "date": "2026-09-13",
    "duration": "08:03:02",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/f7a8994b48f70bd0aadacd5fba6bf6e90b74fb0d.jpg",
    "url": "https://www.bilibili.com/video/BV1byYd6xEDW",
    "cid": "41839757087",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "41839757087",
        "title": "1_弹幕版_0913_0048",
        "duration": 14491
      },
      {
        "page": 2,
        "cid": "41839364818",
        "title": "1_纯享版_0913_0048",
        "duration": 14491
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/87/70/41839757087/41839757087-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&og=cos&platform=html5&mid=0&trid=0000273431a7ccfd422b8ca5c34b6a28186h&nbs=1&uipk=5&os=bcache&deadline=1798289984&upsig=60517e47babb62eb5a5256f3aca284a4&uparams=e,oi,gen,og,platform,mid,trid,nbs,uipk,os,deadline&cdnid=3804&bvc=vod&nettype=0&bw=655586&lrs=0&V=v3.1.8&f=h_0_0&agrr=1&buvid=&np=151371867&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289984
  },
  {
    "id": "replay-BV1BVYS6pEoK",
    "bvid": "BV1BVYS6pEoK",
    "title": "【お布団巻き】說一會會話。-2026.09.12",
    "type": "长档回放",
    "date": "2026-09-12",
    "duration": "06:08:08",
    "tone": "peach",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/5fe27b302d72a8fd94ee582137e396ccbdc65599.jpg",
    "url": "https://www.bilibili.com/video/BV1BVYS6pEoK",
    "cid": "41811248230",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "41811248230",
        "title": "1_09120109",
        "duration": 11044
      },
      {
        "page": 2,
        "cid": "41812166228",
        "title": "录制-2136976-20260912-010916-321-001-原画-說一會會話。-弹幕版",
        "duration": 11044
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/30/82/41811248230/41811248230-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&trid=0000dc95e69643404d4582fa71ec02fb312h&oi=0x200102503029003200000000c0a87eaf&mid=0&uipk=5&og=hw&deadline=1798289985&nbs=1&gen=playurlv3&os=bcache&upsig=4b0db63f2bb66c8a068beae578fa3493&uparams=e,platform,trid,oi,mid,uipk,og,deadline,nbs,gen,os&cdnid=42416&bvc=vod&nettype=0&bw=549633&lrs=0&V=v3.1.8.0&np=151371867&agrr=1&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289985
  },
  {
    "id": "replay-BV1BVYS6pEfW",
    "bvid": "BV1BVYS6pEfW",
    "title": "【录播】【oftmk】20260912-01时11分场-說一會會話。",
    "type": "常规回放",
    "date": "2026-09-12",
    "duration": "03:39:14",
    "tone": "sage",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i0.hdslb.com/bfs/archive/207e3f116707f3db7f106966ea2d95ec02a3771b.jpg",
    "url": "https://www.bilibili.com/video/BV1BVYS6pEfW",
    "cid": "41811051766",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41811051766",
        "title": "【录播】【oftmk】20260912-01时11分场-說一會會話。",
        "duration": 13154
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/66/17/41811051766/41811051766-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&mid=0&nbs=1&platform=html5&os=bcache&og=hw&deadline=1798290123&uipk=5&oi=0x200102503029003200000000c0a87eaf&trid=00009201f32a967b4a14a1edc8d830d62ffh&upsig=f027665be5cb7ae7f33fb7b700e9c150&uparams=e,gen,mid,nbs,platform,os,og,deadline,uipk,oi,trid&cdnid=42415&bvc=vod&nettype=0&bw=594936&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290123
  },
  {
    "id": "replay-BV1tyYH6tEYq",
    "bvid": "BV1tyYH6tEYq",
    "title": "【录播】【oftmk】20260909-01时32分场-...",
    "type": "常规回放",
    "date": "2026-09-09",
    "duration": "02:57:24",
    "tone": "sage",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i1.hdslb.com/bfs/archive/3dcdaef1549de5e524e238174ebb49f67cfd6860.jpg",
    "url": "https://www.bilibili.com/video/BV1tyYH6tEYq",
    "cid": "41709273535",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41709273535",
        "title": "【录播】【oftmk】20260909-01时32分场-...",
        "duration": 10644
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/35/35/41709273535/41709273535-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&oi=0x200102503029003200000000c0a87eaf&mid=0&nbs=1&uipk=5&trid=0000edd139d7a64c47ca8696b4d94cc04e4h&deadline=1798290124&gen=playurlv3&os=bcache&og=cos&upsig=7dab9018a1f18ad1567a0da8e3913251&uparams=e,platform,oi,mid,nbs,uipk,trid,deadline,gen,os,og&cdnid=34902&bvc=vod&nettype=0&bw=393617&lrs=0&V=v3.1.8.0&np=151371867&agrr=0&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290124
  },
  {
    "id": "replay-BV1ScYH6oEMq",
    "bvid": "BV1ScYH6oEMq",
    "title": "【お布団巻き】...-2026.09.09",
    "type": "常规回放",
    "date": "2026-09-09",
    "duration": "02:55:45",
    "tone": "rose",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 3 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/f7a8994b48f70bd0aadacd5fba6bf6e90b74fb0d.jpg",
    "url": "https://www.bilibili.com/video/BV1ScYH6oEMq",
    "cid": "41704950516",
    "partCount": 3,
    "parts": [
      {
        "page": 1,
        "cid": "41704950516",
        "title": "1_纯享版_0909_0130",
        "duration": 1669
      },
      {
        "page": 2,
        "cid": "41706128947",
        "title": "2_纯享版_0909_0158",
        "duration": 6955
      },
      {
        "page": 3,
        "cid": "41706390538",
        "title": "3_纯享版_0909_0355",
        "duration": 1921
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/16/05/41704950516/41704950516-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&trid=000021e6d09da3f04483a7b1556787a5f67h&deadline=1798289987&nbs=1&mid=0&gen=playurlv3&os=bcache&og=cos&uipk=5&oi=0x200102503029003200000000c0a87eaf&upsig=9d0d66f232dbf346ab46604ce092e971&uparams=e,platform,trid,deadline,nbs,mid,gen,os,og,uipk,oi&cdnid=42416&bvc=vod&nettype=0&bw=382383&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&agrr=1&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289987
  },
  {
    "id": "replay-BV1Libg68EW5",
    "bvid": "BV1Libg68EW5",
    "title": "【录播】【oftmk】20260908-01时55分场-夜行列車。",
    "type": "常规回放",
    "date": "2026-09-08",
    "duration": "02:42:09",
    "tone": "peach",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i2.hdslb.com/bfs/archive/e31d0c955983b437268074273a8eecfc78564d9f.jpg",
    "url": "https://www.bilibili.com/video/BV1Libg68EW5",
    "cid": "41681224420",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "41681224420",
        "title": "录制-2136976-20260908-015513-707-夜行列車。",
        "duration": 5690
      },
      {
        "page": 2,
        "cid": "41681291732",
        "title": "录制-2136976-20260908-033020-283-夜行列車。",
        "duration": 4039
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/20/44/41681224420/41681224420-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&trid=00009758f1d60b3a42538e6117280de33cbh&uipk=5&gen=playurlv3&os=bcache&oi=0x200102503029003200000000c0a87eaf&platform=html5&mid=0&deadline=1798290124&og=cos&upsig=907e9299989155a32b51e2ca4f771e39&uparams=e,nbs,trid,uipk,gen,os,oi,platform,mid,deadline,og&cdnid=34902&bvc=vod&nettype=0&bw=383801&lrs=0&V=v3.1.8&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290124
  },
  {
    "id": "replay-BV1iXbu6fEA2",
    "bvid": "BV1iXbu6fEA2",
    "title": "【お布団巻き】夜行列車。-2026.09.08",
    "type": "常规回放",
    "date": "2026-09-08",
    "duration": "03:06:22",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 2 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/f7a8994b48f70bd0aadacd5fba6bf6e90b74fb0d.jpg",
    "url": "https://www.bilibili.com/video/BV1iXbu6fEA2",
    "cid": "41676376605",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "41676376605",
        "title": "1_纯享版_0908_0153",
        "duration": 3577
      },
      {
        "page": 2,
        "cid": "41677685564",
        "title": "2_纯享版_0908_0253",
        "duration": 7605
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/05/66/41676376605/41676376605-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&oi=0x200102503029003200000000c0a87eaf&mid=0&nbs=1&uipk=5&gen=playurlv3&os=bcache&og=hw&deadline=1798289989&trid=00000c4e6808c75640e1a3cd1c1e5bcc6c2h&upsig=eec1d0c40751dfe8d35d76e805f4642e&uparams=e,platform,oi,mid,nbs,uipk,gen,os,og,deadline,trid&cdnid=3806&bvc=vod&nettype=0&bw=381900&lrs=0&V=v3.1.8&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289989
  },
  {
    "id": "replay-BV1Mcb76qE77",
    "bvid": "BV1Mcb76qE77",
    "title": "【录播】【oftmk】20260906-01时53分场-代抽一下",
    "type": "常规回放",
    "date": "2026-09-06",
    "duration": "52:47",
    "tone": "sage",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i0.hdslb.com/bfs/archive/270913c665de5bdc10e39f360654735c68733a69.jpg",
    "url": "https://www.bilibili.com/video/BV1Mcb76qE77",
    "cid": "41620210719",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41620210719",
        "title": "【录播】【oftmk】20260906-01时53分场-代抽一下",
        "duration": 3167
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/19/07/41620210719/41620210719-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&trid=0000a428c6a5625d4200a41c4ca03b9680bh&mid=0&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&uipk=5&deadline=1798290125&platform=html5&os=bcache&og=cos&upsig=e934ef23dc7926039f9ed980ded292ce&uparams=e,nbs,trid,mid,oi,gen,uipk,deadline,platform,os,og&cdnid=34901&bvc=vod&nettype=0&bw=513007&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290125
  },
  {
    "id": "replay-BV1KKb76PEte",
    "bvid": "BV1KKb76PEte",
    "title": "【お布団巻き】代抽一下-2026.09.06",
    "type": "常规回放",
    "date": "2026-09-06",
    "duration": "50:59",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，时长 50:59。",
    "cover": "https://i2.hdslb.com/bfs/archive/f7a8994b48f70bd0aadacd5fba6bf6e90b74fb0d.jpg",
    "url": "https://www.bilibili.com/video/BV1KKb76PEte",
    "cid": "41620144142",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41620144142",
        "title": "109060153",
        "duration": 3059
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/42/41/41620144142/41620144142-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&nbs=1&gen=playurlv3&uipk=5&trid=000023cb32cbf5b74d43b1b1ce2966cc658h&oi=0x200102503029003200000000c0a87eaf&os=bcache&og=hw&platform=html5&deadline=1798289989&upsig=62745b1f0479e5b7a0a1043c736f1f0a&uparams=e,mid,nbs,gen,uipk,trid,oi,os,og,platform,deadline&cdnid=3803&bvc=vod&nettype=0&bw=519481&lrs=0&V=v3.1.8&dl=0&f=h_0_0&agrr=1&buvid=&build=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289989
  },
  {
    "id": "replay-BV1R9tZ6bEzW",
    "bvid": "BV1R9tZ6bEzW",
    "title": "【お布団巻き】1h-2026.09.04",
    "type": "常规回放",
    "date": "2026-09-04",
    "duration": "02:02:50",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，时长 02:02:50。",
    "cover": "https://i2.hdslb.com/bfs/archive/f7a8994b48f70bd0aadacd5fba6bf6e90b74fb0d.jpg",
    "url": "https://www.bilibili.com/video/BV1R9tZ6bEzW",
    "cid": "41560836920",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41560836920",
        "title": "109040014",
        "duration": 7370
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/20/69/41560836920/41560836920-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&deadline=1798289990&nbs=1&uipk=5&platform=html5&trid=000073e774bf95b343ce81367fc92005f39h&mid=0&gen=playurlv3&os=bcache&og=hw&upsig=1aa42cb0e46b41f450f03c248ea28773&uparams=e,oi,deadline,nbs,uipk,platform,trid,mid,gen,os,og&cdnid=3804&bvc=vod&nettype=0&bw=341661&lrs=0&V=v3.1.8&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289990
  },
  {
    "id": "replay-BV1d9tZ6bE5J",
    "bvid": "BV1d9tZ6bE5J",
    "title": "【录播】【oftmk】20260904-00时16分场-1h",
    "type": "常规回放",
    "date": "2026-09-04",
    "duration": "02:02:50",
    "tone": "rose",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i2.hdslb.com/bfs/archive/5b3e3e4aca184ce3d38dcd9827087b04a3a6df82.jpg",
    "url": "https://www.bilibili.com/video/BV1d9tZ6bE5J",
    "cid": "41560836681",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41560836681",
        "title": "【录播】【oftmk】20260904-00时16分场-1h",
        "duration": 7370
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/81/66/41560836681/41560836681-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&platform=html5&mid=0&deadline=1798290125&trid=0000d0eabb64f4aa44a2b63dc49f4701c52h&gen=playurlv3&os=bcache&oi=0x200102503029003200000000c0a87eaf&nbs=1&og=cos&upsig=daaec3f16c86337d04d3b5a5044be8f1&uparams=e,uipk,platform,mid,deadline,trid,gen,os,oi,nbs,og&cdnid=3802&bvc=vod&nettype=0&bw=341675&lrs=0&V=v3.1.8.0&agrr=0&buvid=&build=0&dl=0&np=151371867&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290125
  },
  {
    "id": "replay-BV1SDtS6bEKL",
    "bvid": "BV1SDtS6bEKL",
    "title": "【录播】【oftmk】20260902-22时00分场-丸",
    "type": "常规回放",
    "date": "2026-09-03",
    "duration": "03:29:27",
    "tone": "rose",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i1.hdslb.com/bfs/archive/bbb1433f13a44597b7485117b74e597bd13facbb.jpg",
    "url": "https://www.bilibili.com/video/BV1SDtS6bEKL",
    "cid": "41531409514",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41531409514",
        "title": "【录播】【oftmk】20260902-22时00分场-丸",
        "duration": 12567
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/14/95/41531409514/41531409514-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&og=cos&platform=html5&uipk=5&os=bcache&trid=000092758c11ad154eb4a66a6459507f08dh&deadline=1798290126&mid=0&nbs=1&oi=0x200102503029003200000000c0a87eaf&upsig=b1a02dd7980014b1f741454f41be6c5d&uparams=e,gen,og,platform,uipk,os,trid,deadline,mid,nbs,oi&cdnid=34902&bvc=vod&nettype=0&bw=796201&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&agrr=0&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290126
  },
  {
    "id": "replay-BV14BtD64EEQ",
    "bvid": "BV14BtD64EEQ",
    "title": "【お布団巻き】丸-2026.09.02",
    "type": "常规回放",
    "date": "2026-09-03",
    "duration": "03:28:57",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 4 个分 P。",
    "cover": "https://i2.hdslb.com/bfs/archive/4b4791e3372c15d4753fa46686c2aa66abfc7ffa.jpg",
    "url": "https://www.bilibili.com/video/BV14BtD64EEQ",
    "cid": "41529312541",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "41529312541",
        "title": "录制-2136976-20260902-215919-046-001-原画-丸",
        "duration": 5921
      },
      {
        "page": 2,
        "cid": "41529904207",
        "title": "录制-2136976-20260902-233804-806-001-超清-丸",
        "duration": 1549
      },
      {
        "page": 3,
        "cid": "41530428140",
        "title": "录制-2136976-20260903-000415-818-001-超清-丸",
        "duration": 1163
      },
      {
        "page": 4,
        "cid": "41531146633",
        "title": "录制-2136976-20260903-002337-069-001-超清-丸",
        "duration": 3904
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/41/25/41529312541/41529312541-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=0000fc5f91ea9ffe46e7884482ee62424f1h&mid=0&deadline=1798289991&oi=0x200102503029003200000000c0a87eaf&os=bcache&og=hw&nbs=1&uipk=5&platform=html5&gen=playurlv3&upsig=a63912c521ea9ffc2a38fda48cf1c57e&uparams=e,trid,mid,deadline,oi,os,og,nbs,uipk,platform,gen&cdnid=3805&bvc=vod&nettype=0&bw=747216&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&agrr=1&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289991
  },
  {
    "id": "replay-BV12Kte65Evh",
    "bvid": "BV12Kte65Evh",
    "title": "【直播回放】【お布団巻き】ありがとう 2026年08月31日21点50分",
    "type": "长档回放",
    "date": "2026-09-01",
    "duration": "06:01:10",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/4b4791e3372c15d4753fa46686c2aa66abfc7ffa.jpg",
    "url": "https://www.bilibili.com/video/BV12Kte65Evh",
    "cid": "41471378198",
    "partCount": 3,
    "parts": [
      {
        "page": 1,
        "cid": "41471378198",
        "title": "P1-虚拟日常-08月31日21点50分",
        "duration": 8550
      },
      {
        "page": 2,
        "cid": "41473802882",
        "title": "P2-虚拟日常-09月01日00点13分",
        "duration": 8406
      },
      {
        "page": 3,
        "cid": "41474852572",
        "title": "P3-虚拟日常-09月01日02点34分",
        "duration": 4714
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/98/81/41471378198/41471378198-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&mid=0&nbs=1&deadline=1798289991&gen=playurlv3&og=hw&platform=html5&uipk=5&trid=00003b99d9339fb44ae7908b53e552d577fh&os=bcache&upsig=981d82476d0b6971adea137776006331&uparams=e,oi,mid,nbs,deadline,gen,og,platform,uipk,trid,os&cdnid=3806&bvc=vod&nettype=0&bw=749044&lrs=0&V=v3.1.8.0&np=151371867&agrr=1&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289991
  },
  {
    "id": "replay-BV1JHte6PEuN",
    "bvid": "BV1JHte6PEuN",
    "title": "【录播】【oftmk】20260831-21时47分场-ありがとう",
    "type": "长档回放",
    "date": "2026-09-01",
    "duration": "06:01:58",
    "tone": "sage",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i0.hdslb.com/bfs/archive/679cdc6804c280292fcc1bcba7023fdf92d9c36c.jpg",
    "url": "https://www.bilibili.com/video/BV1JHte6PEuN",
    "cid": "41473016542",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "41473016542",
        "title": "录制-2136976-20260831-214751-999-ありがとう",
        "duration": 9695
      },
      {
        "page": 2,
        "cid": "41474589464",
        "title": "录制-2136976-20260901-003121-824-ありがとう",
        "duration": 7323
      },
      {
        "page": 3,
        "cid": "41474982190",
        "title": "录制-2136976-20260901-023335-723-ありがとう",
        "duration": 3391
      },
      {
        "page": 4,
        "cid": "41474985581",
        "title": "录制-2136976-20260901-033038-955-ありがとう",
        "duration": 1309
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/42/65/41473016542/41473016542-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&oi=0x200102503029003200000000c0a87eaf&platform=html5&trid=0000ff8e4f6c4b4043238493fd378803e85h&nbs=1&gen=playurlv3&os=bcache&deadline=1798290126&uipk=5&og=hw&upsig=29b71bb99ef5462b8e8b121eb421c992&uparams=e,mid,oi,platform,trid,nbs,gen,os,deadline,uipk,og&cdnid=42415&bvc=vod&nettype=0&bw=744253&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&agrr=0&np=151371867&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290126
  },
  {
    "id": "replay-BV1b4tx6ZE4i",
    "bvid": "BV1b4tx6ZE4i",
    "title": "【录播】【oftmk】20260830-23时12分场-ありがとう",
    "type": "常规回放",
    "date": "2026-08-31",
    "duration": "02:56:26",
    "tone": "sage",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i0.hdslb.com/bfs/archive/6e0fd6339380659754a7a6dd0ec47f8196af59b8.jpg",
    "url": "https://www.bilibili.com/video/BV1b4tx6ZE4i",
    "cid": "41449293842",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41449293842",
        "title": "【录播】【oftmk】20260830-23时12分场-ありがとう",
        "duration": 10586
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/42/38/41449293842/41449293842-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&mid=0&deadline=1798290127&uipk=5&trid=000072576d0591cf4d87a9476fcdabb2abeh&gen=playurlv3&og=ali&nbs=1&oi=0x200102503029003200000000c0a87eaf&os=bcache&upsig=fd5c09ce15e5fd34e1840e6a7843bc09&uparams=e,platform,mid,deadline,uipk,trid,gen,og,nbs,oi,os&cdnid=3803&bvc=vod&nettype=0&bw=646413&lrs=0&V=v3.1.8.0&build=0&dl=0&np=151371867&f=h_0_0&agrr=0&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290127
  },
  {
    "id": "replay-BV1qstp6aEj1",
    "bvid": "BV1qstp6aEj1",
    "title": "【直播回放】【お布団巻き】ありがとう 2026年08月30日23点12分",
    "type": "常规回放",
    "date": "2026-08-31",
    "duration": "02:56:27",
    "tone": "peach",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1qstp6aEj1",
    "cid": "41440969954",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41440969954",
        "title": "P1-虚拟Singer-08月30日23点12分",
        "duration": 10587
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/54/99/41440969954/41440969954-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&deadline=1798289995&uipk=5&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&trid=000049dc8740be814e55839cdd2f4bf1072h&platform=html5&nbs=1&os=bcache&og=hw&upsig=b2f82cf0eef89aa3d8e1ccb4b5fecb44&uparams=e,mid,deadline,uipk,oi,gen,trid,platform,nbs,os,og&cdnid=34902&bvc=vod&nettype=0&bw=646367&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289995
  },
  {
    "id": "replay-BV1gT4C6rEZX",
    "bvid": "BV1gT4C6rEZX",
    "title": "【录播】【oftmk】20260829-02时42分场-ひそひそ話そう",
    "type": "常规回放",
    "date": "2026-08-29",
    "duration": "03:05:14",
    "tone": "peach",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i0.hdslb.com/bfs/archive/07ef106391eba0c50185ea90fde71a172dbb415e.jpg",
    "url": "https://www.bilibili.com/video/BV1gT4C6rEZX",
    "cid": "41384283737",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "41384283737",
        "title": "录制-2136976-20260829-024233-254-ひそひそ話そう",
        "duration": 2850
      },
      {
        "page": 2,
        "cid": "41384348919",
        "title": "录制-2136976-20260829-033039-510-ひそひそ話そう",
        "duration": 8264
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/37/37/41384283737/41384283737-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&oi=0x200102503029003200000000c0a87eaf&nbs=1&uipk=5&trid=0000f81a5f32a05141489d330556bfb1704h&gen=playurlv3&deadline=1798290127&platform=html5&os=bcache&og=ali&upsig=2fcaac43393a13fde30632ee50029ead&uparams=e,mid,oi,nbs,uipk,trid,gen,deadline,platform,os,og&cdnid=3804&bvc=vod&nettype=0&bw=363569&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&agrr=0&buvid=&build=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290127
  },
  {
    "id": "replay-BV1da4r61EzK",
    "bvid": "BV1da4r61EzK",
    "title": "【直播回放】【お布団巻き】ひそひそ話そう 2026年08月29日02点42分",
    "type": "常规回放",
    "date": "2026-08-29",
    "duration": "03:05:50",
    "tone": "rose",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1da4r61EzK",
    "cid": "41377858240",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41377858240",
        "title": "P1-唱见电台-08月29日02点42分",
        "duration": 11150
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/40/82/41377858240/41377858240-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&gen=playurlv3&deadline=1798289997&nbs=1&uipk=5&os=bcache&og=hw&oi=0x200102503029003200000000c0a87eaf&trid=0000851ef3c75e064e70a2bcf48f47b0a51h&platform=html5&upsig=c8bc583a4d5c75f5194d66470ae16358&uparams=e,mid,gen,deadline,nbs,uipk,os,og,oi,trid,platform&cdnid=3808&bvc=vod&nettype=0&bw=367069&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&np=151371867&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289997
  },
  {
    "id": "replay-BV1tF4Z6kEA5",
    "bvid": "BV1tF4Z6kEA5",
    "title": "【直播回放】【お布団巻き】zzZ 2026年08月28日00点13分",
    "type": "长档回放",
    "date": "2026-08-28",
    "duration": "05:03:10",
    "tone": "rose",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1tF4Z6kEA5",
    "cid": "41339784950",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "41339784950",
        "title": "P1-其他单机-08月28日00点13分",
        "duration": 11056
      },
      {
        "page": 2,
        "cid": "41341486264",
        "title": "P2-其他单机-08月28日03点19分",
        "duration": 7134
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/50/49/41339784950/41339784950-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&oi=0x200102503029003200000000c0a87eaf&os=bcache&og=cos&uipk=5&platform=html5&trid=00003d16f32649e44de9aac3d582969cb44h&deadline=1798289997&nbs=1&gen=playurlv3&upsig=0f485990ac54d3238492cc6ea6e95f8a&uparams=e,mid,oi,os,og,uipk,platform,trid,deadline,nbs,gen&cdnid=42416&bvc=vod&nettype=0&bw=727867&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289997
  },
  {
    "id": "replay-BV13e4Z6JE7J",
    "bvid": "BV13e4Z6JE7J",
    "title": "【录播】【oftmk】20260828-00时13分场-zzZ",
    "type": "长档回放",
    "date": "2026-08-28",
    "duration": "05:04:06",
    "tone": "peach",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i1.hdslb.com/bfs/archive/6f19df835a7c4c6fd5db356d06178bfcb09488b9.jpg",
    "url": "https://www.bilibili.com/video/BV13e4Z6JE7J",
    "cid": "41339849122",
    "partCount": 5,
    "parts": [
      {
        "page": 1,
        "cid": "41339849122",
        "title": "录制-2136976-20260828-001307-198-zzZ",
        "duration": 11056
      },
      {
        "page": 2,
        "cid": "41340044284",
        "title": "录制-2136976-20260828-031732-590-zzZ",
        "duration": 42
      },
      {
        "page": 3,
        "cid": "41340371876",
        "title": "录制-2136976-20260828-031825-957-zzZ",
        "duration": 699
      },
      {
        "page": 4,
        "cid": "41341684260",
        "title": "录制-2136976-20260828-033025-792-zzZ",
        "duration": 3781
      },
      {
        "page": 5,
        "cid": "41341748311",
        "title": "录制-2136976-20260828-043327-457-zzZ",
        "duration": 2668
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/22/91/41339849122/41339849122-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=0000fd87bebd471944b5a09760fb5705f4eh&oi=0x200102503029003200000000c0a87eaf&deadline=1798290128&gen=playurlv3&og=hw&mid=0&platform=html5&nbs=1&os=bcache&uipk=5&upsig=f43df0cc2eb02a2312998fd91c2b73fe&uparams=e,trid,oi,deadline,gen,og,mid,platform,nbs,os,uipk&cdnid=3803&bvc=vod&nettype=0&bw=727867&lrs=0&V=v3.1.8.0&np=151371867&agrr=0&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290128
  },
  {
    "id": "replay-BV1rk8S6QEmA",
    "bvid": "BV1rk8S6QEmA",
    "title": "【录播】【oftmk】20260826-01时39分场-ここにいなくていいよ",
    "type": "常规回放",
    "date": "2026-08-26",
    "duration": "03:50:31",
    "tone": "butter",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i1.hdslb.com/bfs/archive/c4e80e8fb54477ccc39ee0587af00a872c2e3364.jpg",
    "url": "https://www.bilibili.com/video/BV1rk8S6QEmA",
    "cid": "41269330791",
    "partCount": 3,
    "parts": [
      {
        "page": 1,
        "cid": "41269330791",
        "title": "录制-2136976-20260826-013942-278-ここにいなくていいよ",
        "duration": 6621
      },
      {
        "page": 2,
        "cid": "41269398280",
        "title": "录制-2136976-20260826-033022-550-ここにいなくていいよ",
        "duration": 7047
      },
      {
        "page": 3,
        "cid": "41269528597",
        "title": "录制-2136976-20260826-052922-421-ここにいなくていいよ",
        "duration": 163
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/91/07/41269330791/41269330791-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&mid=0&gen=playurlv3&og=cos&trid=0000b94c606a1c2d4d49b80a7bc39955c3eh&deadline=1798290128&nbs=1&platform=html5&uipk=5&os=bcache&upsig=4186a34f402a3423b8f5b53c91b8290f&uparams=e,oi,mid,gen,og,trid,deadline,nbs,platform,uipk,os&cdnid=3808&bvc=vod&nettype=0&bw=387827&lrs=0&V=v3.1.8.0&agrr=0&buvid=&build=0&dl=0&np=151371867&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290128
  },
  {
    "id": "replay-BV1NZ8D6hESk",
    "bvid": "BV1NZ8D6hESk",
    "title": "【直播回放】【お布団巻き】ここにいなくていいよ 2026年08月26日01点39分",
    "type": "常规回放",
    "date": "2026-08-26",
    "duration": "03:52:27",
    "tone": "peach",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1NZ8D6hESk",
    "cid": "41267103208",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41267103208",
        "title": "P1-唱见电台-08月26日01点39分",
        "duration": 13947
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/08/32/41267103208/41267103208-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&nbs=1&deadline=1798290003&uipk=5&platform=html5&trid=00000830816ff0be4371a356d1b208179eah&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&og=hw&upsig=33b4dec027cb2f0d5f7eae945541097c&uparams=e,mid,nbs,deadline,uipk,platform,trid,oi,gen,os,og&cdnid=3805&bvc=vod&nettype=0&bw=393625&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&agrr=1&buvid=&build=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290003
  },
  {
    "id": "replay-BV1o1hM6aEJK",
    "bvid": "BV1o1hM6aEJK",
    "title": "【录播】【oftmk】20260825-00时48分场-wobushijuan",
    "type": "常规回放",
    "date": "2026-08-25",
    "duration": "02:50:51",
    "tone": "rose",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i2.hdslb.com/bfs/archive/dd416854bf798bf2aa135ca2c403ace3a14170d3.jpg",
    "url": "https://www.bilibili.com/video/BV1o1hM6aEJK",
    "cid": "41238137169",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "41238137169",
        "title": "录制-2136976-20260825-004801-753-wobushijuan",
        "duration": 213
      },
      {
        "page": 2,
        "cid": "41238137278",
        "title": "录制-2136976-20260825-004824-657-wobushijuan",
        "duration": 9700
      },
      {
        "page": 3,
        "cid": "41238728278",
        "title": "录制-2136976-20260825-033022-217-wobushijuan",
        "duration": 229
      },
      {
        "page": 4,
        "cid": "41238790706",
        "title": "录制-2136976-20260825-033410-887-wobushijuan",
        "duration": 109
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/69/71/41238137169/41238137169-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&platform=html5&trid=0000af2a9658faa44b3793efdc15ad8584eh&gen=playurlv3&os=bcache&og=hw&deadline=1798290129&nbs=1&uipk=5&oi=0x200102503029003200000000c0a87eaf&upsig=c046d810c1eb0a768108c8d837bb7645&uparams=e,mid,platform,trid,gen,os,og,deadline,nbs,uipk,oi&cdnid=3804&bvc=vod&nettype=0&bw=92977&lrs=0&V=v3.1.8.0&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290129
  },
  {
    "id": "replay-BV1qphT6bEpG",
    "bvid": "BV1qphT6bEpG",
    "title": "【直播回放】【お布団巻き】wobushijuan 2026年08月25日00点48分",
    "type": "常规回放",
    "date": "2026-08-25",
    "duration": "02:45:46",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1qphT6bEpG",
    "cid": "41232895614",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "41232895614",
        "title": "P1-王者荣耀-08月25日00点48分",
        "duration": 6129
      },
      {
        "page": 2,
        "cid": "41233680896",
        "title": "P2-王者荣耀-08月25日02点30分",
        "duration": 3817
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/14/56/41232895614/41232895614-1-192.mp4?e=ig8euxZM2rNcNbRjnwdVhwdlhWT3hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&deadline=1798290003&uipk=5&gen=playurlv3&os=bcache&og=hw&nbs=1&platform=html5&trid=0000c3990878403449f188adf5b35b8b2c1h&oi=0x200102503029003200000000c0a87eaf&upsig=3b400a923fe9b139ace8f63200faa8e1&uparams=e,mid,deadline,uipk,gen,os,og,nbs,platform,trid,oi&cdnid=3804&bvc=vod&nettype=0&bw=1345297&lrs=0&V=v3.1.8&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290003
  },
  {
    "id": "replay-BV1qi8r69EJU",
    "bvid": "BV1qi8r69EJU",
    "title": "【录播】【oftmk】20260822-00时52分场-眠いzzZ",
    "type": "常规回放",
    "date": "2026-08-22",
    "duration": "03:18:52",
    "tone": "rose",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i1.hdslb.com/bfs/archive/43b7d9b0ee69c9372f33802f0170b7c74b70b0b6.jpg",
    "url": "https://www.bilibili.com/video/BV1qi8r69EJU",
    "cid": "41145339423",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "41145339423",
        "title": "录制-2136976-20260822-005227-046-眠いzzZ",
        "duration": 9458
      },
      {
        "page": 2,
        "cid": "41145532534",
        "title": "录制-2136976-20260822-033026-397-眠いzzZ",
        "duration": 2474
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/23/94/41145339423/41145339423-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290130&platform=html5&gen=playurlv3&og=cos&nbs=1&trid=000075b012df958a4b0aaab21c4e5e6f262h&mid=0&os=bcache&uipk=5&oi=0x200102503029003200000000c0a87eaf&upsig=7b1b154c828477fb296f07855d2f8a99&uparams=e,deadline,platform,gen,og,nbs,trid,mid,os,uipk,oi&cdnid=34902&bvc=vod&nettype=0&bw=399837&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&agrr=0&buvid=&build=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290130
  },
  {
    "id": "replay-BV1Nk8k6zEk4",
    "bvid": "BV1Nk8k6zEk4",
    "title": "【直播回放】【お布団巻き】眠いzzZ 2026年08月22日00点52分",
    "type": "常规回放",
    "date": "2026-08-22",
    "duration": "03:18:53",
    "tone": "peach",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1Nk8k6zEk4",
    "cid": "41142323190",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41142323190",
        "title": "P1-唱见电台-08月22日00点52分",
        "duration": 11933
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/90/31/41142323190/41142323190-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&nbs=1&uipk=5&os=bcache&og=cos&deadline=1798290004&platform=html5&oi=0x200102503029003200000000c0a87eaf&trid=0000cd6c1002f7d74e9e82fe808242e0c10h&gen=playurlv3&upsig=00a8b3ea5fecafed22a119a1f2674f79&uparams=e,mid,nbs,uipk,os,og,deadline,platform,oi,trid,gen&cdnid=3803&bvc=vod&nettype=0&bw=405069&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290004
  },
  {
    "id": "replay-BV1bm8N66Eky",
    "bvid": "BV1bm8N66Eky",
    "title": "【直播回放】【お布団巻き】... 2026年08月20日23点44分",
    "type": "常规回放",
    "date": "2026-08-21",
    "duration": "02:17:01",
    "tone": "peach",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1bm8N66Eky",
    "cid": "41108834666",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41108834666",
        "title": "P1-雀魂麻将-08月20日23点44分",
        "duration": 8221
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/66/46/41108834666/41108834666-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&mid=0&nbs=1&oi=0x200102503029003200000000c0a87eaf&deadline=1798290005&platform=html5&gen=playurlv3&os=bcache&og=ali&trid=00007f4873cf93a44429a46bcf88e0f9618h&upsig=7d3acb7caf9096f3f2d541ab5eeaffa7&uparams=e,uipk,mid,nbs,oi,deadline,platform,gen,os,og,trid&cdnid=3804&bvc=vod&nettype=0&bw=788901&lrs=0&V=v3.1.8.0&f=h_0_0&agrr=1&buvid=&build=0&dl=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290005
  },
  {
    "id": "replay-BV1B5bo6cEFf",
    "bvid": "BV1B5bo6cEFf",
    "title": "【直播回放】【お布団巻き】菜的流口水:3 2026年08月20日01点16分",
    "type": "常规回放",
    "date": "2026-08-20",
    "duration": "02:15:51",
    "tone": "rose",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1B5bo6cEFf",
    "cid": "41077573339",
    "partCount": 4,
    "parts": [
      {
        "page": 1,
        "cid": "41077573339",
        "title": "P1-王者荣耀-08月20日01点16分",
        "duration": 4842
      },
      {
        "page": 2,
        "cid": "41077704550",
        "title": "P2-王者荣耀-08月20日02点42分",
        "duration": 193
      },
      {
        "page": 3,
        "cid": "41077899559",
        "title": "P3-王者荣耀-08月20日02点47分",
        "duration": 863
      },
      {
        "page": 4,
        "cid": "41078294682",
        "title": "P4-王者荣耀-08月20日03点04分",
        "duration": 2253
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/39/33/41077573339/41077573339-1-192.mp4?e=ig8euxZM2rNcNbRahwdVhwdlhWuVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&mid=0&nbs=1&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&og=hw&platform=html5&trid=0000a0d8edfe343546fbb326ac2c69dc1f6h&deadline=1798290005&upsig=64822b238932add2a1d75e362cacfbe1&uparams=e,uipk,mid,nbs,oi,gen,os,og,platform,trid,deadline&cdnid=3802&bvc=vod&nettype=0&bw=1364498&lrs=0&V=v3.1.8&build=0&np=151371867&dl=0&f=h_0_0&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290005
  },
  {
    "id": "replay-BV1ye8L6FEXN",
    "bvid": "BV1ye8L6FEXN",
    "title": "【直播回放】【お布団巻き】あなたにあげたい 2026年08月19日00点44分",
    "type": "常规回放",
    "date": "2026-08-19",
    "duration": "03:39:32",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1ye8L6FEXN",
    "cid": "41043624687",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41043624687",
        "title": "P1-唱见电台-08月19日00点44分",
        "duration": 13172
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/87/46/41043624687/41043624687-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&uipk=5&trid=00006215cc6cd3b640a2b8d0a1ecf21142ah&oi=0x200102503029003200000000c0a87eaf&deadline=1798290006&os=bcache&mid=0&platform=html5&gen=playurlv3&og=cos&upsig=a811361d63a71568acbeab78d3121218&uparams=e,nbs,uipk,trid,oi,deadline,os,mid,platform,gen,og&cdnid=42416&bvc=vod&nettype=0&bw=451650&lrs=0&V=v3.1.8&f=h_0_0&agrr=1&buvid=&build=0&dl=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290006
  },
  {
    "id": "replay-BV13e8G6YE2s",
    "bvid": "BV13e8G6YE2s",
    "title": "【录播】【oftmk】20260819-00时44分场-あなたにあげたい",
    "type": "常规回放",
    "date": "2026-08-19",
    "duration": "03:39:11",
    "tone": "rose",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i1.hdslb.com/bfs/archive/0d98e609848c793c6fdd6024f5d1a8049f985c8f.jpg",
    "url": "https://www.bilibili.com/video/BV13e8G6YE2s",
    "cid": "41043101409",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "41043101409",
        "title": "录制-2136976-20260819-004415-934-あなたにあげたい",
        "duration": 9947
      },
      {
        "page": 2,
        "cid": "41043692277",
        "title": "录制-2136976-20260819-033040-823-あなたにあげたい",
        "duration": 3204
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/09/14/41043101409/41043101409-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&gen=playurlv3&os=bcache&trid=0000ad1cf06c587642c1ba1d7014afa00c6h&deadline=1798290130&uipk=5&oi=0x200102503029003200000000c0a87eaf&mid=0&nbs=1&og=hw&upsig=c13156005f27d62d81ceed50aca96cfc&uparams=e,platform,gen,os,trid,deadline,uipk,oi,mid,nbs,og&cdnid=34902&bvc=vod&nettype=0&bw=435868&lrs=0&V=v3.1.8&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290130
  },
  {
    "id": "replay-BV17sb66JECR",
    "bvid": "BV17sb66JECR",
    "title": "【录播】【oftmk】20260817-21时55分场-我挨打",
    "type": "常规回放",
    "date": "2026-08-18",
    "duration": "03:13:37",
    "tone": "butter",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i2.hdslb.com/bfs/archive/9ae139ae7e84818f97c29c4bd8baa9c912a1d2be.jpg",
    "url": "https://www.bilibili.com/video/BV17sb66JECR",
    "cid": "41009154753",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41009154753",
        "title": "【录播】【oftmk】20260817-21时55分场-我挨打",
        "duration": 11617
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/53/47/41009154753/41009154753-1-192.mp4?e=ig8euxZM2rNcNbNVhwdVhwdlhbdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&uipk=5&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&og=hw&trid=0000fcfee29048f846718dd64448c3b571bh&deadline=1798290131&mid=0&platform=html5&upsig=c65ef658ba765dab365fb0961c7d0602&uparams=e,nbs,uipk,oi,gen,os,og,trid,deadline,mid,platform&cdnid=34901&bvc=vod&nettype=0&bw=1604666&lrs=0&V=v3.1.8.0&agrr=0&buvid=&np=151371867&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290131
  },
  {
    "id": "replay-BV1v1bq6MEJR",
    "bvid": "BV1v1bq6MEJR",
    "title": "【直播回放】【お布団巻き】我挨打 2026年08月17日21点55分",
    "type": "常规回放",
    "date": "2026-08-18",
    "duration": "03:13:23",
    "tone": "rose",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1v1bq6MEJR",
    "cid": "41006072215",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41006072215",
        "title": "P1-无畏契约-08月17日21点55分",
        "duration": 11603
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/15/22/41006072215/41006072215-1-192.mp4?e=ig8euxZM2rNcNbNVhwdVhwdlhbdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&deadline=1798290104&oi=0x200102503029003200000000c0a87eaf&platform=html5&trid=0000d66d5a9e8c764ac09ba55ece8e842fbh&gen=playurlv3&os=bcache&og=hw&nbs=1&uipk=5&upsig=7bdb11b362df0b6faf65e4ddb4414f9f&uparams=e,mid,deadline,oi,platform,trid,gen,os,og,nbs,uipk&cdnid=42416&bvc=vod&nettype=0&bw=1606788&lrs=0&V=v3.1.8&agrr=0&buvid=&build=0&dl=0&np=151371867&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290104
  },
  {
    "id": "replay-BV1fRbi6GE2H",
    "bvid": "BV1fRbi6GE2H",
    "title": "【录播】【oftmk】20260817-16时06分场-あくびをする",
    "type": "常规回放",
    "date": "2026-08-17",
    "duration": "03:17:02",
    "tone": "peach",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i1.hdslb.com/bfs/archive/e06bc4fa1305b0e6297ac29623fb6174f45a8535.jpg",
    "url": "https://www.bilibili.com/video/BV1fRbi6GE2H",
    "cid": "40998931781",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40998931781",
        "title": "【录播】【oftmk】20260817-16时06分场-あくびをする",
        "duration": 11822
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/81/17/40998931781/40998931781-1-192.mp4?e=ig8euxZM2rNcNbR17zdVhwdlhWRahwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=0000755ca2e4e41a448c9311aa0ed8a49b0h&mid=0&uipk=5&deadline=1798290137&nbs=1&platform=html5&gen=playurlv3&og=cos&oi=0x200102503029003200000000c0a87eaf&os=bcache&upsig=235dd55e5e6674f1460969aa60fb303f&uparams=e,trid,mid,uipk,deadline,nbs,platform,gen,og,oi,os&cdnid=3802&bvc=vod&nettype=0&bw=942826&lrs=0&V=v3.1.8&np=151371867&agrr=0&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290137
  },
  {
    "id": "replay-BV1pAbe6gEV3",
    "bvid": "BV1pAbe6gEV3",
    "title": "【直播回放】【お布団巻き】あくびをする 2026年08月17日16点06分",
    "type": "常规回放",
    "date": "2026-08-17",
    "duration": "03:17:10",
    "tone": "rose",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1pAbe6gEV3",
    "cid": "40997093926",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40997093926",
        "title": "P1-虚拟Singer-08月17日16点06分",
        "duration": 11830
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/26/39/40997093926/40997093926-1-192.mp4?e=ig8euxZM2rNcNbR17zdVhwdlhWRahwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&mid=0&deadline=1798290105&nbs=1&uipk=5&og=cos&trid=0000ce535f6035214ecdbb0e1b0c250445ah&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&upsig=231c1d29e804dccf7eb0561241b9e2f7&uparams=e,platform,mid,deadline,nbs,uipk,og,trid,oi,gen,os&cdnid=3801&bvc=vod&nettype=0&bw=942485&lrs=0&V=v3.1.8&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290105
  },
  {
    "id": "replay-BV1X4bm6cEUp",
    "bvid": "BV1X4bm6cEUp",
    "title": "【录播】【oftmk】20260816-02时43分场-睏睏",
    "type": "常规回放",
    "date": "2026-08-16",
    "duration": "02:53:36",
    "tone": "butter",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i2.hdslb.com/bfs/archive/c0210998d5df9d734a7947f2d5c6ec6ca6bb4474.jpg",
    "url": "https://www.bilibili.com/video/BV1X4bm6cEUp",
    "cid": "40949842730",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "40949842730",
        "title": "录制-2136976-20260816-024333-457-睏睏",
        "duration": 2791
      },
      {
        "page": 2,
        "cid": "40949845374",
        "title": "录制-2136976-20260816-033024-193-睏睏",
        "duration": 7625
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/30/27/40949842730/40949842730-1-192.mp4?e=ig8euxZM2rNcNbRM7wdVhwdlhWKMhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=000082c5a399d987468a886cb41a58c6c43h&mid=0&oi=0x200102503029003200000000c0a87eaf&nbs=1&gen=playurlv3&og=cos&platform=html5&uipk=5&deadline=1798290138&os=bcache&upsig=bdebc4250dcf2221868619f079772f6b&uparams=e,trid,mid,oi,nbs,gen,og,platform,uipk,deadline,os&cdnid=34901&bvc=vod&nettype=0&bw=1152837&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290138
  },
  {
    "id": "replay-BV1Rsbm6aE5y",
    "bvid": "BV1Rsbm6aE5y",
    "title": "【直播回放】【お布団巻き】睏睏 2026年08月16日02点43分",
    "type": "常规回放",
    "date": "2026-08-16",
    "duration": "02:53:37",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1Rsbm6aE5y",
    "cid": "40949842317",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40949842317",
        "title": "P1-唱见电台-08月16日02点43分",
        "duration": 10417
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/17/23/40949842317/40949842317-1-192.mp4?e=ig8euxZM2rNcNbRghwdVhwdlhWNVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&os=bcache&og=hw&deadline=1798290105&platform=html5&nbs=1&oi=0x200102503029003200000000c0a87eaf&uipk=5&trid=00000b52771c795e42799523614484dffcdh&mid=0&upsig=bdd944153a173c17920460291975aee5&uparams=e,gen,os,og,deadline,platform,nbs,oi,uipk,trid,mid&cdnid=3805&bvc=vod&nettype=0&bw=962566&lrs=0&V=v3.1.8&np=151371867&agrr=0&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290105
  },
  {
    "id": "replay-BV1DDgM6iEmS",
    "bvid": "BV1DDgM6iEmS",
    "title": "【录播】【oftmk】20260815-01时40分场-睏睏",
    "type": "长档回放",
    "date": "2026-08-15",
    "duration": "05:08:28",
    "tone": "peach",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i1.hdslb.com/bfs/archive/8b0c2ec69adfe65cb72bee2a7fc770ab14c821f7.jpg",
    "url": "https://www.bilibili.com/video/BV1DDgM6iEmS",
    "cid": "40922058001",
    "partCount": 3,
    "parts": [
      {
        "page": 1,
        "cid": "40922058001",
        "title": "录制-2136976-20260815-014005-096-睏睏",
        "duration": 1209
      },
      {
        "page": 2,
        "cid": "40922120327",
        "title": "录制-2136976-20260815-020032-041-睏睏",
        "duration": 5372
      },
      {
        "page": 3,
        "cid": "40930510525",
        "title": "录制-2136976-20260815-033020-431-睏睏",
        "duration": 11927
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/01/80/40922058001/40922058001-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&og=hw&oi=0x200102503029003200000000c0a87eaf&uipk=5&platform=html5&gen=playurlv3&os=bcache&nbs=1&deadline=1798290138&trid=0000532710d6e2ec4a9aaa477f47299249bh&mid=0&upsig=94bee74cd8ee11e3ac8d64b42491c4ef&uparams=e,og,oi,uipk,platform,gen,os,nbs,deadline,trid,mid&cdnid=3807&bvc=vod&nettype=0&bw=347409&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&np=151371867&f=h_0_0&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290138
  },
  {
    "id": "replay-BV1sygu68ECN",
    "bvid": "BV1sygu68ECN",
    "title": "【直播回放】【お布団巻き】睏睏 2026年08月15日01点40分",
    "type": "长档回放",
    "date": "2026-08-15",
    "duration": "05:08:43",
    "tone": "peach",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1sygu68ECN",
    "cid": "40920878969",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40920878969",
        "title": "P1-英雄联盟-08月15日01点40分",
        "duration": 18523
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/69/89/40920878969/40920878969-1-192.mp4?e=ig8euxZM2rNcNbRg7WdVhwdlhWNBhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&trid=0000fa431ede12e340d584edef04a7451bch&oi=0x200102503029003200000000c0a87eaf&nbs=1&os=bcache&og=hw&deadline=1798290106&mid=0&gen=playurlv3&uipk=5&upsig=6c3ae67600313a275cda1e29b77e7cfd&uparams=e,platform,trid,oi,nbs,os,og,deadline,mid,gen,uipk&cdnid=3802&bvc=vod&nettype=0&bw=1001010&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290106
  },
  {
    "id": "replay-BV1Y1gJ6zEef",
    "bvid": "BV1Y1gJ6zEef",
    "title": "【录播】【oftmk】20260813-02时26分场-混亂的電波。",
    "type": "常规回放",
    "date": "2026-08-13",
    "duration": "02:49:27",
    "tone": "sage",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i1.hdslb.com/bfs/archive/7ba973abec192a1573e9650229ad0d4dcf02b1de.jpg",
    "url": "https://www.bilibili.com/video/BV1Y1gJ6zEef",
    "cid": "40856784256",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "40856784256",
        "title": "录制-2136976-20260813-022641-872-混亂的電波。",
        "duration": 2425
      },
      {
        "page": 2,
        "cid": "40856784599",
        "title": "录制-2136976-20260813-030726-537-混亂的電波。",
        "duration": 7742
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/56/42/40856784256/40856784256-1-192.mp4?e=ig8euxZM2rNcNbRghbdVhwdlhWNghwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=00007970c020ce6a4578b13990d2965c5f7h&mid=0&platform=html5&og=hw&deadline=1798290139&uipk=5&nbs=1&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&upsig=f91dc6c6e6cb510c6a3521c58867ea67&uparams=e,trid,mid,platform,og,deadline,uipk,nbs,oi,gen,os&cdnid=3802&bvc=vod&nettype=0&bw=977376&lrs=0&V=v3.1.8&build=0&dl=0&np=151371867&f=h_0_0&agrr=0&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290139
  },
  {
    "id": "replay-BV16tg76VELp",
    "bvid": "BV16tg76VELp",
    "title": "【录播】【oftmk】20260812-01时20分场-工",
    "type": "常规回放",
    "date": "2026-08-13",
    "duration": "03:36:32",
    "tone": "butter",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i0.hdslb.com/bfs/archive/7e1c18ac4257ae600f9f1b16ad05cb0b0ddfd33b.jpg",
    "url": "https://www.bilibili.com/video/BV16tg76VELp",
    "cid": "40856781464",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40856781464",
        "title": "【录播】【oftmk】20260812-01时20分场-工",
        "duration": 12992
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/64/14/40856781464/40856781464-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&nbs=1&uipk=5&platform=html5&mid=0&deadline=1798290139&trid=00008062a0f1a7834c70845e0c3af2218b0h&gen=playurlv3&os=bcache&og=hw&upsig=f563dd0cca8482a456dadbd246bd3016&uparams=e,oi,nbs,uipk,platform,mid,deadline,trid,gen,os,og&cdnid=3808&bvc=vod&nettype=0&bw=392965&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&agrr=0&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290139
  },
  {
    "id": "replay-BV12jg76DEuD",
    "bvid": "BV12jg76DEuD",
    "title": "【直播回放】【お布団巻き】混亂的電波。 2026年08月13日02点26分",
    "type": "常规回放",
    "date": "2026-08-13",
    "duration": "02:49:52",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV12jg76DEuD",
    "cid": "40856455140",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40856455140",
        "title": "P1-唱见电台-08月13日02点26分",
        "duration": 10192
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/40/51/40856455140/40856455140-1-192.mp4?e=ig8euxZM2rNcNbRahzdVhwdlhWuzhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=0000fdb43e88493e4638b6741edda86e7dch&nbs=1&os=bcache&og=cos&mid=0&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&deadline=1798290107&uipk=5&platform=html5&upsig=f2e2e3d334e501eeb60256ada607d8a8&uparams=e,trid,nbs,os,og,mid,oi,gen,deadline,uipk,platform&cdnid=42415&bvc=vod&nettype=0&bw=1385939&lrs=0&V=v3.1.8&np=151371867&agrr=0&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290107
  },
  {
    "id": "replay-BV1gxuk6ZEce",
    "bvid": "BV1gxuk6ZEce",
    "title": "【直播回放】【お布団巻き】工 2026年08月12日01点20分",
    "type": "常规回放",
    "date": "2026-08-12",
    "duration": "03:36:13",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1gxuk6ZEce",
    "cid": "40824868112",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40824868112",
        "title": "P1-唱见电台-08月12日01点20分",
        "duration": 12973
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/12/81/40824868112/40824868112-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&nbs=1&trid=00002bdfe51fe5464ddc9b6c7ae44c3e682h&gen=playurlv3&os=bcache&oi=0x200102503029003200000000c0a87eaf&og=hw&mid=0&deadline=1798290107&uipk=5&upsig=d28c9b275f9098cc72d38e02d689042b&uparams=e,platform,nbs,trid,gen,os,oi,og,mid,deadline,uipk&cdnid=42415&bvc=vod&nettype=0&bw=393063&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&agrr=0&buvid=&build=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290107
  },
  {
    "id": "replay-BV17CuS68EQf",
    "bvid": "BV17CuS68EQf",
    "title": "【直播回放】【お布団巻き】安眠薬 2026年08月10日01点14分",
    "type": "长档回放",
    "date": "2026-08-10",
    "duration": "04:05:32",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV17CuS68EQf",
    "cid": "40762016644",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40762016644",
        "title": "P1-唱见电台-08月10日01点14分",
        "duration": 14732
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/44/66/40762016644/40762016644-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&deadline=1798290108&nbs=1&gen=playurlv3&os=bcache&trid=0000665999eadeb34bbeabd0e7820468d47h&platform=html5&oi=0x200102503029003200000000c0a87eaf&og=hw&uipk=5&upsig=d47a7f88779b284fd9b905e194980c6b&uparams=e,mid,deadline,nbs,gen,os,trid,platform,oi,og,uipk&cdnid=3801&bvc=vod&nettype=0&bw=403317&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&agrr=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290108
  },
  {
    "id": "replay-BV1B6uL6YEgL",
    "bvid": "BV1B6uL6YEgL",
    "title": "【直播回放】【お布団巻き】你好一起gamegame 2026年08月08日22点19分",
    "type": "长档回放",
    "date": "2026-08-09",
    "duration": "04:59:13",
    "tone": "peach",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1B6uL6YEgL",
    "cid": "40730365034",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40730365034",
        "title": "P1-英雄联盟-08月08日22点19分",
        "duration": 17953
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/34/50/40730365034/40730365034-1-192.mp4?e=ig8euxZM2rNcNbRanwdVhwdlhWu3hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&nbs=1&trid=00000894c7bcb5654c63a2672d3f454ee96h&gen=playurlv3&og=ali&uipk=5&deadline=1798290108&platform=html5&mid=0&os=bcache&upsig=5639acf5f59409710eee48138d3499e6&uparams=e,oi,nbs,trid,gen,og,uipk,deadline,platform,mid,os&cdnid=3808&bvc=vod&nettype=0&bw=1426801&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290108
  },
  {
    "id": "replay-BV1XduK6hEva",
    "bvid": "BV1XduK6hEva",
    "title": "【直播回放】【お布団巻き】*$#?/!%~ 2026年08月08日01点28分",
    "type": "长档回放",
    "date": "2026-08-08",
    "duration": "04:19:35",
    "tone": "rose",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1XduK6hEva",
    "cid": "40700284815",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40700284815",
        "title": "P1-英雄联盟-08月08日01点28分",
        "duration": 15575
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/15/48/40700284815/40700284815-1-192.mp4?e=ig8euxZM2rNcNbRzhwdVhwdlhWhVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&os=bcache&uipk=5&deadline=1798290109&nbs=1&platform=html5&gen=playurlv3&og=cos&mid=0&trid=0000d73edaf335424e0089373bc63119918h&upsig=a4e55186b647f2181df5dea64032a242&uparams=e,oi,os,uipk,deadline,nbs,platform,gen,og,mid,trid&cdnid=3806&bvc=vod&nettype=0&bw=1042106&lrs=0&V=v3.1.8&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290109
  },
  {
    "id": "replay-BV1DxMm6uEnE",
    "bvid": "BV1DxMm6uEnE",
    "title": "【直播回放】【お布団巻き】安眠薬。 2026年08月06日02点01分",
    "type": "长档回放",
    "date": "2026-08-06",
    "duration": "04:16:09",
    "tone": "rose",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1DxMm6uEnE",
    "cid": "40636190154",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40636190154",
        "title": "P1-唱见电台-08月06日02点02分",
        "duration": 15369
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/54/01/40636190154/40636190154-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&os=bcache&og=hw&oi=0x200102503029003200000000c0a87eaf&deadline=1798290109&uipk=5&mid=0&platform=html5&trid=0000907365d2bda943a4835d43b1e10c6f8h&nbs=1&upsig=35965391610dc7e57824c426b817b335&uparams=e,gen,os,og,oi,deadline,uipk,mid,platform,trid,nbs&cdnid=3802&bvc=vod&nettype=0&bw=397779&lrs=0&V=v3.1.8.0&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290109
  },
  {
    "id": "replay-BV1izMz6tEHi",
    "bvid": "BV1izMz6tEHi",
    "title": "【直播回放】【お布団巻き】安眠薬。 2026年08月05日01点30分",
    "type": "长档回放",
    "date": "2026-08-05",
    "duration": "04:53:54",
    "tone": "peach",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1izMz6tEHi",
    "cid": "40603945903",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40603945903",
        "title": "P1-唱见电台-08月05日01点31分",
        "duration": 17634
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/03/59/40603945903/40603945903-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&uipk=5&platform=html5&deadline=1798290110&trid=00002a77225e56ca4a43960e730363d78b4h&gen=playurlv3&os=bcache&mid=0&oi=0x200102503029003200000000c0a87eaf&og=cos&upsig=e918a2871376efd7ca7dd95008e56005&uparams=e,nbs,uipk,platform,deadline,trid,gen,os,mid,oi,og&cdnid=3805&bvc=vod&nettype=0&bw=402853&lrs=0&V=v3.1.8&buvid=&build=0&np=151371867&dl=0&f=h_0_0&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290110
  },
  {
    "id": "replay-BV1MX326CEkH",
    "bvid": "BV1MX326CEkH",
    "title": "【直播回放】【お布団巻き】我來抽卡! 2026年08月02日00点20分",
    "type": "常规回放",
    "date": "2026-08-02",
    "duration": "01:18:17",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1MX326CEkH",
    "cid": "40512390234",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40512390234",
        "title": "P1-唱见电台-08月02日00点20分",
        "duration": 4697
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/34/02/40512390234/40512390234-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&os=bcache&og=hw&oi=0x200102503029003200000000c0a87eaf&platform=html5&gen=playurlv3&mid=0&nbs=1&uipk=5&trid=0000cbd051069ec14043a15e10b522b511eh&deadline=1798290110&upsig=3d0eb7922cd30eee0bba886bacbe3524&uparams=e,os,og,oi,platform,gen,mid,nbs,uipk,trid,deadline&cdnid=3802&bvc=vod&nettype=0&bw=509823&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&agrr=0&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290110
  },
  {
    "id": "replay-BV1jhGN66EVV",
    "bvid": "BV1jhGN66EVV",
    "title": "【直播回放】【お布団巻き】もう少しだけでいい、から 2026年08月01日00点43分",
    "type": "常规回放",
    "date": "2026-08-01",
    "duration": "02:23:48",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1jhGN66EVV",
    "cid": "40484276568",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40484276568",
        "title": "P1-唱见电台-08月01日00点43分",
        "duration": 8628
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/68/65/40484276568/40484276568-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&og=cos&trid=0000b187ef73f48544cc92942e1b2c48d3ch&deadline=1798290111&os=bcache&nbs=1&platform=html5&oi=0x200102503029003200000000c0a87eaf&uipk=5&mid=0&upsig=bdcd07ead91670b2468e16f9a10a6e5c&uparams=e,gen,og,trid,deadline,os,nbs,platform,oi,uipk,mid&cdnid=42416&bvc=vod&nettype=0&bw=487546&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290111
  },
  {
    "id": "replay-BV1Bq3x6AEE4",
    "bvid": "BV1Bq3x6AEE4",
    "title": "【直播回放】【お布団巻き】こっそり。 2026年07月30日02点46分",
    "type": "常规回放",
    "date": "2026-07-30",
    "duration": "24:17",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1Bq3x6AEE4",
    "cid": "40427915254",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40427915254",
        "title": "P1-唱见电台-07月30日02点47分",
        "duration": 1457
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/54/52/40427915254/40427915254-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&uipk=5&nbs=1&gen=playurlv3&trid=00001bb8fb8089d244a3998e95ebb615e24h&deadline=1798290112&platform=html5&oi=0x200102503029003200000000c0a87eaf&os=bcache&og=hw&upsig=0a15cd1d94c1f5a1b31efc8a3d779407&uparams=e,mid,uipk,nbs,gen,trid,deadline,platform,oi,os,og&cdnid=34901&bvc=vod&nettype=0&bw=377933&lrs=0&V=v3.1.8.0&np=151371867&buvid=&build=0&dl=0&f=h_0_0&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290112
  },
  {
    "id": "replay-BV1eu3r6qEQE",
    "bvid": "BV1eu3r6qEQE",
    "title": "【直播回放】【お布団巻き】今夜もよい夢を。 2026年07月29日00点23分",
    "type": "长档回放",
    "date": "2026-07-29",
    "duration": "04:39:29",
    "tone": "rose",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1eu3r6qEQE",
    "cid": "40388857775",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40388857775",
        "title": "P1-唱见电台-07月29日00点23分",
        "duration": 16769
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/75/77/40388857775/40388857775-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&mid=0&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&uipk=5&deadline=1798290112&os=bcache&og=hw&platform=html5&trid=0000ed229b65734446cc8779975c317e425h&upsig=e1c542c6dbfc7dff4eeea3fe2b13a8dc&uparams=e,nbs,mid,oi,gen,uipk,deadline,os,og,platform,trid&cdnid=3801&bvc=vod&nettype=0&bw=423519&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290112
  },
  {
    "id": "replay-BV1fAgZ6QE7n",
    "bvid": "BV1fAgZ6QE7n",
    "title": "【直播回放】【お布団巻き】少しだけ。 2026年07月27日03点46分",
    "type": "常规回放",
    "date": "2026-07-27",
    "duration": "02:30:49",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1fAgZ6QE7n",
    "cid": "40328300183",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40328300183",
        "title": "P1-唱见电台-07月27日03点46分",
        "duration": 9049
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/83/01/40328300183/40328300183-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&deadline=1798290112&platform=html5&nbs=1&gen=playurlv3&trid=0000413161ad82494fb48b6b7a8f8f11a78h&oi=0x200102503029003200000000c0a87eaf&os=bcache&og=hw&uipk=5&upsig=704166577e0bfeff12fea3109fb26b73&uparams=e,mid,deadline,platform,nbs,gen,trid,oi,os,og,uipk&cdnid=34901&bvc=vod&nettype=0&bw=438683&lrs=0&V=v3.1.8&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290112
  },
  {
    "id": "replay-BV1eH3V6REE6",
    "bvid": "BV1eH3V6REE6",
    "title": "【直播回放】【お布団巻き】畫畫zzZ 2026年07月26日00点28分",
    "type": "长档回放",
    "date": "2026-07-26",
    "duration": "04:16:30",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1eH3V6REE6",
    "cid": "40299005040",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40299005040",
        "title": "P1-聊天电台-07月26日00点28分",
        "duration": 15390
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/40/50/40299005040/40299005040-1-192.mp4?e=ig8euxZM2rNcNbRznWdVhwdlhWhHhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290113&oi=0x200102503029003200000000c0a87eaf&nbs=1&uipk=5&platform=html5&mid=0&gen=playurlv3&os=bcache&trid=0000f785d316964445b19849f2885f80ad5h&og=hw&upsig=0cc9aaf29f3e6353aa432e23dc1ed246&uparams=e,deadline,oi,nbs,uipk,platform,mid,gen,os,trid,og&cdnid=42416&bvc=vod&nettype=0&bw=1118088&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290113
  },
  {
    "id": "replay-BV1P7gB6rES7",
    "bvid": "BV1P7gB6rES7",
    "title": "【直播回放】【お布団巻き】一起給木給木之梅開二度 2026年07月25日02点07分",
    "type": "常规回放",
    "date": "2026-07-25",
    "duration": "01:08:51",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1P7gB6rES7",
    "cid": "40268008198",
    "partCount": 3,
    "parts": [
      {
        "page": 1,
        "cid": "40268008198",
        "title": "P1-英雄联盟-07月25日02点07分",
        "duration": 1096
      },
      {
        "page": 2,
        "cid": "40268529736",
        "title": "P2-英雄联盟-07月25日02点30分",
        "duration": 1792
      },
      {
        "page": 3,
        "cid": "40268793687",
        "title": "P3-英雄联盟-07月25日03点07分",
        "duration": 1243
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/98/81/40268008198/40268008198-1-192.mp4?e=ig8euxZM2rNcNbRVnwdVhwdlhWd3hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&gen=playurlv3&trid=00003f30204713714b9495555c03ea72572h&deadline=1798290114&oi=0x200102503029003200000000c0a87eaf&nbs=1&os=bcache&og=cos&uipk=5&platform=html5&upsig=08952d6799e7ab6150bbd8ef8d8ac175&uparams=e,mid,gen,trid,deadline,oi,nbs,os,og,uipk,platform&cdnid=3804&bvc=vod&nettype=0&bw=869356&lrs=0&V=v3.1.8&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290114
  },
  {
    "id": "replay-BV1g1gB6pEb9",
    "bvid": "BV1g1gB6pEb9",
    "title": "【直播回放】【お布団巻き】一起給木給木 2026年07月24日22点56分",
    "type": "常规回放",
    "date": "2026-07-25",
    "duration": "01:54:09",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1g1gB6pEb9",
    "cid": "40266105331",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "40266105331",
        "title": "P1-英雄联盟-07月24日22点56分",
        "duration": 5069
      },
      {
        "page": 2,
        "cid": "40266760798",
        "title": "P2-英雄联盟-07月25日00点30分",
        "duration": 1780
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/31/53/40266105331/40266105331-1-192.mp4?e=ig8euxZM2rNcNbRB7zdVhwdlhWUahwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290114&trid=000080d2605cd512427c94bf49a7f74d2f0h&oi=0x200102503029003200000000c0a87eaf&uipk=5&platform=html5&gen=playurlv3&os=bcache&og=ali&nbs=1&mid=0&upsig=b18d086b8c84c77b112d375d57b56f9e&uparams=e,deadline,trid,oi,uipk,platform,gen,os,og,nbs,mid&cdnid=42415&bvc=vod&nettype=0&bw=1260667&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290114
  },
  {
    "id": "replay-BV1D8g868EbV",
    "bvid": "BV1D8g868EbV",
    "title": "【直播回放】【お布団巻き】謝謝你找到我。 2026年07月24日01点13分",
    "type": "常规回放",
    "date": "2026-07-24",
    "duration": "03:52:42",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1D8g868EbV",
    "cid": "40237927898",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40237927898",
        "title": "P1-雀魂麻将-07月24日01点13分",
        "duration": 13962
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/98/78/40237927898/40237927898-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&nbs=1&trid=00004ee629cc99214268835b65ad121287ch&platform=html5&og=hw&deadline=1798290115&uipk=5&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&upsig=54bcf194e0105de95eb6a7788361f18c&uparams=e,mid,nbs,trid,platform,og,deadline,uipk,oi,gen,os&cdnid=34901&bvc=vod&nettype=0&bw=542969&lrs=0&V=v3.1.8.0&np=151371867&agrr=0&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290115
  },
  {
    "id": "replay-BV1G6Ke6vEQ9",
    "bvid": "BV1G6Ke6vEQ9",
    "title": "【直播回放】【お布団巻き】謝謝你找到我。 2026年07月22日01点23分",
    "type": "长档回放",
    "date": "2026-07-22",
    "duration": "04:14:46",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1G6Ke6vEQ9",
    "cid": "40173699652",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "40173699652",
        "title": "P1-唱见电台-07月22日01点23分",
        "duration": 2560
      },
      {
        "page": 2,
        "cid": "40175668731",
        "title": "P2-唱见电台-07月22日02点08分",
        "duration": 12726
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/52/96/40173699652/40173699652-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&og=ali&mid=0&nbs=1&uipk=5&deadline=1798290115&gen=playurlv3&os=bcache&oi=0x200102503029003200000000c0a87eaf&trid=00006f3c057800f74da2b5bd8044abc71d8h&upsig=62aa2fe9c38929a5ac138facf07f4112&uparams=e,platform,og,mid,nbs,uipk,deadline,gen,os,oi,trid&cdnid=3806&bvc=vod&nettype=0&bw=403305&lrs=0&V=v3.1.8&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290115
  },
  {
    "id": "replay-BV1TqKx6vEKm",
    "bvid": "BV1TqKx6vEKm",
    "title": "【直播回放】【お布団巻き】謝謝你找到我。 2026年07月21日00点12分",
    "type": "长档回放",
    "date": "2026-07-21",
    "duration": "04:57:36",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1TqKx6vEKm",
    "cid": "40144276121",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40144276121",
        "title": "P1-虚拟Singer-07月21日00点12分",
        "duration": 17856
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/21/61/40144276121/40144276121-1-192.mp4?e=ig8euxZM2rNcNbRghzdVhwdlhWNzhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&og=hw&trid=000085d47aa3cd1846799860d3abfead070h&deadline=1798290116&nbs=1&uipk=5&platform=html5&os=bcache&upsig=664c6dad0d616c632007f3c0ebc49efc&uparams=e,mid,oi,gen,og,trid,deadline,nbs,uipk,platform,os&cdnid=34902&bvc=vod&nettype=0&bw=986778&lrs=0&V=v3.1.8&agrr=0&buvid=&build=0&dl=0&np=151371867&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290116
  },
  {
    "id": "replay-BV1pbNa63EPF",
    "bvid": "BV1pbNa63EPF",
    "title": "【直播回放】【お布団巻き】見つけてくれてありがとう。 2026年07月15日01点01分",
    "type": "常规回放",
    "date": "2026-07-15",
    "duration": "02:59:36",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1pbNa63EPF",
    "cid": "39953239003",
    "partCount": 3,
    "parts": [
      {
        "page": 1,
        "cid": "39953239003",
        "title": "P1-唱见电台-07月15日01点02分",
        "duration": 1331
      },
      {
        "page": 2,
        "cid": "39954287865",
        "title": "P2-唱见电台-07月15日01点27分",
        "duration": 4858
      },
      {
        "page": 3,
        "cid": "39955071209",
        "title": "P3-唱见电台-07月15日02点49分",
        "duration": 4587
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/03/90/39953239003/39953239003-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&oi=0x200102503029003200000000c0a87eaf&platform=html5&deadline=1798290056&os=bcache&nbs=1&uipk=5&trid=00009f2225770d32452da46f3eb38079b03h&gen=playurlv3&og=hw&upsig=192094c7d0e15ecfe47f782acaf9e192&uparams=e,mid,oi,platform,deadline,os,nbs,uipk,trid,gen,og&cdnid=3802&bvc=vod&nettype=0&bw=435803&lrs=0&V=v3.1.8&np=151371867&dl=0&f=h_0_0&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290056
  },
  {
    "id": "replay-BV1R7Tr64E32",
    "bvid": "BV1R7Tr64E32",
    "title": "【直播回放】【お布団巻き】謝謝你找到我。 2026年07月02日00点24分",
    "type": "长档回放",
    "date": "2026-07-02",
    "duration": "05:10:01",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "稿件直播源 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/e99dee7e81d49efb266a0cebcbb1bcf8c0cff997.jpg",
    "url": "https://www.bilibili.com/video/BV1R7Tr64E32",
    "cid": "39574439916",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "39574439916",
        "title": "P1-唱见电台-07月02日00点24分",
        "duration": 18601
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/16/99/39574439916/39574439916-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&platform=html5&og=cos&trid=000054e5a990eb104f079f831e9bb4ddc22h&mid=0&oi=0x200102503029003200000000c0a87eaf&uipk=5&gen=playurlv3&os=bcache&deadline=1798290043&upsig=22dd7f8f04747f45e09ca43012e8cb1e&uparams=e,nbs,platform,og,trid,mid,oi,uipk,gen,os,deadline&cdnid=34902&bvc=vod&nettype=0&bw=383667&lrs=0&V=v3.1.8&buvid=&build=0&np=151371867&dl=0&f=h_0_0&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290043
  },
  {
    "id": "replay-BV1DFKR6pE4t",
    "bvid": "BV1DFKR6pE4t",
    "title": "【直播回放】【お布団巻き】謝謝你找到我。 2026年06月29日23点场",
    "type": "长档回放",
    "date": "2026-06-30",
    "duration": "06:07:41",
    "tone": "sage",
    "author": "押入れ住み",
    "summary": "直播分区: 虚拟主播·虚拟Singer 开播时间: 2026-06-29 23:23:19",
    "cover": "https://i1.hdslb.com/bfs/archive/737dbf1f516335bd859f90190b9896266a428fb1.png",
    "url": "https://www.bilibili.com/video/BV1DFKR6pE4t",
    "cid": "39517553468",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "39517553468",
        "title": "【直播回放】【お布団巻き】謝謝你找到我。 2026年06月29日23点场",
        "duration": 22061
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/68/34/39517553468/39517553468-1-192.mp4?e=ig8euxZM2rNcNbRghWdVhwdlhWN1hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&oi=0x200102503029003200000000c0a87eaf&trid=0000d1c6017c048a4600bfdc9b4643eaf2ah&nbs=1&gen=playurlv3&os=bcache&deadline=1798290052&uipk=5&mid=0&og=ali&upsig=c8faf46d00c3d383be28221caeb2f938&uparams=e,platform,oi,trid,nbs,gen,os,deadline,uipk,mid,og&cdnid=34901&bvc=vod&nettype=0&bw=968361&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290052
  },
  {
    "id": "replay-BV1wD9kBoEQp",
    "bvid": "BV1wD9kBoEQp",
    "title": "【直播回放】【お布団巻き】空に花泳ぐ 25年05月15日01点",
    "type": "长档回放",
    "date": "2026-04-28",
    "duration": "04:29:59",
    "tone": "peach",
    "author": "直播留档员",
    "summary": "お布団巻き 压制弹幕版本会放分p 直播录像_卷宝同意了！ お布団巻き",
    "cover": "https://i0.hdslb.com/bfs/archive/718b3e449636eb08cdc586f01c3e12d221e45b42.jpg",
    "url": "https://www.bilibili.com/video/BV1wD9kBoEQp",
    "cid": "37913624883",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "37913624883",
        "title": "【直播回放】【お布団巻き】空に花泳ぐ 25年05月15日01点",
        "duration": 16199
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/83/48/37913624883/37913624883-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&uipk=5&deadline=1798290055&og=hw&nbs=1&platform=html5&trid=00009a096e1619dc49eaa457a3c10b426e4h&mid=0&gen=playurlv3&os=bcache&upsig=eb5084d7dbd86850316a2c3a878efed1&uparams=e,oi,uipk,deadline,og,nbs,platform,trid,mid,gen,os&cdnid=3804&bvc=vod&nettype=0&bw=669964&lrs=0&V=v3.1.8.0&f=h_0_0&agrr=1&buvid=&build=0&dl=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290055
  },
  {
    "id": "replay-BV1aYQXBwE9K",
    "bvid": "BV1aYQXBwE9K",
    "title": "【直播回放】【お布団巻き】安眠藥。 2026年03月22日23点场",
    "type": "长档回放",
    "date": "2026-03-23",
    "duration": "05:15:29",
    "tone": "butter",
    "author": "押入れ住み",
    "summary": "直播分区: 虚拟主播·虚拟Singer 开播时间: 2026-03-22 23:32:59",
    "cover": "https://i1.hdslb.com/bfs/archive/20e49b84b99323fe1e401bfe36adb37e1342d148.png",
    "url": "https://www.bilibili.com/video/BV1aYQXBwE9K",
    "cid": "36898865391",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "36898865391",
        "title": "【直播回放】【お布団巻き】安眠藥。 2026年03月22日23点场",
        "duration": 18929
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/91/53/36898865391/36898865391-1-192.mp4?e=ig8euxZM2rNcNbRzhbdVhwdlhWhghwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=0000af1ec5aaf17f4fda81ecb566759852fh&deadline=1798290013&nbs=1&os=bcache&mid=0&platform=html5&oi=0x200102503029003200000000c0a87eaf&uipk=5&gen=playurlv3&og=cos&upsig=6426a054d67e831506806a1239ba7712&uparams=e,trid,deadline,nbs,os,mid,platform,oi,uipk,gen,og&cdnid=3804&bvc=vod&nettype=0&bw=1060493&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290013
  },
  {
    "id": "replay-BV1xdfiBoENi",
    "bvid": "BV1xdfiBoENi",
    "title": "【录播】【oftmk】20260222-23时38分场-hrin",
    "type": "常规回放",
    "date": "2026-02-23",
    "duration": "03:24:50",
    "tone": "rose",
    "author": "゚゚゚",
    "summary": "live.bilibili.com/2136976",
    "cover": "https://i0.hdslb.com/bfs/archive/836d6e719d6e8b974527e500097bc9a9d3a5cfad.jpg",
    "url": "https://www.bilibili.com/video/BV1xdfiBoENi",
    "cid": "36232102085",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "36232102085",
        "title": "【录播】【oftmk】20260222-23时38分场-hrin",
        "duration": 12290
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/85/20/36232102085/36232102085-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&os=bcache&og=cos&nbs=1&uipk=5&trid=00008d8f3229430a47c0bf4805d78da94d9h&platform=html5&oi=0x200102503029003200000000c0a87eaf&mid=0&deadline=1798291246&gen=playurlv3&upsig=140f7df6a56c25a89a23b363cc44ecb7&uparams=e,os,og,nbs,uipk,trid,platform,oi,mid,deadline,gen&cdnid=3805&bvc=vod&nettype=0&bw=239637&lrs=0&V=v3.1.8&np=151371867&build=0&dl=0&f=h_0_0&agrr=0&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798291246
  },
  {
    "id": "replay-BV12mk7BaEgU",
    "bvid": "BV12mk7BaEgU",
    "title": "【直播回放】【お布団巻き】バイ・マイ・サイ",
    "type": "常规回放",
    "date": "2026-01-20",
    "duration": "01:59:55",
    "tone": "peach",
    "author": "直播留档员",
    "summary": "深夜歌回留档，标题曲《バイ・マイ・サイ》。由「直播留档员」保存，直播源为布团卷的直播间。",
    "cover": "https://i1.hdslb.com/bfs/archive/ffcc6e1ced84dc6d938fa37286da85caed232815.jpg",
    "url": "https://www.bilibili.com/video/BV12mk7BaEgU",
    "cid": "35503738706",
    "partCount": 5,
    "parts": [
      {
        "page": 1,
        "cid": "35503738706",
        "title": "P1-唱见电台-01月20日02点59分",
        "duration": 884
      },
      {
        "page": 2,
        "cid": "35492922414",
        "title": "P2-唱见电台-01月20日03点13分",
        "duration": 480
      },
      {
        "page": 3,
        "cid": "35493119697",
        "title": "P3-唱见电台-01月20日03点21分",
        "duration": 2663
      },
      {
        "page": 4,
        "cid": "35493249156",
        "title": "P4-唱见电台-01月20日04点26分",
        "duration": 314
      },
      {
        "page": 5,
        "cid": "35493382531",
        "title": "P5-唱见电台-01月20日04点32分",
        "duration": 2854
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/06/87/35503738706/35503738706-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&os=bcache&uipk=5&deadline=1798289936&gen=playurlv3&og=cos&platform=html5&mid=0&nbs=1&trid=000050eb8dc252ab47269c5cafb1ecc3ad7h&upsig=475192cdfeba0a2d907dbea65cd46e05&uparams=e,oi,os,uipk,deadline,gen,og,platform,mid,nbs,trid&cdnid=3806&bvc=vod&nettype=0&bw=392121&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289936,
    "originalTitle": "【直播回放】【お布団巻き】バイ・マイ・サイ 2026年01月20日02点56分"
  },
  {
    "id": "replay-BV1gwB4BnEsa",
    "bvid": "BV1gwB4BnEsa",
    "title": "【直播回放】【お布団巻き】くりかえす",
    "type": "常规回放",
    "date": "2025-12-23",
    "duration": "02:27:59",
    "tone": "butter",
    "author": "直播留档员",
    "summary": "2025 年 12 月 22 日深夜的歌回留档，标题曲《くりかえす》。12 月 23 日凌晨投稿，由「直播留档员」保存。",
    "cover": "https://i1.hdslb.com/bfs/archive/cf54eeb4062902b0130439211e6d9f7e894ff973.jpg",
    "url": "https://www.bilibili.com/video/BV1gwB4BnEsa",
    "cid": "34911555409",
    "partCount": 11,
    "parts": [
      {
        "page": 1,
        "cid": "34911555409",
        "title": "P1-唱见电台-12月22日21点46分",
        "duration": 512
      },
      {
        "page": 2,
        "cid": "34911815737",
        "title": "P2-唱见电台-12月22日21点55分",
        "duration": 550
      },
      {
        "page": 3,
        "cid": "34912010783",
        "title": "P3-唱见电台-12月22日22点04分",
        "duration": 436
      },
      {
        "page": 4,
        "cid": "34912666066",
        "title": "P4-唱见电台-12月22日22点20分",
        "duration": 1280
      },
      {
        "page": 5,
        "cid": "34913322833",
        "title": "P5-唱见电台-12月22日22点42分",
        "duration": 2232
      },
      {
        "page": 6,
        "cid": "34913518411",
        "title": "P6-唱见电台-12月22日23点25分",
        "duration": 290
      },
      {
        "page": 7,
        "cid": "34913848520",
        "title": "P7-唱见电台-12月22日23点32分",
        "duration": 1222
      },
      {
        "page": 8,
        "cid": "34914174929",
        "title": "P8-唱见电台-12月23日00点03分",
        "duration": 650
      },
      {
        "page": 9,
        "cid": "34914305948",
        "title": "P9-唱见电台-12月23日00点14分",
        "duration": 550
      },
      {
        "page": 10,
        "cid": "34914501012",
        "title": "P10-唱见电台-12月23日00点27分",
        "duration": 610
      },
      {
        "page": 11,
        "cid": "34914569587",
        "title": "P11-唱见电台-12月23日00点37分",
        "duration": 547
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/09/54/34911555409/34911555409-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&platform=html5&trid=000087fbf75cc8544229a514429adca5563h&gen=playurlv3&deadline=1798289935&uipk=5&mid=0&oi=0x200102503029003200000000c0a87eaf&os=bcache&og=hw&upsig=0df1c19d5266da25bfdb4f769ca3ed2e&uparams=e,nbs,platform,trid,gen,deadline,uipk,mid,oi,os,og&cdnid=3806&bvc=vod&nettype=0&bw=381755&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289935,
    "originalTitle": "【直播回放】【お布団巻き】くりかえす 2025年12月22日21点42分"
  },
  {
    "id": "replay-BV1bnqQBnEqH",
    "bvid": "BV1bnqQBnEqH",
    "title": "【直播回放】【お布団巻き】... 2025年12月18日20点53分",
    "type": "常规回放",
    "date": "2025-12-18",
    "duration": "01:26:46",
    "tone": "sage",
    "author": "直播留档员",
    "summary": "来自「直播留档员」的直播留档，共 7 个分 P。",
    "cover": "https://i1.hdslb.com/bfs/archive/cf54eeb4062902b0130439211e6d9f7e894ff973.jpg",
    "url": "https://www.bilibili.com/video/BV1bnqQBnEqH",
    "cid": "34823471698",
    "partCount": 7,
    "parts": [
      {
        "page": 1,
        "cid": "34823471698",
        "title": "P1-唱见电台-12月18日20点53分",
        "duration": 580
      },
      {
        "page": 2,
        "cid": "34823671293",
        "title": "P2-唱见电台-12月18日21点05分",
        "duration": 540
      },
      {
        "page": 3,
        "cid": "34823932454",
        "title": "P3-唱见电台-12月18日21点14分",
        "duration": 730
      },
      {
        "page": 4,
        "cid": "34824196083",
        "title": "P4-唱见电台-12月18日21点29分",
        "duration": 728
      },
      {
        "page": 5,
        "cid": "34824390415",
        "title": "P5-唱见电台-12月18日21点41分",
        "duration": 478
      },
      {
        "page": 6,
        "cid": "34824848020",
        "title": "P6-唱见电台-12月18日21点52分",
        "duration": 1230
      },
      {
        "page": 7,
        "cid": "34825111822",
        "title": "P7-唱见电台-12月18日22点13分",
        "duration": 920
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/98/16/34823471698/34823471698-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798289936&uipk=5&gen=playurlv3&os=bcache&trid=000021a4b1621abe413a84eb993eb173273h&nbs=1&oi=0x200102503029003200000000c0a87eaf&platform=html5&og=cos&mid=0&upsig=bdea3bbbec3ce771c844c967a8e0f4bb&uparams=e,deadline,uipk,gen,os,trid,nbs,oi,platform,og,mid&cdnid=34902&bvc=vod&nettype=0&bw=325555&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289936
  },
  {
    "id": "replay-BV1J4muBkEPV",
    "bvid": "BV1J4muBkEPV",
    "title": "【お布団巻き】2025年12月9日20点场直播回放",
    "type": "常规回放",
    "date": "2025-12-11",
    "duration": "02:45:38",
    "tone": "butter",
    "author": "ぜろいち_",
    "summary": "来自「ぜろいち_」的直播留档，时长 02:45:38。",
    "cover": "https://i2.hdslb.com/bfs/archive/5915c67beca6a1cd675fcb41fa32f64367f9a354.jpg",
    "url": "https://www.bilibili.com/video/BV1J4muBkEPV",
    "cid": "34667564481",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "34667564481",
        "title": "【お布団巻き】2025年12月9日20点场直播回放",
        "duration": 9938
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/81/44/34667564481/34667564481-1-192.mp4?e=ig8euxZM2rNcNbhBhwdVhwdlhzUVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&platform=html5&trid=00005a7a3c34d53847a4a2b1adc2e47afc2h&deadline=1798290046&gen=playurlv3&og=cos&oi=0x200102503029003200000000c0a87eaf&uipk=5&mid=0&os=bcache&upsig=7450050d0c668c330edae06d3a2b2e83&uparams=e,nbs,platform,trid,deadline,gen,og,oi,uipk,mid,os&cdnid=34902&bvc=vod&nettype=0&bw=2805720&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290046
  },
  {
    "id": "replay-BV11yUaBpE77",
    "bvid": "BV11yUaBpE77",
    "title": "【お布団巻き】2025年11月26日1点场直播回放",
    "type": "常规回放",
    "date": "2025-11-26",
    "duration": "01:42:04",
    "tone": "rose",
    "author": "ぜろいち_",
    "summary": "来自「ぜろいち_」的直播留档，时长 01:42:04。",
    "cover": "https://i2.hdslb.com/bfs/archive/8cc784ce69d693681bcd5949a95c0ee42e521d0c.jpg",
    "url": "https://www.bilibili.com/video/BV11yUaBpE77",
    "cid": "34283195371",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "34283195371",
        "title": "【お布団巻き】2025年11月26日1点场直播回放",
        "duration": 6124
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/71/53/34283195371/34283195371-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&platform=html5&deadline=1798290055&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&og=ali&nbs=1&trid=0000b4df680ee1b4495782ed56d9187bb5fh&mid=0&upsig=137f5ec7f8d43978469b387a10600982&uparams=e,uipk,platform,deadline,oi,gen,os,og,nbs,trid,mid&cdnid=3803&bvc=vod&nettype=0&bw=359566&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290055
  },
  {
    "id": "replay-BV1SwUwBzEur",
    "bvid": "BV1SwUwBzEur",
    "title": "【お布団巻き】2025年11月20日12点场直播回放",
    "type": "常规回放",
    "date": "2025-11-23",
    "duration": "03:05:03",
    "tone": "peach",
    "author": "ぜろいち_",
    "summary": "来自「ぜろいち_」的直播留档，时长 03:05:03。",
    "cover": "https://i2.hdslb.com/bfs/archive/e78eb8f757bd599dd7384b9d725f83ca2e178266.jpg",
    "url": "https://www.bilibili.com/video/BV1SwUwBzEur",
    "cid": "34197146551",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "34197146551",
        "title": "【お布団巻き】2025年11月20日12点场直播回放",
        "duration": 11103
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/51/65/34197146551/34197146551-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&nbs=1&uipk=5&platform=html5&mid=0&deadline=1798290043&gen=playurlv3&os=bcache&og=cos&trid=0000002b12828a3b40408f6e603b2555212h&upsig=86c70606ad2f563ef48e7f89e651fcf3&uparams=e,oi,nbs,uipk,platform,mid,deadline,gen,os,og,trid&cdnid=3804&bvc=vod&nettype=0&bw=344540&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290043
  },
  {
    "id": "replay-BV13EVxzVEXt",
    "bvid": "BV13EVxzVEXt",
    "title": "【お布団巻き】2025年5月6日23点场直播回放丨ぼくの名を呼んでくれたら",
    "type": "常规回放",
    "date": "2025-05-07",
    "duration": "03:48:10",
    "tone": "rose",
    "author": "北辰寂寒",
    "summary": "来自「北辰寂寒」的直播留档，时长 03:48:10。",
    "cover": "https://i0.hdslb.com/bfs/archive/30231db1ab384e74fa792cce893e6a354027c203.jpg",
    "url": "https://www.bilibili.com/video/BV13EVxzVEXt",
    "cid": "29829038082",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "29829038082",
        "title": "录制-2136976-20250506-235733-861-ぼくの名を呼んでくれたら",
        "duration": 13690
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/82/80/29829038082/29829038082-1-192.mp4?e=ig8euxZM2rNcNbR17zdVhwdlhWRahwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290029&nbs=1&platform=html5&mid=0&gen=playurlv3&uipk=5&oi=0x200102503029003200000000c0a87eaf&trid=00005834abdb46394302b5ea158e6c600adh&os=bcache&og=ali&upsig=a2bd8dc4a1b44f19aaf1540dc972bef6&uparams=e,deadline,nbs,platform,mid,gen,uipk,oi,trid,os,og&cdnid=3808&bvc=vod&nettype=0&bw=942197&lrs=0&V=v3.1.8.0&agrr=1&buvid=&np=151371867&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290029
  },
  {
    "id": "replay-BV1iyVczEEf5",
    "bvid": "BV1iyVczEEf5",
    "title": "【お布団巻き】2025年5月3日22点场直播回放丨それでも上手く眠ってくれない",
    "type": "长档回放",
    "date": "2025-05-04",
    "duration": "06:16:05",
    "tone": "rose",
    "author": "北辰寂寒",
    "summary": "来自「北辰寂寒」的直播留档，时长 06:16:05。",
    "cover": "https://i2.hdslb.com/bfs/archive/45948dfaab7073714860fd0bfce8f9cc7ae5822d.jpg",
    "url": "https://www.bilibili.com/video/BV1iyVczEEf5",
    "cid": "29778968656",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "29778968656",
        "title": "录制-2136976-20250503-222611-202-それでも上手く眠ってくれない",
        "duration": 22565
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/56/86/29778968656/29778968656-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=00000f43a83700d540ca80198b27512aefdh&oi=0x200102503029003200000000c0a87eaf&uipk=5&platform=html5&deadline=1798290024&mid=0&nbs=1&gen=playurlv3&os=bcache&og=cos&upsig=9ee74151aab49281f86a4da5165ad022&uparams=e,trid,oi,uipk,platform,deadline,mid,nbs,gen,os,og&cdnid=3807&bvc=vod&nettype=0&bw=322289&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&agrr=1&np=151371867&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290024
  },
  {
    "id": "replay-BV1muLTzWENd",
    "bvid": "BV1muLTzWENd",
    "title": "【お布団巻き】2025年4月20日22点场直播回放丨貴方の声だけが",
    "type": "长档回放",
    "date": "2025-04-21",
    "duration": "06:31:56",
    "tone": "rose",
    "author": "北辰寂寒",
    "summary": "来自「北辰寂寒」的直播留档，时长 06:31:56。",
    "cover": "https://i1.hdslb.com/bfs/archive/55bac501f7033f9a5249e2e8d77dd90c5432519e.jpg",
    "url": "https://www.bilibili.com/video/BV1muLTzWENd",
    "cid": "29528165902",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "29528165902",
        "title": "录制-2136976-20250420-223054-625-貴方の声だけが",
        "duration": 23516
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/02/59/29528165902/29528165902-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290048&nbs=1&uipk=5&gen=playurlv3&os=bcache&mid=0&platform=html5&trid=000082eee217bae5493a9a2226d29c7fe49h&og=ali&oi=0x200102503029003200000000c0a87eaf&upsig=c472c4373e526069374a862863030a45&uparams=e,deadline,nbs,uipk,gen,os,mid,platform,trid,og,oi&cdnid=42416&bvc=vod&nettype=0&bw=371970&lrs=0&V=v3.1.8.0&buvid=&build=0&np=151371867&dl=0&f=h_0_0&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290048
  },
  {
    "id": "replay-BV1H956zzEjw",
    "bvid": "BV1H956zzEjw",
    "title": "【お布団巻き】2025年4月18日5点场直播回放丨安眠薬。",
    "type": "常规回放",
    "date": "2025-04-18",
    "duration": "02:03:54",
    "tone": "butter",
    "author": "北辰寂寒",
    "summary": "来自「北辰寂寒」的直播留档，时长 02:03:54。",
    "cover": "https://i2.hdslb.com/bfs/archive/6696a9f021e905e54e3876046b7446b107c768ef.jpg",
    "url": "https://www.bilibili.com/video/BV1H956zzEjw",
    "cid": "29473309894",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "29473309894",
        "title": "录制-2136976-20250418-051041-682-安眠薬。",
        "duration": 7434
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/94/98/29473309894/29473309894-1-192.mp4?e=ig8euxZM2rNcNbRV7WdVhwdlhWdBhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&oi=0x200102503029003200000000c0a87eaf&deadline=1798290036&gen=playurlv3&os=bcache&uipk=5&platform=html5&mid=0&trid=0000947d7abadd1f4cf285d9021fca12945h&og=hw&upsig=cd632540af34dbbe3d136a39af656507&uparams=e,nbs,oi,deadline,gen,os,uipk,platform,mid,trid,og&cdnid=3808&bvc=vod&nettype=0&bw=845933&lrs=0&V=v3.1.8&np=151371867&agrr=1&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290036
  },
  {
    "id": "replay-BV1JEdUYnE8f",
    "bvid": "BV1JEdUYnE8f",
    "title": "【お布団巻き】2025年4月11日2点场直播回放丨wo shi shui",
    "type": "常规回放",
    "date": "2025-04-11",
    "duration": "02:39:05",
    "tone": "rose",
    "author": "北辰寂寒",
    "summary": "来自「北辰寂寒」的直播留档，时长 02:39:05。",
    "cover": "https://i2.hdslb.com/bfs/archive/d02ca9c2bdbfec4d588e5c910dae8502a4f3569a.jpg",
    "url": "https://www.bilibili.com/video/BV1JEdUYnE8f",
    "cid": "29355278513",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "29355278513",
        "title": "录制-2136976-20250411-022755-073-wo shi shui",
        "duration": 9545
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/13/85/29355278513/29355278513-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=0000c02d5e3dcac340a89f851f1cf43bb57h&uipk=5&platform=html5&og=ali&oi=0x200102503029003200000000c0a87eaf&deadline=1798290050&gen=playurlv3&os=bcache&mid=0&nbs=1&upsig=90f92c5f024ffd0f638ae33a652d033f&uparams=e,trid,uipk,platform,og,oi,deadline,gen,os,mid,nbs&cdnid=34902&bvc=vod&nettype=0&bw=799159&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&agrr=1&buvid=&build=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290050
  },
  {
    "id": "replay-BV1DGdVYqEdx",
    "bvid": "BV1DGdVYqEdx",
    "title": "【お布団巻き】2025年4月10日2点场直播回放丨安眠薬。",
    "type": "常规回放",
    "date": "2025-04-10",
    "duration": "03:03:33",
    "tone": "sage",
    "author": "北辰寂寒",
    "summary": "来自「北辰寂寒」的直播留档，时长 03:03:33。",
    "cover": "https://i2.hdslb.com/bfs/archive/6696a9f021e905e54e3876046b7446b107c768ef.jpg",
    "url": "https://www.bilibili.com/video/BV1DGdVYqEdx",
    "cid": "29336865033",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "29336865033",
        "title": "录制-2136976-20250410-023230-018-安眠薬。",
        "duration": 11013
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/33/50/29336865033/29336865033-1-192.mp4?e=ig8euxZM2rNcNbRVhbdVhwdlhWdghwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&os=bcache&platform=html5&trid=000015807d2dd29d47e98d57599bfbd8489h&mid=0&gen=playurlv3&og=hw&oi=0x200102503029003200000000c0a87eaf&uipk=5&deadline=1798290040&upsig=0d6f0d8c5b95a1070165f9565f75234a&uparams=e,nbs,os,platform,trid,mid,gen,og,oi,uipk,deadline&cdnid=3805&bvc=vod&nettype=0&bw=819801&lrs=0&V=v3.1.8.0&buvid=&np=151371867&build=0&dl=0&f=h_0_0&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290040
  },
  {
    "id": "replay-BV1dRdMYYEVN",
    "bvid": "BV1dRdMYYEVN",
    "title": "【お布団巻き】2025年4月10日0点场直播回放丨誰？玩什麽？",
    "type": "常规回放",
    "date": "2025-04-10",
    "duration": "02:04:02",
    "tone": "butter",
    "author": "北辰寂寒",
    "summary": "来自「北辰寂寒」的直播留档，时长 02:04:02。",
    "cover": "https://i1.hdslb.com/bfs/archive/926e493162b01551a2ad2ef00512ef0df8dd5188.jpg",
    "url": "https://www.bilibili.com/video/BV1dRdMYYEVN",
    "cid": "29327623023",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "29327623023",
        "title": "录制-2136976-20250410-001531-634-誰_-合并",
        "duration": 7442
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/23/30/29327623023/29327623023-1-192.mp4?e=ig8euxZM2rNcNbRHhWdVhwdlhWe1hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290041&nbs=1&platform=html5&mid=0&uipk=5&oi=0x200102503029003200000000c0a87eaf&trid=00004ae24cb59f104378a211fb133b6c782h&gen=playurlv3&os=bcache&og=hw&upsig=218292a74d736bf6056043de60b6745c&uparams=e,deadline,nbs,platform,mid,uipk,oi,trid,gen,os,og&cdnid=34901&bvc=vod&nettype=0&bw=1533816&lrs=0&V=v3.1.8.0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290041
  },
  {
    "id": "replay-BV1Bwd4YQEzo",
    "bvid": "BV1Bwd4YQEzo",
    "title": "【お布団巻き】2025年4月9日0点场直播回放丨zzZ....",
    "type": "长档回放",
    "date": "2025-04-09",
    "duration": "05:35:38",
    "tone": "butter",
    "author": "北辰寂寒",
    "summary": "来自「北辰寂寒」的直播留档，时长 05:35:38。",
    "cover": "https://i2.hdslb.com/bfs/archive/6696a9f021e905e54e3876046b7446b107c768ef.jpg",
    "url": "https://www.bilibili.com/video/BV1Bwd4YQEzo",
    "cid": "29309668067",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "29309668067",
        "title": "录制-2136976-20250409-004855-778-zzZ",
        "duration": 20138
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/67/80/29309668067/29309668067-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&og=hw&trid=0000a367ae7679714e9fb64383b5a2bf5cdh&mid=0&deadline=1798290042&platform=html5&nbs=1&gen=playurlv3&os=bcache&oi=0x200102503029003200000000c0a87eaf&uipk=5&upsig=f2a406b76e35c298f1a4dc85a745ec5a&uparams=e,og,trid,mid,deadline,platform,nbs,gen,os,oi,uipk&cdnid=34901&bvc=vod&nettype=0&bw=647232&lrs=0&V=v3.1.8&np=151371867&f=h_0_0&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290042
  },
  {
    "id": "replay-BV1asq4YwEkR",
    "bvid": "BV1asq4YwEkR",
    "title": "【お布団巻き】2024年12月11日22点场直播回放丨suki",
    "type": "长档回放",
    "date": "2024-12-12",
    "duration": "06:02:33",
    "tone": "sage",
    "author": "北辰寂寒",
    "summary": "来自「北辰寂寒」的直播留档，时长 06:02:33。",
    "cover": "https://i0.hdslb.com/bfs/archive/0ade666fd484063bc0be081f4f2247d17c2fa4e5.jpg",
    "url": "https://www.bilibili.com/video/BV1asq4YwEkR",
    "cid": "27296204122",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "27296204122",
        "title": "录制-2136976-20241211-222045-008-suki-合并",
        "duration": 21753
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/22/41/27296204122/27296204122-1-192.mp4?e=ig8euxZM2rNcNbR1nwdVhwdlhWR3hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&trid=0000490aba7e3a4d4f2d9b094c32c6ce121h&mid=0&nbs=1&uipk=5&deadline=1798290038&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&og=hw&upsig=6db307c7b8755fec1a4d194f0252058c&uparams=e,platform,trid,mid,nbs,uipk,deadline,oi,gen,os,og&cdnid=42415&bvc=vod&nettype=0&bw=950103&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290038
  },
  {
    "id": "replay-BV1i8yvYLEte",
    "bvid": "BV1i8yvYLEte",
    "title": "【お布団巻き】2024年10月20日21点场直播回放丨日語歌勢請食用_P",
    "type": "长档回放",
    "date": "2024-10-21",
    "duration": "06:12:49",
    "tone": "rose",
    "author": "北辰寂寒",
    "summary": "来自「北辰寂寒」的直播留档，时长 06:12:49。",
    "cover": "https://i0.hdslb.com/bfs/archive/392be6e2c743938af238d8e41585291aeeb3acfb.jpg",
    "url": "https://www.bilibili.com/video/BV1i8yvYLEte",
    "cid": "26386368372",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "26386368372",
        "title": "【お布団巻き】2024年10月20日21点场直播回放丨日語歌勢請食用_P",
        "duration": 22369
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/72/83/26386368372/26386368372-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&uipk=5&oi=0x200102503029003200000000c0a87eaf&mid=0&deadline=1798290054&gen=playurlv3&os=bcache&og=hw&platform=html5&trid=0000e290f5be461b4aacb36451f695a4b0dh&upsig=de36c4cf85f541131397164735fabb6e&uparams=e,nbs,uipk,oi,mid,deadline,gen,os,og,platform,trid&cdnid=3801&bvc=vod&nettype=0&bw=662109&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290054
  },
  {
    "id": "replay-BV1q64y1Y7yz",
    "bvid": "BV1q64y1Y7yz",
    "title": "【歌】【お布団巻き】",
    "type": "长档回放",
    "date": "2021-09-06",
    "duration": "12:51:30",
    "tone": "sage",
    "author": "物述有栖_Official",
    "summary": "长达 12 小时 51 分的歌回合集，共 186 个分 P；简介写着「睡觉自用」。由「物述有栖_Official」投稿，适合当夜晚背景音。",
    "cover": "https://i2.hdslb.com/bfs/archive/b9c455d1c82ac5bc64df79ec806d58c1dd247ffd.jpg",
    "url": "https://www.bilibili.com/video/BV1q64y1Y7yz",
    "cid": "31409505778",
    "partCount": 186,
    "parts": [
      {
        "page": 1,
        "cid": "31409505778",
        "title": "1",
        "duration": 45
      },
      {
        "page": 2,
        "cid": "30881483319",
        "title": "宙でおやすみ",
        "duration": 164
      },
      {
        "page": 3,
        "cid": "30973952361",
        "title": "夜行",
        "duration": 209
      },
      {
        "page": 4,
        "cid": "30881876117",
        "title": "君の代わり",
        "duration": 280
      },
      {
        "page": 5,
        "cid": "30986210636",
        "title": "君の脈で踊りたかった",
        "duration": 237
      },
      {
        "page": 6,
        "cid": "31409505528",
        "title": "6.君はロックを聴かない",
        "duration": 138
      },
      {
        "page": 7,
        "cid": "30595678699",
        "title": "ふわふわ♪",
        "duration": 271
      },
      {
        "page": 8,
        "cid": "30595679131",
        "title": "Pray",
        "duration": 163
      },
      {
        "page": 9,
        "cid": "30595679254",
        "title": "インタビュア",
        "duration": 284
      },
      {
        "page": 10,
        "cid": "30595679830",
        "title": "金色野原",
        "duration": 222
      },
      {
        "page": 11,
        "cid": "30595679794",
        "title": "那么骄傲",
        "duration": 339
      },
      {
        "page": 12,
        "cid": "30595680949",
        "title": "Birthday",
        "duration": 335
      },
      {
        "page": 13,
        "cid": "30595681336",
        "title": "13.しろつめくさ（白诘草）",
        "duration": 158
      },
      {
        "page": 14,
        "cid": "30595681476",
        "title": "キラキラの灰",
        "duration": 244
      },
      {
        "page": 15,
        "cid": "30595681640",
        "title": "愛の花",
        "duration": 236
      },
      {
        "page": 16,
        "cid": "30595681854",
        "title": "バイ・マイ・サイ",
        "duration": 285
      },
      {
        "page": 17,
        "cid": "30682385255",
        "title": "海へ",
        "duration": 273
      },
      {
        "page": 18,
        "cid": "30682385421",
        "title": "結言",
        "duration": 338
      },
      {
        "page": 19,
        "cid": "30682385714",
        "title": "死别",
        "duration": 230
      },
      {
        "page": 20,
        "cid": "30686708635",
        "title": "20.Ciallo～(∠・ω< )⌒★",
        "duration": 33
      },
      {
        "page": 21,
        "cid": "30782523684",
        "title": "糸",
        "duration": 211
      },
      {
        "page": 22,
        "cid": "30782523858",
        "title": "蝶々結び",
        "duration": 204
      },
      {
        "page": 23,
        "cid": "30782524039",
        "title": "つづきつづく",
        "duration": 435
      },
      {
        "page": 24,
        "cid": "30782524507",
        "title": "大丈夫",
        "duration": 282
      },
      {
        "page": 25,
        "cid": "30782524638",
        "title": "そこに空があるから",
        "duration": 245
      },
      {
        "page": 26,
        "cid": "30782524883",
        "title": "冬眠",
        "duration": 280
      },
      {
        "page": 27,
        "cid": "30782524970",
        "title": "メトロノーム",
        "duration": 256
      },
      {
        "page": 28,
        "cid": "30782525158",
        "title": "嘘月",
        "duration": 309
      },
      {
        "page": 29,
        "cid": "30782525406",
        "title": "シリウスの心臓",
        "duration": 340
      },
      {
        "page": 30,
        "cid": "30782587164",
        "title": "30.回る空うさぎ",
        "duration": 197
      },
      {
        "page": 31,
        "cid": "30782587294",
        "title": "10月無口な君を忘れる",
        "duration": 313
      },
      {
        "page": 32,
        "cid": "30782587724",
        "title": "プロポーズ",
        "duration": 462
      },
      {
        "page": 33,
        "cid": "30837640101",
        "title": "言って。",
        "duration": 241
      },
      {
        "page": 34,
        "cid": "30837640054",
        "title": "嘘月",
        "duration": 307
      },
      {
        "page": 35,
        "cid": "30837640132",
        "title": "太聪明",
        "duration": 300
      },
      {
        "page": 36,
        "cid": "30837639998",
        "title": "スイセンと酸性雨",
        "duration": 75
      },
      {
        "page": 37,
        "cid": "30837640154",
        "title": "フユノ",
        "duration": 290
      },
      {
        "page": 38,
        "cid": "30837640177",
        "title": "爱してる",
        "duration": 109
      },
      {
        "page": 39,
        "cid": "30837640221",
        "title": "39.君の脈で踊りたかった",
        "duration": 235
      },
      {
        "page": 40,
        "cid": "30837640430",
        "title": "大鱼",
        "duration": 320
      },
      {
        "page": 41,
        "cid": "30837640312",
        "title": "スピカ",
        "duration": 304
      },
      {
        "page": 42,
        "cid": "30870340465",
        "title": "ドライフラワー(干花)",
        "duration": 283
      },
      {
        "page": 43,
        "cid": "30837640339",
        "title": "爱してる",
        "duration": 181
      },
      {
        "page": 44,
        "cid": "30870340617",
        "title": "優しい詩。",
        "duration": 340
      },
      {
        "page": 45,
        "cid": "30871914021",
        "title": "平行線",
        "duration": 228
      },
      {
        "page": 46,
        "cid": "30871913419",
        "title": "言って。",
        "duration": 218
      },
      {
        "page": 47,
        "cid": "30871914609",
        "title": "少女レイ",
        "duration": 253
      },
      {
        "page": 48,
        "cid": "30871914105",
        "title": "あんたなんて。",
        "duration": 240
      },
      {
        "page": 49,
        "cid": "30871915588",
        "title": "49.宙でおやすみ",
        "duration": 168
      },
      {
        "page": 50,
        "cid": "30871916011",
        "title": "なんでもないや",
        "duration": 345
      },
      {
        "page": 51,
        "cid": "30871916512",
        "title": "邂逅",
        "duration": 329
      },
      {
        "page": 52,
        "cid": "30872308016",
        "title": "深海少女",
        "duration": 230
      },
      {
        "page": 53,
        "cid": "30872308237",
        "title": "高嶺の花子さん",
        "duration": 284
      },
      {
        "page": 54,
        "cid": "30872308632",
        "title": "雨き声残響",
        "duration": 163
      },
      {
        "page": 55,
        "cid": "30872764748",
        "title": "君の代わり",
        "duration": 288
      },
      {
        "page": 56,
        "cid": "30872765081",
        "title": "オレンジ (Orange)",
        "duration": 329
      },
      {
        "page": 57,
        "cid": "30872765303",
        "title": "ハルノヒ (春日)",
        "duration": 329
      },
      {
        "page": 58,
        "cid": "30872765954",
        "title": "陪你到世界的终结",
        "duration": 168
      },
      {
        "page": 59,
        "cid": "30872766097",
        "title": "いつか",
        "duration": 245
      },
      {
        "page": 60,
        "cid": "30873553968",
        "title": "60.別の人の彼女になったよ",
        "duration": 137
      },
      {
        "page": 61,
        "cid": "30873554367",
        "title": "夏霞",
        "duration": 226
      },
      {
        "page": 62,
        "cid": "30873554630",
        "title": "カタオモイ(单相思)",
        "duration": 205
      },
      {
        "page": 63,
        "cid": "30873554892",
        "title": "Seafloor",
        "duration": 170
      },
      {
        "page": 64,
        "cid": "30873617271",
        "title": "For フルーツバスケット",
        "duration": 258
      },
      {
        "page": 65,
        "cid": "30871915198",
        "title": "僕のせい (我的错)",
        "duration": 283
      },
      {
        "page": 66,
        "cid": "30873617498",
        "title": "フユノ",
        "duration": 298
      },
      {
        "page": 67,
        "cid": "30873617770",
        "title": "結言",
        "duration": 340
      },
      {
        "page": 68,
        "cid": "30881482399",
        "title": "68.好きだから。 (因为我喜欢你。)",
        "duration": 273
      },
      {
        "page": 69,
        "cid": "30900029721",
        "title": "オレンジ",
        "duration": 343
      },
      {
        "page": 70,
        "cid": "30964384952",
        "title": "夜行1",
        "duration": 81
      },
      {
        "page": 71,
        "cid": "30964385972",
        "title": "夜行2",
        "duration": 41
      },
      {
        "page": 72,
        "cid": "30964386155",
        "title": "寄り酔い",
        "duration": 221
      },
      {
        "page": 73,
        "cid": "30964386826",
        "title": "可愛くてごめん",
        "duration": 218
      },
      {
        "page": 74,
        "cid": "30964387727",
        "title": "食虫植物",
        "duration": 150
      },
      {
        "page": 75,
        "cid": "30964449912",
        "title": "蝶々結び",
        "duration": 204
      },
      {
        "page": 76,
        "cid": "30964451048",
        "title": "メトロノーム（节拍器）",
        "duration": 236
      },
      {
        "page": 77,
        "cid": "30964452063",
        "title": "あの夏が飽和する",
        "duration": 335
      },
      {
        "page": 78,
        "cid": "30964452735",
        "title": "78.さようなら、花泥棒さん",
        "duration": 250
      },
      {
        "page": 79,
        "cid": "30964453311",
        "title": "海へ",
        "duration": 271
      },
      {
        "page": 80,
        "cid": "30964515168",
        "title": "フユノ",
        "duration": 307
      },
      {
        "page": 81,
        "cid": "30964515705",
        "title": "心做し",
        "duration": 271
      },
      {
        "page": 82,
        "cid": "30973624948",
        "title": "アヤノの幸福理論",
        "duration": 238
      },
      {
        "page": 83,
        "cid": "30973625605",
        "title": "83.好きだから。 (因为我喜欢你。)",
        "duration": 317
      },
      {
        "page": 84,
        "cid": "30973627158",
        "title": "踊り子",
        "duration": 213
      },
      {
        "page": 85,
        "cid": "30973627557",
        "title": "奏 (かなで)",
        "duration": 304
      },
      {
        "page": 86,
        "cid": "31022057383",
        "title": "君が好きです",
        "duration": 186
      },
      {
        "page": 87,
        "cid": "30973627959",
        "title": "ただ君に晴れ",
        "duration": 207
      },
      {
        "page": 88,
        "cid": "31022057448",
        "title": "言って。",
        "duration": 250
      },
      {
        "page": 89,
        "cid": "31022057497",
        "title": "庭園にて。",
        "duration": 199
      },
      {
        "page": 90,
        "cid": "31022057910",
        "title": "アスノヨゾラ哨戒班",
        "duration": 232
      },
      {
        "page": 91,
        "cid": "31022057961",
        "title": "あったかいんだからぁ (正因为温暖)",
        "duration": 117
      },
      {
        "page": 92,
        "cid": "31022057869",
        "title": "92.高嶺の花子さん",
        "duration": 284
      },
      {
        "page": 93,
        "cid": "31063869622",
        "title": "ふわふわ♪",
        "duration": 278
      },
      {
        "page": 94,
        "cid": "31063869733",
        "title": "ホントノワタシ(真正的我）",
        "duration": 315
      },
      {
        "page": 95,
        "cid": "31063869753",
        "title": "シリウスの心臓",
        "duration": 293
      },
      {
        "page": 96,
        "cid": "31063869923",
        "title": "高嶺の花子さん",
        "duration": 290
      },
      {
        "page": 97,
        "cid": "31063870841",
        "title": "たばこ (烟草)",
        "duration": 330
      },
      {
        "page": 98,
        "cid": "31063870499",
        "title": "高嶺の花子さん",
        "duration": 290
      },
      {
        "page": 99,
        "cid": "31063870144",
        "title": "君はロックを聴かない",
        "duration": 144
      },
      {
        "page": 100,
        "cid": "31063871046",
        "title": "約束",
        "duration": 285
      },
      {
        "page": 101,
        "cid": "31063871075",
        "title": "101.カタオモイ(单相思)",
        "duration": 213
      },
      {
        "page": 102,
        "cid": "31063871263",
        "title": "手紙～拝啓 十五の君へ～",
        "duration": 301
      },
      {
        "page": 103,
        "cid": "31063933031",
        "title": "声",
        "duration": 277
      },
      {
        "page": 104,
        "cid": "31063933081",
        "title": "金色野原",
        "duration": 233
      },
      {
        "page": 105,
        "cid": "31063933013",
        "title": "落下(いっぱつにゅうこんver.)",
        "duration": 189
      },
      {
        "page": 106,
        "cid": "31063933180",
        "title": "あなたに出会わなければ~夏雪冬花~",
        "duration": 355
      },
      {
        "page": 107,
        "cid": "31063933403",
        "title": "香格里拉",
        "duration": 276
      },
      {
        "page": 108,
        "cid": "31063933452",
        "title": "好想你",
        "duration": 151
      },
      {
        "page": 109,
        "cid": "31063933850",
        "title": "君が好きです",
        "duration": 184
      },
      {
        "page": 110,
        "cid": "31063934029",
        "title": "点描の唄",
        "duration": 302
      },
      {
        "page": 111,
        "cid": "31063934734",
        "title": "111.オノマトペ（拟声词）",
        "duration": 158
      },
      {
        "page": 112,
        "cid": "31274894134",
        "title": "少女レイ",
        "duration": 264
      },
      {
        "page": 113,
        "cid": "31334270399",
        "title": "冬眠",
        "duration": 253
      },
      {
        "page": 114,
        "cid": "31334662490",
        "title": "優しい詩。",
        "duration": 302
      },
      {
        "page": 115,
        "cid": "31592744551",
        "title": "那么骄傲",
        "duration": 225
      },
      {
        "page": 116,
        "cid": "31592745824",
        "title": "別の人の彼女になったよ",
        "duration": 64
      },
      {
        "page": 117,
        "cid": "31660442784",
        "title": "夜行",
        "duration": 198
      },
      {
        "page": 118,
        "cid": "31660576299",
        "title": "118.花",
        "duration": 244
      },
      {
        "page": 119,
        "cid": "31660769307",
        "title": "生きる",
        "duration": 173
      },
      {
        "page": 120,
        "cid": "31661099006",
        "title": "エルマ",
        "duration": 219
      },
      {
        "page": 121,
        "cid": "31661294300",
        "title": "向日葵",
        "duration": 318
      },
      {
        "page": 122,
        "cid": "31661491358",
        "title": "嘘月",
        "duration": 272
      },
      {
        "page": 123,
        "cid": "31789157074",
        "title": "夜行",
        "duration": 193
      },
      {
        "page": 124,
        "cid": "31789157100",
        "title": "だから僕は音楽を辞めた",
        "duration": 243
      },
      {
        "page": 125,
        "cid": "31789221794",
        "title": "125.Secret",
        "duration": 255
      },
      {
        "page": 126,
        "cid": "31813337559",
        "title": "オノマトペ（拟声词）",
        "duration": 119
      },
      {
        "page": 127,
        "cid": "31813337846",
        "title": "別の人の彼女になったよ",
        "duration": 276
      },
      {
        "page": 128,
        "cid": "31813338010",
        "title": "オレンジ (Orange)",
        "duration": 338
      },
      {
        "page": 129,
        "cid": "31813338167",
        "title": "神のまにまに",
        "duration": 227
      },
      {
        "page": 130,
        "cid": "31813338401",
        "title": "寄り酔い",
        "duration": 218
      },
      {
        "page": 131,
        "cid": "31813338532",
        "title": "都落ち",
        "duration": 250
      },
      {
        "page": 132,
        "cid": "31858036140",
        "title": "世界は恋に落ちている",
        "duration": 310
      },
      {
        "page": 133,
        "cid": "31858036324",
        "title": "sign 0",
        "duration": 331
      },
      {
        "page": 134,
        "cid": "31858036529",
        "title": "銀色飛行船",
        "duration": 359
      },
      {
        "page": 135,
        "cid": "31881367338",
        "title": "135.夢花火",
        "duration": 20
      },
      {
        "page": 136,
        "cid": "31881366713",
        "title": "晩餐歌",
        "duration": 192
      },
      {
        "page": 137,
        "cid": "31881366848",
        "title": "エウテルペ",
        "duration": 206
      },
      {
        "page": 138,
        "cid": "31881366792",
        "title": "命に嫌われている。",
        "duration": 319
      },
      {
        "page": 139,
        "cid": "31881366828",
        "title": "君が好きです",
        "duration": 182
      },
      {
        "page": 140,
        "cid": "31902272203",
        "title": "向日葵",
        "duration": 319
      },
      {
        "page": 141,
        "cid": "31902272305",
        "title": "憂、燦々",
        "duration": 219
      },
      {
        "page": 142,
        "cid": "31902272512",
        "title": "生きていたんだよな",
        "duration": 96
      },
      {
        "page": 143,
        "cid": "31902272633",
        "title": "恋をしたから",
        "duration": 248
      },
      {
        "page": 144,
        "cid": "31902272690",
        "title": "小夜子",
        "duration": 262
      },
      {
        "page": 145,
        "cid": "31995724668",
        "title": "夢と葉桜",
        "duration": 215
      },
      {
        "page": 146,
        "cid": "31995725621",
        "title": "ホントノワタシ",
        "duration": 303
      },
      {
        "page": 147,
        "cid": "31995726313",
        "title": "地球をあげる",
        "duration": 262
      },
      {
        "page": 148,
        "cid": "32080856456",
        "title": "恋愛裁判",
        "duration": 219
      },
      {
        "page": 149,
        "cid": "32080856499",
        "title": "149.シリウスの心臓",
        "duration": 292
      },
      {
        "page": 150,
        "cid": "32080856817",
        "title": "君色に染まる",
        "duration": 181
      },
      {
        "page": 151,
        "cid": "32080922123",
        "title": "愛してるばんざーい！",
        "duration": 286
      },
      {
        "page": 152,
        "cid": "32080922290",
        "title": "152.物思い",
        "duration": 333
      },
      {
        "page": 153,
        "cid": "32080924399",
        "title": "たばこ (烟草)",
        "duration": 361
      },
      {
        "page": 154,
        "cid": "32100845257",
        "title": "プロポーズ",
        "duration": 233
      },
      {
        "page": 155,
        "cid": "32100912110",
        "title": "ハルノヒ (春日)",
        "duration": 319
      },
      {
        "page": 156,
        "cid": "32180601958",
        "title": "カナリア (金丝雀)",
        "duration": 280
      },
      {
        "page": 157,
        "cid": "32180602646",
        "title": "ヒロイン (女主角)",
        "duration": 265
      },
      {
        "page": 158,
        "cid": "32180603296",
        "title": "結言",
        "duration": 334
      },
      {
        "page": 159,
        "cid": "32180604014",
        "title": "159.しろつめくさ（白诘草）",
        "duration": 142
      },
      {
        "page": 160,
        "cid": "32180666477",
        "title": "サリシノハラ",
        "duration": 236
      },
      {
        "page": 161,
        "cid": "32180667812",
        "title": "フユノ",
        "duration": 297
      },
      {
        "page": 162,
        "cid": "32180669104",
        "title": "瞬き",
        "duration": 228
      },
      {
        "page": 163,
        "cid": "32180670017",
        "title": "3341よ",
        "duration": 209
      },
      {
        "page": 164,
        "cid": "32249086300",
        "title": "粉雪",
        "duration": 294
      },
      {
        "page": 165,
        "cid": "32249086711",
        "title": "165.エルマ",
        "duration": 225
      },
      {
        "page": 166,
        "cid": "32249087711",
        "title": "針と棘",
        "duration": 431
      },
      {
        "page": 167,
        "cid": "32249088430",
        "title": "回る空うさぎ",
        "duration": 171
      },
      {
        "page": 168,
        "cid": "32307741558",
        "title": "僕は...",
        "duration": 234
      },
      {
        "page": 169,
        "cid": "32307742709",
        "title": "ヒッチコック（希区柯克）",
        "duration": 253
      },
      {
        "page": 170,
        "cid": "32307743691",
        "title": "アイロニ (反语)",
        "duration": 248
      },
      {
        "page": 171,
        "cid": "32307744708",
        "title": "日が落ちるまで",
        "duration": 269
      },
      {
        "page": 172,
        "cid": "32380620573",
        "title": "172.夏恋慕",
        "duration": 240
      },
      {
        "page": 173,
        "cid": "32542163306",
        "title": "パレード",
        "duration": 269
      },
      {
        "page": 174,
        "cid": "32542165337",
        "title": "会いたい",
        "duration": 225
      },
      {
        "page": 175,
        "cid": "32542229020",
        "title": "花",
        "duration": 245
      },
      {
        "page": 176,
        "cid": "32693683035",
        "title": "Secret",
        "duration": 239
      },
      {
        "page": 177,
        "cid": "32693683615",
        "title": "神様はじめました",
        "duration": 194
      },
      {
        "page": 178,
        "cid": "32858048131",
        "title": "恋をしたから",
        "duration": 256
      },
      {
        "page": 179,
        "cid": "32858049731",
        "title": "君が好きです",
        "duration": 182
      },
      {
        "page": 180,
        "cid": "32858440364",
        "title": "君が生まれた日",
        "duration": 190
      },
      {
        "page": 181,
        "cid": "32858440981",
        "title": "向日葵",
        "duration": 328
      },
      {
        "page": 182,
        "cid": "32858441540",
        "title": "バイ・マイ・サイ",
        "duration": 281
      },
      {
        "page": 183,
        "cid": "34664286319",
        "title": "キネマ",
        "duration": 522
      },
      {
        "page": 184,
        "cid": "34980824066",
        "title": "lv_0_20251226012450",
        "duration": 273
      },
      {
        "page": 185,
        "cid": "35446917142",
        "title": "lv_0_20260117205614",
        "duration": 182
      },
      {
        "page": 186,
        "cid": "35446917576",
        "title": "lv_0_20260117204933",
        "duration": 481
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/78/57/31409505778/31409505778-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798289927&trid=00008f0afabf12ed4b58b21f6c4f8244c97h&mid=0&gen=playurlv3&os=bcache&og=cos&nbs=1&uipk=5&oi=0x200102503029003200000000c0a87eaf&platform=html5&upsig=cc0a94a171e5f0473506b7b232e6a44e&uparams=e,deadline,trid,mid,gen,os,og,nbs,uipk,oi,platform&cdnid=3804&bvc=vod&nettype=0&bw=750452&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&agrr=1&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289927
  }
];

const videoTypes = ["全部", "翻唱", "翻唱 MV", "投稿"];

const videos = [
  {
    "id": "video-BV1yXS7zeEEH",
    "bvid": "BV1yXS7zeEEH",
    "title": "【お布団巻き】她曾活过啊/生きていたんだよな",
    "type": "翻唱",
    "date": "2026-12-26",
    "duration": "03:11",
    "tone": "sage",
    "author": "夕涼見三",
    "summary": "「夕涼見三」发布的翻唱投稿，时长 03:11。",
    "cover": "https://i1.hdslb.com/bfs/archive/8bd1a89cd78bf278a24b9621d844a5f6c0412890.jpg",
    "url": "https://www.bilibili.com/video/BV1yXS7zeEEH",
    "cid": "44796414602",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "44796414602",
        "title": "【お布団巻き】她曾活过啊/生きていたんだよな",
        "duration": 191
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/02/46/44796414602/44796414602-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&uipk=5&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&og=cos&platform=html5&trid=0000cbe6bf00e0b14a8aa4bf694c1314b3ch&deadline=1798291237&mid=0&upsig=3b865a7163b846d41bd9efbba808af72&uparams=e,nbs,uipk,oi,gen,os,og,platform,trid,deadline,mid&cdnid=42415&bvc=vod&nettype=0&bw=688340&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&agrr=0&buvid=&build=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798291237
  },
  {
    "id": "video-BV177SszrEy8",
    "bvid": "BV177SszrEy8",
    "title": "【お布団巻き】未来へ",
    "type": "翻唱",
    "date": "2026-12-24",
    "duration": "05:18",
    "tone": "peach",
    "author": "哇英梨梨",
    "summary": "不知道是不是深夜听歌的原因 每次都很有感触 2026/12/23 お布団巻き的 お布団巻き的",
    "cover": "https://i2.hdslb.com/bfs/archive/3b7a18dd79af24956272cbacdcc4541d495283c2.jpg",
    "url": "https://www.bilibili.com/video/BV177SszrEy8",
    "cid": "44725636159",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "44725636159",
        "title": "【お布団巻き】未来へ",
        "duration": 318
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/59/61/44725636159/44725636159-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&deadline=1798289926&os=bcache&og=hw&platform=html5&trid=0000bbce87559c734b41af2b1905fb47211h&uipk=5&oi=0x200102503029003200000000c0a87eaf&nbs=1&gen=playurlv3&upsig=88ec07389023bb08a85df39c0866cd6c&uparams=e,mid,deadline,os,og,platform,trid,uipk,oi,nbs,gen&cdnid=3807&bvc=vod&nettype=0&bw=383884&lrs=0&V=v3.1.8.0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289926
  },
  {
    "id": "video-BV1gQkdzPEZP",
    "bvid": "BV1gQkdzPEZP",
    "title": "【お布団巻き】花束",
    "type": "翻唱",
    "date": "2026-12-08",
    "duration": "05:16",
    "tone": "peach",
    "author": "哇英梨梨",
    "summary": "「哇英梨梨」发布的翻唱投稿，时长 05:16。",
    "cover": "https://i1.hdslb.com/bfs/archive/7e4f49b8318c5ec3dff1aac7cc56b5409a80fd82.jpg",
    "url": "https://www.bilibili.com/video/BV1gQkdzPEZP",
    "cid": "44263672729",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "44263672729",
        "title": "【お布団巻き】花束",
        "duration": 316
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/29/27/44263672729/44263672729-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&platform=html5&trid=0000c3d9b067d4c54986b7b587f82a87375h&deadline=1798289954&gen=playurlv3&mid=0&nbs=1&os=bcache&og=hw&oi=0x200102503029003200000000c0a87eaf&upsig=5ed225f509f2b1d356bd17a51dc5377d&uparams=e,uipk,platform,trid,deadline,gen,mid,nbs,os,og,oi&cdnid=3803&bvc=vod&nettype=0&bw=408348&lrs=0&V=v3.1.8&np=151371867&agrr=1&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289954
  },
  {
    "id": "video-BV1pJk9z7EfZ",
    "bvid": "BV1pJk9z7EfZ",
    "title": "「お布団巻き」《猫》 2026.12.7",
    "type": "翻唱",
    "date": "2026-12-08",
    "duration": "04:00",
    "tone": "peach",
    "author": "漓梦い清玥",
    "summary": "直播翻唱： 2026.12.7 深夜台 ▶お布団巻き的 ▶お布団巻き的",
    "cover": "https://i1.hdslb.com/bfs/archive/ffea2f285cf67cb231235539a46f9b81d5519841.jpg",
    "url": "https://www.bilibili.com/video/BV1pJk9z7EfZ",
    "cid": "44261966771",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "44261966771",
        "title": "「お布団巻き」《猫》 2026.12.7",
        "duration": 240
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/71/67/44261966771/44261966771-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=000088c587c36f3d40bdb3a7620e12988e0h&mid=0&deadline=1798289955&uipk=5&gen=playurlv3&og=hw&oi=0x200102503029003200000000c0a87eaf&platform=html5&nbs=1&os=bcache&upsig=a8d3d161bcf64dc68f665186d6c49b66&uparams=e,trid,mid,deadline,uipk,gen,og,oi,platform,nbs,os&cdnid=3804&bvc=vod&nettype=0&bw=541069&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289955
  },
  {
    "id": "video-BV1cqC3zfEUU",
    "bvid": "BV1cqC3zfEUU",
    "title": "【お布団巻き】深夜卷宝妈妈温柔喊你宝贝|宝贝翻唱",
    "type": "翻唱",
    "date": "2026-12-07",
    "duration": "02:24",
    "tone": "sage",
    "author": "久而山流海",
    "summary": "说了一些很降辈分的话 布団缠身萌态满 软声入梦 卷萌时光 可爱小卷的 以及",
    "cover": "https://i1.hdslb.com/bfs/archive/68dc0d790b9a145b746b20f9a156259693d4c384.jpg",
    "url": "https://www.bilibili.com/video/BV1cqC3zfEUU",
    "cid": "44235751722",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "44235751722",
        "title": "【お布団巻き】深夜卷宝妈妈温柔喊你宝贝|宝贝翻唱",
        "duration": 144
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/22/17/44235751722/44235751722-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&gen=playurlv3&og=hw&oi=0x200102503029003200000000c0a87eaf&trid=000044e17ef732b64139a6a74103a77949ch&deadline=1798289956&nbs=1&platform=html5&os=bcache&mid=0&upsig=96920daa97ea9e162a5999a381632518&uparams=e,uipk,gen,og,oi,trid,deadline,nbs,platform,os,mid&cdnid=3802&bvc=vod&nettype=0&bw=384110&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289956
  },
  {
    "id": "video-BV1swk1zoEfB",
    "bvid": "BV1swk1zoEfB",
    "title": "【お布団巻き】あの夏が飽和する",
    "type": "翻唱",
    "date": "2026-12-04",
    "duration": "06:01",
    "tone": "rose",
    "author": "哇英梨梨",
    "summary": "2026/11/29 当时半夜听到 莫名的感动 心情又很复杂 想到今年发生的很多事情 お布団巻き的 お布団巻き的",
    "cover": "https://i0.hdslb.com/bfs/archive/2d1b7efc7f00edec264cce855ce9a23ff8ec8c91.jpg",
    "url": "https://www.bilibili.com/video/BV1swk1zoEfB",
    "cid": "44145250044",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "44145250044",
        "title": "【お布団巻き】あの夏が飽和する",
        "duration": 361
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/44/00/44145250044/44145250044-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798289941&mid=0&os=bcache&og=ali&trid=0000632d468897584622b267ad91414cce2h&nbs=1&uipk=5&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&platform=html5&upsig=676380b2f11fe8a7a4f7656fc6fe5a87&uparams=e,deadline,mid,os,og,trid,nbs,uipk,oi,gen,platform&cdnid=42416&bvc=vod&nettype=0&bw=411772&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289941
  },
  {
    "id": "video-BV1vHy2zSEgn",
    "bvid": "BV1vHy2zSEgn",
    "title": "【お布団巻き】ソナーレ - TOMOO",
    "type": "翻唱",
    "date": "2026-11-26",
    "duration": "03:24",
    "tone": "peach",
    "author": "ほしまちすいせい",
    "summary": "「ほしまちすいせい」发布的翻唱投稿，时长 03:24。",
    "cover": "https://i2.hdslb.com/bfs/archive/bd759bbf143377988d116af1d8736fce03a2a215.jpg",
    "url": "https://www.bilibili.com/video/BV1vHy2zSEgn",
    "cid": "43932256619",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "43932256619",
        "title": "【お布団巻き】ソナーレ - TOMOO",
        "duration": 204
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/19/66/43932256619/43932256619-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&mid=0&gen=playurlv3&os=bcache&og=ali&oi=0x200102503029003200000000c0a87eaf&uipk=5&platform=html5&trid=00000afb575057b844c5bb2ff321ab447f2h&deadline=1798289945&upsig=6dc8460390aa3f0a66115a9ab7546070&uparams=e,nbs,mid,gen,os,og,oi,uipk,platform,trid,deadline&cdnid=3804&bvc=vod&nettype=0&bw=256725&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289945
  },
  {
    "id": "video-BV1bTyRzAEqx",
    "bvid": "BV1bTyRzAEqx",
    "title": "「お布団巻き」 可是 她叫我《宝贝》欸… 2026.11.23",
    "type": "翻唱",
    "date": "2026-11-24",
    "duration": "02:21",
    "tone": "peach",
    "author": "漓梦い清玥",
    "summary": "直播翻唱： 2026.11.23 深夜台 ▶お布団巻き的 ▶お布団巻き的",
    "cover": "https://i0.hdslb.com/bfs/archive/d54b6e400f04b4f214a845972c0bcbfbd8ce9c66.jpg",
    "url": "https://www.bilibili.com/video/BV1bTyRzAEqx",
    "cid": "43867833591",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "43867833591",
        "title": "「お布団巻き」 可是 她叫我《宝贝》欸… 2026.11.23",
        "duration": 141
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/91/35/43867833591/43867833591-1-192.mp4?e=ig8euxZM2rNcNbRVnwdVhwdlhWd3hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&nbs=1&og=cos&mid=0&deadline=1798289958&uipk=5&platform=html5&trid=000039b3a61c3b6b42629d3c66f704b59bah&gen=playurlv3&os=bcache&upsig=f8be526c059bdf68d72c8562fdbe5201&uparams=e,oi,nbs,og,mid,deadline,uipk,platform,trid,gen,os&cdnid=3802&bvc=vod&nettype=0&bw=872244&lrs=0&V=v3.1.8&dl=0&np=151371867&f=h_0_0&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289958
  },
  {
    "id": "video-BV1dfsn6SE9n",
    "bvid": "BV1dfsn6SE9n",
    "title": "【お布団巻き】《绿色》",
    "type": "翻唱",
    "date": "2026-11-15",
    "duration": "04:39",
    "tone": "rose",
    "author": "久而山流海",
    "summary": "若不是卷突然闯进我生活~ 布団缠身萌态满 软声入梦 卷萌时光 可爱小卷的 以及",
    "cover": "https://i1.hdslb.com/bfs/archive/0454fd2f81b71a3cb9e6b92711ced435662906ec.jpg",
    "url": "https://www.bilibili.com/video/BV1dfsn6SE9n",
    "cid": "43619585214",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "43619585214",
        "title": "【お布団巻き】《绿色》",
        "duration": 279
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/14/52/43619585214/43619585214-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=0000893f64a10dd140d0966e8eb0a76fc4ah&mid=0&deadline=1798289959&uipk=5&gen=playurlv3&og=hw&oi=0x200102503029003200000000c0a87eaf&os=bcache&nbs=1&platform=html5&upsig=2c02dfb905cfca1eb4b856ce3a9de36b&uparams=e,trid,mid,deadline,uipk,gen,og,oi,os,nbs,platform&cdnid=3806&bvc=vod&nettype=0&bw=397575&lrs=0&V=v3.1.8&f=h_0_0&agrr=1&buvid=&build=0&np=151371867&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289959
  },
  {
    "id": "video-BV1BJxk6SEgJ",
    "bvid": "BV1BJxk6SEgJ",
    "title": "温柔的低声唱了『銀色飛行船』 - お布団巻き",
    "type": "翻唱",
    "date": "2026-10-31",
    "duration": "06:42",
    "tone": "rose",
    "author": "海蓝时不见神海",
    "summary": "「海蓝时不见神海」发布的翻唱投稿，时长 06:42。",
    "cover": "https://i1.hdslb.com/bfs/archive/c43f072be9a6c0b227be6e1ae7491f59f55866f3.jpg",
    "url": "https://www.bilibili.com/video/BV1BJxk6SEgJ",
    "cid": "43195433995",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "43195433995",
        "title": "温柔的低声唱了『銀色飛行船』 - お布団巻き",
        "duration": 402
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/95/39/43195433995/43195433995-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&os=bcache&og=hw&trid=000035b838c3befb408c88f9a65b0768febh&mid=0&oi=0x200102503029003200000000c0a87eaf&platform=html5&deadline=1798289963&gen=playurlv3&nbs=1&upsig=b207c894f09c9744d6069a438da0d465&uparams=e,uipk,os,og,trid,mid,oi,platform,deadline,gen,nbs&cdnid=42416&bvc=vod&nettype=0&bw=433471&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289963
  },
  {
    "id": "video-BV16Lxk6pEiw",
    "bvid": "BV16Lxk6pEiw",
    "title": "温柔的低声唱了『几分之几』 - お布団巻き",
    "type": "翻唱",
    "date": "2026-10-31",
    "duration": "03:44",
    "tone": "rose",
    "author": "海蓝时不见神海",
    "summary": "海蓝时不见神海投稿的低声翻唱，原曲《几分之几》；简介里写着「喜欢请关注お布団巻き」。",
    "cover": "https://i2.hdslb.com/bfs/archive/6b953f8995b38ef3e74e632a6426af2e84bd3c04.jpg",
    "url": "https://www.bilibili.com/video/BV16Lxk6pEiw",
    "cid": "43195369510",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "43195369510",
        "title": "温柔的低声唱了『几分之几』 - お布団巻き",
        "duration": 224
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/10/95/43195369510/43195369510-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&uipk=5&platform=html5&nbs=1&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&og=hw&deadline=1798289928&trid=0000cd897d43014d476490e6834fe6d5836h&upsig=762d12f1749f202626136f5b762caa20&uparams=e,mid,uipk,platform,nbs,oi,gen,os,og,deadline,trid&cdnid=3801&bvc=vod&nettype=0&bw=388419&lrs=0&V=v3.1.8&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289928
  },
  {
    "id": "video-BV1pRno6sE6m",
    "bvid": "BV1pRno6sE6m",
    "title": "【Opus5.5 MV】【僕が死のうと思ったのは/曾经我也想过一了百了】“ 只因有像你这样的人存在、我才会对这世界稍有期待” | お布団巻き Cover",
    "type": "翻唱 MV",
    "date": "2026-10-26",
    "duration": "06:23",
    "tone": "butter",
    "author": "夕涼見三",
    "summary": "「夕涼見三」发布的翻唱投稿，时长 06:23。",
    "cover": "https://i0.hdslb.com/bfs/archive/48a3e819291605de3db7bd93d6a59ac1027d5c5e.jpg",
    "url": "https://www.bilibili.com/video/BV1pRno6sE6m",
    "cid": "43077013117",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "43077013117",
        "title": "【Opus5.5 MV】“ 只因有像你这样的人存在、我才会对这世界稍有期待” |【僕が死のうと思ったのは/我也曾想过一了百了】| お布団巻き Cover",
        "duration": 383
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/17/31/43077013117/43077013117-1-192.mp4?e=ig8euxZM2rNcNbR1hzdVhwdlhWRzhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798289964&nbs=1&uipk=5&oi=0x200102503029003200000000c0a87eaf&platform=html5&os=bcache&trid=0000e6ed4ff479ef4794895b3a491607ac7h&mid=0&gen=playurlv3&og=hw&upsig=a28b0cdeba8c48e955561f2c0ac1cac1&uparams=e,deadline,nbs,uipk,oi,platform,os,trid,mid,gen,og&cdnid=34901&bvc=vod&nettype=0&bw=910301&lrs=0&V=v3.1.8.0&np=151371867&agrr=1&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289964
  },
  {
    "id": "video-BV1pknN6rEgv",
    "bvid": "BV1pknN6rEgv",
    "title": "【Opus5.5 MV】“因你为我、留下了一枝花”「花人局」| 【お布団巻き】 cover",
    "type": "翻唱 MV",
    "date": "2026-10-20",
    "duration": "05:32",
    "tone": "sage",
    "author": "夕涼見三",
    "summary": "「夕涼見三」发布的翻唱投稿，时长 05:32。",
    "cover": "https://i1.hdslb.com/bfs/archive/7de6e5d359b840c9db16877edc7d022bacee260a.jpg",
    "url": "https://www.bilibili.com/video/BV1pknN6rEgv",
    "cid": "42940632261",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "42940632261",
        "title": "hana_mv_v10_studio",
        "duration": 332
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/61/22/42940632261/42940632261-1-192.mp4?e=ig8euxZM2rNcNbRV7zdVhwdlhWdahwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&oi=0x200102503029003200000000c0a87eaf&trid=000063eefe51e89c439e9da13ec908f6040h&mid=0&deadline=1798289967&gen=playurlv3&platform=html5&nbs=1&os=bcache&og=ali&upsig=84cfe1200fb9dea166ae6ccdc594cf33&uparams=e,uipk,oi,trid,mid,deadline,gen,platform,nbs,os,og&cdnid=34901&bvc=vod&nettype=0&bw=859926&lrs=0&V=v3.1.8&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289967
  },
  {
    "id": "video-BV1nKnA6bEPB",
    "bvid": "BV1nKnA6bEPB",
    "title": "【お布団巻き】肾虚萌音卷妈妈的超甜翻唱《这么可爱真是抱歉》",
    "type": "翻唱",
    "date": "2026-10-20",
    "duration": "04:15",
    "tone": "peach",
    "author": "久而山流海",
    "summary": "被萌音卷妈妈萌化了 布団缠身萌态满 软声入梦 卷萌时光 可爱小卷的 以及",
    "cover": "https://i2.hdslb.com/bfs/archive/2f5997681ff405bb5dc91f3294a61017e1a938dd.jpg",
    "url": "https://www.bilibili.com/video/BV1nKnA6bEPB",
    "cid": "42904715560",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "42904715560",
        "title": "【お布団巻き】肾虚萌音卷妈妈的超甜翻唱《这么可爱真是抱歉》",
        "duration": 255
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/60/55/42904715560/42904715560-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&uipk=5&trid=000048b3323677da4437b13b641c8c28faeh&mid=0&og=hw&oi=0x200102503029003200000000c0a87eaf&deadline=1798289968&platform=html5&gen=playurlv3&os=bcache&upsig=5f1b34ae7a91845a98b6daa45f400caf&uparams=e,nbs,uipk,trid,mid,og,oi,deadline,platform,gen,os&cdnid=34901&bvc=vod&nettype=0&bw=392107&lrs=0&V=v3.1.8.0&f=h_0_0&agrr=1&buvid=&build=0&dl=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289968
  },
  {
    "id": "video-BV1MpnG6BEra",
    "bvid": "BV1MpnG6BEra",
    "title": "【お布団巻き】“那种日子，即使是叹息也一直持续着”|《小夜子》翻唱",
    "type": "翻唱",
    "date": "2026-10-18",
    "duration": "04:23",
    "tone": "butter",
    "author": "夕涼見三",
    "summary": "「夕涼見三」发布的翻唱投稿，时长 04:23。",
    "cover": "https://i2.hdslb.com/bfs/archive/ad6a503ef5a463e5a2871dd64af7febf8a78e983.jpg",
    "url": "https://www.bilibili.com/video/BV1MpnG6BEra",
    "cid": "42842655107",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "42842655107",
        "title": "【お布団巻き】“那种日子，即使是叹息也一直持续着”|《小夜子》翻唱",
        "duration": 263
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/07/51/42842655107/42842655107-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&uipk=5&platform=html5&deadline=1798289968&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&og=ali&trid=00009ebbc45754ca417388b2248e7b5235eh&mid=0&upsig=070216aa0d3bded70f876246a938a8a5&uparams=e,nbs,uipk,platform,deadline,oi,gen,os,og,trid,mid&cdnid=34901&bvc=vod&nettype=0&bw=313223&lrs=0&V=v3.1.8.0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289968
  },
  {
    "id": "video-BV1K7p86XEQe",
    "bvid": "BV1K7p86XEQe",
    "title": "【お布団巻き】ゆうべは俺が悪かった",
    "type": "翻唱",
    "date": "2026-10-10",
    "duration": "03:12",
    "tone": "peach",
    "author": "unyako",
    "summary": "很不得劲的一天听到卷宝的歌声逐渐平静下来 非常好深夜治愈卷 喜欢请关注お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/b4eb6db258b05913e366060318f3159039f102f4.jpg",
    "url": "https://www.bilibili.com/video/BV1K7p86XEQe",
    "cid": "42605611839",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "42605611839",
        "title": "【お布団巻き】ゆうべは俺が悪かった",
        "duration": 192
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/39/18/42605611839/42605611839-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&mid=0&platform=html5&os=bcache&nbs=1&uipk=5&deadline=1798289971&trid=000011ab912ec09e4fea815ee813945da27h&gen=playurlv3&og=ali&upsig=e3302ba2259dd329ad7c6b52a78e1353&uparams=e,oi,mid,platform,os,nbs,uipk,deadline,trid,gen,og&cdnid=3805&bvc=vod&nettype=0&bw=390444&lrs=0&V=v3.1.8&f=h_0_0&agrr=1&buvid=&build=0&np=151371867&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289971
  },
  {
    "id": "video-BV13Va56kEHs",
    "bvid": "BV13Va56kEHs",
    "title": "アヤノの幸福理论",
    "type": "翻唱",
    "date": "2026-09-28",
    "duration": "05:30",
    "tone": "peach",
    "author": "幽默肥绒",
    "summary": "「幽默肥绒」发布的翻唱投稿，时长 05:30。",
    "cover": "https://i1.hdslb.com/bfs/archive/1626ec6d7f659a5938d2399a8b5fbea92035d75b.jpg",
    "url": "https://www.bilibili.com/video/BV13Va56kEHs",
    "cid": "42277076997",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "42277076997",
        "title": "アヤノの幸福理论",
        "duration": 330
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/97/69/42277076997/42277076997-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&oi=0x200102503029003200000000c0a87eaf&uipk=5&platform=html5&gen=playurlv3&og=hw&mid=0&deadline=1798289976&os=bcache&trid=00002a8e379c32a045bfa3d936eabeef167h&upsig=d56a0e0cdaf524e83c963e9b9ae1fc29&uparams=e,nbs,oi,uipk,platform,gen,og,mid,deadline,os,trid&cdnid=3803&bvc=vod&nettype=0&bw=374137&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289976
  },
  {
    "id": "video-BV1gVa56kEr4",
    "bvid": "BV1gVa56kEr4",
    "title": "サマータイムレコード",
    "type": "翻唱",
    "date": "2026-09-28",
    "duration": "06:14",
    "tone": "rose",
    "author": "幽默肥绒",
    "summary": "「幽默肥绒」发布的翻唱投稿，时长 06:14。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ccd87228c77307503c58cdcff671592a5ad647a.jpg",
    "url": "https://www.bilibili.com/video/BV1gVa56kEr4",
    "cid": "42277013389",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "42277013389",
        "title": "サマータイムレコード",
        "duration": 374
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/89/33/42277013389/42277013389-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&gen=playurlv3&os=bcache&og=hw&platform=html5&trid=00005cf45e03661343cd964c7ed74ec5aa9h&uipk=5&deadline=1798289976&oi=0x200102503029003200000000c0a87eaf&mid=0&upsig=7b38fbc61c62cbcf34ece9f0e13c2f9b&uparams=e,nbs,gen,os,og,platform,trid,uipk,deadline,oi,mid&cdnid=34901&bvc=vod&nettype=0&bw=412385&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289976
  },
  {
    "id": "video-BV1zraq6QEev",
    "bvid": "BV1zraq6QEev",
    "title": "【お布団巻き】因为一直自我麻痹，才会相信一抹微光|ソラゴト（虚言）",
    "type": "翻唱",
    "date": "2026-09-28",
    "duration": "03:25",
    "tone": "peach",
    "author": "久而山流海",
    "summary": "很难不听哭了TT 布団缠身萌态满 软声入梦 卷萌时光 可爱小卷的 以及",
    "cover": "https://i2.hdslb.com/bfs/archive/90e36c5563d94cabd29ab4552e0827f5c0ef01b1.jpg",
    "url": "https://www.bilibili.com/video/BV1zraq6QEev",
    "cid": "42263707938",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "42263707938",
        "title": "【お布団巻き】因为一直自我麻痹，才会相信一抹微光|ソラゴト（虚言）",
        "duration": 205
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/38/79/42263707938/42263707938-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&os=bcache&deadline=1798289977&trid=0000535f910558a144a2abaf6ad250ba7dah&oi=0x200102503029003200000000c0a87eaf&mid=0&gen=playurlv3&og=ali&platform=html5&uipk=5&nbs=1&upsig=67ac762650c5012a37b34fc69dc84144&uparams=e,os,deadline,trid,oi,mid,gen,og,platform,uipk,nbs&cdnid=42416&bvc=vod&nettype=0&bw=403277&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289977
  },
  {
    "id": "video-BV14WeS6zE6D",
    "bvid": "BV14WeS6zE6D",
    "title": "【お布団巻き】𓆟︎︎▸😴夜长梦多🌙，⌈你就不要想起我⌋◂𓆟︎︎🕸️",
    "type": "翻唱",
    "date": "2026-09-19",
    "duration": "04:15",
    "tone": "peach",
    "author": "久而山流海",
    "summary": "隐藏歌单+1 完全听哭了；； 布団缠身萌态满 软声入梦 卷萌时光 可爱小卷的 以及",
    "cover": "https://i1.hdslb.com/bfs/archive/3389df15aa9c731a4a4f33244005b1bd9a7ca058.jpg",
    "url": "https://www.bilibili.com/video/BV14WeS6zE6D",
    "cid": "42006219361",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "42006219361",
        "title": "【お布団巻き】𓆟︎︎▸😴夜长梦多🌙，⌈你就不要想起我⌋◂𓆟︎︎🕸️",
        "duration": 255
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/61/93/42006219361/42006219361-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=00004190ce2cf87f4443b482d0e18edce00h&nbs=1&os=bcache&mid=0&oi=0x200102503029003200000000c0a87eaf&deadline=1798289981&uipk=5&gen=playurlv3&og=ali&platform=html5&upsig=5cacb59ca6322090589d8fe31c6e46f1&uparams=e,trid,nbs,os,mid,oi,deadline,uipk,gen,og,platform&cdnid=3802&bvc=vod&nettype=0&bw=375258&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&agrr=1&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289981
  },
  {
    "id": "video-BV1C6Yi64Ewz",
    "bvid": "BV1C6Yi64Ewz",
    "title": "【お布団巻き】260913《天狼星的心脏》",
    "type": "翻唱",
    "date": "2026-09-13",
    "duration": "04:52",
    "tone": "peach",
    "author": "失眠小狗Suki",
    "summary": "「失眠小狗Suki」发布的翻唱投稿，时长 04:52。",
    "cover": "https://i2.hdslb.com/bfs/archive/c1659dd4628f48a65544b0412187e36e8c9c97d0.jpg",
    "url": "https://www.bilibili.com/video/BV1C6Yi64Ewz",
    "cid": "41859417073",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41859417073",
        "title": "【お布団巻き】260913《天狼星的心脏》",
        "duration": 292
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/73/70/41859417073/41859417073-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&os=bcache&og=hw&nbs=1&uipk=5&oi=0x200102503029003200000000c0a87eaf&platform=html5&gen=playurlv3&deadline=1798289984&trid=0000fe02b34ae8234c29a4e12466a33f046h&upsig=4b979f4b0a827ed351d1772636a21036&uparams=e,mid,os,og,nbs,uipk,oi,platform,gen,deadline,trid&cdnid=3803&bvc=vod&nettype=0&bw=541896&lrs=0&V=v3.1.8.0&np=151371867&agrr=1&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289984
  },
  {
    "id": "video-BV1XTY86RECr",
    "bvid": "BV1XTY86RECr",
    "title": "【お布団巻き】birthday",
    "type": "翻唱",
    "date": "2026-09-10",
    "duration": "05:30",
    "tone": "rose",
    "author": "unyako",
    "summary": "birthday for me 对我意义很深的一首歌切 非常好深夜治愈卷 喜欢请关注お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/503c9ac2e91f4977e5b62f84ced17f093f48ec6a.jpg",
    "url": "https://www.bilibili.com/video/BV1XTY86RECr",
    "cid": "41738309224",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41738309224",
        "title": "【お布団巻き】birthday",
        "duration": 330
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/24/92/41738309224/41738309224-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&os=bcache&platform=html5&trid=0000425cf1d09cc14caaae6d288955e523bh&mid=0&deadline=1798289986&nbs=1&uipk=5&gen=playurlv3&og=hw&upsig=979a4fb46e0a83c409c8ea16cfc725c0&uparams=e,oi,os,platform,trid,mid,deadline,nbs,uipk,gen,og&cdnid=3803&bvc=vod&nettype=0&bw=386920&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&agrr=1&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289986
  },
  {
    "id": "video-BV1XTY86REZe",
    "bvid": "BV1XTY86REZe",
    "title": "【お布団巻き】8月31日",
    "type": "翻唱",
    "date": "2026-09-10",
    "duration": "03:18",
    "tone": "sage",
    "author": "unyako",
    "summary": "卷宝生日当天唱的很有意义的一版！ 非常好深夜治愈卷 喜欢请关注お布団巻き",
    "cover": "https://i2.hdslb.com/bfs/archive/503c9ac2e91f4977e5b62f84ced17f093f48ec6a.jpg",
    "url": "https://www.bilibili.com/video/BV1XTY86REZe",
    "cid": "41738306655",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41738306655",
        "title": "【お布団巻き】8月31日",
        "duration": 198
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/55/66/41738306655/41738306655-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&trid=0000a734a41576434db391d2ae1b10151c2h&mid=0&gen=playurlv3&os=bcache&og=ali&nbs=1&deadline=1798289986&uipk=5&oi=0x200102503029003200000000c0a87eaf&upsig=f04556f278b4461576fb36d0889b7099&uparams=e,platform,trid,mid,gen,os,og,nbs,deadline,uipk,oi&cdnid=3806&bvc=vod&nettype=0&bw=754168&lrs=0&V=v3.1.8&dl=0&f=h_0_0&agrr=1&buvid=&build=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289986
  },
  {
    "id": "video-BV1Sxbu67E4L",
    "bvid": "BV1Sxbu67E4L",
    "title": "【お布団巻き】🌠牵了手就算约定，但 |亲爱的，那不是爱情|✨💫",
    "type": "翻唱",
    "date": "2026-09-08",
    "duration": "04:16",
    "tone": "peach",
    "author": "久而山流海",
    "summary": "隐藏歌单；；听得泪汪汪的 布団缠身萌态满 软声入梦 卷萌时光 可爱小卷的 以及",
    "cover": "https://i1.hdslb.com/bfs/archive/43b603ab08fc3ea31fbaf43454b5cae1487f6a0c.jpg",
    "url": "https://www.bilibili.com/video/BV1Sxbu67E4L",
    "cid": "41677423295",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41677423295",
        "title": "【お布団巻き】🌠牵了手就算约定，但 |亲爱的，那不是爱情|✨💫",
        "duration": 256
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/95/32/41677423295/41677423295-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=00004f731402bb67456ea5568bf85ac4f5eh&mid=0&os=bcache&deadline=1798289987&uipk=5&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&og=ali&nbs=1&platform=html5&upsig=a28e6b536814a666591bd90e88856ab8&uparams=e,trid,mid,os,deadline,uipk,oi,gen,og,nbs,platform&cdnid=3802&bvc=vod&nettype=0&bw=397901&lrs=0&V=v3.1.8&np=151371867&build=0&dl=0&f=h_0_0&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289987
  },
  {
    "id": "video-BV1prtx6EEN8",
    "bvid": "BV1prtx6EEN8",
    "title": "恋音と雨空「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-31",
    "duration": "05:14",
    "tone": "sage",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 05:14。",
    "cover": "https://i0.hdslb.com/bfs/archive/a50ca59ab22009b400cc0e87007a5e11aa456ca5.jpg",
    "url": "https://www.bilibili.com/video/BV1prtx6EEN8",
    "cid": "41450409554",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41450409554",
        "title": "恋音と雨空「お布団巻き」",
        "duration": 314
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/54/95/41450409554/41450409554-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&og=ali&oi=0x200102503029003200000000c0a87eaf&trid=00001cbc59adaec84d0d85c73f8125203d6h&nbs=1&mid=0&deadline=1798289992&uipk=5&platform=html5&gen=playurlv3&os=bcache&upsig=a1f510ec8a4f0d5caea1952f55b3ffb4&uparams=e,og,oi,trid,nbs,mid,deadline,uipk,platform,gen,os&cdnid=34902&bvc=vod&nettype=0&bw=367643&lrs=0&V=v3.1.8.0&f=h_0_0&agrr=1&buvid=&build=0&dl=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289992
  },
  {
    "id": "video-BV1Crtx6EE3b",
    "bvid": "BV1Crtx6EE3b",
    "title": "優しい恋人「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-31",
    "duration": "05:37",
    "tone": "rose",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 05:37。",
    "cover": "https://i0.hdslb.com/bfs/archive/4c625a4b1bd6e86bf401df830b4fbd1df642b727.jpg",
    "url": "https://www.bilibili.com/video/BV1Crtx6EE3b",
    "cid": "41450409897",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41450409897",
        "title": "優しい恋人「お布団巻き」",
        "duration": 337
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/97/98/41450409897/41450409897-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&oi=0x200102503029003200000000c0a87eaf&deadline=1798289992&platform=html5&trid=00007efba08d85d144ea8f2224e46f0ca33h&mid=0&og=hw&nbs=1&gen=playurlv3&os=bcache&upsig=4bb639d17429229ee607e8bd7a45aaf6&uparams=e,uipk,oi,deadline,platform,trid,mid,og,nbs,gen,os&cdnid=3805&bvc=vod&nettype=0&bw=357785&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&np=151371867&f=h_0_0&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289992
  },
  {
    "id": "video-BV1Artx6EEuu",
    "bvid": "BV1Artx6EEuu",
    "title": "約束「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-31",
    "duration": "04:48",
    "tone": "rose",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:48。",
    "cover": "https://i2.hdslb.com/bfs/archive/e633e66321f602aff7b5205bb1d26ea0a1696350.jpg",
    "url": "https://www.bilibili.com/video/BV1Artx6EEuu",
    "cid": "41450471618",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41450471618",
        "title": "約束「お布団巻き」",
        "duration": 288
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/18/16/41450471618/41450471618-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798289993&og=cos&nbs=1&platform=html5&mid=0&gen=playurlv3&os=bcache&oi=0x200102503029003200000000c0a87eaf&uipk=5&trid=0000903acbd70a0c4470ad8c41ac820aebeh&upsig=67e3d0fdb6093165d6293b252df08413&uparams=e,deadline,og,nbs,platform,mid,gen,os,oi,uipk,trid&cdnid=42416&bvc=vod&nettype=0&bw=342193&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289993
  },
  {
    "id": "video-BV1prtx6EELV",
    "bvid": "BV1prtx6EELV",
    "title": "向日葵「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-31",
    "duration": "03:59",
    "tone": "rose",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 03:59。",
    "cover": "https://i2.hdslb.com/bfs/archive/387c2707b47a32057f2d7041b62138d769958c01.jpg",
    "url": "https://www.bilibili.com/video/BV1prtx6EELV",
    "cid": "41450409702",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41450409702",
        "title": "向日葵「お布団巻き」",
        "duration": 239
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/02/97/41450409702/41450409702-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798289993&nbs=1&uipk=5&oi=0x200102503029003200000000c0a87eaf&platform=html5&mid=0&gen=playurlv3&os=bcache&trid=00007696e341a39946dead10dc7059ee69ch&og=ali&upsig=33f60394b67815a921068400539c5bd3&uparams=e,deadline,nbs,uipk,oi,platform,mid,gen,os,trid,og&cdnid=3804&bvc=vod&nettype=0&bw=316949&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289993
  },
  {
    "id": "video-BV1Crtx6EEKn",
    "bvid": "BV1Crtx6EEKn",
    "title": "サリシノハラ（离去之原）「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-31",
    "duration": "04:25",
    "tone": "butter",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:25。",
    "cover": "https://i1.hdslb.com/bfs/archive/d6ac0ddfc856c08a86540cf5e74c2ea695ccf1f3.jpg",
    "url": "https://www.bilibili.com/video/BV1Crtx6EEKn",
    "cid": "41450409221",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41450409221",
        "title": "サリシノハラ（离去之原）「お布団巻き」",
        "duration": 265
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/21/92/41450409221/41450409221-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&trid=000047c8e2481ca94c80ae6fc5280e74f6bh&mid=0&deadline=1798289994&nbs=1&uipk=5&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&og=hw&upsig=1a4723f577b2a1cce249c71e6cee730a&uparams=e,platform,trid,mid,deadline,nbs,uipk,oi,gen,os,og&cdnid=3803&bvc=vod&nettype=0&bw=335147&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&agrr=1&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289994
  },
  {
    "id": "video-BV1wrtx6EEpL",
    "bvid": "BV1wrtx6EEpL",
    "title": "君が好きです「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-31",
    "duration": "03:08",
    "tone": "rose",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 03:08。",
    "cover": "https://i0.hdslb.com/bfs/archive/a1209a0c3db154652e17e6ba9c450070157120df.jpg",
    "url": "https://www.bilibili.com/video/BV1wrtx6EEpL",
    "cid": "41450409354",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41450409354",
        "title": "君が好きです「お布団巻き」",
        "duration": 188
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/54/93/41450409354/41450409354-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&os=bcache&oi=0x200102503029003200000000c0a87eaf&uipk=5&trid=00009f9b9f1693b0410e833139494dd075bh&og=cos&nbs=1&platform=html5&mid=0&deadline=1798289994&upsig=7bb60d2c4ffbfd810f889d8eefd386ae&uparams=e,gen,os,oi,uipk,trid,og,nbs,platform,mid,deadline&cdnid=34902&bvc=vod&nettype=0&bw=356694&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289994
  },
  {
    "id": "video-BV1rr8S6pE7H",
    "bvid": "BV1rr8S6pE7H",
    "title": "致最重要之人的一份禮物.",
    "type": "翻唱",
    "date": "2026-08-31",
    "duration": "03:37",
    "tone": "butter",
    "author": "花束をあげたい",
    "summary": "原詞、曲：DATEKEN covervocal：花束をあげたい Mix： 剪輯： Art by： 出演： 誕生日おめでとう、お布団巻き。一番大切な友達",
    "cover": "https://i1.hdslb.com/bfs/archive/bf97a5b95847bb4603791dec86304dcfa0e70a1f.jpg",
    "url": "https://www.bilibili.com/video/BV1rr8S6pE7H",
    "cid": "41268674839",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41268674839",
        "title": "1787703387201",
        "duration": 217
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/39/48/41268674839/41268674839-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&uipk=5&trid=00002eb971fe1ec94c6482033af32b25453h&mid=0&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&og=hw&platform=html5&deadline=1798289996&os=bcache&upsig=0dd8200b908c543f3df47facba3ee1d2&uparams=e,nbs,uipk,trid,mid,oi,gen,og,platform,deadline,os&cdnid=34902&bvc=vod&nettype=0&bw=386649&lrs=0&V=v3.1.8&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289996
  },
  {
    "id": "video-BV1ny4k64EdX",
    "bvid": "BV1ny4k64EdX",
    "title": "【お布団巻き】“你给的爱要丢向何处才好？”《天之弱》",
    "type": "翻唱",
    "date": "2026-08-29",
    "duration": "04:26",
    "tone": "rose",
    "author": "久而山流海",
    "summary": "天性の弱虫さ 布団缠身萌态满 软声入梦 卷萌时光 可爱小卷的 以及",
    "cover": "https://i2.hdslb.com/bfs/archive/f324e7d30d0c500d638dc9ae47f15116c32a7424.jpg",
    "url": "https://www.bilibili.com/video/BV1ny4k64EdX",
    "cid": "41383755904",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41383755904",
        "title": "【お布団巻き】“你给的爱要丢向何处才好？”《天之弱》",
        "duration": 266
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/04/59/41383755904/41383755904-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&uipk=5&oi=0x200102503029003200000000c0a87eaf&mid=0&deadline=1798289996&os=bcache&platform=html5&trid=0000f7ba1366c4734f3e9bc0d2f9bc0597ch&gen=playurlv3&og=cos&upsig=a1459abff9242a73cb64a1a3cbd88f55&uparams=e,nbs,uipk,oi,mid,deadline,os,platform,trid,gen,og&cdnid=3803&bvc=vod&nettype=0&bw=289636&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289996
  },
  {
    "id": "video-BV1Hh8R6vEZP",
    "bvid": "BV1Hh8R6vEZP",
    "title": "天ノ弱（天之弱）「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-27",
    "duration": "04:29",
    "tone": "rose",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:29。",
    "cover": "https://i2.hdslb.com/bfs/archive/cdcebcec7738d9d7050e0a44f671a036ff7cd63f.jpg",
    "url": "https://www.bilibili.com/video/BV1Hh8R6vEZP",
    "cid": "41295610477",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41295610477",
        "title": "天ノ弱（天之弱）「お布団巻き」",
        "duration": 269
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/77/04/41295610477/41295610477-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=00000ded49dec2484676847716950e40a8eh&deadline=1798289998&nbs=1&mid=0&uipk=5&os=bcache&platform=html5&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&og=hw&upsig=abf91737ea76a0951b9b820700c52738&uparams=e,trid,deadline,nbs,mid,uipk,os,platform,oi,gen,og&cdnid=3802&bvc=vod&nettype=0&bw=390352&lrs=0&V=v3.1.8&agrr=1&np=151371867&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289998
  },
  {
    "id": "video-BV1ph8R6iEEQ",
    "bvid": "BV1ph8R6iEEQ",
    "title": "me me she「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-27",
    "duration": "04:41",
    "tone": "rose",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:41。",
    "cover": "https://i0.hdslb.com/bfs/archive/1695c74d47bb67dee7cc93931b7f9b9fbdf61c72.jpg",
    "url": "https://www.bilibili.com/video/BV1ph8R6iEEQ",
    "cid": "41295547906",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41295547906",
        "title": "me me she「お布団巻き」",
        "duration": 281
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/06/79/41295547906/41295547906-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&mid=0&nbs=1&oi=0x200102503029003200000000c0a87eaf&trid=000043886c8e095849dd95a3b49bc0b5bc2h&gen=playurlv3&og=hw&deadline=1798289998&platform=html5&os=bcache&upsig=6f401879eb920553c179fa3b8120e22c&uparams=e,uipk,mid,nbs,oi,trid,gen,og,deadline,platform,os&cdnid=3806&bvc=vod&nettype=0&bw=410196&lrs=0&V=v3.1.8&dl=0&f=h_0_0&agrr=1&np=151371867&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289998
  },
  {
    "id": "video-BV1Hh8R6vEQC",
    "bvid": "BV1Hh8R6vEQC",
    "title": "打上花火「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-26",
    "duration": "04:44",
    "tone": "butter",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:44。",
    "cover": "https://i0.hdslb.com/bfs/archive/1d215aece32cc928b8c737786f0a37a3d6ccb303.jpg",
    "url": "https://www.bilibili.com/video/BV1Hh8R6vEQC",
    "cid": "41295548369",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41295548369",
        "title": "打上花火「お布団巻き」",
        "duration": 284
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/69/83/41295548369/41295548369-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&og=ali&uipk=5&oi=0x200102503029003200000000c0a87eaf&platform=html5&trid=00003245f68e025d47c5bd69b5363066a24h&mid=0&deadline=1798289999&gen=playurlv3&os=bcache&upsig=fc15dc11ed4503de76a8c4ec3b62ca33&uparams=e,nbs,og,uipk,oi,platform,trid,mid,deadline,gen,os&cdnid=3802&bvc=vod&nettype=0&bw=372556&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289999
  },
  {
    "id": "video-BV1Hh8R6vEJZ",
    "bvid": "BV1Hh8R6vEJZ",
    "title": "バイ・マイ・サイド (在我身边 By My Side)「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-26",
    "duration": "04:43",
    "tone": "butter",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:43。",
    "cover": "https://i0.hdslb.com/bfs/archive/9280a3d3616e79b4298d4e7ac378557ad21c646e.jpg",
    "url": "https://www.bilibili.com/video/BV1Hh8R6vEJZ",
    "cid": "41295548120",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41295548120",
        "title": "バイ・マイ・サイド (在我身边 By My Side)「お布団巻き」",
        "duration": 283
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/20/81/41295548120/41295548120-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&nbs=1&trid=0000b9446052cefa4e0391687810230200bh&oi=0x200102503029003200000000c0a87eaf&deadline=1798290000&os=bcache&og=ali&uipk=5&platform=html5&gen=playurlv3&upsig=7b09ea5f0ae4e6294e066ce2216cd579&uparams=e,mid,nbs,trid,oi,deadline,os,og,uipk,platform,gen&cdnid=3804&bvc=vod&nettype=0&bw=412576&lrs=0&V=v3.1.8&agrr=1&buvid=&np=151371867&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290000
  },
  {
    "id": "video-BV1Hh8R6vEZA",
    "bvid": "BV1Hh8R6vEZA",
    "title": "晚餐歌「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-26",
    "duration": "03:35",
    "tone": "butter",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 03:35。",
    "cover": "https://i0.hdslb.com/bfs/archive/8f7f316c0fc3660fbd5665ffae133363d065ab85.jpg",
    "url": "https://www.bilibili.com/video/BV1Hh8R6vEZA",
    "cid": "41295610622",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41295610622",
        "title": "晚餐歌「お布団巻き」",
        "duration": 215
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/22/06/41295610622/41295610622-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&deadline=1798290000&nbs=1&oi=0x200102503029003200000000c0a87eaf&trid=0000e0d77fe23b0e4aac89415eeaada7fc7h&gen=playurlv3&os=bcache&og=cos&platform=html5&uipk=5&upsig=b0c7a72414163d58a16cfd51fb88165f&uparams=e,mid,deadline,nbs,oi,trid,gen,os,og,platform,uipk&cdnid=3808&bvc=vod&nettype=0&bw=416851&lrs=0&V=v3.1.8&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290000
  },
  {
    "id": "video-BV1Hh8R6vEni",
    "bvid": "BV1Hh8R6vEni",
    "title": "夏が終わったら（当夏天结束时）「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-26",
    "duration": "04:00",
    "tone": "peach",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:00。",
    "cover": "https://i1.hdslb.com/bfs/archive/a86def8f38ef545b5f8a8685af34cb740adc17a4.jpg",
    "url": "https://www.bilibili.com/video/BV1Hh8R6vEni",
    "cid": "41295610984",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41295610984",
        "title": "夏が終わったら（当夏天结束时）「お布団巻き」",
        "duration": 240
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/84/09/41295610984/41295610984-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&platform=html5&trid=00006435016aa296490babe2f109954768bh&mid=0&nbs=1&oi=0x200102503029003200000000c0a87eaf&deadline=1798290001&os=bcache&gen=playurlv3&og=hw&upsig=508c54053746a64fdc1d90704cb3e62a&uparams=e,uipk,platform,trid,mid,nbs,oi,deadline,os,gen,og&cdnid=3805&bvc=vod&nettype=0&bw=361926&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&agrr=1&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290001
  },
  {
    "id": "video-BV1wh8R6iEP8",
    "bvid": "BV1wh8R6iEP8",
    "title": "花に亡霊 (花上亡灵)「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-26",
    "duration": "04:06",
    "tone": "sage",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:06。",
    "cover": "https://i2.hdslb.com/bfs/archive/00476d378858cd8b1d00a52ddf13e166a31d93bc.jpg",
    "url": "https://www.bilibili.com/video/BV1wh8R6iEP8",
    "cid": "41295610033",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41295610033",
        "title": "花に亡霊 (花上亡灵)「お布団巻き」",
        "duration": 246
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/33/00/41295610033/41295610033-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290001&uipk=5&platform=html5&trid=00005587ef33dac24533842e307eea9fd50h&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&mid=0&og=cos&nbs=1&upsig=b8ad78a430d23c19035218a5b32a908d&uparams=e,deadline,uipk,platform,trid,oi,gen,os,mid,og,nbs&cdnid=34902&bvc=vod&nettype=0&bw=395683&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290001
  },
  {
    "id": "video-BV1Hh8R6vEQf",
    "bvid": "BV1Hh8R6vEQf",
    "title": "GALLOWS BELL「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-26",
    "duration": "03:46",
    "tone": "sage",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 03:46。",
    "cover": "https://i0.hdslb.com/bfs/archive/8d805d6a695f8387a05dc4671e852bf0004ad409.jpg",
    "url": "https://www.bilibili.com/video/BV1Hh8R6vEQf",
    "cid": "41295547628",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41295547628",
        "title": "GALLOWS BELL「お布団巻き」",
        "duration": 226
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/28/76/41295547628/41295547628-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&deadline=1798290002&oi=0x200102503029003200000000c0a87eaf&platform=html5&uipk=5&trid=0000322a08464b8047138d611c98e161587h&nbs=1&gen=playurlv3&os=bcache&og=hw&upsig=83c01dc68800a39b04cf703af1cf0342&uparams=e,mid,deadline,oi,platform,uipk,trid,nbs,gen,os,og&cdnid=42416&bvc=vod&nettype=0&bw=384546&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290002
  },
  {
    "id": "video-BV1PH8a6VE6M",
    "bvid": "BV1PH8a6VE6M",
    "title": "ここにいなくていいよ。",
    "type": "翻唱",
    "date": "2026-08-24",
    "duration": "03:58",
    "tone": "sage",
    "author": "お布団巻き",
    "summary": "「お布団巻き」发布的翻唱投稿，时长 03:58。",
    "cover": "https://i2.hdslb.com/bfs/archive/ebb9d68a8499b7ad45dca545533e1b9ae1259805.png",
    "url": "https://www.bilibili.com/video/BV1PH8a6VE6M",
    "cid": "41202093909",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41202093909",
        "title": "「夜の化け物って誰か倒せますか」",
        "duration": 238
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/09/39/41202093909/41202093909-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&og=cos&oi=0x200102503029003200000000c0a87eaf&deadline=1798290003&nbs=1&platform=html5&gen=playurlv3&os=bcache&uipk=5&trid=0000f21193d3af5e4fa091c8c8b2bb44a42h&upsig=911c7360bfd29b1fed37d56199a7652d&uparams=e,mid,og,oi,deadline,nbs,platform,gen,os,uipk,trid&cdnid=3806&bvc=vod&nettype=0&bw=183809&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290003
  },
  {
    "id": "video-BV12tbr6KEdP",
    "bvid": "BV12tbr6KEdP",
    "title": "サリシノハラ（离去之原）「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-18",
    "duration": "04:27",
    "tone": "peach",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:27。",
    "cover": "https://i0.hdslb.com/bfs/archive/ef88220c84c57be0c6ce89f6d055f6798a11b0e3.jpg",
    "url": "https://www.bilibili.com/video/BV12tbr6KEdP",
    "cid": "41016233855",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41016233855",
        "title": "サリシノハラ（离去之原）「お布団巻き」",
        "duration": 267
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/55/38/41016233855/41016233855-1-192.mp4?e=ig8euxZM2rNcNbRghWdVhwdlhWN1hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&os=bcache&og=cos&nbs=1&trid=00004930d7fd82184b1a8635d46103d4deeh&mid=0&gen=playurlv3&uipk=5&oi=0x200102503029003200000000c0a87eaf&platform=html5&deadline=1798290006&upsig=53b1bc9ea33b6b9746bd97d09b911150&uparams=e,os,og,nbs,trid,mid,gen,uipk,oi,platform,deadline&cdnid=3803&bvc=vod&nettype=0&bw=977880&lrs=0&V=v3.1.8.0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290006
  },
  {
    "id": "video-BV1Ttbr6TECZ",
    "bvid": "BV1Ttbr6TECZ",
    "title": "香水「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-18",
    "duration": "04:12",
    "tone": "peach",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:12。",
    "cover": "https://i2.hdslb.com/bfs/archive/f150d314e92d809b55e2a9afe03c7fa1fd016f26.jpg",
    "url": "https://www.bilibili.com/video/BV1Ttbr6TECZ",
    "cid": "41016298978",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41016298978",
        "title": "香水「お布団巻き」",
        "duration": 252
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/78/89/41016298978/41016298978-1-192.mp4?e=ig8euxZM2rNcNbR1nWdVhwdlhWRHhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&os=bcache&og=hw&platform=html5&gen=playurlv3&trid=0000c95719a6fac149908f2648b193db499h&deadline=1798290007&nbs=1&uipk=5&oi=0x200102503029003200000000c0a87eaf&upsig=dfcaad2b6b4a65b20d2b4f30c57db672&uparams=e,mid,os,og,platform,gen,trid,deadline,nbs,uipk,oi&cdnid=3803&bvc=vod&nettype=0&bw=958551&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290007
  },
  {
    "id": "video-BV1Ttbr6TEE5",
    "bvid": "BV1Ttbr6TEE5",
    "title": "花と記憶（花与记忆）「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-18",
    "duration": "05:30",
    "tone": "peach",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 05:30。",
    "cover": "https://i0.hdslb.com/bfs/archive/287f3f866083b601335484d7ccc8fe6bcd8d6296.jpg",
    "url": "https://www.bilibili.com/video/BV1Ttbr6TEE5",
    "cid": "41016297382",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41016297382",
        "title": "花と記憶（花与记忆）「お布団巻き」",
        "duration": 330
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/82/73/41016297382/41016297382-1-192.mp4?e=ig8euxZM2rNcNbR17bdVhwdlhWRjhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290059&uipk=5&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&og=ali&mid=0&nbs=1&trid=0000a94cdafc2970457189185f1addae3d9h&platform=html5&upsig=bd80595be08630b5493e8ba5715eb521&uparams=e,deadline,uipk,oi,gen,os,og,mid,nbs,trid,platform&cdnid=3806&bvc=vod&nettype=0&bw=933243&lrs=0&V=v3.1.8&np=151371867&buvid=&build=0&dl=0&f=h_0_0&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290059
  },
  {
    "id": "video-BV1mtbr6KEsw",
    "bvid": "BV1mtbr6KEsw",
    "title": "夏が終わったら（夏日结束之后）「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-18",
    "duration": "03:59",
    "tone": "sage",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 03:59。",
    "cover": "https://i1.hdslb.com/bfs/archive/131a49c9ec6f7126bd83f74e2004cc9aeed31941.jpg",
    "url": "https://www.bilibili.com/video/BV1mtbr6KEsw",
    "cid": "41016298703",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41016298703",
        "title": "夏が終わったら（夏日结束之后）「お布団巻き」",
        "duration": 239
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/03/87/41016298703/41016298703-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&mid=0&os=bcache&og=hw&deadline=1798290059&oi=0x200102503029003200000000c0a87eaf&trid=000049b450c2ccbf4990b6770557a4836d8h&gen=playurlv3&uipk=5&platform=html5&upsig=07d26c4f262aeeb03b386eef311e6a22&uparams=e,nbs,mid,os,og,deadline,oi,trid,gen,uipk,platform&cdnid=42415&bvc=vod&nettype=0&bw=327480&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290059
  },
  {
    "id": "video-BV1mtbr6NEuc",
    "bvid": "BV1mtbr6NEuc",
    "title": "バイ・マイ・サイド (在我身边 By My Side)「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-18",
    "duration": "04:41",
    "tone": "butter",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:41。",
    "cover": "https://i2.hdslb.com/bfs/archive/bae14355f695e37999ac4b992fb4284a67025638.jpg",
    "url": "https://www.bilibili.com/video/BV1mtbr6NEuc",
    "cid": "41016296145",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41016296145",
        "title": "バイ・マイ・サイド (在我身边 By My Side)「お布団巻き」",
        "duration": 281
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/45/61/41016296145/41016296145-1-192.mp4?e=ig8euxZM2rNcNbRghbdVhwdlhWNghwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290060&platform=html5&trid=0000004f14347d014f51b9f1733219fedc5h&mid=0&oi=0x200102503029003200000000c0a87eaf&uipk=5&gen=playurlv3&os=bcache&nbs=1&og=cos&upsig=ba4783a5275d65391ef0410551986e8c&uparams=e,deadline,platform,trid,mid,oi,uipk,gen,os,nbs,og&cdnid=3806&bvc=vod&nettype=0&bw=978687&lrs=0&V=v3.1.8.0&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290060
  },
  {
    "id": "video-BV1mtbr6KEiX",
    "bvid": "BV1mtbr6KEiX",
    "title": "Alice「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-18",
    "duration": "03:54",
    "tone": "sage",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 03:54。",
    "cover": "https://i2.hdslb.com/bfs/archive/32cd0ea4952c734727528b506e74e8d3726b5aa0.jpg",
    "url": "https://www.bilibili.com/video/BV1mtbr6KEiX",
    "cid": "41016232959",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41016232959",
        "title": "Alice「お布団巻き」",
        "duration": 234
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/59/29/41016232959/41016232959-1-192.mp4?e=ig8euxZM2rNcNbR1hbdVhwdlhWRghwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&trid=00006eec29973193465685a1274e2f89638h&deadline=1798290060&mid=0&nbs=1&os=bcache&platform=html5&uipk=5&gen=playurlv3&og=ali&upsig=eb200c4a1a73241f1eede68b472d75af&uparams=e,oi,trid,deadline,mid,nbs,os,platform,uipk,gen,og&cdnid=3803&bvc=vod&nettype=0&bw=907472&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290060
  },
  {
    "id": "video-BV1Ttbr6TE2H",
    "bvid": "BV1Ttbr6TE2H",
    "title": "99次我爱他「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-18",
    "duration": "03:31",
    "tone": "rose",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 03:31。",
    "cover": "https://i1.hdslb.com/bfs/archive/b03bd4ff325479a22b8b4b271258faf56d82147b.jpg",
    "url": "https://www.bilibili.com/video/BV1Ttbr6TE2H",
    "cid": "41016232279",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41016232279",
        "title": "99次我爱他「お布団巻き」",
        "duration": 211
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/79/22/41016232279/41016232279-1-192.mp4?e=ig8euxZM2rNcNbRg7wdVhwdlhWNMhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&os=bcache&og=hw&oi=0x200102503029003200000000c0a87eaf&mid=0&gen=playurlv3&deadline=1798290061&nbs=1&trid=0000a7643608640441418fe1c4e5a84d3a4h&uipk=5&platform=html5&upsig=146d1b04a8817cb117fc48d7a5acdd2b&uparams=e,os,og,oi,mid,gen,deadline,nbs,trid,uipk,platform&cdnid=3807&bvc=vod&nettype=0&bw=998733&lrs=0&V=v3.1.8&agrr=0&buvid=&build=0&dl=0&np=151371867&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290061
  },
  {
    "id": "video-BV1bEu467EHC",
    "bvid": "BV1bEu467EHC",
    "title": "銀色飛行船「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-07",
    "duration": "06:56",
    "tone": "butter",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 06:56。",
    "cover": "https://i0.hdslb.com/bfs/archive/6fae831de500555d42f28b88f5a03ed6cfb5ebdf.jpg",
    "url": "https://www.bilibili.com/video/BV1bEu467EHC",
    "cid": "40675051522",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40675051522",
        "title": "銀色飛行船「お布団巻き」",
        "duration": 416
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/22/15/40675051522/40675051522-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&og=cos&platform=html5&mid=0&oi=0x200102503029003200000000c0a87eaf&uipk=5&nbs=1&trid=0000028417123b3541229b0f7c4849b5159h&deadline=1798290072&gen=playurlv3&os=bcache&upsig=4d17dc81dfd1566d38f08ef57819f5b7&uparams=e,og,platform,mid,oi,uipk,nbs,trid,deadline,gen,os&cdnid=3808&bvc=vod&nettype=0&bw=378351&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&np=151371867&f=h_0_0&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290072
  },
  {
    "id": "video-BV1SEu467EiZ",
    "bvid": "BV1SEu467EiZ",
    "title": "夏霞「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-07",
    "duration": "03:46",
    "tone": "butter",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 03:46。",
    "cover": "https://i1.hdslb.com/bfs/archive/962e721d51938fe3e5b442788fa7bfa1783ef25b.jpg",
    "url": "https://www.bilibili.com/video/BV1SEu467EiZ",
    "cid": "40675051237",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40675051237",
        "title": "夏霞「お布団巻き」",
        "duration": 226
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/37/12/40675051237/40675051237-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&mid=0&uipk=5&gen=playurlv3&os=bcache&oi=0x200102503029003200000000c0a87eaf&platform=html5&trid=00004de414b8303f435e8a95209eab723dch&deadline=1798290073&og=hw&upsig=82dced432f96b6eb594bc21603a2fe67&uparams=e,nbs,mid,uipk,gen,os,oi,platform,trid,deadline,og&cdnid=3805&bvc=vod&nettype=0&bw=403816&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290073
  },
  {
    "id": "video-BV1gEu46EEgt",
    "bvid": "BV1gEu46EEgt",
    "title": "春泥棒「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-07",
    "duration": "04:47",
    "tone": "peach",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:47。",
    "cover": "https://i0.hdslb.com/bfs/archive/fefff11279171caa3cef1b6d436fee988a3a92ff.jpg",
    "url": "https://www.bilibili.com/video/BV1gEu46EEgt",
    "cid": "40675051151",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40675051151",
        "title": "春泥棒「お布団巻き」",
        "duration": 287
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/51/11/40675051151/40675051151-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&trid=000030077da9c691469e887e5bcbbd3b1e8h&deadline=1798290074&gen=playurlv3&os=bcache&oi=0x200102503029003200000000c0a87eaf&mid=0&nbs=1&og=hw&uipk=5&upsig=70897acd2802d57b7f4653ee655de678&uparams=e,platform,trid,deadline,gen,os,oi,mid,nbs,og,uipk&cdnid=42416&bvc=vod&nettype=0&bw=400529&lrs=0&V=v3.1.8.0&agrr=0&buvid=&np=151371867&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290074
  },
  {
    "id": "video-BV1bEu467EpK",
    "bvid": "BV1bEu467EpK",
    "title": "爆弾魔「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-07",
    "duration": "03:35",
    "tone": "sage",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 03:35。",
    "cover": "https://i2.hdslb.com/bfs/archive/7924653f4a892378524e243ebe6b3278328854ee.jpg",
    "url": "https://www.bilibili.com/video/BV1bEu467EpK",
    "cid": "40675050868",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40675050868",
        "title": "爆弾魔「お布団巻き」",
        "duration": 215
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/68/08/40675050868/40675050868-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&uipk=5&deadline=1798290074&os=bcache&og=hw&nbs=1&trid=0000c0ae72d9819c4a07b554743f087f275h&oi=0x200102503029003200000000c0a87eaf&mid=0&gen=playurlv3&upsig=1454ac86d6e2049960585c0c9b9dc8b6&uparams=e,platform,uipk,deadline,os,og,nbs,trid,oi,mid,gen&cdnid=3808&bvc=vod&nettype=0&bw=372764&lrs=0&V=v3.1.8&agrr=0&buvid=&build=0&dl=0&np=151371867&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290074
  },
  {
    "id": "video-BV1bEu467EzZ",
    "bvid": "BV1bEu467EzZ",
    "title": "シリウスの心臓（天狼星的心脏）「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-07",
    "duration": "04:53",
    "tone": "butter",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:53。",
    "cover": "https://i0.hdslb.com/bfs/archive/06e15d326c0effbefcb406761f527db737817c85.jpg",
    "url": "https://www.bilibili.com/video/BV1bEu467EzZ",
    "cid": "40675050784",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40675050784",
        "title": "シリウスの心臓（天狼星的心脏）「お布団巻き」",
        "duration": 293
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/84/07/40675050784/40675050784-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290074&uipk=5&trid=0000efa845c7bfcb478398333d32b93bb47h&os=bcache&og=hw&nbs=1&platform=html5&mid=0&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&upsig=e20cae67dc6bb0731f6883ca0e1f5e85&uparams=e,deadline,uipk,trid,os,og,nbs,platform,mid,oi,gen&cdnid=3807&bvc=vod&nettype=0&bw=399057&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290074
  },
  {
    "id": "video-BV1bEu467Exm",
    "bvid": "BV1bEu467Exm",
    "title": "あたしを彼女にしたいなら（如果想要我做你女朋友的话）「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-07",
    "duration": "04:03",
    "tone": "rose",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:03。",
    "cover": "https://i0.hdslb.com/bfs/archive/c9645fdc9ff3107f9466f48819de72e2bb166513.jpg",
    "url": "https://www.bilibili.com/video/BV1bEu467Exm",
    "cid": "40675050493",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40675050493",
        "title": "あたしを彼女にしたいなら（如果想要我做你女朋友的话）「お布団巻き」",
        "duration": 243
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/93/04/40675050493/40675050493-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290075&uipk=5&gen=playurlv3&os=bcache&og=hw&trid=0000a0c79e7021f84fd1a0996d8c85d3c70h&mid=0&nbs=1&platform=html5&oi=0x200102503029003200000000c0a87eaf&upsig=d66ed0e4edff59230e01d93a932a52c7&uparams=e,deadline,uipk,gen,os,og,trid,mid,nbs,platform,oi&cdnid=34901&bvc=vod&nettype=0&bw=390524&lrs=0&V=v3.1.8.0&agrr=0&buvid=&build=0&np=151371867&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290075
  },
  {
    "id": "video-BV1bEu467EWc",
    "bvid": "BV1bEu467EWc",
    "title": "Letter Song「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-07",
    "duration": "05:37",
    "tone": "sage",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 05:37。",
    "cover": "https://i2.hdslb.com/bfs/archive/4a08407eee45177e07b1eb43e2c9b726e55848b8.jpg",
    "url": "https://www.bilibili.com/video/BV1bEu467EWc",
    "cid": "40675050003",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40675050003",
        "title": "Letter Song「お布団巻き」",
        "duration": 337
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/03/00/40675050003/40675050003-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=0000f990b47318c7479b9455ed9c2004575h&mid=0&nbs=1&uipk=5&og=cos&deadline=1798290076&oi=0x200102503029003200000000c0a87eaf&platform=html5&gen=playurlv3&os=bcache&upsig=6a491934bb786e57b79b09c1ea77a86c&uparams=e,trid,mid,nbs,uipk,og,deadline,oi,platform,gen,os&cdnid=3803&bvc=vod&nettype=0&bw=392435&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&agrr=0&np=151371867&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290076
  },
  {
    "id": "video-BV1SEu467EkJ",
    "bvid": "BV1SEu467EkJ",
    "title": "Refrain「お布団巻き」",
    "type": "翻唱",
    "date": "2026-08-07",
    "duration": "04:47",
    "tone": "butter",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:47。",
    "cover": "https://i1.hdslb.com/bfs/archive/7f93a076de160bd4ced3e05878c2a4f2b8a046c3.jpg",
    "url": "https://www.bilibili.com/video/BV1SEu467EkJ",
    "cid": "40675050392",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40675050392",
        "title": "Refrain「お布団巻き」",
        "duration": 287
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/92/03/40675050392/40675050392-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=0000ba92443842294c47b4b05eb7923b1e5h&mid=0&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&og=cos&nbs=1&deadline=1798290076&uipk=5&platform=html5&upsig=be022efdc2b48dcebfbaceeee8de75de&uparams=e,trid,mid,oi,gen,os,og,nbs,deadline,uipk,platform&cdnid=34902&bvc=vod&nettype=0&bw=378598&lrs=0&V=v3.1.8.0&f=h_0_0&agrr=0&buvid=&np=151371867&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290076
  },
  {
    "id": "video-BV18D3x6WEq5",
    "bvid": "BV18D3x6WEq5",
    "title": "【神回】【お布団巻き】【灵琉栖翎】銀色飛行船",
    "type": "翻唱",
    "date": "2026-07-30",
    "duration": "05:41",
    "tone": "sage",
    "author": "夕涼見三",
    "summary": "「夕涼見三」发布的翻唱投稿，时长 05:41。",
    "cover": "https://i1.hdslb.com/bfs/archive/09a6efd81b759280bf0b1c8aa762bb6ab3bc1327.jpg",
    "url": "https://www.bilibili.com/video/BV18D3x6WEq5",
    "cid": "40429422510",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40429422510",
        "title": "【神回】【お布団巻き】【灵琉栖翎】銀色飛行船",
        "duration": 341
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/10/25/40429422510/40429422510-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&uipk=5&trid=0000d3f16ee587844c55aeb8166ba3ae9e8h&mid=0&oi=0x200102503029003200000000c0a87eaf&platform=html5&os=bcache&og=cos&deadline=1798290026&gen=playurlv3&upsig=270bbd2e9c251546718401ff91c5c2b2&uparams=e,nbs,uipk,trid,mid,oi,platform,os,og,deadline,gen&cdnid=3802&bvc=vod&nettype=0&bw=742015&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290026
  },
  {
    "id": "video-BV1nB3r6mERF",
    "bvid": "BV1nB3r6mERF",
    "title": "兔子先生「お布団巻き」",
    "type": "翻唱",
    "date": "2026-07-29",
    "duration": "03:25",
    "tone": "peach",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 03:25。",
    "cover": "https://i1.hdslb.com/bfs/archive/b404d12ea233db5dc526ec0c3cc599578194bde3.jpg",
    "url": "https://www.bilibili.com/video/BV1nB3r6mERF",
    "cid": "40395212613",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40395212613",
        "title": "兔子先生「お布団巻き」",
        "duration": 205
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/13/26/40395212613/40395212613-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&os=bcache&og=hw&mid=0&uipk=5&oi=0x200102503029003200000000c0a87eaf&nbs=1&platform=html5&trid=00005acb63a5f3b54d2ba39bbdd06f2c2a7h&deadline=1798290085&gen=playurlv3&upsig=4a712c72f68636f6a717340cb854e891&uparams=e,os,og,mid,uipk,oi,nbs,platform,trid,deadline,gen&cdnid=3802&bvc=vod&nettype=0&bw=403642&lrs=0&V=v3.1.8&dl=0&f=h_0_0&agrr=0&buvid=&build=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290085
  },
  {
    "id": "video-BV1nB3r6mEHR",
    "bvid": "BV1nB3r6mEHR",
    "title": "憂一乗「お布団巻き」",
    "type": "翻唱",
    "date": "2026-07-29",
    "duration": "04:25",
    "tone": "sage",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:25。",
    "cover": "https://i0.hdslb.com/bfs/archive/45a569a7d7d72d778266987337ebaae1c74e9771.jpg",
    "url": "https://www.bilibili.com/video/BV1nB3r6mEHR",
    "cid": "40395214257",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40395214257",
        "title": "憂一乗「お布団巻き」",
        "duration": 265
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/57/42/40395214257/40395214257-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&trid=00009ce111c42ccb48888b3c5140fc29460h&oi=0x200102503029003200000000c0a87eaf&nbs=1&platform=html5&og=hw&deadline=1798290085&gen=playurlv3&os=bcache&mid=0&upsig=45cca57d6835e467f4d754ad8dae285a&uparams=e,uipk,trid,oi,nbs,platform,og,deadline,gen,os,mid&cdnid=42415&bvc=vod&nettype=0&bw=429632&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&agrr=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290085
  },
  {
    "id": "video-BV1nB3r6mEHd",
    "bvid": "BV1nB3r6mEHd",
    "title": "音楽室「お布団巻き」",
    "type": "翻唱",
    "date": "2026-07-29",
    "duration": "04:55",
    "tone": "rose",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:55。",
    "cover": "https://i1.hdslb.com/bfs/archive/9c865befe4292cbdaab6426611127fb5f0cb8c61.jpg",
    "url": "https://www.bilibili.com/video/BV1nB3r6mEHd",
    "cid": "40395213529",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40395213529",
        "title": "音楽室「お布団巻き」",
        "duration": 295
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/29/35/40395213529/40395213529-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=00009a3566fdf0be45998d4b7eb42e0793ch&deadline=1798290086&nbs=1&platform=html5&uipk=5&gen=playurlv3&os=bcache&og=ali&mid=0&oi=0x200102503029003200000000c0a87eaf&upsig=318db1817fdb14c89622de2df7eb97a4&uparams=e,trid,deadline,nbs,platform,uipk,gen,os,og,mid,oi&cdnid=42415&bvc=vod&nettype=0&bw=384342&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290086
  },
  {
    "id": "video-BV1rB3r6mEb2",
    "bvid": "BV1rB3r6mEb2",
    "title": "普通朋友「お布団巻き」",
    "type": "翻唱",
    "date": "2026-07-29",
    "duration": "04:24",
    "tone": "butter",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:24。",
    "cover": "https://i0.hdslb.com/bfs/archive/024d30564e751daf202b3b1ea52577f503c03941.jpg",
    "url": "https://www.bilibili.com/video/BV1rB3r6mEb2",
    "cid": "40395212268",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40395212268",
        "title": "普通朋友「お布団巻き」",
        "duration": 264
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/68/22/40395212268/40395212268-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290086&mid=0&trid=00006eeb6fe8fbb9427eb1164a4ccf04db2h&uipk=5&platform=html5&oi=0x200102503029003200000000c0a87eaf&nbs=1&gen=playurlv3&os=bcache&og=ali&upsig=3c1d7f44404f9c07fe5af2149148c107&uparams=e,deadline,mid,trid,uipk,platform,oi,nbs,gen,os,og&cdnid=34901&bvc=vod&nettype=0&bw=423661&lrs=0&V=v3.1.8&agrr=0&buvid=&build=0&np=151371867&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290086
  },
  {
    "id": "video-BV1nB3r6UEDC",
    "bvid": "BV1nB3r6UEDC",
    "title": "金色野原「お布団巻き」",
    "type": "翻唱",
    "date": "2026-07-29",
    "duration": "03:43",
    "tone": "peach",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 03:43。",
    "cover": "https://i2.hdslb.com/bfs/archive/76bbc43c87c60c0f2ca561f3ecf9644b576e2b11.jpg",
    "url": "https://www.bilibili.com/video/BV1nB3r6UEDC",
    "cid": "40395211647",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40395211647",
        "title": "金色野原「お布団巻き」",
        "duration": 223
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/47/16/40395211647/40395211647-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&og=cos&deadline=1798290087&trid=0000be00dc964c65484395e054364d53af3h&mid=0&uipk=5&os=bcache&nbs=1&oi=0x200102503029003200000000c0a87eaf&platform=html5&upsig=85f267c196523ec62658d8335bf1414f&uparams=e,gen,og,deadline,trid,mid,uipk,os,nbs,oi,platform&cdnid=42415&bvc=vod&nettype=0&bw=399588&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290087
  },
  {
    "id": "video-BV1HB3r6mENx",
    "bvid": "BV1HB3r6mENx",
    "title": "君はロックを聴かない (不听摇滚的你)「お布団巻き」",
    "type": "翻唱",
    "date": "2026-07-29",
    "duration": "04:03",
    "tone": "peach",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:03。",
    "cover": "https://i1.hdslb.com/bfs/archive/8f3f2fb9b08ad396e04b864bc39b6ce2cfae3fdf.jpg",
    "url": "https://www.bilibili.com/video/BV1HB3r6mENx",
    "cid": "40395211839",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40395211839",
        "title": "君はロックを聴かない (不听摇滚的你)「お布団巻き」",
        "duration": 243
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/39/18/40395211839/40395211839-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&os=bcache&platform=html5&trid=000033a69969e2224f4f8595c9b73907a3ah&deadline=1798290087&nbs=1&uipk=5&og=hw&oi=0x200102503029003200000000c0a87eaf&mid=0&gen=playurlv3&upsig=df479a330f712b05b607e478afea003b&uparams=e,os,platform,trid,deadline,nbs,uipk,og,oi,mid,gen&cdnid=3803&bvc=vod&nettype=0&bw=402538&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290087
  },
  {
    "id": "video-BV1Z23r6GENS",
    "bvid": "BV1Z23r6GENS",
    "title": "不可解「お布団巻き」",
    "type": "翻唱",
    "date": "2026-07-29",
    "duration": "04:34",
    "tone": "peach",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:34。",
    "cover": "https://i0.hdslb.com/bfs/archive/b26da659ed5914c7fd0376b3134f27690ecd94ae.jpg",
    "url": "https://www.bilibili.com/video/BV1Z23r6GENS",
    "cid": "40395149105",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40395149105",
        "title": "不可解「お布団巻き」",
        "duration": 274
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/05/91/40395149105/40395149105-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&trid=000033505ab07d74471480e347b85e3a1b2h&mid=0&deadline=1798290088&platform=html5&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&og=ali&nbs=1&upsig=481df015ee524d460da9b958233a04c8&uparams=e,uipk,trid,mid,deadline,platform,oi,gen,os,og,nbs&cdnid=34902&bvc=vod&nettype=0&bw=423227&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&agrr=0&buvid=&build=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290088
  },
  {
    "id": "video-BV1rB3r6mEB3",
    "bvid": "BV1rB3r6mEB3",
    "title": "红豆「お布団巻き」",
    "type": "翻唱",
    "date": "2026-07-29",
    "duration": "04:15",
    "tone": "butter",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:15。",
    "cover": "https://i0.hdslb.com/bfs/archive/4a5b043dafb8e83f3e690ffc7038476b1e13093e.jpg",
    "url": "https://www.bilibili.com/video/BV1rB3r6mEB3",
    "cid": "40395211245",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40395211245",
        "title": "红豆「お布団巻き」",
        "duration": 255
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/45/12/40395211245/40395211245-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&uipk=5&platform=html5&trid=0000b91814b0f18d452b875d341d9c88827h&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&deadline=1798290089&nbs=1&os=bcache&og=cos&upsig=cf8dac7ae403a44e16784005c52f2ffb&uparams=e,mid,uipk,platform,trid,oi,gen,deadline,nbs,os,og&cdnid=42416&bvc=vod&nettype=0&bw=389426&lrs=0&V=v3.1.8&buvid=&np=151371867&build=0&dl=0&f=h_0_0&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290089
  },
  {
    "id": "video-BV1rB3r6mEB8",
    "bvid": "BV1rB3r6mEB8",
    "title": "匆匆那年「お布団巻き」",
    "type": "翻唱",
    "date": "2026-07-29",
    "duration": "04:11",
    "tone": "sage",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:11。",
    "cover": "https://i2.hdslb.com/bfs/archive/684454492275f7e7b04687b8d857df94c9522524.jpg",
    "url": "https://www.bilibili.com/video/BV1rB3r6mEB8",
    "cid": "40395210938",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40395210938",
        "title": "匆匆那年「お布団巻き」",
        "duration": 251
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/38/09/40395210938/40395210938-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&deadline=1798290089&nbs=1&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&og=hw&uipk=5&platform=html5&trid=000078c2fd839dcc423690a4e4be99569d0h&upsig=05cfe25fb15c5e62034f3fd93c60cc84&uparams=e,mid,deadline,nbs,oi,gen,os,og,uipk,platform,trid&cdnid=34902&bvc=vod&nettype=0&bw=408246&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&agrr=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290089
  },
  {
    "id": "video-BV1B23r6GEcK",
    "bvid": "BV1B23r6GEcK",
    "title": "from Y to Y「お布団巻き」",
    "type": "翻唱",
    "date": "2026-07-29",
    "duration": "05:29",
    "tone": "rose",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 05:29。",
    "cover": "https://i2.hdslb.com/bfs/archive/8c7c9f2ba629ae7efe034f2258d45b4584d50ba9.jpg",
    "url": "https://www.bilibili.com/video/BV1B23r6GEcK",
    "cid": "40395148220",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40395148220",
        "title": "from Y to Y「お布団巻き」",
        "duration": 329
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/20/82/40395148220/40395148220-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&platform=html5&gen=playurlv3&og=cos&deadline=1798290090&uipk=5&nbs=1&os=bcache&trid=00009229301317cc4b3aa0a1a8af07fb8f7h&mid=0&upsig=6d928cf74cdf88c4b96a9aba62f6c2cf&uparams=e,oi,platform,gen,og,deadline,uipk,nbs,os,trid,mid&cdnid=42415&bvc=vod&nettype=0&bw=403054&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290090
  },
  {
    "id": "video-BV1723r6VEXG",
    "bvid": "BV1723r6VEXG",
    "title": "たばこ (烟草)「お布団巻き」",
    "type": "翻唱",
    "date": "2026-07-29",
    "duration": "06:03",
    "tone": "rose",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 06:03。",
    "cover": "https://i0.hdslb.com/bfs/archive/80572134b6c13322735367d2ed8c2660efc74307.jpg",
    "url": "https://www.bilibili.com/video/BV1723r6VEXG",
    "cid": "40395148607",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40395148607",
        "title": "たばこ (烟草)「お布団巻き」",
        "duration": 363
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/07/86/40395148607/40395148607-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&platform=html5&trid=0000005f4339ca18403582af65861e04d3dh&uipk=5&os=bcache&og=hw&deadline=1798290090&nbs=1&mid=0&gen=playurlv3&upsig=176dd0b29e2295b048892d08c1bf3f19&uparams=e,oi,platform,trid,uipk,os,og,deadline,nbs,mid,gen&cdnid=3802&bvc=vod&nettype=0&bw=416305&lrs=0&V=v3.1.8&f=h_0_0&agrr=0&buvid=&np=151371867&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290090
  },
  {
    "id": "video-BV1K3Kp6dEDq",
    "bvid": "BV1K3Kp6dEDq",
    "title": "【お布団巻き】3341よ",
    "type": "翻唱",
    "date": "2026-07-20",
    "duration": "03:27",
    "tone": "peach",
    "author": "unyako",
    "summary": "非常好深夜治愈卷 喜欢请关注お布団巻き 歌切自2026年07月14日录播",
    "cover": "https://i2.hdslb.com/bfs/archive/503c9ac2e91f4977e5b62f84ced17f093f48ec6a.jpg",
    "url": "https://www.bilibili.com/video/BV1K3Kp6dEDq",
    "cid": "40136017798",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40136017798",
        "title": "【お布団巻き】3341よ",
        "duration": 207
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/98/77/40136017798/40136017798-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798289943&uipk=5&platform=html5&gen=playurlv3&og=hw&trid=0000db779d2e4b114e029d0c3988592224bh&mid=0&nbs=1&oi=0x200102503029003200000000c0a87eaf&os=bcache&upsig=eada073fda66de59d30a2d5cde2da394&uparams=e,deadline,uipk,platform,gen,og,trid,mid,nbs,oi,os&cdnid=3804&bvc=vod&nettype=0&bw=417956&lrs=0&V=v3.1.8&np=151371867&agrr=1&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289943
  },
  {
    "id": "video-BV1viND6EECD",
    "bvid": "BV1viND6EECD",
    "title": "別の人の彼女になったよ（成为了别人的女朋友）「お布団巻き」",
    "type": "翻唱",
    "date": "2026-07-14",
    "duration": "05:08",
    "tone": "peach",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 05:08。",
    "cover": "https://i2.hdslb.com/bfs/archive/b3001d4d2eb0cb5e8e89ba5749475f023f5a0a3e.jpg",
    "url": "https://www.bilibili.com/video/BV1viND6EECD",
    "cid": "39924203665",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "39924203665",
        "title": "別の人の彼女になったよ（成为了别人的女朋友）「お布団巻き」",
        "duration": 308
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/65/36/39924203665/39924203665-1-192.mp4?e=ig8euxZM2rNcNbRgnWdVhwdlhWNHhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&trid=0000675a2d963c4b4b789ce71c2677a44e2h&oi=0x200102503029003200000000c0a87eaf&uipk=5&os=bcache&og=hw&mid=0&deadline=1798290100&nbs=1&gen=playurlv3&upsig=ecee6aa344ff4070a6562bd8eba82066&uparams=e,platform,trid,oi,uipk,os,og,mid,deadline,nbs,gen&cdnid=3805&bvc=vod&nettype=0&bw=1033197&lrs=0&V=v3.1.8.0&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290100
  },
  {
    "id": "video-BV1aCND6CEEm",
    "bvid": "BV1aCND6CEEm",
    "title": "言って。 (说吧。)「お布団巻き」",
    "type": "翻唱",
    "date": "2026-07-14",
    "duration": "04:01",
    "tone": "peach",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:01。",
    "cover": "https://i2.hdslb.com/bfs/archive/8bae9c2e4a3fc68dff41e702c22d7903f061218a.jpg",
    "url": "https://www.bilibili.com/video/BV1aCND6CEEm",
    "cid": "39924141960",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "39924141960",
        "title": "言って。 (说吧。)「お布団巻き」",
        "duration": 241
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/60/19/39924141960/39924141960-1-192.mp4?e=ig8euxZM2rNcNbRznwdVhwdlhWh3hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&mid=0&trid=000053ce037285a14444ad88f4fe245ed00h&gen=playurlv3&os=bcache&og=ali&deadline=1798290101&platform=html5&oi=0x200102503029003200000000c0a87eaf&nbs=1&upsig=7994ac8dd8ae668d2b0c3ace1bf84df9&uparams=e,uipk,mid,trid,gen,os,og,deadline,platform,oi,nbs&cdnid=42415&bvc=vod&nettype=0&bw=1109551&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290101
  },
  {
    "id": "video-BV1aCND6CEqC",
    "bvid": "BV1aCND6CEqC",
    "title": "下个，路口，见「お布団巻き」",
    "type": "翻唱",
    "date": "2026-07-14",
    "duration": "03:29",
    "tone": "peach",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 03:29。",
    "cover": "https://i0.hdslb.com/bfs/archive/4f74bc06a698614efdbfd207af989673ba56bba1.jpg",
    "url": "https://www.bilibili.com/video/BV1aCND6CEqC",
    "cid": "39924141868",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "39924141868",
        "title": "下个，路口，见「お布団巻き」",
        "duration": 209
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/68/18/39924141868/39924141868-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&trid=00004e004e61e3c14dd89603b5da7d12fedh&og=hw&uipk=5&oi=0x200102503029003200000000c0a87eaf&platform=html5&deadline=1798290101&gen=playurlv3&os=bcache&nbs=1&upsig=18cf26bf2edc868dba60f4ccc9a79836&uparams=e,mid,trid,og,uipk,oi,platform,deadline,gen,os,nbs&cdnid=3805&bvc=vod&nettype=0&bw=340063&lrs=0&V=v3.1.8.0&agrr=0&buvid=&np=151371867&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290101
  },
  {
    "id": "video-BV1aCND6CEPR",
    "bvid": "BV1aCND6CEPR",
    "title": "不是因为寂寞才想你「お布団巻き」",
    "type": "翻唱",
    "date": "2026-07-14",
    "duration": "04:13",
    "tone": "sage",
    "author": "夜听雨0628",
    "summary": "「夜听雨0628」发布的翻唱投稿，时长 04:13。",
    "cover": "https://i1.hdslb.com/bfs/archive/eec8ac550626d97b9082b3cc50ab0d796bd30980.jpg",
    "url": "https://www.bilibili.com/video/BV1aCND6CEPR",
    "cid": "39924141619",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "39924141619",
        "title": "不是因为寂寞才想你「お布団巻き」",
        "duration": 253
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/19/16/39924141619/39924141619-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&og=ali&mid=0&deadline=1798290102&oi=0x200102503029003200000000c0a87eaf&nbs=1&platform=html5&uipk=5&trid=0000adce2f07d8f74c32a735f250a529408h&gen=playurlv3&os=bcache&upsig=c10d731a3f73ffd1e525df11611eb275&uparams=e,og,mid,deadline,oi,nbs,platform,uipk,trid,gen,os&cdnid=3803&bvc=vod&nettype=0&bw=365640&lrs=0&V=v3.1.8&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290102
  },
  {
    "id": "video-BV1N7MN61Eg4",
    "bvid": "BV1N7MN61Eg4",
    "title": "温柔的低声在唱『シリウスの心臓（天狼星的心脏）』 - お布団巻き",
    "type": "翻唱",
    "date": "2026-07-05",
    "duration": "04:49",
    "tone": "peach",
    "author": "海蓝时不见神海",
    "summary": "「海蓝时不见神海」发布的翻唱投稿，时长 04:49。",
    "cover": "https://i0.hdslb.com/bfs/archive/801454d2ad0ec64faedc4ccb8ba7b6ad9e7af1c4.jpg",
    "url": "https://www.bilibili.com/video/BV1N7MN61Eg4",
    "cid": "39660686679",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "39660686679",
        "title": "温柔的低声在唱『シリウスの心臓（天狼星的心脏）』 - お布団巻き",
        "duration": 289
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/79/66/39660686679/39660686679-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&os=bcache&og=hw&nbs=1&uipk=5&trid=00004ef0e6ff29c74a57914bd78b64e5d6bh&mid=0&platform=html5&deadline=1798289943&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&upsig=eb224ac397b4231842d1ab98e5b6a4b3&uparams=e,os,og,nbs,uipk,trid,mid,platform,deadline,oi,gen&cdnid=3804&bvc=vod&nettype=0&bw=413926&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&agrr=1&np=151371867&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289943
  },
  {
    "id": "video-BV11BJH6sE4o",
    "bvid": "BV11BJH6sE4o",
    "title": "[oftmk][お布団巻き] Birthday",
    "type": "翻唱",
    "date": "2026-06-14",
    "duration": "04:59",
    "tone": "butter",
    "author": "Copomelo_",
    "summary": "「Copomelo_」发布的翻唱投稿，时长 04:59。",
    "cover": "https://i0.hdslb.com/bfs/archive/d8157dbee0dfc3a07a875a7d99273b363227244b.jpg",
    "url": "https://www.bilibili.com/video/BV11BJH6sE4o",
    "cid": "39095631965",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "39095631965",
        "title": "[oftmk][お布団巻き] Birthday",
        "duration": 299
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/65/19/39095631965/39095631965-1-192.mp4?e=ig8euxZM2rNcNbRV7zdVhwdlhWdahwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&mid=0&deadline=1798289930&uipk=5&nbs=1&gen=playurlv3&os=bcache&platform=html5&trid=0000989a1d6d33ee4bcb8cf6927a99f90a0h&og=cos&upsig=362cb4489da9b162df20e23537f9af3b&uparams=e,oi,mid,deadline,uipk,nbs,gen,os,platform,trid,og&cdnid=3805&bvc=vod&nettype=0&bw=861829&lrs=0&V=v3.1.8.0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289930
  },
  {
    "id": "video-BV1SfEu6bEmm",
    "bvid": "BV1SfEu6bEmm",
    "title": "[oftmk][お布団巻き]好想你",
    "type": "翻唱",
    "date": "2026-06-08",
    "duration": "02:36",
    "tone": "sage",
    "author": "Copomelo_",
    "summary": "「Copomelo_」发布的翻唱投稿，时长 02:36。",
    "cover": "https://i2.hdslb.com/bfs/archive/b41708ac270002a1731b171f1e6820996f10bb33.jpg",
    "url": "https://www.bilibili.com/video/BV1SfEu6bEmm",
    "cid": "38959648376",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "38959648376",
        "title": "好想你",
        "duration": 156
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/76/83/38959648376/38959648376-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&oi=0x200102503029003200000000c0a87eaf&platform=html5&trid=0000753c718bf39f48d39fc6994e21ee39ch&gen=playurlv3&og=cos&deadline=1798291241&uipk=5&mid=0&os=bcache&upsig=52bb1bc966a28b72484947d44e9c981f&uparams=e,nbs,oi,platform,trid,gen,og,deadline,uipk,mid,os&cdnid=3804&bvc=vod&nettype=0&bw=315818&lrs=0&V=v3.1.8&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798291241
  },
  {
    "id": "video-BV1NDEH6WEjf",
    "bvid": "BV1NDEH6WEjf",
    "title": "[oftmk][お布団巻き]さくら ~あなたに出会えてよかった~",
    "type": "翻唱",
    "date": "2026-06-07",
    "duration": "05:03",
    "tone": "rose",
    "author": "Copomelo_",
    "summary": "「Copomelo_」发布的翻唱投稿，时长 05:03。",
    "cover": "https://i1.hdslb.com/bfs/archive/355e29b11bc32ac0a7b4d04579ef9bc5dd32d835.jpg",
    "url": "https://www.bilibili.com/video/BV1NDEH6WEjf",
    "cid": "38917442377",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "38917442377",
        "title": "さくら ~あなたに出会えてよかった~",
        "duration": 303
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/77/23/38917442377/38917442377-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&trid=000091d69e4ac26d4a54874998c990828edh&uipk=5&oi=0x200102503029003200000000c0a87eaf&mid=0&gen=playurlv3&platform=html5&deadline=1798291242&os=bcache&og=cos&upsig=ee5a7ceac93685a173b885f9bc5ede91&uparams=e,nbs,trid,uipk,oi,mid,gen,platform,deadline,os,og&cdnid=34902&bvc=vod&nettype=0&bw=250078&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&agrr=0&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798291242
  },
  {
    "id": "video-BV1XqGD6AEbk",
    "bvid": "BV1XqGD6AEbk",
    "title": "【お布団巻き】《Letter Song》（2026.5.28）",
    "type": "翻唱",
    "date": "2026-05-28",
    "duration": "05:38",
    "tone": "butter",
    "author": "Pre1atiX",
    "summary": "自用お布団巻き 2026.5.28 直播切片 ！！ ▶频道： ▶",
    "cover": "https://i0.hdslb.com/bfs/archive/4bea5323e1f356e557544c24984a45f8e3b8c5cd.jpg",
    "url": "https://www.bilibili.com/video/BV1XqGD6AEbk",
    "cid": "38660475933",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "38660475933",
        "title": "【お布団巻き】《Letter Song》（2026.5.28）",
        "duration": 338
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/33/59/38660475933/38660475933-1-192.mp4?e=ig8euxZM2rNcNbRV7bdVhwdlhWdjhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&mid=0&deadline=1798291243&trid=0000845c74b09aa04991b21415e3572d7eah&uipk=5&platform=html5&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&og=ali&upsig=8d2af0a40505e5be814677daf79c8a26&uparams=e,nbs,mid,deadline,trid,uipk,platform,oi,gen,os,og&cdnid=3807&bvc=vod&nettype=0&bw=853217&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798291243
  },
  {
    "id": "video-BV1fsGD63E4M",
    "bvid": "BV1fsGD63E4M",
    "title": "【お布団巻き】《奏》（2026.5.28）",
    "type": "翻唱",
    "date": "2026-05-28",
    "duration": "05:02",
    "tone": "peach",
    "author": "Pre1atiX",
    "summary": "自用お布団巻き 2026.5.28 直播切片 ！！ ▶频道： ▶",
    "cover": "https://i1.hdslb.com/bfs/archive/e85a2e4c3433ce715b2920ec222c3eaa132deda6.jpg",
    "url": "https://www.bilibili.com/video/BV1fsGD63E4M",
    "cid": "38660277695",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "38660277695",
        "title": "【お布団巻き】《奏》（2024.12.19）",
        "duration": 302
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/95/76/38660277695/38660277695-1-192.mp4?e=ig8euxZM2rNcNbR1hwdVhwdlhWRVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&gen=playurlv3&mid=0&uipk=5&trid=0000bc6672b28826480794a811a979f81d0h&deadline=1798291244&os=bcache&og=hw&nbs=1&oi=0x200102503029003200000000c0a87eaf&upsig=3af2bde4e606aafefd005441f4e157e6&uparams=e,platform,gen,mid,uipk,trid,deadline,os,og,nbs,oi&cdnid=3801&bvc=vod&nettype=0&bw=886080&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798291244
  },
  {
    "id": "video-BV1iU5j6yEkw",
    "bvid": "BV1iU5j6yEkw",
    "title": "【卷歌|お布団巻き】《丸之内虐待狂》",
    "type": "翻唱",
    "date": "2026-05-10",
    "duration": "03:56",
    "tone": "sage",
    "author": "久而山流海",
    "summary": "切自2026.5.2凌晨播 布団缠身萌态满 软声入梦 卷萌时光 可爱小卷的 以及",
    "cover": "https://i1.hdslb.com/bfs/archive/904bbf8cc9b1dcc8d94f7ce05a8a0f8a6c26d588.jpg",
    "url": "https://www.bilibili.com/video/BV1iU5j6yEkw",
    "cid": "38228659686",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "38228659686",
        "title": "【卷歌|お布団巻き】《丸之内虐待狂》",
        "duration": 236
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/86/96/38228659686/38228659686-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&os=bcache&og=cos&deadline=1798290027&oi=0x200102503029003200000000c0a87eaf&nbs=1&gen=playurlv3&platform=html5&mid=0&trid=00008e1b45b1b1224164a17b4e5d3479d66h&uipk=5&upsig=f14295758acf9d7f5f692fb1ea5aad84&uparams=e,os,og,deadline,oi,nbs,gen,platform,mid,trid,uipk&cdnid=3806&bvc=vod&nettype=0&bw=554718&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290027
  },
  {
    "id": "video-BV16cdNBpEfW",
    "bvid": "BV16cdNBpEfW",
    "title": "君の代わり/你的替代品【お布団巻き】",
    "type": "翻唱",
    "date": "2026-05-08",
    "duration": "04:54",
    "tone": "rose",
    "author": "物述有栖_Official",
    "summary": "「物述有栖_Official」发布的翻唱投稿，时长 04:54。",
    "cover": "https://i0.hdslb.com/bfs/archive/5b63fcb982f170b28c7f3fa8c79b5b406b77bc33.jpg",
    "url": "https://www.bilibili.com/video/BV16cdNBpEfW",
    "cid": "38171511008",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "38171511008",
        "title": "lv_0_20260508035838",
        "duration": 294
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/08/10/38171511008/38171511008-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798289945&oi=0x200102503029003200000000c0a87eaf&trid=000027ac3034c8a24fc1ad2d9247877fa7dh&gen=playurlv3&os=bcache&og=hw&uipk=5&platform=html5&nbs=1&mid=0&upsig=6ea550c8022975ab312496745fe47f30&uparams=e,deadline,oi,trid,gen,os,og,uipk,platform,nbs,mid&cdnid=34901&bvc=vod&nettype=0&bw=750005&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&agrr=1&buvid=&build=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289945
  },
  {
    "id": "video-BV1FAo1BME9t",
    "bvid": "BV1FAo1BME9t",
    "title": "なまえのないうた/无名之歌【お布団巻き】",
    "type": "翻唱",
    "date": "2026-04-28",
    "duration": "04:20",
    "tone": "sage",
    "author": "物述有栖_Official",
    "summary": "把说话跟最后少的Nm稍微补了一下 2026.4.24 【お布団巻き】",
    "cover": "https://i2.hdslb.com/bfs/archive/f662d251676e1a459539400f2f4ad0f09d16d8c8.jpg",
    "url": "https://www.bilibili.com/video/BV1FAo1BME9t",
    "cid": "37891542244",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "37891542244",
        "title": "lv_0_20260428022937",
        "duration": 260
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/44/22/37891542244/37891542244-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&og=hw&nbs=1&oi=0x200102503029003200000000c0a87eaf&platform=html5&trid=0000e10556f2549744e4b21e2af29bfd170h&mid=0&deadline=1798290041&uipk=5&gen=playurlv3&os=bcache&upsig=c9eec7ad4b0823d46d39e407213b5d81&uparams=e,og,nbs,oi,platform,trid,mid,deadline,uipk,gen,os&cdnid=3804&bvc=vod&nettype=0&bw=357004&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290041
  },
  {
    "id": "video-BV1YgddBJEuL",
    "bvid": "BV1YgddBJEuL",
    "title": "【卷歌|お布団巻き】《倚醉》",
    "type": "翻唱",
    "date": "2026-04-19",
    "duration": "03:55",
    "tone": "rose",
    "author": "久而山流海",
    "summary": "「久而山流海」发布的翻唱投稿，时长 03:55。",
    "cover": "https://i2.hdslb.com/bfs/archive/8991f30ee4dce19a31fe21eca81a27a86deb24f7.jpg",
    "url": "https://www.bilibili.com/video/BV1YgddBJEuL",
    "cid": "37633527227",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "37633527227",
        "title": "【卷歌|お布団巻き】《倚醉》",
        "duration": 235
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/27/72/37633527227/37633527227-1-192.mp4?e=ig8euxZM2rNcNbR17wdVhwdlhWRMhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&og=hw&deadline=1798290047&trid=00000ce25a5b043740659133e944f6eab70h&gen=playurlv3&platform=html5&nbs=1&uipk=5&oi=0x200102503029003200000000c0a87eaf&mid=0&os=bcache&upsig=544d7dcf2e89e9be9e9637a92e1e1652&uparams=e,og,deadline,trid,gen,platform,nbs,uipk,oi,mid,os&cdnid=3801&bvc=vod&nettype=0&bw=919910&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290047
  },
  {
    "id": "video-BV1AudeB6EEW",
    "bvid": "BV1AudeB6EEW",
    "title": "しろつめくさ/白车轴草【お布団巻き】",
    "type": "翻唱",
    "date": "2026-04-17",
    "duration": "02:48",
    "tone": "butter",
    "author": "物述有栖_Official",
    "summary": "「物述有栖_Official」发布的翻唱投稿，时长 02:48。",
    "cover": "https://i2.hdslb.com/bfs/archive/805cb6626089e8ae98cdeffc7ab427c969f02dfb.jpg",
    "url": "https://www.bilibili.com/video/BV1AudeB6EEW",
    "cid": "37564057278",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "37564057278",
        "title": "lv_0_20260414171856",
        "duration": 168
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/78/72/37564057278/37564057278-1-192.mp4?e=ig8euxZM2rNcNbRVhWdVhwdlhWd1hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&deadline=1798290040&gen=playurlv3&og=cos&uipk=5&trid=00004967eb9aa0cc4edc968c4590006b31eh&mid=0&nbs=1&oi=0x200102503029003200000000c0a87eaf&os=bcache&upsig=781f67b292877513524b04338fbdc291&uparams=e,platform,deadline,gen,og,uipk,trid,mid,nbs,oi,os&cdnid=34902&bvc=vod&nettype=0&bw=816576&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290040
  },
  {
    "id": "video-BV19aDqBXEpz",
    "bvid": "BV19aDqBXEpz",
    "title": "Secret【お布団巻き】",
    "type": "翻唱",
    "date": "2026-04-08",
    "duration": "04:22",
    "tone": "butter",
    "author": "物述有栖_Official",
    "summary": "把之前前面后边哼哼的加了进去 2026.4.8 【お布団巻き】",
    "cover": "https://i0.hdslb.com/bfs/archive/4127d80d46292da4b113ac12ff7dc3c9966357de.jpg",
    "url": "https://www.bilibili.com/video/BV19aDqBXEpz",
    "cid": "37323278539",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "37323278539",
        "title": "lv_0_20260408045428",
        "duration": 262
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/39/85/37323278539/37323278539-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&os=bcache&oi=0x200102503029003200000000c0a87eaf&platform=html5&trid=00003922baaf52094e4e8bb7899be2fa06dh&nbs=1&og=cos&deadline=1798289945&uipk=5&mid=0&upsig=4d149487499d85d244ddaec3c16f50ea&uparams=e,gen,os,oi,platform,trid,nbs,og,deadline,uipk,mid&cdnid=3807&bvc=vod&nettype=0&bw=379617&lrs=0&V=v3.1.8&np=151371867&f=h_0_0&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289945
  },
  {
    "id": "video-BV1WWQ6BSEvD",
    "bvid": "BV1WWQ6BSEvD",
    "title": "クルマレテ/覆盖【お布団巻き】",
    "type": "翻唱",
    "date": "2026-03-24",
    "duration": "04:36",
    "tone": "butter",
    "author": "物述有栖_Official",
    "summary": "「物述有栖_Official」发布的翻唱投稿，时长 04:36。",
    "cover": "https://i1.hdslb.com/bfs/archive/ad152efa28471a8e6c1cbde650d295dd1e45c627.jpg",
    "url": "https://www.bilibili.com/video/BV1WWQ6BSEvD",
    "cid": "36949262853",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "36949262853",
        "title": "lv_0_20260324225836",
        "duration": 276
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/53/28/36949262853/36949262853-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&oi=0x200102503029003200000000c0a87eaf&deadline=1798290019&uipk=5&gen=playurlv3&os=bcache&platform=html5&nbs=1&trid=00005ce0242498d3472d9f4baa811bab15dh&og=cos&upsig=4c28009be550e472032cb0e7f5b5457d&uparams=e,mid,oi,deadline,uipk,gen,os,platform,nbs,trid,og&cdnid=3801&bvc=vod&nettype=0&bw=290666&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290019
  },
  {
    "id": "video-BV1AMA3ztEHM",
    "bvid": "BV1AMA3ztEHM",
    "title": "「每当迷惘迈出一步，生命既已发出光辉」【そこに空があるから∣《宝可梦超世代》ED1】Cover：お布団巻き",
    "type": "翻唱",
    "date": "2026-03-22",
    "duration": "04:07",
    "tone": "butter",
    "author": "速冻布団",
    "summary": "お布団巻き的 お布団巻き的 小记：因为卷说对ED里小智和皮卡丘一起靠着树的画面印象很深，所以就加了一点ED画面进去 另外，感觉如果卷在知道会被做成歌切的情…",
    "cover": "https://i2.hdslb.com/bfs/archive/a70fe055c7235b6c31fa0594b52c42f10aca241c.jpg",
    "url": "https://www.bilibili.com/video/BV1AMA3ztEHM",
    "cid": "36893098015",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "36893098015",
        "title": "「每当迷惘迈出一步，生命既已发出光辉」【そこに空があるから∣《宝可梦超世代》ED1】Cover：お布団巻き",
        "duration": 247
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/15/80/36893098015/36893098015-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&platform=html5&trid=0000b520f19793244ec4a4eeb92c274d921h&deadline=1798290036&gen=playurlv3&os=bcache&nbs=1&uipk=5&mid=0&og=hw&upsig=10c08ad83d0eda0460a2c00f8cc3855f&uparams=e,oi,platform,trid,deadline,gen,os,nbs,uipk,mid,og&cdnid=3806&bvc=vod&nettype=0&bw=803402&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&agrr=1&np=151371867&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290036
  },
  {
    "id": "video-BV17EA3zDEx9",
    "bvid": "BV17EA3zDEx9",
    "title": "「春天的雪，飘飘然地将微不足道的思念包裹起来」【春雪∣ハルノユキ】Cover：お布団巻き",
    "type": "翻唱",
    "date": "2026-03-22",
    "duration": "12:32",
    "tone": "butter",
    "author": "速冻布団",
    "summary": "「速冻布団」发布的翻唱投稿，时长 12:32。",
    "cover": "https://i2.hdslb.com/bfs/archive/bcfdabafb21fac1f482a4115389376bfb03ad4cf.jpg",
    "url": "https://www.bilibili.com/video/BV17EA3zDEx9",
    "cid": "36892838461",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "36892838461",
        "title": "正片",
        "duration": 376
      },
      {
        "page": 2,
        "cid": "36892969292",
        "title": "小鲨鱼AI为主包补唱两句私货版",
        "duration": 376
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/61/84/36892838461/36892838461-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&nbs=1&trid=0000f7463c17f3744896989af23edb5c256h&os=bcache&oi=0x200102503029003200000000c0a87eaf&platform=html5&gen=playurlv3&og=cos&mid=0&deadline=1798290047&upsig=68caa18e041e061549a7c870eca6ac8d&uparams=e,uipk,nbs,trid,os,oi,platform,gen,og,mid,deadline&cdnid=34901&bvc=vod&nettype=0&bw=319522&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290047
  },
  {
    "id": "video-BV1Ejc9zNEPt",
    "bvid": "BV1Ejc9zNEPt",
    "title": "啄木鳥。",
    "type": "翻唱",
    "date": "2026-03-11",
    "duration": "03:36",
    "tone": "sage",
    "author": "お布団巻き",
    "summary": "「お布団巻き」发布的翻唱投稿，时长 03:36。",
    "cover": "https://i1.hdslb.com/bfs/archive/dd641c81a98eeb0886c56765a8f943332a3d2265.png",
    "url": "https://www.bilibili.com/video/BV1Ejc9zNEPt",
    "cid": "36609788314",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "36609788314",
        "title": "私の心がらんどう。",
        "duration": 216
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/14/83/36609788314/36609788314-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&mid=0&uipk=5&nbs=1&gen=playurlv3&os=bcache&deadline=1798290010&platform=html5&trid=0000c07c27b3a7df4876872ba31e55e6fa4h&og=cos&upsig=561e0e92dc7a43293f1bb0e89b635ca0&uparams=e,oi,mid,uipk,nbs,gen,os,deadline,platform,trid,og&cdnid=3808&bvc=vod&nettype=0&bw=195770&lrs=0&V=v3.1.8&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290010
  },
  {
    "id": "video-BV1EbP2z9E3H",
    "bvid": "BV1EbP2z9E3H",
    "title": "花人局【お布団巻き】",
    "type": "翻唱",
    "date": "2026-03-06",
    "duration": "05:12",
    "tone": "peach",
    "author": "物述有栖_Official",
    "summary": "「物述有栖_Official」发布的翻唱投稿，时长 05:12。",
    "cover": "https://i0.hdslb.com/bfs/archive/4d149eace4a4d5bad405ff38844c4eb5cb287042.jpg",
    "url": "https://www.bilibili.com/video/BV1EbP2z9E3H",
    "cid": "36484616150",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "36484616150",
        "title": "lv_0_20260306042839",
        "duration": 312
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/50/61/36484616150/36484616150-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&og=cos&trid=0000ef9903ee82e1464d8e6cda97c4117abh&oi=0x200102503029003200000000c0a87eaf&deadline=1798290021&nbs=1&platform=html5&gen=playurlv3&os=bcache&uipk=5&mid=0&upsig=ddbe26d49df122a0220a4e61d4f29465&uparams=e,og,trid,oi,deadline,nbs,platform,gen,os,uipk,mid&cdnid=3806&bvc=vod&nettype=0&bw=327214&lrs=0&V=v3.1.8&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290021
  },
  {
    "id": "video-BV1bYr8BqEHC",
    "bvid": "BV1bYr8BqEHC",
    "title": "泣くなよ。",
    "type": "翻唱",
    "date": "2026-01-12",
    "duration": "01:44",
    "tone": "rose",
    "author": "お布団巻き",
    "summary": "「お布団巻き」发布的翻唱投稿，时长 01:44。",
    "cover": "https://i2.hdslb.com/bfs/archive/2a816a34a22af3133f80aa007f80d16d4436f3f7.png",
    "url": "https://www.bilibili.com/video/BV1bYr8BqEHC",
    "cid": "35331572611",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "35331572611",
        "title": "泣くなよ。",
        "duration": 104
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/11/26/35331572611/35331572611-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&uipk=5&oi=0x200102503029003200000000c0a87eaf&og=hw&trid=0000e5421a157893408c80449aee8a61f2ah&platform=html5&deadline=1798290011&gen=playurlv3&os=bcache&nbs=1&upsig=a91e190578d28add5fcf557d670660c2&uparams=e,mid,uipk,oi,og,trid,platform,deadline,gen,os,nbs&cdnid=3801&bvc=vod&nettype=0&bw=182996&lrs=0&V=v3.1.8.0&np=151371867&agrr=1&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290011
  },
  {
    "id": "video-BV1d8B4BcErL",
    "bvid": "BV1d8B4BcErL",
    "title": "【お布団巻き】粛聖!! ロリ神レクイエム☆（第三次）",
    "type": "翻唱",
    "date": "2025-12-22",
    "duration": "04:50",
    "tone": "sage",
    "author": "天华鑫瑞",
    "summary": "切自卷的2025年12月22日晚的录播 卷的 ﻿﻿ ﻿: 卷的 ﻿﻿ : 快速地进行一个切，卷难得的萝莉神必须好好品尝",
    "cover": "https://i2.hdslb.com/bfs/archive/e95cd8ee7d56325cd75489d5397e2bdb3cae956d.jpg",
    "url": "https://www.bilibili.com/video/BV1d8B4BcErL",
    "cid": "34913783528",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "34913783528",
        "title": "【お布団巻き】粛聖!! ロリ神レクイエム☆（第三次）",
        "duration": 290
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/28/35/34913783528/34913783528-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&trid=0000e81b99e64f464bd8a3266e0732ae6a9h&mid=0&nbs=1&os=bcache&og=cos&uipk=5&oi=0x200102503029003200000000c0a87eaf&deadline=1798290015&gen=playurlv3&upsig=e53165c9a534ec46204844cc9c10eba0&uparams=e,platform,trid,mid,nbs,os,og,uipk,oi,deadline,gen&cdnid=3805&bvc=vod&nettype=0&bw=451758&lrs=0&V=v3.1.8&dl=0&np=151371867&f=h_0_0&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290015
  },
  {
    "id": "video-BV1dHWEzWEKV",
    "bvid": "BV1dHWEzWEKV",
    "title": "10月無口な君を忘れる。",
    "type": "翻唱",
    "date": "2025-10-17",
    "duration": "05:35",
    "tone": "butter",
    "author": "お布団巻き",
    "summary": "好久沒有切過..!也許可能幾天就會刪。 直播一刀切產物，沒有聲卡比較低質量請包容..!><",
    "cover": "https://i0.hdslb.com/bfs/archive/36bb619fc5bf275e8965ab932912d0d77f0ed12e.jpg",
    "url": "https://www.bilibili.com/video/BV1dHWEzWEKV",
    "cid": "33153288238",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "33153288238",
        "title": "P1",
        "duration": 335
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/38/82/33153288238/33153288238-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&mid=0&deadline=1798289939&trid=000021a7b48a02a34fe991b01f326022065h&oi=0x200102503029003200000000c0a87eaf&og=ali&nbs=1&uipk=5&gen=playurlv3&os=bcache&upsig=5b6c13dcdb928bdda4f89fe168f1a3d3&uparams=e,platform,mid,deadline,trid,oi,og,nbs,uipk,gen,os&cdnid=3804&bvc=vod&nettype=0&bw=359257&lrs=0&V=v3.1.8&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289939
  },
  {
    "id": "video-BV1YMeMzUECJ",
    "bvid": "BV1YMeMzUECJ",
    "title": "【お布団巻き】金曲三连了说是（还好不会日语差点听懂了",
    "type": "翻唱",
    "date": "2025-08-20",
    "duration": "08:07",
    "tone": "sage",
    "author": "物述有栖_Official",
    "summary": "条件有限，渣画质；；（我看这 也是五字神人啊 【お布団巻き】",
    "cover": "https://i1.hdslb.com/bfs/archive/0d2dae964b70503e9d9bcec55bd47b76ae0d60ad.jpg",
    "url": "https://www.bilibili.com/video/BV1YMeMzUECJ",
    "cid": "31812946296",
    "partCount": 5,
    "parts": [
      {
        "page": 1,
        "cid": "31812946296",
        "title": "あなたのチ○コは何センチ？",
        "duration": 66
      },
      {
        "page": 2,
        "cid": "31812947223",
        "title": "中场小哈",
        "duration": 32
      },
      {
        "page": 3,
        "cid": "31812947240",
        "title": "勃◯しちゃいました",
        "duration": 139
      },
      {
        "page": 4,
        "cid": "31812947548",
        "title": "いけないサンタ",
        "duration": 176
      },
      {
        "page": 5,
        "cid": "31812947772",
        "title": "总结大哈",
        "duration": 74
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/96/62/31812946296/31812946296-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290037&oi=0x200102503029003200000000c0a87eaf&uipk=5&platform=html5&mid=0&os=bcache&nbs=1&trid=0000e31399432589449bbb49aea108e5e02h&gen=playurlv3&og=cos&upsig=e64ff6b913e859d37533966957128a9b&uparams=e,deadline,oi,uipk,platform,mid,os,nbs,trid,gen,og&cdnid=3803&bvc=vod&nettype=0&bw=509530&lrs=0&V=v3.1.8&dl=0&np=151371867&f=h_0_0&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290037
  },
  {
    "id": "video-BV1EgGHzuEoa",
    "bvid": "BV1EgGHzuEoa",
    "title": "【百天纪念】“いつか そのいつかの明かりを見るために...”",
    "type": "翻唱",
    "date": "2025-07-08",
    "duration": "08:40",
    "tone": "rose",
    "author": "雨の歌Ame",
    "summary": "いつか そのいつかの明かりを見るために， 总有一天 为了能亲眼看到那盏照亮自己的明灯， 今を生きよう～生きよう， 现在就努力的生活吧， 繋ごう， 认真的生…",
    "cover": "https://i2.hdslb.com/bfs/archive/015fd743c92fd77d2f3068be46adb9f975556e0e.jpg",
    "url": "https://www.bilibili.com/video/BV1EgGHzuEoa",
    "cid": "30925654399",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "30925654399",
        "title": "studio_video_1751988455768",
        "duration": 520
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/99/43/30925654399/30925654399-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&nbs=1&trid=0000662fcce4179e4cb1bec2eb22672791dh&oi=0x200102503029003200000000c0a87eaf&os=bcache&og=cos&platform=html5&deadline=1798290021&uipk=5&gen=playurlv3&upsig=74b0e34ed27faf0fd7bdd7dc1886c6ee&uparams=e,mid,nbs,trid,oi,os,og,platform,deadline,uipk,gen&cdnid=3806&bvc=vod&nettype=0&bw=599685&lrs=0&V=v3.1.8&agrr=1&buvid=&np=151371867&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290021
  },
  {
    "id": "video-BV12YM6zhEqJ",
    "bvid": "BV12YM6zhEqJ",
    "title": "ふわふわ",
    "type": "翻唱",
    "date": "2025-06-14",
    "duration": "02:01",
    "tone": "rose",
    "author": "お布団巻き",
    "summary": "「お布団巻き」发布的翻唱投稿，时长 02:01。",
    "cover": "https://i0.hdslb.com/bfs/archive/56714569e57a8e5a757b6ba00bbab88c119c935b.png",
    "url": "https://www.bilibili.com/video/BV12YM6zhEqJ",
    "cid": "30482040867",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "30482040867",
        "title": "ふわふわ",
        "duration": 121
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/67/08/30482040867/30482040867-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&nbs=1&gen=playurlv3&platform=html5&mid=0&trid=00007b38bd6c10b0413aa03bcdf9d2755dch&oi=0x200102503029003200000000c0a87eaf&os=bcache&og=hw&deadline=1798290010&upsig=251d18c17bc13e002d4ad4402534ad6a&uparams=e,uipk,nbs,gen,platform,mid,trid,oi,os,og,deadline&cdnid=3803&bvc=vod&nettype=0&bw=233210&lrs=0&V=v3.1.8.0&np=151371867&agrr=1&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290010
  },
  {
    "id": "video-BV1i4421f78n",
    "bvid": "BV1i4421f78n",
    "title": "雜音。",
    "type": "翻唱",
    "date": "2025-05-24",
    "duration": "02:48",
    "tone": "sage",
    "author": "お布団巻き",
    "summary": "最近いつも思う、もう歌えないならどうしようって。 全然声に、歌にならないけど。 まだ声が出せて、良かった",
    "cover": "https://i0.hdslb.com/bfs/archive/56714569e57a8e5a757b6ba00bbab88c119c935b.png",
    "url": "https://www.bilibili.com/video/BV1i4421f78n",
    "cid": "30117662498",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "30117662498",
        "title": "雜音。",
        "duration": 168
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/98/24/30117662498/30117662498-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&os=bcache&platform=html5&trid=00004266e1c796a24135a1a876d7c45500fh&nbs=1&gen=playurlv3&og=hw&uipk=5&mid=0&deadline=1798290014&upsig=def1cf9b396ea6f86bad241e0003e86c&uparams=e,oi,os,platform,trid,nbs,gen,og,uipk,mid,deadline&cdnid=3806&bvc=vod&nettype=0&bw=172511&lrs=0&V=v3.1.8&f=h_0_0&agrr=1&buvid=&build=0&dl=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290014
  },
  {
    "id": "video-BV1ttLbzDEqi",
    "bvid": "BV1ttLbzDEqi",
    "title": "什麼，你怎麼知道一發十連出兩個聯動角色^^",
    "type": "翻唱",
    "date": "2025-04-23",
    "duration": "01:02",
    "tone": "peach",
    "author": "お布団巻き",
    "summary": "這時候有人要問了，這麼歐嗎? 不歐的沒放出來。代抽了兩個群友的只有一個這麼歐，另一個二十抽就出了一個角色還歪了。^^",
    "cover": "https://i1.hdslb.com/bfs/archive/7ff42a930d9194a6541e7949605e5249e359296b.png",
    "url": "https://www.bilibili.com/video/BV1ttLbzDEqi",
    "cid": "29573252617",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "29573252617",
        "title": "什麼，你怎麼知道一發十連出兩個聯動角色^^",
        "duration": 62
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/17/26/29573252617/29573252617-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&nbs=1&platform=html5&uipk=5&trid=0000519aa6a5971145dfacd92b5ed8bbb1bh&os=bcache&mid=0&deadline=1798290016&gen=playurlv3&og=cos&upsig=e36bfba1926f5a0b4f2ecba7f0cc58a8&uparams=e,oi,nbs,platform,uipk,trid,os,mid,deadline,gen,og&cdnid=3802&bvc=vod&nettype=0&bw=752668&lrs=0&V=v3.1.8&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290016
  },
  {
    "id": "video-BV1Hn5yzmEoV",
    "bvid": "BV1Hn5yzmEoV",
    "title": "【お布団巻き】ソラゴト",
    "type": "翻唱",
    "date": "2025-04-21",
    "duration": "03:19",
    "tone": "rose",
    "author": "天华鑫瑞",
    "summary": "切自卷的2025年04月20日录播 卷的 ﻿﻿﻿﻿﻿ ﻿: 卷的 ﻿﻿﻿﻿﻿ ﻿: 本来约这个过场动画的时候还没想到，卷一唱了就感觉挺适合的遂做 不要在意…",
    "cover": "https://i0.hdslb.com/bfs/archive/77d39c396fe5bc8cb93b767864b8223995934db4.jpg",
    "url": "https://www.bilibili.com/video/BV1Hn5yzmEoV",
    "cid": "29535047576",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "29535047576",
        "title": "【お布団巻き】ソラゴト",
        "duration": 199
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/76/75/29535047576/29535047576-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&deadline=1798290018&gen=playurlv3&trid=0000ad55c91550e944d79fd8313692b24a3h&nbs=1&oi=0x200102503029003200000000c0a87eaf&mid=0&platform=html5&os=bcache&og=hw&upsig=3a7aad5cac0719f46c7e835157e4a7a2&uparams=e,uipk,deadline,gen,trid,nbs,oi,mid,platform,os,og&cdnid=3808&bvc=vod&nettype=0&bw=409611&lrs=0&V=v3.1.8.0&buvid=&np=151371867&build=0&dl=0&f=h_0_0&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290018
  },
  {
    "id": "video-BV1WqoAYeEys",
    "bvid": "BV1WqoAYeEys",
    "title": "声にならない。",
    "type": "翻唱",
    "date": "2025-04-16",
    "duration": "01:25",
    "tone": "rose",
    "author": "お布団巻き",
    "summary": "「お布団巻き」发布的翻唱投稿，时长 01:25。",
    "cover": "https://i0.hdslb.com/bfs/archive/1d5b05c91b66b4a2b1163c6a58b928541d9789a0.png",
    "url": "https://www.bilibili.com/video/BV1WqoAYeEys",
    "cid": "29437266238",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "29437266238",
        "title": "For フルーツバスケット。",
        "duration": 85
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/38/62/29437266238/29437266238-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&uipk=5&trid=0000ce3deece21214049a7a6142f5f26bdch&gen=playurlv3&mid=0&nbs=1&platform=html5&os=bcache&og=hw&deadline=1798290011&upsig=7fb50675715235e217f8330494e58eec&uparams=e,oi,uipk,trid,gen,mid,nbs,platform,os,og,deadline&cdnid=3808&bvc=vod&nettype=0&bw=245310&lrs=0&V=v3.1.8&dl=0&np=151371867&f=h_0_0&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290011
  },
  {
    "id": "video-BV1t69pYpEeJ",
    "bvid": "BV1t69pYpEeJ",
    "title": "呟く。",
    "type": "翻唱",
    "date": "2025-03-05",
    "duration": "01:41",
    "tone": "sage",
    "author": "お布団巻き",
    "summary": "「お布団巻き」发布的翻唱投稿，时长 01:41。",
    "cover": "https://i2.hdslb.com/bfs/archive/2a816a34a22af3133f80aa007f80d16d4436f3f7.png",
    "url": "https://www.bilibili.com/video/BV1t69pYpEeJ",
    "cid": "28694808121",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "28694808121",
        "title": "呟く。",
        "duration": 101
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/21/81/28694808121/28694808121-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&og=hw&mid=0&trid=000016319c3ace804dc2a6499c77ddf1979h&gen=playurlv3&os=bcache&deadline=1798290009&nbs=1&uipk=5&oi=0x200102503029003200000000c0a87eaf&upsig=7a3b3b0ab7391beedde89e180b7b470a&uparams=e,platform,og,mid,trid,gen,os,deadline,nbs,uipk,oi&cdnid=42416&bvc=vod&nettype=0&bw=215284&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290009
  },
  {
    "id": "video-BV1xSFTeXELi",
    "bvid": "BV1xSFTeXELi",
    "title": "「live2D模型展示」冷的話就裹緊被子吧",
    "type": "投稿",
    "date": "2025-01-29",
    "duration": "01:29",
    "tone": "butter",
    "author": "お布団巻き",
    "summary": "立繪： 建模： 封面&視頻： *感謝各位老師!大家辛苦了! 呃...捲起來的被子大概會長這樣吧。 標題好難想...希望作為 能給大家帶來一點溫暖。",
    "cover": "https://i2.hdslb.com/bfs/archive/404f69b09f1a73f6af7e219b1b0d13ed443b9813.jpg",
    "url": "https://www.bilibili.com/video/BV1xSFTeXELi",
    "cid": "28139652979",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "28139652979",
        "title": "Video_1738147866410",
        "duration": 89
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/79/29/28139652979/28139652979-1-192.mp4?e=ig8euxZM2rNcNbRM7bdVhwdlhWKjhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&trid=0000961eac4711b24fb0aa6873a9b73354ch&deadline=1798290008&uipk=5&gen=playurlv3&os=bcache&og=hw&oi=0x200102503029003200000000c0a87eaf&platform=html5&mid=0&upsig=54cd579f6ce3fc37f4d227aaec8b85f5&uparams=e,nbs,trid,deadline,uipk,gen,os,og,oi,platform,mid&cdnid=3808&bvc=vod&nettype=0&bw=1178255&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290008
  },
  {
    "id": "video-BV191wzeaEdX",
    "bvid": "BV191wzeaEdX",
    "title": "【お布団巻き】小さな恋のうた | 999日の幸せ | 自用",
    "type": "翻唱",
    "date": "2025-01-19",
    "duration": "06:17",
    "tone": "peach",
    "author": "BBQ_God",
    "summary": "切自 的2025年1月19日凌晨的录播 歌曲名：小さな恋のうた 借卷宝唱的这首歌，纪念我和 恋爱的第999天，和你在一起真的很幸福！",
    "cover": "https://i2.hdslb.com/bfs/archive/c4e82a9e94195b47106ea845447fd4cf2f1dd3f6.jpg",
    "url": "https://www.bilibili.com/video/BV191wzeaEdX",
    "cid": "27954447370",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "27954447370",
        "title": "【お布団巻き】小さな恋のうた | 999日の幸せ | 自用",
        "duration": 377
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/70/73/27954447370/27954447370-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&os=bcache&nbs=1&trid=0000d562ee5946c74ebf8e7d658c721779fh&og=hw&oi=0x200102503029003200000000c0a87eaf&uipk=5&deadline=1798290032&platform=html5&mid=0&gen=playurlv3&upsig=8d1edec6c6fbee20c3ccecde02ac8dc1&uparams=e,os,nbs,trid,og,oi,uipk,deadline,platform,mid,gen&cdnid=34902&bvc=vod&nettype=0&bw=690016&lrs=0&V=v3.1.8.0&np=151371867&f=h_0_0&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290032
  },
  {
    "id": "video-BV1A7wceMEU6",
    "bvid": "BV1A7wceMEU6",
    "title": "【お布団巻き】我爱洗澡（我感觉这首值得我单独发）",
    "type": "翻唱",
    "date": "2025-01-18",
    "duration": "02:47",
    "tone": "rose",
    "author": "天华鑫瑞",
    "summary": "切自卷的2024年11月27日晚的录播 卷的 ﻿ : 卷的 ﻿ : 在切歌切合集24年的切完就先发了，但是切到这首感觉这首可以单独发一个于是发了 说出来可…",
    "cover": "https://i2.hdslb.com/bfs/archive/cc856021b6e94b9cdde3f1395b161044fb91c52b.jpg",
    "url": "https://www.bilibili.com/video/BV1A7wceMEU6",
    "cid": "27929347003",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "27929347003",
        "title": "【お布団巻き】我爱洗澡（我感觉这首值得我单独发）",
        "duration": 167
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/03/70/27929347003/27929347003-1-192.mp4?e=ig8euxZM2rNcNbRg7zdVhwdlhWNahwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&og=cos&mid=0&deadline=1798290031&oi=0x200102503029003200000000c0a87eaf&trid=000086570d37a5a5420a88845d19a6835f4h&nbs=1&uipk=5&gen=playurlv3&platform=html5&os=bcache&upsig=583c44f4e27c8e643370ce28b907f250&uparams=e,og,mid,deadline,oi,trid,nbs,uipk,gen,platform,os&cdnid=3807&bvc=vod&nettype=0&bw=1023666&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290031
  },
  {
    "id": "video-BV1w7zwYmEXq",
    "bvid": "BV1w7zwYmEXq",
    "title": "【お布団巻き】粛聖!! ロリ神レクイエム☆（超级无敌口胡加本人羞耻的想似版）",
    "type": "翻唱",
    "date": "2024-11-25",
    "duration": "03:54",
    "tone": "sage",
    "author": "天华鑫瑞",
    "summary": "切自卷的2024年11月24日晚的录播 卷的 ﻿ ﻿: 卷的 ﻿ ﻿: 是公皮x 响应本人十分强烈的要求，故上传（雾）",
    "cover": "https://i2.hdslb.com/bfs/archive/f98fec03a1257980d9e148e38e9450ef097e7ddb.jpg",
    "url": "https://www.bilibili.com/video/BV1w7zwYmEXq",
    "cid": "27001816825",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "27001816825",
        "title": "【お布団巻き】粛聖!! ロリ神レクイエム☆（超级无敌口胡加本人羞耻的想似版）",
        "duration": 234
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/25/68/27001816825/27001816825-1-192.mp4?e=ig8euxZM2rNcNbRzhwdVhwdlhWhVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&oi=0x200102503029003200000000c0a87eaf&os=bcache&deadline=1798290013&uipk=5&trid=00004e33e33362b9465cad27db04e10ab29h&gen=playurlv3&og=hw&platform=html5&mid=0&upsig=9fbc737da2eb4045123c5a75e9d8561e&uparams=e,nbs,oi,os,deadline,uipk,trid,gen,og,platform,mid&cdnid=3802&bvc=vod&nettype=0&bw=1042471&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290013
  },
  {
    "id": "video-BV1JC4y1t7Dw",
    "bvid": "BV1JC4y1t7Dw",
    "title": "【電波女と青春男】布団巻きながらOs-宇宙人弾いてみた！ piano",
    "type": "翻唱",
    "date": "2020-08-18",
    "duration": "03:29",
    "tone": "rose",
    "author": "防风扇TV",
    "summary": "【布団巻きながらOs-宇宙人歌ってみた】➜sm14429679 の影響を受け、負けじと布団を巻きながらピアノを弾いてみる事にしました。",
    "cover": "https://i1.hdslb.com/bfs/archive/e5bc7e5de81b97796945c59774a5b2a7de3105de.png",
    "url": "https://www.bilibili.com/video/BV1JC4y1t7Dw",
    "cid": "225699211",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "225699211",
        "title": "【電波女と青春男】布団巻きながらOs-宇宙人弾いてみた！ piano",
        "duration": 209
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/11/92/225699211/225699211-1-16.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&mid=0&deadline=1798291247&uipk=5&gen=playurlv3&og=cos&nbs=1&platform=html5&trid=00002d1272dd82094558a6441e06b19534ch&os=bcache&upsig=9cd48a97052782a248b36ef11aabbb23&uparams=e,oi,mid,deadline,uipk,gen,og,nbs,platform,trid,os&cdnid=3802&bvc=vod&nettype=0&bw=293003&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&orderid=0,1",
    "streamQuality": "360P",
    "streamExpireAt": 1798291247
  },
  {
    "id": "video-BV1Cx411c76A",
    "bvid": "BV1Cx411c76A",
    "title": "【桃箱】布団巻きながらOs-宇宙人【電波女と青春男】",
    "type": "翻唱",
    "date": "2011-05-12",
    "duration": "03:47",
    "tone": "rose",
    "author": "miku",
    "summary": "sm14429679 桃箱妹子恶意麦萌神马的最喜欢了QAQAQAQAQ うた：桃箱をかまってちゃん mylist/17414021 アレンジとMIX：かＰ…",
    "cover": "https://i2.hdslb.com/bfs/archive/62efe3c59e832797d1361aa4dbb980ec8590c0c7.jpg",
    "url": "https://www.bilibili.com/video/BV1Cx411c76A",
    "cid": "153003",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "153003",
        "title": "P1",
        "duration": 227
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/03/30/153003/153003-1-48.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&nbs=1&deadline=1798291248&uipk=5&platform=html5&trid=00003743104c4c1047a8af19a371a45a602h&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&og=hw&upsig=91d961cc9446f6cad60a78264abf49c0&uparams=e,mid,nbs,deadline,uipk,platform,trid,oi,gen,os,og&cdnid=3803&bvc=vod&nettype=0&bw=695712&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798291248
  }
];

const creationTypes = ["全部", "歌切", "二创", "合集"];

const creations = [
  {
    "id": "creation-BV1r4CEzUE2x",
    "bvid": "BV1r4CEzUE2x",
    "title": "死別—死别【お布団巻き 歌切-Lite】",
    "category": "歌切",
    "date": "2026-12-11",
    "duration": "03:33",
    "tone": "peach",
    "glyph": "♪",
    "author": "dioneni",
    "note": "「dioneni」剪辑的直播歌切，时长 03:33。",
    "cover": "https://i0.hdslb.com/bfs/archive/d8e18be32dde22cf519e1e5c7cff97392f8f4a01.jpg",
    "url": "https://www.bilibili.com/video/BV1r4CEzUE2x",
    "cid": "44346508200",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "44346508200",
        "title": "死別—死别【お布団巻き 歌切-Lite】",
        "duration": 213
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/00/82/44346508200/44346508200-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&trid=0000f1c7dae2d3314af48da586b48092674h&gen=playurlv3&os=bcache&og=hw&deadline=1798289953&mid=0&oi=0x200102503029003200000000c0a87eaf&nbs=1&platform=html5&upsig=4cd2f0032639173824a6b797a0107bde&uparams=e,uipk,trid,gen,os,og,deadline,mid,oi,nbs,platform&cdnid=34901&bvc=vod&nettype=0&bw=725833&lrs=0&V=v3.1.8.0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289953
  },
  {
    "id": "creation-BV1MikpzKE5v",
    "bvid": "BV1MikpzKE5v",
    "title": "【お布団巻き】なんでもないや（歌切）",
    "category": "歌切",
    "date": "2026-12-04",
    "duration": "05:40",
    "tone": "sage",
    "glyph": "♫",
    "author": "Cheese_catt",
    "note": "觉得自己应该记住很多东西，可时间过得太快。 很喜欢这首歌... 唱片",
    "cover": "https://i1.hdslb.com/bfs/archive/824f9bcded03ee8ec2fe2e4cfc3c001d7cff1a02.jpg",
    "url": "https://www.bilibili.com/video/BV1MikpzKE5v",
    "cid": "44157698434",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "44157698434",
        "title": "【お布団巻き】なんでもないや（歌切）",
        "duration": 340
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/34/84/44157698434/44157698434-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&trid=0000677eaf1fbbce4e12b3434ccdb7e4425h&deadline=1798289956&uipk=5&mid=0&os=bcache&og=hw&oi=0x200102503029003200000000c0a87eaf&nbs=1&gen=playurlv3&upsig=7a10c026e0cfdc480abd7df6e11b938a&uparams=e,platform,trid,deadline,uipk,mid,os,og,oi,nbs,gen&cdnid=42416&bvc=vod&nettype=0&bw=399898&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289956
  },
  {
    "id": "creation-BV1831gzyEyD",
    "bvid": "BV1831gzyEyD",
    "title": "「闪耀着银河一等星般的光芒」《サリシノハラ》—离去之原【お布団巻き 歌切】",
    "category": "歌切",
    "date": "2026-11-29",
    "duration": "04:24",
    "tone": "rose",
    "glyph": "♩",
    "author": "dioneni",
    "note": "「dioneni」剪辑的直播歌切，时长 04:24。",
    "cover": "https://i2.hdslb.com/bfs/archive/c80a94851dc971245cc22331eaa1e23b7eabcdaf.jpg",
    "url": "https://www.bilibili.com/video/BV1831gzyEyD",
    "cid": "44007883254",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "44007883254",
        "title": "「闪耀着银河一等星般的光芒」《サリシノハラ》—离去之原【お布団巻き 歌切】",
        "duration": 264
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/54/32/44007883254/44007883254-1-192.mp4?e=ig8euxZM2rNcNbRg7WdVhwdlhWNBhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&trid=00000475a5dd50224f64b89cf106dca4a72h&deadline=1798289958&nbs=1&uipk=5&gen=playurlv3&os=bcache&mid=0&oi=0x200102503029003200000000c0a87eaf&og=ali&upsig=ca52fe283830df1d3176b3d7e2097269&uparams=e,platform,trid,deadline,nbs,uipk,gen,os,mid,oi,og&cdnid=3802&bvc=vod&nettype=0&bw=1005731&lrs=0&V=v3.1.8.0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289958
  },
  {
    "id": "creation-BV13tHs62ESV",
    "bvid": "BV13tHs62ESV",
    "title": "【卷切】困困哈欠纯享版",
    "category": "二创",
    "date": "2026-10-05",
    "duration": "02:30",
    "tone": "peach",
    "glyph": "❀",
    "author": "叶叶叶叶叶书瑶",
    "note": "剪辑于2026年10月04日23点直播回放：好睏好睏 主播：お布団巻き 地址： 切轴翻：我 校对：你 世界上最好的",
    "cover": "https://i1.hdslb.com/bfs/archive/195c5f887cbb8600f310fe2ecaffb583ebcc5a7f.jpg",
    "url": "https://www.bilibili.com/video/BV13tHs62ESV",
    "cid": "42480960495",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "42480960495",
        "title": "【お布団巻き】好睏好睏-2026.10.04_1",
        "duration": 150
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/95/04/42480960495/42480960495-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&mid=0&nbs=1&gen=playurlv3&os=bcache&og=cos&trid=0000c086a65bfba84d4f94e42d150361438h&uipk=5&platform=html5&deadline=1798289973&upsig=6ab716c651d1343de30f5e23de4000f0&uparams=e,oi,mid,nbs,gen,os,og,trid,uipk,platform,deadline&cdnid=34901&bvc=vod&nettype=0&bw=414370&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289973
  },
  {
    "id": "creation-BV1iBe16CEJD",
    "bvid": "BV1iBe16CEJD",
    "title": "【お布団巻き-歌切】 2026.09.15 翻唱",
    "category": "合集",
    "date": "2026-09-19",
    "duration": "01:13:13",
    "tone": "rose",
    "glyph": "♫",
    "author": "_yagumi_",
    "note": "小卷宝宝； ； 来自2026年9月15日 【お布団巻き】",
    "cover": "https://i2.hdslb.com/bfs/archive/0899ee7fe02a85e41a64c2858cf92fb18c6c8b92.jpg",
    "url": "https://www.bilibili.com/video/BV1iBe16CEJD",
    "cid": "41995930045",
    "partCount": 16,
    "parts": [
      {
        "page": 1,
        "cid": "41995930045",
        "title": "あの夏が飽和する",
        "duration": 369
      },
      {
        "page": 2,
        "cid": "41995930116",
        "title": "サマータイムレコード",
        "duration": 378
      },
      {
        "page": 3,
        "cid": "41995930128",
        "title": "なきむし。",
        "duration": 313
      },
      {
        "page": 4,
        "cid": "41995929979",
        "title": "なんでもないや",
        "duration": 241
      },
      {
        "page": 5,
        "cid": "41995930296",
        "title": "ハルノヒ",
        "duration": 327
      },
      {
        "page": 6,
        "cid": "41995930383",
        "title": "爱的魔法",
        "duration": 192
      },
      {
        "page": 7,
        "cid": "41995930398",
        "title": "不可解",
        "duration": 279
      },
      {
        "page": 8,
        "cid": "41995930341",
        "title": "馳せる未来",
        "duration": 192
      },
      {
        "page": 9,
        "cid": "41995930358",
        "title": "虫儿飞",
        "duration": 99
      },
      {
        "page": 10,
        "cid": "41995930475",
        "title": "春色の彼女",
        "duration": 337
      },
      {
        "page": 11,
        "cid": "41995930490",
        "title": "君の代わり",
        "duration": 295
      },
      {
        "page": 12,
        "cid": "41995930592",
        "title": "君は口内炎",
        "duration": 239
      },
      {
        "page": 13,
        "cid": "41995930606",
        "title": "空も飛べるはず",
        "duration": 271
      },
      {
        "page": 14,
        "cid": "41995930564",
        "title": "墓場までもっていくわ",
        "duration": 290
      },
      {
        "page": 15,
        "cid": "41995930657",
        "title": "天ノ弱",
        "duration": 274
      },
      {
        "page": 16,
        "cid": "41995930673",
        "title": "約束",
        "duration": 297
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/45/00/41995930045/41995930045-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&uipk=5&platform=html5&oi=0x200102503029003200000000c0a87eaf&os=bcache&trid=0000544eaed80b8f4ea3b02c4c14f5fe31ch&mid=0&deadline=1798289982&gen=playurlv3&og=cos&upsig=ce1d1452bccba2b0fc6ce6b313e21870&uparams=e,nbs,uipk,platform,oi,os,trid,mid,deadline,gen,og&cdnid=42416&bvc=vod&nettype=0&bw=547860&lrs=0&V=v3.1.8&f=h_0_0&agrr=1&buvid=&build=0&dl=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289982
  },
  {
    "id": "creation-BV13AYU63EL7",
    "bvid": "BV13AYU63EL7",
    "title": "【お布団巻き】聊东北美食停不下来！",
    "category": "二创",
    "date": "2026-09-12",
    "duration": "01:22",
    "tone": "rose",
    "glyph": "✦",
    "author": "聆听黑暗浪潮",
    "note": "「聆听黑暗浪潮」制作的二创短片，时长 01:22。",
    "cover": "https://i0.hdslb.com/bfs/archive/1b56bfcf03afb346e3883bae42a446564f56b3ea.jpg",
    "url": "https://www.bilibili.com/video/BV13AYU63EL7",
    "cid": "41806594884",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41806594884",
        "title": "【お布団巻き】聊东北美食停不下来！",
        "duration": 82
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/84/48/41806594884/41806594884-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&og=cos&nbs=1&uipk=5&platform=html5&os=bcache&oi=0x200102503029003200000000c0a87eaf&trid=0000e68a879e0b934f8597622bd61246d49h&mid=0&deadline=1798289947&gen=playurlv3&upsig=b4b22951bfe2e3900d1aedfad20c25be&uparams=e,og,nbs,uipk,platform,os,oi,trid,mid,deadline,gen&cdnid=3807&bvc=vod&nettype=0&bw=602703&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289947
  },
  {
    "id": "creation-BV1dVbu6xEVA",
    "bvid": "BV1dVbu6xEVA",
    "title": "【お布団巻き】老公声线出击的老公卷",
    "category": "二创",
    "date": "2026-09-08",
    "duration": "00:47",
    "tone": "peach",
    "glyph": "❋",
    "author": "久而山流海",
    "note": "最老公的一集 布団缠身萌态满 软声入梦 卷萌时光 可爱小卷的 以及",
    "cover": "https://i2.hdslb.com/bfs/archive/58dafef81d8e1a1f617e30b00c4ebe7a55cc7b65.jpg",
    "url": "https://www.bilibili.com/video/BV1dVbu6xEVA",
    "cid": "41677095515",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41677095515",
        "title": "【お布団巻き】老公声线出击的老公卷",
        "duration": 47
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/15/55/41677095515/41677095515-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&gen=playurlv3&platform=html5&trid=00004cd7435d868d47ed96528405a23dce3h&mid=0&oi=0x200102503029003200000000c0a87eaf&deadline=1798289988&os=bcache&og=hw&uipk=5&upsig=497fa13dce0d9c32ebda1034d5c28bbe&uparams=e,nbs,gen,platform,trid,mid,oi,deadline,os,og,uipk&cdnid=3807&bvc=vod&nettype=0&bw=390468&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289988
  },
  {
    "id": "creation-BV1R5bu6RE81",
    "bvid": "BV1R5bu6RE81",
    "title": "【お布団巻き】被喊妈妈之后无奈接受的可爱卷宝",
    "category": "二创",
    "date": "2026-09-08",
    "duration": "00:28",
    "tone": "sage",
    "glyph": "❀",
    "author": "久而山流海",
    "note": "布団缠身萌态满 软声入梦 卷萌时光 可爱小卷的 以及",
    "cover": "https://i2.hdslb.com/bfs/archive/3c207c451546652ac39b60a7e59c0dfafa3aad73.jpg",
    "url": "https://www.bilibili.com/video/BV1R5bu6RE81",
    "cid": "41676900183",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41676900183",
        "title": "【お布団巻き】被喊妈妈之后无奈接受的可爱卷宝",
        "duration": 28
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/83/01/41676900183/41676900183-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&mid=0&trid=0000cadf21e44e214319822e9ec5898ddcdh&nbs=1&platform=html5&gen=playurlv3&deadline=1798289988&uipk=5&os=bcache&og=hw&upsig=36e46b5b2091608af710beadba43d9ba&uparams=e,oi,mid,trid,nbs,platform,gen,deadline,uipk,os,og&cdnid=3804&bvc=vod&nettype=0&bw=392944&lrs=0&V=v3.1.8&dl=0&f=h_0_0&agrr=1&buvid=&build=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289988
  },
  {
    "id": "creation-BV1fota6hEKZ",
    "bvid": "BV1fota6hEKZ",
    "title": "【被窝卷必看】生日回看oftmk吹蜡烛【お布団巻き】",
    "category": "二创",
    "date": "2026-08-31",
    "duration": "04:46",
    "tone": "peach",
    "glyph": "✿",
    "author": "炎炎玉子卷き",
    "note": "「炎炎玉子卷き」制作的二创短片，时长 04:46。",
    "cover": "https://i1.hdslb.com/bfs/archive/675d31fd50b2ea1d50ac6e41bfc99b487d888e1a.jpg",
    "url": "https://www.bilibili.com/video/BV1fota6hEKZ",
    "cid": "41467905499",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41467905499",
        "title": "【被窝卷必看】生日回看oftmk吹蜡烛【お布団巻き】",
        "duration": 286
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/99/54/41467905499/41467905499-1-192.mp4?e=ig8euxZM2rNcNbR1hWdVhwdlhWR1hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&deadline=1798289950&os=bcache&og=cos&trid=00008531f635111e4d259ad72f7a5bfbd3dh&mid=0&uipk=5&platform=html5&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&upsig=503513f4d4c2bdf122fb63f822efcf35&uparams=e,nbs,deadline,os,og,trid,mid,uipk,platform,oi,gen&cdnid=34901&bvc=vod&nettype=0&bw=896288&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289950
  },
  {
    "id": "creation-BV1u2tP6vEV5",
    "bvid": "BV1u2tP6vEV5",
    "title": "【お布団巻き】斜视meme",
    "category": "二创",
    "date": "2026-08-31",
    "duration": "00:21",
    "tone": "sage",
    "glyph": "✦",
    "author": "钅太",
    "note": "参考： Happy birthday！虽然这个视频的内容并不像是一个生贺视频，不过我也只能做点这种互联网潮酷小玩意的二创，来表达自己的感谢与喜爱了QAQ。",
    "cover": "https://i2.hdslb.com/bfs/archive/7d4785c52285a2375b64a0d1eb4a649bb565715e.jpg",
    "url": "https://www.bilibili.com/video/BV1u2tP6vEV5",
    "cid": "41370386745",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41370386745",
        "title": "视力不太好的oftmk",
        "duration": 21
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/45/67/41370386745/41370386745-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&deadline=1798289995&uipk=5&og=cos&nbs=1&gen=playurlv3&os=bcache&trid=0000baa347ac3499479caf660cea42bd4edh&mid=0&oi=0x200102503029003200000000c0a87eaf&upsig=000d19923bb09b5f6ec4d8ab4d7f1c75&uparams=e,platform,deadline,uipk,og,nbs,gen,os,trid,mid,oi&cdnid=3803&bvc=vod&nettype=0&bw=561064&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289995
  },
  {
    "id": "creation-BV11hbr6PEmn",
    "bvid": "BV11hbr6PEmn",
    "title": "「お布団巻き」小卷可爱小连招：嘟嘟嘟嘟嘟",
    "category": "二创",
    "date": "2026-08-18",
    "duration": "01:28",
    "tone": "rose",
    "glyph": "❋",
    "author": "夜听雨0628",
    "note": "「夜听雨0628」制作的二创短片，时长 01:28。",
    "cover": "https://i0.hdslb.com/bfs/archive/800eb93e60408f2fe3375d0472545935ad71a9b9.jpg",
    "url": "https://www.bilibili.com/video/BV11hbr6PEmn",
    "cid": "41016428312",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "41016428312",
        "title": "嘟嘟嘟",
        "duration": 22
      },
      {
        "page": 2,
        "cid": "41016429711",
        "title": "1分钟纯享",
        "duration": 66
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/12/83/41016428312/41016428312-1-192.mp4?e=ig8euxZM2rNcNbRg7WdVhwdlhWNBhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&og=cos&uipk=5&gen=playurlv3&os=bcache&oi=0x200102503029003200000000c0a87eaf&trid=00008c16774488d545d19d8a11db34b9e6dh&deadline=1798290007&nbs=1&platform=html5&upsig=693e7ddeb789cee4b5d2b349984ff109&uparams=e,mid,og,uipk,gen,os,oi,trid,deadline,nbs,platform&cdnid=3805&bvc=vod&nettype=0&bw=1037738&lrs=0&V=v3.1.8&f=h_0_0&agrr=1&np=151371867&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290007
  },
  {
    "id": "creation-BV1RJbi6TE23",
    "bvid": "BV1RJbi6TE23",
    "title": "【お布団巻き/歌切】 日が落ちるまで",
    "category": "歌切",
    "date": "2026-08-17",
    "duration": "04:52",
    "tone": "peach",
    "glyph": "♬",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:52。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1RJbi6TE23",
    "cid": "41003844433",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41003844433",
        "title": "【お布団巻き/歌切】 日が落ちるまで",
        "duration": 292
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/33/44/41003844433/41003844433-1-192.mp4?e=ig8euxZM2rNcNbR1hzdVhwdlhWRzhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&mid=0&os=bcache&og=hw&deadline=1798290061&uipk=5&platform=html5&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&trid=00000add00025ae24f66a584e3657962fa9h&upsig=0c68872a95b2cbc07f88196e5e703f10&uparams=e,nbs,mid,os,og,deadline,uipk,platform,oi,gen,trid&cdnid=3803&bvc=vod&nettype=0&bw=913592&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290061
  },
  {
    "id": "creation-BV1LJbi6TEi1",
    "bvid": "BV1LJbi6TEi1",
    "title": "【お布団巻き/歌切】香水",
    "category": "歌切",
    "date": "2026-08-17",
    "duration": "04:13",
    "tone": "sage",
    "glyph": "♪",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:13。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1LJbi6TEi1",
    "cid": "41003779948",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41003779948",
        "title": "【お布団巻き/歌切】香水",
        "duration": 253
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/48/99/41003779948/41003779948-1-192.mp4?e=ig8euxZM2rNcNbRMhWdVhwdlhWK1hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798289929&trid=0000d5b22782251a4d4e86448e58da81784h&gen=playurlv3&os=bcache&og=cos&mid=0&oi=0x200102503029003200000000c0a87eaf&platform=html5&nbs=1&uipk=5&upsig=8b4bdd47414c7448110d03fdc192fa29&uparams=e,deadline,trid,gen,os,og,mid,oi,platform,nbs,uipk&cdnid=3807&bvc=vod&nettype=0&bw=1135453&lrs=0&V=v3.1.8&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289929
  },
  {
    "id": "creation-BV175bi66EGX",
    "bvid": "BV175bi66EGX",
    "title": "【お布団巻き/歌切】若能化作星座",
    "category": "歌切",
    "date": "2026-08-17",
    "duration": "04:13",
    "tone": "butter",
    "glyph": "♫",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:13。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV175bi66EGX",
    "cid": "41003716336",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41003716336",
        "title": "【お布団巻き/歌切】若能化作星座",
        "duration": 253
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/36/63/41003716336/41003716336-1-192.mp4?e=ig8euxZM2rNcNbRBhbdVhwdlhWUghwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&oi=0x200102503029003200000000c0a87eaf&deadline=1798290062&uipk=5&platform=html5&trid=00005a2dcde3041c42ac9298c37567a4cf1h&gen=playurlv3&os=bcache&mid=0&og=cos&upsig=460ed987afa60522d740f8a32be5abc4&uparams=e,nbs,oi,deadline,uipk,platform,trid,gen,os,mid,og&cdnid=3804&bvc=vod&nettype=0&bw=1223662&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&agrr=0&buvid=&np=151371867&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290062
  },
  {
    "id": "creation-BV1Z5bi66ExT",
    "bvid": "BV1Z5bi66ExT",
    "title": "【お布団巻き/歌切】サリシノハラ",
    "category": "歌切",
    "date": "2026-08-17",
    "duration": "04:27",
    "tone": "sage",
    "glyph": "♩",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:27。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1Z5bi66ExT",
    "cid": "41003581491",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41003581491",
        "title": "【お布団巻き/歌切】サリシノハラ",
        "duration": 267
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/91/14/41003581491/41003581491-1-192.mp4?e=ig8euxZM2rNcNbRM7WdVhwdlhWKBhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&os=bcache&trid=0000346292270e93420993e3956258f6508h&mid=0&oi=0x200102503029003200000000c0a87eaf&og=hw&deadline=1798290063&uipk=5&platform=html5&nbs=1&gen=playurlv3&upsig=b77bc66af7a3ff58559f1903b93802a5&uparams=e,os,trid,mid,oi,og,deadline,uipk,platform,nbs,gen&cdnid=3805&bvc=vod&nettype=0&bw=1164014&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&agrr=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290063
  },
  {
    "id": "creation-BV1Nfbv6QEv7",
    "bvid": "BV1Nfbv6QEv7",
    "title": "【お布団巻き/歌切】エイリアンズ",
    "category": "歌切",
    "date": "2026-08-17",
    "duration": "05:57",
    "tone": "rose",
    "glyph": "♬",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 05:57。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1Nfbv6QEv7",
    "cid": "41003517714",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41003517714",
        "title": "【お布団巻き/歌切】エイリアンズ",
        "duration": 357
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/14/77/41003517714/41003517714-1-192.mp4?e=ig8euxZM2rNcNbRznWdVhwdlhWhHhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&mid=0&deadline=1798290063&nbs=1&gen=playurlv3&os=bcache&og=cos&platform=html5&trid=000047377fa2d77c42f3a3527de5436854ch&uipk=5&upsig=e872fa9aee978b4353fd3ed88bfeb36b&uparams=e,oi,mid,deadline,nbs,gen,os,og,platform,trid,uipk&cdnid=34901&bvc=vod&nettype=0&bw=1116078&lrs=0&V=v3.1.8.0&np=151371867&agrr=0&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290063
  },
  {
    "id": "creation-BV1scbi6JENp",
    "bvid": "BV1scbi6JENp",
    "title": "【お布団巻き/歌切】time machine",
    "category": "歌切",
    "date": "2026-08-17",
    "duration": "01:02",
    "tone": "peach",
    "glyph": "♪",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 01:02。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1scbi6JENp",
    "cid": "41003453025",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41003453025",
        "title": "【お布団巻き/歌切】time machine",
        "duration": 62
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/25/30/41003453025/41003453025-1-192.mp4?e=ig8euxZM2rNcNbRgnWdVhwdlhWNHhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&oi=0x200102503029003200000000c0a87eaf&platform=html5&gen=playurlv3&os=bcache&trid=0000168ac64cd4814c1d9732cd1efcb3501h&nbs=1&mid=0&deadline=1798289944&og=hw&upsig=ae283c115025d015df8570a6e35e4588&uparams=e,uipk,oi,platform,gen,os,trid,nbs,mid,deadline,og&cdnid=3808&bvc=vod&nettype=0&bw=1037314&lrs=0&V=v3.1.8.0&np=151371867&agrr=1&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289944
  },
  {
    "id": "creation-BV1ycbi6JErJ",
    "bvid": "BV1ycbi6JErJ",
    "title": "【お布団巻き/歌切】99次我爱他",
    "category": "歌切",
    "date": "2026-08-17",
    "duration": "03:33",
    "tone": "butter",
    "glyph": "♫",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 03:33。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1ycbi6JErJ",
    "cid": "41003450619",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41003450619",
        "title": "【お布団巻き/歌切】99次我爱他",
        "duration": 213
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/19/06/41003450619/41003450619-1-192.mp4?e=ig8euxZM2rNcNbRMnwdVhwdlhWK3hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&oi=0x200102503029003200000000c0a87eaf&nbs=1&trid=0000fab4ff2c8b714f71bab2225bea7a074h&deadline=1798290064&uipk=5&gen=playurlv3&os=bcache&mid=0&og=hw&upsig=cc32996547ae774f5066ebacf13582f1&uparams=e,platform,oi,nbs,trid,deadline,uipk,gen,os,mid,og&cdnid=3807&bvc=vod&nettype=0&bw=1187799&lrs=0&V=v3.1.8.0&f=h_0_0&agrr=0&buvid=&build=0&dl=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290064
  },
  {
    "id": "creation-BV1Kdbv69EiD",
    "bvid": "BV1Kdbv69EiD",
    "title": "【お布団巻き/切片】我妈喊我回家吃饭了",
    "category": "二创",
    "date": "2026-08-17",
    "duration": "00:03",
    "tone": "peach",
    "glyph": "❋",
    "author": "钅太",
    "note": "「钅太」制作的二创短片，时长 00:03。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1Kdbv69EiD",
    "cid": "41003388296",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41003388296",
        "title": "【お布団巻き/切片】我妈喊我回家吃饭了",
        "duration": 3
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/96/82/41003388296/41003388296-1-192.mp4?e=ig8euxZM2rNcNbRHhWdVhwdlhWe1hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290131&platform=html5&nbs=1&uipk=5&og=hw&trid=000063ef281658de4a3db68364b6120a7bah&mid=0&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&upsig=0ab00a9371e120eb95ce8a278416b0b3&uparams=e,deadline,platform,nbs,uipk,og,trid,mid,oi,gen,os&cdnid=3808&bvc=vod&nettype=0&bw=1536588&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290131
  },
  {
    "id": "creation-BV1xdbv6XE8o",
    "bvid": "BV1xdbv6XE8o",
    "title": "【お布団巻き/切片】睡吧睡吧",
    "category": "二创",
    "date": "2026-08-17",
    "duration": "00:04",
    "tone": "sage",
    "glyph": "❀",
    "author": "钅太",
    "note": "「钅太」制作的二创短片，时长 00:04。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1xdbv6XE8o",
    "cid": "41003386452",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41003386452",
        "title": "【お布団巻き/切片】睡吧睡吧",
        "duration": 4
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/52/64/41003386452/41003386452-1-192.mp4?e=ig8euxZM2rNcNbRB7wdVhwdlhWUMhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&platform=html5&uipk=5&mid=0&nbs=1&trid=000073975ef4eaf24f17886cf0a54ff3077h&deadline=1798290132&gen=playurlv3&os=bcache&og=hw&upsig=d7e760247234c5c72f089c2dbf7f7b4e&uparams=e,oi,platform,uipk,mid,nbs,trid,deadline,gen,os,og&cdnid=42416&bvc=vod&nettype=0&bw=1457762&lrs=0&V=v3.1.8&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290132
  },
  {
    "id": "creation-BV14dbv6XEMp",
    "bvid": "BV14dbv6XEMp",
    "title": "【お布団巻き/切片】十分稀有的下午好",
    "category": "二创",
    "date": "2026-08-17",
    "duration": "00:03",
    "tone": "rose",
    "glyph": "✿",
    "author": "钅太",
    "note": "2026.08.17: 第一次见到白天的 ，第一次听到下午好，值得纪念 お布団巻き 的 的",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV14dbv6XEMp",
    "cid": "41003323360",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41003323360",
        "title": "【お布団巻き/切片】十分稀有的下午好",
        "duration": 3
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/60/33/41003323360/41003323360-1-192.mp4?e=ig8euxZM2rNcNbRa7bdVhwdlhWujhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&uipk=5&deadline=1798290132&og=cos&oi=0x200102503029003200000000c0a87eaf&nbs=1&gen=playurlv3&os=bcache&platform=html5&trid=000029647a5d601341d9bf22597c2b7af26h&upsig=da131dc393ece089cd5af143c6374b4f&uparams=e,mid,uipk,deadline,og,oi,nbs,gen,os,platform,trid&cdnid=3802&bvc=vod&nettype=0&bw=1867632&lrs=0&V=v3.1.9.0&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290132
  },
  {
    "id": "creation-BV1xZbv6HEpL",
    "bvid": "BV1xZbv6HEpL",
    "title": "【お布団巻き/切片】开花...收！",
    "category": "二创",
    "date": "2026-08-17",
    "duration": "00:07",
    "tone": "butter",
    "glyph": "✦",
    "author": "钅太",
    "note": "「钅太」制作的二创短片，时长 00:07。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1xZbv6HEpL",
    "cid": "41003319349",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41003319349",
        "title": "【お布団巻き/切片】开花...收！",
        "duration": 7
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/49/93/41003319349/41003319349-1-192.mp4?e=ig8euxZM2rNcNbR37WdVhwdlhW4BhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&og=ali&uipk=5&deadline=1798290133&oi=0x200102503029003200000000c0a87eaf&mid=0&nbs=1&os=bcache&platform=html5&trid=0000b191fb987f2d4d63b6f5b84f2878e15h&upsig=33824cc9b101fe9a2b543cdd8bae6b53&uparams=e,gen,og,uipk,deadline,oi,mid,nbs,os,platform,trid&cdnid=3803&bvc=vod&nettype=0&bw=1640384&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&agrr=0&buvid=&np=151371867&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290133
  },
  {
    "id": "creation-BV14dbv6XEup",
    "bvid": "BV14dbv6XEup",
    "title": "【お布団巻き/切片】可以可以",
    "category": "二创",
    "date": "2026-08-17",
    "duration": "00:02",
    "tone": "rose",
    "glyph": "❋",
    "author": "钅太",
    "note": "「钅太」制作的二创短片，时长 00:02。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV14dbv6XEup",
    "cid": "41003320896",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41003320896",
        "title": "【お布団巻き/切片】可以可以",
        "duration": 2
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/96/08/41003320896/41003320896-1-192.mp4?e=ig8euxZM2rNcNbRHnwdVhwdlhWe3hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&uipk=5&platform=html5&trid=000045dbef63f62942dca719298e4ef37d5h&os=bcache&deadline=1798290133&oi=0x200102503029003200000000c0a87eaf&mid=0&gen=playurlv3&og=hw&upsig=3f97f5adbc72c1fe6a7ae3ad3017c03a&uparams=e,nbs,uipk,platform,trid,os,deadline,oi,mid,gen,og&cdnid=3808&bvc=vod&nettype=0&bw=2541696&lrs=0&V=v3.1.8&f=h_0_0&agrr=0&buvid=&build=0&dl=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290133
  },
  {
    "id": "creation-BV1sZbv6HE2f",
    "bvid": "BV1sZbv6HE2f",
    "title": "【お布団巻き/切片】嫉妒魔女布团卷",
    "category": "二创",
    "date": "2026-08-17",
    "duration": "00:14",
    "tone": "sage",
    "glyph": "❀",
    "author": "钅太",
    "note": "2026.08.17: 在聊香水，然后我提了一嘴被窝魔女的余香，于是就有了这段 お布団巻き 的 的",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1sZbv6HE2f",
    "cid": "41003255696",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41003255696",
        "title": "【お布団巻き/切片】嫉妒魔女布团卷",
        "duration": 14
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/96/56/41003255696/41003255696-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&os=bcache&oi=0x200102503029003200000000c0a87eaf&nbs=1&uipk=5&trid=000027e8fd80fcea4369b828986624b5bebh&deadline=1798290134&og=ali&mid=0&platform=html5&upsig=ce5fed679bd9b940934ad91ff5977dec&uparams=e,gen,os,oi,nbs,uipk,trid,deadline,og,mid,platform&cdnid=3804&bvc=vod&nettype=0&bw=435282&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290134
  },
  {
    "id": "creation-BV1HNbi62Ehm",
    "bvid": "BV1HNbi62Ehm",
    "title": "【お布団巻き/切片】happy birthday to you",
    "category": "二创",
    "date": "2026-08-17",
    "duration": "00:04",
    "tone": "sage",
    "glyph": "✿",
    "author": "钅太",
    "note": "「钅太」制作的二创短片，时长 00:04。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1HNbi62Ehm",
    "cid": "41003125634",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41003125634",
        "title": "【お布団巻き/切片】happy birthday to you",
        "duration": 4
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/34/56/41003125634/41003125634-1-192.mp4?e=ig8euxZM2rNcNbRMnwdVhwdlhWK3hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&oi=0x200102503029003200000000c0a87eaf&nbs=1&gen=playurlv3&og=hw&trid=0000f0b2754905624a2585553dd46dc7471h&mid=0&uipk=5&deadline=1798290134&os=bcache&upsig=72a294a8f46c594cbab9b847777307e7&uparams=e,platform,oi,nbs,gen,og,trid,mid,uipk,deadline,os&cdnid=34902&bvc=vod&nettype=0&bw=1332797&lrs=0&V=v3.1.8&build=0&dl=0&np=151371867&f=h_0_0&agrr=0&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290134
  },
  {
    "id": "creation-BV1NZbv6nEzH",
    "bvid": "BV1NZbv6nEzH",
    "title": "【お布団巻き/切片】嘟嘟嘟",
    "category": "二创",
    "date": "2026-08-17",
    "duration": "00:20",
    "tone": "peach",
    "glyph": "✦",
    "author": "钅太",
    "note": "2026.08.17: 唱歌前暖嗓可爱捏 お布団巻き 的 的",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1NZbv6nEzH",
    "cid": "41003254026",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41003254026",
        "title": "【お布団巻き/切片】嘟嘟嘟",
        "duration": 20
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/26/40/41003254026/41003254026-1-192.mp4?e=ig8euxZM2rNcNbRMhWdVhwdlhWK1hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&deadline=1798290135&uipk=5&trid=0000e1abc1edc5e04704b78b40268c36d2eh&os=bcache&og=ali&platform=html5&oi=0x200102503029003200000000c0a87eaf&nbs=1&gen=playurlv3&upsig=4cb653808cf38e347f1ba4374c167f4a&uparams=e,mid,deadline,uipk,trid,os,og,platform,oi,nbs,gen&cdnid=3808&bvc=vod&nettype=0&bw=1167007&lrs=0&V=v3.1.8.0&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290135
  },
  {
    "id": "creation-BV1HNbi62E5U",
    "bvid": "BV1HNbi62E5U",
    "title": "【お布団巻き/切片】阿梅怎么这么坏",
    "category": "二创",
    "date": "2026-08-17",
    "duration": "00:02",
    "tone": "butter",
    "glyph": "❋",
    "author": "钅太",
    "note": "「钅太」制作的二创短片，时长 00:02。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1HNbi62E5U",
    "cid": "41003191424",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41003191424",
        "title": "【お布団巻き/切片】阿梅怎么这么坏",
        "duration": 2
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/24/14/41003191424/41003191424-1-192.mp4?e=ig8euxZM2rNcNbNVhwdVhwdlhbdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&os=bcache&uipk=5&mid=0&deadline=1798290135&og=hw&nbs=1&platform=html5&trid=000078005706e45f4cb4bce581e412d0e67h&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&upsig=18fa9c0233fd851df9f9e892575a13f1&uparams=e,os,uipk,mid,deadline,og,nbs,platform,trid,oi,gen&cdnid=3801&bvc=vod&nettype=0&bw=2328040&lrs=0&V=v3.1.8.0&np=151371867&f=h_0_0&agrr=0&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290135
  },
  {
    "id": "creation-BV1rNbi62EfU",
    "bvid": "BV1rNbi62EfU",
    "title": "【お布団巻き/切片】Q弹！",
    "category": "二创",
    "date": "2026-08-17",
    "duration": "00:02",
    "tone": "peach",
    "glyph": "❀",
    "author": "钅太",
    "note": "「钅太」制作的二创短片，时长 00:02。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1rNbi62EfU",
    "cid": "41003190210",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41003190210",
        "title": "【お布団巻き/切片】Q弹！",
        "duration": 2
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/10/02/41003190210/41003190210-1-192.mp4?e=ig8euxZM2rNcNbNMhbdVhwdlhbKghwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&platform=html5&trid=0000a11be5d696d0470d979eeb18ed91473h&mid=0&gen=playurlv3&og=hw&nbs=1&oi=0x200102503029003200000000c0a87eaf&deadline=1798290136&os=bcache&upsig=d41e210979a5142c67c2bd4526a4ca93&uparams=e,uipk,platform,trid,mid,gen,og,nbs,oi,deadline,os&cdnid=3808&bvc=vod&nettype=0&bw=3312600&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&agrr=0&np=151371867&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290136
  },
  {
    "id": "creation-BV1kNbi62EJ3",
    "bvid": "BV1kNbi62EJ3",
    "title": "【お布団巻き/切片】99次，爱你！",
    "category": "二创",
    "date": "2026-08-17",
    "duration": "00:08",
    "tone": "peach",
    "glyph": "✿",
    "author": "钅太",
    "note": "「钅太」制作的二创短片，时长 00:08。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1kNbi62EJ3",
    "cid": "41002994259",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "41002994259",
        "title": "【お布団巻き/切片】99次，爱你！",
        "duration": 8
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/59/42/41002994259/41002994259-1-192.mp4?e=ig8euxZM2rNcNbRBnwdVhwdlhWU3hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&deadline=1798290136&uipk=5&oi=0x200102503029003200000000c0a87eaf&os=bcache&nbs=1&platform=html5&trid=0000a04398d399d8483eb42c7d3fcdc1b0bh&gen=playurlv3&og=cos&upsig=3e71981c3cd673d806c30ecdbc435746&uparams=e,mid,deadline,uipk,oi,os,nbs,platform,trid,gen,og&cdnid=3801&bvc=vod&nettype=0&bw=1330618&lrs=0&V=v3.1.8&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290136
  },
  {
    "id": "creation-BV1oeue6JEpN",
    "bvid": "BV1oeue6JEpN",
    "title": "【お布団巻き/歌切】雨爱",
    "category": "歌切",
    "date": "2026-08-11",
    "duration": "04:23",
    "tone": "butter",
    "glyph": "♫",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:23。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1oeue6JEpN",
    "cid": "40793870168",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40793870168",
        "title": "【お布団巻き/歌切】雨爱",
        "duration": 263
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/68/01/40793870168/40793870168-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&platform=html5&deadline=1798290058&nbs=1&uipk=5&gen=playurlv3&os=bcache&trid=00002fa6cc728af645c9b79979800965054h&mid=0&og=hw&upsig=d6ccf995b255c25479eefa6e79b43686&uparams=e,oi,platform,deadline,nbs,uipk,gen,os,trid,mid,og&cdnid=34901&bvc=vod&nettype=0&bw=433439&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290058
  },
  {
    "id": "creation-BV1JCuh6mEDD",
    "bvid": "BV1JCuh6mEDD",
    "title": "【お布団巻き/歌切】走马",
    "category": "歌切",
    "date": "2026-08-11",
    "duration": "03:53",
    "tone": "butter",
    "glyph": "♩",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 03:53。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1JCuh6mEDD",
    "cid": "40793345722",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40793345722",
        "title": "【お布団巻き/歌切】走马",
        "duration": 233
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/22/57/40793345722/40793345722-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&mid=0&platform=html5&trid=00008d68aac8ecea45ce9a5d17c68c39043h&uipk=5&deadline=1798290064&nbs=1&gen=playurlv3&os=bcache&og=hw&upsig=c451d3a9a1f301a72979bb2698fac313&uparams=e,oi,mid,platform,trid,uipk,deadline,nbs,gen,os,og&cdnid=3803&bvc=vod&nettype=0&bw=436690&lrs=0&V=v3.1.8.0&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290064
  },
  {
    "id": "creation-BV1wzuh6nEy6",
    "bvid": "BV1wzuh6nEy6",
    "title": "【お布団巻き/歌切】夏が終わったら",
    "category": "歌切",
    "date": "2026-08-11",
    "duration": "04:02",
    "tone": "rose",
    "glyph": "♬",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:02。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1wzuh6nEy6",
    "cid": "40793343558",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40793343558",
        "title": "【お布団巻き/歌切】夏が終わったら",
        "duration": 242
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/58/35/40793343558/40793343558-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&og=hw&deadline=1798290065&oi=0x200102503029003200000000c0a87eaf&platform=html5&trid=00008271a79cf38640cb9c89df6297e9516h&mid=0&nbs=1&uipk=5&gen=playurlv3&os=bcache&upsig=ac8d177ea785d01d6bd0db5d850c3ef2&uparams=e,og,deadline,oi,platform,trid,mid,nbs,uipk,gen,os&cdnid=42415&bvc=vod&nettype=0&bw=378309&lrs=0&V=v3.1.8.0&f=h_0_0&agrr=0&buvid=&build=0&dl=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290065
  },
  {
    "id": "creation-BV1Hzuh6JEvm",
    "bvid": "BV1Hzuh6JEvm",
    "title": "【お布団巻き/歌切】晚餐歌",
    "category": "歌切",
    "date": "2026-08-11",
    "duration": "03:37",
    "tone": "butter",
    "glyph": "♪",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 03:37。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1Hzuh6JEvm",
    "cid": "40793342658",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40793342658",
        "title": "【お布団巻き/歌切】晚餐歌",
        "duration": 217
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/58/26/40793342658/40793342658-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&trid=000079adc8778e7c45c6a10b4dc10efccc8h&mid=0&deadline=1798290057&nbs=1&platform=html5&gen=playurlv3&os=bcache&og=hw&oi=0x200102503029003200000000c0a87eaf&upsig=807b14fd5682cd5477fd125c288ec8f6&uparams=e,uipk,trid,mid,deadline,nbs,platform,gen,os,og,oi&cdnid=3806&bvc=vod&nettype=0&bw=470541&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&agrr=1&np=151371867&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290057
  },
  {
    "id": "creation-BV1n6uh6UEae",
    "bvid": "BV1n6uh6UEae",
    "title": "【お布団巻き/歌切】他人",
    "category": "歌切",
    "date": "2026-08-11",
    "duration": "05:09",
    "tone": "butter",
    "glyph": "♫",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 05:09。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1n6uh6UEae",
    "cid": "40793278907",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40793278907",
        "title": "【お布団巻き/歌切】他人",
        "duration": 309
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/07/89/40793278907/40793278907-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&oi=0x200102503029003200000000c0a87eaf&trid=0000c2a1e1202cfe4b7db3475b1fae9991ah&gen=playurlv3&os=bcache&og=cos&deadline=1798290065&uipk=5&platform=html5&mid=0&upsig=75e16c421407e4c82142977850aaf5fc&uparams=e,nbs,oi,trid,gen,os,og,deadline,uipk,platform,mid&cdnid=3806&bvc=vod&nettype=0&bw=381959&lrs=0&V=v3.1.8.0&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290065
  },
  {
    "id": "creation-BV17Uuh6VEtL",
    "bvid": "BV17Uuh6VEtL",
    "title": "【お布団巻き/歌切】所以我放弃了音乐",
    "category": "歌切",
    "date": "2026-08-11",
    "duration": "04:03",
    "tone": "peach",
    "glyph": "♩",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:03。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV17Uuh6VEtL",
    "cid": "40793277403",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40793277403",
        "title": "【お布団巻き/歌切】所以我放弃了音乐",
        "duration": 243
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/03/74/40793277403/40793277403-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&og=cos&nbs=1&deadline=1798290066&platform=html5&gen=playurlv3&os=bcache&trid=0000a1ceaf9e9fa74a24b32ac1bfaa65f51h&mid=0&uipk=5&upsig=28143268b0e881887dbe84cc4aa16e13&uparams=e,oi,og,nbs,deadline,platform,gen,os,trid,mid,uipk&cdnid=3801&bvc=vod&nettype=0&bw=411987&lrs=0&V=v3.1.8&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290066
  },
  {
    "id": "creation-BV17Uuh6VEPY",
    "bvid": "BV17Uuh6VEPY",
    "title": "【お布団巻き/歌切】死の光",
    "category": "歌切",
    "date": "2026-08-11",
    "duration": "09:33",
    "tone": "sage",
    "glyph": "♬",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 09:33。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV17Uuh6VEPY",
    "cid": "40793276645",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40793276645",
        "title": "【お布団巻き/歌切】死の光",
        "duration": 573
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/45/66/40793276645/40793276645-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290066&uipk=5&platform=html5&nbs=1&oi=0x200102503029003200000000c0a87eaf&trid=000028c5cdc919284e30bf20bc33b9a88ddh&mid=0&gen=playurlv3&os=bcache&og=cos&upsig=49a30fe2dec71503c997ea9f8cb60b4c&uparams=e,deadline,uipk,platform,nbs,oi,trid,mid,gen,os,og&cdnid=42415&bvc=vod&nettype=0&bw=399386&lrs=0&V=v3.1.8.0&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290066
  },
  {
    "id": "creation-BV1jSuh6kEM7",
    "bvid": "BV1jSuh6kEM7",
    "title": "【お布団巻き/歌切】茜",
    "category": "歌切",
    "date": "2026-08-11",
    "duration": "03:45",
    "tone": "peach",
    "glyph": "♪",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 03:45。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1jSuh6kEM7",
    "cid": "40793213787",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40793213787",
        "title": "【お布団巻き/歌切】茜",
        "duration": 225
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/87/37/40793213787/40793213787-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&platform=html5&trid=00008074e47e06214d5d93cd1d645b550dch&gen=playurlv3&og=hw&nbs=1&uipk=5&mid=0&deadline=1798290058&os=bcache&upsig=8cf51141298bef06d2af02c2e240e944&uparams=e,oi,platform,trid,gen,og,nbs,uipk,mid,deadline,os&cdnid=42416&bvc=vod&nettype=0&bw=397940&lrs=0&V=v3.1.8.0&agrr=1&np=151371867&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290058
  },
  {
    "id": "creation-BV1jSuh6kEW2",
    "bvid": "BV1jSuh6kEW2",
    "title": "【お布団巻き/歌切】老人与海",
    "category": "歌切",
    "date": "2026-08-11",
    "duration": "04:16",
    "tone": "sage",
    "glyph": "♫",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:16。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1jSuh6kEW2",
    "cid": "40793213044",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40793213044",
        "title": "【お布団巻き/歌切】老人与海",
        "duration": 256
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/44/30/40793213044/40793213044-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&deadline=1798290067&nbs=1&uipk=5&trid=0000455512aad33347799d8d4c065bbad0eh&mid=0&gen=playurlv3&oi=0x200102503029003200000000c0a87eaf&os=bcache&og=ali&upsig=e861be29bb080f8712cb67c8c3a9d2dc&uparams=e,platform,deadline,nbs,uipk,trid,mid,gen,oi,os,og&cdnid=3807&bvc=vod&nettype=0&bw=476296&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290067
  },
  {
    "id": "creation-BV1E1uh6LER5",
    "bvid": "BV1E1uh6LER5",
    "title": "【お布団巻き/歌切】君が好きです",
    "category": "歌切",
    "date": "2026-08-11",
    "duration": "03:12",
    "tone": "butter",
    "glyph": "♩",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 03:12。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1E1uh6LER5",
    "cid": "40793211812",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40793211812",
        "title": "【お布団巻き/歌切】君が好きです",
        "duration": 192
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/12/18/40793211812/40793211812-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&platform=html5&os=bcache&og=ali&oi=0x200102503029003200000000c0a87eaf&nbs=1&uipk=5&trid=0000627ce39048ad436b99407833359cde7h&deadline=1798290068&gen=playurlv3&upsig=0c076ef7a4e5d871ab6cbb69f92e8720&uparams=e,mid,platform,os,og,oi,nbs,uipk,trid,deadline,gen&cdnid=3806&bvc=vod&nettype=0&bw=470687&lrs=0&V=v3.1.8.0&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290068
  },
  {
    "id": "creation-BV1f1uh6LEau",
    "bvid": "BV1f1uh6LEau",
    "title": "【お布団巻き/歌切】想成为你的恋人",
    "category": "歌切",
    "date": "2026-08-11",
    "duration": "03:55",
    "tone": "rose",
    "glyph": "♬",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 03:55。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1f1uh6LEau",
    "cid": "40793148931",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40793148931",
        "title": "【お布団巻き/歌切】想成为你的恋人",
        "duration": 235
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/31/89/40793148931/40793148931-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=00001f66b4411be340bfae1949c0d98d17dh&uipk=5&oi=0x200102503029003200000000c0a87eaf&mid=0&og=hw&deadline=1798290068&nbs=1&platform=html5&gen=playurlv3&os=bcache&upsig=b87ef87e284bd4b7618627420d64f841&uparams=e,trid,uipk,oi,mid,og,deadline,nbs,platform,gen,os&cdnid=3804&bvc=vod&nettype=0&bw=418611&lrs=0&V=v3.1.8.0&f=h_0_0&agrr=0&np=151371867&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290068
  },
  {
    "id": "creation-BV1B2uh6yEM1",
    "bvid": "BV1B2uh6yEM1",
    "title": "【お布団巻き/歌切】ゲッタバンバン",
    "category": "歌切",
    "date": "2026-08-11",
    "duration": "04:14",
    "tone": "sage",
    "glyph": "♪",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:14。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1B2uh6yEM1",
    "cid": "40793148215",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40793148215",
        "title": "【お布団巻き/歌切】ゲッタバンバン",
        "duration": 254
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/15/82/40793148215/40793148215-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&os=bcache&deadline=1798290069&nbs=1&oi=0x200102503029003200000000c0a87eaf&trid=000040d92ae4fdbd4f50ab34b8f6eb80623h&gen=playurlv3&og=hw&platform=html5&mid=0&upsig=8b02db5c52608eacc22da07cd2206721&uparams=e,uipk,os,deadline,nbs,oi,trid,gen,og,platform,mid&cdnid=42416&bvc=vod&nettype=0&bw=414731&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290069
  },
  {
    "id": "creation-BV1E2uh6yEFx",
    "bvid": "BV1E2uh6yEFx",
    "title": "【お布団巻き/歌切】春日影",
    "category": "歌切",
    "date": "2026-08-11",
    "duration": "04:15",
    "tone": "butter",
    "glyph": "♫",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:15。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1E2uh6yEFx",
    "cid": "40793147417",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40793147417",
        "title": "【お布団巻き/歌切】春日影",
        "duration": 255
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/17/74/40793147417/40793147417-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&trid=0000864f021feb3d47d7b24e50b2272e92ch&nbs=1&platform=html5&os=bcache&og=ali&mid=0&deadline=1798289933&uipk=5&gen=playurlv3&upsig=b71d515e2765b41675493656957c171c&uparams=e,oi,trid,nbs,platform,os,og,mid,deadline,uipk,gen&cdnid=3806&bvc=vod&nettype=0&bw=475747&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289933
  },
  {
    "id": "creation-BV1B2uh6yEjh",
    "bvid": "BV1B2uh6yEjh",
    "title": "【お布団巻き/歌切】リナリア",
    "category": "歌切",
    "date": "2026-08-11",
    "duration": "03:52",
    "tone": "rose",
    "glyph": "♩",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 03:52。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1B2uh6yEjh",
    "cid": "40793083327",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40793083327",
        "title": "【お布団巻き/歌切】リナリア",
        "duration": 232
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/27/33/40793083327/40793083327-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&deadline=1798289935&uipk=5&gen=playurlv3&og=ali&nbs=1&trid=000081b4af4dbf1745eca0d1673ebadf584h&mid=0&oi=0x200102503029003200000000c0a87eaf&os=bcache&upsig=d41d3357f3d6214fb67ad1216d7f74e0&uparams=e,platform,deadline,uipk,gen,og,nbs,trid,mid,oi,os&cdnid=3807&bvc=vod&nettype=0&bw=462585&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289935
  },
  {
    "id": "creation-BV1cnua6HEDb",
    "bvid": "BV1cnua6HEDb",
    "title": "【お布団巻き/歌切】ぼくらのレットイットビ",
    "category": "歌切",
    "date": "2026-08-11",
    "duration": "04:18",
    "tone": "sage",
    "glyph": "♬",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:18。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1cnua6HEDb",
    "cid": "40793082002",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40793082002",
        "title": "【お布団巻き/歌切】ぼくらのレットイットビ",
        "duration": 258
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/02/20/40793082002/40793082002-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&oi=0x200102503029003200000000c0a87eaf&os=bcache&og=cos&trid=00007a9902244f3f4013ac2a1bc7be099c9h&deadline=1798290069&platform=html5&nbs=1&uipk=5&gen=playurlv3&upsig=ff7c482b04e1feecad9639124c193fad&uparams=e,mid,oi,os,og,trid,deadline,platform,nbs,uipk,gen&cdnid=34902&bvc=vod&nettype=0&bw=387460&lrs=0&V=v3.1.8.0&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290069
  },
  {
    "id": "creation-BV1Hnua6HE2p",
    "bvid": "BV1Hnua6HE2p",
    "title": "【お布団巻き/歌切】なんでもないや",
    "category": "歌切",
    "date": "2026-08-11",
    "duration": "05:49",
    "tone": "butter",
    "glyph": "♪",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 05:49。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1Hnua6HE2p",
    "cid": "40793017614",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40793017614",
        "title": "【お布団巻き/歌切】なんでもないや",
        "duration": 349
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/14/76/40793017614/40793017614-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&os=bcache&trid=0000c204f3662d2e43ee956ceebbe84a9d2h&deadline=1798290070&oi=0x200102503029003200000000c0a87eaf&nbs=1&og=hw&mid=0&uipk=5&platform=html5&gen=playurlv3&upsig=02917a44d8b938d4c3c3a09aec318e7a&uparams=e,os,trid,deadline,oi,nbs,og,mid,uipk,platform,gen&cdnid=34902&bvc=vod&nettype=0&bw=446339&lrs=0&V=v3.1.8.0&f=h_0_0&agrr=0&buvid=&build=0&dl=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290070
  },
  {
    "id": "creation-BV1WLua6REqe",
    "bvid": "BV1WLua6REqe",
    "title": "【お布団巻き/歌切】クルマレテ - KOKIA",
    "category": "歌切",
    "date": "2026-08-11",
    "duration": "04:40",
    "tone": "butter",
    "glyph": "♫",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:40。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1WLua6REqe",
    "cid": "40793015829",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40793015829",
        "title": "【お布団巻き/歌切】クルマレテ - KOKIA",
        "duration": 280
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/29/58/40793015829/40793015829-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=0000fa661af84d7b499ab268de6980deb96h&uipk=5&nbs=1&platform=html5&deadline=1798290070&mid=0&gen=playurlv3&os=bcache&og=hw&oi=0x200102503029003200000000c0a87eaf&upsig=6ed5dc43585e8826e5e4ae1c7339222f&uparams=e,trid,uipk,nbs,platform,deadline,mid,gen,os,og,oi&cdnid=3801&bvc=vod&nettype=0&bw=455919&lrs=0&V=v3.1.8.0&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290070
  },
  {
    "id": "creation-BV1A7ua6WE2Z",
    "bvid": "BV1A7ua6WE2Z",
    "title": "【お布団巻き/歌切】Just Be Friends",
    "category": "歌切",
    "date": "2026-08-11",
    "duration": "06:07",
    "tone": "rose",
    "glyph": "♩",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 06:07。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1A7ua6WE2Z",
    "cid": "40792952042",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40792952042",
        "title": "【お布団巻き/歌切】Just Be Friends",
        "duration": 367
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/42/20/40792952042/40792952042-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=00009eb3421e886c40ec944d96ef1e428a8h&uipk=5&platform=html5&os=bcache&oi=0x200102503029003200000000c0a87eaf&deadline=1798290071&nbs=1&gen=playurlv3&og=hw&mid=0&upsig=9288849cdd95a9efa073c714e5df1b49&uparams=e,trid,uipk,platform,os,oi,deadline,nbs,gen,og,mid&cdnid=3801&bvc=vod&nettype=0&bw=415179&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290071
  },
  {
    "id": "creation-BV1Jsua6UErw",
    "bvid": "BV1Jsua6UErw",
    "title": "【お布団巻き/歌切】Hello",
    "category": "歌切",
    "date": "2026-08-11",
    "duration": "03:51",
    "tone": "sage",
    "glyph": "♬",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 03:51。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1Jsua6UErw",
    "cid": "40792950364",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40792950364",
        "title": "【お布団巻き/歌切】Hello",
        "duration": 231
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/64/03/40792950364/40792950364-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&nbs=1&os=bcache&trid=0000bd6b6e73f8f4400eb75544473cba036h&gen=playurlv3&og=cos&mid=0&oi=0x200102503029003200000000c0a87eaf&deadline=1798290071&uipk=5&upsig=82899b9fc38d97f410a451fd72d74202&uparams=e,platform,nbs,os,trid,gen,og,mid,oi,deadline,uipk&cdnid=34901&bvc=vod&nettype=0&bw=431120&lrs=0&V=v3.1.8&np=151371867&agrr=0&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290071
  },
  {
    "id": "creation-BV1E4ua67Eid",
    "bvid": "BV1E4ua67Eid",
    "title": "【お布団巻き/歌切】10月無口な君を忘れる",
    "category": "歌切",
    "date": "2026-08-11",
    "duration": "05:30",
    "tone": "butter",
    "glyph": "♪",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 05:30。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1E4ua67Eid",
    "cid": "40792884217",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40792884217",
        "title": "【お布団巻き/歌切】10月無口な君を忘れる",
        "duration": 330
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/17/42/40792884217/40792884217-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&og=hw&platform=html5&trid=0000095e2dc486124880948c44eb2fe4292h&uipk=5&oi=0x200102503029003200000000c0a87eaf&mid=0&nbs=1&gen=playurlv3&os=bcache&deadline=1798290072&upsig=b2cfd03781136c4603fd1975c288128f&uparams=e,og,platform,trid,uipk,oi,mid,nbs,gen,os,deadline&cdnid=3807&bvc=vod&nettype=0&bw=460489&lrs=0&V=v3.1.8.0&f=h_0_0&agrr=0&buvid=&build=0&dl=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290072
  },
  {
    "id": "creation-BV1sRun6bEW1",
    "bvid": "BV1sRun6bEW1",
    "title": "【即兴小剧场】出轨被发现后……【お布団巻き】",
    "category": "二创",
    "date": "2026-08-07",
    "duration": "06:45",
    "tone": "butter",
    "glyph": "✦",
    "author": "叶叶叶叶叶书瑶",
    "note": "剪辑于2026年08月06日02点直播回放：安眠薬。 主播：お布団巻き 地址： 切轴翻：我 校对：你 世界上最好（haipa）的",
    "cover": "https://i2.hdslb.com/bfs/archive/67e32a3066f7ea4e87c39fcc8a6b3407f11248ea.jpg",
    "url": "https://www.bilibili.com/video/BV1sRun6bEW1",
    "cid": "40663322589",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40663322589",
        "title": "【即兴小剧场】出轨被发现后……【お布団巻き】",
        "duration": 405
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/89/25/40663322589/40663322589-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&uipk=5&gen=playurlv3&os=bcache&deadline=1798290023&trid=0000806e67e149a64d0f80953de662b4b22h&oi=0x200102503029003200000000c0a87eaf&nbs=1&og=cos&platform=html5&upsig=c6383348ff3ce9c7d0e16702cd95f22b&uparams=e,mid,uipk,gen,os,deadline,trid,oi,nbs,og,platform&cdnid=42416&bvc=vod&nettype=0&bw=240299&lrs=0&V=v3.1.8&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290023
  },
  {
    "id": "creation-BV12EMr6SEjL",
    "bvid": "BV12EMr6SEjL",
    "title": "【お布団巻き/歌切】樱花樱花想见你",
    "category": "歌切",
    "date": "2026-08-05",
    "duration": "04:59",
    "tone": "peach",
    "glyph": "♩",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:59。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV12EMr6SEjL",
    "cid": "40608596238",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40608596238",
        "title": "【お布団巻き/歌切】樱花樱花想见你",
        "duration": 299
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/38/62/40608596238/40608596238-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&trid=0000f8123060333c474ca1466c22d3c86c1h&uipk=5&mid=0&platform=html5&nbs=1&gen=playurlv3&os=bcache&og=cos&deadline=1798290077&upsig=db31050297a149a40c9f7a0a75caf388&uparams=e,oi,trid,uipk,mid,platform,nbs,gen,os,og,deadline&cdnid=3806&bvc=vod&nettype=0&bw=414478&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&np=151371867&f=h_0_0&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290077
  },
  {
    "id": "creation-BV12EMr6SEqG",
    "bvid": "BV12EMr6SEqG",
    "title": "【お布団巻き/歌切】心墙",
    "category": "歌切",
    "date": "2026-08-05",
    "duration": "03:44",
    "tone": "sage",
    "glyph": "♬",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 03:44。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV12EMr6SEqG",
    "cid": "40608532682",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40608532682",
        "title": "【お布団巻き/歌切】心墙",
        "duration": 224
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/82/26/40608532682/40608532682-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&og=hw&uipk=5&os=bcache&nbs=1&platform=html5&mid=0&deadline=1798290077&oi=0x200102503029003200000000c0a87eaf&trid=000042b584b5f17947f3a7ace8740f44267h&upsig=f1d70c8427de8df2b1c4395ca6bf5019&uparams=e,gen,og,uipk,os,nbs,platform,mid,deadline,oi,trid&cdnid=3807&bvc=vod&nettype=0&bw=401992&lrs=0&V=v3.1.8&np=151371867&agrr=0&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290077
  },
  {
    "id": "creation-BV1RwMr6hEkw",
    "bvid": "BV1RwMr6hEkw",
    "title": "【お布団巻き/歌切】天狼星的心脏",
    "category": "歌切",
    "date": "2026-08-05",
    "duration": "04:59",
    "tone": "sage",
    "glyph": "♪",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:59。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1RwMr6hEkw",
    "cid": "40608402738",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40608402738",
        "title": "【お布団巻き/歌切】天狼星的心脏",
        "duration": 299
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/38/27/40608402738/40608402738-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&uipk=5&oi=0x200102503029003200000000c0a87eaf&platform=html5&mid=0&deadline=1798290078&os=bcache&og=cos&trid=0000cfc4163a3851472691f23fa70dfd3c3h&gen=playurlv3&upsig=23cc6fd464580c95129f1ac288cc675a&uparams=e,nbs,uipk,oi,platform,mid,deadline,os,og,trid,gen&cdnid=3803&bvc=vod&nettype=0&bw=420986&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290078
  },
  {
    "id": "creation-BV1dcMr6wE3Z",
    "bvid": "BV1dcMr6wE3Z",
    "title": "【お布団巻き/歌切】蝶々結び",
    "category": "歌切",
    "date": "2026-08-05",
    "duration": "04:49",
    "tone": "butter",
    "glyph": "♫",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:49。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1dcMr6wE3Z",
    "cid": "40608137875",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40608137875",
        "title": "【お布団巻き/歌切】蝶々結び",
        "duration": 289
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/75/78/40608137875/40608137875-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&os=bcache&nbs=1&oi=0x200102503029003200000000c0a87eaf&mid=0&deadline=1798290078&og=hw&platform=html5&trid=00006fe948d42d6244fb8efb02b16f6f0efh&uipk=5&gen=playurlv3&upsig=a855b2aa667dd5389922aa0dd3f859b6&uparams=e,os,nbs,oi,mid,deadline,og,platform,trid,uipk,gen&cdnid=3804&bvc=vod&nettype=0&bw=374024&lrs=0&V=v3.1.8.0&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290078
  },
  {
    "id": "creation-BV15PMr6cELa",
    "bvid": "BV15PMr6cELa",
    "title": "【お布団巻き/歌切】目标是宝可梦大师",
    "category": "歌切",
    "date": "2026-08-05",
    "duration": "04:11",
    "tone": "rose",
    "glyph": "♩",
    "author": "钅太",
    "note": "2026.08.05: 怪叫纯享: お布団巻き 的 的",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV15PMr6cELa",
    "cid": "40608271832",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40608271832",
        "title": "【お布団巻き/歌切】目标是宝可梦大师",
        "duration": 251
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/32/18/40608271832/40608271832-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=000053b396df662b4d4780cdc6b3825db2ah&oi=0x200102503029003200000000c0a87eaf&nbs=1&uipk=5&deadline=1798290079&gen=playurlv3&platform=html5&mid=0&os=bcache&og=hw&upsig=ddcbc6d1af9ab02d80c988269cd61f84&uparams=e,trid,oi,nbs,uipk,deadline,gen,platform,mid,os,og&cdnid=3804&bvc=vod&nettype=0&bw=422104&lrs=0&V=v3.1.8&f=h_0_0&agrr=0&buvid=&build=0&dl=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290079
  },
  {
    "id": "creation-BV19PMr6FEhh",
    "bvid": "BV19PMr6FEhh",
    "title": "【お布団巻き/歌切】花与记忆",
    "category": "歌切",
    "date": "2026-08-05",
    "duration": "05:41",
    "tone": "peach",
    "glyph": "♪",
    "author": "钅太",
    "note": "歌切自 2026 年 8 月 5 日的直播（BV1izMz6tEHi），由投稿者钅太剪辑；原曲名《花与记忆》。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV19PMr6FEhh",
    "cid": "40608268887",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40608268887",
        "title": "【お布団巻き/歌切】花与记忆",
        "duration": 341
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/87/88/40608268887/40608268887-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&gen=playurlv3&platform=html5&trid=0000554bb76bf702425096ea38ebc55924fh&deadline=1798289925&oi=0x200102503029003200000000c0a87eaf&os=bcache&og=hw&mid=0&nbs=1&upsig=9b7e0be28ab02ac2a369e0c4f8c477bb&uparams=e,uipk,gen,platform,trid,deadline,oi,os,og,mid,nbs&cdnid=3806&bvc=vod&nettype=0&bw=433805&lrs=0&V=v3.1.8&f=h_0_0&agrr=1&buvid=&build=0&dl=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289925
  },
  {
    "id": "creation-BV1LcMr6AEW4",
    "bvid": "BV1LcMr6AEW4",
    "title": "【お布団巻き/歌切】春泥棒",
    "category": "歌切",
    "date": "2026-08-05",
    "duration": "04:52",
    "tone": "butter",
    "glyph": "♪",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:52。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1LcMr6AEW4",
    "cid": "40608073978",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40608073978",
        "title": "【お布団巻き/歌切】春泥棒",
        "duration": 292
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/78/39/40608073978/40608073978-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&os=bcache&oi=0x200102503029003200000000c0a87eaf&mid=0&deadline=1798290079&uipk=5&trid=0000bd8815dd05f64fad94e02155f5f2f8ch&platform=html5&gen=playurlv3&og=hw&upsig=2bb0dafeaf3d9e4c19333d6e618a0647&uparams=e,nbs,os,oi,mid,deadline,uipk,trid,platform,gen,og&cdnid=34901&bvc=vod&nettype=0&bw=410457&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290079
  },
  {
    "id": "creation-BV1RcMr6wER2",
    "bvid": "BV1RcMr6wER2",
    "title": "【お布団巻き/歌切】月が綺麗ねと言われたい！",
    "category": "歌切",
    "date": "2026-08-05",
    "duration": "03:02",
    "tone": "butter",
    "glyph": "♫",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 03:02。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1RcMr6wER2",
    "cid": "40608006989",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "40608006989",
        "title": "好想听你说月色真美",
        "duration": 147
      },
      {
        "page": 2,
        "cid": "40608007772",
        "title": "池面音片段",
        "duration": 35
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/89/69/40608006989/40608006989-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&og=ali&uipk=5&oi=0x200102503029003200000000c0a87eaf&trid=0000400f5a096f98405dbbcbcef173f1bceh&gen=playurlv3&os=bcache&deadline=1798290080&platform=html5&nbs=1&upsig=fbf7f8da034c8a6e21c54573d70ba413&uparams=e,mid,og,uipk,oi,trid,gen,os,deadline,platform,nbs&cdnid=42415&bvc=vod&nettype=0&bw=465444&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&agrr=0&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290080
  },
  {
    "id": "creation-BV1GMMr6tE8N",
    "bvid": "BV1GMMr6tE8N",
    "title": "【お布団巻き/歌切】不为人知的鹅妈妈童谣(アンノウン・マザーグース)",
    "category": "歌切",
    "date": "2026-08-05",
    "duration": "04:37",
    "tone": "rose",
    "glyph": "♩",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:37。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1GMMr6tE8N",
    "cid": "40607878148",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40607878148",
        "title": "【お布団巻き/歌切】不为人知的鹅妈妈童谣(アンノウン・マザーグース)",
        "duration": 277
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/48/81/40607878148/40607878148-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&uipk=5&oi=0x200102503029003200000000c0a87eaf&trid=000017344e4739304fc38b9bbe3e97bc20eh&mid=0&platform=html5&gen=playurlv3&deadline=1798290081&os=bcache&og=cos&upsig=b80600b9c1905a323efb7863a4f127fe&uparams=e,nbs,uipk,oi,trid,mid,platform,gen,deadline,os,og&cdnid=3806&bvc=vod&nettype=0&bw=439622&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290081
  },
  {
    "id": "creation-BV1DuMr6dEBt",
    "bvid": "BV1DuMr6dEBt",
    "title": "【お布団巻き/歌切】テレパス",
    "category": "歌切",
    "date": "2026-08-05",
    "duration": "04:53",
    "tone": "peach",
    "glyph": "♬",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:53。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1DuMr6dEBt",
    "cid": "40607746696",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40607746696",
        "title": "【お布団巻き/歌切】テレパス",
        "duration": 293
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/96/66/40607746696/40607746696-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&uipk=5&nbs=1&mid=0&gen=playurlv3&os=bcache&trid=00001392f8d73030445cbcad81609a8be96h&deadline=1798290081&platform=html5&og=hw&upsig=9c87c4545c0d4ba4100642204988623b&uparams=e,oi,uipk,nbs,mid,gen,os,trid,deadline,platform,og&cdnid=3801&bvc=vod&nettype=0&bw=384224&lrs=0&V=v3.1.8&buvid=&build=0&np=151371867&dl=0&f=h_0_0&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290081
  },
  {
    "id": "creation-BV1VNMr68EYN",
    "bvid": "BV1VNMr68EYN",
    "title": "【お布団巻き/歌切】One Last Kiss",
    "category": "歌切",
    "date": "2026-08-05",
    "duration": "04:13",
    "tone": "butter",
    "glyph": "♪",
    "author": "钅太",
    "note": "2026.08.05: 来逛卢浮宫了 お布団巻き 的 的",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1VNMr68EYN",
    "cid": "40607680167",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40607680167",
        "title": "【お布団巻き/歌切】One Last Kiss",
        "duration": 253
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/67/01/40607680167/40607680167-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&nbs=1&uipk=5&os=bcache&deadline=1798290082&platform=html5&gen=playurlv3&og=hw&trid=000070762e8df1774750ac50a8b78a6f39ah&mid=0&upsig=ac7ad620b4dba5b4087280be6a7bd2b8&uparams=e,oi,nbs,uipk,os,deadline,platform,gen,og,trid,mid&cdnid=42415&bvc=vod&nettype=0&bw=402995&lrs=0&V=v3.1.8.0&np=151371867&build=0&dl=0&f=h_0_0&agrr=0&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290082
  },
  {
    "id": "creation-BV1GKMr6fED8",
    "bvid": "BV1GKMr6fED8",
    "title": "【お布団巻き/歌切】me me she",
    "category": "歌切",
    "date": "2026-08-05",
    "duration": "04:47",
    "tone": "sage",
    "glyph": "♫",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:47。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1GKMr6fED8",
    "cid": "40607484398",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40607484398",
        "title": "【お布団巻き/歌切】me me she",
        "duration": 287
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/98/43/40607484398/40607484398-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=0000dc18356a18a54388ab1c6d96b084be0h&uipk=5&platform=html5&oi=0x200102503029003200000000c0a87eaf&mid=0&os=bcache&og=hw&deadline=1798290082&nbs=1&gen=playurlv3&upsig=e6ce29cafdd907941315e82a3d40502c&uparams=e,trid,uipk,platform,oi,mid,os,og,deadline,nbs,gen&cdnid=3804&bvc=vod&nettype=0&bw=435303&lrs=0&V=v3.1.8.0&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290082
  },
  {
    "id": "creation-BV1d3GK6GE5S",
    "bvid": "BV1d3GK6GE5S",
    "title": "【お布団巻き/歌切】For水果篮子",
    "category": "歌切",
    "date": "2026-08-01",
    "duration": "03:25",
    "tone": "rose",
    "glyph": "♩",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 03:25。",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1d3GK6GE5S",
    "cid": "40484143968",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40484143968",
        "title": "【お布団巻き/歌切】For水果篮子",
        "duration": 205
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/68/39/40484143968/40484143968-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&mid=0&nbs=1&gen=playurlv3&deadline=1798290083&trid=00009171352315cd475d996ef2062c70775h&os=bcache&og=hw&uipk=5&oi=0x200102503029003200000000c0a87eaf&upsig=d765391f9e2a5b6f13b9e0b89ea56707&uparams=e,platform,mid,nbs,gen,deadline,trid,os,og,uipk,oi&cdnid=3805&bvc=vod&nettype=0&bw=436902&lrs=0&V=v3.1.8&buvid=&build=0&np=151371867&dl=0&f=h_0_0&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290083
  },
  {
    "id": "creation-BV1RGGK6rEhX",
    "bvid": "BV1RGGK6rEhX",
    "title": "【お布団巻き/歌切】普通朋友",
    "category": "歌切",
    "date": "2026-08-01",
    "duration": "04:28",
    "tone": "peach",
    "glyph": "♬",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:28。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1RGGK6rEhX",
    "cid": "40484079975",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40484079975",
        "title": "【お布団巻き/歌切】普通朋友",
        "duration": 268
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/75/99/40484079975/40484079975-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&uipk=5&platform=html5&gen=playurlv3&og=hw&mid=0&deadline=1798290083&trid=0000ce985b092b4843119605c6791b35fe6h&oi=0x200102503029003200000000c0a87eaf&os=bcache&upsig=ebf438d4f6df5b5fe212055d2b8c96e5&uparams=e,nbs,uipk,platform,gen,og,mid,deadline,trid,oi,os&cdnid=42416&bvc=vod&nettype=0&bw=450487&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290083
  },
  {
    "id": "creation-BV1oMGK65EBo",
    "bvid": "BV1oMGK65EBo",
    "title": "【お布団巻き/歌切】金色野原",
    "category": "歌切",
    "date": "2026-08-01",
    "duration": "03:46",
    "tone": "peach",
    "glyph": "♪",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 03:46。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1oMGK65EBo",
    "cid": "40484015624",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40484015624",
        "title": "【お布団巻き/歌切】金色野原",
        "duration": 226
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/24/56/40484015624/40484015624-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&nbs=1&platform=html5&trid=00006a4b548993274ff383b4f918a671a54h&og=cos&uipk=5&oi=0x200102503029003200000000c0a87eaf&deadline=1798290084&gen=playurlv3&os=bcache&upsig=a8289cfc8900a2d52ba043f667ab9812&uparams=e,mid,nbs,platform,trid,og,uipk,oi,deadline,gen,os&cdnid=42415&bvc=vod&nettype=0&bw=416625&lrs=0&V=v3.1.8&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290084
  },
  {
    "id": "creation-BV1duGK6CEag",
    "bvid": "BV1duGK6CEag",
    "title": "【お布団巻き/歌切】红豆",
    "category": "歌切",
    "date": "2026-08-01",
    "duration": "04:15",
    "tone": "rose",
    "glyph": "♫",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:15。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1duGK6CEag",
    "cid": "40484013908",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40484013908",
        "title": "【お布団巻き/歌切】红豆",
        "duration": 255
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/08/39/40484013908/40484013908-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&uipk=5&os=bcache&deadline=1798289929&mid=0&gen=playurlv3&og=ali&oi=0x200102503029003200000000c0a87eaf&platform=html5&trid=00008228523017774a4fbbcb8bd7eeb585bh&upsig=13fed82f728e076a1019cb91d279a692&uparams=e,nbs,uipk,os,deadline,mid,gen,og,oi,platform,trid&cdnid=3801&bvc=vod&nettype=0&bw=413032&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289929
  },
  {
    "id": "creation-BV1X7GK6uEY2",
    "bvid": "BV1X7GK6uEY2",
    "title": "【お布団巻き/歌切】匆匆那年",
    "category": "歌切",
    "date": "2026-08-01",
    "duration": "04:18",
    "tone": "peach",
    "glyph": "♩",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:18。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1X7GK6uEY2",
    "cid": "40483949020",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40483949020",
        "title": "【お布団巻き/歌切】匆匆那年",
        "duration": 258
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/20/90/40483949020/40483949020-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=0000433f8e15f5e44f5e9b2bfb7b5b10f6fh&deadline=1798289932&platform=html5&gen=playurlv3&os=bcache&uipk=5&mid=0&nbs=1&oi=0x200102503029003200000000c0a87eaf&og=cos&upsig=67a4923d1ba30e28548ca6ebd73e4b55&uparams=e,trid,deadline,platform,gen,os,uipk,mid,nbs,oi,og&cdnid=3802&bvc=vod&nettype=0&bw=425837&lrs=0&V=v3.1.8&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289932
  },
  {
    "id": "creation-BV1X7GK6MEiS",
    "bvid": "BV1X7GK6MEiS",
    "title": "【お布団巻き/歌切】不听摇滚的你",
    "category": "歌切",
    "date": "2026-08-01",
    "duration": "04:05",
    "tone": "peach",
    "glyph": "♬",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:05。",
    "cover": "https://i1.hdslb.com/bfs/archive/6ee06ba0e2d17bd67d7ca14de28bb7f6bf2d42a9.jpg",
    "url": "https://www.bilibili.com/video/BV1X7GK6MEiS",
    "cid": "40483881632",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40483881632",
        "title": "【お布団巻き/歌切】不听摇滚的你",
        "duration": 245
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/32/16/40483881632/40483881632-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&deadline=1798290084&gen=playurlv3&os=bcache&og=hw&mid=0&nbs=1&oi=0x200102503029003200000000c0a87eaf&trid=00000b8b4c56bb174dae8f7bd8418ca8d52h&uipk=5&upsig=bf1f0daa63e11c08e4eb61a6f557a9fb&uparams=e,platform,deadline,gen,os,og,mid,nbs,oi,trid,uipk&cdnid=3801&bvc=vod&nettype=0&bw=435938&lrs=0&V=v3.1.8&np=151371867&build=0&dl=0&f=h_0_0&agrr=0&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290084
  },
  {
    "id": "creation-BV1CLgf6YEwy",
    "bvid": "BV1CLgf6YEwy",
    "title": "【歌切】【お布団巻き】来自oftmk的耳边suki~心拍数#0822",
    "category": "歌切",
    "date": "2026-07-27",
    "duration": "04:35",
    "tone": "butter",
    "glyph": "♪",
    "author": "夕涼見三",
    "note": "「夕涼見三」剪辑的直播歌切，时长 04:35。",
    "cover": "https://i0.hdslb.com/bfs/archive/942dd3cb3d1810c11c06e6340eaa1cf32717afaf.jpg",
    "url": "https://www.bilibili.com/video/BV1CLgf6YEwy",
    "cid": "40335574758",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40335574758",
        "title": "【歌切】【お布団巻き】来自oftmk的耳边suki~心拍数#0822",
        "duration": 275
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/58/47/40335574758/40335574758-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&platform=html5&gen=playurlv3&trid=0000666df74281334913b6e2078cd2b43feh&uipk=5&mid=0&deadline=1798289931&os=bcache&og=ali&nbs=1&upsig=6eae07df56d512cde107ee02e0169c2e&uparams=e,oi,platform,gen,trid,uipk,mid,deadline,os,og,nbs&cdnid=3805&bvc=vod&nettype=0&bw=402897&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289931
  },
  {
    "id": "creation-BV1C5Kp6XEk6",
    "bvid": "BV1C5Kp6XEk6",
    "title": "【お布団巻き/歌切】星象仪",
    "category": "歌切",
    "date": "2026-07-20",
    "duration": "05:20",
    "tone": "rose",
    "glyph": "♫",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 05:20。",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1C5Kp6XEk6",
    "cid": "40134641689",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40134641689",
        "title": "星象仪",
        "duration": 320
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/89/16/40134641689/40134641689-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&os=bcache&platform=html5&mid=0&oi=0x200102503029003200000000c0a87eaf&deadline=1798290091&og=hw&trid=000013c5bbcc71534defb38df0500cccce8h&nbs=1&uipk=5&gen=playurlv3&upsig=72c6c28dfdf87f894a0f537589bb5bcc&uparams=e,os,platform,mid,oi,deadline,og,trid,nbs,uipk,gen&cdnid=42415&bvc=vod&nettype=0&bw=435795&lrs=0&V=v3.1.8&build=0&dl=0&np=151371867&f=h_0_0&agrr=0&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290091
  },
  {
    "id": "creation-BV1kjKp6HEoS",
    "bvid": "BV1kjKp6HEoS",
    "title": "【お布団巻き/歌切】嘘月",
    "category": "歌切",
    "date": "2026-07-20",
    "duration": "04:50",
    "tone": "rose",
    "glyph": "♩",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:50。",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1kjKp6HEoS",
    "cid": "40134511008",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40134511008",
        "title": "嘘月",
        "duration": 290
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/08/10/40134511008/40134511008-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&uipk=5&os=bcache&deadline=1798290091&platform=html5&oi=0x200102503029003200000000c0a87eaf&trid=0000410da10e9ab2443cb64460387160eaeh&gen=playurlv3&og=hw&mid=0&upsig=ca3b72f80335c050b325279282aae7cf&uparams=e,nbs,uipk,os,deadline,platform,oi,trid,gen,og,mid&cdnid=34901&bvc=vod&nettype=0&bw=432751&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290091
  },
  {
    "id": "creation-BV1fWKp62Eqt",
    "bvid": "BV1fWKp62Eqt",
    "title": "【お布団巻き/歌切】烟草",
    "category": "歌切",
    "date": "2026-07-20",
    "duration": "06:04",
    "tone": "rose",
    "glyph": "♬",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 06:04。",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1fWKp62Eqt",
    "cid": "40134445040",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40134445040",
        "title": "烟草",
        "duration": 364
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/40/50/40134445040/40134445040-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290092&mid=0&og=cos&trid=00000a07592f66f04db4a4fefe7ad9d210eh&nbs=1&uipk=5&gen=playurlv3&os=bcache&platform=html5&oi=0x200102503029003200000000c0a87eaf&upsig=e5db0ab540144143f4696754de669b0d&uparams=e,deadline,mid,og,trid,nbs,uipk,gen,os,platform,oi&cdnid=42416&bvc=vod&nettype=0&bw=436338&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290092
  },
  {
    "id": "creation-BV1fWKp62EmC",
    "bvid": "BV1fWKp62EmC",
    "title": "【お布団巻き/歌切】寄り酔い",
    "category": "歌切",
    "date": "2026-07-20",
    "duration": "03:49",
    "tone": "sage",
    "glyph": "♪",
    "author": "钅太",
    "note": "2026.07.20: 第二次切 お布団巻き 的 的",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1fWKp62EmC",
    "cid": "40134377743",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40134377743",
        "title": "倚醉",
        "duration": 229
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/43/77/40134377743/40134377743-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&deadline=1798290092&platform=html5&trid=00001d002a7589d34dfb9d8d460f10b8be5h&og=hw&nbs=1&oi=0x200102503029003200000000c0a87eaf&uipk=5&gen=playurlv3&os=bcache&upsig=7c37cf5b9e7aa105db832c1ff2444203&uparams=e,mid,deadline,platform,trid,og,nbs,oi,uipk,gen,os&cdnid=3803&bvc=vod&nettype=0&bw=461599&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&agrr=0&np=151371867&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290092
  },
  {
    "id": "creation-BV1BxKp6LEiX",
    "bvid": "BV1BxKp6LEiX",
    "title": "【お布団巻き/歌切】恋をしたから",
    "category": "歌切",
    "date": "2026-07-20",
    "duration": "04:20",
    "tone": "sage",
    "glyph": "♫",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:20。",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1BxKp6LEiX",
    "cid": "40134248163",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40134248163",
        "title": "因为恋爱了",
        "duration": 260
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/63/81/40134248163/40134248163-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&os=bcache&mid=0&deadline=1798290093&nbs=1&og=cos&platform=html5&trid=0000251d741c291a48f49ac0fea4a1a45b6h&oi=0x200102503029003200000000c0a87eaf&uipk=5&upsig=069c668210273658ea156ec3eedeae74&uparams=e,gen,os,mid,deadline,nbs,og,platform,trid,oi,uipk&cdnid=3801&bvc=vod&nettype=0&bw=411268&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&agrr=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290093
  },
  {
    "id": "creation-BV1FnKp6SED8",
    "bvid": "BV1FnKp6SED8",
    "title": "【お布団巻き/歌切】HIDE AND SEEK",
    "category": "歌切",
    "date": "2026-07-20",
    "duration": "03:37",
    "tone": "sage",
    "glyph": "♩",
    "author": "钅太",
    "note": "2026.07.20: 每次投切片的时候，歌名是片假名的都看力竭了 お布団巻き 的 的",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1FnKp6SED8",
    "cid": "40134119291",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40134119291",
        "title": "自伤无色",
        "duration": 217
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/91/92/40134119291/40134119291-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&trid=000004631e07129c4c4e81947c612909121h&oi=0x200102503029003200000000c0a87eaf&deadline=1798290094&gen=playurlv3&os=bcache&mid=0&nbs=1&platform=html5&og=hw&upsig=cc713d7445417b4fef2b30e7a7a51285&uparams=e,uipk,trid,oi,deadline,gen,os,mid,nbs,platform,og&cdnid=3804&bvc=vod&nettype=0&bw=453353&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&agrr=0&buvid=&np=151371867&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290094
  },
  {
    "id": "creation-BV1sRKp6xEwv",
    "bvid": "BV1sRKp6xEwv",
    "title": "【お布団巻き/歌切】Alice",
    "category": "歌切",
    "date": "2026-07-20",
    "duration": "04:03",
    "tone": "butter",
    "glyph": "♬",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:03。",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1sRKp6xEwv",
    "cid": "40133857104",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40133857104",
        "title": "Alice",
        "duration": 243
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/04/71/40133857104/40133857104-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&deadline=1798289931&oi=0x200102503029003200000000c0a87eaf&trid=00004c0350894ce74fce986e6fdb6408a24h&gen=playurlv3&og=cos&uipk=5&platform=html5&nbs=1&os=bcache&upsig=17d5c726631c0e1dfdeaf25f16456cf0&uparams=e,mid,deadline,oi,trid,gen,og,uipk,platform,nbs,os&cdnid=3807&bvc=vod&nettype=0&bw=432569&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&agrr=1&np=151371867&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289931
  },
  {
    "id": "creation-BV1WdKp6RExU",
    "bvid": "BV1WdKp6RExU",
    "title": "【お布団巻き/歌切】ベテルギウス",
    "category": "歌切",
    "date": "2026-07-20",
    "duration": "04:00",
    "tone": "rose",
    "glyph": "♪",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:00。",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1WdKp6RExU",
    "cid": "40133791191",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40133791191",
        "title": "beterugiusu",
        "duration": 240
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/91/11/40133791191/40133791191-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&gen=playurlv3&os=bcache&og=cos&trid=000071a1e214b7ba4a67a264c645d97cfbeh&nbs=1&platform=html5&mid=0&oi=0x200102503029003200000000c0a87eaf&deadline=1798290094&upsig=ce20cc87dcc237862cdbd5b12b6054f1&uparams=e,uipk,gen,os,og,trid,nbs,platform,mid,oi,deadline&cdnid=3804&bvc=vod&nettype=0&bw=455273&lrs=0&V=v3.1.8&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290094
  },
  {
    "id": "creation-BV1pdKp6REdo",
    "bvid": "BV1pdKp6REdo",
    "title": "【お布団巻き/歌切】Letter Song - doriko",
    "category": "歌切",
    "date": "2026-07-20",
    "duration": "05:39",
    "tone": "peach",
    "glyph": "♫",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 05:39。",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1pdKp6REdo",
    "cid": "40133659647",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40133659647",
        "title": "letter song",
        "duration": 339
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/47/96/40133659647/40133659647-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&trid=000005314ca6b0a44b2a8ef598ac73340e0h&gen=playurlv3&nbs=1&uipk=5&os=bcache&og=hw&mid=0&deadline=1798290095&platform=html5&upsig=b35740e8bad91eb3afea40d5be548904&uparams=e,oi,trid,gen,nbs,uipk,os,og,mid,deadline,platform&cdnid=3802&bvc=vod&nettype=0&bw=419134&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&agrr=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290095
  },
  {
    "id": "creation-BV1xQKp6tEYc",
    "bvid": "BV1xQKp6tEYc",
    "title": "【お布団巻き/歌切】プロポーズ - 内緒のピアス",
    "category": "歌切",
    "date": "2026-07-20",
    "duration": "03:53",
    "tone": "butter",
    "glyph": "♩",
    "author": "钅太",
    "note": "2026.07.20: 小卷宝宝，你是一个很狡猾很狡猾很狡猾很狡猾的人啊，惩罚我在你的自私中完美地腐烂堕落，听我说听我说听我说听我说听我说听我说嘛，求你了…",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1xQKp6tEYc",
    "cid": "40133529081",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40133529081",
        "title": "propose（内绪）",
        "duration": 233
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/81/90/40133529081/40133529081-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&deadline=1798290095&nbs=1&trid=0000e74530415ccc460f9b7c95bf8eb5c3bh&oi=0x200102503029003200000000c0a87eaf&uipk=5&platform=html5&gen=playurlv3&os=bcache&og=ali&upsig=689dcd620f66bee02399a5db77ac8a92&uparams=e,mid,deadline,nbs,trid,oi,uipk,platform,gen,os,og&cdnid=3805&bvc=vod&nettype=0&bw=441323&lrs=0&V=v3.1.8.0&dl=0&np=151371867&f=h_0_0&agrr=0&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290095
  },
  {
    "id": "creation-BV1rcKW6HEvC",
    "bvid": "BV1rcKW6HEvC",
    "title": "【お布団巻き/歌切】unomi",
    "category": "歌切",
    "date": "2026-07-20",
    "duration": "09:05",
    "tone": "butter",
    "glyph": "♬",
    "author": "钅太",
    "note": "2026.07.20: 九分钟超长耐久，太好睡啦 お布団巻き 的 的",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1rcKW6HEvC",
    "cid": "40133463560",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40133463560",
        "title": "unomi",
        "duration": 545
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/60/35/40133463560/40133463560-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&gen=playurlv3&os=bcache&oi=0x200102503029003200000000c0a87eaf&deadline=1798289934&nbs=1&og=cos&platform=html5&trid=000070c7a1900f6349e6bcfe8fbbf7dc665h&uipk=5&upsig=b64443a6ba1dae5f33d5a35c30075f9e&uparams=e,mid,gen,os,oi,deadline,nbs,og,platform,trid,uipk&cdnid=34902&bvc=vod&nettype=0&bw=402800&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289934
  },
  {
    "id": "creation-BV1rcKW6HErX",
    "bvid": "BV1rcKW6HErX",
    "title": "【お布団巻き/歌切】爱你",
    "category": "歌切",
    "date": "2026-07-20",
    "duration": "03:36",
    "tone": "rose",
    "glyph": "♪",
    "author": "钅太",
    "note": "2026.07.20: 甜甜甜 お布団巻き 的 的",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1rcKW6HErX",
    "cid": "40133460072",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40133460072",
        "title": "爱你",
        "duration": 216
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/72/00/40133460072/40133460072-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&nbs=1&uipk=5&deadline=1798290057&platform=html5&gen=playurlv3&os=bcache&oi=0x200102503029003200000000c0a87eaf&trid=000013046b62b8904112a3c92bd97825316h&og=hw&upsig=0c7512c371a946400e2d4904aecddc6a&uparams=e,mid,nbs,uipk,deadline,platform,gen,os,oi,trid,og&cdnid=3802&bvc=vod&nettype=0&bw=446104&lrs=0&V=v3.1.8.0&agrr=1&buvid=&np=151371867&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290057
  },
  {
    "id": "creation-BV1nwKW6DEE2",
    "bvid": "BV1nwKW6DEE2",
    "title": "【お布団巻き/歌切】宝石",
    "category": "歌切",
    "date": "2026-07-20",
    "duration": "09:38",
    "tone": "rose",
    "glyph": "♫",
    "author": "钅太",
    "note": "2026.07.20: 别野加卷这一块 お布団巻き 的 的",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1nwKW6DEE2",
    "cid": "40133331521",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40133331521",
        "title": "宝石",
        "duration": 578
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/21/15/40133331521/40133331521-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&platform=html5&oi=0x200102503029003200000000c0a87eaf&uipk=5&gen=playurlv3&og=hw&trid=000015cafa9b23f541eaa556dc1c8bfb0b8h&mid=0&deadline=1798290096&os=bcache&upsig=c2c7b14b418e440385561f89eb8599e3&uparams=e,nbs,platform,oi,uipk,gen,og,trid,mid,deadline,os&cdnid=3803&bvc=vod&nettype=0&bw=414908&lrs=0&V=v3.1.8&dl=0&np=151371867&f=h_0_0&agrr=0&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290096
  },
  {
    "id": "creation-BV1nwKW6DEPs",
    "bvid": "BV1nwKW6DEPs",
    "title": "【お布団巻き/歌切】后来",
    "category": "歌切",
    "date": "2026-07-20",
    "duration": "05:34",
    "tone": "butter",
    "glyph": "♩",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 05:34。",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1nwKW6DEPs",
    "cid": "40133070219",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40133070219",
        "title": "后来",
        "duration": 334
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/19/02/40133070219/40133070219-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&mid=0&nbs=1&uipk=5&platform=html5&gen=playurlv3&os=bcache&trid=00002c0a52b8c2e3406383e4731c53d1cd8h&deadline=1798290096&og=hw&upsig=a669e5b0002103925ec8f8e16a910924&uparams=e,oi,mid,nbs,uipk,platform,gen,os,trid,deadline,og&cdnid=42415&bvc=vod&nettype=0&bw=433421&lrs=0&V=v3.1.8&np=151371867&agrr=0&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290096
  },
  {
    "id": "creation-BV1HfKp6XEYY",
    "bvid": "BV1HfKp6XEYY",
    "title": "【お布団巻き/歌切】朗朗晴天",
    "category": "歌切",
    "date": "2026-07-20",
    "duration": "03:34",
    "tone": "rose",
    "glyph": "♬",
    "author": "钅太",
    "note": "2026.07.20: 听得好耳熟 お布団巻き 的 的",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1HfKp6XEYY",
    "cid": "40133001326",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40133001326",
        "title": "朗朗晴天",
        "duration": 214
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/26/13/40133001326/40133001326-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=0000e15e89a623854c3dbcec2d1161add5dh&gen=playurlv3&og=hw&nbs=1&platform=html5&os=bcache&mid=0&deadline=1798290097&uipk=5&oi=0x200102503029003200000000c0a87eaf&upsig=14fc2fb78dc83e9c20d692d0d4e11ab4&uparams=e,trid,gen,og,nbs,platform,os,mid,deadline,uipk,oi&cdnid=3804&bvc=vod&nettype=0&bw=426182&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290097
  },
  {
    "id": "creation-BV18kKp6eEdp",
    "bvid": "BV18kKp6eEdp",
    "title": "【お布団巻き/歌切】少女レイ",
    "category": "歌切",
    "date": "2026-07-20",
    "duration": "04:45",
    "tone": "butter",
    "glyph": "♪",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 04:45。",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV18kKp6eEdp",
    "cid": "40132806423",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40132806423",
        "title": "少女rei",
        "duration": 285
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/23/64/40132806423/40132806423-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290097&nbs=1&os=bcache&trid=00002ab9a4f38c3541aba9af847f3f51b61h&uipk=5&mid=0&gen=playurlv3&og=cos&platform=html5&oi=0x200102503029003200000000c0a87eaf&upsig=e6cb33420aa35acee67c4dfa8ae681a4&uparams=e,deadline,nbs,os,trid,uipk,mid,gen,og,platform,oi&cdnid=3807&bvc=vod&nettype=0&bw=443287&lrs=0&V=v3.1.8.0&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290097
  },
  {
    "id": "creation-BV1azKp6iEuQ",
    "bvid": "BV1azKp6iEuQ",
    "title": "【お布団巻き/歌切】向日葵",
    "category": "歌切",
    "date": "2026-07-20",
    "duration": "05:23",
    "tone": "butter",
    "glyph": "♫",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 05:23。",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1azKp6iEuQ",
    "cid": "40132611867",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40132611867",
        "title": "向日葵",
        "duration": 323
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/67/18/40132611867/40132611867-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&uipk=5&deadline=1798289933&trid=0000758058f84b18404ca463e7973382f13h&nbs=1&oi=0x200102503029003200000000c0a87eaf&platform=html5&gen=playurlv3&os=bcache&og=cos&upsig=4995d55500e8edf9d3254ba12e7825b1&uparams=e,mid,uipk,deadline,trid,nbs,oi,platform,gen,os,og&cdnid=34902&bvc=vod&nettype=0&bw=395467&lrs=0&V=v3.1.8&np=151371867&agrr=1&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289933
  },
  {
    "id": "creation-BV1tUKp68EFw",
    "bvid": "BV1tUKp68EFw",
    "title": "【お布団巻き/歌切】文乃的幸福理论",
    "category": "歌切",
    "date": "2026-07-20",
    "duration": "05:32",
    "tone": "peach",
    "glyph": "♩",
    "author": "钅太",
    "note": "2026.07.20: 当时刚好聊到阳炎，就roll到这首下播曲 お布団巻き 的 的",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1tUKp68EFw",
    "cid": "40132218489",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40132218489",
        "title": "文乃的幸福理论",
        "duration": 332
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/89/84/40132218489/40132218489-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&trid=000086b2562f2adc4a81a28a02b962b1d0eh&gen=playurlv3&nbs=1&uipk=5&oi=0x200102503029003200000000c0a87eaf&os=bcache&og=hw&deadline=1798290098&platform=html5&upsig=eb0b443bf2d5466126524cdc2c9d1d81&uparams=e,mid,trid,gen,nbs,uipk,oi,os,og,deadline,platform&cdnid=3807&bvc=vod&nettype=0&bw=449445&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290098
  },
  {
    "id": "creation-BV1bmKp6wENA",
    "bvid": "BV1bmKp6wENA",
    "title": "【お布団巻き/歌切】自傷無色",
    "category": "歌切",
    "date": "2026-07-20",
    "duration": "03:37",
    "tone": "sage",
    "glyph": "♬",
    "author": "钅太",
    "note": "「钅太」剪辑的直播歌切，时长 03:37。",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1bmKp6wENA",
    "cid": "40132608599",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40132608599",
        "title": "向日葵",
        "duration": 217
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/99/85/40132608599/40132608599-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&os=bcache&og=cos&deadline=1798290098&trid=00006982f02a1fdd401e9c4400fe6ff2d07h&gen=playurlv3&uipk=5&oi=0x200102503029003200000000c0a87eaf&nbs=1&platform=html5&upsig=0d54cd634b3cbf1565f73802be2cf0f2&uparams=e,mid,os,og,deadline,trid,gen,uipk,oi,nbs,platform&cdnid=42415&bvc=vod&nettype=0&bw=453353&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290098
  },
  {
    "id": "creation-BV12VKm6hEoV",
    "bvid": "BV12VKm6hEoV",
    "title": "【お布団巻き/歌切】邂逅",
    "category": "歌切",
    "date": "2026-07-20",
    "duration": "05:27",
    "tone": "sage",
    "glyph": "♪",
    "author": "钅太",
    "note": "2026.07.20: 主唱太拼命了 お布団巻き 的 的",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV12VKm6hEoV",
    "cid": "40131888609",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40131888609",
        "title": "邂逅",
        "duration": 327
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/09/86/40131888609/40131888609-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&platform=html5&trid=0000145f38a824f34fc3a2fc7fa50640bc4h&mid=0&nbs=1&uipk=5&gen=playurlv3&os=bcache&deadline=1798290099&og=hw&upsig=3e61ce2869cae63b44318160d56a6ecb&uparams=e,oi,platform,trid,mid,nbs,uipk,gen,os,deadline,og&cdnid=34902&bvc=vod&nettype=0&bw=435967&lrs=0&V=v3.1.8.0&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290099
  },
  {
    "id": "creation-BV1LiKm61E1v",
    "bvid": "BV1LiKm61E1v",
    "title": "【お布団巻き/歌切】人マニア",
    "category": "歌切",
    "date": "2026-07-20",
    "duration": "02:22",
    "tone": "rose",
    "glyph": "♫",
    "author": "钅太",
    "note": "2026.07.20: 问了一下会不会原口沙辅的歌，就端上来力（喜）",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1LiKm61E1v",
    "cid": "40129200762",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40129200762",
        "title": "hitomania",
        "duration": 142
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/62/07/40129200762/40129200762-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290099&nbs=1&oi=0x200102503029003200000000c0a87eaf&trid=000057ff39074ebc4b2ca2084febaebd8f4h&platform=html5&gen=playurlv3&os=bcache&uipk=5&og=cos&mid=0&upsig=1c500e48ff459a0e0a3f7b4bd3fa7dce&uparams=e,deadline,nbs,oi,trid,platform,gen,os,uipk,og,mid&cdnid=3804&bvc=vod&nettype=0&bw=403213&lrs=0&V=v3.1.8&np=151371867&f=h_0_0&agrr=0&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290099
  },
  {
    "id": "creation-BV1k6Kv6WEeC",
    "bvid": "BV1k6Kv6WEeC",
    "title": "【自用/存档】【お布団巻き/oftmk】收到猫猫插件后开心炫耀的卷宝",
    "category": "二创",
    "date": "2026-07-19",
    "duration": "01:42",
    "tone": "sage",
    "glyph": "❋",
    "author": "夕涼見三",
    "note": "「夕涼見三」制作的二创短片，时长 01:42。",
    "cover": "https://i1.hdslb.com/bfs/archive/091e334230f20d049673e2a31bc031ccc52dbaa4.jpg",
    "url": "https://www.bilibili.com/video/BV1k6Kv6WEeC",
    "cid": "40087653505",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "40087653505",
        "title": "【自用/存档】【お布団巻き/oftmk】收到猫猫插件后开心炫耀的卷宝",
        "duration": 102
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/05/35/40087653505/40087653505-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&os=bcache&og=hw&trid=0000cbcebe488c5844bf8f4053f52e11a8bh&nbs=1&deadline=1798289946&uipk=5&mid=0&oi=0x200102503029003200000000c0a87eaf&platform=html5&gen=playurlv3&upsig=8a2812049c21fa1de9361d5fbd2bbb2f&uparams=e,os,og,trid,nbs,deadline,uipk,mid,oi,platform,gen&cdnid=3802&bvc=vod&nettype=0&bw=428362&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289946
  },
  {
    "id": "creation-BV1tAMG6MEBB",
    "bvid": "BV1tAMG6MEBB",
    "title": "【お布団巻き/歌切】可能是小手拉大手（",
    "category": "歌切",
    "date": "2026-07-09",
    "duration": "01:28",
    "tone": "butter",
    "glyph": "♬",
    "author": "钅太",
    "note": "2026.07.02: 唱一半开始自编歌词了，可爱捏，遂切。 お布団巻き 的 的",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1tAMG6MEBB",
    "cid": "39770852169",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "39770852169",
        "title": "小手拉大手摇咖啡特供版",
        "duration": 88
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/69/21/39770852169/39770852169-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&deadline=1798290102&trid=0000a7ce3fb13d664b53b62f4a8d39ca79dh&platform=html5&nbs=1&oi=0x200102503029003200000000c0a87eaf&mid=0&gen=playurlv3&os=bcache&og=hw&upsig=7eb44c38b1f76f05470f6e478a037e5b&uparams=e,uipk,deadline,trid,platform,nbs,oi,mid,gen,os,og&cdnid=3806&bvc=vod&nettype=0&bw=414301&lrs=0&V=v3.1.8.0&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290102
  },
  {
    "id": "creation-BV11TMG6vEZw",
    "bvid": "BV11TMG6vEZw",
    "title": "【お布団巻き/歌切】プロポーズ - 别野加奈",
    "category": "歌切",
    "date": "2026-07-09",
    "duration": "07:49",
    "tone": "peach",
    "glyph": "♪",
    "author": "钅太",
    "note": "2026.07.08: 好听好听 お布団巻き 的 的",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV11TMG6vEZw",
    "cid": "39770719106",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "39770719106",
        "title": "propose(别野加奈)",
        "duration": 469
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/06/91/39770719106/39770719106-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=0000f7a8077d1d2d461cb8fd344cb444398h&deadline=1798290103&uipk=5&platform=html5&oi=0x200102503029003200000000c0a87eaf&mid=0&nbs=1&gen=playurlv3&os=bcache&og=hw&upsig=7268da0aefd6a82d852e610eee041d70&uparams=e,trid,deadline,uipk,platform,oi,mid,nbs,gen,os,og&cdnid=42415&bvc=vod&nettype=0&bw=420175&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=0&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290103
  },
  {
    "id": "creation-BV18FMG6gEjb",
    "bvid": "BV18FMG6gEjb",
    "title": "【お布団巻き/歌切】STYX HELIX",
    "category": "歌切",
    "date": "2026-07-09",
    "duration": "05:38",
    "tone": "rose",
    "glyph": "♫",
    "author": "钅太",
    "note": "2026.07.02: 虽然 不会唱，但是可以剪辑大法（ お布団巻き 的 的",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV18FMG6gEjb",
    "cid": "39770784637",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "39770784637",
        "title": "切片",
        "duration": 185
      },
      {
        "page": 2,
        "cid": "39770785051",
        "title": "剪辑纯享版",
        "duration": 153
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/37/46/39770784637/39770784637-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&platform=html5&deadline=1798290103&oi=0x200102503029003200000000c0a87eaf&uipk=5&gen=playurlv3&os=bcache&og=hw&mid=0&trid=0000211f1a919a1141f387994028cb03fc1h&upsig=b1a27aa4a76f65adc90bf3eab90a908d&uparams=e,nbs,platform,deadline,oi,uipk,gen,os,og,mid,trid&cdnid=34902&bvc=vod&nettype=0&bw=410807&lrs=0&V=v3.1.8.0&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290103
  },
  {
    "id": "creation-BV1suMG6PEC4",
    "bvid": "BV1suMG6PEC4",
    "title": "【お布団巻き/歌切】プロポーズ - なとり",
    "category": "歌切",
    "date": "2026-07-09",
    "duration": "02:56",
    "tone": "butter",
    "glyph": "♩",
    "author": "钅太",
    "note": "2026.07.08: 好像是第一次唱，遂切。 お布団巻き 的 的",
    "cover": "https://i2.hdslb.com/bfs/archive/8a0051e4521d8617c9fed5052c8c8b73191069c4.jpg",
    "url": "https://www.bilibili.com/video/BV1suMG6PEC4",
    "cid": "39770654744",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "39770654744",
        "title": "propose(natori)",
        "duration": 176
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/44/47/39770654744/39770654744-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&og=hw&deadline=1798290104&nbs=1&uipk=5&platform=html5&trid=000004c34a9ac5024f72809fb480fa87379h&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&upsig=4adb1a7bf9ba45697c66da3f054f5787&uparams=e,mid,og,deadline,nbs,uipk,platform,trid,oi,gen,os&cdnid=3804&bvc=vod&nettype=0&bw=659257&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&agrr=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290104
  },
  {
    "id": "creation-BV1gVjS6vECE",
    "bvid": "BV1gVjS6vECE",
    "title": "【卷 | 自用】池面音晚安",
    "category": "二创",
    "date": "2026-06-23",
    "duration": "00:15",
    "tone": "rose",
    "glyph": "❀",
    "author": "-時雨ユカリ-",
    "note": "「-時雨ユカリ-」制作的二创短片，时长 00:15。",
    "cover": "https://i1.hdslb.com/bfs/archive/44d6097a41b7efc613a3633219714a2686584eb8.jpg",
    "url": "https://www.bilibili.com/video/BV1gVjS6vECE",
    "cid": "39346503708",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "39346503708",
        "title": "【卷 | 自用】池面音晚安",
        "duration": 15
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/08/37/39346503708/39346503708-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&mid=0&deadline=1798290045&og=cos&uipk=5&platform=html5&trid=00009b4e69efb2d94140ba6af84530084a5h&gen=playurlv3&os=bcache&nbs=1&upsig=1254da06bc197b2f61e018dd976051a4&uparams=e,oi,mid,deadline,og,uipk,platform,trid,gen,os,nbs&cdnid=3808&bvc=vod&nettype=0&bw=604274&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290045
  },
  {
    "id": "creation-BV16zJL68EPM",
    "bvid": "BV16zJL68EPM",
    "title": "【お布団巻き/歌切】お布団巻き不想从布団里出来",
    "category": "歌切",
    "date": "2026-06-13",
    "duration": "11:19",
    "tone": "butter",
    "glyph": "♫",
    "author": "钅太",
    "note": "歌切自 2026 年 6 月 12 日的直播（BV1NmE66MEBf），由投稿者钅太剪辑并手绘封面。",
    "cover": "https://i2.hdslb.com/bfs/archive/0ddcb3c9bfdd509230d4e94478ac9e067e41d9ee.jpg",
    "url": "https://www.bilibili.com/video/BV16zJL68EPM",
    "cid": "39074334249",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "39074334249",
        "title": "切片",
        "duration": 441
      },
      {
        "page": 2,
        "cid": "39074336690",
        "title": "纯享版",
        "duration": 238
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/49/42/39074334249/39074334249-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&os=bcache&uipk=5&oi=0x200102503029003200000000c0a87eaf&trid=00000e84c70f4f10414287a6052bd10ae16h&platform=html5&gen=playurlv3&og=hw&deadline=1798289927&nbs=1&upsig=127724da0ce14e08641258b1d4402d04&uparams=e,mid,os,uipk,oi,trid,platform,gen,og,deadline,nbs&cdnid=3802&bvc=vod&nettype=0&bw=394536&lrs=0&V=v3.1.8&build=0&dl=0&np=151371867&f=h_0_0&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289927
  },
  {
    "id": "creation-BV1ogEV6mEbd",
    "bvid": "BV1ogEV6mEbd",
    "title": "【oftmk】歌切 《天狼星的心脏》ヰ世界情緒",
    "category": "歌切",
    "date": "2026-06-09",
    "duration": "04:52",
    "tone": "rose",
    "glyph": "♫",
    "author": "苏轼_Official",
    "note": "「苏轼_Official」剪辑的直播歌切，时长 04:52。",
    "cover": "https://i0.hdslb.com/bfs/archive/63b75ce1f973911bf31046e5e6c2bd4e33360996.jpg",
    "url": "https://www.bilibili.com/video/BV1ogEV6mEbd",
    "cid": "38969543839",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "38969543839",
        "title": "【oftmk】歌切 《天狼星的心脏》ヰ世界情緒",
        "duration": 292
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/39/38/38969543839/38969543839-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&platform=html5&uipk=5&deadline=1798291240&os=bcache&og=cos&trid=0000a7597ff3d8924a74bf84e10cbbab3e1h&oi=0x200102503029003200000000c0a87eaf&mid=0&nbs=1&upsig=edf6041ebaac0ed1a038156e55c0d4b5&uparams=e,gen,platform,uipk,deadline,os,og,trid,oi,mid,nbs&cdnid=3805&bvc=vod&nettype=0&bw=349296&lrs=0&V=v3.1.8&build=0&dl=0&np=151371867&f=h_0_0&agrr=0&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798291240
  },
  {
    "id": "creation-BV1d1E86ZEqT",
    "bvid": "BV1d1E86ZEqT",
    "title": "歌切 お布団巻き 夏霞 あたらよ",
    "category": "歌切",
    "date": "2026-06-08",
    "duration": "03:51",
    "tone": "butter",
    "glyph": "♩",
    "author": "超浓厚水蜜桃果汁",
    "note": "「超浓厚水蜜桃果汁」剪辑的直播歌切，时长 03:51。",
    "cover": "https://i1.hdslb.com/bfs/archive/569d484d51f473b7fb64cb397422f34fc629697e.jpg",
    "url": "https://www.bilibili.com/video/BV1d1E86ZEqT",
    "cid": "38940641823",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "38940641823",
        "title": "【直播回放】【お布団巻き】小唱 2026年06月07日01点场 (4)",
        "duration": 231
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/23/18/38940641823/38940641823-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=0000b76edd2d53644c21b1228bf97fb975ah&deadline=1798290054&mid=0&nbs=1&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&uipk=5&platform=html5&og=hw&upsig=7e3daa121d003c431ee3e05dad865046&uparams=e,trid,deadline,mid,nbs,oi,gen,os,uipk,platform,og&cdnid=3804&bvc=vod&nettype=0&bw=404857&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290054
  },
  {
    "id": "creation-BV16JVe6eEZh",
    "bvid": "BV16JVe6eEZh",
    "title": "【oftmk】歌切《邂逅》花谱",
    "category": "歌切",
    "date": "2026-05-30",
    "duration": "05:15",
    "tone": "rose",
    "glyph": "♬",
    "author": "苏轼_Official",
    "note": "「苏轼_Official」剪辑的直播歌切，时长 05:15。",
    "cover": "https://i1.hdslb.com/bfs/archive/3ae649eab6c0aeeaf6eb9df6ba628ae82d3e42cb.jpg",
    "url": "https://www.bilibili.com/video/BV16JVe6eEZh",
    "cid": "38708707723",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "38708707723",
        "title": "oftmk歌切《邂逅》花谱",
        "duration": 315
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/23/77/38708707723/38708707723-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=000018baaeb2775f457285b6c860a7b892bh&gen=playurlv3&os=bcache&mid=0&nbs=1&og=cos&deadline=1798290033&uipk=5&platform=html5&oi=0x200102503029003200000000c0a87eaf&upsig=926df81f8a3f15a3ffeff27e01206565&uparams=e,trid,gen,os,mid,nbs,og,deadline,uipk,platform,oi&cdnid=3803&bvc=vod&nettype=0&bw=543163&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290033
  },
  {
    "id": "creation-BV11LRRBAEfh",
    "bvid": "BV11LRRBAEfh",
    "title": "自用歌切 お布団巻き キネマ 电影 別野加奈",
    "category": "歌切",
    "date": "2026-05-10",
    "duration": "08:42",
    "tone": "sage",
    "glyph": "♪",
    "author": "超浓厚水蜜桃果汁",
    "note": "「超浓厚水蜜桃果汁」剪辑的直播歌切，时长 08:42。",
    "cover": "https://i1.hdslb.com/bfs/archive/60616ca379ba2e8da6eabbdcb702c9ded9f236dc.jpg",
    "url": "https://www.bilibili.com/video/BV11LRRBAEfh",
    "cid": "38222630380",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "38222630380",
        "title": "自用歌切 お布団巻き キネマ 电影 別野加奈",
        "duration": 522
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/80/03/38222630380/38222630380-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&platform=html5&oi=0x200102503029003200000000c0a87eaf&trid=000008105f849beb45d9926cbfaa2101643h&deadline=1798290049&mid=0&og=ali&uipk=5&gen=playurlv3&os=bcache&upsig=a3e7277e66d2e642e32b9df79d5522c3&uparams=e,nbs,platform,oi,trid,deadline,mid,og,uipk,gen,os&cdnid=3808&bvc=vod&nettype=0&bw=301266&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290049
  },
  {
    "id": "creation-BV13yRRBVEi1",
    "bvid": "BV13yRRBVEi1",
    "title": "自用歌切 お布団巻き あの夏が飽和する 花谱 （听嗦面了...）",
    "category": "歌切",
    "date": "2026-05-10",
    "duration": "06:11",
    "tone": "butter",
    "glyph": "♫",
    "author": "超浓厚水蜜桃果汁",
    "note": "「超浓厚水蜜桃果汁」剪辑的直播歌切，时长 06:11。",
    "cover": "https://i0.hdslb.com/bfs/archive/a6490b00bf27e40e76740e171ddce19015978834.jpg",
    "url": "https://www.bilibili.com/video/BV13yRRBVEi1",
    "cid": "38222499159",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "38222499159",
        "title": "自用歌切 お布団巻き あの夏が飽和する 花谱 （听嗦面了...）",
        "duration": 371
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/59/91/38222499159/38222499159-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&uipk=5&os=bcache&deadline=1798290053&trid=00004c937a98e5a0441e98d3e4e6994a6adh&gen=playurlv3&og=cos&mid=0&nbs=1&platform=html5&upsig=a54fdd0a282bbc8012bf6f51aaab98b1&uparams=e,oi,uipk,os,deadline,trid,gen,og,mid,nbs,platform&cdnid=3802&bvc=vod&nettype=0&bw=327564&lrs=0&V=v3.1.8.0&np=151371867&agrr=1&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290053
  },
  {
    "id": "creation-BV1KEdMBBEnG",
    "bvid": "BV1KEdMBBEnG",
    "title": "自用歌切 お布団巻き 宝石 別野加奈",
    "category": "歌切",
    "date": "2026-05-08",
    "duration": "09:35",
    "tone": "rose",
    "glyph": "♩",
    "author": "超浓厚水蜜桃果汁",
    "note": "「超浓厚水蜜桃果汁」剪辑的直播歌切，时长 09:35。",
    "cover": "https://i0.hdslb.com/bfs/archive/363e80e70d11283a0623b5a28603f6c6054dd298.jpg",
    "url": "https://www.bilibili.com/video/BV1KEdMBBEnG",
    "cid": "38179311552",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "38179311552",
        "title": "自用歌切 お布団巻き 宝石 別野加奈",
        "duration": 575
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/52/15/38179311552/38179311552-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&platform=html5&os=bcache&nbs=1&trid=0000450890ddf0554a82a19efbe4c1f9a3eh&gen=playurlv3&og=cos&mid=0&uipk=5&deadline=1798290038&upsig=dd0acd5258faa182ca329d461e75f3f8&uparams=e,oi,platform,os,nbs,trid,gen,og,mid,uipk,deadline&cdnid=3804&bvc=vod&nettype=0&bw=643198&lrs=0&V=v3.1.8&dl=0&np=151371867&f=h_0_0&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290038
  },
  {
    "id": "creation-BV1dRdNBjEKX",
    "bvid": "BV1dRdNBjEKX",
    "title": "自用歌切 お布団巻き ヨルシカ「憂、燦々」CreepHyp",
    "category": "歌切",
    "date": "2026-05-08",
    "duration": "04:08",
    "tone": "peach",
    "glyph": "♬",
    "author": "超浓厚水蜜桃果汁",
    "note": "「超浓厚水蜜桃果汁」剪辑的直播歌切，时长 04:08。",
    "cover": "https://i1.hdslb.com/bfs/archive/1cb148cce52361495acde7f8683d5339a9df21f4.jpg",
    "url": "https://www.bilibili.com/video/BV1dRdNBjEKX",
    "cid": "38170922407",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "38170922407",
        "title": "自用歌切 お布団巻き ヨルシカ「憂、燦々」CreepHyp",
        "duration": 248
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/07/24/38170922407/38170922407-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&platform=html5&mid=0&os=bcache&og=hw&oi=0x200102503029003200000000c0a87eaf&deadline=1798290052&uipk=5&trid=0000b180058fea774095b300a4cb1ea3261h&gen=playurlv3&upsig=31d8fef7dfb0b4a8e950a10c16dbb1e2&uparams=e,nbs,platform,mid,os,og,oi,deadline,uipk,trid,gen&cdnid=3802&bvc=vod&nettype=0&bw=297798&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290052
  },
  {
    "id": "creation-BV1AbRBBJEry",
    "bvid": "BV1AbRBBJEry",
    "title": "自用歌切 お布団巻き 夜行 ヨルシカ",
    "category": "歌切",
    "date": "2026-05-05",
    "duration": "03:25",
    "tone": "sage",
    "glyph": "♪",
    "author": "超浓厚水蜜桃果汁",
    "note": "「超浓厚水蜜桃果汁」剪辑的直播歌切，时长 03:25。",
    "cover": "https://i2.hdslb.com/bfs/archive/e1ba60af59a9b4e5d14033fe0b08b564b16b0619.jpg",
    "url": "https://www.bilibili.com/video/BV1AbRBBJEry",
    "cid": "38093983146",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "38093983146",
        "title": "自用歌切 お布団巻き 夜行 ヨルシカ",
        "duration": 205
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/46/31/38093983146/38093983146-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&trid=0000a0342270f59c4555afabf5f8263f146h&uipk=5&mid=0&nbs=1&oi=0x200102503029003200000000c0a87eaf&deadline=1798290050&gen=playurlv3&os=bcache&og=ali&upsig=5c2907975fb618bd1cce678dcab33a6e&uparams=e,platform,trid,uipk,mid,nbs,oi,deadline,gen,os,og&cdnid=42416&bvc=vod&nettype=0&bw=336714&lrs=0&V=v3.1.8&np=151371867&agrr=1&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290050
  },
  {
    "id": "creation-BV1jqReBtEpE",
    "bvid": "BV1jqReBtEpE",
    "title": "自用歌切 お布団巻き プロポーズ 別野加奈",
    "category": "歌切",
    "date": "2026-05-04",
    "duration": "07:45",
    "tone": "peach",
    "glyph": "♫",
    "author": "超浓厚水蜜桃果汁",
    "note": "「超浓厚水蜜桃果汁」剪辑的直播歌切，时长 07:45。",
    "cover": "https://i0.hdslb.com/bfs/archive/4748abf495c534e035fb61412b70b8400c13a136.jpg",
    "url": "https://www.bilibili.com/video/BV1jqReBtEpE",
    "cid": "38084022193",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "38084022193",
        "title": "自用歌切 お布団巻き プロポーズ 別野加奈",
        "duration": 465
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/93/21/38084022193/38084022193-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&deadline=1798290042&trid=000031bf606496a74ddfa71824bb2a182cfh&nbs=1&os=bcache&og=hw&platform=html5&oi=0x200102503029003200000000c0a87eaf&uipk=5&gen=playurlv3&upsig=421de04185042dca7a4394092424909b&uparams=e,mid,deadline,trid,nbs,os,og,platform,oi,uipk,gen&cdnid=3807&bvc=vod&nettype=0&bw=340907&lrs=0&V=v3.1.8&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290042
  },
  {
    "id": "creation-BV1PBRgBzEjp",
    "bvid": "BV1PBRgBzEjp",
    "title": "自用歌切 お布団巻き マリーゴールド 金盏花",
    "category": "歌切",
    "date": "2026-05-02",
    "duration": "05:00",
    "tone": "peach",
    "glyph": "♩",
    "author": "超浓厚水蜜桃果汁",
    "note": "「超浓厚水蜜桃果汁」剪辑的直播歌切，时长 05:00。",
    "cover": "https://i0.hdslb.com/bfs/archive/f7c105300945d1f3c9d8a366ab84db357e56119f.jpg",
    "url": "https://www.bilibili.com/video/BV1PBRgBzEjp",
    "cid": "38019600022",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "38019600022",
        "title": "自用歌切 お布団巻き マリーゴールド 金盏花",
        "duration": 300
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/22/00/38019600022/38019600022-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290045&trid=0000a34afc7a340b446c9d0c0ef38cc23cfh&nbs=1&uipk=5&gen=playurlv3&mid=0&oi=0x200102503029003200000000c0a87eaf&os=bcache&og=hw&platform=html5&upsig=3d483a2d9ab1d5b1d8cebceca4e51d95&uparams=e,deadline,trid,nbs,uipk,gen,mid,oi,os,og,platform&cdnid=34902&bvc=vod&nettype=0&bw=317094&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&agrr=1&buvid=&build=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290045
  },
  {
    "id": "creation-BV1oCRKBUEdL",
    "bvid": "BV1oCRKBUEdL",
    "title": "【自用|お布団巻き】温柔的御妈妈跟你日语晚安安",
    "category": "二创",
    "date": "2026-05-01",
    "duration": "00:29",
    "tone": "rose",
    "glyph": "❀",
    "author": "久而山流海",
    "note": "切自2026.4.30凌晨播 布団缠身萌态满 软声入梦 卷萌时光 可爱小卷的 以及",
    "cover": "https://i0.hdslb.com/bfs/archive/7095f95f6bab0a4aa4aad36a41fe8d274d27dfba.jpg",
    "url": "https://www.bilibili.com/video/BV1oCRKBUEdL",
    "cid": "37997120342",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "37997120342",
        "title": "【自用|お布団巻き】温柔妈妈跟你日语晚安安",
        "duration": 29
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/42/03/37997120342/37997120342-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&oi=0x200102503029003200000000c0a87eaf&trid=0000d9b8098279794a13a6afec8480ad43eh&deadline=1798290032&uipk=5&nbs=1&platform=html5&gen=playurlv3&os=bcache&og=hw&upsig=2e09fb0ba4396eb43f44f08156c665c2&uparams=e,mid,oi,trid,deadline,uipk,nbs,platform,gen,os,og&cdnid=42415&bvc=vod&nettype=0&bw=546512&lrs=0&V=v3.1.8&agrr=1&np=151371867&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290032
  },
  {
    "id": "creation-BV1svXnBeEhE",
    "bvid": "BV1svXnBeEhE",
    "title": "oftmk2026.3歌切《春愁》",
    "category": "歌切",
    "date": "2026-03-26",
    "duration": "03:04",
    "tone": "butter",
    "glyph": "♪",
    "author": "摇咖啡丶",
    "note": "「摇咖啡丶」剪辑的直播歌切，时长 03:04。",
    "cover": "https://i1.hdslb.com/bfs/archive/977ab9016f825922f57f09a97fce830245718a68.jpg",
    "url": "https://www.bilibili.com/video/BV1svXnBeEhE",
    "cid": "36988914753",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "36988914753",
        "title": "oftmk2026.3歌切《春愁》",
        "duration": 184
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/53/47/36988914753/36988914753-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&oi=0x200102503029003200000000c0a87eaf&uipk=5&trid=0000e8f6cb0b28274c40939163791da26cfh&os=bcache&deadline=1798291245&platform=html5&gen=playurlv3&og=cos&mid=0&upsig=784b8b1705a89282cb6ebb33bde1dfa6&uparams=e,nbs,oi,uipk,trid,os,deadline,platform,gen,og,mid&cdnid=42415&bvc=vod&nettype=0&bw=419790&lrs=0&V=v3.1.8.0&agrr=0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798291245
  },
  {
    "id": "creation-BV1xyXwB1EN8",
    "bvid": "BV1xyXwB1EN8",
    "title": "【oftmk歌切】キラキラの灰",
    "category": "歌切",
    "date": "2026-03-24",
    "duration": "04:05",
    "tone": "sage",
    "glyph": "♫",
    "author": "chickenjohn",
    "note": "「chickenjohn」剪辑的直播歌切，时长 04:05。",
    "cover": "https://i0.hdslb.com/bfs/archive/564a9f2675d2178e1b784a443f3b93033d192249.jpg",
    "url": "https://www.bilibili.com/video/BV1xyXwB1EN8",
    "cid": "36925409460",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "36925409460",
        "title": "【oftmk歌切】キラキラの灰",
        "duration": 245
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/60/94/36925409460/36925409460-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290053&mid=0&oi=0x200102503029003200000000c0a87eaf&platform=html5&os=bcache&uipk=5&trid=00007503055a5ec0474187c512396177c82h&nbs=1&gen=playurlv3&og=hw&upsig=545f9e35b0aa0abbfc95ec8d51a90370&uparams=e,deadline,mid,oi,platform,os,uipk,trid,nbs,gen,og&cdnid=3804&bvc=vod&nettype=0&bw=699107&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290053
  },
  {
    "id": "creation-BV11sB2BKEeF",
    "bvid": "BV11sB2BKEeF",
    "title": "巻也要Padoru Padoru !",
    "category": "二创",
    "date": "2025-12-25",
    "duration": "00:12",
    "tone": "sage",
    "glyph": "❋",
    "author": "贰三3三",
    "note": "新认识的主播！可爱！唱歌很好听！ 音源：﻿ ﻿ 视频+",
    "cover": "https://i2.hdslb.com/bfs/archive/a714a4c047bf8cdd93562aad02a03b5227092d6d.jpg",
    "url": "https://www.bilibili.com/video/BV11sB2BKEeF",
    "cid": "34960901239",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "34960901239",
        "title": "巻也要Padoru Padoru !",
        "duration": 12
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-18.bilivideo.com/upgcxcode/39/12/34960901239/34960901239-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&deadline=1798290017&gen=playurlv3&os=bcache&og=hw&oi=0x200102503029003200000000c0a87eaf&nbs=1&platform=html5&trid=00006e03e0d1b56f4ec1b2f287d79b32ca0h&uipk=5&upsig=75890c44b52f7adadbdc5bbf306d79ed&uparams=e,mid,deadline,gen,os,og,oi,nbs,platform,trid,uipk&cdnid=34902&bvc=vod&nettype=0&bw=573403&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290017
  },
  {
    "id": "creation-BV1KeqvBqEby",
    "bvid": "BV1KeqvBqEby",
    "title": "【お布団巻き】蜷在椅子上的一些小动静",
    "category": "二创",
    "date": "2025-12-17",
    "duration": "00:42",
    "tone": "sage",
    "glyph": "❀",
    "author": "大颗玉米Darkyume",
    "note": "「大颗玉米Darkyume」制作的二创短片，时长 00:42。",
    "cover": "https://i0.hdslb.com/bfs/archive/ac405eed99afdd124bf7f70a73229e344ce2c3b1.jpg",
    "url": "https://www.bilibili.com/video/BV1KeqvBqEby",
    "cid": "34782776095",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "34782776095",
        "title": "【お布団巻き】蜷在椅子上的一些小动静",
        "duration": 42
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/95/60/34782776095/34782776095-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&uipk=5&mid=0&deadline=1798290025&gen=playurlv3&os=bcache&og=hw&oi=0x200102503029003200000000c0a87eaf&trid=0000884d3b3144d042f9aea36889326060eh&nbs=1&upsig=cdfeccc7ecf369c94ae89d1912d0e849&uparams=e,platform,uipk,mid,deadline,gen,os,og,oi,trid,nbs&cdnid=3801&bvc=vod&nettype=0&bw=438120&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290025
  },
  {
    "id": "creation-BV1Cyn8z4ErC",
    "bvid": "BV1Cyn8z4ErC",
    "title": "【お布団巻き】你跟我说你用脚抽出了两个金？",
    "category": "二创",
    "date": "2025-09-26",
    "duration": "05:37",
    "tone": "butter",
    "glyph": "✿",
    "author": "天华鑫瑞",
    "note": "切自卷的2025年09月25日录播 卷的 ﻿﻿﻿﻿﻿ ﻿: 卷的 ﻿﻿﻿﻿﻿ ﻿: 这节目效果笑死我了",
    "cover": "https://i2.hdslb.com/bfs/archive/6864d94d8bf6011e01a14834d078aa2bd99bc33d.jpg",
    "url": "https://www.bilibili.com/video/BV1Cyn8z4ErC",
    "cid": "32633716823",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "32633716823",
        "title": "【お布団巻き】一个视频教会你怎么用脚抽出想要的角色",
        "duration": 337
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-15.bilivideo.com/upgcxcode/23/68/32633716823/32633716823-1-192.mp4?e=ig8euxZM2rNcNbRVhWdVhwdlhWd1hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&og=cos&oi=0x200102503029003200000000c0a87eaf&nbs=1&trid=000090eefdcbb69948edaede89d7e1fafc2h&mid=0&os=bcache&deadline=1798290012&uipk=5&platform=html5&upsig=bb0e961c41e14385df053e5a53bc2610&uparams=e,gen,og,oi,nbs,trid,mid,os,deadline,uipk,platform&cdnid=42415&bvc=vod&nettype=0&bw=816835&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&agrr=1&np=151371867&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290012
  },
  {
    "id": "creation-BV1UWp4zcEed",
    "bvid": "BV1UWp4zcEed",
    "title": "【oftmk】因为kiss会被舔到牙齿豁豁而感到崩溃的お布団巻き",
    "category": "二创",
    "date": "2025-09-17",
    "duration": "01:27",
    "tone": "sage",
    "glyph": "✦",
    "author": "chickenjohn",
    "note": "「chickenjohn」制作的二创短片，时长 01:27。",
    "cover": "https://i1.hdslb.com/bfs/archive/97b7a404f525fa651067afdb66226a066b4e8217.jpg",
    "url": "https://www.bilibili.com/video/BV1UWp4zcEed",
    "cid": "32436457406",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "32436457406",
        "title": "【oftmk】因为kiss会被舔到牙齿豁豁而感到崩溃的お布団巻き",
        "duration": 87
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/06/74/32436457406/32436457406-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&os=bcache&og=cos&uipk=5&trid=000083effef6d61f4f998c4f14275783cb0h&deadline=1798289941&platform=html5&gen=playurlv3&nbs=1&mid=0&oi=0x200102503029003200000000c0a87eaf&upsig=47b24e9a7cbacaa32255896a8bc3eea3&uparams=e,os,og,uipk,trid,deadline,platform,gen,nbs,mid,oi&cdnid=3801&bvc=vod&nettype=0&bw=317300&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&agrr=1&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289941
  },
  {
    "id": "creation-BV125hBzLEw3",
    "bvid": "BV125hBzLEw3",
    "title": "【お布団巻き】破镜邀约",
    "category": "二创",
    "date": "2025-08-31",
    "duration": "00:21",
    "tone": "sage",
    "glyph": "❋",
    "author": "慕秋帆",
    "note": "“若你願意，就與我同行，走過晨昏，度過四季” お布団巻き お布団巻き 立绘&插画&工程链接获取： 提取码: maki 往期工程链接获取： （在afd 动态…",
    "cover": "https://i0.hdslb.com/bfs/archive/3f03a43ddba7da2fa2f9249ff7e9d90d666de763.jpg",
    "url": "https://www.bilibili.com/video/BV125hBzLEw3",
    "cid": "32059293939",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "32059293939",
        "title": "【お布団巻き】破镜邀约",
        "duration": 21
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/39/39/32059293939/32059293939-1-192.mp4?e=ig8euxZM2rNcNbN1hzdVhwdlhbRzhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=00004ebb33d6020b4ecf8e9104d477985e0h&deadline=1798290028&platform=html5&og=hw&nbs=1&mid=0&oi=0x200102503029003200000000c0a87eaf&uipk=5&gen=playurlv3&os=bcache&upsig=9287ef3160bbc73a11c1784d2ea4e42d&uparams=e,trid,deadline,platform,og,nbs,mid,oi,uipk,gen,os&cdnid=3807&bvc=vod&nettype=0&bw=1705761&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290028
  },
  {
    "id": "creation-BV115hBzLEoX",
    "bvid": "BV115hBzLEoX",
    "title": "【お布団巻き】挚语在雪落之后",
    "category": "二创",
    "date": "2025-08-31",
    "duration": "00:15",
    "tone": "rose",
    "glyph": "❀",
    "author": "慕秋帆",
    "note": "雪夜沉沉，时光的步调仿佛也被飘落的雪花拖慢。她凝然伫立于烟火与暮色的交界，像是把万千未曾吐露的诚挚私语，封存于漫天的风雪之中。",
    "cover": "https://i1.hdslb.com/bfs/archive/960757fdac4e180ba5f4a543d4d80d126aabd2df.jpg",
    "url": "https://www.bilibili.com/video/BV115hBzLEoX",
    "cid": "32059033594",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "32059033594",
        "title": "【お布団巻き】挚语在雪落之后",
        "duration": 15
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/94/35/32059033594/32059033594-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290022&uipk=5&oi=0x200102503029003200000000c0a87eaf&os=bcache&og=hw&nbs=1&trid=00001b309aff46ae4a4095c84b04a36ed5eh&mid=0&platform=html5&gen=playurlv3&upsig=41da4712f921c8b0a0b38d5ee177994b&uparams=e,deadline,uipk,oi,os,og,nbs,trid,mid,platform,gen&cdnid=3803&bvc=vod&nettype=0&bw=779393&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290022
  },
  {
    "id": "creation-BV1zSbizdEDU",
    "bvid": "BV1zSbizdEDU",
    "title": "“虽然歌声无形，但是歌声有情”丨《歌に形はないけれど》直播歌切【お布団巻き/oftmk】【擅自切片】",
    "category": "歌切",
    "date": "2025-08-14",
    "duration": "05:29",
    "tone": "rose",
    "glyph": "♪",
    "author": "岚影湖光",
    "note": "「岚影湖光」剪辑的直播歌切，时长 05:29。",
    "cover": "https://i2.hdslb.com/bfs/archive/d844c5eb79628a343ca246339b0f83fe06da198c.jpg",
    "url": "https://www.bilibili.com/video/BV1zSbizdEDU",
    "cid": "25841639306",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "25841639306",
        "title": "“虽然歌声无形，但是歌声有情”丨《歌に形はないけれど》直播歌切【お布団巻き/oftmk】【擅自切片】",
        "duration": 329
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/06/93/25841639306/25841639306-1-192.mp4?e=ig8euxZM2rNcNbRVnwdVhwdlhWd3hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290030&trid=00001ec072d71f484992b4912f7c05f091ah&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&og=hw&uipk=5&nbs=1&platform=html5&os=bcache&mid=0&upsig=9566c6ff2b730e5262b3032d8c8d5106&uparams=e,deadline,trid,oi,gen,og,uipk,nbs,platform,os,mid&cdnid=3802&bvc=vod&nettype=0&bw=868913&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290030
  },
  {
    "id": "creation-BV1KLb5z6E4r",
    "bvid": "BV1KLb5z6E4r",
    "title": "【お布団巻き】卷的2025年直播部分歌切合集（下）（更新至P76）（无限期停更）",
    "category": "合集",
    "date": "2025-08-11",
    "duration": "05:41:39",
    "tone": "rose",
    "glyph": "♪",
    "author": "天华鑫瑞",
    "note": "切自卷的2025年05月18日后的录播，除了一些可能比较特殊的会单独切出来其他的之后基本都放这个合集里了 切太多了放不下了开了第二个视频，小标题里的排序是…",
    "cover": "https://i0.hdslb.com/bfs/archive/46f8347ba55f5185b2f75abfcfb21af686a32791.jpg",
    "url": "https://www.bilibili.com/video/BV1KLb5z6E4r",
    "cid": "31628066922",
    "partCount": 76,
    "parts": [
      {
        "page": 1,
        "cid": "31628066922",
        "title": "175.夏恋慕（2025年05月20日）",
        "duration": 255
      },
      {
        "page": 2,
        "cid": "31628067235",
        "title": "176.憂一乗（2025年05月20日）",
        "duration": 252
      },
      {
        "page": 3,
        "cid": "31628067571",
        "title": "177.僕が死のうと思ったのは（2025年05月20日）",
        "duration": 365
      },
      {
        "page": 4,
        "cid": "31628067836",
        "title": "178.宙でおやすみ（2025年05月20日）",
        "duration": 165
      },
      {
        "page": 5,
        "cid": "31628068276",
        "title": "179.あんたなんて。（2025年05月20日）",
        "duration": 235
      },
      {
        "page": 6,
        "cid": "31628068527",
        "title": "180.カタオモイ（2025年05月20日）",
        "duration": 203
      },
      {
        "page": 7,
        "cid": "31628068772",
        "title": "181.別の人の彼女になったよ（2025年05月20日）",
        "duration": 305
      },
      {
        "page": 8,
        "cid": "31628069156",
        "title": "182.音楽室（2025年05月20日）",
        "duration": 294
      },
      {
        "page": 9,
        "cid": "31628069573",
        "title": "183.たばこ（2025年05月20日）",
        "duration": 346
      },
      {
        "page": 10,
        "cid": "31628069834",
        "title": "184.高嶺の花子さん（2025年05月20日）",
        "duration": 266
      },
      {
        "page": 11,
        "cid": "31628070113",
        "title": "185.妄想感傷代償連盟（2025年05月20日）",
        "duration": 256
      },
      {
        "page": 12,
        "cid": "31628070402",
        "title": "186.心做し（2025年05月20日）",
        "duration": 270
      },
      {
        "page": 13,
        "cid": "31628070895",
        "title": "187.unomi（2025年05月20日）",
        "duration": 543
      },
      {
        "page": 14,
        "cid": "31628133034",
        "title": "188.宝石（2025年05月20日）",
        "duration": 573
      },
      {
        "page": 15,
        "cid": "31628133744",
        "title": "189.Letter song（2025年05月20日）",
        "duration": 337
      },
      {
        "page": 16,
        "cid": "31628134126",
        "title": "190.他人（2025年05月25日）",
        "duration": 300
      },
      {
        "page": 17,
        "cid": "31628134508",
        "title": "191.ウェンズデー（2025年05月25日）",
        "duration": 237
      },
      {
        "page": 18,
        "cid": "31628134706",
        "title": "192.靴の花火（2025年05月27日）",
        "duration": 302
      },
      {
        "page": 19,
        "cid": "31628134971",
        "title": "193.落下(いっぱつにゅうこんver.)（2025年05月27日）",
        "duration": 162
      },
      {
        "page": 20,
        "cid": "31628135444",
        "title": "194.あの夏が飽和する（2025年05月27日）",
        "duration": 356
      },
      {
        "page": 21,
        "cid": "31628135883",
        "title": "195.夏令时记录（2025年05月27日）",
        "duration": 355
      },
      {
        "page": 22,
        "cid": "31628136266",
        "title": "196.高嶺の花子さん（2025年05月27日）",
        "duration": 292
      },
      {
        "page": 23,
        "cid": "31628198243",
        "title": "197.回る空うさぎ（2025年05月27日）",
        "duration": 174
      },
      {
        "page": 24,
        "cid": "31628198482",
        "title": "198.花に亡霊（2025年05月27日）",
        "duration": 240
      },
      {
        "page": 25,
        "cid": "31628198816",
        "title": "199.ドライフラワー（2025年05月27日）",
        "duration": 284
      },
      {
        "page": 26,
        "cid": "31628199357",
        "title": "200.Letter（2025年05月27日）",
        "duration": 256
      },
      {
        "page": 27,
        "cid": "31628199679",
        "title": "201.ウェンズデー（2025年05月27日）",
        "duration": 238
      },
      {
        "page": 28,
        "cid": "31628200003",
        "title": "202.あなたに出会わなければ~夏雪冬花~（2025年05月27日）",
        "duration": 356
      },
      {
        "page": 29,
        "cid": "31628200646",
        "title": "203.悲しみのラッキースター（2025年05月27日）",
        "duration": 148
      },
      {
        "page": 30,
        "cid": "31628200698",
        "title": "204.カタオモイ（2025年05月27日）",
        "duration": 203
      },
      {
        "page": 31,
        "cid": "31628200978",
        "title": "205.心拍数#0822（2025年05月27日）",
        "duration": 271
      },
      {
        "page": 32,
        "cid": "31628201452",
        "title": "206.青い号哭（2025年05月31日凌晨）",
        "duration": 305
      },
      {
        "page": 33,
        "cid": "31628201870",
        "title": "207.命に嫌われている（2025年05月31日凌晨）",
        "duration": 321
      },
      {
        "page": 34,
        "cid": "31628263825",
        "title": "208.flos（虽很多口胡但这首喜欢）（2025年05月31日晚）",
        "duration": 274
      },
      {
        "page": 35,
        "cid": "31628264177",
        "title": "209.天天天国地獄国（2025年05月31日晚）",
        "duration": 228
      },
      {
        "page": 36,
        "cid": "31628264575",
        "title": "210.sign 0（2025年05月31日晚）",
        "duration": 330
      },
      {
        "page": 37,
        "cid": "31628264932",
        "title": "211.春泥棒（2025年05月31日晚）",
        "duration": 292
      },
      {
        "page": 38,
        "cid": "31628265235",
        "title": "212.バイ・マイ・サイド（2025年05月31日晚）",
        "duration": 280
      },
      {
        "page": 39,
        "cid": "31628265657",
        "title": "213.ソラゴト（2025年06月08日凌晨）",
        "duration": 200
      },
      {
        "page": 40,
        "cid": "31628265985",
        "title": "214.生活（2025年06月08日晚）",
        "duration": 368
      },
      {
        "page": 41,
        "cid": "31628266464",
        "title": "215.深昏睡（2025年06月08日晚）",
        "duration": 243
      },
      {
        "page": 42,
        "cid": "31628266695",
        "title": "216.テロメアの産声（2025年06月08日晚）",
        "duration": 237
      },
      {
        "page": 43,
        "cid": "31628266889",
        "title": "217.ホントノワタシ（2025年06月08日晚）",
        "duration": 303
      },
      {
        "page": 44,
        "cid": "31628267471",
        "title": "218.庭園にて（2025年06月08日晚）",
        "duration": 175
      },
      {
        "page": 45,
        "cid": "31628329102",
        "title": "219.プロポーズ（2025年06月08日晚）",
        "duration": 232
      },
      {
        "page": 46,
        "cid": "31628329298",
        "title": "220.心做し（2025年06月08日晚）",
        "duration": 270
      },
      {
        "page": 47,
        "cid": "31628329786",
        "title": "221.銀色飛行船（2025年06月08日晚）",
        "duration": 343
      },
      {
        "page": 48,
        "cid": "31628330241",
        "title": "222.悪者（2025年06月11日）",
        "duration": 261
      },
      {
        "page": 49,
        "cid": "31628330449",
        "title": "223.都落ち（2025年06月11日）",
        "duration": 250
      },
      {
        "page": 50,
        "cid": "31628330734",
        "title": "224.エウテルペ（2025年06月11日）",
        "duration": 214
      },
      {
        "page": 51,
        "cid": "31628331126",
        "title": "225.憂一乗（2025年06月11日）",
        "duration": 233
      },
      {
        "page": 52,
        "cid": "31628330996",
        "title": "226.アイロニ（2025年06月11日）",
        "duration": 247
      },
      {
        "page": 53,
        "cid": "31628331474",
        "title": "227.いかないで（2025年06月11日）",
        "duration": 189
      },
      {
        "page": 54,
        "cid": "31628331727",
        "title": "228.寄り酔い（2025年06月13日）",
        "duration": 217
      },
      {
        "page": 55,
        "cid": "31628332105",
        "title": "229.バイ・マイ・サイド（2025年06月13日）",
        "duration": 276
      },
      {
        "page": 56,
        "cid": "31628332432",
        "title": "230.小夜子（2025年06月13日）",
        "duration": 265
      },
      {
        "page": 57,
        "cid": "31628332591",
        "title": "231.さようなら、花泥棒さん（2025年06月15日）",
        "duration": 268
      },
      {
        "page": 58,
        "cid": "31628332965",
        "title": "232.忘れてください（2025年06月15日）",
        "duration": 218
      },
      {
        "page": 59,
        "cid": "31628394750",
        "title": "233.バイ・マイ・サイド（2025年06月20日）",
        "duration": 281
      },
      {
        "page": 60,
        "cid": "31628395095",
        "title": "234.寄り酔い（2025年06月22日）",
        "duration": 218
      },
      {
        "page": 61,
        "cid": "31628395328",
        "title": "235.バイ・マイ・サイド（2025年06月30日）",
        "duration": 279
      },
      {
        "page": 62,
        "cid": "31628395944",
        "title": "236.フユノ（2025年06月30日）",
        "duration": 307
      },
      {
        "page": 63,
        "cid": "31628396373",
        "title": "237.別の人の彼女になったよ（2025年06月30日）",
        "duration": 300
      },
      {
        "page": 64,
        "cid": "31628396874",
        "title": "238.糸（2025年06月30日）",
        "duration": 214
      },
      {
        "page": 65,
        "cid": "31628397036",
        "title": "239.つづきつづく（2025年06月30日）",
        "duration": 443
      },
      {
        "page": 66,
        "cid": "31628397783",
        "title": "240.回る空うさぎ（2025年06月30日）",
        "duration": 170
      },
      {
        "page": 67,
        "cid": "31628398092",
        "title": "241.离去之原（2025年07月05日）",
        "duration": 249
      },
      {
        "page": 68,
        "cid": "31628398395",
        "title": "242.宙でおやすみ（2025年07月05日）",
        "duration": 169
      },
      {
        "page": 69,
        "cid": "31628460130",
        "title": "243.庭園にて（2025年07月05日）",
        "duration": 189
      },
      {
        "page": 70,
        "cid": "31628460591",
        "title": "244.カタオモイ（2025年07月05日）",
        "duration": 206
      },
      {
        "page": 71,
        "cid": "31628460820",
        "title": "245.Seafloor（2025年07月05日）",
        "duration": 178
      },
      {
        "page": 72,
        "cid": "31628461067",
        "title": "246.フユノ（2025年07月05日）",
        "duration": 316
      },
      {
        "page": 73,
        "cid": "31628461620",
        "title": "247.結言（2025年07月05日）",
        "duration": 335
      },
      {
        "page": 74,
        "cid": "31628462124",
        "title": "248.さようなら、花泥棒さん（2025年07月10日）",
        "duration": 252
      },
      {
        "page": 75,
        "cid": "31628462280",
        "title": "249.心做し（2025年07月10日）",
        "duration": 266
      },
      {
        "page": 76,
        "cid": "31628462782",
        "title": "250.少女レイ（2025年08月09日）",
        "duration": 249
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/22/69/31628066922/31628066922-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&og=hw&trid=0000df3256a2823c49eba18cf2ea5e73497h&uipk=5&platform=html5&os=bcache&mid=0&oi=0x200102503029003200000000c0a87eaf&deadline=1798289949&nbs=1&gen=playurlv3&upsig=e50458af5b82b0b160bd67d64b1f1fd3&uparams=e,og,trid,uipk,platform,os,mid,oi,deadline,nbs,gen&cdnid=34901&bvc=vod&nettype=0&bw=383557&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289949
  },
  {
    "id": "creation-BV17zgWzgE1m",
    "bvid": "BV17zgWzgE1m",
    "title": "趁还有机会，一定要把话说出口啊。丨《言って。/说吧。》直播歌切【お布団巻き/oftmk】【擅自切片】",
    "category": "歌切",
    "date": "2025-07-22",
    "duration": "04:01",
    "tone": "butter",
    "glyph": "♩",
    "author": "岚影湖光",
    "note": "「岚影湖光」剪辑的直播歌切，时长 04:01。",
    "cover": "https://i1.hdslb.com/bfs/archive/f5694b147f5fb8ed54a1a122a1167bc239f26ce4.jpg",
    "url": "https://www.bilibili.com/video/BV17zgWzgE1m",
    "cid": "25828724890",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "25828724890",
        "title": "趁还有机会，一定要把话说出口啊。丨《言って。/说吧。》直播歌切【お布団巻き/oftmk】【擅自切片】",
        "duration": 241
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/90/48/25828724890/25828724890-1-192.mp4?e=ig8euxZM2rNcNbR1hbdVhwdlhWRghwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&platform=html5&mid=0&trid=0000eefb69371bde4fab9ffeebcc279a2a9h&gen=playurlv3&os=bcache&og=cos&deadline=1798290018&uipk=5&oi=0x200102503029003200000000c0a87eaf&upsig=4663e89c287ce9e7c00d6a026cb3e0da&uparams=e,nbs,platform,mid,trid,gen,os,og,deadline,uipk,oi&cdnid=3804&bvc=vod&nettype=0&bw=902091&lrs=0&V=v3.1.8.0&np=151371867&dl=0&f=h_0_0&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290018
  },
  {
    "id": "creation-BV1mGgJzGEEM",
    "bvid": "BV1mGgJzGEEM",
    "title": "知道你只是单纯喜欢听我唱歌丨《不听摇滚的你/君はロックを聴かない》直播歌切【お布団巻き/oftmk】【擅自切片】",
    "category": "歌切",
    "date": "2025-07-22",
    "duration": "04:01",
    "tone": "sage",
    "glyph": "♬",
    "author": "岚影湖光",
    "note": "「岚影湖光」剪辑的直播歌切，时长 04:01。",
    "cover": "https://i2.hdslb.com/bfs/archive/3682cae24387289d472a0f3cf7ba066c15480fa7.jpg",
    "url": "https://www.bilibili.com/video/BV1mGgJzGEEM",
    "cid": "25828529917",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "25828529917",
        "title": "知道你只是单纯喜欢听我唱歌丨《不听摇滚的你/君はロックを聴かない》直播歌切【お布団巻き/oftmk】【擅自切片】",
        "duration": 241
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/17/99/25828529917/25828529917-1-192.mp4?e=ig8euxZM2rNcNbR1hbdVhwdlhWRghwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&platform=html5&trid=0000d5ce373bbb4b4383814bcc1b22e003dh&nbs=1&og=hw&oi=0x200102503029003200000000c0a87eaf&mid=0&deadline=1798290025&gen=playurlv3&os=bcache&upsig=3f306c15307ed62b5f96c98579c722dd&uparams=e,uipk,platform,trid,nbs,og,oi,mid,deadline,gen,os&cdnid=3801&bvc=vod&nettype=0&bw=902161&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290025
  },
  {
    "id": "creation-BV1CwgazqEJ5",
    "bvid": "BV1CwgazqEJ5",
    "title": "明明和我约定好了，来生也要在一起的丨《約束》直播歌切【お布団巻き/oftmk】【擅自切片】",
    "category": "歌切",
    "date": "2025-07-20",
    "duration": "04:46",
    "tone": "sage",
    "glyph": "♪",
    "author": "岚影湖光",
    "note": "「岚影湖光」剪辑的直播歌切，时长 04:46。",
    "cover": "https://i0.hdslb.com/bfs/archive/5bd205e0916341a1937144caa470294ea8a47f27.jpg",
    "url": "https://www.bilibili.com/video/BV1CwgazqEJ5",
    "cid": "25827548454",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "25827548454",
        "title": "明明和我约定好了，来生也要在一起的丨《約束》直播歌切【お布団巻き/oftmk】【擅自切片】",
        "duration": 286
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/54/84/25827548454/25827548454-1-192.mp4?e=ig8euxZM2rNcNbRV7zdVhwdlhWdahwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&platform=html5&og=hw&mid=0&oi=0x200102503029003200000000c0a87eaf&trid=0000acfb445b79734ae2ba91012d0d0a49ch&deadline=1798290030&gen=playurlv3&os=bcache&nbs=1&upsig=b8433ac1ddcf923692fbab2215e01fb5&uparams=e,uipk,platform,og,mid,oi,trid,deadline,gen,os,nbs&cdnid=3801&bvc=vod&nettype=0&bw=864738&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290030
  },
  {
    "id": "creation-BV1vggtz1EX4",
    "bvid": "BV1vggtz1EX4",
    "title": "故事结束了我却还在寻找着如果丨《君だったら/如果是你》直播歌切【お布団巻き/oftmk】【擅自切片】",
    "category": "歌切",
    "date": "2025-07-20",
    "duration": "05:12",
    "tone": "sage",
    "glyph": "♫",
    "author": "岚影湖光",
    "note": "「岚影湖光」剪辑的直播歌切，时长 05:12。",
    "cover": "https://i2.hdslb.com/bfs/archive/ca40368bd59ab360e7fe369e9539181508f7c3ea.jpg",
    "url": "https://www.bilibili.com/video/BV1vggtz1EX4",
    "cid": "25827217503",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "25827217503",
        "title": "故事结束了我却还在寻找着如果丨《君だったら/如果是你》/ 直播歌切【お布団巻き/oftmk】【擅自切片】",
        "duration": 312
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-17.bilivideo.com/upgcxcode/03/75/25827217503/25827217503-1-192.mp4?e=ig8euxZM2rNcNbRVnwdVhwdlhWd3hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&mid=0&nbs=1&uipk=5&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&trid=0000adbd391bb6b84a66b3c35e7c6cfae6ah&deadline=1798290049&og=ali&upsig=bda4e06dc37eb4579d3ea4d8a9a64248&uparams=e,platform,mid,nbs,uipk,oi,gen,os,trid,deadline,og&cdnid=34901&bvc=vod&nettype=0&bw=866427&lrs=0&V=v3.1.8&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290049
  },
  {
    "id": "creation-BV1mmg4zhEPi",
    "bvid": "BV1mmg4zhEPi",
    "title": "我只想告诉你，我喜欢你丨《君が好きです》/つじあやの 直播歌切【お布団巻き/oftmk】【擅自切片】",
    "category": "歌切",
    "date": "2025-07-20",
    "duration": "03:07",
    "tone": "butter",
    "glyph": "♩",
    "author": "岚影湖光",
    "note": "「岚影湖光」剪辑的直播歌切，时长 03:07。",
    "cover": "https://i2.hdslb.com/bfs/archive/44e155a3779279f0ea88e22169574e4871b062cb.jpg",
    "url": "https://www.bilibili.com/video/BV1mmg4zhEPi",
    "cid": "25827155819",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "25827155819",
        "title": "我只想告诉你，我喜欢你丨《君が好きです》/つじあやの 直播歌切【お布団巻き/oftmk】【擅自切片】",
        "duration": 187
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/19/58/25827155819/25827155819-1-192.mp4?e=ig8euxZM2rNcNbR1hbdVhwdlhWRghwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&deadline=1798289930&trid=00005fb2e0b813d4451dbbde1c6991bba16h&gen=playurlv3&os=bcache&oi=0x200102503029003200000000c0a87eaf&nbs=1&uipk=5&platform=html5&og=cos&upsig=b455a05399e057d9b920a804ed591299&uparams=e,mid,deadline,trid,gen,os,oi,nbs,uipk,platform,og&cdnid=3803&bvc=vod&nettype=0&bw=900849&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289930
  },
  {
    "id": "creation-BV1kwuZzzEeY",
    "bvid": "BV1kwuZzzEeY",
    "title": "你是我永远无法重逢的那颗星丨《スピカ/Spica》/Plastic Tree直播歌切【お布団巻き/oftmk】【擅自切片】",
    "category": "歌切",
    "date": "2025-07-20",
    "duration": "05:05",
    "tone": "butter",
    "glyph": "♬",
    "author": "岚影湖光",
    "note": "「岚影湖光」剪辑的直播歌切，时长 05:05。",
    "cover": "https://i0.hdslb.com/bfs/archive/7a54e81912df4d5b9e590ce84a6422b35cbfbacb.jpg",
    "url": "https://www.bilibili.com/video/BV1kwuZzzEeY",
    "cid": "25827155601",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "25827155601",
        "title": "你是我永远无法重逢的那颗星丨《スピカ/Spica》/Plastic Tree直播歌切【お布団巻き/oftmk】【擅自切片】",
        "duration": 305
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/01/56/25827155601/25827155601-1-192.mp4?e=ig8euxZM2rNcNbRVnWdVhwdlhWdHhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&gen=playurlv3&os=bcache&og=cos&trid=0000fe36f72d6d0a44799298d4854b2b6c6h&mid=0&uipk=5&oi=0x200102503029003200000000c0a87eaf&deadline=1798290034&nbs=1&upsig=23625919510f4c7c1ee7650e18d8e3e5&uparams=e,platform,gen,os,og,trid,mid,uipk,oi,deadline,nbs&cdnid=3805&bvc=vod&nettype=0&bw=874640&lrs=0&V=v3.1.8.0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290034
  },
  {
    "id": "creation-BV1wJuRzhEut",
    "bvid": "BV1wJuRzhEut",
    "title": "“我又没有在想你的事情……”丨《天ノ弱/天之弱》(piano ver.)直播歌切【お布団巻き/oftmk】【擅自切片】",
    "category": "歌切",
    "date": "2025-07-19",
    "duration": "04:32",
    "tone": "peach",
    "glyph": "♪",
    "author": "岚影湖光",
    "note": "「岚影湖光」剪辑的直播歌切，时长 04:32。",
    "cover": "https://i1.hdslb.com/bfs/archive/66ad80043dd564f902e4efc5e890e485b3787edd.jpg",
    "url": "https://www.bilibili.com/video/BV1wJuRzhEut",
    "cid": "25826826647",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "25826826647",
        "title": "“我又没有在想你的事情……”丨《天ノ弱/天之弱》(piano ver.)直播歌切【お布団巻き/oftmk】【擅自切片】",
        "duration": 272
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/47/66/25826826647/25826826647-1-192.mp4?e=ig8euxZM2rNcNbRVnwdVhwdlhWd3hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&os=bcache&og=hw&platform=html5&nbs=1&uipk=5&mid=0&deadline=1798290020&oi=0x200102503029003200000000c0a87eaf&trid=00000931b2338b514a3d80950ae4fd33c96h&upsig=eee330e049fb5339c92d919ba1b194f4&uparams=e,gen,os,og,platform,nbs,uipk,mid,deadline,oi,trid&cdnid=3806&bvc=vod&nettype=0&bw=869545&lrs=0&V=v3.1.8&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290020
  },
  {
    "id": "creation-BV1ZKu9znENQ",
    "bvid": "BV1ZKu9znENQ",
    "title": "你的身影是风中摇曳的《金盏花》丨《マリーゴールド/marigold/金盏花》直播歌切【お布団巻き/oftmk】【擅自切片】",
    "category": "歌切",
    "date": "2025-07-19",
    "duration": "05:01",
    "tone": "rose",
    "glyph": "♫",
    "author": "岚影湖光",
    "note": "「岚影湖光」剪辑的直播歌切，时长 05:01。",
    "cover": "https://i2.hdslb.com/bfs/archive/61dc9c5403db73dff59d2d2428133cbe5d6d6cbf.jpg",
    "url": "https://www.bilibili.com/video/BV1ZKu9znENQ",
    "cid": "25826694103",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "25826694103",
        "title": "你的身影是风中摇曳的《金盏花》丨《マリーゴールド/marigold/金盏花》直播歌切【お布団巻き/oftmk】【擅自切片】",
        "duration": 301
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/03/41/25826694103/25826694103-1-192.mp4?e=ig8euxZM2rNcNbRVnWdVhwdlhWdHhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&mid=0&deadline=1798290022&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&og=ali&platform=html5&trid=00006a5ad98729ef42fb9be17330a86a07ch&nbs=1&upsig=c72293391f43c388ffe22703da54b0d7&uparams=e,uipk,mid,deadline,oi,gen,os,og,platform,trid,nbs&cdnid=3805&bvc=vod&nettype=0&bw=881231&lrs=0&V=v3.1.8&dl=0&f=h_0_0&agrr=1&buvid=&build=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290022
  },
  {
    "id": "creation-BV1AUg3z1EWU",
    "bvid": "BV1AUg3z1EWU",
    "title": "十二岁在阳台一晚上一包烟丨《烟草/たばこ》直播歌切【お布団巻き/oftmk】【擅自切片】",
    "category": "歌切",
    "date": "2025-07-18",
    "duration": "05:44",
    "tone": "butter",
    "glyph": "♩",
    "author": "岚影湖光",
    "note": "「岚影湖光」剪辑的直播歌切，时长 05:44。",
    "cover": "https://i2.hdslb.com/bfs/archive/8d9481da14d8d89e7d381ff242afc78bc566d685.jpg",
    "url": "https://www.bilibili.com/video/BV1AUg3z1EWU",
    "cid": "25826169345",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "25826169345",
        "title": "十二岁在阳台一晚上一包烟丨《烟草/たばこ》直播歌切【お布団巻き/oftmk】【擅自切片】",
        "duration": 344
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/45/93/25826169345/25826169345-1-192.mp4?e=ig8euxZM2rNcNbRVnwdVhwdlhWd3hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290027&nbs=1&os=bcache&og=hw&uipk=5&gen=playurlv3&oi=0x200102503029003200000000c0a87eaf&platform=html5&trid=00006f9ad4b8780d472e9327796cf3cb577h&mid=0&upsig=c3de67f1e2185bba6eeb497cfc9f25d6&uparams=e,deadline,nbs,os,og,uipk,gen,oi,platform,trid,mid&cdnid=3808&bvc=vod&nettype=0&bw=865893&lrs=0&V=v3.1.8&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290027
  },
  {
    "id": "creation-BV1dygczqEnu",
    "bvid": "BV1dygczqEnu",
    "title": "＂希望始终有人爱着你＂丨《如果不曾遇见你~夏雪冬花~/あなたに出会わなければ~夏雪冬花~》直播歌切【お布団巻き/oftmk】【擅自切片】",
    "category": "歌切",
    "date": "2025-07-17",
    "duration": "05:42",
    "tone": "peach",
    "glyph": "♬",
    "author": "岚影湖光",
    "note": "「岚影湖光」剪辑的直播歌切，时长 05:42。",
    "cover": "https://i2.hdslb.com/bfs/archive/ba0e8d9afcc0a471d30ebf74cff5d4a54f22232d.jpg",
    "url": "https://www.bilibili.com/video/BV1dygczqEnu",
    "cid": "25825517164",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "25825517164",
        "title": "＂希望始终有人爱着你＂丨《如果不曾遇见你~夏雪冬花~/あなたに出会わなければ~夏雪冬花~》直播歌切【お布団巻き/oftmk】【擅自切片】",
        "duration": 342
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-06.bilivideo.com/upgcxcode/64/71/25825517164/25825517164-1-192.mp4?e=ig8euxZM2rNcNbR1hwdVhwdlhWRVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&uipk=5&platform=html5&trid=0000484967041fe7401eb1d0e142fe34bc1h&mid=0&deadline=1798290031&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&os=bcache&og=hw&upsig=124c0fb4c6e954574eadc571aac8a77b&uparams=e,nbs,uipk,platform,trid,mid,deadline,oi,gen,os,og&cdnid=3806&bvc=vod&nettype=0&bw=882169&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290031
  },
  {
    "id": "creation-BV1mFgwz4Ekj",
    "bvid": "BV1mFgwz4Ekj",
    "title": "又去哪个直播间鬼混了！我一个人在家《好想你》丨直播歌切【お布団巻き/oftmk】【擅自切片】",
    "category": "歌切",
    "date": "2025-07-17",
    "duration": "02:34",
    "tone": "butter",
    "glyph": "♪",
    "author": "岚影湖光",
    "note": "「岚影湖光」剪辑的直播歌切，时长 02:34。",
    "cover": "https://i1.hdslb.com/bfs/archive/a1933e1bcb7ff90f464a1ac97c5dbdb083e92d41.jpg",
    "url": "https://www.bilibili.com/video/BV1mFgwz4Ekj",
    "cid": "25825514357",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "25825514357",
        "title": "又去哪个直播间鬼混了！我一个人在家《好想你》丨直播歌切【お布団巻き/oftmk】【擅自切片】",
        "duration": 154
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/57/43/25825514357/25825514357-1-192.mp4?e=ig8euxZM2rNcNbR1nwdVhwdlhWR3hwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=0000c6cea9b6a8d643dda30de72e52ea488h&os=bcache&og=hw&deadline=1798290044&oi=0x200102503029003200000000c0a87eaf&nbs=1&uipk=5&platform=html5&mid=0&gen=playurlv3&upsig=4b6c305437d4eac4e325e5f3e85fd7fe&uparams=e,trid,os,og,deadline,oi,nbs,uipk,platform,mid,gen&cdnid=3807&bvc=vod&nettype=0&bw=948875&lrs=0&V=v3.1.8&f=h_0_0&agrr=1&buvid=&np=151371867&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290044
  },
  {
    "id": "creation-BV1uEubzKEhm",
    "bvid": "BV1uEubzKEhm",
    "title": "想带着你去《香格里拉》丨直播歌切【お布団巻き/oftmk】【擅自切片】",
    "category": "歌切",
    "date": "2025-07-16",
    "duration": "04:43",
    "tone": "peach",
    "glyph": "♫",
    "author": "岚影湖光",
    "note": "「岚影湖光」剪辑的直播歌切，时长 04:43。",
    "cover": "https://i0.hdslb.com/bfs/archive/dfa9a2210b7f110ffdaacdfe1521388055354491.jpg",
    "url": "https://www.bilibili.com/video/BV1uEubzKEhm",
    "cid": "25825320365",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "25825320365",
        "title": "想带着你去《香格里拉》丨直播歌切【お布団巻き/oftmk】【擅自切片】",
        "duration": 283
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/65/03/25825320365/25825320365-1-192.mp4?e=ig8euxZM2rNcNbR1hwdVhwdlhWRVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&uipk=5&deadline=1798290051&oi=0x200102503029003200000000c0a87eaf&nbs=1&os=bcache&og=cos&trid=0000e0c8e039da7b4805b9aa4e34974372ah&platform=html5&mid=0&upsig=f11fb6ad282f62d9d43152d4653cb717&uparams=e,gen,uipk,deadline,oi,nbs,os,og,trid,platform,mid&cdnid=3803&bvc=vod&nettype=0&bw=883463&lrs=0&V=v3.1.8.0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290051
  },
  {
    "id": "creation-BV1RKubz5EeS",
    "bvid": "BV1RKubz5EeS",
    "title": "假装互相理解，却使你我向深渊《落下》丨直播歌切【お布団巻き/oftmk】【擅自切片】",
    "category": "歌切",
    "date": "2025-07-16",
    "duration": "02:40",
    "tone": "peach",
    "glyph": "♩",
    "author": "岚影湖光",
    "note": "「岚影湖光」剪辑的直播歌切，时长 02:40。",
    "cover": "https://i1.hdslb.com/bfs/archive/a0cb619d33f1d6c43886bbc41150f4570190c1fa.jpg",
    "url": "https://www.bilibili.com/video/BV1RKubz5EeS",
    "cid": "25825319084",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "25825319084",
        "title": "假装互相理解，却使你我向深渊《落下》丨直播歌切【お布団巻き/oftmk】【擅自切片】",
        "duration": 160
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/84/90/25825319084/25825319084-1-192.mp4?e=ig8euxZM2rNcNbRVnWdVhwdlhWdHhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290035&nbs=1&oi=0x200102503029003200000000c0a87eaf&os=bcache&uipk=5&trid=0000629cc176ec4d4887b4f4acb8bcdfce4h&platform=html5&mid=0&gen=playurlv3&og=cos&upsig=b3ce019844f4d7c8c6959dbbeccba678&uparams=e,deadline,nbs,oi,os,uipk,trid,platform,mid,gen,og&cdnid=3805&bvc=vod&nettype=0&bw=878927&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290035
  },
  {
    "id": "creation-BV1nGKnz4Eec",
    "bvid": "BV1nGKnz4Eec",
    "title": "【お布団巻き】自用",
    "category": "二创",
    "date": "2025-06-25",
    "duration": "03:43",
    "tone": "butter",
    "glyph": "❀",
    "author": "物述有栖_Official",
    "note": "「物述有栖_Official」制作的二创短片，时长 03:43。",
    "cover": "https://i1.hdslb.com/bfs/archive/99ca6ae79dd9226ba69bcc111e2084fefba55a17.jpg",
    "url": "https://www.bilibili.com/video/BV1nGKnz4Eec",
    "cid": "30943217288",
    "partCount": 11,
    "parts": [
      {
        "page": 1,
        "cid": "30943217288",
        "title": "Ciallo～(∠・ω< )⌒★",
        "duration": 12
      },
      {
        "page": 2,
        "cid": "31660902010",
        "title": "超绝气泡音",
        "duration": 14
      },
      {
        "page": 3,
        "cid": "31807965900",
        "title": "哈气",
        "duration": 8
      },
      {
        "page": 4,
        "cid": "31881431684",
        "title": "；；",
        "duration": 17
      },
      {
        "page": 5,
        "cid": "31881497142",
        "title": ":）",
        "duration": 15
      },
      {
        "page": 6,
        "cid": "31881496992",
        "title": "你喜欢我",
        "duration": 10
      },
      {
        "page": 7,
        "cid": "32380682788",
        "title": "宝宝巴士",
        "duration": 100
      },
      {
        "page": 8,
        "cid": "32380683404",
        "title": "你好nihao",
        "duration": 9
      },
      {
        "page": 9,
        "cid": "32380683782",
        "title": "Zzz",
        "duration": 17
      },
      {
        "page": 10,
        "cid": "32380684114",
        "title": "方言小卷",
        "duration": 13
      },
      {
        "page": 11,
        "cid": "35446852735",
        "title": "lv_0_20260117203049",
        "duration": 8
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/88/72/30943217288/30943217288-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&platform=html5&oi=0x200102503029003200000000c0a87eaf&nbs=1&uipk=5&trid=0000c43a48ab09224de5b1812844d9ed5f9h&mid=0&gen=playurlv3&og=cos&deadline=1798290019&os=bcache&upsig=ff466ef60eadaec88b1a9ac2fef78c56&uparams=e,platform,oi,nbs,uipk,trid,mid,gen,og,deadline,os&cdnid=3802&bvc=vod&nettype=0&bw=560256&lrs=0&V=v3.1.8.0&build=0&dl=0&f=h_0_0&agrr=1&buvid=&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290019
  },
  {
    "id": "creation-BV1S97Gz1EYf",
    "bvid": "BV1S97Gz1EYf",
    "title": "【お布団巻き切片/趣事】精 灵 宝 可 卷",
    "category": "二创",
    "date": "2025-05-29",
    "duration": "06:59",
    "tone": "peach",
    "glyph": "✿",
    "author": "雨の歌Ame",
    "note": "「雨の歌Ame」制作的二创短片，时长 06:59。",
    "cover": "https://i0.hdslb.com/bfs/archive/21fe884932e4d1b430f3ef4a8c0ed1366e0275d1.jpg",
    "url": "https://www.bilibili.com/video/BV1S97Gz1EYf",
    "cid": "30211706319",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "30211706319",
        "title": "studio_video_1748510885108",
        "duration": 419
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/19/63/30211706319/30211706319-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&uipk=5&trid=0000d95efc5758f84fd7a3a56f3074f61dah&mid=0&os=bcache&deadline=1798290046&oi=0x200102503029003200000000c0a87eaf&nbs=1&platform=html5&gen=playurlv3&og=ali&upsig=6ee62a8f8e6c310554193ed45fac65cb&uparams=e,uipk,trid,mid,os,deadline,oi,nbs,platform,gen,og&cdnid=3807&bvc=vod&nettype=0&bw=404864&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&agrr=1&buvid=&build=0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290046
  },
  {
    "id": "creation-BV1sqVDzTEUG",
    "bvid": "BV1sqVDzTEUG",
    "title": "【百天纪念】—— Summer Gifted",
    "category": "二创",
    "date": "2025-05-10",
    "duration": "01:00",
    "tone": "butter",
    "glyph": "✦",
    "author": "慕秋帆",
    "note": "100天，说长不长，说短不短 不是每一天都惊天动地，但每天都在认真喜欢 我们一起熬夜、聊天、说废话、沉默、倾诉、安慰、靠近 这些零碎的日常，比纪念日还珍贵…",
    "cover": "https://i2.hdslb.com/bfs/archive/21967a8d3948aa1ead6175a5bedaaafe25b5371e.jpg",
    "url": "https://www.bilibili.com/video/BV1sqVDzTEUG",
    "cid": "29879045069",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "29879045069",
        "title": "【百天纪念】—— Summer Gifted",
        "duration": 60
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/69/50/29879045069/29879045069-1-192.mp4?e=ig8euxZM2rNcNbRghwdVhwdlhWNVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&platform=html5&gen=playurlv3&os=bcache&og=ali&oi=0x200102503029003200000000c0a87eaf&trid=00007ef3755115b04424b4816a26fad5146h&deadline=1798290026&nbs=1&uipk=5&upsig=1697004bd39563a30caeccfbccf1eb7c&uparams=e,mid,platform,gen,os,og,oi,trid,deadline,nbs,uipk&cdnid=3804&bvc=vod&nettype=0&bw=969608&lrs=0&V=v3.1.8&agrr=1&buvid=&np=151371867&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290026
  },
  {
    "id": "creation-BV1QbGvzYEjA",
    "bvid": "BV1QbGvzYEjA",
    "title": "【お布団巻き切片/趣事】粥 吧 打 过 来 了？",
    "category": "二创",
    "date": "2025-05-01",
    "duration": "07:11",
    "tone": "butter",
    "glyph": "❋",
    "author": "雨の歌Ame",
    "note": "「雨の歌Ame」制作的二创短片，时长 07:11。",
    "cover": "https://i1.hdslb.com/bfs/archive/69cf088075c011a9b8275b6a80e8ea4ed1f245d4.jpg",
    "url": "https://www.bilibili.com/video/BV1QbGvzYEjA",
    "cid": "29732310972",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "29732310972",
        "title": "studio_video_1746084254210",
        "duration": 431
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/72/09/29732310972/29732310972-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290035&oi=0x200102503029003200000000c0a87eaf&trid=0000f1786fb639a24f98a67c2d7a914312bh&platform=html5&gen=playurlv3&os=bcache&mid=0&uipk=5&nbs=1&og=hw&upsig=470adcff953d9630bf13a31a456dec2c&uparams=e,deadline,oi,trid,platform,gen,os,mid,uipk,nbs,og&cdnid=3805&bvc=vod&nettype=0&bw=423386&lrs=0&V=v3.1.8.0&np=151371867&agrr=1&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290035
  },
  {
    "id": "creation-BV1udLRztEG6",
    "bvid": "BV1udLRztEG6",
    "title": "【お布団巻き切片/可爱】麦当劳汉堡~",
    "category": "二创",
    "date": "2025-04-26",
    "duration": "00:56",
    "tone": "sage",
    "glyph": "❀",
    "author": "雨の歌Ame",
    "note": "「雨の歌Ame」制作的二创短片，时长 00:56。",
    "cover": "https://i0.hdslb.com/bfs/archive/09a5dbfb4ceeb1255875199f015335a4a9b183f2.jpg",
    "url": "https://www.bilibili.com/video/BV1udLRztEG6",
    "cid": "29621945967",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "29621945967",
        "title": "studio_video_1745654142799",
        "duration": 56
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/67/59/29621945967/29621945967-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290037&nbs=1&oi=0x200102503029003200000000c0a87eaf&uipk=5&os=bcache&og=ali&platform=html5&trid=0000ae2719a3145f4000bae85d293e1bfb6h&mid=0&gen=playurlv3&upsig=19a3222215c6f740ba231cbbac4ca674&uparams=e,deadline,nbs,oi,uipk,os,og,platform,trid,mid,gen&cdnid=3801&bvc=vod&nettype=0&bw=327535&lrs=0&V=v3.1.8&agrr=1&np=151371867&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290037
  },
  {
    "id": "creation-BV1XzLtzWEfH",
    "bvid": "BV1XzLtzWEfH",
    "title": "【お布団巻き切片/趣事】在不同声线中切换的卷",
    "category": "二创",
    "date": "2025-04-23",
    "duration": "16:45",
    "tone": "butter",
    "glyph": "✿",
    "author": "雨の歌Ame",
    "note": "「雨の歌Ame」制作的二创短片，时长 16:45。",
    "cover": "https://i0.hdslb.com/bfs/archive/86134cea32be9620586181c0b94b3adf79507e60.jpg",
    "url": "https://www.bilibili.com/video/BV1XzLtzWEfH",
    "cid": "29565783131",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "29565783131",
        "title": "studio_video_1745392812270",
        "duration": 1005
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/31/31/29565783131/29565783131-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&trid=000053457dec44a94112afcd533239ea603h&platform=html5&gen=playurlv3&os=bcache&og=hw&nbs=1&mid=0&oi=0x200102503029003200000000c0a87eaf&deadline=1798290034&uipk=5&upsig=479fd03e213865552f7d44f42cfb82fb&uparams=e,trid,platform,gen,os,og,nbs,mid,oi,deadline,uipk&cdnid=3804&bvc=vod&nettype=0&bw=296512&lrs=0&V=v3.1.8&agrr=1&np=151371867&buvid=&build=0&dl=0&f=h_0_0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290034
  },
  {
    "id": "creation-BV1ChRzY4E7q",
    "bvid": "BV1ChRzY4E7q",
    "title": "【お布団巻き】雨夜的安眠（双声道非奥数/吹气/亲亲/兔子先生/金色原野/晚安）",
    "category": "二创",
    "date": "2025-04-07",
    "duration": "12:51",
    "tone": "butter",
    "glyph": "✦",
    "author": "天华鑫瑞",
    "note": "切自卷的2025年04月03日录播 卷的 ﻿﻿﻿﻿ : 卷的 ﻿﻿﻿﻿ : 把最后那点安眠的切了切拼了拼，讲故事的部分就没有放进来了x 字幕就懒得搞了有需…",
    "cover": "https://i1.hdslb.com/bfs/archive/ff1894eee08c1e4fe7202bd5c65e18293b5bb55f.jpg",
    "url": "https://www.bilibili.com/video/BV1ChRzY4E7q",
    "cid": "29271785494",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "29271785494",
        "title": "【お布団巻き】雨夜的安眠（双声道非奥数/吹气/亲亲/兔子先生/金色原野/晚安）",
        "duration": 771
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/94/54/29271785494/29271785494-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&uipk=5&platform=html5&oi=0x200102503029003200000000c0a87eaf&deadline=1798290016&os=bcache&og=hw&mid=0&trid=0000d57341908a514622bfe01da91af31ffh&gen=playurlv3&upsig=c5f2dda35f003146551169c9ad286cc1&uparams=e,nbs,uipk,platform,oi,deadline,os,og,mid,trid,gen&cdnid=3802&bvc=vod&nettype=0&bw=577996&lrs=0&V=v3.1.8&np=151371867&dl=0&f=h_0_0&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290016
  },
  {
    "id": "creation-BV1fGAYe9Ehi",
    "bvid": "BV1fGAYe9Ehi",
    "title": "【お布団巻き】Sweets Parade - 花澤香菜【直播歌切】",
    "category": "歌切",
    "date": "2025-02-19",
    "duration": "03:58",
    "tone": "rose",
    "glyph": "♩",
    "author": "活档",
    "note": "直播歌切，二刀流 可爱 无授权转载致歉，如产生困扰可联系删除 【お布団巻き】",
    "cover": "https://i0.hdslb.com/bfs/archive/8a0d926988b14402d80eead14f305adc7700a934.jpg",
    "url": "https://www.bilibili.com/video/BV1fGAYe9Ehi",
    "cid": "28462089734",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "28462089734",
        "title": "【お布団巻き】Sweets Parade - 花澤香菜【直播歌切】",
        "duration": 238
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/34/97/28462089734/28462089734-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290014&uipk=5&trid=0000e556bae3f972460a91696daf24fcdfdh&gen=playurlv3&os=bcache&og=ali&platform=html5&mid=0&nbs=1&oi=0x200102503029003200000000c0a87eaf&upsig=f790a67f777258de4fd2c8bbce215b7e&uparams=e,deadline,uipk,trid,gen,os,og,platform,mid,nbs,oi&cdnid=3804&bvc=vod&nettype=0&bw=727750&lrs=0&V=v3.1.8.0&np=151371867&build=0&dl=0&f=h_0_0&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290014
  },
  {
    "id": "creation-BV1wKAYefEzc",
    "bvid": "BV1wKAYefEzc",
    "title": "【お布団巻き】丸ノ内サディスティック（丸之内虐待狂）-椎名林檎【直播歌切】",
    "category": "歌切",
    "date": "2025-02-19",
    "duration": "03:14",
    "tone": "peach",
    "glyph": "♬",
    "author": "活档",
    "note": "直播歌切，二刀流 无授权转载致歉，如产生困扰可联系删除 【お布団巻き】",
    "cover": "https://i1.hdslb.com/bfs/archive/81dfd71d5732d29099f4e8f194ef29bc53d0ac7a.jpg",
    "url": "https://www.bilibili.com/video/BV1wKAYefEzc",
    "cid": "28461631982",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "28461631982",
        "title": "【お布団巻き】丸ノ内サディスティック（丸之内虐待狂）-椎名林檎【直播歌切】",
        "duration": 194
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/82/19/28461631982/28461631982-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290020&oi=0x200102503029003200000000c0a87eaf&os=bcache&og=hw&mid=0&nbs=1&uipk=5&platform=html5&trid=0000e5cee8621b894899a8a2e36afe0f296h&gen=playurlv3&upsig=8d1feae4f1914a404a227e86283eb95e&uparams=e,deadline,oi,os,og,mid,nbs,uipk,platform,trid,gen&cdnid=42416&bvc=vod&nettype=0&bw=727755&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&f=h_0_0&agrr=1&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290020
  },
  {
    "id": "creation-BV1KwNme1EsR",
    "bvid": "BV1KwNme1EsR",
    "title": "因为感冒变成了可爱小孩【お布団巻き】",
    "category": "二创",
    "date": "2025-02-09",
    "duration": "01:32",
    "tone": "rose",
    "glyph": "✿",
    "author": "活档",
    "note": "「活档」制作的二创短片，时长 01:32。",
    "cover": "https://i0.hdslb.com/bfs/archive/0cdc2f861e9f31c777b30183a3b19c6a2affda73.jpg",
    "url": "https://www.bilibili.com/video/BV1KwNme1EsR",
    "cid": "28869855906",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "28869855906",
        "title": "因为感冒变成了可爱小孩【お布団巻き】",
        "duration": 92
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-02.bilivideo.com/upgcxcode/06/59/28869855906/28869855906-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&gen=playurlv3&os=bcache&deadline=1798290012&uipk=5&og=hw&nbs=1&oi=0x200102503029003200000000c0a87eaf&platform=html5&trid=0000d9de0a1feae946339fd6c9e2030816bh&mid=0&upsig=87546ec0d312118fb6edff7e85c44774&uparams=e,gen,os,deadline,uipk,og,nbs,oi,platform,trid,mid&cdnid=3802&bvc=vod&nettype=0&bw=647444&lrs=0&V=v3.1.8.0&dl=0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290012
  },
  {
    "id": "creation-BV1McwMeAESe",
    "bvid": "BV1McwMeAESe",
    "title": "【お布団巻き】卷的2025年直播部分歌切合集（上）（更新至P174）（完结）",
    "category": "合集",
    "date": "2025-01-19",
    "duration": "12:44:14",
    "tone": "rose",
    "glyph": "♪",
    "author": "天华鑫瑞",
    "note": "切自卷的2025年05月18日为止的录播，除了一些可能比较特殊的会单独切出来其他的之后基本都放这个合集里了 切太多了放不下了开了第二个视频： 卷的 ﻿﻿﻿…",
    "cover": "https://i1.hdslb.com/bfs/archive/929138422b82baa4672f4f7bbdac4ee90efa1041.jpg",
    "url": "https://www.bilibili.com/video/BV1McwMeAESe",
    "cid": "27945143882",
    "partCount": 191,
    "parts": [
      {
        "page": 1,
        "cid": "27945143882",
        "title": "1.Can-not-be-waiting-anymore（2025年01月03日）",
        "duration": 225
      },
      {
        "page": 2,
        "cid": "27945206709",
        "title": "2.nuit(2025年01月03日）",
        "duration": 186
      },
      {
        "page": 3,
        "cid": "27945206969",
        "title": "3.LoveAffair（2025年01月03日）",
        "duration": 199
      },
      {
        "page": 4,
        "cid": "27945207266",
        "title": "4.Ephemeral（2025年01月03日）",
        "duration": 341
      },
      {
        "page": 5,
        "cid": "27945207693",
        "title": "5.sign0（2025年01月03日）",
        "duration": 348
      },
      {
        "page": 6,
        "cid": "27945208177",
        "title": "6.食虫植物（2025年01月03日）",
        "duration": 156
      },
      {
        "page": 7,
        "cid": "27945208573",
        "title": "7.冬のエピローグ（2025年01月03日）",
        "duration": 316
      },
      {
        "page": 8,
        "cid": "27945144312",
        "title": "8.ハート（2025年01月03日）",
        "duration": 268
      },
      {
        "page": 9,
        "cid": "27945205813",
        "title": "9.灰色と青（2025年01月03日）",
        "duration": 331
      },
      {
        "page": 10,
        "cid": "27945209713",
        "title": "10.さくら 〜あなたに出会えてよかった〜（2025年01月07日）",
        "duration": 297
      },
      {
        "page": 11,
        "cid": "27945144257",
        "title": "11.SAKURA（2025年01月07日）",
        "duration": 324
      },
      {
        "page": 12,
        "cid": "27945144249",
        "title": "12.离去之原（2025年01月07日）",
        "duration": 264
      },
      {
        "page": 13,
        "cid": "27945338822",
        "title": "13.バイ・マイ・サイド（2025年01月14日）",
        "duration": 275
      },
      {
        "page": 14,
        "cid": "28511046303",
        "title": "14.sign 0（2025年01月19日）",
        "duration": 343
      },
      {
        "page": 15,
        "cid": "28511111150",
        "title": "15.蓮（2025年01月19日）",
        "duration": 283
      },
      {
        "page": 16,
        "cid": "28511175845",
        "title": "16.死別（2025年01月19日）",
        "duration": 210
      },
      {
        "page": 17,
        "cid": "28511175436",
        "title": "17.カタオモイ（2025年01月19日）",
        "duration": 202
      },
      {
        "page": 18,
        "cid": "28511176009",
        "title": "18.プロポーズ（2025年01月19日）",
        "duration": 233
      },
      {
        "page": 19,
        "cid": "28511176211",
        "title": "19.寄り酔い（2025年01月19日）",
        "duration": 217
      },
      {
        "page": 20,
        "cid": "28511174833",
        "title": "20.銀色飛行船（2025年01月20号）",
        "duration": 324
      },
      {
        "page": 21,
        "cid": "28511176550",
        "title": "21.庭園にて（2025年01月20号）",
        "duration": 163
      },
      {
        "page": 22,
        "cid": "28511176761",
        "title": "22.Can not be waiting anymore（2025年01月20日）",
        "duration": 181
      },
      {
        "page": 23,
        "cid": "28511113044",
        "title": "23.カナリア（2025年01月22日）",
        "duration": 280
      },
      {
        "page": 24,
        "cid": "28511176724",
        "title": "24.ツギハギスタッカート（2025年01月22日）",
        "duration": 244
      },
      {
        "page": 25,
        "cid": "28511112598",
        "title": "25.ドライフラワー（2025年01月22日）",
        "duration": 256
      },
      {
        "page": 26,
        "cid": "28511176931",
        "title": "26.离去之原（2025年01月22日）",
        "duration": 258
      },
      {
        "page": 27,
        "cid": "28511177431",
        "title": "27.恋愛裁判（小口胡）（2025年01月22日）",
        "duration": 213
      },
      {
        "page": 28,
        "cid": "28511112328",
        "title": "28.心拍数#0822（2025年01月25日凌晨）",
        "duration": 262
      },
      {
        "page": 29,
        "cid": "28511177722",
        "title": "29.庭園にて（2025年01月25日凌晨）",
        "duration": 169
      },
      {
        "page": 30,
        "cid": "28511178011",
        "title": "30.星象仪（2025年01月25日晚）",
        "duration": 269
      },
      {
        "page": 31,
        "cid": "28511111905",
        "title": "31.だんご大家族（2025年01月25日晚）",
        "duration": 272
      },
      {
        "page": 32,
        "cid": "28511178534",
        "title": "32.好きだから。（2025年01月25日晚）",
        "duration": 279
      },
      {
        "page": 33,
        "cid": "28511240482",
        "title": "33.庭園にて（2025年01月25日晚）",
        "duration": 163
      },
      {
        "page": 34,
        "cid": "28511240668",
        "title": "34.僕らの手には何もないけど、（2025年01月25日晚）",
        "duration": 228
      },
      {
        "page": 35,
        "cid": "28511241834",
        "title": "35.离去之原（2025年01月28日）",
        "duration": 249
      },
      {
        "page": 36,
        "cid": "28511110835",
        "title": "36.自傷無色（2025年01月28日）",
        "duration": 187
      },
      {
        "page": 37,
        "cid": "28511242931",
        "title": "37.結言（2025年01月28日）",
        "duration": 316
      },
      {
        "page": 38,
        "cid": "28511243800",
        "title": "38.花泥棒（2025年01月30日）",
        "duration": 208
      },
      {
        "page": 39,
        "cid": "28511244217",
        "title": "39.ルル《电波女与青春男》ed（2025年01月31日）",
        "duration": 200
      },
      {
        "page": 40,
        "cid": "28511110285",
        "title": "40.命に嫌われている（2025年01月31日）",
        "duration": 271
      },
      {
        "page": 41,
        "cid": "28511109954",
        "title": "41.カワキヲアメク（2025年01月31日）",
        "duration": 250
      },
      {
        "page": 42,
        "cid": "28511109586",
        "title": "42.ヒッチコック（2025年02月05日）",
        "duration": 209
      },
      {
        "page": 43,
        "cid": "28511109294",
        "title": "43.エルマ（2025年02月05日）",
        "duration": 220
      },
      {
        "page": 44,
        "cid": "28511306253",
        "title": "44.雑踏、僕らの街（跟唱）（2025年02月05日）",
        "duration": 183
      },
      {
        "page": 45,
        "cid": "28511306682",
        "title": "45.Ephemeral（2025年02月08日）",
        "duration": 369
      },
      {
        "page": 46,
        "cid": "28511047551",
        "title": "46.クリスマスソング （2025年02月18日）",
        "duration": 282
      },
      {
        "page": 47,
        "cid": "28511047332",
        "title": "47.死別（2025年02月19日）",
        "duration": 211
      },
      {
        "page": 48,
        "cid": "28511045982",
        "title": "48.君の脈で踊りたかった(2025年02月21日）",
        "duration": 240
      },
      {
        "page": 49,
        "cid": "28621013201",
        "title": "49.孑然妒火（2025年02月23日）",
        "duration": 186
      },
      {
        "page": 50,
        "cid": "28621013784",
        "title": "50.強風オールバック（2025年02月23日）",
        "duration": 134
      },
      {
        "page": 51,
        "cid": "28621014297",
        "title": "51.死別（2025年02月23日）",
        "duration": 212
      },
      {
        "page": 52,
        "cid": "28621014938",
        "title": "52.自傷無色（2025年02月23日）",
        "duration": 207
      },
      {
        "page": 53,
        "cid": "28621015804",
        "title": "53.不可解（2025年02月23日）",
        "duration": 271
      },
      {
        "page": 54,
        "cid": "28620951074",
        "title": "54.庭園にて（2025年02月23日）",
        "duration": 169
      },
      {
        "page": 55,
        "cid": "28621016743",
        "title": "55.香格里拉（2025年02月23日）",
        "duration": 253
      },
      {
        "page": 56,
        "cid": "28621078978",
        "title": "56.カタオモイ（2025年02月23日）",
        "duration": 202
      },
      {
        "page": 57,
        "cid": "28621079796",
        "title": "57.心拍数♯0822（2025年02月23日）",
        "duration": 271
      },
      {
        "page": 58,
        "cid": "28621080613",
        "title": "58.糸（2025年02月23日）",
        "duration": 214
      },
      {
        "page": 59,
        "cid": "28620949779",
        "title": "59.ドライフラワー（2025年02月26日）",
        "duration": 261
      },
      {
        "page": 60,
        "cid": "28620948700",
        "title": "60.アイロニ（2025年02月26日）",
        "duration": 248
      },
      {
        "page": 61,
        "cid": "28702082012",
        "title": "61.フユノ（2025年03月01日）",
        "duration": 310
      },
      {
        "page": 62,
        "cid": "28702082840",
        "title": "62.優しい恋人（2025年03月01日）",
        "duration": 309
      },
      {
        "page": 63,
        "cid": "28702081136",
        "title": "63.たばこ（2025年03月01日）",
        "duration": 332
      },
      {
        "page": 64,
        "cid": "28702083560",
        "title": "64.からくりピエロ（2025年03月01日）",
        "duration": 215
      },
      {
        "page": 65,
        "cid": "28702084241",
        "title": "65.庭園にて（2025年03月01日）",
        "duration": 187
      },
      {
        "page": 66,
        "cid": "28702019016",
        "title": "66.寄り酔い（2025年03月01日）",
        "duration": 218
      },
      {
        "page": 67,
        "cid": "28702018403",
        "title": "67.レオ（2025年03月01日）",
        "duration": 229
      },
      {
        "page": 68,
        "cid": "28702017670",
        "title": "68.心做し（2025年03月01日）",
        "duration": 266
      },
      {
        "page": 69,
        "cid": "28702016923",
        "title": "69.樱花草（2025年03月01日）",
        "duration": 283
      },
      {
        "page": 70,
        "cid": "28702016147",
        "title": "70.粛聖!! ロリ神レクイエム☆（2025年03月01日）",
        "duration": 273
      },
      {
        "page": 71,
        "cid": "28795998010",
        "title": "71.宙でおやすみ（2025年03月10日）",
        "duration": 165
      },
      {
        "page": 72,
        "cid": "28796059923",
        "title": "72.さようなら、花泥棒さん（2025年03月10日）",
        "duration": 252
      },
      {
        "page": 73,
        "cid": "28796060556",
        "title": "73.別の人の彼女になったよ（2025年03月10日）",
        "duration": 292
      },
      {
        "page": 74,
        "cid": "28796061286",
        "title": "74.For フルーツバスケット（2025年03月10日）",
        "duration": 201
      },
      {
        "page": 75,
        "cid": "28796061619",
        "title": "75.糸（2025年03月10日）",
        "duration": 206
      },
      {
        "page": 76,
        "cid": "28795997041",
        "title": "76.雪の華（2025年03月10日）",
        "duration": 304
      },
      {
        "page": 77,
        "cid": "29152119432",
        "title": "77.人間だった（2025年03月27日）",
        "duration": 242
      },
      {
        "page": 78,
        "cid": "29152120466",
        "title": "78.宙でおやすみ（2025年03月27日）",
        "duration": 165
      },
      {
        "page": 79,
        "cid": "29152182362",
        "title": "79.たばこ（2025年03月27日）",
        "duration": 344
      },
      {
        "page": 80,
        "cid": "29152183881",
        "title": "80.勾指起誓（2025年03月27日）",
        "duration": 219
      },
      {
        "page": 81,
        "cid": "29152184601",
        "title": "81.カタオモイ（2025年03月27日）",
        "duration": 202
      },
      {
        "page": 82,
        "cid": "29152185476",
        "title": "82.天ノ弱（2025年03月27日）",
        "duration": 249
      },
      {
        "page": 83,
        "cid": "29152118537",
        "title": "83.言って。（2025年03月27日）",
        "duration": 239
      },
      {
        "page": 84,
        "cid": "29152248026",
        "title": "84.僕が死のうと思ったのは（2025年03月27日）",
        "duration": 359
      },
      {
        "page": 85,
        "cid": "29152249356",
        "title": "85.踊り子（2025年03月30日）",
        "duration": 226
      },
      {
        "page": 86,
        "cid": "29152250322",
        "title": "86.life hack（2025年03月30日）",
        "duration": 162
      },
      {
        "page": 87,
        "cid": "29152251228",
        "title": "87.napori（2025年03月30日）",
        "duration": 195
      },
      {
        "page": 88,
        "cid": "29152251886",
        "title": "88.フユノ（2025年03月30日）",
        "duration": 313
      },
      {
        "page": 89,
        "cid": "29152314556",
        "title": "89.エルマ（2025年03月30日）",
        "duration": 216
      },
      {
        "page": 90,
        "cid": "29152117700",
        "title": "90.金色野原（2025年03月30日）",
        "duration": 222
      },
      {
        "page": 91,
        "cid": "29269821779",
        "title": "91.ヒッチコック（2025年03月31日）",
        "duration": 222
      },
      {
        "page": 92,
        "cid": "29269822509",
        "title": "92.バイ・マイ・サイド（2025年03月31日）",
        "duration": 281
      },
      {
        "page": 93,
        "cid": "29269823079",
        "title": "93.回る空うさぎ（2025年03月31日）",
        "duration": 170
      },
      {
        "page": 94,
        "cid": "29269885126",
        "title": "94.シリウスの心臓（2025年03月31日）",
        "duration": 293
      },
      {
        "page": 95,
        "cid": "29269885588",
        "title": "95.プラネタリウム（2025年04月01日）",
        "duration": 282
      },
      {
        "page": 96,
        "cid": "29269820798",
        "title": "96.离去之原（2025年04月01日）",
        "duration": 265
      },
      {
        "page": 97,
        "cid": "29269886216",
        "title": "97.あんたなんて。（2025年04月01日）",
        "duration": 235
      },
      {
        "page": 98,
        "cid": "29269886700",
        "title": "98.君が好きです（2025年04月01日）",
        "duration": 186
      },
      {
        "page": 99,
        "cid": "29269757913",
        "title": "99.音楽室（2025年04月01日）",
        "duration": 294
      },
      {
        "page": 100,
        "cid": "29269887157",
        "title": "100.だんご大家族（2025年04月01日）",
        "duration": 272
      },
      {
        "page": 101,
        "cid": "29269887592",
        "title": "101.ソラゴト（2025年04月01日）",
        "duration": 200
      },
      {
        "page": 102,
        "cid": "29269888048",
        "title": "102.宙でおやすみ（2025年04月01日）",
        "duration": 165
      },
      {
        "page": 103,
        "cid": "29269756493",
        "title": "103.針と棘（2025年04月01日）",
        "duration": 433
      },
      {
        "page": 104,
        "cid": "29269888436",
        "title": "104.サマータイムレコード（2025年04月01日）",
        "duration": 356
      },
      {
        "page": 105,
        "cid": "29269888790",
        "title": "105.恋をしたから（2025年04月01日）",
        "duration": 260
      },
      {
        "page": 106,
        "cid": "29269756182",
        "title": "106.憂一乗（2025年04月01日）",
        "duration": 246
      },
      {
        "page": 107,
        "cid": "29269950748",
        "title": "107.太陽（2025年04月01日）",
        "duration": 261
      },
      {
        "page": 108,
        "cid": "29269951148",
        "title": "108.忘れてください（2025年04月01日）",
        "duration": 218
      },
      {
        "page": 109,
        "cid": "29269755860",
        "title": "109.深昏睡（2025年04月01日）",
        "duration": 240
      },
      {
        "page": 110,
        "cid": "29269755467",
        "title": "110.雪の華（2025年04月01日）",
        "duration": 299
      },
      {
        "page": 111,
        "cid": "29271655874",
        "title": "111.兔子先生（2025年04月03日）",
        "duration": 204
      },
      {
        "page": 112,
        "cid": "29271655491",
        "title": "112.金色原野（2025年04月03日）",
        "duration": 223
      },
      {
        "page": 113,
        "cid": "29307570388",
        "title": "113.君の脈で踊りたかった（2025年04月08日）",
        "duration": 238
      },
      {
        "page": 114,
        "cid": "29531570971",
        "title": "115.ソラゴト（2025年04月20日）",
        "duration": 199
      },
      {
        "page": 115,
        "cid": "29307571999",
        "title": "114.For フルーツバスケット（2025年04月08日）",
        "duration": 260
      },
      {
        "page": 116,
        "cid": "29531508580",
        "title": "116.Letter Song（2025年04月20日）",
        "duration": 335
      },
      {
        "page": 117,
        "cid": "29531508069",
        "title": "117.都落ち（2025年04月20日）",
        "duration": 251
      },
      {
        "page": 118,
        "cid": "29584264463",
        "title": "118.バイ・マイ・サイド（2025年04月22日）",
        "duration": 281
      },
      {
        "page": 119,
        "cid": "29584263764",
        "title": "119.心做し（2025年04月22日）",
        "duration": 268
      },
      {
        "page": 120,
        "cid": "29584326872",
        "title": "120.庭園にて（2025年04月22日）",
        "duration": 187
      },
      {
        "page": 121,
        "cid": "29584327201",
        "title": "121.レオ（2025年04月22日）",
        "duration": 235
      },
      {
        "page": 122,
        "cid": "29584327895",
        "title": "122.ホントノワタシ（2025年04月22日）",
        "duration": 320
      },
      {
        "page": 123,
        "cid": "29584262859",
        "title": "123.なきむし（2025年04月22日）",
        "duration": 304
      },
      {
        "page": 124,
        "cid": "29793124414",
        "title": "124.バイ・マイ・サイド（2025年04月26日）",
        "duration": 281
      },
      {
        "page": 125,
        "cid": "29793126171",
        "title": "125.深昏睡（2025年04月26日）",
        "duration": 218
      },
      {
        "page": 126,
        "cid": "29793061711",
        "title": "126.陪你到世界的终结（2025年04月26日）",
        "duration": 176
      },
      {
        "page": 127,
        "cid": "29793127467",
        "title": "127.はじまりの記憶（2025年04月28日）",
        "duration": 371
      },
      {
        "page": 128,
        "cid": "29793191094",
        "title": "128.sign 0（2025年04月28日）",
        "duration": 328
      },
      {
        "page": 129,
        "cid": "29793193271",
        "title": "129.空気椅子(狂口胡）（2025年04月28日）",
        "duration": 339
      },
      {
        "page": 130,
        "cid": "29793257234",
        "title": "130.小夜子（2025年04月28日）",
        "duration": 264
      },
      {
        "page": 131,
        "cid": "29793714771",
        "title": "131.ツギハギスタッカート（2025年04月28日）",
        "duration": 244
      },
      {
        "page": 132,
        "cid": "29793652525",
        "title": "132.天ノ弱 （2025年04月28日）",
        "duration": 268
      },
      {
        "page": 133,
        "cid": "29804269553",
        "title": "133.優しい恋人（2025年04月30日）",
        "duration": 307
      },
      {
        "page": 134,
        "cid": "29804332398",
        "title": "134.都落ち（2025年04月30日）",
        "duration": 254
      },
      {
        "page": 135,
        "cid": "29804333087",
        "title": "135.庭園にて（2025年04月30日）",
        "duration": 187
      },
      {
        "page": 136,
        "cid": "29804333769",
        "title": "136.ツギハギスタッカート（2025年04月30日）",
        "duration": 244
      },
      {
        "page": 137,
        "cid": "29804334477",
        "title": "137.secret base ~君がくれたもの~（2025年04月30日）",
        "duration": 348
      },
      {
        "page": 138,
        "cid": "29804334890",
        "title": "138.夜车（2025年05月01日）",
        "duration": 189
      },
      {
        "page": 139,
        "cid": "29804396569",
        "title": "139.ハルジオン-春紫菀（2025年05月01日）",
        "duration": 194
      },
      {
        "page": 140,
        "cid": "29804396638",
        "title": "140.サリシノハラ-离去之原（2025年05月01日）",
        "duration": 264
      },
      {
        "page": 141,
        "cid": "29804396916",
        "title": "141.それでも上手く眠ってくれない（2025年05月03日）",
        "duration": 447
      },
      {
        "page": 142,
        "cid": "29804397667",
        "title": "142.プロポーズ（2025年05月03日）",
        "duration": 232
      },
      {
        "page": 143,
        "cid": "29804398118",
        "title": "143.庭園にて（2025年05月03日）",
        "duration": 188
      },
      {
        "page": 144,
        "cid": "29804398779",
        "title": "144.メトロノーム（2025年05月03日）",
        "duration": 242
      },
      {
        "page": 145,
        "cid": "29804399029",
        "title": "145.life hack（2025年05月03日）",
        "duration": 193
      },
      {
        "page": 146,
        "cid": "29804399417",
        "title": "146.几分之几（2025年05月03日）",
        "duration": 223
      },
      {
        "page": 147,
        "cid": "29804399600",
        "title": "147.客官不可以（2025年05月03日）",
        "duration": 222
      },
      {
        "page": 148,
        "cid": "29993733979",
        "title": "148.宝石 （2024年05月06日）",
        "duration": 569
      },
      {
        "page": 149,
        "cid": "29993796907",
        "title": "149.Euterpe （2024年05月06日）",
        "duration": 223
      },
      {
        "page": 150,
        "cid": "29993797695",
        "title": "150.アヤノの幸福理論 （2024年05月06日）",
        "duration": 334
      },
      {
        "page": 151,
        "cid": "29993798456",
        "title": "151.空気椅子（拼凑过的）（2024年05月06日）",
        "duration": 253
      },
      {
        "page": 152,
        "cid": "29993799270",
        "title": "152.庭園にて（2024年05月06日）",
        "duration": 163
      },
      {
        "page": 153,
        "cid": "29993799610",
        "title": "153.回る空うさぎ（2024年05月06日）",
        "duration": 172
      },
      {
        "page": 154,
        "cid": "29993861554",
        "title": "154.シリウスの心臓（2024年05月06日）",
        "duration": 291
      },
      {
        "page": 155,
        "cid": "29993862271",
        "title": "155.夜明けと蛍（2024年05月06日）",
        "duration": 307
      },
      {
        "page": 156,
        "cid": "29993863403",
        "title": "156.死の光（2024年05月08日）",
        "duration": 567
      },
      {
        "page": 157,
        "cid": "29993864617",
        "title": "157.Letter（2024年05月08日）",
        "duration": 253
      },
      {
        "page": 158,
        "cid": "29993865170",
        "title": "158.バイ・マイ・サイド（2024年05月08日）",
        "duration": 281
      },
      {
        "page": 159,
        "cid": "29993927312",
        "title": "159.寄り酔い（2024年05月08日）",
        "duration": 218
      },
      {
        "page": 160,
        "cid": "29993927678",
        "title": "160.生きる （2024年05月08日）",
        "duration": 137
      },
      {
        "page": 161,
        "cid": "29993928263",
        "title": "161.約束（2024年05月08日）",
        "duration": 293
      },
      {
        "page": 162,
        "cid": "29993928936",
        "title": "162.レオ（2024年05月08日）",
        "duration": 235
      },
      {
        "page": 163,
        "cid": "29993929488",
        "title": "163.独りんぼエンヴィー（2024年05月15日）",
        "duration": 180
      },
      {
        "page": 164,
        "cid": "29993930141",
        "title": "164.シリウスの心臓（2024年05月15日）",
        "duration": 292
      },
      {
        "page": 165,
        "cid": "29993930723",
        "title": "165.つづきつづく（2024年05月15日）",
        "duration": 430
      },
      {
        "page": 166,
        "cid": "29993993509",
        "title": "166.都落ち（2024年05月15日）",
        "duration": 250
      },
      {
        "page": 167,
        "cid": "29993994241",
        "title": "167.unomi（2024年05月15日）",
        "duration": 542
      },
      {
        "page": 168,
        "cid": "29994846290",
        "title": "168.小さな恋のうた（2024年05月15日）",
        "duration": 318
      },
      {
        "page": 169,
        "cid": "30041966569",
        "title": "169.キネマ（2024年05月18日）",
        "duration": 523
      },
      {
        "page": 170,
        "cid": "30041967940",
        "title": "170.つづきつづく（2024年05月18日）",
        "duration": 430
      },
      {
        "page": 171,
        "cid": "30042030566",
        "title": "171.回る空うさぎ（2024年05月18日）",
        "duration": 170
      },
      {
        "page": 172,
        "cid": "30042031150",
        "title": "172.几分之几（2024年05月18日）",
        "duration": 223
      },
      {
        "page": 173,
        "cid": "30042031942",
        "title": "173.死別（2024年05月18日）",
        "duration": 212
      },
      {
        "page": 174,
        "cid": "30042032628",
        "title": "174.フユノ（2024年05月18日）",
        "duration": 315
      },
      {
        "page": 175,
        "cid": "27945144051",
        "title": "啵啵啵啵弹舌",
        "duration": 36
      },
      {
        "page": 176,
        "cid": "27945339156",
        "title": "杂鱼",
        "duration": 19
      },
      {
        "page": 177,
        "cid": "27945338810",
        "title": "抖M啊",
        "duration": 4
      },
      {
        "page": 178,
        "cid": "27945339056",
        "title": "雌小卷",
        "duration": 47
      },
      {
        "page": 179,
        "cid": "27976404269",
        "title": "打嗝",
        "duration": 2
      },
      {
        "page": 180,
        "cid": "28511046773",
        "title": "呜",
        "duration": 2
      },
      {
        "page": 181,
        "cid": "28511046729",
        "title": "打嗝（3）",
        "duration": 2
      },
      {
        "page": 182,
        "cid": "28511047325",
        "title": "呜呃呃（打寒颤）",
        "duration": 5
      },
      {
        "page": 183,
        "cid": "28511307085",
        "title": "打嗝（4）",
        "duration": 2
      },
      {
        "page": 184,
        "cid": "28511307094",
        "title": "打喷嚏",
        "duration": 2
      },
      {
        "page": 185,
        "cid": "28511307185",
        "title": "木木木木木木木木木木木木",
        "duration": 9
      },
      {
        "page": 186,
        "cid": "28511046737",
        "title": "最喜欢你了（双声道，最后有亲亲，懒得翻译了自己意译吧x）",
        "duration": 316
      },
      {
        "page": 187,
        "cid": "29152117471",
        "title": "一直以来都谢谢你（双声道）",
        "duration": 67
      },
      {
        "page": 188,
        "cid": "29804399862",
        "title": "嗝",
        "duration": 2
      },
      {
        "page": 189,
        "cid": "29555360267",
        "title": "双声道病娇",
        "duration": 433
      },
      {
        "page": 190,
        "cid": "29804399750",
        "title": "汪汪汪",
        "duration": 3
      },
      {
        "page": 191,
        "cid": "29994058200",
        "title": "大姐姐",
        "duration": 19
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-03.bilivideo.com/upgcxcode/82/38/27945143882/27945143882-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798289948&nbs=1&os=bcache&og=hw&uipk=5&mid=0&gen=playurlv3&platform=html5&trid=000092fca1e85ac44faa8670b53faa289ebh&oi=0x200102503029003200000000c0a87eaf&upsig=e4841b43c4012b6259c07d0e5900532f&uparams=e,deadline,nbs,os,og,uipk,mid,gen,platform,trid,oi&cdnid=3803&bvc=vod&nettype=0&bw=752540&lrs=0&V=v3.1.8.0&buvid=&build=0&dl=0&f=h_0_0&np=151371867&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798289948
  },
  {
    "id": "creation-BV1TuwceCEaS",
    "bvid": "BV1TuwceCEaS",
    "title": "【お布団巻き】卷的2024年11月17日晚至年底直播部分歌切合集（已完结，P13）",
    "category": "合集",
    "date": "2025-01-18",
    "duration": "48:47",
    "tone": "rose",
    "glyph": "♬",
    "author": "天华鑫瑞",
    "note": "切自卷的2024年11月17日晚至年底的录播 卷的 ﻿﻿ : 卷的 ﻿﻿ : 切了点当时有记下来的喜欢的可能挺多重复的，明天还有25年的歌切合集 然后加了…",
    "cover": "https://i2.hdslb.com/bfs/archive/f277e8be66289d82c00e5b105c9ad805b7cdc28d.jpg",
    "url": "https://www.bilibili.com/video/BV1TuwceCEaS",
    "cid": "27929742376",
    "partCount": 17,
    "parts": [
      {
        "page": 1,
        "cid": "27929742376",
        "title": "1.庭園にて（2024年11月17日）",
        "duration": 170
      },
      {
        "page": 2,
        "cid": "27929742564",
        "title": "2.食虫植物（2024年11月17日）",
        "duration": 155
      },
      {
        "page": 3,
        "cid": "27929742579",
        "title": "3.深昏睡（2024年11月20日）",
        "duration": 213
      },
      {
        "page": 4,
        "cid": "27929742555",
        "title": "4.ルミネセンス（2024年11月24日）",
        "duration": 226
      },
      {
        "page": 5,
        "cid": "27929742727",
        "title": "5.白夜（2024年11月24日）",
        "duration": 174
      },
      {
        "page": 6,
        "cid": "27929742753",
        "title": "6.For フルーツバスケット（2024年11月24日）",
        "duration": 211
      },
      {
        "page": 7,
        "cid": "27929742976",
        "title": "7.明日の朝には（2024年11月24日）",
        "duration": 180
      },
      {
        "page": 8,
        "cid": "27929742899",
        "title": "8.僕らの手には何もないけど（2024年11月30日口胡了两次重唱拼了下）",
        "duration": 224
      },
      {
        "page": 9,
        "cid": "27929743025",
        "title": "9.僕らの手には何もないけど（2024年12月13日）",
        "duration": 227
      },
      {
        "page": 10,
        "cid": "27929742413",
        "title": "10.銀色飛行船（2024年12月14日）",
        "duration": 343
      },
      {
        "page": 11,
        "cid": "27929873039",
        "title": "11.命に嫌われている（2024年12月20日）",
        "duration": 321
      },
      {
        "page": 12,
        "cid": "27930003130",
        "title": "12.僕らの手には何もないけど(2024年12月23日）",
        "duration": 226
      },
      {
        "page": 13,
        "cid": "27930003077",
        "title": "13.庭園にて（2024年12月23日）",
        "duration": 169
      },
      {
        "page": 14,
        "cid": "27929873891",
        "title": "打嗝（1）",
        "duration": 2
      },
      {
        "page": 15,
        "cid": "27930003747",
        "title": "打嗝（2）",
        "duration": 2
      },
      {
        "page": 16,
        "cid": "27929873978",
        "title": "嘟————（1）",
        "duration": 59
      },
      {
        "page": 17,
        "cid": "27929872851",
        "title": "嘟————(2)",
        "duration": 25
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-01.bilivideo.com/upgcxcode/76/23/27929742376/27929742376-1-192.mp4?e=ig8euxZM2rNcNbRghbdVhwdlhWNghwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&og=ali&deadline=1798290029&platform=html5&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&mid=0&nbs=1&uipk=5&trid=0000ca0f7d9be5f74b26ad643d8a10200a9h&os=bcache&upsig=d61b5e359fed0868dece2a5713ff7650&uparams=e,og,deadline,platform,oi,gen,mid,nbs,uipk,trid,os&cdnid=3801&bvc=vod&nettype=0&bw=986459&lrs=0&V=v3.1.8.0&build=0&np=151371867&dl=0&f=h_0_0&agrr=1&buvid=&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290029
  },
  {
    "id": "creation-BV1TGk3YXEAx",
    "bvid": "BV1TGk3YXEAx",
    "title": "【お布団巻き】好きだから。【直播切片（重混音）】",
    "category": "二创",
    "date": "2024-12-16",
    "duration": "09:56",
    "tone": "butter",
    "glyph": "❀",
    "author": "活档",
    "note": "直播唱的 → 4:43:07 拿着直播声源嗯混了一下，其实除了替换了一下伴奏也没干什么，原声见P2二刀流切片 【お布団巻き】",
    "cover": "https://i0.hdslb.com/bfs/archive/ecf0b980b2757eb555e4a37b7ed6b26fc8c0f046.png",
    "url": "https://www.bilibili.com/video/BV1TGk3YXEAx",
    "cid": "27376747984",
    "partCount": 2,
    "parts": [
      {
        "page": 1,
        "cid": "27376747984",
        "title": "重混音",
        "duration": 298
      },
      {
        "page": 2,
        "cid": "27376748107",
        "title": "原声",
        "duration": 298
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-16.bilivideo.com/upgcxcode/84/79/27376747984/27376747984-1-192.mp4?e=ig8euxZM2rNcNbR17zdVhwdlhWRahwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&deadline=1798290008&nbs=1&oi=0x200102503029003200000000c0a87eaf&uipk=5&og=hw&mid=0&platform=html5&gen=playurlv3&os=bcache&trid=0000d7b364592c6f4b54a6b04f02725c8e2h&upsig=00d7c5144ce52b2222f822511c050ffe&uparams=e,deadline,nbs,oi,uipk,og,mid,platform,gen,os,trid&cdnid=42416&bvc=vod&nettype=0&bw=943831&lrs=0&V=v3.1.8.0&f=h_0_0&np=151371867&agrr=1&buvid=&build=0&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290008
  },
  {
    "id": "creation-BV11ZUEYdEkd",
    "bvid": "BV11ZUEYdEkd",
    "title": "【お布団巻き/双声道非奥数】天使，病娇与晚安",
    "category": "二创",
    "date": "2024-11-18",
    "duration": "17:50",
    "tone": "peach",
    "glyph": "✿",
    "author": "天华鑫瑞",
    "note": "切自卷的2024年11月13日晚的录播 零零散散翻译着切了几天今天四点终于切完定时八点发的 日语渣渣欢迎大佬指正x 最后的晚安就懒得翻了，听不懂的用b站自…",
    "cover": "https://i2.hdslb.com/bfs/archive/8099e407ecf3f92fddd7bb89720fb4e6e6a68263.jpg",
    "url": "https://www.bilibili.com/video/BV11ZUEYdEkd",
    "cid": "26815430804",
    "partCount": 3,
    "parts": [
      {
        "page": 1,
        "cid": "26815430804",
        "title": "天使降临我身边",
        "duration": 148
      },
      {
        "page": 2,
        "cid": "26815430991",
        "title": "关于出轨的我被病娇女友监禁",
        "duration": 820
      },
      {
        "page": 3,
        "cid": "26815431591",
        "title": "晚安（彩蛋）",
        "duration": 102
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-08.bilivideo.com/upgcxcode/04/08/26815430804/26815430804-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&nbs=1&uipk=5&gen=playurlv3&platform=html5&os=bcache&og=hw&trid=00002b5e685bcaaf4039bd438ee86eb3874h&deadline=1798290024&oi=0x200102503029003200000000c0a87eaf&upsig=d7ac946cd89ddb2fd4be4ecbd2878651&uparams=e,mid,nbs,uipk,gen,platform,os,og,trid,deadline,oi&cdnid=3808&bvc=vod&nettype=0&bw=537695&lrs=0&V=v3.1.8&buvid=&build=0&dl=0&np=151371867&f=h_0_0&agrr=1&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290024
  },
  {
    "id": "creation-BV19FDkY6EPg",
    "bvid": "BV19FDkY6EPg",
    "title": "【お布団巻き】卷的2024年11月08日直播部分歌切",
    "category": "歌切",
    "date": "2024-11-10",
    "duration": "48:18",
    "tone": "peach",
    "glyph": "♫",
    "author": "天华鑫瑞",
    "note": "切自卷的2024年11月08日晚录播 卷的 ﻿ ﻿: 卷的 ﻿ : 是公皮x 切了点感觉还好的喜欢的 第一首花上亡灵卷唱到间奏后面忘记跟了再重唱，于是手动…",
    "cover": "https://i0.hdslb.com/bfs/archive/62f4fabc3e295eab66529e9740469cccbaed7f84.jpg",
    "url": "https://www.bilibili.com/video/BV19FDkY6EPg",
    "cid": "26690586989",
    "partCount": 11,
    "parts": [
      {
        "page": 1,
        "cid": "26690586989",
        "title": "1.花に亡霊",
        "duration": 239
      },
      {
        "page": 2,
        "cid": "26690587179",
        "title": "2.手紙 ～拝啓 十五の君へ～",
        "duration": 301
      },
      {
        "page": 3,
        "cid": "26690587461",
        "title": "3.食虫植物",
        "duration": 155
      },
      {
        "page": 4,
        "cid": "26690587403",
        "title": "4.藍二乗",
        "duration": 235
      },
      {
        "page": 5,
        "cid": "26690587752",
        "title": "5.命に嫌われている",
        "duration": 319
      },
      {
        "page": 6,
        "cid": "26690587982",
        "title": "6.Letter song",
        "duration": 336
      },
      {
        "page": 7,
        "cid": "26690588089",
        "title": "7.天ノ弱",
        "duration": 256
      },
      {
        "page": 8,
        "cid": "26690588356",
        "title": "8.人間だった",
        "duration": 237
      },
      {
        "page": 9,
        "cid": "26690588641",
        "title": "9.約束",
        "duration": 286
      },
      {
        "page": 10,
        "cid": "26690588622",
        "title": "10.僕らの手には何もないけど",
        "duration": 245
      },
      {
        "page": 11,
        "cid": "26690650354",
        "title": "11.日が落ちるまで",
        "duration": 289
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-05.bilivideo.com/upgcxcode/89/69/26690586989/26690586989-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&oi=0x200102503029003200000000c0a87eaf&nbs=1&gen=playurlv3&os=bcache&og=hw&trid=0000df3955ae366640a3a18e52d0b6a1326h&uipk=5&platform=html5&mid=0&deadline=1798290015&upsig=26334dae496955a92215b51c6b68640f&uparams=e,oi,nbs,gen,os,og,trid,uipk,platform,mid,deadline&cdnid=3805&bvc=vod&nettype=0&bw=713492&lrs=0&V=v3.1.8&f=h_0_0&agrr=1&buvid=&build=0&np=151371867&dl=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290015
  },
  {
    "id": "creation-BV1y8D5YjEeB",
    "bvid": "BV1y8D5YjEeB",
    "title": "【お布団巻き】卷的双声道吃面包轻语（雾）",
    "category": "二创",
    "date": "2024-11-06",
    "duration": "02:05",
    "tone": "peach",
    "glyph": "❋",
    "author": "天华鑫瑞",
    "note": "切自卷的2024年11月05日晚录播 卷的 卷的 是公皮x 还挺解压(?",
    "cover": "https://i1.hdslb.com/bfs/archive/1fd488f76d6e339aafb877a5bf3d84167b97b026.jpg",
    "url": "https://www.bilibili.com/video/BV1y8D5YjEeB",
    "cid": "26642088453",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "26642088453",
        "title": "【お布団巻き】卷的双声道吃面包轻语（雾）",
        "duration": 125
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-04.bilivideo.com/upgcxcode/53/84/26642088453/26642088453-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&nbs=1&oi=0x200102503029003200000000c0a87eaf&deadline=1798290039&uipk=5&platform=html5&og=cos&trid=0000355ad1c6a83b49d49d566d535910fb8h&mid=0&gen=playurlv3&os=bcache&upsig=c676017f338c4aff42679bcc1f14eb61&uparams=e,nbs,oi,deadline,uipk,platform,og,trid,mid,gen,os&cdnid=3804&bvc=vod&nettype=0&bw=587989&lrs=0&V=v3.1.8.0&agrr=1&buvid=&build=0&dl=0&f=h_0_0&np=151371867&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290039
  },
  {
    "id": "creation-BV1ACDuYAEPd",
    "bvid": "BV1ACDuYAEPd",
    "title": "【お布団巻き】庭園にて（直播歌切）",
    "category": "歌切",
    "date": "2024-11-06",
    "duration": "02:56",
    "tone": "sage",
    "glyph": "♬",
    "author": "天华鑫瑞",
    "note": "切自卷的2024年11月05日晚录播（虽然播到了现在） 卷的 卷的 是公皮x 唱歌挺好听的喜欢的可以关注（？）",
    "cover": "https://i0.hdslb.com/bfs/archive/b201669ca8ea641860a05ae274aa4ee1395c3669.jpg",
    "url": "https://www.bilibili.com/video/BV1ACDuYAEPd",
    "cid": "26633765946",
    "partCount": 1,
    "parts": [
      {
        "page": 1,
        "cid": "26633765946",
        "title": "【お布団巻き】庭園にて（直播歌切）",
        "duration": 176
      }
    ],
    "streamUrl": "https://cn-gdgz-fx-01-07.bilivideo.com/upgcxcode/46/59/26633765946/26633765946-1-192.mp4?e=ig8euxZM2rNcNbRVhwdVhwdlhWdVhwdVhoNvNC8BqJIzNbfq9rVEuxTEnE8L5F6VnEsSTx0vkX8fqJeYTj_lta53NCM=&mid=0&uipk=5&oi=0x200102503029003200000000c0a87eaf&gen=playurlv3&trid=0000809c27455f2745d7899684780d6db74h&deadline=1798290048&platform=html5&nbs=1&os=bcache&og=cos&upsig=641e4efc633fce58009db2754cb936ba&uparams=e,mid,uipk,oi,gen,trid,deadline,platform,nbs,os,og&cdnid=3807&bvc=vod&nettype=0&bw=596663&lrs=0&V=v3.1.8&dl=0&np=151371867&f=h_0_0&agrr=1&buvid=&build=0&orderid=0,1",
    "streamQuality": "720P",
    "streamExpireAt": 1798290048
  }
];
// <works:auto:end>

// ==================== 5. 粉丝约稿展示位【可替换数据区】 ====================
// 默认 image 留空，页面显示纯色块 + 文字。
// 想展示约稿图，可在 image 填公开图片外链（https://...），或把已授权的图片放到
// assets/fanarts/ 后填写 '/assets/fanarts/文件名.jpg'；没有图片时继续显示占位色块。
// 建议图片比例 4:3，外链注意稳定性和加载速度；使用前请确认画师授权。
const fanarts = [
  { id: 'fanart-01', image: '', title: '晚安小团子', caption: '约稿位 01 · 待补充', tone: 'butter' },
  { id: 'fanart-02', image: '', title: '窗边晒太阳', caption: '约稿位 02 · 待补充', tone: 'peach' },
  { id: 'fanart-03', image: '', title: '一起听歌的夜晚', caption: '约稿位 03 · 待补充', tone: 'rose' },
  { id: 'fanart-04', image: '', title: '奶油色小太阳', caption: '约稿位 04 · 待补充', tone: 'milk' },
  { id: 'fanart-05', image: '', title: '雨天的被窝', caption: '约稿位 05 · 待补充', tone: 'sage' },
  { id: 'fanart-06', image: '', title: '手绘小剧场', caption: '约稿位 06 · 待补充', tone: 'peach' }
];

// ==================== 6. 关于本站【可替换数据区】 ====================
const about = {
  intro: '一个由粉丝自发搭建的非官方小站，把散落在 B 站各处的歌回、留档与歌切，收进一个安安稳稳的小地方。',
  disclaimer: {
    title: '非官方粉丝站声明',
    stamp: '非官方',
    body: '「被窝卷的小窝」是非官方粉丝站，由粉丝自发制作，仅作非商业的粉丝交流与展示；不是布团卷本人或哔哩哔哩（B 站）的官方网站，也不代表 UP 主及平台的立场。站内作品标题、时长、封面等元数据整理自 B 站公开页面，作品版权归原作者与 UP 主所有；一切请以 B 站公开信息为准。',
    tags: ['粉丝自发', '非商业', '非官方']
  },
  source: {
    title: '数据来源与边界',
    tag: 'B 站公开内容',
    body: '页面展示的回放、投稿视频、歌切与二创来自 B 站公开视频页面：仓库里的 Python 爬虫按关键词自动搜索并筛选与布团卷相关的内容，读取标题、UP 主、发布时间、时长、分 P 与封面，写入本地 data.js；定时任务每天只增量补充新作品。小程序看列表时只读这份离线数据；点开播放时优先使用缓存的临时 MP4 直链，过期或加载失败时通过我们自己的轻量播放地址代理重新获取（微信 wx.request 的 Referer 会被 B 站拦截，所以需要这层代理）。因此支持站内播放，直接点开即可观看。爬虫与小程序都不会下载、保存音视频文件。',
    rules: [
      '数据来源：哔哩哔哩（B 站）公开搜索、视频详情与播放地址接口；不抓取登录后或付费内容',
      '不登录、不收集、不上传任何访客个人数据；不绕过付费、权限或风控',
      '音频视频由 B 站 CDN 提供，本站不存储；作品、封面、歌切与二创版权归原作者及 UP 主所有'
    ]
  },
  contact: {
    title: '找站长说说话',
    role: '站长 · 被窝卷值日生',
    email: 'weiwowo@example.com',
    note: '这是示例邮箱，正式发布前请替换成你的常用邮箱。发现内容有误、想投稿约稿图，或希望撤下某条内容，都可以来这里找我。',
    emailPlaceholder: true
  },
  credits: [
    { label: '灵感与主角', value: '布团卷「お布団巻き」与「被窝卷」们（非官方）' },
    { label: '技术实现', value: '原生 WXML / WXSS / JS + Python 自动发现爬虫 + B 站 CDN 播放' },
    { label: '数据与版权', value: 'B 站公开数据 · 作品归原作者所有 · 非官方非商业' }
  ],
  updateLog: {
    version: 'v1.2.0',
    date: '2026.12.26',
    text: '自动收录与站内播放版：移除入坑指南，恢复投稿视频入口；爬虫可按关键词自动发现并抓取 B 站公开作品，并接入每日定时增量更新；点开作品可直接播放，播放地址会经小代理按需刷新。'
  },
  footer: '本站为非官方粉丝站，与 B 站及 UP 主无隶属关系。仅作非商业展示与交流。'
};

// 统一导出，页面通过 require('../../data.js') 读取。
module.exports = {
  site,
  profile,
  announcement,
  stats,
  replayTypes,
  replays,
  videoTypes,
  videos,
  creationTypes,
  creations,
  fanarts,
  about
};
