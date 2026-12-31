/**
 * 斐波那契数列
 * 思路：滚动变量递推，每一项等于前两项之和
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 计算斐波那契数列的第 n 项
 */
function fibonacci(n: number): number {
  if (n <= 0)
    return 0
  if (n <= 2)
    return 1
  let prev: number = 1
  let curr: number = 1
  for (let i: number = 3; i <= n; i++) {
    const next: number = prev + curr
    prev = curr
    curr = next
  }
  return curr
}

console.log(`斐波那契数列第 6 项：${fibonacci(6)}`)
