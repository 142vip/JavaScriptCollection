/**
 * 和为 S 的连续正数序列
 * 思路：滑动窗口记录 [left, right] 的和，和偏小右指针右移，和偏大左指针右移，相等时收集序列
 * 时间复杂度 O(n)，空间复杂度 O(n)（存放结果）
 */

/**
 * 找出所有和为 sum 的连续正数序列
 */
function findContinuousSequence(sum: number): number[][] {
  const result: number[][] = []
  const limit: number = Math.floor((sum + 1) / 2)
  let left: number = 1
  let right: number = 2
  let current: number = left + right

  while (left <= limit) {
    if (current === sum) {
      const sequence: number[] = []
      for (let i: number = left; i <= right; i++)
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

/**
 * 把二维数组格式化成 [[1, 2], [3]] 的字符串，便于和 C/Java 输出对齐
 */
function formatSequences(sequences: number[][]): string {
  return `[${sequences.map(sequence => `[${sequence.join(', ')}]`).join(', ')}]`
}

console.log(`和为 15 的连续序列：${formatSequences(findContinuousSequence(15))}`)
