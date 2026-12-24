/**
 * 找到第一个只出现一次的字符的位置
 * @param str 原字符串
 * @returns 字符下标，不存在时返回 -1
 */
export function firstNotRepeatingChar(str: string): number {
  const counts: Map<string, number> = new Map()
  for (const ch of str) {
    counts.set(ch, (counts.get(ch) ?? 0) + 1)
  }

  for (let i = 0; i < str.length; i++) {
    if (counts.get(str[i]) === 1)
      return i
  }
  return -1
}
