/**
 * 找出数组中最小的 k 个数（升序返回）
 * @param input 输入数组
 * @param k 需要取出的个数
 * @returns 最小的 k 个数
 */
export function getLeastNumbers(input: number[], k: number): number[] {
  if (k <= 0)
    return []
  return [...input].sort((a, b) => a - b).slice(0, k)
}
