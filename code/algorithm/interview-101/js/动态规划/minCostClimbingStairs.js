/**
 * 最小花费爬楼梯
 * @param {number[]} cost 每个台阶向上爬的代价
 * @returns {number} 爬到顶的最小花费
 */
export function minCostClimbingStairs(cost) {
  const length = cost.length
  let previous2 = 0
  let previous1 = 0
  for (let i = 2; i <= length; i++) {
    const current = Math.min(previous1 + cost[i - 1], previous2 + cost[i - 2])
    previous2 = previous1
    previous1 = current
  }
  return previous1
}
