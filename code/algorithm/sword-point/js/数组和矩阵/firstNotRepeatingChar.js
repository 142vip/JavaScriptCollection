/**
 * 找到第一个只出现一次的字符的位置
 * @param {string} str 原字符串
 * @returns {number} 字符下标，不存在时返回 -1
 */
export function firstNotRepeatingChar(str) {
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
