/**
 * 编辑距离(一)
 * @param {string} str1 字符串一
 * @param {string} str2 字符串二
 * @returns {number} 把 str1 变成 str2 的最少操作次数
 */
export function editDistance(str1, str2) {
  const m = str1.length
  const n = str2.length
  const dp = Array.from({ length: m + 1 }, () => Array.from({ length: n + 1 }, () => 0))
  for (let i = 0; i <= m; i++)
    dp[i][0] = i
  for (let j = 0; j <= n; j++)
    dp[0][j] = j
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (str1[i - 1] === str2[j - 1])
        dp[i][j] = dp[i - 1][j - 1]
      else
        dp[i][j] = Math.min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1]) + 1
    }
  }
  return dp[m][n]
}
