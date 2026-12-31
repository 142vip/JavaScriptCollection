/**
 * 不同路径的数目(一)
 * 思路：dp[j] 表示到达当前行第 j 列的不同路径数，第一行全部为 1，逐行累加左侧与上方的路径数
 * 时间复杂度 O(m * n)，空间复杂度 O(n)
 */

/**
 * 从左上角到右下角的不同路径数
 */
function uniquePaths(m: number, n: number): number {
  const dp: number[] = Array.from({ length: n }, (): number => 1)
  for (let i: number = 1; i < m; i++) {
    for (let j: number = 1; j < n; j++)
      dp[j] += dp[j - 1]
  }
  return dp[n - 1]
}

console.log(`3 行 7 列网格的不同路径数：${uniquePaths(3, 7)}`)
