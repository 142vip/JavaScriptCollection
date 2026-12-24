/**
 * 找出数组中任意一个重复的数字
 * @param {number[]} numbers 长度为 n，元素取值 0 ~ n-1
 * @returns {number} 重复的数字，输入不合法或没有重复时返回 -1
 */
export function duplicate(numbers) {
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
