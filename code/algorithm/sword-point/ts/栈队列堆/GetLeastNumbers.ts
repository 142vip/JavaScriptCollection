/**
 * 最小的 k 个数
 * 思路：复制一份数组升序排序后取前 k 个，不修改原数组
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */

/**
 * 找出数组中最小的 k 个数（升序返回）
 */
function getLeastNumbers(input: number[], k: number): number[] {
  if (!Array.isArray(input) || k <= 0)
    return []
  return [...input].sort((a: number, b: number): number => a - b).slice(0, k)
}

console.log(`最小的 4 个数：[${getLeastNumbers([4, 5, 1, 6, 2, 7, 3, 8], 4).join(', ')}]`)
