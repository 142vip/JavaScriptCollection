/**
 * 编辑距离(一)
 * 思路：dp[i][j] 表示 str1 前 i 个字符变到 str2 前 j 个字符的最少操作数，字符相同时继承左上角，否则取增删改三种操作的最小值加一
 * 时间复杂度 O(m * n)，空间复杂度 O(m * n)
 */

/**
 * 编辑距离(一)
 * @param {string} str1 字符串一
 * @param {string} str2 字符串二
 * @returns {number} 把 str1 变成 str2 的最少操作次数
 */
function editDistance(str1, str2) {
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

console.log(`字符串 abc 与 abd 的编辑距离：${editDistance('abc', 'abd')}`)
console.log(`字符串 horse 与 ros 的编辑距离：${editDistance('horse', 'ros')}`)
