/**
 * 最小覆盖子串
 * @param {string} s 主串
 * @param {string} t 目标串
 * @returns {string} 覆盖 t 所有字符的最小子串，不存在返回空字符串
 */
export function minWindow(s, t) {
  if (t.length === 0 || s.length < t.length)
    return ''
  const need = new Map()
  for (const char of t)
    need.set(char, (need.get(char) || 0) + 1)
  const window = new Map()
  let left = 0
  let valid = 0
  let start = 0
  let minLength = Infinity
  for (let right = 0; right < s.length; right++) {
    const rightChar = s[right]
    const windowRight = (window.get(rightChar) || 0) + 1
    window.set(rightChar, windowRight)
    if (need.get(rightChar) === windowRight)
      valid += 1
    while (valid === need.size) {
      if (right - left + 1 < minLength) {
        minLength = right - left + 1
        start = left
      }
      const leftChar = s[left]
      const windowLeft = (window.get(leftChar) || 0) - 1
      window.set(leftChar, windowLeft)
      const needLeft = need.get(leftChar)
      if (needLeft !== undefined && windowLeft < needLeft)
        valid -= 1
      left += 1
    }
  }
  return minLength === Infinity ? '' : s.slice(start, start + minLength)
}
