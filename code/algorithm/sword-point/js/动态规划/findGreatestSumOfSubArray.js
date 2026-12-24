/**
 * 求连续子数组的最大和
 * @param {number[]} array 整数数组
 * @returns {number} 最大子数组和
 */
export function findGreatestSumOfSubArray(array) {
  if (array.length === 0)
    return 0
  // 初始值取第一个元素，数组全为负数时也正确
  let maxSum = array[0]
  let currentSum = array[0]
  for (let i = 1; i < array.length; i++) {
    // 前面累计为负贡献时，从当前元素重新开始
    currentSum = Math.max(array[i], currentSum + array[i])
    maxSum = Math.max(maxSum, currentSum)
  }
  return maxSum
}
