/**
 * 歌切 / 二创：卡片网格 + 随机推荐一条 + 粉丝约稿展示位
 * 关键交互：
 * 1. 随机推荐：utils/random.js 保证不会连续重复上一条；首次进入不自动抽取，把选择权留给访客。
 * 2. 站内播放：点推荐卡、封面或「站内播放」都进入 pages/player，直接在小窝里听歌切。
 * 3. 复制链接：只复制 B 站原视频链接到剪贴板，方便去 B 站点赞、收藏。
 * 4. 歌切封面：data.js 里的 cover 为 B 站外链图片；无 cover 时退回纯色块。
 * 5. 粉丝约稿位：默认纯色块；在 data.js 的 fanarts[].image 填入公开图片外链或本地路径后显示，点击可预览。
 */
const data = require('../../data.js');
const { pickRandom } = require('../../utils/random.js');
const { copyBilibiliLink } = require('../../utils/links.js');
const { buildPlayerUrl } = require('../../utils/works.js');

// 给歌切 / 二创补上序号，用于封面角标和随机推荐卡
const creations = data.creations.map(function (item, index) {
  const serial = index + 1;
  return Object.assign({}, item, {
    no: serial < 10 ? '0' + serial : String(serial)
  });
});

Page({
  data: {
    site: data.site,
    creations: creations,
    fanarts: data.fanarts,
    fanartCount: data.fanarts.length,
    // null 表示还没抽过；点击「随机推荐一条」后才出现推荐内容
    randomPick: null
  },

  /**
   * 随机推荐一条歌切 / 二创
   * 把上一条的 id 传给 pickRandom，候选列表会自动排除它，避免连续重复。
   */
  handleRandom() {
    const lastId = this.data.randomPick ? this.data.randomPick.id : '';
    const picked = pickRandom(this.data.creations, lastId);

    if (!picked) {
      wx.showToast({
        title: '还没有歌切或二创，先去 data.js 添一条吧',
        icon: 'none'
      });
      return;
    }

    this.setData({ randomPick: picked });
  },

  /**
   * 复制一条歌切 / 二创的 B 站原视频链接
   */
  handleCopyLink(event) {
    const dataset = event.currentTarget.dataset || {};
    copyBilibiliLink(dataset.url);
  },

  /**
   * 进入站内播放页：随机推荐卡、封面和「站内播放」按钮共用
   */
  handlePlay(event) {
    const dataset = event.currentTarget.dataset || {};
    const id = String(dataset.id || '');
    if (!id) {
      return;
    }
    wx.navigateTo({
      url: buildPlayerUrl({ id: id }, 'creations')
    });
  },

  /**
   * 点击粉丝约稿位：
   * - 尚未配置图片：给出「待补充」轻提示；
   * - 已配置图片：调用 wx.previewImage 预览所有已点亮的约稿图。
   */
  handleFanartTap(event) {
    const dataset = event.currentTarget.dataset || {};
    const index = Number(dataset.index);
    const current = this.data.fanarts[index];

    if (!current) {
      return;
    }

    if (!current.image) {
      wx.showToast({
        title: '约稿位待补充：在 data.js 填写图片外链即可点亮',
        icon: 'none'
      });
      return;
    }

    const urls = this.data.fanarts
      .filter(function (item) {
        return !!item.image;
      })
      .map(function (item) {
        return item.image;
      });

    wx.previewImage({
      current: current.image,
      urls: urls
    });
  }
});
