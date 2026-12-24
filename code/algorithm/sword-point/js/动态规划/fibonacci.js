/**
 * 计算斐波那契数列的第 n 项
 * @param {number} n 项数，从 1 开始
 * @returns {number} 第 n 项的值
 */
export function fibonacci(n) {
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
