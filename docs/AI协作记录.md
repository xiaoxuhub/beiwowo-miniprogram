# AI 协作记录（v1.2 · 自动爬取与站内播放版）

> 作品：**被窝卷的小窝** · 布团卷（お布団巻き）非官方粉丝小程序  
> 项目性质：非官方 · 非商业 · 粉丝自发  
> 记录日期：2026-12-24  
> 验证口径：Node 55 项自动测试、14 项结构/数据体检通过；界面截图来自**本地 WXML/WXSS 静态预览**与真实外链图片加载，不是微信开发者工具或真机截图。微信开发者工具里的实际编译、`<video>` 播放、真机网络情况仍需以本机运行为准。

---

## 一、需求是怎样一步步变成现在这样的

### 1.1 起点

课程项目最初要求做 B 站 UP 主「布团卷」的非官方粉丝小程序，粉丝名「被窝卷」，定位是轻量的“入坑手册 + 内容索引”。初版采用原生 WXML / WXSS / JS，无后端、无数据库、无登录；米白 / 浅褐 / 柔和橙黄配色，`rpx` 响应式；数据来自手写 `data.js`，占位图为纯色块加文字。

### 1.2 追加要求的时间线

| 阶段 | 用户要求（整理） | 结果 |
| --- | --- | --- |
| v1.1 | 从 GitHub 找合适的爬虫，真实抓取 B 站数据，填 5–6 个作品；只交新源文件；首页背景放布团卷头像；占位图可用外链 | 选用并改造 `yingchuixue12/bilibili-crawler`（MIT）；抓了 6 条真实作品；首页使用真实头像背景与外链封面 |
| 本轮 ① | 开放爬虫全部能力：把和布团卷相关、符合作品范围的内容**自动发现并全部收进来**，不再只放五六个 | 改为多关键词翻页搜索 + 相关性规则 + 自动分类；共收录 **395 条** |
| 本轮 ② | 作品要能在**小程序里直接看**，不是只能复制链接去 B 站 | 新增原生 `<video>` 播放页 `pages/player/`；列表卡片点击/按钮进入；保留复制链接 |
| 本轮 ③ | **把「指南」部分去掉** | 删除 `pages/guide/`、`guideSteps/guideFaqs/guideQuote`、底栏入口、相关测试；投稿页重新回到 5 个入口中 |
| 本轮 ④ | 上一轮要求“只给出新的源文件” | 本轮只交付更新后的源码包与文件说明，不重做 PPT / 答辩稿 |

最终底栏：**首页 / 回放 / 投稿 / 歌切 / 关于** 五个入口；另有不在底栏的播放页。

---

## 二、AI 是如何参与的（人拍板，AI 落地）

本项目由 AI 编程助手在用户逐步提出目标和约束后完成。人的职责是：定产品范围、决定取舍（例如删掉指南、恢复投稿、把“复制链接”升级为“站内播放”）、给出验收标准并检查结果；AI 负责调研、方案比较、写代码、写抓取脚本、补测试与文档。

### 2.1 有效提示词的结构

后续追加需求虽然短，但都带着明确约束；AI 在动手前先核对接口与现有代码，再分小步改：

1. **先调研再动手**：候选爬虫的 star、许可证、更新状态、代码可读性；实际调用 B 站搜索、视频详情、账号名片、播放地址接口，确认哪些能匿名访问、哪些会 412 / 限流。
2. **把约束写清楚**：真实 B 站数据、全部相关作品、站内可播放、首页真实头像背景、外链图片、删除指南；同时不把 Cookie 或账号信息写进仓库。
3. **用可运行的检查验收**：改完数据契约就同步更新 55 项 Node 测试和 14 项结构体检，而不是只说“应该可以”。
4. **如实区分已验证与未验证**：接口实测、Node 测试、本地静态预览分别写清楚；不把本地预览说成真机通过。

### 2.2 GitHub 爬虫的选型

