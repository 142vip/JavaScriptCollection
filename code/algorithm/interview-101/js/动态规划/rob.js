/**
 * 打家劫舍(一)
 * @param {number[]} nums 每个房间的金额
 * @returns {number} 能偷到的最大金额
 */
export function rob(nums) {
  let previous = 0
  let current = 0
  for (const num of nums) {
    const next = Math.max(current, previous + num)
    previous = current
    current = next
  }
  return current
}
