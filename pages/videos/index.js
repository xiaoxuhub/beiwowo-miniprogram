/**
 * 投稿视频：按类型筛选 + 视频卡片列表
 * 数据来自 data.js → videos（由 tools/bilibili-crawler 自动发现并抓取）。
 * 点封面或「站内播放」进入播放页；「复制链接」只复制 B 站原视频地址。
 */
const data = require('../../data.js');
const { decorateReplays } = require('../../utils/date.js');
const { copyBilibiliLink } = require('../../utils/links.js');
const { buildPlayerUrl } = require('../../utils/works.js');

const ALL_TYPE = data.videoTypes[0] || '全部';
// date.js 的装饰函数只做「日期 → 月日 / 星期 / 年份」，三类作品共用
const allVideos = decorateReplays(data.videos);

/**
 * 统计每个类型有多少条真实投稿
 * @returns {Array<{label: string, count: number}>}
 */
function buildFilters() {
  return data.videoTypes.map(function (label) {
    const count =
      label === ALL_TYPE
        ? allVideos.length
        : allVideos.filter(function (item) {
            return item.type === label;
          }).length;
    return { label: label, count: count };
  });
}

/**
 * 按类型取出要展示的投稿
 * @param {string} type 类型名；「全部」表示不过滤
 * @returns {Array}
 */
function filterByType(type) {
  if (!type || type === ALL_TYPE) {
    return allVideos;
  }
  return allVideos.filter(function (item) {
    return item.type === type;
  });
}

Page({
  data: {
    site: data.site,
    activeType: ALL_TYPE,
    filters: buildFilters(),
    filteredVideos: filterByType(ALL_TYPE),
    total: allVideos.length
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
      filteredVideos: filterByType(type)
    });
  },

  /**
   * 空状态里的「看全部投稿」按钮：恢复全部
   */
  handleResetFilter() {
    this.setData({
      activeType: ALL_TYPE,
      filteredVideos: filterByType(ALL_TYPE)
    });
  },

  /**
   * 复制选中投稿的 B 站真实链接
   */
  handleCopyLink(event) {
    const dataset = event.currentTarget.dataset || {};
    copyBilibiliLink(dataset.url);
  },

  /**
   * 进入站内播放页（带来源栏目，播放页底部导航会高亮「投稿」）
   */
  handlePlay(event) {
    const dataset = event.currentTarget.dataset || {};
    const id = String(dataset.id || '');
    if (!id) {
      return;
    }
    wx.navigateTo({
      url: buildPlayerUrl({ id: id }, 'videos')
    });
  }
});
