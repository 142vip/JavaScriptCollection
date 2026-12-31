/**
 * 剪绳子（进阶版）
 * 思路：尽量多剪长度为 3 的段，余数为 1 时改剪两段 2，乘方用快速幂取模计算
 * 时间复杂度 O(log n)，空间复杂度 O(1)
 */

const MOD = 998244353n

/**
 * 快速幂取模
 * @param {bigint} base 底数
 * @param {bigint} exponent 指数
 * @returns {bigint} base 的 exponent 次方对 MOD 取模的结果
 */
function modPow(base, exponent) {
  let result = 1n
  let current = base % MOD
  let exp = exponent
  while (exp > 0n) {
    if (exp % 2n === 1n)
      result = (result * current) % MOD
    current = (current * current) % MOD
    exp /= 2n
  }
  return result
}

/**
 * 把长度为 n 的绳子剪成多段，求最大乘积对 998244353 取模的结果
 * @param {number} n 绳子长度
 * @returns {number} 最大乘积对 998244353 取模的结果
 */
function cutRopePro(n) {
  if (n <= 1)
    return 0
  if (n <= 3)
    return n - 1
  const parts = Math.floor(n / 3)
  const rest = n % 3
  const exp = rest === 1 ? BigInt(parts - 1) : BigInt(parts)
  let result = modPow(3n, exp)
  if (rest === 1)
    result = (result * 4n) % MOD
  else if (rest === 2)
    result = (result * 2n) % MOD
  return Number(result)
}

console.log(`绳长 8 的最大乘积（取模）：${cutRopePro(8)}`)
