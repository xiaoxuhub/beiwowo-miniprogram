/**
 * 工具函数测试：日期、随机推荐、链接复制提示。
 */
const test = require('node:test');
const assert = require('node:assert/strict');
const { parseDateParts, decorateReplays } = require('../utils/date.js');
const { pickRandom } = require('../utils/random.js');
const { isPlaceholderText, getCopyToast, copyText, copyBilibiliLink } = require('../utils/links.js');
const { withWx } = require('./helpers.js');

// ---------------- 日期 ----------------
test('日期：把 YYYY-MM-DD 转成月.日与星期', () => {
  assert.deepEqual(parseDateParts('2026-11-28'), {
    year: '2026',
    monthDay: '11.28',
    weekday: '周六',
    timestamp: new Date(2026, 10, 28).getTime()
  });
  assert.equal(parseDateParts('2026-12-20').weekday, '周日');
  assert.equal(parseDateParts('2026-01-05').monthDay, '01.05');
});

test('日期：非法输入不会让页面崩溃', () => {
  assert.equal(parseDateParts('2026-02-30').weekday, '待定');
  assert.equal(parseDateParts('').monthDay, '--.--');
  assert.equal(parseDateParts('not-a-date').weekday, '待定');
  assert.equal(parseDateParts(undefined).monthDay, '--.--');
});

test('日期：decorateReplays 返回新数组且不修改原数据', () => {
  const source = [{ id: 'r1', date: '2026-11-28' }];
  const result = decorateReplays(source);
  assert.notEqual(result, source);
  assert.equal(source[0].monthDay, undefined);
  assert.equal(result[0].monthDay, '11.28');
  assert.equal(result[0].weekday, '周六');
  assert.deepEqual(decorateReplays(null), []);
});

// ---------------- 随机推荐 ----------------
test('随机：空列表返回 null，单元素返回该元素', () => {
  assert.equal(pickRandom([], '', () => 0.5), null);
  assert.equal(pickRandom(null, '', () => 0.5), null);
  assert.deepEqual(pickRandom([{ id: 'only' }], 'only', () => 0.9), { id: 'only' });
});

test('随机：避开上一条，且边界值不会越界', () => {
  const list = [{ id: 'a' }, { id: 'b' }, { id: 'c' }];
  // 排除 a 后候选为 [b, c]，0 取第一个 b
  assert.equal(pickRandom(list, 'a', () => 0).id, 'b');
  // 0.999 取最后一个 c
  assert.equal(pickRandom(list, 'a', () => 0.999).id, 'c');
  // 越界 / 非法随机值应被夹取，不返回 undefined
  assert.equal(pickRandom(list, 'a', () => 1).id, 'c');
  assert.equal(pickRandom(list, 'a', () => -5).id, 'b');
  assert.equal(pickRandom(list, 'a', () => NaN).id, 'b');
  // 没有 lastId 时使用完整候选
  assert.equal(pickRandom(list, '', () => 0).id, 'a');
  assert.equal(pickRandom(list, '', () => 0.999).id, 'c');
});

test('随机：多次抽取不会连续重复，且结果始终来自原列表', () => {
  const list = [{ id: 'a' }, { id: 'b' }, { id: 'c' }, { id: 'd' }];
  let previous = null;
  for (let i = 0; i < 200; i++) {
    const picked = pickRandom(list, previous ? previous.id : '');
    assert.ok(list.includes(picked));
    if (previous) {
      assert.notEqual(picked.id, previous.id, '不应连续重复同一条');
    }
    previous = picked;
  }
});

// ---------------- 链接与提示 ----------------
test('占位识别：覆盖示例 URL、邮箱与真实链接', () => {
  assert.equal(isPlaceholderText('https://space.bilibili.com/请替换为布团卷的UID'), true);
  assert.equal(isPlaceholderText('https://www.bilibili.com/video/待补充'), true);
  assert.equal(isPlaceholderText('weiwowo@example.com'), true);
  assert.equal(isPlaceholderText(''), true);
  assert.equal(isPlaceholderText(null), true);
  assert.equal(isPlaceholderText('https://space.bilibili.com/123456'), false);
  assert.equal(isPlaceholderText('https://www.bilibili.com/video/BV1xx411c7mD'), false);
});

test('复制提示：占位内容提醒替换，真实内容给普通成功提示', () => {
  assert.equal(getCopyToast('weiwowo@example.com', { placeholderText: '记得替换邮箱' }), '记得替换邮箱');
  assert.equal(
    getCopyToast('https://www.bilibili.com/video/BV1xx411c7mD', { successText: '链接已复制' }),
    '链接已复制'
  );
  assert.equal(getCopyToast('', { emptyText: '暂无内容' }), '暂无内容');
});

test('复制链接：调用 wx.setClipboardData 并提示占位链接', async () => {
  await withWx(async (calls) => {
    copyBilibiliLink('https://www.bilibili.com/video/请替换为回放BV号');
    assert.equal(calls.clipboard.length, 1);
    assert.ok(calls.clipboard[0].includes('请替换'));
    assert.equal(calls.toasts.at(-1), '已复制占位链接，记得替换');
  });
});

test('复制链接：替换成真实链接后给出正式成功提示', async () => {
  await withWx(async (calls) => {
    copyBilibiliLink('https://www.bilibili.com/video/BV1xx411c7mD');
    assert.equal(calls.clipboard[0], 'https://www.bilibili.com/video/BV1xx411c7mD');
    assert.equal(calls.toasts.at(-1), '链接已复制，去 B 站看看吧');
  });
});

test('复制文字：空内容只提示不写剪贴板', async () => {
  await withWx(async (calls) => {
    copyText('', { emptyText: '暂时没有内容' });
    assert.equal(calls.clipboard.length, 0);
    assert.equal(calls.toasts.at(-1), '暂时没有内容');
  });
});
