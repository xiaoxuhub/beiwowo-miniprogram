/**
 * 播放地址小代理测试：全部用替身 fetch，不联网、不需要 Cloudflare 账号。
 * worker.mjs 同时是 Cloudflare Worker 的入口，local.mjs 只是把它包在本机 HTTP 上。
 */
const test = require('node:test');
const assert = require('node:assert/strict');

let workerPromise = null;
function loadWorker() {
  if (!workerPromise) {
    workerPromise = import('../tools/playurl-proxy/worker.mjs');
  }
  return workerPromise;
}

const BV = 'BV1r4CEzUE2x';
const CID = '123456789';
const PROXY = 'https://playurl-proxy.example.com';

function proxyRequest(query, init) {
  return new Request(PROXY + '/playurl' + (query || ''), init || { method: 'GET' });
}

test('代理：只带 bvid/cid，固定匿名 720P 参数与 B 站 Referer，返回精简 JSON', async () => {
  const worker = await loadWorker();
  assert.equal(typeof worker.default.fetch, 'function', '应提供 Cloudflare Worker 的默认导出');
  let seenUrl = '';
  let seenInit = null;
  const fakeFetch = async (url, init) => {
    seenUrl = url;
    seenInit = init;
    return new Response(
      JSON.stringify({
        code: 0,
        message: '0',
        extra: '不应透传',
        data: {
          quality: 64,
          extra: '不应透传',
          durl: [
            {
              url: 'https://cdn.example.com/a.mp4?deadline=1800003600',
              backup_url: ['https://backup.example.com/a.mp4'],
              size: '123456',
              length: '60000',
              foo: '不应透传'
            }
          ]
        }
      }),
      { status: 200, headers: { 'content-type': 'application/json' } }
    );
  };
  const request = proxyRequest(
    '?bvid=' + BV + '&cid=' + CID + '&qn=80&url=https://evil.example/&redirect=https://evil.example/',
    { method: 'GET', headers: { Cookie: 'SESSDATA=secret', Authorization: 'Bearer x' } }
  );
  const response = await worker.handlePlayurlRequest(request, { fetchImpl: fakeFetch });

  assert.equal(response.status, 200);
  assert.equal(response.headers.get('content-type'), 'application/json; charset=utf-8');
  assert.equal(response.headers.get('cache-control'), 'no-store');
  const body = await response.json();
  assert.deepEqual(body, {
    code: 0,
    message: '0',
    data: {
      quality: 64,
      durl: [
        {
          url: 'https://cdn.example.com/a.mp4?deadline=1800003600',
          backup_url: 'https://backup.example.com/a.mp4',
          size: 123456,
          length: 60000
        }
      ]
    }
  });

  const upstream = new URL(seenUrl);
  assert.equal(upstream.origin + upstream.pathname, worker.UPSTREAM_PLAYURL_API);
  assert.equal(upstream.origin + upstream.pathname, 'https://api.bilibili.com/x/player/playurl');
  assert.equal(upstream.searchParams.get('bvid'), BV);
  assert.equal(upstream.searchParams.get('cid'), CID);
  assert.equal(upstream.searchParams.get('qn'), '64', '客户端传的 qn=80 必须被忽略');
  assert.equal(upstream.searchParams.get('fnval'), '0');
  assert.equal(upstream.searchParams.get('platform'), 'html5');
  assert.equal(upstream.searchParams.get('high_quality'), '1');
  assert.equal(upstream.searchParams.has('url'), false, '代理不能变成任意 URL 的转发器');
  assert.deepEqual([...upstream.searchParams.keys()].sort(), ['bvid', 'cid', 'fnval', 'high_quality', 'platform', 'qn']);

  assert.equal(seenInit.method, 'GET');
  assert.equal(seenInit.headers.Referer, 'https://www.bilibili.com/', '这是绕开 403 的关键');
  assert.match(seenInit.headers['User-Agent'], /^Mozilla\/5\.0 /);
  assert.equal(seenInit.headers.Cookie, undefined, '不得转发客户端的 Cookie');
  assert.equal(seenInit.headers.Authorization, undefined, '不得转发客户端的 Authorization');
  assert.ok(seenInit.signal, '上游请求应带超时用的 AbortSignal');
});

