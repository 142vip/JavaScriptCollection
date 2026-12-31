/**
 * 剪绳子（进阶版）
 * 思路：尽量多剪长度为 3 的段，余数为 1 时改剪两段 2，乘方用快速幂取模计算
 * 时间复杂度 O(log n)，空间复杂度 O(1)
 */

const MOD: bigint = 998244353n

/**
 * 快速幂取模
 */
function modPow(base: bigint, exponent: bigint): bigint {
  let result: bigint = 1n
  let current: bigint = base % MOD
  let exp: bigint = exponent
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
 */
function cutRopePro(n: number): number {
  if (n <= 1)
    return 0
  if (n <= 3)
    return n - 1
  const parts: number = Math.floor(n / 3)
  const rest: number = n % 3
  const exp: bigint = rest === 1 ? BigInt(parts - 1) : BigInt(parts)
  let result: bigint = modPow(3n, exp)
  if (rest === 1)
    result = (result * 4n) % MOD
  else if (rest === 2)
    result = (result * 2n) % MOD
  return Number(result)
}

console.log(`绳长 8 的最大乘积（取模）：${cutRopePro(8)}`)
