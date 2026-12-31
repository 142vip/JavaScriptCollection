/**
 * 数组中只出现一次的两个数字
 * 思路：全体异或得到两个目标数字的异或和，取最低位的 1 作为分组依据，将数组分成两组分别异或得到两个数字，最后按升序返回
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 找出数组中只出现一次的两个数字
 */
function findNumsAppearOnce(array: number[]): number[] {
  let xor: number = 0
  for (const num of array)
    xor ^= num
  let bit: number = 1
  while ((xor & bit) === 0)
    bit <<= 1
  let first: number = 0
  let second: number = 0
  for (const num of array) {
    if ((num & bit) === 0)
      first ^= num
    else
      second ^= num
  }
  return first < second ? [first, second] : [second, first]
}

const result: number[] = findNumsAppearOnce([1, 4, 1, 6])
console.log(`只出现一次的两个数字：[${result.join(', ')}]`)
