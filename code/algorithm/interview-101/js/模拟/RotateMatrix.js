/**
 * 顺时针旋转矩阵
 * 思路：原矩阵 (i, j) 位置的元素顺时针旋转 90 度后落到新矩阵 (j, n - 1 - i) 位置，按映射直接写入新矩阵
 * 时间复杂度 O(n^2)，空间复杂度 O(n^2)
 */

/**
 * 把矩阵格式化为 [[1, 2], [3, 4]] 形式的字符串
 * @param {number[][]} matrix 矩阵
 * @returns {string} 格式化后的字符串
 */
function formatMatrix(matrix) {
  return `[${matrix.map(row => `[${row.join(', ')}]`).join(', ')}]`
}

/**
 * 将 n x n 矩阵顺时针旋转 90 度
 * @param {number[][]} mat n x n 的矩阵
 * @returns {number[][]} 顺时针旋转 90 度后的新矩阵
 */
function rotateMatrix(mat) {
  const n = mat.length
  const result = Array.from({ length: n }, () => Array.from({ length: n }, () => 0))
  for (let i = 0; i < n; i += 1) {
    for (let j = 0; j < n; j += 1)
      result[j][n - 1 - i] = mat[i][j]
  }
  return result
}

const rotated = rotateMatrix([[1, 2, 3], [4, 5, 6], [7, 8, 9]])
console.log(`矩阵 [[1, 2, 3], [4, 5, 6], [7, 8, 9]] 顺时针旋转 90 度后的结果：${formatMatrix(rotated)}`)
