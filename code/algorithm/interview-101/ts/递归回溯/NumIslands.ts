/**
 * 岛屿数量
 * 思路：遍历网格，每遇到一个 '1' 就计数加一，并用 DFS 把与它相连的所有 '1' 改成 '0' 避免重复计数
 * 时间复杂度 O(mn)，空间复杂度 O(mn)
 */

/**
 * 求网格中岛屿的数量
 * @param grid 由 '0' 和 '1' 组成的二维字符网格
 * @returns 岛屿数量
 */
function numIslands(grid: string[][]): number {
  if (grid.length === 0)
    return 0
  const rows: number = grid.length
  const cols: number = grid[0].length
  const directions: number[][] = [[1, 0], [-1, 0], [0, 1], [0, -1]]

  /**
   * 从 (row, col) 出发淹没当前岛屿
   * @param row 行下标
   * @param col 列下标
   */
  function dfs(row: number, col: number): void {
    if (row < 0 || row >= rows || col < 0 || col >= cols || grid[row][col] !== '1')
      return
    grid[row][col] = '0'
    for (const [dr, dc] of directions)
      dfs(row + dr, col + dc)
  }

  let count: number = 0
  for (let row: number = 0; row < rows; row++) {
    for (let col: number = 0; col < cols; col++) {
      if (grid[row][col] === '1') {
        count += 1
        dfs(row, col)
      }
    }
  }
  return count
}

const grid1: string[][] = [
  ['1', '1', '0', '0', '0'],
  ['1', '1', '0', '0', '0'],
  ['0', '0', '1', '0', '0'],
  ['0', '0', '0', '1', '1'],
]
console.log(`网格 1 中岛屿的数量：${numIslands(grid1)}`)
const grid2: string[][] = [
  ['1', '0', '1', '0', '1'],
  ['1', '0', '0', '0', '1'],
]
console.log(`网格 2 中岛屿的数量：${numIslands(grid2)}`)
