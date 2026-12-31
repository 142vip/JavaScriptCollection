/**
 * 缺失的第一个正整数
 * 思路：原地哈希，把数值在 1 ~ n 范围内的数字交换到下标为数值减一的位置，再从头找到第一个不在对应位置的下标，其加一即为答案
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 找出数组中没有出现的最小正整数
 */
function firstMissingPositive(array: number[]): number {
  const nums: number[] = [...array]
  const length: number = nums.length
  for (let i: number = 0; i < length; i++) {
    while (nums[i] > 0 && nums[i] <= length && nums[nums[i] - 1] !== nums[i]) {
      const target: number = nums[i] - 1
      const temp: number = nums[target]
      nums[target] = nums[i]
      nums[i] = temp
    }
  }
  for (let i: number = 0; i < length; i++) {
    if (nums[i] !== i + 1)
      return i + 1
  }
  return length + 1
}

const first: number[] = [1, 0, 2]
const second: number[] = [-2, 3, 1]
console.log(`数组 [${first.join(', ')}] 缺失的第一个正整数：${firstMissingPositive(first)}`)
console.log(`数组 [${second.join(', ')}] 缺失的第一个正整数：${firstMissingPositive(second)}`)
