/**
 * 连续子数组的最大和
 * 思路：遍历数组维护以当前元素结尾的子数组最大和，遇到更小的历史值就丢弃重开
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 连续子数组的最大和
 */
function findGreatestSumOfSubArray(array: number[]): number {
  let current: number = array[0]
  let max: number = array[0]
  for (let i: number = 1; i < array.length; i++) {
    current = Math.max(array[i], current + array[i])
    max = Math.max(max, current)
  }
  return max
}

const array: number[] = [1, -2, 3, 10, -4, 7, 2, -5]
console.log(`连续子数组的最大和：${findGreatestSumOfSubArray(array)}`)
