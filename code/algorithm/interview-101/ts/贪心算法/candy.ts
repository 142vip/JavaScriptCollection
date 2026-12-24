/**
 * 分糖果问题
 * @param arr 孩子的得分数组
 * @returns 最少需要的糖果数量
 */
export function candy(arr: number[]): number {
  const n = arr.length
  if (n === 0)
    return 0
  const left: number[] = Array.from({ length: n }, () => 1)
  const right: number[] = Array.from({ length: n }, () => 1)
  for (let i = 1; i < n; i += 1) {
    if (arr[i] > arr[i - 1])
      left[i] = left[i - 1] + 1
  }
  for (let i = n - 2; i >= 0; i -= 1) {
    if (arr[i] > arr[i + 1])
      right[i] = right[i + 1] + 1
  }
  let result = 0
  for (let i = 0; i < n; i += 1)
    result += Math.max(left[i], right[i])
  return result
}
