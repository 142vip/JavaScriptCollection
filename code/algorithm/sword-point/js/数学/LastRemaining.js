/**
 * 圆圈中最后剩下的数
 * 思路：约瑟夫环递推公式 f(i) = (f(i - 1) + m) % i，从只剩 1 人时的位置 0 反推回 n 人
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 约瑟夫环问题，求最后剩下的数字
 * @param {number} n 数字个数，编号为 0 到 n - 1
 * @param {number} m 每次删除第 m 个数字
 * @returns {number} 最后剩下的数字，n 为 0 时返回 -1
 */
function lastRemaining(n, m) {
  if (n <= 0 || m <= 0)
    return -1
  // f(1, m) = 0
  let result = 0
  for (let i = 2; i <= n; i++) {
    result = (result + m) % i
  }
  return result
}

console.log(`最后剩下的数字：${lastRemaining(5, 3)}`)
