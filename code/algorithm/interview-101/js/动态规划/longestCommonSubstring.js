/**
 * 最长公共子串
 * @param {string} str1 字符串一
 * @param {string} str2 字符串二
 * @returns {string} 最长公共子串，不存在则返回 '-1'
 */
export function longestCommonSubstring(str1, str2) {
  const m = str1.length
  const n = str2.length
  const dp = Array.from({ length: m + 1 }, () => Array.from({ length: n + 1 }, () => 0))
  let maxLength = 0
  let endIndex = 0
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (str1[i - 1] === str2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1
        if (dp[i][j] > maxLength) {
          maxLength = dp[i][j]
          endIndex = i
        }
      }
    }
  }
  if (maxLength === 0)
    return '-1'
  return str1.slice(endIndex - maxLength, endIndex)
}
