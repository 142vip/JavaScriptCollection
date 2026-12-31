/**
 * 数值的整数次方
 * 思路：快速幂，把指数按二进制逐位处理，当前位为 1 就乘入结果，每轮底数平方
 * 时间复杂度 O(log|exponent|)，空间复杂度 O(1)
 */

/**
 * 计算 base 的 exponent 次方
 * @param {number} base 底数
 * @param {number} exponent 指数，可为负数
 * @returns {number} 计算结果
 */
function power(base, exponent) {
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

console.log(`2.0 的 3 次方：${power(2.0, 3).toFixed(6)}`)
console.log(`2.0 的 -2 次方：${power(2.0, -2).toFixed(6)}`)
