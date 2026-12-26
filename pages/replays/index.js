/**
 * 直播回放：按类型筛选 + 回放卡片列表
 * 数据来自 data.js → replays（由 tools/bilibili-crawler 自动发现并抓取）。
 * 日期在页面加载时自动计算成「11.28 / 周六」。点封面或「站内播放」进入播放页；
 * 点「复制链接」只复制 B 站原视频地址，方便去 B 站互动。
 */
const data = require('../../data.js');
const { decorateReplays } = require('../../utils/date.js');
const { copyBilibiliLink } = require('../../utils/links.js');
const { buildPlayerUrl } = require('../../utils/works.js');

const ALL_TYPE = data.replayTypes[0] || '全部';
const allReplays = decorateReplays(data.replays);

/**
 * 统计每个类型有多少条真实回放
 * @returns {Array<{label: string, count: number}>}
 */
function buildFilters() {
  return data.replayTypes.map(function (label) {
    const count =
      label === ALL_TYPE
        ? allReplays.length
        : allReplays.filter(function (item) {
            return item.type === label;
          }).length;
    return { label: label, count: count };
  });
}

/**
 * 按类型取出要展示的回放
 * @param {string} type 类型名；「全部」表示不过滤
 * @returns {Array}
 */
function filterByType(type) {
  if (!type || type === ALL_TYPE) {
    return allReplays;
  }
  return allReplays.filter(function (item) {
    return item.type === type;
  });
}

Page({
  data: {
    site: data.site,
    activeType: ALL_TYPE,
    filters: buildFilters(),
    filteredReplays: filterByType(ALL_TYPE),
    total: allReplays.length
  },

  /**
   * 点击类型胶囊：切换筛选
   * @param {object} event data-type 为类型名
   */
  handleFilter(event) {
    const dataset = event.currentTarget.dataset || {};
    const type = dataset.type;

    if (!type || type === this.data.activeType) {
      return;
    }

    this.setData({
      activeType: type,
      filteredReplays: filterByType(type)
    });
  },

  /**
   * 空状态里的「看全部回放」按钮：恢复全部
   */
  handleResetFilter() {
    this.setData({
      activeType: ALL_TYPE,
      filteredReplays: filterByType(ALL_TYPE)
    });
  },

  /**
   * 复制选中回放的 B 站真实链接
   */
  handleCopyLink(event) {
    const dataset = event.currentTarget.dataset || {};
    copyBilibiliLink(dataset.url);
  },

  /**
   * 进入站内播放页（带来源栏目，播放页底部导航会高亮「回放」）
   */
  handlePlay(event) {
    const dataset = event.currentTarget.dataset || {};
    const id = String(dataset.id || '');
    if (!id) {
      return;
    }
    wx.navigateTo({
      url: buildPlayerUrl({ id: id }, 'replays')
    });
  }
});
