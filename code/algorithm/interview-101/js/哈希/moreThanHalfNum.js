/**
 * 数组中出现次数超过一半的数字
 * @param {number[]} numbers 数组
 * @returns {number} 出现次数超过一半的数字
 */
export function moreThanHalfNum(numbers) {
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