test('代理：非法 bvid/cid 返回 400，不请求 B 站', async () => {
  const worker = await loadWorker();
  let fetchCalls = 0;
  const fakeFetch = async () => {
    fetchCalls += 1;
    return new Response('{}', { status: 200 });
  };
  const cases = [
    '',
    '?bvid=' + BV,
    '?cid=' + CID,
    '?bvid=BV123&cid=' + CID,
    '?bvid=' + BV + '&cid=abc',
    '?bvid=' + BV + '&cid=1%20OR%201',
    '?bvid=' + BV + '&cid=' + CID + '&bvid=BV1xx411c7mD'
  ];
  for (const query of cases) {
    const response = await worker.handlePlayurlRequest(proxyRequest(query), { fetchImpl: fakeFetch });
    assert.equal(response.status, 400, query);
    const body = await response.json();
    assert.equal(body.code, -400);
    assert.match(body.message, /bvid|BV 号|分 P|不合法/);
  }
  assert.equal(fetchCalls, 0);
});

test('代理：只开放 /playurl 与 /health，只允许 GET；OPTIONS 返回 204', async () => {
  const worker = await loadWorker();
  const fakeFetch = async () => new Response('{"code":0,"data":{"durl":[]}}', { status: 200 });

  const health = await worker.handlePlayurlRequest(new Request(PROXY + '/health'), { fetchImpl: fakeFetch });
  assert.equal(health.status, 200);
  assert.deepEqual(await health.json(), { ok: true, service: 'beiwowo-playurl-proxy' });

  const missing = await worker.handlePlayurlRequest(new Request(PROXY + '/anything'), { fetchImpl: fakeFetch });
  assert.equal(missing.status, 404);
  assert.equal((await missing.json()).code, -404);

  const post = await worker.handlePlayurlRequest(proxyRequest('?bvid=' + BV + '&cid=' + CID, { method: 'POST' }), {
    fetchImpl: fakeFetch
  });
  assert.equal(post.status, 405);
  assert.equal((await post.json()).code, -405);

  const options = await worker.handlePlayurlRequest(proxyRequest('', { method: 'OPTIONS' }), { fetchImpl: fakeFetch });
  assert.equal(options.status, 204);
  assert.equal(options.headers.get('access-control-allow-methods'), 'GET, OPTIONS');
});

test('代理：上游 403、非 JSON 和非零业务码都给出可读 JSON 错误', async () => {
  const worker = await loadWorker();
  const request = proxyRequest('?bvid=' + BV + '&cid=' + CID);

  const blocked = await worker.handlePlayurlRequest(request, {
    fetchImpl: async () => new Response('<html>403 出错啦</html>', { status: 403 })
  });
  assert.equal(blocked.status, 502);
  assert.deepEqual(await blocked.json(), {
    code: -502,
    message: 'B 站播放地址接口暂时不可用（HTTP 403）'
  });

  const garbled = await worker.handlePlayurlRequest(request, {
    fetchImpl: async () => new Response('<html>not json</html>', { status: 200 })
  });
  assert.equal(garbled.status, 502);
  assert.match((await garbled.json()).message, /无法解析/);

  const logicalError = await worker.handlePlayurlRequest(request, {
    fetchImpl: async () =>
      new Response(JSON.stringify({ code: -404, message: '啥都木有', data: { durl: [{ url: 'https://secret.example' }] } }), {
        status: 200
      })
  });
  assert.equal(logicalError.status, 200);
  assert.deepEqual(await logicalError.json(), { code: -404, message: '啥都木有' });

  const empty = await worker.handlePlayurlRequest(request, {
    fetchImpl: async () => new Response(JSON.stringify({ code: 0, message: '0', data: { quality: 64, durl: [] } }), { status: 200 })
  });
  assert.deepEqual(await empty.json(), { code: 0, message: '0', data: { quality: 64, durl: [] } });
});

test('代理：连不上 B 站或超时都转成 502 JSON，不抛异常给小程序', async () => {
  const worker = await loadWorker();
  const request = proxyRequest('?bvid=' + BV + '&cid=' + CID);

  const networkDown = await worker.handlePlayurlRequest(request, {
    fetchImpl: async () => {
      throw new Error('socket hang up');
    }
  });
  assert.equal(networkDown.status, 502);
  assert.deepEqual(await networkDown.json(), { code: -502, message: '播放地址代理暂时连不上 B 站' });

  const slowFetch = async (url, init) =>
    new Promise((resolve, reject) => {
      init.signal.addEventListener('abort', () => {
        const error = new Error('aborted');
        error.name = 'AbortError';
        reject(error);
      });
    });
  const timeout = await worker.handlePlayurlRequest(request, { fetchImpl: slowFetch, timeoutMs: 5 });
  assert.equal(timeout.status, 502);
  assert.deepEqual(await timeout.json(), { code: -504, message: '播放地址代理请求 B 站超时' });
});
