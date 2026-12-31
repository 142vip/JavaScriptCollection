/**
 * 螺旋矩阵
 * 思路：按层模拟，用上下左右四个边界控制遍历方向，每遍历完一条边就收缩对应边界
 * 时间复杂度 O(mn)，空间复杂度 O(mn)
 */

/**
 * 按螺旋顺序遍历矩阵
 * @param matrix 二维矩阵
 * @returns 螺旋顺序遍历的结果
 */
function spiralMatrix(matrix: number[][]): number[] {
  const result: number[] = []
  if (matrix.length === 0 || matrix[0].length === 0)
    return result
  let top: number = 0
  let bottom: number = matrix.length - 1
  let left: number = 0
  let right: number = matrix[0].length - 1
  while (top <= bottom && left <= right) {
    for (let i: number = left; i <= right; i += 1)
      result.push(matrix[top][i])
    top += 1
    for (let i: number = top; i <= bottom; i += 1)
      result.push(matrix[i][right])
    right -= 1
    if (top <= bottom) {
      for (let i: number = right; i >= left; i -= 1)
        result.push(matrix[bottom][i])
      bottom -= 1
    }
    if (left <= right) {
      for (let i: number = bottom; i >= top; i -= 1)
        result.push(matrix[i][left])
      left += 1
    }
  }
  return result
}

const spiral1: number[] = spiralMatrix([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
console.log(`矩阵 [[1, 2, 3], [4, 5, 6], [7, 8, 9]] 的螺旋遍历结果：[${spiral1.join(', ')}]`)
const spiral2: number[] = spiralMatrix([[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]])
console.log(`矩阵 [[1, 2, 3, 4], [5, 6, 7, 8], [9, 10, 11, 12]] 的螺旋遍历结果：[${spiral2.join(', ')}]`)
