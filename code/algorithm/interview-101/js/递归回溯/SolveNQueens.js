/**
 * N 皇后问题
 * 思路：按行放置皇后，用三个集合记录已占用的列和两条对角线，逐行回溯枚举每一列
 * 时间复杂度 O(n!)，空间复杂度 O(n)
 */

/**
 * 求 n 皇后问题的方案数
 * @param {number} n 棋盘大小
 * @returns {number} 合法的摆放方案数
 */
function solveNQueens(n) {
  const cols = new Set()
  const diagonals = new Set()
  const antiDiagonals = new Set()
  let count = 0

  /**
   * 在第 row 行尝试放置皇后
   * @param {number} row 当前行下标
   */
  function backtrack(row) {
    if (row === n) {
      count += 1
      return
    }
    for (let col = 0; col < n; col++) {
      const diag = row - col
      const antiDiag = row + col
      if (cols.has(col) || diagonals.has(diag) || antiDiagonals.has(antiDiag))
        continue
      cols.add(col)
      diagonals.add(diag)
      antiDiagonals.add(antiDiag)
      backtrack(row + 1)
      cols.delete(col)
      diagonals.delete(diag)
      antiDiagonals.delete(antiDiag)
    }
  }

  backtrack(0)
  return count
}

console.log(`4 皇后问题的方案数：${solveNQueens(4)}`)
console.log(`1 皇后问题的方案数：${solveNQueens(1)}`)
