/**
 * 买卖股票的最好时机(二)
 * @param prices 每天股票的价格
 * @returns 最大利润
 */
export function maxProfitII(prices: number[]): number {
  let max = 0
  for (let i = 1; i < prices.length; i++) {
    if (prices[i] > prices[i - 1])
      max += prices[i] - prices[i - 1]
  }
  return max
}
