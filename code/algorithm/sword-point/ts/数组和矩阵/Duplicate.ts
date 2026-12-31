/**
 * 数组中重复的数字
 * 思路：元素取值在 0 ~ n-1，用一个布尔数组标记是否出现过，第二次遇到即为重复
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 找出数组中任意一个重复的数字
 */
function duplicate(numbers: number[]): number {
  if (!Array.isArray(numbers) || numbers.length === 0)
    return -1

  const n: number = numbers.length
  for (const num of numbers) {
    if (!Number.isInteger(num) || num < 0 || num >= n)
      return -1
  }

  const seen: boolean[] = Array.from({ length: n }, () => false)
  for (const num of numbers) {
    if (seen[num])
      return num
    seen[num] = true
  }
  return -1
}

console.log(`重复的数字：${duplicate([2, 3, 1, 0, 2, 5, 3])}`)
