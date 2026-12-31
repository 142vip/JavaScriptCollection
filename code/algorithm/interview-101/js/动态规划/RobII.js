/**
 * 打家劫舍(二)
 * 思路：首尾相连成环，分别计算不偷第一个房间和不偷最后一个房间两种情况的最大金额，取较大者
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 线性排列房间能偷到的最大金额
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

/**
 * 环形排列房间能偷到的最大金额
 * @param {number[]} nums 每个房间的金额（首尾相连成一个环）
 * @returns {number} 能偷到的最大金额
 */
function robII(nums) {
  const length = nums.length
  if (length === 0)
    return 0
  if (length === 1)
    return nums[0]
  return Math.max(robLinear(nums.slice(1)), robLinear(nums.slice(0, length - 1)))
}

console.log(`环形打家劫舍的最大金额（[2, 3, 2]）：${robII([2, 3, 2])}`)
console.log(`环形打家劫舍的最大金额（[1, 2, 3, 1]）：${robII([1, 2, 3, 1])}`)
