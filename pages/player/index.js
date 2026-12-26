/**
 * 站内播放页
 * ------------------------------------------------------------
 * 回放 / 投稿 / 歌切都从这里播放，不再只能复制链接跳去 B 站。
 *
 * 播放地址怎么来：
 * 1. 爬虫抓取时已把每个作品第 1 个分 P 的匿名 720P MP4 临时地址写进 data.js；
 *    打开页面若该地址还没过期（留 2 分钟余量），直接交给 <video> 播放，速度最快。
 * 2. 地址过期（通常是 2 小时）、切到第 2 个及之后的分 P，或者视频加载失败时，
 *    经 tools/playurl-proxy/ 的小代理，按 bvid + 当前分 P 的 cid 重新取一次直链。
 * 3. 仍然失败就显示可读的错误与两个出口：再试一次 / 复制当前分 P 的 B 站链接。
 *
 * 这里是整个小程序唯一会发起网络请求的页面，只请求 utils/playurl-config.js
 * 里配置的播放地址代理（它再带 B 站官方 Referer 去请求公开 playurl 接口），
 * 不带登录态、Cookie 或个人信息；代理与爬虫本体都在 tools/ 目录里，不打包。
 */
const { findWorkById, getWorkKind, buildPartLink } = require('../../utils/works.js');
const { copyBilibiliLink } = require('../../utils/links.js');
const {
  streamFromWork,
  isStreamUsable,
  buildPlayurlRequest,
  parsePlayurlPayload,
  formatExpireTime
} = require('../../utils/playurl.js');

const TAB_KEYS = ['home', 'replays', 'videos', 'creations', 'about'];

/**
 * 把作品的分 P 列表整理成页面用的结构；单 P 作品也补成一条
 * @param {object} work
 * @returns {Array<{page: number, cid: string, title: string, shortLabel: string, duration: number}>}
 */
function normalizeParts(work) {
  const raw =
    work && Array.isArray(work.parts) && work.parts.length
      ? work.parts
      : [{ page: 1, cid: (work && work.cid) || '', title: (work && work.title) || '', duration: 0 }];
  return raw.map(function (part, index) {
    const page = Number(part.page || index + 1);
    return {
      page: page,
      cid: String(part.cid || (work && work.cid) || ''),
      title: String(part.title || '第 ' + page + ' P'),
      shortLabel: 'P' + page,
      duration: Number(part.duration || 0)
    };
  });
}

/**
 * 把秒数格式化成 05:41 / 1:12:30，仅用于分 P 标题旁的小提示
 * @param {number} seconds
 * @returns {string}
 */
function formatPartDuration(seconds) {
  const total = Math.max(0, Math.floor(Number(seconds) || 0));
  if (!total) {
    return '';
  }
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const mm = (m < 10 ? '0' : '') + m;
  const ss = (s < 10 ? '0' : '') + s;
  return h > 0 ? h + ':' + mm + ':' + ss : mm + ':' + ss;
}

/**
 * 从 wx.request 的 fail 回调里提取一段用户看得懂的错误说明
 * @param {object} error
 * @returns {string}
 */
function describeRequestError(error) {
  const raw = String((error && (error.errMsg || error.message)) || '');
  if (/url not in domain list|domain/i.test(raw)) {
    return '当前环境没有放行播放地址代理。开发者工具可在「详情 → 本地设置」勾选「不校验合法域名」；真机发布前需在小程序后台配置 request 合法域名，并在 utils/playurl-config.js 填写已部署的 HTTPS 代理地址。';
  }
  if (/timeout|超时/i.test(raw)) {
    return '连接播放地址代理超时了，检查一下网络后再试一次。';
  }
  return '没有连上播放地址代理，检查网络后再试一次；也可以复制链接去 B 站看。';
}

