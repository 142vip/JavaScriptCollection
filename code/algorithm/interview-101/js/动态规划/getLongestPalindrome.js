/**
 * 从中心向两侧扩展，返回回文长度
 * @param {string} s 字符串
 * @param {number} left 左指针
 * @param {number} right 右指针
 * @returns {number} 回文长度
 */
function expand(s, left, right) {
  while (left >= 0 && right < s.length && s[left] === s[right]) {
    left -= 1
    right += 1
  }
  return right - left - 1
}

/**
 * 最长回文子串的长度
 * @param {string} s 字符串
 * @returns {number} 最长回文子串的长度
 */
export function getLongestPalindrome(s) {
  let maxLength = 0
  for (let i = 0; i < s.length; i++) {
    maxLength = Math.max(maxLength, expand(s, i, i), expand(s, i, i + 1))
  }
  return maxLength
}
