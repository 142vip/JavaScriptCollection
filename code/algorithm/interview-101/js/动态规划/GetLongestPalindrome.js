/**
 * 最长回文子串的长度
 * 思路：枚举每个字符与字符间隙作为回文中心向两侧扩展，记录最长回文长度
 * 时间复杂度 O(n^2)，空间复杂度 O(1)
 */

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
function getLongestPalindrome(s) {
  let maxLength = 0
  for (let i = 0; i < s.length; i++) {
    maxLength = Math.max(maxLength, expand(s, i, i), expand(s, i, i + 1))
  }
  return maxLength
}

console.log(`字符串 babad 的最长回文子串长度：${getLongestPalindrome('babad')}`)
