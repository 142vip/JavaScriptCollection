/**
 * 最长无重复子数组
 * @param arr 数组
 * @returns 最长无重复子数组的长度
 */
export function maxUniqueLength(arr: number[]): number {
  const window = new Set<number>()
  let left = 0
  let maxLength = 0
  for (let right = 0; right < arr.length; right += 1) {
    while (window.has(arr[right])) {
      window.delete(arr[left])
      left += 1
    }
    window.add(arr[right])
    maxLength = Math.max(maxLength, right - left + 1)
  }
  return maxLength
}
