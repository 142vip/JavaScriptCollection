/**
 * 不同路径的数目(一)
 * 思路：dp[j] 表示到达当前行第 j 列的不同路径数，第一行全部为 1，逐行累加左侧与上方的路径数
 * 时间复杂度 O(m * n)，空间复杂度 O(n)
 */

/**
 * 从左上角到右下角的不同路径数
 * @param {number} m 行数
 * @param {number} n 列数
 * @returns {number} 不同路径数
 */
function uniquePaths(m, n) {
  const dp = Array.from({ length: n }, () => 1)
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++)
      dp[j] += dp[j - 1]
  }
  return dp[n - 1]
}

console.log(`3 行 7 列网格的不同路径数：${uniquePaths(3, 7)}`)
