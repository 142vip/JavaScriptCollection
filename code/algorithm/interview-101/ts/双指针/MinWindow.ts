/**
 * 最小覆盖子串
 * 思路：滑动窗口维护字符频次，右指针扩展直到窗口覆盖目标串所有字符，再收缩左指针不断更新最短子串
 * 时间复杂度 O(m + n)，空间复杂度 O(m + n)
 */

/**
 * 求覆盖目标串所有字符的最小子串
 */
function minWindow(s: string, t: string): string {
  if (t.length === 0 || s.length < t.length)
    return ''
  const need: Map<string, number> = new Map()
  for (const char of t)
    need.set(char, (need.get(char) || 0) + 1)
  const window: Map<string, number> = new Map()
  let left: number = 0
  let valid: number = 0
  let start: number = 0
  let minLength: number = Infinity
  for (let right: number = 0; right < s.length; right++) {
    const rightChar: string = s[right]
    const windowRight: number = (window.get(rightChar) || 0) + 1
    window.set(rightChar, windowRight)
    if (need.get(rightChar) === windowRight)
      valid += 1
    while (valid === need.size) {
      if (right - left + 1 < minLength) {
        minLength = right - left + 1
        start = left
      }
      const leftChar: string = s[left]
      const windowLeft: number = (window.get(leftChar) || 0) - 1
      window.set(leftChar, windowLeft)
      const needLeft: number | undefined = need.get(leftChar)
      if (needLeft !== undefined && windowLeft < needLeft)
        valid -= 1
      left += 1
    }
  }
  return minLength === Infinity ? '' : s.slice(start, start + minLength)
}

console.log(`字符串 ADOBECODEBANC 中覆盖 ABC 的最小子串：${minWindow('ADOBECODEBANC', 'ABC')}`)
