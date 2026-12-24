/**
 * 顺时针旋转矩阵
 * @param mat n x n 的矩阵
 * @returns 顺时针旋转 90 度后的新矩阵
 */
export function rotateMatrix(mat: number[][]): number[][] {
  const n = mat.length
  const result: number[][] = Array.from({ length: n }, () => Array.from({ length: n }, () => 0))
  for (let i = 0; i < n; i += 1) {
    for (let j = 0; j < n; j += 1)
      result[j][n - 1 - i] = mat[i][j]
  }
  return result
}
