/**
 * 播放地址代理地址（唯一的部署配置）
 * ------------------------------------------------------------
 * 小程序不能自己设置 Referer，直接请求 B 站 playurl 会被 403 拦截。
 * 所以播放地址改由 `tools/playurl-proxy/` 里的小代理去取：
 *
 *   - 开发者工具本地演示（默认）：先在项目根运行
 *       node tools/playurl-proxy/local.mjs
 *     然后让这个地址指向本机代理。只适用于电脑上的开发者工具，
 *     真机 / 手机预览访问不到电脑的 127.0.0.1。
 *
 *   - 真机 / 上线：把 tools/playurl-proxy 部署成 Cloudflare Worker
 *     （或自己的 HTTPS 服务）后，把下面的地址改成部署得到的 HTTPS 根地址，
 *     末尾不要带斜杠，例如 'https://beiwowo-playurl-proxy.xxx.workers.dev'。
 *     同时要在微信公众平台按提示配置 request 合法域名。
 */
const PLAYURL_PROXY_BASE = 'http://127.0.0.1:8787';

module.exports = {
  PLAYURL_PROXY_BASE
};
