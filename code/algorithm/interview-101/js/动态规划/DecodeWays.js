/**
 * 把数字翻译成字符串
 * 思路：dp[i] 表示前 i 位数字的翻译方式数，第 i 位可单独翻译，也可与前一位组成 10~26 两位数字一起翻译
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 把数字翻译成字符串
 * @param {string} nums 只包含数字的字符串
 * @returns {number} 不同的翻译方式数
 */
function decodeWays(nums) {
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

console.log(`数字字符串 226 的翻译方式数：${decodeWays('226')}`)
console.log(`数字字符串 06 的翻译方式数：${decodeWays('06')}`)
