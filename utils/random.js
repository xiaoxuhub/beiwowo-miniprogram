/**
 * 随机推荐工具
 * ------------------------------------------------------------
 * 单独抽出来的原因：随机逻辑不依赖页面，便于用 Node 单元测试覆盖。
 * 规则：优先避开上一条；只有一条候选时返回它；不修改原数组。
 */

/**
 * 从列表中随机挑一条，尽量不与上一条重复
 * @param {Array} list 候选列表（元素需有唯一 id）
 * @param {string} [lastId] 上一条的 id
 * @param {Function} [random] 可注入的随机函数，默认 Math.random，方便测试
 * @returns {object|null} 选中的元素；空列表返回 null
 */
function pickRandom(list, lastId, random) {
  if (!Array.isArray(list) || list.length === 0) {
    return null;
  }

  const randomFn = typeof random === 'function' ? random : Math.random;
  let candidates = list;

  if (lastId && list.length > 1) {
    const withoutLast = list.filter(function (item) {
      return item && item.id !== lastId;
    });
    if (withoutLast.length > 0) {
      candidates = withoutLast;
    }
  }

  let seed = Number(randomFn());
  if (!Number.isFinite(seed)) {
    seed = 0;
  }
  // Math.random 的值为 [0, 1)，这里再夹一次，避免注入的测试值越界。
  seed = Math.min(0.999999999, Math.max(0, seed));

  return candidates[Math.floor(seed * candidates.length)];
}

module.exports = {
  pickRandom
};
