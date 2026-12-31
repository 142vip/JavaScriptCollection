/**
 * 最长上升子序列(一)
 * 思路：维护 tails 数组，tails[k] 表示长度为 k + 1 的递增子序列末尾最小值，遍历时二分查找替换位置
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */

/**
 * 最长严格递增子序列的长度
 */
function longestIncreasingSubsequence(arr: number[]): number {
  if (arr.length === 0)
    return 0
  const tails: number[] = []
  for (const num of arr) {
    let left: number = 0
    let right: number = tails.length
    while (left < right) {
      const middle: number = Math.floor((left + right) / 2)
      if (tails[middle] < num)
        left = middle + 1
      else
        right = middle
    }
    tails[left] = num
  }
  return tails.length
}

const data: number[] = [6, 3, 1, 5, 2, 3, 7]
console.log(`数组 [${data.join(', ')}] 的最长严格递增子序列长度：${longestIncreasingSubsequence(data)}`)
