/**
 * 在升序数组中找出和为 sum 的两个数（乘积最小的一组）
 * @param {number[]} array 升序数组
 * @param {number} sum 目标和
 * @returns {number[]} 两个数组成的数组，不存在时返回空数组
 */
export function findNumbersWithSum(array, sum) {
  let left = 0
  let right = array.length - 1
  while (left < right) {
    const current = array[left] + array[right]
    if (current === sum)
      return [array[left], array[right]]
    if (current < sum)
      left++
    else
      right--
  }
  return []
}
