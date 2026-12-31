/**
 * 数组中出现次数超过一半的数字
 * 思路：摩尔投票法，用候选值与票数两两抵消不同的数字，票数为 0 时更换候选值，遍历结束后剩下的候选值即为答案
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 找出出现次数超过数组长度一半的数字
 * @param {number[]} numbers 数组
 * @returns {number} 出现次数超过一半的数字
 */
function moreThanHalfNum(numbers) {
  let candidate = numbers[0]
  let count = 0
  for (const num of numbers) {
    if (count === 0) {
      candidate = num
      count = 1
    }
    else if (num === candidate) {
      count += 1
    }
    else {
      count -= 1
    }
  }
  return candidate
}

console.log(`出现次数超过一半的数字：${moreThanHalfNum([1, 2, 3, 2, 2])}`)
