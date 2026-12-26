# 上游开源项目与改造说明（v1.2 自动发现 + 站内播放版）

## 一、选用的 GitHub 爬虫

- **项目**：[yingchuixue12/bilibili-crawler](https://github.com/yingchuixue12/bilibili-crawler) ——「B站视频抓取工具 (Python)」
- **作者**：王梦成（GitHub：yingchuixue12）
- **许可证**：MIT（上游 `LICENSE` 原文保留在本目录 `LICENSE`）
- **采用提交**：[`b29854fb36b2b9216cc5f9e707ecdad8c4cb91c1`](https://github.com/yingchuixue12/bilibili-crawler/commit/b29854fb36b2b9216cc5f9e707ecdad8c4cb91c1)（`main`，提交日期 2026-09-22，提交信息 `init: bilibili-crawler`）
- **为什么选它**：MIT 许可、纯 Python + `requests`、单文件结构容易读懂；上游已经实现了带 UA / Referer / 限速 / 重试的公开视频抓取骨架，适合在此基础上改成自动发现与数据整理，不需要浏览器自动化，也不需要登录 Cookie。

上游的入口脚本 `GetBV.py` **原样保留**在 [`upstream/GetBV.py`](upstream/GetBV.py)，上游 README 摘要保留在 [`upstream/README.upstream.md`](upstream/README.upstream.md)，便于对照与复核许可证。

> 原版使用 `https://api.bilibili.com/x/space/arc/search` 按 UID 拉取 UP 主空间列表，并要求填写浏览器登录 Cookie。实测 2026-12-24 未登录访问该空间接口返回 **HTTP 412**；同时布团卷的大量回放、歌切、二创由粉丝/录播账号发布，并没有集中在一个账号的空间里。因此本项目没有直接运行原版脚本，而是保留了它的公开视频抓取骨架并换了数据源。

## 二、v1.2 改造后的能力

入口为 [`crawl.py`](crawl.py)，流程：

```text
works.json 规则
   ↓ ① 多关键词分页搜索（search/type）
原始候选 1349 条（去重后）
   ↓ ② 相关性筛选：标题 / 标签 / 简介命中 + 白名单作者 + 排除词
395 条相关视频
   ↓ ③ 自动分类：直播回放 / 投稿视频 / 歌切·二创·合集
   ↓ ④ 逐条读取公开详情（view）：标题、作者、发布时间、时长、封面、cid、全部 P
   ↓ ⑤ 逐条取第 1 个分 P 的匿名 MP4 地址（player/playurl，qn=64 → 720P）
   ↓ ⑥ 写快照 + 写 data.js 的 <works:auto:start> … <works:auto:end>
小程序读 data.js；仅播放页在地址过期时尝试重新请求 playurl
```

### 1. 使用的公开只读接口（不登录、不带 Cookie）

| 用途 | 接口 | 取用字段 |
| --- | --- | --- |
| 自动发现 | `GET https://api.bilibili.com/x/web-interface/search/type?search_type=video&keyword=...&page=N&page_size=30&order=pubdate` | bvid、标题、作者、mid、发布时间、时长、封面、简介、标签 |
| 视频详情 | `GET https://api.bilibili.com/x/web-interface/view?bvid=...` | 标题、作者、发布日期、时长、简介、封面、BV、cid、分 P 列表 |
| 账号名片 | `GET https://api.bilibili.com/x/web-interface/card?mid=19206492` | 昵称、签名、头像、粉丝数、关注数、等级 |
| 匿名播放地址 | `GET https://api.bilibili.com/x/player/playurl?bvid=...&cid=...&qn=64&fnval=0&platform=html5&high_quality=1` | `durl[0].url`（HTTPS MP4）、size、length、quality、accept_quality |

搜索接口请求带 `Referer: https://search.bilibili.com/` 并先访问一次搜索页以建立匿名会话；播放地址使用桌面 UA + `Referer: https://www.bilibili.com/`。具体请求头、签名参数与异常处理都在 `crawl.py` 中，可审计。

### 2. 真实抓取记录（2026-12-24）

- **自动发现**：67 个关键词查询全部 HTTP 200、`code=0`；原始候选 1349 条（含跨关键词重复），经规则筛选后入选 **395** 条相关视频。
- **视频详情**：395 条全部 `code=0`，保存为 `snapshots/views/BV*.json`，单条约 1KB 瘦身快照；保留了分 P 列表（合计 **1079** 个分 P）。
- **播放地址**：395 条全部 `code=0`；匿名最高 720P（`quality=64`）。`durl` 为单段 MP4 时保存直链；有多段时目前只保存第 1 段并在终端提示「播放可能不完整」。`snapshots/streams/BV*.json` 保存 url、quality、size、length、cid、expireAt、fetchedAt、acceptQuality 等。
- **账号名片**：`snapshots/account.json`；昵称「お布団巻き」、UID 19206492、粉丝 4559、签名、真实头像 URL。
- **整理分类**：直播回放 149（常规回放 79 / 长档回放 70）、投稿视频 100（翻唱 97 / 翻唱 MV 2 / 投稿 1）、歌切 · 二创 146（歌切 103 / 二创 39 / 合集 4）。
- **快照索引**：`snapshots/index.json`（395 个 BV）、`snapshots/works.latest.json`（整理后的完整目录，与 `data.js` 自动区块同源）。

### 3. 与上游原版的主要差异

| 方面 | 上游原版 `GetBV.py` | 本项目 `crawl.py` |
| --- | --- | --- |
| 发现方式 | 按 UID 拉空间投稿列表 | 多关键词搜索 + 相关性筛选 + 自动分类，覆盖粉丝搬运/录播/切片/二创 |
| 登录 | 要填浏览器 Cookie | 不登录、不使用 Cookie，只用公开只读接口 |
| 输入 | 手动填 UID、关键词、页数、Cookie | `works.json` 规则（关键词/作者/包含/排除） |
| 输出 | CSV + 封面文件 | 快照（views/streams/account/index）+ 小程序 `data.js` 自动区块 |
| 播放 | 无 | 抓取匿名 720P MP4 临时直链；播放页过期时尝试刷新、支持分 P 切换 |
| 限速与重试 | 简单 sleep | 带基准间隔 + 抖动；412 / -799 / 网络异常退避重试（最多 4 次）；支持 `--refresh` / `--offline` / `--dry-run` |
| 快照与离线 | 无 | 每一步响应落盘；`--offline` 不联网原样重建 `data.js` |
| 多 P | 只取单 P | 保存全部 `pages` 的 cid/标题/时长；列表默认第 1 P，播放页可切换 |

### 4. 自动分类与筛选（可调规则）

规则在 [`works.json`](works.json)：

- `discovery.keywords`：67 个关键词（中/日/罗马音：`お布団巻き`、`布团卷`、`歌回`、`歌切`、`直播回放`、`翻唱` 等）。
- `discovery.strongAuthors` / `archiveAuthors`：录播/切片/搬运账号白名单（如「直播留档员」「钅太」「夜听雨0628」「物述有栖_Official」等）。
- `discovery.relatedPatterns` / `titleExclude` / `tagKeywords`：相关性判断与排除词（ASMR、教程、周边等）。
- `classification`：标题/作者/关键词规则映射到 `replays` / `videos` / `creations` 及其子类型。
- 脚本还会生成展示标题与中文简介（优先使用公开标题；过长时截断，简介按类型整理）。

> 自动筛选是启发式的：它尽量提高召回，但仍可能包含搬运、二创、合集、重复切片，或把不适合的内容收进来；也可能漏掉标题完全不含关键词的作品。分类与简介是程序整理的结果，**不等于 UP 主本人投稿或授权**。正式公开前请人工抽查并确认授权。

## 三、边界与风险提醒

- 本项目与哔哩哔哩（B 站）及 UP 主「お布団巻き / 布团卷」均无隶属或合作关系；是粉丝自发的非官方项目。
- 只抓取公开视频元数据与匿名可播放的临时直链；不登录、不抓评论、不下载或保存音视频文件、不绕过付费/会员/地区限制。
- 作品、封面、头像的版权归原作者、UP 主与投稿者所有；如果权利人希望撤下某条内容，请通过 `data.js → about.contact` 的渠道联系。
- B 站接口、搜索排序、风控、CDN 地址与微信外链/域名规则都会变化。播放直链的 `deadline` 约为数小时；过期后播放页会尝试刷新，失败时请重新运行爬虫或复制 BV 链接去 B 站。**真机上的外链图片、站内 video 与运行期刷新成功与否未验证**。
- 请保持低频、只读（默认 0.5 秒基准并带随机抖动），不要通过添加登录 Cookie、验证码绕过、代理池或高频并发来规避限制。
- 上游 MIT 许可保留；本项目对爬虫的改造、前端页面、整理后的数据快照、文档与测试均为额外的学习/非商业工作。
