/**
 * 二维数组中的查找
 * 思路：从右上角开始，当前值大于 target 时左移一列，小于 target 时下移一行
 * 时间复杂度 O(m + n)，空间复杂度 O(1)
 */

/**
 * 在行列都有序的二维数组中查找 target
 * @param {number} target 目标值
 * @param {number[][]} array 每行、每列均递增的二维数组
 * @returns {boolean} 是否存在 target
 */
function find(target, array) {
  if (!Array.isArray(array) || array.length === 0 || array[0].length === 0)
    return false

  // 从右上角开始，向左变小，向下变大
  let row = 0
  let col = array[0].length - 1
  while (row < array.length && col >= 0) {
    const current = array[row][col]
    if (current === target)
      return true
    if (current > target)
      col--
    else
      row++
  }
  return false
}

const matrix = [
  [1, 2, 8, 9],
  [2, 4, 9, 12],
  [4, 7, 10, 13],
  [6, 8, 11, 15],
]
console.log(`查找 7 的结果：${find(7, matrix)}`)
console.log(`查找 3 的结果：${find(3, matrix)}`)
