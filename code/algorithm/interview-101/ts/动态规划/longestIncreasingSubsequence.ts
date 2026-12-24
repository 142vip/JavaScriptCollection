/**
 * 最长上升子序列(一)
 * @param arr 数组
 * @returns 最长严格递增子序列的长度
 */
export function longestIncreasingSubsequence(arr: number[]): number {
  if (arr.length === 0)
    return 0
  const tails: number[] = []
  for (const num of arr) {
    let left = 0
    let right = tails.length
    while (left < right) {
      const middle = Math.floor((left + right) / 2)
      if (tails[middle] < num)
        left = middle + 1
      else
        right = middle
    }
    tails[left] = num
  }
  return tails.length
}
