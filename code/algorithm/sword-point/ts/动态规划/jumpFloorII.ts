/**
 * 跳 n 级台阶的跳法数，每次可跳 1 到 n 级
 * @param number 台阶数
 * @returns 总跳法数
 */
export function jumpFloorII(number: number): number {
  if (number <= 0)
    return 0
  return 2 ** (number - 1)
}
