/**
 * 在行列都有序的二维数组中查找 target
 * @param {number} target 目标值
 * @param {number[][]} array 每行、每列均递增的二维数组
 * @returns {boolean} 是否存在 target
 */
export function find(target, array) {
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
