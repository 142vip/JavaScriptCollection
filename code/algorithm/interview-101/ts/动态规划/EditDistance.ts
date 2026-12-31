/**
 * 编辑距离(一)
 * 思路：dp[i][j] 表示 str1 前 i 个字符变到 str2 前 j 个字符的最少操作数，字符相同时继承左上角，否则取增删改三种操作的最小值加一
 * 时间复杂度 O(m * n)，空间复杂度 O(m * n)
 */

/**
 * 编辑距离(一)
 */
function editDistance(str1: string, str2: string): number {
  const m: number = str1.length
  const n: number = str2.length
  const dp: number[][] = Array.from({ length: m + 1 }, (): number[] => Array.from({ length: n + 1 }, (): number => 0))
  for (let i: number = 0; i <= m; i++)
    dp[i][0] = i
  for (let j: number = 0; j <= n; j++)
    dp[0][j] = j
  for (let i: number = 1; i <= m; i++) {
    for (let j: number = 1; j <= n; j++) {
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
