/**
 * 矩阵的最小路径和
 * @param {number[][]} matrix 二维矩阵
 * @returns {number} 从左上角到右下角的最小路径和
 */
export function minPathSum(matrix) {
  const rows = matrix.length
  const cols = matrix[0].length
  const dp = Array.from({ length: rows }, () => Array.from({ length: cols }, () => 0))
  dp[0][0] = matrix[0][0]
  for (let i = 1; i < rows; i++)
    dp[i][0] = dp[i - 1][0] + matrix[i][0]
  for (let j = 1; j < cols; j++)
    dp[0][j] = dp[0][j - 1] + matrix[0][j]
  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++)
      dp[i][j] = Math.min(dp[i - 1][j], dp[i][j - 1]) + matrix[i][j]
  }
  return dp[rows - 1][cols - 1]
}
