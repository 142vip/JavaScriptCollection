/**
 * 连续子数组的最大和
 * @param array 数组
 * @returns 连续子数组的最大和
 */
export function findGreatestSumOfSubArray(array: number[]): number {
  let current = array[0]
  let max = array[0]
  for (let i = 1; i < array.length; i++) {
    current = Math.max(array[i], current + array[i])
    max = Math.max(max, current)
  }
  return max
}
