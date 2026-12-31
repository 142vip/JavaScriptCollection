/**
 * 矩阵的最小路径和
 * 思路：dp[i][j] 表示到达 (i, j) 的最小路径和，由上方和左方较小者加上当前格子的值转移得到
 * 时间复杂度 O(m * n)，空间复杂度 O(m * n)
 */

/**
 * 从左上角到右下角的最小路径和
 */
function minPathSum(matrix: number[][]): number {
  const rows: number = matrix.length
  const cols: number = matrix[0].length
  const dp: number[][] = Array.from({ length: rows }, (): number[] => Array.from({ length: cols }, (): number => 0))
  dp[0][0] = matrix[0][0]
  for (let i: number = 1; i < rows; i++)
    dp[i][0] = dp[i - 1][0] + matrix[i][0]
  for (let j: number = 1; j < cols; j++)
    dp[0][j] = dp[0][j - 1] + matrix[0][j]
  for (let i: number = 1; i < rows; i++) {
    for (let j: number = 1; j < cols; j++)
      dp[i][j] = Math.min(dp[i - 1][j], dp[i][j - 1]) + matrix[i][j]
  }
  return dp[rows - 1][cols - 1]
}

const matrix: number[][] = [[1, 3, 1], [1, 5, 1], [4, 2, 1]]
console.log(`矩阵的最小路径和：${minPathSum(matrix)}`)
