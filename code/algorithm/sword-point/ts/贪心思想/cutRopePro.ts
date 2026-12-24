const MOD = 998244353n

/**
 * 快速幂取模
 * @param base 底数
 * @param exponent 指数
 * @returns base 的 exponent 次方对 MOD 取模的结果
 */
function modPow(base: bigint, exponent: bigint): bigint {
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
 * @param n 绳子长度
 * @returns 最大乘积对 998244353 取模的结果
 */
export function cutRopePro(n: number): number {
  if (n <= 1)
    return 0
  if (n <= 3)
    return n - 1
  const parts = Math.floor(n / 3)
  const rest = n % 3
  const exp: bigint = rest === 1 ? BigInt(parts - 1) : BigInt(parts)
  let result: bigint = modPow(3n, exp)
  if (rest === 1)
    result = (result * 4n) % MOD
  else if (rest === 2)
    result = (result * 2n) % MOD
  return Number(result)
}
