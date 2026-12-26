/**
 * 本机播放地址代理：给电脑上的微信开发者工具演示用（不是真机/线上服务器）。
 * 用法（在 beiwowo-miniprogram 目录下）：
 *   node tools/playurl-proxy/local.mjs
 * 默认只监听 127.0.0.1:8787；可用环境变量 PORT 改端口，改完记得同步
 * utils/playurl-config.js。
 */
import http from 'node:http';
import { handlePlayurlRequest } from './worker.mjs';

const HOST = '127.0.0.1';
const PORT = Number(process.env.PORT) || 8787;
const ORIGIN = `http://${HOST}:${PORT}`;

const server = http.createServer(async (req, res) => {
  try {
    const request = new Request(new URL(req.url || '/', ORIGIN), {
      method: req.method || 'GET'
    });
    const response = await handlePlayurlRequest(request);
    const headers = {};
    for (const [key, value] of response.headers.entries()) {
      headers[key] = value;
    }
    const body = Buffer.from(await response.arrayBuffer());
    res.writeHead(response.status, headers);
    res.end(body);
  } catch (error) {
    res.writeHead(500, { 'content-type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ code: -500, message: '本机播放地址代理内部错误' }));
    console.error('[playurl-proxy] 内部错误：', error);
  }
});

server.listen(PORT, HOST, () => {
  console.log(`[playurl-proxy] 本机代理已启动：${ORIGIN}`);
  console.log(`[playurl-proxy] 健康检查：${ORIGIN}/health`);
  console.log(`[playurl-proxy] 用法：${ORIGIN}/playurl?bvid=BV...&cid=...`);
  console.log('[playurl-proxy] 保持这个窗口开着；按 Ctrl+C 停止。');
});

server.on('error', (error) => {
  console.error('[playurl-proxy] 启动失败：', error.message);
  process.exitCode = 1;
});
