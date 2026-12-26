# 被窝卷的小窝 · 布团卷非官方粉丝小程序

> 把喜欢，盖成一条软乎乎的小被子。

给 B 站 UP 主 **お布団巻き（布团卷）** 做的非官方粉丝向微信小程序。
原生 WXML / WXSS / JS，无框架、无数据库、无登录、无业务后端。作品数据由电脑上的 Python 爬虫自动搜索、筛选并真实抓取 B 站公开接口，写入本地 `data.js`；小程序直接读这份数据，并可在站内播放回放、翻唱投稿与歌切。**播放地址刷新需要一个很小的代理**（只转发 B 站公开 playurl 的 Node / Cloudflare Worker，见第六节）：开发和演示在本机运行，正式给手机用则需要把这份代理部署到 HTTPS。

> **非官方声明**：本项目由粉丝自发制作，仅作非商业的交流与展示；不是布团卷本人或哔哩哔哩（B 站）的官方网站，也不代表 UP 主及平台的立场。作品、封面、头像的版权归原作者与 UP 主所有；数据与图片均来自 B 站公开页面。

---

## 一、这一版有什么（v1.2.0 + 播放代理修复）

| 页面 | 底部入口 | 内容 |
| --- | --- | --- |
| 首页 | 首页 | **真实头像照片作页面背景**、真实头像资料卡、B 站主页与直播间入口、最新公告、真实作品数量 |
| 直播回放 | 回放 | 152 条真实直播回放，按「全部 / 常规回放 / 长档回放」筛选，显示封面、BV 号、时长、日期、作者 |
| 投稿视频 | 投稿 | 107 条真实投稿：翻唱 104、翻唱 MV 2、投稿 1；封面 + 时长 + 作者 + 日期 |
| 歌切 · 二创 | 歌切 | 148 条真实歌切 / 二创 / 合集，两列卡片 + 封面；顶部随机推荐不连续重复；底部保留 6 个粉丝约稿位（支持外链图片） |
| 关于本站 | 关于 | 非官方声明、B 站公开来源、离线爬虫与站内播放边界、示例站长邮箱、更新记录 |
| 正在播放 | 非底栏页 | 原生 `<video>` 站内播放；经小代理自动刷新临时播放地址、手动重试、多 P 切换、复制 BV 链接兜底 |

**v1.2 的重要变化**

- **原「入坑指南」已按要求移除**：页面、数据、入口、测试、文档一并清理，不再有僵尸数据。
- **自动发现全部相关作品**：不再只填 6 条。按 `works.json` 中的关键词翻页搜索 → 相关性筛选 → 自动分类；2026-12-26 19:20 首次定时增量后共 **407 条**真实作品：
  - 直播回放 **152** 条（常规回放 80 / 长档回放 72）
  - 投稿视频 **107** 条（翻唱 104 / 翻唱 MV 2 / 投稿 1）
  - 歌切 · 二创 **148** 条（歌切 105 / 二创 39 / 合集 4）
  - 分 P 合计 **1096** 个；407 条均保存了匿名 MP4 播放地址快照，其中 **404 条为 720P、2 条匿名最高只有 480P、1 条 360P**。
- **站内播放**：点卡片或「站内播放」进入播放页，不再必须先复制链接去 B 站；复制链接仍保留。
- **首页真实头像背景**：使用 B 站公开头像照片作背景（浅色蒙层 + 淡出，保证文字可读），资料卡头像也换成真实图片；封面全部使用 B 站外链图片。
- **占位更少**：约稿位默认仍是色块（可在 `data.js` 填 HTTPS 外链或本地图）；站长邮箱为 `weiwowo@example.com` 示例，正式使用前请替换。作品、头像、封面、链接均已是真实数据。
- **2026-12-26 播放修复：刷新地址改走轻代理**：B 站播放地址接口会按 `Referer` 拦截小程序 `wx.request` 的直连（带 `servicewechat.com` 返回 403 HTML，旧代码把它当成「播放地址接口返回为空」）。现在播放页改为请求 `utils/playurl-config.js` 里的 `PLAYURL_PROXY_BASE + /playurl`，由 `tools/playurl-proxy/` 的同一份 `worker.mjs` 带 B 站 Referer 取 JSON、只挑出必要字段返回。开发时在本机运行 `node tools/playurl-proxy/local.mjs`；线上 `npx wrangler deploy`（需 Node.js LTS 的 npm/npx；也可在 Cloudflare 控制台粘贴 `worker.mjs`）后把根地址改成 HTTPS Worker。详见第六节。

