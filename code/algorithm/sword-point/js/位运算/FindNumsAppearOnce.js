/**
 * 数组中只出现一次的两个数字
 * 思路：整体异或得到两个目标数的异或值，取最低位的 1 分组，两组分别异或还原出两个数
 * 时间复杂度 O(n)，空间复杂度 O(1)
 */

/**
 * 找出数组中只出现一次的两个数字
 * @param {number[]} nums 整数数组，除两个数外其余均出现两次
 * @returns {number[]} 两个只出现一次的数字，升序排列
 */
function findNumsAppearOnce(nums) {
  // 全部异或，抵消出现两次的数
  let diff = 0
  for (const value of nums) {
    diff ^= value
  }
  // 取 diff 最低位的 1 作为分组依据
  const bit = diff & -diff
  let a = 0
  let b = 0
  for (const value of nums) {
    if ((value & bit) === 0)
      a ^= value
    else
      b ^= value
  }
  return a < b ? [a, b] : [b, a]
}

const result = findNumsAppearOnce([1, 4, 1, 6])
console.log(`只出现一次的两个数字：[${result.join(', ')}]`)
