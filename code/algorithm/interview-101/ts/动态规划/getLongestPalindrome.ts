/**
 * 从中心向两侧扩展，返回回文长度
 * @param s 字符串
 * @param left 左指针
 * @param right 右指针
 * @returns 回文长度
 */
function expand(s: string, left: number, right: number): number {
  while (left >= 0 && right < s.length && s[left] === s[right]) {
    left -= 1
    right += 1
  }
  return right - left - 1
}

/**
 * 最长回文子串的长度
 * @param s 字符串
 * @returns 最长回文子串的长度
 */
export function getLongestPalindrome(s: string): number {
  let maxLength = 0
  for (let i = 0; i < s.length; i++) {
    maxLength = Math.max(maxLength, expand(s, i, i), expand(s, i, i + 1))
  }
  return maxLength
}
