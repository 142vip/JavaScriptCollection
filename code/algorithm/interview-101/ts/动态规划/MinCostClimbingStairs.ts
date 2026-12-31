/**
 * 最小花费爬楼梯
 * 思路：到达第 i 级台阶的花费等于到达前两级台阶的较小花费加上当前台阶代价，用滚动变量维护
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 最小花费爬楼梯
 */
function minCostClimbingStairs(cost: number[]): number {
  const length: number = cost.length
  let previous2: number = 0
  let previous1: number = 0
  for (let i: number = 2; i <= length; i++) {
    const current: number = Math.min(previous1 + cost[i - 1], previous2 + cost[i - 2])
    previous2 = previous1
    previous1 = current
  }
  return previous1
}

console.log(`爬楼梯的最小花费：${minCostClimbingStairs([10, 15, 20])}`)
