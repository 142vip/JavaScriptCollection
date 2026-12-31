/**
 * 第一个只出现一次的字符
 * 思路：先遍历一遍字符串统计每个字符出现的次数，再从头找到第一个计数为 1 的位置
 * 时间复杂度 O(n)，空间复杂度 O(1)（字符集固定）
 */

/**
 * 找到第一个只出现一次的字符的位置
 * @param {string} str 原字符串
 * @returns {number} 字符下标，不存在时返回 -1
 */
function firstNotRepeatingChar(str) {
  const counts = new Map()
  for (const ch of str) {
    counts.set(ch, (counts.get(ch) || 0) + 1)
  }

  for (let i = 0; i < str.length; i++) {
    if (counts.get(str[i]) === 1)
      return i
  }
  return -1
}

console.log(`第一个只出现一次的字符位置：${firstNotRepeatingChar('google')}`)
