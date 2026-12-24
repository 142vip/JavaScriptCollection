/**
 * 岛屿数量
 * @param grid 由 '0' 和 '1' 组成的二维字符网格
 * @returns 岛屿数量
 */
export function numIslands(grid: string[][]): number {
  if (grid.length === 0)
    return 0
  const rows = grid.length
  const cols = grid[0].length
  const directions: Array<[number, number]> = [[1, 0], [-1, 0], [0, 1], [0, -1]]

  function dfs(row: number, col: number): void {
    if (row < 0 || row >= rows || col < 0 || col >= cols || grid[row][col] !== '1')
      return
    grid[row][col] = '0'
    for (const [dr, dc] of directions)
      dfs(row + dr, col + dc)
  }

  let count = 0
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      if (grid[row][col] === '1') {
        count += 1
        dfs(row, col)
      }
    }
  }
  return count
}