- 实际采用：**`yingchuixue12/bilibili-crawler`**（MIT，Python）。上游可读、结构简单，适合学习；原仓库把 UID、关键词、Cookie 写死在脚本里，需要清理并改造成可配置的离线采集工具。原始文件保留在 `tools/bilibili-crawler/upstream/`，许可证为 `LICENSE`，差异见 `UPSTREAM.md`。
- 也调研过 `VincentCassano/bilibili-crawler`（能抓视频与 CSV，但与本项目“自动发现 + 生成小程序数据”目标不合）、`SocialSisterYi/bilibili-API-collect`（偏接口文档，不是可运行爬虫）、`Nemo2011/bilibili-api`（大型 Python API 库，对本次轻量作业偏重）、`hammershock/bilibili-api-spider`（功能偏多）。
- 最终没有直接依赖上游脚本运行：`crawl.py` 吸收其“公开接口 + 真实抓取”的思路，改用 B 站公开的 `search/type`、`view`、`card`、`player/playurl` 接口；因为上游原本没有“关键词自动发现 + 分 P + 播放地址”的完整链路。

---

## 三、v1.2 实际实现

### 3.1 采集流程（`tools/bilibili-crawler/crawl.py`）

1. **关键词搜索**：`works.json` 当前配置 29 组搜索词、合计 55 页（如 `お布団巻き 歌切`、`お布団巻き 直播回放`、`お布団巻き 歌回`、`お布団巻き 翻唱`、`布团卷`、`oftmk 歌切` 等）；逐个翻页调用  
   `GET https://api.bilibili.com/x/web-interface/search/type?search_type=video&keyword=...&page=N&page_size=30&order=pubdate`。  
   探测阶段得到 1349 条去重候选（探测原始结果保存在工作区 `build/auto_probe.json`，不随源码包交付）。
2. **相关性筛选**：标题 / 简介 / 分区 / 标签做文本归一化；必须命中 `nameTerms` 中的强相关词（如「お布団巻き / おふとんまき / 布団巻き / 布团卷 / oftmk / 小卷录播 / 卷切 / 卷宝」等）才进入候选，另设 `authorAllowlist` 与排除词处理边缘情况。最终按规则入选 **395 条**。
3. **自动分类**（`classify(meta)`，规则集中、可调整）：
   - 标题含「合集」或作者属于合集作者 → **歌切·二创 / 合集**。
   - 作者属于直播留档作者、标题含「直播回放 / 回放 / 录播 / 直播留档 / 直播录像 / 直播录屏」，或官方账号的长时间【歌】→ **直播回放**；时长 ≥ 14400 秒（4 小时）标为「长档回放」，否则「常规回放」。
   - 作者属于歌切 / 二创作者时按该作者规则归入 **歌切·二创** 或 **投稿视频**（翻唱 / 翻唱 MV / 投稿），例如歌切作者标「歌切」、二创短片标「二创」、翻唱投稿标「翻唱」。
   - 通用兜底：标题带「歌切」→歌切；带「切片 / 卷切」→二创；带「MV / OPUS」→翻唱 MV；其余唱歌投稿→翻唱。
   - 手动 `overrides` 可覆盖分类与排序（保留少量人工判断）。
4. **取详情**：对每条入选 BV 调 `x/web-interface/view?bvid=...`，取 `title`、`owner.name`、`pubdate`、`duration`、`pic`、`cid`、`pages` 等；395 条全部 `code=0`，存入 `snapshots/views/`（瘦身 JSON）。
5. **取播放地址**：逐条按首分 P 的 `cid` 调  
   `GET https://api.bilibili.com/x/player/playurl?bvid=...&cid=...&qn=64&fnval=0&platform=html5&high_quality=1`，取 `durl[0].url`、实际 `quality`、大小、`deadline` 等。  
   395 条全部成功：**393 条 720P、2 条匿名最高 480P**；全部为单段 `durl`，无多段拼接问题；`accept_quality` 都是 `[64,16]` 级别（64=720P、16=360P）。  
   实测：直接请求 CDN 时带微信 UA 或 `Referer: https://www.bilibili.com/` 返回 200；不带任何头会被 403。直链带 `deadline`，约几小时后过期。
6. **落盘**：写 `snapshots/index.json`、`snapshots/account.json`、`snapshots/works.latest.json`，再由同一脚本生成 `data.js` 的 BEGIN/END 自动数据块。爬虫只写工作区数据，**不下载、不保存音视频与封面到本地**。

### 3.2 爬虫的边界与合规

