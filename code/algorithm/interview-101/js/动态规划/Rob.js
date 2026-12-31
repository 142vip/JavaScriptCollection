/**
 * 打家劫舍(一)
 * 思路：dp[i] 表示偷到第 i 个房间时的最大金额，等于不偷当前房间与偷当前房间加前前个房间最大值中的较大者，用滚动变量优化空间
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 线性排列房间能偷到的最大金额
 * @param {number[]} nums 每个房间的金额
 * @returns {number} 能偷到的最大金额
 */
function rob(nums) {
  let previous = 0
  let current = 0
  for (const num of nums) {
    const next = Math.max(current, previous + num)
    previous = current
    current = next
  }
  return current
}

console.log(`打家劫舍的最大金额：${rob([2, 7, 9, 3, 1])}`)
