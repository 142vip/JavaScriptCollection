/**
 * 和为 S 的连续正数序列
 * 思路：滑动窗口记录 [left, right] 的和，和偏小右指针右移，和偏大左指针右移，相等时收集序列
 * 时间复杂度 O(n)，空间复杂度 O(n)（存放结果）
 */

/**
 * 找出所有和为 sum 的连续正数序列
 * @param {number} sum 目标和
 * @returns {number[][]} 所有连续正数序列
 */
function findContinuousSequence(sum) {
  const result = []
  const limit = Math.floor((sum + 1) / 2)
  let left = 1
  let right = 2
  let current = left + right

  while (left <= limit) {
    if (current === sum) {
      const sequence = []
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

/**
 * 把二维数组格式化成 [[1, 2], [3]] 的字符串，便于和 C/Java 输出对齐
 * @param {number[][]} sequences 连续序列集合
 * @returns {string} 格式化后的字符串
 */
function formatSequences(sequences) {
  return `[${sequences.map(sequence => `[${sequence.join(', ')}]`).join(', ')}]`
}

console.log(`和为 15 的连续序列：${formatSequences(findContinuousSequence(15))}`)
