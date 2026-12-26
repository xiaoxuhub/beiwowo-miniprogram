/**
 * 自定义底部导航 warm-tabbar
 * ------------------------------------------------------------
 * 为什么自己写？
 * 本站最终有 5 个页面，刚好在原生 tabBar 的 5 项上限内。
 * 但仍采用固定底部的自定义组件：一是保持暖色胶囊与单字印章图标的统一视觉，
 * 二是不用额外准备 5 组 PNG 图标；代价是切页要自己用 reLaunch 处理。
 * 入口：首页 / 回放 / 投稿 / 歌切 / 关于（入坑指南已按需求移除）。
 *
 * 切换方式：wx.reLaunch，重新打开目标页面并关闭其他页面，
 * 这样不会让页面栈越叠越深，切回某个栏目时也会回到顶部。
 */
const TAB_ITEMS = [
  { key: 'home', label: '首页', glyph: '窝', url: '/pages/home/index' },
  { key: 'replays', label: '回放', glyph: '播', url: '/pages/replays/index' },
  { key: 'videos', label: '投稿', glyph: '稿', url: '/pages/videos/index' },
  { key: 'creations', label: '歌切', glyph: '创', url: '/pages/creations/index' },
  { key: 'about', label: '关于', glyph: '站', url: '/pages/about/index' }
];

Component({
  properties: {
    /** 当前页面标识：home / replays / videos / creations / about */
    current: {
      type: String,
      value: 'home'
    }
  },

  data: {
    items: TAB_ITEMS
  },

  methods: {
    /**
     * 点击底部入口时切换页面
     * @param {object} event 含 data-key 与 data-url 的点击事件
     */
    handleTap(event) {
      const dataset = event.currentTarget.dataset || {};
      const key = dataset.key;
      const url = dataset.url;

      // 已经在该页面时不做无意义的重启
      if (!url || key === this.data.current) {
        return;
      }

      wx.reLaunch({ url: url });
    }
  }
});
