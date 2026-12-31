/**
 * 数组中重复的数字
 * 思路：元素取值在 0 ~ n-1，用一个布尔数组标记是否出现过，第二次遇到即为重复
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 找出数组中任意一个重复的数字
 * @param {number[]} numbers 长度为 n，元素取值 0 ~ n-1
 * @returns {number} 重复的数字，输入不合法或没有重复时返回 -1
 */
function duplicate(numbers) {
  if (!Array.isArray(numbers) || numbers.length === 0)
    return -1

  const n = numbers.length
  for (const num of numbers) {
    if (!Number.isInteger(num) || num < 0 || num >= n)
      return -1
  }

  const seen = Array.from({ length: n }, () => false)
  for (const num of numbers) {
    if (seen[num])
      return num
    seen[num] = true
  }
  return -1
}

console.log(`重复的数字：${duplicate([2, 3, 1, 0, 2, 5, 3])}`)
