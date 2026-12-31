/**
 * 分糖果问题
 * 思路：两次贪心遍历，从左往右保证左邻居约束，从右往左保证右邻居约束，每个位置取两侧约束的较大值
 * 时间复杂度 O(n)，空间复杂度 O(n)
 */

/**
 * 计算最少需要的糖果数量
 * @param arr 孩子的得分数组
 * @returns 最少需要的糖果数量
 */
function candy(arr: number[]): number {
  const n: number = arr.length
  if (n === 0)
    return 0
  const left: number[] = Array.from({ length: n }, (): number => 1)
  const right: number[] = Array.from({ length: n }, (): number => 1)
  for (let i: number = 1; i < n; i += 1) {
    if (arr[i] > arr[i - 1])
      left[i] = left[i - 1] + 1
  }
  for (let i: number = n - 2; i >= 0; i -= 1) {
    if (arr[i] > arr[i + 1])
      right[i] = right[i + 1] + 1
  }
  let result: number = 0
  for (let i: number = 0; i < n; i += 1)
    result += Math.max(left[i], right[i])
  return result
}

console.log(`孩子得分为 [1, 1, 2] 时最少需要的糖果数量：${candy([1, 1, 2])}`)
console.log(`孩子得分为 [1, 0, 2] 时最少需要的糖果数量：${candy([1, 0, 2])}`)
