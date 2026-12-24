/**
 * 数组中只出现一次的两个数字
 * @param array 数组
 * @returns 只出现一次的两个数字（升序）
 */
export function findNumsAppearOnce(array: number[]): number[] {
  let xor = 0
  for (const num of array)
    xor ^= num
  let bit = 1
  while ((xor & bit) === 0)
    bit <<= 1
  let first = 0
  let second = 0
  for (const num of array) {
    if ((num & bit) === 0)
      first ^= num
    else
      second ^= num
  }
  return first < second ? [first, second] : [second, first]
}
