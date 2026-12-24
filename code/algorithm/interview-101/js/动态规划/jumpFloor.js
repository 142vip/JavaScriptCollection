/**
 * 跳 n 级台阶的跳法数，每次可跳 1 级或 2 级
 * @param {number} number 台阶数
 * @returns {number} 总跳法数
 */
export function jumpFloor(number) {
  if (number <= 0)
    return 0
  if (number <= 2)
    return number
  let prev = 1
  let curr = 2
  for (let i = 3; i <= number; i++) {
    const next = prev + curr
    prev = curr
    curr = next
  }
  return curr
}
