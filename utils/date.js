/**
 * 日期展示工具
 * ------------------------------------------------------------
 * data.js 里只需填写 YYYY-MM-DD，页面会自动得到「11.28 / 周六」这样的展示值。
 * 不引入第三方日期库，避免增加体积。
 */

const WEEKDAYS = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

function padTwo(number) {
  return number < 10 ? '0' + number : String(number);
}

/**
 * 把 YYYY-MM-DD 解析成页面要用的展示字段
 * @param {string} dateText 形如 2026-11-28 的日期
 * @returns {{year: string, monthDay: string, weekday: string, timestamp: number}}
 */
function parseDateParts(dateText) {
  const text = String(dateText == null ? '' : dateText).trim();
  const matched = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(text);

  if (!matched) {
    return { year: '', monthDay: '--.--', weekday: '待定', timestamp: 0 };
  }

  const year = Number(matched[1]);
  const month = Number(matched[2]);
  const day = Number(matched[3]);
  const date = new Date(year, month - 1, day);
  const isValid =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;

  if (!isValid) {
    return { year: '', monthDay: '--.--', weekday: '待定', timestamp: 0 };
  }

  return {
    year: matched[1],
    monthDay: padTwo(month) + '.' + padTwo(day),
    weekday: WEEKDAYS[date.getDay()],
    timestamp: date.getTime()
  };
}

/**
 * 给回放数组补充展示字段（不修改原数组）
 * @param {Array} replays data.js 中的回放列表
 * @returns {Array} 带 monthDay / weekday / year 的新数组
 */
function decorateReplays(replays) {
  const list = Array.isArray(replays) ? replays : [];
  return list.map(function (item) {
    const parts = parseDateParts(item.date);
    return Object.assign({}, item, {
      monthDay: parts.monthDay,
      weekday: parts.weekday,
      year: parts.year
    });
  });
}

module.exports = {
  parseDateParts,
  decorateReplays
};
