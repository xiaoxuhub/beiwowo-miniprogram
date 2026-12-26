/**
 * 首页：真实头像背景 + UP 主简介卡片 + 粉丝名 + B站/直播间真实链接 + 最新公告
 * 资料、头像与链接来自 data.js；图片由微信小程序按外链地址加载，
 * 本页不在运行时发起网络请求，也没有任何抓取或登录逻辑。
 */
const data = require('../../data.js');
const { copyBilibiliLink } = require('../../utils/links.js');

/**
 * 公告里的 {replays} / {videos} / {creations} / {total} 由 data.js 的 stats 自动填上，
 * 爬虫每次更新数量后不用再回来改公告文案。
 */
function buildAnnouncement() {
  const stats = data.stats || {};
  const raw = data.announcement || {};
  const content = String(raw.content || '').replace(/\{(\w+)\}/g, function (matched, key) {
    return stats[key] == null ? matched : String(stats[key]);
  });
  return Object.assign({}, raw, { content: content });
}

Page({
  data: {
    site: data.site,
    profile: data.profile,
    announcement: buildAnnouncement(),
    stats: data.stats
  },

  /**
   * 点击 B站主页 / 直播间按钮时，复制对应的真实链接。
   * 小程序内不直接跳转外部网页，复制后到浏览器或 B 站打开。
   */
  handleCopyLink(event) {
    const dataset = event.currentTarget.dataset || {};
    copyBilibiliLink(dataset.url);
  }
});
