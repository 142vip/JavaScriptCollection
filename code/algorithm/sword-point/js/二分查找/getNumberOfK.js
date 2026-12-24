/**
 * 在 left 到 right 范围内找第一个满足条件的下标
 * @param {number[]} data 升序数组
 * @param {number} target 目标值
 * @returns {number} 第一个大于 target 的下标
 */
function upperBound(data, target) {
  let left = 0
  let right = data.length
  while (left < right) {
    const mid = left + Math.floor((right - left) / 2)
    if (data[mid] <= target)
      left = mid + 1
    else
      right = mid
  }
  return left
}

/**
 * 统计数字 k 在升序数组中出现的次数
 * @param {number[]} data 升序数组
 * @param {number} k 目标值
 * @returns {number} k 出现的次数
 */
export function getNumberOfK(data, k) {
  if (data.length === 0)
    return 0
  // 大于 k 的位置减去大于等于 k 的位置，就是 k 的个数
  return upperBound(data, k) - upperBound(data, k - 1)
}
