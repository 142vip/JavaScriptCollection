/**
 * 找出出现次数超过数组长度一半的数字
 * @param {number[]} numbers 整数数组
 * @returns {number} 出现次数超过一半的数字，不存在时返回 0
 */
export function moreThanHalfNum(numbers) {
  if (numbers.length === 0)
    return 0
  // 摩尔投票：不同数字两两抵消
  let candidate = numbers[0]
  let count = 0
  for (const value of numbers) {
    if (count === 0) {
      candidate = value
      count = 1
    }
    else if (value === candidate) {
      count++
    }
    else {
      count--
    }
  }
  // 再遍历一次确认出现次数
  let times = 0
  for (const value of numbers) {
    if (value === candidate)
      times++
  }
  return times * 2 > numbers.length ? candidate : 0
}
