/**
 * 缺失的第一个正整数
 * @param {number[]} nums 整数数组
 * @returns {number} 缺失的第一个正整数
 */
export function firstMissingPositive(nums) {
  const length = nums.length
  for (let i = 0; i < length; i++) {
    while (nums[i] > 0 && nums[i] <= length && nums[nums[i] - 1] !== nums[i]) {
      const target = nums[i] - 1
      const temp = nums[target]
      nums[target] = nums[i]
      nums[i] = temp
    }
  }
  for (let i = 0; i < length; i++) {
    if (nums[i] !== i + 1)
      return i + 1
  }
  return length + 1
}
