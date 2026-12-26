/**
 * 被窝卷的小窝 · 小程序入口
 * ------------------------------------------------------------
 * 本项目是粉丝展示小程序：不需要登录、云开发或数据库；也没有业务后端。
 * 真实资料、作品与关于信息都在 data.js 中，页面直接从本地 require 读取；
 * 播放地址过期或切到其他分 P 时，才会向 tools/playurl-proxy 提供的小代理取一次临时 MP4 直链；
 * 小代理只转发 B 站公开的播放地址接口（本机 Node 或 Cloudflare Worker）。
 * 需要更新真实作品时，在电脑上运行 tools/bilibili-crawler/crawl.py 后重新上传。
 */
App({
  /**
   * 小程序启动时执行一次
   * 启动时不发网络请求，也不收集任何用户数据。
   */
  onLaunch() {
    this.globalData.siteName = '被窝卷的小窝';
    this.globalData.version = '1.2.0';
  },

  globalData: {
    siteName: '被窝卷的小窝',
    version: '1.2.0'
  }
});
