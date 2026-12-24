/**
 * 买卖股票的最好时机(三)
 * @param {number[]} prices 每天股票的价格
 * @returns {number} 最多两次交易的最大利润
 */
export function maxProfitIII(prices) {
  const length = prices.length
  if (length === 0)
    return 0
  const left = Array.from({ length }, () => 0)
  let minPrice = prices[0]
  for (let i = 1; i < length; i++) {
    minPrice = Math.min(minPrice, prices[i])
    left[i] = Math.max(left[i - 1], prices[i] - minPrice)
  }
  const right = Array.from({ length }, () => 0)
  let maxPrice = prices[length - 1]
  for (let i = length - 2; i >= 0; i--) {
    maxPrice = Math.max(maxPrice, prices[i])
    right[i] = Math.max(right[i + 1], maxPrice - prices[i])
  }
  let max = 0
  for (let i = 0; i < length; i++)
    max = Math.max(max, left[i] + right[i])
  return max
}
