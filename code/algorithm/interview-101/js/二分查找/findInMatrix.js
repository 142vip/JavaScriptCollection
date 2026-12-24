/**
 * 在行列均递增的二维数组中查找目标值
 * @param {number[][]} matrix 二维数组，每行、每列都递增
 * @param {number} target 目标值
 * @returns {boolean} 是否存在目标值
 */
export function findInMatrix(matrix, target) {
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