- 只用公开页面 / 公开接口的匿名访问，不登录、不使用 Cookie、不绕过验证码、不做高频并发；搜索之间顺序请求并带重试与退避。
- 自动发现的覆盖面由 `works.json` 的关键词与页数上限决定（当前 29 组关键词、55 页），不保证穷尽全站；分类与相关性规则为启发式，可能混入搬运、重复或分类不准的条目。
- 以“粉丝内容索引 / 学习用途”为限；作品版权归原作者与 UP 主所有；若公开使用，需替换为已授权内容、保留出处与撤下渠道。
- 自动分类与相关性规则不是语义理解，可能混入搬运、无关切片或分类不准，README 已如实说明，建议发布前人工复核。

### 3.3 小程序端

- **离线数据**：`data.js` 仍为唯一内容源，v1.2 的自动数据块约 6000 行；`tools/` 不参与小程序打包（`project.config.json` 的 `packOptions.ignore` 已忽略）。
- **首页**：`profile.avatarUrl` 作为整页顶部背景（覆盖浅米白渐隐、轻微柔焦与遮罩保证文字可读）；资料卡头像、拍立得样式也换成真实头像；保留非官方 / 真实数据徽章、B 站主页、直播间、最新公告（真实数量）。
- **直播回放**：149 条，`全部 / 常规回放 / 长档回放` 三类筛选；每条显示真实封面、BV 号、时长、日期、作者、标题、简介；点封面/卡片或「站内播放」进播放页；另有复制链接。
- **投稿视频**：100 条，`全部 / 翻唱 / 翻唱 MV / 投稿` 四类；卡片形式同上。
- **歌切·二创**：146 条，两列封面网格；随机推荐按钮首次进入不自动抽，点击后从全部歌切中随机且避开上一条；推荐卡可点击直接进播放页；保留复制链接；6 个约稿位默认色块占位，`fanarts[].image` 可填 HTTPS 外链或本地图。
- **播放页 `pages/player/`**：通过 `?bvid=...&from=replay|video|creation` 定位作品；用原生 `<video>` 播放 B 站匿名 MP4 直链；多 P 可切换；显示来源、作者、时长、BV 号；提供复制当前 P 的 B 站链接、刷新播放地址；加载失败有错误兜底与重试。
- **播放地址刷新**：列表点开时优先使用 `data.js` 中爬虫缓存的 `streamUrl`；若接近/已经过期或加载失败，用一次 `wx.request` 调 `playurl` 重新获取，成功后更新 `<video>`；仍失败则提示并保留复制链接去 B 站的出口。快照过期不代表作品失效，重新运行爬虫也可整体刷新。
- **关于本站**：非官方声明、数据来源与边界、站长示例邮箱可复制、版本记录；写明真实作品与自动分类的可能误差，以及外链图片 / 临时直链 / 真机验证的限制。
- **已移除指南**：`pages/guide/`、指南步骤与 FAQ 数据、底栏入口、构建预览和测试断言全部删掉，避免“入口没了数据还在”。

---

## 四、AI 产出中由人核对并纠正的点

1. **不要把“复制链接”当成“站内看”**：用户要求站内直接观看后，AI 先验证了 B 站匿名 `playurl` 与 CDN 直链在带普通 UA/Referer 时可用，再实现 `<video>` 播放页；没有用 web-view 或不明来源的第三方解析站。
2. **不能虚报 720P**：README 最初写“全部 720P”，实际检查发现 2 条长档匿名最高只有 480P，已改为 393 条 720P + 2 条 480P，且 `data.js` 的 `streamQuality` 如实记录。
3. **不能把抓取说成运行时行为**：列表页只读离线 `data.js`；只有播放页会在缓存不可用/过期时请求公开 `playurl`。`wx.request` 仅在 `pages/player/index.js` 出现一处，自动测试会检查。
4. **不要许诺真机一定通过**：微信开发者工具 / 真机的域名白名单、外链图片加载、`<video>` 播放与刷新、长档回放流量与内存都未在真机实测，文档与交付说明保留这些“未验证”项。
5. **外链图片可用 ≠ 正式上线不用配置域名**：`project.config.json` 设置 `urlCheck:false` 只适用于开发工具；真机 / 发布通常需要业务域名或把素材转存到可配置的 HTTPS 域名。文档已注明版权与转存建议。
6. **清洗抓取简介**：B 站搜索简介含大量分隔线、引流句、重复「お布団巻き」素材标记；通过在 `crawl.py` 加 `clean_description` + 摘要兜底阈值，重跑后页面摘要更适合展示；原始标题仍可在 B 站对应 BV 核对。