---

## 二、怎样在微信开发者工具中运行（最容易踩的坑）

**导入时必须选 `beiwowo-miniprogram` 这个文件夹本身** —— 它里面直接有 `app.json`。不要选 `deliverables/`，不要把 `.zip` 拖进编辑器，也不要把项目根目录选在外层。

1. 将源代码压缩包解压到任意英文/中文路径（例如 `D:\beiwowo-miniprogram`）。
2. 打开「微信开发者工具」→ 小程序 → **导入项目**。
3. **目录**选择解压后的 `beiwowo-miniprogram`（该目录下应直接看到 `app.json`、`pages/`、`data.js`）。
4. AppID：`project.config.json` 已写入 `touristappid`，本地学习可直接用测试号；有个人 AppID 也可替换。
5. 后端服务选「不使用云服务」，模板选「不使用模板」。
6. 导入后点「编译」即可。项目已关闭本地域名校验（`urlCheck: false`），开发工具里可加载 B 站外链图片与视频 CDN。
7. 模拟器建议选 iPhone 12/13 或任意 375px 左右宽度的机型；切换页面可看五个底部入口、列表筛选、随机推荐、站内播放等。
8. 在 `beiwowo-miniprogram` 目录另开一个终端运行 `node tools/playurl-proxy/local.mjs`，保持它运行；本机代理地址是 `http://127.0.0.1:8787`。播放页只有在缓存地址过期/接近过期、切到其他分 P 或视频加载失败时才会请求它；打开模拟器后首次刷新可能要等一秒左右。

> 如果报 `Error: app.json: 在项目根目录未找到 app.json`，就是目录选错了：你打开的是 `deliverables/` 或压缩包，不是 `beiwowo-miniprogram/`。
>
> 如果运行时报域名不在合法域名列表：请确认 `project.config.json` 中 `setting.urlCheck` 为 `false`，并在工具栏「详情 → 本地设置」勾选「不校验合法域名、web-view（业务域名）、TLS 版本以及 HTTPS 证书」。开发工具里即可加载外链图片、视频 CDN 与本机代理。如果提示的是没有放行播放地址代理，请检查终端里的 `local.mjs` 是否还在运行。
>
> **真机 / 发布前注意**：手机不能访问你电脑上的 `127.0.0.1`。上线要把代理部署到 HTTPS（如 Cloudflare Worker），把 `utils/playurl-config.js → PLAYURL_PROXY_BASE` 改成那个地址，并在小程序后台把它加入 request 合法域名。外链图片域名（`i0/i1/i2.hdslb.com`）与视频 CDN 域名（`upos-*.bilivideo.com` 等）仍受微信域名规则限制，B 站域名一般无法通过你自己的业务域名校验，且 CDN 地址会过期。因此「外链头像背景 + 站内播放」目前确认的可用范围是电脑上的微信开发者工具；真机/正式发布前请把头像/封面/视频放到自己可配置的 HTTPS 域名或对象存储，并遵循平台审核与版权要求。详见「六、外链、播放地址与真机边界」。

---

## 三、目录结构

