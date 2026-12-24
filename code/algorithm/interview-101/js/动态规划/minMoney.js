/**
 * 兑换零钱(一)
 * @param {number[]} arr 零钱面额数组
 * @param {number} aim 目标金额
 * @returns {number} 最少硬币数，无法凑出返回 -1
 */
export function minMoney(arr, aim) {
  const dp = Array.from({ length: aim + 1 }, () => Infinity)
  dp[0] = 0
  for (let i = 1; i <= aim; i++) {
    for (const coin of arr) {
      if (coin <= i && dp[i - coin] + 1 < dp[i])
        dp[i] = dp[i - coin] + 1
    }
  }
  return dp[aim] === Infinity ? -1 : dp[aim]
}
