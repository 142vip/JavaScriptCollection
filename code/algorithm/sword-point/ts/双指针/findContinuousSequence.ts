/**
 * 找出所有和为 sum 的连续正数序列
 * @param sum 目标和
 * @returns 所有连续正数序列
 */
export function findContinuousSequence(sum: number): number[][] {
  const result: number[][] = []
  const limit = Math.floor((sum + 1) / 2)
  let left = 1
  let right = 2
  let current = left + right

  while (left <= limit) {
    if (current === sum) {
      const sequence: number[] = []
      for (let i = left; i <= right; i++)
        sequence.push(i)
      result.push(sequence)
      current -= left
      left++
    }
    else if (current < sum) {
      right++
      current += right
    }
    else {
      current -= left
      left++
    }
  }
  return result
}
