/**
 * 正则表达式匹配
 * 思路：dp[i][j] 表示 str 前 i 个字符与 pattern 前 j 个字符是否匹配，遇到 '*' 时按前一个字符匹配或跳过两种方式转移
 * 时间复杂度 O(m * n)，空间复杂度 O(m * n)
 */

/**
 * 判断字符串是否匹配正则表达式
 * @param {string} str 字符串
 * @param {string} pattern 正则表达式模式，支持 . 和 *
 * @returns {boolean} str 是否匹配 pattern
 */
function regexMatch(str, pattern) {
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

console.log(`字符串 aaa 是否匹配 a*a：${regexMatch('aaa', 'a*a')}`)
console.log(`字符串 ab 是否匹配 a*c：${regexMatch('ab', 'a*c')}`)
