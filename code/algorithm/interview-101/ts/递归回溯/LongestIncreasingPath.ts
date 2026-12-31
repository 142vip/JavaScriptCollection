/**
 * 矩阵最长递增路径
 * 思路：DFS + 记忆化搜索，memo 缓存从每个格子出发的最长递增路径长度，只向值更大的相邻格子扩展
 * 时间复杂度 O(nm)，空间复杂度 O(nm)
 */

/**
 * 求矩阵中最长递增路径的长度
 * @param matrix 二维矩阵
 * @returns 最长递增路径的长度
 */
function longestIncreasingPath(matrix: number[][]): number {
  if (matrix.length === 0 || matrix[0].length === 0)
    return 0
  const rows: number = matrix.length
  const cols: number = matrix[0].length
  const memo: number[][] = Array.from({ length: rows }, (): number[] => Array.from({ length: cols }, (): number => 0))
  const directions: number[][] = [[1, 0], [-1, 0], [0, 1], [0, -1]]

  /**
   * 计算从 (row, col) 出发的最长递增路径长度
   * @param row 行下标
   * @param col 列下标
   * @returns 从当前格子出发的最长递增路径长度
   */
  function dfs(row: number, col: number): number {
    if (memo[row][col] !== 0)
      return memo[row][col]
    let max: number = 1
    for (const [dr, dc] of directions) {
      const nextRow: number = row + dr
      const nextCol: number = col + dc
      if (nextRow >= 0 && nextRow < rows && nextCol >= 0 && nextCol < cols && matrix[nextRow][nextCol] > matrix[row][col])
        max = Math.max(max, dfs(nextRow, nextCol) + 1)
    }
    memo[row][col] = max
    return max
  }

  let result: number = 0
  for (let row: number = 0; row < rows; row++) {
    for (let col: number = 0; col < cols; col++)
      result = Math.max(result, dfs(row, col))
  }
  return result
}

console.log(`矩阵 [[1, 2], [4, 3]] 的最长递增路径长度：${longestIncreasingPath([[1, 2], [4, 3]])}`)
console.log(`矩阵 [[1, 2, 3], [4, 5, 6], [7, 8, 9]] 的最长递增路径长度：${longestIncreasingPath([[1, 2, 3], [4, 5, 6], [7, 8, 9]])}`)
