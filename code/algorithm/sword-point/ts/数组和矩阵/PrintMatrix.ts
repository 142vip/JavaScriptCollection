/**
 * 顺时针打印矩阵
 * 思路：用上下左右四个边界向中心收缩，依次遍历上边、右边、下边、左边，注意只剩一行或一列时避免重复
 * 时间复杂度 O(m×n)，空间复杂度 O(1)（不含结果）
 */

/**
 * 顺时针打印矩阵
 */
function printMatrix(matrix: number[][]): number[] {
  if (!Array.isArray(matrix) || matrix.length === 0 || matrix[0].length === 0)
    return []

  const result: number[] = []
  let top: number = 0
  let bottom: number = matrix.length - 1
  let left: number = 0
  let right: number = matrix[0].length - 1

  while (top <= bottom && left <= right) {
    // 上边：从左到右
    for (let j: number = left; j <= right; j++)
      result.push(matrix[top][j])
    top++

    // 右边：从上到下
    for (let i: number = top; i <= bottom; i++)
      result.push(matrix[i][right])
    right--

    // 下边：从右到左，只剩一行时跳过
    if (top <= bottom) {
      for (let j: number = right; j >= left; j--)
        result.push(matrix[bottom][j])
      bottom--
    }

    // 左边：从下到上，只剩一列时跳过
    if (left <= right) {
      for (let i: number = bottom; i >= top; i--)
        result.push(matrix[i][left])
      left++
    }
  }
  return result
}

const matrix: number[][] = [
  [1, 2, 3, 4],
  [5, 6, 7, 8],
  [9, 10, 11, 12],
  [13, 14, 15, 16],
]
console.log(`顺时针打印结果：[${printMatrix(matrix).join(', ')}]`)
