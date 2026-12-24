/**
 * 顺时针打印矩阵
 * @param {number[][]} matrix 输入矩阵
 * @returns {number[]} 顺时针遍历的结果
 */
export function printMatrix(matrix) {
  if (!Array.isArray(matrix) || matrix.length === 0 || matrix[0].length === 0)
    return []

  const result = []
  let top = 0
  let bottom = matrix.length - 1
  let left = 0
  let right = matrix[0].length - 1

  while (top <= bottom && left <= right) {
    // 上边：从左到右
    for (let j = left; j <= right; j++)
      result.push(matrix[top][j])
    top++

    // 右边：从上到下
    for (let i = top; i <= bottom; i++)
      result.push(matrix[i][right])
    right--

    // 下边：从右到左，只剩一行时跳过
    if (top <= bottom) {
      for (let j = right; j >= left; j--)
        result.push(matrix[bottom][j])
      bottom--
    }

    // 左边：从下到上，只剩一列时跳过
    if (left <= right) {
      for (let i = bottom; i >= top; i--)
        result.push(matrix[i][left])
      left++
    }
  }
  return result
}
