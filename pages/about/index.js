/**
 * 关于本站：非官方声明 + 数据来源与边界 + 站长联系方式（邮箱仍为待替换示例）
 * 本页只展示声明和复制邮箱，不收集任何访客信息。
 */
const data = require('../../data.js');
const { copyText, isPlaceholderText } = require('../../utils/links.js');

Page({
  data: {
    site: data.site,
    about: data.about,
    // 自动判断邮箱是否仍是占位内容，用于页面上的小提醒
    emailIsPlaceholder: isPlaceholderText(data.about.contact.email)
  },

  /**
   * 复制站长邮箱；示例邮箱会提示「记得替换」
   */
  handleCopyEmail() {
    const contact = data.about.contact;
    copyText(contact.email, {
      successText: '邮箱已复制，欢迎来信',
      placeholderText: '已复制示例邮箱，记得替换',
      emptyText: '站长邮箱还在路上，请稍后再来'
    });
  }
});
