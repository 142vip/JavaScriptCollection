/**
 * 扑克牌顺子
 * 思路：排序后统计大小王（0）的个数，再看非 0 牌之间的空隙总数能否被大小王补齐
 * 时间复杂度 O(n log n)，空间复杂度 O(n)
 */

/**
 * 判断 5 张扑克牌能否组成顺子
 * @param {number[]} numbers 5 张牌的点数，0 表示大小王
 * @returns {boolean} 能否组成顺子
 */
function isContinuous(numbers) {
  if (numbers.length !== 5)
    return false
  const sorted = [...numbers].sort((a, b) => a - b)
  // 统计大小王（0）的个数
  let jokers = 0
  while (jokers < sorted.length && sorted[jokers] === 0) {
    jokers++
  }
  let gaps = 0
  for (let i = jokers + 1; i < sorted.length; i++) {
    const diff = sorted[i] - sorted[i - 1]
    // 有重复牌，无法组成顺子
    if (diff === 0)
      return false
    gaps += diff - 1
  }
  return gaps <= jokers
}

console.log(`能否组成顺子：${isContinuous([1, 3, 0, 5, 0])}`)
