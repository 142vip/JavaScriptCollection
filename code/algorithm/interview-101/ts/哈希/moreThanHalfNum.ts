/**
 * 数组中出现次数超过一半的数字
 * @param numbers 数组
 * @returns 出现次数超过一半的数字
 */
export function moreThanHalfNum(numbers: number[]): number {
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
