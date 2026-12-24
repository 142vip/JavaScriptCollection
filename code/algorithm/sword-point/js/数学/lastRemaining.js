/**
 * 约瑟夫环问题，求最后剩下的数字
 * @param {number} n 数字个数，编号为 0 到 n - 1
 * @param {number} m 每次删除第 m 个数字
 * @returns {number} 最后剩下的数字，n 为 0 时返回 -1
 */
export function lastRemaining(n, m) {
  if (n <= 0 || m <= 0)
    return -1
  // f(1, m) = 0
  let result = 0
  for (let i = 2; i <= n; i++) {
    result = (result + m) % i
  }
  return result
}
