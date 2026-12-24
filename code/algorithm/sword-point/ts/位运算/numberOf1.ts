/**
 * 统计 32 位二进制表示中 1 的个数
 * @param n 整数，负数按补码处理
 * @returns 二进制中 1 的个数
 */
export function numberOf1(n: number): number {
  // 转为无符号 32 位整数，避免负数右移补 1
  let value: number = n >>> 0
  let count = 0
  while (value !== 0) {
    // 每次消掉最低位的 1
    value &= value - 1
    count++
  }
  return count
}
