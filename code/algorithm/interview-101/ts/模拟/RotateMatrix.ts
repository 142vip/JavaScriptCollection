/**
 * 顺时针旋转矩阵
 * 思路：原矩阵 (i, j) 位置的元素顺时针旋转 90 度后落到新矩阵 (j, n - 1 - i) 位置，按映射直接写入新矩阵
 * 时间复杂度 O(n^2)，空间复杂度 O(n^2)
 */

/**
 * 把矩阵格式化为 [[1, 2], [3, 4]] 形式的字符串
 * @param matrix 矩阵
 * @returns 格式化后的字符串
 */
function formatMatrix(matrix: number[][]): string {
  return `[${matrix.map((row: number[]): string => `[${row.join(', ')}]`).join(', ')}]`
}

/**
 * 将 n x n 矩阵顺时针旋转 90 度
 * @param mat n x n 的矩阵
 * @returns 顺时针旋转 90 度后的新矩阵
 */
function rotateMatrix(mat: number[][]): number[][] {
  const n: number = mat.length
  const result: number[][] = Array.from({ length: n }, (): number[] => Array.from({ length: n }, (): number => 0))
  for (let i: number = 0; i < n; i += 1) {
    for (let j: number = 0; j < n; j += 1)
      result[j][n - 1 - i] = mat[i][j]
  }
  return result
}

const rotated: number[][] = rotateMatrix([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
console.log(`矩阵 [[1, 2, 3], [4, 5, 6], [7, 8, 9]] 顺时针旋转 90 度后的结果：${formatMatrix(rotated)}`)
