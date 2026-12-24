/**
 * 螺旋矩阵
 * @param matrix 二维矩阵
 * @returns 螺旋顺序遍历的结果
 */
export function spiralMatrix(matrix: number[][]): number[] {
  const result: number[] = []
  if (matrix.length === 0 || matrix[0].length === 0)
    return result
  let top = 0
  let bottom = matrix.length - 1
  let left = 0
  let right = matrix[0].length - 1
  while (top <= bottom && left <= right) {
    for (let i = left; i <= right; i += 1)
      result.push(matrix[top][i])
    top += 1
    for (let i = top; i <= bottom; i += 1)
      result.push(matrix[i][right])
    right -= 1
    if (top <= bottom) {
      for (let i = right; i >= left; i -= 1)
        result.push(matrix[bottom][i])
      bottom -= 1
    }
    if (left <= right) {
      for (let i = bottom; i >= top; i -= 1)
        result.push(matrix[i][left])
      left += 1
    }
  }
  return result
}
