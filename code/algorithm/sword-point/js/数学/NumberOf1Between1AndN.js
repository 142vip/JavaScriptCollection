/**
 * 整数中 1 出现的次数
 * 思路：按位统计，分别计算每一位上 1 出现的次数，由高位、当前位、低位三部分决定
 * 时间复杂度 O(log n)，空间复杂度 O(1)
 */

/**
 * 统计 1 到 n 的十进制表示中 1 出现的次数
 * @param {number} n 正整数上界
 * @returns {number} 数字 1 出现的总次数
 */
function numberOf1Between1AndN(n) {
  if (n <= 0)
    return 0
  let count = 0
  // factor 表示当前正在统计的数位
  for (let factor = 1; factor <= n; factor *= 10) {
    const lower = n % factor
    const current = Math.floor(n / factor) % 10
    const higher = Math.floor(n / (factor * 10))
    count += higher * factor
    if (current === 1)
      count += lower + 1
    else if (current > 1)
      count += factor
  }
  return count
}

console.log(`1 到 13 中 1 出现的次数：${numberOf1Between1AndN(13)}`)
