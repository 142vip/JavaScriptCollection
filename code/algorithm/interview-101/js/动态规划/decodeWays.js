/**
 * 把数字翻译成字符串
 * @param {string} nums 只包含数字的字符串
 * @returns {number} 不同的翻译方式数
 */
export function decodeWays(nums) {
  const length = nums.length
  if (length === 0)
    return 0
  const dp = Array.from({ length: length + 1 }, () => 0)
  dp[0] = 1
  dp[1] = nums[0] === '0' ? 0 : 1
  for (let i = 2; i <= length; i++) {
    const one = Number(nums[i - 1])
    if (one >= 1 && one <= 9)
      dp[i] += dp[i - 1]
    const two = Number(nums.slice(i - 2, i))
    if (two >= 10 && two <= 26)
      dp[i] += dp[i - 2]
  }
  return dp[length]
}
