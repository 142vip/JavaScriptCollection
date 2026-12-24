/**
 * N 皇后问题
 * @param {number} n 棋盘大小
 * @returns {number} 合法的摆放方案数
 */
export function solveNQueens(n) {
  const cols = new Set()
  const diagonals = new Set()
  const antiDiagonals = new Set()
  let count = 0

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
