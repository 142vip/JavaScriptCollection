/**
 * 两数之和
 * 思路：用哈希表记录已遍历数字及其下标，遍历时先查目标差值是否出现过，命中则返回两个数的 1 基下标
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 找出数组中两数之和等于目标值的两个数下标（1 基，升序）
 */
function twoSum(numbers: number[], target: number): number[] {
  const map: Map<number, number> = new Map()
  for (let i: number = 0; i < numbers.length; i++) {
    const index: number | undefined = map.get(target - numbers[i])
    if (index !== undefined)
      return [index + 1, i + 1]
    map.set(numbers[i], i)
  }
  return []
}

const indices: number[] = twoSum([3, 2, 4], 6)
console.log(`数组 [3, 2, 4] 中和为 6 的两个数下标：[${indices.join(', ')}]`)
