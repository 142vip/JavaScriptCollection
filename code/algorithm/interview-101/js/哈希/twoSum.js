/**
 * 两数之和
 * @param {number[]} numbers 升序数组
 * @param {number} target 目标和
 * @returns {number[]} 两个数的 1 基下标（升序）
 */
export function twoSum(numbers, target) {
  const map = new Map()
  for (let i = 0; i < numbers.length; i++) {
    const index = map.get(target - numbers[i])
    if (index !== undefined)
      return [index + 1, i + 1]
    map.set(numbers[i], i)
  }
  return []
}