Page({
  data: {
    work: null,
    notFound: false,
    fromTab: 'home',
    poster: '',
    parts: [],
    isMulti: false,
    totalParts: 1,
    currentPage: 1,
    currentPartTitle: '',
    currentPartDuration: '',
    videoUrl: '',
    showVideo: false,
    isLoading: true,
    loadError: '',
    streamMeta: null
  },

  onLoad(options) {
    // 每次请求递增的令牌：切换分 P 后，旧请求晚回来也不会覆盖新状态
    this._requestToken = 0;
    this._autoRetried = false;

    let id = '';
    try {
      id = options && options.id ? decodeURIComponent(options.id) : '';
    } catch (error) {
      id = '';
    }
    const work = findWorkById(id);
    if (!work) {
      this.setData({
        notFound: true,
        isLoading: false,
        loadError: '没有找到这条作品，可能链接不完整，回去重新点一次吧。'
      });
      return;
    }

    const parts = normalizeParts(work);
    const kind = getWorkKind(work);
    const fromTab = options && TAB_KEYS.indexOf(options.from) !== -1 ? options.from : kind;

    this.setData({
      work: work,
      fromTab: fromTab,
      poster: work.cover || '',
      parts: parts,
      isMulti: parts.length > 1,
      totalParts: parts.length
    });

    this.loadStream(1, { forceRefresh: false, autoRetry: false });
  },

  onUnload() {
    // 页面销毁后让还没回来的请求失效
    this._requestToken = (this._requestToken || 0) + 1;
  },

  /**
   * 加载某个分 P 的播放地址
   * @param {number} page 分 P 序号（从 1 开始）
   * @param {object} [options] forceRefresh=true 跳过快照；autoRetry=true 表示这次是加载失败后的自动重试
   */
  loadStream(page, options) {
    const opts = options || {};
    const work = this.data.work;
    const target = this.data.parts[page - 1];
    if (!work || !target) {
      return;
    }

    if (!opts.autoRetry) {
      this._autoRetried = false;
    }

    const token = (this._requestToken || 0) + 1;
    this._requestToken = token;

    this.setData({
      currentPage: page,
      currentPartTitle: target.title || work.title,
      currentPartDuration: formatPartDuration(target.duration),
      isLoading: true,
      loadError: '',
      showVideo: false,
      videoUrl: '',
      streamMeta: null
    });

    // 1) 先看爬虫写进 data.js 的缓存直链（只在第 1 个分 P 上）
    let cached = null;
    if (page === 1 && work.streamUrl) {
      cached = streamFromWork(work);
    } else if (target.streamUrl) {
      cached = streamFromWork(target);
    }
    if (!opts.forceRefresh && cached && isStreamUsable(cached)) {
      this.applyStream(cached, page, token);
      return;
    }

    // 2) 缓存过期 / 没有缓存 / 指定刷新：经小代理按 bvid + cid 取当前 MP4 直链
    let request;
    try {
      request = buildPlayurlRequest(work, target.cid);
    } catch (error) {
      this.failStream(error, token);
      return;
    }

    const that = this;
    wx.request({
      url: request.url,
      data: request.data,
      method: request.method,
      timeout: request.timeout,
      header: {
        'content-type': 'application/json'
      },
      success(res) {
        if (token !== that._requestToken) {
          return;
        }
        try {
          const stream = parsePlayurlPayload(res.data);
          that.applyStream(stream, page, token);
        } catch (error) {
          that.failStream(error, token);
        }
      },
      fail(error) {
        if (token !== that._requestToken) {
          return;
        }
        that.failStream({ message: describeRequestError(error) }, token);
      }
    });
  },

  /**
   * 把可用直链交给播放器
   * @param {object} stream playurl 工具产出的直链对象
   * @param {number} page
   * @param {number} token
   */
  applyStream(stream, page, token) {
    if (token !== this._requestToken) {
      return;
    }
    const expireText = formatExpireTime(stream.expireAt);
    const sourceLabel = stream.source === 'snapshot' ? '爬虫缓存直链' : '刚刚经代理刷新';
    this.setData({
      currentPage: page,
      videoUrl: stream.url,
      showVideo: true,
      isLoading: false,
      loadError: '',
      streamMeta: {
        qualityLabel: stream.qualityLabel || 'MP4',
        expireText: expireText,
        sourceLabel: sourceLabel,
        metaText: (stream.qualityLabel || 'MP4') + ' · ' + sourceLabel
      }
    });
  },

  /**
   * 展示加载失败状态
   * @param {object} error
   * @param {number} token
   */
  failStream(error, token) {
    if (token !== this._requestToken) {
      return;
    }
    this.setData({
      isLoading: false,
      showVideo: false,
      videoUrl: '',
      loadError: String((error && error.message) || '播放地址加载失败，请稍后再试。')
    });
  },

  /**
   * <video> 自己报错时：先自动刷新一次直链；同一次加载里再失败就停下来给用户出口，避免死循环
   */
  handleVideoError() {
    if (this.data.isLoading) {
      return;
    }
    if (!this._autoRetried) {
      this._autoRetried = true;
      this.loadStream(this.data.currentPage, { forceRefresh: true, autoRetry: true });
      return;
    }
    this.setData({
      showVideo: false,
      loadError: '视频没有成功加载，直链可能刚刚过期或当前网络访问不了 B 站 CDN。点「再试一次」刷新地址，或者复制链接去 B 站看。'
    });
  },

  /**
   * 错误卡片里的「再试一次」：强制经代理刷新当前分 P 的地址
   */
  handleRetry() {
    this.loadStream(this.data.currentPage, { forceRefresh: true, autoRetry: false });
  },

  /**
   * 手动刷新播放地址
   */
  handleRefreshStream() {
    if (this.data.isLoading) {
      return;
    }
    this.loadStream(this.data.currentPage, { forceRefresh: true, autoRetry: false });
  },

  /**
   * 切换分 P：每个分 P 都有独立 cid，需要重新解析地址
   */
  handleSwitchPart(event) {
    const dataset = event.currentTarget.dataset || {};
    const page = Number(dataset.page || 0);
    if (!page || page === this.data.currentPage || page < 1 || page > this.data.parts.length) {
      return;
    }
    this.loadStream(page, { forceRefresh: false, autoRetry: false });
  },

  /**
   * 复制「当前这一 P」的 B 站链接：多 P 时会带上 ?p=N
   */
  handleCopyLink() {
    const work = this.data.work;
    if (!work) {
      return;
    }
    copyBilibiliLink(buildPartLink(work, this.data.currentPage));
  }
});
