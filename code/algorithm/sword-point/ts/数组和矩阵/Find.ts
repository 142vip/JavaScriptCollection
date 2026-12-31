/**
 * 二维数组中的查找
 * 思路：从右上角开始，当前值大于 target 时左移一列，小于 target 时下移一行
 * 时间复杂度 O(m + n)，空间复杂度 O(1)
 */

/**
 * 在行列都有序的二维数组中查找 target
 */
function find(target: number, array: number[][]): boolean {
  if (!Array.isArray(array) || array.length === 0 || array[0].length === 0)
    return false

  // 从右上角开始，向左变小，向下变大
  let row: number = 0
  let col: number = array[0].length - 1
  while (row < array.length && col >= 0) {
    const current: number = array[row][col]
    if (current === target)
      return true
    if (current > target)
      col--
    else
      row++
  }
  return false
}

const matrix: number[][] = [
  [1, 2, 8, 9],
  [2, 4, 9, 12],
  [4, 7, 10, 13],
  [6, 8, 11, 15],
]
console.log(`查找 7 的结果：${find(7, matrix)}`)
console.log(`查找 3 的结果：${find(3, matrix)}`)
