/**
 * 圆圈中最后剩下的数
 * 思路：约瑟夫环递推公式 f(i) = (f(i - 1) + m) % i，从只剩 1 人时的位置 0 反推回 n 人
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 约瑟夫环问题，求最后剩下的数字
 */
function lastRemaining(n: number, m: number): number {
  if (n <= 0 || m <= 0)
    return -1
  // f(1, m) = 0
  let result: number = 0
  for (let i: number = 2; i <= n; i++) {
    result = (result + m) % i
  }
  return result
}

console.log(`最后剩下的数字：${lastRemaining(5, 3)}`)