---

## 五、验证与证据

| 项目 | 结果 |
| --- | --- |
| B 站搜索接口 | 29 组关键词、55 页逐页请求；探测阶段 1349 条去重候选，筛选后 395 条 |
| 视频详情接口 | 395 条全部 `code=0`，views 395 个 |
| 播放地址接口 | 395 条全部 `code=0`，streams 395 个；393 条 720P、2 条 480P |
| 账号名片 | `mid=19206492`，昵称「お布団巻き」，粉丝 4559，签名、头像均写入 `profile` |
| 数据统计 | 总计 395：直播回放 149（常规 79 / 长档 70）、投稿视频 100（翻唱 97 / 翻唱 MV 2 / 投稿 1）、歌切·二创 146（歌切 103 / 二创 39 / 合集 4）；分 P 1079 |
| Node 自动测试 | `node --test --test-isolation=none tests/*.test.js`：55 项全部通过 |
| 结构与数据体检 | `node scripts/validate.js`：14 项全部通过 |
| 本地预览 | 14 张新截图：首页、回放、筛选+复制提示、投稿、筛选+提示、歌切随机推荐、初始/推荐状态、粉丝约稿位、回放播放页、投稿播放页、分 P、播放失败兜底、关于、联系方式；真实外链图加载走查（149 / 100 / 146 张封面与 1 张头像等 complete，无失败） |
| 未验证 / 待本地确认 | 微信开发者工具中的实际编译、`<video>` 真机播放、外链图在真机的加载、运行期 `playurl` 刷新（含切到第 2 个分 P）、长档视频 3–13 小时的播放稳定性与流量、授权与分类人工复核 |

> 截图统一说明：为本地静态预览，播放页里的播放器外观是按页面布局预览的，**不是真机播放截图**；页面上也标有“本地预览 · 原生 video 由真机播放”。不能用截图宣称真机通过。

---

## 六、复现命令

```powershell
cd beiwowo-miniprogram

# 1) 重新抓取（会真实请求 B 站公开接口，需要网络；搜索+详情+播放地址全量约数分钟）
cd tools/bilibili-crawler
python -m pip install -r requirements.txt
python crawl.py

# 2) 离线根据已有快照重建 data.js / works.latest.json（不改快照）
python crawl.py --offline

# 3) 回项目根目录跑测试与体检
cd ../..
node --test --test-isolation=none tests/*.test.js
node scripts/validate.js
```

- 原始上游：`tools/bilibili-crawler/upstream/`、`UPSTREAM.md`、`LICENSE`。
- 关键词、UID、手动覆盖、排序：`tools/bilibili-crawler/works.json`。
- 接口与快照结构：`tools/bilibili-crawler/snapshots/` 与 README。

---

## 七、一句话总结

这版最重要的变化不是“作品从 6 条涨到 395 条”，而是把**真实采集（离线）→ 离线数据 → 小程序列表 → 原生站内播放**串成了一条可复现、可验证、边界写清楚的链路：AI 负责把链路写出来并跑证据，人负责决定范围、核实真伪、承认没做到的部分。

---

## 八、2026-12-26 补记：播放地址刷新改走轻代理

> 本节补记覆盖前文中「小程序直连 B 站 playurl 刷新」的旧写法；其余历史记录保持当时原样。

