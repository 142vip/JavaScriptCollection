/**
 * 买卖股票的最好时机(三)
 * 思路：最多两次交易，分别从左到右求前 i 天的最大利润 left[i]，从右到左求后 i 天的最大利润 right[i]，枚举分割点取两者之和的最大值
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 最多两次交易的最大利润
 * @param {number[]} prices 每天股票的价格
 * @returns {number} 最大利润
 */
function maxProfitIII(prices) {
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

console.log(`买卖股票的最好时机(三)最大利润：${maxProfitIII([8, 9, 2, 5, 4, 7, 1])}`)
