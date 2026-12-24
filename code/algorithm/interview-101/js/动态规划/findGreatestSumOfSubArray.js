/**
 * 连续子数组的最大和
 * @param {number[]} array 数组
 * @returns {number} 连续子数组的最大和
 */
export function findGreatestSumOfSubArray(array) {
  let current = array[0]
  let max = array[0]
  for (let i = 1; i < array.length; i++) {
    current = Math.max(array[i], current + array[i])
    max = Math.max(max, current)
  }
  return max
}
