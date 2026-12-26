# 播放地址代理（被窝卷的小窝）

## 它是什么

一个只有 `GET /playurl?bvid=BV...&cid=...` 的无状态小接口。它用 B 站官方站点的
`Referer: https://www.bilibili.com/` 请求 B 站公开的 `playurl` 接口，把返回的
匿名 MP4 临时地址交给小程序。

**为什么要它**：微信 `wx.request` 的 Referer 固定是 `servicewechat.com`，不能修改；
B 站对 playurl 返回 403 HTML。这个问题不能在小程序前端绕过，需要这层小代理。
它不是数据库、不是账号系统，也不保存或代理视频文件。

## 本机运行（开发者工具演示）

在 `beiwowo-miniprogram` 目录执行：

```bash
node tools/playurl-proxy/local.mjs
```

默认监听 `http://127.0.0.1:8787`，保持终端开着。`utils/playurl-config.js` 默认已
指向这里；`project.config.json` 的 `urlCheck: false` 允许开发工具访问本机 HTTP。

> 只适用于同一台电脑上的微信开发者工具；手机/真机访问不到电脑的 127.0.0.1。

## 部署成 Cloudflare Worker（免费额度，供真机/上线）

需要你自己的 Cloudflare 账号（免费计划即可，无需服务器、数据库或信用卡）。
命令行部署需要 Node.js LTS 自带的 npm/npx（如果提示 `npx` 不是命令，先安装 Node.js LTS，或直接在 Cloudflare 控制台的 Workers & Pages 新建 Worker、粘贴 `worker.mjs` 的内容部署）。
在 `beiwowo-miniprogram/tools/playurl-proxy` 目录执行：

```bash
npx wrangler login
npx wrangler deploy
```

部署成功后终端会给出 `https://beiwowo-playurl-proxy.<你的子域>.workers.dev`。
把 `utils/playurl-config.js` 的 `PLAYURL_PROXY_BASE` 改成这个 HTTPS 根地址（末尾
不带 `/`），重新编译；真机/发布前还需按微信公众平台要求把该域名加入小程序后台的
**request 合法域名**（是否接受 `workers.dev`、以及国内访问稳定性，以微信和实际
网络为准；长期使用建议绑定自己备案的域名，或把这个 worker 逻辑放到自己的 HTTPS
云函数/服务器）。

改完可以用健康检查确认部署：浏览器打开 `<代理根地址>/health`，应看到
`{"ok":true,"service":"beiwowo-playurl-proxy"}`。

## 接口与安全边界

- 只允许 `GET /playurl`、`GET /health`、`OPTIONS`；其余 404/405。
- `bvid` 必须匹配 `^BV[0-9a-zA-Z]{10}$`，`cid` 必须是 1–20 位数字。
- 不接收任何自由 URL、Cookie、Authorization；上游查询参数固定为
  `qn=64&fnval=0&platform=html5&high_quality=1`。
- 只返回 `code / message / data.quality / data.durl[]` 的白名单字段。
- 不存数据，响应 `cache-control: no-store`；直链仍是约 2 小时过期的 B 站地址。
- 接口没有密钥（小程序里的任何密钥都不可保密）。地址被滥用最多消耗 Worker 免费
  额度，可另行在 Cloudflare 增加限流规则。

## 测试

在 `beiwowo-miniprogram` 目录执行：

```bash
node --test --test-isolation=none tests/proxy.test.js
```

测试全部用替身 fetch，不联网。