- **现象**：2026-12-26 晚上在微信开发者工具点开歌切 `BV1r4CEzUE2x`，页面显示「这条暂时没加载出来 / 播放地址接口返回为空」，且过了约两小时缓存直链全部过期。
- **定位**：`data.js` 的 395 条 `streamExpireAt` 均已过期（上一批地址在 2026-12-24 18:34 左右失效）。实测带 `Referer: https://servicewechat.com/...` 请求 B 站 playurl 返回 `403` HTML，不带 Referer 返回 `200` JSON；`wx.request` 不能自定义 Referer，但 403 仍进 success 回调，旧解析器拿到 HTML 字符串后报出误导性的「接口返回为空」。播放失败是 B 站 Referer 校验 + 解析器不识别非 JSON 共同导致，不是用户网络或稿件被删除。
- **临时恢复（已完成）**：只重抓 395 条现有作品的 playurl（未重跑自动发现），新地址有效期约两小时（2026-12-26 20:58–21:02 北京时间）。这只证明直链可用，不解决两小时后再过期。
- **修复方案**：保留原生 `<video>` 站内播放，增加一个很小的播放地址代理 `tools/playurl-proxy/`。`worker.mjs` 同时可跑在本机 Node（`local.mjs`）与 Cloudflare Worker；代理固定 B 站 Referer 与 `qn=64/fnval=0/platform=html5/high_quality=1`，校验唯一合法 `bvid/cid`，只转发 playurl 白名单字段，不接任意 URL、不转发 Cookie、不缓存。播放页的运行时刷新从直连 B 站改为请求 `PLAYURL_PROXY_BASE + /playurl`；若快照直链仍在有效期内，仍直接播放，不增加请求。
- **文件**：新增 `tools/playurl-proxy/worker.mjs`、`local.mjs`、`wrangler.toml`、`README.md`、`tests/proxy.test.js`、`utils/playurl-config.js`；修改 `utils/playurl.js`、`pages/player/index.js`、`tests/player.test.js`、`app.js` 注释与 `README.md`。
- **验证**：Node 自动测试 60 项全部通过，`node scripts/validate.js` 14 项全部通过；本机代理真实请求 `bvid=BV1S3SWzdEoM&cid=44717572636` 返回 `code=0`、quality 64，资源做 Range 请求返回 `206` 与 1024 字节，非法 bvid/cid 返回 400。随后在微信开发者工具（PC 模拟器）按 Ctrl+R 编译，打开回放 `BV1S3SWzdEoM` 的播放页并切到 P2：页面显示「720P · 刚刚经代理刷新」「约 21:07 到期」，`<video>` 正常播放到 `00:03`，截图见 `docs/screenshots/proxy-live-check.webp`。这是端到端模拟器验证，**不是真机**。
- **边界**：本机地址 `127.0.0.1:8787` 只适合电脑微信开发者工具；手机真机必须把代理部署到 HTTPS 并配置 request 合法域名，Cloudflare Worker 尚未部署、微信真机实际 video 播放待验收。代理是轻后端，不再是纯静态/零后端；不使用登录 Cookie、验证码绕过或代理池。

---

## 九、2026-12-26 再补记：最省钱的定时触发爬虫

> 本节记录定时增量更新的实现与实测；前文“打开小程序不会自动更新，需手动运行爬虫”是加入定时任务前的状态。

