/**
 * 买卖股票的最好时机(二)
 * 思路：可以多次交易时，把所有相邻两天的正收益累加即可获得最大利润
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 最多多次交易的最大利润
 * @param {number[]} prices 每天股票的价格
 * @returns {number} 最大利润
 */
function maxProfitII(prices) {
  let max = 0
  for (let i = 1; i < prices.length; i++) {
    if (prices[i] > prices[i - 1])
      max += prices[i] - prices[i - 1]
  }
  return max
}

console.log(`买卖股票的最好时机(二)最大利润：${maxProfitII([8, 9, 2, 5, 4, 7, 1])}`)
