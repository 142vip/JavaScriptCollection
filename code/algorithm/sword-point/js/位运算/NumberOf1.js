/**
 * 二进制中1的个数
 * 思路：n & (n - 1) 每次消掉最低位的 1，能消几次就有几个 1
 * 时间复杂度 O(log n)，空间复杂度 O(1)
 */

/**
 * 统计 32 位二进制表示中 1 的个数
 * @param {number} n 整数，负数按补码处理
 * @returns {number} 二进制中 1 的个数
 */
function numberOf1(n) {
  // 转为无符号 32 位整数，避免负数右移补 1
  let value = n >>> 0
  let count = 0
  while (value !== 0) {
    // 每次消掉最低位的 1
    value &= value - 1
    count++
  }
  return count
}

console.log(`10 的二进制中 1 的个数：${numberOf1(10)}`)
console.log(`-1 的二进制中 1 的个数：${numberOf1(-1)}`)
