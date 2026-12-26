/**
 * 测试小工具：在 Node 里加载小程序页面 / 组件配置，并提供 wx API 的轻量替身。
 * 不依赖微信开发者工具，也不发起任何网络请求。
 */
const path = require('node:path');
const assert = require('node:assert/strict');

const MINI_ROOT = path.resolve(__dirname, '..');

function freshRequire(absPath) {
  const resolved = require.resolve(absPath);
  delete require.cache[resolved];
  const exported = require(resolved);
  delete require.cache[resolved];
  return exported;
}

/**
 * 加载 Page({...}) 或 Component({...}) 的配置对象
 * @param {string} absPath 文件绝对路径
 * @param {'page'|'component'} kind
 */
function loadDefinition(absPath, kind) {
  let captured = null;
  const globalName = kind === 'component' ? 'Component' : 'Page';
  const previous = global[globalName];

  global[globalName] = function (config) {
    captured = config;
  };

  try {
    freshRequire(absPath);
  } finally {
    if (previous === undefined) {
      delete global[globalName];
    } else {
      global[globalName] = previous;
    }
  }

  assert.ok(captured, `${path.basename(absPath)} 应调用 ${globalName}()`);
  return captured;
}

/**
 * 创建一个可在 Node 中直接调用方法的页面实例
 * @param {string} relPath 相对 beiwowo-miniprogram 的路径
 */
function createPage(relPath) {
  const config = loadDefinition(path.join(MINI_ROOT, relPath), 'page');
  const page = {};

  for (const [key, value] of Object.entries(config)) {
    if (typeof value === 'function') {
      page[key] = value.bind(page);
    } else {
      page[key] = value;
    }
  }

  // 深拷贝初始 data，避免多个测试互相污染
  page.data = JSON.parse(JSON.stringify(config.data || {}));
  page.setData = function (patch, callback) {
    Object.assign(this.data, patch);
    if (typeof callback === 'function') {
      callback();
    }
  };

  return page;
}

/**
 * 创建一个组件实例（只合并 data 与 methods；properties 由测试手动赋当前值）
 * @param {string} relPath
 */
function createComponent(relPath) {
  const config = loadDefinition(path.join(MINI_ROOT, relPath), 'component');
  const instance = {
    data: JSON.parse(JSON.stringify(config.data || {})),
    properties: config.properties || {}
  };

  for (const [key, method] of Object.entries(config.methods || {})) {
    instance[key] = method.bind(instance);
  }

  return { instance, config };
}

function tapEvent(dataset) {
  return { currentTarget: { dataset: dataset || {} } };
}

/**
 * wx API 替身：记录调用并立即触发 success 回调
 */
function createWxStub() {
  const calls = { clipboard: [], toasts: [], relaunch: [], navigate: [], preview: [], requests: [] };
  const wx = {
    setClipboardData(options) {
      calls.clipboard.push(options.data);
      if (typeof options.success === 'function') {
        options.success();
      }
    },
    showToast(options) {
      calls.toasts.push(options.title);
    },
    reLaunch(options) {
      calls.relaunch.push(options.url);
      if (typeof options.success === 'function') {
        options.success();
      }
    },
    navigateTo(options) {
      calls.navigate.push(options.url);
      if (typeof options.success === 'function') {
        options.success();
      }
    },
    // 播放页会用它刷新临时地址；测试里通过 wx._onRequest 决定何时 success / fail。
    request(options) {
      calls.requests.push(options);
      if (typeof wx._onRequest === 'function') {
        wx._onRequest(options);
      }
    },
    previewImage(options) {
      calls.preview.push(options);
    }
  };
  return { wx, calls };
}

/**
 * 在带 wx 替身的环境中运行测试逻辑，结束后恢复全局
 * @param {(calls: object, wx: object) => any} fn
 */
async function withWx(fn) {
  const previous = global.wx;
  const { wx, calls } = createWxStub();
  global.wx = wx;
  try {
    return await fn(calls, wx);
  } finally {
    if (previous === undefined) {
      delete global.wx;
    } else {
      global.wx = previous;
    }
  }
}

module.exports = {
  MINI_ROOT,
  loadDefinition,
  createPage,
  createComponent,
  tapEvent,
  createWxStub,
  withWx
};
