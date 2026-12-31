/**
 * 股票的最大利润
 * 思路：一次遍历维护历史最低价，用当天价格减去最低价不断更新最大利润
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 买卖股票一次能获得的最大利润
 */
function maxProfit(prices: number[]): number {
  let minPrice: number = Infinity
  let best: number = 0
  for (const price of prices) {
    if (price < minPrice) {
      // 当前价格更低，更新买入价
      minPrice = price
    }
    else if (price - minPrice > best) {
      // 当前价格更高，尝试卖出
      best = price - minPrice
    }
  }
  return best
}

console.log(`最大利润：${maxProfit([8, 9, 2, 5, 4, 7, 1])}`)
