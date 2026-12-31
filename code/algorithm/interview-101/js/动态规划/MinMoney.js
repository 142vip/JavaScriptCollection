/**
 * 兑换零钱(一)
 * 思路：dp[i] 表示凑出金额 i 所需的最少硬币数，枚举每种硬币由 dp[i - coin] 转移得到
 * 时间复杂度 O(aim * n)，空间复杂度 O(aim)
 */

/**
 * 凑出目标金额所需的最少硬币数
 * @param {number[]} arr 零钱面额数组
 * @param {number} aim 目标金额
 * @returns {number} 最少硬币数，无法凑出返回 -1
 */
function minMoney(arr, aim) {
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

console.log(`兑换 11 元所需的最少硬币数：${minMoney([1, 2, 5], 11)}`)
console.log(`兑换 3 元所需的最少硬币数：${minMoney([5, 20], 3)}`)
