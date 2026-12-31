/**
 * 斐波那契数列
 * 思路：用两个滚动变量保存前两项，从第 3 项递推到第 n 项
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 计算斐波那契数列的第 n 项
 * @param {number} n 项数，从 1 开始
 * @returns {number} 第 n 项的值
 */
function fibonacci(n) {
  if (n <= 0)
    return 0
  if (n <= 2)
    return 1
  let prev = 1
  let curr = 1
  for (let i = 3; i <= n; i++) {
    const next = prev + curr
    prev = curr
    curr = next
  }
  return curr
}

console.log(`斐波那契数列第 10 项：${fibonacci(10)}`)