- **目标**：用户要求“最省钱的定时触发爬虫”，并询问是否还要额外花钱。选择不租服务器：本机用 Windows 任务计划零新增费用；另附 GitHub Actions 免费方案，公开仓库不需要服务器、数据库或 API 密钥。
- **增量入口**：新增 `tools/bilibili-crawler/scheduled_update.py`，复用 `crawl.py` 的 `build_session/discover/fetch_view_online/fetch_playurl/assemble_record/update_data_file/load_existing_index`。先慢速搜索，再拿搜索结果与 `snapshots/index.json` 求差集；**只处理新 BV**。新候选要“详情 + 播放地址”都成功才写入 `views/`、`streams/`，最后一次性写 `works.latest.json`、`index.json`、`data.js`；旧作品与旧快照不重抓、不删除、顺序不变，失败候选不留下半截快照，没有新作品或全部失败不改任何数据文件。旧直链过期由播放代理按需刷新，定时任务不负责重抓。
- **抗风控**：搜索页继承 `crawl.Request` 的 4 次退避重试，个别页最终失败只记日志并跳过，不把本轮已发现内容丢掉；取详情/播放地址失败的新候选跳过，下次再试。不会声称“每次都能成功更新”。
- **本机任务（已安装、已实测）**：`install-local-task.ps1` 注册 Windows 计划任务 `BeiwowoCrawlerScheduledUpdate`，每天 **04:30（电脑本地时间）**，错过后开机可用时补跑，只在用户登录 Windows 且联网时运行。使用 DSH 自带 Python + 已放在 `_vendor/` 的 `requests`，日志到 `tools/bilibili-crawler/logs/local-task.log`（不进 git、不进小程序包）。已在本机执行安装并用 `Start-ScheduledTask` 手动触发验收：2026-12-26 19:17:54 → 19:20:47，`LastTaskResult=0`，`NextRunTime=2026-12-27 04:30:00`。
- **真实增量结果**：55 页搜索中多次 412 重试，有若干页最终失败被跳过；仍得到相关 56（旧目录 395 条），新候选 12 条，12 条全部入库（11 条 720P、1 条 360P）。`index.json` 395 → **407** 条；`data.js` 统计变为 **407 条（直播回放 152 / 投稿视频 107 / 歌切二创 148；分 P 1096）**；`views/`、`streams/`、`works.latest.json` 均同步 407，旧 395 条快照未改。新增：BV1yXS7zeEEH、BV1ggSGzZEwo、BV1feSGz3EXw、BV1ogEV6mEbd、BV1SfEu6bEmm、BV1NDEH6WEjf、BV1XqGD6AEbk、BV1fsGD63E4M、BV1svXnBeEhE、BV1xdfiBoENi、BV1JC4y1t7Dw、BV1Cx411c76A。
- **GitHub Actions（已启用、已实测）**：创建公开仓库 <https://github.com/xiaoxuhub/beiwowo-miniprogram>，默认分支 `main`，初始发布提交 `e839cab05b78d8ca60be56b8d164d9147f3cb835`（父提交为 README 引导提交 `3acc7571d3c6cf6531c721a6931649747501cfcd`）。`.github/workflows/update-crawler.yml` 配 `cron: "30 20 * * *"`（UTC 20:30 = 北京时间 04:30）、`workflow_dispatch`、`contents: write`、Python 3.12、离线测试、上传日志 artifact、只在数据变化时 `git add` + commit + push。已通过 GitHub API 把仓库 workflow 默认权限设为 write。**云端验收**：2026-12-26 19:37:02 手动 dispatch，run [`51942129446`](https://github.com/xiaoxuhub/beiwowo-miniprogram/actions/runs/51942129446)，19:41:02 `completed/success`；8 个步骤均通过。云端实际搜索得到 55 条相关候选，旧目录 407 条，新候选 0 条，按设计没有写文件也没有产生提交（`git status --porcelain` 为空，步骤打印“没有新作品，不产生提交。”）；日志显示多次 HTTP 412 重试后有页被跳过，最终 exit=0。已下载并检查日志 artifact `crawler-log-1-1`（id 17909783927，保留 14 天）。**尚未等待自然 04:30 定时触发；自动 commit/push 的新增分支尚未在云端有真实新增时走到**（提交权限、步骤已配置）。公开仓库标准 runner 不额外收费（以 GitHub 当前政策为准）；私有仓库受免费分钟数限制；GitHub 是境外网络，runner 访问 B 站可能比本机更容易遇到 412，失败只保留旧数据。本地 `main` 因 github.com:443 不通仍停在初始提交 `0adb35d`，远端已由 API 发布；两者文件树一致，后续以远端为准。
- **费用结论**：Windows 每日计划任务、复用现有电脑 + 本机 Python + 公开接口，0 元新增服务费；GitHub Actions 用公开仓库的标准 runner，本次已启用并跑通，**不需要付费、无需填支付信息**（免费额度与政策以 GitHub 当前页面为准；若改私有仓库超额才可能产生费用，需主动开通）。不要为了这个功能租云服务器、买域名或买代理 IP；本次没有付费 API，也不会自动扣用户的钱。
- **验证**：Python 定时离线测试 5 项通过（临时目录 + 假抓取器：只增不减、失败不漏半截、全失败/无新增不写文件、只留新 BV、候选倒序）；Windows 计划任务真实端到端一次通过（见上）；数据更新后 Node 自动测试 **60 项全部通过**、`node scripts/validate.js` **14 项全部通过**。定时器验证方式为“已注册的任务立刻触发”，未等到自然 04:30；真实 412 下本轮部分搜索页失败但仍有增量，正好验证了降级保留。
- **同步修改**：README 的当前数量、质量分布、统计表、验证、FAQ 由 395/149/100/146/1079 更新为 407/152/107/148/1096；`data.js` 手写区 `site.updatedAt`、`about.source.body`（代理说明）、`updateLog` 日期/文案更新；`tests/data.test.js` 画质允许新增真实值 360P；`scripts/validate.js` 体检标题去掉硬编码数量；新增 `.gitignore`。另已在 README 和本节补记 GitHub Actions 已上线与 run 51942129446 的验收结果。RSS/域名/服务器/付费服务均未新增。
