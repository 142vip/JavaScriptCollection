/**
 * 不同路径的数目(一)
 * @param m 行数
 * @param n 列数
 * @returns 从左上角到右下角的不同路径数
 */
export function uniquePaths(m: number, n: number): number {
  const dp = Array.from({ length: n }, () => 1)
  for (let i = 1; i < m; i++) {
    for (let j = 1; j < n; j++)
      dp[j] += dp[j - 1]
  }
  return dp[n - 1]
}
