/**
 * 两数之和
 * @param numbers 升序数组
 * @param target 目标和
 * @returns 两个数的 1 基下标（升序）
 */
export function twoSum(numbers: number[], target: number): number[] {
  const map = new Map<number, number>()
  for (let i = 0; i < numbers.length; i++) {
    const index = map.get(target - numbers[i])
    if (index !== undefined)
      return [index + 1, i + 1]
    map.set(numbers[i], i)
  }
  return []
}
