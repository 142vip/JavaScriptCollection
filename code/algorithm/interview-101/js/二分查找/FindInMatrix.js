/**
 * 二维数组中的查找
 * 思路：从右上角出发，当前值大于目标值就左移一列，小于目标值就下移一行
 * 时间复杂度 O(m + n)，空间复杂度 O(1)
 */

/**
 * 在行列均递增的二维数组中查找目标值
 * @param {number[][]} matrix 二维数组，每行、每列都递增
 * @param {number} target 目标值
 * @returns {boolean} 是否存在目标值
 */
function findInMatrix(matrix, target) {
  if (matrix.length === 0 || matrix[0].length === 0)
    return false

  // 从右上角出发：往下走变大，往左走变小
  let row = 0
  let col = matrix[0].length - 1
  while (row < matrix.length && col >= 0) {
    const current = matrix[row][col]
    if (current === target)
      return true
    if (current > target)
      col--
    else
      row++
  }
  return false
}

// 行列均递增的二维数组
const matrix = [
  [1, 2, 8, 9],
  [2, 4, 9, 12],
  [4, 7, 10, 13],
  [6, 8, 11, 15],
]
console.log(`目标值 7 是否存在：${findInMatrix(matrix, 7)}`)
console.log(`目标值 16 是否存在：${findInMatrix(matrix, 16)}`)
