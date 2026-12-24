/**
 * 正则表达式匹配
 * @param {string} str 字符串
 * @param {string} pattern 正则表达式模式，支持 . 和 *
 * @returns {boolean} str 是否匹配 pattern
 */
export function regexMatch(str, pattern) {
  const m = str.length
  const n = pattern.length
  const dp = Array.from({ length: m + 1 }, () => Array.from({ length: n + 1 }, () => false))
  dp[0][0] = true
  for (let j = 1; j <= n; j++) {
    if (pattern[j - 1] === '*' && j >= 2)
      dp[0][j] = dp[0][j - 2]
  }
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      if (pattern[j - 1] === '*') {
        if (str[i - 1] === pattern[j - 2] || pattern[j - 2] === '.')
          dp[i][j] = dp[i - 1][j] || dp[i][j - 2]
        else
          dp[i][j] = dp[i][j - 2]
      }
      else if (pattern[j - 1] === '.' || pattern[j - 1] === str[i - 1]) {
        dp[i][j] = dp[i - 1][j - 1]
      }
    }
  }
  return dp[m][n]
}
