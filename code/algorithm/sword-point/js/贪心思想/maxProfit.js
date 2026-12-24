/**
 * 买卖股票一次能获得的最大利润
 * @param {number[]} prices 每天的股票价格
 * @returns {number} 最大利润，无法获利时返回 0
 */
export function maxProfit(prices) {
  let minPrice = Infinity
  let best = 0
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
