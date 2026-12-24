/**
 * 找出数组中只出现一次的两个数字
 * @param {number[]} nums 整数数组，除两个数外其余均出现两次
 * @returns {number[]} 两个只出现一次的数字，升序排列
 */
export function findNumsAppearOnce(nums) {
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
