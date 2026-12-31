/**
 * 斐波那契数列
 * 思路：滚动变量递推，每一项等于前两项之和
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

console.log(`斐波那契数列第 6 项：${fibonacci(6)}`)
