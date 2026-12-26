/**
 * 作品查找与分 P 链接工具
 * ------------------------------------------------------------
 * 回放、投稿视频、歌切与二创分别存放在 data.js 的 replays / videos / creations 中，
 * 但播放页统一用 id 查找。这里提供不依赖 wx.* 的纯函数，页面与测试共用。
 */
const data = require('../data.js');

/**
 * 返回三类作品合并后的数组
 * @returns {Array<object>}
 */
function getAllWorks() {
  return [].concat(data.replays || [], data.videos || [], data.creations || []);
}

/**
 * 根据作品 id 查找作品
 * @param {string} id 例如 replay-BV... / video-BV... / creation-BV...
 * @returns {object|null}
 */
function findWorkById(id) {
  const target = String(id || '');
  if (!target) {
    return null;
  }
  const all = getAllWorks();
  for (let i = 0; i < all.length; i += 1) {
    if (all[i].id === target) {
      return all[i];
    }
  }
  return null;
}

/**
 * 作品属于哪个底部栏目
 * @param {object|string} workOrId 作品对象或 id
 * @returns {'replays'|'videos'|'creations'}
 */
function getWorkKind(workOrId) {
  const id = typeof workOrId === 'string' ? workOrId : String((workOrId && workOrId.id) || '');
  if (id.indexOf('replay-') === 0) {
    return 'replays';
  }
  if (id.indexOf('video-') === 0) {
    return 'videos';
  }
  return 'creations';
}

/**
 * 生成某个分 P 的 B 站原视频链接：第一 P 不加 ?p=，后续分 P 追加 ?p=N
 * @param {object} work
 * @param {number} page 从 1 开始的分 P 序号
 * @returns {string}
 */
function buildPartLink(work, page) {
  const base = String((work && work.url) || '');
  const pageNumber = Number(page || 1);
  if (!base) {
    return '';
  }
  if (pageNumber <= 1) {
    return base;
  }
  return base + (base.indexOf('?') === -1 ? '?' : '&') + 'p=' + pageNumber;
}

/**
 * 给播放页生成统一的导航地址
 * @param {object} work
 * @param {string} [fromTab] 从哪个栏目点进来（replays / videos / creations）
 * @returns {string}
 */
function buildPlayerUrl(work, fromTab) {
  if (!work || !work.id) {
    return '/pages/home/index';
  }
  return '/pages/player/index?id=' + encodeURIComponent(work.id) + '&from=' + encodeURIComponent(fromTab || getWorkKind(work));
}

module.exports = {
  getAllWorks,
  findWorkById,
  getWorkKind,
  buildPartLink,
  buildPlayerUrl
};