```text
beiwowo-miniprogram/
├─ app.js / app.json / app.wxss          # 小程序入口、6 个页面、全局暖色设计变量
├─ project.config.json                   # 可直接导入的工程配置（忽略 tests/docs/tools 打包）
├─ sitemap.json
├─ data.js                               # ★ 数据入口：手写文案 + 自动生成的真实作品区块
├─ pages/
│  ├─ home/       首页（真实头像背景 + 资料卡 + 公告）
│  ├─ replays/    直播回放列表（筛选、倒序、复制、站内播放）
│  ├─ videos/     投稿视频列表（筛选、复制、站内播放）
│  ├─ creations/  歌切 · 二创（随机推荐、封面网格、约稿位、站内播放）
│  ├─ about/      关于本站（非官方声明、来源、联系邮箱）
│  └─ player/     站内播放页（video、刷新地址、多 P 切换、复制兜底）
├─ components/warm-tabbar/               # 自定义底部导航（5 个入口）
├─ utils/
│  ├─ links.js        # 复制链接 / Toast 文案 / 占位识别
│  ├─ random.js       # 随机推荐（避开上一条、空列表兜底）
│  ├─ date.js         # 日期 → 11.28 / 周六 / 2026
│  ├─ works.js        # 作品列表、筛选、格式化、按 id 查找
│  ├─ playurl.js      # 纯函数：构造代理请求、解析 playurl、判断地址是否可用
│  └─ playurl-config.js # ★ PLAYURL_PROXY_BASE：本机 http://127.0.0.1:8787，上线改 HTTPS Worker 根地址
├─ assets/fanarts/                       # 可选的本地约稿图片（默认空，README 说明）
├─ tests/                                # Node 内置测试（数据/工具/页面/播放页/代理/工程结构），完全离线
├─ scripts/validate.js                   # 结构、数据契约、快照追溯体检
├─ tools/bilibili-crawler/               # ★ 离线 Python 爬虫（不打包进小程序）
│  ├─ crawl.py                           # 自动发现 + 筛选 + 抓取 + 写 data.js
│  ├─ scheduled_update.py                # ★ 定时增量更新：只处理新 BV，旧作品只增不减
│  ├─ test_scheduled_update.py           # 定时增量逻辑的离线测试
│  ├─ install-local-task.ps1             # Windows 每日计划任务安装 / 卸载脚本
│  ├─ works.json                         # 可调关键词 / 白名单 / 标题匹配规则
│  ├─ requirements.txt                   # requests
│  ├─ UPSTREAM.md / LICENSE              # GitHub 上游与 MIT 许可
│  ├─ upstream/GetBV.py                  # 上游原版脚本，原样保留
│  └─ snapshots/                         # 真实响应快照（可离线重建）
├─ tools/playurl-proxy/                  # ★ 播放地址轻代理（不打包进小程序；本机 Node 与 Cloudflare Worker 共用）
│  ├─ worker.mjs                         # Worker 入口/fetch 处理；固定 B 站 Referer、白名单参数、精简返回
│  ├─ local.mjs                          # 本机 http://127.0.0.1:8787，把 worker 包成本地 HTTP 服务
│  ├─ wrangler.toml                      # Cloudflare Worker 部署配置
│  └─ README.md                          # 本机运行、线上部署、合法域名与安全边界
├─ .github/workflows/update-crawler.yml   # GitHub Actions 每日定时增量更新
├─ docs/                                 # 本地预览、截图、AI 协作记录
└─ README.md
```

**小程序运行时代码不包含爬虫**：`tools/`、`tests/`、`docs/`、`scripts/` 都在 `project.config.json → packOptions.ignore` 中，不会打进上传包。爬虫可以手动运行，也可以每天 04:30 由 Windows 计划任务或 GitHub Actions 自动运行，产出一份本地 `data.js`。

---

## 四、数据是怎么来的（爬虫与自动发现）

### 1. 上游与真实抓取

