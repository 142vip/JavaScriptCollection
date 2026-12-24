/**
 * 矩阵最长递增路径
 * @param matrix 二维矩阵
 * @returns 最长递增路径的长度
 */
export function longestIncreasingPath(matrix: number[][]): number {
  if (matrix.length === 0 || matrix[0].length === 0)
    return 0
  const rows = matrix.length
  const cols = matrix[0].length
  const memo = Array.from({ length: rows }, () => Array.from({ length: cols }, () => 0))
  const directions: Array<[number, number]> = [[1, 0], [-1, 0], [0, 1], [0, -1]]

  function dfs(row: number, col: number): number {
    if (memo[row][col] !== 0)
      return memo[row][col]
    let max = 1
    for (const [dr, dc] of directions) {
      const nextRow = row + dr
      const nextCol = col + dc
      if (nextRow >= 0 && nextRow < rows && nextCol >= 0 && nextCol < cols && matrix[nextRow][nextCol] > matrix[row][col])
        max = Math.max(max, dfs(nextRow, nextCol) + 1)
    }
    memo[row][col] = max
    return max
  }

  let result = 0
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++)
      result = Math.max(result, dfs(row, col))
  }
  return result
}
