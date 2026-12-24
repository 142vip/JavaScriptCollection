/**
 * 打家劫舍(一)
 * @param nums 每个房间的金额
 * @returns 能偷到的最大金额
 */
export function rob(nums: number[]): number {
  let previous = 0
  let current = 0
  for (const num of nums) {
    const next = Math.max(current, previous + num)
    previous = current
    current = next
  }
  return current
}