爬虫参考并改造自 GitHub 开源项目 [yingchuixue12/bilibili-crawler](https://github.com/yingchuixue12/bilibili-crawler)（MIT，Copyright © 2026 王梦成）。上游原版脚本原样保留在 `tools/bilibili-crawler/upstream/GetBV.py`；许可证、采用提交与改造对照见 [`tools/bilibili-crawler/UPSTREAM.md`](tools/bilibili-crawler/UPSTREAM.md)。

原版按 UID 拉「UP 主空间投稿」；但布团卷的大量回放、歌切由粉丝/录播账号发布，且未登录访问空间列表在实测中返回 HTTP 412，所以本项目将数据源改为 **B 站公开搜索接口自动发现 + 公开视频详情 + 公开账号名片 + 匿名播放地址**，不登录、不使用 Cookie：

| 用途 | 公开接口（GET） | 真实请求结果（2026-12-24） |
| --- | --- | --- |
| 自动发现 | `https://api.bilibili.com/x/web-interface/search/type`（`search_type=video`，多关键词翻页，按发布时间排序） | 2026-12-24 首次建库：55 页、1349 条候选，入选 395 条；2026-12-26 定时增量：55 页（部分页 412 重试后跳过）、相关 56、新增 12，累计 **407** 条 |
| 视频详情 | `https://api.bilibili.com/x/web-interface/view?bvid=...` | 407 条全部 `code=0`；取标题、作者、发布日期、时长、封面、cid、分 P 列表 |
| 账号名片 | `https://api.bilibili.com/x/web-interface/card?mid=19206492` | `code=0`；昵称「お布団巻き」、粉丝 4559、签名、头像等 |
| 播放地址 | `https://api.bilibili.com/x/player/playurl?bvid=...&cid=...&qn=64&fnval=0&platform=html5&high_quality=1` | 407 条全部 `code=0`；404 条拿到 720P（quality 64）、2 条匿名最高 480P、1 条 360P；`durl[0].url` 为 HTTPS MP4 直链 |

> 说明：自动搜索接口能发现标题、标签或简介相关的公开投稿；它并不等于「UP 主本人投稿列表」。分类由脚本依据标题/作者/关键词自动完成，属于学习项目的自动整理，**不能保证每条都是布团卷本人演唱或授权**。如发现误收、重复或不愿被展示的内容，请通过「关于本站」的邮箱联系撤下；正式公开前应逐条人工复核并确认授权。

### 2. 自动发现与分类规则（可调）

规则集中在 [`tools/bilibili-crawler/works.json`](tools/bilibili-crawler/works.json)：

- `discovery.keywords`：67 个搜索关键词，覆盖 `お布団巻き`、`布团卷`、`布団巻き 歌回/歌切/直播回放/翻唱` 等中文、日文、罗马音变体。
- `discovery.strongAuthors` / `archiveAuthors`：长期搬运或留存布团卷内容的账号（如「直播留档员」「钅太」「夜听雨0628」等）作为相关性强信号。
- `discovery.titleInclude` / `titleExclude` / `tagKeywords`：标题、标签、简介中必须出现「お布団巻き / 布团卷 / oftmk」等相关词；排除 ASMR、周边、教程、reaction 等不相关题材。
- `classification`：把入选视频分为：
  - `replays`：直播回放类（标题/作者命中直播回放、直播留档、歌回等，长档单独标「长档回放」）；
  - `videos`：翻唱 / 翻唱 MV / 普通投稿；
  - `creations`：歌切 / 二创 / 合集。
- 自动生成：标题、作者、发布日期、时长、封面、BV 号、分 P 列表、分类与色调；无需手工逐条填表。

**抓取真实结果（快照可核对）**

- 原始搜索：`build/auto_probe.json`（仅开发时草稿，不在交付包内；正式追溯以 `snapshots/index.json` 为准）
- 搜索去重入选：`snapshots/index.json`（407 条 BV 号）
- 视频详情：`snapshots/views/BV*.json`（407 个，单条约 1KB 的瘦身快照）
- 播放地址：`snapshots/streams/BV*.json`（407 个：url、quality=64、size、expireAt、cid、acceptQuality 等）
- 账号名片：`snapshots/account.json`
- 整理后的完整目录：`snapshots/works.latest.json`
- 页面数据：`data.js` 中 `// <works:auto:start>` 与 `// <works:auto:end>` 之间（脚本只替换这一段，首页/关于页的手写文案不受影响）。

### 3. 运行爬虫

在 `beiwowo-miniprogram/tools/bilibili-crawler` 目录下：

```bash
python -m pip install -r requirements.txt
python crawl.py                 # 真实抓取：自动发现 + 补快照 + 写 data.js
python crawl.py --dry-run       # 真实请求，只预览统计，不写 data.js
python crawl.py --refresh       # 忽略旧快照，全部重新请求
python crawl.py --offline       # 不联网，用 snapshots/ 最近一次真实快照重建 data.js
python crawl.py --delay 0.8     # 放慢请求（默认 0.5 秒基准，并带随机抖动）
```

- 首次全量抓取需要几分钟；脚本会逐项打印进度；默认带浏览器 UA、Referer、匿名会话，低频、只读，遇 412 / 限流退避重试，最多 4 次。
- **不下载 / 不保存视频、音频文件**，只读取公开元数据和匿名临时播放直链。
- 如遇 B 站接口调整或风控失败，请降低频率、稍后再试，或使用 `--offline` 从真实快照重建；不要把失败伪装成新数据。
- 作品列表、数量与分类由爬虫自动生成；新增/减少作品后请重新运行测试与打包。

### 4. 定时触发（只增不减；不需要付费服务器）

`scheduled_update.py` 是定时任务的入口，和手动 `crawl.py` 共用同一套发现、筛选、详情和 `data.js` 渲染逻辑，但多了三层保护：

1. 用 `snapshots/index.json` 的旧 BV 列表和新搜索结果比对，**只处理新 BV**；不会因为某次搜索少了几页就把旧作品删掉。
2. 新 BV 必须**详情和播放地址都抓到**，才把 `views/`、`streams/` 快照写入并加入 `index.json`；个别失败的下次重试，不会留下半截文件。
3. 没有新作品、搜索全失败或只命中旧作品时，**不改 `data.js` / `index.json` / 任何快照**。有新作品时才更新 `works.latest.json`、`index.json` 与 `data.js` 的自动生成区，旧作品原顺序保留。

> 定时任务只负责发现新作品，不批量重抓已有作品的播放地址；旧直链过期后由播放页的小代理按需刷新。

**方式 A：Windows 计划任务（这台电脑已安装，0 元）**

已注册任务名 `BeiwowoCrawlerScheduledUpdate`，每天 **04:30（电脑本地时间）** 运行一次；错过后电脑可用时补跑。安装 / 重装命令（在 `beiwowo-miniprogram` 目录）：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File tools\bilibili-crawler\install-local-task.ps1 -PythonExe "C:\真实的\python.exe"
```

卸载：在同一条命令末尾加 `-Remove`；日志在 `tools/bilibili-crawler/logs/local-task.log`。它只在你登录 Windows 时运行，并且需要保持网络；依赖已放在不进入 git 的 `_vendor/` 中。

**方式 B：GitHub Actions（已启用并实测，公开仓库免费）**

仓库：<https://github.com/xiaoxuhub/beiwowo-miniprogram>。工作流在 `.github/workflows/update-crawler.yml`：每天 UTC 20:30（= 北京时间次日 04:30）运行，也可在 Actions 页面点 `Run workflow` 手动触发。用仓库自带 `GITHUB_TOKEN` 提交（无需把 Cookie/密码放进 Secrets）；已在仓库把 Workflow permissions 设为 **Read and write**。

2026-12-26 19:37–19:41（北京时间）已手动触发一次云端验收，run [`51942129446`](https://github.com/xiaoxuhub/beiwowo-miniprogram/actions/runs/51942129446) 为 `completed/success`：工作流完成了云端 checkout、Python 3.12 安装、依赖安装、真实爬取、离线测试和日志上传。本轮搜索得到 55 条相关候选，旧目录已 407 条，新候选 0 条，所以按设计没有修改数据、没有产生提交（自动 commit/push 的“有新作品”分支尚未在云端实际走到，权限与步骤已就绪）。云端日志显示搜索中多次 HTTP 412 重试并被降级跳过，最终 `exit=0`；日志 artifact 保留 14 天。本次验证的是手动 `workflow_dispatch`，还没等到自然 04:30 定时触发。

GitHub 托管运行器是境外 IP，B 站搜索接口可能比家用网络更常返回 412；个别页失败会被跳过，失败候选下次再试，不会删除旧作品。GitHub 的 schedule 也可能延迟，不能保证准点。

**费用**：这两种方式都不用买服务器、数据库或域名。Windows 计划任务免费；GitHub 公开仓库的 GitHub-hosted Actions 免费。若以后放私有仓库会占当月 Actions 额度，若改用付费服务器/固定公网 IP 才会有月费，本项目都没有使用。

---

## 五、修改内容与常用替换入口

| 想改什么 | 改哪里 |
| --- | --- |
| 要自动发现哪些作品（关键词、作者、排除项） | `tools/bilibili-crawler/works.json` → 重新运行 `python crawl.py` |
| 重新抓取真实作品数据 | 运行爬虫，写入 `data.js` 的 `<works:auto:...>` 自动区块 |
| 首页公告、站长邮箱、关于页文案、约稿位标题 | `data.js` 顶部手写区（`announcement` / `about` / `fanarts` 等） |
| 粉丝约稿图片 | `data.js → fanarts[].image`：填 `https://...` 外链、或 `/assets/fanarts/xxx.jpg`；留空则显示纯色块 + 文字 |
| 换头像照片 | `data.js → profile.avatarUrl`（当前为 B 站公开头像）；首页背景、拍立得、资料卡共用这一字段 |
| 配色 / 圆角 / 阴影 | `app.wxss` 顶部的 CSS 变量；页面样式在各自 `.wxss` |
| 分类中文名或新增筛选 | 会在下次爬虫生成时覆盖；请改 `crawl.py` 的分类函数与 `works.json` |
| 示例站长邮箱 | `data.js → about.contact.email`（当前 `weiwowo@example.com` 是占位，发布前请替换） |

> 作品数据区由脚本生成，不要直接在自动区块中手改（下次运行会覆盖）；小改动请改为修改规则后重跑，或写在手写文案区。

**数据字段速查**

- `profile`：昵称、UID、直播间号、头像 URL、简介、标签、B 站主页/直播间链接。
- `replays[] / videos[] / creations[]`：`id`（如 `replay-BV...`）、`bvid`、`title`、`type` 或 `category`、`date`、`duration`、`author`、`summary` 或 `note`、`cover`、`url`、`cid`、`partCount`、`parts[]`（`page` / `cid` / `title` / `duration`）、`streamUrl`、`streamQuality`（407 条：404 条 720P、2 条 480P、1 条 360P）、`streamExpireAt`（Unix 秒）。
- `stats`：`total`、`replays`、`videos`、`creations`、`parts`（由脚本与列表同步计算）。
- `fanarts[]`：6 个约稿位；`image` 可为空、HTTPS 外链或本地 `/assets/fanarts/...`。

---

## 六、外链、播放地址与真机边界（请如实说明）

这一版按「占位图可以有外链图片、要站内直接看」的要求实现，但外链与临时直链有几条真实限制：

1. **外链图片**：头像与封面来自 `i0/i1/i2.hdslb.com` 等 B 站 CDN，WXML 中不写死 URL，全部在 `data.js`；约稿位 `fanarts[].image` 同样支持 HTTPS 外链。开发工具需关闭 `urlCheck`（已设）；真机/发布前需配置 downloadFile 合法域名，B 站域名通常无法通过你自己的业务域名校验，因此若要正式上线，建议把头像/封面/视频转存到你自己可配置的 HTTPS 域名（同时注意版权与授权）。
2. **站内播放**：播放页使用原生 `<video>` 组件，地址是 B 站 `playurl` 返回的匿名 MP4 `durl[0].url`。407 条快照均为单段 `durl`；多 P 视频的缓存地址对应第 1 个分 P 的 cid，切到其他分 P 时按需经小代理刷新。如果将来遇到多段 `durl`，需要扩展为按段顺序播放。
3. **播放地址会过期，刷新必须经小代理**：`streamExpireAt` 来自 URL 中 `deadline` 参数，实测约两小时。`data.js` 保存的是最近一次抓取时的地址。播放页在地址已过期/快过期、切分 P 或加载失败时会调用一次 `wx.request`，请求 `utils/playurl-config.js` 中的 `PLAYURL_PROXY_BASE + /playurl?bvid=...&cid=...`；小代理带 `Referer: https://www.bilibili.com/` 去请求 B 站 `playurl`，再只返回 `code / message / data.quality / durl[{url, backup_url, size, length}]`，成功后播放页更新 `<video>`。**为什么不能小程序直连**：`wx.request` 不能自定义 Referer，实测带 `servicewechat.com` 请求 B 站 playurl 返回 403 HTML；`wx.request` 仍走 success 回调，旧解析器拿到 HTML 字符串便报「播放地址接口返回为空」。小代理只接受合法的 `bvid/cid`（各一个、格式校验），`qn=64/fnval=0/platform=html5/high_quality=1` 等参数固定在服务端，不接受任意 URL，不转发 Cookie，无缓存；不登录、不使用账号凭据。接口和部署见 [`tools/playurl-proxy/README.md`](tools/playurl-proxy/README.md)。
   - **本机（已实测）**：`node tools/playurl-proxy/local.mjs`，监听 `127.0.0.1:8787`，仅适合电脑上的微信开发者工具；不改配置直接使用。**手机不能访问电脑的 127.0.0.1**。
   - **线上（代码已备，尚未部署）**：在 `tools/playurl-proxy` 运行 `npx wrangler deploy`（需登录你自己的 Cloudflare 账号），把 `PLAYURL_PROXY_BASE` 改为 `https://你的-worker.workers.dev`，并把该 HTTPS 域名填进小程序后台的 request 合法域名。`workers.dev` 在中国大陆的访问稳定性、微信是否接受它都需要真机实测；也可以把同一份 `worker.mjs` 的逻辑迁到云函数并配置自己的 HTTPS 域名。
   - **限制**：小代理是一个轻后端，虽然代码很少，但上线后不是「纯静态、零后端」；它仍可能受 B 站匿名接口风控、CDN 防盗链、并发/额度与网络稳定性影响。失败时页面会给出明确提示并保留「复制链接去 B 站」兜底。不要用登录 Cookie、验证码绕过或代理池。
4. **多 P 与直播回放**：列表展示与播放默认使用视频的第 1 个 cid；播放页提供同作品的分 P 切换。长档回放/大文件在手机上可能受网络、内存、CDN 限速影响，不能保证与 B 站 App 播放体验一致。直播回放是 B 站公开投稿视频，不是直播流。
5. **小程序运行时的网络行为**：除播放页向小代理刷新播放地址外，其他页面不发任何网络请求；没有登录、云开发、上传、下载音视频文件、统计埋点。`wx.request` 仅在 `pages/player/index.js` 出现一次，并由自动测试守护。

**已完成的验证**：真实调用 B 站搜索 / 详情 / 名片 / 播放地址接口；407 条作品及分 P 写入 `data.js`；Node 自动测试与结构体检；本地 WXML/WXSS 静态预览与真实外链图片加载走查。2026-12-26 另实测本机代理：`GET /health` 200；`GET /playurl?bvid=BV1S3SWzdEoM&cid=44717572636` 返回 `code=0`、`quality=64`；拿到的 MP4 直链做 `Range: bytes=0-1023` 请求返回 `206` 与 1024 字节；非法参数 400。修复前的直连对照：带小程序 Referer 403，不带 Referer 200。**微信开发者工具端到端实测**：改代码并编译后，打开回放 `BV1S3SWzdEoM` 的播放页，切到 P2；页面显示「720P · 刚刚经代理刷新」「约 21:07 到期」，`<video>` 正常加载并播放到 `00:03`，截图保存在 [`docs/screenshots/proxy-live-check.webp`](docs/screenshots/proxy-live-check.webp)。**Windows 定时任务实测**：2026-12-26 19:17:54 触发 `BeiwowoCrawlerScheduledUpdate`，19:20:47 成功结束（exit 0）；从 55 页搜索结果（多次 412 重试后仍有部分页跳过）增量入库 12 条，`data.js`、`index.json`、`works.latest.json` 与 `views/`、`streams/` 同步变为 407 条，旧 395 条快照未改。
**尚未完成或无法保证**：自动发现受关键词与翻页上限约束，不等于穷尽全站所有相关内容，也可能混入无关作品；线上 Worker 尚未部署，**微信真机**外链图片加载、微信真机站内 `video` 播放/经代理刷新、长档大文件长时间播放、长期可用性、所有作品授权与分类准确性。上面的端到端验证仅限电脑上的微信开发者工具（小程序模拟器），不是手机真机；提交或答辩时请如实说明，不要把本地预览或 Node 测试说成真机通过。

---

## 七、自动测试与体检

在 `beiwowo-miniprogram` 目录下运行（Node.js 20+，无需安装 npm 依赖）：

```bash
node --test --test-isolation=none tests/*.test.js   # 数据 / 工具 / 页面交互 / 播放页 / 工程结构
node scripts/validate.js                              # 14 项结构、数据契约与快照追溯体检
python -m unittest discover -s tools/bilibili-crawler -p "test_scheduled_update.py" -v  # 定时增量逻辑 5 项
```

- **测试完全离线**：不访问 B 站、不下载图片；播放地址刷新、代理转发与请求失败都用 mock fetch 验证；临时修改的过期时间会在断言后恢复。`tests/proxy.test.js` 覆盖：固定 B 站 Referer/参数、Cookie 与客户端参数不透传、非法与重复 bvid/cid 返回 400、只开放 GET /playurl 与 /health、上游 403/坏 JSON/业务错误码/断网/超时都变成小程序能读的 JSON。
- **定时增量测试（Python，离线）**：`test_scheduled_update.py` 用临时目录和假抓取器验证“旧作品只增不减、旧快照不改、新增作品详情+地址都成功才落盘、失败候选不留半截快照、没有新作品/全部失败不碰任何数据文件”。
- 覆盖重点：407 条数据与统计一致（152 / 107 / 148 / 1096 分 P）、所有记录有真实封面与播放地址、5 个底栏栏目 + 播放页、入坑指南目录/入口/数据已移除、首页真实头像背景、三类封面与约稿位回退、站内播放入口、多 P 切换、地址过期经代理刷新、代理白名单校验、错误兜底、WXML 事件与标签闭合、`wx.request` 仅播放页 1 处且指向代理、无登录/云开发、爬虫与代理只存在 `tools/`、快照与 `data.js` 一一对应。
- 本仓库**没有自动化测试真实微信运行时**；Node 测试 ≠ 真机通过。`docs/` 里的界面图是本地 WXML/WXSS 静态预览，不是微信开发者工具截图。

---

## 八、上游、许可与 AI 协作

- 爬虫上游：**yingchuixue12/bilibili-crawler**，MIT License，Copyright © 2026 王梦成；许可证原文见 `tools/bilibili-crawler/LICENSE`，上游入口 `tools/bilibili-crawler/upstream/GetBV.py` 原样保留。选型、提交号、改造差异与自动抓取记录见 [`tools/bilibili-crawler/UPSTREAM.md`](tools/bilibili-crawler/UPSTREAM.md)。
- 本项目的粉丝站页面、适配爬虫、数据整理、测试与文档用于非商业学习交流；作品、封面、头像及相关素材版权归原作者、UP 主与投稿者所有。若权利人要求撤下，请通过站长邮箱联系。
- 本项目借助 AI 编程助手（DeepSeek Harness）完成需求梳理、代码实现、真实抓取脚本改造、测试与文档初稿；范围取舍、页面验收与是否上线由开发者复核。需求演进、提示词与 AI 产出记录见 [`docs/AI协作记录.md`](docs/AI协作记录.md)。

---

## 九、常见问题

**Q：为什么我导入后提示「未找到 app.json」？**
A：导入目录选错了。必须选解压后的 `beiwowo-miniprogram` 文件夹本身（里面直接有 `app.json`），不是 `deliverables/`，也不是 zip 本身。

**Q：为什么入坑指南不见了？**
A：按最新要求移除了指南页；底部现在是 首页 / 回放 / 投稿 / 歌切 / 关于 五个入口；关于页里仍保留「关于布团卷 / 数据来源」等介绍。

**Q：作品真的抓取了吗？会自动更新吗？**
A：是。当前 407 条均来自 B 站公开搜索、详情与播放地址接口，快照保存在 `tools/bilibili-crawler/snapshots/`，每条都有 BV 号，可在 B 站核对。数据固定写入 `data.js`；打开小程序列表时不会实时爬取。现在可由 Windows 计划任务（这台电脑已装在每天 04:30）或 GitHub Actions 定时运行 `scheduled_update.py`，只增不减地发现新作品；但每次自动运行能否拿到新数据取决于 B 站接口/风控，不能保证。由于是自动发现，可能包含搬运、切片、二创、重复稿件或不准确分类，请自行复核。

**Q：能直接在小程序里看吗？**
A：播放页使用 B 站匿名 MP4 临时直链 + 原生 video，并提供经小代理的过期自动刷新、手动重试、分 P 切换、复制 BV 链接兜底。**在电脑微信开发者工具里，先运行 `node tools/playurl-proxy/local.mjs`，然后打开播放页即可**（本机代理已实测能取回新地址与 206 视频数据）。手机真机需先把代理部署到 HTTPS 并配置 request 合法域名；由于直链会过期、B 站接口与域名策略可能变化、微信真机对外链/域名有限制，不能保证始终可播；详见第六节。

**Q：抓取失败 / 地址过期怎么办？**
A：播放页地址过期/快过期/切分 P 时会自动经本机代理刷新，无需重跑爬虫；请先确认 `node tools/playurl-proxy/local.mjs` 还在运行，或检查已部署的 Worker 地址与合法域名。代理失败时仍可复制 BV 链接去 B 站看。定时爬虫抓取失败时会保留旧数据，下一次再试；也可手动降低频率重试，或 `python crawl.py --offline` 用最近快照重建。不要加入登录 Cookie、验证码绕过或代理池。

---

*非官方粉丝项目 · 非商业 · 所有内容以 B 站公开页面为准；喜欢的话，请去 B 站支持原 UP 主与投稿者。*
