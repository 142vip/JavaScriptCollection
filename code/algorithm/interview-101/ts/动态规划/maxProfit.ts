/**
 * 买卖股票的最好时机(一)
 * @param prices 每天股票的价格
 * @returns 最大利润，不能获利返回 0
 */
export function maxProfit(prices: number[]): number {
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
