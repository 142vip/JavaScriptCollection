/**
 * 打家劫舍(二)
 * @param {number[]} nums 每个房间的金额（首尾相连成一个环）
 * @returns {number} 能偷到的最大金额
 */
export function robII(nums) {
  const length = nums.length
  if (length === 0)
    return 0
  if (length === 1)
    return nums[0]
  return Math.max(robLinear(nums.slice(1)), robLinear(nums.slice(0, length - 1)))
}

/**
 * 线性排列打家劫舍
 * @param {number[]} nums 线性房间金额
 * @returns {number} 最大金额
 */
function robLinear(nums) {
  let previous = 0
  let current = 0
  for (const num of nums) {
    const next = Math.max(current, previous + num)
    previous = current
    current = next
  }
  return current
}
