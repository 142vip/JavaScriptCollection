/**
 * 计算 base 的 exponent 次方
 * @param {number} base 底数
 * @param {number} exponent 指数，可为负数
 * @returns {number} 计算结果
 */
export function power(base, exponent) {
  if (exponent === 0)
    return 1
  let result = 1
  let current = base
  let exp = Math.abs(exponent)
  // 快速幂：指数按二进制逐位处理
  while (exp > 0) {
    if (exp % 2 === 1)
      result *= current
    current *= current
    exp = Math.floor(exp / 2)
  }
  return exponent < 0 ? 1 / result : result
}
