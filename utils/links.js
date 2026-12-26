/**
 * 链接与复制提示工具
 * ------------------------------------------------------------
 * 约定：数据里出现「请替换」「待补充」「占位」或 example.com 时，
 * 视为尚未替换的示例内容，复制成功后会提醒站长记得替换。
 * 这样既不联网，也不会让访客误以为点到了真实 B 站链接。
 */

/**
 * 判断一段文字是否还是占位内容
 * @param {string} value 待检查的文字
 * @returns {boolean} true 表示仍是占位内容
 */
function isPlaceholderText(value) {
  const text = String(value == null ? '' : value);
  return !text || /请替换|待补充|占位|example\.com/i.test(text);
}

/**
 * 生成复制成功后的轻提示文字
 * @param {string} text 被复制的文字
 * @param {object} [options] 可自定义提示语
 * @returns {string} 轻提示文字
 */
function getCopyToast(text, options) {
  const opts = options || {};
  if (!text) {
    return opts.emptyText || '暂时没有可复制的内容';
  }
  if (isPlaceholderText(text)) {
    return opts.placeholderText || '已复制占位内容，记得替换';
  }
  return opts.successText || '已复制';
}

/**
 * 复制文字到剪贴板，并给出适合的提示
 * 说明：使用 wx.setClipboardData，不打开外链，不发起网络请求。
 * @param {string} text 要复制的文字
 * @param {object} [options] 提示语配置
 */
function copyText(text, options) {
  const opts = options || {};
  if (!text) {
    wx.showToast({
      title: opts.emptyText || '暂时没有可复制的内容',
      icon: 'none'
    });
    return;
  }

  const title = getCopyToast(text, opts);
  wx.setClipboardData({
    data: String(text),
    success() {
      wx.showToast({
        title: title,
        icon: 'none',
        duration: 1900
      });
    },
    fail() {
      wx.showToast({
        title: '复制失败，请长按文字手动复制',
        icon: 'none'
      });
    }
  });
}

/**
 * 复制 B 站 / 直播间链接的统一入口
 * @param {string} url data.js 中配置的链接
 */
function copyBilibiliLink(url) {
  copyText(url, {
    successText: '链接已复制，去 B 站看看吧',
    placeholderText: '已复制占位链接，记得替换',
    emptyText: '链接还在路上，请稍后再试'
  });
}

module.exports = {
  isPlaceholderText,
  getCopyToast,
  copyText,
  copyBilibiliLink
};
