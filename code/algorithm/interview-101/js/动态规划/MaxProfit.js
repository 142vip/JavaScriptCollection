/**
 * 买卖股票的最好时机(一)
 * 思路：一次遍历，维护当前最小价格，用当前价格减去最小价格更新最大利润
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 最多一次交易的最大利润
 * @param {number[]} prices 每天股票的价格
 * @returns {number} 最大利润，不能获利返回 0
 */
function maxProfit(prices) {
  if (prices.length === 0)
    return 0
  let minPrice = prices[0]
  let max = 0
  for (let i = 1; i < prices.length; i++) {
    max = Math.max(max, prices[i] - minPrice)
    minPrice = Math.min(minPrice, prices[i])
  }
  return max
}

console.log(`买卖股票的最好时机(一)最大利润：${maxProfit([8, 9, 2, 5, 4, 7, 1])}`)
